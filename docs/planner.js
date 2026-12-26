/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var zi=1;var ki=3;var Tn=0,Cn=1,Rn=2,Pn=3,Dn=4,In=5,Ln=6,Bn=7,Gi=0,Hi=1,Vi=2;var Qn=1,Zn=2,Jn=3,$n=4,Kn=5,jn=6,ti=7;var ei=300;var Wi=302;var Nn=1e3,Ae=1001,On=1002;var Xi=1006;var Yi=1008;var qi=1009;var Qi=1023;var xe=2300,He=2301,ze=2302,Un=2303,Fn=2400,zn=2401,kn=2402;var ni="",At="srgb",Gn="srgb-linear",Hn="linear",ke="srgb";var ge=2e3,Vn=2001;function nr(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wn(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var bi={},Ve=null;function Zi(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=Zi(i);let t="THREE."+i.shift();if(Ve)Ve("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function K(...i){i=Zi(i);let t="THREE."+i.shift();if(Ve)Ve("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ge(...i){let t=i.join(" ");t in bi||(bi[t]=!0,nt(...i))}var ir={[Tn]:Tn,[Rn]:Ln,[Dn]:Dn,[Pn]:In,[Cn]:Cn,[Ln]:Rn,[Bn]:Bn,[In]:Pn},ye=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},st=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wi=1234567,Ji=Math.PI/180,ii=180/Math.PI;function sn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(st[i&255]+st[i>>8&255]+st[i>>16&255]+st[i>>24&255]+"-"+st[t&255]+st[t>>8&255]+"-"+st[t>>16&15|64]+st[t>>24&255]+"-"+st[e&63|128]+st[e>>8&255]+"-"+st[e>>16&255]+st[e>>24&255]+st[n&255]+st[n>>8&255]+st[n>>16&255]+st[n>>24&255]).toLowerCase()}function F(i,t,e){return Math.max(t,Math.min(e,i))}function si(i,t){return(i%t+t)%t}function sr(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function rr(i,t,e){return i!==t?(e-i)/(t-i):0}function _e(i,t,e){return(1-e)*i+e*t}function ar(i,t,e,n){return _e(i,t,1-Math.exp(-e*n))}function or(i,t=1){return t-Math.abs(si(i,t*2)-t)}function lr(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function cr(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function hr(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ur(i,t){return i+Math.random()*(t-i)}function dr(i){return i*(.5-Math.random())}function fr(i){i!==void 0&&(wi=i);let t=wi+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pr(i){return i*Ji}function mr(i){return i*ii}function Ar(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function gr(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $i(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _r(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+n)/2),c=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*c,l*u,l*d,o*h);break;case"YZY":i.set(l*d,o*c,l*u,o*h);break;case"ZXZ":i.set(l*u,l*d,o*c,o*h);break;case"XZX":i.set(o*c,l*p,l*f,o*h);break;case"YXY":i.set(l*f,o*c,l*p,o*h);break;case"ZYZ":i.set(l*p,l*f,o*c,o*h);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ki(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xr(i,t){if(t.constructor===Float32Array)return i;let e=Ki(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yr(i,t){if(t.constructor===Float32Array)return i;let e=Ki(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var it={DEG2RAD:Ji,RAD2DEG:ii,generateUUID:sn,clamp:F,euclideanModulo:si,mapLinear:sr,inverseLerp:rr,lerp:_e,damp:ar,pingpong:or,smoothstep:lr,smootherstep:cr,randInt:hr,randFloat:ur,randFloatSpread:dr,seededRandom:fr,degToRad:pr,radToDeg:mr,isPowerOfTwo:Ar,ceilPowerOfTwo:gr,floorPowerOfTwo:$i,setQuaternionFromProperEuler:_r,normalize:yr,denormalize:xr},vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=F(this.x,t.x,e.x),this.y=F(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=F(this.x,t,e),this.y=F(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(F(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(F(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},W=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],m=r[a+3];if(u!==m||l!==d||h!==f||c!==p){let A=l*d+h*f+c*p+u*m;A<0&&(d=-d,f=-f,p=-p,m=-m,A=-A);let x=1-o;if(A<.9995){let w=Math.acos(A),y=Math.sin(w);x=Math.sin(x*w)/y,o=Math.sin(o*w)/y,l=l*x+d*o,h=h*x+f*o,c=c*x+p*o,u=u*x+m*o}else{l=l*x+d*o,h=h*x+f*o,c=c*x+p*o,u=u*x+m*o;let w=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=w,h*=w,c*=w,u*=w}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+c*u+l*f-h*d,t[e+1]=l*p+c*d+h*u-o*f,t[e+2]=h*p+c*f+o*d-l*u,t[e+3]=c*p-o*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"YXZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"ZXY":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"ZYX":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"YZX":this._x=d*c*u+h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u-d*f*p;break;case"XZY":this._x=d*c*u-h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u+d*f*p;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(c-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(F(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ei.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ei.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*h+a*u-o*c,this.y=n+l*c+o*h-r*u,this.z=s+l*u+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=F(this.x,t.x,e.x),this.y=F(this.y,t.y,e.y),this.z=F(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=F(this.x,t,e),this.y=F(this.y,t,e),this.z=F(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(F(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vn.copy(this).projectOnVector(t),this.sub(vn)}reflect(t){return this.sub(vn.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(F(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vn=new U,Ei=new W,O=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=s[0],A=s[3],x=s[6],w=s[1],y=s[4],g=s[7],S=s[2],_=s[5],M=s[8];return r[0]=a*m+o*w+l*S,r[3]=a*A+o*y+l*_,r[6]=a*x+o*g+l*M,r[1]=h*m+c*w+u*S,r[4]=h*A+c*y+u*_,r[7]=h*x+c*g+u*M,r[2]=d*m+f*w+p*S,r[5]=d*A+f*y+p*_,r[8]=d*x+f*g+p*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,d=o*l-c*r,f=h*r-a*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(s*h-c*n)*m,t[2]=(o*n-s*a)*m,t[3]=d*m,t[4]=(c*e-s*l)*m,t[5]=(s*r-o*e)*m,t[6]=f*m,t[7]=(n*l-h*e)*m,t[8]=(a*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ge("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mn.makeScale(t,e)),this}rotate(t){return Ge("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mn.makeRotation(-t)),this}translate(t,e){return Ge("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mn.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Mn=new O,Ti=new O().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ci=new O().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vr(){let i={enabled:!0,workingColorSpace:Gn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ke&&(s.r=It(s.r),s.g=It(s.g),s.b=It(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ke&&(s.r=le(s.r),s.g=le(s.g),s.b=le(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?Hn:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gn]:{primaries:t,whitePoint:n,transfer:Hn,toXYZ:Ti,fromXYZ:Ci,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:Ti,fromXYZ:Ci,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),i}var mt=vr();function It(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function le(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ie,We=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ie===void 0&&(ie=Wn("canvas")),ie.width=t.width,ie.height=t.height;let s=ie.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ie}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wn("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=It(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(It(e[n]/255)*255):e[n]=It(e[n]);return{data:e,width:t.width,height:t.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mr=0,Xe=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mr++}),this.uuid=sn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sn(s[a].image)):r.push(Sn(s[a]))}else r=Sn(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sn(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?We.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Sr=0,bn=new U,ce=class i extends ye{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ae,s=Ae,r=Xi,a=Yi,o=Qi,l=qi,h=i.DEFAULT_ANISOTROPY,c=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=sn(),this.name="",this.source=new Xe(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new O,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bn).x}get height(){return this.source.getSize(bn).y}get depth(){return this.source.getSize(bn).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){nt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ei)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nn:t.x=t.x-Math.floor(t.x);break;case Ae:t.x=t.x<0?0:1;break;case On:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nn:t.y=t.y-Math.floor(t.y);break;case Ae:t.y=t.y<0?0:1;break;case On:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ce.DEFAULT_IMAGE=null;ce.DEFAULT_MAPPING=ei;ce.DEFAULT_ANISOTROPY=1;var Xn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],p=l[9],m=l[2],A=l[6],x=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-m)<.01&&Math.abs(p-A)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+m)<.1&&Math.abs(p+A)<.1&&Math.abs(h+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(h+1)/2,g=(f+1)/2,S=(x+1)/2,_=(c+d)/4,M=(u+m)/4,v=(p+A)/4;return y>g&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=_/n,r=M/n):g>S?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=_/s,r=v/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=M/r,s=v/r),this.set(n,s,r,e),this}let w=Math.sqrt((A-p)*(A-p)+(u-m)*(u-m)+(d-c)*(d-c));return Math.abs(w)<.001&&(w=1),this.x=(A-p)/w,this.y=(u-m)/w,this.z=(d-c)/w,this.w=Math.acos((h+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=F(this.x,t.x,e.x),this.y=F(this.y,t.y,e.y),this.z=F(this.z,t.z,e.z),this.w=F(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=F(this.x,t,e),this.y=F(this.y,t,e),this.z=F(this.z,t,e),this.w=F(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(F(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Lt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,h,c,u,d,f,p,m,A){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,u,d,f,p,m,A)}set(t,e,n,s,r,a,o,l,h,c,u,d,f,p,m,A){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=h,x[6]=c,x[10]=u,x[14]=d,x[3]=f,x[7]=p,x[11]=m,x[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/se.setFromMatrixColumn(t,0).length(),r=1/se.setFromMatrixColumn(t,1).length(),a=1/se.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*c,f=a*u,p=o*c,m=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+p*h,e[5]=d-m*h,e[9]=-o*l,e[2]=m-d*h,e[6]=p+f*h,e[10]=a*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,p=h*c,m=h*u;e[0]=d+m*o,e[4]=p*o-f,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=f*o-p,e[6]=m+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,p=h*c,m=h*u;e[0]=d-m*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*c,e[9]=m-d*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*c,f=a*u,p=o*c,m=o*u;e[0]=l*c,e[4]=p*h-f,e[8]=d*h+m,e[1]=l*u,e[5]=m*h+d,e[9]=f*h-p,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*h,p=o*l,m=o*h;e[0]=l*c,e[4]=m-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*u+p,e[10]=d-m*u}else if(t.order==="XZY"){let d=a*l,f=a*h,p=o*l,m=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+m,e[5]=a*c,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*c,e[10]=m*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(br,t,wr)}lookAt(t,e,n){let s=this.elements;return ht.subVectors(t,e),ht.lengthSq()===0&&(ht.z=1),ht.normalize(),Ut.crossVectors(n,ht),Ut.lengthSq()===0&&(Math.abs(n.z)===1?ht.x+=1e-4:ht.z+=1e-4,ht.normalize(),Ut.crossVectors(n,ht)),Ut.normalize(),Ne.crossVectors(ht,Ut),s[0]=Ut.x,s[4]=Ne.x,s[8]=ht.x,s[1]=Ut.y,s[5]=Ne.y,s[9]=ht.y,s[2]=Ut.z,s[6]=Ne.z,s[10]=ht.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],A=n[10],x=n[14],w=n[3],y=n[7],g=n[11],S=n[15],_=s[0],M=s[4],v=s[8],E=s[12],C=s[1],b=s[5],T=s[9],R=s[13],D=s[2],P=s[6],L=s[10],B=s[14],G=s[3],k=s[7],V=s[11],xt=s[15];return r[0]=a*_+o*C+l*D+h*G,r[4]=a*M+o*b+l*P+h*k,r[8]=a*v+o*T+l*L+h*V,r[12]=a*E+o*R+l*B+h*xt,r[1]=c*_+u*C+d*D+f*G,r[5]=c*M+u*b+d*P+f*k,r[9]=c*v+u*T+d*L+f*V,r[13]=c*E+u*R+d*B+f*xt,r[2]=p*_+m*C+A*D+x*G,r[6]=p*M+m*b+A*P+x*k,r[10]=p*v+m*T+A*L+x*V,r[14]=p*E+m*R+A*B+x*xt,r[3]=w*_+y*C+g*D+S*G,r[7]=w*M+y*b+g*P+S*k,r[11]=w*v+y*T+g*L+S*V,r[15]=w*E+y*R+g*B+S*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],p=t[3],m=t[7],A=t[11],x=t[15],w=l*f-h*d,y=o*f-h*u,g=o*d-l*u,S=a*f-h*c,_=a*d-l*c,M=a*u-o*c;return e*(m*w-A*y+x*g)-n*(p*w-A*S+x*_)+s*(p*y-m*S+x*M)-r*(p*g-m*_+A*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-n*(r*c-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],p=t[12],m=t[13],A=t[14],x=t[15],w=e*o-n*a,y=e*l-s*a,g=e*h-r*a,S=n*l-s*o,_=n*h-r*o,M=s*h-r*l,v=c*m-u*p,E=c*A-d*p,C=c*x-f*p,b=u*A-d*m,T=u*x-f*m,R=d*x-f*A,D=w*R-y*T+g*b+S*C-_*E+M*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/D;return t[0]=(o*R-l*T+h*b)*P,t[1]=(s*T-n*R-r*b)*P,t[2]=(m*M-A*_+x*S)*P,t[3]=(d*_-u*M-f*S)*P,t[4]=(l*C-a*R-h*E)*P,t[5]=(e*R-s*C+r*E)*P,t[6]=(A*g-p*M-x*y)*P,t[7]=(c*M-d*g+f*y)*P,t[8]=(a*T-o*C+h*v)*P,t[9]=(n*C-e*T-r*v)*P,t[10]=(p*_-m*g+x*w)*P,t[11]=(u*g-c*_-f*w)*P,t[12]=(o*E-a*b-l*v)*P,t[13]=(e*b-n*E+s*v)*P,t[14]=(m*y-p*S-A*w)*P,t[15]=(c*S-u*y+d*w)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,u=o+o,d=r*h,f=r*c,p=r*u,m=a*c,A=a*u,x=o*u,w=l*h,y=l*c,g=l*u,S=n.x,_=n.y,M=n.z;return s[0]=(1-(m+x))*S,s[1]=(f+g)*S,s[2]=(p-y)*S,s[3]=0,s[4]=(f-g)*_,s[5]=(1-(d+x))*_,s[6]=(A+w)*_,s[7]=0,s[8]=(p+y)*M,s[9]=(A-w)*M,s[10]=(1-(d+m))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=se.set(s[0],s[1],s[2]).length(),o=se.set(s[4],s[5],s[6]).length(),l=se.set(s[8],s[9],s[10]).length();r<0&&(a=-a),yt.copy(this);let h=1/a,c=1/o,u=1/l;return yt.elements[0]*=h,yt.elements[1]*=h,yt.elements[2]*=h,yt.elements[4]*=c,yt.elements[5]*=c,yt.elements[6]*=c,yt.elements[8]*=u,yt.elements[9]*=u,yt.elements[10]*=u,e.setFromRotationMatrix(yt),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ge,l=!1){let h=this.elements,c=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,m;if(l)p=r/(a-r),m=a*r/(a-r);else if(o===ge)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Vn)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=m,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ge,l=!1){let h=this.elements,c=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,m;if(l)p=1/(a-r),m=a/(a-r);else if(o===ge)p=-2/(a-r),m=-(a+r)/(a-r);else if(o===Vn)p=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=m,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},se=new U,yt=new Lt,br=new U(0,0,0),wr=new U(1,1,1),Ut=new U,Ne=new U,ht=new U,Ri=new Lt,Pi=new W,Qt=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(F(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-F(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(F(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-F(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(F(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-F(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ri.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ri,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pi.setFromEuler(this),this.setFromQuaternion(Pi,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qt.DEFAULT_ORDER="XYZ";var Ye=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Er=0,Di=new U,re=new W,Dt=new Lt,Oe=new U,me=new U,Tr=new U,Cr=new W,Ii=new U(1,0,0),Li=new U(0,1,0),Bi=new U(0,0,1),Ni={type:"added"},Rr={type:"removed"},ae={type:"childadded",child:null},wn={type:"childremoved",child:null},he=class i extends ye{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Er++}),this.uuid=sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Qt,n=new W,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new O}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ye,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return re.setFromAxisAngle(t,e),this.quaternion.multiply(re),this}rotateOnWorldAxis(t,e){return re.setFromAxisAngle(t,e),this.quaternion.premultiply(re),this}rotateX(t){return this.rotateOnAxis(Ii,t)}rotateY(t){return this.rotateOnAxis(Li,t)}rotateZ(t){return this.rotateOnAxis(Bi,t)}translateOnAxis(t,e){return Di.copy(t).applyQuaternion(this.quaternion),this.position.add(Di.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ii,t)}translateY(t){return this.translateOnAxis(Li,t)}translateZ(t){return this.translateOnAxis(Bi,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dt.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oe.copy(t):Oe.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),me.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dt.lookAt(me,Oe,this.up):Dt.lookAt(Oe,me,this.up),this.quaternion.setFromRotationMatrix(Dt),s&&(Dt.extractRotation(s.matrixWorld),re.setFromRotationMatrix(Dt),this.quaternion.premultiply(re.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(K("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ni),ae.child=t,this.dispatchEvent(ae),ae.child=null):K("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rr),wn.child=t,this.dispatchEvent(wn),wn.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dt.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ni),ae.child=t,this.dispatchEvent(ae),ae.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(me,t,Tr),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(me,Cr,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};he.DEFAULT_UP=new U(0,1,0);he.DEFAULT_MATRIX_AUTO_UPDATE=!0;he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ji={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ft={h:0,s:0,l:0},Ue={h:0,s:0,l:0};function En(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var j=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=At){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,mt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=mt.workingColorSpace){return this.r=t,this.g=e,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=mt.workingColorSpace){if(t=si(t,1),e=F(e,0,1),n=F(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=En(a,r,t+1/3),this.g=En(a,r,t),this.b=En(a,r,t-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(t,e=At){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:nt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=At){let n=ji[t.toLowerCase()];return n!==void 0?this.setHex(n,e):nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=It(t.r),this.g=It(t.g),this.b=It(t.b),this}copyLinearToSRGB(t){return this.r=le(t.r),this.g=le(t.g),this.b=le(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=At){return mt.workingToColorSpace(rt.copy(this),t),Math.round(F(rt.r*255,0,255))*65536+Math.round(F(rt.g*255,0,255))*256+Math.round(F(rt.b*255,0,255))}getHexString(t=At){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=mt.workingColorSpace){mt.workingToColorSpace(rt.copy(this),e);let n=rt.r,s=rt.g,r=rt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=mt.workingColorSpace){return mt.workingToColorSpace(rt.copy(this),e),t.r=rt.r,t.g=rt.g,t.b=rt.b,t}getStyle(t=At){mt.workingToColorSpace(rt.copy(this),t);let e=rt.r,n=rt.g,s=rt.b;return t!==At?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ft),this.setHSL(Ft.h+t,Ft.s+e,Ft.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ft),t.getHSL(Ue);let n=_e(Ft.h,Ue.h,e),s=_e(Ft.s,Ue.s,e),r=_e(Ft.l,Ue.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rt=new j;j.NAMES=ji;function ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Oi(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Oi(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function lt(i){let t={};for(let e=0;e<i.length;e++){let n=ts(i[e]);for(let s in n)t[s]=n[s]}return t}function Oi(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function oe(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fe(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zt=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qe=class extends zt{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fn,endingEnd:Fn}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zn:r=t,o=2*e-n;break;case kn:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zn:a=t,l=2*n-e;break;case kn:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),m=p*p,A=m*p,x=-d*A+2*d*m-d*p,w=(1+d)*A+(-1.5-2*d)*m+(-.5+d)*p+1,y=(-1-f)*A+(1.5+f)*m+.5*p,g=f*A-f*m;for(let S=0;S!==o;++S)r[S]=x*a[c+S]+w*a[h+S]+y*a[l+S]+g*a[u+S];return r}},Qe=class extends zt{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(s-e),u=1-c;for(let d=0;d!==o;++d)r[d]=a[h+d]*u+a[l+d]*c;return r}},Ze=class extends zt{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Je=class extends zt{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(n-e)/(s-e),m=1-p;for(let A=0;A!==o;++A)r[A]=a[h+A]*m+a[l+A]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let m=a[h+p],A=a[l+p],x=f*d+p*2,w=u[x],y=u[x+1],g=t*d+p*2,S=c[g],_=c[g+1],M=Dr(n,e,w,S,s);r[p]=es(M,m,y,_,A)}return r}};function es(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Pr(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Dr(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=es(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Pr(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ut=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=oe(e,this.TimeBufferType),this.values=oe(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:oe(t.times,Array),values:oe(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Fe(t.settings)&&(n.settings={inTangents:oe(t.settings.inTangents,Array),outTangents:oe(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ze(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qe(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qe(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Je(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xe:e=this.InterpolantFactoryMethodDiscrete;break;case He:e=this.InterpolantFactoryMethodLinear;break;case ze:e=this.InterpolantFactoryMethodSmooth;break;case Un:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xe;case this.InterpolantFactoryMethodLinear:return He;case this.InterpolantFactoryMethodSmooth:return ze;case this.InterpolantFactoryMethodBezier:return Un}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Fe(this.settings)&&(Ui(this.settings.inTangents,t),Ui(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Fe(this.settings)&&(Fi(this.settings.inTangents,t),Fi(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(K("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(K("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){K("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){K("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&nr(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){K("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ze,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let m=e[u+p];if(m!==e[d+p]||m!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fe(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ui(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Fi(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ut.prototype.ValueTypeName="";ut.prototype.TimeBufferType=Float32Array;ut.prototype.ValueBufferType=Float32Array;ut.prototype.DefaultInterpolation=He;var kt=class extends ut{constructor(t,e,n){super(t,e,n)}};kt.prototype.ValueTypeName="bool";kt.prototype.ValueBufferType=Array;kt.prototype.DefaultInterpolation=xe;kt.prototype.InterpolantFactoryMethodLinear=void 0;kt.prototype.InterpolantFactoryMethodSmooth=void 0;var $e=class extends ut{constructor(t,e,n,s){super(t,e,n,s)}};$e.prototype.ValueTypeName="color";var Ke=class extends ut{constructor(t,e,n,s){super(t,e,n,s)}};Ke.prototype.ValueTypeName="number";var je=class extends zt{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)W.slerpFlat(r,0,a,h-o,a,h,l);return r}},ve=class extends ut{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new je(this.times,this.values,this.getValueSize(),t)}};ve.prototype.ValueTypeName="quaternion";ve.prototype.InterpolantFactoryMethodSmooth=void 0;var Gt=class extends ut{constructor(t,e,n){super(t,e,n)}};Gt.prototype.ValueTypeName="string";Gt.prototype.ValueBufferType=Array;Gt.prototype.DefaultInterpolation=xe;Gt.prototype.InterpolantFactoryMethodLinear=void 0;Gt.prototype.InterpolantFactoryMethodSmooth=void 0;var tn=class extends ut{constructor(t,e,n,s){super(t,e,n,s)}};tn.prototype.ValueTypeName="vector";var en=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],p=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ns=new en,nn=class{constructor(t){this.manager=t!==void 0?t:ns,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};nn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ri="\\[\\]\\.:\\/",Ir=new RegExp("["+ri+"]","g"),ai="[^"+ri+"]",Lr="[^"+ri.replace("\\.","")+"]",Br=/((?:WC+[\/:])*)/.source.replace("WC",ai),Nr=/(WCOD+)?/.source.replace("WCOD",Lr),Or=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ai),Ur=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ai),Fr=new RegExp("^"+Br+Nr+Or+Ur+"$"),zr=["material","materials","bones","map"],Yn=class{constructor(t,e,n){let s=n||X.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},X=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ir,"")}static parseTrackName(t){let e=Fr.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zr.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){K("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){K("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){K("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){K("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){K("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){K("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){K("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;K("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){K("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){K("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};X.Composite=Yn;X.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};X.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};X.prototype.GetterByBindingType=[X.prototype._getValue_direct,X.prototype._getValue_array,X.prototype._getValue_arrayElement,X.prototype._getValue_toArray];X.prototype.SetterByBindingTypeAndVersioning=[[X.prototype._setValue_direct,X.prototype._setValue_direct_setNeedsUpdate,X.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[X.prototype._setValue_array,X.prototype._setValue_array_setNeedsUpdate,X.prototype._setValue_array_setMatrixWorldNeedsUpdate],[X.prototype._setValue_arrayElement,X.prototype._setValue_arrayElement_setNeedsUpdate,X.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[X.prototype._setValue_fromArray,X.prototype._setValue_fromArray_setNeedsUpdate,X.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cc=new Float32Array(1);var qn=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Gr=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hr=`#ifdef USE_ALPHAHASH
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
#endif`,Vr=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wr=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xr=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yr=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qr=`#ifdef USE_AOMAP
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
#endif`,Qr=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zr=`#ifdef USE_BATCHING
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
#endif`,Jr=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$r=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kr=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jr=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ta=`#ifdef USE_IRIDESCENCE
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
#endif`,ea=`#ifdef USE_BUMPMAP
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
#endif`,na=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ia=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sa=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ra=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,aa=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,oa=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,la=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ca=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ha=`#define PI 3.141592653589793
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
} // validated`,ua=`vec3 transformedNormal = objectNormal;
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
#endif`,da=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fa=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pa=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ma=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Aa="gl_FragColor = linearToOutputTexel( gl_FragColor );",ga=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_a=`#ifdef USE_ENVMAP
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
#endif`,xa=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ya=`#ifdef USE_ENVMAP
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
#endif`,va=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ma=`#ifdef USE_ENVMAP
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
#endif`,Sa=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ba=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wa=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ea=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ta=`#ifdef USE_GRADIENTMAP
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
}`,Ca=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ra=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pa=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Da=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ia=`#ifdef USE_ENVMAP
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
#endif`,La=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ba=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Na=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Oa=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ua=`PhysicalMaterial material;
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
#endif`,Fa=`uniform sampler2D dfgLUT;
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
}`,za=`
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
#endif`,ka=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ga=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ha=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Va=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wa=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xa=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ya=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qa=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qa=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Za=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ja=`#if defined( USE_POINTS_UV )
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
#endif`,$a=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ka=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ja=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,to=`#if defined( USE_MORPHCOLORS )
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
#endif`,eo=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,no=`#ifdef USE_MORPHTARGETS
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
#endif`,io=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,so=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ro=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ao=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oo=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lo=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,co=`#ifdef USE_NORMALMAP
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
#endif`,ho=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uo=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fo=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,po=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mo=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ao=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,go=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_o=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xo=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yo=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vo=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mo=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,So=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bo=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wo=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eo=`float getShadowMask() {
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
}`,To=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Co=`#ifdef USE_SKINNING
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
#endif`,Ro=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Po=`#ifdef USE_SKINNING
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
#endif`,Do=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Io=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lo=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bo=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,No=`#ifdef USE_TRANSMISSION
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
#endif`,Oo=`#ifdef USE_TRANSMISSION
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
#endif`,Uo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ko=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Go=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ho=`uniform sampler2D t2D;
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
}`,Vo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wo=`uniform float backgroundBlurriness;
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
}`,Xo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yo=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qo=`#include <common>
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
}`,Qo=`#if DEPTH_PACKING == 3200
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
}`,Zo=`#define DISTANCE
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
}`,Jo=`#define DISTANCE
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
}`,$o=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ko=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jo=`uniform float scale;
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
}`,tl=`uniform vec3 diffuse;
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
}`,el=`#include <common>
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
}`,nl=`uniform vec3 diffuse;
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
}`,il=`#define LAMBERT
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
}`,sl=`#define LAMBERT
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
}`,rl=`#define MATCAP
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
}`,al=`#define MATCAP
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
}`,ol=`#define NORMAL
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
}`,ll=`#define NORMAL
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
}`,cl=`#define PHONG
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
}`,hl=`#define PHONG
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
}`,ul=`#define STANDARD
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
}`,dl=`#define STANDARD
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
}`,fl=`#define TOON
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
}`,pl=`#define TOON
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
}`,ml=`uniform float size;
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
}`,Al=`uniform vec3 diffuse;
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
}`,gl=`#include <common>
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
}`,_l=`uniform vec3 color;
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
}`,xl=`uniform float rotation;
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
}`,yl=`uniform vec3 diffuse;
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
}`,z={alphahash_fragment:Gr,alphahash_pars_fragment:Hr,alphamap_fragment:Vr,alphamap_pars_fragment:Wr,alphatest_fragment:Xr,alphatest_pars_fragment:Yr,aomap_fragment:qr,aomap_pars_fragment:Qr,batching_pars_vertex:Zr,batching_vertex:Jr,begin_vertex:$r,beginnormal_vertex:Kr,bsdfs:jr,iridescence_fragment:ta,bumpmap_pars_fragment:ea,clipping_planes_fragment:na,clipping_planes_pars_fragment:ia,clipping_planes_pars_vertex:sa,clipping_planes_vertex:ra,color_fragment:aa,color_pars_fragment:oa,color_pars_vertex:la,color_vertex:ca,common:ha,defaultnormal_vertex:ua,displacementmap_pars_vertex:da,displacementmap_vertex:fa,emissivemap_fragment:pa,emissivemap_pars_fragment:ma,colorspace_fragment:Aa,colorspace_pars_fragment:ga,envmap_fragment:_a,envmap_common_pars_fragment:xa,envmap_pars_fragment:ya,envmap_pars_vertex:va,envmap_physical_pars_fragment:Ia,envmap_vertex:Ma,fog_vertex:Sa,fog_pars_vertex:ba,fog_fragment:wa,fog_pars_fragment:Ea,gradientmap_pars_fragment:Ta,lightmap_pars_fragment:Ca,lights_lambert_fragment:Ra,lights_lambert_pars_fragment:Pa,lights_pars_begin:Da,lights_toon_fragment:La,lights_toon_pars_fragment:Ba,lights_phong_fragment:Na,lights_phong_pars_fragment:Oa,lights_physical_fragment:Ua,lights_physical_pars_fragment:Fa,lights_fragment_begin:za,lights_fragment_maps:ka,lights_fragment_end:Ga,lightprobes_pars_fragment:Ha,logdepthbuf_fragment:Va,logdepthbuf_pars_fragment:Wa,logdepthbuf_pars_vertex:Xa,logdepthbuf_vertex:Ya,map_fragment:qa,map_pars_fragment:Qa,map_particle_fragment:Za,map_particle_pars_fragment:Ja,metalnessmap_fragment:$a,metalnessmap_pars_fragment:Ka,morphinstance_vertex:ja,morphcolor_vertex:to,morphnormal_vertex:eo,morphtarget_pars_vertex:no,morphtarget_vertex:io,normal_fragment_begin:so,normal_fragment_maps:ro,normal_pars_fragment:ao,normal_pars_vertex:oo,normal_vertex:lo,normalmap_pars_fragment:co,clearcoat_normal_fragment_begin:ho,clearcoat_normal_fragment_maps:uo,clearcoat_pars_fragment:fo,iridescence_pars_fragment:po,opaque_fragment:mo,packing:Ao,premultiplied_alpha_fragment:go,project_vertex:_o,dithering_fragment:xo,dithering_pars_fragment:yo,roughnessmap_fragment:vo,roughnessmap_pars_fragment:Mo,shadowmap_pars_fragment:So,shadowmap_pars_vertex:bo,shadowmap_vertex:wo,shadowmask_pars_fragment:Eo,skinbase_vertex:To,skinning_pars_vertex:Co,skinning_vertex:Ro,skinnormal_vertex:Po,specularmap_fragment:Do,specularmap_pars_fragment:Io,tonemapping_fragment:Lo,tonemapping_pars_fragment:Bo,transmission_fragment:No,transmission_pars_fragment:Oo,uv_pars_fragment:Uo,uv_pars_vertex:Fo,uv_vertex:zo,worldpos_vertex:ko,background_vert:Go,background_frag:Ho,backgroundCube_vert:Vo,backgroundCube_frag:Wo,cube_vert:Xo,cube_frag:Yo,depth_vert:qo,depth_frag:Qo,distance_vert:Zo,distance_frag:Jo,equirect_vert:$o,equirect_frag:Ko,linedashed_vert:jo,linedashed_frag:tl,meshbasic_vert:el,meshbasic_frag:nl,meshlambert_vert:il,meshlambert_frag:sl,meshmatcap_vert:rl,meshmatcap_frag:al,meshnormal_vert:ol,meshnormal_frag:ll,meshphong_vert:cl,meshphong_frag:hl,meshphysical_vert:ul,meshphysical_frag:dl,meshtoon_vert:fl,meshtoon_frag:pl,points_vert:ml,points_frag:Al,shadow_vert:gl,shadow_frag:_l,sprite_vert:xl,sprite_frag:yl},I={common:{diffuse:{value:new j(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new O},alphaMap:{value:null},alphaMapTransform:{value:new O},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new O}},envmap:{envMap:{value:null},envMapRotation:{value:new O},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new O}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new O}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new O},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new O},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new O},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new O}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new O}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new O}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new j(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new j(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new O},alphaTest:{value:0},uvTransform:{value:new O}},sprite:{diffuse:{value:new j(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new O},alphaMap:{value:null},alphaMapTransform:{value:new O},alphaTest:{value:0}}},is={basic:{uniforms:lt([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.fog]),vertexShader:z.meshbasic_vert,fragmentShader:z.meshbasic_frag},lambert:{uniforms:lt([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.fog,I.lights,{emissive:{value:new j(0)},envMapIntensity:{value:1}}]),vertexShader:z.meshlambert_vert,fragmentShader:z.meshlambert_frag},phong:{uniforms:lt([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.fog,I.lights,{emissive:{value:new j(0)},specular:{value:new j(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:z.meshphong_vert,fragmentShader:z.meshphong_frag},standard:{uniforms:lt([I.common,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.roughnessmap,I.metalnessmap,I.fog,I.lights,{emissive:{value:new j(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:z.meshphysical_vert,fragmentShader:z.meshphysical_frag},toon:{uniforms:lt([I.common,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.gradientmap,I.fog,I.lights,{emissive:{value:new j(0)}}]),vertexShader:z.meshtoon_vert,fragmentShader:z.meshtoon_frag},matcap:{uniforms:lt([I.common,I.bumpmap,I.normalmap,I.displacementmap,I.fog,{matcap:{value:null}}]),vertexShader:z.meshmatcap_vert,fragmentShader:z.meshmatcap_frag},points:{uniforms:lt([I.points,I.fog]),vertexShader:z.points_vert,fragmentShader:z.points_frag},dashed:{uniforms:lt([I.common,I.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:z.linedashed_vert,fragmentShader:z.linedashed_frag},depth:{uniforms:lt([I.common,I.displacementmap]),vertexShader:z.depth_vert,fragmentShader:z.depth_frag},normal:{uniforms:lt([I.common,I.bumpmap,I.normalmap,I.displacementmap,{opacity:{value:1}}]),vertexShader:z.meshnormal_vert,fragmentShader:z.meshnormal_frag},sprite:{uniforms:lt([I.sprite,I.fog]),vertexShader:z.sprite_vert,fragmentShader:z.sprite_frag},background:{uniforms:{uvTransform:{value:new O},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:z.background_vert,fragmentShader:z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new O}},vertexShader:z.backgroundCube_vert,fragmentShader:z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:z.cube_vert,fragmentShader:z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:z.equirect_vert,fragmentShader:z.equirect_frag},distance:{uniforms:lt([I.common,I.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:z.distance_vert,fragmentShader:z.distance_frag},shadow:{uniforms:lt([I.lights,I.fog,{color:{value:new j(0)},opacity:{value:1}}]),vertexShader:z.shadow_vert,fragmentShader:z.shadow_frag}};is.physical={uniforms:lt([is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new O},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new O},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new O},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new O},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new O},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new O},sheen:{value:0},sheenColor:{value:new j(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new O},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new O},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new O},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new O},attenuationDistance:{value:0},attenuationColor:{value:new j(0)},specularColor:{value:new j(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new O},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new O},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new O}}]),vertexShader:z.meshphysical_vert,fragmentShader:z.meshphysical_frag};var vl=new O;vl.set(-1,0,0,0,1,0,0,0,1);var dm={[Qn]:"LINEAR_TONE_MAPPING",[Zn]:"REINHARD_TONE_MAPPING",[Jn]:"CINEON_TONE_MAPPING",[$n]:"ACES_FILMIC_TONE_MAPPING",[jn]:"AGX_TONE_MAPPING",[ti]:"NEUTRAL_TONE_MAPPING",[Kn]:"CUSTOM_TONE_MAPPING"};var fm=new Float32Array(16),pm=new Float32Array(9),mm=new Float32Array(4);var Am={[Qn]:"Linear",[Zn]:"Reinhard",[Jn]:"Cineon",[$n]:"ACESFilmic",[jn]:"AgX",[ti]:"Neutral",[Kn]:"Custom"};var gm={[zi]:"SHADOWMAP_TYPE_PCF",[ki]:"SHADOWMAP_TYPE_VSM"};var _m={[Wi]:"ENVMAP_MODE_REFRACTION"};var xm={[Gi]:"ENVMAP_BLENDING_MULTIPLY",[Hi]:"ENVMAP_BLENDING_MIX",[Vi]:"ENVMAP_BLENDING_ADD"};var Ml=new O;Ml.set(-1,0,0,0,1,0,0,0,1);var ym=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var Bt=[{half:.205,core:.2,bay:.18,ramp:.191,wide:2.05},{half:.35,core:.3,bay:.274,ramp:.279,wide:2.7},{half:.3,core:.27,bay:.25,ramp:.2,wide:3}];var Sl=i=>i.rank===4||i.rank===3&&!i.breach&&!i.breakup.core,{exp:bl,sin:ss,cos:rs,sqrt:wm,abs:Em,hypot:Tm,min:oi,max:wl}=Math;var El=i=>i>200?1:200/i;function Me(i,t){Sl(t)&&Tl(t,Y(i.seed+"/bend/"+t.id))}function Tl(i,t){let e=i.breakup,n=i.length,s=t.range(-.6,.6)+(t()<.5?0:Math.PI),r=i.f.family===2?.3:1,a=.17*(.5+.5*r),o=El(n);e.bent={tau:.9*n/120,give:r,pace:o,fold:[rs(s)*a,ss(s)*a],row:-1};for(let l of e.parts){let h=l.start;l.start=.42/o+l.center.distanceTo(e.source)*n*10/1100+t.range(0,.26)/o,l.after+=l.start-h,Cl(l,e,t)}}function Cl(i,t,e){i.tau=t.bent.tau*(i.section?.7:1),i.drift.multiplyScalar(.4).clampLength(0,.16),i.spin=oi(.2,i.spin*.42),i.impulse*=.5;let n=e.range(-1.2,1.2)+(e()<.5?0:Math.PI),s=wl(.05,i.half),r=oi(.05,1.5*s*s)*e.range(.6,1)*t.bent.give/(s*s);i.crook=[rs(n)*r,ss(n)*r,e.range(-1.9,1.9)*oi(1,.2/s)*t.bent.give]}var li=(i,t)=>i-t*(1-bl(-i/t));var ct=(i,t,e)=>new U(i,t,e),{smoothstep:ci}=it,rn=20;function Rl(i,t){return{cuts:[-.302,-.074,.119,.306],slope:i.family?-.3:.23,width:(i.family?[0,.052,.064,.08,.096]:[0,.038,.047,.069,.073])[t],top:[0,.035,.043,.058,.052][t]}}var as=16,os=32,Pl=64;function Dl(i,t,e,n,s){let r=t*4+e;return i==="core"?t===1?r+1:t===0?e===0?0:e:t===2&&e!==0?r+1:t===4&&e===n&&s?17:19:i==="drive"?t===0?e===n||s?r+1:1:t===1&&(e===n||e===3)?r+1:0:i==="fuel"?e===n&&t>=1&&t<=3?s?t:1:e===3&&t===2?12:t===4&&s?15:0:t<2?e===3&&s?5:0:t===4?e===n?17:18:e===0&&!s?8:r+1}function Il(i,{source:t,energy:e,core:n,field:s},r,a){let o=ct().subVectors(i.max,i.min),l=Math.max(.15,o.x*.78+o.z*.95+o.y*.42),h=ct().subVectors(i.center,t),c=h.length();c<.01&&h.set(i.center.x>=0?1:-1,i.center.y>=0?1:-1,i.center.z>=0?1:-1);let u=h.clone();u.y*=2.1,u.z*=1.45,u.normalize();let d=ct(a.range(-.24,.24),a.range(-.24,.24),a.range(-.24,.24));d.addScaledVector(u,-d.dot(u));let f=u.clone().add(d).normalize(),p=1/(.38+c*1.45);i.drift=f.multiplyScalar(e*p*a.range(.046,.078)/l),i.axis=ct(a()-.5,a()-.5,a()-.5).normalize(),i.spin=a.range(.14,.32)/l,i.start=.064+c*.24+a.range(.024,.121),r==="magazine"&&(i.start+=Math.max(0,.23-i.center.x)*.58),i.duration=a.range(1.05,1.8),i.jet=ct(a()-.5,a()-.5,a()-.5).normalize(),i.jet.dot(u)<.15&&i.jet.addScaledVector(u,.3-i.jet.dot(u)).normalize(),i.after=i.start+a.range(.35,1.89),i.impulse=i.fall||a()<.32?0:e*a.range(.014,.044)/l,i.twist=new W,i.fire=i.center.clone().addScaledVector(i.jet,-Math.min(.068,i.radius*.41)),i.field=s,i.warped=n,i.dead=!1}function Zt(i,t){let e=Rl(i.f,i.rank),n=t()<.5?1:2,s=t()<.5,r=new Map,a=[],o=i.failure==="core"&&i.rank>=3,l=[-.514,...e.cuts,.524],h=ct(-.19,0,0),c=i.failure==="drive"?-.37:i.failure==="magazine"?.16:o?-.19:.04,u=ct(c,.018,o?0:(n===1?-1:1)*e.width*.55),d=o?.86:i.failure==="magazine"?1.32:i.failure==="drive"?1.1:.91;for(let A=0;A<rn;A++){let x=A>>2,w=A%4,y=Dl(i.failure,x,w,n,s),g=r.get(y);g||(g={id:y,min:ct(1,1,1),max:ct(-1,-1,-1),center:ct(),offset:ct(),q:new W,fall:o&&x===1},r.set(y,g));let S=e.width,_=S*Bt[i.f.family].wide;g.min.min(ct(l[x],w===3?e.top:-.061,w===1?-_:w===2?S:-S)),g.max.max(ct(l[x+1],w===3?.136:e.top,w===1?-S:w===2?_:S)),a.push(g)}let f=[...r.values()];for(let A of f){let x=ct().subVectors(A.max,A.min);A.center.lerpVectors(A.min,A.max,.5),A.radius=.5*x.length(),A.half=x.x*.5,A.wide=x.z*.5,A.high=x.y*.5,Il(A,{source:u,energy:d,core:o,field:h},i.failure,t)}let p=new Uint8Array(rn);function m(A,x,w){a[A]!==a[x]&&(p[A]|=w,p[x]|=w)}for(let A=0;A<rn;A++)A+4<rn&&m(A,A+4,1<<(A>>2)),A%4===0&&(m(A,A+1,as),m(A,A+2,os),m(A,A+3,Pl),m(A+3,A+1,as),m(A+3,A+2,os));i.breakup={parts:f,cells:a,core:o,source:u,energy:d,open:p,layout:e,field:h}}function ls(i,t){for(let e of i.breakup.parts)an(e,t);if(i.breakup.loose)for(let e of i.breakup.loose)an(e,t)}var ue=ct();function an(i,t){let e=Math.max(0,t-i.start),n=1-Math.exp(-e*15),s=n*1.02+e*.36,r=Math.max(0,t-i.after),a=i.tau?li(e,i.tau):0,o=i.impulse*(i.tau?li(r,i.tau):1-Math.exp(-r*8)+r*.34);if(i.q.setFromAxisAngle(i.axis,i.spin*(i.tau?a:n*.65+e*.85)),o&&i.q.multiply(i.twist.setFromAxisAngle(i.jet,o*2.8)),ue.copy(i.center).addScaledVector(i.drift,i.tau?a:s).addScaledVector(i.jet,o),i.warped)if(i.fall){let l=ci(e,.38,i.duration);ue.lerp(i.field,l),i.dead=l>=1}else{let l=ci(e,.34,1.7)*(1-ci(e,2.52,4.95));ue.lerp(i.field,l*.22)}if(i.hits){let l=null;for(let h of i.hits){if(t<=h.at)break;ue.addScaledVector(h.dv,t-h.at),l=h}l&&i.q.setFromAxisAngle(l.axis,l.rate*(t-l.at)).multiply(l.q)}return i.offset.copy(i.center).applyQuaternion(i.q).negate().add(ue),ue}var Jt=(i,t,e)=>new U(i,t,e),{smoothstep:Om}=it;function $t(i,t,e,n={}){let s=n.split!==void 0?!!n.split:e&&Number.isFinite(i.die),r=n.center?n.center.clone():e?s?Jt(.204,.006,0):Jt(.204,.038,.123):Jt(-.19,0,0),a=n.radius??(s?.181:e?.174:.165),o=(n.axis?n.axis.clone():Jt(.56,.82,-.48)).normalize(),l=n.drift?n.drift.clone():Jt(.009,.018,.011);return{center:r,time:t,radius:a,axis:o,drift:l,bow:s?{pos:Jt(),rot:new W,length:i.length}:null}}var Um=Jt(.56,.82,-.48).normalize(),Fm=new W;var{smoothstep:Tt,clamp:Ll}=it,hi=(i,t,e)=>new U(i,t,e),us=["guns","shield","drive","command"];function Bl(i){let t=i.f.family,e=i.rank===4,n=t===2?e?.14:.19:t?(e?.303:.266)*.73*i.f.arm:e?.135:.128,s=[[t?.019:.017,n],[.136,0],[-.374,0],[e?-.19:-.239,e&&!t?-.042:0]];return Object.fromEntries(us.map((r,a)=>{let[o,l]=s[a];return[r,{key:r,x:o,z:l,radius:a===0?.054:.072,hits:[],down:1/0}]}))}function ds(i,t){let e=100;for(let n of i.hits)n.end<=t&&(e-=n.damage);return Math.max(0,e)}function Nl(i,t,e){if(i.systems)return Object.values(i.systems).find(n=>(t-n.x)**2+(e-n.z)**2<=n.radius**2)}function Se(i,t){return t>=i.link.down||t>=i.f.blackout}function fs(i,t){i.raids=[],i.highlights=[];let e=i.firstShot??12.4,n=i.finale??157;for(let g of i.fleets){g.blackout=1/0;let S=g.ships.filter(b=>b.rank===3),_=S.length?S:[g.ships[0]],M=Math.max(12,e+(g.plan==="swarm"?6:g.plan==="pincer"?8:g.plan==="spearhead"?10:14));for(let[b,T]of g.ships.entries()){T.rank>=3&&(T.systems=Bl(T));let R=b%_.length,D=_[R];T.maneuver={wing:R,flank:Math.sign(D.origin.z)||(R%2?1:-1),start:M+R*3.5,turn:t.range(0,4.5),retreat:1/0,dodges:[]}}for(let b of g.ships)b.link=b.rank>=3?b.systems.command:_[b.maneuver.wing].systems.command;let v=(b,T)=>b.origin.z-T.origin.z,E=g.ships.filter(b=>b.rank===2).sort(v),C=g.ships.filter(b=>b.rank===1).sort(v);for(let b of E)b.maneuver.flank=Math.sign(b.origin.z)*g.sign||1;if(E.length){let b=E.map(()=>0);for(let[T,R]of C.entries()){let D=Math.min(E.length-1,Math.floor(T*E.length/Math.max(1,C.length))),P=E[D],L=b[D]++,B=R.maneuver,G=L%2?1:-1,k=Math.floor(L/2);R.link=P.link,B.lead=P,B.flank=P.maneuver.flank,B.start=P.maneuver.start,B.slot=hi(P.origin.x-R.origin.x-g.sign*(46+k*26),0,P.origin.z-R.origin.z+G*(28+k*14))}}}let s=i.fleets[1-i.winner],r=i.fleets[i.winner],a=new Set;function o(g,S,_,M=!1){if(!g?.systems?.[S])return!1;let v=g.id+":"+S;if(a.has(v))return!1;let E=i.fleets[1-g.f.side],C=g.systems[S],b=_-t.range(4.8,7.2);if(b-3.68<=Math.max(e,g.arrive+1.5)||_>=g.die-3.5)return!1;let T=E.ships.filter(L=>L.rank<3&&L.arrive+1<b-3.68&&L.die>_+1),R=E.ships.filter(L=>L.arrive+1<b-3.68&&L.die>_+1&&(L.systems?.guns.down??1/0)>_),D=T.length?t.pick(T):R.length?t.pick(R):null;if(!D)return!1;a.add(v);let P=Math.floor(t.range(36,59));for(let[L,B]of[[b,P],[_,100-P]]){let G={x:C.x+t.range(-.012,.012),z:C.z+t.range(-.009,.009)},k=Nl(g,G.x,G.z),V={gun:D,target:g,t:L-3.68,end:L,kind:"missile",at:G.x,bias:t.range(-.6,.6),side:t()<.5?-1:1,deck:G,system:k.key,damage:B};i.raids.push(V),k.hits.push(V),ds(k,L)||(k.down=L)}return S==="command"&&g.rank===4&&(g.f.blackout=C.down),S!=="drive"&&(g.maneuver.retreat=Math.min(g.maneuver.retreat,C.down+1.6)),M&&i.highlights.push(C.hits.at(-1)),!0}let l=g=>{let S=[...g];for(let _=S.length-1;_>0;_--){let M=Math.floor(t()*(_+1));[S[_],S[M]]=[S[M],S[_]]}return S},h=[],c=g=>h.every(S=>Math.abs(S-g)>=11.5),u=Math.max(e+32,52),d=Math.min(n-24,108),f=t.range(u,Math.max(u+4,d));o(s.ships[0],"command",f,!0)&&h.push(f);let p=2+Math.floor(t()*3),m=l(["shield","guns","drive","command"]),A=l([...s.ships.filter(g=>g.rank>=3),...r.ships.filter(g=>g.rank>=3)]),x=Math.max(e+13,24),w=Math.max(x+20,n-18);for(let g=0;g<m.length*3&&i.highlights.length<p+1;g++){let S=m[g%m.length],_=A.filter(C=>!(C===s.ships[0]&&S==="command")&&!a.has(C.id+":"+S));if(!_.length)continue;let M=t.pick(_),v=Math.min(w,M.die-5),E=Math.max(x,M.arrive+13);if(!(v<=E+2))for(let C=0;C<10;C++){let b=t.range(E,v);if(c(b)&&o(M,S,b,!0)){h.push(b);break}}}let y=3+Math.floor(t()*3);for(let g=0;g<y*4&&a.size<i.highlights.length+y;g++){let S=t.pick(A),_=t.pick(us);if(S===s.ships[0]&&_==="command")continue;let M=Math.min(n-10,S.die-4.5),v=Math.max(e+14,S.arrive+13);M<=v+2||o(S,_,t.range(v,M),!1)}i.highlights.sort((g,S)=>g.end-S.end);for(let g of i.fleets){let S=i.fleets[1-g.side];for(let[M,v]of g.ships.entries())if(!(v.rank===4||v.die<e+22)&&(M%3===0||M===1)){let E=Math.max(e+10,v.arrive+9,S.ships[0].arrive+6),C=Math.min(n-24,v.die-3);if(C<=E+1)continue;let b=t.range(E,C);if(b>=v.systems?.drive.down)continue;let T=S.ships.find(P=>P.rank<3&&P.arrive+1<b-4.1&&P.die>b+1)||S.ships.find(P=>P.arrive+1<b-4.1&&P.die>b+1&&(P.systems?.guns.down??1/0)>b);if(!T)continue;let R=t()<.5?-1:1,D=hi(0,R*(7+v.length*.134),R*(19+v.length*.31));v.maneuver.dodges.push({end:b,side:R,evasion:D}),i.raids.push({gun:T,target:v,kind:"missile",t:b-4.1,end:b,side:R,bias:t.range(-.5,.5),at:0,miss:D})}let _=g.plan==="swarm"?[.2,.55]:g.plan==="defense"?[.45,.75]:[.34,.67];for(let M of g.squadrons){if(M.index<3)M.mission=["strike","escort","hunt"][M.index];else{let v=t();M.mission=v<_[0]?"escort":v<_[1]?"hunt":"strike"}if(g===s&&M.index>=g.squadrons.length-2)for(let v of M.members)v.die=Math.max(v.arrive+10,t.range(n+2.2,Math.min(170.2,n+6.2)))}}for(let g of i.fleets){let S=i.fleets[1-g.side],_=S.squadrons.filter(E=>E.mission==="escort"),M=_.length?_:S.squadrons,v=0;for(let E of g.squadrons)E.mission==="hunt"&&(E.prey=M[v++%M.length])}i.raids.sort((g,S)=>g.t-S.t)}var cs={pincer:{fx:1,fz:1.48,cx:1,cz:1.38,br:1,weave:0},spearhead:{fx:1.58,fz:.42,cx:1.55,cz:.48,br:.84,weave:0},defense:{fx:.34,fz:.72,cx:.25,cz:.45,br:1.24,weave:0},swarm:{fx:1.26,fz:1.08,cx:1.15,cz:1.15,br:.94,weave:26}};function hs(i,t,e){let n=i.maneuver,s=i.f.sign,r=cs[i.f.plan]||cs.pincer,a=n.flank,o=i.rank<3,l=Tt(t,n.start,n.start+26),h=Tt(t,n.start+28,n.start+59),c=Tt(t,Math.min(i.link.down,i.f.blackout),Math.min(i.link.down,i.f.blackout)+12),u=Tt(t,n.retreat,n.retreat+22),d=Tt(t,n.start-2+n.turn,n.start+18+n.turn)*(1-Tt(t,n.start+52,n.start+84)),f=o?1:i.rank===3?.58:.15;if(n.slot){let A=Tt(t,Math.max(12,n.start-6),n.start+19)*(1-Tt(t,n.lead.die,n.lead.die+10))*(1-c);e.addScaledVector(n.slot,A),e.x-=s*.21*t*A,e.z+=s*t*(1.03*Math.sin(i.yaw)-.82*Math.sin(n.lead.yaw))*A}e.x+=s*(f*(68*r.fx*l+21*r.cx*h)-u*(i.rank===4?33:81)),e.z+=s*a*f*(91*r.fz*l-134*r.cz*h),r.weave&&(e.z+=f*r.weave*Math.sin(t*.12+i.phase)*l),e.z+=c*f*39*Math.sin(i.phase),e.x+=c*f*29*Math.cos(i.phase);let p=0;for(let{end:A,side:x,evasion:w}of n.dodges){let y=t-A;if(y<-3.8||y>6)continue;let g=Tt(y,-3.8,0)*(1-Tt(y,0,6));e.addScaledVector(w,g),p+=x*.31*g}return{yaw:(o?a*(.59*h-.38*l)+c*.54*Math.sin(i.phase):d*r.br*(i.rank===4?.78:1.04)+c*.32*Math.sin(i.phase))+u*.54,bank:p+.19*a*Math.sin(l*Math.PI)*f}}var on=hi();function ps(i,t,e,n){let s=i.systems?.drive.down??1/0,r=Math.max(0,t-s),a=t-r,o=hs(i,a,e.setScalar(0));if(hs(i,a-.05,on.setScalar(0)),on.subVectors(e,on).multiplyScalar(20),n.add(on),t>s){e.addScaledVector(n,r);let l=r-1.6*(1-Math.exp(-r/1.6));o.yaw+=.087*l,o.bank+=.18*Math.sin(l*.17)}return o}function ms(i,t){let e=Math.max(15,(i.firstShot??12.4)+8);for(let n of i.fleets){let s=i.fleets[1-n.side],r=new Map,a=new Map,o=i.events.filter(u=>u.gun.f===s&&u.gun.rank),l=0,h,c=0;for(let u of i.events){if(u.gun.f!==n||u.t<e||u.kill||u.kind==="gravity"||u.kind==="flak")continue;for(;c<o.length&&o[c].t<=u.t;){let f=o[c++];a.set(f.gun,f.t)}if(u.t>=l||!h||h.die<=u.end){l=u.t+t.range(5,9);let f=-1/0;for(let p of s.ships){if(p.arrive+1>u.t||p.die<=u.end)continue;let m=Object.values(p.systems||{}).filter(y=>ds(y,u.t)<100).length,A=Ll(1-(u.t-(r.get(p)??-100))/9,0,1),x=u.t-(a.get(p)??-100)<3?1.8:0,w=t()*3.6+p.rank*.35+m*.71+A+x+(p.rank===4?.62:0);w>f&&(f=w,h=p)}}let d=u.gun.rank?u.gun:u.gun.row.home;!h||h.die<=u.end||Se(d,u.t)||t()>.49||(u.target=h,u.focus=!0,r.set(h,u.t))}}i.events.push(...i.raids),i.events.sort((n,s)=>n.t-s.t)}var{clamp:be,lerp:Xm,smoothstep:Ym}=it,at=(i,t,e)=>new U(i,t,e);var Ol=[["driver","swarm"],["arc","vortex"],["prism","shard"]];var As=.72;var Ul=1.15,Fl={driver:[9.5,15],swarm:[15,22],arc:[8.5,13.5],vortex:[11,17],prism:[9.5,15],shard:[12,18]};function zl(i,t){let e={...i,pos:at(),vel:at(),rot:new W};return Q(e,t),e}var ui=new W,Ht=at(),ln=at(),de=at();function kl(i,t,e){ui.copy(i.rot).invert();let n=[.55,.19,Bt[i.f.family].core].map(r=>1/(r*i.length));Ht.subVectors(t,i.pos).applyQuaternion(ui),Ht.set(Ht.x*n[0],Ht.y*n[1],Ht.z*n[2]),de.subVectors(e,i.pos).applyQuaternion(ui),de.set(de.x*n[0],de.y*n[1],de.z*n[2]),ln.subVectors(de,Ht);let s=be(-Ht.dot(ln)/ln.lengthSq(),0,1);return Ht.addScaledVector(ln,s).lengthSq()<1}function gs(i,t){let e=[],n=at(),s=at(),r=at(),a=(o,l)=>o.arrive+6<l&&o.die>l+1.5&&!(o.ram&&l>o.ram.from-3)&&(o.systems?.guns.down??1/0)>l+.5;for(let o of i.fleets){let l=Ol[o.family],h=i.fleets[1-o.side].ships,c=l[1]==="swarm"&&o.plan==="swarm"?1:t()<.5?0:1;o.heavy=t()<.62?[l[c],l[1-c]]:[l[c]];for(let[u,d]of o.heavy.entries()){let f=new Map,p=i.firstShot+(u?t.range(13,21):t.range(4.5,9));for(;p<i.finale-5;){let m=new Map(i.ships.filter(b=>b.arrive+1<p&&b.die>p).map(b=>[b,zl(b,p)])),A=o.ships.filter(b=>m.has(b)&&a(b,p)&&(f.get(b)??-9)<p&&(d==="driver"?b.rank===3||b.rank===4:d==="arc"||d==="prism"?b.rank===2||b.rank===3:b.rank>=3)),x={swarm:9,vortex:4.4,shard:8,prism:2.6}[d]??1.4,w=h.filter(b=>m.has(b)&&b.arrive+3<p&&b.die>p+x),y=null,g=-1/0;for(let b of A)for(let T of w){let R=m.get(b),D=m.get(T);s.subVectors(D.pos,R.pos);let P=s.length();s.divideScalar(P);let L=s.dot(r.set(1,0,0).applyQuaternion(R.rot)),B=t()*.6+.16*T.rank;if(d==="driver"){if(L<.86||T.rank<2&&t()<.7)continue;B+=L*2}else if(d==="vortex"){if(L<.6||P>390)continue;B+=L*.7-P*.001}else if(d==="swarm"){if(P>430||T.rank<2)continue;B-=P*.0015}else if(d==="prism"){if(L<.3||P>360||T.rank<2&&t()<.6)continue;B+=L*.6-P*.001}else if(d==="shard"){if(P>430||T.rank<2)continue;B-=P*.0012}else{if(P>290)continue;B-=P*.0012,B+=.35*Math.min(3,w.filter(G=>G!==T&&m.get(G).pos.distanceTo(D.pos)<158).length)}B<=g||(n.copy(R.pos).addScaledVector(r.set(1,0,0).applyQuaternion(R.rot),d==="swarm"||d==="arc"||d==="shard"?0:R.length*.5),!(d!=="swarm"&&d!=="shard"&&[...m].some(([G,k])=>G!==b&&G!==T&&kl(k,n,D.pos)))&&(g=B,y={gun:b,target:T,d:P}))}let S=t.range(...Fl[d])*(u?1.5:1);if(!y){p+=Math.min(4,S*.4);continue}let{gun:_,target:M,d:v}=y,E=t()<.5?-1:1,C={t:p,gun:_,target:M,kind:d,side:E,at:t.range(-.3,.3),bias:t.range(-1,1),seed:Math.floor(t()*997)};if(d==="driver")e.push({...C,end:p+be(v/1350,.09,.3)});else if(d==="vortex")e.push({...C,end:p+be(v/92,1.9,4)});else if(d==="prism")e.push({...C,end:p+Ul});else if(d==="shard")e.push({...C,end:p+be(3.5+v/120,4.3,6.6)});else if(d==="swarm"){let b={...C,end:p+be(4.6+v/115,5.2,7.6)};for(let T=0;T<6;T++){let R=b.end+T*.23;if(R>M.die-.1)break;e.push({...b,t:p+T*.13,end:R,at:t.range(-.38,.38),bias:t.range(-1,1),side:T%2?-E:E,seed:b.seed+T*31,pack:T,lead:T?b:null})}}else{let b=[M],T=e.length;for(e.push({...C,end:p+.05,hop:0,until:p+As});b.length<5;){let R=m.get(b.at(-1)).pos,D=w.filter(B=>!b.includes(B)&&m.get(B).pos.distanceTo(R)<158).sort((B,G)=>m.get(B).pos.distanceTo(R)-m.get(G).pos.distanceTo(R))[0];if(!D)break;let P=b.length,L=p+P*.105;e.push({...C,t:L,end:L+.05,target:D,hop:P,from:e[T],until:p+As,at:t.range(-.3,.3),seed:C.seed+P*13}),T=e.length-1,b.push(D)}}f.set(_,p+8),p+=S}}}i.heavy=e.filter(o=>!o.hop&&!o.pack).sort((o,l)=>o.t-l.t),i.events=[...i.events,...e].sort((o,l)=>o.t-l.t)}var qm=at(),Qm=at(),Zm=at();var Jm=1/1.55;var $m=at(),Km=at(),jm=at(),tA=at();var eA=at();var{clamp:fe,smoothstep:vs}=it,Ct=(i,t,e)=>new U(i,t,e),Ms=i=>/^[3-6]-/.test(i),Mt=176,Gl=16,Hl=[.2,.31,.26],Vl=[.17,.2,.18],we=Ct(),Ee=Ct(),un=Ct();function di(i,t,e,n,s,r,a,o,l=un){let h=i.length*.34,c=s.length*.34,u=t.x-r.x,d=t.y-r.y,f=t.z-r.z,p=e.x*a.x+e.y*a.y+e.z*a.z,m=e.x*u+e.y*d+e.z*f,A=a.x*u+a.y*d+a.z*f,x=1-p*p,w=x>.01?fe((p*A-m)/x,-h,h):0,y=fe(A+p*w,-c,c);w=fe(p*y-m,-h,h),we.copy(t).addScaledVector(e,w),Ee.copy(r).addScaledVector(a,y),l.subVectors(Ee,we);let g=l.length();return g<.001?l.set(0,i.id<s.id?1:-1,0):l.divideScalar(g),g-_s(i,e,n,l)-_s(s,a,o,l)}function _s(i,t,e,n){let s=t.dot(n),r=e.dot(n),a=Math.sqrt(Math.max(0,1-s*s-r*r));return i.length*Math.hypot(s*.17,r*Vl[i.f.family],a*Hl[i.f.family])}function Wl(i,t,e,n){let s=fe(t+1,1,Mt-3),r=Math.min(Math.floor(s),Mt-3),a=s-r,o=1-a,l=o*o*o/6,h=(3*a*a*a-6*a*a+4)/6,c=(3*o*o*o-6*o*o+4)/6,u=a*a*a/6,d=-o*o/2,f=(3*a*a-4*a)/2,p=-(3*o*o-4*o)/2,m=a*a/2,A=(r-1)*3;e.x+=l*i[A]+h*i[A+3]+c*i[A+6]+u*i[A+9],e.y+=l*i[A+1]+h*i[A+4]+c*i[A+7]+u*i[A+10],e.z+=l*i[A+2]+h*i[A+5]+c*i[A+8]+u*i[A+11],n.x+=d*i[A]+f*i[A+3]+p*i[A+6]+m*i[A+9],n.y+=d*i[A+1]+f*i[A+4]+p*i[A+7]+m*i[A+10],n.z+=d*i[A+2]+f*i[A+5]+p*i[A+8]+m*i[A+11]}var cn=Ct(),hn=Ct(),q={bank:0,yaw:0,pitch:0,charge:0,turn:0,run:Ct()};function Ss(i,t,e,n){q.bank=q.yaw=q.pitch=q.charge=0;let s=i.systems?.drive.down??1/0,r=Math.min(t,s);if(cn.setScalar(0),hn.setScalar(0),Wl(i.lane,r,cn,hn),t>s&&cn.addScaledVector(hn,t-s),e.add(cn),n.add(hn),i.shoves)for(let o of i.shoves){let l=t-o.t;if(l<=0)continue;let h=Math.exp(-l/o.tau);e.addScaledVector(o.push,o.tau*(1-h)),(!i.ram||t<i.ram.from)&&n.addScaledVector(o.push,h),q.yaw+=o.yaw*(1-Math.exp(-l/2.6)),q.bank+=o.roll*Math.sin(l*1.15)*Math.exp(-l/3.4)}let a=i.ram;if(a&&t>a.from){let o=a.to-a.from,l=Math.min(1,(t-a.from)/o);e.addScaledVector(a.delta,l**2.2),q.run.copy(n).addScaledVector(a.delta,2.2/o),n.addScaledVector(a.delta,2.2*l**1.2/o),q.charge=vs(l,0,.82),q.bank+=.5*Math.sin(l*5.2)*l*(1-l*.4)}return q}var xs=i=>i.length**2.4;function bs(i){let t=i.ships,e=t.length,n=[],s=Ct();for(let a of t){a.lane=null;let o=[],l=[],h=[];for(let u=0;u<Mt;u++){let d=u-1,f=Ct();Q(a,Math.min(d,a.die)),f.copy(a.pos),d>a.die&&f.addScaledVector(a.vel,d-a.die),o.push(f),l.push(Ct(1,0,0).applyQuaternion(a.rot)),h.push(Ct(0,1,0).applyQuaternion(a.rot))}let c=Math.min(a.die,a.systems?.drive.down??1/0);n.push({u:a,path:o,keel:l,deck:h,down:c,now:o.map(u=>u.clone()),lane:new Float32Array(Mt*3),push:new Float32Array(Mt*3),from:Math.max(0,Math.floor(a.arrive)),to:Math.min(Mt-1,Math.ceil(Math.min(a.depart,a.die+Gl))+1)})}let r=26;for(let a=0;a<r;a++){for(let o of n)o.push.fill(0);for(let o=1;o<e;o++)for(let l=0;l<o;l++){let h=n[o],c=n[l],u=h.u,d=c.u,f=u.length+d.length,p=Math.max(h.from,c.from),m=Math.min(h.to,c.to,Math.ceil(Math.max(u.die,d.die))),A=u.f===d.f,x=A?.17*f+5:.12*f+5,w=xs(u),y=xs(d);for(let g=p;g<=m;g++){let S=h.now[g],_=c.now[g],M=f*.75+x+60,v=S.x-_.x,E=S.y-_.y,C=S.z-_.z;if(v*v+E*E+C*C>M*M)continue;let b=g-1,T=b<h.down,R=b<c.down;if(!T&&!R)continue;let D=di(u,S,h.keel[g],h.deck[g],d,_,c.keel[g],c.deck[g]),P=x;for(let[k,V]of[[u,u.length],[d,d.length]])b>=k.die?D-=Math.min(.3*V,(b-k.die)*.045*V):k.rank>1&&k.die<ot&&(P+=vs(b,k.die-13,k.die-2)*V*.24);let L=P-D;if(L<=0)continue;let B=L*(D<4?1:.3+.5*(L/(P+1))),G=T?R?y/(w+y):1:0;for(let[k,V]of[[h,-G],[c,1-G]])k.push[g*3]+=un.x*B*V,k.push[g*3+1]+=un.y*B*V*1.15,k.push[g*3+2]+=un.z*B*V}}for(let o of n){let l=o.u,h=[0,2,3,4,5][l.rank];Xl(o.push,h);let c=.62;for(let d=0;d<o.lane.length;d++)o.lane[d]+=o.push[d]*c;let u=fe(Math.floor(o.down+1),1,Mt-2);for(let d=0;d<Mt;d++){let f=Math.min(d,u)*3;o.now[d].set(o.lane[f],o.lane[f+1],o.lane[f+2]),d>u&&o.down<ot&&(s.set(o.lane[f]-o.lane[f-3],o.lane[f+1]-o.lane[f-2],o.lane[f+2]-o.lane[f-1]),o.now[d].addScaledVector(s,d-1-o.down)),o.now[d].add(o.path[d])}}}for(let a of n)a.u.lane=a.lane}var ys=new Float32Array(Mt*3);function Xl(i,t){for(let e=0;e<3;e++){for(let n=0;n<3;n++){let s=0,r=a=>i[fe(a,0,Mt-1)*3+n];for(let a=-t;a<=t;a++)s+=r(a);for(let a=0;a<Mt;a++)ys[a*3+n]=s/(2*t+1),s+=r(a+t+1)-r(a-t)}i.set(ys)}}var Yl=[[28,32,37,47,140,47,37,32,28,35,40,59,151,163,64,65,44,39,81,82,63,151,155,68,65,47,155,81,82,63,140,150,67,59,47,155,49,53,66,65,138,65,59,50,65,39,50,64,73,66,74,58,50,43,37,42,104,146,63,146,104,47,42,37,52,64,116,51,116,64,48,41,35,42,57,112,44,45,44,43,39,47,51,52,44,42,51,52,51,47,47,62,64,47,41,51,64,62,47,29,31,42,48,51,51,30,29,31,19,31,42,48,44,42,26,25,23],[35,39,46,138,60,138,46,39,35,49,57,147,157,93,157,147,59,48,106,90,143,154,91,154,143,59,52,106,90,134,148,89,148,134,57,52,58,63,74,95,95,99,69,57,50,44,53,70,74,92,96,65,54,48,45,51,104,146,90,146,104,50,45,46,51,64,116,87,116,64,50,46,44,44,58,112,78,85,51,47,41,60,62,59,56,65,72,58,62,60,61,66,69,94,124,87,62,66,61,40,68,64,126,153,126,67,68,44,32,35,47,121,144,121,54,39,36],[48,77,90,141,155,141,90,77,48,67,71,93,150,160,150,90,77,63,106,110,100,128,145,128,95,77,66,144,148,97,162,153,162,97,75,69,90,98,101,162,153,162,104,75,70,64,75,94,160,153,162,96,73,68,69,73,140,181,153,181,140,77,66,69,69,95,162,153,162,97,73,65,66,76,115,203,153,159,92,69,64,67,68,88,162,153,159,83,68,67,67,71,84,109,109,109,84,71,67,19,15,13,104,112,104,13,15,19,19,15,14,98,101,98,14,15,19],[39,44,56,128,182,128,66,44,39,55,63,74,149,192,149,78,65,51,56,59,82,152,178,152,81,60,53,50,59,84,173,190,173,83,61,54,56,84,116,173,180,173,82,61,57,49,68,116,173,189,173,80,60,53,56,68,116,180,151,180,92,59,52,54,70,116,173,150,173,83,56,53,55,84,116,213,189,173,72,55,54,62,64,84,173,148,173,69,64,62,62,66,88,173,178,173,63,66,62,42,69,64,147,177,147,53,69,38,27,58,64,95,140,48,42,33,31],[36,0,0,0,0,282,0,0,0,157,44,33,33,36,249,23,23,23,139,42,35,29,26,233,24,25,83,101,43,72,109,112,213,35,39,103,56,37,34,109,152,196,39,45,104,31,31,30,99,135,176,43,50,53,25,25,133,153,142,156,133,48,51,21,23,21,148,131,148,126,43,46,23,24,22,22,100,119,75,35,36,39,42,47,59,74,80,52,62,37,48,51,55,60,64,60,54,62,47,29,28,36,33,26,21,0,0,0,0,0,0,0,0,0,0,0,0],[38,126,0,78,88,63,0,126,0,55,116,51,78,89,62,52,116,27,52,78,58,65,76,69,58,75,30,48,46,45,70,83,50,41,45,47,44,42,45,128,169,41,45,51,55,38,37,36,34,199,41,48,57,60,31,31,30,185,273,185,46,54,57,27,28,40,180,268,180,41,48,51,28,29,51,124,260,137,35,40,41,39,42,48,79,248,59,48,41,37,48,51,55,60,220,59,54,50,47,30,23,34,28,194,0,0,0,0,0,0,0,0,99,0,0,0,0],[41,32,32,81,109,101,76,32,32,69,68,50,41,178,151,43,35,35,67,68,178,137,237,200,44,45,46,66,119,117,75,276,53,57,63,66,62,77,79,129,285,56,62,70,74,57,56,69,50,286,58,66,76,79,48,48,46,257,281,240,62,72,74,42,44,40,226,267,226,56,64,66,42,43,38,37,245,40,48,53,55,44,43,46,203,224,61,48,41,40,48,51,55,167,195,59,54,50,47,35,28,0,43,167,0,0,0,0,0,0,0,109,121,0,0,0,0],[39,22,22,22,105,22,22,22,22,60,233,42,32,177,30,37,35,30,57,212,126,118,220,51,34,35,35,54,57,185,107,258,52,46,51,54,50,49,158,133,283,46,51,58,62,44,43,93,106,302,63,54,63,67,37,37,36,262,307,262,52,60,63,32,33,31,250,301,250,46,54,56,33,34,30,30,291,33,40,44,46,39,42,48,59,273,61,48,41,37,48,51,55,60,237,59,54,50,47,32,24,0,42,197,0,0,0,0,0,0,0,0,131,0,0,0,0],[40,39,41,75,38,42,19,19,43,50,60,29,78,106,30,22,22,42,65,63,50,77,109,9,6,42,49,63,65,53,71,121,14,33,60,54,62,63,52,40,109,24,46,59,60,60,60,50,133,105,133,47,59,58,58,56,47,160,96,160,46,57,56,56,51,43,155,85,155,43,54,54,54,47,39,122,37,28,40,50,52,49,63,36,28,37,28,36,48,50,52,63,44,15,12,18,44,62,52,28,37,35,21,8,5,24,31,33,21,18,3,4,5,4,3,22,25],[0,0,0,114,120,0,0,0,0,5,5,119,102,109,2,2,1,1,9,10,127,110,106,109,112,5,5,30,134,131,115,112,111,110,24,22,21,136,132,111,107,107,116,19,17,23,25,123,148,105,148,115,20,18,30,32,182,175,104,175,182,109,22,14,15,163,160,97,160,163,105,13,9,10,101,157,93,94,106,6,5,77,68,93,92,102,89,99,68,77,80,85,73,85,83,82,45,85,80,56,31,35,77,84,72,35,31,56,0,0,0,61,68,0,0,0,0],[103,90,0,0,143,154,0,0,0,115,87,26,21,140,129,5,4,4,134,161,14,0,190,146,150,0,0,131,162,19,183,192,143,151,0,0,129,99,27,22,134,134,147,5,5,124,94,35,192,130,192,106,93,11,121,86,28,237,127,237,104,92,5,118,38,33,221,119,221,101,91,8,100,30,25,167,113,106,96,88,2,95,77,26,19,116,98,90,85,95,98,87,0,63,98,86,0,95,98,74,0,0,0,95,0,0,0,74,0,0,0,0,77,0,0,0,0],[34,56,29,118,136,107,12,29,34,93,44,31,83,121,101,25,31,28,117,50,40,37,112,37,40,50,90,116,52,42,92,117,92,42,169,107,113,176,216,90,254,256,42,187,106,110,185,216,261,254,260,217,185,103,107,175,213,248,254,255,207,183,101,92,42,191,171,113,171,191,169,98,81,39,32,149,97,29,32,39,84,83,72,30,27,100,27,29,72,83,86,88,23,22,83,22,23,88,86,62,21,17,15,75,15,16,21,62,12,12,10,9,61,9,10,12,11]];function fi(i,t,e,n){let s=Math.max(0,Math.min(12,Math.round((t+.45)/.075)))*9,r=Yl[i.f.family*4+i.rank-1],a=Math.atan2(Math.abs(n),e)/(Math.PI/8),o=Math.max(0,Math.min(7,Math.floor(a)));return(r[s+o]+(r[s+o+1]-r[s+o])*(a-o))/1e3*i.length}var ql=[[0,-340,-20,0,60,0,-420,0,0,40,0,-480,0,0,30,1,-380,10,-110,40,1,-350,0,-40,50,1,-330,10,-120,40,1,-420,0,-40,30,1,-430,10,-130,20,2,-330,10,120,40,2,-380,10,120,40,2,-350,0,40,40,2,-400,0,40,40,2,-440,10,120,20,3,-310,40,10,20,3,-350,40,20,10,3,-320,40,-30,10,4,-180,-10,0,70,4,-270,-10,0,60,4,-100,-10,0,40,5,-290,10,-120,40,5,-160,0,-40,50,5,-210,10,-110,30,5,-270,0,-40,30,5,-100,-10,-40,30,5,-230,0,-40,30,6,-260,10,110,40,6,-180,0,40,50,6,-190,10,120,30,6,-260,-10,40,30,6,-100,-10,40,30,7,-270,40,0,40,7,-210,40,0,40,7,-310,40,-30,20,7,-160,40,-20,10,7,-160,40,20,10,8,30,0,0,40,8,-40,0,0,40,8,90,-10,0,40,8,0,-30,-30,20,9,10,40,-90,30,9,0,-40,-110,30,9,10,-20,-50,30,9,40,-40,-90,30,9,-50,0,-40,30,9,40,20,-40,30,10,10,40,90,30,10,10,-40,100,30,10,30,-20,50,30,10,-20,20,40,30,10,40,20,40,30,10,50,40,110,20,11,40,40,20,10,11,0,40,30,10,11,60,40,20,10,11,-70,40,20,10,11,30,40,-30,10,11,0,40,-30,10,12,250,-10,0,40,12,150,0,0,40,12,300,0,0,40,12,200,0,0,40,13,170,30,-90,20,13,150,20,-40,20,13,130,30,-90,20,13,180,-10,-40,10,13,230,-10,-40,10,13,260,-10,-40,10,14,160,30,80,20,14,150,20,40,20,14,190,20,80,20,14,130,30,90,20,14,190,0,40,10,14,290,-50,40,10,15,280,40,20,20,15,280,40,-30,20,15,240,40,-20,10,15,240,40,10,10,15,170,40,-10,10,16,330,-10,0,40,16,410,0,-10,30,16,470,0,-10,30,16,390,0,30,20,16,430,10,30,20,16,310,30,-20,20,17,340,0,-40,20,17,380,0,-40,20,17,420,0,-40,10,17,310,30,-40,10,17,320,-40,-40,10,17,450,0,-40,10,18,390,0,40,10,18,420,0,40,10,18,350,-10,40,10,18,400,20,40,10,18,370,-10,40,10,18,350,10,40,10,19,310,40,20,20,19,310,40,-30,20],[0,-360,0,0,50,0,-420,0,0,50,0,-300,-10,0,50,0,-480,0,0,30,1,-340,-60,-110,40,1,-350,0,-50,40,1,-390,60,-110,30,1,-400,-60,-110,30,1,-340,60,-110,40,1,-410,-10,-50,30,2,-350,-60,100,30,2,-380,50,100,30,2,-350,-10,50,40,2,-330,60,110,30,2,-300,-60,100,30,2,-410,-60,100,30,3,-320,50,30,10,3,-320,50,-30,10,3,-320,50,0,10,3,-350,50,30,10,4,-250,20,0,80,4,-140,0,20,60,4,-80,0,-20,50,5,-170,0,-60,40,5,-280,-60,-110,40,5,-290,0,-50,40,5,-300,50,-100,30,5,-240,50,-100,30,5,-90,-10,-60,40,6,-160,0,50,50,6,-260,60,110,30,6,-250,-60,100,30,6,-270,-10,50,40,6,-90,-20,70,30,6,-200,60,100,20,7,-250,50,-10,50,7,-180,50,0,30,7,-300,80,0,20,7,-310,50,-20,20,8,60,0,0,50,8,-50,0,0,50,8,10,0,40,50,8,10,0,-40,50,8,120,-10,0,40,9,20,-30,-80,40,9,30,40,-100,30,9,-50,-10,-60,40,9,60,0,-50,40,9,0,40,-70,30,9,-10,40,-120,20,10,0,-30,80,40,10,10,40,100,30,10,60,-20,70,30,10,30,20,50,30,10,40,-40,110,30,10,-60,0,50,40,12,250,-20,0,50,12,130,0,-10,50,12,190,0,0,40,12,310,-10,20,60,12,280,30,-30,30,13,270,-10,-50,30,13,140,-20,-60,20,13,140,30,-90,20,13,190,-20,-60,20,13,180,30,-90,20,13,220,-10,-50,20,14,310,0,60,40,14,160,30,80,20,14,160,-20,60,20,14,210,-20,50,20,14,260,-10,50,30,14,320,-10,110,20,15,240,50,-20,10,15,270,50,-20,10,15,240,50,10,10,15,270,50,10,10,15,290,50,-20,10,15,290,50,10,10,16,350,0,-30,70,16,430,0,10,40,16,490,0,-20,30,16,490,-10,30,30,17,350,0,-70,50,17,460,0,-70,40,17,390,-10,-120,30,17,350,0,-130,30,17,410,0,-60,40,17,450,-10,-120,20,18,350,0,70,50,18,420,-10,110,40,18,450,0,70,40,18,360,0,130,30,18,490,0,100,20,19,320,50,-30,20,19,310,50,10,10,19,340,50,30,10,19,350,50,-30,10,19,310,50,30,10,19,330,50,0,10],[0,-320,20,10,90,0,-410,-10,-20,50,0,-410,-10,50,50,0,-450,40,-40,30,0,-450,40,30,30,0,-470,-50,-50,20,1,-420,0,-110,50,1,-360,0,-110,50,1,-490,0,-110,30,1,-310,-10,-70,60,2,-360,0,100,50,2,-430,0,110,50,2,-300,0,70,60,2,-490,0,110,30,3,-320,60,20,50,3,-440,60,40,20,3,-440,60,-50,20,3,-490,60,-50,10,3,-490,60,40,10,3,-410,60,-20,10,4,-200,10,0,90,4,-100,0,-10,70,4,-300,20,0,90,5,-230,0,-80,70,5,-130,-10,-80,70,5,-310,0,-70,70,5,-140,50,-140,20,5,-190,50,-140,20,5,-250,-50,-140,20,6,-120,0,70,70,6,-250,0,70,70,6,-60,-30,120,40,6,-200,40,130,30,6,-160,-40,130,30,6,-220,-50,140,20,7,-210,60,-20,60,7,-270,60,20,70,7,-220,130,20,30,7,-240,130,-20,30,7,-140,60,30,30,7,-140,60,-30,30,8,10,0,10,70,8,110,0,0,70,8,-70,0,-20,70,8,50,0,-60,70,9,60,0,-70,70,9,-20,10,-90,60,9,10,-50,-120,50,9,20,50,-130,40,9,-70,-30,-120,40,9,100,-40,-130,30,10,30,0,80,60,10,-20,50,120,40,10,120,0,70,70,10,0,-50,120,50,10,30,50,130,40,10,-60,0,70,70,11,-70,60,-50,10,11,-40,60,-50,10,11,-20,60,-30,10,11,-60,60,-20,10,11,-40,60,0,10,11,-60,60,20,10,12,250,0,-10,70,12,150,0,-10,70,12,190,0,60,60,13,180,20,-90,60,13,260,-10,-70,50,13,110,0,-90,50,13,200,-40,-130,30,13,130,50,-140,30,13,170,70,-180,20,14,180,10,80,60,14,270,-10,70,50,14,190,-40,130,30,14,150,50,130,30,14,220,40,130,30,14,130,60,80,20,15,150,60,60,20,15,130,60,-50,10,15,150,60,-20,10,15,240,60,-20,10,15,270,60,-20,10,15,240,60,10,10,16,320,0,-10,70,16,430,0,-60,30,16,490,0,-60,30,16,390,-10,60,20,16,440,-10,60,20,16,490,0,60,20,17,350,0,-80,40,17,440,0,-70,40,17,300,20,-70,40,17,310,-30,-80,30,17,390,-30,-80,20,17,390,30,-80,20,18,360,0,80,40,18,440,0,70,30,18,320,30,70,30,18,410,-30,70,20,18,410,30,70,20,18,330,-40,70,20,19,300,60,-20,10,19,320,60,0,10,19,300,60,20,10,19,320,60,-30,10,19,320,60,20,10],[0,-380,0,30,60,0,-390,0,-40,60,0,-320,0,-10,60,0,-450,-10,40,40,0,-310,-10,60,40,1,-350,0,-150,50,1,-430,0,-140,40,1,-400,-10,-80,20,1,-340,-10,-80,20,1,-480,0,-140,20,1,-400,-30,-170,20,2,-390,0,140,40,2,-440,0,140,40,2,-330,0,140,40,2,-360,-10,80,30,2,-280,-20,140,30,2,-310,-10,80,20,4,-190,10,-30,60,4,-280,0,-20,60,4,-120,0,40,60,4,-230,-10,50,50,4,-110,0,-30,60,5,-230,-20,-150,40,5,-150,-20,-150,40,5,-300,20,-130,30,5,-110,20,-140,40,5,-210,0,-80,40,5,-290,-20,-140,30,6,-210,10,120,40,6,-80,0,120,40,6,-120,20,140,40,6,-260,-20,150,40,6,-180,-20,150,40,6,-110,-30,150,30,7,-230,70,-50,30,7,-160,70,-50,30,7,-200,120,-50,20,7,-250,110,-50,20,7,-200,70,30,10,7,-200,70,60,10,8,-30,0,-10,60,8,90,0,20,60,8,40,0,-50,60,8,20,0,40,60,8,-60,20,50,40,9,0,-30,-130,60,9,40,30,-140,50,9,80,-20,-150,40,9,-80,-20,-150,40,9,-20,40,-150,40,9,40,0,-80,60,10,30,-30,130,60,10,-10,30,110,50,10,120,-30,140,30,10,50,40,140,40,10,130,20,140,40,10,-40,-30,140,30,11,-40,60,40,10,11,40,60,40,10,11,-70,60,10,10,11,-20,60,10,10,11,10,60,10,10,11,60,60,10,10,12,240,0,10,70,12,130,0,0,60,12,180,0,-50,50,12,300,-10,-40,50,12,170,0,60,40,13,150,30,-140,40,13,160,-20,-150,40,13,240,-30,-140,30,13,230,20,-140,30,13,280,-30,-140,30,13,110,-30,-140,30,14,140,30,140,40,14,210,20,130,30,14,290,-20,140,30,14,190,-30,140,30,14,270,20,140,30,14,250,-30,130,30,15,190,60,60,20,15,140,60,70,20,15,120,70,30,10,15,190,70,20,10,15,140,70,10,10,15,160,70,30,10,16,320,0,0,60,16,450,0,0,30,16,400,0,10,30,16,500,0,0,20,16,430,40,30,20,16,380,30,30,30,17,340,-20,-130,30,17,320,20,-130,30,17,370,20,-140,30,17,400,-30,-130,20,17,300,-30,-140,30,17,290,30,-170,20,18,350,20,130,30,18,360,-20,130,30,18,410,-30,120,20,18,450,10,110,10,18,400,20,110,10,18,420,20,130,10,19,310,60,-10,10,19,330,60,10,10,19,330,60,-20,10,19,300,60,10,10,19,350,60,10,10],[0,-360,0,0,30,0,-320,10,0,30,0,-420,0,0,20,1,-430,-90,-260,20,1,-460,-90,-260,20,1,-390,-80,-240,10,1,-360,-80,-230,10,2,-450,-90,260,20,2,-320,-70,220,20,2,-420,-90,250,20,2,-360,-80,230,10,2,-390,-80,240,10,3,-300,70,0,10,3,-300,100,0,10,3,-360,40,0,10,3,-330,40,0,10,3,-300,40,0,10,3,-330,80,0,10,4,-210,10,-10,60,4,-130,-10,0,40,4,-280,0,0,30,4,-80,-10,0,40,4,-280,-60,0,20,4,-250,10,50,30,5,-150,-50,-160,30,5,-190,20,-90,20,5,-150,10,-100,30,5,-200,-60,-170,30,5,-230,10,-80,20,5,-260,-70,-190,20,6,-100,-50,140,40,6,-150,10,110,30,6,-180,-60,170,30,6,-220,10,80,20,6,-60,10,100,30,6,-250,-70,190,20,7,-230,60,0,20,7,-190,40,0,20,7,-270,50,0,10,7,-260,80,-10,10,7,-240,40,40,10,7,-210,40,40,10,8,-50,-20,0,30,8,20,-10,0,30,8,80,-10,0,30,8,-20,10,0,20,8,-10,-40,0,20,8,120,-20,50,20,9,30,-30,-100,40,9,-10,40,-110,40,9,-20,-30,-110,50,9,60,40,-110,40,9,-100,-50,-140,40,9,80,-30,-90,40,10,50,-30,100,40,10,-10,-40,110,50,10,0,40,110,40,10,100,0,90,40,10,50,50,100,30,10,-40,10,100,40,12,270,0,0,50,12,200,0,0,30,12,140,-10,0,30,12,190,-10,40,30,12,190,-10,-40,30,12,130,-20,-50,20,13,140,-20,-70,40,13,210,-10,-60,30,13,100,-40,-100,30,13,110,0,-110,20,14,150,-20,70,30,14,200,-20,60,30,14,120,-40,90,20,14,240,-10,60,10,15,270,40,-30,10,15,260,40,0,10,15,280,40,20,10,15,290,40,-10,10,16,320,0,-10,30,16,320,0,30,20,16,300,0,-50,20,16,360,20,0,10,16,360,0,-20,10,16,350,0,20,10],[0,-320,10,-10,40,0,-390,0,0,30,0,-390,0,60,30,0,-330,0,40,30,0,-410,0,-60,30,0,-430,0,60,30,1,-400,0,-70,30,1,-460,0,-70,20,1,-340,0,-70,20,2,-400,0,70,20,2,-450,0,70,20,2,-350,0,70,20,3,-360,60,-40,10,3,-330,60,-30,10,3,-390,80,-40,10,3,-410,100,-40,10,3,-340,60,30,10,3,-300,60,30,10,4,-190,0,-10,50,4,-100,-10,0,40,4,-280,0,-20,50,4,-190,10,50,30,4,-270,0,50,20,4,-140,10,50,20,5,-110,10,-120,30,5,-190,10,-70,30,5,-160,10,-130,20,5,-140,20,-80,20,5,-120,10,-170,20,5,-110,10,-80,20,6,-60,0,130,40,6,-110,10,130,30,6,-190,10,70,30,6,-160,10,120,20,6,-130,20,80,20,6,-90,10,180,20,8,-30,-10,0,40,8,30,-20,0,40,8,100,-10,0,40,8,-80,-30,0,40,8,120,10,40,30,9,10,50,-150,40,9,-50,0,-140,50,9,20,-50,-150,40,9,70,30,-140,30,9,70,-40,-140,30,9,60,20,-270,20,10,30,40,140,40,10,40,-40,140,40,10,-50,0,140,50,10,90,10,130,30,10,-10,-70,130,30,10,100,-40,130,30,12,260,0,0,50,12,150,0,0,30,12,190,0,-10,30,12,120,10,-50,30,12,150,10,50,20,12,200,0,50,20,13,200,10,-100,30,13,240,10,-230,30,13,110,-10,-130,30,13,150,20,-90,20,13,170,10,-250,20,13,240,10,-150,20,14,210,10,130,30,14,290,0,200,30,14,220,10,230,30,14,170,10,90,20,14,160,10,130,20,14,170,10,240,20,16,320,0,-10,30,16,320,0,30,20,16,300,-20,-40,20,16,440,0,60,10,16,360,20,10,10,16,440,0,-60,10,17,350,0,-170,30,17,300,0,-200,30,17,400,0,-120,30,17,430,-10,-80,20,18,360,0,160,30,18,400,0,120,30,18,430,-10,80,20],[0,-310,10,-10,60,0,-400,0,-10,30,0,-440,-30,70,30,0,-310,10,70,30,0,-440,-10,-80,30,0,-380,40,0,20,1,-360,-20,-150,30,1,-410,-10,-110,30,1,-340,10,-180,30,1,-300,140,-100,20,1,-330,160,-110,20,1,-310,20,-100,20,2,-310,-10,180,40,2,-390,-10,120,30,2,-270,10,220,40,2,-360,0,150,30,2,-300,10,110,20,2,-420,-20,90,30,3,-270,110,80,20,3,-350,60,-10,10,3,-320,60,-10,10,3,-300,60,0,10,3,-350,60,10,10,3,-330,60,10,10,4,-160,0,0,70,4,-260,-10,0,50,4,-80,-10,0,60,4,-310,10,-80,30,4,-190,10,-80,30,4,-190,10,80,30,5,-150,10,-250,50,5,-280,-20,-210,40,5,-290,0,-160,40,5,-210,-10,-220,40,5,-230,10,-150,30,5,-190,10,-110,30,6,-130,-20,250,40,6,-90,10,250,50,6,-190,0,240,50,6,-260,0,210,40,6,-60,0,180,40,6,-130,10,130,20,7,-230,80,-60,20,7,-210,60,30,30,7,-240,90,60,20,7,-260,100,-80,20,7,-210,60,-30,20,7,-270,60,0,10,8,0,-10,0,50,8,70,-10,0,50,8,-70,-30,-10,50,8,-50,30,-10,30,9,20,-30,-210,60,9,-60,10,-250,50,9,0,70,-190,40,9,40,40,-210,60,9,-40,10,-180,40,9,10,-100,-180,30,10,100,0,220,50,10,20,-20,220,60,10,30,60,190,40,10,20,-100,180,30,10,80,-50,190,40,10,-40,-30,170,40,12,250,0,10,50,12,150,0,0,40,12,280,10,-40,30,12,200,-10,-20,30,12,110,-40,-10,30,12,310,10,10,30,13,180,0,-200,50,13,100,-10,-210,50,13,250,0,-190,40,13,90,-60,-180,30,13,130,-40,-160,20,13,110,50,-230,20,14,180,0,200,40,14,290,10,160,40,14,230,0,190,40,14,140,-30,200,30,14,210,0,140,20,14,130,-40,150,20,16,330,10,-10,30,16,310,-10,20,30,16,300,-10,-30,30,16,370,20,0,10,17,310,10,-160,40,17,370,10,-130,30,17,420,10,-120,20,17,450,10,-110,20,18,370,10,130,30,18,330,0,150,30,18,420,10,120,20,18,460,10,100,10],[0,-330,10,10,50,0,-410,0,0,30,0,-300,10,70,30,0,-310,10,-50,30,0,-470,0,40,10,0,-390,40,0,10,1,-340,10,-170,30,1,-410,0,-120,20,1,-380,10,-150,20,1,-430,10,-100,20,1,-290,160,-100,10,1,-380,-20,-150,10,2,-310,10,180,30,2,-350,10,160,30,2,-290,10,140,30,2,-270,20,210,30,2,-290,10,100,20,2,-390,0,130,10,3,-290,120,70,20,3,-290,120,-70,20,3,-270,80,60,20,3,-320,140,-80,10,3,-340,180,-80,10,3,-320,140,80,10,4,-180,0,0,50,4,-120,-10,0,50,4,-260,10,10,50,4,-180,20,-60,40,4,-130,30,80,40,4,-130,30,-80,40,5,-190,10,-240,40,5,-250,10,-220,40,5,-220,10,-140,30,5,-130,10,-170,30,5,-110,10,-270,40,5,-140,30,-100,40,6,-90,10,260,40,6,-180,10,240,40,6,-60,0,210,40,6,-140,30,100,40,6,-90,10,140,30,6,-230,10,220,40,7,-200,80,80,20,7,-200,70,-80,20,7,-260,80,-60,20,7,-260,70,50,20,7,-120,70,80,20,7,-220,100,-80,20,8,-70,-10,10,60,8,60,-20,0,40,8,0,-10,0,40,8,-50,10,-70,30,8,110,-10,0,40,8,-50,10,80,30,9,-10,10,-240,80,9,30,10,-140,30,9,40,-80,-230,30,9,-100,10,-270,40,9,-60,10,-110,30,9,80,20,-200,30,10,30,10,210,100,10,130,0,270,30,10,-40,10,110,20,12,260,0,-10,50,12,140,-10,0,40,12,200,0,0,40,12,240,-10,50,20,12,290,10,40,20,13,140,-10,-270,30,13,200,0,-260,30,13,100,0,-290,30,13,110,-40,-200,30,13,250,-20,-240,30,13,100,0,-200,30,14,190,-20,250,30,14,270,-10,220,30,14,230,-10,240,30,14,320,0,200,20,14,210,-20,150,20,14,170,10,270,30,16,320,0,-10,30,16,320,0,30,20,16,300,-20,-40,20,16,480,0,-60,10,16,480,0,60,10,16,360,20,0,10,17,320,-10,-200,20,17,290,-20,-220,30,17,360,-10,-180,20,17,400,-10,-150,20,17,340,-30,-190,20,17,340,10,-190,20,18,350,-10,180,20,18,390,-10,150,20,18,430,-10,120,20,18,370,-30,170,20,18,330,-30,190,20,18,450,0,100,20],[0,-330,20,0,30,0,-400,10,0,20,0,-370,30,-10,20,0,-330,-40,0,10,0,-430,20,20,10,0,-430,-30,0,10,1,-380,-20,-60,20,1,-340,-20,-70,10,1,-430,-20,-60,10,1,-410,-20,-70,10,1,-450,-20,-60,10,1,-320,-20,-60,10,2,-390,20,60,20,2,-340,20,60,20,2,-430,20,60,20,2,-310,20,60,20,2,-310,0,100,10,2,-480,20,60,10,3,-320,40,0,30,3,-360,40,-10,20,3,-400,40,0,10,4,-150,-30,0,40,4,-230,20,0,40,4,-100,20,0,40,4,-230,-30,0,30,4,-160,20,0,40,4,-280,20,0,40,5,-200,0,-90,30,5,-140,0,-90,20,5,-250,0,-100,20,5,-100,0,-90,20,5,-300,0,-100,10,5,-300,-20,-70,10,6,-210,0,90,30,6,-120,0,90,20,6,-160,0,90,20,6,-80,0,90,20,6,-260,0,100,20,6,-60,40,110,20,7,-240,40,0,30,7,-170,40,0,30,7,-110,40,0,20,7,-70,40,0,20,7,-280,40,0,30,7,-130,40,-30,10,8,-20,20,0,40,8,60,20,0,40,8,-50,-30,0,30,8,20,-30,0,30,8,90,-30,0,30,8,110,20,0,40,9,10,-50,-120,30,9,10,50,-120,30,9,50,-50,-120,30,9,50,50,-120,30,9,-50,-50,-110,20,9,-40,40,-120,20,10,20,-60,120,30,10,10,50,120,30,10,-20,-50,120,30,10,70,40,110,20,10,70,-40,110,20,10,-30,40,110,20,11,-30,40,0,20,11,20,40,0,20,11,70,40,0,20,11,110,40,0,20,11,-60,40,-20,20,12,180,0,0,40,12,250,-20,0,30,12,120,-30,0,30,12,280,30,0,30,12,290,-30,0,30,12,230,20,0,30,13,140,30,-100,10,13,170,30,-110,10,13,100,-40,-110,10,13,120,30,-100,10,13,190,30,-100,10,14,160,30,100,10,14,180,30,100,10,15,270,40,0,20,15,150,40,0,20,15,300,40,0,20,15,240,40,-10,20,15,190,40,0,10,15,210,40,0,10,16,310,-30,0,30,16,360,10,0,20,16,380,-20,0,20,16,330,20,0,20,16,350,-20,0,20,16,410,10,0,10,19,320,40,0,10],[0,-310,10,60,10,0,-450,0,-60,10,0,-420,0,-60,10,0,-290,30,60,10,0,-450,0,60,10,0,-420,0,60,10,1,-340,0,-90,20,1,-390,10,-90,20,1,-320,40,-80,20,1,-350,30,-80,20,1,-420,10,-90,20,1,-320,-20,-80,20,2,-330,10,80,30,2,-390,10,80,20,2,-300,50,80,20,2,-320,-30,80,20,2,-270,90,70,20,2,-420,10,80,20,3,-330,90,60,10,3,-300,90,60,10,3,-270,90,60,10,4,-120,-10,-60,50,4,-110,10,60,50,4,-220,10,-60,60,4,-230,0,60,50,4,-110,0,0,30,4,-140,-80,60,20,5,-220,0,-70,50,5,-110,20,-70,40,5,-140,-30,-80,30,5,-280,10,-80,40,5,-240,60,-80,30,5,-160,40,-80,30,6,-220,0,70,40,6,-110,10,70,40,6,-280,0,80,30,6,-170,30,80,30,6,-120,-60,70,30,6,-230,50,80,30,7,-130,60,-60,10,7,-100,60,-60,10,7,-190,60,60,10,7,-160,60,60,10,7,-130,60,60,10,7,-100,60,60,10,8,0,0,60,50,8,10,10,-60,50,8,-70,0,-60,50,8,30,0,0,30,8,-20,-70,-60,20,8,-70,-80,-60,20,9,10,0,-80,30,9,-20,-80,-130,30,9,-10,60,-130,30,9,-60,-10,-80,30,9,30,-80,-130,30,9,40,70,-130,30,10,20,10,70,30,10,20,90,130,30,10,40,-70,130,30,10,-10,-70,130,30,10,90,-10,70,30,10,-50,-20,70,30,11,0,50,60,20,11,-50,60,-60,10,11,-20,60,-60,10,11,10,60,-60,10,11,40,60,60,10,11,40,50,-60,10,12,200,10,50,40,12,240,-30,0,40,12,250,30,0,30,12,300,20,0,30,12,200,-10,-60,30,12,290,-10,60,20,13,150,0,-70,30,13,230,0,-70,30,13,120,-40,-70,20,13,180,40,-70,20,13,180,-30,-70,20,13,130,40,-70,20,14,240,0,70,30,14,160,0,70,30,14,190,40,70,20,14,290,0,70,20,14,140,-40,70,20,14,190,-30,70,20,15,290,60,0,20,15,250,60,0,20,15,320,60,-10,20,15,220,50,-10,20,15,310,80,20,10,15,160,50,60,10,16,340,-10,0,30,16,300,-60,0,30,16,330,30,0,30,16,340,0,60,20,16,390,0,60,20,16,340,-50,0,20,17,310,-10,-70,10,17,340,0,-70,10,17,310,10,-70,10,17,370,-10,-70,10,18,350,0,70,20,18,320,-20,70,10,18,380,0,70,10,18,320,0,70,10,19,340,50,0,20],[0,-350,10,0,20,0,-310,40,0,10,0,-470,-40,-80,10,0,-440,-40,-80,10,0,-310,-20,80,10,0,-470,-40,80,10,1,-410,-30,-120,30,1,-350,-30,-110,20,1,-460,0,-100,10,1,-450,-40,-150,10,1,-460,0,-140,10,1,-320,80,-160,10,2,-330,-20,110,30,2,-410,-30,110,30,2,-290,-10,170,20,2,-370,-30,110,20,2,-290,-10,110,30,2,-290,80,150,10,3,-300,90,0,30,3,-390,80,0,30,3,-350,90,0,20,3,-270,120,0,20,3,-270,130,60,10,3,-290,130,-60,10,4,-90,20,0,30,4,-180,20,0,30,4,-120,-10,80,30,4,-130,-70,60,20,4,-260,10,-10,20,4,-220,-20,-80,20,5,-200,-20,-110,40,5,-270,-20,-110,40,5,-130,-20,-100,40,5,-270,-10,-180,20,5,-260,-80,-120,20,5,-270,80,-150,20,6,-120,-10,100,40,6,-230,-20,100,40,6,-180,-20,100,40,6,-280,-20,110,30,6,-50,60,180,20,6,-70,-20,100,30,7,-150,90,0,30,7,-220,90,0,30,7,-80,90,0,30,7,-260,90,0,30,7,-240,130,60,20,7,-190,60,-10,20,8,0,-20,80,30,8,-20,-10,-80,30,8,90,-10,80,30,8,50,-10,-80,30,8,-10,20,0,30,8,-50,-20,80,30,9,-20,-20,-100,30,9,30,70,-190,30,9,0,-70,-190,30,9,-60,-20,-110,30,9,50,-20,-100,30,9,-30,60,-190,30,10,20,70,190,30,10,20,-70,190,30,10,-20,-20,100,30,10,40,-20,100,30,10,100,-10,90,30,10,-20,-70,190,30,11,-10,90,0,30,11,60,80,0,30,11,120,80,0,20,11,-50,70,0,30,12,170,-10,-80,30,12,160,-10,80,30,12,240,-10,80,30,12,250,-10,-80,30,12,240,-80,0,20,12,300,0,70,20,13,140,-10,-90,30,13,180,-10,-90,30,13,240,-10,-90,20,13,90,-50,-180,20,13,270,-10,-90,20,13,100,-30,-90,20,14,150,-10,90,30,14,210,-10,90,20,14,250,-10,90,20,14,160,30,150,10,14,290,-10,90,10,14,180,30,150,10,15,260,80,0,20,15,300,80,0,20,15,170,70,0,20,15,220,70,-10,20,15,140,70,-10,20,15,260,80,-30,10,16,310,-80,0,20,16,320,-10,-70,20,16,340,-10,70,20,16,350,-10,-80,20,16,390,0,-70,10,16,380,-10,70,10,17,310,-10,-90,10,17,340,-10,-90,10,17,370,-10,-90,10,18,350,0,90,10,18,320,-10,90,10,19,340,70,-10,20],[0,-330,0,0,30,0,-380,10,0,30,0,-390,0,90,20,0,-420,10,0,20,0,-300,30,0,30,0,-310,0,90,20,1,-380,-10,-100,30,1,-330,0,-100,20,1,-420,0,-100,20,1,-450,-40,-100,10,1,-440,-10,-130,10,1,-440,30,-120,10,2,-380,0,100,20,2,-410,-10,100,20,2,-310,-10,100,10,2,-420,20,110,10,2,-340,-10,100,10,2,-440,-10,130,10,3,-280,80,0,20,3,-320,80,0,10,3,-350,80,0,10,4,-150,10,0,40,4,-250,-10,0,40,4,-100,-10,0,40,4,-80,0,80,30,4,-200,10,0,40,4,-150,0,80,30,5,-90,130,-160,20,5,-120,70,-240,20,5,-250,0,-100,20,5,-200,0,-100,20,5,-130,0,-100,20,5,-150,-130,-160,20,6,-90,70,240,20,6,-60,60,130,20,6,-100,-70,240,20,6,-90,120,160,20,6,-120,-130,160,20,6,-210,-10,100,20,7,-210,90,0,20,7,-70,150,-60,20,7,-160,90,0,20,7,-110,80,0,20,7,-250,70,0,20,7,-130,150,-60,20,8,-10,0,0,40,8,40,0,0,40,8,90,-10,0,30,8,-70,0,-10,40,8,-30,0,80,30,8,-10,0,-80,30,9,-10,80,-140,30,9,0,-110,-150,30,9,60,70,-140,30,9,30,-80,-140,30,9,-40,-60,-140,20,9,-110,-70,-240,20,10,20,-80,140,30,10,40,80,140,30,10,-20,70,140,30,10,10,110,140,30,10,-40,-60,140,20,10,-10,-110,140,20,11,-30,70,0,20,11,-20,150,-60,20,11,10,70,-10,10,11,40,70,0,10,11,70,70,0,10,11,-10,150,60,10,12,160,0,-10,30,12,220,10,0,30,12,290,0,0,30,12,150,0,-80,20,12,260,-70,-10,20,12,210,0,-70,20,13,80,-70,-140,20,13,140,30,-130,10,13,170,30,-140,10,13,110,-50,-130,10,13,120,30,-130,10,13,190,30,-130,10,14,160,30,130,10,14,180,30,130,10,15,290,70,0,20,15,250,70,0,20,15,320,60,0,20,15,220,60,0,20,15,150,70,0,10,16,330,0,0,20,16,310,-70,0,20,16,380,0,0,20,16,340,-60,-10,20,16,420,0,0,10,16,300,0,-70,10,19,330,60,-10,20]],Ql=["*62*MIAAAAMMAB*6*g*93*EAAAAACYAwAAAIARAAAAgAMcAAAAOMABAAAAAwkAAACAOQAAAAAYAQ*84*CYAwAAAIAZAAAAgAMcAAAAOMABAAAAAQgAAACAOQAAAACYAQ*76*CAEAAAAACYAwAAAPj/AwAAwP8/AAAA/P8DAACA/z8AAACw/wEAAACYAQ*76*CAEQAAAICfHwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAACYAw*84*D8AwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAAAw*85*ID/HwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAABw*85*ID/HwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAABQAQ*78*CQAAAID/HwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAAD8Aw*78*CQAAAAD8BwAAAPj/AwAAwP8/AAAA/P8DAACA/z8AAAD4/wEAAAD8AwAAAAAP*72*CQAAAAD8BwAAAPj/AQAAgP8/AAAA+P8DAACA/z8AAADw/wAAAAD8AwAAAIAfAAAAAPAB*70*D8AwAAAPj/AQAAgP8fAAAA+P8BAACA/x8AAADAPwAAAAD4AwAAAIAfAAAAAPABAAAAABsAAAAAsAEAAAAACQ*48*D9HwAAAPj/AQAAgP8fAAAA+P8BAAAA/w8AAADgfwAAAAD8AwAAAIAfAAAAAPABAAAAABsAAAAAsAEAAAAACQ*42*BAAAAMD/PwAAAPz/AwAAwP8/AAAA+P8DAACA/x8AAAD4/wEAAAD8BwAAAIAfAAAAAPABAAAAABsAAAAAsAEAAAAACQ*47*MD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAID9MwAAAIAfAAAAAPABAAAAAB8AAAAA8AE*47*DAAQAAAMD9PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAADc/wMAAID9MQAAAIAfAAAAAPABAAAAAB8AAAAA8AE*47*DAPwAAAMD/PwAAAPz/AwAAgP8/AAAA/P8DAADA/z8AAAD8/wMAAID9NwAAAIAfAAAAAPABAAAAABsAAAAAk*49*CAPwAAAMD/PwAAAPz/AwAAwP8/AAAA+P8BAADA/z8AAAD8/wMAAID8FwAAAIAfAAAAAP*8*k*55*CABwAAAMD9PwAAAPz/AwAAwP8/AAAA+P8DAADA/z8AAAD8/wMAAID9EwAAAIAf*70*CABwAAAMD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAID9NwAAAAAP*70*BAMQAAAMD/PwAAAPz/AwAAgP8/AAAA/P8DAADA/z8AAAD8/wMAAID9Nw*78*EAAAAMD/PwAAAPz/AwAAgP8/AAAA+P8BAADA/z8AAAD8/wMAAID8Fw*78*EAAAAMD9OwAAAPz/AwAAwP8/AAAA+P8BAADA/z8AAAD8/wMAAID4Ew*83*MD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAID5Mw*83*MD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAID5Mw*68*CAATgAAAA8gAcAAMD/fwAAAPz/AwAAgP8/AAAA+P8DAADA/z8AAAD8/wcAAMD/fwAAAByAAw*60*CAATgAAAA8gAcAAMD/fwAAAPz/AwAAwP8/AAAA+P8BAADA/z8AAAD8/wcAAMD/fwAAAByAAw*60*CAATgAAAA8gAcAAMD/fwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wcAAMD/fwAAAByAAw*60*CAATgAAAA8gAcAAMD/fwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wcAAMD/fwAAAByAAw*75*MD/PwAAAPj/AwAAgP8fAAAA/P8DAADA/z8AAAD8/wMAAIB/Pw*83*MD/PwAAAPz/AwAAwP8/AAAA+P8DAACA/z8AAAD4/wMAAADw*85*MD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAIB5Mw*83*MD9OwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAPC//w*83*ID9GwAAAPj/AwAAgP8fAAAA/P8DAADA/z8AAAD8/wMAAPA//wAAAAIAD*76*MD9OwAAAPz/AwAAwP8/AAAA+P8BAACA/z8AAAD8/wMAAPA//wAAAAIAD*76*MD9OwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAPAv/wAAAAIAD*76*MD5OQAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAIABM*84*MD9OwAAAPz/AwAAgP8/AAAA/P8DAADA/z8AAAD8/wMAAIBhM*85*D+BwAAAPD/AAAAAP8PAAAA+P8DAADA/z8AAAD8/wMAAIDwE*85*D+BwAAAPD/AAAAAP8PAAAA8P8AAAAA/w8AAADg/wAAAADw*86*D2BgAAAOD/AAAAAP4PAAAA4P8AAAAA/g8AAADgfwAAAADw*86*D+BgAAAOD/AAAAAP4PAAAA4P8AAAAA/g8AAADgfwAAAADw*86*D+BgAAAOD/AAAAAP4PAAAA4P8AAAAA/g8AAADgfwAAAADw*87*MAgAAAOB/AAAAAP4PAAAA8P8AAAAA/g8AAADgY*96*gAAAOBwAAAAAF4PAAAA8PcAAAAADg8AAADgY*100*OBwAAAAAF4PAAAA4PcAAAAADg8AAADgY*100*OBgAAAAAF4HAAAA4HcAAAAADgcAAADAY*100*MBgAAAAAF4HAAAA4HcAAAAADgcAAABAI*100*OBwAAAAAF4HAAAA4HcAAAAADgc*106*MBgAAAAAF4HAAAA4HcAAAAADgc*114*FwDAAAAwDcAAAAADAM*115*wDAAAAwD*6*DAM*53*","*185*IAxAAAAwJwzAAAAjBAD*113*MAxAAAAwJwzAAAAjDAD*113*Nw/BwAA4P17AAAA3r8HAADg+Xk*106*N6/BwAA4P37AAAA3r8PAADg+XsAAACMCAM*91*D4AQAAAN7/BwAA4P//AAAA/v8PAADg/f8AAACcHwc*91*D4AQAAAN7/BwAA4P//AAAA/v8PAADg/f8AAADcPwc*91*D4AQAAAN7/BwAA4P3/AAAA3v8PAADg/X8AAADcPwc*91*DwAQAAAN6/BwAA4P//AAAA//8PAADg/XsAAACMHwc*91*D4AQAAAN7/BwAA4P9/AAAA/v8HAADg/X8AAACAHw*92*D4AQAAAN7/BwAA4P9/AAAA/v8HAADg/X8AAADMPwM*91*D4AwAAAP7/BwAA4P9/AAAA/P8HAADg/38AAADevwc*91*D4AQAAAN7/DwAA8P//AAAA//8LAADw/f8AAADevw8AAAAc*85*OD58QAAAN//DwAA4P//AAAA/P8DAADw/f8AAADfvw8AAAAcAAAAAIABAAAAABgAAAAAgAE*62*OD58wAAAP//DwAA4P//AAAA/P8DAADw//8AAADfvw8AAAAcAAAAAIABAAAAABgAAAAAgAE*62*OD58wAAAP//DwAA4P//AAAA/P8DAADw//8AAADfvw8AAAAcAAAAAIABAAAAABgAAAAAgAEAAAAAHAAAAACAAQ*47*OD58wAAAN//DwAA4P9/AAAA/P8DAADw/f8AAADf/w8AAADcBwAAAIABAAAAABgAAAAAgAE*62*OD58QAAAN+/DwAA8P//AAAA//8LAADw/f8AAADf/w8AAADcBwAAAIABAAAAABgAAAAAgAE*62*OD58wAAAN//DwAA4P9/AAAA/P8DAADw/f8AAADf/w8AAADcBwAAAIABAAAAABg*13*G*56*OD58wAAAN//DwAA8P//AAAA//8LAADw/f8AAADf/w8AAADcBw*83*OD58QAAAN//DwAA4P1/AAAA3P8DAADw/f8AAADf/w8AAADABw*83*OD58QAAAN+/DwAA4P9/AAAA/P8DAADw/fsAAACf/w8AAABAB*84*OD58QAAAN//DwAA4P9/AAAA/P8DAADw/f8AAADf/w8AAABAB*84*OD58QAAAN7/DwAA8P//AAAA//8LAADw/f8AAADe/w8AAABAB*84*OD5+QAAAN7/DwAA4P9/AAAA/P8DAADg/f8AAADe/w8AAADABw*77*cgAcAAOD/fwAAAP7/DwAA4P9/AAAA/P8DAADg//8AAAD+/w8AAOBBf*78*cgAcAAOD/fwAAAP7/DwAA4P1/AAAA3P8DAADg//8AAAD+/w8AAOBBf*78*cgAcAAOD/fwAAAP7/DwAA4P9/AAAA/P8DAADg//8AAAD+/w8AAOBBf*78*cgAcAAOD/fwAAAP7/DwAA8P//AAAA//8LAADw//8AAAD+/w8AAODBfw*83*OD/fwAAAP7/DwAA4P1/AAAA3P8DAADg//8AAAD+/w8AAABAB*84*OD5eQAAAN6/DwAA8P3/AAAA3/8LAADw/fsAAACe/w8AAABAB*84*OD5eQAAAN6/DwAA4P1/AAAA3P8DAADg/fsAAACe/w8AAABAB*84*OD5eQAAAN6/DwAA4P1/AAAA3P8DAADg/fsAAAD//x8AAPDH/wE*82*ODxeAAAAN6/DwAA4P17AAAA3L8DAADg/fsAAAD//x8AAPDH/wE*82*ODxeAAAAJ6/DwAA8P//AAAA//8LAADw+fsAAAD//x8AAPDH/wE*82*ODxeQAAAN6/DwAA4P9/AAAA+P8DAADg/fsAAAD//x8AAPDH/wE*82*ODxeQAAAJ6/DwAA4P17AAAA2L8DAADg+fsAAACe/w8AAACAAw*83*ODxeAAAAJ6/DwAA4P17AAAA2L8DAADg+fsAAAAevw8AAABg*85*ODxeAAAAJ6fDwAA4P17AAAA2L8DAADg+fkAAAAe/w8AAABg*85*ODxeAAAAJ6/DwAA4Pn7AAAAmr8PAADg+fsAAACevw8AAABg*85*ODxeAAAAJ6fDwAA4P9/AAAA+P8DAADg+fkAAACevw8AAABg*85*ODxcAAAAJ6fDwAA4P9/AAAA+v8HAADg+fkAAAAevw8AAABg*86*DwAAAAAB6fBwAA4Pl5AAAAmJ8DAADg+XkAAAAe/wcAAADg*80*CgAAAADgAAAAAJ6fBwAA4Pl5AAAAmJ8DAADg+XsAAAAevgcAAADg*93*B6fBwAAwPl5AAAAmJ8DAADg+X8AAAAc/Ac*98*ByPBwAAwPk5AAAAgB8AAADA8X8AAAAYeAM*98*ByOAwAAwPE5AAAAAB8AAADA8T8AAAAAe*100*BiPAwAAgPE5AAAAAB8AAADA8T8AAAAAe*100*BgOAQAAgPEYAAAAGI8BAACA8R8AAAAAe*108*PEYAAAAGI8BAAAA8R8AAAAAe*108*P*8*8AAAAAgAcAAAAAe*108*O*8*4*61*","*449*MAx*6*wHAAAA4H*6*BAI*63*C*36*EAgAAAOBmAAAAAP8OAAAAcO8AAAAAYgQ*62*BC*36*CBAAAAHDmAAAAgPccAAAAOM8BAAAA4QgAAAAAB*56*BC*36*BCAAAADjGAQAAwPM8AAAAHI8DAACA4R*6*Bg*49*BCAAAABCAAQ*31*IABEAAAAByGAwAAwPF4AAAAHg8HAADA8C*6*Bg*49*BG*40*IAAIAAAAA4PBwAA4PBwAAAADg8GAABg8G*6*DwAAAADg*35*Qg*6*BG*40*GAAYAAAAA8PDgAA+PzjAQCAx38eAAAw/MMAAAAADwAAAADg*30*gAAAAQgAE*46*DAAwAAAgAcPHgAAeP7vAQCA//8/AAC4/58BAAAADwAAAABg*29*wwAAAAQgAE*46*DgAgAEAgAcOPgAA/PDgAwDA//8/AAD8//8DAAAADwAAAABg*15*EAAAAMM*7*ww*54*BhAgAMAwAcPPgAA/PDgBwDg//9/AAD8//8HAAAADyAAAABgAAAAAE*8*YGAAAAYM*7*g*55*BxggAMA4AEPeAAAHvCBBwDg////AAD+//8HAEAADyAAAABgAAAAAMAg*6*YGAAAAIE*64*zgAAMA4AEPcAAA/vBhDwDgf///AAD+9/0HAAAAD0AAAAB8AwAAAMAw*6*wG*70*7wAAcA8AAf8AAAf/zjDwDw////AAD///sPADCAH8AAAAD4AQAAAMAx*78*7wAA4A8AAf8AAAf/7PHwDw////AQD///8fADAAH8AAAADwAQ*78*BkAAAA/wAA4A8AAf8AAAD/gBHwD4////AQD///8fADCAH8ABAAD4AQ*78*BkAAAA/wAA4A8AAf8AGAD/gBHgD4////AYD3//8eADCAH8ABAADYAQ*78*BgAAAA/wAA8A8IAf4AGAD/gBHgD4////AYD///8fADCAH8ABAAKYAQQ*77*DgAAAA7wAA8A8IAf4ACA7/hhHgD4////AQD/9/8fADCAH8AAAAKQAQw*77*DgAAAA/wAQ4A8IAf4AGAf/jhHgD4/9//AYD/9/8fADCAH8ABAAIAAAQ*77*DgAAAA/wAQ4A8IQf9gGA//jhHwD4v5//AYD/8fEfAHAAH8AB*84*DgAAAG/wQA4A8I8f/gGA//jhHwD4jx//AYD/8OEfAHAGD8wB*83*DBgwAAH/w4A8A8Acf/gGAf/jhHwD4Bx/+AYB/8OAfAPAHDv4BADAAw*61*CAAwAcAAA4AMABAIAHBh4AAH7w4A8A8Acf/gAAP/jBHwD4Ax/8AQB/8OAfAPAHBv4AAHoA4AcAgAMAHAAAeADAAQAAAQAI*38*CABwAcAAB4AMABAIAHBDwAAH7w4AcA8AcP/AAAP/DBDwDwAx/4AQB/8MAfAPAHBv4AAHoA4AcAgAcAHAAAeADAAQAAAwAc*38*CABwAcAAB4AMABAIAHBhwAAH7wwAcA8AcP/AAAP/DBDwDwAQ/4AQA/8MAPAPAHBvwAAHwAwAcAgAcAHAAAeADAAQAAAwAc*38*CABwAcAAB4AMABAIAHABwAAH7gwAcA4AMP/AAAP/CADwDwAQ/wAAA/8MAPAPAHAPwAAHgAwAEAgAMAHAAAeADAAQAAAwAc*47*wAMABAIAHABwAAH7wwAcA4AMP/AAAH/CBDwDwAQ/4AAA/8MAPAOAHBPwAAHgAwAEAgAMAHAAAEAC*56*gAIAAAAAHABwAAHxg4AcA4AcPfAAAHvCADwDgAw/8AAB+4OAPAOAHAH4AADQAwAI*76*GAAQAAHzg4AMA4AcPfgAAPvDABwDgBw/+AAB+8OAHAOACBnQAAAwAAAI*82*HhgYAMAwAcOfgAAfvDgBwDgBw9+AAAe4IAHAMAAAHAAAAgAAAI*82*FhgAAEAwAcPPgAAfPDgBwDgAw94AAAc8IAHAMAABj*91*BgAgAEAwAMOOAAAPPDAAwDAAw98AAAc4IAHAMABADg*90*BBAgAEAgAMOPAAAPPDAAwDAhx8+AAA84IADAIABBDg*97*gAMGHAAAePjhAwDAjz8+AAA88MADAIABABgAABAAAAE*89*gAMOHAAAePjDAQCAjx8/AAA4+MEDAIADBBgAABAAg*93*MfDAAAePjBAQCAlz89AAB4+MEBAAADBhw*91*BgAAAAAIYfDAAAcPjhAAAAjx8fAABw+MEBAAADDww*99*YfBAAAcPjhAAAAn58PAABw+OEAAAADDgw*99*QPBgAA4PjhAAAAn58PAABw8OEAAAAGBAQ*100*JAAAA4PBgAAAAHp8PAADg8GAAAAAGAAY*105*wABwAAAAHo8HAADg8XAAAAAEAAI*105*wABwAAAAPo0HAADAYTg*113*gAAQAAAAPMADAADAQTg*113*gAEQAAAAOMADAACAAR*122*GIABAACAARg*121*EI*7*Qg*121*II*7*wg*131*Q*185*","*333*BE*123*QCAAAAwH*123*OIEAAAAcM4AAAAAY*116*OEIAAAAOI4BAAAAYQg*113*gOAQAAAAGA4DAACAYB*6*Bg*106*wOAgAAAADg4HAABA4G*6*Bg*101*GAAAAYPBgAAAABg8OAABg8G*6*Dg*49*GBAAAACB*44*OAAAAcPDhAAAAhx8OAABw8OAAAAACDg*34*BAQAAABAQ*6*GB*50*GAAAAcP7nAACA9/8eAAB4/u8BAAABDgg*19*QAAAAAQG*6*BAYAAABAY*58*GAAAAeP7uAQCA//8/AAD4//8DAIAADh*11*EAg*6*wGAAAAwG*6*BAIAAAAgg*6*C*51*GAAAAGPCAAwDA//8/AAD8//8DAMAALjAAAAAMAwAAAMAw*6*wDAAAA4C*7*g4AAAAgw*58*OAAAADPAAAwDA//9/AAD+//8HAMDAP3AAAAAcAwAAAMAw*6*oHAAAAIE*7*gwAAAAgQ*55*QAAPAAAADPAABwDg//9/AAD+//8HAGDAP2AAAAAYBwAAAOBQ*6*YEAAAAYE*7*gw*55*Bg*7*PAAAA5vjxBgDg//9/AAD++/8HAGDAX0AAAAAGBgAAAGBg*6*YGAAAAcM*8*g*55*BgAAAAQAAPYAAAdv7nBwDw////AAD///8PAHDgbsAAAAAOBgAAAHDg*6*UOAAAAEI*7*Qg*55*BgAAAAYAAPQAAAB/YODgDw////AAD///8fADDAfsAAAAAPDwAAAHCg*6*MIAAAAMI*64*DgAAAAIAAPwAAAB/gBDgD4////AYD3//8cADjg98ABAAALDAAAADD*7*MM*70*DgAAAAMAAPwAAAA/gDHAC4///fAYD7//8dADjg1oABAAAHDAAAAGD*7*IE*70*DwAAAAEAAPgACAA/ABHAD4////AYD7//89ABhg5oABAAAGDgAAAGBg*78*DwAAAAMAAPwAGA4/DxHAD4////A8D///8/ABjgZoADAAAGBg*84*DwAAAAOAEPyAGAe/7nHQD8////A8D///8/ABzAZoAD*89*BjwAAEA+AMP+AGAP/7PPwD8////A8D9//87AJwBIJAD*81*IAAADAAABzggAcA+AMP+AHAf/DAPwD8//+/A8D///8/ANwBAHgDAAgAAAM*68*MAAAHAOABAHgAAB7ggA8A+AEP+AHAH/DAPwD8////A8D///8/APwBAPgDAB4AgAcA4AEAcAAABAAAAg*53*eAAAHAOABAHAAAB9ggA8A+AEP+AHAH/AAPwD8/+//A8D/5/4/APwBAPgDAB4AgAcA4AEAcAAADAAAAw*53*eAAAHAOABAHAAAB/ggA8A+AEP8AHA//DwPwD8f+//A8D/4/w/AOwBAHgDAB4AAAcA4AEAcAAADAAAAw*53*eAAAHAOABAHAAAB9gAA8A+AEP8AHAf/DgPwD8P8//A8D/Yfg/AOwBAHADAB4AAAcA4AEAcAAADAAAAw*53*MAAADAOABAHAAAB9ggA8A+AEP8AHAL/BAPwD8H4//A8D9YPA/AOgBAHgDAB4AAAcAwAAAM*68*MABADgAAB8AgB8A+AEO+AHAC/AAPwD8Bw7+A8A9YMA7AMgBADgDAAgAAAE*74*IAAABAAAB9ggA8A+AEP+AGAe/DgPwD8Aw/8A8AZYIA7AAgAABAB*89*DsAgA0AuAMG3AGAe+DgHQC4AQ7YA4ADYAA4*7*B*90*MAgAwAOAMO3AGAc/DgHAA4AA/AAYADYAAY*98*MAAAwAcAAGwAGAB+AAHAA4AA7AAYADYAAc*98*YAAAwAcAAG4ACAR/AgHgB4gB/AAQADYAAM*98*YAAAYAcAQG4gAA5/hxDgBwgD/gAAAD4AAM*98*YAAAYAYAQOYgAAx/hjDgBwgB/gAAAG+AEM*98*QAAAIA4AAfcAAATvghBwBggD9gAAAG+AEGAAAABg*92*xgAAMAwIAfcAAADvgBBwDggB9wAAAE+AEGAAAADw*92*gAAAEAwAEfMAAAHPgBBwDAgB9wAAAM+AECAAAADg*96*EAgAEPOAAAHPiBAwDAgR84AAAI8AEB*104*gAEJGAAAOPCAAQCAAR8YAAAI8AAB*106*MADAAAOADAAQCAAw8cAAAQ8I*108*IADAAAcADgAAAAAwAcAAAgQ*109*YABgAAYABgAAAABgAGAAAAQ*109*gAAgAAwAAwAAAADAAD*117*QAAgAE4AAAAGAAD*122*MYAAAAMIAB*122*YEAAAA4G*124*wDAAAAwD*132*k*61*","*311*BCAAAAERAAg*10*KEAB*107*BCAAAAFRAAg*10*KEAD*18*B*8*J*79*BGAAAAHzAAwAAgAMYAAAAKMAB*18*B*8*JAAAAAO*73*BCAAAADjAAwAAgAMYAAAAKIAB*18*B*8*PAAAAAO*73*BCAAAADjAAQAAgAMY*6*Q*19*B*8*PAAAAAG*79*DiAAQAAgAMc*6*Q*19*B*8*OAAAAAG*79*DjAAQAAgAMc*6*YAAAAAY*13*B*8*GAAAAAG*79*DjAAQAAgAdcAAAAAIYAAAAAQ*13*Bg*6*QGAAAAAG*60*gAAAAAg*12*DjAAQAAoAfcAAAAEIQ*13*BAAAAEBg*6*QOAAAAAG*8*Y*50*BgAAAAAgAEAAAACBAAAADjAAQAAsAfcAAAAMsY*13*BAAAAGBg*6*QOAgAAAO*6*gAYAAAAAC*44*RgAAAAQgAEAAAADHAAAAHjAAwAA8AfeAAAAO8YNAAAAY*7*BAAAAGDgYAAAAAwPBgAAAO*6*wC4AAAAAC*44*RgAAAA4oAEAAAADHAAAAHjAAwAA8AfeAAAAesYNAAAAY*7*BgAAAGDgYAAAAAwPBgAAAOgBAAAAwD4AAAAADAM*42*RgAAACQoAEAAAADHAAAAHjgAwAA8AfeAAAAesYNAAAAQ*7*BgAAAGDgYAAAAAwPBgAAAO*6*wDYAAAAADAM*42*RgAAACQoAEAAAALHAAAAHjgAwAAsAfeAAAAeuYNAAAAQ*7*BgAAAGDgYAAAAAwOBgAAAO*6*wCYAAAAACAI*42*RgAAADAsAEAAAAPDAAAAHjgAQAAsAfeAAAAeOYBAAAAY*7*BgAAAEDgYAAAAAQOBgAAAO*6*gAYAAAAAC*45*gAAADAsAEAAAANCwAAAHjgAQAAoGfeAAAAeO4BAAAA4*7*BgAAAEDg*6*QPAgAAAO*8*Y*51*gAAADAM*6*PCwAAAHjgAQAAoAfeAAAAeOYBAAAAY*7*BgAAAEDg*6*QPAAAAAO*8*Y*55*DAc*6*PCwAAAHjgAQAAoAfeAAAAeOYBAAAAYwwAAAAABgAAAADg*6*QOAAAAAO*8*Y*55*DAc*6*PDwAAAHjgAQAAgAceAAAAeOYBAAAAYwwAAAAABgAAAADg*7*OAAAAAO*8*Y*55*DAMQAAAAAfCwAAAHrgBQAAgEceAAAAeO4BAAAA4gAAAAACBgAAAADg*7*OAAAAAO*8*Q*55*DAMQAAACAcywAAAHrgDQAAgAceAAAAcOYBAAAgYEAAAAADBgwAAADg*7*PAAAAAO*8*Q*55*DDMQwAADAcywAAAHvgDQAAgA8eAAAA8OYBAAAAQ*6*DBgwAADDgw*6*OAAAAAG*8*Q*48*QAIAAAADDMRwAADAcywEAAHvgCQAAgA8eAAAA8OYBAAAAQ*6*DBhwAADDgwAEAAAMOCAAAAG*8*Q*39*CAAwAcAAA4AMABAIDDORwAADgcywEAAHvgGQAAgE8eAAAA8O4BAAAAYAAAAIADBhwAADjgwAEAgAMOHAAAOGDAAQ*44*CAAwAcAAA4AMABAIDDORwAADgcwwEAAHPgGQAAAA8eAAAA8OYBAAAAYAAAAIADBhwAADjgwAEAgAMOHAAAOGDAAQ*44*CAAwAcAAA4AMABAIDDORwAADgcwwEAAHPgGQAAAA8eAAAA8OY*10*IADBhwAADhgwAEAgAMOHAAAOGDAAQ*44*CAAwAcAAA4AMABAIDDORwAADgcwwEAAHPgGAAAAA8eAAAA8OY*12*DBhgAADhgwAEAgAMOHAAAOGDAAQ*53*QAIAAAADDORwAADAcwwEAAHPgCAAAAA8OAAAA8OYAAAAAY*6*DBgwAADBgwAEAAAMOCAAAAG*64*DDOQgAADAYwwAAAHPgCAAAAA8OAAAA8OYAAAAAY*6*DBgwAADBgw*6*GAAAAAG*64*DAOQAAACAYwwAAAHLgDAAAAA8OAAAA8OYAAABAACAAAAADBgwAAABg*7*GAAAAAG*64*CAOQAAAAAYAwAAAGDg*6*8OAAAA8OQAAABAACAAAAAEBgIAAABg*7*GAAAAAG*64*CAOQAAAAAYAQAAAGDg*6*8OAAAA8OYAAADAQGQAAAAEBgIAAABg*7*G*70*CAOQAAAAAYAQAAAGBg*6*8OAAAA4OYAAABAYCQAAAAEBgIAAABg*7*G*70*CAMQAAAAAYAQAAAGBg*6*8OAAAA4OQAAABAACAAAAAEAAIAAABg*7*G*70*CAFwAAAAAYAQAAAGBg*6*8OAAAA4PQ*19*Bg*7*G*64*QAAAAACAFwAAAAAYAQAAAGB*7*4OAAAA4PQ*19*Bg*7*G*64*YAAAAACAHwAAAAAIAQAAAGB*7*4OAAAA8PYAAAAAY*13*Dg*7*O*64*4AAAAACAHw*11*EB*7*4GAAAA4GQ*19*Dg*7*P*64*4AAAAACAHg*20*4GAAAA4GQ*19*Bg*7*O*64*4*7*Hg*20*4GAAAA4GQ*19*Bg*7*O*64*4*7*Bg*20*4GAAAA4GQ*19*Bg*7*G*72*Bg*20*4GAAAA4G*20*Bg*86*B*15*YGAAAA4G*20*Bg*102*QGAAAAwG*124*QCAAAAwC*124*QCAAAAQC*124*QAAAAAQC*130*QC*130*QC*194*","*319*E*14*k*13*Cw*99*CBEAAAAgEgSAAAAAB0AAAAABQIAAAAACw*99*CDEAAAAgEwSAAAAIB8AAAAA5R4AAAAACw*99*CDAAAAAgGceAAAAcM8AAAAA5R4AAAAACg*99*CD*6*GceAAAAMM8AAAAA5Qw*114*GceAAAAcM4AAAAAYQw*108*GAAAAAGIMAAAAsO4AAAAAY*22*E*78*B*8*GAAAAAOIMAAAAoO4AAAAAY*7*B*14*E*78*Dg*7*OAAAAAPIMAAAA8O8AAAAA4g*6*BgAAAAB*8*E*64*Q*7*BAAAAADg*7*OAAAAAPIMAAAA8O8AAAAA8g*6*BgAAAAB*8*GAAAAAE*58*Q*7*BAAAAAB*8*OAAAAAPYMAAAA8O8AAAAA8g*6*DgAAAABg*7*GAAAAAE*58*Q*7*BAAAAABg*7*PAAAAAPcMAAAA8O8AAAAA8gwAAAAADgAAAABg*7*GAAAAAG*58*Y*7*BgAAAAB*8*PAAAAAPcOAAAA8O8AAAAA9gwAAAAADgAAAABg*7*GAAAAAG*58*Y*7*BgAAAAB*8*OAAAAAPcOAAAA8O8AAAAA9gwAAAAABgAAAARg*7*GAAAAAG*37*gAAAAY*8*g*6*Y*7*BgAAAAB*8*OAAAAAPcOAAAA8O8AAAAA9gwAAAAABgAAAARg*7*GAAAAAG*14*CAI*14*QAAAAAwAAAAYABAAAAABgAEAAAAYAAAAEAABgAAAABg*7*OAAAAAPYOAAAA/+8OAAAA9gQAAAAABgAAAAZg*7*GAAAAAG*9*EAAAACAMAAACAM*8*wAAAAAwAAAAYABCAAAABgAEAAAAYAAAAEAABgAAAABg*7*OAAAAAPYOAACA8e8QAAAA9gQAAAAADgAAAA5gAAAAQAAGAAAAAGB*8*GAAAADAMAAACAM*8*wAAAIAwAAAAYABjAAAABgAEAAAAYAAAAOAABmAAAAZg*7*OAAAAAPYOBAAA8O9AAAAA9gwEAAAADgAAAA5gAAYAwAAGAAAAAGBAAAAABgAGAAAADAMAAADAM*6*IAwAAAMAwAAAAYAhjAAAABgAGAAAAYAAAAOAABmAAAAZgAAQAACCOAAAAAP4OBAAA8O9AAAAA9w4AAAAADgAAAA5gAAYAQAAGIAAAIGBAAAAABgAGAABADAMAAADAM*6*IAwAAAMAwAAAAYAxjAAAABgAGAAAAYAAAAOAABmAAAAZgEAYAAAAOAQAAAP4OBAAA8O9AAAAA9gYEAAAIBgEAAA5gAAYAwAAGYAAAYGBAAAAABgAGAABADGMAAADAM*6*IAwAAAMAwAAAAYAxjAAAABgAGAAAAYAAAAOAABmEAAIZhMAYAAAgOAQAAAP4OBAAA8O9AAAAA9gYAAAAYBgEAAI5gEAYAQAAGIAAAYEBAAAAABgAGAABADAMAAADAM*6*IAwAAAMAwAAAAYAhiAAAABgAGAACAYAAAAOAIBmMAAMZhMAYAAAgOAQAAAP4OBAAA4O9AAAAA9gYAAAAIBgMAAM5hMAYAQAgGIQAAIEBAAAAABgAGAAAADAMAAADAM*8*wAAAIAwAAAAYAhiAAAADgAGAADAYDAAAGAcBmMAAMZgMAQAAAgOAwAAAPYOBAAA7O9GAAAA9gYEAAAMBgMAAM5hMAYAQAwGAwAAoABgAAAABgAGAAAADAMAAACAM*8*wAAAIAwAAAA4AFyAAAAHgAHAADAYDAAAGAcBmcAAMZgMAAAAAwOAwAAAPYOAACA4+8cAAAA5gYAAAAMBgMAAMZhcAYAABwGBwAAwAFwAAAAHgAHAAAADAMAAACAM*8*QAAAIAwAAAA4AFwAAAAHgAHAADAYDAAAEAcBmcAAMBgMAAAAAwOAwAAAPYGBABA4O9AAAAA5AQEAAAMBgMAAMZhcAIAABwGBwAAwAFwAAAAHAAHAAAACAMAAACAM*14*wAAAA4AFwAAAAHgAHAADAYDAAAEAcBgcAAMBgMAAAAAwOAwAAAPYGAAAA4O8AAAAA5AQAAAAMBAMAAMZhcAAAABwGBwAAwAFwAAAAHAAHAAAACAMAAACAM*14*gAAAAwAFwAAAAHgAHAADAQDAAAAAcBgcAAMBgM*6*OAAAAAPYGAAAA4G8AAAAA5*6*MBAMAAMRhcAAAABwGBwAAwAFwAAAAHAAHAAAACAIAAAC*21*Q*13*DAQDAAAAAcBgMAAMBgM*6*GAAAAAPYGAAAA4G8AAAAA5*6*MBAMAAMRhMAAAAAwEAwAAg*15*C*41*CAQ*6*IBgMAAIBAM*6*GAAAAAPYGAAAA8O8AAAAA5*6*IBAMAAMBAMAAAAAgEAQ*62*Q*6*IBgAAAIBAM*6*GAAAAAPYGAAAA4O8AAACA5BAAAAAIBAEAAIBAE*6*E*72*BgAAAAB*8*GAAAAAOYGAAAA4G8AAACA5BAAAAAIBAEAAAB*81*BAAAAAB*8*GAAAAAOYGAAAA4G8AAACAYTAAAAAIBAEAAAB*81*BAAAAAB*8*GAAAAAOYGAAAA4G8AAACAYBAAAAAIAAEAAAB*81*B*14*GAAAAAOYGAAAA4G8AAACAYBAAAAAIAAE*85*BAAAAABg*7*GAAAAAOQGAAAA4G4AAAAAY*7*BAAAAAB*81*BgAAAABg*7*GAAAAAOQGAAAAwG4AAAAAY*7*BgAAAABg*80*DgAAAABg*7*GAAAAAOQGAAAAwG4AAAAAY*7*BgAAAADg*7*G*72*DwAAAABg*7*EAAAAAGQCAAAAwG4AAAAAY*7*BgAAAADg*7*G*72*DgAAAABg*13*GQCAAAAwC4AAAAAY*7*BgAAAADg*7*G*72*DgAAAABg*13*G*6*wCYAAAAAY*7*BgAAAADg*7*O*72*DgAAAABg*13*G*6*wCYAAAAAY*7*BgAAAABg*86*Bg*13*G*6*wCY*13*BgAAAABg*86*Bg*13*G*6*QCY*13*Bg*107*G*6*QAY*122*E*6*QAY*122*E*8*Y*122*E*8*Q*131*Q*131*Q*131*Q*61*"];function dn(i){let t=ql[i.f.family*4+i.rank-1],e=[];for(let n=0;n<t.length;n+=5)e.push({cell:t[n],x:t[n+1]/1e3,y:t[n+2]/1e3,z:t[n+3]/1e3,r:t[n+4]/1e3});return e}function ws(i){if(i.rank<3)return dn(i);let t=atob(Ql[i.f.family*2+i.rank-3].replace(/\*(\d+)\*/g,(n,s)=>"A".repeat(s))),e=[];for(let n=0;n<936*44;n++)t.charCodeAt(n>>3)>>(n&7)&1&&e.push({x:(Math.floor(n/792)-26)*.02+.01,y:(Math.floor(n%792/44)-9)*.02+.01,z:(n%44-22)*.02+.01,r:.0125});return e}var{clamp:Es}=it,$=(i,t,e)=>new U(i,t,e),Ai=i=>/^[4-6]-/.test(i),Te=.25,Zl=4.6,Jl=2.1,$l=.28,Ts=.22,Kl=1.15,jl=1.5;function pi(i,t){let e=i.f.family===1?i.f.arm/.98:1;return t.map(n=>({cell:n.cell,at:$(n.x,n.y,n.z*e),r:n.r}))}var Cs=(i,t)=>i.reduce((e,n)=>e+n.r**3,0)*4.2*t**3,J=new W,Rs=$(),fn=$(),Ps=$(),Nt=$(),Ds=$(),St=$(),pn=$(),dt=$(),Kt=$(),Vt=$(),tc=$(),_n=$();function gt(i,t){let{u:e,g:n}=i,s=e.length;return i.now.copy(an(n,t-e.die)).multiplyScalar(s).applyQuaternion(i.rot).add(i.base).addScaledVector(i.way,t-e.die),i.q.copy(i.rot).multiply(n.q),i.now}var ec=(i,t,e)=>e.copy(t.at).sub(i.g.center).multiplyScalar(i.u.length).applyQuaternion(i.q).add(i.now);function gn(i,t,e,n){gt(i,t-.02),Rs.copy(i.now),J.copy(i.q).invert(),gt(i,t),e.subVectors(i.now,Rs).divideScalar(.02),J.premultiply(i.q),J.w<0&&J.set(-J.x,-J.y,-J.z,-J.w),n.set(J.x,J.y,J.z).multiplyScalar(2/.02)}var jt=$(),mn=[];function Ns(i,t,e,n,s,r){let a=0;jt.setScalar(0),r.at.setScalar(0),J.copy(e).invert();let o=0,l=0;mn.length=0,Vt.subVectors(i.now,s).applyQuaternion(J);for(let h of t){let c=Vt.x-h.at.x*n,u=Vt.y-h.at.y*n,d=Vt.z-h.at.z*n,f=i.reach+h.r*n;c*c+u*u+d*d<f*f&&mn.push(h)}if(!mn.length)return 0;for(let h of i.balls){ec(i,h,Vt).sub(s).applyQuaternion(J);let c=h.r*i.u.length,u=0;for(let d of mn){let f=Vt.x-d.at.x*n,p=Vt.y-d.at.y*n,m=Vt.z-d.at.z*n,A=c+d.r*n,x=f*f+p*p+m*m;if(x>=A*A)continue;let w=Math.sqrt(x)||1e-6,y=A-w,g=y/w;a=Math.max(a,y),u=Math.max(u,y),o+=y,jt.x+=f*g,jt.y+=p*g,jt.z+=m*g;let S=y*(d.r*n-y*.5)/w;r.at.x+=d.at.x*n*y+f*S,r.at.y+=d.at.y*n*y+p*S,r.at.z+=d.at.z*n*y+m*S}u>c&&l++}return r.buried=l/i.balls.length,a?(jt.lengthSq()<1e-8&&jt.set(0,1,0),r.n.copy(jt).normalize().applyQuaternion(e),r.at.divideScalar(o).applyQuaternion(e).add(s),a):0}var Is=(i,t,e)=>Ns(i,t.balls,t.q,t.u.length,tc.copy(t.g.center).multiplyScalar(-t.u.length).applyQuaternion(t.q).add(t.now),e),Ls=(i,t,e,n)=>Ns(i,e,t.rot,t.length,t.pos,n),Bs=(i,t)=>i+Math.max(i*$l,Math.min(6,t*.8)),nc=$(),An=$();function mi(i,t,e,n,s){let{u:r,g:a}=i;_n.subVectors(n,i.now),Nt.crossVectors(_n,e).multiplyScalar(i.mass/i.inertia).clampLength(0,Kl),gn(i,t,nc,An),s?Nt.copy(An).multiplyScalar(.4):Nt.add(An).clampLength(0,Math.max(jl,An.length())),i.last=t,J.copy(i.rot).invert();let o=Nt.clone().applyQuaternion(J),l=o.length();(a.hits??=[]).push({at:t-r.die,dv:e.clone().applyQuaternion(J).divideScalar(r.length),axis:o.normalize(),rate:l,q:a.q.clone()})}function Os(i,{until:t,hit:e}){i.crashes=[];let n=[],s=[...i.kills].sort((_,M)=>_.die-M.die),r=i.ships.filter(_=>_.rank),a=new Set,o=new Map,l=new Map,h=new Map,c={n:$(),at:$()},u=new Map(r.map(_=>[_,pi(_,ws(_))])),d=new Map([...u].map(([_,M])=>[_,Math.max(...M.map(v=>v.at.length()+v.r))*_.length])),f=new Map(r.map(_=>[_,Cs(pi(_,dn(_)),_.length)])),p=0;function m(_){if(_.breakup.core||_.breach)return;tt(_,_.die);let M=pi(_,dn(_)),v=_.rot.clone(),E=_.pos.clone(),C=(_.wake??_.vel).clone();for(let b of _.knocks??[])C.add(b.push);for(let b of _.breakup.parts){let T=M.filter(P=>_.breakup.cells[P.cell]===b);if(!T.length)continue;let R=Math.max(...T.map(P=>P.at.distanceTo(b.center)+P.r))*_.length;if(R<Jl)continue;let D=Cs(T,_.length);n.push({id:p++,u:_,g:b,rot:v,base:E,way:C,balls:T,reach:R,mass:D,inertia:D*(R*.58)**2,big:R>=Zl,last:0,now:$(),q:new W})}}let A=s[0]?.die??1/0;for(let _=Math.ceil(A/Te)*Te;_<t;_+=Te){for(;s.length&&s[0].die<=_;)m(s.shift());for(let M of n)gt(M,_);for(let M=0;M<n.length;M++){let v=n[M],E=_-v.u.die;if(!(!v.big||E<v.g.start+.7))for(let C=0;C<M;C++){let b=n[C];if(!b.big)continue;let T=v.now.x-b.now.x,R=v.now.y-b.now.y,D=v.now.z-b.now.z,P=v.reach+b.reach;if(T*T+R*R+D*D>P*P){v.u===b.u&&a.add(v.id*4096+b.id);continue}if(_-b.u.die<b.g.start+.7)continue;let L=v.id*4096+b.id,B=Is(v,b,c);if(v.u===b.u&&!a.has(L)){B||a.add(L);continue}B&&y(v,b,_,B)}}for(let M of r){if(_<M.arrive+1||_>=M.die||_>=M.depart)continue;let v=!1;for(let E of n){if(_-E.u.die<E.g.start+.7||(v||(tt(M,_),v=!0),!E.big&&M.rank<2))continue;let C=E.reach+d.get(M);if(E.now.distanceToSquared(M.pos)>C*C)continue;let b="s"+E.id+"/"+M.id,T=Ls(E,M,u.get(M),c);if(!T){l.delete(b);continue}g(E,M,_,b,T)}}}function x(_,M){if(M(_-Te))return M(_),_;let v=_-Te,E=_;for(let C=0;C<5;C++){let b=(v+E)/2;M(b)?E=b:v=b}return M(E),E}function w(_,M,v){let E=x(_,v);return E>=M?E:v(M)?M:null}function y(_,M,v,E){let C=Math.max(_.u.die+_.g.start+.05,M.u.die+M.g.start+.05,_.last+.03,M.last+.03),b=w(v,C,D=>(gt(_,D),gt(M,D),Is(_,M,c)>0));if(b===null){gt(_,v),gt(M,v);return}dt.copy(c.n),gn(_,b,St,Nt),St.add(Kt.crossVectors(Nt,fn.subVectors(c.at,_.now))),gn(M,b,pn,Ds),pn.add(Kt.crossVectors(Ds,Ps.subVectors(c.at,M.now))),St.sub(pn);let T=-St.dot(dt),R=Bs(T,E);if(R>.12){let D=R/(1/_.mass+1/M.mass+_n.crossVectors(fn,dt).lengthSq()/_.inertia+Nt.crossVectors(Ps,dt).lengthSq()/M.inertia);Kt.copy(St).addScaledVector(dt,T).clampLength(0,R).multiplyScalar(-Ts);let P=dt.clone().add(Kt.divideScalar(R)).multiplyScalar(D);mi(_,b,P.clone().divideScalar(_.mass),c.at),mi(M,b,P.clone().divideScalar(-M.mass),c.at);let L=Math.min(_.reach,M.reach),B=_.id*4096+M.id,G=(o.get(B)??0)<=b;o.set(B,b+.9),G&&T>.5&&i.crashes.push({t:b,at:c.at.clone(),normal:dt.clone(),drift:pn.clone().addScaledVector(St,.5),a:_.u,b:M.u,partA:_.g,partB:M.g,size:L,closing:T,power:Es(.16+T*.07+L*.006,.16,1)})}gt(_,v),gt(M,v)}function g(_,M,v,E,C){let b=Math.max(_.u.die+_.g.start+.05,M.arrive+1,_.last+.03),T=w(v,b,V=>(gt(_,V),tt(M,V),Ls(_,M,u.get(M),c)>0));if(T===null){gt(_,v),tt(M,v);return}dt.copy(c.n);let R=l.get(E);if(R)c.buried>.6&&dt.copy(R).applyQuaternion(M.rot);else{J.copy(M.rot).invert();let V=_.now.clone().sub(M.pos).applyQuaternion(J);V.x-=Es(V.x,-.4*M.length,.4*M.length),V.lengthSq()<.01&&V.set(0,1,0),l.set(E,V.normalize())}gn(_,T,St,Nt),St.add(Kt.crossVectors(Nt,fn.subVectors(c.at,_.now))),St.sub(M.vel);let D=h.get(E),P=D&&T-D.t<4?D.count+1:1,L=P>4;h.set(E,{t:T,count:P});let B=-St.dot(dt),G=f.get(M),k=L&&c.buried<=.6?B+Math.min(1.5,C*.4):Bs(B,C);if(k>.12){let V=k/(1/_.mass+1/G+_n.crossVectors(fn,dt).lengthSq()/_.inertia);Kt.copy(St).addScaledVector(dt,B).clampLength(0,k).multiplyScalar(-Ts);let xt=dt.clone().add(Kt.divideScalar(k)).multiplyScalar(V);mi(_,T,xt.clone().divideScalar(_.mass),c.at,L);let Be=(o.get(E)??0)<=T;o.set(E,T+1.4);for(let H of e(M,_,T,{contact:c.at.clone(),push:xt.divideScalar(-G),closing:B,fresh:Be&&B>.5,share:_.mass/G}))s.includes(H)||s.push(H),s.sort((Z,et)=>Z.die-et.die)}gt(_,v),tt(M,v)}let S=new Map;i.crashes=i.crashes.sort((_,M)=>M.power-_.power).filter(_=>{let M=S.get(_.a)??[];return S.set(_.a,M),M.every(v=>Math.abs(v-_.t)>.08)&&!!M.push(_.t)}).sort((_,M)=>_.t-M.t)}var{clamp:ee}=it,bt=(i,t,e)=>new U(i,t,e),zs=bt(),xi=bt(),ks=bt(),Gs=bt(),Re=bt();function Pe(i,t,e,n=Re){return tt(i,e),tt(t,e),di(i,i.pos,zs.set(1,0,0).applyQuaternion(i.rot),xi.set(0,1,0).applyQuaternion(i.rot),t,t.pos,ks.set(1,0,0).applyQuaternion(t.rot),Gs.set(0,1,0).applyQuaternion(t.rot),n)}var De=new Map;function _i(i){let t=new Float32Array(1035);for(let e=0;e<345;e++)tt(i,e/2),i.pos.toArray(t,e*3);De.set(i,t)}function yi(i,t,e,n){let s=De.get(i),r=De.get(t),a=Math.min(344,Math.round(e*2))*3,o=.51*(i.length+t.length)+n;return(s[a]-r[a])**2+(s[a+1]-r[a+1])**2+(s[a+2]-r[a+2])**2>o*o}var Hs=(i,t)=>t>i.arrive+.3&&t<Math.min(i.die,i.depart),pe=i=>i.length**2.4;function xn(i,t,e,n,s,r,a,o){let l=n.rot.clone().invert(),h=(o.contact??r).clone().sub(n.pos).applyQuaternion(l).divideScalar(n.length),c={kind:t,t:e,end:e,target:n,gun:s,at:ee(h.x,-.4,.4),bias:0,side:1,power:a,from:null,source:r.clone(),impact:!0,...o};return i.impacts.push(c),c}var Vs=[0,13,8,4.5,2.4];function yn(i,t,e,n,s){if(e.clampLength(0,Vs[i.rank]),t>=i.die){(i.knocks??=[]).push({t,push:e});return}let r=n.clone().sub(i.pos).applyQuaternion(i.rot.clone().invert()).divideScalar(i.length),a=e.clone().applyQuaternion(i.rot.clone().invert()),o=e.length();(i.shoves??=[]).push({t,push:e,tau:s,yaw:ee((r.z*a.x-r.x*a.z)*4/i.length,-.3,.3),roll:ee((a.z*.5+r.z*a.y)*6/i.length+Math.sign(a.z||1)*o/i.length*.6,-.34,.34)})}function Ws(i,t){if(i.impacts=[],i.blasts=[],i.rams=[],!i.ships[0].lane)return;let e=new Set([i.gravityTarget,i.gravity?.gun,...i.gravity?.victims??[],...i.wells.map(n=>n.source)]);for(let n of i.ships)_i(n);ic(i,t,e),sc(i,t,e),Us(i);for(let n of i.ships)(n.shoves||n.ram)&&_i(n);rc(i),Us(i),Ai(i.seed)&&ac(i,t,e),De.clear(),i.impacts=i.impacts.filter(n=>n.t<n.target.die),i.kills.sort((n,s)=>n.die-s.die),i.impacts.sort((n,s)=>n.t-s.t)}var gi=bt(),Ce=bt(),te=bt();function Xs(i,t,e,n){let s=i.ram;i.ram=null,Pe(i,t,e,te),te.negate(),Ce.set(1,0,0).applyQuaternion(t.rot);let r=ee(n.subVectors(i.pos,t.pos).dot(Ce)/t.length,-.3,.3);te.addScaledVector(Ce,-te.dot(Ce)).normalize();let a=te.dot(xi.set(0,1,0).applyQuaternion(t.rot)),o=Math.sqrt(Math.max(0,1-a*a)),l=r,h=0;for(let u of[0,.075,-.075,.15,-.15,.225,-.225])if(l=ee(r+u,-.38,.38),h=fi(t,l,a,o),h>t.length*.045)break;gi.copy(t.pos).addScaledVector(Ce,l*t.length).addScaledVector(te,h),n.subVectors(gi,i.pos).normalize();let c=n.dot(te)<-.6;return n.multiplyScalar(-.42*i.length).add(gi).sub(i.pos),i.ram=s,c}function Us(i){for(let{a:t,b:e,to:n}of i.rams){Xs(t,e,n,t.ram.delta),vi(t),tt(e,n),tt(t,n);let s=i.impacts.find(r=>r.gun===t&&r.target===e&&r.kind==="ram"&&!r.scrape);t.wake.copy(e.vel).lerp(t.vel,.16),s.source.copy(t.pos),s.contact.set(.46,0,0).multiplyScalar(t.length).applyQuaternion(t.rot).add(t.pos)}}function ic(i,t,e){let n=[.8,.4],s=bt(),r=bt();for(let a of n){if(t()>a)continue;let o=null;for(let A of i.kills){let x=A.die;if(!(A.rank>3||A.breach||A.failure==="core"||e.has(A)||A.ram||x<i.firstShot+17||x>i.finale-8||x<A.arrive+14)&&!(A.systems&&A.systems.drive.down<x||i.rams.some(w=>Math.abs(w.to-x)<16||w.b===A))&&!(i.wells.some(w=>x>w.t-13&&x<w.t+11)||(i.highlights??[]).some(w=>x>w.t-6&&x<w.end+7)))for(let w of i.ships){if(w===A||w.rank<Math.max(2,A.rank)||e.has(w)||yi(A,w,x,260)||!Hs(w,x-10)||w.die<x+7||w.depart<x+7||!Xs(A,w,x,s))continue;let y=s.length(),g=[0,210,150,95][A.rank];if(y>g||y<18)continue;let S=w.rank*.8+(w.f===A.f?0:1.3)+A.rank*.6-y/g*1.4+t()*.8;if(o&&S<=o.score)continue;let _={from:x-9.5,to:x,delta:s.clone(),target:w};A.ram=_;let M=!0;for(let v=x-8;v<x-.2&&M;v+=.6){tt(A,v),r.copy(A.pos);for(let E of i.ships){let C=Math.min(344,Math.round(v*2))*3,b=De.get(E),T=.51*(A.length+E.length)+9;if(!(E===A||E===w||(b[C]-r.x)**2+(b[C+1]-r.y)**2+(b[C+2]-r.z)**2>T*T||v<E.arrive||v>Math.min(E.depart,E.die+12))&&Pe(A,E,v)<3){M=!1;break}}M&&v<x-1.6&&Pe(A,w,v)<1&&(M=!1)}delete A.ram,M&&(o={score:S,a:A,b:w,ram:_})}}if(!o)continue;let{a:l,b:h,ram:c}=o,u=c.to;l.ram=c,vi(l),Qs(i,l,c.from),l.felled="ram",l.failure="magazine",Zt(l,t),Me(i,l),tt(h,u),tt(l,u);let d=l.vel.clone(),f=pe(l)/(pe(l)+pe(h));l.wake=h.vel.clone().lerp(d,.16);let p=bt(.46,0,0).multiplyScalar(l.length).applyQuaternion(l.rot).add(l.pos),m=d.clone().sub(h.vel).multiplyScalar(Math.max(.05,f)).clampLength(0,9);xn(i,"ram",u,h,l,l.pos,1,{contact:p}),yn(h,u,m,p,4.2),i.rams.push({a:l,b:h,from:c.from,to:u}),e.add(l),e.add(h)}}var Ys=i=>i.length*[0,1.5,1.35,1.2,1.1][i.rank];function sc(i,t,e){let n=[...i.kills].sort((a,o)=>a.die-o.die),s=0,r=i.fleets.map(a=>a.ships.filter(o=>o.die<ot).length);for(let a=0;a<n.length;a++){let o=n[a],l=o.die;if(o.failure==="core")continue;let h=Ys(o);i.blasts.push({t:l,u:o,reach:h});for(let c of i.ships){if(c===o||yi(o,c,l,h+12)||!Hs(c,l+.1))continue;let u=Math.max(0,Pe(o,c,l));if(u>h)continue;let d=1-u/h,f=d**1.35*Math.min(1,(o.length/c.length)**.8);if(f<.07)continue;let p=l+.12+u/(h*1.5),m=Re.clone();if(p>=Math.min(c.die,c.depart)-.05)continue;let A=o.ram?.target===c,x=o.pos.clone();A||xn(i,"blast",p,c,o,x,f,{drain:20+190*f}),A||yn(c,p,m.multiplyScalar(11*f*Math.sqrt(Math.min(1.6,o.length/c.length))),x,3.1);let w=p+.5+t()*1.9;if(c.rank<3&&c.rank<=o.rank&&!c.ram&&!e.has(c)&&s<3&&f>.42&&t()<.62&&w<c.die-1&&w<i.finale-3&&r[c.f.side]<c.f.ships.length*.8&&w>c.arrive+4){let y=i.impacts.at(-1);y.breaks=!0,qs(i,c,w,t),s++,r[c.f.side]++,n.push(c),n.splice(a+1,1/0,...n.slice(a+1).sort((g,S)=>g.die-S.die))}}}}function qs(i,t,e,n){t.die=e,t.depart=1/0,t.felled="blast",t.failure="magazine",i.kills.includes(t)||i.kills.push(t),Zt(t,n),Me(i,t),i.raids=i.raids.filter(s=>!(s.target===t&&s.end>e)),Qs(i,t,e)}function Qs(i,t,e){for(let n of i.raids)if(n.gun===t&&n.end>e-1){let s=t.f.ships.find(r=>r!==t&&r.arrive+1<n.t&&r.die>n.end+1&&!r.ram&&(r.systems?.guns.down??1/0)>n.end);s&&(n.gun=s)}}function Fs(i,t,e){if(Pe(i,t,e)>0)return-1;let n=(s,r,a,o,l)=>{let h=o.clone().sub(s.pos),c=Re.dot(r),u=l*Re.dot(a),d=Math.sqrt(Math.max(0,1-c*c-u*u)),f=Math.hypot(u,d)||1;return Math.hypot(fi(s,h.dot(r)/s.length,u/f,d/f)*f,c*s.length*.16)};return n(i,zs,xi,we,1)+n(t,ks,Gs,Ee,-1)-we.distanceTo(Ee)}function rc(i){let t=i.ships,e=new Map,n=.5,s=Ai(i.seed);for(let r=i.firstShot;r<i.finale+4;r+=n)for(let a=1;a<t.length;a++)for(let o=0;o<a;o++){let l=t[a],h=t[o],c=a*1e3+o;if(s&&r>=Math.min(l.die,h.die)||yi(l,h,r,0)||r<l.arrive+1||r<h.arrive+1||r>Math.min(l.depart,h.depart)||r>=l.die&&r>=h.die||r>Math.min(l.die,h.die)+14||(e.get(c)??-9)>r||l.ram?.target===h||h.ram?.target===l)continue;let u=Fs(l,h,r);if(u<.5)continue;let d=Re.clone(),f=l.pos.clone().lerp(h.pos,l.length/(l.length+h.length)),p=r>=l.die||r>=h.die,m=pe(h)/(pe(l)+pe(h)),A=u;for(let y=r+1;y<r+12;y+=1)A=Math.max(A,Fs(l,h,y));A=Math.min(A+4,40),tt(l,r),tt(h,r);let x=l.vel.distanceTo(h.vel),w=ee(.3+x*.05+Math.min(l.length,h.length)/300,.3,.9);for(let[y,g,S,_]of[[l,h,m,-1],[h,l,1-m,1]])r<y.die&&xn(i,"ram",r,y,g,g.pos,w*(p?.7:1),{contact:f,scrape:!0}),yn(y,r,d.clone().multiplyScalar(_*S*A/2.4),f,3),_i(y);e.set(c,r+13)}}function ac(i,t,e){let n=i.fleets.map(a=>a.ships.filter(o=>o.die<ot).length),s=new Map,r=0;Os(i,{until:i.finale+12,hit(a,o,l,{contact:h,push:c,closing:u,fresh:d,share:f}){let p=ee(.2+u*.045+o.reach/a.length*.7,.2,.95),m=null;d&&!o.big?i.crashes.push({t:l,at:h,normal:c.clone().negate().normalize(),drift:a.vel.clone(),a:o.u,b:a,size:o.reach,closing:u,power:p*.6}):d&&(l-(s.get(a)??-9)>.8||p>.6)&&(s.set(a,l),m=xn(i,"ram",l,a,o.u,h.clone(),p,{contact:h,scrape:!0,debris:!0,drain:15+130*p*Math.min(1,f*2),size:o.reach*1.6,section:o.g,closing:u})),!e.has(a)&&!i.rams.some(x=>x.a===a||x.b===a)&&c.length()>.04&&yn(a,l,c.clampLength(0,Vs[a.rank]*.5),h,3);let A=l+.35+t()*.5;if(m&&a.die>=ot&&o.big&&r<2&&a.rank===1&&f>.3&&u>4.5&&!e.has(a)&&!a.ram&&!i.rams.some(x=>x.b===a)&&A<i.finale-3&&n[a.f.side]<a.f.ships.length*.8){m.breaks=!0,r++,n[a.f.side]++;for(let x of i.impacts)x.gun===a&&!x.debris&&x.t>A&&x.target.shoves&&(x.target.shoves=x.target.shoves.filter(w=>w.t!==x.t));return i.impacts=i.impacts.filter(x=>x.gun!==a||x.debris||x.t<=A),qs(i,a,A,t),i.blasts.push({t:A,u:a,reach:Ys(a)}),[a]}return[]}})}var N=(i,t,e)=>new U(i,t,e),{clamp:wt,lerp:Le,smoothstep:Xt}=it,Ie=Math.PI*2,Zs=[1.73,27,56,112,208];function oc(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t>>>0}function Y(i){let t=oc(i),e=()=>{let n=t+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return e.pick=n=>n[Math.floor(e()*n.length)],e.range=(n,s)=>n+(s-n)*e(),e}var lc=["Vesper","Arcadia","Kepler","Thalos","Sable","Tycho","Eidolon","Orion","Helion","Nereid","Kestrel","Aster","Oberon","Lysara","Varuna","Io","Rhea","Dione","Cygnus","Sirius","Selene","Altair","Lyra","Aurelia","Caelum","Bellatrix"],cc=["Alcyone","Antares","Carina","Eos","Hadar","Hesperus","Sadr","Mirach","Nashira","Calypso","Castor","Pollux","Draco","Bellona","Carme","Elara","Cressida","Nysa","Hydrus","Zosma","Ishtar","Galatea","Tethys","Ariel","Umbriel","Rigel","Praxis","Talitha","Alcor","Athena","Canopus","Rigelus","Atlas","Acheron","Miranda","Charon","Artemis","Mizar","Triton","Halcyon","Achernar","Metis","Nix","Deneb","Cetus","Maia","Eris","Ioannes","Proteus","Hyperion","Ceres","Fornax","Perseus","Andromeda"],hc=["Reach","Rift","Prime","Gate","Expanse","Drift","Minor","Strait","Pass","Veil","Belt","IX","Rise","IV","Deep","Terminus"],$s=["Valkyr","Aquila","Solis","Lyrian","Orion","Argent","Cygnus","Axiom","Corvus","Altair","Pavo","Atlas","Nadir","Oryn","Hydra","Hyperion","Vega","Nova","Arcturus","Vesta"],uc=["#86c6f4","#85b6ff","#80d7e5","#85ceee","#93afff"],dc=["#ff9b60","#ed805d","#ffb46f","#ff7654","#f0844f"],fc=["#b58cff","#7df0b4","#ef86e8","#a6f279","#8f9bff"],pc=/^[2-6]-/;function mc(i){if(!pc.test(i))return null;let t=Y(i+"/styles"),e=t.pick([[0,1],[0,2],[0,2],[1,2],[1,2]]),n=t()<.5,s=t.pick(fc);return{pair:n?[e[1],e[0]]:e,light:s}}var ot=172;function Ac(i){let t=Y(i+"/fragments");return Array.from({length:187},()=>{let e=t.range(.06,.68);return{dir:N(t()-.5,t()-.5,t()-.5).normalize().multiplyScalar(e),spin:t()*6,power:t.range(.45,1.52),delay:t.range(0,.64)}})}function gc(i,t=Y(i)){let e=Y(i+"/names"),n=t.pick(lc),s=(e()<.34?n:e.pick(cc))+" "+t.pick(hc),r=t.pick($s),a=t()<.5?0:1,o=t()<.5?1:0,l=mc(i);return{name:s,first:r,winner:a,pair:l?.pair??[o,1-o],light:l?.light}}function Ks(i){let t=Y(i),e=Y(i+"/layout"),n=Y(i+"/scenario"),{name:s,first:r,winner:a,pair:o,light:l}=gc(i,t),h=n.pick(["ambush","escalation","siege","melee"]),c={ambush:{first:[5.4,8.2],end:[139,149],warp:[[.75,1.85],[2.3,4.3]],bias:.74,winLoss:[.42,.6]},melee:{first:[7.2,10.5],end:[143,154],warp:[[.95,2.2],[1.8,3.9]],bias:1,winLoss:[.48,.68]},escalation:{first:[10.2,13.4],end:[150,158],warp:[[1.2,2.4],[4.8,7.3]],bias:1.28,winLoss:[.34,.55]},siege:{first:[12.2,15],end:[154,160],warp:[[1.3,2.5],[5.5,8.2]],bias:1.55,winLoss:[.3,.48]}}[h],u=+n.range(...c.first).toFixed(2),d=+n.range(...c.end).toFixed(2),f=+Math.min(168.4,d+7.6).toFixed(2),p=+Math.min(ot,f+4).toFixed(2),m=[n.range(...c.warp[0]),n.range(...c.warp[1])];n()<.5&&m.reverse();let A=["pincer","spearhead","defense","swarm"],x=["echelon","simultaneous","flanking"],w=[0,1].map(v=>({side:v,sign:1-v*2,name:v?t.pick($s.filter(E=>E!==r)):r,light:t.pick(v?dc:uc),family:o[v],sweep:t.range(.65,1.3),arm:t.range(.82,1.14),fin:t.range(.85,1.35),plan:n.pick(A),arrival:n.pick(x),ships:[],wings:[],squadrons:[]}));for(let v of w)v.family===2&&(v.light=l);let y={seed:i,name:s,fleets:w,winner:a,tempo:h,firstShot:u,finale:d,departBase:f,end:p,ships:[],fighters:[],kills:[]};y.shards=Ac(i);let g=0;for(let v of w){let E=v.sign,C=a===v.side,b=v.plan,T={spearhead:{bb:2+Math.floor(n()*3),cr:5+Math.floor(n()*4),dd:8+Math.floor(n()*6),sq:15+Math.floor(n()*7)},pincer:{bb:2+Math.floor(n()*2),cr:6+Math.floor(n()*4),dd:10+Math.floor(n()*7),sq:17+Math.floor(n()*7)},defense:{bb:3+Math.floor(n()*2),cr:5+Math.floor(n()*4),dd:9+Math.floor(n()*6),sq:15+Math.floor(n()*6)},swarm:{bb:1+Math.floor(n()*2),cr:4+Math.floor(n()*4),dd:12+Math.floor(n()*7),sq:22+Math.floor(n()*8)}}[b],R=(H,Z,et,Et,pt)=>{let qt=Zs[H]*e.range(.9,1.1),ne={id:g++,f:v,rank:H,origin:N(Z*E,et,Et*E),length:qt,die:pt,phase:e()*Ie,yaw:e.range(.09,.49),pos:N(),rot:new W,vel:N(),spin:e.range(.6,1.4)};return v.ships.push(ne),y.ships.push(ne),pt<ot&&y.kills.push(ne),ne},D=b==="spearhead"?-e.range(164,196):b==="defense"?-e.range(212,248):-e.range(184,234),P=b==="spearhead"?e.range(-56,56):e.range(-98,98),L=R(4,D,e.range(-24,28),P,C?1/0:d);L.yaw=e.range(.18,.38),L.length=208;let B=n.range(...c.winLoss),G=Math.max(u+24,h==="ambush"?36:h==="melee"?44:58),k=d-7,V=C?n()<.34?0:n()<.78?1:Math.min(2,T.bb-1):T.bb,xt=[];for(let H=0;H<V;H++){let Z=(H+.5)/Math.max(1,V),et=Le(G,k,wt(Z+e.range(-.14,.14),.04,.96));xt.push(+et.toFixed(2))}for(let H=0;H<T.bb;H++){let Z=T.bb===1?0:H/(T.bb-1)*2-1,et=b==="spearhead"?-e.range(166,254):b==="defense"?-e.range(218,302):-e.range(185,318),Et=b==="spearhead"?Z*e.range(64,118)+e.range(-18,18):b==="pincer"?(H%2?1:-1)*e.range(118,225):Z*e.range(130,220)+e.range(-24,24),pt=e.range(-66,66),qt=H<xt.length?xt[H]:1/0;R(3,et,pt,Et,qt)}let Be=()=>Le(u+8,d-3.5,wt(e()**c.bias,.02,.98));for(let H=0;H<T.cr;H++){let Z=H/T.cr*Ie+.6*v.side,et=b==="spearhead"?-e.range(135,285):b==="defense"?-e.range(185,335):-e.range(145,340),Et=b==="spearhead"?Math.cos(Z)*165:b==="pincer"?(H%2?1:-1)*e.range(135,275):Math.cos(Z)*245,pt=Math.sin(Z)*96+e.range(-14,14),qt=C&&e()>B?1/0:Be();R(2,et,pt,Et,qt)}for(let H=0;H<T.dd;H++){let Z=H%2,et=Math.max(1,Math.ceil(T.dd/2)-1),Et=Math.floor(H/2)/et,pt=b==="swarm"?-e.range(98,295):b==="defense"?-e.range(160,348):-e.range(115,350),qt=b==="spearhead"?Le(-165,165,Et)+Z*28:b==="pincer"?(Z?1:-1)*e.range(125,285):Le(-255,255,Et)+Z*36,ne=e.range(-104,100),er=C&&e()>B?1/0:Be();R(1,pt,ne,qt,er)}for(let H=0;H<T.sq;H++){let Z={f:v,index:H,phase:e()*Ie,speed:e.range(.086,.172),high:e.range(24,92),range:e.range(72,235),y:e.range(-65,67),z:e.range(-204,204),bank:e.range(0,Ie),x:e.range(-97,95),cross:e.range(25,92),members:[]};for(let et=0;et<8;et++){let Et=(et%2?1:-1)*Math.ceil(et/2),pt={id:g++,f:v,row:Z,k:et,wing:Et,rank:0,pos:N(),rot:new W,vel:N(),phase:e()*Ie,length:Zs[0]*e.range(.84,1.21),die:C&&e()<.48?1/0:e.range(u+4,d-2)};v.wings.push(pt),Z.members.push(pt),y.fighters.push(pt)}v.squadrons.push(Z)}Object.assign(v.squadrons[0],{x:-34,y:18,z:159,high:19,phase:-.96,bank:.97,speed:.174,range:155,cross:58})}let S=Y(i+"/arrival");for(let v of w){let E=m[v.side],C=v.ships.filter(R=>R.rank>=3);for(let[R,D]of v.ships.entries()){if(R===0){D.arrive=E;continue}if(v.arrival==="simultaneous")D.arrive=Math.min(u-1.1,E+S.range(.08,1.08));else if(v.arrival==="flanking"&&D.rank<=2&&R%3===0)D.arrive=u+S.range(2.2,10.8);else{let P=1+Math.floor((R-1)/5);D.arrive=Math.min(u-1.1,E+P*S.range(.45,.72)+S.range(-.12,.18))}D.die<ot&&D.rank<4&&(D.die=wt(Math.max(D.die,D.arrive+15),D.arrive+15,d-2.2))}let b=Math.max(4,Math.min(u-1.4,E+6.5)),T=Math.min(3.4,(d-34-b)/Math.max(1,v.squadrons.length));for(let R of v.squadrons){R.launch=b+R.index*T+S.range(0,1),R.home=C[R.index%C.length],R.side=R.index%2?1:-1;for(let D of R.members)D.arrive=R.launch+D.k*.17,D.die!==1/0&&(D.die=Math.min(d+1.5,Math.max(D.die,D.arrive+S.range(12,28))),D.die<=D.arrive+2&&(D.die=Math.min(ot-2.5,D.arrive+10)))}}let _=Y(i+"/departure");for(let v of[...y.ships,...y.fighters])v.depart=v.die<ot?1/0:v.rank===4?f:v.rank?_.range(f-3,f-.2):_.range(f-4,f-1.6);fs(y,Y(i+"/tactics"));let M=Y(i+"/smallcraft");for(let v of w){let E=w[1-v.side].ships.filter(C=>C.rank>=2);for(let C of v.squadrons)if(C.mission==="strike"){C.target=M.pick(E);for(let b of C.members)b.bomber=!0,b.length*=1.38}}return Ms(i)?bs(y):xc(y.ships),wc(y),y.kills.sort((v,E)=>v.die-E.die),Ec(y),Ws(y,Y(i+"/aftermath")),yc(y),y.events=vc(y),Tc(y),ms(y,Y(i+"/orders")),Mc(y),Sc(y),bc(y,Y(i+"/smallcraft-fire")),gs(y,Y(i+"/arsenal")),y}var Rt=new Qt(0,0,0,"YXZ"),_c=N();function Q(i,t,e=i.pos){let{f:n,phase:s,origin:r,rank:a,yaw:o}=i,l=n.sign,h=[0,1.03,.82,.58,.47][a],c=Math.min(t,i.systems?.drive.down??1/0),u=s+c*.038,d=e===i.pos?i.vel:_c;d.set(l*(h+.19*Math.cos(u)),.26*Math.cos(u*1.14),l*(.304*Math.sin(u)-h*Math.sin(o)));let f=ps(i,t,e,d);e.add(r),e.x+=l*(c*h+Math.sin(u)*5),e.z-=l*(c*h*Math.sin(o)+8*Math.cos(u)),e.y+=Math.sin(u*1.14)*6;let p=i.lane?Ss(i,t,e,d):null;if(e===i.pos){if(Rt.set(.035*Math.cos(u)+f.bank,o+(l<0?Math.PI:0)+.1*Math.sin(u)+f.yaw,.045*Math.sin(u*1.14)),p&&(Rt.x+=q.bank,Rt.y+=q.yaw,q.charge)){let m=Rt.y+(i.ram.way??0),A=Math.atan2(-q.run.z,q.run.x)-m;q.turn=(i.ram.way??0)+Math.atan2(Math.sin(A),Math.cos(A)),Rt.y+=q.turn*q.charge,Rt.z+=(Math.atan2(q.run.y,Math.hypot(q.run.x,q.run.z))-Rt.z)*q.charge}i.rot.setFromEuler(Rt)}return e}function vi(i){i.ram.way=0,Q(i,i.ram.to),i.ram.way=q.turn}function tt(i,t){if(Q(i,Math.min(t,i.die)),t>i.die&&!i.breakup?.core&&(i.pos.addScaledVector(i.wake??i.vel,t-i.die),i.knocks))for(let e of i.knocks)t>e.t&&i.pos.addScaledVector(e.push,t-e.t)}function xc(i){let t=[...i].sort((r,a)=>a.length-r.length),e=N(),n=[],s=t.map(r=>{let a=[];for(let o=0;o<=Math.ceil(Math.min(ot,r.die));o++)Q(r,Math.min(o,r.die)),e.set(1,0,0).applyQuaternion(r.rot),a.push({x:r.pos.x,z:r.pos.z,y:r.pos.y,c:e.x,s:e.z});return a});for(let r=0;r<t.length;r++){let a=t[r],o=.56*a.length,l=Bt[a.f.family].half*a.length;n.length=0;for(let d=0;d<r;d++){let f=t[d],p=.56*f.length,m=Bt[f.f.family].half*f.length,A=.113*(a.length+f.length)+1.5,x=1/0,w=-1/0;for(let y=0;y<Math.min(s[r].length,s[d].length);y++){let g=s[r][y],S=s[d][y],_=S.x-g.x,M=S.z-g.z,v=Math.abs(g.c*S.c+g.s*S.s),E=Math.abs(g.c*S.s-g.s*S.c);Math.abs(_*g.c+M*g.s)>o+p*v+m*E+3||Math.abs(M*g.c-_*g.s)>l+m*v+p*E+3||Math.abs(_*S.c+M*S.s)>p+o*v+l*E+3||Math.abs(M*S.c-_*S.s)>m+l*v+o*E+3||(x=Math.min(x,S.y-g.y-A),w=Math.max(w,S.y-g.y+A))}x<w&&n.push([x,w])}let h=0,c=0;n.sort((d,f)=>d[0]-f[0]);for(let[d,f]of n)h>d&&h<f&&(h=f);n.sort((d,f)=>f[1]-d[1]);for(let[d,f]of n)c<f&&c>d&&(c=d);let u=h<-c?h:c;a.origin.y+=u;for(let d of s[r])d.y+=u}}var Mi=N(),Si=N(),Wt=N();function js(i,t,e=i.pos){let{f:n,phase:s,row:r,wing:a}=i,o=n.sign,l=r.phase+t*r.speed-Math.abs(a)*.055,h=l*1.59+r.bank,c=s+t*.46;e.set((r.x+Math.sin(l)*r.range+Math.sin(c)*2.6)*o,r.y+Math.cos(h)*r.high+a*1.85+1.6*Math.cos(c),(r.z+r.cross*Math.sin(l*2+r.bank)+a*6.2+Math.cos(c)*4)*o);let u=t-i.arrive,d=r.home,f=Math.min(d.link.down,n.blackout,d.die),p=Xt(u,6,r.mission==="hunt"?18:13)*(1-Xt(t,f,f+7));if(p>0&&r.mission==="escort"){let m=t*.171+r.bank+a*.046;Wt.set(Math.cos(m)*(d.length*.61+37)-Math.abs(a)*4,18+10*Math.sin(m*2)+a*2.7,r.side*(d.length*.33+28)+Math.sin(m)*23+a*4.4),e.lerp(Wt.applyQuaternion(d.rot).add(d.pos),p)}else if(p>0&&r.mission==="hunt"){let m=r.prey.members[i.k],A=t-1.05-Math.abs(a)*.19,x=p*(1-Xt(A,m.die,m.die+8));A>m.arrive&&x>0&&(Pt(m,Math.min(A,m.die),Wt),Wt.y+=5+a*1.45,Wt.z+=a*2.7,e.lerp(Wt,x),e.y+=Math.sin(x*Math.PI)*(36+a*3))}else if(p>0&&r.mission==="strike"&&r.target){let m=r.target,A=p*(1-Xt(t,m.die-1,m.die+5));if(A>0){let x=t*.34+r.bank+a*.055;Wt.set(Math.cos(x)*(m.length*.78+44)-Math.abs(a)*4.5,Math.sin(x*2)*(m.length*.26+24)+a*3.2,Math.sin(x)*(m.length*.52+34)+r.side*14+a*4.8),e.lerp(Wt.applyQuaternion(m.rot).add(m.pos),A*.88)}}if(t>f){let m=Xt(t,f,f+9);e.z+=m*a*13,e.y+=m*Math.sin(s)*31,t>n.ships[0].die&&(e.x-=o*6*(t-n.ships[0].die)**2)}if(u<8&&(Yt(d,-.06,.018,r.side*Bt[d.f.family].bay,Mi),Si.set(1,.06,r.side*.42).applyQuaternion(d.rot),Mi.addScaledVector(Si,Math.max(0,u)*21),e.lerp(Mi,1-Xt(u,1,8))),e===i.pos){let m=i.vel.set(o*(Math.cos(l)*r.range*r.speed+1.196*Math.cos(c)),-Math.sin(h)*r.high*r.speed*1.59-.736*Math.sin(c),o*(r.cross*Math.cos(l*2+r.bank)*2*r.speed-1.84*Math.sin(c)));u<8&&m.lerp(Si.multiplyScalar(21),1-Xt(u,1,8)),i.rot.setFromEuler(Rt.set(.58*Math.sin(h)+.14*Math.sin(c),Math.atan2(-m.z,m.x),Math.atan2(m.y,Math.hypot(m.x,m.z))))}return e}var ft=6,_t=N(),Ot=N(),Js=N();function yc(i){let t=new Map,e=N(),n=N(),s=N(),r=N(),a=N();function o(h){for(let c=Math.floor((h.pos.x-17)/32);c<=Math.floor((h.pos.x+17)/32);c++)t.has(c)||t.set(c,[]),t.get(c).push(h)}i.collisions=[];let l=ot*ft+2;for(let h of i.fighters)h.path=new Float32Array(l*3),h.first=Math.ceil(h.arrive*ft),h.avoid=0,h.last=0,h.dodge=0;for(let h of i.ships)h.axis=N();for(let h=0;h<l;h++){let c=h/ft;for(let u of i.ships)tt(u,c),u.axis.set(1,0,0).applyQuaternion(u.rot),c>=u.die&&ls(u,c-u.die);for(let u of t.values())u.length=0;for(let u of i.fighters){if(h<u.first||h>Math.ceil(u.die*ft))continue;js(u,c,e),h===u.first&&e.toArray(u.path,h*3),_t.fromArray(u.path,Math.max(h-1,u.first)*3),Ot.copy(e),Ot.y+=u.avoid,r.subVectors(Ot,_t).clampLength(0,10),u.avoid*=.93,u.dodge*=.75;let d=null;for(let f of i.blasts??[])if(c>=f.t&&c<f.t+.5&&c-u.arrive>2&&e.distanceTo(f.u.pos)<f.reach*.62){d=f.u,u.scorched=!0;break}if(!d)for(let f of i.ships){let p=f.length;if(e.distanceToSquared(f.pos)>(p*.84+36)**2||f===u.row.home&&c-u.arrive<1.6)continue;let A=Math.max(0,c-f.die)?f.breakup.parts:null;for(let x=0;x<(A?.length||1);x++){let w=A?.[x];if(w?.dead)continue;let y=w?w.half:.49;w?(a.set(1,0,0).applyQuaternion(w.q).applyQuaternion(f.rot),s.copy(w.center).applyQuaternion(w.q).add(w.offset).multiplyScalar(p).applyQuaternion(f.rot).add(f.pos)):(a.copy(f.axis),s.copy(f.pos)),n.subVectors(Ot,s);let g=n.dot(a),S=(w?w.wide:f.f.family?Bt[f.f.family].bay+.002:.18)*p+2,_=(w?w.high:.12)*p+2;if(Math.abs(g)>p*y+29)continue;n.addScaledVector(a,-wt(g,-p*y,p*y));let M=Math.hypot(n.x,n.z);if(M>S+24||Math.abs(n.y)>_+24)continue;let v=Math.sign(n.y)||1,E=Math.max(0,_+9-Math.abs(n.y))*(1-Xt(M,S,S+24)),C=Math.min(u.row.mission==="hunt"?7:4.4,E);if(u.avoid+=v*C,M<S&&Math.abs(n.y)<_){let b=Math.max(0,_-Math.abs(n.y)-C);if(b>4.5&&Math.abs(r.y)>3.6&&c-u.arrive>3&&M<S*.77){d=f;break}u.avoid+=v*b}}if(d)break}e.y+=u.avoid;for(let f of t.get(Math.floor(e.x/32))??[]){if(f.die<=c||f.row===u.row)continue;let p=e.x-f.pos.x,m=e.y-f.pos.y,A=e.z-f.pos.z;if(p*p+m*m+A*A>289)continue;let x=3*Math.max(h-1,f.first);s.set(_t.x-f.path[x],_t.y-f.path[x+1],_t.z-f.path[x+2]),n.set(p,m,A).sub(s);let w=n.lengthSq(),y=wt(-s.dot(n)/Math.max(1e-4,w),0,1),g=s.addScaledVector(n,y).length();if(g<1.32&&w>7&&c-u.arrive>1&&c-f.arrive>1){e.lerp(_t,1-y),f.die=c,f.pos.copy(e),e.toArray(f.path,h*3),d=f;break}if(g<5){let S=(m<0?-1:1)*(5-g)*.65;u.avoid+=S,e.y+=S}}if(d){if(u.die=c,u.scorched){u.pos.copy(e),e.toArray(u.path,h*3),o(u);continue}u.collision=!0,i.collisions.push({t:c,other:d,u,pos:e.clone(),velocity:r.clone().multiplyScalar(ft)})}u.pos.copy(e),e.toArray(u.path,h*3),o(u)}}}function Pt(i,t,e=i.pos){if(!i.path)return js(i,t,e);let n=wt(t*ft,i.first,Math.ceil(i.die*ft)),s=Math.min(Math.floor(n),ot*ft),r=Math.max(i.first,s-1),a=Math.min(s+1,Math.ceil(i.die*ft));if(_t.fromArray(i.path,s*3),Ot.fromArray(i.path,a*3),e.lerpVectors(_t,Ot,n-s),e===i.pos){_t.fromArray(i.path,r*3);let o=i.vel.subVectors(Ot,_t).multiplyScalar(ft/Math.max(1,a-r));if(a>s){let l=Math.min(a+1,Math.ceil(i.die*ft),ot*ft+1);_t.fromArray(i.path,s*3),Ot.fromArray(i.path,l*3),Js.subVectors(Ot,_t).multiplyScalar(ft/(l-s)),o.lerp(Js,n-s)}i.rot.setFromEuler(Rt.set(.53*Math.sin(i.row.bank+t*.29)+.15*Math.sin(i.phase+t*.46),Math.atan2(-o.z,o.x),Math.atan2(o.y,Math.hypot(o.x,o.z))))}return e}function vc(i){let t=Y(i.seed+"/guns"),e=[],n=i.firstShot,s=i.finale;for(let r of i.fleets){let a=i.fleets[1-r.side];for(let o of[...r.ships,...r.wings.filter(l=>l.k===0)]){let l=o.rank>0,h=Math.max(n,o.arrive+4)+(o.rank===4?r.side*1.52:t()*9.7);for(;h<Math.min(o.die,s);){let c=t(),u=l?h===n?r.family?"lance":"rail":r.family===2?c<.3?"ion":c<.56?"lance":c<.65?"missile":"rail":r.family?c<.22?"ion":c<.4?"lance":c<.49?"missile":"plasma":c<.19?"missile":c<.38?"flak":c<.6?"rail":"cannon":"bolt",d=u==="lance"?.82:u==="missile"?t.range(2.9,4.7):u==="rail"?.34:t.range(.65,1.17),f=u==="flak"?a.wings.filter(m=>m.arrive+3<h&&m.die>h+d):a.ships.filter(m=>m.arrive+1<h&&m.die>h+d),p=t.pick(f);p&&h+d<o.die&&(l||t()<.51)&&e.push({t:h,end:h+d,gun:o,target:p,kind:u,side:t()<.5?-1:1,at:t.range(-.39,.38),bias:t.range(-1,1)}),h+=l?t.range(5.2,10)/(1+.16*o.rank):t.range(3.2,6.3)}}}for(let r of i.kills){if(r.felled==="blast")continue;let a=r.ram?.from??r.die,o=i.fleets[1-r.f.side].ships.find(l=>l.arrive+2<a-2&&l.die>r.die&&!(l.ram&&a>l.ram.from));o&&e.push({t:a-(o.f.family?1.31:.56),end:a,gun:o,target:r,kind:o.f.family?"lance":"rail",side:1,at:0,bias:.1,kill:!0})}return e.filter(r=>r.kill||!(r.gun.ram&&r.end>r.gun.ram.from)&&!e.some(a=>a.kill&&r.gun===a.gun&&r.end+.55>a.t&&r.t<a.end+.55)).sort((r,a)=>r.t-a.t)}function Mc(i){let t=N(),e=N();for(let n of i.events){let s=n.gun,r=s.row;if(!r||r.mission==="strike"||n.t<s.arrive+9||Se(r.home,n.t)||n.t>r.home.die)continue;Pt(s,n.t),e.copy(s.vel).normalize();let a=r.prey?.members||i.fleets[1-s.f.side].wings,o=-1/0,l;for(let h of a){if(h.arrive>n.t||h.die<=n.end)continue;Pt(h,n.end,t),t.sub(s.pos);let c=t.length(),u=e.dot(t.normalize());if(c<3||c>122||u<.35)continue;let d=u-c*.006;d>o&&(o=d,l=h)}l&&(n.target=l,n.intercept=!0,n.focus=!1)}}function Sc(i){let t=Y(i.seed+"/batteries"),e=t()<.5?i.fleets[0]:i.fleets[1],n=e.ships[0],s=i.fleets[1-n.f.side].ships[0],r=Math.min(26,Math.max(i.firstShot+3.2,n.arrive+6.5,s.arrive+4.5)+t.range(.4,4.2)),a=i.events.filter(m=>m.kill||m.kind==="gravity"||m.system||m.miss||m.gun!==n||m.t<r-4.5||m.t>r+5.8),o=i.fleets[1-n.f.side].ships.filter(m=>m.rank>=2&&m.arrive+2<r&&m.die>r+8).sort((m,A)=>A.origin.y-m.origin.y)[0]||s,l=["cannon","plasma","ion"][e.family],h=["rail","ion","rail"][e.family];a.push({t:r,end:r+.98,gun:n,target:o,kind:l,at:.22,bias:.5,side:1,featured:!0},{t:r+2.35,end:r+6.31,gun:n,target:s,kind:"missile",at:-.14,bias:.4,side:-1});let c=n.f.ships.filter(m=>m.rank<4&&m.arrive+2<r+2.66&&m.die>r+5).sort((m,A)=>(m.origin.z-A.origin.z)*n.f.sign+.48*(A.origin.y-m.origin.y))[0];c&&a.push({t:r+2.66,end:r+3.32,gun:c,target:s,kind:h,at:-.28,bias:.68,side:1,cover:!0}),i.opening={gun:n,target:s,start:r-2.46,mid:r+1.92,end:r+6.54};for(let m of[...a]){if(m.cover||m.gun.rank<2||m.kill||!(["plasma","cannon","rail"].includes(m.kind)||m.kind==="ion"&&m.gun.f.family===2)||!m.featured&&t()>.72||Se(m.gun,m.t))continue;let A=m.gun.rank>=3?3:2;m.mount=0,m.broadside=!0;for(let x=1;x<A;x++){let w=x*(m.featured?.255:.148);if(m.end+w>=Math.min(m.gun.die,m.target.die))break;a.push({...m,mount:x,t:m.t+w,end:m.end+w,at:wt(m.at-x*.092,-.421,.424),bias:t.range(-1,1)})}}let u=N(),d=N(),f=N(),p=new Set(i.collisions.flatMap(m=>[m.u,m.other]));for(let m of i.fighters){if(!isFinite(m.die)||p.has(m)||m.scorched)continue;let A=m.die-.59;Pt(m,m.die,u);let x=-1/0,w=null;for(let y of i.fleets[1-m.f.side].squadrons){let g=y.members[1+m.id%7];if(g.arrive+1>A||g.die<m.die)continue;Pt(g,A),f.subVectors(u,g.pos);let S=f.length();if(S<3||S>275)continue;let _=y.prey===m.row&&!Se(y.home,A),M=d.copy(g.vel).normalize().dot(f.normalize())-S*.0018+(_?.18:0);M>x&&(w=g,x=M)}w&&x>.06&&a.push({gun:w,target:m,kind:"bolt",t:A,end:m.die,at:0,bias:.1,side:1,intercept:!0})}i.events=a.sort((m,A)=>m.t-A.t)}function bc(i,t){let e=[],n=N(),s=N(),r=N(),a=N(),o=i.firstShot,l=i.finale;for(let d of i.fleets){let f=i.fleets[1-d.side];for(let p of d.squadrons)if(p.mission==="strike")for(let m=0;m<2;m++){let A=p.members[m],x=Math.max(o+1.5,A.arrive+5.5)+t.range(0,4.5);for(;x<Math.min(A.die,l)-2.6;){Pt(A,x,n),r.copy(A.vel).normalize();let w=p.target&&p.target.arrive+1<x&&p.target.die>x+2.6?p.target:null;if(!w){let y=240;for(let g of f.ships){if(g.arrive+1>=x||g.die<=x+2.6)continue;Q(g,x,s);let S=n.distanceTo(s);S<y&&(y=S,w=g)}}if(w){Q(w,x,s);let y=n.distanceTo(s);if(y<250){let g=t()<.58&&y>42&&x+2.8<Math.min(A.die,w.die),S=g?wt(y/68,1.45,2.75):wt(y/145,.42,.95);x+S<Math.min(A.die,w.die)&&e.push({t:x,end:x+S,gun:A,target:w,kind:g?"missile":"bolt",side:t()<.5?-1:1,at:t.range(-.34,.34),bias:t.range(-.7,.7),bomber:g})}}x+=t.range(7.5,12.5)}}else for(let m=0;m<2;m++){let A=p.members[m],x=Math.max(o+1.2,A.arrive+6)+t.range(0,4.5);for(;x<Math.min(A.die,l)-1.2;){Pt(A,x,n),r.copy(A.vel).normalize();let w=p.prey?.members||f.wings,y=-1/0,g=null,S=0;for(let _ of w){if(_.arrive+1>x||_.die<=x+.65)continue;Pt(_,x+.45,s),a.subVectors(s,n);let M=a.length();if(M<10||M>135)continue;let v=r.dot(a.divideScalar(M));if(v<.42)continue;let E=v-M*.005;E>y&&(y=E,g=_,S=M)}if(g){let _=wt(S/165,.28,.62);x+_<Math.min(A.die,g.die)&&e.push({t:x,end:x+_,gun:A,target:g,kind:"bolt",side:t()<.5?-1:1,at:0,bias:t.range(-.4,.4),intercept:!0})}x+=t.range(6.8,11.5)}}}let h=[...i.events,...e],c=[],u=N();for(let d of h){if(d.kind!=="missile"||d.system||d.kill||d.featured||d.cover||d.miss||d.field||d.end-d.t<1.25||t()>.34)continue;let f=t.range(.32,.62),p=d.t+(d.end-d.t)*f;if(p-d.t<.55||d.gun.die<=p||d.target.die<=p)continue;d.gun.rank?Q(d.gun,d.t,n):Pt(d.gun,d.t,n),Q(d.target,d.end,s),a.lerpVectors(n,s,f);let m=Math.sin(f*Math.PI);a.y+=m*(d.bias*47+18),a.z+=m*(d.side*38);let A=!0;for(let y of i.ships){if(y.arrive>p||y.die<p-1)continue;Q(y,Math.min(p,y.die),u);let g=y===d.target?y.length*.72+18:y.length*.65+14;if(a.distanceTo(u)<g){A=!1;break}}if(!A)continue;let x=null,w=140;for(let y of d.target.f.squadrons)if(y.mission!=="strike")for(let g of y.members){if(g.arrive+2>p-.34||g.die<=p)continue;Pt(g,p-.34,n);let S=n.distanceTo(a);S<w&&(w=S,x=g)}x&&(d.end=p,d.miss=N(),d.interceptPos=a.clone(),d.shotDown=!0,c.push({t:p-.34,end:p,gun:x,target:d.gun,kind:"bolt",side:1,at:0,bias:0,miss:N(),interceptPos:a.clone(),intercept:!0}))}i.events=[...h,...c].sort((d,f)=>d.t-f.t)}function wc(i){let t=Y(i.seed+"/gravity");i.breachedRanks=new Set;let e=Math.max(i.firstShot+15,28),n=Math.min(114,i.finale-20),s=t.pick(["split","graze","miss","cluster","chain"]),r=t()<.55?i.fleets.find(y=>y.family):i.fleets.find(y=>!y.family)??i.fleets[1],a=i.fleets[1-r.side],o=(y,g)=>y.ships.find(S=>S.rank>=3&&S.arrive+4<g-3&&S.die>g+1&&(S.systems?.guns.down??1/0)>g+1)||y.ships.find(S=>S.rank>=2&&S.arrive+4<g-3&&S.die>g+1)||y.ships[0],l=(y,g,S,_,M)=>{for(let v of i.raids){if(v.target!==y||!v.system||v.end<M)continue;let E=v.deck.x-g.x,C=v.deck.z-g.z;if(E*E+C*C<(S+.04)**2||_&&v.deck.x>g.x-.03)return!1}return!0},h=(y,g,S,_,M)=>{let v=T=>{for(let D=0;D<16;D++){let P=_();if(l(y,P,M,S,T))return P}let R=N(.22,.015,S?0:(t()<.5?1:-1)*.115);return l(y,R,M,S,T)?R:null},E=v(g);if(E)return{t:g,center:E};let C=g;for(let T of i.raids)T.target===y&&T.system&&T.end>C&&(C=T.end);let b=C+t.range(2.2,5);if(b<Math.min(n+8,y.die-(S?8:4.5))){let T=v(b)||_();return{t:b,center:T}}return{t:g,center:_()}},c=null,u=t.range(e,n),d=t.range(92,150),f=null,p=[],m=t()<.5?-1:1,A=t.range(-.45,.55),x=(y,g,S)=>Math.min(S,g*y.length*.66/.164);if(s==="chain"){let y=a.ships.filter(g=>g.rank===3&&Number.isFinite(g.die)&&g.die>e+6&&g.die<i.finale-3);if(y.length||([r,a]=[a,r],y=a.ships.filter(g=>g.rank===3&&Number.isFinite(g.die)&&g.die>e+6&&g.die<i.finale-3)),y.length){c=t.pick(y),u=wt(c.die-t.range(4.8,5.8),Math.max(e,c.arrive+14),c.die-4.6);let g=t.range(.165,.202);d=x(c,g,t.range(108,154));let S=h(c,u,!1,()=>N(t.range(-.14,.06),t.range(-.015,.03),(t()<.5?1:-1)*t.range(.085,.125)),g);u=S.t;let _=S.center;Q(c,u),c.breach=$t(c,u,!0,{split:!1,center:_,radius:g}),c.chainFailure=!0,f=Yt(c,_.x,_.y,_.z),p=[c]}else s="graze"}if(s==="cluster"){let y=null,g=N(),S=N();for(let _ of[a,r]){let M=_.ships.filter(E=>E.rank>=3),v=_.ships.filter(E=>E.rank<=2);for(let E=0;E<10;E++){let C=Le(e+2,n-2,(E+.5)/10);for(let b of M){if(b.arrive+12>C||b.die<C+10)continue;Q(b,C,g);let T=[];for(let D of v){if(D.arrive+4>C||D.die<C+2.2)continue;Q(D,C,S);let P=g.distanceTo(S);P<195&&T.push({e:D,d:P})}if(!T.length)continue;T.sort((D,P)=>D.d-P.d);let R=T.length*60+(b.rank===4?45:0)-T[0].d;(!y||R>y.score)&&(y={tf:_,cap:b,at:C,near:T,score:R})}}}if(y){a=y.tf,r=i.fleets[1-a.side],c=y.cap,u=y.at;let _=Number.isFinite(c.die)&&c.die>u+10&&t()<.45,M=_?c.rank===3&&!c.f.family?t.range(.224,.242):t.range(.195,.222):t.range(.176,.206);d=x(c,M,t.range(138,168));let v=h(c,u,_,()=>_?N(t.range(.16,.24),t.range(-.008,.018),0):N(t.range(-.08,.22),t.range(-.015,.045),(t()<.5?1:-1)*t.range(.088,.128)),M);u=v.t;let E=v.center;Q(c,u),c.breach=$t(c,u,!0,{split:_,center:E,radius:M}),f=Yt(c,E.x,E.y,E.z),p=[c];for(let{e:C,d:b}of y.near.slice(0,2))if(!(b>Math.max(145,d*1.65)&&p.length>1)){C.die=u+t.range(.55,.95),C.depart=1/0,i.kills.includes(C)||i.kills.push(C),i.raids=i.raids.filter(T=>!(T.target===C&&T.end>C.die));for(let T of i.raids)if(T.gun===C&&T.end>C.die-1){let R=C.f.ships.find(D=>D!==C&&D.arrive+1<T.t&&D.die>T.end+1&&(D.systems?.guns.down??1/0)>T.end);R&&(T.gun=R)}p.push(C)}}else s="graze"}if(s==="split"){let y=a.ships.filter(b=>b.rank>=3&&Number.isFinite(b.die)&&b.die>e+14);y.length||([r,a]=[a,r],y=a.ships.filter(b=>b.rank>=3&&Number.isFinite(b.die)&&b.die>e+14)),c=t.pick(y);let g=Math.min(n,c.die-12),S=Math.max(e,c.arrive+14);u=t.range(S,Math.max(S+2,g));let _=c.rank===3&&!c.f.family?t.range(.224,.244):t.range(.196,.224);d=x(c,_,t.range(98,148));let M=h(c,u,!0,()=>N(t.range(.16,.24),t.range(-.008,.018),0),_);u=M.t;let v=M.center;Q(c,u);let E=N(t.range(.28,.82),t.range(.45,.95)*(t()<.5?1:-1),t.range(-.68,.68)),C=N(t.range(.006,.014),t.range(.01,.023)*(t()<.5?1:-1),t.range(-.015,.015));c.breach=$t(c,u,!0,{split:!0,center:v,radius:_,axis:E,drift:C}),f=Yt(c,v.x,v.y,v.z),p=[c]}else if(s==="graze"){let y=a.ships.filter(E=>E.rank>=3&&E.die>e+12);c=t.pick(y.length?y:[a.ships[0]]);let g=Math.min(n,c.die-10),S=Math.max(e,c.arrive+14);u=t.range(S,Math.max(S+2,g));let _=t.range(.132,.152);d=x(c,_,t.range(86,138));let M=h(c,u,!1,()=>N(t.range(-.1,.22),t.range(.015,.045),(t()<.5?1:-1)*t.range(.142,.176)),_);u=M.t;let v=M.center;Q(c,u),c.breach=$t(c,u,!0,{split:!1,center:v,radius:_}),f=Yt(c,v.x,v.y,v.z),p=[c]}else if(s==="miss"){let y=a.ships.filter(C=>C.rank>=3&&C.die>e+12);c=t.pick(y.length?y:[a.ships[0]]);let g=Math.min(n,c.die-10),S=Math.max(e,c.arrive+14);u=t.range(S,Math.max(S+2,g)),d=t.range(84,142),Q(c,u);let _=t()<.5?1:-1,M=t()<.5?1:-1,v=N(t.range(-.16,.36),M*t.range(.22,.36),_*t.range(.42,.62));f=Yt(c,v.x,v.y,v.z);let E=N();for(let C of i.ships){if(C.arrive>u||C.die<u-1)continue;Q(C,u,E);let b=C.length*.62+22,T=f.distanceTo(E);T<b&&f.addScaledVector(E.subVectors(f,E).normalize(),b-T+8)}p=[]}let w=o(r,u);if((w.systems?.guns.down??1/0)<=u+1){let y=r.ships.find(g=>g.arrive+4<u-3&&g.die>u+1&&(g.systems?.guns.down??1/0)>u+1);y&&(w=y)}c.breach&&i.breachedRanks.add(c.f.side+":"+c.rank),i.gravityTarget=c,i.torpedoTime=u,i.gravity={outcome:s,gun:w,target:c,t:u,radius:d,side:m,bias:A,p:f,victims:p,miss:s==="miss"}}function Ec(i){let t=Y(i.seed+"/reactors");i.wells=[];for(let e of i.kills){e.failure=e.rank===4||e.chainFailure?"magazine":t.pick(["drive","magazine","fuel","core"]),Zt(e,Y(i.seed+"/break/"+e.id));let n=e.f.side+":"+e.rank,s=e===i.gravityTarget||e.breach||i.breachedRanks.has(n);e.failure==="core"&&e.rank>=3&&!s?(i.breachedRanks.add(n),Q(e,e.die),e.breach=$t(e,e.die+.09,!1),i.wells.push({t:e.die+.6,p:Yt(e,-.19,0,0),radius:e.length*1.28,source:e})):e.failure==="core"&&e.rank>=3&&s&&(e.failure=t.pick(["drive","magazine","fuel"]),Zt(e,Y(i.seed+"/break/"+e.id)))}if(!i.wells.length&&t()<.68){let e=i.kills.find(n=>n.rank===3&&n!==i.gravityTarget&&!n.breach&&!n.chainFailure&&!i.breachedRanks.has(n.f.side+":"+n.rank));e&&(e.failure="core",i.breachedRanks.add(e.f.side+":"+e.rank),Zt(e,Y(i.seed+"/break/"+e.id)),Q(e,e.die),e.breach=$t(e,e.die+.09,!1),i.wells.push({t:e.die+.6,p:Yt(e,-.19,0,0),radius:e.length*1.28,source:e}))}for(let e of i.kills)Me(i,e)}function Tc(i){let t=i.gravity,{gun:e,target:n,t:s,radius:r,side:a,bias:o,p:l,outcome:h,victims:c,miss:u}=t;i.wells.push({t:s,p:l,radius:r,source:n,weapon:!0,outcome:h,victims:c,miss:u});for(let d of i.events)d.kill&&d.gun===e&&d.end>s-4&&d.t<s+1&&(d.gun=e.f.ships.find(f=>f!==e&&f.arrive+2<d.t&&f.die>d.end)||e);i.events=i.events.filter(d=>d.gun!==e||d.end<s-4||d.t>s+1),i.events.push({t:s-3,end:s,gun:e,target:n,kind:"gravity",side:a,at:.24,bias:o,field:l,outcome:h,missedField:u}),i.events.sort((d,f)=>d.t-f.t),i.wells.sort((d,f)=>d.t-f.t)}function Yt(i,t,e,n,s=N()){return s.set(t,e,n).multiplyScalar(i.length).applyQuaternion(i.rot).add(i.pos)}function tr(i){let t=[],e=[],n=new Set,s=new Set;function r(a){if(!(!a||typeof a!="object"||n.has(a)))if(n.add(a),a instanceof U)t.push(a);else if(a instanceof W)e.push(a);else if(ArrayBuffer.isView(a))s.add(a.buffer);else if(Array.isArray(a)||a instanceof Set)a.forEach(r);else for(let o of Object.keys(a))r(a[o])}return r(i),[{world:i,vectors:t,rotations:e},[...s]]}self.onmessage=({data:i})=>{let t=performance.now(),e=Ks(i),n=performance.now()-t,[s,r]=tr(e);self.postMessage({...s,ms:n,version:"fd466086bc88"},r)};
