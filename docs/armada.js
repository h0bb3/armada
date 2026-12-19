/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Nc=0,Jo=1,Uc=2;var Ys=1,Fc=2,cs=3,Mi=0,kt=1,en=2,Ni=0,Si=1,Zs=2,Ko=3,$o=4,Oc=5;var Ui=100,Bc=101,zc=102,kc=103,Vc=104,Gc=200,Hc=201,Wc=202,Xc=203,Qo=204,jo=205,qc=206,Yc=207,Zc=208,Jc=209,Kc=210,$c=211,Qc=212,jc=213,eh=214,Gr=0,Hr=1,Wr=2,ts=3,Xr=4,qr=5,Yr=6,Zr=7,el=0,th=1,nh=2,Bn=0,tl=1,nl=2,il=3,sl=4,rl=5,al=6,ol=7;var ll=300,Fi=301,hs=302,ga=303,xa=304,$n=1e3,Un=1001,Jr=1002,Et=1003,ih=1004;var Js=1005;var Pt=1006,_a=1007;var cn=1008;var Kt=1009,cl=1010,hl=1011,us=1012,va=1013,$t=1014,tn=1015,hn=1016,ya=1017,Ma=1018,Oi=1020,ul=35902,dl=35899,fl=1021,pl=1022,un=1023,Qn=1026,ni=1027,Sa=1028,ba=1029,zn=1030,Ta=1031;var wa=1033,Ks=33776,$s=33777,Qs=33778,js=33779,Aa=35840,Ea=35841,Ca=35842,Ra=35843,Ia=36196,Pa=37492,La=37496,Da=37488,Na=37489,er=37490,Ua=37491,Fa=37808,Oa=37809,Ba=37810,za=37811,ka=37812,Va=37813,Ga=37814,Ha=37815,Wa=37816,Xa=37817,qa=37818,Ya=37819,Za=37820,Ja=37821,Ka=36492,$a=36494,Qa=36495,ja=36283,eo=36284,tr=36285,to=36286;var Is=2300,Kr=2301,kr=2302,Ho=2303,Wo=2400,Xo=2401,qo=2402;var sh=3200;var ml=0,rh=1,ii="",rn="srgb",Ps="srgb-linear",Ls="linear",mt="srgb";var Vr=7680;var ah=519,oh=512,lh=513,ch=514,gl=515,hh=516,uh=517,xl=518,_l=519,dh=35044,Bi=35048;var vl="300 es",_n=2e3,Ds=2001;function Zu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ju(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fh(){let i=Ns("canvas");return i.style.display="block",i}var hc={},ns=null;function yl(...i){let e="THREE."+i.shift();ns?ns("log",e,...i):console.log(e,...i)}function ph(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=ph(i);let e="THREE."+i.shift();if(ns)ns("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=ph(i);let e="THREE."+i.shift();if(ns)ns("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Es(...i){let e=i.join(" ");e in hc||(hc[e]=!0,Ye(...i))}function mh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var gh={[Gr]:Gr,[Wr]:Yr,[Xr]:Xr,[ts]:qr,[Hr]:Hr,[Yr]:Wr,[Zr]:Zr,[qr]:ts},Fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uc=1234567,Cs=Math.PI/180,is=180/Math.PI;function ds(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function Ml(i,e){return(i%e+e)%e}function Ku(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function $u(i,e,t){return i!==e?(t-i)/(e-i):0}function Rs(i,e,t){return(1-t)*i+t*e}function Qu(i,e,t,n){return Rs(i,e,1-Math.exp(-t*n))}function ju(i,e=1){return e-Math.abs(Ml(i,e*2)-e)}function ed(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function td(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function nd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function id(i,e){return i+Math.random()*(e-i)}function sd(i){return i*(.5-Math.random())}function rd(i){i!==void 0&&(uc=i);let e=uc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ad(i){return i*Cs}function od(i){return i*is}function ld(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function cd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),p=r((e-n)/2),u=a((e-n)/2),m=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*p,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*p,o*c);break;case"ZXZ":i.set(l*p,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*x,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*x,o*c);break;case"ZYZ":i.set(l*x,l*m,o*h,o*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xh(i,e){if(e.constructor===Float32Array)return i;let t=bl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function _h(i,e){if(e.constructor===Float32Array)return i;let t=bl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var nr={DEG2RAD:Cs,RAD2DEG:is,generateUUID:ds,clamp:lt,euclideanModulo:Ml,mapLinear:Ku,inverseLerp:$u,lerp:Rs,damp:Qu,pingpong:ju,smoothstep:ed,smootherstep:td,randInt:nd,randFloat:id,randFloatSpread:sd,seededRandom:rd,degToRad:ad,radToDeg:od,isPowerOfTwo:ld,ceilPowerOfTwo:cd,floorPowerOfTwo:Sl,setQuaternionFromProperEuler:hd,normalize:_h,denormalize:xh},st=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],u=r[a+0],m=r[a+1],x=r[a+2],_=r[a+3];if(p!==_||l!==u||c!==m||h!==x){let f=l*u+c*m+h*x+p*_;f<0&&(u=-u,m=-m,x=-x,_=-_,f=-f);let d=1-o;if(f<.9995){let v=Math.acos(f),S=Math.sin(v);d=Math.sin(d*v)/S,o=Math.sin(o*v)/S,l=l*d+u*o,c=c*d+m*o,h=h*d+x*o,p=p*d+_*o}else{l=l*d+u*o,c=c*d+m*o,h=h*d+x*o,p=p*d+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=v,c*=v,h*=v,p*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[a],u=r[a+1],m=r[a+2],x=r[a+3];return e[t]=o*x+h*p+l*m-c*u,e[t+1]=l*x+h*u+c*p-o*m,e[t+2]=c*x+h*m+o*u-l*p,e[t+3]=h*x-o*p-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(r/2),u=l(n/2),m=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*p+c*m*x,this._y=c*m*p-u*h*x,this._z=c*h*x+u*m*p,this._w=c*h*p-u*m*x;break;case"YXZ":this._x=u*h*p+c*m*x,this._y=c*m*p-u*h*x,this._z=c*h*x-u*m*p,this._w=c*h*p+u*m*x;break;case"ZXY":this._x=u*h*p-c*m*x,this._y=c*m*p+u*h*x,this._z=c*h*x+u*m*p,this._w=c*h*p-u*m*x;break;case"ZYX":this._x=u*h*p-c*m*x,this._y=c*m*p+u*h*x,this._z=c*h*x-u*m*p,this._w=c*h*p+u*m*x;break;case"YZX":this._x=u*h*p+c*m*x,this._y=c*m*p+u*h*x,this._z=c*h*x-u*m*p,this._w=c*h*p-u*m*x;break;case"XZY":this._x=u*h*p-c*m*x,this._y=c*m*p-u*h*x,this._z=c*h*x+u*m*p,this._w=c*h*p+u*m*x;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],u=n+o+p;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return To.copy(this).projectOnVector(e),this.sub(To)}reflect(e){return this.sub(To.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},To=new Q,dc=new dt,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],u=n[2],m=n[5],x=n[8],_=s[0],f=s[3],d=s[6],v=s[1],S=s[4],M=s[7],w=s[2],b=s[5],g=s[8];return r[0]=a*_+o*v+l*w,r[3]=a*f+o*S+l*b,r[6]=a*d+o*M+l*g,r[1]=c*_+h*v+p*w,r[4]=c*f+h*S+p*b,r[7]=c*d+h*M+p*g,r[2]=u*_+m*v+x*w,r[5]=u*f+m*S+x*b,r[8]=u*d+m*M+x*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,u=o*l-h*r,m=c*r-a*l,x=t*p+n*u+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=p*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=m*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wo.makeScale(e,t)),this}rotate(e){return Es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wo.makeRotation(-e)),this}translate(e,t){return Es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wo=new Ke,fc=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pc=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ud(){let i={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?Ls:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ps]:{primaries:e,whitePoint:n,transfer:Ls,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var ot=ud();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ki,$r=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ki===void 0&&(ki=Ns("canvas")),ki.width=e.width,ki.height=e.height;let s=ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ns("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Kn(t[n]/255)*255):t[n]=Kn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dd=0,ss=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ao(s[a].image)):r.push(Ao(s[a]))}else r=Ao(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$r.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var fd=0,Eo=new Q,jt=class i extends Fn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Un,s=Un,r=Pt,a=cn,o=un,l=Kt,c=i.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=ds(),this.name="",this.source=new ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eo).x}get height(){return this.source.getSize(Eo).y}get depth(){return this.source.getSize(Eo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ll)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $n:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case Jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $n:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case Jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=ll;jt.DEFAULT_ANISOTROPY=1;var Mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],u=l[1],m=l[5],x=l[9],_=l[2],f=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-_)<.01&&Math.abs(x-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+_)<.1&&Math.abs(x+f)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(m+1)/2,w=(d+1)/2,b=(h+u)/4,g=(p+_)/4,y=(x+f)/4;return S>M&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=g/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=y/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=y/r),this.set(n,s,r,t),this}let v=Math.sqrt((f-x)*(f-x)+(p-_)*(p-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(f-x)/v,this.y=(p-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qr=class extends Fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new jt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ss(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lt=class extends Qr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Us=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jr=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ut=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,p,u,m,x,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,p,u,m,x,_,f)}set(e,t,n,s,r,a,o,l,c,h,p,u,m,x,_,f){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=p,d[14]=u,d[3]=m,d[7]=x,d[11]=_,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vi.setFromMatrixColumn(e,0).length(),r=1/Vi.setFromMatrixColumn(e,1).length(),a=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let u=a*h,m=a*p,x=o*h,_=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=m+x*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=x+m*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,m=l*p,x=c*h,_=c*p;t[0]=u+_*o,t[4]=x*o-m,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=m*o-x,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,m=l*p,x=c*h,_=c*p;t[0]=u-_*o,t[4]=-a*p,t[8]=x+m*o,t[1]=m+x*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,m=a*p,x=o*h,_=o*p;t[0]=l*h,t[4]=x*c-m,t[8]=u*c+_,t[1]=l*p,t[5]=_*c+u,t[9]=m*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,m=a*c,x=o*l,_=o*c;t[0]=l*h,t[4]=_-u*p,t[8]=x*p+m,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*p+x,t[10]=u-_*p}else if(e.order==="XZY"){let u=a*l,m=a*c,x=o*l,_=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=u*p+_,t[5]=a*h,t[9]=m*p-x,t[2]=x*p-m,t[6]=o*h,t[10]=_*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pd,e,md)}lookAt(e,t,n){let s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ui.crossVectors(n,nn),ui.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ui.crossVectors(n,nn)),ui.normalize(),vr.crossVectors(nn,ui),s[0]=ui.x,s[4]=vr.x,s[8]=nn.x,s[1]=ui.y,s[5]=vr.y,s[9]=nn.y,s[2]=ui.z,s[6]=vr.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],u=n[9],m=n[13],x=n[2],_=n[6],f=n[10],d=n[14],v=n[3],S=n[7],M=n[11],w=n[15],b=s[0],g=s[4],y=s[8],R=s[12],E=s[1],N=s[5],B=s[9],z=s[13],L=s[2],G=s[6],V=s[10],H=s[14],Y=s[3],D=s[7],q=s[11],ae=s[15];return r[0]=a*b+o*E+l*L+c*Y,r[4]=a*g+o*N+l*G+c*D,r[8]=a*y+o*B+l*V+c*q,r[12]=a*R+o*z+l*H+c*ae,r[1]=h*b+p*E+u*L+m*Y,r[5]=h*g+p*N+u*G+m*D,r[9]=h*y+p*B+u*V+m*q,r[13]=h*R+p*z+u*H+m*ae,r[2]=x*b+_*E+f*L+d*Y,r[6]=x*g+_*N+f*G+d*D,r[10]=x*y+_*B+f*V+d*q,r[14]=x*R+_*z+f*H+d*ae,r[3]=v*b+S*E+M*L+w*Y,r[7]=v*g+S*N+M*G+w*D,r[11]=v*y+S*B+M*V+w*q,r[15]=v*R+S*z+M*H+w*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],u=e[10],m=e[14],x=e[3],_=e[7],f=e[11],d=e[15],v=l*m-c*u,S=o*m-c*p,M=o*u-l*p,w=a*m-c*h,b=a*u-l*h,g=a*p-o*h;return t*(_*v-f*S+d*M)-n*(x*v-f*w+d*b)+s*(x*S-_*w+d*g)-r*(x*M-_*b+f*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],u=e[10],m=e[11],x=e[12],_=e[13],f=e[14],d=e[15],v=t*o-n*a,S=t*l-s*a,M=t*c-r*a,w=n*l-s*o,b=n*c-r*o,g=s*c-r*l,y=h*_-p*x,R=h*f-u*x,E=h*d-m*x,N=p*f-u*_,B=p*d-m*_,z=u*d-m*f,L=v*z-S*B+M*N+w*E-b*R+g*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/L;return e[0]=(o*z-l*B+c*N)*G,e[1]=(s*B-n*z-r*N)*G,e[2]=(_*g-f*b+d*w)*G,e[3]=(u*b-p*g-m*w)*G,e[4]=(l*E-a*z-c*R)*G,e[5]=(t*z-s*E+r*R)*G,e[6]=(f*M-x*g-d*S)*G,e[7]=(h*g-u*M+m*S)*G,e[8]=(a*B-o*E+c*y)*G,e[9]=(n*E-t*B-r*y)*G,e[10]=(x*b-_*M+d*v)*G,e[11]=(p*M-h*b-m*v)*G,e[12]=(o*R-a*N-l*y)*G,e[13]=(t*N-n*R+s*y)*G,e[14]=(_*S-x*w-f*v)*G,e[15]=(h*w-p*S+u*v)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,p=o+o,u=r*c,m=r*h,x=r*p,_=a*h,f=a*p,d=o*p,v=l*c,S=l*h,M=l*p,w=n.x,b=n.y,g=n.z;return s[0]=(1-(_+d))*w,s[1]=(m+M)*w,s[2]=(x-S)*w,s[3]=0,s[4]=(m-M)*b,s[5]=(1-(u+d))*b,s[6]=(f+v)*b,s[7]=0,s[8]=(x+S)*g,s[9]=(f-v)*g,s[10]=(1-(u+_))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Vi.set(s[0],s[1],s[2]).length(),o=Vi.set(s[4],s[5],s[6]).length(),l=Vi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Tn.copy(this);let c=1/a,h=1/o,p=1/l;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=p,Tn.elements[9]*=p,Tn.elements[10]*=p,t.setFromRotationMatrix(Tn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=_n,l=!1){let c=this.elements,h=2*r/(t-e),p=2*r/(n-s),u=(t+e)/(t-e),m=(n+s)/(n-s),x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(o===_n)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ds)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=_n,l=!1){let c=this.elements,h=2/(t-e),p=2/(n-s),u=-(t+e)/(t-e),m=-(n+s)/(n-s),x,_;if(l)x=1/(a-r),_=a/(a-r);else if(o===_n)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ds)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vi=new Q,Tn=new ut,pd=new Q(0,0,0),md=new Q(1,1,1),ui=new Q,vr=new Q,nn=new Q,mc=new ut,gc=new dt,vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],u=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gc.setFromEuler(this),this.setFromQuaternion(gc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Fs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gd=0,xc=new Q,Gi=new dt,Wn=new ut,yr=new Q,Ms=new Q,xd=new Q,_d=new dt,_c=new Q(1,0,0),vc=new Q(0,1,0),yc=new Q(0,0,1),Mc={type:"added"},vd={type:"removed"},Hi={type:"childadded",child:null},Co={type:"childremoved",child:null},qt=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Q,t=new vn,n=new dt,s=new Q(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new Ke}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.premultiply(Gi),this}rotateX(e){return this.rotateOnAxis(_c,e)}rotateY(e){return this.rotateOnAxis(vc,e)}rotateZ(e){return this.rotateOnAxis(yc,e)}translateOnAxis(e,t){return xc.copy(e).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_c,e)}translateY(e){return this.translateOnAxis(vc,e)}translateZ(e){return this.translateOnAxis(yc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yr.copy(e):yr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Ms,yr,this.up):Wn.lookAt(yr,Ms,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(Wn),this.quaternion.premultiply(Gi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vd),Co.child=e,this.dispatchEvent(Co),Co.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,e,xd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,_d,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),u=a(e.skeletons),m=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};qt.DEFAULT_UP=new Q(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},yd={type:"move"},rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,n),d=this._getHandJoint(c,_);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),m=.02,x=.005;c.inputState.pinching&&u>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Jn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function Ro(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=Ml(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ro(a,r,e+1/3),this.g=Ro(a,r,e),this.b=Ro(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=vh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return ot.workingToColorSpace(Xt.copy(this),e),Math.round(lt(Xt.r*255,0,255))*65536+Math.round(lt(Xt.g*255,0,255))*256+Math.round(lt(Xt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Xt.copy(this),t);let n=Xt.r,s=Xt.g,r=Xt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=rn){ot.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,s=Xt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Mr);let n=Rs(di.h,Mr.h,t),s=Rs(di.s,Mr.s,t),r=Rs(di.l,Mr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new Ze;Ze.NAMES=vh;var Os=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wn=new Q,Xn=new Q,Io=new Q,qn=new Q,Wi=new Q,Xi=new Q,Sc=new Q,Po=new Q,Lo=new Q,Do=new Q,No=new Mt,Uo=new Mt,Fo=new Mt,Nn=class i{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wn.subVectors(e,t),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wn.subVectors(s,t),Xn.subVectors(n,t),Io.subVectors(e,t);let a=wn.dot(wn),o=wn.dot(Xn),l=wn.dot(Io),c=Xn.dot(Xn),h=Xn.dot(Io),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,m=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return No.setScalar(0),Uo.setScalar(0),Fo.setScalar(0),No.fromBufferAttribute(e,t),Uo.fromBufferAttribute(e,n),Fo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(No,r.x),a.addScaledVector(Uo,r.y),a.addScaledVector(Fo,r.z),a}static isFrontFacing(e,t,n,s){return wn.subVectors(n,t),Xn.subVectors(e,t),wn.cross(Xn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),wn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Wi.subVectors(s,n),Xi.subVectors(r,n),Po.subVectors(e,n);let l=Wi.dot(Po),c=Xi.dot(Po);if(l<=0&&c<=0)return t.copy(n);Lo.subVectors(e,s);let h=Wi.dot(Lo),p=Xi.dot(Lo);if(h>=0&&p<=h)return t.copy(s);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Wi,a);Do.subVectors(e,r);let m=Wi.dot(Do),x=Xi.dot(Do);if(x>=0&&m<=x)return t.copy(r);let _=m*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(Xi,o);let f=h*x-m*p;if(f<=0&&p-h>=0&&m-x>=0)return Sc.subVectors(r,s),o=(p-h)/(p-h+(m-x)),t.copy(s).addScaledVector(Sc,o);let d=1/(f+_+u);return a=_*d,o=u*d,t.copy(n).addScaledVector(Wi,a).addScaledVector(Xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yn=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sr.copy(n.boundingBox)),Sr.applyMatrix4(e.matrixWorld),this.union(Sr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ss),br.subVectors(this.max,Ss),qi.subVectors(e.a,Ss),Yi.subVectors(e.b,Ss),Zi.subVectors(e.c,Ss),fi.subVectors(Yi,qi),pi.subVectors(Zi,Yi),Ci.subVectors(qi,Zi);let t=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Ci.z,Ci.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Ci.z,0,-Ci.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Ci.y,Ci.x,0];return!Oo(t,qi,Yi,Zi,br)||(t=[1,0,0,0,1,0,0,0,1],!Oo(t,qi,Yi,Zi,br))?!1:(Tr.crossVectors(fi,pi),t=[Tr.x,Tr.y,Tr.z],Oo(t,qi,Yi,Zi,br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yn=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],An=new Q,Sr=new yn,qi=new Q,Yi=new Q,Zi=new Q,fi=new Q,pi=new Q,Ci=new Q,Ss=new Q,br=new Q,Tr=new Q,Ri=new Q;function Oo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ri.fromArray(i,r);let o=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=e.dot(Ri),c=t.dot(Ri),h=n.dot(Ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Rt=new Q,wr=new st,Md=0,Cn=class extends Fn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Md++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dh,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=e!==void 0?bl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix3(e),this.setXY(t,wr.x,wr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_h(e,this.array)}};var Bs=class extends Cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zs=class extends Cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends Cn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sd=new yn,bs=new Q,Bo=new Q,On=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);let t=bs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(bs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(Bo)),this.expandByPoint(bs.copy(e.center).sub(Bo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bd=0,xn=new ut,zo=new qt,Ji=new Q,sn=new yn,Ts=new yn,Bt=new Q,an=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zu(e)?zs:Bs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return zo.lookAt(e),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ts.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(sn.min,Ts.min),sn.expandByPoint(Bt),Bt.addVectors(sn.max,Ts.max),sn.expandByPoint(Bt)):(sn.expandByPoint(Ts.min),sn.expandByPoint(Ts.max))}sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Bt.fromBufferAttribute(o,c),l&&(Ji.fromBufferAttribute(e,c),Bt.add(Ji)),s=Math.max(s,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new Q,l[R]=new Q;let h=new Q,p=new Q,u=new Q,m=new st,x=new st,_=new st,f=new Q,d=new Q;function v(R,E,N){c[R]=c[E]=c[N]=1,h.fromBufferAttribute(n,R),p.fromBufferAttribute(n,E),u.fromBufferAttribute(n,N),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,E),_.fromBufferAttribute(r,N),p.sub(h),u.sub(h),x.sub(m),_.sub(m);let B=1/(x.x*_.y-_.x*x.y);isFinite(B)&&(f.copy(p).multiplyScalar(_.y).addScaledVector(u,-x.y).multiplyScalar(B),d.copy(u).multiplyScalar(x.x).addScaledVector(p,-_.x).multiplyScalar(B),o[R].add(f),o[E].add(f),o[N].add(f),l[R].add(d),l[E].add(d),l[N].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,E=S.length;R<E;++R){let N=S[R],B=N.start,z=N.count;for(let L=B,G=B+z;L<G;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let M=new Q,w=new Q,b=new Q,g=new Q;function y(R){b.fromBufferAttribute(s,R),g.copy(b);let E=o[R];M.copy(E),M.sub(b.multiplyScalar(b.dot(E))).normalize(),w.crossVectors(g,E);let B=w.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,B)}for(let R=0,E=n.count;R<E;++R)c[R]&&y(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new Q,r=new Q,a=new Q,o=new Q,l=new Q,c=new Q,h=new Q,p=new Q;if(e)for(let u=0,m=e.count;u<m;u+=3){let x=e.getX(u+0),_=e.getX(u+1),f=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,m=t.count;u<m;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),m=0,x=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let d=0;d<h;d++)u[x++]=c[m++]}return new Cn(u,h,p)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let u=c[h],m=e(u,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let m=c[p];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let u=0,m=p.length;u<m;u++)h.push(p[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ko=new Q,Td=new Q,wd=new Ke,En=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ko.subVectors(n,t).cross(Td.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ko),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wd.getNormalMatrix(e),s=this.coplanarPoint(ko).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ad=0,Li=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=Si,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=jo,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vr,this.stencilZFail=Vr,this.stencilZPass=Vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new En().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zn=new Q,Vo=new Q,Ar=new Q,Er=new Q,as=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vo.copy(e).add(t).multiplyScalar(.5),Ar.copy(t).sub(e).normalize(),Er.copy(this.origin).sub(Vo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ar),o=Er.dot(this.direction),l=-Er.dot(Ar),c=Er.lengthSq(),h=Math.abs(1-a*a),p,u,m,x;if(h>0)if(p=a*l-o,u=a*o-l,x=r*h,p>=0)if(u>=-x)if(u<=x){let _=1/h;p*=_,u*=_,m=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=r,p=Math.max(0,-(a*u+o)),m=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(a*u+o)),m=-p*p+u*(u+2*l)+c;else u<=-x?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+u*(u+2*l)+c):u<=x?(p=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+u*(u+2*l)+c);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),m=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Vo).addScaledVector(Ar,u),m}intersectSphere(e,t){if(e.radius<0)return null;Zn.subVectors(e.center,this.origin);let n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=e.x-a.x,u=e.y-a.y,m=e.z-a.z,x=t.x-a.x,_=t.y-a.y,f=t.z-a.z,d=n.x-a.x,v=n.y-a.y,S=n.z-a.z,M=Math.abs(l),w=Math.abs(c),b=Math.abs(h),g,y,R,E,N,B,z,L,G,V,H,Y;if(M>=w&&M>=b?(R=l,B=p,G=x,Y=d,l>=0?(g=c,y=h,E=u,N=m,z=_,L=f,V=v,H=S):(g=h,y=c,E=m,N=u,z=f,L=_,V=S,H=v)):w>=b?(R=c,B=u,G=_,Y=v,c>=0?(g=h,y=l,E=m,N=p,z=f,L=x,V=S,H=d):(g=l,y=h,E=p,N=m,z=x,L=f,V=d,H=S)):(R=h,B=m,G=f,Y=S,h>=0?(g=l,y=c,E=p,N=u,z=x,L=_,V=d,H=v):(g=c,y=l,E=u,N=p,z=_,L=x,V=v,H=d)),R===0)return null;let D=g/R,q=y/R,ae=1/R,Ae=E-D*B,Ce=N-q*B,P=z-D*G,ee=L-q*G,$=V-D*Y,ve=H-q*Y,ne=$*ee-ve*P,j=Ae*ve-Ce*$,ge=P*Ce-ee*Ae;if(s){if(ne<0||j<0||ge<0)return null}else if((ne<0||j<0||ge<0)&&(ne>0||j>0||ge>0))return null;let xe=ne+j+ge;if(xe===0)return null;let Fe=ae*(ne*B+j*G+ge*Y);return(xe>0?Fe<0:Fe>0)?null:this.at(Fe/xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gi=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bc=new ut,Ii=new as,Cr=new On,Tc=new Q,Rr=new Q,Ir=new Q,Pr=new Q,Go=new Q,Lr=new Q,wc=new Q,Dr=new Q,At=class extends qt{constructor(e=new an,t=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Lr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],p=r[l];h!==0&&(Go.fromBufferAttribute(p,e),a?Lr.addScaledVector(Go,h):Lr.addScaledVector(Go.sub(t),h))}t.add(Lr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(r),Ii.copy(e.ray).recast(e.near),!(Cr.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Cr,Tc)===null||Ii.origin.distanceToSquared(Tc)>(e.far-e.near)**2))&&(bc.copy(r).invert(),Ii.copy(e.ray).applyMatrix4(bc),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ii)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let f=u[x],d=a[f.materialIndex],v=Math.max(f.start,m.start),S=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let M=v,w=S;M<w;M+=3){let b=o.getX(M),g=o.getX(M+1),y=o.getX(M+2);s=Nr(this,d,e,n,c,h,p,b,g,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let f=x,d=_;f<d;f+=3){let v=o.getX(f),S=o.getX(f+1),M=o.getX(f+2);s=Nr(this,a,e,n,c,h,p,v,S,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let f=u[x],d=a[f.materialIndex],v=Math.max(f.start,m.start),S=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let M=v,w=S;M<w;M+=3){let b=M,g=M+1,y=M+2;s=Nr(this,d,e,n,c,h,p,b,g,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let f=x,d=_;f<d;f+=3){let v=f,S=f+1,M=f+2;s=Nr(this,a,e,n,c,h,p,v,S,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Ed(i,e,t,n,s,r,a,o){let l;if(e.side===kt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Mi,o),l===null)return null;Dr.copy(o),Dr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Dr);return c<t.near||c>t.far?null:{distance:c,point:Dr.clone(),object:i}}function Nr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Rr),i.getVertexPosition(l,Ir),i.getVertexPosition(c,Pr);let h=Ed(i,e,t,n,Rr,Ir,Pr,wc);if(h){let p=new Q;Nn.getBarycoord(wc,Rr,Ir,Pr,p),s&&(h.uv=Nn.getInterpolatedAttribute(s,o,l,c,p,new st)),r&&(h.uv1=Nn.getInterpolatedAttribute(r,o,l,c,p,new st)),a&&(h.normal=Nn.getInterpolatedAttribute(a,o,l,c,p,new Q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new Q,materialIndex:0};Nn.getNormal(Rr,Ir,Pr,u.normal),h.face=u,h.barycoord=p}return h}var Rn=class extends jt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Et,h=Et,p,u){super(null,a,o,l,c,h,s,r,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jn=class extends Cn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ki=new ut,Ac=new ut,Ur=[],Ec=new yn,Cd=new ut,ws=new At,As=new On,Di=class extends At{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ki),Ec.copy(e.boundingBox).applyMatrix4(Ki),this.boundingBox.union(Ec)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ki),As.copy(e.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(As)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),As.copy(this.boundingSphere),As.applyMatrix4(n),e.ray.intersectsSphere(As)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ki),Ac.multiplyMatrices(n,Ki),ws.matrixWorld=Ac,ws.raycast(e,Ur);for(let a=0,o=Ur.length;a<o;a++){let l=Ur[a];l.instanceId=r,l.object=this,t.push(l)}Ur.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new jn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rn(new Float32Array(s*this.count),s,this.count,Sa,tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pi=new On,Rd=new st(.5,.5),Fr=new Q,ei=class{constructor(e=new En,t=new En,n=new En,s=new En,r=new En,a=new En){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_n,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],u=r[6],m=r[7],x=r[8],_=r[9],f=r[10],d=r[11],v=r[12],S=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,m-h,d-x,w-v).normalize(),s[1].setComponents(c+a,m+h,d+x,w+v).normalize(),s[2].setComponents(c+o,m+p,d+_,w+S).normalize(),s[3].setComponents(c-o,m-p,d-_,w-S).normalize(),n)s[4].setComponents(l,u,f,M).normalize(),s[5].setComponents(c-l,m-u,d-f,w-M).normalize();else if(s[4].setComponents(c-l,m-u,d-f,w-M).normalize(),t===_n)s[5].setComponents(c+l,m+u,d+f,w+M).normalize();else if(t===Ds)s[5].setComponents(l,u,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){Pi.center.set(0,0,0);let t=Rd.distanceTo(e.center);return Pi.radius=.7071067811865476+t,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Fr.x=s.normal.x>0?e.max.x:e.min.x,Fr.y=s.normal.y>0?e.max.y:e.min.y,Fr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cc=new ut,ea=class i{constructor(){this.coordinateSystem=_n,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Cc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ei),n[s].setFromProjectionMatrix(Cc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ei),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ks=class extends jt{constructor(e=[],t=Fi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var on=class extends jt{constructor(e,t,n=$t,s,r,a,o=Et,l=Et,c,h=Qn,p=1){if(h!==Qn&&h!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vs=class extends on{constructor(e,t=$t,n=Fi,s,r,a=Et,o=Et,l,c=Qn){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Gs=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xi=class i extends an{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],u=0,m=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(p,2));function x(_,f,d,v,S,M,w,b,g,y,R){let E=M/g,N=w/y,B=M/2,z=w/2,L=b/2,G=g+1,V=y+1,H=0,Y=0,D=new Q;for(let q=0;q<V;q++){let ae=q*N-z;for(let Ae=0;Ae<G;Ae++){let Ce=Ae*E-B;D[_]=Ce*v,D[f]=ae*S,D[d]=L,c.push(D.x,D.y,D.z),D[_]=0,D[f]=0,D[d]=b>0?1:-1,h.push(D.x,D.y,D.z),p.push(Ae/g),p.push(1-q/y),H+=1}}for(let q=0;q<y;q++)for(let ae=0;ae<g;ae++){let Ae=u+ae+G*q,Ce=u+ae+G*(q+1),P=u+(ae+1)+G*(q+1),ee=u+(ae+1)+G*q;l.push(Ae,Ce,ee),l.push(Ce,P,ee),Y+=6}o.addGroup(m,Y,R),m+=Y,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ta=class i extends an{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new wt(r,3)),this.setAttribute("normal",new wt(r.slice(),3)),this.setAttribute("uv",new wt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new Q,M=new Q,w=new Q;for(let b=0;b<t.length;b+=3)m(t[b+0],S),m(t[b+1],M),m(t[b+2],w),l(S,M,w,v)}function l(v,S,M,w){let b=w+1,g=[];for(let y=0;y<=b;y++){g[y]=[];let R=v.clone().lerp(M,y/b),E=S.clone().lerp(M,y/b),N=b-y;for(let B=0;B<=N;B++)B===0&&y===b?g[y][B]=R:g[y][B]=R.clone().lerp(E,B/N)}for(let y=0;y<b;y++)for(let R=0;R<2*(b-y)-1;R++){let E=Math.floor(R/2);R%2===0?(u(g[y][E+1]),u(g[y+1][E]),u(g[y][E])):(u(g[y][E+1]),u(g[y+1][E+1]),u(g[y+1][E]))}}function c(v){let S=new Q;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let v=new Q;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let M=f(v)/2/Math.PI+.5,w=d(v)/Math.PI+.5;a.push(M,1-w)}x(),p()}function p(){for(let v=0;v<a.length;v+=6){let S=a[v+0],M=a[v+2],w=a[v+4],b=Math.max(S,M,w),g=Math.min(S,M,w);b>.9&&g<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function m(v,S){let M=v*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function x(){let v=new Q,S=new Q,M=new Q,w=new Q,b=new st,g=new st,y=new st;for(let R=0,E=0;R<r.length;R+=9,E+=6){v.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),b.set(a[E+0],a[E+1]),g.set(a[E+2],a[E+3]),y.set(a[E+4],a[E+5]),w.copy(v).add(S).add(M).divideScalar(3);let N=f(w);_(b,E+0,v,N),_(g,E+2,S,N),_(y,E+4,M,N)}}function _(v,S,M,w){w<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=w/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Hs=class i extends ta{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var In=class i extends an{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=e/o,u=t/l,m=[],x=[],_=[],f=[];for(let d=0;d<h;d++){let v=d*u-a;for(let S=0;S<c;S++){let M=S*p-r;x.push(M,-v,0),_.push(0,0,1),f.push(S/o),f.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<o;v++){let S=v+c*d,M=v+c*(d+1),w=v+1+c*(d+1),b=v+1+c*d;m.push(S,M,b),m.push(M,w,b)}this.setIndex(m),this.setAttribute("position",new wt(x,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ws=class i extends an{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new Q,u=new Q,m=[],x=[],_=[],f=[];for(let d=0;d<=n;d++){let v=[],S=d/n,M=a+S*o,w=e*Math.cos(M),b=Math.sqrt(e*e-w*w),g=0;d===0&&a===0?g=.5/t:d===n&&l===Math.PI&&(g=-.5/t);for(let y=0;y<=t;y++){let R=y/t,E=s+R*r;p.x=-b*Math.cos(E),p.y=w,p.z=b*Math.sin(E),x.push(p.x,p.y,p.z),u.copy(p).normalize(),_.push(u.x,u.y,u.z),f.push(R+g,1-S),v.push(c++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<t;v++){let S=h[d][v+1],M=h[d][v],w=h[d+1][v],b=h[d+1][v+1];(d!==0||a>0)&&m.push(S,M,b),(d!==n-1||l<Math.PI)&&m.push(M,w,b)}this.setIndex(m),this.setAttribute("position",new wt(x,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function zi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Rc(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Rc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=zi(i[t]);for(let s in n)e[s]=n[s]}return e}function Rc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Id(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Tl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var yh={clone:zi,merge:Yt},Pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,It=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pd,this.fragmentShader=Ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zi(e.uniforms),this.uniformsGroups=Id(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new st().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},na=class extends It{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ia=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sa=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $i(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Or(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var _i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ra=class extends _i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wo,endingEnd:Wo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xo:r=e,o=2*t-n;break;case qo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xo:a=e,l=2*n-t;break;case qo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,m=this._weightNext,x=(n-t)/(s-t),_=x*x,f=_*x,d=-u*f+2*u*_-u*x,v=(1+u)*f+(-1.5-2*u)*_+(-.5+u)*x+1,S=(-1-m)*f+(1.5+m)*_+.5*x,M=m*f-m*_;for(let w=0;w!==o;++w)r[w]=d*a[h+w]+v*a[c+w]+S*a[l+w]+M*a[p+w];return r}},aa=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),p=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*p+a[l+u]*h;return r}},oa=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},la=class extends _i{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let x=(n-t)/(s-t),_=1-x;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*x;return r}let u=o*2,m=e-1;for(let x=0;x!==o;++x){let _=a[c+x],f=a[l+x],d=m*u+x*2,v=p[d],S=p[d+1],M=e*u+x*2,w=h[M],b=h[M+1],g=Nd(n,t,v,w,s);r[x]=Mh(g,_,S,b,f)}return r}};function Mh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Dd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Nd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Mh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Dd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$i(t,this.TimeBufferType),this.values=$i(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$i(e.times,Array),values:$i(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Or(e.settings)&&(n.settings={inTangents:$i(e.settings.inTangents,Array),outTangents:$i(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new la(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case Kr:t=this.InterpolantFactoryMethodLinear;break;case kr:t=this.InterpolantFactoryMethodSmooth;break;case Ho:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return Kr;case this.InterpolantFactoryMethodSmooth:return kr;case this.InterpolantFactoryMethodBezier:return Ho}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Or(this.settings)&&(Ic(this.settings.inTangents,e),Ic(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Or(this.settings)&&(Pc(this.settings.inTangents,e),Pc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Ju(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*n,u=p-n,m=p+n;for(let x=0;x!==n;++x){let _=t[p+x];if(_!==t[u+x]||_!==t[m+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,u=a*n;for(let m=0;m!==n;++m)t[u+m]=t[p+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Or(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ic(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Pc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Kr;var vi=class extends ln{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Is;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};ca.prototype.ValueTypeName="color";var ha=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};ha.prototype.ValueTypeName="number";var ua=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)dt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xs=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ua(this.times,this.values,this.getValueSize(),e)}};Xs.prototype.ValueTypeName="quaternion";Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends ln{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Is;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};da.prototype.ValueTypeName="vector";var fa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let m=c[p],x=c[p+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sh=new fa,pa=class{constructor(e){this.manager=e!==void 0?e:Sh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=new Q,zr=new dt,Dn=new Q,ti=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Br,zr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Br,zr,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Br,zr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Br,zr,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},mi=new Q,Lc=new st,Dc=new st,Jt=class extends ti{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return is*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,Lc,Dc),t.subVectors(Dc,Lc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var os=class extends ti{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var qs=class extends an{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Qi=-90,ji=1,ls=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(Qi,ji,e,t);s.layers=this.layers,this.add(s);let r=new Jt(Qi,ji,e,t);r.layers=this.layers,this.add(r);let a=new Jt(Qi,ji,e,t);a.layers=this.layers,this.add(a);let o=new Jt(Qi,ji,e,t);o.layers=this.layers,this.add(o);let l=new Jt(Qi,ji,e,t);l.layers=this.layers,this.add(l);let c=new Jt(Qi,ji,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===_n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,u,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ma=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var wl="\\[\\]\\.:\\/",Ud=new RegExp("["+wl+"]","g"),Al="[^"+wl+"]",Fd="[^"+wl.replace("\\.","")+"]",Od=/((?:WC+[\/:])*)/.source.replace("WC",Al),Bd=/(WCOD+)?/.source.replace("WCOD",Fd),zd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Al),kd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Al),Vd=new RegExp("^"+Od+Bd+zd+kd+"$"),Gd=["material","materials","bones","map"],Yo=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ud,"")}static parseTrackName(e){let t=Vd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Yo;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yx=new Float32Array(1);var Zo=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function El(i,e,t,n){let s=Hd(n);switch(t){case fl:return i*e;case Sa:return i*e/s.components*s.byteLength;case ba:return i*e/s.components*s.byteLength;case zn:return i*e*2/s.components*s.byteLength;case Ta:return i*e*2/s.components*s.byteLength;case pl:return i*e*3/s.components*s.byteLength;case un:return i*e*4/s.components*s.byteLength;case wa:return i*e*4/s.components*s.byteLength;case Ks:case $s:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qs:case js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ea:case Ra:return Math.max(i,16)*Math.max(e,8)/4;case Aa:case Ca:return Math.max(i,8)*Math.max(e,8)/2;case Ia:case Pa:case Da:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case La:case er:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ka:case $a:case Qa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ja:case eo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case tr:case to:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hd(i){switch(i){case Kt:case cl:return{byteLength:1,components:1};case us:case hl:case hn:return{byteLength:2,components:1};case ya:case Ma:return{byteLength:2,components:4};case $t:case va:case tn:return{byteLength:4,components:1};case ul:case dl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Wh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Xd(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,p=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let h=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,h);else{p.sort((m,x)=>m.start-x.start);let u=0;for(let m=1;m<p.length;m++){let x=p[u],_=p[m];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++u,p[u]=_)}p.length=u+1;for(let m=0,x=p.length;m<x;m++){let _=p[m];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yd=`#ifdef USE_ALPHAHASH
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
#endif`,Zd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qd=`#ifdef USE_AOMAP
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
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ef=`#ifdef USE_BATCHING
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
#endif`,tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,af=`#ifdef USE_IRIDESCENCE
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
#endif`,of=`#ifdef USE_BUMPMAP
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
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gf=`#define PI 3.141592653589793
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
} // validated`,xf=`vec3 transformedNormal = objectNormal;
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
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tf=`#ifdef USE_ENVMAP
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
#endif`,wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,If=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Df=`#ifdef USE_GRADIENTMAP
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
}`,Nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Of=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bf=`#ifdef USE_ENVMAP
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
#endif`,zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hf=`PhysicalMaterial material;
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
#endif`,Wf=`uniform sampler2D dfgLUT;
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
}`,Xf=`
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,np=`#if defined( USE_POINTS_UV )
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
#endif`,ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ap=`#if defined( USE_MORPHCOLORS )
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
#endif`,op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`#ifdef USE_MORPHTARGETS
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
#endif`,cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mp=`#ifdef USE_NORMALMAP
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
#endif`,gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_p=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ip=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pp=`float getShadowMask() {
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
}`,Lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yp=`uniform sampler2D t2D;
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`uniform float backgroundBlurriness;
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`#include <common>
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
}`,jp=`#if DEPTH_PACKING == 3200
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
}`,em=`#define DISTANCE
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
}`,tm=`#define DISTANCE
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
}`,mm=`#define PHONG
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
}`,gm=`#define STANDARD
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
}`,xm=`#define STANDARD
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
}`,_m=`#define TOON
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
}`,vm=`#define TOON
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
}`,ym=`uniform float size;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Sm=`#include <common>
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
}`,bm=`uniform vec3 color;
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
}`,Tm=`uniform float rotation;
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
}`,it={alphahash_fragment:qd,alphahash_pars_fragment:Yd,alphamap_fragment:Zd,alphamap_pars_fragment:Jd,alphatest_fragment:Kd,alphatest_pars_fragment:$d,aomap_fragment:Qd,aomap_pars_fragment:jd,batching_pars_vertex:ef,batching_vertex:tf,begin_vertex:nf,beginnormal_vertex:sf,bsdfs:rf,iridescence_fragment:af,bumpmap_pars_fragment:of,clipping_planes_fragment:lf,clipping_planes_pars_fragment:cf,clipping_planes_pars_vertex:hf,clipping_planes_vertex:uf,color_fragment:df,color_pars_fragment:ff,color_pars_vertex:pf,color_vertex:mf,common:gf,defaultnormal_vertex:xf,displacementmap_pars_vertex:_f,displacementmap_vertex:vf,emissivemap_fragment:yf,emissivemap_pars_fragment:Mf,colorspace_fragment:Sf,colorspace_pars_fragment:bf,envmap_fragment:Tf,envmap_common_pars_fragment:wf,envmap_pars_fragment:Af,envmap_pars_vertex:Ef,envmap_physical_pars_fragment:Bf,envmap_vertex:Cf,fog_vertex:Rf,fog_pars_vertex:If,fog_fragment:Pf,fog_pars_fragment:Lf,gradientmap_pars_fragment:Df,lightmap_pars_fragment:Nf,lights_lambert_fragment:Uf,lights_lambert_pars_fragment:Ff,lights_pars_begin:Of,lights_toon_fragment:zf,lights_toon_pars_fragment:kf,lights_phong_fragment:Vf,lights_phong_pars_fragment:Gf,lights_physical_fragment:Hf,lights_physical_pars_fragment:Wf,lights_fragment_begin:Xf,lights_fragment_maps:qf,lights_fragment_end:Yf,lightprobes_pars_fragment:Zf,logdepthbuf_fragment:Jf,logdepthbuf_pars_fragment:Kf,logdepthbuf_pars_vertex:$f,logdepthbuf_vertex:Qf,map_fragment:jf,map_pars_fragment:ep,map_particle_fragment:tp,map_particle_pars_fragment:np,metalnessmap_fragment:ip,metalnessmap_pars_fragment:sp,morphinstance_vertex:rp,morphcolor_vertex:ap,morphnormal_vertex:op,morphtarget_pars_vertex:lp,morphtarget_vertex:cp,normal_fragment_begin:hp,normal_fragment_maps:up,normal_pars_fragment:dp,normal_pars_vertex:fp,normal_vertex:pp,normalmap_pars_fragment:mp,clearcoat_normal_fragment_begin:gp,clearcoat_normal_fragment_maps:xp,clearcoat_pars_fragment:_p,iridescence_pars_fragment:vp,opaque_fragment:yp,packing:Mp,premultiplied_alpha_fragment:Sp,project_vertex:bp,dithering_fragment:Tp,dithering_pars_fragment:wp,roughnessmap_fragment:Ap,roughnessmap_pars_fragment:Ep,shadowmap_pars_fragment:Cp,shadowmap_pars_vertex:Rp,shadowmap_vertex:Ip,shadowmask_pars_fragment:Pp,skinbase_vertex:Lp,skinning_pars_vertex:Dp,skinning_vertex:Np,skinnormal_vertex:Up,specularmap_fragment:Fp,specularmap_pars_fragment:Op,tonemapping_fragment:Bp,tonemapping_pars_fragment:zp,transmission_fragment:kp,transmission_pars_fragment:Vp,uv_pars_fragment:Gp,uv_pars_vertex:Hp,uv_vertex:Wp,worldpos_vertex:Xp,background_vert:qp,background_frag:Yp,backgroundCube_vert:Zp,backgroundCube_frag:Jp,cube_vert:Kp,cube_frag:$p,depth_vert:Qp,depth_frag:jp,distance_vert:em,distance_frag:tm,equirect_vert:nm,equirect_frag:im,linedashed_vert:sm,linedashed_frag:rm,meshbasic_vert:am,meshbasic_frag:om,meshlambert_vert:lm,meshlambert_frag:cm,meshmatcap_vert:hm,meshmatcap_frag:um,meshnormal_vert:dm,meshnormal_frag:fm,meshphong_vert:pm,meshphong_frag:mm,meshphysical_vert:gm,meshphysical_frag:xm,meshtoon_vert:_m,meshtoon_frag:vm,points_vert:ym,points_frag:Mm,shadow_vert:Sm,shadow_frag:bm,sprite_vert:Tm,sprite_frag:wm},Be={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Vn={basic:{uniforms:Yt([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Yt([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Yt([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Yt([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Yt([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ze(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Yt([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Yt([Be.points,Be.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Yt([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Yt([Be.common,Be.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Yt([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Yt([Be.sprite,Be.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Yt([Be.common,Be.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Yt([Be.lights,Be.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Vn.physical={uniforms:Yt([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var no={r:0,b:0,g:0},Am=new ut,Xh=new Ke;Xh.set(-1,0,0,0,1,0,0,0,1);function Em(i,e,t,n,s,r){let a=new Ze(0),o=s===!0?0:1,l,c,h=null,p=0,u=null;function m(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let M=v.backgroundBlurriness>0;S=e.get(S,M)}return S}function x(v){let S=!1,M=m(v);M===null?f(a,o):M&&M.isColor&&(f(M,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,S){let M=m(S);M&&M.isCubeTexture?(c===void 0&&(c=new At(new xi(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:zi(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Am.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xh),c.material.toneMapped=ot.getTransfer(M.colorSpace)!==mt,(h!==M||p!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,p=M.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new At(new In(2,2),new It({name:"BackgroundMaterial",uniforms:zi(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ot.getTransfer(M.colorSpace)!==mt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||p!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,p=M.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,S){v.getRGB(no,Tl(i)),t.buffers.color.setClear(no.r,no.g,no.b,S,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),o=S,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,f(a,o)},render:x,addToRenderList:_,dispose:d}}function Cm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,B,z,L,G){let V=!1,H=p(N,L,z,B);r!==H&&(r=H,c(r.object)),V=m(N,L,z,G),V&&x(N,L,z,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(N,B,z,L),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function p(N,B,z,L){let G=L.wireframe===!0,V=n[B.id];V===void 0&&(V={},n[B.id]=V);let H=N.isInstancedMesh===!0?N.id:0,Y=V[H];Y===void 0&&(Y={},V[H]=Y);let D=Y[z.id];D===void 0&&(D={},Y[z.id]=D);let q=D[G];return q===void 0&&(q=u(l()),D[G]=q),q}function u(N){let B=[],z=[],L=[];for(let G=0;G<t;G++)B[G]=0,z[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:z,attributeDivisors:L,object:N,attributes:{},index:null}}function m(N,B,z,L){let G=r.attributes,V=B.attributes,H=0,Y=z.getAttributes();for(let D in Y)if(Y[D].location>=0){let ae=G[D],Ae=V[D];if(Ae===void 0&&(D==="instanceMatrix"&&N.instanceMatrix&&(Ae=N.instanceMatrix),D==="instanceColor"&&N.instanceColor&&(Ae=N.instanceColor)),ae===void 0||ae.attribute!==Ae||Ae&&ae.data!==Ae.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function x(N,B,z,L){let G={},V=B.attributes,H=0,Y=z.getAttributes();for(let D in Y)if(Y[D].location>=0){let ae=V[D];ae===void 0&&(D==="instanceMatrix"&&N.instanceMatrix&&(ae=N.instanceMatrix),D==="instanceColor"&&N.instanceColor&&(ae=N.instanceColor));let Ae={};Ae.attribute=ae,ae&&ae.data&&(Ae.data=ae.data),G[D]=Ae,H++}r.attributes=G,r.attributesNum=H,r.index=L}function _(){let N=r.newAttributes;for(let B=0,z=N.length;B<z;B++)N[B]=0}function f(N){d(N,0)}function d(N,B){let z=r.newAttributes,L=r.enabledAttributes,G=r.attributeDivisors;z[N]=1,L[N]===0&&(i.enableVertexAttribArray(N),L[N]=1),G[N]!==B&&(i.vertexAttribDivisor(N,B),G[N]=B)}function v(){let N=r.newAttributes,B=r.enabledAttributes;for(let z=0,L=B.length;z<L;z++)B[z]!==N[z]&&(i.disableVertexAttribArray(z),B[z]=0)}function S(N,B,z,L,G,V,H){H===!0?i.vertexAttribIPointer(N,B,z,G,V):i.vertexAttribPointer(N,B,z,L,G,V)}function M(N,B,z,L){_();let G=L.attributes,V=z.getAttributes(),H=B.defaultAttributeValues;for(let Y in V){let D=V[Y];if(D.location>=0){let q=G[Y];if(q===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(q=N.instanceColor)),q!==void 0){let ae=q.normalized,Ae=q.itemSize,Ce=e.get(q);if(Ce===void 0)continue;let P=Ce.buffer,ee=Ce.type,$=Ce.bytesPerElement,ve=ee===i.INT||ee===i.UNSIGNED_INT||q.gpuType===va;if(q.isInterleavedBufferAttribute){let ne=q.data,j=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,ge=q.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let xe=0;xe<D.locationSize;xe++)d(D.location+xe,ne.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let xe=0;xe<D.locationSize;xe++)f(D.location+xe);i.bindBuffer(i.ARRAY_BUFFER,P);for(let xe=0;xe<D.locationSize;xe++)S(D.location+xe,Ae/D.locationSize,ee,ae,j*$,(ge+Ae/D.locationSize*xe)*$,ve)}else{if(q.isInstancedBufferAttribute){for(let ne=0;ne<D.locationSize;ne++)d(D.location+ne,q.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ne=0;ne<D.locationSize;ne++)f(D.location+ne);i.bindBuffer(i.ARRAY_BUFFER,P);for(let ne=0;ne<D.locationSize;ne++)S(D.location+ne,Ae/D.locationSize,ee,ae,Ae*$,Ae/D.locationSize*ne*$,ve)}}else if(H!==void 0){let ae=H[Y];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(D.location,ae);break;case 3:i.vertexAttrib3fv(D.location,ae);break;case 4:i.vertexAttrib4fv(D.location,ae);break;default:i.vertexAttrib1fv(D.location,ae)}}}}v()}function w(){R();for(let N in n){let B=n[N];for(let z in B){let L=B[z];for(let G in L){let V=L[G];for(let H in V)h(V[H].object),delete V[H];delete L[G]}}delete n[N]}}function b(N){if(n[N.id]===void 0)return;let B=n[N.id];for(let z in B){let L=B[z];for(let G in L){let V=L[G];for(let H in V)h(V[H].object),delete V[H];delete L[G]}}delete n[N.id]}function g(N){for(let B in n){let z=n[B];for(let L in z){let G=z[L];if(G[N.id]===void 0)continue;let V=G[N.id];for(let H in V)h(V[H].object),delete V[H];delete G[N.id]}}}function y(N){for(let B in n){let z=n[B],L=N.isInstancedMesh===!0?N.id:0,G=z[L];if(G!==void 0){for(let V in G){let H=G[V];for(let Y in H)h(H[Y].object),delete H[Y];delete G[V]}delete z[L],Object.keys(z).length===0&&delete n[B]}}}function R(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:f,disableUnusedAttributes:v}}function Rm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Im(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==un&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let y=g===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Kt&&g!==tn&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:b}}function Pm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new En,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let m=p.length!==0||u||n!==0||s;return s=u,n=p.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){t=h(p,u,0)},this.setState=function(p,u,m){let x=p.clippingPlanes,_=p.clipIntersection,f=p.clipShadows,d=i.get(p);if(!s||x===null||x.length===0||r&&!f)r?h(null):c();else{let v=r?0:n,S=v*4,M=d.clippingState||null;l.value=M,M=h(x,u,S,m);for(let w=0;w!==S;++w)M[w]=t[w];d.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,u,m,x){let _=p!==null?p.length:0,f=null;if(_!==0){if(f=l.value,x!==!0||f===null){let d=m+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<d)&&(f=new Float32Array(d));for(let S=0,M=m;S!==_;++S,M+=4)a.copy(p[S]).applyMatrix4(v,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}var rr=class extends Lt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ks(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xi(5,5,5),r=new It({name:"CubemapFromEquirect",uniforms:zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:Ni});r.uniforms.tEquirect.value=t;let a=new At(s,r),o=t.minFilter;return t.minFilter===cn&&(t.minFilter=Pt),new ls(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},bh=256,Lm=3,Dm=20,qh=256,Yh=16,Nm=3,Um=new Q,Fm=new Ze,so=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ls(1,10,null),this._boxMesh=new At(new xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Um}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,x=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Fm));let f=new ls(n,s,h);return f.position.copy(o),f.update(l,e),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=x,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bh,Sl(e))}_fromTexture(e,t){e.mapping===Fi||e.mapping===hs?this._setSize(e.image.length===0?bh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Th(e,!1,!1),n=Math.log2(e)-Lm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Th(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Fi||e.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ah()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Om(),this._integrationMaterial=Bm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Yh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Nm)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(qh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Th(i,e,t){return new rr(i,{minFilter:cn,generateMipmaps:e,type:hn,colorSpace:Ps,depthBuffer:t})}function ar(i,e,t){return new It({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:kt,blending:Ni,depthTest:!1,depthWrite:!1})}function Om(){return ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qh}u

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
	`)}function Bm(){return ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yh}},`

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
	`)}function zm(){return ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dm}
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
	`)}function wh(){return ar("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ah(){return ar("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function km(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===ga||m===xa)if(e.has(u)){let x=e.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let _=new rr(x.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,x=m===ga||m===xa,_=m===Fi||m===hs;if(x||_){let f=t.get(u),d=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new so(i)),f=x?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),f.texture;if(f!==void 0)return f.texture;{let v=u.image;return x&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new so(i)),f=x?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,m){return m===ga?u.mapping=Fi:m===xa&&(u.mapping=hs),u}function l(u){let m=0,x=6;for(let _=0;_<x;_++)u[_]!==void 0&&m++;return m===x}function c(u){let m=u.target;m.removeEventListener("dispose",c);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Vm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Es("WebGLRenderer: "+n+" extension not supported."),s}}}function Gm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let f in x.attributes)e.remove(x.attributes[f]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let _=r.get(x);_&&(e.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(x){let _=x.attributes;for(let f in _)e.update(_[f],i.ARRAY_BUFFER)}function p(x){let _=x.index,f=x.attributes.position,d=0;if(f===void 0)return;let v=_!==null?_.array.length:f.array.length/3-1,S=f.count>=65535?zs:Bs,M=new S(Math.ceil(v/3)*6,1),w=M.array;if(_!==null){let g=_.array;d=_.version;for(let y=0,R=0;y<v;y+=3){let E=g[y+0],N=g[y+1],B=g[y+2];w[R++]=E,w[R++]=N,w[R++]=N,w[R++]=B,w[R++]=B,w[R++]=E}}else{d=f.version;for(let g=0,y=0;g<v;g+=3){let R=g+0,E=g+1,N=g+2;w[y++]=R,w[y++]=E,w[y++]=E,w[y++]=N,w[y++]=N,w[y++]=R}}M.version=d;let b=r.get(x);b&&e.remove(b),r.set(x,M)}function u(x){let _=r.get(x);if(_){let f=x.index;f!==null&&_.version<f.version&&p(x)}else p(x);return r.get(x)}function m(){for(let x in s){let _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Hm(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),t.update(u,n,1)}function c(p,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,p*a,m),t.update(u,n,m))}function h(p,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,m);let _=0;for(let f=0;f<m;f++)_+=u[f];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Wm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Xm(i,e,t){let n=new WeakMap,s=new Mt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==p){let R=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;m===!0&&(S=1),x===!0&&(S=2),_===!0&&(S=3);let M=o.attributes.position.count*S,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*w*4*p),g=new Us(b,M,w,p);g.type=tn,g.needsUpdate=!0;let y=S*4;for(let E=0;E<p;E++){let N=f[E],B=d[E],z=v[E],L=M*w*4*E;for(let G=0;G<N.count;G++){let V=G*y;m===!0&&(s.fromBufferAttribute(N,G),b[L+V+0]=s.x,b[L+V+1]=s.y,b[L+V+2]=s.z,b[L+V+3]=0),x===!0&&(s.fromBufferAttribute(B,G),b[L+V+4]=s.x,b[L+V+5]=s.y,b[L+V+6]=s.z,b[L+V+7]=0),_===!0&&(s.fromBufferAttribute(z,G),b[L+V+8]=s.x,b[L+V+9]=s.y,b[L+V+10]=s.z,b[L+V+11]=z.itemSize===4?s.w:1)}}u={count:p,texture:g,size:new st(M,w)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function qm(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,u=e.get(c,p);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Ym={[tl]:"LINEAR_TONE_MAPPING",[nl]:"REINHARD_TONE_MAPPING",[il]:"CINEON_TONE_MAPPING",[sl]:"ACES_FILMIC_TONE_MAPPING",[al]:"AGX_TONE_MAPPING",[ol]:"NEUTRAL_TONE_MAPPING",[rl]:"CUSTOM_TONE_MAPPING"};function Zm(i,e,t,n,s,r){let a=new Lt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new an;h.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new wt([0,2,0,0,2,0],2));let p=new na({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new At(h,p),m=new os(-1,1,1,-1,0,1),x=null,_=null,f=!1,d,v=null,S=[],M=!1;this.setSize=function(w,b){a.setSize(w,b),o!==null&&o.setSize(w,b),l!==null&&l.setSize(w,b);for(let g=0;g<S.length;g++){let y=S[g];y.setSize&&y.setSize(w,b)}},this.setEffects=function(w){S=w,M=S.length>0&&S[0].isRenderPass===!0;let b=a.width,g=a.height;S.length>0&&o===null&&(o=new Lt(b,g,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new Lt(b,g,{type:hn,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&S.some(R=>R.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new on(b,g),r===!0&&(c.format=ni,c.type=Oi)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let R=0;R<S.length;R++){let E=S[R];E.setSize&&E.setSize(b,g),y&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(w,b){if(f||w.toneMapping===Bn&&S.length===0)return!1;if(v=b,b!==null){let g=b.width,y=b.height;(a.width!==g||a.height!==y)&&this.setSize(g,y)}return M===!1&&w.setRenderTarget(a),d=w.toneMapping,w.toneMapping=Bn,!0},this.hasRenderPass=function(){return M},this.end=function(w,b){w.toneMapping=d,f=!0;let g=a,y=o;for(let R=0;R<S.length;R++){let E=S[R];E.enabled!==!1&&(E.render(w,y,g,b),E.needsSwap!==!1&&(g=y,y=y===o?l:o))}if(x!==w.outputColorSpace||_!==w.toneMapping){x=w.outputColorSpace,_=w.toneMapping,p.defines={},ot.getTransfer(x)===mt&&(p.defines.SRGB_TRANSFER="");let R=Ym[_];R&&(p.defines[R]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=g.texture,w.setRenderTarget(v),w.render(u,m),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var Zh=new jt,Jh=new on(1,1),Kh=new Vs(1),$h=new Us,Qh=new jr,jh=new ks,Eh=[],Ch=[],Rh=new Float32Array(16),Ih=new Float32Array(9),Ph=new Float32Array(4);function ps(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Eh[s];if(r===void 0&&(r=new Float32Array(s),Eh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ao(i,e){let t=Ch[e];t===void 0&&(t=new Int32Array(e),Ch[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Jm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Ph.set(n),i.uniformMatrix2fv(this.addr,!1,Ph),Nt(t,n)}}function eg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Ih.set(n),i.uniformMatrix3fv(this.addr,!1,Ih),Nt(t,n)}}function tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Rh.set(n),i.uniformMatrix4fv(this.addr,!1,Rh),Nt(t,n)}}function ng(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function ag(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function oo(i){return i.version===0&&(i.compareFunction=_l,i.needsUpdate=!0),i}function hg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=oo(Jh):r=Zh,t.setTexture2D(e||r,s)}function ug(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Qh,s)}function dg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=oo(Kh):r=jh,t.setTextureCube(e||r,s)}function fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$h,s)}function pg(i){switch(i){case 5126:return Jm;case 35664:return Km;case 35665:return $m;case 35666:return Qm;case 35674:return jm;case 35675:return eg;case 35676:return tg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return ag;case 36294:return og;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return fg}}function mg(i,e){i.uniform1fv(this.addr,e)}function gg(i,e){let t=ps(e,this.size,2);i.uniform2fv(this.addr,t)}function xg(i,e){let t=ps(e,this.size,3);i.uniform3fv(this.addr,t)}function _g(i,e){let t=ps(e,this.size,4);i.uniform4fv(this.addr,t)}function vg(i,e){let t=ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function yg(i,e){let t=ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Mg(i,e){let t=ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Sg(i,e){i.uniform1iv(this.addr,e)}function bg(i,e){i.uniform2iv(this.addr,e)}function Tg(i,e){i.uniform3iv(this.addr,e)}function wg(i,e){i.uniform4iv(this.addr,e)}function Ag(i,e){i.uniform1uiv(this.addr,e)}function Eg(i,e){i.uniform2uiv(this.addr,e)}function Cg(i,e){i.uniform3uiv(this.addr,e)}function Rg(i,e){i.uniform4uiv(this.addr,e)}function Ig(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=oo(Jh):a=Zh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Pg(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Qh,r[a])}function Lg(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=oo(Kh):a=jh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Dg(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||$h,r[a])}function Ng(i){switch(i){case 5126:return mg;case 35664:return gg;case 35665:return xg;case 35666:return _g;case 35674:return vg;case 35675:return yg;case 35676:return Mg;case 5124:case 35670:return Sg;case 35667:case 35671:return bg;case 35668:case 35672:return Tg;case 35669:case 35673:return wg;case 5125:return Ag;case 36294:return Eg;case 36295:return Cg;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Dg}}var Il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pg(t.type)}},Pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ng(t.type)}},Ll=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Cl=/(\w+)(\])?(\[|\.)?/g;function Lh(i,e){i.seq.push(e),i.map[e.id]=e}function Ug(i,e,t){let n=i.name,s=n.length;for(Cl.lastIndex=0;;){let r=Cl.exec(n),a=Cl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Lh(t,c===void 0?new Il(o,i,e):new Pl(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new Ll(o),Lh(t,p)),t=p}}}var fs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ug(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Dh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Fg=37297,Og=0;function Bg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Nh=new Ke;function zg(i){ot._getMatrix(Nh,ot.workingColorSpace,i);let e=`mat3( ${Nh.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Ls:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Uh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Bg(i.getShaderSource(e),o)}else return r}function kg(i,e){let t=zg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vg={[tl]:"Linear",[nl]:"Reinhard",[il]:"Cineon",[sl]:"ACESFilmic",[al]:"AgX",[ol]:"Neutral",[rl]:"Custom"};function Gg(i,e){let t=Vg[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var io=new Q;function Hg(){ot.getLuminanceCoefficients(io);let i=io.x.toFixed(4),e=io.y.toFixed(4),t=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function Xg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function qg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function sr(i){return i!==""}function Fh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Oh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(i){return i.replace(Yg,Zg)}function Zg(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dl(t)}var Jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bh(i){return i.replace(Jg,Kg)}function Kg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var $g={[Ys]:"SHADOWMAP_TYPE_PCF",[cs]:"SHADOWMAP_TYPE_VSM"};function Qg(i){return $g[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jg={[hs]:"ENVMAP_MODE_REFRACTION"};function e0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var t0={[el]:"ENVMAP_BLENDING_MULTIPLY",[th]:"ENVMAP_BLENDING_MIX",[nh]:"ENVMAP_BLENDING_ADD"};function n0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":t0[i.combine]||"ENVMAP_BLENDING_NONE"}function i0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Qg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=e0(t),p=n0(t),u=Wg(t),m=Xg(r),x=s.createProgram(),_,f,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(sr).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(sr).join(`
`),f.length>0&&(f+=`
`)):(_=[zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),f=[zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bn?"#define TONE_MAPPING":"",t.toneMapping!==Bn?it.tonemapping_pars_fragment:"",t.toneMapping!==Bn?Gg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,kg("linearToOutputTexel",t.outputColorSpace),Hg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sr).join(`
`)),a=Dl(a),a=Fh(a,t),a=Oh(a,t),o=Dl(o),o=Fh(o,t),o=Oh(o,t),a=Bh(a),o=Bh(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",t.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=d+_+a,S=d+f+o,M=Dh(s,s.VERTEX_SHADER,v),w=Dh(s,s.FRAGMENT_SHADER,S);s.attachShader(x,M),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(E){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(w)||"",L=N.trim(),G=B.trim(),V=z.trim(),H=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,w);else{let D=Uh(s,M,"vertex"),q=Uh(s,w,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+D+`
`+q)}else L!==""?Ye("WebGLProgram: Program Info Log:",L):(G===""||V==="")&&(Y=!1);Y&&(E.diagnostics={runnable:H,programLog:L,vertexShader:{log:G,prefix:_},fragmentShader:{log:V,prefix:f}})}s.deleteShader(M),s.deleteShader(w),g=new fs(s,x),y=qg(s,x)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,Fg)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Og++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}var s0=0,Nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ul(e),t.set(e,n)),n}},Ul=class{constructor(e){this.id=s0++,this.code=e,this.usedTimes=0}};function r0(i){return i===zn||i===er||i===tr}function a0(i,e,t,n,s,r){let a=new Fs,o=new Nl,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,y,R,E,N,B){let z=E.fog,L=N.geometry,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=e.get(g.envMap||G,V),Y=u[g.type],D=n.precision;g.precision!==null&&(D=n.getMaxPrecision(g.precision),D!==g.precision&&Ye("WebGLProgram.getParameters:",g.precision,"not supported, using",D,"instead."));let q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ae=q!==void 0?q.length:0,Ae=0;L.morphAttributes.position!==void 0&&(Ae=1),L.morphAttributes.normal!==void 0&&(Ae=2),L.morphAttributes.color!==void 0&&(Ae=3);let Ce,P,ee,$;if(Y){let Oe=Vn[Y];Ce=Oe.vertexShader,P=Oe.fragmentShader}else{Ce=g.vertexShader,P=g.fragmentShader;let Oe=o.getVertexShaderStage(g),xt=o.getFragmentShaderStage(g);o.update(g,Oe,xt),ee=Oe.id,$=xt.id}let ve=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),j=N.isInstancedMesh===!0,ge=N.isBatchedMesh===!0,xe=!!g.map,Fe=!!g.matcap,ye=!!H,Se=ye&&H.isPMREMTexture===!0,Je=!!g.aoMap,ft=!!g.lightMap,Ue=!!g.bumpMap&&g.wireframe===!1,O=!!g.normalMap,we=!!g.displacementMap,me=!!g.emissiveMap,F=!!g.metalnessMap,fe=!!g.roughnessMap,ie=g.anisotropy>0,I=g.clearcoat>0,K=g.diffuseRoughness>0,ce=g.dispersion>0,Re=g.retroreflectivity>0,ue=g.iridescence>0,Ve=g.sheen>0,Te=g.transmission>0,Ie=ie&&!!g.anisotropyMap,C=I&&!!g.clearcoatMap,T=I&&!!g.clearcoatNormalMap,X=I&&!!g.clearcoatRoughnessMap,te=K&&!!g.diffuseRoughnessMap,W=ue&&!!g.iridescenceMap,pe=ue&&!!g.iridescenceThicknessMap,_e=Ve&&!!g.sheenColorMap,re=Ve&&!!g.sheenRoughnessMap,le=!!g.specularMap,Pe=!!g.specularColorMap,U=!!g.specularIntensityMap,de=Te&&!!g.transmissionMap,oe=Te&&!!g.thicknessMap,Le=!!g.gradientMap,be=!!g.alphaMap,Ee=g.alphaTest>0,Xe=!!g.alphaHash,nt=!!g.extensions,Me=Bn;g.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(Me=i.toneMapping);let qe=Se?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,tt={shaderID:Y,shaderType:g.type,shaderName:g.name,vertexShader:Ce,fragmentShader:P,defines:g.defines,customVertexShaderID:ee,customFragmentShaderID:$,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:D,batching:ge,batchingColor:ge&&N._colorsTexture!==null,instancing:j,instancingColor:j&&N.instanceColor!==null,instancingMorph:j&&N.morphTexture!==null,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:xe,matcap:Fe,envMap:ye,envMapMode:ye&&H.mapping,envMapPMREM:Se,envMapMaxLod:Se?qe.length-1:null,envMapSize:Se?qe[0].width:null,aoMap:Je,lightMap:ft,bumpMap:Ue,normalMap:O,displacementMap:we,emissiveMap:me,normalMapObjectSpace:O&&g.normalMapType===rh,normalMapTangentSpace:O&&g.normalMapType===ml,packedNormalMap:O&&g.normalMapType===ml&&r0(g.normalMap.format),metalnessMap:F,roughnessMap:fe,anisotropy:ie,anisotropyMap:Ie,clearcoat:I,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:K,diffuseRoughnessMap:te,dispersion:ce,retroreflection:Re,iridescence:ue,iridescenceMap:W,iridescenceThicknessMap:pe,sheen:Ve,sheenColorMap:_e,sheenRoughnessMap:re,specularMap:le,specularColorMap:Pe,specularIntensityMap:U,transmission:Te,transmissionMap:de,thicknessMap:oe,gradientMap:Le,opaque:g.transparent===!1&&g.blending===Si&&g.alphaToCoverage===!1,alphaMap:be,alphaTest:Ee,alphaHash:Xe,combine:g.combine,mapUv:xe&&m(g.map.channel),aoMapUv:Je&&m(g.aoMap.channel),lightMapUv:ft&&m(g.lightMap.channel),bumpMapUv:Ue&&m(g.bumpMap.channel),normalMapUv:O&&m(g.normalMap.channel),displacementMapUv:we&&m(g.displacementMap.channel),emissiveMapUv:me&&m(g.emissiveMap.channel),metalnessMapUv:F&&m(g.metalnessMap.channel),roughnessMapUv:fe&&m(g.roughnessMap.channel),anisotropyMapUv:Ie&&m(g.anisotropyMap.channel),clearcoatMapUv:C&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:W&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:re&&m(g.sheenRoughnessMap.channel),specularMapUv:le&&m(g.specularMap.channel),specularColorMapUv:Pe&&m(g.specularColorMap.channel),specularIntensityMapUv:U&&m(g.specularIntensityMap.channel),transmissionMapUv:de&&m(g.transmissionMap.channel),thicknessMapUv:oe&&m(g.thicknessMap.channel),alphaMapUv:be&&m(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(O||ie),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(xe||be),fog:!!z,useFog:g.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&O===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ne,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Ae,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:B.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:xe&&g.map.isVideoTexture===!0&&ot.getTransfer(g.map.colorSpace)===mt,decodeVideoTextureEmissive:me&&g.emissiveMap.isVideoTexture===!0&&ot.getTransfer(g.emissiveMap.colorSpace)===mt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===en,flipSided:g.side===kt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:nt&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&g.extensions.multiDraw===!0||ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function _(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)y.push(R),y.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(f(y,g),d(y,g),y.push(i.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function f(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function d(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let y=u[g.type],R;if(y){let E=Vn[y];R=yh.clone(E.uniforms)}else R=g.uniforms;return R}function S(g,y){let R=h.get(y);return R!==void 0?++R.usedTimes:(R=new i0(i,y,g,s),c.push(R),h.set(y,R)),R}function M(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function b(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:b}}function o0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function l0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function kh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,x,_,f,d){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:m,material:x,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:f,group:d},i[e]=v):(v.id=u.id,v.object=u,v.geometry=m,v.material=x,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=f,v.group=d),e++,v}function l(u,m,x,_,f,d,v){v.reversedDepth===!0&&(f=-f);let S=o(u,m,x,_,f,d);x.transmission>0?n.push(S):x.transparent===!0?s.push(S):t.push(S)}function c(u,m,x,_,f,d){let v=o(u,m,x,_,f,d);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,m){t.length>1&&t.sort(u||l0),n.length>1&&n.sort(m||kh),s.length>1&&s.sort(m||kh)}function p(){for(let u=e,m=i.length;u<m;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function c0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Vh,i.set(n,[a])):s>=r.length?(a=new Vh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function h0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Q,color:new Ze};break;case"SpotLight":t={position:new Q,direction:new Q,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[e.id]=t,t}}}function u0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var d0=0;function f0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function p0(i){let e=new h0,t=u0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Q);let s=new Q,r=new ut,a=new ut;function o(c){let h=0,p=0,u=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let m=0,x=0,_=0,f=0,d=0,v=0,S=0,M=0,w=0,b=0,g=0,y=0,R=0,E=0;c.sort(f0);for(let B=0,z=c.length;B<z;B++){let L=c[B],G=L.color,V=L.intensity,H=L.distance,Y=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===zn?Y=L.shadow.map.texture:Y=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=G.r*V,p+=G.g*V,u+=G.b*V;else if(L.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(L.sh.coefficients[D],V);E++}else if(L.isSunLight){let D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,ae=t.get(L);ae.shadowIntensity=q.intensity,ae.shadowBias=q.bias,ae.shadowNormalBias=q.normalBias,ae.shadowRadius=q.radius,ae.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[x]=ae,n.sunShadowMap[x]=Y;let Ae=q.getViewportCount();for(let Ce=0;Ce<Ae;Ce++)n.sunShadowMatrix[_+Ce]=q.getMatrix(Ce),n.sunShadowCascade[_+Ce]=q._cascadeData[Ce];_+=Ae,x++}n.sun[m]=D,m++}else if(L.isDirectionalLight){let D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,ae=t.get(L);ae.shadowIntensity=q.intensity,ae.shadowBias=q.bias,ae.shadowNormalBias=q.normalBias,ae.shadowRadius=q.radius,ae.shadowMapSize=q.mapSize,n.directionalShadow[f]=ae,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=L.shadow.matrix,w++}n.directional[f]=D,f++}else if(L.isSpotLight){let D=e.get(L);D.position.setFromMatrixPosition(L.matrixWorld),D.color.copy(G).multiplyScalar(V),D.distance=H,D.coneCos=Math.cos(L.angle),D.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),D.decay=L.decay,n.spot[v]=D;let q=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,q.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[v]=q.matrix,L.castShadow){let ae=t.get(L);ae.shadowIntensity=q.intensity,ae.shadowBias=q.bias,ae.shadowNormalBias=q.normalBias,ae.shadowRadius=q.radius,ae.shadowMapSize=q.mapSize,n.spotShadow[v]=ae,n.spotShadowMap[v]=Y,g++}v++}else if(L.isRectAreaLight){let D=e.get(L);D.color.copy(G).multiplyScalar(V),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=D,S++}else if(L.isPointLight){let D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),D.distance=L.distance,D.decay=L.decay,L.castShadow){let q=L.shadow,ae=t.get(L);ae.shadowIntensity=q.intensity,ae.shadowBias=q.bias,ae.shadowNormalBias=q.normalBias,ae.shadowRadius=q.radius,ae.shadowMapSize=q.mapSize,ae.shadowCameraNear=q.camera.near,ae.shadowCameraFar=q.camera.far,n.pointShadow[d]=ae,n.pointShadowMap[d]=Y,n.pointShadowMatrix[d]=L.shadow.matrix,b++}n.point[d]=D,d++}else if(L.isHemisphereLight){let D=e.get(L);D.skyColor.copy(L.color).multiplyScalar(V),D.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[M]=D,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let N=n.hash;(N.sunLength!==m||N.directionalLength!==f||N.pointLength!==d||N.spotLength!==v||N.rectAreaLength!==S||N.hemiLength!==M||N.numSunShadows!==x||N.numDirectionalShadows!==w||N.numPointShadows!==b||N.numSpotShadows!==g||N.numSpotMaps!==y||N.numLightProbes!==E)&&(n.sun.length=m,n.directional.length=f,n.spot.length=v,n.rectArea.length=S,n.point.length=d,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-R,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=E,N.sunLength=m,N.directionalLength=f,N.pointLength=d,N.spotLength=v,N.rectAreaLength=S,N.hemiLength=M,N.numSunShadows=x,N.numDirectionalShadows=w,N.numPointShadows=b,N.numSpotShadows=g,N.numSpotMaps=y,N.numLightProbes=E,n.version=d0++)}function l(c,h){let p=0,u=0,m=0,x=0,_=0,f=0,d=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let w=n.sun[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),p++}else if(M.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),u++}else if(M.isSpotLight){let w=n.spot[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),x++}else if(M.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),a.identity(),r.copy(M.matrixWorld),r.premultiply(d),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let w=n.point[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),m++}else if(M.isHemisphereLight){let w=n.hemi[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),f++}}}return{setup:o,setupView:l,state:n}}function Gh(i){let e=new p0(i),t=[],n=[],s=[];function r(p){h.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function l(){e.setup(t),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function m0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Gh(i),e.set(s,[o])):r>=a.length?(o=new Gh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var g0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x0=`uniform sampler2D shadow_pass;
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
}`,_0=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],v0=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],Hh=new ut,ir=new Q,Rl=new Q;function y0(i,e,t){let n=new ei,s=new st,r=new st,a=new Mt,o=new ia,l=new sa,c={},h=t.maxTextureSize,p={[Mi]:kt,[kt]:Mi,[en]:en},u=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:g0,fragmentShader:x0}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let x=new an;x.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new At(x,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let d=this.type;this.render=function(b,g,y){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;this.type===Fc&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ys);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ni),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let z=d!==this.type;z&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(G=>G.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,G=b.length;L<G;L++){let V=b[L],H=V.shadow;if(H===void 0){Ye("WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Y=H.getFrameExtents();s.multiply(Y),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,H.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=D,H.map===null||z===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===cs){if(V.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Lt(s.x,s.y,{format:zn,type:hn,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),H.map.texture.name=V.name+".shadowMap",H.map.depthTexture=new on(s.x,s.y,tn),H.map.depthTexture.name=V.name+".shadowMapDepth",H.map.depthTexture.format=Qn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Et,H.map.depthTexture.magFilter=Et}else V.isPointLight?(H.map=new rr(s.x),H.map.depthTexture=new Vs(s.x,$t)):(H.map=new Lt(s.x,s.y),H.map.depthTexture=new on(s.x,s.y,$t)),H.map.depthTexture.name=V.name+".shadowMap",H.map.depthTexture.format=Qn,this.type===Ys?(H.map.depthTexture.compareFunction=D?xl:gl,H.map.depthTexture.minFilter=Pt,H.map.depthTexture.magFilter=Pt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Et,H.map.depthTexture.magFilter=Et);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();V.isPointLight!==!0&&H.updateMatrices(V,y);let ae=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:y.layers;for(let Ae=0;Ae<q;Ae++){let Ce=H.getCamera(Ae);if(V.isPointLight){let P=H.camera,ee=H.matrix,$=V.distance||P.far;$!==P.far&&(P.far=$,P.updateProjectionMatrix()),ir.setFromMatrixPosition(V.matrixWorld),P.position.copy(ir),Rl.copy(P.position),Rl.add(_0[Ae]),P.up.copy(v0[Ae]),P.lookAt(Rl),P.updateMatrixWorld(),ee.makeTranslation(-ir.x,-ir.y,-ir.z),Hh.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Hh,P.coordinateSystem,P.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Ae),i.clear();else{Ae===0&&(i.setRenderTarget(H.map),i.clear());let P=H.getViewport(Ae);a.set(r.x*P.x,r.y*P.y,r.x*P.z,r.y*P.w),B.viewport(a)}n=H.getFrustum(Ae),M(g,y,Ce,V,ae,this.type)}H.isPointLightShadow!==!0&&this.type===cs&&v(H,y),H.needsUpdate=!1}d=this.type,f.needsUpdate=!1,i.setRenderTarget(R,E,N)};function v(b,g){let y=e.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new Lt(s.x,s.y,{format:zn,type:hn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(g,null,y,u,_,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(g,null,y,m,_,null)}function S(b,g,y,R){let E=null,N=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)E=N;else if(E=y.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=E.uuid,z=g.uuid,L=c[B];L===void 0&&(L={},c[B]=L);let G=L[z];G===void 0&&(G=E.clone(),L[z]=G,g.addEventListener("dispose",w)),E=G}if(E.visible=g.visible,E.wireframe=g.wireframe,R===cs?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:p[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let B=i.properties.get(E);B.light=y}return E}function M(b,g,y,R,E,N){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===cs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let L=e.update(b),G=b.material;if(Array.isArray(G)){let V=L.groups;for(let H=0,Y=V.length;H<Y;H++){let D=V[H],q=G[D.materialIndex];if(q&&q.visible){let ae=S(b,q,R,N);b.onBeforeShadow(i,b,g,y,L,ae,D),i.renderBufferDirect(y,null,L,ae,b,D),b.onAfterShadow(i,b,g,y,L,ae,D)}}}else if(G.visible){let V=S(b,G,R,N);b.onBeforeShadow(i,b,g,y,L,V,null),i.renderBufferDirect(y,null,L,V,b,null),b.onAfterShadow(i,b,g,y,L,V,null)}}let z=b.children;for(let L=0,G=z.length;L<G;L++)M(z[L],g,y,R,E,N)}function w(b){b.target.removeEventListener("dispose",w);for(let y in c){let R=c[y],E=b.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function M0(i,e){function t(){let U=!1,de=new Mt,oe=null,Le=new Mt(0,0,0,0);return{setMask:function(be){oe!==be&&!U&&(i.colorMask(be,be,be,be),oe=be)},setLocked:function(be){U=be},setClear:function(be,Ee,Xe,nt,Me){Me===!0&&(be*=nt,Ee*=nt,Xe*=nt),de.set(be,Ee,Xe,nt),Le.equals(de)===!1&&(i.clearColor(be,Ee,Xe,nt),Le.copy(de))},reset:function(){U=!1,oe=null,Le.set(-1,0,0,0)}}}function n(){let U=!1,de=!1,oe=null,Le=null,be=null;return{setReversed:function(Ee){if(de!==Ee){let Xe=e.get("EXT_clip_control");Ee?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),de=Ee;let nt=be;be=null,this.setClear(nt)}},getReversed:function(){return de},setTest:function(Ee){Ee?ne(i.DEPTH_TEST):j(i.DEPTH_TEST)},setMask:function(Ee){oe!==Ee&&!U&&(i.depthMask(Ee),oe=Ee)},setFunc:function(Ee){if(de&&(Ee=gh[Ee]),Le!==Ee){switch(Ee){case Gr:i.depthFunc(i.NEVER);break;case Hr:i.depthFunc(i.ALWAYS);break;case Wr:i.depthFunc(i.LESS);break;case ts:i.depthFunc(i.LEQUAL);break;case Xr:i.depthFunc(i.EQUAL);break;case qr:i.depthFunc(i.GEQUAL);break;case Yr:i.depthFunc(i.GREATER);break;case Zr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=Ee}},setLocked:function(Ee){U=Ee},setClear:function(Ee){be!==Ee&&(be=Ee,de&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){U=!1,oe=null,Le=null,be=null,de=!1}}}function s(){let U=!1,de=null,oe=null,Le=null,be=null,Ee=null,Xe=null,nt=null,Me=null;return{setTest:function(qe){U||(qe?ne(i.STENCIL_TEST):j(i.STENCIL_TEST))},setMask:function(qe){de!==qe&&!U&&(i.stencilMask(qe),de=qe)},setFunc:function(qe,tt,Oe){(oe!==qe||Le!==tt||be!==Oe)&&(i.stencilFunc(qe,tt,Oe),oe=qe,Le=tt,be=Oe)},setOp:function(qe,tt,Oe){(Ee!==qe||Xe!==tt||nt!==Oe)&&(i.stencilOp(qe,tt,Oe),Ee=qe,Xe=tt,nt=Oe)},setLocked:function(qe){U=qe},setClear:function(qe){Me!==qe&&(i.clearStencil(qe),Me=qe)},reset:function(){U=!1,de=null,oe=null,Le=null,be=null,Ee=null,Xe=null,nt=null,Me=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},p={},u={},m=new WeakMap,x=[],_=null,f=!1,d=null,v=null,S=null,M=null,w=null,b=null,g=null,y=new Ze(0,0,0),R=0,E=!1,N=null,B=null,z=null,L=null,G=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Y=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(D)[1]),H=Y>=1):D.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),H=Y>=2);let q=null,ae={},Ae=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),P=new Mt().fromArray(Ae),ee=new Mt().fromArray(Ce);function $(U,de,oe,Le){let be=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(U,Ee),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<oe;Xe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(de+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return Ee}let ve={};ve[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(i.DEPTH_TEST),a.setFunc(ts),Ue(!1),O(Jo),ne(i.CULL_FACE),Je(Ni);function ne(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function j(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function ge(U,de){return u[U]!==de?(i.bindFramebuffer(U,de),u[U]=de,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=de),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=de),!0):!1}function xe(U,de){let oe=x,Le=!1;if(U){oe=m.get(de),oe===void 0&&(oe=[],m.set(de,oe));let be=U.textures;if(oe.length!==be.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Xe=be.length;Ee<Xe;Ee++)oe[Ee]=i.COLOR_ATTACHMENT0+Ee;oe.length=be.length,Le=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,Le=!0);Le&&i.drawBuffers(oe)}function Fe(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let ye={[Ui]:i.FUNC_ADD,[Bc]:i.FUNC_SUBTRACT,[zc]:i.FUNC_REVERSE_SUBTRACT};ye[kc]=i.MIN,ye[Vc]=i.MAX;let Se={[Gc]:i.ZERO,[Hc]:i.ONE,[Wc]:i.SRC_COLOR,[Qo]:i.SRC_ALPHA,[Kc]:i.SRC_ALPHA_SATURATE,[Zc]:i.DST_COLOR,[qc]:i.DST_ALPHA,[Xc]:i.ONE_MINUS_SRC_COLOR,[jo]:i.ONE_MINUS_SRC_ALPHA,[Jc]:i.ONE_MINUS_DST_COLOR,[Yc]:i.ONE_MINUS_DST_ALPHA,[$c]:i.CONSTANT_COLOR,[Qc]:i.ONE_MINUS_CONSTANT_COLOR,[jc]:i.CONSTANT_ALPHA,[eh]:i.ONE_MINUS_CONSTANT_ALPHA};function Je(U,de,oe,Le,be,Ee,Xe,nt,Me,qe){if(U===Ni){f===!0&&(j(i.BLEND),f=!1);return}if(f===!1&&(ne(i.BLEND),f=!0),U!==Oc){if(U!==d||qe!==E){if((v!==Ui||w!==Ui)&&(i.blendEquation(i.FUNC_ADD),v=Ui,w=Ui),qe)switch(U){case Si:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zs:i.blendFunc(i.ONE,i.ONE);break;case Ko:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $o:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",U);break}else switch(U){case Si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ko:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $o:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",U);break}S=null,M=null,b=null,g=null,y.set(0,0,0),R=0,d=U,E=qe}return}be=be||de,Ee=Ee||oe,Xe=Xe||Le,(de!==v||be!==w)&&(i.blendEquationSeparate(ye[de],ye[be]),v=de,w=be),(oe!==S||Le!==M||Ee!==b||Xe!==g)&&(i.blendFuncSeparate(Se[oe],Se[Le],Se[Ee],Se[Xe]),S=oe,M=Le,b=Ee,g=Xe),(nt.equals(y)===!1||Me!==R)&&(i.blendColor(nt.r,nt.g,nt.b,Me),y.copy(nt),R=Me),d=U,E=!1}function ft(U,de){U.side===en?j(i.CULL_FACE):ne(i.CULL_FACE);let oe=U.side===kt;de&&(oe=!oe),Ue(oe),U.blending===Si&&U.transparent===!1?Je(Ni):Je(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Le=U.stencilWrite;o.setTest(Le),Le&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),me(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):j(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(U){N!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),N=U)}function O(U){U!==Nc?(ne(i.CULL_FACE),U!==B&&(U===Jo?i.cullFace(i.BACK):U===Uc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):j(i.CULL_FACE),B=U}function we(U){U!==z&&(H&&i.lineWidth(U),z=U)}function me(U,de,oe){U?(ne(i.POLYGON_OFFSET_FILL),(L!==de||G!==oe)&&(L=de,G=oe,a.getReversed()&&(de=-de,oe=-oe),i.polygonOffset(de,oe))):j(i.POLYGON_OFFSET_FILL)}function F(U){U?ne(i.SCISSOR_TEST):j(i.SCISSOR_TEST)}function fe(U){U===void 0&&(U=i.TEXTURE0+V-1),q!==U&&(i.activeTexture(U),q=U)}function ie(U,de,oe){oe===void 0&&(q===null?oe=i.TEXTURE0+V-1:oe=q);let Le=ae[oe];Le===void 0&&(Le={type:void 0,texture:void 0},ae[oe]=Le),(Le.type!==U||Le.texture!==de)&&(q!==oe&&(i.activeTexture(oe),q=oe),i.bindTexture(U,de||ve[U]),Le.type=U,Le.texture=de)}function I(){let U=ae[q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{i.compressedTexImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function ce(){try{i.compressedTexImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function Re(){try{i.texSubImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function ue(){try{i.texSubImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function Ve(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function Ie(){try{i.texStorage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function C(){try{i.texStorage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function T(){try{i.texImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function X(){try{i.texImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function te(U){return p[U]!==void 0?p[U]:i.getParameter(U)}function W(U,de){p[U]!==de&&(i.pixelStorei(U,de),p[U]=de)}function pe(U){P.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),P.copy(U))}function _e(U){ee.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ee.copy(U))}function re(U,de){let oe=c.get(de);oe===void 0&&(oe=new WeakMap,c.set(de,oe));let Le=oe.get(U);Le===void 0&&(Le=i.getUniformBlockIndex(de,U.name),i.uniformBlockBinding(de,Le,Le),oe.set(U,Le))}function le(U,de,oe){let be=c.get(de).get(U);l[be]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,oe),l[be]=oe)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},q=null,ae={},u={},l={},m=new WeakMap,x=[],_=null,f=!1,d=null,v=null,S=null,M=null,w=null,b=null,g=null,y=new Ze(0,0,0),R=0,E=!1,N=null,B=null,z=null,L=null,G=null,P.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:j,bindFramebuffer:ge,drawBuffers:xe,useProgram:Fe,setBlending:Je,setMaterial:ft,setFlipSided:Ue,setCullFace:O,setLineWidth:we,setPolygonOffset:me,setScissorTest:F,activeTexture:fe,bindTexture:ie,unbindTexture:I,compressedTexImage2D:K,compressedTexImage3D:ce,texImage2D:T,texImage3D:X,pixelStorei:W,getParameter:te,updateUBOMapping:re,uniformBlockBinding:le,texStorage2D:Ie,texStorage3D:C,texSubImage2D:Re,texSubImage3D:ue,compressedTexSubImage2D:Ve,compressedTexSubImage3D:Te,scissor:pe,viewport:_e,reset:Pe}}function S0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,p=new Set,u,m=new WeakMap,x=new Set,_=new FinalizationRegistry(C=>x.delete(C)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(C,T){return f?new OffscreenCanvas(C,T):Ns("canvas")}function v(C,T,X){let te=1,W=Ie(C);if((W.width>X||W.height>X)&&(te=X/Math.max(W.width,W.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let pe=Math.floor(te*W.width),_e=Math.floor(te*W.height);u===void 0&&(u=d(pe,_e));let re=T?d(pe,_e):u;return re.width=pe,re.height=_e,re.getContext("2d").drawImage(C,0,0,pe,_e),Ye("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+pe+"x"+_e+")."),re}else return"data"in C&&Ye("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),C;return C}function S(C){return C.generateMipmaps}function M(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,T,X,te,W,pe=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let _e;te&&(_e=e.get("EXT_texture_norm16"),_e||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=T;if(T===i.RED&&(X===i.FLOAT&&(re=i.R32F),X===i.HALF_FLOAT&&(re=i.R16F),X===i.UNSIGNED_BYTE&&(re=i.R8),X===i.UNSIGNED_SHORT&&_e&&(re=_e.R16_EXT),X===i.SHORT&&_e&&(re=_e.R16_SNORM_EXT)),T===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(re=i.R8UI),X===i.UNSIGNED_SHORT&&(re=i.R16UI),X===i.UNSIGNED_INT&&(re=i.R32UI),X===i.BYTE&&(re=i.R8I),X===i.SHORT&&(re=i.R16I),X===i.INT&&(re=i.R32I)),T===i.RG&&(X===i.FLOAT&&(re=i.RG32F),X===i.HALF_FLOAT&&(re=i.RG16F),X===i.UNSIGNED_BYTE&&(re=i.RG8),X===i.UNSIGNED_SHORT&&_e&&(re=_e.RG16_EXT),X===i.SHORT&&_e&&(re=_e.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(re=i.RG8UI),X===i.UNSIGNED_SHORT&&(re=i.RG16UI),X===i.UNSIGNED_INT&&(re=i.RG32UI),X===i.BYTE&&(re=i.RG8I),X===i.SHORT&&(re=i.RG16I),X===i.INT&&(re=i.RG32I)),T===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(re=i.RGB8UI),X===i.UNSIGNED_SHORT&&(re=i.RGB16UI),X===i.UNSIGNED_INT&&(re=i.RGB32UI),X===i.BYTE&&(re=i.RGB8I),X===i.SHORT&&(re=i.RGB16I),X===i.INT&&(re=i.RGB32I)),T===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),X===i.UNSIGNED_INT&&(re=i.RGBA32UI),X===i.BYTE&&(re=i.RGBA8I),X===i.SHORT&&(re=i.RGBA16I),X===i.INT&&(re=i.RGBA32I)),T===i.RGB&&(X===i.UNSIGNED_SHORT&&_e&&(re=_e.RGB16_EXT),X===i.SHORT&&_e&&(re=_e.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),T===i.RGBA){let le=pe?Ls:ot.getTransfer(W);X===i.FLOAT&&(re=i.RGBA32F),X===i.HALF_FLOAT&&(re=i.RGBA16F),X===i.UNSIGNED_BYTE&&(re=le===mt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&_e&&(re=_e.RGBA16_EXT),X===i.SHORT&&_e&&(re=_e.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function g(C,T){let X;return C?T===null||T===$t||T===Oi?X=i.DEPTH24_STENCIL8:T===tn?X=i.DEPTH32F_STENCIL8:T===us&&(X=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===$t||T===Oi?X=i.DEPTH_COMPONENT24:T===tn?X=i.DEPTH_COMPONENT32F:T===us&&(X=i.DEPTH_COMPONENT16),X}function y(C,T){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Et&&C.minFilter!==Pt?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);n.get(C).__ref=T,x.add(T),_.register(C,T,T)}function E(C){let T=n.get(C).__ref;T!==void 0&&(x.delete(T),_.unregister(T))}function N(C){z(C.target)}function B(C){L(C.target)}function z(C){C.removeEventListener("dispose",N),E(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&p.delete(C)}function L(C){C.removeEventListener("dispose",B),E(C),Y(C)}function G(){for(let C of x){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):z(T))}x.clear(),p.clear()}function V(C){let T=n.get(C);if(T.__webglInit===void 0)return;let X=C.source,te=m.get(X);if(te){let W=te[T.__cacheKey];W.usedTimes--,W.usedTimes===0&&H(C),Object.keys(te).length===0&&m.delete(X)}n.remove(C)}function H(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let X=C.source,te=m.get(X);delete te[T.__cacheKey],a.memory.textures--}function Y(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&z(X),C.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(T.__webglFramebuffer[W]))for(let pe=0;pe<T.__webglFramebuffer[W].length;pe++)i.deleteFramebuffer(T.__webglFramebuffer[W][pe]);else i.deleteFramebuffer(T.__webglFramebuffer[W]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[W])}else{if(Array.isArray(T.__webglFramebuffer))for(let W=0;W<T.__webglFramebuffer.length;W++)i.deleteFramebuffer(T.__webglFramebuffer[W]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let W=0;W<T.__webglColorRenderbuffer.length;W++)T.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[W]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let te=C.textures;for(let W=0,pe=te.length;W<pe;W++){let _e=n.get(te[W]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(te[W])}n.remove(C)}let D=0;function q(){D=0}function ae(){return D}function Ae(C){D=C}function Ce(){let C=D;return C>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function P(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ee(C,T){let X=n.get(C);if(C.isVideoTexture&&Ve(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let te=C.image;if(te===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(X,C,T);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+T)}function $(C,T){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){ft(X,C,T);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+T)}function ve(C,T){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){ft(X,C,T);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+T)}function ne(C,T){let X=n.get(C);if(C.version>0&&X.__version!==C.version){Ue(X,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+T)}let j={[$n]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[Jr]:i.MIRRORED_REPEAT},ge={[Et]:i.NEAREST,[ih]:i.NEAREST_MIPMAP_NEAREST,[Js]:i.NEAREST_MIPMAP_LINEAR,[Pt]:i.LINEAR,[_a]:i.LINEAR_MIPMAP_NEAREST,[cn]:i.LINEAR_MIPMAP_LINEAR},xe={[oh]:i.NEVER,[_l]:i.ALWAYS,[lh]:i.LESS,[gl]:i.LEQUAL,[ch]:i.EQUAL,[xl]:i.GEQUAL,[hh]:i.GREATER,[uh]:i.NOTEQUAL};function Fe(C,T){if(T.type===tn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Pt||T.magFilter===_a||T.magFilter===Js||T.magFilter===cn||T.minFilter===Pt||T.minFilter===_a||T.minFilter===Js||T.minFilter===cn)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,j[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,j[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,j[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ge[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ge[T.minFilter]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,xe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Et||T.minFilter!==Js&&T.minFilter!==cn||T.type===tn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ye(C,T){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",N),R(T));let te=T.source,W=m.get(te);W===void 0&&(W={},m.set(te,W));let pe=P(T);if(pe!==C.__cacheKey){W[pe]===void 0&&(W[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),W[pe].usedTimes++;let _e=W[C.__cacheKey];_e!==void 0&&(W[C.__cacheKey].usedTimes--,_e.usedTimes===0&&H(T)),C.__cacheKey=pe,C.__webglTexture=W[pe].texture}return X}function Se(C,T,X){return Math.floor(Math.floor(C/X)/T)}function Je(C,T,X,te){let pe=C.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,X,te,T.data);else{pe.sort((U,de)=>U.start-de.start);let _e=0;for(let U=1;U<pe.length;U++){let de=pe[_e],oe=pe[U],Le=de.start+de.count,be=Se(oe.start,T.width,4),Ee=Se(de.start,T.width,4);oe.start<=Le+1&&be===Ee&&Se(oe.start+oe.count-1,T.width,4)===be?de.count=Math.max(de.count,oe.start+oe.count-de.start):(++_e,pe[_e]=oe)}pe.length=_e+1;let re=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),Pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let U=0,de=pe.length;U<de;U++){let oe=pe[U],Le=Math.floor(oe.start/4),be=Math.ceil(oe.count/4),Ee=Le%T.width,Xe=Math.floor(Le/T.width),nt=be,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,Xe),t.texSubImage2D(i.TEXTURE_2D,0,Ee,Xe,nt,Me,X,te,T.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function ft(C,T,X){let te=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(te=i.TEXTURE_3D);let W=ye(C,T),pe=T.source;t.bindTexture(te,C.__webglTexture,i.TEXTURE0+X);let _e=n.get(pe);if(pe.version!==_e.__version||W===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Me=ot.getPrimaries(ot.workingColorSpace),qe=T.colorSpace===ii?null:ot.getPrimaries(T.colorSpace),tt=T.colorSpace===ii||Me===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let le=v(T.image,!1,s.maxTextureSize);le=Te(T,le);let Pe=r.convert(T.format,T.colorSpace),U=r.convert(T.type),de=b(T.internalFormat,Pe,U,T.normalized,T.colorSpace,T.isVideoTexture);Fe(te,T);let oe,Le=T.mipmaps,be=T.isVideoTexture!==!0,Ee=_e.__version===void 0||W===!0,Xe=pe.dataReady,nt=y(T,le);if(T.isDepthTexture)de=g(T.format===ni,T.type),Ee&&(be?t.texStorage2D(i.TEXTURE_2D,1,de,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,de,le.width,le.height,0,Pe,U,null));else if(T.isDataTexture)if(Le.length>0){be&&Ee&&t.texStorage2D(i.TEXTURE_2D,nt,de,Le[0].width,Le[0].height);for(let Me=0,qe=Le.length;Me<qe;Me++)oe=Le[Me],be?Xe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,oe.width,oe.height,Pe,U,oe.data):t.texImage2D(i.TEXTURE_2D,Me,de,oe.width,oe.height,0,Pe,U,oe.data);T.generateMipmaps=!1}else be?(Ee&&t.texStorage2D(i.TEXTURE_2D,nt,de,le.width,le.height),Xe&&Je(T,le,Pe,U)):t.texImage2D(i.TEXTURE_2D,0,de,le.width,le.height,0,Pe,U,le.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){be&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,de,Le[0].width,Le[0].height,le.depth);for(let Me=0,qe=Le.length;Me<qe;Me++)if(oe=Le[Me],T.format!==un)if(Pe!==null)if(be){if(Xe)if(T.layerUpdates.size>0){let tt=El(oe.width,oe.height,T.format,T.type);for(let Oe of T.layerUpdates){let xt=oe.data.subarray(Oe*tt/oe.data.BYTES_PER_ELEMENT,(Oe+1)*tt/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Oe,oe.width,oe.height,1,Pe,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,oe.width,oe.height,le.depth,Pe,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,de,oe.width,oe.height,le.depth,0,oe.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,oe.width,oe.height,le.depth,Pe,U,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,de,oe.width,oe.height,le.depth,0,Pe,U,oe.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{be&&Ee&&t.texStorage2D(i.TEXTURE_2D,nt,de,Le[0].width,Le[0].height);for(let Me=0,qe=Le.length;Me<qe;Me++)oe=Le[Me],T.format!==un?Pe!==null?be?Xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,oe.width,oe.height,Pe,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,de,oe.width,oe.height,0,oe.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Xe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,oe.width,oe.height,Pe,U,oe.data):t.texImage2D(i.TEXTURE_2D,Me,de,oe.width,oe.height,0,Pe,U,oe.data)}else if(T.isDataArrayTexture)if(be){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,de,le.width,le.height,le.depth),Xe)if(T.layerUpdates.size>0){let Me=El(le.width,le.height,T.format,T.type);for(let qe of T.layerUpdates){let tt=le.data.subarray(qe*Me/le.data.BYTES_PER_ELEMENT,(qe+1)*Me/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qe,le.width,le.height,1,Pe,U,tt)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Pe,U,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,le.width,le.height,le.depth,0,Pe,U,le.data);else if(T.isData3DTexture)be?(Ee&&t.texStorage3D(i.TEXTURE_3D,nt,de,le.width,le.height,le.depth),Xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Pe,U,le.data)):t.texImage3D(i.TEXTURE_3D,0,de,le.width,le.height,le.depth,0,Pe,U,le.data);else if(T.isFramebufferTexture){if(Ee)if(be)t.texStorage2D(i.TEXTURE_2D,nt,de,le.width,le.height);else{let Me=le.width,qe=le.height;for(let tt=0;tt<nt;tt++)t.texImage2D(i.TEXTURE_2D,tt,de,Me,qe,0,Pe,U,null),Me>>=1,qe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),le.parentNode!==Me){Me.appendChild(le),p.add(T),Me.onpaint=qe=>{let tt=qe.changedElements;for(let Oe of p)tt.includes(Oe.image)&&(Oe.needsUpdate=!0)},Me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,le);else{let tt=i.RGBA,Oe=i.RGBA,xt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,tt,Oe,xt,le)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Le.length>0){if(be&&Ee){let Me=Ie(Le[0]);t.texStorage2D(i.TEXTURE_2D,nt,de,Me.width,Me.height)}for(let Me=0,qe=Le.length;Me<qe;Me++)oe=Le[Me],be?Xe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Pe,U,oe):t.texImage2D(i.TEXTURE_2D,Me,de,Pe,U,oe);T.generateMipmaps=!1}else if(be){if(Ee){let Me=Ie(le);t.texStorage2D(i.TEXTURE_2D,nt,de,Me.width,Me.height)}Xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,U,le)}else t.texImage2D(i.TEXTURE_2D,0,de,Pe,U,le);S(T)&&T.mipmapsAutoUpdate===!0&&M(te),_e.__version=pe.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ue(C,T,X){if(T.image.length!==6)return;let te=ye(C,T),W=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);let pe=n.get(W);if(W.version!==pe.__version||te===!0){t.activeTexture(i.TEXTURE0+X);let _e=ot.getPrimaries(ot.workingColorSpace),re=T.colorSpace===ii?null:ot.getPrimaries(T.colorSpace),le=T.colorSpace===ii||_e===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Pe=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,de=[];for(let Oe=0;Oe<6;Oe++)!Pe&&!U?de[Oe]=v(T.image[Oe],!0,s.maxCubemapSize):de[Oe]=U?T.image[Oe].image:T.image[Oe],de[Oe]=Te(T,de[Oe]);let oe=de[0],Le=r.convert(T.format,T.colorSpace),be=r.convert(T.type),Ee=b(T.internalFormat,Le,be,T.normalized,T.colorSpace),Xe=T.isVideoTexture!==!0,nt=pe.__version===void 0||te===!0,Me=W.dataReady,qe=y(T,oe);Fe(i.TEXTURE_CUBE_MAP,T);let tt;if(T.isDepthTexture){if(Ee=g(T.format===ni,T.type),nt)if(Xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ee,oe.width,oe.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ee,oe.width,oe.height,0,Le,be,null)}else if(Pe){Xe&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,Ee,oe.width,oe.height);for(let Oe=0;Oe<6;Oe++){tt=de[Oe].mipmaps;for(let xt=0;xt<tt.length;xt++){let Ft=tt[xt];T.format!==un?Le!==null?Xe?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt,0,0,Ft.width,Ft.height,Le,Ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt,Ee,Ft.width,Ft.height,0,Ft.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt,0,0,Ft.width,Ft.height,Le,be,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt,Ee,Ft.width,Ft.height,0,Le,be,Ft.data)}}}else{if(tt=T.mipmaps,Xe&&nt){tt.length>0&&qe++;let Oe=Ie(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,Ee,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(U){Xe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,de[Oe].width,de[Oe].height,Le,be,de[Oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ee,de[Oe].width,de[Oe].height,0,Le,be,de[Oe].data);for(let xt=0;xt<tt.length;xt++){let ci=tt[xt].image[Oe].image;Xe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt+1,0,0,ci.width,ci.height,Le,be,ci.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt+1,Ee,ci.width,ci.height,0,Le,be,ci.data)}}else{Xe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,Le,be,de[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ee,Le,be,de[Oe]);for(let xt=0;xt<tt.length;xt++){let Ft=tt[xt];Xe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt+1,0,0,Le,be,Ft.image[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,xt+1,Ee,Le,be,Ft.image[Oe])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),pe.__version=W.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function O(C,T,X,te,W,pe){let _e=r.convert(X.format,X.colorSpace),re=r.convert(X.type),le=b(X.internalFormat,_e,re,X.normalized,X.colorSpace),Pe=n.get(T),U=n.get(X);if(U.__renderTarget=T,!Pe.__hasExternalTextures){let de=Math.max(1,T.width>>pe),oe=Math.max(1,T.height>>pe);W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?t.texImage3D(W,pe,le,de,oe,T.depth,0,_e,re,null):t.texImage2D(W,pe,le,de,oe,0,_e,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ue(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,W,U.__webglTexture,0,Re(T)):(W===i.TEXTURE_2D||W>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,W,U.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(C,T,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let te=T.depthTexture,W=te&&te.isDepthTexture?te.type:null,pe=g(T.stencilBuffer,W),_e=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(T),pe,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(T),pe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,C)}else{let te=T.textures;for(let W=0;W<te.length;W++){let pe=te[W],_e=r.convert(pe.format,pe.colorSpace),re=r.convert(pe.type),le=b(pe.internalFormat,_e,re,pe.normalized,pe.colorSpace);ue(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(T),le,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(T),le,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,le,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function me(C,T,X){let te=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n.get(T.depthTexture);W.__renderTarget=T;let pe=te?T.depthTexture.image[0]:T.depthTexture.image;(!W.__webglTexture||pe.width!==T.width||pe.height!==T.height)&&(pe.width=T.width,pe.height=T.height,T.depthTexture.needsUpdate=!0),te?ne(T.depthTexture,0):ee(T.depthTexture,0);let _e=W.__webglTexture,re=Re(T),le=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,Pe=T.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Qn)ue(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,le,_e,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Pe,le,_e,0);else if(T.depthTexture.format===ni)ue(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,le,_e,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Pe,le,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function F(C){let T=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let te=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),te){let W=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,te.removeEventListener("dispose",W)};te.addEventListener("dispose",W),T.__depthDisposeCallback=W}T.__boundDepthTexture=te}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let te=0;te<6;te++)me(T.__webglFramebuffer[te],C,te);else C.texture.mipmaps.length>0?me(T.__webglFramebuffer[0],C,0):me(T.__webglFramebuffer,C,0);else if(X){T.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[te]),T.__webglDepthbuffer[te]===void 0)T.__webglDepthbuffer[te]=i.createRenderbuffer(),we(T.__webglDepthbuffer[te],C,!1);else{let W=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,pe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),we(T.__webglDepthbuffer,C,!1);else{let W=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(C,T,X){let te=n.get(C);T!==void 0&&O(te.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&F(C)}function ie(C){let T=C.texture,X=n.get(C),te=n.get(T);C.addEventListener("dispose",B),R(C);let W=C.textures,pe=C.isWebGLCubeRenderTarget===!0,_e=W.length>1;if(_e||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=T.version,a.memory.textures++),pe){X.__webglFramebuffer=[];for(let re=0;re<6;re++)if(T.mipmaps.length>0){X.__webglFramebuffer[re]=[];for(let le=0;le<T.mipmaps.length;le++)X.__webglFramebuffer[re][le]=i.createFramebuffer()}else X.__webglFramebuffer[re]=i.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let re=0;re<T.mipmaps.length;re++)X.__webglFramebuffer[re]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(_e)for(let re=0,le=W.length;re<le;re++){let Pe=n.get(W[re]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ue(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let re=0;re<W.length;re++){let le=W[re];X.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[re]);let Pe=r.convert(le.format,le.colorSpace),U=r.convert(le.type),de=b(le.internalFormat,Pe,U,le.normalized,le.colorSpace,C.isXRRenderTarget===!0),oe=Re(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,de,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,X.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),we(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,T);for(let re=0;re<6;re++)if(T.mipmaps.length>0)for(let le=0;le<T.mipmaps.length;le++)O(X.__webglFramebuffer[re][le],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,le);else O(X.__webglFramebuffer[re],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);S(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let re=0,le=W.length;re<le;re++){let Pe=W[re],U=n.get(Pe),de=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(de=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,U.__webglTexture),Fe(de,Pe),O(X.__webglFramebuffer,C,Pe,i.COLOR_ATTACHMENT0+re,de,0),S(Pe)&&M(de)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(re=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,te.__webglTexture),Fe(re,T),T.mipmaps.length>0)for(let le=0;le<T.mipmaps.length;le++)O(X.__webglFramebuffer[le],C,T,i.COLOR_ATTACHMENT0,re,le);else O(X.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,re,0);S(T)?M(re):T.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&F(C)}function I(C){let T=C.textures;for(let X=0,te=T.length;X<te;X++){let W=T[X];if(S(W)&&W.mipmapsAutoUpdate===!0){let pe=w(C),_e=n.get(W).__webglTexture;t.bindTexture(pe,_e),M(pe),t.unbindTexture()}}}let K=[];function ce(C){if(C.samples>0){if(ue(C)===!1){let T=C.textures,X=C.width,te=C.height,W=i.COLOR_BUFFER_BIT,pe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(C),re=T.length>1;if(re)for(let Pe=0;Pe<T.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Pe=0;Pe<T.length;Pe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(W|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(W|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Pe]);let U=n.get(T[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,X,te,0,0,X,te,W,i.NEAREST),l===!0&&(K.length=0,K.push(i.COLOR_ATTACHMENT0+Pe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&K.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Pe=0;Pe<T.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Pe]);let U=n.get(T[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Re(C){return Math.min(s.maxSamples,C.samples)}function ue(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ve(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Te(C,T){let X=C.colorSpace,te=C.format,W=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==Ps&&X!==ii&&(ot.getTransfer(X)===mt?(te!==un||W!==Kt)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",X)),T}function Ie(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ce,this.resetTextureUnits=q,this.getTextureUnits=ae,this.setTextureUnits=Ae,this.setTexture2D=ee,this.setTexture2DArray=$,this.setTexture3D=ve,this.setTextureCube=ne,this.rebindTextures=fe,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=F,this.setupFrameBufferTexture=O,this.useMultisampledRTT=ue,this.dispose=G}function b0(i,e){function t(n,s=ii){let r,a=ot.getTransfer(s);if(n===Kt)return i.UNSIGNED_BYTE;if(n===ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cl)return i.BYTE;if(n===hl)return i.SHORT;if(n===us)return i.UNSIGNED_SHORT;if(n===va)return i.INT;if(n===$t)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===fl)return i.ALPHA;if(n===pl)return i.RGB;if(n===un)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===Sa)return i.RED;if(n===ba)return i.RED_INTEGER;if(n===zn)return i.RG;if(n===Ta)return i.RG_INTEGER;if(n===wa)return i.RGBA_INTEGER;if(n===Ks||n===$s||n===Qs||n===js)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ks)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ks)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Aa||n===Ea||n===Ca||n===Ra)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===Pa||n===La||n===Da||n===Na||n===er||n===Ua)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===Pa)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===La)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Da)return r.COMPRESSED_R11_EAC;if(n===Na)return r.COMPRESSED_SIGNED_R11_EAC;if(n===er)return r.COMPRESSED_RG11_EAC;if(n===Ua)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fa)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ba)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ka)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Va)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ga)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ha)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qa)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ya)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ka||n===$a||n===Qa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ka)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$a)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ja||n===eo||n===tr||n===to)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===to)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Oi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var T0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w0=`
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

}`,Fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Gs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new It({vertexShader:T0,fragmentShader:w0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ol=class extends Fn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,m=null,x=null,_=typeof XRWebGLBinding<"u",f=new Fl,d={},v=t.getContextAttributes(),S=null,M=null,w=[],b=[],g=new st,y=null,R=null,E=new Jt;E.viewport=new Mt;let N=new Jt;N.viewport=new Mt;let B=[E,N],z=new ma,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let ee=w[P];return ee===void 0&&(ee=new rs,w[P]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(P){let ee=w[P];return ee===void 0&&(ee=new rs,w[P]=ee),ee.getGripSpace()},this.getHand=function(P){let ee=w[P];return ee===void 0&&(ee=new rs,w[P]=ee),ee.getHandSpace()};function V(P){let ee=b.indexOf(P.inputSource);if(ee===-1)return;let $=w[ee];$!==void 0&&($.update(P.inputSource,P.frame,c||a),$.dispatchEvent({type:P.type,data:P.inputSource}))}function H(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Y);for(let P=0;P<w.length;P++){let ee=b[P];ee!==null&&(b[P]=null,w[P].disconnect(ee))}L=null,G=null,f.reset();for(let P in d)delete d[P];if(e.setRenderTarget(S),m=null,u=null,p=null,s=null,M=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(g.width,g.height,!1),R!==null){let P=R.camera;P.fov=R.fov,P.zoom=R.zoom,P.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){r=P,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){o=P,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(P){c=P},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(P){if(s=P,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,ve=null,ne=null;v.depth&&(ne=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=v.stencil?ni:Qn,ve=v.stencil?Oi:$t);let j={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(j),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Lt(u.textureWidth,u.textureHeight,{format:un,type:Kt,depthTexture:new on(u.textureWidth,u.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let $={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Lt(m.framebufferWidth,m.framebufferHeight,{format:un,type:Kt,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ce.setContext(s),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Y(P){for(let ee=0;ee<P.removed.length;ee++){let $=P.removed[ee],ve=b.indexOf($);ve>=0&&(b[ve]=null,w[ve].disconnect($))}for(let ee=0;ee<P.added.length;ee++){let $=P.added[ee],ve=b.indexOf($);if(ve===-1){for(let j=0;j<w.length;j++)if(j>=b.length){b.push($),ve=j;break}else if(b[j]===null){b[j]=$,ve=j;break}if(ve===-1)break}let ne=w[ve];ne&&ne.connect($)}}function D(P,ee){ee===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(ee.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(s===null)return;let ee=P.near,$=P.far;f.texture!==null&&(f.depthNear>0&&(ee=f.depthNear),f.depthFar>0&&($=f.depthFar)),z.near=N.near=E.near=ee,z.far=N.far=E.far=$,(L!==z.near||G!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,G=z.far),z.layers.mask=P.layers.mask|6,E.layers.mask=z.layers.mask&-5,N.layers.mask=z.layers.mask&-3;let ve=P.parent,ne=z.cameras;D(z,ve);for(let j=0;j<ne.length;j++)D(ne[j],ve);z.projectionMatrix.copy(E.projectionMatrix),z.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&P.isPerspectiveCamera&&(R={camera:P,fov:P.fov,zoom:P.zoom}),q(P,z,ve)};function q(P,ee,$){$===null?P.matrix.copy(ee.matrixWorld):(P.matrix.copy($.matrixWorld),P.matrix.invert(),P.matrix.multiply(ee.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(ee.projectionMatrix),P.projectionMatrixInverse.copy(ee.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=is*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(P){l=P,u!==null&&(u.fixedFoveation=P),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=P)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(z)},this.getCameraTexture=function(P){return d[P]};let ae=null;function Ae(P,ee){if(h=ee.getViewerPose(c||a),x=ee,h!==null){let $=h.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let ve=!1;$.length!==z.cameras.length&&(z.cameras.length=0,ve=!0);for(let xe=0;xe<$.length;xe++){let Fe=$[xe],ye=null;if(m!==null)ye=m.getViewport(Fe);else{let Je=p.getViewSubImage(u,Fe);ye=Je.viewport,xe===0&&(e.setRenderTargetTextures(M,Je.colorTexture,Je.depthStencilTexture),e.setRenderTarget(M))}let Se=B[xe];Se===void 0&&(Se=new Jt,Se.layers.enable(xe),Se.viewport=new Mt,B[xe]=Se),Se.matrix.fromArray(Fe.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(Fe.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(ye.x,ye.y,ye.width,ye.height),xe===0&&(z.matrix.copy(Se.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ve===!0&&z.cameras.push(Se)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=n.getBinding();let xe=p.getDepthInformation($[0]);xe&&xe.isValid&&xe.texture&&f.init(xe,s.renderState)}if(ne&&ne.includes("camera-access")&&_){e.state.unbindTexture(),p=n.getBinding();for(let xe=0;xe<$.length;xe++){let Fe=$[xe].camera;if(Fe){let ye=d[Fe];ye||(ye=new Gs,d[Fe]=ye);let Se=p.getCameraImage(Fe);ye.sourceTexture=Se}}}}for(let $=0;$<w.length;$++){let ve=b[$],ne=w[$];ve!==null&&ne!==void 0&&ne.update(ve,ee,c||a)}ae&&ae(P,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),x=null}let Ce=new Wh;Ce.setAnimationLoop(Ae),this.setAnimationLoop=function(P){ae=P},this.dispose=function(){}}},A0=new ut,eu=new Ke;eu.set(-1,0,0,0,1,0,0,0,1);function E0(i,e){function t(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function n(f,d){d.color.getRGB(f.fogColor.value,Tl(i)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function s(f,d,v,S,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(f,d):d.isMeshLambertMaterial?(r(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(f,d),p(f,d)):d.isMeshPhongMaterial?(r(f,d),h(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(f,d),u(f,d),d.isMeshPhysicalMaterial&&m(f,d,M)):d.isMeshMatcapMaterial?(r(f,d),x(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),_(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(a(f,d),d.isLineDashedMaterial&&o(f,d)):d.isPointsMaterial?l(f,d,v,S):d.isSpriteMaterial?c(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,t(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===kt&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,t(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===kt&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,t(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,t(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let v=e.get(d),S=v.envMap,M=v.envMapRotation;S&&(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4(A0.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(eu),f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,f.aoMapTransform))}function a(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform))}function o(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function l(f,d,v,S){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*v,f.scale.value=S*.5,d.map&&(f.map.value=d.map,t(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function h(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function p(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function u(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function m(f,d,v){f.ior.value=d.ior,d.diffuseRoughness>0&&(f.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===kt&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.retroreflectivity>0&&(f.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,d){d.matcap&&(f.matcap.value=d.matcap)}function _(f,d){let v=e.get(d).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C0(i,e,t,n){let s={},r={};function a(v,S){let M=S.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,S){let M=s[v.id];M===void 0&&(x(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",f));let w=S.program;n.updateUBOMapping(v,w);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let S=i.createBuffer(),M=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],M=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,g=M.length;b<g;b++){let y=M[b];if(Array.isArray(y))for(let R=0,E=y.length;R<E;R++)h(y[R],b,R,w);else h(y,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,M,w){if(u(v,S,M,w)===!0){let b=v.__offset,g=v.value;if(Array.isArray(g)){let y=0;for(let R=0;R<g.length;R++){let E=g[R],N=_(E,!0);p(E,v.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function p(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function u(v,S,M,w){let b=v.value,g=S+"_"+M;if(Array.isArray(b)){w[g]===void 0&&(w[g]=[]);let y=w[g],R=!1;for(let E=0;E<b.length;E++)m(b[E],y,E)===!0&&(R=!0);return R}return m(b,w,g)}function m(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let w=S[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function x(v){let S=v.uniforms,M=0,w=16;for(let g=0,y=S.length;g<y;g++){let R=Array.isArray(S[g])?S[g]:[S[g]];for(let E=0,N=R.length;E<N;E++){let B=R[E],z=Array.isArray(B.value)?B.value:[B.value],L=Array.isArray(S[g])||Array.isArray(B.value),G=M;for(let H=0,Y=z.length;H<Y;H++){let D=z[H],q=_(D,L),ae=M%w,Ae=ae%q.boundary,Ce=ae+Ae;M+=Ae,Ce!==0&&w-Ce<q.storage&&(M+=w-Ce),H===0&&(G=M),M+=q.storage}let V=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new V((M-G)/Float32Array.BYTES_PER_ELEMENT),B.__offset=G}}let b=M%w;return b>0&&(M+=w-b),v.__size=M,v.__cache={},this}function _(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(v){let S=v.target;S.removeEventListener("dispose",f),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:d}}var R0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),kn=null;function I0(){return kn===null&&(kn=new Rn(R0,16,16,zn,hn),kn.name="DFG_LUT",kn.minFilter=Pt,kn.magFilter=Pt,kn.wrapS=Un,kn.wrapT=Un,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}var ro=class{constructor(e={}){let{canvas:t=fh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Kt}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let _=m,f=new Set([wa,Ta,ba]),d=new Set([Kt,$t,us,Oi,ya,Ma]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},w=null,b=null,g=[],y=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,N=!1,B=null,z=null,L=null,G=null;this._outputColorSpace=rn;let V=0,H=0,Y=null,D=-1,q=null,ae=new Mt,Ae=new Mt,Ce=null,P=new Ze(0),ee=0,$=t.width,ve=t.height,ne=1,j=null,ge=null,xe=new Mt(0,0,$,ve),Fe=new Mt(0,0,$,ve),ye=!1,Se=new ei,Je=new ea,ft=!1,Ue=!1,O=new ut,we=new Q,me=new Mt,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function ie(){return Y===null?ne:1}let I=n;function K(A,k){return t.getContext(A,k)}let ce,Re,ue,Ve,Te,Ie,C,T,X,te,W,pe,_e,re,le,Pe,U,de,oe,Le,be,Ee,Xe;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),I===null){let k="webgl2";if(I=K(k,A),I===null)throw K(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(A){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),Qe("WebGLRenderer: "+A.message),A}function nt(){ce=new Vm(I),ce.init(),be=new b0(I,ce),Re=new Im(I,ce,e,be),ue=new M0(I,ce),Re.reversedDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),z=I.createFramebuffer(),L=I.createFramebuffer(),G=I.createFramebuffer(),Ve=new Wm(I),Te=new o0,Ie=new S0(I,ce,ue,Te,Re,be,Ve),C=new km(E),T=new Xd(I),Ee=new Cm(I,T),X=new Gm(I,T,Ve,Ee),te=new qm(I,X,T,Ee,Ve),de=new Xm(I,Re,Ie),le=new Pm(Te),W=new a0(E,C,ce,Re,Ee,le),pe=new E0(E,Te),_e=new c0,re=new m0(ce),U=new Em(E,C,ue,te,x,l),Pe=new y0(E,te,Re),Xe=new C0(I,Ve,Re,ue),oe=new Rm(I,ce,Ve),Le=new Hm(I,ce,Ve),Ve.programs=W.programs,E.capabilities=Re,E.extensions=ce,E.properties=Te,E.renderLists=_e,E.shadowMap=Pe,E.state=ue,E.info=Ve}_!==Kt&&(R=new Zm(_,t.width,t.height,o,s,r));let Me=new Ol(E,I);this.xr=Me,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=ce.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ce.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(A){A!==void 0&&(ne=A,this.setSize($,ve,!1))},this.getSize=function(A){return A.set($,ve)},this.setSize=function(A,k,se=!0){if(Me.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}$=A,ve=k,t.width=Math.floor(A*ne),t.height=Math.floor(k*ne),se===!0&&(t.style.width=A+"px",t.style.height=k+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set($*ne,ve*ne).floor()},this.setDrawingBufferSize=function(A,k,se){$=A,ve=k,ne=se,t.width=Math.floor(A*se),t.height=Math.floor(k*se),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(_===Kt){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ae)},this.getViewport=function(A){return A.copy(xe)},this.setViewport=function(A,k,se,Z){A.isVector4?xe.set(A.x,A.y,A.z,A.w):xe.set(A,k,se,Z),ue.viewport(ae.copy(xe).multiplyScalar(ie()).round())},this.getScissor=function(A){return A.copy(Fe)},this.setScissor=function(A,k,se,Z){A.isVector4?Fe.set(A.x,A.y,A.z,A.w):Fe.set(A,k,se,Z),ue.scissor(Ae.copy(Fe).multiplyScalar(ie()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(A){ue.setScissorTest(ye=A)},this.setOpaqueSort=function(A){j=A},this.setTransparentSort=function(A){ge=A},this.getClearColor=function(A){return A.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,se=!0){let Z=0;if(A){let J=!1;if(Y!==null){let Ne=Y.texture.format;J=f.has(Ne)}if(J){let Ne=Y.texture.type,ke=d.has(Ne),De=U.getClearColor(),ze=U.getClearAlpha(),We=De.r,je=De.g,rt=De.b;ke?(v[0]=We,v[1]=je,v[2]=rt,v[3]=ze,I.clearBufferuiv(I.COLOR,0,v)):(S[0]=We,S[1]=je,S[2]=rt,S[3]=ze,I.clearBufferiv(I.COLOR,0,S))}else Z|=I.COLOR_BUFFER_BIT}k&&(Z|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),U.dispose(),_e.dispose(),re.dispose(),Ie.dispose(),Te.dispose(),C.dispose(),te.dispose(),X.dispose(),Ee.dispose(),Xe.dispose(),W.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",ec),Me.removeEventListener("sessionend",tc),wi.stop()};function qe(A){A.preventDefault(),yl("WebGLRenderer: Context Lost."),N=!0}function tt(){yl("WebGLRenderer: Context Restored."),N=!1;let A=Ve.autoReset,k=Pe.enabled,se=Pe.autoUpdate,Z=Pe.needsUpdate,J=Pe.type;nt(),Ve.autoReset=A,Pe.enabled=k,Pe.autoUpdate=se,Pe.needsUpdate=Z,Pe.type=J}function Oe(A){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function xt(A){let k=A.target;k.removeEventListener("dispose",xt),Ft(k)}function Ft(A){ci(A),Te.remove(A)}function ci(A){let k=Te.get(A).programs;k!==void 0&&(k.forEach(function(se){W.releaseProgram(se)}),A.isShaderMaterial&&W.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,se,Z,J,Ne){k===null&&(k=F);let ke=J.isMesh&&J.matrixWorld.determinantAffine()<0,De=Xu(A,k,se,Z,J);ue.setMaterial(Z,ke);let ze=se.index,We=1;if(Z.wireframe===!0){if(ze=X.getWireframeAttribute(se),ze===void 0)return;We=2}let je=se.drawRange,rt=se.attributes.position,Ge=je.start*We,at=(je.start+je.count)*We;Ne!==null&&(Ge=Math.max(Ge,Ne.start*We),at=Math.min(at,(Ne.start+Ne.count)*We)),ze!==null?(Ge=Math.max(Ge,0),at=Math.min(at,ze.count)):rt!=null&&(Ge=Math.max(Ge,0),at=Math.min(at,rt.count));let Ct=at-Ge;if(Ct<0||Ct===1/0)return;Ee.setup(J,Z,De,se,ze);let vt,_t=oe;if(ze!==null&&(vt=T.get(ze),_t=Le,_t.setIndex(vt)),J.isMesh)Z.wireframe===!0?(ue.setLineWidth(Z.wireframeLinewidth*ie()),_t.setMode(I.LINES)):_t.setMode(I.TRIANGLES);else if(J.isLine){let Gt=Z.linewidth;Gt===void 0&&(Gt=1),ue.setLineWidth(Gt*ie()),J.isLineSegments?_t.setMode(I.LINES):J.isLineLoop?_t.setMode(I.LINE_LOOP):_t.setMode(I.LINE_STRIP)}else J.isPoints?_t.setMode(I.POINTS):J.isSprite&&_t.setMode(I.TRIANGLES);if(J.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))_t.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Gt=J._multiDrawStarts,He=J._multiDrawCounts,Zt=J._multiDrawCount,pt=ze?T.get(ze).bytesPerElement:1,Ai=Te.get(Z).currentProgram.getUniforms();for(let Ht=0;Ht<Zt;Ht++)Ai.setValue(I,"_gl_DrawID",Ht),_t.render(Gt[Ht]/pt,He[Ht])}else if(J.isInstancedMesh)_t.renderInstances(Ge,Ct,J.count);else if(se.isInstancedBufferGeometry){let Gt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,He=Math.min(se.instanceCount,Gt);_t.renderInstances(Ge,Ct,He)}else _t.render(Ge,Ct)};function jl(A,k,se,Z){B!==null&&A.isNodeMaterial&&B.setObject(Z,A),ft===!0&&le.setState(A,se,!1),A.transparent===!0&&A.side===en&&A.forceSinglePass===!1?(A.side=kt,A.needsUpdate=!0,ys(A,k,Z),A.side=Mi,A.needsUpdate=!0,ys(A,k,Z),A.side=en):ys(A,k,Z)}this.compile=function(A,k,se=null){se===null&&(se=A),B!==null&&B.renderStart(A,k,se),b=re.get(se),b.init(k),y.push(b),se.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),A!==se&&A.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),Ue=this.localClippingEnabled,ft=le.init(this.clippingPlanes,Ue),ft===!0&&le.setGlobalState(this.clippingPlanes,k),B!==null&&Pe.render(b.state.shadowsArray,se,k);let Z=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ne=J.material;if(Ne)if(Array.isArray(Ne))for(let ke=0;ke<Ne.length;ke++){let De=Ne[ke];jl(De,se,k,J),Z.add(De)}else jl(Ne,se,k,J),Z.add(Ne)}),b=y.pop(),B!==null&&B.renderEnd(),Z},this.compileAsync=function(A,k,se=null){let Z=this.compile(A,k,se);return new Promise(J=>{function Ne(){if(Z.forEach(function(ke){let ze=Te.get(ke).currentProgram;(ze===void 0||ze.isReady())&&Z.delete(ke)}),Z.size===0){J(A);return}setTimeout(Ne,10)}ce.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let So=null;function Hu(A){So&&So(A)}function ec(){wi.stop()}function tc(){wi.start()}let wi=new Wh;wi.setAnimationLoop(Hu),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(A){So=A,Me.setAnimationLoop(A),A===null?wi.stop():wi.start()},Me.addEventListener("sessionstart",ec),Me.addEventListener("sessionend",tc),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(A,k);let se=Me.enabled===!0&&Me.isPresenting===!0,Z=R!==null&&(Y===null||se)&&R.begin(E,Y);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(k),k=Me.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,k,Y),b=re.get(A,y.length),b.init(k),b.state.textureUnits=Ie.getTextureUnits(),y.push(b),O.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Je.setFromArrayCamera(k):Se.setFromProjectionMatrix(O,_n,k.reversedDepth),Ue=this.localClippingEnabled,ft=le.init(this.clippingPlanes,Ue),w=_e.get(A,g.length),w.init(),g.push(w),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let ke=E.xr.getDepthSensingMesh();ke!==null&&bo(ke,k,-1/0,E.sortObjects)}bo(A,k,0,E.sortObjects),w.finish(),B!==null&&B.updateLights(b.state.lightsArray),E.sortObjects===!0&&w.sort(j,ge),fe=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,fe&&U.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),ft===!0&&le.beginShadows();let J=b.state.shadowsArray;if(Pe.render(J,A,k),ft===!0&&le.endShadows(),(Z&&R.hasRenderPass())===!1){let ke=w.opaque,De=w.transmissive;if(b.setupLights(),k.isArrayCamera){let ze=k.cameras;if(De.length>0)for(let We=0,je=ze.length;We<je;We++){let rt=ze[We];ic(ke,De,A,rt)}fe&&U.render(A);for(let We=0,je=ze.length;We<je;We++){let rt=ze[We];nc(w,A,rt,rt.viewport)}}else De.length>0&&ic(ke,De,A,k),fe&&U.render(A),nc(w,A,k)}Y!==null&&H===0&&(Ie.updateMultisampleRenderTarget(Y),Ie.updateRenderTargetMipmap(Y)),Z&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,k),Ee.resetDefaultState(),D=-1,q=null,y.pop(),y.length>0?(b=y[y.length-1],Ie.setTextureUnits(b.state.textureUnits),ft===!0&&le.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,B!==null&&B.renderEnd()};function bo(A,k,se,Z){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)se=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let ke=k.isArrayCamera?Je:Se;if(!A.frustumCulled||A.intersectsFrustum(ke)){Z&&me.setFromMatrixPosition(A.matrixWorld).applyMatrix4(O);let De=te.update(A),ze=A.material;ze.visible&&w.push(A,De,ze,se,me.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let ke=k.isArrayCamera?Je:Se;if(!A.frustumCulled||A.intersectsFrustum(ke)){let De=te.update(A),ze=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),me.copy(A.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),me.copy(De.boundingSphere.center)),me.applyMatrix4(A.matrixWorld).applyMatrix4(O)),Array.isArray(ze)){let We=De.groups;for(let je=0,rt=We.length;je<rt;je++){let Ge=We[je],at=ze[Ge.materialIndex];at&&at.visible&&w.push(A,De,at,se,me.z,Ge,k)}}else ze.visible&&w.push(A,De,ze,se,me.z,null,k)}}}let Ne=A.children;for(let ke=0,De=Ne.length;ke<De;ke++)bo(Ne[ke],k,se,Z)}function nc(A,k,se,Z){let{opaque:J,transmissive:Ne,transparent:ke}=A;b.setupLightsView(se),ft===!0&&le.setGlobalState(E.clippingPlanes,se),Z&&ue.viewport(ae.copy(Z)),J.length>0&&xr(J,k,se),Ne.length>0&&xr(Ne,k,se),ke.length>0&&xr(ke,k,se),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function ic(A,k,se,Z){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Z.id]===void 0){let Ge=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Z.id]=new Lt(1,1,{generateMipmaps:!0,type:Ge?hn:Kt,minFilter:cn,samples:Math.max(4,Re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let Ne=b.state.transmissionRenderTarget[Z.id],ke=Z.viewport||ae;Ne.setSize(ke.z*E.transmissionResolutionScale,ke.w*E.transmissionResolutionScale);let De=E.getRenderTarget(),ze=E.getActiveCubeFace(),We=E.getActiveMipmapLevel();E.setRenderTarget(Ne),E.getClearColor(P),ee=E.getClearAlpha(),ee<1&&E.setClearColor(16777215,.5),E.clear(),fe&&U.render(se);let je=E.toneMapping;E.toneMapping=Bn;let rt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),b.setupLightsView(Z),ft===!0&&le.setGlobalState(E.clippingPlanes,Z),xr(A,se,Z),Ie.updateMultisampleRenderTarget(Ne),Ie.updateRenderTargetMipmap(Ne),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let at=0,Ct=k.length;at<Ct;at++){let vt=k[at],{object:_t,geometry:Gt,material:He,group:Zt}=vt;if(He.side===en&&_t.layers.test(Z.layers)){let pt=He.side;He.side=kt,He.needsUpdate=!0,sc(_t,se,Z,Gt,He,Zt),He.side=pt,He.needsUpdate=!0,Ge=!0}}Ge===!0&&(Ie.updateMultisampleRenderTarget(Ne),Ie.updateRenderTargetMipmap(Ne))}E.setRenderTarget(De,ze,We),E.setClearColor(P,ee),rt!==void 0&&(Z.viewport=rt),E.toneMapping=je}function xr(A,k,se){let Z=k.isScene===!0?k.overrideMaterial:null;for(let J=0,Ne=A.length;J<Ne;J++){let ke=A[J],{object:De,geometry:ze,group:We}=ke,je=ke.material;je.allowOverride===!0&&Z!==null&&(je=Z),De.layers.test(se.layers)&&sc(De,k,se,ze,je,We)}}function sc(A,k,se,Z,J,Ne){B!==null&&J.isNodeMaterial&&B.setObject(A,J),A.onBeforeRender(E,k,se,Z,J,Ne),A.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(E,k,se,Z,A,Ne),J.transparent===!0&&J.side===en&&J.forceSinglePass===!1?(J.side=kt,J.needsUpdate=!0,E.renderBufferDirect(se,k,Z,J,A,Ne),J.side=Mi,J.needsUpdate=!0,E.renderBufferDirect(se,k,Z,J,A,Ne),J.side=en):E.renderBufferDirect(se,k,Z,J,A,Ne),A.onAfterRender(E,k,se,Z,J,Ne)}function rc(A){let k=0;for(let se of A)se.texture!==null&&k++;return k}function ys(A,k,se){k.isScene!==!0&&(k=F);let Z=Te.get(A),J=b.state.lights,Ne=b.state.shadowsArray,ke=J.state.version,De=W.getParameters(A,J.state,Ne,k,se,b.state.lightProbeGridArray),ze=W.getProgramCacheKey(De),We=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,Z.fog=k.fog;let je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=C.get(A.envMap||Z.environment,je),Z.envMapRotation=Z.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",xt),We=new Map,Z.programs=We,Z.programVariants=new Map);let rt=We.get(ze);if(rt!==void 0){if(Z.currentProgram===rt&&Z.lightsStateVersion===ke)return oc(A,De),rt}else De.uniforms=W.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,se,De),A.onBeforeCompile(De,E),rt=W.acquireProgram(De,ze),We.set(ze,rt),Z.uniforms=De.uniforms;let Ge=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ge.clippingPlanes=le.uniform),oc(A,De),Z.needsLights=Yu(A),Z.lightsStateVersion=ke,Z.needsLights&&(Ge.ambientLightColor.value=J.state.ambient,Ge.lightProbe.value=J.state.probe,Ge.sunLights.value=J.state.sun,Ge.sunLightShadows.value=J.state.sunShadow,Ge.directionalLights.value=J.state.directional,Ge.directionalLightShadows.value=J.state.directionalShadow,Ge.spotLights.value=J.state.spot,Ge.spotLightShadows.value=J.state.spotShadow,Ge.rectAreaLights.value=J.state.rectArea,Ge.ltc_1.value=J.state.rectAreaLTC1,Ge.ltc_2.value=J.state.rectAreaLTC2,Ge.pointLights.value=J.state.point,Ge.pointLightShadows.value=J.state.pointShadow,Ge.hemisphereLights.value=J.state.hemi,Ge.sunShadowMatrix.value=J.state.sunShadowMatrix,Ge.sunShadowCascade.value=J.state.sunShadowCascade,Ge.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ge.spotLightMatrix.value=J.state.spotLightMatrix,Ge.spotLightMap.value=J.state.spotLightMap,Ge.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=rc(b.state.lightProbeGridArray),Z.currentProgram=rt,Z.uniformsList=null,rt}function Wu(A,k,se,Z,J){let Ne=Te.get(A),ke=Ne.currentProgram.id+","+Z+","+J,De=Ne.programVariants.get(ke);return De===void 0?(De=ys(A,k,se),Ne.programVariants.set(ke,De)):(Ne.currentProgram=De,Ne.uniformsList=null,Ne.outputColorSpace=Z,Ne.toneMapping=J),De}function ac(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=fs.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function oc(A,k){let se=Te.get(A);se.outputColorSpace=k.outputColorSpace,se.batching=k.batching,se.batchingColor=k.batchingColor,se.instancing=k.instancing,se.instancingColor=k.instancingColor,se.instancingMorph=k.instancingMorph,se.skinning=k.skinning,se.morphTargets=k.morphTargets,se.morphNormals=k.morphNormals,se.morphColors=k.morphColors,se.morphTargetsCount=k.morphTargetsCount,se.numClippingPlanes=k.numClippingPlanes,se.numIntersection=k.numClipIntersection,se.vertexAlphas=k.vertexAlphas,se.vertexTangents=k.vertexTangents,se.toneMapping=k.toneMapping}function Xu(A,k,se,Z,J){k.isScene!==!0&&(k=F),Ie.resetTextureUnits();let Ne=k.fog,ke=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?k.environment:null,De=Y===null?E.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ot.workingColorSpace,ze=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,We=C.get(Z.envMap||ke,ze),je=Z.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,rt=!!se.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ge=!!se.morphAttributes.position,at=!!se.morphAttributes.normal,Ct=!!se.morphAttributes.color,vt=Bn;Z.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(vt=E.toneMapping);let _t=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Gt=_t!==void 0?_t.length:0,He=Te.get(Z),Zt=b.state.lights;if(ft===!0&&(Ue===!0||A!==q)){let Tt=A===q&&Z.id===D;le.setState(Z,A,Tt)}let pt=!1,Ai=!1;Z.version===He.__version?He.needsLights&&He.lightsStateVersion!==Zt.state.version||J.isBatchedMesh&&He.batching===!1||!J.isBatchedMesh&&He.batching===!0||J.isBatchedMesh&&He.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&He.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&He.instancing===!1||!J.isInstancedMesh&&He.instancing===!0||J.isSkinnedMesh&&He.skinning===!1||!J.isSkinnedMesh&&He.skinning===!0||J.isInstancedMesh&&He.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&He.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&He.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&He.instancingMorph===!1&&J.morphTexture!==null||He.envMap!==We||Z.fog===!0&&He.fog!==Ne||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==le.numPlanes||He.numIntersection!==le.numIntersection)||He.vertexAlphas!==je||He.vertexTangents!==rt||He.morphTargets!==Ge||He.morphNormals!==at||He.morphColors!==Ct||He.morphTargetsCount!==Gt||He.numLightProbeGrids!==rc(b.state.lightProbeGridArray)?pt=!0:(He.outputColorSpace!==De||He.toneMapping!==vt)&&(Ai=!0):(pt=!0,He.__version=Z.version);let Ht=He.currentProgram;(pt===!0||Ai===!0)&&(Ht=Ai===!0?Wu(Z,k,J,De,vt):ys(Z,k,J),B&&Z.isNodeMaterial&&B.onUpdateProgram(Z,Ht,He));let _r=!1,hi=!1,Ei=!1,ht=Ht.getUniforms(),zt=He.uniforms;if(ue.useProgram(Ht.program)&&(_r=!0,hi=!0,Ei=!0),Z.id!==D&&(D=Z.id,hi=!0),_r||q!==A){ue.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ht.setValue(I,"projectionMatrix",A.projectionMatrix),ht.setValue(I,"viewMatrix",A.matrixWorldInverse);let Ot=ht.map.cameraPosition;Ot!==void 0&&Ot.setValue(I,we.setFromMatrixPosition(A.matrixWorld)),Re.logarithmicDepthBuffer&&ht.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ht.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,hi=!0,Ei=!0)}if(He.needsLights&&(Zt.state.sunShadowMap.length>0&&ht.setValue(I,"sunShadowMap",Zt.state.sunShadowMap,Ie),Zt.state.directionalShadowMap.length>0&&ht.setValue(I,"directionalShadowMap",Zt.state.directionalShadowMap,Ie),Zt.state.spotShadowMap.length>0&&ht.setValue(I,"spotShadowMap",Zt.state.spotShadowMap,Ie),Zt.state.pointShadowMap.length>0&&ht.setValue(I,"pointShadowMap",Zt.state.pointShadowMap,Ie)),J.isSkinnedMesh){ht.setOptional(I,J,"bindMatrix"),ht.setOptional(I,J,"bindMatrixInverse");let Tt=J.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),ht.setValue(I,"boneTexture",Tt.boneTexture,Ie))}J.isBatchedMesh&&(ht.setOptional(I,J,"batchingTexture"),ht.setValue(I,"batchingTexture",J._matricesTexture,Ie),ht.setOptional(I,J,"batchingIdTexture"),ht.setValue(I,"batchingIdTexture",J._indirectTexture,Ie),ht.setOptional(I,J,"batchingColorTexture"),J._colorsTexture!==null&&ht.setValue(I,"batchingColorTexture",J._colorsTexture,Ie));let bn=se.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&de.update(J,se,Ht),(hi||He.receiveShadow!==J.receiveShadow)&&(He.receiveShadow=J.receiveShadow,ht.setValue(I,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&k.environment!==null&&(zt.envMapIntensity.value=k.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=I0()),hi){if(ht.setValue(I,"toneMappingExposure",E.toneMappingExposure),He.needsLights&&qu(zt,Ei),Ne&&Z.fog===!0&&pe.refreshFogUniforms(zt,Ne),pe.refreshMaterialUniforms(zt,Z,ne,ve,b.state.transmissionRenderTarget[A.id]),He.needsLights&&He.numLightProbeGrids>0){let Tt=M,Ot=0;for(let Hn of b.state.lightProbeGridArray)Hn.texture!==null&&(Tt.textures[Ot]=Hn.texture,Tt.min[Ot]=Hn.boundingBox.min,Tt.max[Ot]=Hn.boundingBox.max,Tt.resolution[Ot]=Hn.resolution,Ot++);for(let Hn in Tt)Tt[Hn].length=Ot;zt.probesSH.value=Tt.textures,zt.probesMin.value=Tt.min,zt.probesMax.value=Tt.max,zt.probesResolution.value=Tt.resolution}fs.upload(I,ac(He),zt,Ie)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(fs.upload(I,ac(He),zt,Ie),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ht.setValue(I,"center",J.center),ht.setValue(I,"modelViewMatrix",J.modelViewMatrix),ht.setValue(I,"normalMatrix",J.normalMatrix),ht.setValue(I,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Tt=Z.uniformsGroups;for(let Ot=0,Hn=Tt.length;Ot<Hn;Ot++){let cc=Tt[Ot];Xe.update(cc,Ht),Xe.bind(cc,Ht)}}return Ht}function qu(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Yu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,k,se){let Z=Te.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Te.get(A.texture).__webglTexture=k,Te.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:se,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let se=Te.get(A);se.__webglFramebuffer=k,se.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,se=0){Y=A,V=k,H=se;let Z=null,J=!1,Ne=!1;if(A){let De=Te.get(A);if(De.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(I.FRAMEBUFFER,De.__webglFramebuffer),ae.copy(A.viewport),Ae.copy(A.scissor),Ce=A.scissorTest,ue.viewport(ae),ue.scissor(Ae),ue.setScissorTest(Ce),D=-1;return}else if(De.__webglFramebuffer===void 0)Ie.setupRenderTarget(A);else if(De.__hasExternalTextures)Ie.rebindTextures(A,Te.get(A.texture).__webglTexture,Te.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let je=A.depthTexture;if(De.__boundDepthTexture!==je){if(je!==null&&Te.has(je)&&(A.width!==je.image.width||A.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(A)}}let ze=A.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ne=!0);let We=Te.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[k])?Z=We[k][se]:Z=We[k],J=!0):A.samples>0&&Ie.useMultisampledRTT(A)===!1?Z=Te.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?Z=We[se]:Z=We,ae.copy(A.viewport),Ae.copy(A.scissor),Ce=A.scissorTest}else ae.copy(xe).multiplyScalar(ne).floor(),Ae.copy(Fe).multiplyScalar(ne).floor(),Ce=ye;if(se!==0&&(Z=z),ue.bindFramebuffer(I.FRAMEBUFFER,Z)&&ue.drawBuffers(A,Z),ue.viewport(ae),ue.scissor(Ae),ue.setScissorTest(Ce),J){let De=Te.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,De.__webglTexture,se)}else if(Ne){let De=k;for(let ze=0;ze<A.textures.length;ze++){let We=Te.get(A.textures[ze]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ze,We.__webglTexture,se,De)}}else if(A!==null&&se!==0){let De=Te.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,De.__webglTexture,se)}D=-1};function lc(A){let k=Te.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=Re.textureFormatReadable(A.format),k.__typeReadable=Re.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,se,Z,J,Ne,ke,De=0){if(!(A&&A.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ke!==void 0&&(ze=ze[ke],Array.isArray(ze)&&(ze=ze[0])),ze){ue.bindFramebuffer(I.FRAMEBUFFER,ze);try{let We=A.textures[De],je=We.format,rt=We.type;A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+De);let Ge=lc(We);if(Ge.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-Z&&se>=0&&se<=A.height-J&&I.readPixels(k,se,Z,J,be.convert(je),be.convert(rt),Ne)}finally{let We=Y!==null?Te.get(Y).__webglFramebuffer:null;ue.bindFramebuffer(I.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,k,se,Z,J,Ne,ke,De=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ke!==void 0&&(ze=ze[ke],Array.isArray(ze)&&(ze=ze[0])),ze)if(k>=0&&k<=A.width-Z&&se>=0&&se<=A.height-J){ue.bindFramebuffer(I.FRAMEBUFFER,ze);let We=A.textures[De],je=We.format,rt=We.type;A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+De);let Ge=lc(We);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,at),I.bufferData(I.PIXEL_PACK_BUFFER,Ne.byteLength,I.STREAM_READ),I.readPixels(k,se,Z,J,be.convert(je),be.convert(rt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let Ct=Y!==null?Te.get(Y).__webglFramebuffer:null;ue.bindFramebuffer(I.FRAMEBUFFER,Ct);let vt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await mh(I,vt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,at),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ne),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(at),I.deleteSync(vt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,se=0){let Z=Math.pow(2,-se),J=Math.floor(A.image.width*Z),Ne=Math.floor(A.image.height*Z),ke=k!==null?k.x:0,De=k!==null?k.y:0;Ie.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,se,0,0,ke,De,J,Ne),ue.unbindTexture()},this.copyTextureToTexture=function(A,k,se=null,Z=null,J=0,Ne=0){let ke,De,ze,We,je,rt,Ge,at,Ct,vt=A.isCompressedTexture?A.mipmaps[Ne]:A.image;if(se!==null)ke=se.max.x-se.min.x,De=se.max.y-se.min.y,ze=se.isBox3?se.max.z-se.min.z:1,We=se.min.x,je=se.min.y,rt=se.isBox3?se.min.z:0;else{let ht=Math.pow(2,-J);ke=Math.floor(vt.width*ht),De=Math.floor(vt.height*ht),A.isDataArrayTexture?ze=vt.depth:A.isData3DTexture?ze=Math.floor(vt.depth*ht):ze=1,We=0,je=0,rt=0}Z!==null?(Ge=Z.x,at=Z.y,Ct=Z.z):(Ge=0,at=0,Ct=0);let _t=be.convert(k.format),Gt=be.convert(k.type),He;k.isData3DTexture?(Ie.setTexture3D(k,0),He=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ie.setTexture2DArray(k,0),He=I.TEXTURE_2D_ARRAY):(Ie.setTexture2D(k,0),He=I.TEXTURE_2D),ue.activeTexture(I.TEXTURE0),ue.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),ue.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ue.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);let Zt=ue.getParameter(I.UNPACK_ROW_LENGTH),pt=ue.getParameter(I.UNPACK_IMAGE_HEIGHT),Ai=ue.getParameter(I.UNPACK_SKIP_PIXELS),Ht=ue.getParameter(I.UNPACK_SKIP_ROWS),_r=ue.getParameter(I.UNPACK_SKIP_IMAGES);ue.pixelStorei(I.UNPACK_ROW_LENGTH,vt.width),ue.pixelStorei(I.UNPACK_IMAGE_HEIGHT,vt.height),ue.pixelStorei(I.UNPACK_SKIP_PIXELS,We),ue.pixelStorei(I.UNPACK_SKIP_ROWS,je),ue.pixelStorei(I.UNPACK_SKIP_IMAGES,rt);let hi=A.isDataArrayTexture||A.isData3DTexture,Ei=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let ht=Te.get(A),zt=Te.get(k),bn=Te.get(ht.__renderTarget),Tt=Te.get(zt.__renderTarget);ue.bindFramebuffer(I.READ_FRAMEBUFFER,bn.__webglFramebuffer),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Ot=0;Ot<ze;Ot++)hi&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Te.get(A).__webglTexture,J,rt+Ot),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Te.get(k).__webglTexture,Ne,Ct+Ot)),I.blitFramebuffer(We,je,We+ke,je+De,Ge,at,Ge+ke,at+De,I.DEPTH_BUFFER_BIT,I.NEAREST);ue.bindFramebuffer(I.READ_FRAMEBUFFER,null),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||Te.has(A)){let ht=Te.get(A),zt=Te.get(k);ue.bindFramebuffer(I.READ_FRAMEBUFFER,L),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,G);for(let bn=0;bn<ze;bn++)hi?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ht.__webglTexture,J,rt+bn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ht.__webglTexture,J),Ei?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,zt.__webglTexture,Ne,Ct+bn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,zt.__webglTexture,Ne),J!==0?I.blitFramebuffer(We,je,We+ke,je+De,Ge,at,Ge+ke,at+De,I.COLOR_BUFFER_BIT,I.NEAREST):Ei?I.copyTexSubImage3D(He,Ne,Ge,at,Ct+bn,We,je,ke,De):I.copyTexSubImage2D(He,Ne,Ge,at,We,je,ke,De);ue.bindFramebuffer(I.READ_FRAMEBUFFER,null),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ei?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(He,Ne,Ge,at,Ct,ke,De,ze,_t,Gt,vt.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(He,Ne,Ge,at,Ct,ke,De,ze,_t,vt.data):I.texSubImage3D(He,Ne,Ge,at,Ct,ke,De,ze,_t,Gt,vt):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ne,Ge,at,ke,De,_t,Gt,vt.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ne,Ge,at,vt.width,vt.height,_t,vt.data):I.texSubImage2D(I.TEXTURE_2D,Ne,Ge,at,ke,De,_t,Gt,vt);ue.pixelStorei(I.UNPACK_ROW_LENGTH,Zt),ue.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pt),ue.pixelStorei(I.UNPACK_SKIP_PIXELS,Ai),ue.pixelStorei(I.UNPACK_SKIP_ROWS,Ht),ue.pixelStorei(I.UNPACK_SKIP_IMAGES,_r),Ne===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&I.generateMipmap(He),ue.unbindTexture()},this.initRenderTarget=function(A){Te.get(A).__webglFramebuffer===void 0&&Ie.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ie.setTextureCube(A,0):A.isData3DTexture?Ie.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ie.setTexture2DArray(A,0):Ie.setTexture2D(A,0),ue.unbindTexture()},this.resetState=function(){V=0,H=0,Y=null,ue.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Qt=(i,e,t)=>new Q(i,e,t),{smoothstep:Bl}=nr,ms=20;function ho(i,e){return{cuts:[-.302,-.074,.119,.306],slope:i.family?-.3:.23,width:(i.family?[0,.052,.064,.08,.096]:[0,.038,.047,.069,.073])[e],top:[0,.035,.043,.058,.052][e]}}var P0=i=>i.x,tu=i=>i.y,zl=i=>i.z;function lo(i,e,t){let n=!1,s=!1;for(let l of i)for(let c of l)e(c)<t?n=!0:s=!0;if(!s)return[i,[]];if(!n)return[[],i];let r=[],a=[],o=[];for(let l of i){let c=[],h=[],p=l.at(-1),u=e(p)-t;for(let m of l){let x=e(m)-t;if(u<0!=x<0){let _=p.clone().lerp(m,u/(u-x));c.push(_),h.push(_),o.push(_)}(x<0?c:h).push(m),p=m,u=x}c.length>2&&(c.interior=l.interior,r.push(c)),h.length>2&&(h.interior=l.interior,a.push(h))}if(o.length>=3){let l=Qt();for(let p of o)l.add(p);l.divideScalar(o.length);let c=e===zl?p=>Math.atan2(p.y-l.y,p.x-l.x):e===tu?p=>Math.atan2(p.x-l.x,p.z-l.z):p=>Math.atan2(p.z-l.z,p.y-l.y);o.sort((p,u)=>c(p)-c(u));let h=[...o].reverse();h.interior=o.interior=!0,r.push(o),a.push(h)}return[r,a]}function nu(i,e,t,n){let{cuts:s,width:r,top:a,slope:o}=i.layout,l=h=>P0(h)+o*h.y-.14*h.z;function c(h,p){for(let u of h)i.poly(u,u.interior?2697002:t,p,u.interior)}if(n.length===2&&n[1][0]-n[0][0]<.061&&n[0][3]<.048&&n[0][4]<.066){let h=n[0],p=n[1],u=(h[0]+p[0])*.5,m=(h[1]+p[1])*.5,x=(h[2]+p[2])*.5,_=0;for(;_<4&&u+o*m-.14*x>s[_];)_++;c(e,_*4+(x<-r?1:x>r?2:m>a?3:0));return}for(let h=0;h<5&&e.length;h++){let[p,u]=h===4?[e,[]]:lo(e,l,s[h]);if(e=u,!p.length)continue;let[m,x]=lo(p,zl,-r),[_,f]=lo(x,zl,r),[d,v]=lo(_,tu,a);c(d,h*4),c(m,h*4+1),c(f,h*4+2),c(v,h*4+3)}}function L0(i,e,t,n,s){let r=e*4+t;return i==="core"?e===1?r+1:e===0?t===0?0:t:e===2&&t!==0?r+1:e===4&&t===n&&s?17:19:i==="drive"?e===0?t===n||s?r+1:1:e===1&&(t===n||t===3)?r+1:0:i==="fuel"?t===n&&e>=1&&e<=3?s?e:1:t===3&&e===2?12:e===4&&s?15:0:e<2?t===3&&s?5:0:e===4?t===n?17:18:t===0&&!s?8:r+1}function iu(i,e){let t=ho(i.f,i.rank),n=e()<.5?1:2,s=e()<.5,r=new Map,a=[],o=i.failure==="core"&&i.rank>=3,l=[-.514,...t.cuts,.524],c=Qt(-.19,0,0),h=i.failure==="drive"?-.37:i.failure==="magazine"?.16:o?-.19:.04,p=Qt(h,.018,o?0:(n===1?-1:1)*t.width*.55),u=o?.86:i.failure==="magazine"?1.32:i.failure==="drive"?1.1:.91;for(let x=0;x<ms;x++){let _=x>>2,f=x%4,d=L0(i.failure,_,f,n,s),v=r.get(d);v||(v={id:d,min:Qt(1,1,1),max:Qt(-1,-1,-1),center:Qt(),offset:Qt(),q:new dt,fall:o&&_===1},r.set(d,v));let S=t.width,M=i.f.family?S*2.7:S*2.05;v.min.min(Qt(l[_],f===3?t.top:-.061,f===1?-M:f===2?S:-S)),v.max.max(Qt(l[_+1],f===3?.136:t.top,f===1?-S:f===2?M:S)),a.push(v)}let m=[...r.values()];for(let x of m){let _=Qt().subVectors(x.max,x.min);x.center.lerpVectors(x.min,x.max,.5),x.radius=.5*_.length(),x.half=_.x*.5,x.wide=_.z*.5,x.high=_.y*.5;let f=Math.max(.15,_.x*.78+_.z*.95+_.y*.42),d=Qt().subVectors(x.center,p);d.y*=2.6,d.z*=1.53,d.add(Qt(e.range(-.085,.085),e.range(-.096,.096),e.range(-.057,.057))).normalize(),x.drift=d.multiplyScalar(u*e.range(.035,.073)/f),x.axis=Qt(e()-.5,e()-.5,e()-.5).normalize(),x.spin=e.range(.066,.163)/f,x.start=.064+x.center.distanceTo(p)*.24+e.range(.024,.121),i.failure==="magazine"&&(x.start+=Math.max(0,.23-x.center.x)*.58),x.duration=e.range(1.05,1.8),x.jet=Qt(e()-.5,e()-.5,e()-.5).normalize(),x.after=x.start+e.range(.35,1.89),x.impulse=x.fall||e()<.32?0:u*e.range(.011,.038)/f,x.twist=new dt,x.fire=x.center.clone().addScaledVector(x.jet,-Math.min(.068,x.radius*.41)),x.field=c,x.warped=o,x.dead=!1}i.breakup={parts:m,cells:a,core:o,source:p,energy:u}}var co=Qt();function kl(i,e){for(let t of i.breakup.parts){let n=Math.max(0,e-t.start),s=1-Math.exp(-n*14),r=s*.86+.69*Math.log1p(n*1.93)+n*.053,a=Math.max(0,e-t.after),o=t.impulse*(1-Math.exp(-a*8)+a*.079);if(t.q.setFromAxisAngle(t.axis,t.spin*(s*.78+Math.log1p(n*2.83)+n*.21)),o&&t.q.multiply(t.twist.setFromAxisAngle(t.jet,o*3.1)),co.copy(t.center).addScaledVector(t.drift,r).addScaledVector(t.jet,o),t.warped)if(t.fall){let l=Bl(n,.38,t.duration);co.lerp(t.field,l),t.dead=l>=1}else{let l=Bl(n,.34,1.7)*(1-Bl(n,2.52,4.95));co.lerp(t.field,l*.22)}t.offset.copy(t.center).applyQuaternion(t.q).negate().add(co)}}function su(i,e){let{cuts:t,width:n,top:s,slope:r}=ho(i.f,i.rank),a=0;for(;a<4&&e.x+r*e.y-.14*e.z>t[a];)a++;return i.breakup.cells[a*4+(e.z<-n?1:e.z>n?2:e.y>s?3:0)]}var he=(i,e,t)=>new Q(i,e,t),{clamp:ct,lerp:a1,smoothstep:gt}=nr,ri=Math.PI*2,ru=[1.73,27,56,112,208];function D0(i){let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return e>>>0}function bt(i){let e=D0(i),t=()=>{let n=e+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return t.pick=n=>n[Math.floor(t()*n.length)],t.range=(n,s)=>n+(s-n)*t(),t}var N0=["Vesper","Arcadia","Kepler","Thalos","Sable","Tycho","Eidolon","Orion","Helion","Nereid","Kestrel","Aster","Oberon","Lysara","Varuna","Io","Rhea","Dione","Cygnus","Sirius","Selene","Altair","Lyra","Aurelia","Caelum","Bellatrix"],U0=["Alcyone","Antares","Carina","Eos","Hadar","Hesperus","Sadr","Mirach","Nashira","Calypso","Castor","Pollux","Draco","Bellona","Carme","Elara","Cressida","Nysa","Hydrus","Zosma","Ishtar","Galatea","Tethys","Ariel","Umbriel","Rigel","Praxis","Talitha","Alcor","Athena","Canopus","Rigelus","Atlas","Acheron","Miranda","Charon","Artemis","Mizar","Triton","Halcyon","Achernar","Metis","Nix","Deneb","Cetus","Maia","Eris","Ioannes","Proteus","Hyperion","Ceres","Fornax","Perseus","Andromeda"],F0=["Reach","Rift","Prime","Gate","Expanse","Drift","Minor","Strait","Pass","Veil","Belt","IX","Rise","IV","Deep","Terminus"],au=["Valkyr","Aquila","Solis","Lyrian","Orion","Argent","Cygnus","Axiom","Corvus","Altair","Pavo","Atlas","Nadir","Oryn","Hydra","Hyperion","Vega","Nova","Arcturus","Vesta"],O0=["#86c6f4","#85b6ff","#80d7e5","#85ceee","#93afff"],B0=["#ff9b60","#ed805d","#ffb46f","#ff7654","#f0844f"];function Hl(){return Array.from(crypto.getRandomValues(new Uint8Array(4)),i=>i.toString(16).padStart(2,"0")).join("")}var fn=172,uo=157,ou=12.4,oi=.72;function or(i,e){return e>i.depart?ct((e-i.depart)/oi,0,1)**3*2400:-(ct((i.arrive-e)/oi,0,1)**3)*(1150+i.length*2)}function cu(i){let e=bt(i),t=bt(i+"/layout"),n=bt(i+"/names"),s=e.pick(N0),r=(n()<.34?s:n.pick(U0))+" "+e.pick(F0),a=e.pick(au),o=e()<.5?0:1,l=e()<.5?1:0,c=[0,1].map(x=>({side:x,sign:1-x*2,name:x?e.pick(au.filter(_=>_!==a)):a,light:e.pick(x?B0:O0),family:l^x,sweep:e.range(.65,1.3),arm:e.range(.82,1.14),fin:e.range(.85,1.35),ships:[],wings:[],squadrons:[]})),h={seed:i,name:r,fleets:c,winner:o,ships:[],fighters:[],kills:[],r:bt(i+"/sky")},p=0;for(let x of c){let _=x.sign,f=(S,M,w,b,g)=>{let y=ru[S]*t.range(.9,1.1),R={id:p++,f:x,rank:S,origin:he(M*_,w,b*_),length:y,die:g,phase:t()*ri,yaw:t.range(.09,.49),pos:he(),rot:new dt,vel:he(),spin:t.range(.6,1.4)};return x.ships.push(R),h.ships.push(R),g<fn&&h.kills.push(R),R},d=o===x.side,v=f(4,-181,x.side?21:-12,86,d?1/0:uo);v.yaw=.32,v.length=208,f(3,-255,57,-123,d?1/0:137),f(3,-187,-59,-69,d?118:107),f(3,-325,t.range(-64,-14),127,d?1/0:144);for(let S=0;S<7;S++){let M=S/7*ri+.6*x.side;f(2,-t.range(155,345),Math.sin(M)*98+t.range(-12,12),Math.cos(M)*241,d&&S%3===0?1/0:27+14*S+t.range(0,12))}for(let S=0;S<14;S++){let M=S%2;f(1,-t.range(112,357),t.range(-105,99),-255+Math.floor(S/2)*87+M*42,d&&S%5===0?1/0:t.range(21,146))}for(let S=0;S<25;S++){let M={f:x,index:S,phase:t()*ri,speed:t.range(.086,.172),high:t.range(24,92),range:t.range(72,235),y:t.range(-65,67),z:t.range(-204,204),bank:t.range(0,ri),x:t.range(-97,95),cross:t.range(25,92),members:[]};for(let w=0;w<8;w++){let b=(w%2?1:-1)*Math.ceil(w/2),g={id:p++,f:x,row:M,k:w,wing:b,rank:0,pos:he(),rot:new dt,vel:he(),phase:t()*ri,length:ru[0]*t.range(.84,1.21),die:d&&t()<.48?1/0:t.range(12,154)};x.wings.push(g),M.members.push(g),h.fighters.push(g)}x.squadrons.push(M)}Object.assign(x.squadrons[0],{x:-34,y:18,z:159,high:19,phase:-.96,bank:.97,speed:.174,range:155,cross:58})}let u=bt(i+"/arrival");for(let x of c){for(let[_,f]of x.ships.entries()){let d=_===0?0:1+Math.floor((_-1)/5);f.arrive=(x.side?6.75:1.55)+(d?d*.65+u.range(-.19,.25):0)}for(let _ of x.squadrons){_.launch=10.6+_.index*3.5+u.range(0,1.1),_.home=x.ships[_.index%4],_.side=_.index%2?1:-1;for(let f of _.members)f.arrive=_.launch+f.k*.17,f.die!==1/0&&(f.die=Math.max(f.die,f.arrive+u.range(14,32)))}}let m=bt(i+"/departure");for(let x of[...h.ships,...h.fighters])x.depart=x.die<fn?1/0:x.rank===4?168.1:x.rank?m.range(165.1,167.9):m.range(164.1,166.4);return z0(h.ships),h.kills.sort((x,_)=>x.die-_.die),H0(h),k0(h),h.events=V0(h),W0(h),G0(h),h}var Wl=new vn(0,0,0,"YXZ");function Pn(i,e,t=i.pos){let{f:n,phase:s,origin:r,rank:a,yaw:o}=i,l=n.sign,c=[0,1.03,.82,.58,.47][a],h=s+e*.038;return t.copy(r),t.x+=l*(e*c+Math.sin(h)*5),t.z-=l*(e*c*Math.sin(o)+8*Math.cos(h)),t.y+=Math.sin(h*1.14)*6,t===i.pos&&(i.rot.setFromEuler(Wl.set(.035*Math.cos(h),o+(l<0?Math.PI:0)+.1*Math.sin(h),.045*Math.sin(h*1.14))),i.vel.set(l*(c+.19*Math.cos(h)),.26*Math.cos(h*1.14),l*(.304*Math.sin(h)-c*Math.sin(o)))),t}function z0(i){let e=[...i].sort((r,a)=>a.length-r.length),t=he(),n=[],s=e.map(r=>{let a=[];for(let o=0;o<=Math.ceil(Math.min(fn,r.die)/3);o++)Pn(r,Math.min(o*3,r.die)),t.set(1,0,0).applyQuaternion(r.rot),a.push({x:r.pos.x,z:r.pos.z,y:r.pos.y,c:t.x,s:t.z});return a});for(let r=0;r<e.length;r++){let a=e[r],o=.56*a.length,l=(a.f.family?.35:.205)*a.length;n.length=0;for(let u=0;u<r;u++){let m=e[u],x=.56*m.length,_=(m.f.family?.35:.205)*m.length,f=.113*(a.length+m.length)+1.5,d=1/0,v=-1/0;for(let S=0;S<Math.min(s[r].length,s[u].length);S++){let M=s[r][S],w=s[u][S],b=w.x-M.x,g=w.z-M.z,y=Math.abs(M.c*w.c+M.s*w.s),R=Math.abs(M.c*w.s-M.s*w.c);Math.abs(b*M.c+g*M.s)>o+x*y+_*R+3||Math.abs(g*M.c-b*M.s)>l+_*y+x*R+3||Math.abs(b*w.c+g*w.s)>x+o*y+l*R+3||Math.abs(g*w.c-b*w.s)>_+l*y+o*R+3||(d=Math.min(d,w.y-M.y-f),v=Math.max(v,w.y-M.y+f))}d<v&&n.push([d,v])}let c=0,h=0;n.sort((u,m)=>u[0]-m[0]);for(let[u,m]of n)c>u&&c<m&&(c=m);n.sort((u,m)=>m[1]-u[1]);for(let[u,m]of n)h<m&&h>u&&(h=u);let p=c<-h?c:h;a.origin.y+=p;for(let u of s[r])u.y+=p}}var Vl=he(),Gl=he();function hu(i,e,t=i.pos){let{f:n,phase:s,row:r,wing:a}=i,o=n.sign,l=r.phase+e*r.speed-Math.abs(a)*.055,c=l*1.59+r.bank,h=s+e*.46;t.set((r.x+Math.sin(l)*r.range+Math.sin(h)*2.6)*o,r.y+Math.cos(c)*r.high+a*1.85+1.6*Math.cos(h),(r.z+r.cross*Math.sin(l*2+r.bank)+a*6.2+Math.cos(h)*4)*o);let p=e-i.arrive;if(p<8){let u=r.home;St(u,-.06,.018,r.side*(u.f.family?.274:.18),Vl),Gl.set(1,.06,r.side*.42).applyQuaternion(u.rot),Vl.addScaledVector(Gl,Math.max(0,p)*21),t.lerp(Vl,1-gt(p,1,8))}if(t===i.pos){let u=i.vel.set(o*(Math.cos(l)*r.range*r.speed+1.196*Math.cos(h)),-Math.sin(c)*r.high*r.speed*1.59-.736*Math.sin(h),o*(r.cross*Math.cos(l*2+r.bank)*2*r.speed-1.84*Math.sin(h)));p<8&&u.lerp(Gl.multiplyScalar(21),1-gt(p,1,8)),i.rot.setFromEuler(Wl.set(.58*Math.sin(c)+.14*Math.sin(h),Math.atan2(-u.z,u.x),Math.atan2(u.y,Math.hypot(u.x,u.z))))}return t}var dn=6,Mn=he(),ai=he(),lu=he();function k0(i){let e=[],t=he(),n=he(),s=he(),r=he(),a=he();i.collisions=[];let o=fn*dn+2;for(let l of i.fighters)l.path=new Float32Array(o*3),l.first=Math.ceil(l.arrive*dn),l.avoid=0,l.last=0,l.dodge=0;for(let l of i.ships)l.axis=he();for(let l=0;l<o;l++){let c=l/dn;for(let h of i.ships)Pn(h,Math.min(c,h.die)),h.axis.set(1,0,0).applyQuaternion(h.rot),c>=h.die&&kl(h,c-h.die);e.length=0;for(let h of i.fighters){if(l<h.first||l>Math.ceil(h.die*dn))continue;hu(h,c,t),l===h.first&&t.toArray(h.path,l*3),Mn.fromArray(h.path,Math.max(l-1,h.first)*3),ai.copy(t),ai.y+=h.avoid,r.subVectors(ai,Mn).clampLength(0,10),h.avoid*=.93,h.dodge*=.75;let p=null;for(let u of i.ships){let m=u.length;if(t.distanceToSquared(u.pos)>(m*.84+36)**2||u===h.row.home&&c-h.arrive<1.6)continue;let _=Math.max(0,c-u.die)?u.breakup.parts:null;for(let f=0;f<(_?.length||1);f++){let d=_?.[f];if(d?.dead)continue;let v=d?d.half:.49;d?(a.set(1,0,0).applyQuaternion(d.q).applyQuaternion(u.rot),s.copy(d.center).applyQuaternion(d.q).add(d.offset).multiplyScalar(m).applyQuaternion(u.rot).add(u.pos)):(a.copy(u.axis),s.copy(u.pos)),n.subVectors(ai,s);let S=n.dot(a),M=(d?d.wide:u.f.family?.276:.18)*m+2,w=(d?d.high:.12)*m+2;if(Math.abs(S)>m*v+29)continue;n.addScaledVector(a,-ct(S,-m*v,m*v));let b=Math.hypot(n.x,n.z);if(b>M+24||Math.abs(n.y)>w+24)continue;let g=Math.sign(n.y)||1,y=Math.max(0,w+9-Math.abs(n.y))*(1-gt(b,M,M+24));if(h.avoid+=g*Math.min(4.4,y),b<M&&Math.abs(n.y)<w){let R=w-Math.abs(n.y);if(R>4.5&&Math.abs(r.y)>3.6&&c-h.arrive>3&&b<M*.77){p=u;break}h.avoid+=g*R}}if(p)break}t.y+=h.avoid;for(let u of e){if(u.die<=c||u.row===h.row)continue;let m=t.x-u.pos.x,x=t.y-u.pos.y,_=t.z-u.pos.z;if(m*m+x*x+_*_>289)continue;let f=3*Math.max(l-1,u.first);s.set(Mn.x-u.path[f],Mn.y-u.path[f+1],Mn.z-u.path[f+2]),n.set(m,x,_).sub(s);let d=n.lengthSq(),v=ct(-s.dot(n)/Math.max(1e-4,d),0,1),S=s.addScaledVector(n,v).length();if(S<1.32&&d>7&&c-h.arrive>1&&c-u.arrive>1){t.lerp(Mn,1-v),u.die=c,u.pos.copy(t),t.toArray(u.path,l*3),p=u;break}if(S<5){let M=(x<0?-1:1)*(5-S)*.65;h.avoid+=M,t.y+=M}}p&&(h.die=c,h.collision=!0,i.collisions.push({t:c,other:p,u:h,pos:t.clone(),velocity:r.clone().multiplyScalar(dn)})),h.pos.copy(t),t.toArray(h.path,l*3),e.push(h)}}}function Sn(i,e,t=i.pos){if(!i.path)return hu(i,e,t);let n=ct(e*dn,i.first,Math.ceil(i.die*dn)),s=Math.min(Math.floor(n),fn*dn),r=Math.max(i.first,s-1),a=Math.min(s+1,Math.ceil(i.die*dn));if(Mn.fromArray(i.path,s*3),ai.fromArray(i.path,a*3),t.lerpVectors(Mn,ai,n-s),t===i.pos){Mn.fromArray(i.path,r*3);let o=i.vel.subVectors(ai,Mn).multiplyScalar(dn/Math.max(1,a-r));if(a>s){let l=Math.min(a+1,Math.ceil(i.die*dn),fn*dn+1);Mn.fromArray(i.path,s*3),ai.fromArray(i.path,l*3),lu.subVectors(ai,Mn).multiplyScalar(dn/(l-s)),o.lerp(lu,n-s)}i.rot.setFromEuler(Wl.set(.53*Math.sin(i.row.bank+e*.29)+.15*Math.sin(i.phase+e*.46),Math.atan2(-o.z,o.x),Math.atan2(o.y,Math.hypot(o.x,o.z))))}return t}function uu(i,e){for(let t of i.ships)Pn(t,Math.min(e,t.die)),e>=t.die&&kl(t,e-t.die);for(let t of i.fighters)Sn(t,Math.min(e,t.die))}function V0(i){let e=bt(i.seed+"/guns"),t=[];for(let n of i.fleets){let s=i.fleets[1-n.side];for(let r of[...n.ships,...n.wings.filter(a=>a.k===0)]){let a=r.rank>0,o=Math.max(ou,r.arrive+4)+(r.rank===4?n.side*1.52:e()*9.7);for(;o<Math.min(r.die,uo);){let l=e(),c=a?o===ou?n.family?"lance":"rail":n.family?l<.22?"ion":l<.4?"lance":l<.49?"missile":"plasma":l<.19?"missile":l<.38?"flak":l<.6?"rail":"cannon":"bolt",h=c==="lance"?.82:c==="missile"?e.range(2.9,4.7):c==="rail"?.34:e.range(.65,1.17),p=c==="flak"?s.wings.filter(m=>m.arrive+3<o&&m.die>o+h):s.ships.filter(m=>m.die>o+h),u=e.pick(p);u&&o+h<r.die&&(a||e()<.51)&&t.push({t:o,end:o+h,gun:r,target:u,kind:c,side:e()<.5?-1:1,at:e.range(-.39,.38),bias:e.range(-1,1)}),o+=a?e.range(5.2,10)/(1+.16*r.rank):e.range(3.2,6.3)}}}for(let n of i.kills){let s=i.fleets[1-n.f.side].ships.find(r=>r.die>n.die);s&&t.push({t:n.die-(s.f.family?1.31:.56),end:n.die,gun:s,target:n,kind:s.f.family?"lance":"rail",side:1,at:0,bias:.1,kill:!0})}return t.filter(n=>n.kill||!t.some(s=>s.kill&&n.gun===s.gun&&n.end+.55>s.t&&n.t<s.end+.55)).sort((n,s)=>n.t-s.t)}function G0(i){let e=bt(i.seed+"/batteries"),t=i.fleets.find(h=>!h.family).ships[0],n=i.fleets[1-t.f.side].ships[0],s=i.events.filter(h=>h.kill||h.gun!==t||h.t<13.75||h.t>24),r=i.fleets[1-t.f.side].ships.filter(h=>h.rank>=2&&h.die>26).sort((h,p)=>p.origin.y-h.origin.y)[0];s.push({t:18.46,end:19.44,gun:t,target:r,kind:"cannon",at:.22,bias:.5,side:1,featured:!0},{t:20.81,end:24.77,gun:t,target:n,kind:"missile",at:-.14,bias:.4,side:-1});for(let h of[...s]){if(h.gun.rank<2||h.kill||!["plasma","cannon","rail"].includes(h.kind)||!h.featured&&e()>.72)continue;let p=h.gun.rank>=3?3:2;h.mount=0,h.broadside=!0;for(let u=1;u<p;u++){let m=u*(h.featured?.255:.148);if(h.end+m>=Math.min(h.gun.die,h.target.die))break;s.push({...h,mount:u,t:h.t+m,end:h.end+m,at:ct(h.at-u*.092,-.421,.424),bias:e.range(-1,1)})}}let a=he(),o=he(),l=he(),c=new Set(i.collisions.flatMap(h=>[h.u,h.other]));for(let h of i.fighters){if(!isFinite(h.die)||c.has(h))continue;let p=h.die-.59;Sn(h,h.die,a);let u=-1/0,m=null;for(let x of i.fleets[1-h.f.side].squadrons){let _=x.members[1+h.id%7];if(_.arrive+1>p||_.die<h.die)continue;Sn(_,p),l.subVectors(a,_.pos);let f=l.length();if(f<3||f>275)continue;let d=o.copy(_.vel).normalize().dot(l.normalize())-f*.0018;d>u&&(m=_,u=d)}m&&u>.06&&s.push({gun:m,target:h,kind:"bolt",t:p,end:h.die,at:0,bias:.1,side:1,intercept:!0})}i.events=s.sort((h,p)=>h.t-p.t)}function H0(i){let e=bt(i.seed+"/reactors");i.wells=[];for(let t of i.kills)t.failure=t.rank===4?"magazine":e.pick(["drive","magazine","fuel","core"]),(t.die===107||t.die===137)&&(t.failure="core"),iu(t,bt(i.seed+"/break/"+t.id)),t.failure==="core"&&t.rank>=3&&(Pn(t,t.die),i.wells.push({t:t.die+.6,p:St(t,-.19,0,0),radius:t.length*1.28,source:t}));i.torpedoTime=e.range(51,56)}function W0(i){let e=i.fleets.find(a=>a.family),t=e.ships[0],n=i.fleets[1-e.side].ships[0],s=i.torpedoTime;Pn(n,s);let r=St(n,.24,.14,.29);i.wells.push({t:s,p:r,radius:118,source:n,weapon:!0});for(let a of i.events)a.kill&&a.gun===t&&a.end>s-4&&a.t<s+1&&(a.gun=e.ships.find(o=>o!==t&&o.die>a.end));i.events=i.events.filter(a=>a.gun!==t||a.end<s-4||a.t>s+1),i.events.push({t:s-3,end:s,gun:t,target:n,kind:"gravity",side:1,at:.24,bias:.29,field:r}),i.events.sort((a,o)=>a.t-o.t),i.wells.sort((a,o)=>a.t-o.t)}function St(i,e,t,n,s=he()){return s.set(e,t,n).multiplyScalar(i.length).applyQuaternion(i.rot).add(i.pos)}function gs(i,e){let t=0,n=i.length;for(;t<n;){let s=t+n>>1;i[s].t<e?t=s+1:n=s}return t}var fo=`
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
`;function fu(){let i=new Uint8Array(131072),e=bt("dust");for(let n=0;n<i.length;n+=2)i[n]=e()*256;for(let n=0;n<256;n++)for(let s=0;s<256;s++)i[2*(256*n+s)+1]=i[2*((s+37)%256+256*((n+17)%256))];let t=new Rn(i,256,256,zn);return t.minFilter=t.magFilter=Pt,t.wrapS=t.wrapT=$n,t.needsUpdate=!0,t}var Xl=`varying vec2 vUv;
void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}`,X0=fo+`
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
}`,q0=fo+`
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
}`;function du(i,e,t,n){let s=new Lt(n,n/2,{depthBuffer:!1,wrapS:$n,minFilter:cn,generateMipmaps:!0}),r=new At(new In(2,2),new It({uniforms:e,vertexShader:Xl,fragmentShader:t,depthTest:!1}));r.frustumCulled=!1;let a=i.getRenderTarget(),o=i.xr.enabled;try{i.xr.enabled=!1,i.setRenderTarget(s),i.render(r,new ti)}finally{i.setRenderTarget(a),i.xr.enabled=o,r.material.dispose(),r.geometry.dispose()}return s}var Y0=`varying vec3 ray;
void main(){
  ray=position;
  vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);
  gl_Position=p.xyww;
}`,Z0=`
varying vec3 ray;
uniform sampler2D deepMap, globe;
uniform vec3 sun,planet,tint,surface,cloud,ringN,moon,moonB;
uniform float size, dustBands, spin,seed,moonSize,ringWidth,biome;
uniform mat3 tilt;
uniform bool screenOutput;
vec2 coord(vec3 d){return vec2(atan(d.x,-d.z)*.15915494,asin(clamp(d.y,-1.,1.))*.31830989)+.5;}
vec3 panorama(sampler2D map,vec2 uv){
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
  vec3 warm=vec3(1.,.62,.29);
  col+=warm*(.008/(.012+sd*sd*3.)+.23*exp(-sd*12.)+3.*exp(-sd*87.));
  col+=vec3(6.,4.7,3.7)*(1.-smoothstep(.013,.015,sd));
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
}`,J0=[[1194090,5515861,14126454,3772372,1458538,12048356],[1196892,2504049,7058125,4896465,1524564,15325624],[1980003,6894152,13533018,15042117,8337188,16765094],[2702696,2959456,8946391,8752632,2828124,13485307],[1256801,2510967,12088135,4367359,1522541,12641023]];function pu(i,e,t,n,s){let r=t.r,[a,o,l,c,h,p]=r.pick(J0).map(E=>new Ze(E)),u=r()<.43?1:0,m=he(r.range(.79,.88),r.range(.018,.19),r.range(-.59,-.41)).normalize(),x=he(r.range(.06,.34),r.range(.12,.34),-1).normalize(),_=r.range(-.41,.4),f=new Ke().setFromMatrix4(new ut().makeRotationZ(_)),d=he(Math.sin(_),Math.cos(_),r.range(.28,.65)).normalize(),v=r.range(.31,.445),S={randomMap:n,mist:a,dust:o,haze:l,tint:c,surface:h,cloud:p,planet:x,sun:m,tilt:f,ringN:d,angle:r.range(-.53,.61),offset:he(r()*91,r()*73,r()*63),size:v,bands:u,dustBands:r.range(.39,.91),spin:0,seed:r()*49,moonSize:r.range(.042,.078),screenOutput:!1,moon:he(.62,r.range(.13,.36),-.92).normalize(),moonB:he(-.35,.028,-.93).normalize(),ringWidth:r.range(1.21,2.38)},M=bt(t.seed+"/system"),w=S.biome=Math.floor(M()*5);w===1?(x.set(M.range(.11,.37),-.54,-1).normalize(),S.size=.61,S.dustBands=0,S.bands=0,S.moonSize*=.47,c.setHex(5683934),h.setHex(1524067),p.setHex(12445680),m.set(.64,.36,-.77).normalize()):w===2?(x.set(.22,.15,-1).normalize(),S.size=.357,S.dustBands=0,S.bands=0,a.setHex(6498595),l.setHex(15898964),c.setHex(14639141),h.setHex(1904657),p.setHex(5520178),m.set(.85,-.129,-.58).normalize(),S.moon.set(.82,.31,-.86).normalize()):w===3?(S.bands=1,S.size=.478,S.dustBands=.36,x.set(.76,.19,-1).normalize(),d.set(-.68,.64,.34).normalize(),m.set(.08,.14,-1).normalize(),S.moon.set(.28,-.04,-.83).normalize(),c.setHex(5427149),h.setHex(1201505),p.setHex(13691342),a.setHex(1459795),o.setHex(2385262),l.setHex(9025694)):w===4&&(x.set(.09,.086,-1).normalize(),S.size=.256,S.bands=1,S.dustBands=.91,d.set(.86,.43,.45).normalize(),S.moon.set(.76,.07,-.76).normalize(),m.set(.55,.38,-.88).normalize(),h.setHex(3297685),c.setHex(9159149),o.setHex(5582690),l.setHex(8816601)),w!==0&&(x.x+=M.range(-.126,.133),x.normalize(),S.size*=M.range(.86,1.17),m.y+=M.range(-.14,.073),m.normalize());let b=Object.fromEntries(Object.entries(S).map(([E,N])=>[E,{value:N}])),g=du(e,b,X0,s?2048:4096),y=du(e,b,q0,s?1024:2048);b.deepMap={value:g.texture},b.globe={value:y.texture};let R=new At(new xi(2,2,2),new It({uniforms:b,vertexShader:Y0,fragmentShader:Z0,side:kt,depthWrite:!1,depthTest:!1}));return R.frustumCulled=!1,R.renderOrder=-9999,i.add(R),t.sun=m,{update(E,N){b.spin.value=E*12e-5,b.screenOutput.value=N},dispose(){i.remove(R),R.geometry.dispose(),R.material.dispose(),g.dispose(),y.dispose()}}}var Vt=5988968,xs=8488325,K0=10987682,Ut=3159612,Gn=1382686,_s=527376,bi=10123342,$0=7487539,mu=11507330,ql=new Map,Q0=i=>i.isColor?i:(ql.has(i)||ql.set(i,new Ze(i)),ql.get(i)),lr=class{p=[];n=[];c=[];zone=[];nozzle=[];engines=[];mounts=[];solids=[];constructor(e){this.layout=e}poly(e,t,n=0,s=!1){let r=Q0(t),a=e[0],o=he(),l=he();for(let c=2;c<e.length;c++){let h=e[c-1],p=e[c];if(o.subVectors(h,a).cross(l.subVectors(p,a)),!(o.lengthSq()<1e-22)){o.normalize();for(let u of[a,h,p]){this.zone.push(n+(s?32:0)),this.p.push(u.x,u.y,u.z),this.n.push(o.x,o.y,o.z),this.c.push(r.r,r.g,r.b);let m=this.port;m?this.nozzle.push((u.y-m.y)/m.r,(u.z-m.z)/m.r):this.nozzle.push(4,4)}}}}loft(e,t,n=.61,s=8){let r,a=[],o=new yn,l=this.p.length/3;for(let c=0;c<e.length;c++){let[h,p,u,m,x,_=0]=e[c],f=[],d=Math.cos(_),v=Math.sin(_);for(let S=0;S<s;S++){let M=(S+.5)*ri/s,w=Math.cos(M),b=Math.sin(M);s===8&&(w=Math.sign(w)*(Math.abs(w)>.6?1:n),b=Math.sign(b)*(Math.abs(b)>.6?1:n)),s===4&&(w=Math.sign(w),b=Math.sign(b)),w*=m*.5,b*=x*.5,f.push(he(h,p+w*d-b*v,u+b*d+w*v))}for(let S of f)o.expandByPoint(S);if(!r)a.push([...f].reverse());else for(let S=0;S<s;S++){let M=(S+1)%s;a.push([r[S],r[M],f[M],f[S]])}c===e.length-1&&a.push(f),r=f}if(this.layout)nu(this,a,t,e);else for(let c of a)this.poly(c,t);this.solids.push({box:o,start:l,end:this.p.length/3})}box(e,t,n,s,r,a,o,l=0){this.loft([[e-s*.5,t,n,r,a],[e+s*.5,t,n,r,a]],o,l,l?8:4)}tube(e,t,n,s,r,a,o=10){this.loft([[e-s*.5,t,n,r,r],[e+s*.5,t,n,r,r]],a,0,o)}engine(e,t,n,s,r,a=!1){let o=a?18:16,l=(c,h,p,u)=>this.tube(e+s*c,t,n,s*h,s*p,u,o);this.loft([[e,t,n,s,s],[e+.54*s,t,n,s*.87,s*.87],[e+1.6*s,t,n,s*1.14,s*1.14]],Ut,0,o);for(let c=0;c<4;c++)l(.13+.22*c,.071,1.022-c*.016,c%2?Vt:Gn);l(0,.086,1.052,a?bi:xs),l(-.032,.053,.91,_s),this.port={y:t,z:n,r:.384*s},l(-.053,.035,.768,r.clone().multiplyScalar(1.33)),this.port=null,this.engines.push({x:e-.08*s,y:t,z:n,size:s})}finish(){let e=new an;for(let[t,n]of[["position",this.p],["normal",this.n],["color",this.c]])e.setAttribute(t,new wt(n,3));return e.setAttribute("nozzle",new wt(this.nozzle,2)),e.setAttribute("zone",new wt(this.zone,1)),{geo:e,engines:this.engines,mounts:this.mounts,solids:this.solids}}};function j0(i,e,t,n){let s=i.box.bind(i),r=i.loft.bind(i),a=[0,.072,.088,.117,.127][t]*e.arm,o=[0,.052,.061,.084,.069][t],l=e.color.clone().lerp(new Ze(1,.92,.79),.64).multiplyScalar(2.6),c=n.pick([xs,Vt,6910071,7566186]),h=n.pick([$0,bi,6046261]),p=t===3?.79:t===4?.58:.38,u=d=>o*(1-ct((d-.09)*1.3,0,.54)),m=d=>a*(1-ct((d+.08)*1.78,0,1)*(1-p));r([[-.458,0,0,o*1.32,a*1.2],[-.3,0,0,o*1.41,a*1.69],[.06,0,0,o*1.36,a*1.52],[.408,.001,0,o*.74,a*p*1.6],[.51,.005,0,o*.58,a*p*1.2]],Ut,.48),s(-.04,-o*.26,0,.9,o*.68,a*1.34,Gn,.71);for(let d=0;d<8;d++){let v=-.427+d*.112,S=v+.105,M=d===3&&t!==4?h:n.pick([c,c,Vt,xs]),w=(b,g)=>[b,-.002,0,u(b)*1.68*g,m(b)*1.81*g];r([w(v,.92),w(v+.007,1),w(S-.008,1),w(S,.896)],M,.63);for(let b of[-1,1]){let g=m(v)*.67*b;s(v+.048,u(v)*.666,g,.061,.014,.015,Ut);for(let y=0;y<4;y++)s(v+.024+y*.015,u(v)*.745,g,.008,.012,.014,y===1?Vt:Gn)}}for(let d of[-1,1]){for(let S=0;S<14;S++){let M=-.396+S*.054,w=m(M)*d;if(s(M,-.004,w*.89,.052,o*.32,.017,_s),s(M,.008,w*.946,.051,.003,.012,Vt),S%3!==0&&s(M+.006,7e-4,w*.98,.026,.0018,.003,l),t>=2)for(let b=0;b<4;b++){let g=M-.021+b*.014;s(g,-.003,w*.99,.003,o*.24,.004,b%2?Vt:Ut)}}let v=a*d;r([[-.436,0,v*.95,.086,.073],[-.38,.004,v*.93,.113,.11],[-.21,.007,v*.98,.128,.116],[-.072,0,v*.85,.083,.073]],c,.54);for(let S=0;S<5;S++)s(-.393+S*.04,.009,v,.016,.105,.112,S===3?h:Ut,.64);for(let S=0;S<4;S++)s(-.282+S*.015,.069,v,.009,.006,.062,Gn);if(i.engine(-.495,0,v*.98,t===1?.051:.064,e.color),t>=2&&i.engine(-.49,-o*.41,v*.39,.04,e.color),t===4){for(let S of[-1,1])r([[-.18,S*.035,.128*d,.031,.083],[.025,S*.037,.134*d,.032,.089],[.31,S*.027,.098*d,.03,.063],[.417,S*.014,.067*d,.023,.057]],c,.77);r([[-.15,0,d*.118,.05,.058],[.31,0,d*.092,.04,.034]],_s,.74);for(let S=0;S<11;S++){let M=-.145+S*.041,w=d*(.157-Math.max(0,M)*.1);s(M,0,w,.006,.081,.017,Vt),s(M+.015,.016,w,.012,.0017,.003,S%3?l:h),s(M+.014,-.017,w,.018,.002,.003,Ut)}s(.019,.053,v,.19,.012,.031,Ut)}else if(t===3){r([[-.15,0,d*.121,.093,.069],[.04,0,d*.134,.124,.086],[.26,0,d*.11,.089,.073],[.408,.005,d*.062,.03,.047]],Vt,.46);for(let S=0;S<5;S++)s(-.064+S*.061,.006,d*.142,.052,.104,.087,S===3?h:c,.53);s(.388,0,.062*d,.174,.091,.058,c,.47),s(.466,0,.062*d,.023,.094,.061,Ut,.47)}else t===2?(r([[-.17,-.014,d*.086,.073,.064],[.16,-.024,d*.084,.05,.056],[.31,-.019,d*.052,.024,.026]],Vt,.63),s(.034,-.025,d*.091,.052,.054,.062,h,.59)):r([[.136,0,d*.038,.055,.036],[.51,.006,d*.045,.027,.02]],Vt,.46)}i.engine(-.508,.009,0,t>2?.078:.058,e.color);let x=t===4?-.154:-.21,_=t===4?-.042:0;for(let d=0;d<5;d++){let v=x-d*.009,S=.018*d;s(v,o*.76+S,_,.216-d*.034,.024,.09-d*.011,d===3?Gn:d===4?K0:c,.72),d===3&&s(v+.001,o*.76+S,_,.116,.0026,.061,l,.8)}for(let d=0;d<(t>=3?7:3);d++){let v=x-.046+n.range(-.034,.022),S=_+n.range(-.018,.018),M=n.range(.015,.074);s(v,o*.77+.063+M/2,S,.0023,M,.0017,Ut),s(v,o*.77+.061+M,S,.003,.0016,.009,Vt)}let f=t===1?23:t===2?54:t===3?122:204;for(let d=0;d<f;d++){let v=n.range(-.42,.373),S=n.range(-.57,.57)*m(v),M=u(v)*.79,w=n.range(.006,.061),b=n.range(.006,.019),g=n.range(.006,.021);s(v,M,S,w,g,b,n.pick([Gn,Ut,Vt,c])),d%3===0&&s(v,M+g*.5,S,w*.79,.0035,b*.46,d%6?xs:_s),d%5===0&&s(v,-M,S,w,.016,b,Vt)}for(let d of[1,-1]){let v=t===4?.135:t===3?.128:.103,S=t===3?.107:t===4?.098:.085;for(let w of[1,-1]){let b=v*w;s(.017,d*(S-.055),b*.72,.087,.031,v*.95,Ut,.6),s(.017,d*(S-.045),b,.077,.055,.07,c,.47),s(.017,d*(S-.023),b,.067,.012,.063,Gn,.39),i.mounts.push([.017,d*S,b])}let M=u(.29)*.96+.031;s(.283,d*(M-.042),0,.113,.052,.082,Ut,.48),s(.283,d*(M-.026),0,.079,.019,.071,c,.55),i.mounts.push([.283,d*M,0])}}function ex(i,e,t,n){let s=i.loft.bind(i),r=n.pick([8742992,6705476,6444107,7493965]),a=n.pick([11179904,9864825,11116944]),o=3418920,l=1644827,c=[0,.136,.208,.266,.303][t]*e.arm,h=t===3?.081:t===1?.046:.062,p=e.fin,u=e.color.clone().multiplyScalar(2.79),m=_=>.014-.028*Math.cos(5*_),x=(_,f)=>[_,m(_),0,f*h*1.54,f*h*1.17];s([x(-.445,.1),x(-.35,.76),x(-.21,1.09),x(-.08,1.12),x(.09,.76),x(.28,.54),x(.42,.01)],l,.49,12);for(let _=0;_<18;_++){let f=-.362+_*.038,d=1.21-.9*Math.abs(f+.118)*1.64;s([x(f,d*.91),x(f+.008,d),x(f+.02,d*.95)],_%5===0?bi:r,.52,10)}for(let _ of[-1,1]){let f=n.range(.98,1.02),d=t===4?.514:t===3?.397:.48,v=(b,g=1,y=0)=>{let R=-.49+(d+.49)*b,E=Math.sin(Math.PI*b)**.76,N=.08+(t===1?.74:.81)*Math.sin(Math.PI*(.1+.83*b))**1.21,B=_*(c*N*(1.17-.66*b)+.014),z=h*(-.34+Math.sin(5.57*b)*.55)*p+y,L=h*(.085+E*(1.35-.46*b))*g;return[R,z,B*f,L,L*(1.36+.7*E)*e.sweep,_*(.42+.45*Math.sin(5*b))]},S=(b,g,y,R,E,N=0)=>{let B=[];for(let z=0;z<=R;z++)B.push(v(b+(g-b)*z/R,y*(z===0||z===R?.93:1),N));s(B,E,.47,10)};S(0,1,.78,24,o);let M=t===1?5:t===2?7:10;for(let b=0;b<M;b++)if(S(b/M+.002,(b+1)/M-.004,1.06,4,b%4===0?r:a),S(b/M+.004,b/M+.012,1.09,2,b%3===1?bi:o),b>0&&b<M-1){let g=v((b+.15)/M);for(let y=0;y<3;y++){let R=v((b+.14+.12*y)/M,.067,g[3]*.4),E=v((b+.22+.12*y)/M,.035,g[3]*.46);R[2]+=.34*g[4]*_,E[2]+=.34*g[4]*_,s([R,E],y===0&&b%3===0?u:l,.55,6)}}let w=v(.16);i.engine(w[0]-.035,w[1]-.016,w[2]*.86,t===1?.034:.044,e.color,!0);for(let b=0;b<(t===4?3:2);b++){let g=b*.106;s([[-.328+g,.001,_*.025,.055,.061],[-.288+g,.017,_*c*.39,.05,c*.72],[-.19+g,.01,_*c*.7,.041,c*.75],[-.128+g,.008,_*c*.73,.016,.04]],b?Ut:r,.52,10)}if(t>1&&(s([[-.193,-.014,_*.041,.057,.063],[-.042,.002,_*.075,.064,.061],[.08,.015,_*.072,.044,.042],[.267,.018,_*.055,.037,.026],[.526,.014,_*.036,.005,.006]],r,.47,10),s([[.073,.028,_*.071,.011,.021],[.277,.037,_*.056,.008,.014],[.49,.018,_*.04,.002,.003]],bi,.55,8)),t>=3){let b=(t===3?.154:.22)*p;for(let g=0;g<(t===3?2:3);g++){let y=-.362+.071*g,R=b*(1-g*.17),E=_*(.041+.014*g);s([[y-.028,R,E+.046*_,.005,.005],[y+.024,R*.77,E+.041*_,.061,.014],[y+.08,R*.45,E+.026*_,.09,.028],[y+.142,.019,E,.064,.051],[y+.21,.007,E,.016,.022]],g===1?o:a,.42,8),s([[y-.029,R,E+.047*_,.003,.003],[y+.022,R*.86,E+.042*_,.014,.017],[y+.123,.035,E,.022,.023]],r,.43,6)}}if(t>=2){let b=(g,y,R)=>{let E=v(g),N=E[5],B=y*E[3],z=R*E[4]*_;return E[1]+=B*Math.cos(N)-z*Math.sin(N),E[2]+=z*Math.cos(N)+B*Math.sin(N),E[3]=.0068,E[4]=.0048,E};for(let g=0;g<20;g++){let y=.18+g*.027,R=b(y,.23,.47),E=b(y+.026,.23,.47);s([R,E],l,.52,4);for(let N=0;N<3;N++){let B=b(y+N*.006+.003,.23,.489),z=b(y+N*.006+.006,.23,.489);B[3]=z[3]=.0016,s([B,z],(g+N)%4?u:bi,.58,4)}}for(let g=0;g<13;g++){let y=.22+g*.035,R=b(y,.495,.14),E=b(y+.023,.495,.14);R[4]=E[4]=.015,s([R,E],g%4?Ut:bi,.45,4)}}}i.engine(-.428,0,0,h*.88,e.color,!0);for(let _ of[1,-1]){for(let f of[1,-1]){let d=f*Math.max(.108,c*.73),v=h*1.41+.021;s([[-.074,-.005,d*.84,.055,.058],[-.011,_*(v*.39),d,.101,.082],[.057,_*(v*.47),d,.095,.064],[.149,-.033,d*.82,.023,.039]],r,.47,10),i.box(.019,_*(v-.03),d,.071,.036,.059,Ut,.49),i.mounts.push([.019,_*v,d])}s([[.186,.002,0,.026,.13],[.274,_*.016,0,.076,.124],[.34,.005,0,.024,.092]],o,.41,10),i.mounts.push([.268,_*.071,0])}}function tx(i,e,t){let n=i.loft.bind(i),s=e.family?mu:xs,r=t?4:8;n([[-.445,0,0,.112,.206],[-.155,.008,0,.16,.212],[.542,.014,0,.021,.032]],Vt,.52,r);for(let a of[-1,1])e.family?n([[-.426,.073,a*.418,.019,.012],[-.22,.025,a*.255,.067,.312],[.02,-.005,a*.146,.079,.261],[.29,-.006,a*.12,.028,.081],[.43,0,a*.102,.004,.013]],s,.48,r):(n([[-.364,.002,a*.237,.038,.403],[.196,.013,a*.105,.028,.067]],s,.57,4),n([[-.462,.116,a*.144,.174,.021],[-.088,.035,a*.095,.068,.04]],Vt,.54,4)),t||(n([[-.433,.013,a*.112,.114,.117],[.11,.018,a*.099,.066,.059]],Ut,.52),i.box(-.243,.014,a*.111,.23,.112,.125,s,.53),i.box(-.446,.013,a*.112,.016,.064,.077,e.color.clone().multiplyScalar(4),.49),i.tube(.157,-.012,a*.19,.28,.018,Gn,6),i.engines.push({x:-.45,y:.013,z:a*.112,size:.076}));t||n([[-.154,.071,0,.047,.089],[.025,.086,0,.115,.126],[.258,.037,0,.034,.054]],_s,.52)}function gu(i,e,t,n=!1){let s=new lr(t?ho(e,t):null),r=bt(i.seed+"/yard/"+e.side+"/"+t);return t?e.family?ex(s,e,t,r):j0(s,e,t,r):tx(s,e,n),s.finish()}function xu(i){let e=new lr(!1),t=new lr(!1),n=i.family?.079:.072,s=i.family?mu:Vt;function r(a,o,l,c){for(let h=0;h<20;h++){let p=(u,m)=>he(o*Math.cos(u*ri/20),a+m*l,o*Math.sin(u*ri/20));e.poly([p(h,0),p(h,1),p(h+1,1),p(h+1,0)],c),e.poly([he(0,a+l,0),p(h+1,1),p(h,1)],c)}}r(-.022,.031,.009,Ut),r(-.013,.028,.005,s),r(-.008,.026,.003,Gn),e.box(-.012,-.003,0,.025,.02,.048,s,.47);for(let a of[-1,1]){e.loft([[-.02,-.002,a*.022,.018,.009],[.002,0,a*.022,.031,.012],[.016,-.003,a*.022,.018,.009]],s,.6,8),e.box(-.014,.008,a*.019,.016,.004,.008,Ut);let o=a*.0097;t.tube(.012,0,o,.036,.014,Gn,10),t.tube(.026,0,o,.021,.015,i.family?bi:xs,10),t.tube((n+.032)/2,0,o,n-.032,.008,Ut,10),t.tube(n-.006,0,o,.012,.011,Vt,10),t.tube(n,0,o,.003,.008,_s,10)}return{...t.finish(),base:e.finish(),barrel:n}}function _u(){let e=new Uint8Array(4194304),t=bt("armour shop");function n(r,a,o,l,c,h,p){for(let u=0;u<l;u++)for(let m=0;m<o;m++){let x=4*((r+m&1023)+1024*(a+u&1023)),_=Math.min(m,o-m-1,u,l-u-1);e[x]=_===0?32:_===1?145:c,e[x+1]=_===0?39:_===1?Math.min(255,h+27):h,e[x+2]=p,e[x+3]=_===1?148:0}}for(let r=0;r<1024;){let a=Math.floor(t.range(17,70));for(let o=0;o<1024;){let l=Math.floor(t.range(37,194)),c=t.range(82,138),h=t.range(119,178);if(n(o,r,l,a,c,h,t.range(57,163)),l>75&&t()<.36&&n(o+6,r+5,Math.round(l*.34),a-10,81,h*.75,131),t()<.14)for(let p=0;p<8;p++)n(o+l-32+p*3,r+4,3,Math.floor(a*.55),130,58,98);if(t()<.76)for(let p of[4,l-6])for(let u of[4,a-6])n(o+p,r+u,2,2,34,41,98);o+=l}r+=a}for(let r=0;r<e.length;r+=4)e[r+1]=Math.min(255,Math.max(0,e[r+1]+t.range(-10,10))),e[r+3]=Math.min(255,e[r+3]+t()*42);let s=new Rn(e,1024,1024);return s.wrapS=s.wrapT=$n,s.generateMipmaps=!0,s.magFilter=Pt,s.minFilter=cn,s.anisotropy=4,s.needsUpdate=!0,s}function vu(i,e,t,n,s){let r=t===4?1536:t===3?1024:512,a=new os(-.6,.6,.6,-.6,.18,3.8);a.position.copy(s).applyAxisAngle(he(0,1,0),-(.3+n.side*Math.PI)).multiplyScalar(2),a.lookAt(0,0,0),a.updateMatrixWorld();let o=new ut().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),l=new Lt(r,r,{minFilter:Et,magFilter:Et,depthTexture:new on(r,r,$t)}),c=new gi({side:en,colorWrite:!1}),h=new At(e,c);h.frustumCulled=!1;let p=i.getRenderTarget(),u=i.xr.enabled;try{i.xr.enabled=!1,i.setRenderTarget(l),i.render(h,a)}finally{i.setRenderTarget(p),i.xr.enabled=u,c.dispose()}return{projection:o,target:l}}var nx=`
attribute float wreck,zone,rowId;
attribute vec2 nozzle;
varying vec2 vent;
attribute vec4 hitA,hitB;
uniform sampler2D pieces;
varying vec4 scarsA,scarsB;
varying vec3 fractured;
varying float internalFace,collapse;
vec3 rotateChunk(vec3 p,vec4 q){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
attribute float ion;
varying vec3 vNormal,vLocal,vColor2,vWorld,rawNormal;
varying float damage,blackout;
void main(){
  vent=nozzle;
  vLocal=position;vColor2=color;rawNormal=normal;
  vec3 p=position,n=normal;
  damage=wreck;blackout=ion;
  internalFace=step(31.5,zone);collapse=0.;
  scarsA=hitA;scarsB=hitB;
  if(wreck>0.){
    ivec2 tile=ivec2(int(mod(zone,32.))*2,int(rowId));
    vec4 quat=texelFetch(pieces,tile,0),shift=texelFetch(pieces,tile+ivec2(1,0),0);
    if(shift.w<0.){gl_Position=vec4(0.,0.,2.,1.);return;}
    // Thin plating buckles as the pressure front passes. The large
    // sections retain their mass, and exposed edges curl around the gap.
    float fold=smoothstep(.04,.31,wreck);
    vec3 sheet=vec3(sin(29.*p.z+46.*p.y),sin(32.*p.x+19.*p.z),cos(p.y*18.-p.x*41.));
    float strain=sin(10.*p.x-.65)*.012*fold;
    p.y+=strain;
    p+=sheet*(.0045+.006*internalFace)*fold;
    p=rotateChunk(p,quat)+shift.xyz;
    n=rotateChunk(n,quat);
    if(shift.w>0.)collapse=smoothstep(.6,1.44,wreck)*(1.-smoothstep(3.65,4.96,wreck));
  }else if(internalFace>.5){gl_Position=vec4(0.,0.,2.,1.);return;}
  fractured=p;
  vec4 world=instanceMatrix*vec4(p,1.);
  vNormal=normalize(mat3(instanceMatrix)*n);
  vWorld=world.xyz;
  gl_Position=projectionMatrix*viewMatrix*world;
}`,ix=`
varying vec2 vent;
varying vec4 scarsA,scarsB;
varying float internalFace,collapse;
varying vec3 fractured;
varying vec3 vNormal,vLocal,vColor2,vWorld,rawNormal;
varying float damage,blackout;
uniform vec3 key,sideColor,burstA,burstB;
uniform float wattA,wattB;
uniform bool screenOutput,small,shadowed;
uniform sampler2D atlas,depthMap;
uniform mat4 shadow;
float visibility(){
  vec3 p=(shadow*vec4(vLocal+rawNormal*.0017,1.)).xyz*.5+.5;
  float o=0.;
  vec2 du=1./vec2(textureSize(depthMap,0));
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
    float s=texture2D(depthMap,p.xy+vec2(float(x),float(y))*du).r;
    o+=step(p.z-.0005,s);
  }
  return .11+.89*o/9.;
}
vec3 fire(vec3 p,float w,vec3 n){
  vec3 dir=p-vWorld;
  return vec3(1.,.36,.1)*w*(.06+.94*max(dot(normalize(dir),n),0.))/(64.+dot(dir,dir));
}
vec3 wound(vec3 color,vec4 mark,vec4 plate){
  if(mark.w<0.)return color;
  float r=distance(mark.xyz,vLocal);
  float edge=r*(.87+.28*plate.g);
  float size=.028+mark.w*.008;
  float heat=exp(-abs(edge-size)*287.);
  color*=1.-.94*(1.-smoothstep(.007,size*2.35,edge));
  return color+vec3(2.7,.42,.049)*heat*mark.w*(.14+plate.r*2.3);
}
void main(){
  float wellDist=length(fractured-vec3(-.19,0.,0.))-.212*collapse;
  if(collapse>.0&&wellDist<0.)discard;
  vec3 n=normalize(vNormal);
  vec3 v=cameraPosition-vWorld;
  float dist=length(v);
  v/=dist;
  vec3 base=vColor2;
  float lamp=step(1.17,max(base.x,max(base.y,base.z)));
  vec3 color=base;
  if(vent.x<2.){
    float r=length(vent),phi=atan(vent.y,vent.x);
    float vane=.5+.5*cos(phi*30.+r*8.);
    float casing=smoothstep(.43,.64,r)*(.18+.82*smoothstep(.27,.38,vane));
    float glow=.09+1.36*exp(-abs(r-.53)*18.)+.57*exp(-r*r*7.);
    glow+=casing*(.82*exp(-abs(r-.74)*8.)+.22*exp(-abs(r-.92)*22.));
    float ready=(1.-smoothstep(.85,1.,r))*exp(-damage*5.);
    if(blackout>0.)ready*=.038;
    vec3 ionHue=sideColor.r>sideColor.b?vec3(1.,.165,.026):vec3(.023,.361,1.);
    color=vec3(.016,.023,.029)+vec3(.046,.052,.059)*casing;
    color+=ready*(ionHue*glow+vec3(.21,.42,.56)*exp(-r*r*18.)+vec3(.29,.34,.39)*exp(-abs(r-.49)*71.));
    lamp=1.;
  }else if(lamp<.5){
    vec3 absN=abs(rawNormal);
    vec2 uv=absN.x>max(absN.y,absN.z)?vLocal.zy:absN.y>absN.z?vLocal.xz:vLocal.xy;
    uv*=small?.61:3.47;
    vec4 plate=texture2D(atlas,uv);
    vec4 fine=texture2D(atlas,uv.yx*3.1);
    vec3 dp1=dFdx(vWorld),dp2=dFdy(vWorld);
    vec3 p1=cross(dp2,n),p2=cross(n,dp1);
    float det=dot(dp1,p1);
    float relief=plate.r+.3*fine.r;
    vec3 grad=dFdx(relief)*p1+dFdy(relief)*p2;
    n=normalize(n-sign(det)*grad*.046/max(.00004,abs(det)));
    float rim=pow(1.-clamp(dot(v,n),0.,1.),4.);
    float direct=shadowed?visibility():1.;
    if(damage>0.)direct=mix(direct,.87,min(1.,damage));
    float diff=max(0.,dot(n,key));
    vec3 halfV=normalize(v+key);
    float spec=pow(max(0.,dot(n,halfV)),mix(148.,19.,plate.b));
    float edge=max(0.,dot(n,normalize(vec3(-.57,.14,.77))));
    float detail=(plate.g*1.41+.12)*(.58+fine.g*.69);
    base*=detail;
    vec3 env=vec3(.041,.062,.092)+vec3(.092,.132,.18)*max(n.y,0.);
    env+=vec3(.052,.109,.161)*edge*edge;
    color=base*(env+vec3(1.,.825,.637)*diff*1.86*direct);
    color+=vec3(.94,.85,.7)*spec*(.39+.65*plate.a)*direct;
    color+=vec3(.073,.112,.166)*rim*(.25+diff)*(.36+.64*direct);
    color+=plate.a*plate.a*vec3(.09,.1,.11)*diff*direct;
    color+=(fire(burstA,wattA,n)+fire(burstB,wattB,n))*(base+.13);
    if(damage>0.){
      float burn=internalFace;
      float rack=vLocal.x+vLocal.y*.23-.14*vLocal.z;
      float tear=min(min(abs(rack+.3),abs(rack+.074)),min(abs(rack-.119),abs(rack-.306)));
      float fissure=exp(-tear*116.)*smoothstep(.06,.23,damage)*exp(-damage*.67);
      color+=vec3(2.25,.4,.037)*fissure*smoothstep(.28,.65,fine.g+plate.a*.44);
      color*=1.-.71*burn;
      float molten=pow(max(0.,fine.r*1.53-plate.g*.92),3.);
      molten*=smoothstep(.34,.72,plate.g)+.24;
      molten+=smoothstep(.64,.99,fine.a)*3.;
      color+=vec3(1.,.139,.008)*burn*(.036+exp(-damage*.139))*molten*2.24;
      color+=vec3(1.43,.34,.074)*collapse*exp(-abs(wellDist)*22.)*(plate.g+.31);
    }else if(shadowed){
      color=wound(wound(color,scarsA,plate),scarsB,fine);
    }
  }else{
    if(blackout>0.)color*=.014+.986*smoothstep(0.,.09,abs(vLocal.x+.5-blackout*.7)-.45);
    if(damage>0.)color*=exp(-damage*5.);
  }
  float fog=1.-exp(-dist*.00056);
  color=mix(color,vec3(.021,.035,.057),fog*(1.-lamp));
  if(screenOutput) color=pow(color/(1.+color),vec3(.455));
  gl_FragColor=vec4(color,1.);
}`;function yu(i,e,t,n){return new It({vertexShader:nx,fragmentShader:ix,vertexColors:!0,uniforms:{...i,small:{value:t},sideColor:{value:n},shadowed:{value:!!e},shadow:{value:e?.projection||new ut},depthMap:{value:e?.target.depthTexture||null}}})}var pn=new as,cr=he(),hr=he(),ur=he(),mo=he(),dr=he(),Ln=he(),vs=he(),sx=he(1,0,0),Au=he(.46,0,0),go=new dt;function mn(i,e,t){return t.copy(e).multiplyScalar(i.length).applyQuaternion(i.rot).add(i.pos)}function po(i,e){let t={...i,vel:he(),pos:he(),rot:new dt};return i.rank?Pn(t,e):Sn(t,e),t}function Mu(i,e,t,n,s){let r=i.model.geo.attributes.position;pn.origin.subVectors(e,i.pos).applyQuaternion(go.copy(i.rot).invert()).divideScalar(i.length);for(let a of[t,t*.46,-.17]){dr.set(a,i.f.family?-.003:.001,n*.019),pn.direction.subVectors(dr,pn.origin).normalize();let o=1/0;for(let l of i.model.solids)if(pn.intersectsBox(l.box))for(let c=l.start;c<l.end;c+=3){if(cr.fromBufferAttribute(r,c),hr.fromBufferAttribute(r,c+1),ur.fromBufferAttribute(r,c+2),!pn.intersectTriangle(cr,hr,ur,!1,mo))continue;let h=mo.distanceToSquared(pn.origin);h<o&&(o=h,s.local.copy(mo),Nn.getNormal(cr,hr,ur,s.normal),s.normal.dot(pn.direction)>0&&s.normal.negate())}if(isFinite(o))return}s.local.copy(dr),s.normal.copy(pn.direction).negate()}var rx=he(0,1,0),ax=he(1,0,0),ox=he(0,0,1),lx=new dt,cx=new dt,hx=new dt,li=he(),Su=he(),Yl=he(),bu=he(),Tu=new dt;function xo(i,e){let t=i.y<0?-1:1;return{yaw:Math.atan2(-t*e.z,e.x),pitch:Math.atan2(t*e.y,Math.hypot(e.x,e.z))}}function Eu(i,e,t,n,s,r){s.copy(i.rot),e.y<0&&s.multiply(lx.setFromAxisAngle(ax,Math.PI)),s.multiply(cx.setFromAxisAngle(rx,t)),r.copy(s).multiply(hx.setFromAxisAngle(ox,n))}function wu(i,e,t){let n=i.pivots[e],{yaw:s,pitch:r}=xo(n,t);if(Math.abs(s)>2.24||r<-.17||r>1.31)return!1;Su.set(-t.z,0,t.x).normalize();let a=i.geo.attributes.position;pn.direction.copy(t).normalize();for(let o of[-.01,0,.01]){pn.origin.copy(n).addScaledVector(Su,o);for(let l=0;l<i.pivots.length;l++){let c=i.pivots[l];if(l!==e&&pn.distanceSqToPoint(c)<(i.barrel+.019)**2)return!1}for(let l of i.solids)if(pn.intersectsBox(l.box)){for(let c=l.start;c<l.end;c+=3)if(cr.fromBufferAttribute(a,c),hr.fromBufferAttribute(a,c+1),ur.fromBufferAttribute(a,c+2),pn.intersectTriangle(cr,hr,ur,!1,mo))return!1}}return!0}function Cu(i){if(i.hit||i.blocked)return;for(let u of i.overlap||[])Cu(u);let e=po(i.gun,i.t),t=po(i.target,i.end),n=he(),s=he(),r=he(),a=he(),o=i.kind==="missile"||i.kind==="gravity",l=-1;i.gun.rank?Ln.copy(e.pos):mn(e,Au,Ln),i.kind==="flak"||i.intercept?(n.set(0,i.intercept?0:.35,0),s.set(0,1,0)):Mu(t,Ln,i.at,i.bias,{local:n,normal:s}),i.kind==="lance"?Mu(t,Ln,ct(i.at+i.side*.154,-.33,.33),i.bias,{local:a,normal:r}):(a.copy(n),r.copy(s));let c=i.field?.clone()||mn(t,a,he()),h;if(o)h=mn(e,he(.16,.045,i.side*(e.f.family?.279:.191)),he());else if(e.rank){let u=e.model;Tu.copy(e.rot).invert(),Yl.subVectors(c,e.pos).applyQuaternion(Tu).divideScalar(e.length);let m=[];for(let[x,_]of u.pivots.entries()){if(i.overlap.some(S=>S.hit?.mount===x))continue;li.subVectors(Yl,_).normalize();let{yaw:f,pitch:d}=xo(_,li),v=(i.mount===x%3?4:0)+d-Math.abs(f)*.24+_.z*li.z;m.push({i:x,priority:v})}m.sort((x,_)=>_.priority-x.priority);for(let{i:x}of m){let _=u.pivots[x];if(li.subVectors(Yl,_).normalize(),!!wu(u,x,li)){if(i.kind==="lance"){let f=!1;for(let d of[0,.5,1]){let v=i.t+(i.end-i.t)*d,S=po(i.gun,v),M=po(i.target,v);if(mn(M,vs.lerpVectors(n,a,d),bu),mn(S,_,Ln),li.subVectors(bu,Ln).applyQuaternion(go.copy(S.rot).invert()).normalize(),!wu(u,x,li)){f=!0;break}}if(f)continue}l=x;break}}if(l<0){i.blocked=!0;return}mn(e,u.pivots[l],Ln),h=Ln.clone().addScaledVector(vs.subVectors(c,Ln).normalize(),e.length*u.barrel)}else h=Ln.clone();let p=he();if(l>=0){let u=e.model.pivots[l],m=xo(u,vs.subVectors(c,Ln).applyQuaternion(go.copy(e.rot).invert()));Eu(e,u,m.yaw,m.pitch,Iu,_o),p.set(0,0,.0097*e.length).applyQuaternion(_o)}i.hit={local:n,normal:s,localB:a,normalB:r,end:c,launch:h,mount:l,twin:p}}function ux(i){let e=new Map;for(let t of i.events){if(!t.gun.rank)continue;let n=(e.get(t.gun)||[]).filter(s=>s.end+3.1>=t.t);t.overlap=n,e.set(t.gun,[...n,t])}i.reserved=!0}function Ru(i,e){i.reserved||ux(i);for(let t of i.ships)t.ion=0,t.orders.length=0,t.strikes.length=0,(t.wounds??=[]).length=0;for(let t=gs(i.events,e-24);t<i.events.length;t++){let n=i.events[t];if(n.t>e+1.6)break;n.end+18<e||n.gun.die<n.t||n.target.die<n.end||(n.hit||Cu(n),!n.blocked&&(n.gun.rank&&n.hit.mount>=0&&n.t-1.6<=e&&e<=n.end+1.48&&n.gun.orders.push(n),n.kind==="ion"&&e>=n.end&&e<n.end+3.1&&(n.target.ion=(e-n.end)*.77+.001),!n.field&&n.target.rank&&e>=n.end&&(e<n.end+7.5&&n.target.strikes.push(n),n.kind!=="ion"&&n.kind!=="bolt"&&(n.heat=Math.exp(-(e-n.end)*.137)*(1-gt(e-n.end,14,18)),n.target.wounds.unshift(n)))))}}function Zl(i,e,t){if(i.kind!=="lance")return t.copy(i.hit.end);let n=gt(e,i.t,i.end);return mn(i.target,vs.lerpVectors(i.hit.local,i.hit.localB,n),t)}var Iu=new dt,_o=new dt;function Jl(i,e,t,n,s,r=Iu){let a=i.model.pivots[e];mn(i,a,n);let o=i.orders.find(p=>p.hit.mount===e),l=-Math.sign(a.z*a.y)*.48,c=l,h=.105;if(o){Zl(o,t,dr),li.subVectors(dr,n).applyQuaternion(go.copy(i.rot).invert()).normalize();let p=xo(a,li),u=gt(t,o.t-1.57,o.t-.08)*(1-gt(t,o.end+.09,o.end+1.47));c+=(ct(p.yaw,-2.24,2.24)-l)*u,h+=(ct(p.pitch,-.17,1.31)-h)*u}if(Eu(i,a,c,h,r,s),o&&t>o.t&&o.kind!=="lance"){let p=t-o.t,u=.014*i.length*Math.min(1,p*38)*Math.exp(-p*6.2);n.addScaledVector(vs.copy(sx).applyQuaternion(s),-u)}}function Pu(i,e,t,n=0){let s=i.gun;return s.rank?(Jl(s,i.hit.mount,e,t,_o),t.add(vs.set(s.model.barrel,0,.0097*n).applyQuaternion(_o).multiplyScalar(s.length))):mn(s,Au,t)}function Lu(i,e,t){let n=[],s=[],r=new ut,a=he(),o=he(),l=new dt,c=he(),h=he(),p=new dt,u=new dt().setFromAxisAngle(he(1,0,0),Math.PI),m=new ei,x=new On,_=new ut;function f(y,R){return x.center.copy(y),x.radius=R,m.intersectsSphere(x)}let d=new Float32Array(e.ships.length*ms*8),v=new Rn(d,2*ms,e.ships.length,un,tn);e.ships.forEach((y,R)=>y.slot=R);let S=e.sun.clone().add(he(-.29,.87,.23)).normalize(),M={pieces:{value:v},key:{value:S},burstA:{value:he()},burstB:{value:he()},wattA:{value:0},wattB:{value:0},screenOutput:{value:!1},atlas:{value:_u()}};function w(y,R,E,N,B){let z={};for(let V of["wreck","ion","rowId","hitA","hitB"]){let H=V.startsWith("hit")?4:1,Y=new jn(new Float32Array(E*H),H);Y.setUsage(Bi),R.geo.setAttribute(V,Y),z[V]=Y}let L=yu(M,N,B,y.color),G=new Di(R.geo,L,E);return G.frustumCulled=!1,G.instanceMatrix.setUsage(Bi),i.add(G),{mesh:G,attrs:z,shadow:N,model:R}}for(let y of e.fleets){y.color=new Ze(y.light);let R=xu(y);s.push({...w(y,R,150,null,!0),race:w(y,R.base,150,null,!0),f:y});for(let E=-1;E<=4;E++){let N=Math.max(E,0),B=E===-1,z=N?y.ships.filter(V=>V.rank===N):y.wings,L=gu(e,y,N,B);L.pivots=L.mounts.map(V=>he(...V)),L.barrel=R.barrel;let G=N?vu(t,L.geo,N,y,S):null;if(!B)for(let V of z)V.model=L,V.engines=L.engines,V.orders=[],V.strikes=[];n.push({...w(y,L,z.length,G,!N),units:z,distant:B})}}function b(y,R,E,N,B){let z=y.mesh.count++;y.mesh.setMatrixAt(z,r.compose(E,N,a.setScalar(R.length))),y.attrs.wreck.setX(z,B),y.attrs.ion.setX(z,R.ion||0),y.attrs.rowId.setX(z,R.slot||0);for(let[L,G]of["hitA","hitB"].entries()){let V=B===0&&R.wounds?.[L];if(V){let{x:H,y:Y,z:D}=V.hit.localB;y.attrs[G].setXYZW(z,H,Y,D,V.heat)}else y.attrs[G].setXYZW(z,0,0,0,-1)}}function g(y){y.mesh.instanceMatrix.needsUpdate=!0;for(let R of Object.values(y.attrs))R.needsUpdate=!0}return{update(y,R,E,N,B,z){M.screenOutput.value=R,R||m.setFromProjectionMatrix(_.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse));for(let G of e.kills){if(y<=G.die)break;let{cells:V,core:H}=G.breakup;for(let Y=0;Y<ms;Y++){let D=V[Y],q=(G.slot*ms+Y)*8;D.q.toArray(d,q),D.offset.toArray(d,q+4),d[q+7]=D.dead?-1:H?1:0}}v.needsUpdate=!0;for(let[G,V]of["A","B"].entries())M["watt"+V].value=E[G]?.power||0,E[G]&&M["burst"+V].value.copy(E[G].p);let L=B/(z?29:15);for(let G of n){G.mesh.count=0;for(let V of G.units){let H=Math.max(0,y-V.die);if(!(y>V.depart+oi)){if(V.rank){if(y<V.arrive-oi)continue}else if(y<V.arrive||H>0||N.position.distanceToSquared(V.pos)>(V.length*L)**2!==G.distant)continue;o.copy(V.pos),(y<V.arrive||y>V.depart)&&o.add(c.set(or(V,y),0,0).applyQuaternion(V.rot)),!(!R&&H===0&&!f(o,V.length*.69))&&b(G,V,o,V.rot,H)}}g(G)}for(let G of s){G.mesh.count=G.race.mesh.count=0;for(let V of G.f.ships)if(!(y<V.arrive-oi||y>V.depart+oi))for(let H=0;H<V.model.pivots.length;H++){if(y>V.die){let Y=V.model.pivots[H],D=su(V,Y);if(D.dead)continue;o.copy(Y).applyQuaternion(D.q).add(D.offset).multiplyScalar(V.length).applyQuaternion(V.rot).add(V.pos),l.copy(V.rot).multiply(D.q),Y.y<0&&l.multiply(u),h.copy(o),p.copy(l)}else h.copy(V.model.pivots[H]).multiplyScalar(V.length).applyQuaternion(V.rot).add(V.pos),Jl(V,H,y,o,l,p);(y<V.arrive||y>V.depart)&&(c.set(or(V,y),0,0).applyQuaternion(V.rot),o.add(c),h.add(c)),!(!R&&!f(o,V.length*.137))&&(b(G.race,V,h,p,0),b(G,V,o,l,0))}g(G.race),g(G)}},dispose(){M.atlas.value.dispose(),v.dispose();for(let{mesh:y,shadow:R}of[...n,...s,...s.map(E=>E.race)])i.remove(y),y.geometry.dispose(),y.material.dispose(),y.dispose(),R?.target.dispose()}}}var vo=he(),dx=he(-.24,.963,.12).normalize(),fr=4.36;function yo(i){return gt(i,0,.84)*(1-gt(i,3.05,fr))}function Kl(i,e,t,n,s,r,a,o,l){let c=h=>a*(.25+2.6*Math.log1p(Math.max(0,h-n)*o*1.3));i.copy(s).addScaledVector(r,c(t));for(let h of e){if(t<h.t)break;if(n>h.t+1.12)continue;let p=Math.max(n,h.t);vo.subVectors(s,h.p).addScaledVector(r,c(p));let u=vo.length()/h.radius;if(u>=1)continue;let m=.62+u*1.73+.54*(l/6.29),x=ct((t-p)/m,0,1);if(x>=1)return!1;let _=x*x;return vo.applyAxisAngle(dx,(1.27+.32*l)*(x+_*.55)),i.copy(h.p).addScaledVector(vo,1-_),!0}return!0}var fx=`
attribute vec3 from,to,ink;
attribute vec2 props;
uniform float height;
varying vec3 vInk;
varying vec2 vShape;
varying float vTaper;
void main(){
  vec3 a=(viewMatrix*vec4(from,1.)).xyz,b=(viewMatrix*vec4(to,1.)).xyz;
  if(a.z>-.25 && b.z>-.25){gl_Position=vec4(0.,0.,2.,1.);return;}
  if(a.z>-.25) a=mix(a,b,(-.25-a.z)/(b.z-a.z));
  if(b.z>-.25) b=mix(b,a,(-.25-b.z)/(a.z-b.z));
  vec3 p=mix(a,b,uv.x);
  vec2 dir=normalize(b.xy*a.z-a.xy*b.z+vec2(.000001,0.));
  float pixel=-p.z*2./(height*projectionMatrix[1][1]);
  float w=max(props.x,pixel*1.35);
  p.xy+=vec2(-dir.y,dir.x)*(uv.y-.5)*w*2.;
  gl_Position=projectionMatrix*vec4(p,1.);
  vShape=uv;vTaper=props.y;
  vInk=ink*min(1.,.11+props.x/w);
}`,px=`
varying vec3 vInk;
varying vec2 vShape;
varying float vTaper;
void main(){
  float y=abs(2.*vShape.y-1.);
  float x=vShape.x;
  float fade=1.-vTaper*x;
  float line=exp(-y*y*18.)+.105*exp(-y*y*3.);
  gl_FragColor=vec4(vInk*line*fade,1.);
}`,Du=`
attribute vec3 center,ink;
attribute vec4 props;
varying vec2 point;
varying vec3 vInk;
varying vec3 kind;
uniform float height;
void main(){
  vec4 p=viewMatrix*vec4(center,1.);
  float s=props.x;
  float pixel=-p.z*2./(height*projectionMatrix[1][1]);
  float sz=max(s,pixel*2.);
  point=uv*2.-1.;vInk=ink*min(1.,s/sz);
  kind=props.yzw;
  p.xy+=point*sz;
  gl_Position=projectionMatrix*p;
}`,Nu=fo+`
varying vec2 point;
varying vec3 vInk,kind;
void main(){
  float d=length(point);
  if(d>1.)discard;
  float k=kind.x,life=kind.y;
  vec3 col;
  if(k>6.5){
    float air=noise3(vec3(point*3.1,kind.z+life));
    float speck=noise3(vec3(point*10.,kind.z+life*3.));
    float mist=(.48*air+.31*speck+.21*noise3(vec3(point*22.,kind.z)))-d*.74;
    gl_FragColor=vec4(vInk,smoothstep(-.16,.63,mist)*(1.-life)*(1.-smoothstep(.59,.98,d))*.67);
    return;
  }else if(k>5.5){
    float z=abs(point.y);
    float v=.019/(.018+z*13.)*exp(-abs(point.x)*3.1);
    col=vInk*(v+exp(-d*d*42.)*.52)*(1.-smoothstep(.76,1.,d));
  }else if(k>4.5){
    float f=noise3(vec3(point*5.,life*2.7+kind.z));
    float g=noise3(vec3(point*14.,life*1.1));
    float r=abs(d-.66+f*.115);
    col=vInk*(.41*exp(-r*22.)+.088*exp(-d*d*4.))*(f*g*4.);
  }else if(k<.5){
    float flare=exp(-d*d*72.)*1.8+.35*exp(-d*d*9.);
    col=vInk*(flare+.185*exp(-abs(point.y)*49.-abs(point.x)*3.3));
  } else if(k<1.5){
    vec3 q=vec3(point*3.1,kind.z+life*3.4);
    float h=noise3(q*1.21)*.49+noise3(q*3.07)*.27+noise3(q*6.3)*.17+noise3(q*12.)*.07;
    float f=max(0.,1.-d+(h-.55)*1.6-life*.63);
    col=vInk*vec3(3.9*f,2.1*f*f,.98*f*f*f)*(1.-smoothstep(.65,1.,d));
  } else if(k<2.5){
    float ring=abs(d-.78);
    col=vInk*(exp(-ring*77.)*.34+exp(-ring*14.)*.13)*(1.-smoothstep(.86,1.,d));
  } else if(k<3.5){
    vec3 p=vec3(point*5.,kind.z);
    float a=noise3(p)*.73+noise3(p*2.7)*.27;
    col=vInk*a*(1.-smoothstep(.03,.92,d));
  } else {
    float ring=abs(d-life*.82);
    vec2 g=point*15.;
    vec2 tri=abs(fract(vec2(g.x+g.y*.57,g.y*1.15))-.5);
    float grid=smoothstep(.43,.5,max(tri.x,tri.y));
    col=vInk*(exp(-ring*28.)*.54+.07*grid+.13)*(1.-smoothstep(.26,1.,d));
  }
  gl_FragColor=vec4(col,1.);
}`;function $l(i,e,t,n,s,r){let a=new qs,o=new In(1,1);a.index=o.index,a.setAttribute("position",o.attributes.position),a.setAttribute("uv",o.attributes.uv);let l={};for(let[p,u]of Object.entries(e)){let m=new jn(new Float32Array(r*u),u);m.setUsage(Bi),a.setAttribute(p,m),l[p]=m}let c=new It({vertexShader:t,fragmentShader:n,uniforms:s,transparent:!0,depthWrite:!1,blending:Zs,side:en,forceSinglePass:!0}),h=new At(a,c);return h.frustumCulled=!1,h.renderOrder=10,i.add(h),{fields:l,n:0,capacity:r,mesh:h,upload(){a.instanceCount=this.n;for(let p of Object.values(l))p.clearUpdateRanges(),p.addUpdateRange(0,this.n*p.itemSize),p.needsUpdate=!0},dispose(){i.remove(h),a.dispose(),c.dispose()}}}function Uu(i,e,t){let n={randomMap:{value:t},height:{value:800}},s=$l(i,{from:3,to:3,ink:3,props:2},fx,px,n,7400),r=$l(i,{center:3,ink:3,props:4},Du,Nu,n,5900),a=$l(i,{center:3,ink:3,props:4},Du,Nu,n,1600);a.mesh.material.blending=Si,a.mesh.renderOrder=9;function o(O,we,me,F,fe=1,ie=0){if(s.n>=s.capacity)return;let I=s.n++,K=s.fields;K.from.setXYZ(I,O.x,O.y,O.z),K.to.setXYZ(I,we.x,we.y,we.z),K.props.setXY(I,me,ie),K.ink.setXYZ(I,fe*F.r,fe*F.g,fe*F.b)}function l(O,we,me,F=1,fe=0,ie=0,I=0){let K=fe===7?a:r;if(K.n>=K.capacity||we<1e-4)return;let ce=K.n++,Re=K.fields;Re.center.setXYZ(ce,O.x,O.y,O.z),Re.props.setXYZW(ce,we,fe,ie,I),Re.ink.setXYZ(ce,F*me.r,F*me.g,F*me.b)}let c=new Ze(1,.94,.81),h=new Ze(1,.39,.066),p=new Ze(.86,.12,.02),u=new Ze(.16,.58,1),m=new Ze(.32,.33,.41),x=he(),_=he(),f=he(),d=he(),v=he(),S=he(),M=[{power:0,p:he()},{power:0,p:he()}];function w(O,we){let me=M[0].power<M[1].power?M[0]:M[1];we>me.power&&(me.power=we,me.p.copy(O))}let b=bt(e.seed+"/fragments"),g=Array.from({length:187},()=>{let O=b.range(.06,.68);return{dir:he(b()-.5,b()-.5,b()-.5).normalize().multiplyScalar(O),spin:b()*6,power:b.range(.45,1.52),delay:b.range(0,.64)}}),y=new Ze(.012,.017,.024),R=new Ze(1,.21,.023),E=new Di(new Hs(1,0),new It({vertexShader:`varying vec3 n;
    void main(){n=normalize(mat3(instanceMatrix)*normal);
      gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:"varying vec3 n;void main(){gl_FragColor=vec4(vec3(.016,.022,.031)+vec3(.18,.15,.116)*max(0.,dot(n,vec3(.51,.68,-.52))),1.);}"}),6600);E.frustumCulled=!1,i.add(E);let N=new qt,B=he(),z=new Ze(.53,.58,1);E.instanceMatrix.setUsage(Bi);function L(O,we,me,F){let fe=E.count;if(fe>=E.instanceMatrix.count)return;let ie=Math.log1p(me);N.position.copy(O),N.rotation.set(we.power*ie,we.spin*ie,we.spin+me*.063),N.scale.set(F*2.1,F,.65*F),N.updateMatrix(),E.setMatrixAt(fe,N.matrix),E.count++}let G=[.23,.47,.86,1.14];function V(O,we,me,F){let fe=O.failure;if(fe==="drive"&&we<4.2){St(O,-.46,0,.03,ge),j.set(-1,0,0).applyQuaternion(O.rot);let ie=(1-we/4.2)**2;l(ge,me*1.12,u,ie*4.8),l(ge,me*2.48,c,ie*1.28,6);for(let I=0;I<(F?14:28);I++){let K=g[I+O.id%140],ce=(we*.78+K.delay*1.8)%1;f.copy(ge).addScaledVector(j,ce*me*3.2).addScaledVector(K.dir,me*(ce+.12)),d.copy(f).addScaledVector(j,-me*(.22+K.delay*.4)),o(f,d,me*(I%3?.028:.096),I%4?u:c,ie*(1-ce)*3.3,1),I%3===0&&l(f,me*(.25+ce*.5),m,1.03,7,ce,K.spin)}}else if(fe==="magazine"&&we<4)for(let[ie,I]of G.entries()){let K=we-I;if(K<0||K>2.42)continue;St(O,.34-ie*.171,.058,ie%2?.055:-.055,ge);let ce=K/2.42,Re=(1-ce)**2,ue=me*(.18+.85*Math.sqrt(ce));l(ge,ue,c,3*Re,1,ce,O.id+ie),l(ge,ue*2.14,h,2.1*Re,6),w(ge,me*me*3.62*Re);for(let Ve=0;Ve<12;Ve++){let Te=g[13*ie+Ve];v.set(Te.dir.x,.61+Math.abs(Te.dir.y),Te.dir.z).applyQuaternion(O.rot),f.copy(ge).addScaledVector(v,me*Math.log1p(K*4)*Te.power),d.copy(f).addScaledVector(v,-me*.126),o(f,d,.19,c,2.84*Re,1),l(f,me*.084,h,1.8*Re)}}else if(fe==="core"&&we<2.2){St(O,-.19,0,0,ge);let ie=we/2.2,I=1-gt(we,.12,1.48);l(ge,me*(.47+I),z,2.71*I,5,ie,O.id),l(ge,me*2.8,u,I*1.34,6);for(let K=0;K<34;K++){let ce=g[K+O.id%140];f.copy(ge).addScaledVector(ce.dir,me*(.16+I*2.1)*ce.power),d.lerpVectors(f,ge,.36),o(f,d,.28,z,(1-ie)*4.2,1)}}}let H=he(),Y=he(),D=he(),q=he(),ae={p:he(),radius:0,age:0};function Ae(O,we,me){let F=O.length,{parts:fe,core:ie,source:I,energy:K}=O.breakup;mn(O,I,H);let ce=Math.max(0,we-.074),Re=1-Math.exp(-ce*8),ue=Math.exp(-Math.abs(we-.122)*14.4);if(O.rank>=2&&we<1.38&&F>ae.radius&&(ae.p.copy(H),ae.radius=F,ae.age=we),we<1.8){if(w(H,F*F*(ue*1.35+.068*Math.exp(-ce*3))),l(H,F*(.23+Re*.59),c,4.35*ue),l(H,F*1.54,c,3.8*ue,6),ce>0&&ce<.84&&O.rank!==4){let Te=ce/.84;l(H,F*(.11+Math.sqrt(Te)*1.23),ie?u:c,1.22*(1-Te)**3,2)}let Ve=(me?9:17)+O.rank*4;for(let Te=0;Te<Ve;Te++){let Ie=g[(O.id*7+Te)%g.length],C=we-.071-Ie.delay*.22;if(C<=0)continue;let T=ct(C/1.49,0,1);D.copy(Ie.dir).normalize(),D.y*=1.33,D.z*=1.19,D.applyQuaternion(O.rot);let X=F*K*(.16+.42*Ie.power),te=X*(1-Math.exp(-C*4.76)+C*.49);f.copy(H).addScaledVector(D,te),d.copy(f).addScaledVector(D,-X*(.034+.126*Math.exp(-C*3.1))),o(f,d,F*(Te%5?.0017:.0051),ie?u:Te%3?h:c,4.3*(1-T)**2,1),l(f,F*.014*Ie.power,Te%3?h:u,3.17*(1-T)),Te%3===0&&(q.copy(H).lerp(f,.61),l(q,F*(.024+.11*T)*Ie.power,y,1.18,7,T,Ie.spin),l(q,F*(.017+.046*T)*Ie.power,c,1.34*(1-T)**3,1,T,Ie.spin))}}for(let Ve of fe){if(Ve.dead||we<Ve.start)continue;Y.copy(Ve.fire).applyQuaternion(Ve.q).add(Ve.offset).multiplyScalar(F).applyQuaternion(O.rot).add(O.pos),D.copy(Ve.jet).applyQuaternion(Ve.q).applyQuaternion(O.rot);let Te=we-Ve.start;if(Te<.87){let X=(1-Te/.87)**2;l(Y,F*.116,c,1.54*X,1,Te/.87,Ve.id);for(let te=0;te<5;te++){let W=g[(Ve.id*5+te+O.id)%g.length];f.copy(Y).addScaledVector(W.dir,Math.sqrt(Te)*F*.59),d.copy(f).addScaledVector(W.dir,-F*.083),o(f,d,.19,h,4.8*X,1)}}let Ie=we-Ve.after;if(!Ve.impulse||Ie<0||Ie>4.7)continue;let C=Math.exp(-Ie*1.58),T=F*Math.min(.16,.047+Ve.impulse);Ie<1.17&&(l(Y,T*1.6,c,1.87*C,1,Ie/1.17,Ve.id),l(Y,T*2.7,h,2.1*C,6),w(Y,T*T*4.6*C));for(let X=0;X<(me?4:8);X++){let te=(Ie*1.32+X/8)%1,W=g[Ve.id+X];f.copy(Y).addScaledVector(D,-T*(.1+te*2.7)).addScaledVector(W.dir,T*te*.72),d.copy(f).addScaledVector(D,T*.42),o(f,d,T*.057,X%4?h:c,C*(1-te)*2.7,1),l(f,T*(.14+te*.47),y,.93,7,Math.min(1,te*.76+Ie*.12),W.spin),X%2===0&&l(f,T*(.12+te*.34),c,C*1.86,1,te,W.spin)}}}function Ce(O,we,me){let F=O.pos,fe=O.length,ie=O.rank>0,I=ie?1:3.4,K=we*I,ce=O.failure==="core",Re=O.failure==="fuel",ue=O.failure==="drive",Ve=ce?1.32:Re?6.6:ie?3.7:4.6,Te=ct(K/Ve,0,1),Ie=fe*(ie?.34:1.04),C=(1-Te)**2;if(ie&&K<7.4&&Ae(O,K,me),ie&&K<4.2&&V(O,K,Ie,me),O.rank===4&&K<3.8){let te=ct((K-.37)/3.43,0,1),W=Math.exp(-Math.abs(K-.53)*6);l(F,fe*2.32,c,W*4.6,6),l(F,fe*1.75,c,W*2.31),l(F,fe*(.12+Math.sqrt(te)*2.1),c,(1-te)**3*1.38,2),w(F,fe*fe*W*1.62)}if(K<Ve){ie?St(O,ce?-.19:ue?-.34:Re?.09:.18,0,0,B):B.copy(F);let te=ie?.48*(1-Math.exp(-Math.max(0,K-.056)*13))*Math.exp(-K*.9):0,W=Ie*(.16+te+Math.sqrt(K)*.76)*(ce?.52:ue?.81:1);if(l(B,W*2.28,ce?u:Re?R:h,C*.89),l(B,W,ce?u:c,C*1.45,1,Te,O.id),K<1.6){let _e=ce?1-gt(K,0,1.24):Math.sqrt(K+.01);ie||l(B,Ie*2.73*_e,c,(1-K/1.6)**2*.67,2),l(B,Ie*1.23,c,3*Math.exp(-K*4.3))}w(B,C*Ie*Ie*2.9);let pe=ie?me?14:27:4;for(let _e=0;_e<pe;_e++){let re=g[(O.id+_e)%g.length],le=K-re.delay*(_e?1.32:0);le<0||(f.copy(B).addScaledVector(re.dir,Ie*(.81+le*.73)*(ce?.63:1)),l(f,W*.62*re.power,ce?z:Re?h:c,C,1,Te,re.spin*5))}}let T=Re?15:ce?2.36:9;if(K<T&&ie)for(let te=0;te<(Re?22:12);te++){let W=g[(O.id+te)%g.length];f.copy(F).addScaledVector(W.dir,Ie*(1.14+K*.54)),l(f,Ie*(.16+Math.sqrt(K)*.29)*W.power,ce?m:y,1,7,K/T,W.spin)}let X=ie?[0,24,52,81,138][O.rank]:3;for(let te=0;te<X;te++){let W=g[(O.id+te)%g.length],pe=K-W.delay*.39;pe<0||Kl(f,e.wells,O.die+we,O.die+W.delay*.39/I,F,W.dir,Ie,I,W.spin)&&(K<3.3&&C>0&&(d.copy(f).addScaledVector(W.dir,-Ie*(.15+.21*C)),o(f,d,ie?.32:.12,ce?u:te%3?h:c,6.6*C,1),l(f,(ie?1.7:.62)*W.power,ce?u:h,2.6*C)),L(f,W,pe,(ie?Ie*.014+.051:.22)*W.power))}}let P=new At(new Ws(1,32,20),new gi({color:0}));P.visible=!1,i.add(P);function ee(O,we,me){let F=we-O.t,fe=O.radius;if(F<0||F>=fr)return;let ie=yo(F);if(me&&(P.visible=!0,P.position.copy(O.p),P.scale.setScalar(fe*.164*ie),l(O.p,fe*.34*ie,h,1.93,5,F,O.source.id)),!O.weapon){for(let I=0;I<68;I++){let K=g[I],ce=(F*.53+K.delay*2.1)%1,Re=K.spin+2.6*ce*ce,ue=fe*(.17+.28*(1-ce*ce)*K.power);v.set(Math.cos(Re),Math.sin(Re)*.44,K.dir.z*.81).applyQuaternion(O.source.rot),f.copy(O.p).addScaledVector(v,ue),v.set(Math.cos(Re+.112),Math.sin(Re+.112)*.44,K.dir.z*.8).applyQuaternion(O.source.rot),d.copy(O.p).addScaledVector(v,ue*.89),o(f,d,.19,K.power>.87?h:u,ie*2.2*ce,1),l(f,.67*K.power,h,ie*1.74)}return}for(let I=0;I<136;I++){let K=g[I],ce=O.t+K.delay*1.57;we<ce||(B.copy(O.p),v.set(K.dir.x*.9,-.185+K.dir.y*.04,-.29+K.dir.z*.11).applyQuaternion(O.source.rot),B.add(v.multiplyScalar(O.source.length).clampLength(0,fe*.87)),Kl(f,e.wells,we,ce,B,K.dir,fe*.04,1,K.spin)&&(L(f,K,we-ce,.43*K.power),F<3.4&&(d.lerpVectors(f,O.p,.085),o(f,d,.142,I%2?h:u,1.27,1),l(f,1.08,h,1.8))))}}function $(O,we){let me=we-O.t;if(me<0||me>4.4)return;let F=me/4.4;if(j.copy(O.velocity).normalize(),f.copy(O.pos).addScaledVector(j,Math.sqrt(me)*3),l(f,12*(.33+F),y,1,7,F,O.u.id),me>1.8)return;let fe=(1-me/1.8)**2;l(O.pos,12,c,fe*2.2,1,me/1.8,O.u.id),w(O.pos,450*fe);for(let ie=0;ie<38;ie++){let I=g[ie+O.u.id%140];v.copy(j).multiplyScalar(I.power*11).addScaledVector(I.dir,28),f.copy(O.pos).addScaledVector(v,me),d.copy(f).addScaledVector(v,-.094),o(f,d,.132,ie%3?h:c,3.8*fe,1)}}function ve(O,we,me,F){me.lerpVectors(x,_,we);let fe=Math.sin(we*Math.PI);return me.y+=fe*(O.bias*47+18+F*10+7*Math.sin(we*10+F)),me.z+=fe*(O.side*(38+F*12)+5*Math.sin(we*17+F*.41)),me}let ne=he(),j=he(),ge=he(),xe=he(),Fe=he(),ye=he();function Se(O,we,me){let F=O.gun.f.color,fe=O.end-O.t,ie=we-O.t,I=ie/fe,K=we-O.end,ce=O.kind==="lance",Re=O.kind==="missile",ue=O.kind==="bolt",Ve=O.kind==="rail",Te=O.kind==="flak",Ie=O.kind==="ion",C=O.kind==="plasma",T=O.kill?1.64:ue?.33:Re?1.34:Ve?1.14:1,X=O.target;if(O.hit){if(x.copy(O.hit.launch).addScaledVector(O.hit.twin,O.side),Zl(O,we,_),Re&&K<1.6){let te=me?18:32;for(let W=0;W<(O.gun.rank>=3?5:3);W++){let pe=I-W*.043;if(pe<0)break;ve(O,Math.min(pe,1),f,W),pe<1?(l(f,4.27,h,2.77),l(f,1.53,c,4.1)):pe<1.109&&l(_,6+12*(pe-1),c,(1.109-pe)*14,1,(pe-1)*8,W+X.id);for(let _e=1;_e<=te;_e++){let re=pe-_e*.483/te;if(re<0)break;if(re>1)continue;ve(O,re,d,W);let le=_e/te;o(f,d,.72+le*1.72,m,(1-le)*.74),_e%2===0&&l(d,1.63+3.16*le,m,.64,7,le,O.bias*72+_e+W),f.copy(d)}}}if(K<0)if(ce){Pu(O,we,x,O.side);let te=Math.min(1,ie*14,-K*14)*(.86+.14*Math.sin(ie*87));o(x,_,.285*T,F,te*4.1),o(x,_,.077*T,c,te*1.25),l(x,4*T,F,te*1.23),l(_,6*T,c,te*2.26),l(_,17*T,h,te*1.45,6);for(let W=0;W<8;W++){let pe=(ie*3.1+W*.127)%1;f.copy(_).addScaledVector(g[W].dir,pe*18*T),d.copy(f).addScaledVector(g[W].dir,-2.83),o(f,d,.12,h,2*(1-pe),1)}w(_,240*te)}else if(Re)ie<.32&&l(x,7,c,1.85*(1-ie/.32),1,ie*3,O.gun.id);else if(O.field){f.lerpVectors(x,_,I),d.lerpVectors(x,_,Math.max(0,I-.073)),o(f,d,1.08,z,.92,1),l(f,12,z,2.1,5,ie,X.id),l(f,5,u,1.74,2);for(let te=0;te<15;te++){let W=g[te];Fe.lerpVectors(f,d,(ie*1.6+W.delay)%1).addScaledVector(W.dir,8),l(Fe,1.39,z,1.2)}}else if(Ie||C)f.lerpVectors(x,_,I),d.lerpVectors(x,_,Math.max(0,I-.049)),o(f,d,Ie?.61:.3,F,1.8,1),l(f,Ie?6.6:2.4,F,1.49),l(f,Ie?9:3.1,F,1.68,5,ie,O.bias);else{let te=ue?4:Ve||Te?1:4;for(let W=0;W<te;W++){let pe=I-W*(ue?.115:.077);if(pe<0)continue;let _e=Fe.copy(O.hit.launch).addScaledVector(O.hit.twin,W%2?-O.side:O.side);f.lerpVectors(_e,_,pe),d.lerpVectors(_e,_,Math.max(0,pe-(Ve?.154:ue?.047:.039))),o(f,d,(Ve?.42:.31)*T,Ve?c:F,Ve?5.4:4.7,1),l(f,(Ve?2.45:.73)*T,c,1.96)}if(ie<.19){if(l(x,(Ve?13:6)*T,h,2.12),O.broadside){let W=ie/.19;j.subVectors(_,x).normalize(),d.copy(x).addScaledVector(j,O.gun.length*(.037+W*.092)),o(x,d,O.gun.length*.042,h,6*(1-W),1),l(x,O.gun.length*.047,c,3*(1-W),1,W,O.gun.id),l(x,O.gun.length*.14,c,1.66*(1-W),6)}Ve&&l(x,36,c,1.21,6),w(x,O.broadside?460:Ve?210:26)}}if(Te&&K>=0&&K<1.6){let te=K/1.6;for(let W=0;W<16;W++){let pe=g[W+X.k],_e=K-pe.delay;_e<0||(f.copy(_).addScaledVector(pe.dir,24),l(f,4+_e*4,y,1,7,te,pe.spin),_e<.29&&l(f,5,c,2.75*(1-_e/.29),1,_e*3.2,pe.spin),d.copy(f).addScaledVector(pe.dir,_e*26),o(f,d,.085,h,1-te,1))}}else if(K>=0&&K<.93){let te=K/.93,W=(1-te)**2;l(_,8*T,Ie?u:h,2.14*W),Ie||l(_,(3+7*te)*T,c,1.75*W,1,te,X.id),(Ve||Re)&&l(_,21*T,c,W,6),(Ie||ue)&&l(_,T*(9+14*te),X.f.color,W*.94,4,Math.sqrt(te)),ue||w(_,260*T*W)}}}function Je(O,we){let me=O.target,F=we-O.end;if(we>me.die||O.kind==="flak")return;let fe=O.kind==="bolt"?.55:O.kind==="missile"?1.45:1;mn(me,O.hit.localB,ge),ne.copy(O.hit.normalB).applyQuaternion(me.rot),ge.addScaledVector(ne,.12);let ie=O.hit.localB.x;if(ie<-.25&&F<3.1){j.set(-1,0,0).applyQuaternion(me.rot).addScaledVector(ne,.52);let K=1-F/3.1;for(let ce=0;ce<8;ce++){let Re=g[ce+me.id%140],ue=(F*1.54+Re.delay*2)%1;f.copy(ge).addScaledVector(j,ue*14*fe).addScaledVector(Re.dir,ue*4),d.copy(f).addScaledVector(j,-1.7),o(f,d,.56,u,K*(1-ue)*3.2,1)}}else if(ie>.19&&F<1.6)for(let K=0;K<4;K++){let ce=F-K*.22;ce<0||ce>.85||(j.set(-1,0,0).applyQuaternion(me.rot),f.copy(ge).addScaledVector(j,K*me.length*.027).addScaledVector(ne,ce*2),l(f,(1.6+ce*4)*fe,c,2.5*(1-ce/.85),1,ce/.85,me.id+K))}if(O.kind==="ion"||O.kind==="plasma"&&Math.abs(ie)<.1){for(let K=0;K<6&&F<1.46;K++){Fe.copy(ge);for(let ce=1;ce<=8;ce++)f.copy(ge).addScaledVector(g[K].dir,ce*3.8).addScaledVector(g[(ce+K+Math.floor(F*22))%73].dir,2.3),o(Fe,f,.091,u,(1.46-F)*2.1),Fe.copy(f)}return}let I=Math.exp(-F*.59);if(O.kind==="lance"){mn(me,O.hit.local,d),o(d,ge,.59,R,I*2.2);for(let K=0;K<6;K++)f.lerpVectors(d,ge,K/5),l(f,1.4,R,I*1.86)}l(ge,2.2*fe,p,I*2.5);for(let K=0;K<6;K++){let ce=g[(K+me.id)%105];f.copy(ge).addScaledVector(ne,F*fe*(.6+K*.29)).addScaledVector(ce.dir,F*.48),l(f,(1+Math.sqrt(F)*2.42)*fe,y,1,7,F/7.5,ce.spin),K<3&&l(f,2*fe,c,I*.69,1,(F*.7+ce.delay)%.75,ce.spin)}if(!(F>1.92))for(let K=0;K<(O.kind==="bolt"?6:23);K++){let ce=g[(me.id+K)%g.length];v.copy(ce.dir),v.dot(ne)<0&&v.reflect(ne),v.addScaledVector(ne,.15),f.copy(ge).addScaledVector(v,F*26*ce.power*fe),d.copy(f).addScaledVector(v,-1.23*fe),o(f,d,.085*fe,K%3?h:c,I*2.7*(1-F/1.92),1)}}function ft(O,we){let me=we>O.depart-1.15,F=we-(me?O.depart:O.arrive),fe=O.length,ie=O.f.color;if(F<-1.15||F>2.8)return;j.set(1,0,0).applyQuaternion(O.rot),St(O,-.28,0,0,ge);let I=Math.exp(-Math.abs(F)*4.5);if(F<0){let K=1-gt(-F,0,1.16);l(ge,fe*(.039+K*.25),ie,.87*K),l(ge,fe*.72,ie,K*.65,6)}if(F>=-oi&&F<1.06){f.copy(O.pos).addScaledVector(j,or(O,we));let K=1-gt(F,.1,1.06);for(let ce=0;ce<(O.rank>=3?22:6);ce++){let Re=g[O.id%81+ce];d.copy(f).addScaledVector(Re.dir,fe*.29).addScaledVector(j,-fe*(.04+Re.delay*.59)),Fe.copy(d).addScaledVector(j,-K*(176+fe*2.35)*Re.power),o(d,Fe,.26+fe*.0054,ie,2.56*K,1)}}if(F>-.2){l(ge,fe*.69,c,I*4.8),l(ge,fe*1.93,ie,I*2.25,6);let K=ct((F+.19)/2.98,0,1);l(ge,fe*(.27+Math.sqrt(K)*.72),ie,.79*(1-K)**3,5,K,O.id),O.rank>=2&&F<1.43&&l(ge,fe*(.2+Math.sqrt(Math.max(0,F+.18))*.83),c,1.66*(1-K)**4,2),w(ge,I*fe*fe*.17);for(let ce=0;ce<9;ce++){let Re=g[ce+O.id%154];f.copy(ge).addScaledVector(Re.dir,fe*(.23+K*.7)),l(f,fe*(.09+K*.19),ie,.22,7,K,Re.spin)}}}function Ue(O,we,me,F,fe){s.n=r.n=a.n=E.count=ae.radius=0,n.height.value=me;for(let ie of M)ie.power=0;P.visible=!1;for(let ie of e.wells)ee(ie,O,fe);for(let ie of e.collisions)$(ie,O);for(let ie of e.ships){let I=O-ie.die;if(I>=0){Ce(ie,I,F);continue}if((O<ie.arrive+2.8||O>=ie.depart-1.15)&&ft(ie,O),!(O<ie.arrive||O>=ie.depart)){for(let K of ie.engines){let{x:ce,y:Re,z:ue,size:Ve}=K;St(ie,ce,Re,ue,f),St(ie,ce-Ve*.71,Re,ue,d);let Te=ie.length*Ve;l(f,Te*.6,ie.f.color,.21),o(f,d,Te*.285,ie.f.color,.45,1)}for(let K of ie.strikes)Je(K,O);if(I>-5.3){let K=1+I/5.3;for(let ce=0;ce<5;ce++){let Re=g[(ce+ie.id)%g.length];St(ie,Re.dir.x*.64,.059,Re.dir.z*.19,f),l(f,ie.length*.054*K,c,.77,1,(O*.44+Re.spin)%1,Re.spin)}}}}for(let ie of e.fighters){if(O<ie.arrive||O>=ie.depart)continue;let I=O-ie.die;if(I>=0){Ce(ie,I,F);continue}let K=we.position.distanceToSquared(ie.pos);St(ie,-.447,.02,0,f);let ce=ie.f.color;if(l(f,ie.length*.276,ce,1.54),K<2200)for(let ue of ie.engines)St(ie,ue.x,ue.y,ue.z,d),l(d,.34,ce,1.9);if(K>51e3&&ie.k%4!==0)continue;let Re=F?1:3;S.subVectors(f,ie.pos);for(let ue=1;ue<=Re;ue++)Sn(ie,Math.max(ie.arrive,O-ue*.21/Re),d).add(S),o(f,d,.091,ce,.55*(1-(ue-1)/Re),1/(Re-ue+1)),f.copy(d)}for(let ie=gs(e.events,O-6.6);ie<e.events.length;ie++){let I=e.events[ie];if(I.t>O)break;I.end+1.61>=O&&I.gun.die>=I.t&&I.target.die>=I.end&&Se(I,O,F)}return E.instanceMatrix.clearUpdateRanges(),E.count&&E.instanceMatrix.addUpdateRange(0,E.count*16),E.instanceMatrix.needsUpdate=!0,s.upload(),r.upload(),a.upload(),M}return{update:Ue,shockwave:ae,dispose(){s.dispose(),r.dispose(),a.dispose(),i.remove(E,P),P.geometry.dispose(),P.material.dispose(),E.dispose(),E.geometry.dispose(),E.material.dispose()}}}var mx=`
varying vec2 vUv;
uniform sampler2D source;
uniform vec2 pixel;
uniform bool first;
vec3 tap(vec2 p){
  vec3 c=texture2D(source,vUv+pixel*p).rgb;
  if(first)c*=smoothstep(.41,1.56,max(c.r,max(c.g,c.b)));
  return c;
}
void main(){
  vec3 c=tap(vec2(0.))*.20;
  c+=.12*(tap(vec2(1.,1.))+tap(vec2(-1.,1.))+tap(vec2(1.,-1.))+tap(vec2(-1.,-1.)));
  c+=.08*(tap(vec2(2.,0.))+tap(vec2(0.,2.))+tap(vec2(-2.,0.))+tap(vec2(0.,-2.)));
  gl_FragColor=vec4(c,1.);
}`,gx=`
uniform sampler2D frame,halo0,halo1,halo2,halo3,halo4;
uniform vec2 sunUv;
uniform float aspect,strength,fade;
uniform sampler2D sceneDepth;
uniform vec4 well,flashA,flashB,pressure;
uniform float spin,frontDepth;
varying vec2 vUv;
vec3 film(vec3 x){
  x=max(x,vec3(0.));
  return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);
}
vec3 lens(vec4 source){
  if(source.w<.001||any(lessThan(source.xy,vec2(0.)))||any(greaterThan(source.xy,vec2(1.))))return vec3(0.);
  vec3 sampleLight=texture2D(halo1,source.xy).rgb;
  float occlusion=texture2D(sceneDepth,source.xy).r+.000006<source.z?.03:1.;
  float radiance=dot(sampleLight,vec3(.29,.57,.14));
  float power=source.w*occlusion*smoothstep(.22,2.4,radiance);
  vec3 hue=mix(vec3(.56,.73,1.),vec3(1.,.64,.36),smoothstep(.0,.8,sampleLight.r-sampleLight.b));
  vec2 d=(vUv-source.xy)*vec2(aspect,1.);
  float streak=.46*exp(-abs(d.y)*486.-abs(d.x)*3.9)+.09*exp(-abs(d.y)*54.-abs(d.x)*7.);
  vec2 a=(source.xy-.5)*vec2(aspect,1.),b=(vUv-.5)*vec2(aspect,1.);
  float l=length(b+.56*a),h=length(b+1.23*a);
  float ring=exp(-abs(l-.081)*151.)*.019+.034*exp(-l*l*270.);
  vec3 ghosts=vec3(.29,.51,.84)*ring+vec3(1.,.51,.21)*.049*exp(-h*h*1200.);
  ghosts+=vec3(.16,.42,.71)*.066*exp(-94.*length(b-.37*a));
  return power*(hue*streak+ghosts);
}
void main(){
  vec2 p=vUv-.5,uv=vUv;
  if(pressure.w > .0001){
    vec2 d=(uv-pressure.xy)*vec2(aspect,1.);
    float r=length(d),delta=r-pressure.z;
    float wave=exp(-abs(delta)*64.)*sin(delta*125.);
    uv+=d/max(.002,r)/vec2(aspect,1.)*wave*pressure.w;
  }
  float horizon=0.;
  vec3 disk=vec3(0.);
  if(well.z>.0001){
    vec2 delta=(uv-well.xy)*vec2(aspect,1.);
    float r=length(delta)/well.z;
    float front=well.w-frontDepth*sqrt(max(0.,1.16-r*r));
    if(r<6.&&texture2D(sceneDepth,uv).r>=front-.000012){
      vec2 n=delta/max(.000001,length(delta));
      float bend=(1.-smoothstep(3.2,6.,r))*1.56/(.075+r);
      uv-=bend*well.z*n/vec2(aspect,1.);
      // Do not lens the foreground a second time around the event horizon.
      if(texture2D(sceneDepth,uv).r<well.w+.4*frontDepth)uv=vUv;
      horizon=1.-smoothstep(.91,1.02,r);
      vec2 plane=mat2(.965,-.26,.26,.965)*delta/well.z;
      float discR=length(plane*vec2(1.,5.8));
      float phi=atan(plane.y*5.8,plane.x);
      float dust=.7+.22*sin(42.*discR+phi*2.+spin*9.)+.08*sin(157.*discR-phi*7.-spin*16.);
      float stripe=exp(-abs(discR-1.86)*1.8)*smoothstep(1.,1.36,discR)*(1.-smoothstep(2.4,4.,discR));
      float lensRing=.26*exp(-abs(r-1.14)*6.)+1.11*exp(-abs(r-1.051)*71.);
      disk=vec3(1.,.55,.24)*(stripe*dust*(.97-.48*n.x)+lensRing*(1.-n.x*.34));
      disk+=vec3(.42,.64,1.)*.16*exp(-abs(r-1.22)*18.);
    }
  }
  vec3 base=texture2D(frame,uv).rgb;
  vec3 bloom=texture2D(halo0,uv).rgb*.24+texture2D(halo1,uv).rgb*.25+
     texture2D(halo2,uv).rgb*.29+texture2D(halo3,uv).rgb*.34+texture2D(halo4,uv).rgb*.39;
  vec3 c=(base+bloom*.79+disk)*(1.-horizon);
  c+=lens(vec4(sunUv,.999999,strength))+lens(flashA)+lens(flashB);
  c*=1.-.93*dot(p,p);
  float lum=dot(c,vec3(.2126,.7152,.0722));
  c=mix(c,vec3(lum),.12);
  c=pow(film(c*1.05),vec3(.456));
  c+=vec3(.002,.003,.012);
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  c+=(grain-.5)/192.;
  gl_FragColor=vec4(c*fade,1.);
}`;function Fu(i){let e=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float"),t=u=>new Lt(1,1,{depthBuffer:u,type:e?hn:Kt}),n=t(!0),s=Array.from({length:5},()=>t(!1));n.depthTexture=new on(1,1,$t);let r=new ti,a={source:{value:null},pixel:{value:new st},first:{value:!1}},o={frame:{value:n.texture},sunUv:{value:new st},aspect:{value:1},strength:{value:0},fade:{value:1}};o.sceneDepth={value:n.depthTexture},o.spin={value:0},o.frontDepth={value:0};for(let u of["well","flashA","flashB","pressure"])o[u]={value:new Mt(0,0,0,0)};for(let[u,m]of s.entries())o["halo"+u]={value:m.texture};function l(u,m){let x=new At(new In(2,2),new It({vertexShader:Xl,fragmentShader:u,uniforms:m,depthTest:!1,depthWrite:!1}));return x.frustumCulled=!1,x}let c=l(mx,a),h=l(gx,o),p=he();return{hdr:e,resize(u,m,x=!1){n.samples=x?Math.min(i.capabilities.maxSamples,4):0,i.setSize(u,m,!1),n.setSize(u,m),o.aspect.value=u/m;for(let _ of s)_.setSize(u=Math.max(2,u>>1),m=Math.max(2,m>>1))},render(u,m,x,_,f,d,v,S){i.setRenderTarget(n),i.render(u,m);let M=n;for(let y of s)a.source.value=M.texture,a.pixel.value.set(1/M.width,1/M.height),a.first.value=M===n,i.setRenderTarget(y),i.render(c,r),M=y;p.copy(x).multiplyScalar(2e3).add(m.position).project(m),o.fade.value=_,o.sunUv.value.set(p.x*.5+.5,p.y*.5+.5),o.strength.value=p.z>1?0:1-gt(Math.max(Math.abs(p.x),Math.abs(p.y)),.96,1.15);function w(y,R){return p.copy(y).project(m),R.set(p.x*.5+.5,p.y*.5+.5,.5+.5*p.z,0),p.z<1&&p.z>-.99}for(let[y,R]of["flashA","flashB"].entries()){let E=d[y],N=o[R].value;w(E.p,N)&&(N.w=ct(2.3*Math.sqrt(E.power)/m.position.distanceTo(E.p),0,1.27))}let b=o.pressure.value;if(b.w=0,S.radius>0&&w(S.p,b)){let y=gt(S.age,.059,1.37),R=m.position.distanceTo(S.p),E=S.radius*m.projectionMatrix.elements[5]/(2*R);b.z=E*(.032+Math.sqrt(y)*1.9),b.w=Math.min(.034,E*.066)*(1-y)**2*gt(S.age,.052,.095)}let g=o.well.value;if(g.z=0,o.spin.value=v,f&&w(f.p,g)){let y=v-f.t,R=yo(y),E=.164*f.radius*m.projectionMatrix.elements[5]/(2*m.position.distanceTo(f.p));g.w=g.z,g.z=Math.min(.132,E)*R;let N=f.p.distanceTo(m.position),B=.164*f.radius*R;o.frontDepth.value=(1-g.w)*B/Math.max(1,N-B)}else g.z=0;i.setRenderTarget(null),i.render(h,r)}}}var Ql=he();function Ou(i,e,t,n){t.setScalar(0),n.setScalar(0);let s=0;for(let r=-8;r<=8;r++){let a=(1-r*r/81)**2;Sn(i,e+r*.16,Ql),t.addScaledVector(Ql,a),n.addScaledVector(Ql,a*r),s+=a}t.divideScalar(s),n.y*=.77,n.normalize()}function xx(i,e,t,n){let s=he(),r=he(),a=he(),o=he(),l=he(),c=-1/0,h;for(let p of i.fleets[e].squadrons)for(let u of p.members){if(u.die<=n+.92||u.arrive>t-7)continue;let m=0;s.setScalar(0);for(let x=t;x<n;x+=.31){Sn(u,x),Ou(u,x,l,r),m-=Math.max(0,l.distanceTo(u.pos)-1)*2.1,m-=Math.max(0,Math.abs(r.y)-.67)*42,l.addScaledVector(r,-17),l.y+=4,x>t&&(m-=Math.max(0,.998-r.dot(s))*310),s.copy(r),m-=u.pos.dot(r)*.007,m-=Math.max(0,12-u.vel.length())*.35;let _=1/0;for(let f of i.ships)if(!(x>f.die+5)){Pn(f,x),a.set(1,0,0).applyQuaternion(f.rot);for(let d of[l,u.pos]){o.subVectors(d,f.pos);let v=ct(o.dot(a),-f.length*.43,f.length*.43);o.addScaledVector(a,-v);let S=o.length()-f.length*.203;_=Math.min(_,S),S<8&&(m-=45)}}m+=Math.max(0,1.3-Math.abs(_-22)/42)}m>c&&(h=u,c=m)}return h}function Bu(i){let e=bt(i.seed+"/camera"),t=[];for(let v=0;v<24;v++)t.push({u:e(),side:e()<.5?0:1,bank:e.range(-.085,.085)});let n=[0,16,25,34,43,53,62,70,80,89,99,110,121,131,141,151],s=["dawn","pass","escort","wide","duel","dawn","pass","escort","wide","duel","escort","pass","wide","dawn","duel","end"];for(let[v,S]of s.entries())S==="escort"&&(t[v].lead=xx(i,t[v].side,n[v],n[v+1]));let r=he(),a=he(),o=he(),l=he(),c=he();function h(v,S){let M=n.findLastIndex(D=>S>=D),w=s[M],b=(S-n[M])/((n[M+1]||172)-n[M]),g=t[M],y=M?g.side:0,R=i.fleets[y],E=i.fleets[1-y],N=R.ships[0],B=E.ships[0],z=ct((1.32-v.aspect)*1.02,0,1),L=g.bank,G=48,V=i.kills.find(D=>D.rank>=3&&S>D.die-2.75&&S<D.die+(D.failure==="core"?4.97:3.45)),H=i.wells.find(D=>D.weapon&&S>D.t-2.2&&S<D.t+4.8),Y=w;if(S>=163.8){let D=i.fleets[i.winner].ships[0],q=(S-163.8)/8.2;St(D,-.68+q*.43,.21+q*.11,.87+z*.74,a),St(D,.04+q*.21,.014,0,r),G=49+z*16,L=.05-.12*q,Y="departure"}else if(M===1){let D=i.fleets.find(ae=>!ae.family).ships[0],q=i.fleets[1-D.f.side].ships[0];if(S<20.38){let ae=(S-16)/4.38;St(D,-.155+.113*ae,.177+z*.082,.22+.08*z-.043*ae,a),St(D,.072+.138*ae,.084,.085,r),r.lerp(q.pos,.037*gt(ae,.19,.76)),G=58+z*16,L=-.04+.08*ae,Y="guns"}else{let ae=(S-20.38)/4.62;St(q,.46-ae*.52,.24+ae*.1,.49+z*.35,a),St(q,-.12,.01,.05,r),r.lerp(D.pos,.119*(1-ae)),G=62+z*11,L=.054,Y="incoming"}}else if(H){let D=S-H.t;r.copy(H.p),a.copy(H.p).add(c.set(-108+14*D,46+4*D,194+z*125)),G=48+z*10,L=.08-D*.018,Y="gravity"}else if(V||w==="end"){let D=V||i.fleets[1-i.winner].ships[0],q=S-D.die,ae=D.length*(1+.72*z),Ae=(.28+q*.085)*D.f.sign;if(a.set(Math.sin(Ae)*ae*1.24,ae*(.24+.09*Math.sin(q*.5)),Math.cos(Ae)*ae*1.43).add(D.pos),r.copy(D.pos),G=43+ct(q,0,8)*2.7,L=.057,Y="fall",D.breakup?.core)St(D,-.39+q*.068,.36+.085*Math.cos(q*.81),D.f.sign*1.7,a),a.sub(D.pos).multiplyScalar(1+z*.87).add(D.pos),St(D,-.066-.1*gt(q,-.42,2),0,0,r),G=44+gt(q,.12,3.8)*7;else if(q>3.45){let Ce=i.fleets[i.winner].ships[0],P=gt(q,3.45,12);r.lerp(Ce.pos,P*.88),a.addScaledVector(c.set(-.39,.24,.46),ae*P)}}else if(w==="dawn"){let D=R.sign,q=gt(S,3.6,10.6);a.set((-99+b*111-38*z)*D,40+29*b+30*z,(211-55*b+91*z)*D).add(N.pos),r.copy(N.pos).lerp(B.pos,(.153+.206*q)*(1-.46*z)),r.y+=12,G=46+z*16-b*3,L=-.032+.053*b}else if(w==="escort"){let D=g.lead||N;D.rank?(l.copy(D.pos),o.copy(D.vel).normalize()):Ou(D,S,l,o);let q=c.crossVectors(o,v.up).normalize();r.copy(l).lerp(D.pos,.24).addScaledVector(o,10),r.y+=2.2,a.copy(l).addScaledVector(o,-(14+7*z+b*3)).addScaledVector(q,3-5*b),a.y+=5.4,G=59+9*z,L=.08*Math.sin(b*3.1)}else if(w==="pass"){let D=R.ships.filter(q=>q.rank>=3&&q.die>n[M+1])[0]||N;St(D,-.75+b*.88,.183+.09*Math.sin(3*b),.32+.25*z,a),St(D,-.19+.78*b,.037,.008,r),r.lerp(B.pos,.088),G=58+7*z,L=-.09+.13*b}else if(w==="duel"){let D=i.kills.find(q=>q.die>n[M]+2&&q.die<n[M]+12&&q.rank>=2)||N;l.copy(i.fleets[1-D.f.side].ships[0].pos),a.copy(D.pos).addScaledVector(o.subVectors(D.pos,l).normalize(),D.length*.86),a.y+=37+b*16+z*40,a.z+=95-64*b,r.copy(D.pos).lerp(l,.37),G=53+12*z}else{let D=g.u*2.7+b*.61;a.set(389*Math.cos(D),172-90*b,389*Math.sin(D)).multiplyScalar(1+z*.47),r.copy(N.pos).lerp(B.pos,.5),G=56,L+=.053*b}return{mode:Y,roll:L,fov:G}}let p=new Map,u=he(),m=he(),x=new dt;function _(v,S,M){let w=n.findLastIndex(Y=>S>=Y),b=M==="fall"?i.kills.find(Y=>Y.rank>=3&&S>Y.die-2.75&&S<Y.die+(Y.failure==="core"?4.97:3.45)):null,g=M==="gravity"?i.wells.find(Y=>Y.weapon):null,y=M==="fall"&&w===n.length-1,R=g?"gravity":y?"end":b?"fall"+b.id:M+w,E=ct((1.32-v.aspect)*1.02,0,1),N=p.get(R);if(N&&N.aspect===E)return N.dy;let B=g?g.t-2.199:y?n.at(-1):b?b.die-2.749:n[w],z=g?g.t+4.8:y?172:b?b.die+(b.failure==="core"?4.97:3.45):n[w+1],L=[];for(let Y=B;Y<z;Y+=.16){for(let D of i.ships)Pn(D,Math.min(Y,D.die));if(t[w].lead&&Sn(t[w].lead,Y),h(v,Y).mode===M)for(let D of i.ships){if(Y>D.die+8)continue;let q=D.length;if(x.copy(D.rot).invert(),(b||g)&&D!==b&&D!==g?.source&&D.rank>=2&&Y<D.die+2)for(let Ae=.12;Ae<=.82;Ae+=.077){if(m.lerpVectors(a,r,Ae).sub(D.pos).applyQuaternion(x),Math.abs(m.x)>q*.54+2||Math.abs(m.z)>q*(D.f.family?.283:.192)+3)continue;let Ce=q*.135+4;Math.abs(m.y)>Ce+(1-Ae)*120||L.push([(-Ce-m.y)/(1-Ae),(Ce-m.y)/(1-Ae)])}if(u.subVectors(a,D.pos).applyQuaternion(x),Math.abs(u.x)>q*.57+4||Math.abs(u.z)>q*.255+4)continue;let ae=q*(M==="guns"?.115:.223)+4;L.push([-u.y-ae,-u.y+ae])}}let G=0,V=0;L.sort((Y,D)=>Y[0]-D[0]);for(let[Y,D]of L)G>Y&&G<D&&(G=D);L.sort((Y,D)=>D[1]-Y[1]);for(let[Y,D]of L)V>Y&&V<D&&(V=Y);let H=G<-V?G:V;p.set(R,{dy:H,aspect:E});for(let Y of i.ships)Pn(Y,Math.min(S,Y.die));return t[w].lead&&Sn(t[w].lead,S),h(v,S),H}function f(v,S){let{mode:M,roll:w,fov:b}=h(v,S),g=_(v,S,M);if(v.position.copy(a),v.position.y+=g,M==="fall")for(let y of i.kills){let R=S-y.die;if(R<0||R>1.8||y.rank<3)continue;let E=Math.exp(-Math.max(0,R-.13)*5.4)*gt(R,.045,.147)*y.length*.022;v.position.x+=Math.cos(R*46)*E,v.position.y+=Math.sin(R*58)*E}return v.lookAt(r),v.rotateZ(w),Math.abs(v.fov-b)>1e-4&&(v.fov=b,v.updateProjectionMatrix()),M}function d(v){for(let S of i.kills){if(S.rank<3)continue;let M=v-S.die;if(M>.19&&M<1.84)return 1-.58*gt(M,.19,.42)*(1-gt(M,1.19,1.84))}return 1}return{update:f,speed:d}}var et=i=>document.getElementById(i),_x={mute:"M11 4 5 9H2v6h3l6 5z M16 9l6 6m0-6-6 6",sound:"M11 4 5 9H2v6h3l6 5z M15 8q4 4 0 8 M18 5q7 7 0 14",full:"M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5",reduce:"M4 9h5V4m11 5h-5V4M9 20v-5H4m11 5v-5h5",help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 0 1 6 0c0 2-3 2.4-3 4.5 M12 17v.1",close:"M6 6l12 12M6 18 18 6",camera:"M4 6h10q2 0 2 2v8q0 2-2 2H4q-2 0-2-2V8q0-2 2-2z M16 10l6-3v10l-6-3",flight:"M12 2 2 21l10-5 10 5Z M12 16V9",next:"M5 5v14l11-7z M19 5v14",link:"M10 13.8a4.8 4.8 0 0 0 6.7 0l3.5-3.5a4.6 4.6 0 0 0-6.5-6.5l-2 2 M14 10.2a4.8 4.8 0 0 0-6.7 0l-3.5 3.5a4.6 4.6 0 0 0 6.5 6.5l2-2",pause:"M8 5v14M16 5v14",play:"M6 4v16l13-8Z",up:"M5 15l7-7 7 7",down:"M5 9l7 7 7-7"};function gn(i,e,t,n=!1){let s=et(i);s.querySelector("svg")?.remove(),s.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+_x[e]+'"/></svg>'),t&&(s.setAttribute("aria-label",t),s.title=t,n&&(s.querySelector("span").textContent=t))}var zu=navigator.language.startsWith("sv"),$e=(i,e)=>zu?e:i;function ku({eye:i,canvas:e,touch:t,renderer:n,audio:s,next:r,seek:a,toggle:o}){let l=new Set,c=et("guide"),h=et("stick"),p=new vn(0,0,0,"YXZ"),u=!1,m=!1,x=0,_,f=!0,d=performance.now(),v=-1,S,M,w=-1,b=0,g=0,y=0,R=!1,E=!1,N=!1,B,z=!1;document.documentElement.lang=zu?"sv":"en";let L=()=>{d=performance.now(),document.body.classList.remove("idle")};function G(F,fe=2400){clearTimeout(B),et("toast").textContent=F,et("toast").classList.add("show"),B=setTimeout(()=>et("toast").classList.remove("show"),fe)}for(let F of document.querySelectorAll("[data-icon]"))gn(F.id,F.dataset.icon);gn("help","help",$e("Controls and audio","Styrning och ljud")),gn("close","close",$e("Close","St\xE4ng")),gn("full","full",$e("Fullscreen","Helsk\xE4rm")),gn("share","link",$e("Copy battle link","Kopiera l\xE4nk till slaget")),gn("next","next",$e("Next battle","N\xE4sta slag"),!0),gn("director","camera",$e("Director","Regiss\xF6r"),!0),gn("free","flight",$e("Free flight","Fri flygning"),!0),gn("up","up",$e("Ascend","Stig")),gn("down","down",$e("Descend","Sjunk")),et("seek").setAttribute("aria-label",$e("Battle time","Tid i slaget"));let V=()=>{gn("sound",f?"mute":"sound",f?$e("Sound off","Ljud av"):$e("Sound on","Ljud p\xE5"),!0),et("sound").setAttribute("aria-pressed",String(!f))};V();async function H(){try{f=!await s.toggle(x),V()}catch(F){G($e("Audio unavailable in this browser","Ljud saknas i den h\xE4r webbl\xE4saren")),console.warn(F)}}et("sound").onclick=H,et("sfx").oninput=()=>s.volume(+et("sfx").value),et("fxlevel").firstElementChild.textContent=$e("Volume","Volym"),et("guide").querySelector("h2").textContent=$e("Controls and audio","Styrning och ljud"),et("info").textContent=$e("The director follows the battle until one carrier falls. Use the link beside the title to share the same battle from the beginning.","Regiss\xF6ren f\xF6ljer striden tills ett av b\xE4rarskeppen faller. L\xE4nken vid titeln delar samma slag fr\xE5n b\xF6rjan.");let Y=t?[[$e("Look","Titta"),$e("Drag the view","Dra p\xE5 bilden")],[$e("Fly","Flyg"),$e("Left stick","V\xE4nster spak")],[$e("Boost","\xD6ka farten"),$e("Drag past the rim","Dra utanf\xF6r ringen")],[$e("Climb / dive","Stig / sjunk"),$e("Right buttons","H\xF6gerknapparna")]]:[[$e("Fly","Flyg"),"W A S D"],[$e("Look","Titta"),$e("Drag the view","Dra med musen")],[$e("Ascend / descend","Stig / sjunk"),"Q / E"],[$e("Boost","\xD6ka farten"),"Shift"],[$e("Change camera","Byt kamera"),"F"],[$e("Return to battle","Tillbaka till slaget"),"G"],[$e("Pause","Paus"),$e("Space","Mellanslag")],[$e("Sound","Ljud"),"M"],[$e("Next battle","N\xE4sta slag"),"N"],[$e("Hide controls","D\xF6lj kontroller"),"H"]];for(let[F,fe]of Y){let ie=document.createElement("div");for(let[I,K]of[["dt",F],["dd",fe]]){let ce=document.createElement(I);ce.textContent=K,ie.append(ce)}et("shortcuts").append(ie)}et("help").onclick=()=>c.showModal(),et("close").onclick=()=>c.close(),c.addEventListener("click",F=>{let fe=c.getBoundingClientRect();F.target===c&&(F.clientX<fe.left||F.clientX>fe.right||F.clientY<fe.top||F.clientY>fe.bottom)&&c.close()}),c.onclose=L,et("full").hidden=!document.fullscreenEnabled,et("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{G($e("Fullscreen unavailable","Helsk\xE4rm \xE4r inte tillg\xE4nglig"))}},document.addEventListener("fullscreenchange",()=>gn("full",document.fullscreenElement?"reduce":"full",document.fullscreenElement?$e("Exit fullscreen","L\xE4mna helsk\xE4rm"):$e("Fullscreen","Helsk\xE4rm"))),et("share").onclick=async()=>{let F=new URL(location.href);F.search="",F.hash="",F.searchParams.set("seed",_.seed);try{await navigator.clipboard.writeText(F.href),G($e("Battle link copied","L\xE4nk till slaget kopierad"))}catch{window.prompt($e("Copy this link","Kopiera l\xE4nken"),F.href)}};let D=et("return"),q=et("victory"),ae=he(),Ae=he();D.querySelector("span").textContent=$e("Return to battle","Tillbaka till slaget")+(t?"":"  \xB7  G");function Ce(){if(!u)return;ne(),L();let F=_.fleets[_.winner].ships[0];i.position.copy(F.pos).multiplyScalar(1.25).add(ve.set(-46,74,158)),i.lookAt(ae),p.setFromQuaternion(i.quaternion,"YXZ"),D.hidden=!0}D.onclick=Ce,et("next").onclick=()=>r(),et("pause").onclick=()=>o(),et("seek").onpointerdown=()=>{E=!0,N=m,o(!0)},et("seek").oninput=F=>a(+F.target.value);let P=()=>{E&&(E=!1,o(N))};window.addEventListener("pointerup",P),window.addEventListener("pointercancel",P);let ee=he(),$=he(),ve=he();function ne(){v=w=-1,b=g=y=0,R=!1,l.clear(),ee.setScalar(0),h.firstChild.style.transform=""}function j(F,fe=!0){u!==F&&(u=F,ne(),L(),et("free").setAttribute("aria-pressed",String(u)),et("director").setAttribute("aria-pressed",String(!u)),et("touch").hidden=!t||!u,u&&(p.setFromQuaternion(i.quaternion,"YXZ"),p.z=0,fe&&G(t?$e("Drag to look \xB7 Left stick to fly","Dra f\xF6r att titta \xB7 Flyg med v\xE4nster spak"):$e("Drag to look \xB7 WASD to fly \xB7 Shift to boost","Dra f\xF6r att titta \xB7 Flyg med WASD \xB7 Shift \xF6kar farten"),3100)))}et("director").onclick=()=>j(!1),et("free").onclick=()=>j(!0),e.addEventListener("pointerdown",F=>{v!==-1||F.button!==0||(v=F.pointerId,e.setPointerCapture(v),S=F.clientX,M=F.clientY)}),e.addEventListener("pointermove",F=>{if(F.pointerId!==v)return;let fe=F.clientX-S,ie=F.clientY-M;if(!u&&Math.hypot(fe,ie)<4)return;u||(j(!0,!1),v=F.pointerId);let I=F.pointerType==="touch"?.0048:.0034;p.y-=fe*I,p.x=ct(p.x-ie*I,-1.555,1.555),S=F.clientX,M=F.clientY}),e.onlostpointercapture=()=>{v=-1},e.addEventListener("wheel",F=>{F.preventDefault(),j(!0,!1),ee.addScaledVector(i.getWorldDirection(ve),-Math.sign(F.deltaY)*55)},{passive:!1}),h.onpointerdown=F=>{w=F.pointerId,h.setPointerCapture(w),ge(F)};function ge(F){if(F.pointerId!==w)return;let fe=h.getBoundingClientRect(),ie=fe.width*.34,I=F.clientX-fe.x-fe.width*.5,K=F.clientY-fe.y-fe.height*.5,ce=Math.hypot(I,K);b=I/Math.max(ie,ce),g=K/Math.max(ie,ce),R=ce>ie*1.52,h.firstChild.style.transform="translate("+b*36+"px,"+g*36+"px)"}h.onpointermove=ge,h.onlostpointercapture=()=>{w=-1,b=g=0,R=!1,h.firstChild.style.transform=""};for(let[F,fe]of[["up",1],["down",-1]])et(F).onpointerdown=ie=>{et(F).setPointerCapture(ie.pointerId),y=fe},et(F).onlostpointercapture=()=>{y=0};let xe=["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE"];document.addEventListener("click",F=>{let fe=F.target.closest("button");F.detail>0&&fe&&fe===document.activeElement&&fe.blur()}),window.addEventListener("keydown",F=>{if(c.open){(F.key==="Escape"||F.code==="Escape")&&(F.preventDefault(),c.close());return}if(!(F.metaKey||F.altKey||F.ctrlKey)&&!(F.code==="Space"&&document.activeElement?.matches("button:focus-visible"))){if(F.code==="Space"&&F.preventDefault(),!F.repeat){if(F.code==="KeyH"&&!document.body.classList.contains("idle")){document.body.classList.add("idle"),d=-1/0;return}L(),F.code==="KeyF"&&j(!u),F.code==="KeyG"&&Ce(),F.code==="KeyM"&&H(),F.code==="Space"&&o(),F.code==="KeyN"&&r(),F.code==="Escape"&&j(!1),F.key==="?"&&c.showModal(),xe.includes(F.code)&&j(!0,!1)}l.add(F.code)}}),window.addEventListener("keyup",F=>l.delete(F.code)),window.addEventListener("blur",()=>{ne(),P()});for(let F of["pointermove","pointerdown","wheel","focusin"])window.addEventListener(F,L,{passive:!0});let Fe=F=>l.has(F)?1:0,ye=new Jn;ye.add(i);let Se;navigator.xr&&isSecureContext&&navigator.xr.isSessionSupported("immersive-vr").then(F=>{et("xr").hidden=!F}).catch(()=>{}),et("xr").onclick=async()=>{try{Se=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]}),n.xr.enabled=!0,n.xr.setReferenceSpaceType("local"),n.xr.setFramebufferScaleFactor(.8),ye.position.copy(i.position),ye.rotation.y=p.setFromQuaternion(i.quaternion,"YXZ").y,i.position.setScalar(0),i.quaternion.identity(),ye.updateMatrixWorld(!0),Se.addEventListener("end",()=>{Se=null,n.xr.enabled=!1,ye.position.setScalar(0),ye.rotation.set(0,0,0),ye.updateMatrixWorld(!0),j(!1),L()},{once:!0}),await n.xr.setSession(Se)}catch(F){Se&&Se.end().catch(()=>{}),G($e("VR unavailable","VR \xE4r inte tillg\xE4ngligt")),console.warn(F)}};function Je(F,fe){if(fe){let ie=Se?.inputSources||[];for(let I of ie){let K=I.gamepad?.axes;if(!K?.length)continue;let ce=K.at(-2),Re=K.at(-1),ue=F*39;I.handedness==="left"?($.set(ce,0,Re),$.length()>.12&&ye.position.addScaledVector($.applyQuaternion(i.quaternion).applyQuaternion(ye.quaternion),ue)):Math.abs(Re)>.11&&(ye.position.y-=Re*ue)}return ye.updateMatrixWorld(!0),!1}return u?(i.quaternion.setFromEuler(p),$.set(Fe("KeyD")-Fe("KeyA")+b,0,Fe("KeyS")-Fe("KeyW")+g),$.applyQuaternion(i.quaternion),$.y+=Fe("KeyQ")-Fe("KeyE")+y,$.clampLength(0,1).multiplyScalar(R||Fe("ShiftLeft")||Fe("ShiftRight")?204:49),ee.lerp($,1-Math.exp(-7*F)),i.position.addScaledVector(ee,F).clampLength(0,1650),Ae.copy(ae).sub(i.position).applyQuaternion(ft.copy(i.quaternion).invert()),D.hidden=i.position.length()<405&&(i.position.length()<155||Ae.z<-.21*Ae.length()),D.hidden||(D.firstElementChild.style.transform="rotate("+Math.atan2(Ae.x,Ae.y)+"rad)"),!1):(D.hidden=!0,!0)}let ft=new dt,Ue=-1;function O(F,fe,ie){x=F,!fe&&!c.open&&ie-d>6300&&!(u&&t)&&!E&&!document.body.classList.contains("idle")&&!document.querySelector("#hud :focus-visible")&&document.body.classList.add("idle"),E||(et("seek").value=String(x),et("seek").style.setProperty("--elapsed",100*x/fn+"%"));let I=x>uo+3.72&&x<168.1;if(I!==z&&(z=I,q.firstElementChild.textContent=I?_.name:"",q.lastElementChild.textContent=I?_.fleets[_.winner].name+$e(" victorious"," segrar"):"",q.classList.toggle("show",I)),Ue!==Math.floor(x*4)){Ue=Math.floor(x*4),et("clock").textContent=Math.floor(x/60)+":"+String(Math.floor(x%60)).padStart(2,"0");for(let K of _.fleets){let ce=et(K.side?"two":"one"),Re=K.ships.reduce((Ve,Te)=>Ve+ +(Te.die>x),0)+K.wings.reduce((Ve,Te)=>Ve+ +(Te.die>x),0),ue=ce.querySelector("b");(+ue.textContent!==Re||!ue.textContent)&&(ue.textContent=String(Re))}}}function we(F){_=F,x=0,Ue=-1,L(),z=!1,et("toast").classList.remove("show"),et("toast").textContent="",q.classList.remove("show"),D.hidden=!0,et("sector").textContent=_.name,document.title=_.name+" \xB7 Armada";for(let fe of _.fleets){let ie=et(fe.side?"two":"one"),I=fe.family?"M1 1 10 6 19 1 16 11 10 18 4 11 3 7 10 12 16 7 10 9Z":"M10 1 20 16 10 11 0 16Z M6 16 10 14 14 16 10 19Z";ie.style.setProperty("--f",fe.light),ie.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="'+I+'"/></svg>'+fe.name+"<b></b>"}Se||j(!1)}function me(F){m=F,L(),gn("pause",m?"play":"pause",m?$e("Play","Spela"):$e("Pause","Pausa"))}return{battle:we,track:Je,pause:me,update:O}}function Vu(){let i,e,t,n,s,r,a,o,l,c,h,p=!1,u=!1,m=.82,x="",_=0,f=!1,d=he(),v=he(),S=he(),M=he(),w=he(),b=(P,ee=1)=>{let $=i.createGain();return $.gain.value=ee,$.connect(P),$};function g(P,ee,$,ve=.55){let ne=i.createBiquadFilter();return ne.type=ee,ne.frequency.value=$,ne.Q.value=ve,ne.connect(P),ne}function y(P,ee){let $=i.createStereoPanner();return $.pan.value=ct(ee,-1,1),$.connect(P),$}function R(P,ee,$,ve,ne,j){let ge=b(P,0),xe=ge.gain;return xe.setValueAtTime(0,ee),xe.linearRampToValueAtTime($,ee+ve),xe.setValueAtTime($,ee+ve+ne),xe.exponentialRampToValueAtTime(1e-5,ee+ve+ne+j),ge}let E=[];function N(P,ee,$,ve){let ne=i.sampleRate,j=bt(P),ge=Math.round($*ne),xe=i.createBuffer(1,ge,ne),Fe=xe.getChannelData(0),ye=0,Se=0,Je=0,ft=0,Ue=.1,O=0,we=0;for(let me=0;me<ge;me++){let F=me/ne,fe=2*j()-1;ye+=.009*(fe-ye),Se+=.061*(fe-Se),Je+=.27*(fe-Je),O+=.0013*(fe-O),we+=.004*(ye-we),ft+=Math.PI*2*ee*(.79+.76*Math.exp(-32*F)+.21*Math.exp(-4*F)+.74*O)/ne;let ie=Math.tanh((3.41*Se+Je+fe*.43)*Math.exp(-F*36)),I=(Math.sin(ft)+.32*Math.sin(ft*1.83+.8)+3.6*ye)*Math.exp(-F*(4.7+ve)),K=Math.tanh(12*we+4.5*ye+Se*.48)*Math.exp(-F*3.86/$),ce=(Je-Se)*(.19+.81*Math.sin(F*84)**8)*Math.exp(-F*3.6);Fe[me]=(ie*.46+I*.74+K*.85+ce*ve*.24)*Math.min(1,F*640)*(1-me/ge),Ue=Math.max(Ue,Math.abs(Fe[me]))}for(let me=0;me<ge;me++)Fe[me]/=Ue;return xe}function B(P,ee,$,ve,ne=1){let j=i.createBufferSource();j.buffer=E[$],j.playbackRate.value=ct(ne,.64,1.56),j.connect(b(P,ve)),j.start(ee)}function z(P,ee,$,ve=0){let ne=i.createBufferSource();return ne.buffer=r,ne.loop=!0,ne.connect(P),ne.start(ee,ve%4),$&&ne.stop(ee+$),ne}function L(){i=new AudioContext({latencyHint:"interactive"});let P=i.sampleRate,ee=bt("armada/reverb");r=i.createBuffer(1,4*P,P);let $=r.getChannelData(0);for(let ye=0;ye<$.length;ye++)$[ye]=ee()*2-1;E.push(N("implosion",43,4.7,.6),N("cannon",63,1.39,3.8),N("impact",54,2.38,1.7),N("flak",87,.68,5.1));let ve=i.createBuffer(2,Math.floor(P*2.7),P);for(let ye=0;ye<2;ye++){let Se=ve.getChannelData(ye);for(let Je=0;Je<Se.length;Je++)Se[Je]=(2*ee()-1)*(1-Je/Se.length)**3.6*Math.min(1,Je/1040)}t=i.createGain(),t.gain.value=0,t.connect(i.destination);let ne=i.createWaveShaper(),j=new Float32Array(4097);for(let ye=0;ye<j.length;ye++)j[ye]=.92*Math.tanh((ye/2048-1)*1.71);ne.curve=j,ne.oversample="2x",ne.connect(t);let ge=g(ne,"lowshelf",111,.7);ge.gain.value=3.4;let xe=g(ge,"peaking",196,.86);xe.gain.value=2.2;let Fe=g(xe,"highpass",24,.66);n=i.createDynamicsCompressor(),n.threshold.value=-14,n.knee.value=10,n.ratio.value=4.2,n.attack.value=.008,n.release.value=.24,n.connect(Fe),a=i.createConvolver(),a.buffer=ve,a.connect(b(n,.29))}function G(P,ee,$){let ve=y(s,0),ne=b(ve,0),j=g(ne,"bandpass",P,ee);return{pan:ve.pan,amp:ne.gain,hz:j.frequency,source:z(j,i.currentTime,0,$)}}function V(){if(e){let P=e;P.gain.setTargetAtTime(0,i.currentTime,.033);for(let ee of[l,c])ee.source.stop(i.currentTime+.3);setTimeout(()=>P.disconnect(),420)}e=b(n),e.connect(a),s=b(e),h=b(e),c=G(390,1.35,.8),l=G(77,.68,2.1),x="",_=0}function H(P,ee){M.subVectors(P.pos,ee.position);let $=Math.max(1,M.length());M.divideScalar($);let ve=ct(125/(125+w.subVectors(P.vel,v).dot(M)),.63,1.64);return{gain:1/(1+($/147)**1.64),pan:M.dot(S)*.94,doppler:ve,dist:$}}function Y(P,ee,$,ve){B(P,ee,0,$*1.72,.79+.09*ve),B(P,ee+.046,2,$*.94,1.02+.18*ve);let ne=g(R(P,ee,$*4.25,.004,.046,1.28),"lowpass",385,1.31);ne.frequency.exponentialRampToValueAtTime(82,ee+.66),z(ne,ee,1.51,ve*2.7),z(g(R(P,ee+.036,$*3.1,.12,.19,2.4),"bandpass",153,.89),ee+.036,2.89,2.79);for(let j of[-1,1]){let ge=y(P,j*.77),xe=j<0?.075:.136,Fe=g(R(ge,ee+xe,$*2.1,.014,.09,1.06),"bandpass",560+j*182,1.1);z(Fe,ee+xe,1.24,2.3+j*.42),z(g(R(ge,ee+xe+.083,$*4.2,.26,.28,4.24),"lowpass",83+j*13,1.14),ee+xe+.083,4.86,1.1+j*.51)}}function D(P,ee,$,ve){let ne=H(P,ee),j=y(s,ne.pan*.82),ge=P.rank===4,xe=(.28+.86*ne.gain)*(ge?1:P.rank===3?.48:.12);if(ve){let Fe=g(R(j,$,xe*1.6,.64,0,.25),"bandpass",78,1.6);Fe.frequency.setValueAtTime(78,$),Fe.frequency.exponentialRampToValueAtTime(1540,$+.65),z(Fe,$,.92,P.id*.37),z(g(R(j,$,xe*4.8,.58,.04,.32),"lowpass",118,1.5),$,.97,2.6)}else{let Fe=g(R(j,$,xe*4.2,.009,.03,2.62),"lowpass",2200,1.25);Fe.frequency.setValueAtTime(2200,$),Fe.frequency.exponentialRampToValueAtTime(55,$+1.34),z(Fe,$,2.78,.41*P.id),z(g(R(j,$,xe*.34,.002,0,.29),"highpass",640),$,.33),B(j,$,0,xe*1.54,P.rank===4?.91:1.16),ge&&Y(j,$,xe*1.12,P.f.side),ge&&z(g(R(j,$+.12,xe*3.1,.19,.04,3.8),"lowpass",112),$+.12,4.14)}}function q(P,ee,$){let ve=H(P,ee),ne=(.17+P.rank*.21)*(.24+.88*ve.gain),j=$+Math.min(.22,ve.dist*53e-5),ge=y(s,ve.pan),xe=.63+P.rank*.76;if(P.rank>=2&&Y(ge,j,ne*(P.rank===4?1.86:1.04),Math.abs(Math.sin(P.id))),P.rank>=2){let ye=y(s,ve.pan*.84),Se=g(R(ye,j,ne*1.53,.002,.048,.5),"bandpass",1180,.73);z(Se,j,.58,P.id*.37);for(let Je of P.breakup.parts)Je.impulse&&(B(ye,j+Je.start,3,ne*.3,1+Je.spin*.57),B(ye,j+Je.after,2,ne*Math.min(.67,Je.impulse*5),.67+Je.spin*.46))}if(P.rank===4){let ye=y(h,ve.pan*.45);Y(ye,j+1.12,1.09,.21);for(let Se=0;Se<9;Se++)B(ye,j+1.55+Se*.193,2,(1-Se/10)*.8,.72+.42*Math.abs(Math.sin(Se)))}let Fe=g(R(ge,j,ne*3.15,.007,.035,xe),"lowpass",1700*ve.doppler,1.1);if(Fe.frequency.setValueAtTime(1700*ve.doppler,j),Fe.frequency.exponentialRampToValueAtTime(88,j+xe*.6),z(Fe,j,xe+.1,P.id*.17),z(g(R(ge,j,ne*4.2,.05,.06,xe*1.62),"lowpass",103),j,xe*1.82,.9),B(ge,j,P.rank>=2?0:2,ne*1.84,(1.13-P.rank*.053)*ve.doppler),P.failure==="magazine")for(let[ye,Se]of[.23,.47,.86,1.14].entries())B(ge,j+Se,1,ne*(1.26-ye*.16),.84+ye*.11);if(P.failure==="drive"&&z(g(R(ge,j,ne*2.7,.05,.44,2.37),"lowpass",570),j,3.1,2.4),P.rank>=2)for(let ye=0;ye<P.rank*2;ye++){let Se=j+.13+ye*.18+.075*Math.sin(ye+P.id),Je=g(R(ge,Se,ne*(1.1-ye*.086),.006,.032,.87),"lowpass",300+750*Math.abs(Math.sin(P.id+ye)));z(Je,Se,1.02,ye*.39)}}function ae(P,ee,$,ve){let ne=H(ve?P.target:P.gun,ee),j=y(s,ne.pan),ge=$+Math.min(.24,ne.dist*44e-5),xe=(.087+.91*ne.gain)*(P.broadside?.89:P.kind==="bolt"?.48:.98),Fe=P.kind==="rail"||P.kind==="missile",ye=g(j,"lowpass",Math.max(360,5800/(1+ne.dist*.018)),.71);if(ve){if(B(ye,ge,Fe?2:3,xe*(Fe?1.09:.48),ne.doppler),P.kind==="flak")for(let Se=1;Se<=6;Se++)B(ye,ge+Se*.047,3,xe*.29,.86+Se*.089)}else if(P.kind==="missile"||P.kind==="gravity")z(g(R(ye,ge,xe*1.39,.05,.21,1.2),"lowpass",690,1.2),ge,1.53),B(ye,ge,1,xe*.59,.87);else if(P.kind==="lance"||P.kind==="ion"){let Se=P.kind==="lance"?.62:.19;z(g(R(ye,ge,xe*1.27,.022,Se,.54),"bandpass",291,1.26),ge,Se+.63),z(g(R(ye,ge,xe*2.73,.014,Se,.72),"lowpass",139,1.45),ge,Se+.8),B(ye,ge,1,xe*.84,.84)}else{let Se=P.kind==="bolt";if(B(ye,ge,Se?3:1,xe*(Se?.32:Fe?1.36:.82),ne.doppler),P.kind==="rail"||P.broadside){let Je=g(R(ye,ge,xe*2.74,.005,.033,1.26),"lowpass",352,1.53);Je.frequency.exponentialRampToValueAtTime(73,ge+.71),z(Je,ge,1.43,P.gun.id*.16),B(ye,ge+.033,2,xe*.78,.81)}!Se&&!Fe&&B(ye,ge+.083,1,xe*.36,ne.doppler*1.16)}}function Ae(P,ee,$,ve,ne){if(!p||u||!i)return;let j=i.currentTime;f&&(V(),f=!1);let ge=o.kills.at(-1).die,xe=ge-ee,Fe=xe>0&&xe<.58?.034:1;s.gain.setTargetAtTime(Fe,j,Fe<1?.06:.012),x!==ne||ve===0?v.setScalar(0):v.subVectors($.position,d).multiplyScalar(1/ve).clampLength(0,75),d.copy($.position),x=ne,S.set(1,0,0).applyQuaternion($.quaternion);let ye=null,Se=1/0;for(let Ue of o.ships)if(Ue.arrive-.67>P&&Ue.arrive-.67<=ee&&(Ue.rank>=3||Ue.id%4===0)&&D(Ue,$,j,!0),Ue.arrive>P&&Ue.arrive<=ee&&D(Ue,$,j,!1),Ue.depart-.67>P&&Ue.depart-.67<=ee&&D(Ue,$,j,!0),Ue.depart>P&&Ue.depart<=ee&&D(Ue,$,j,!1),Ue.die>P&&Ue.die<=ee&&q(Ue,$,j),ee>=Ue.arrive&&ee<Ue.die&&ee<Ue.depart){let O=$.position.distanceTo(Ue.pos)/Ue.length;O<Se&&(Se=O,ye=Ue)}if(ye){let Ue=H(ye,$);l.amp.setTargetAtTime(.23+1.21/(1+Se*Se),j,.32),l.hz.setTargetAtTime((57+ye.id%19)*Ue.doppler,j,.21),l.pan.setTargetAtTime(Ue.pan*.6,j,.43)}else l.amp.setTargetAtTime(0,j,.2);for(let Ue of o.collisions){if(Ue.t<=P||Ue.t>ee)continue;let O=H(Ue.u,$),we=y(s,O.pan),me=.16+.96*O.gain;B(we,j,2,me,.78);for(let F=0;F<5;F++)B(we,j+.03+F*.047,3,me*(.45-F*.07),.84+F*.12);z(g(R(we,j,me*1.28,.018,.04,1.37),"bandpass",762,.74),j,1.52,Ue.u.id*.1)}for(let Ue of o.wells)if(Ue.t>=P&&Ue.t<ee){let O=H(Ue.source,$),we=y(s,O.pan),me=.42+O.gain;z(g(R(we,j,me*3.5,2.83,.045,.36),"lowpass",118,1.56),j,3.43,2.1),Y(we,j+3.09,me*1.04,.17)}for(let Ue=gs(o.events,P-5);Ue<o.events.length&&o.events[Ue].t<ee;Ue++){let O=o.events[Ue];O.blocked||(O.t>=P&&(j>_+.071||O.kill)&&(ae(O,$,j,!1),_=j),O.end>P&&O.end<=ee&&!O.kill&&ae(O,$,j,!0))}let Je=null,ft=1/0;for(let Ue of o.fighters){if(ee<Ue.arrive)continue;if(ee>=Ue.die){Ue.die>P&&Ue.pos.distanceToSquared($.position)<3900&&q(Ue,$,j);continue}let O=Ue.pos.distanceToSquared($.position);O<ft&&(Je=Ue,ft=O)}if(Je){let Ue=H(Je,$);c.amp.setTargetAtTime(.82/(1+ft/380),j,.11),c.hz.setTargetAtTime(274*Ue.doppler,j,.095),c.pan.setTargetAtTime(Ue.pan,j,.09)}else c.amp.setTargetAtTime(0,j,.17)}async function Ce(){return i||L(),p=!p,p&&(await i.resume(),f=!0,u&&await i.suspend()),t.gain.setTargetAtTime(p?m:0,i.currentTime,.029),p||setTimeout(()=>{p||i.suspend()},240),p}return{toggle:Ce,update:Ae,seek(){f=!0},battle(P){o=P,f=!0},pause(P){u=P,p&&(P?i.suspend():i.resume())},volume(P){m=P,p&&t&&t.gain.setTargetAtTime(m,i.currentTime,.04)},status(){return p?i.state:"off"},record(){let P=i.createMediaStreamDestination();return t.connect(P),P.stream}}}var Ti=i=>document.getElementById(i),pr=new URLSearchParams(location.search),Gu=matchMedia("(pointer:coarse)").matches,mr=Gu||innerWidth<700,gr=Ti("space");function Mo(i){Ti("splash").hidden=!0,Ti("hud").hidden=!0,Ti("error").hidden=!1,Ti("error").textContent=i}async function vx(){let i=gr.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!i){Mo("Armada needs WebGL 2. Enable hardware acceleration or try a different browser.");return}let e=new ro({canvas:gr,context:i,alpha:!1});e.info.autoReset=!1,e.debug.onShaderError=(Ce,P,ee,$)=>{let ve=[Ce.getProgramInfoLog(P),Ce.getShaderInfoLog(ee),Ce.getShaderInfoLog($)].join(" ");console.error(ve),Mo("Unable to render the scene. "+ve)};let t=new Os,n=new Jt(49,innerWidth/innerHeight,.16,9e3),s=Fu(e),r=fu(),a=Vu(),o=ku({eye:n,canvas:gr,touch:Gu,renderer:e,audio:a,next:G,seek:L,toggle:z}),l,c,h,p,u,m=0,x=1,_=0,f=!1,d=!0,v,S=0,M=0,w=0,b=0,g=0,y,R=4,E=pr.has("test"),N={};function B(){let Ce=Math.min(devicePixelRatio,mr?1.5:1.55,Math.sqrt((mr?122e4:374e4)/(innerWidth*innerHeight)));n.aspect=innerWidth/innerHeight,n.updateProjectionMatrix(),y=Math.max(2,Math.round(innerHeight*Ce*x)),e.xr.isPresenting||s.resize(Math.max(2,Math.round(innerWidth*Ce*x)),y,!mr&&x>.9)}function z(Ce=!f){f=Ce,o.pause(f),a.pause(f),m=0}function L(Ce){_=ct(Ce,0,fn-.01),a.seek(_)}function G(Ce=Hl()){let P=new URL(location.href);P.searchParams.set("seed",Ce),history.replaceState(null,"",P),c?.dispose(),h?.dispose(),p?.dispose(),l=cu(Ce),c=pu(t,e,l,r,mr),h=Lu(t,l,e),p=Uu(t,l,r),u=Bu(l),_=0,a.battle(l),o.battle(l),m=0,R=4,M=S=0,z(!1)}let V=[],H=[],Y=[],D=new qt,q=pr.has("bench")&&i.getExtension("EXT_disjoint_timer_query_webgl2");function ae(Ce){if(!(E||document.hidden||Ce<=0||e.xr.isPresenting)){if(R>0){R--;return}if(M+=Math.min(.55,Ce),S++,M>=1.55){w=S/M,S=M=0,b=w<53?b+1:0,g=w>55?g+1:0;let P=x;(b>=2||w<22)&&(P=Math.max(.5,x*(w<35?.73:.88))),g>=6&&(P=Math.min(1,x+.056)),P!==x&&(x=P,B(),b=g=0)}}}function Ae(Ce){let P=e.xr.isPresenting,ee=m?Math.max(0,(Ce-m)/1e3):0;m=Ce;let $=Math.min(.25,ee);ae(ee);let ve=_;f||(_+=$*u.speed(_)),_>=fn&&G(),uu(l,_),Ru(l,_),v=o.track($,P)?u.update(n,_):P?"xr":"free",P||n.updateWorldMatrix(!0,!1);let ne=x<.83||mr||P;e.info.reset(),c.update(_,P),P&&(n.getWorldPosition(D.position),n.getWorldQuaternion(D.quaternion));let j=P?D:n,ge=p.update(_,j,y,ne,P);if(h.update(_,P,ge,j,y,ne),f||a.update(ve,_,j,$,v),q&&Y.length<20){let xe=i.createQuery();i.beginQuery(q.TIME_ELAPSED_EXT,xe),Y.push(xe)}if(P?e.render(t,n):s.render(t,n,l.sun,1-gt(_,fn-2.2,fn),l.wells.find(xe=>_>=xe.t&&_<xe.t+fr),ge,_,p.shockwave),q)for(i.getQuery(q.TIME_ELAPSED_EXT,i.CURRENT_QUERY)&&i.endQuery(q.TIME_ELAPSED_EXT);Y.length&&i.getQueryParameter(Y[0],i.QUERY_RESULT_AVAILABLE);){let xe=Y.shift();!i.getParameter(q.GPU_DISJOINT_EXT)&&H.length<36e3&&H.push(i.getQueryParameter(xe,i.QUERY_RESULT)/1e6),i.deleteQuery(xe)}o.update(_,f,Ce),d&&(Ti("splash").style.opacity=0,setTimeout(()=>Ti("splash").hidden=!0,550),d=!1),Object.assign(N,{t:_,mode:v,paused:f,scale:x,average:w,seed:l.seed,draws:e.info.render.calls,triangles:e.info.render.triangles,hdr:s.hdr,flashes:ge[0].power+ge[1].power,audio:a.status(),camera:j.position.toArray()}),pr.has("bench")&&ee>0&&V.length<36e3&&V.push(ee*1e3)}window.addEventListener("resize",B),document.addEventListener("visibilitychange",()=>{m=0,a.pause(document.hidden||f)}),gr.addEventListener("webglcontextlost",Ce=>{Ce.preventDefault(),Mo("Graphics context lost. Reconnecting\u2026")}),gr.addEventListener("webglcontextrestored",()=>location.reload()),e.xr.addEventListener("sessionend",B),B(),G(pr.get("seed")?.slice(0,64)||Hl()),(E||pr.has("bench"))&&(window.armada={stats:N,metrics:V,gpu:H,frame(Ce){E&&(L(Ce),m=0,Ae(performance.now()))},next:G,get world(){return l},eye:n,renderer:e,audio:a,ui:o}),E?(Ae(0),Ti("splash").hidden=!0):e.setAnimationLoop(Ae)}vx().catch(i=>{console.error(i),Mo(String(i))});
