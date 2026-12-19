/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Xc=0,nl=1,qc=2;var js=1,Yc=2,ms=3,Ti=0,Vt=1,nn=2,zi=0,Ai=1,er=2,il=3,sl=4,Zc=5;var ki=100,Jc=101,Kc=102,$c=103,Qc=104,jc=200,eh=201,th=202,nh=203,rl=204,al=205,ih=206,sh=207,rh=208,ah=209,oh=210,lh=211,ch=212,hh=213,uh=214,Zr=0,Jr=1,Kr=2,os=3,$r=4,Qr=5,jr=6,ea=7,ol=0,dh=1,fh=2,Bn=0,ll=1,cl=2,hl=3,ul=4,dl=5,fl=6,pl=7;var ml=300,Vi=301,gs=302,Sa=303,ba=304,jn=1e3,Un=1001,ta=1002,Ct=1003,ph=1004;var tr=1005;var Lt=1006,wa=1007;var un=1008;var $t=1009,gl=1010,xl=1011,xs=1012,Ta=1013,Qt=1014,sn=1015,dn=1016,Aa=1017,Ea=1018,Gi=1020,_l=35902,vl=35899,yl=1021,Ml=1022,fn=1023,ei=1026,si=1027,Ca=1028,Ra=1029,zn=1030,Ia=1031;var Pa=1033,nr=33776,ir=33777,sr=33778,rr=33779,La=35840,Da=35841,Na=35842,Ua=35843,Fa=36196,Oa=37492,Ba=37496,za=37488,ka=37489,ar=37490,Va=37491,Ga=37808,Ha=37809,Wa=37810,Xa=37811,qa=37812,Ya=37813,Za=37814,Ja=37815,Ka=37816,$a=37817,Qa=37818,ja=37819,eo=37820,to=37821,no=36492,io=36494,so=36495,ro=36283,ao=36284,or=36285,oo=36286;var Os=2300,na=2301,qr=2302,Ko=2303,$o=2400,Qo=2401,jo=2402;var mh=3200;var Sl=0,gh=1,ri="",on="srgb",Bs="srgb-linear",zs="linear",gt="srgb";var Yr=7680;var xh=519,_h=512,vh=513,yh=514,bl=515,Mh=516,Sh=517,wl=518,Tl=519,bh=35044,Hi=35048;var Al="300 es",vn=2e3,ks=2001;function fd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function pd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wh(){let i=Vs("canvas");return i.style.display="block",i}var Mc={},ls=null;function El(...i){let e="THREE."+i.shift();ls?ls("log",e,...i):console.log(e,...i)}function Th(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=Th(i);let e="THREE."+i.shift();if(ls)ls("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=Th(i);let e="THREE."+i.shift();if(ls)ls("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ns(...i){let e=i.join(" ");e in Mc||(Mc[e]=!0,Je(...i))}function Ah(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Eh={[Zr]:Zr,[Kr]:jr,[$r]:$r,[os]:Qr,[Jr]:Jr,[jr]:Kr,[ea]:ea,[Qr]:os},Fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sc=1234567,Us=Math.PI/180,cs=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function Cl(i,e){return(i%e+e)%e}function md(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function gd(i,e,t){return i!==e?(t-i)/(e-i):0}function Fs(i,e,t){return(1-t)*i+t*e}function xd(i,e,t,n){return Fs(i,e,1-Math.exp(-t*n))}function _d(i,e=1){return e-Math.abs(Cl(i,e*2)-e)}function vd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function yd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Md(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Sd(i,e){return i+Math.random()*(e-i)}function bd(i){return i*(.5-Math.random())}function wd(i){i!==void 0&&(Sc=i);let e=Sc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Td(i){return i*Us}function Ad(i){return i*cs}function Ed(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Cd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Rl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),p=r((e-n)/2),u=a((e-n)/2),m=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*p,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*p,o*c);break;case"ZXZ":i.set(l*p,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*x,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*x,o*c);break;case"ZYZ":i.set(l*x,l*m,o*h,o*c);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Il(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ch(i,e){if(e.constructor===Float32Array)return i;let t=Il(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Rh(i,e){if(e.constructor===Float32Array)return i;let t=Il(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Wi={DEG2RAD:Us,RAD2DEG:cs,generateUUID:_s,clamp:ht,euclideanModulo:Cl,mapLinear:md,inverseLerp:gd,lerp:Fs,damp:xd,pingpong:_d,smoothstep:vd,smootherstep:yd,randInt:Md,randFloat:Sd,randFloatSpread:bd,seededRandom:wd,degToRad:Td,radToDeg:Ad,isPowerOfTwo:Ed,ceilPowerOfTwo:Cd,floorPowerOfTwo:Rl,setQuaternionFromProperEuler:Rd,normalize:Rh,denormalize:Ch},rt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},at=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],u=r[a+0],m=r[a+1],x=r[a+2],v=r[a+3];if(p!==v||l!==u||c!==m||h!==x){let d=l*u+c*m+h*x+p*v;d<0&&(u=-u,m=-m,x=-x,v=-v,d=-d);let f=1-o;if(d<.9995){let _=Math.acos(d),y=Math.sin(_);f=Math.sin(f*_)/y,o=Math.sin(o*_)/y,l=l*f+u*o,c=c*f+m*o,h=h*f+x*o,p=p*f+v*o}else{l=l*f+u*o,c=c*f+m*o,h=h*f+x*o,p=p*f+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=_,c*=_,h*=_,p*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[a],u=r[a+1],m=r[a+2],x=r[a+3];return e[t]=o*x+h*p+l*m-c*u,e[t+1]=l*x+h*u+c*p-o*m,e[t+2]=c*x+h*m+o*u-l*p,e[t+3]=h*x-o*p-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(r/2),u=l(n/2),m=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*p+c*m*x,this._y=c*m*p-u*h*x,this._z=c*h*x+u*m*p,this._w=c*h*p-u*m*x;break;case"YXZ":this._x=u*h*p+c*m*x,this._y=c*m*p-u*h*x,this._z=c*h*x-u*m*p,this._w=c*h*p+u*m*x;break;case"ZXY":this._x=u*h*p-c*m*x,this._y=c*m*p+u*h*x,this._z=c*h*x+u*m*p,this._w=c*h*p-u*m*x;break;case"ZYX":this._x=u*h*p-c*m*x,this._y=c*m*p+u*h*x,this._z=c*h*x-u*m*p,this._w=c*h*p+u*m*x;break;case"YZX":this._x=u*h*p+c*m*x,this._y=c*m*p+u*h*x,this._z=c*h*x-u*m*p,this._w=c*h*p-u*m*x;break;case"XZY":this._x=u*h*p-c*m*x,this._y=c*m*p-u*h*x,this._z=c*h*x+u*m*p,this._w=c*h*p+u*m*x;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],u=n+o+p;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ne=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Po.copy(this).projectOnVector(e),this.sub(Po)}reflect(e){return this.sub(Po.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Po=new ne,bc=new at,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],u=n[2],m=n[5],x=n[8],v=s[0],d=s[3],f=s[6],_=s[1],y=s[4],M=s[7],T=s[2],b=s[5],g=s[8];return r[0]=a*v+o*_+l*T,r[3]=a*d+o*y+l*b,r[6]=a*f+o*M+l*g,r[1]=c*v+h*_+p*T,r[4]=c*d+h*y+p*b,r[7]=c*f+h*M+p*g,r[2]=u*v+m*_+x*T,r[5]=u*d+m*y+x*b,r[8]=u*f+m*M+x*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,u=o*l-h*r,m=c*r-a*l,x=t*p+n*u+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=p*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=m*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ns("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lo.makeScale(e,t)),this}rotate(e){return Ns("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lo.makeRotation(-e)),this}translate(e,t){return Ns("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Lo=new $e,wc=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tc=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Id(){let i={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bs]:{primaries:e,whitePoint:n,transfer:zs,toXYZ:wc,fromXYZ:Tc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:wc,fromXYZ:Tc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var ct=Id();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qi,ia=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qi===void 0&&(qi=Vs("canvas")),qi.width=e.width,qi.height=e.height;let s=qi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qn(t[n]/255)*255):t[n]=Qn(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pd=0,hs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Do(s[a].image)):r.push(Do(s[a]))}else r=Do(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Do(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var Ld=0,No=new ne,en=class i extends Fn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Un,s=Un,r=Lt,a=un,o=fn,l=$t,c=i.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=_s(),this.name="",this.source=new hs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(No).x}get height(){return this.source.getSize(No).y}get depth(){return this.source.getSize(No).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ml)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jn:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jn:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=ml;en.DEFAULT_ANISOTROPY=1;var wt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],u=l[1],m=l[5],x=l[9],v=l[2],d=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-v)<.01&&Math.abs(x-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+v)<.1&&Math.abs(x+d)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,M=(m+1)/2,T=(f+1)/2,b=(h+u)/4,g=(p+v)/4,w=(x+d)/4;return y>M&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=g/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=g/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((d-x)*(d-x)+(p-v)*(p-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(d-x)/_,this.y=(p-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sa=class extends Fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new hs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dt=class extends sa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Gs=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ra=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,p,u,m,x,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,p,u,m,x,v,d)}set(e,t,n,s,r,a,o,l,c,h,p,u,m,x,v,d){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=p,f[14]=u,f[3]=m,f[7]=x,f[11]=v,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Yi.setFromMatrixColumn(e,0).length(),r=1/Yi.setFromMatrixColumn(e,1).length(),a=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let u=a*h,m=a*p,x=o*h,v=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=m+x*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=x+m*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,m=l*p,x=c*h,v=c*p;t[0]=u+v*o,t[4]=x*o-m,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=m*o-x,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,m=l*p,x=c*h,v=c*p;t[0]=u-v*o,t[4]=-a*p,t[8]=x+m*o,t[1]=m+x*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,m=a*p,x=o*h,v=o*p;t[0]=l*h,t[4]=x*c-m,t[8]=u*c+v,t[1]=l*p,t[5]=v*c+u,t[9]=m*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,m=a*c,x=o*l,v=o*c;t[0]=l*h,t[4]=v-u*p,t[8]=x*p+m,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*p+x,t[10]=u-v*p}else if(e.order==="XZY"){let u=a*l,m=a*c,x=o*l,v=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=u*p+v,t[5]=a*h,t[9]=m*p-x,t[2]=x*p-m,t[6]=o*h,t[10]=v*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dd,e,Nd)}lookAt(e,t,n){let s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),mi.crossVectors(n,rn),mi.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),mi.crossVectors(n,rn)),mi.normalize(),Tr.crossVectors(rn,mi),s[0]=mi.x,s[4]=Tr.x,s[8]=rn.x,s[1]=mi.y,s[5]=Tr.y,s[9]=rn.y,s[2]=mi.z,s[6]=Tr.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],u=n[9],m=n[13],x=n[2],v=n[6],d=n[10],f=n[14],_=n[3],y=n[7],M=n[11],T=n[15],b=s[0],g=s[4],w=s[8],I=s[12],E=s[1],P=s[5],O=s[9],z=s[13],U=s[2],q=s[6],ee=s[10],G=s[14],F=s[3],D=s[7],H=s[11],ie=s[15];return r[0]=a*b+o*E+l*U+c*F,r[4]=a*g+o*P+l*q+c*D,r[8]=a*w+o*O+l*ee+c*H,r[12]=a*I+o*z+l*G+c*ie,r[1]=h*b+p*E+u*U+m*F,r[5]=h*g+p*P+u*q+m*D,r[9]=h*w+p*O+u*ee+m*H,r[13]=h*I+p*z+u*G+m*ie,r[2]=x*b+v*E+d*U+f*F,r[6]=x*g+v*P+d*q+f*D,r[10]=x*w+v*O+d*ee+f*H,r[14]=x*I+v*z+d*G+f*ie,r[3]=_*b+y*E+M*U+T*F,r[7]=_*g+y*P+M*q+T*D,r[11]=_*w+y*O+M*ee+T*H,r[15]=_*I+y*z+M*G+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],u=e[10],m=e[14],x=e[3],v=e[7],d=e[11],f=e[15],_=l*m-c*u,y=o*m-c*p,M=o*u-l*p,T=a*m-c*h,b=a*u-l*h,g=a*p-o*h;return t*(v*_-d*y+f*M)-n*(x*_-d*T+f*b)+s*(x*y-v*T+f*g)-r*(x*M-v*b+d*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],u=e[10],m=e[11],x=e[12],v=e[13],d=e[14],f=e[15],_=t*o-n*a,y=t*l-s*a,M=t*c-r*a,T=n*l-s*o,b=n*c-r*o,g=s*c-r*l,w=h*v-p*x,I=h*d-u*x,E=h*f-m*x,P=p*d-u*v,O=p*f-m*v,z=u*f-m*d,U=_*z-y*O+M*P+T*E-b*I+g*w;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/U;return e[0]=(o*z-l*O+c*P)*q,e[1]=(s*O-n*z-r*P)*q,e[2]=(v*g-d*b+f*T)*q,e[3]=(u*b-p*g-m*T)*q,e[4]=(l*E-a*z-c*I)*q,e[5]=(t*z-s*E+r*I)*q,e[6]=(d*M-x*g-f*y)*q,e[7]=(h*g-u*M+m*y)*q,e[8]=(a*O-o*E+c*w)*q,e[9]=(n*E-t*O-r*w)*q,e[10]=(x*b-v*M+f*_)*q,e[11]=(p*M-h*b-m*_)*q,e[12]=(o*I-a*P-l*w)*q,e[13]=(t*P-n*I+s*w)*q,e[14]=(v*y-x*T-d*_)*q,e[15]=(h*T-p*y+u*_)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,p=o+o,u=r*c,m=r*h,x=r*p,v=a*h,d=a*p,f=o*p,_=l*c,y=l*h,M=l*p,T=n.x,b=n.y,g=n.z;return s[0]=(1-(v+f))*T,s[1]=(m+M)*T,s[2]=(x-y)*T,s[3]=0,s[4]=(m-M)*b,s[5]=(1-(u+f))*b,s[6]=(d+_)*b,s[7]=0,s[8]=(x+y)*g,s[9]=(d-_)*g,s[10]=(1-(u+v))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Yi.set(s[0],s[1],s[2]).length(),o=Yi.set(s[4],s[5],s[6]).length(),l=Yi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wn.copy(this);let c=1/a,h=1/o,p=1/l;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=p,wn.elements[9]*=p,wn.elements[10]*=p,t.setFromRotationMatrix(wn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=vn,l=!1){let c=this.elements,h=2*r/(t-e),p=2*r/(n-s),u=(t+e)/(t-e),m=(n+s)/(n-s),x,v;if(l)x=r/(a-r),v=a*r/(a-r);else if(o===vn)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ks)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=vn,l=!1){let c=this.elements,h=2/(t-e),p=2/(n-s),u=-(t+e)/(t-e),m=-(n+s)/(n-s),x,v;if(l)x=1/(a-r),v=a/(a-r);else if(o===vn)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===ks)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yi=new ne,wn=new pt,Dd=new ne(0,0,0),Nd=new ne(1,1,1),mi=new ne,Tr=new ne,rn=new ne,Ac=new pt,Ec=new at,yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],u=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ac.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ac,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ec.setFromEuler(this),this.setFromQuaternion(Ec,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Hs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ud=0,Cc=new ne,Zi=new at,qn=new pt,Ar=new ne,Cs=new ne,Fd=new ne,Od=new at,Rc=new ne(1,0,0),Ic=new ne(0,1,0),Pc=new ne(0,0,1),Lc={type:"added"},Bd={type:"removed"},Ji={type:"childadded",child:null},Uo={type:"childremoved",child:null},Yt=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ne,t=new yn,n=new at,s=new ne(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new $e}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis(Rc,e)}rotateY(e){return this.rotateOnAxis(Ic,e)}rotateZ(e){return this.rotateOnAxis(Pc,e)}translateOnAxis(e,t){return Cc.copy(e).applyQuaternion(this.quaternion),this.position.add(Cc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rc,e)}translateY(e){return this.translateOnAxis(Ic,e)}translateZ(e){return this.translateOnAxis(Pc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ar.copy(e):Ar.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Cs,Ar,this.up):qn.lookAt(Ar,Cs,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(qn),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bd),Uo.child=e,this.dispatchEvent(Uo),Uo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,e,Fd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,Od,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),u=a(e.skeletons),m=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yt.DEFAULT_UP=new ne(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},zd={type:"move"},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let d=t.getJointPose(v,n),f=this._getHandJoint(c,v);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),m=.02,x=.005;c.inputState.pinching&&u>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $n;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Er={h:0,s:0,l:0};function Fo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=Cl(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Fo(a,r,e+1/3),this.g=Fo(a,r,e),this.b=Fo(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=on){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let n=Ih[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return ct.workingToColorSpace(qt.copy(this),e),Math.round(ht(qt.r*255,0,255))*65536+Math.round(ht(qt.g*255,0,255))*256+Math.round(ht(qt.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(qt.copy(this),t);let n=qt.r,s=qt.g,r=qt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=on){ct.workingToColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,s=qt.b;return e!==on?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Er);let n=Fs(gi.h,Er.h,t),s=Fs(gi.s,Er.s,t),r=Fs(gi.l,Er.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Ke;Ke.NAMES=Ih;var Ws=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Tn=new ne,Yn=new ne,Oo=new ne,Zn=new ne,Ki=new ne,$i=new ne,Dc=new ne,Bo=new ne,zo=new ne,ko=new ne,Vo=new wt,Go=new wt,Ho=new wt,Nn=class i{constructor(e=new ne,t=new ne,n=new ne){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Tn.subVectors(e,t),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Tn.subVectors(s,t),Yn.subVectors(n,t),Oo.subVectors(e,t);let a=Tn.dot(Tn),o=Tn.dot(Yn),l=Tn.dot(Oo),c=Yn.dot(Yn),h=Yn.dot(Oo),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,m=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Vo.setScalar(0),Go.setScalar(0),Ho.setScalar(0),Vo.fromBufferAttribute(e,t),Go.fromBufferAttribute(e,n),Ho.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Vo,r.x),a.addScaledVector(Go,r.y),a.addScaledVector(Ho,r.z),a}static isFrontFacing(e,t,n,s){return Tn.subVectors(n,t),Yn.subVectors(e,t),Tn.cross(Yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Tn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ki.subVectors(s,n),$i.subVectors(r,n),Bo.subVectors(e,n);let l=Ki.dot(Bo),c=$i.dot(Bo);if(l<=0&&c<=0)return t.copy(n);zo.subVectors(e,s);let h=Ki.dot(zo),p=$i.dot(zo);if(h>=0&&p<=h)return t.copy(s);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ki,a);ko.subVectors(e,r);let m=Ki.dot(ko),x=$i.dot(ko);if(x>=0&&m<=x)return t.copy(r);let v=m*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector($i,o);let d=h*x-m*p;if(d<=0&&p-h>=0&&m-x>=0)return Dc.subVectors(r,s),o=(p-h)/(p-h+(m-x)),t.copy(s).addScaledVector(Dc,o);let f=1/(d+v+u);return a=v*f,o=u*f,t.copy(n).addScaledVector(Ki,a).addScaledVector($i,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tn=class{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cr.copy(n.boundingBox)),Cr.applyMatrix4(e.matrixWorld),this.union(Cr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rs),Rr.subVectors(this.max,Rs),Qi.subVectors(e.a,Rs),ji.subVectors(e.b,Rs),es.subVectors(e.c,Rs),xi.subVectors(ji,Qi),_i.subVectors(es,ji),Li.subVectors(Qi,es);let t=[0,-xi.z,xi.y,0,-_i.z,_i.y,0,-Li.z,Li.y,xi.z,0,-xi.x,_i.z,0,-_i.x,Li.z,0,-Li.x,-xi.y,xi.x,0,-_i.y,_i.x,0,-Li.y,Li.x,0];return!Wo(t,Qi,ji,es,Rr)||(t=[1,0,0,0,1,0,0,0,1],!Wo(t,Qi,ji,es,Rr))?!1:(Ir.crossVectors(xi,_i),t=[Ir.x,Ir.y,Ir.z],Wo(t,Qi,ji,es,Rr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Jn=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],An=new ne,Cr=new tn,Qi=new ne,ji=new ne,es=new ne,xi=new ne,_i=new ne,Li=new ne,Rs=new ne,Rr=new ne,Ir=new ne,Di=new ne;function Wo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Di.fromArray(i,r);let o=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),l=e.dot(Di),c=t.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var It=new ne,Pr=new rt,kd=0,Cn=class extends Fn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bh,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=e!==void 0?Il(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyMatrix3(e),this.setXY(t,Pr.x,Pr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ch(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rh(e,this.array)}};var Xs=class extends Cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qs=class extends Cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends Cn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vd=new tn,Is=new ne,Xo=new ne,On=class{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Is.subVectors(e,this.center);let t=Is.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Is,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Is.copy(e.center).add(Xo)),this.expandByPoint(Is.copy(e.center).sub(Xo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gd=0,_n=new pt,qo=new Yt,ts=new ne,an=new tn,Ps=new tn,zt=new ne,ln=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fd(e)?qs:Xs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return qo.lookAt(e),qo.updateMatrix(),this.applyMatrix4(qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ps.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(an.min,Ps.min),an.expandByPoint(zt),zt.addVectors(an.max,Ps.max),an.expandByPoint(zt)):(an.expandByPoint(Ps.min),an.expandByPoint(Ps.max))}an.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(zt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)zt.fromBufferAttribute(o,c),l&&(ts.fromBufferAttribute(e,c),zt.add(ts)),s=Math.max(s,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new ne,l[I]=new ne;let h=new ne,p=new ne,u=new ne,m=new rt,x=new rt,v=new rt,d=new ne,f=new ne;function _(I,E,P){c[I]=c[E]=c[P]=1,h.fromBufferAttribute(n,I),p.fromBufferAttribute(n,E),u.fromBufferAttribute(n,P),m.fromBufferAttribute(r,I),x.fromBufferAttribute(r,E),v.fromBufferAttribute(r,P),p.sub(h),u.sub(h),x.sub(m),v.sub(m);let O=1/(x.x*v.y-v.x*x.y);isFinite(O)&&(d.copy(p).multiplyScalar(v.y).addScaledVector(u,-x.y).multiplyScalar(O),f.copy(u).multiplyScalar(x.x).addScaledVector(p,-v.x).multiplyScalar(O),o[I].add(d),o[E].add(d),o[P].add(d),l[I].add(f),l[E].add(f),l[P].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,E=y.length;I<E;++I){let P=y[I],O=P.start,z=P.count;for(let U=O,q=O+z;U<q;U+=3)_(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new ne,T=new ne,b=new ne,g=new ne;function w(I){b.fromBufferAttribute(s,I),g.copy(b);let E=o[I];M.copy(E),M.sub(b.multiplyScalar(b.dot(E))).normalize(),T.crossVectors(g,E);let O=T.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,O)}for(let I=0,E=n.count;I<E;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new ne,r=new ne,a=new ne,o=new ne,l=new ne,c=new ne,h=new ne,p=new ne;if(e)for(let u=0,m=e.count;u<m;u+=3){let x=e.getX(u+0),v=e.getX(u+1),d=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,d),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,m=t.count;u<m;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),m=0,x=0;for(let v=0,d=l.length;v<d;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let f=0;f<h;f++)u[x++]=c[m++]}return new Cn(u,h,p)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let u=c[h],m=e(u,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let m=c[p];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let u=0,m=p.length;u<m;u++)h.push(p[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yo=new ne,Hd=new ne,Wd=new $e,En=class{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Yo.subVectors(n,t).cross(Hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Yo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wd.getNormalMatrix(e),s=this.coplanarPoint(Yo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xd=0,Fi=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=Ai,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=al,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yr,this.stencilZFail=Yr,this.stencilZPass=Yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new En().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Kn=new ne,Zo=new ne,Lr=new ne,Dr=new ne,ds=class{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Zo.copy(e).add(t).multiplyScalar(.5),Lr.copy(t).sub(e).normalize(),Dr.copy(this.origin).sub(Zo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Lr),o=Dr.dot(this.direction),l=-Dr.dot(Lr),c=Dr.lengthSq(),h=Math.abs(1-a*a),p,u,m,x;if(h>0)if(p=a*l-o,u=a*o-l,x=r*h,p>=0)if(u>=-x)if(u<=x){let v=1/h;p*=v,u*=v,m=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=r,p=Math.max(0,-(a*u+o)),m=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(a*u+o)),m=-p*p+u*(u+2*l)+c;else u<=-x?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+u*(u+2*l)+c):u<=x?(p=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+u*(u+2*l)+c);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),m=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Zo).addScaledVector(Lr,u),m}intersectSphere(e,t){if(e.radius<0)return null;Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=e.x-a.x,u=e.y-a.y,m=e.z-a.z,x=t.x-a.x,v=t.y-a.y,d=t.z-a.z,f=n.x-a.x,_=n.y-a.y,y=n.z-a.z,M=Math.abs(l),T=Math.abs(c),b=Math.abs(h),g,w,I,E,P,O,z,U,q,ee,G,F;if(M>=T&&M>=b?(I=l,O=p,q=x,F=f,l>=0?(g=c,w=h,E=u,P=m,z=v,U=d,ee=_,G=y):(g=h,w=c,E=m,P=u,z=d,U=v,ee=y,G=_)):T>=b?(I=c,O=u,q=v,F=_,c>=0?(g=h,w=l,E=m,P=p,z=d,U=x,ee=y,G=f):(g=l,w=h,E=p,P=m,z=x,U=d,ee=f,G=y)):(I=h,O=m,q=d,F=y,h>=0?(g=l,w=c,E=p,P=u,z=x,U=v,ee=f,G=_):(g=c,w=l,E=u,P=p,z=v,U=x,ee=_,G=f)),I===0)return null;let D=g/I,H=w/I,ie=1/I,Me=E-D*O,be=P-H*O,$=z-D*q,we=U-H*q,Re=ee-D*F,He=G-H*F,Ie=Re*we-He*$,ke=Me*He-be*Re,re=$*be-we*Me;if(s){if(Ie<0||ke<0||re<0)return null}else if((Ie<0||ke<0||re<0)&&(Ie>0||ke>0||re>0))return null;let ue=Ie+ke+re;if(ue===0)return null;let xe=ie*(Ie*O+ke*q+re*F);return(ue>0?xe<0:xe>0)?null:this.at(xe/ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yi=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nc=new pt,Ni=new ds,Nr=new On,Uc=new ne,Ur=new ne,Fr=new ne,Or=new ne,Jo=new ne,Br=new ne,Fc=new ne,zr=new ne,Et=class extends Yt{constructor(e=new ln,t=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Br.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],p=r[l];h!==0&&(Jo.fromBufferAttribute(p,e),a?Br.addScaledVector(Jo,h):Br.addScaledVector(Jo.sub(t),h))}t.add(Br)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(Nr.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Nr,Uc)===null||Ni.origin.distanceToSquared(Uc)>(e.far-e.near)**2))&&(Nc.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Nc),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){let d=u[x],f=a[d.materialIndex],_=Math.max(d.start,m.start),y=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let M=_,T=y;M<T;M+=3){let b=o.getX(M),g=o.getX(M+1),w=o.getX(M+2);s=kr(this,f,e,n,c,h,p,b,g,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let d=x,f=v;d<f;d+=3){let _=o.getX(d),y=o.getX(d+1),M=o.getX(d+2);s=kr(this,a,e,n,c,h,p,_,y,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){let d=u[x],f=a[d.materialIndex],_=Math.max(d.start,m.start),y=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let M=_,T=y;M<T;M+=3){let b=M,g=M+1,w=M+2;s=kr(this,f,e,n,c,h,p,b,g,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let d=x,f=v;d<f;d+=3){let _=d,y=d+1,M=d+2;s=kr(this,a,e,n,c,h,p,_,y,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function qd(i,e,t,n,s,r,a,o){let l;if(e.side===Vt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ti,o),l===null)return null;zr.copy(o),zr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(zr);return c<t.near||c>t.far?null:{distance:c,point:zr.clone(),object:i}}function kr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ur),i.getVertexPosition(l,Fr),i.getVertexPosition(c,Or);let h=qd(i,e,t,n,Ur,Fr,Or,Fc);if(h){let p=new ne;Nn.getBarycoord(Fc,Ur,Fr,Or,p),s&&(h.uv=Nn.getInterpolatedAttribute(s,o,l,c,p,new rt)),r&&(h.uv1=Nn.getInterpolatedAttribute(r,o,l,c,p,new rt)),a&&(h.normal=Nn.getInterpolatedAttribute(a,o,l,c,p,new ne),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new ne,materialIndex:0};Nn.getNormal(Ur,Fr,Or,u.normal),h.face=u,h.barycoord=p}return h}var Rn=class extends en{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ct,h=Ct,p,u){super(null,a,o,l,c,h,s,r,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class extends Cn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ns=new pt,Oc=new pt,Vr=[],Bc=new tn,Yd=new pt,Ls=new Et,Ds=new On,Oi=class extends Et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),Bc.copy(e.boundingBox).applyMatrix4(ns),this.boundingBox.union(Bc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),Ds.copy(e.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Ds)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ds.copy(this.boundingSphere),Ds.applyMatrix4(n),e.ray.intersectsSphere(Ds)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ns),Oc.multiplyMatrices(n,ns),Ls.matrixWorld=Oc,Ls.raycast(e,Vr);for(let a=0,o=Vr.length;a<o;a++){let l=Vr[a];l.instanceId=r,l.object=this,t.push(l)}Vr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rn(new Float32Array(s*this.count),s,this.count,Ca,sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ui=new On,Zd=new rt(.5,.5),Gr=new ne,ni=class{constructor(e=new En,t=new En,n=new En,s=new En,r=new En,a=new En){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],u=r[6],m=r[7],x=r[8],v=r[9],d=r[10],f=r[11],_=r[12],y=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,m-h,f-x,T-_).normalize(),s[1].setComponents(c+a,m+h,f+x,T+_).normalize(),s[2].setComponents(c+o,m+p,f+v,T+y).normalize(),s[3].setComponents(c-o,m-p,f-v,T-y).normalize(),n)s[4].setComponents(l,u,d,M).normalize(),s[5].setComponents(c-l,m-u,f-d,T-M).normalize();else if(s[4].setComponents(c-l,m-u,f-d,T-M).normalize(),t===vn)s[5].setComponents(c+l,m+u,f+d,T+M).normalize();else if(t===ks)s[5].setComponents(l,u,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){Ui.center.set(0,0,0);let t=Zd.distanceTo(e.center);return Ui.radius=.7071067811865476+t,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Gr.x=s.normal.x>0?e.max.x:e.min.x,Gr.y=s.normal.y>0?e.max.y:e.min.y,Gr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zc=new pt,aa=class i{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];zc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ni),n[s].setFromProjectionMatrix(zc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ni),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ys=class extends en{constructor(e=[],t=Vi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var cn=class extends en{constructor(e,t,n=Qt,s,r,a,o=Ct,l=Ct,c,h=ei,p=1){if(h!==ei&&h!==si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zs=class extends cn{constructor(e,t=Qt,n=Vi,s,r,a=Ct,o=Ct,l,c=ei){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Js=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mi=class i extends ln{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],u=0,m=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(p,2));function x(v,d,f,_,y,M,T,b,g,w,I){let E=M/g,P=T/w,O=M/2,z=T/2,U=b/2,q=g+1,ee=w+1,G=0,F=0,D=new ne;for(let H=0;H<ee;H++){let ie=H*P-z;for(let Me=0;Me<q;Me++){let be=Me*E-O;D[v]=be*_,D[d]=ie*y,D[f]=U,c.push(D.x,D.y,D.z),D[v]=0,D[d]=0,D[f]=b>0?1:-1,h.push(D.x,D.y,D.z),p.push(Me/g),p.push(1-H/w),G+=1}}for(let H=0;H<w;H++)for(let ie=0;ie<g;ie++){let Me=u+ie+q*H,be=u+ie+q*(H+1),$=u+(ie+1)+q*(H+1),we=u+(ie+1)+q*H;l.push(Me,be,we),l.push(be,$,we),F+=6}o.addGroup(m,F,I),m+=F,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var oa=class i extends ln{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new At(r,3)),this.setAttribute("normal",new At(r.slice(),3)),this.setAttribute("uv",new At(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new ne,M=new ne,T=new ne;for(let b=0;b<t.length;b+=3)m(t[b+0],y),m(t[b+1],M),m(t[b+2],T),l(y,M,T,_)}function l(_,y,M,T){let b=T+1,g=[];for(let w=0;w<=b;w++){g[w]=[];let I=_.clone().lerp(M,w/b),E=y.clone().lerp(M,w/b),P=b-w;for(let O=0;O<=P;O++)O===0&&w===b?g[w][O]=I:g[w][O]=I.clone().lerp(E,O/P)}for(let w=0;w<b;w++)for(let I=0;I<2*(b-w)-1;I++){let E=Math.floor(I/2);I%2===0?(u(g[w][E+1]),u(g[w+1][E]),u(g[w][E])):(u(g[w][E+1]),u(g[w+1][E+1]),u(g[w+1][E]))}}function c(_){let y=new ne;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let _=new ne;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let M=d(_)/2/Math.PI+.5,T=f(_)/Math.PI+.5;a.push(M,1-T)}x(),p()}function p(){for(let _=0;_<a.length;_+=6){let y=a[_+0],M=a[_+2],T=a[_+4],b=Math.max(y,M,T),g=Math.min(y,M,T);b>.9&&g<.1&&(y<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function m(_,y){let M=_*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function x(){let _=new ne,y=new ne,M=new ne,T=new ne,b=new rt,g=new rt,w=new rt;for(let I=0,E=0;I<r.length;I+=9,E+=6){_.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),b.set(a[E+0],a[E+1]),g.set(a[E+2],a[E+3]),w.set(a[E+4],a[E+5]),T.copy(_).add(y).add(M).divideScalar(3);let P=d(T);v(b,E+0,_,P),v(g,E+2,y,P),v(w,E+4,M,P)}}function v(_,y,M,T){T<0&&_.x===1&&(a[y]=_.x-1),M.x===0&&M.z===0&&(a[y]=T/2/Math.PI+.5)}function d(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ks=class i extends oa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var In=class i extends ln{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=e/o,u=t/l,m=[],x=[],v=[],d=[];for(let f=0;f<h;f++){let _=f*u-a;for(let y=0;y<c;y++){let M=y*p-r;x.push(M,-_,0),v.push(0,0,1),d.push(y/o),d.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<o;_++){let y=_+c*f,M=_+c*(f+1),T=_+1+c*(f+1),b=_+1+c*f;m.push(y,M,b),m.push(M,T,b)}this.setIndex(m),this.setAttribute("position",new At(x,3)),this.setAttribute("normal",new At(v,3)),this.setAttribute("uv",new At(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Bi=class i extends ln{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new ne,u=new ne,m=[],x=[],v=[],d=[];for(let f=0;f<=n;f++){let _=[],y=f/n,M=a+y*o,T=e*Math.cos(M),b=Math.sqrt(e*e-T*T),g=0;f===0&&a===0?g=.5/t:f===n&&l===Math.PI&&(g=-.5/t);for(let w=0;w<=t;w++){let I=w/t,E=s+I*r;p.x=-b*Math.cos(E),p.y=T,p.z=b*Math.sin(E),x.push(p.x,p.y,p.z),u.copy(p).normalize(),v.push(u.x,u.y,u.z),d.push(I+g,1-y),_.push(c++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<t;_++){let y=h[f][_+1],M=h[f][_],T=h[f+1][_],b=h[f+1][_+1];(f!==0||a>0)&&m.push(y,M,b),(f!==n-1||l<Math.PI)&&m.push(M,T,b)}this.setIndex(m),this.setAttribute("position",new At(x,3)),this.setAttribute("normal",new At(v,3)),this.setAttribute("uv",new At(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Xi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(kc(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(kc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=Xi(i[t]);for(let s in n)e[s]=n[s]}return e}function kc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Ph={clone:Xi,merge:Zt},Kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kd,this.fragmentShader=$d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xi(e.uniforms),this.uniformsGroups=Jd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"v4":this.uniforms[n].value=new wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},la=class extends Pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ca=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ha=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function is(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Hr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Si=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ua=class extends Si{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$o,endingEnd:$o}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qo:r=e,o=2*t-n;break;case jo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qo:a=e,l=2*n-t;break;case jo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,m=this._weightNext,x=(n-t)/(s-t),v=x*x,d=v*x,f=-u*d+2*u*v-u*x,_=(1+u)*d+(-1.5-2*u)*v+(-.5+u)*x+1,y=(-1-m)*d+(1.5+m)*v+.5*x,M=m*d-m*v;for(let T=0;T!==o;++T)r[T]=f*a[h+T]+_*a[c+T]+y*a[l+T]+M*a[p+T];return r}},da=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),p=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*p+a[l+u]*h;return r}},fa=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pa=class extends Si{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let x=(n-t)/(s-t),v=1-x;for(let d=0;d!==o;++d)r[d]=a[c+d]*v+a[l+d]*x;return r}let u=o*2,m=e-1;for(let x=0;x!==o;++x){let v=a[c+x],d=a[l+x],f=m*u+x*2,_=p[f],y=p[f+1],M=e*u+x*2,T=h[M],b=h[M+1],g=jd(n,t,_,T,s);r[x]=Lh(g,v,y,b,d)}return r}};function Lh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Qd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function jd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Lh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Qd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=is(t,this.TimeBufferType),this.values=is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:is(e.times,Array),values:is(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Hr(e.settings)&&(n.settings={inTangents:is(e.settings.inTangents,Array),outTangents:is(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new pa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Os:t=this.InterpolantFactoryMethodDiscrete;break;case na:t=this.InterpolantFactoryMethodLinear;break;case qr:t=this.InterpolantFactoryMethodSmooth;break;case Ko:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Os;case this.InterpolantFactoryMethodLinear:return na;case this.InterpolantFactoryMethodSmooth:return qr;case this.InterpolantFactoryMethodBezier:return Ko}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Hr(this.settings)&&(Vc(this.settings.inTangents,e),Vc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Hr(this.settings)&&(Gc(this.settings.inTangents,e),Gc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&pd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*n,u=p-n,m=p+n;for(let x=0;x!==n;++x){let v=t[p+x];if(v!==t[u+x]||v!==t[m+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,u=a*n;for(let m=0;m!==n;++m)t[u+m]=t[p+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Hr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Gc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=na;var bi=class extends hn{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Os;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}};ma.prototype.ValueTypeName="color";var ga=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}};ga.prototype.ValueTypeName="number";var xa=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)at.slerpFlat(r,0,a,c-o,a,c,l);return r}},$s=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends hn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Os;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}};_a.prototype.ValueTypeName="vector";var va=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let m=c[p],x=c[p+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dh=new va,ya=class{constructor(e){this.manager=e!==void 0?e:Dh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=new ne,Xr=new at,Dn=new ne,ii=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wr,Xr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wr,Xr,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Wr,Xr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wr,Xr,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vi=new ne,Hc=new rt,Wc=new rt,Kt=class extends ii{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cs*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,Hc,Wc),t.subVectors(Wc,Hc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Us*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var fs=class extends ii{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Qs=class extends ln{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ss=-90,rs=1,ps=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(ss,rs,e,t);s.layers=this.layers,this.add(s);let r=new Kt(ss,rs,e,t);r.layers=this.layers,this.add(r);let a=new Kt(ss,rs,e,t);a.layers=this.layers,this.add(a);let o=new Kt(ss,rs,e,t);o.layers=this.layers,this.add(o);let l=new Kt(ss,rs,e,t);l.layers=this.layers,this.add(l);let c=new Kt(ss,rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,u,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ma=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ll="\\[\\]\\.:\\/",ef=new RegExp("["+Ll+"]","g"),Dl="[^"+Ll+"]",tf="[^"+Ll.replace("\\.","")+"]",nf=/((?:WC+[\/:])*)/.source.replace("WC",Dl),sf=/(WCOD+)?/.source.replace("WCOD",tf),rf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dl),af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dl),of=new RegExp("^"+nf+sf+rf+af+"$"),lf=["material","materials","bones","map"],el=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ef,"")}static parseTrackName(e){let t=of.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=el;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gx=new Float32Array(1);var tl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Nl(i,e,t,n){let s=cf(n);switch(t){case yl:return i*e;case Ca:return i*e/s.components*s.byteLength;case Ra:return i*e/s.components*s.byteLength;case zn:return i*e*2/s.components*s.byteLength;case Ia:return i*e*2/s.components*s.byteLength;case Ml:return i*e*3/s.components*s.byteLength;case fn:return i*e*4/s.components*s.byteLength;case Pa:return i*e*4/s.components*s.byteLength;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sr:case rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Da:case Ua:return Math.max(i,16)*Math.max(e,8)/4;case La:case Na:return Math.max(i,8)*Math.max(e,8)/2;case Fa:case Oa:case za:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ba:case ar:case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case eo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case to:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case no:case io:case so:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ro:case ao:return Math.ceil(i/4)*Math.ceil(e/4)*8;case or:case oo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cf(i){switch(i){case $t:case gl:return{byteLength:1,components:1};case xs:case xl:case dn:return{byteLength:2,components:1};case Aa:case Ea:return{byteLength:2,components:4};case Qt:case Ta:case sn:return{byteLength:4,components:1};case _l:case vl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function tu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function uf(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,p=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let h=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,h);else{p.sort((m,x)=>m.start-x.start);let u=0;for(let m=1;m<p.length;m++){let x=p[u],v=p[m];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++u,p[u]=v)}p.length=u+1;for(let m=0,x=p.length;m<x;m++){let v=p[m];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ff=`#ifdef USE_ALPHAHASH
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
#endif`,pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_f=`#ifdef USE_AOMAP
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
#endif`,vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yf=`#ifdef USE_BATCHING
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
#endif`,Mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tf=`#ifdef USE_IRIDESCENCE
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
#endif`,Af=`#ifdef USE_BUMPMAP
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
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Uf=`#define PI 3.141592653589793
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
} // validated`,Ff=`vec3 transformedNormal = objectNormal;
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
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$f=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qf=`#ifdef USE_GRADIENTMAP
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
}`,jf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ep=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,np=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lp=`PhysicalMaterial material;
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
#endif`,cp=`uniform sampler2D dfgLUT;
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
}`,hp=`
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mp=`#if defined( USE_POINTS_UV )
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
#endif`,Sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ap=`#ifdef USE_MORPHNORMALS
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
#endif`,Cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Np=`#ifdef USE_NORMALMAP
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
#endif`,Up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fp=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,Bp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vp=`#ifdef PREMULTIPLIED_ALPHA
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
#endif`,Wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qp=`#ifdef USE_ROUGHNESSMAP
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
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kp=`float getShadowMask() {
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
}`,$p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform float backgroundBlurriness;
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,_m=`#if DEPTH_PACKING == 3200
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
}`,vm=`#define DISTANCE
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
}`,ym=`#define DISTANCE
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`uniform float scale;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,Am=`uniform vec3 diffuse;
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
}`,Em=`#define LAMBERT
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
}`,Cm=`#define LAMBERT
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
}`,Rm=`#define MATCAP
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
}`,Im=`#define MATCAP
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
}`,Pm=`#define NORMAL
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
}`,Lm=`#define NORMAL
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
}`,Dm=`#define PHONG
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
}`,Nm=`#define PHONG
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
}`,Um=`#define STANDARD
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
}`,Fm=`#define STANDARD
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
}`,Om=`#define TOON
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
}`,Bm=`#define TOON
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
}`,zm=`uniform float size;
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
}`,km=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Gm=`uniform vec3 color;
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
}`,Hm=`uniform float rotation;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:df,alphahash_pars_fragment:ff,alphamap_fragment:pf,alphamap_pars_fragment:mf,alphatest_fragment:gf,alphatest_pars_fragment:xf,aomap_fragment:_f,aomap_pars_fragment:vf,batching_pars_vertex:yf,batching_vertex:Mf,begin_vertex:Sf,beginnormal_vertex:bf,bsdfs:wf,iridescence_fragment:Tf,bumpmap_pars_fragment:Af,clipping_planes_fragment:Ef,clipping_planes_pars_fragment:Cf,clipping_planes_pars_vertex:Rf,clipping_planes_vertex:If,color_fragment:Pf,color_pars_fragment:Lf,color_pars_vertex:Df,color_vertex:Nf,common:Uf,defaultnormal_vertex:Ff,displacementmap_pars_vertex:Of,displacementmap_vertex:Bf,emissivemap_fragment:zf,emissivemap_pars_fragment:kf,colorspace_fragment:Vf,colorspace_pars_fragment:Gf,envmap_fragment:Hf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:Xf,envmap_pars_vertex:qf,envmap_physical_pars_fragment:ip,envmap_vertex:Yf,fog_vertex:Zf,fog_pars_vertex:Jf,fog_fragment:Kf,fog_pars_fragment:$f,gradientmap_pars_fragment:Qf,lightmap_pars_fragment:jf,lights_lambert_fragment:ep,lights_lambert_pars_fragment:tp,lights_pars_begin:np,lights_toon_fragment:sp,lights_toon_pars_fragment:rp,lights_phong_fragment:ap,lights_phong_pars_fragment:op,lights_physical_fragment:lp,lights_physical_pars_fragment:cp,lights_fragment_begin:hp,lights_fragment_maps:up,lights_fragment_end:dp,lightprobes_pars_fragment:fp,logdepthbuf_fragment:pp,logdepthbuf_pars_fragment:mp,logdepthbuf_pars_vertex:gp,logdepthbuf_vertex:xp,map_fragment:_p,map_pars_fragment:vp,map_particle_fragment:yp,map_particle_pars_fragment:Mp,metalnessmap_fragment:Sp,metalnessmap_pars_fragment:bp,morphinstance_vertex:wp,morphcolor_vertex:Tp,morphnormal_vertex:Ap,morphtarget_pars_vertex:Ep,morphtarget_vertex:Cp,normal_fragment_begin:Rp,normal_fragment_maps:Ip,normal_pars_fragment:Pp,normal_pars_vertex:Lp,normal_vertex:Dp,normalmap_pars_fragment:Np,clearcoat_normal_fragment_begin:Up,clearcoat_normal_fragment_maps:Fp,clearcoat_pars_fragment:Op,iridescence_pars_fragment:Bp,opaque_fragment:zp,packing:kp,premultiplied_alpha_fragment:Vp,project_vertex:Gp,dithering_fragment:Hp,dithering_pars_fragment:Wp,roughnessmap_fragment:Xp,roughnessmap_pars_fragment:qp,shadowmap_pars_fragment:Yp,shadowmap_pars_vertex:Zp,shadowmap_vertex:Jp,shadowmask_pars_fragment:Kp,skinbase_vertex:$p,skinning_pars_vertex:Qp,skinning_vertex:jp,skinnormal_vertex:em,specularmap_fragment:tm,specularmap_pars_fragment:nm,tonemapping_fragment:im,tonemapping_pars_fragment:sm,transmission_fragment:rm,transmission_pars_fragment:am,uv_pars_fragment:om,uv_pars_vertex:lm,uv_vertex:cm,worldpos_vertex:hm,background_vert:um,background_frag:dm,backgroundCube_vert:fm,backgroundCube_frag:pm,cube_vert:mm,cube_frag:gm,depth_vert:xm,depth_frag:_m,distance_vert:vm,distance_frag:ym,equirect_vert:Mm,equirect_frag:Sm,linedashed_vert:bm,linedashed_frag:wm,meshbasic_vert:Tm,meshbasic_frag:Am,meshlambert_vert:Em,meshlambert_frag:Cm,meshmatcap_vert:Rm,meshmatcap_frag:Im,meshnormal_vert:Pm,meshnormal_frag:Lm,meshphong_vert:Dm,meshphong_frag:Nm,meshphysical_vert:Um,meshphysical_frag:Fm,meshtoon_vert:Om,meshtoon_frag:Bm,points_vert:zm,points_frag:km,shadow_vert:Vm,shadow_frag:Gm,sprite_vert:Hm,sprite_frag:Wm},Oe={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Vn={basic:{uniforms:Zt([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Zt([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Zt([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Zt([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Zt([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Zt([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Zt([Oe.points,Oe.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Zt([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Zt([Oe.common,Oe.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Zt([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Zt([Oe.sprite,Oe.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Zt([Oe.common,Oe.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Zt([Oe.lights,Oe.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Vn.physical={uniforms:Zt([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var lo={r:0,b:0,g:0},Xm=new pt,nu=new $e;nu.set(-1,0,0,0,1,0,0,0,1);function qm(i,e,t,n,s,r){let a=new Ke(0),o=s===!0?0:1,l,c,h=null,p=0,u=null;function m(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let M=_.backgroundBlurriness>0;y=e.get(y,M)}return y}function x(_){let y=!1,M=m(_);M===null?d(a,o):M&&M.isColor&&(d(M,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,y){let M=m(y);M&&M.isCubeTexture?(c===void 0&&(c=new Et(new Mi(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:Xi(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,b,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nu),c.material.toneMapped=ct.getTransfer(M.colorSpace)!==gt,(h!==M||p!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,p=M.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Et(new In(2,2),new Pt({name:"BackgroundMaterial",uniforms:Xi(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ct.getTransfer(M.colorSpace)!==gt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||p!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,p=M.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,y){_.getRGB(lo,Pl(i)),t.buffers.color.setClear(lo.r,lo.g,lo.b,y,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),o=y,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,d(a,o)},render:x,addToRenderList:v,dispose:f}}function Ym(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(P,O,z,U,q){let ee=!1,G=p(P,U,z,O);r!==G&&(r=G,c(r.object)),ee=m(P,U,z,q),ee&&x(P,U,z,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(ee||a)&&(a=!1,M(P,O,z,U),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function p(P,O,z,U){let q=U.wireframe===!0,ee=n[O.id];ee===void 0&&(ee={},n[O.id]=ee);let G=P.isInstancedMesh===!0?P.id:0,F=ee[G];F===void 0&&(F={},ee[G]=F);let D=F[z.id];D===void 0&&(D={},F[z.id]=D);let H=D[q];return H===void 0&&(H=u(l()),D[q]=H),H}function u(P){let O=[],z=[],U=[];for(let q=0;q<t;q++)O[q]=0,z[q]=0,U[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:z,attributeDivisors:U,object:P,attributes:{},index:null}}function m(P,O,z,U){let q=r.attributes,ee=O.attributes,G=0,F=z.getAttributes();for(let D in F)if(F[D].location>=0){let ie=q[D],Me=ee[D];if(Me===void 0&&(D==="instanceMatrix"&&P.instanceMatrix&&(Me=P.instanceMatrix),D==="instanceColor"&&P.instanceColor&&(Me=P.instanceColor)),ie===void 0||ie.attribute!==Me||Me&&ie.data!==Me.data)return!0;G++}return r.attributesNum!==G||r.index!==U}function x(P,O,z,U){let q={},ee=O.attributes,G=0,F=z.getAttributes();for(let D in F)if(F[D].location>=0){let ie=ee[D];ie===void 0&&(D==="instanceMatrix"&&P.instanceMatrix&&(ie=P.instanceMatrix),D==="instanceColor"&&P.instanceColor&&(ie=P.instanceColor));let Me={};Me.attribute=ie,ie&&ie.data&&(Me.data=ie.data),q[D]=Me,G++}r.attributes=q,r.attributesNum=G,r.index=U}function v(){let P=r.newAttributes;for(let O=0,z=P.length;O<z;O++)P[O]=0}function d(P){f(P,0)}function f(P,O){let z=r.newAttributes,U=r.enabledAttributes,q=r.attributeDivisors;z[P]=1,U[P]===0&&(i.enableVertexAttribArray(P),U[P]=1),q[P]!==O&&(i.vertexAttribDivisor(P,O),q[P]=O)}function _(){let P=r.newAttributes,O=r.enabledAttributes;for(let z=0,U=O.length;z<U;z++)O[z]!==P[z]&&(i.disableVertexAttribArray(z),O[z]=0)}function y(P,O,z,U,q,ee,G){G===!0?i.vertexAttribIPointer(P,O,z,q,ee):i.vertexAttribPointer(P,O,z,U,q,ee)}function M(P,O,z,U){v();let q=U.attributes,ee=z.getAttributes(),G=O.defaultAttributeValues;for(let F in ee){let D=ee[F];if(D.location>=0){let H=q[F];if(H===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(H=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(H=P.instanceColor)),H!==void 0){let ie=H.normalized,Me=H.itemSize,be=e.get(H);if(be===void 0)continue;let $=be.buffer,we=be.type,Re=be.bytesPerElement,He=we===i.INT||we===i.UNSIGNED_INT||H.gpuType===Ta;if(H.isInterleavedBufferAttribute){let Ie=H.data,ke=Ie.isInterleavedBuffer===!0?Ie.stride:Ie.itemSize,re=H.offset;if(Ie.isInstancedInterleavedBuffer||Ie.isInstancedBufferAttribute){for(let ue=0;ue<D.locationSize;ue++)f(D.location+ue,Ie.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Ie.meshPerAttribute*Ie.count)}else for(let ue=0;ue<D.locationSize;ue++)d(D.location+ue);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ue=0;ue<D.locationSize;ue++)y(D.location+ue,Me/D.locationSize,we,ie,ke*Re,(re+Me/D.locationSize*ue)*Re,He)}else{if(H.isInstancedBufferAttribute){for(let Ie=0;Ie<D.locationSize;Ie++)f(D.location+Ie,H.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Ie=0;Ie<D.locationSize;Ie++)d(D.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Ie=0;Ie<D.locationSize;Ie++)y(D.location+Ie,Me/D.locationSize,we,ie,Me*Re,Me/D.locationSize*Ie*Re,He)}}else if(G!==void 0){let ie=G[F];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(D.location,ie);break;case 3:i.vertexAttrib3fv(D.location,ie);break;case 4:i.vertexAttrib4fv(D.location,ie);break;default:i.vertexAttrib1fv(D.location,ie)}}}}_()}function T(){I();for(let P in n){let O=n[P];for(let z in O){let U=O[z];for(let q in U){let ee=U[q];for(let G in ee)h(ee[G].object),delete ee[G];delete U[q]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let O=n[P.id];for(let z in O){let U=O[z];for(let q in U){let ee=U[q];for(let G in ee)h(ee[G].object),delete ee[G];delete U[q]}}delete n[P.id]}function g(P){for(let O in n){let z=n[O];for(let U in z){let q=z[U];if(q[P.id]===void 0)continue;let ee=q[P.id];for(let G in ee)h(ee[G].object),delete ee[G];delete q[P.id]}}}function w(P){for(let O in n){let z=n[O],U=P.isInstancedMesh===!0?P.id:0,q=z[U];if(q!==void 0){for(let ee in q){let G=q[ee];for(let F in G)h(G[F].object),delete G[F];delete q[ee]}delete z[U],Object.keys(z).length===0&&delete n[O]}}}function I(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:d,disableUnusedAttributes:_}}function Zm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Jm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==fn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let w=g===dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==$t&&g!==sn&&!w&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:T,samples:b}}function Km(i){let e=this,t=null,n=0,s=!1,r=!1,a=new En,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let m=p.length!==0||u||n!==0||s;return s=u,n=p.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){t=h(p,u,0)},this.setState=function(p,u,m){let x=p.clippingPlanes,v=p.clipIntersection,d=p.clipShadows,f=i.get(p);if(!s||x===null||x.length===0||r&&!d)r?h(null):c();else{let _=r?0:n,y=_*4,M=f.clippingState||null;l.value=M,M=h(x,u,y,m);for(let T=0;T!==y;++T)M[T]=t[T];f.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,u,m,x){let v=p!==null?p.length:0,d=null;if(v!==0){if(d=l.value,x!==!0||d===null){let f=m+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(d===null||d.length<f)&&(d=new Float32Array(f));for(let y=0,M=m;y!==v;++y,M+=4)a.copy(p[y]).applyMatrix4(_,o),a.normal.toArray(d,M),d[M+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,d}}var hr=class extends Dt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ys(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mi(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:zi});r.uniforms.tEquirect.value=t;let a=new Et(s,r),o=t.minFilter;return t.minFilter===un&&(t.minFilter=Lt),new ps(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Nh=256,$m=3,Qm=20,iu=256,su=16,jm=3,e0=new ne,t0=new Ke,ho=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ps(1,10,null),this._boxMesh=new Et(new Mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=e0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,x=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(t0));let d=new ps(n,s,h);return d.position.copy(o),d.update(l,e),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=x,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Nh,Rl(e))}_fromTexture(e,t){e.mapping===Vi||e.mapping===gs?this._setSize(e.image.length===0?Nh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Uh(e,!1,!1),n=Math.log2(e)-$m;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Uh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Vi||e.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=n0(),this._integrationMaterial=i0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/su);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-jm)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(iu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=s0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Uh(i,e,t){return new hr(i,{minFilter:un,generateMipmaps:e,type:dn,colorSpace:Bs,depthBuffer:t})}function ur(i,e,t){return new Pt({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Vt,blending:zi,depthTest:!1,depthWrite:!1})}function n0(){return ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${iu}u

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
	`)}function i0(){return ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:su}},`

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
	`)}function s0(){return ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qm}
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
	`)}function Fh(){return ur("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Oh(){return ur("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function r0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Sa||m===ba)if(e.has(u)){let x=e.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let v=new hr(x.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,x=m===Sa||m===ba,v=m===Vi||m===gs;if(x||v){let d=t.get(u),f=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new ho(i)),d=x?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),d.texture;if(d!==void 0)return d.texture;{let _=u.image;return x&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new ho(i)),d=x?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function o(u,m){return m===Sa?u.mapping=Vi:m===ba&&(u.mapping=gs),u}function l(u){let m=0,x=6;for(let v=0;v<x;v++)u[v]!==void 0&&m++;return m===x}function c(u){let m=u.target;m.removeEventListener("dispose",c);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function a0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ns("WebGLRenderer: "+n+" extension not supported."),s}}}function o0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let d in x.attributes)e.remove(x.attributes[d]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let v=r.get(x);v&&(e.remove(v),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(x){let v=x.attributes;for(let d in v)e.update(v[d],i.ARRAY_BUFFER)}function p(x){let v=x.index,d=x.attributes.position,f=0;if(d===void 0)return;let _=v!==null?v.array.length:d.array.length/3-1,y=d.count>=65535?qs:Xs,M=new y(Math.ceil(_/3)*6,1),T=M.array;if(v!==null){let g=v.array;f=v.version;for(let w=0,I=0;w<_;w+=3){let E=g[w+0],P=g[w+1],O=g[w+2];T[I++]=E,T[I++]=P,T[I++]=P,T[I++]=O,T[I++]=O,T[I++]=E}}else{f=d.version;for(let g=0,w=0;g<_;g+=3){let I=g+0,E=g+1,P=g+2;T[w++]=I,T[w++]=E,T[w++]=E,T[w++]=P,T[w++]=P,T[w++]=I}}M.version=f;let b=r.get(x);b&&e.remove(b),r.set(x,M)}function u(x){let v=r.get(x);if(v){let d=x.index;d!==null&&v.version<d.version&&p(x)}else p(x);return r.get(x)}function m(){for(let x in s){let v=s[x].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function l0(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),t.update(u,n,1)}function c(p,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,p*a,m),t.update(u,n,m))}function h(p,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,m);let v=0;for(let d=0;d<m;d++)v+=u[d];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function c0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function h0(i,e,t){let n=new WeakMap,s=new wt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==p){let I=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;m===!0&&(y=1),x===!0&&(y=2),v===!0&&(y=3);let M=o.attributes.position.count*y,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*T*4*p),g=new Gs(b,M,T,p);g.type=sn,g.needsUpdate=!0;let w=y*4;for(let E=0;E<p;E++){let P=d[E],O=f[E],z=_[E],U=M*T*4*E;for(let q=0;q<P.count;q++){let ee=q*w;m===!0&&(s.fromBufferAttribute(P,q),b[U+ee+0]=s.x,b[U+ee+1]=s.y,b[U+ee+2]=s.z,b[U+ee+3]=0),x===!0&&(s.fromBufferAttribute(O,q),b[U+ee+4]=s.x,b[U+ee+5]=s.y,b[U+ee+6]=s.z,b[U+ee+7]=0),v===!0&&(s.fromBufferAttribute(z,q),b[U+ee+8]=s.x,b[U+ee+9]=s.y,b[U+ee+10]=s.z,b[U+ee+11]=z.itemSize===4?s.w:1)}}u={count:p,texture:g,size:new rt(M,T)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function u0(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,u=e.get(c,p);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var d0={[ll]:"LINEAR_TONE_MAPPING",[cl]:"REINHARD_TONE_MAPPING",[hl]:"CINEON_TONE_MAPPING",[ul]:"ACES_FILMIC_TONE_MAPPING",[fl]:"AGX_TONE_MAPPING",[pl]:"NEUTRAL_TONE_MAPPING",[dl]:"CUSTOM_TONE_MAPPING"};function f0(i,e,t,n,s,r){let a=new Dt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ln;h.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new At([0,2,0,0,2,0],2));let p=new la({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Et(h,p),m=new fs(-1,1,1,-1,0,1),x=null,v=null,d=!1,f,_=null,y=[],M=!1;this.setSize=function(T,b){a.setSize(T,b),o!==null&&o.setSize(T,b),l!==null&&l.setSize(T,b);for(let g=0;g<y.length;g++){let w=y[g];w.setSize&&w.setSize(T,b)}},this.setEffects=function(T){y=T,M=y.length>0&&y[0].isRenderPass===!0;let b=a.width,g=a.height;y.length>0&&o===null&&(o=new Dt(b,g,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new Dt(b,g,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&y.some(I=>I.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new cn(b,g),r===!0&&(c.format=si,c.type=Gi)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let I=0;I<y.length;I++){let E=y[I];E.setSize&&E.setSize(b,g),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(T,b){if(d||T.toneMapping===Bn&&y.length===0)return!1;if(_=b,b!==null){let g=b.width,w=b.height;(a.width!==g||a.height!==w)&&this.setSize(g,w)}return M===!1&&T.setRenderTarget(a),f=T.toneMapping,T.toneMapping=Bn,!0},this.hasRenderPass=function(){return M},this.end=function(T,b){T.toneMapping=f,d=!0;let g=a,w=o;for(let I=0;I<y.length;I++){let E=y[I];E.enabled!==!1&&(E.render(T,w,g,b),E.needsSwap!==!1&&(g=w,w=w===o?l:o))}if(x!==T.outputColorSpace||v!==T.toneMapping){x=T.outputColorSpace,v=T.toneMapping,p.defines={},ct.getTransfer(x)===gt&&(p.defines.SRGB_TRANSFER="");let I=d0[v];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=g.texture,T.setRenderTarget(_),T.render(u,m),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var ru=new en,au=new cn(1,1),ou=new Zs(1),lu=new Gs,cu=new ra,hu=new Ys,Bh=[],zh=[],kh=new Float32Array(16),Vh=new Float32Array(9),Gh=new Float32Array(4);function ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Bh[s];if(r===void 0&&(r=new Float32Array(s),Bh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fo(i,e){let t=zh[e];t===void 0&&(t=new Int32Array(e),zh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function p0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function m0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function g0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function x0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function _0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Gh.set(n),i.uniformMatrix2fv(this.addr,!1,Gh),Ut(t,n)}}function v0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Vh.set(n),i.uniformMatrix3fv(this.addr,!1,Vh),Ut(t,n)}}function y0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;kh.set(n),i.uniformMatrix4fv(this.addr,!1,kh),Ut(t,n)}}function M0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function S0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function b0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function w0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function T0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function A0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function E0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function C0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function po(i){return i.version===0&&(i.compareFunction=Tl,i.needsUpdate=!0),i}function R0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=po(au):r=ru,t.setTexture2D(e||r,s)}function I0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cu,s)}function P0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=po(ou):r=hu,t.setTextureCube(e||r,s)}function L0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lu,s)}function D0(i){switch(i){case 5126:return p0;case 35664:return m0;case 35665:return g0;case 35666:return x0;case 35674:return _0;case 35675:return v0;case 35676:return y0;case 5124:case 35670:return M0;case 35667:case 35671:return S0;case 35668:case 35672:return b0;case 35669:case 35673:return w0;case 5125:return T0;case 36294:return A0;case 36295:return E0;case 36296:return C0;case 35678:case 36198:case 36298:case 36306:case 35682:return R0;case 35679:case 36299:case 36307:return I0;case 35680:case 36300:case 36308:case 36293:return P0;case 36289:case 36303:case 36311:case 36292:return L0}}function N0(i,e){i.uniform1fv(this.addr,e)}function U0(i,e){let t=ys(e,this.size,2);i.uniform2fv(this.addr,t)}function F0(i,e){let t=ys(e,this.size,3);i.uniform3fv(this.addr,t)}function O0(i,e){let t=ys(e,this.size,4);i.uniform4fv(this.addr,t)}function B0(i,e){let t=ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function z0(i,e){let t=ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function k0(i,e){let t=ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function V0(i,e){i.uniform1iv(this.addr,e)}function G0(i,e){i.uniform2iv(this.addr,e)}function H0(i,e){i.uniform3iv(this.addr,e)}function W0(i,e){i.uniform4iv(this.addr,e)}function X0(i,e){i.uniform1uiv(this.addr,e)}function q0(i,e){i.uniform2uiv(this.addr,e)}function Y0(i,e){i.uniform3uiv(this.addr,e)}function Z0(i,e){i.uniform4uiv(this.addr,e)}function J0(i,e,t){let n=this.cache,s=e.length,r=fo(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=po(au):a=ru;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function K0(i,e,t){let n=this.cache,s=e.length,r=fo(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cu,r[a])}function $0(i,e,t){let n=this.cache,s=e.length,r=fo(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=po(ou):a=hu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Q0(i,e,t){let n=this.cache,s=e.length,r=fo(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||lu,r[a])}function j0(i){switch(i){case 5126:return N0;case 35664:return U0;case 35665:return F0;case 35666:return O0;case 35674:return B0;case 35675:return z0;case 35676:return k0;case 5124:case 35670:return V0;case 35667:case 35671:return G0;case 35668:case 35672:return H0;case 35669:case 35673:return W0;case 5125:return X0;case 36294:return q0;case 36295:return Y0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return K0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return Q0}}var Ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=D0(t.type)}},Bl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j0(t.type)}},zl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ul=/(\w+)(\])?(\[|\.)?/g;function Hh(i,e){i.seq.push(e),i.map[e.id]=e}function eg(i,e,t){let n=i.name,s=n.length;for(Ul.lastIndex=0;;){let r=Ul.exec(n),a=Ul.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hh(t,c===void 0?new Ol(o,i,e):new Bl(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new zl(o),Hh(t,p)),t=p}}}var vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);eg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Wh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var tg=37297,ng=0;function ig(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Xh=new $e;function sg(i){ct._getMatrix(Xh,ct.workingColorSpace,i);let e=`mat3( ${Xh.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case zs:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function qh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ig(i.getShaderSource(e),o)}else return r}function rg(i,e){let t=sg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ag={[ll]:"Linear",[cl]:"Reinhard",[hl]:"Cineon",[ul]:"ACESFilmic",[fl]:"AgX",[pl]:"Neutral",[dl]:"Custom"};function og(i,e){let t=ag[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var co=new ne;function lg(){ct.getLuminanceCoefficients(co);let i=co.x.toFixed(4),e=co.y.toFixed(4),t=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function hg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ug(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function cr(i){return i!==""}function Yh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(i){return i.replace(dg,fg)}function fg(i,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kl(t)}var pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jh(i){return i.replace(pg,mg)}function mg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var gg={[js]:"SHADOWMAP_TYPE_PCF",[ms]:"SHADOWMAP_TYPE_VSM"};function xg(i){return gg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _g={[gs]:"ENVMAP_MODE_REFRACTION"};function vg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_g[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yg={[ol]:"ENVMAP_BLENDING_MULTIPLY",[dh]:"ENVMAP_BLENDING_MIX",[fh]:"ENVMAP_BLENDING_ADD"};function Mg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yg[i.combine]||"ENVMAP_BLENDING_NONE"}function Sg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=xg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=vg(t),p=Mg(t),u=cg(t),m=hg(r),x=s.createProgram(),v,d,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(cr).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(cr).join(`
`),d.length>0&&(d+=`
`)):(v=[Kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),d=[Kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bn?"#define TONE_MAPPING":"",t.toneMapping!==Bn?st.tonemapping_pars_fragment:"",t.toneMapping!==Bn?og("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,rg("linearToOutputTexel",t.outputColorSpace),lg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cr).join(`
`)),a=kl(a),a=Yh(a,t),a=Zh(a,t),o=kl(o),o=Yh(o,t),o=Zh(o,t),a=Jh(a),o=Jh(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",t.glslVersion===Al?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=f+v+a,y=f+d+o,M=Wh(s,s.VERTEX_SHADER,_),T=Wh(s,s.FRAGMENT_SHADER,y);s.attachShader(x,M),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(E){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(T)||"",U=P.trim(),q=O.trim(),ee=z.trim(),G=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,T);else{let D=qh(s,M,"vertex"),H=qh(s,T,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+D+`
`+H)}else U!==""?Je("WebGLProgram: Program Info Log:",U):(q===""||ee==="")&&(F=!1);F&&(E.diagnostics={runnable:G,programLog:U,vertexShader:{log:q,prefix:v},fragmentShader:{log:ee,prefix:d}})}s.deleteShader(M),s.deleteShader(T),g=new vs(s,x),w=ug(s,x)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,tg)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ng++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=T,this}var bg=0,Vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gl(e),t.set(e,n)),n}},Gl=class{constructor(e){this.id=bg++,this.code=e,this.usedTimes=0}};function wg(i){return i===zn||i===ar||i===or}function Tg(i,e,t,n,s,r){let a=new Hs,o=new Vl,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,w,I,E,P,O){let z=E.fog,U=P.geometry,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,ee=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=e.get(g.envMap||q,ee),F=u[g.type],D=n.precision;g.precision!==null&&(D=n.getMaxPrecision(g.precision),D!==g.precision&&Je("WebGLProgram.getParameters:",g.precision,"not supported, using",D,"instead."));let H=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ie=H!==void 0?H.length:0,Me=0;U.morphAttributes.position!==void 0&&(Me=1),U.morphAttributes.normal!==void 0&&(Me=2),U.morphAttributes.color!==void 0&&(Me=3);let be,$,we,Re;if(F){let Fe=Vn[F];be=Fe.vertexShader,$=Fe.fragmentShader}else{be=g.vertexShader,$=g.fragmentShader;let Fe=o.getVertexShaderStage(g),xt=o.getFragmentShaderStage(g);o.update(g,Fe,xt),we=Fe.id,Re=xt.id}let He=i.getRenderTarget(),Ie=i.state.buffers.depth.getReversed(),ke=P.isInstancedMesh===!0,re=P.isBatchedMesh===!0,ue=!!g.map,xe=!!g.matcap,Se=!!G,ce=Se&&G.isPMREMTexture===!0,de=!!g.aoMap,ze=!!g.lightMap,Ue=!!g.bumpMap&&g.wireframe===!1,Ve=!!g.normalMap,ve=!!g.displacementMap,Le=!!g.emissiveMap,J=!!g.metalnessMap,Ee=!!g.roughnessMap,L=g.anisotropy>0,R=g.clearcoat>0,me=g.diffuseRoughness>0,Y=g.dispersion>0,ge=g.retroreflectivity>0,k=g.iridescence>0,ye=g.sheen>0,X=g.transmission>0,se=L&&!!g.anisotropyMap,C=R&&!!g.clearcoatMap,S=R&&!!g.clearcoatNormalMap,B=R&&!!g.clearcoatRoughnessMap,he=me&&!!g.diffuseRoughnessMap,K=k&&!!g.iridescenceMap,_e=k&&!!g.iridescenceThicknessMap,pe=ye&&!!g.sheenColorMap,Z=ye&&!!g.sheenRoughnessMap,W=!!g.specularMap,j=!!g.specularColorMap,N=!!g.specularIntensityMap,ae=X&&!!g.transmissionMap,le=X&&!!g.thicknessMap,Ae=!!g.gradientMap,Ce=!!g.alphaMap,Pe=g.alphaTest>0,Ye=!!g.alphaHash,it=!!g.extensions,Te=Bn;g.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(Te=i.toneMapping);let Ze=ce?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,nt={shaderID:F,shaderType:g.type,shaderName:g.name,vertexShader:be,fragmentShader:$,defines:g.defines,customVertexShaderID:we,customFragmentShaderID:Re,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:D,batching:re,batchingColor:re&&P._colorsTexture!==null,instancing:ke,instancingColor:ke&&P.instanceColor!==null,instancingMorph:ke&&P.morphTexture!==null,outputColorSpace:He===null?i.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ue,matcap:xe,envMap:Se,envMapMode:Se&&G.mapping,envMapPMREM:ce,envMapMaxLod:ce?Ze.length-1:null,envMapSize:ce?Ze[0].width:null,aoMap:de,lightMap:ze,bumpMap:Ue,normalMap:Ve,displacementMap:ve,emissiveMap:Le,normalMapObjectSpace:Ve&&g.normalMapType===gh,normalMapTangentSpace:Ve&&g.normalMapType===Sl,packedNormalMap:Ve&&g.normalMapType===Sl&&wg(g.normalMap.format),metalnessMap:J,roughnessMap:Ee,anisotropy:L,anisotropyMap:se,clearcoat:R,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:B,diffuseRoughness:me,diffuseRoughnessMap:he,dispersion:Y,retroreflection:ge,iridescence:k,iridescenceMap:K,iridescenceThicknessMap:_e,sheen:ye,sheenColorMap:pe,sheenRoughnessMap:Z,specularMap:W,specularColorMap:j,specularIntensityMap:N,transmission:X,transmissionMap:ae,thicknessMap:le,gradientMap:Ae,opaque:g.transparent===!1&&g.blending===Ai&&g.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Pe,alphaHash:Ye,combine:g.combine,mapUv:ue&&m(g.map.channel),aoMapUv:de&&m(g.aoMap.channel),lightMapUv:ze&&m(g.lightMap.channel),bumpMapUv:Ue&&m(g.bumpMap.channel),normalMapUv:Ve&&m(g.normalMap.channel),displacementMapUv:ve&&m(g.displacementMap.channel),emissiveMapUv:Le&&m(g.emissiveMap.channel),metalnessMapUv:J&&m(g.metalnessMap.channel),roughnessMapUv:Ee&&m(g.roughnessMap.channel),anisotropyMapUv:se&&m(g.anisotropyMap.channel),clearcoatMapUv:C&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:K&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:Z&&m(g.sheenRoughnessMap.channel),specularMapUv:W&&m(g.specularMap.channel),specularColorMapUv:j&&m(g.specularColorMap.channel),specularIntensityMapUv:N&&m(g.specularIntensityMap.channel),transmissionMapUv:ae&&m(g.transmissionMap.channel),thicknessMapUv:le&&m(g.thicknessMap.channel),alphaMapUv:Ce&&m(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ve||L),vertexNormals:!!U.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(ue||Ce),fog:!!z,useFog:g.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||U.attributes.normal===void 0&&Ve===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Ie,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Me,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:O.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:ue&&g.map.isVideoTexture===!0&&ct.getTransfer(g.map.colorSpace)===gt,decodeVideoTextureEmissive:Le&&g.emissiveMap.isVideoTexture===!0&&ct.getTransfer(g.emissiveMap.colorSpace)===gt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===nn,flipSided:g.side===Vt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:it&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&g.extensions.multiDraw===!0||re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function v(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)w.push(I),w.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(d(w,g),f(w,g),w.push(i.outputColorSpace)),w.push(g.customProgramCacheKey),w.join()}function d(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbes),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function f(g,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function _(g){let w=u[g.type],I;if(w){let E=Vn[w];I=Ph.clone(E.uniforms)}else I=g.uniforms;return I}function y(g,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new Sg(i,w,g,s),c.push(I),h.set(w,I)),I}function M(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function b(){o.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:b}}function Ag(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Eg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $h(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,x,v,d,f){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:m,material:x,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:d,group:f},i[e]=_):(_.id=u.id,_.object=u,_.geometry=m,_.material=x,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=d,_.group=f),e++,_}function l(u,m,x,v,d,f,_){_.reversedDepth===!0&&(d=-d);let y=o(u,m,x,v,d,f);x.transmission>0?n.push(y):x.transparent===!0?s.push(y):t.push(y)}function c(u,m,x,v,d,f){let _=o(u,m,x,v,d,f);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,m){t.length>1&&t.sort(u||Eg),n.length>1&&n.sort(m||$h),s.length>1&&s.sort(m||$h)}function p(){for(let u=e,m=i.length;u<m;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function Cg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Qh,i.set(n,[a])):s>=r.length?(a=new Qh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ne,color:new Ke};break;case"SpotLight":t={position:new ne,direction:new ne,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return i[e.id]=t,t}}}function Ig(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Pg=0;function Lg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Dg(i){let e=new Rg,t=Ig(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ne);let s=new ne,r=new pt,a=new pt;function o(c){let h=0,p=0,u=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let m=0,x=0,v=0,d=0,f=0,_=0,y=0,M=0,T=0,b=0,g=0,w=0,I=0,E=0;c.sort(Lg);for(let O=0,z=c.length;O<z;O++){let U=c[O],q=U.color,ee=U.intensity,G=U.distance,F=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===zn?F=U.shadow.map.texture:F=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=q.r*ee,p+=q.g*ee,u+=q.b*ee;else if(U.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(U.sh.coefficients[D],ee);E++}else if(U.isSunLight){let D=e.get(U);if(D.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let H=U.shadow,ie=t.get(U);ie.shadowIntensity=H.intensity,ie.shadowBias=H.bias,ie.shadowNormalBias=H.normalBias,ie.shadowRadius=H.radius,ie.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[x]=ie,n.sunShadowMap[x]=F;let Me=H.getViewportCount();for(let be=0;be<Me;be++)n.sunShadowMatrix[v+be]=H.getMatrix(be),n.sunShadowCascade[v+be]=H._cascadeData[be];v+=Me,x++}n.sun[m]=D,m++}else if(U.isDirectionalLight){let D=e.get(U);if(D.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let H=U.shadow,ie=t.get(U);ie.shadowIntensity=H.intensity,ie.shadowBias=H.bias,ie.shadowNormalBias=H.normalBias,ie.shadowRadius=H.radius,ie.shadowMapSize=H.mapSize,n.directionalShadow[d]=ie,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=U.shadow.matrix,T++}n.directional[d]=D,d++}else if(U.isSpotLight){let D=e.get(U);D.position.setFromMatrixPosition(U.matrixWorld),D.color.copy(q).multiplyScalar(ee),D.distance=G,D.coneCos=Math.cos(U.angle),D.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),D.decay=U.decay,n.spot[_]=D;let H=U.shadow;if(U.map&&(n.spotLightMap[w]=U.map,w++,H.updateMatrices(U),U.castShadow&&I++),n.spotLightMatrix[_]=H.matrix,U.castShadow){let ie=t.get(U);ie.shadowIntensity=H.intensity,ie.shadowBias=H.bias,ie.shadowNormalBias=H.normalBias,ie.shadowRadius=H.radius,ie.shadowMapSize=H.mapSize,n.spotShadow[_]=ie,n.spotShadowMap[_]=F,g++}_++}else if(U.isRectAreaLight){let D=e.get(U);D.color.copy(q).multiplyScalar(ee),D.halfWidth.set(U.width*.5,0,0),D.halfHeight.set(0,U.height*.5,0),n.rectArea[y]=D,y++}else if(U.isPointLight){let D=e.get(U);if(D.color.copy(U.color).multiplyScalar(U.intensity),D.distance=U.distance,D.decay=U.decay,U.castShadow){let H=U.shadow,ie=t.get(U);ie.shadowIntensity=H.intensity,ie.shadowBias=H.bias,ie.shadowNormalBias=H.normalBias,ie.shadowRadius=H.radius,ie.shadowMapSize=H.mapSize,ie.shadowCameraNear=H.camera.near,ie.shadowCameraFar=H.camera.far,n.pointShadow[f]=ie,n.pointShadowMap[f]=F,n.pointShadowMatrix[f]=U.shadow.matrix,b++}n.point[f]=D,f++}else if(U.isHemisphereLight){let D=e.get(U);D.skyColor.copy(U.color).multiplyScalar(ee),D.groundColor.copy(U.groundColor).multiplyScalar(ee),n.hemi[M]=D,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let P=n.hash;(P.sunLength!==m||P.directionalLength!==d||P.pointLength!==f||P.spotLength!==_||P.rectAreaLength!==y||P.hemiLength!==M||P.numSunShadows!==x||P.numDirectionalShadows!==T||P.numPointShadows!==b||P.numSpotShadows!==g||P.numSpotMaps!==w||P.numLightProbes!==E)&&(n.sun.length=m,n.directional.length=d,n.spot.length=_,n.rectArea.length=y,n.point.length=f,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=E,P.sunLength=m,P.directionalLength=d,P.pointLength=f,P.spotLength=_,P.rectAreaLength=y,P.hemiLength=M,P.numSunShadows=x,P.numDirectionalShadows=T,P.numPointShadows=b,P.numSpotShadows=g,P.numSpotMaps=w,P.numLightProbes=E,n.version=Pg++)}function l(c,h){let p=0,u=0,m=0,x=0,v=0,d=0,f=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let T=n.sun[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(f),p++}else if(M.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),u++}else if(M.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),x++}else if(M.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let T=n.point[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(f),m++}else if(M.isHemisphereLight){let T=n.hemi[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(f),d++}}}return{setup:o,setupView:l,state:n}}function jh(i){let e=new Dg(i),t=[],n=[],s=[];function r(p){h.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function l(){e.setup(t),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ng(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new jh(i),e.set(s,[o])):r>=a.length?(o=new jh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ug=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fg=`uniform sampler2D shadow_pass;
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
}`,Og=[new ne(1,0,0),new ne(-1,0,0),new ne(0,1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1)],Bg=[new ne(0,-1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1),new ne(0,-1,0),new ne(0,-1,0)],eu=new pt,lr=new ne,Fl=new ne;function zg(i,e,t){let n=new ni,s=new rt,r=new rt,a=new wt,o=new ca,l=new ha,c={},h=t.maxTextureSize,p={[Ti]:Vt,[Vt]:Ti,[nn]:nn},u=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Ug,fragmentShader:Fg}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let x=new ln;x.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Et(x,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=js;let f=this.type;this.render=function(b,g,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===Yc&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=js);let I=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(zi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=f!==this.type;z&&g.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(q=>q.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,q=b.length;U<q;U++){let ee=b[U],G=ee.shadow;if(G===void 0){Je("WebGLShadowMap:",ee,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let F=G.getFrameExtents();s.multiply(F),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,G.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=D,G.map===null||z===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ms){if(ee.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Dt(s.x,s.y,{format:zn,type:dn,minFilter:Lt,magFilter:Lt,generateMipmaps:!1}),G.map.texture.name=ee.name+".shadowMap",G.map.depthTexture=new cn(s.x,s.y,sn),G.map.depthTexture.name=ee.name+".shadowMapDepth",G.map.depthTexture.format=ei,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ct,G.map.depthTexture.magFilter=Ct}else ee.isPointLight?(G.map=new hr(s.x),G.map.depthTexture=new Zs(s.x,Qt)):(G.map=new Dt(s.x,s.y),G.map.depthTexture=new cn(s.x,s.y,Qt)),G.map.depthTexture.name=ee.name+".shadowMap",G.map.depthTexture.format=ei,this.type===js?(G.map.depthTexture.compareFunction=D?wl:bl,G.map.depthTexture.minFilter=Lt,G.map.depthTexture.magFilter=Lt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ct,G.map.depthTexture.magFilter=Ct);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let H=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();ee.isPointLight!==!0&&G.updateMatrices(ee,w);let ie=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let Me=0;Me<H;Me++){let be=G.getCamera(Me);if(ee.isPointLight){let $=G.camera,we=G.matrix,Re=ee.distance||$.far;Re!==$.far&&($.far=Re,$.updateProjectionMatrix()),lr.setFromMatrixPosition(ee.matrixWorld),$.position.copy(lr),Fl.copy($.position),Fl.add(Og[Me]),$.up.copy(Bg[Me]),$.lookAt(Fl),$.updateMatrixWorld(),we.makeTranslation(-lr.x,-lr.y,-lr.z),eu.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),G._frustum.setFromProjectionMatrix(eu,$.coordinateSystem,$.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(G.map),i.clear());let $=G.getViewport(Me);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),O.viewport(a)}n=G.getFrustum(Me),M(g,w,be,ee,ie,this.type)}G.isPointLightShadow!==!0&&this.type===ms&&_(G,w),G.needsUpdate=!1}f=this.type,d.needsUpdate=!1,i.setRenderTarget(I,E,P)};function _(b,g){let w=e.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new Dt(s.x,s.y,{format:zn,type:dn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(g,null,w,u,v,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(g,null,w,m,v,null)}function y(b,g,w,I){let E=null,P=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)E=P;else if(E=w.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let O=E.uuid,z=g.uuid,U=c[O];U===void 0&&(U={},c[O]=U);let q=U[z];q===void 0&&(q=E.clone(),U[z]=q,g.addEventListener("dispose",T)),E=q}if(E.visible=g.visible,E.wireframe=g.wireframe,I===ms?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:p[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let O=i.properties.get(E);O.light=w}return E}function M(b,g,w,I,E,P){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===ms)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let U=e.update(b),q=b.material;if(Array.isArray(q)){let ee=U.groups;for(let G=0,F=ee.length;G<F;G++){let D=ee[G],H=q[D.materialIndex];if(H&&H.visible){let ie=y(b,H,I,P);b.onBeforeShadow(i,b,g,w,U,ie,D),i.renderBufferDirect(w,null,U,ie,b,D),b.onAfterShadow(i,b,g,w,U,ie,D)}}}else if(q.visible){let ee=y(b,q,I,P);b.onBeforeShadow(i,b,g,w,U,ee,null),i.renderBufferDirect(w,null,U,ee,b,null),b.onAfterShadow(i,b,g,w,U,ee,null)}}let z=b.children;for(let U=0,q=z.length;U<q;U++)M(z[U],g,w,I,E,P)}function T(b){b.target.removeEventListener("dispose",T);for(let w in c){let I=c[w],E=b.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function kg(i,e){function t(){let N=!1,ae=new wt,le=null,Ae=new wt(0,0,0,0);return{setMask:function(Ce){le!==Ce&&!N&&(i.colorMask(Ce,Ce,Ce,Ce),le=Ce)},setLocked:function(Ce){N=Ce},setClear:function(Ce,Pe,Ye,it,Te){Te===!0&&(Ce*=it,Pe*=it,Ye*=it),ae.set(Ce,Pe,Ye,it),Ae.equals(ae)===!1&&(i.clearColor(Ce,Pe,Ye,it),Ae.copy(ae))},reset:function(){N=!1,le=null,Ae.set(-1,0,0,0)}}}function n(){let N=!1,ae=!1,le=null,Ae=null,Ce=null;return{setReversed:function(Pe){if(ae!==Pe){let Ye=e.get("EXT_clip_control");Pe?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),ae=Pe;let it=Ce;Ce=null,this.setClear(it)}},getReversed:function(){return ae},setTest:function(Pe){Pe?Ie(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(Pe){le!==Pe&&!N&&(i.depthMask(Pe),le=Pe)},setFunc:function(Pe){if(ae&&(Pe=Eh[Pe]),Ae!==Pe){switch(Pe){case Zr:i.depthFunc(i.NEVER);break;case Jr:i.depthFunc(i.ALWAYS);break;case Kr:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case $r:i.depthFunc(i.EQUAL);break;case Qr:i.depthFunc(i.GEQUAL);break;case jr:i.depthFunc(i.GREATER);break;case ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=Pe}},setLocked:function(Pe){N=Pe},setClear:function(Pe){Ce!==Pe&&(Ce=Pe,ae&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){N=!1,le=null,Ae=null,Ce=null,ae=!1}}}function s(){let N=!1,ae=null,le=null,Ae=null,Ce=null,Pe=null,Ye=null,it=null,Te=null;return{setTest:function(Ze){N||(Ze?Ie(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(Ze){ae!==Ze&&!N&&(i.stencilMask(Ze),ae=Ze)},setFunc:function(Ze,nt,Fe){(le!==Ze||Ae!==nt||Ce!==Fe)&&(i.stencilFunc(Ze,nt,Fe),le=Ze,Ae=nt,Ce=Fe)},setOp:function(Ze,nt,Fe){(Pe!==Ze||Ye!==nt||it!==Fe)&&(i.stencilOp(Ze,nt,Fe),Pe=Ze,Ye=nt,it=Fe)},setLocked:function(Ze){N=Ze},setClear:function(Ze){Te!==Ze&&(i.clearStencil(Ze),Te=Ze)},reset:function(){N=!1,ae=null,le=null,Ae=null,Ce=null,Pe=null,Ye=null,it=null,Te=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},p={},u={},m=new WeakMap,x=[],v=null,d=!1,f=null,_=null,y=null,M=null,T=null,b=null,g=null,w=new Ke(0,0,0),I=0,E=!1,P=null,O=null,z=null,U=null,q=null,ee=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,F=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(D)[1]),G=F>=1):D.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),G=F>=2);let H=null,ie={},Me=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),$=new wt().fromArray(Me),we=new wt().fromArray(be);function Re(N,ae,le,Ae){let Ce=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(N,Pe),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<le;Ye++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(ae+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Pe}let He={};He[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),He[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),He[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ie(i.DEPTH_TEST),a.setFunc(os),Ue(!1),Ve(nl),Ie(i.CULL_FACE),de(zi);function Ie(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ke(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function re(N,ae){return u[N]!==ae?(i.bindFramebuffer(N,ae),u[N]=ae,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ae),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function ue(N,ae){let le=x,Ae=!1;if(N){le=m.get(ae),le===void 0&&(le=[],m.set(ae,le));let Ce=N.textures;if(le.length!==Ce.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,Ye=Ce.length;Pe<Ye;Pe++)le[Pe]=i.COLOR_ATTACHMENT0+Pe;le.length=Ce.length,Ae=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(le)}function xe(N){return v!==N?(i.useProgram(N),v=N,!0):!1}let Se={[ki]:i.FUNC_ADD,[Jc]:i.FUNC_SUBTRACT,[Kc]:i.FUNC_REVERSE_SUBTRACT};Se[$c]=i.MIN,Se[Qc]=i.MAX;let ce={[jc]:i.ZERO,[eh]:i.ONE,[th]:i.SRC_COLOR,[rl]:i.SRC_ALPHA,[oh]:i.SRC_ALPHA_SATURATE,[rh]:i.DST_COLOR,[ih]:i.DST_ALPHA,[nh]:i.ONE_MINUS_SRC_COLOR,[al]:i.ONE_MINUS_SRC_ALPHA,[ah]:i.ONE_MINUS_DST_COLOR,[sh]:i.ONE_MINUS_DST_ALPHA,[lh]:i.CONSTANT_COLOR,[ch]:i.ONE_MINUS_CONSTANT_COLOR,[hh]:i.CONSTANT_ALPHA,[uh]:i.ONE_MINUS_CONSTANT_ALPHA};function de(N,ae,le,Ae,Ce,Pe,Ye,it,Te,Ze){if(N===zi){d===!0&&(ke(i.BLEND),d=!1);return}if(d===!1&&(Ie(i.BLEND),d=!0),N!==Zc){if(N!==f||Ze!==E){if((_!==ki||T!==ki)&&(i.blendEquation(i.FUNC_ADD),_=ki,T=ki),Ze)switch(N){case Ai:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFunc(i.ONE,i.ONE);break;case il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",N);break}else switch(N){case Ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case il:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sl:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",N);break}y=null,M=null,b=null,g=null,w.set(0,0,0),I=0,f=N,E=Ze}return}Ce=Ce||ae,Pe=Pe||le,Ye=Ye||Ae,(ae!==_||Ce!==T)&&(i.blendEquationSeparate(Se[ae],Se[Ce]),_=ae,T=Ce),(le!==y||Ae!==M||Pe!==b||Ye!==g)&&(i.blendFuncSeparate(ce[le],ce[Ae],ce[Pe],ce[Ye]),y=le,M=Ae,b=Pe,g=Ye),(it.equals(w)===!1||Te!==I)&&(i.blendColor(it.r,it.g,it.b,Te),w.copy(it),I=Te),f=N,E=!1}function ze(N,ae){N.side===nn?ke(i.CULL_FACE):Ie(i.CULL_FACE);let le=N.side===Vt;ae&&(le=!le),Ue(le),N.blending===Ai&&N.transparent===!1?de(zi):de(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Ae=N.stencilWrite;o.setTest(Ae),Ae&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Le(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Ie(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(N){P!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),P=N)}function Ve(N){N!==Xc?(Ie(i.CULL_FACE),N!==O&&(N===nl?i.cullFace(i.BACK):N===qc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),O=N}function ve(N){N!==z&&(G&&i.lineWidth(N),z=N)}function Le(N,ae,le){N?(Ie(i.POLYGON_OFFSET_FILL),(U!==ae||q!==le)&&(U=ae,q=le,a.getReversed()&&(ae=-ae,le=-le),i.polygonOffset(ae,le))):ke(i.POLYGON_OFFSET_FILL)}function J(N){N?Ie(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function Ee(N){N===void 0&&(N=i.TEXTURE0+ee-1),H!==N&&(i.activeTexture(N),H=N)}function L(N,ae,le){le===void 0&&(H===null?le=i.TEXTURE0+ee-1:le=H);let Ae=ie[le];Ae===void 0&&(Ae={type:void 0,texture:void 0},ie[le]=Ae),(Ae.type!==N||Ae.texture!==ae)&&(H!==le&&(i.activeTexture(le),H=le),i.bindTexture(N,ae||He[N]),Ae.type=N,Ae.texture=ae)}function R(){let N=ie[H];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function me(){try{i.compressedTexImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function ge(){try{i.texSubImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function k(){try{i.texSubImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function ye(){try{i.compressedTexSubImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function X(){try{i.compressedTexSubImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function se(){try{i.texStorage2D(...arguments)}catch(N){je("WebGLState:",N)}}function C(){try{i.texStorage3D(...arguments)}catch(N){je("WebGLState:",N)}}function S(){try{i.texImage2D(...arguments)}catch(N){je("WebGLState:",N)}}function B(){try{i.texImage3D(...arguments)}catch(N){je("WebGLState:",N)}}function he(N){return p[N]!==void 0?p[N]:i.getParameter(N)}function K(N,ae){p[N]!==ae&&(i.pixelStorei(N,ae),p[N]=ae)}function _e(N){$.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function pe(N){we.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),we.copy(N))}function Z(N,ae){let le=c.get(ae);le===void 0&&(le=new WeakMap,c.set(ae,le));let Ae=le.get(N);Ae===void 0&&(Ae=i.getUniformBlockIndex(ae,N.name),i.uniformBlockBinding(ae,Ae,Ae),le.set(N,Ae))}function W(N,ae,le){let Ce=c.get(ae).get(N);l[Ce]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,le),l[Ce]=le)}function j(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},H=null,ie={},u={},l={},m=new WeakMap,x=[],v=null,d=!1,f=null,_=null,y=null,M=null,T=null,b=null,g=null,w=new Ke(0,0,0),I=0,E=!1,P=null,O=null,z=null,U=null,q=null,$.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ie,disable:ke,bindFramebuffer:re,drawBuffers:ue,useProgram:xe,setBlending:de,setMaterial:ze,setFlipSided:Ue,setCullFace:Ve,setLineWidth:ve,setPolygonOffset:Le,setScissorTest:J,activeTexture:Ee,bindTexture:L,unbindTexture:R,compressedTexImage2D:me,compressedTexImage3D:Y,texImage2D:S,texImage3D:B,pixelStorei:K,getParameter:he,updateUBOMapping:Z,uniformBlockBinding:W,texStorage2D:se,texStorage3D:C,texSubImage2D:ge,texSubImage3D:k,compressedTexSubImage2D:ye,compressedTexSubImage3D:X,scissor:_e,viewport:pe,reset:j}}function Vg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,p=new Set,u,m=new WeakMap,x=new Set,v=new FinalizationRegistry(C=>x.delete(C)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,S){return d?new OffscreenCanvas(C,S):Vs("canvas")}function _(C,S,B){let he=1,K=se(C);if((K.width>B||K.height>B)&&(he=B/Math.max(K.width,K.height)),he<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let _e=Math.floor(he*K.width),pe=Math.floor(he*K.height);u===void 0&&(u=f(_e,pe));let Z=S?f(_e,pe):u;return Z.width=_e,Z.height=pe,Z.getContext("2d").drawImage(C,0,0,_e,pe),Je("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+_e+"x"+pe+")."),Z}else return"data"in C&&Je("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function y(C){return C.generateMipmaps}function M(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,S,B,he,K,_e=!1){if(C!==null){if(i[C]!==void 0)return i[C];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pe;he&&(pe=e.get("EXT_texture_norm16"),pe||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=S;if(S===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8),B===i.UNSIGNED_SHORT&&pe&&(Z=pe.R16_EXT),B===i.SHORT&&pe&&(Z=pe.R16_SNORM_EXT)),S===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),S===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8),B===i.UNSIGNED_SHORT&&pe&&(Z=pe.RG16_EXT),B===i.SHORT&&pe&&(Z=pe.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&(B===i.UNSIGNED_SHORT&&pe&&(Z=pe.RGB16_EXT),B===i.SHORT&&pe&&(Z=pe.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),S===i.RGBA){let W=_e?zs:ct.getTransfer(K);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=W===gt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&pe&&(Z=pe.RGBA16_EXT),B===i.SHORT&&pe&&(Z=pe.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function g(C,S){let B;return C?S===null||S===Qt||S===Gi?B=i.DEPTH24_STENCIL8:S===sn?B=i.DEPTH32F_STENCIL8:S===xs&&(B=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Qt||S===Gi?B=i.DEPTH_COMPONENT24:S===sn?B=i.DEPTH_COMPONENT32F:S===xs&&(B=i.DEPTH_COMPONENT16),B}function w(C,S){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ct&&C.minFilter!==Lt?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function I(C){let S=new WeakRef(C);n.get(C).__ref=S,x.add(S),v.register(C,S,S)}function E(C){let S=n.get(C).__ref;S!==void 0&&(x.delete(S),v.unregister(S))}function P(C){z(C.target)}function O(C){U(C.target)}function z(C){C.removeEventListener("dispose",P),E(C),ee(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&p.delete(C)}function U(C){C.removeEventListener("dispose",O),E(C),F(C)}function q(){for(let C of x){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?U(S):z(S))}x.clear(),p.clear()}function ee(C){let S=n.get(C);if(S.__webglInit===void 0)return;let B=C.source,he=m.get(B);if(he){let K=he[S.__cacheKey];K.usedTimes--,K.usedTimes===0&&G(C),Object.keys(he).length===0&&m.delete(B)}n.remove(C)}function G(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let B=C.source,he=m.get(B);delete he[S.__cacheKey],a.memory.textures--}function F(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let B=C.depthTexture;if(B&&B.renderTarget===C&&z(B),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let _e=0;_e<S.__webglFramebuffer[K].length;_e++)i.deleteFramebuffer(S.__webglFramebuffer[K][_e]);else i.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)i.deleteFramebuffer(S.__webglFramebuffer[K]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let he=C.textures;for(let K=0,_e=he.length;K<_e;K++){let pe=n.get(he[K]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(he[K])}n.remove(C)}let D=0;function H(){D=0}function ie(){return D}function Me(C){D=C}function be(){let C=D;return C>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function $(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function we(C,S){let B=n.get(C);if(C.isVideoTexture&&ye(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let he=C.image;if(he===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ze(B,C,S);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+S)}function Re(C,S){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){ze(B,C,S);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+S)}function He(C,S){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){ze(B,C,S);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+S)}function Ie(C,S){let B=n.get(C);if(C.version>0&&B.__version!==C.version){Ue(B,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+S)}let ke={[jn]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[ta]:i.MIRRORED_REPEAT},re={[Ct]:i.NEAREST,[ph]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[Lt]:i.LINEAR,[wa]:i.LINEAR_MIPMAP_NEAREST,[un]:i.LINEAR_MIPMAP_LINEAR},ue={[_h]:i.NEVER,[Tl]:i.ALWAYS,[vh]:i.LESS,[bl]:i.LEQUAL,[yh]:i.EQUAL,[wl]:i.GEQUAL,[Mh]:i.GREATER,[Sh]:i.NOTEQUAL};function xe(C,S){if(S.type===sn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Lt||S.magFilter===wa||S.magFilter===tr||S.magFilter===un||S.minFilter===Lt||S.minFilter===wa||S.minFilter===tr||S.minFilter===un)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ke[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ke[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ke[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,re[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,re[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ue[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ct||S.minFilter!==tr&&S.minFilter!==un||S.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Se(C,S){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",P),I(S));let he=S.source,K=m.get(he);K===void 0&&(K={},m.set(he,K));let _e=$(S);if(_e!==C.__cacheKey){K[_e]===void 0&&(K[_e]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[_e].usedTimes++;let pe=K[C.__cacheKey];pe!==void 0&&(K[C.__cacheKey].usedTimes--,pe.usedTimes===0&&G(S)),C.__cacheKey=_e,C.__webglTexture=K[_e].texture}return B}function ce(C,S,B){return Math.floor(Math.floor(C/B)/S)}function de(C,S,B,he){let _e=C.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,B,he,S.data);else{_e.sort((N,ae)=>N.start-ae.start);let pe=0;for(let N=1;N<_e.length;N++){let ae=_e[pe],le=_e[N],Ae=ae.start+ae.count,Ce=ce(le.start,S.width,4),Pe=ce(ae.start,S.width,4);le.start<=Ae+1&&Ce===Pe&&ce(le.start+le.count-1,S.width,4)===Ce?ae.count=Math.max(ae.count,le.start+le.count-ae.start):(++pe,_e[pe]=le)}_e.length=pe+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),W=t.getParameter(i.UNPACK_SKIP_PIXELS),j=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let N=0,ae=_e.length;N<ae;N++){let le=_e[N],Ae=Math.floor(le.start/4),Ce=Math.ceil(le.count/4),Pe=Ae%S.width,Ye=Math.floor(Ae/S.width),it=Ce,Te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(i.TEXTURE_2D,0,Pe,Ye,it,Te,B,he,S.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,W),t.pixelStorei(i.UNPACK_SKIP_ROWS,j)}}function ze(C,S,B){let he=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(he=i.TEXTURE_3D);let K=Se(C,S),_e=S.source;t.bindTexture(he,C.__webglTexture,i.TEXTURE0+B);let pe=n.get(_e);if(_e.version!==pe.__version||K===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Te=ct.getPrimaries(ct.workingColorSpace),Ze=S.colorSpace===ri?null:ct.getPrimaries(S.colorSpace),nt=S.colorSpace===ri||Te===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let W=_(S.image,!1,s.maxTextureSize);W=X(S,W);let j=r.convert(S.format,S.colorSpace),N=r.convert(S.type),ae=b(S.internalFormat,j,N,S.normalized,S.colorSpace,S.isVideoTexture);xe(he,S);let le,Ae=S.mipmaps,Ce=S.isVideoTexture!==!0,Pe=pe.__version===void 0||K===!0,Ye=_e.dataReady,it=w(S,W);if(S.isDepthTexture)ae=g(S.format===si,S.type),Pe&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,ae,W.width,W.height):t.texImage2D(i.TEXTURE_2D,0,ae,W.width,W.height,0,j,N,null));else if(S.isDataTexture)if(Ae.length>0){Ce&&Pe&&t.texStorage2D(i.TEXTURE_2D,it,ae,Ae[0].width,Ae[0].height);for(let Te=0,Ze=Ae.length;Te<Ze;Te++)le=Ae[Te],Ce?Ye&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,le.width,le.height,j,N,le.data):t.texImage2D(i.TEXTURE_2D,Te,ae,le.width,le.height,0,j,N,le.data);S.generateMipmaps=!1}else Ce?(Pe&&t.texStorage2D(i.TEXTURE_2D,it,ae,W.width,W.height),Ye&&de(S,W,j,N)):t.texImage2D(i.TEXTURE_2D,0,ae,W.width,W.height,0,j,N,W.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ce&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,ae,Ae[0].width,Ae[0].height,W.depth);for(let Te=0,Ze=Ae.length;Te<Ze;Te++)if(le=Ae[Te],S.format!==fn)if(j!==null)if(Ce){if(Ye)if(S.layerUpdates.size>0){let nt=Nl(le.width,le.height,S.format,S.type);for(let Fe of S.layerUpdates){let xt=le.data.subarray(Fe*nt/le.data.BYTES_PER_ELEMENT,(Fe+1)*nt/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,Fe,le.width,le.height,1,j,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,le.width,le.height,W.depth,j,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Te,ae,le.width,le.height,W.depth,0,le.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,le.width,le.height,W.depth,j,N,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Te,ae,le.width,le.height,W.depth,0,j,N,le.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Ce&&Pe&&t.texStorage2D(i.TEXTURE_2D,it,ae,Ae[0].width,Ae[0].height);for(let Te=0,Ze=Ae.length;Te<Ze;Te++)le=Ae[Te],S.format!==fn?j!==null?Ce?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,Te,0,0,le.width,le.height,j,le.data):t.compressedTexImage2D(i.TEXTURE_2D,Te,ae,le.width,le.height,0,le.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?Ye&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,le.width,le.height,j,N,le.data):t.texImage2D(i.TEXTURE_2D,Te,ae,le.width,le.height,0,j,N,le.data)}else if(S.isDataArrayTexture)if(Ce){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,ae,W.width,W.height,W.depth),Ye)if(S.layerUpdates.size>0){let Te=Nl(W.width,W.height,S.format,S.type);for(let Ze of S.layerUpdates){let nt=W.data.subarray(Ze*Te/W.data.BYTES_PER_ELEMENT,(Ze+1)*Te/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,W.width,W.height,1,j,N,nt)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,j,N,W.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,W.width,W.height,W.depth,0,j,N,W.data);else if(S.isData3DTexture)Ce?(Pe&&t.texStorage3D(i.TEXTURE_3D,it,ae,W.width,W.height,W.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,j,N,W.data)):t.texImage3D(i.TEXTURE_3D,0,ae,W.width,W.height,W.depth,0,j,N,W.data);else if(S.isFramebufferTexture){if(Pe)if(Ce)t.texStorage2D(i.TEXTURE_2D,it,ae,W.width,W.height);else{let Te=W.width,Ze=W.height;for(let nt=0;nt<it;nt++)t.texImage2D(i.TEXTURE_2D,nt,ae,Te,Ze,0,j,N,null),Te>>=1,Ze>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let Te=i.canvas;if(Te.hasAttribute("layoutsubtree")||Te.setAttribute("layoutsubtree","true"),W.parentNode!==Te){Te.appendChild(W),p.add(S),Te.onpaint=Ze=>{let nt=Ze.changedElements;for(let Fe of p)nt.includes(Fe.image)&&(Fe.needsUpdate=!0)},Te.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,W);else{let nt=i.RGBA,Fe=i.RGBA,xt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,nt,Fe,xt,W)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(Ce&&Pe){let Te=se(Ae[0]);t.texStorage2D(i.TEXTURE_2D,it,ae,Te.width,Te.height)}for(let Te=0,Ze=Ae.length;Te<Ze;Te++)le=Ae[Te],Ce?Ye&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,j,N,le):t.texImage2D(i.TEXTURE_2D,Te,ae,j,N,le);S.generateMipmaps=!1}else if(Ce){if(Pe){let Te=se(W);t.texStorage2D(i.TEXTURE_2D,it,ae,Te.width,Te.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,j,N,W)}else t.texImage2D(i.TEXTURE_2D,0,ae,j,N,W);y(S)&&S.mipmapsAutoUpdate===!0&&M(he),pe.__version=_e.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Ue(C,S,B){if(S.image.length!==6)return;let he=Se(C,S),K=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);let _e=n.get(K);if(K.version!==_e.__version||he===!0){t.activeTexture(i.TEXTURE0+B);let pe=ct.getPrimaries(ct.workingColorSpace),Z=S.colorSpace===ri?null:ct.getPrimaries(S.colorSpace),W=S.colorSpace===ri||pe===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let j=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,ae=[];for(let Fe=0;Fe<6;Fe++)!j&&!N?ae[Fe]=_(S.image[Fe],!0,s.maxCubemapSize):ae[Fe]=N?S.image[Fe].image:S.image[Fe],ae[Fe]=X(S,ae[Fe]);let le=ae[0],Ae=r.convert(S.format,S.colorSpace),Ce=r.convert(S.type),Pe=b(S.internalFormat,Ae,Ce,S.normalized,S.colorSpace),Ye=S.isVideoTexture!==!0,it=_e.__version===void 0||he===!0,Te=K.dataReady,Ze=w(S,le);xe(i.TEXTURE_CUBE_MAP,S);let nt;if(S.isDepthTexture){if(Pe=g(S.format===si,S.type),it)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pe,le.width,le.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Pe,le.width,le.height,0,Ae,Ce,null)}else if(j){Ye&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Pe,le.width,le.height);for(let Fe=0;Fe<6;Fe++){nt=ae[Fe].mipmaps;for(let xt=0;xt<nt.length;xt++){let Ot=nt[xt];S.format!==fn?Ae!==null?Ye?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,xt,0,0,Ot.width,Ot.height,Ae,Ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,xt,Pe,Ot.width,Ot.height,0,Ot.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,xt,0,0,Ot.width,Ot.height,Ae,Ce,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,xt,Pe,Ot.width,Ot.height,0,Ae,Ce,Ot.data)}}}else{if(nt=S.mipmaps,Ye&&it){nt.length>0&&Ze++;let Fe=se(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Pe,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(N){Ye?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,ae[Fe].width,ae[Fe].height,Ae,Ce,ae[Fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Pe,ae[Fe].width,ae[Fe].height,0,Ae,Ce,ae[Fe].data);for(let xt=0;xt<nt.length;xt++){let fi=nt[xt].image[Fe].image;Ye?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,xt+1,0,0,fi.width,fi.height,Ae,Ce,fi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,xt+1,Pe,fi.width,fi.height,0,Ae,Ce,fi.data)}}else{Ye?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,Ae,Ce,ae[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Pe,Ae,Ce,ae[Fe]);for(let xt=0;xt<nt.length;xt++){let Ot=nt[xt];Ye?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,xt+1,0,0,Ae,Ce,Ot.image[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,xt+1,Pe,Ae,Ce,Ot.image[Fe])}}}y(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),_e.__version=K.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Ve(C,S,B,he,K,_e){let pe=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),W=b(B.internalFormat,pe,Z,B.normalized,B.colorSpace),j=n.get(S),N=n.get(B);if(N.__renderTarget=S,!j.__hasExternalTextures){let ae=Math.max(1,S.width>>_e),le=Math.max(1,S.height>>_e);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,_e,W,ae,le,S.depth,0,pe,Z,null):t.texImage2D(K,_e,W,ae,le,0,pe,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),k(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,K,N.__webglTexture,0,ge(S)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,K,N.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(C,S,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let he=S.depthTexture,K=he&&he.isDepthTexture?he.type:null,_e=g(S.stencilBuffer,K),pe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;k(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(S),_e,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(S),_e,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,_e,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,C)}else{let he=S.textures;for(let K=0;K<he.length;K++){let _e=he[K],pe=r.convert(_e.format,_e.colorSpace),Z=r.convert(_e.type),W=b(_e.internalFormat,pe,Z,_e.normalized,_e.colorSpace);k(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(S),W,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(S),W,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,W,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(C,S,B){let he=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(S.depthTexture);K.__renderTarget=S;let _e=he?S.depthTexture.image[0]:S.depthTexture.image;(!K.__webglTexture||_e.width!==S.width||_e.height!==S.height)&&(_e.width=S.width,_e.height=S.height,S.depthTexture.needsUpdate=!0),he?Ie(S.depthTexture,0):we(S.depthTexture,0);let pe=K.__webglTexture,Z=ge(S),W=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,j=S.depthTexture.format===si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ei)k(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,W,pe,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,j,W,pe,0);else if(S.depthTexture.format===si)k(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,W,pe,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,j,W,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function J(C){let S=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let he=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),he){let K=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,he.removeEventListener("dispose",K)};he.addEventListener("dispose",K),S.__depthDisposeCallback=K}S.__boundDepthTexture=he}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(B)for(let he=0;he<6;he++)Le(S.__webglFramebuffer[he],C,he);else C.texture.mipmaps.length>0?Le(S.__webglFramebuffer[0],C,0):Le(S.__webglFramebuffer,C,0);else if(B){S.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[he]),S.__webglDepthbuffer[he]===void 0)S.__webglDepthbuffer[he]=i.createRenderbuffer(),ve(S.__webglDepthbuffer[he],C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,_e)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ve(S.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(C,S,B){let he=n.get(C);S!==void 0&&Ve(he.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&J(C)}function L(C){let S=C.texture,B=n.get(C),he=n.get(S);C.addEventListener("dispose",O),I(C);let K=C.textures,_e=C.isWebGLCubeRenderTarget===!0,pe=K.length>1;if(pe||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=S.version,a.memory.textures++),_e){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let W=0;W<S.mipmaps.length;W++)B.__webglFramebuffer[Z][W]=i.createFramebuffer()}else B.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(S.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<S.mipmaps.length;Z++)B.__webglFramebuffer[Z]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(pe)for(let Z=0,W=K.length;Z<W;Z++){let j=n.get(K[Z]);j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&k(C)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<K.length;Z++){let W=K[Z];B.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let j=r.convert(W.format,W.colorSpace),N=r.convert(W.type),ae=b(W.internalFormat,j,N,W.normalized,W.colorSpace,C.isXRRenderTarget===!0),le=ge(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,ae,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),xe(i.TEXTURE_CUBE_MAP,S);for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0)for(let W=0;W<S.mipmaps.length;W++)Ve(B.__webglFramebuffer[Z][W],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,W);else Ve(B.__webglFramebuffer[Z],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);y(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let Z=0,W=K.length;Z<W;Z++){let j=K[Z],N=n.get(j),ae=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ae=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,N.__webglTexture),xe(ae,j),Ve(B.__webglFramebuffer,C,j,i.COLOR_ATTACHMENT0+Z,ae,0),y(j)&&M(ae)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,he.__webglTexture),xe(Z,S),S.mipmaps.length>0)for(let W=0;W<S.mipmaps.length;W++)Ve(B.__webglFramebuffer[W],C,S,i.COLOR_ATTACHMENT0,Z,W);else Ve(B.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,Z,0);y(S)?M(Z):S.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&J(C)}function R(C){let S=C.textures;for(let B=0,he=S.length;B<he;B++){let K=S[B];if(y(K)&&K.mipmapsAutoUpdate===!0){let _e=T(C),pe=n.get(K).__webglTexture;t.bindTexture(_e,pe),M(_e),t.unbindTexture()}}}let me=[];function Y(C){if(C.samples>0){if(k(C)===!1){let S=C.textures,B=C.width,he=C.height,K=i.COLOR_BUFFER_BIT,_e=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(C),Z=S.length>1;if(Z)for(let j=0;j<S.length;j++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let j=0;j<S.length;j++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[j]);let N=n.get(S[j]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,B,he,0,0,B,he,K,i.NEAREST),l===!0&&(me.length=0,me.push(i.COLOR_ATTACHMENT0+j),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&me.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let j=0;j<S.length;j++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,pe.__webglColorRenderbuffer[j]);let N=n.get(S[j]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ge(C){return Math.min(s.maxSamples,C.samples)}function k(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ye(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function X(C,S){let B=C.colorSpace,he=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Bs&&B!==ri&&(ct.getTransfer(B)===gt?(he!==fn||K!==$t)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",B)),S}function se(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=be,this.resetTextureUnits=H,this.getTextureUnits=ie,this.setTextureUnits=Me,this.setTexture2D=we,this.setTexture2DArray=Re,this.setTexture3D=He,this.setTextureCube=Ie,this.rebindTextures=Ee,this.setupRenderTarget=L,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=k,this.dispose=q}function Gg(i,e){function t(n,s=ri){let r,a=ct.getTransfer(s);if(n===$t)return i.UNSIGNED_BYTE;if(n===Aa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ea)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_l)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gl)return i.BYTE;if(n===xl)return i.SHORT;if(n===xs)return i.UNSIGNED_SHORT;if(n===Ta)return i.INT;if(n===Qt)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===yl)return i.ALPHA;if(n===Ml)return i.RGB;if(n===fn)return i.RGBA;if(n===ei)return i.DEPTH_COMPONENT;if(n===si)return i.DEPTH_STENCIL;if(n===Ca)return i.RED;if(n===Ra)return i.RED_INTEGER;if(n===zn)return i.RG;if(n===Ia)return i.RG_INTEGER;if(n===Pa)return i.RGBA_INTEGER;if(n===nr||n===ir||n===sr||n===rr)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===La||n===Da||n===Na||n===Ua)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===La)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fa||n===Oa||n===Ba||n===za||n===ka||n===ar||n===Va)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fa||n===Oa)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ba)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===za)return r.COMPRESSED_R11_EAC;if(n===ka)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ar)return r.COMPRESSED_RG11_EAC;if(n===Va)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===Ka||n===$a||n===Qa||n===ja||n===eo||n===to)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ga)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ha)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wa)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xa)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qa)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ya)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Za)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ja)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$a)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qa)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ja)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===eo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===to)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===no||n===io||n===so)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===no)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===so)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ro||n===ao||n===or||n===oo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Hg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wg=`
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

}`,Hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Js(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:Hg,fragmentShader:Wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wl=class extends Fn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,m=null,x=null,v=typeof XRWebGLBinding<"u",d=new Hl,f={},_=t.getContextAttributes(),y=null,M=null,T=[],b=[],g=new rt,w=null,I=null,E=new Kt;E.viewport=new wt;let P=new Kt;P.viewport=new wt;let O=[E,P],z=new Ma,U=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let we=T[$];return we===void 0&&(we=new us,T[$]=we),we.getTargetRaySpace()},this.getControllerGrip=function($){let we=T[$];return we===void 0&&(we=new us,T[$]=we),we.getGripSpace()},this.getHand=function($){let we=T[$];return we===void 0&&(we=new us,T[$]=we),we.getHandSpace()};function ee($){let we=b.indexOf($.inputSource);if(we===-1)return;let Re=T[we];Re!==void 0&&(Re.update($.inputSource,$.frame,c||a),Re.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",F);for(let $=0;$<T.length;$++){let we=b[$];we!==null&&(b[$]=null,T[$].disconnect(we))}U=null,q=null,d.reset();for(let $ in f)delete f[$];if(e.setRenderTarget(y),m=null,u=null,p=null,s=null,M=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(g.width,g.height,!1),I!==null){let $=I.camera;$.fov=I.fov,$.zoom=I.zoom,$.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",G),s.addEventListener("inputsourceschange",F),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,He=null,Ie=null;_.depth&&(Ie=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=_.stencil?si:ei,He=_.stencil?Gi:Qt);let ke={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Dt(u.textureWidth,u.textureHeight,{format:fn,type:$t,depthTexture:new cn(u.textureWidth,u.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Re={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Dt(m.framebufferWidth,m.framebufferHeight,{format:fn,type:$t,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function F($){for(let we=0;we<$.removed.length;we++){let Re=$.removed[we],He=b.indexOf(Re);He>=0&&(b[He]=null,T[He].disconnect(Re))}for(let we=0;we<$.added.length;we++){let Re=$.added[we],He=b.indexOf(Re);if(He===-1){for(let ke=0;ke<T.length;ke++)if(ke>=b.length){b.push(Re),He=ke;break}else if(b[ke]===null){b[ke]=Re,He=ke;break}if(He===-1)break}let Ie=T[He];Ie&&Ie.connect(Re)}}function D($,we){we===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(we.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let we=$.near,Re=$.far;d.texture!==null&&(d.depthNear>0&&(we=d.depthNear),d.depthFar>0&&(Re=d.depthFar)),z.near=P.near=E.near=we,z.far=P.far=E.far=Re,(U!==z.near||q!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),U=z.near,q=z.far),z.layers.mask=$.layers.mask|6,E.layers.mask=z.layers.mask&-5,P.layers.mask=z.layers.mask&-3;let He=$.parent,Ie=z.cameras;D(z,He);for(let ke=0;ke<Ie.length;ke++)D(Ie[ke],He);z.projectionMatrix.copy(E.projectionMatrix),z.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&$.isPerspectiveCamera&&(I={camera:$,fov:$.fov,zoom:$.zoom}),H($,z,He)};function H($,we,Re){Re===null?$.matrix.copy(we.matrixWorld):($.matrix.copy(Re.matrixWorld),$.matrix.invert(),$.matrix.multiply(we.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(we.projectionMatrix),$.projectionMatrixInverse.copy(we.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=cs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(z)},this.getCameraTexture=function($){return f[$]};let ie=null;function Me($,we){if(h=we.getViewerPose(c||a),x=we,h!==null){let Re=h.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let He=!1;Re.length!==z.cameras.length&&(z.cameras.length=0,He=!0);for(let ue=0;ue<Re.length;ue++){let xe=Re[ue],Se=null;if(m!==null)Se=m.getViewport(xe);else{let de=p.getViewSubImage(u,xe);Se=de.viewport,ue===0&&(e.setRenderTargetTextures(M,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(M))}let ce=O[ue];ce===void 0&&(ce=new Kt,ce.layers.enable(ue),ce.viewport=new wt,O[ue]=ce),ce.matrix.fromArray(xe.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(xe.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Se.x,Se.y,Se.width,Se.height),ue===0&&(z.matrix.copy(ce.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),He===!0&&z.cameras.push(ce)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=n.getBinding();let ue=p.getDepthInformation(Re[0]);ue&&ue.isValid&&ue.texture&&d.init(ue,s.renderState)}if(Ie&&Ie.includes("camera-access")&&v){e.state.unbindTexture(),p=n.getBinding();for(let ue=0;ue<Re.length;ue++){let xe=Re[ue].camera;if(xe){let Se=f[xe];Se||(Se=new Js,f[xe]=Se);let ce=p.getCameraImage(xe);Se.sourceTexture=ce}}}}for(let Re=0;Re<T.length;Re++){let He=b[Re],Ie=T[Re];He!==null&&Ie!==void 0&&Ie.update(He,we,c||a)}ie&&ie($,we),we.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:we}),x=null}let be=new tu;be.setAnimationLoop(Me),this.setAnimationLoop=function($){ie=$},this.dispose=function(){}}},Xg=new pt,uu=new $e;uu.set(-1,0,0,0,1,0,0,0,1);function qg(i,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function n(d,f){f.color.getRGB(d.fogColor.value,Pl(i)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function s(d,f,_,y,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(d,f):f.isMeshLambertMaterial?(r(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(d,f),p(d,f)):f.isMeshPhongMaterial?(r(d,f),h(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(d,f),u(d,f),f.isMeshPhysicalMaterial&&m(d,f,M)):f.isMeshMatcapMaterial?(r(d,f),x(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),v(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(a(d,f),f.isLineDashedMaterial&&o(d,f)):f.isPointsMaterial?l(d,f,_,y):f.isSpriteMaterial?c(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===Vt&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===Vt&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let _=e.get(f),y=_.envMap,M=_.envMapRotation;y&&(d.envMap.value=y,d.envMapRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(uu),d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function a(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function o(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function l(d,f,_,y){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*_,d.scale.value=y*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function c(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function h(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function p(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function u(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function m(d,f,_){d.ior.value=f.ior,f.diffuseRoughness>0&&(d.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Vt&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.retroreflectivity>0&&(d.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,f){f.matcap&&(d.matcap.value=f.matcap)}function v(d,f){let _=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yg(i,e,t,n){let s={},r={};function a(_,y){let M=y.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,y){let M=s[_.id];M===void 0&&(x(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",d));let T=y.program;n.updateUBOMapping(_,T);let b=e.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let y=i.createBuffer(),M=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],M=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,g=M.length;b<g;b++){let w=M[b];if(Array.isArray(w))for(let I=0,E=w.length;I<E;I++)h(w[I],b,I,T);else h(w,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,y,M,T){if(u(_,y,M,T)===!0){let b=_.__offset,g=_.value;if(Array.isArray(g)){let w=0;for(let I=0;I<g.length;I++){let E=g[I],P=v(E,!0);p(E,_.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function p(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function u(_,y,M,T){let b=_.value,g=y+"_"+M;if(Array.isArray(b)){T[g]===void 0&&(T[g]=[]);let w=T[g],I=!1;for(let E=0;E<b.length;E++)m(b[E],w,E)===!0&&(I=!0);return I}return m(b,T,g)}function m(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let T=y[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function x(_){let y=_.uniforms,M=0,T=16;for(let g=0,w=y.length;g<w;g++){let I=Array.isArray(y[g])?y[g]:[y[g]];for(let E=0,P=I.length;E<P;E++){let O=I[E],z=Array.isArray(O.value)?O.value:[O.value],U=Array.isArray(y[g])||Array.isArray(O.value),q=M;for(let G=0,F=z.length;G<F;G++){let D=z[G],H=v(D,U),ie=M%T,Me=ie%H.boundary,be=ie+Me;M+=Me,be!==0&&T-be<H.storage&&(M+=T-be),G===0&&(q=M),M+=H.storage}let ee=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new ee((M-q)/Float32Array.BYTES_PER_ELEMENT),O.__offset=q}}let b=M%T;return b>0&&(M+=T-b),_.__size=M,_.__cache={},this}function v(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(_){let y=_.target;y.removeEventListener("dispose",d),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:f}}var Zg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),kn=null;function Jg(){return kn===null&&(kn=new Rn(Zg,16,16,zn,dn),kn.name="DFG_LUT",kn.minFilter=Lt,kn.magFilter=Lt,kn.wrapS=Un,kn.wrapT=Un,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}var uo=class{constructor(e={}){let{canvas:t=wh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:m=$t}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let v=m,d=new Set([Pa,Ia,Ra]),f=new Set([$t,Qt,xs,Gi,Aa,Ea]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,b=null,g=[],w=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,O=null,z=null,U=null,q=null;this._outputColorSpace=on;let ee=0,G=0,F=null,D=-1,H=null,ie=new wt,Me=new wt,be=null,$=new Ke(0),we=0,Re=t.width,He=t.height,Ie=1,ke=null,re=null,ue=new wt(0,0,Re,He),xe=new wt(0,0,Re,He),Se=!1,ce=new ni,de=new aa,ze=!1,Ue=!1,Ve=new pt,ve=new ne,Le=new wt,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function L(){return F===null?Ie:1}let R=n;function me(A,V){return t.getContext(A,V)}let Y,ge,k,ye,X,se,C,S,B,he,K,_e,pe,Z,W,j,N,ae,le,Ae,Ce,Pe,Ye;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),R===null){let V="webgl2";if(R=me(V,A),R===null)throw me(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(A){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),je("WebGLRenderer: "+A.message),A}function it(){Y=new a0(R),Y.init(),Ce=new Gg(R,Y),ge=new Jm(R,Y,e,Ce),k=new kg(R,Y),ge.reversedDepthBuffer&&u&&k.buffers.depth.setReversed(!0),z=R.createFramebuffer(),U=R.createFramebuffer(),q=R.createFramebuffer(),ye=new c0(R),X=new Ag,se=new Vg(R,Y,k,X,ge,Ce,ye),C=new r0(E),S=new uf(R),Pe=new Ym(R,S),B=new o0(R,S,ye,Pe),he=new u0(R,B,S,Pe,ye),ae=new h0(R,ge,se),W=new Km(X),K=new Tg(E,C,Y,ge,Pe,W),_e=new qg(E,X),pe=new Cg,Z=new Ng(Y),N=new qm(E,C,k,he,x,l),j=new zg(E,he,ge),Ye=new Yg(R,ye,ge,k),le=new Zm(R,Y,ye),Ae=new l0(R,Y,ye),ye.programs=K.programs,E.capabilities=ge,E.extensions=Y,E.properties=X,E.renderLists=pe,E.shadowMap=j,E.state=k,E.info=ye}v!==$t&&(I=new f0(v,t.width,t.height,o,s,r));let Te=new Wl(E,R);this.xr=Te,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let A=Y.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Y.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ie},this.setPixelRatio=function(A){A!==void 0&&(Ie=A,this.setSize(Re,He,!1))},this.getSize=function(A){return A.set(Re,He)},this.setSize=function(A,V,oe=!0){if(Te.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=A,He=V,t.width=Math.floor(A*Ie),t.height=Math.floor(V*Ie),oe===!0&&(t.style.width=A+"px",t.style.height=V+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(Re*Ie,He*Ie).floor()},this.setDrawingBufferSize=function(A,V,oe){Re=A,He=V,Ie=oe,t.width=Math.floor(A*oe),t.height=Math.floor(V*oe),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(v===$t){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ie)},this.getViewport=function(A){return A.copy(ue)},this.setViewport=function(A,V,oe,Q){A.isVector4?ue.set(A.x,A.y,A.z,A.w):ue.set(A,V,oe,Q),k.viewport(ie.copy(ue).multiplyScalar(L()).round())},this.getScissor=function(A){return A.copy(xe)},this.setScissor=function(A,V,oe,Q){A.isVector4?xe.set(A.x,A.y,A.z,A.w):xe.set(A,V,oe,Q),k.scissor(Me.copy(xe).multiplyScalar(L()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(A){k.setScissorTest(Se=A)},this.setOpaqueSort=function(A){ke=A},this.setTransparentSort=function(A){re=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,oe=!0){let Q=0;if(A){let te=!1;if(F!==null){let Ne=F.texture.format;te=d.has(Ne)}if(te){let Ne=F.texture.type,Ge=f.has(Ne),De=N.getClearColor(),Be=N.getClearAlpha(),qe=De.r,et=De.g,ot=De.b;Ge?(_[0]=qe,_[1]=et,_[2]=ot,_[3]=Be,R.clearBufferuiv(R.COLOR,0,_)):(y[0]=qe,y[1]=et,y[2]=ot,y[3]=Be,R.clearBufferiv(R.COLOR,0,y))}else Q|=R.COLOR_BUFFER_BIT}V&&(Q|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(Q|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&R.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),N.dispose(),pe.dispose(),Z.dispose(),se.dispose(),X.dispose(),C.dispose(),he.dispose(),B.dispose(),Pe.dispose(),Ye.dispose(),K.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",uc),Te.removeEventListener("sessionend",dc),Ri.stop()};function Ze(A){A.preventDefault(),El("WebGLRenderer: Context Lost."),P=!0}function nt(){El("WebGLRenderer: Context Restored."),P=!1;let A=ye.autoReset,V=j.enabled,oe=j.autoUpdate,Q=j.needsUpdate,te=j.type;it(),ye.autoReset=A,j.enabled=V,j.autoUpdate=oe,j.needsUpdate=Q,j.type=te}function Fe(A){je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function xt(A){let V=A.target;V.removeEventListener("dispose",xt),Ot(V)}function Ot(A){fi(A),X.remove(A)}function fi(A){let V=X.get(A).programs;V!==void 0&&(V.forEach(function(oe){K.releaseProgram(oe)}),A.isShaderMaterial&&K.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,oe,Q,te,Ne){V===null&&(V=J);let Ge=te.isMesh&&te.matrixWorld.determinantAffine()<0,De=hd(A,V,oe,Q,te);k.setMaterial(Q,Ge);let Be=oe.index,qe=1;if(Q.wireframe===!0){if(Be=B.getWireframeAttribute(oe),Be===void 0)return;qe=2}let et=oe.drawRange,ot=oe.attributes.position,We=et.start*qe,lt=(et.start+et.count)*qe;Ne!==null&&(We=Math.max(We,Ne.start*qe),lt=Math.min(lt,(Ne.start+Ne.count)*qe)),Be!==null?(We=Math.max(We,0),lt=Math.min(lt,Be.count)):ot!=null&&(We=Math.max(We,0),lt=Math.min(lt,ot.count));let Rt=lt-We;if(Rt<0||Rt===1/0)return;Pe.setup(te,Q,De,oe,Be);let Mt,vt=le;if(Be!==null&&(Mt=S.get(Be),vt=Ae,vt.setIndex(Mt)),te.isMesh)Q.wireframe===!0?(k.setLineWidth(Q.wireframeLinewidth*L()),vt.setMode(R.LINES)):vt.setMode(R.TRIANGLES);else if(te.isLine){let Ht=Q.linewidth;Ht===void 0&&(Ht=1),k.setLineWidth(Ht*L()),te.isLineSegments?vt.setMode(R.LINES):te.isLineLoop?vt.setMode(R.LINE_LOOP):vt.setMode(R.LINE_STRIP)}else te.isPoints?vt.setMode(R.POINTS):te.isSprite&&vt.setMode(R.TRIANGLES);if(te.isBatchedMesh)if(Y.get("WEBGL_multi_draw"))vt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Ht=te._multiDrawStarts,Xe=te._multiDrawCounts,Jt=te._multiDrawCount,mt=Be?S.get(Be).bytesPerElement:1,Ii=X.get(Q).currentProgram.getUniforms();for(let Wt=0;Wt<Jt;Wt++)Ii.setValue(R,"_gl_DrawID",Wt),vt.render(Ht[Wt]/mt,Xe[Wt])}else if(te.isInstancedMesh)vt.renderInstances(We,Rt,te.count);else if(oe.isInstancedBufferGeometry){let Ht=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Xe=Math.min(oe.instanceCount,Ht);vt.renderInstances(We,Rt,Xe)}else vt.render(We,Rt)};function hc(A,V,oe,Q){O!==null&&A.isNodeMaterial&&O.setObject(Q,A),ze===!0&&W.setState(A,oe,!1),A.transparent===!0&&A.side===nn&&A.forceSinglePass===!1?(A.side=Vt,A.needsUpdate=!0,Es(A,V,Q),A.side=Ti,A.needsUpdate=!0,Es(A,V,Q),A.side=nn):Es(A,V,Q)}this.compile=function(A,V,oe=null){oe===null&&(oe=A),O!==null&&O.renderStart(A,V,oe),b=Z.get(oe),b.init(V),w.push(b),oe.traverseVisible(function(te){te.isLight&&te.layers.test(V.layers)&&(b.pushLight(te),te.castShadow&&b.pushShadow(te))}),A!==oe&&A.traverseVisible(function(te){te.isLight&&te.layers.test(V.layers)&&(b.pushLight(te),te.castShadow&&b.pushShadow(te))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),Ue=this.localClippingEnabled,ze=W.init(this.clippingPlanes,Ue),ze===!0&&W.setGlobalState(this.clippingPlanes,V),O!==null&&j.render(b.state.shadowsArray,oe,V);let Q=new Set;return A.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Ne=te.material;if(Ne)if(Array.isArray(Ne))for(let Ge=0;Ge<Ne.length;Ge++){let De=Ne[Ge];hc(De,oe,V,te),Q.add(De)}else hc(Ne,oe,V,te),Q.add(Ne)}),b=w.pop(),O!==null&&O.renderEnd(),Q},this.compileAsync=function(A,V,oe=null){let Q=this.compile(A,V,oe);return new Promise(te=>{function Ne(){if(Q.forEach(function(Ge){let Be=X.get(Ge).currentProgram;(Be===void 0||Be.isReady())&&Q.delete(Ge)}),Q.size===0){te(A);return}setTimeout(Ne,10)}Y.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Ro=null;function ld(A){Ro&&Ro(A)}function uc(){Ri.stop()}function dc(){Ri.start()}let Ri=new tu;Ri.setAnimationLoop(ld),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(A){Ro=A,Te.setAnimationLoop(A),A===null?Ri.stop():Ri.start()},Te.addEventListener("sessionstart",uc),Te.addEventListener("sessionend",dc),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;O!==null&&O.renderStart(A,V);let oe=Te.enabled===!0&&Te.isPresenting===!0,Q=I!==null&&(F===null||oe)&&I.begin(E,F);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(V),V=Te.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,V,F),b=Z.get(A,w.length),b.init(V),b.state.textureUnits=se.getTextureUnits(),w.push(b),Ve.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?de.setFromArrayCamera(V):ce.setFromProjectionMatrix(Ve,vn,V.reversedDepth),Ue=this.localClippingEnabled,ze=W.init(this.clippingPlanes,Ue),T=pe.get(A,g.length),T.init(),g.push(T),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){let Ge=E.xr.getDepthSensingMesh();Ge!==null&&Io(Ge,V,-1/0,E.sortObjects)}Io(A,V,0,E.sortObjects),T.finish(),O!==null&&O.updateLights(b.state.lightsArray),E.sortObjects===!0&&T.sort(ke,re),Ee=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Ee&&N.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),ze===!0&&W.beginShadows();let te=b.state.shadowsArray;if(j.render(te,A,V),ze===!0&&W.endShadows(),(Q&&I.hasRenderPass())===!1){let Ge=T.opaque,De=T.transmissive;if(b.setupLights(),V.isArrayCamera){let Be=V.cameras;if(De.length>0)for(let qe=0,et=Be.length;qe<et;qe++){let ot=Be[qe];pc(Ge,De,A,ot)}Ee&&N.render(A);for(let qe=0,et=Be.length;qe<et;qe++){let ot=Be[qe];fc(T,A,ot,ot.viewport)}}else De.length>0&&pc(Ge,De,A,V),Ee&&N.render(A),fc(T,A,V)}F!==null&&G===0&&(se.updateMultisampleRenderTarget(F),se.updateRenderTargetMipmap(F)),Q&&I.end(E),A.isScene===!0&&A.onAfterRender(E,A,V),Pe.resetDefaultState(),D=-1,H=null,w.pop(),w.length>0?(b=w[w.length-1],se.setTextureUnits(b.state.textureUnits),ze===!0&&W.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,O!==null&&O.renderEnd()};function Io(A,V,oe,Q){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)oe=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Ge=V.isArrayCamera?de:ce;if(!A.frustumCulled||A.intersectsFrustum(Ge)){Q&&Le.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ve);let De=he.update(A),Be=A.material;Be.visible&&T.push(A,De,Be,oe,Le.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){let Ge=V.isArrayCamera?de:ce;if(!A.frustumCulled||A.intersectsFrustum(Ge)){let De=he.update(A),Be=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Le.copy(A.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Le.copy(De.boundingSphere.center)),Le.applyMatrix4(A.matrixWorld).applyMatrix4(Ve)),Array.isArray(Be)){let qe=De.groups;for(let et=0,ot=qe.length;et<ot;et++){let We=qe[et],lt=Be[We.materialIndex];lt&&lt.visible&&T.push(A,De,lt,oe,Le.z,We,V)}}else Be.visible&&T.push(A,De,Be,oe,Le.z,null,V)}}}let Ne=A.children;for(let Ge=0,De=Ne.length;Ge<De;Ge++)Io(Ne[Ge],V,oe,Q)}function fc(A,V,oe,Q){let{opaque:te,transmissive:Ne,transparent:Ge}=A;b.setupLightsView(oe),ze===!0&&W.setGlobalState(E.clippingPlanes,oe),Q&&k.viewport(ie.copy(Q)),te.length>0&&br(te,V,oe),Ne.length>0&&br(Ne,V,oe),Ge.length>0&&br(Ge,V,oe),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function pc(A,V,oe,Q){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Q.id]===void 0){let We=Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Q.id]=new Dt(1,1,{generateMipmaps:!0,type:We?dn:$t,minFilter:un,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let Ne=b.state.transmissionRenderTarget[Q.id],Ge=Q.viewport||ie;Ne.setSize(Ge.z*E.transmissionResolutionScale,Ge.w*E.transmissionResolutionScale);let De=E.getRenderTarget(),Be=E.getActiveCubeFace(),qe=E.getActiveMipmapLevel();E.setRenderTarget(Ne),E.getClearColor($),we=E.getClearAlpha(),we<1&&E.setClearColor(16777215,.5),E.clear(),Ee&&N.render(oe);let et=E.toneMapping;E.toneMapping=Bn;let ot=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),b.setupLightsView(Q),ze===!0&&W.setGlobalState(E.clippingPlanes,Q),br(A,oe,Q),se.updateMultisampleRenderTarget(Ne),se.updateRenderTargetMipmap(Ne),Y.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let lt=0,Rt=V.length;lt<Rt;lt++){let Mt=V[lt],{object:vt,geometry:Ht,material:Xe,group:Jt}=Mt;if(Xe.side===nn&&vt.layers.test(Q.layers)){let mt=Xe.side;Xe.side=Vt,Xe.needsUpdate=!0,mc(vt,oe,Q,Ht,Xe,Jt),Xe.side=mt,Xe.needsUpdate=!0,We=!0}}We===!0&&(se.updateMultisampleRenderTarget(Ne),se.updateRenderTargetMipmap(Ne))}E.setRenderTarget(De,Be,qe),E.setClearColor($,we),ot!==void 0&&(Q.viewport=ot),E.toneMapping=et}function br(A,V,oe){let Q=V.isScene===!0?V.overrideMaterial:null;for(let te=0,Ne=A.length;te<Ne;te++){let Ge=A[te],{object:De,geometry:Be,group:qe}=Ge,et=Ge.material;et.allowOverride===!0&&Q!==null&&(et=Q),De.layers.test(oe.layers)&&mc(De,V,oe,Be,et,qe)}}function mc(A,V,oe,Q,te,Ne){O!==null&&te.isNodeMaterial&&O.setObject(A,te),A.onBeforeRender(E,V,oe,Q,te,Ne),A.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),te.onBeforeRender(E,V,oe,Q,A,Ne),te.transparent===!0&&te.side===nn&&te.forceSinglePass===!1?(te.side=Vt,te.needsUpdate=!0,E.renderBufferDirect(oe,V,Q,te,A,Ne),te.side=Ti,te.needsUpdate=!0,E.renderBufferDirect(oe,V,Q,te,A,Ne),te.side=nn):E.renderBufferDirect(oe,V,Q,te,A,Ne),A.onAfterRender(E,V,oe,Q,te,Ne)}function gc(A){let V=0;for(let oe of A)oe.texture!==null&&V++;return V}function Es(A,V,oe){V.isScene!==!0&&(V=J);let Q=X.get(A),te=b.state.lights,Ne=b.state.shadowsArray,Ge=te.state.version,De=K.getParameters(A,te.state,Ne,V,oe,b.state.lightProbeGridArray),Be=K.getProgramCacheKey(De),qe=Q.programs;Q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,Q.fog=V.fog;let et=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Q.envMap=C.get(A.envMap||Q.environment,et),Q.envMapRotation=Q.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,qe===void 0&&(A.addEventListener("dispose",xt),qe=new Map,Q.programs=qe,Q.programVariants=new Map);let ot=qe.get(Be);if(ot!==void 0){if(Q.currentProgram===ot&&Q.lightsStateVersion===Ge)return _c(A,De),ot}else De.uniforms=K.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,oe,De),A.onBeforeCompile(De,E),ot=K.acquireProgram(De,Be),qe.set(Be,ot),Q.uniforms=De.uniforms;let We=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(We.clippingPlanes=W.uniform),_c(A,De),Q.needsLights=dd(A),Q.lightsStateVersion=Ge,Q.needsLights&&(We.ambientLightColor.value=te.state.ambient,We.lightProbe.value=te.state.probe,We.sunLights.value=te.state.sun,We.sunLightShadows.value=te.state.sunShadow,We.directionalLights.value=te.state.directional,We.directionalLightShadows.value=te.state.directionalShadow,We.spotLights.value=te.state.spot,We.spotLightShadows.value=te.state.spotShadow,We.rectAreaLights.value=te.state.rectArea,We.ltc_1.value=te.state.rectAreaLTC1,We.ltc_2.value=te.state.rectAreaLTC2,We.pointLights.value=te.state.point,We.pointLightShadows.value=te.state.pointShadow,We.hemisphereLights.value=te.state.hemi,We.sunShadowMatrix.value=te.state.sunShadowMatrix,We.sunShadowCascade.value=te.state.sunShadowCascade,We.directionalShadowMatrix.value=te.state.directionalShadowMatrix,We.spotLightMatrix.value=te.state.spotLightMatrix,We.spotLightMap.value=te.state.spotLightMap,We.pointShadowMatrix.value=te.state.pointShadowMatrix),Q.numLightProbeGrids=gc(b.state.lightProbeGridArray),Q.currentProgram=ot,Q.uniformsList=null,ot}function cd(A,V,oe,Q,te){let Ne=X.get(A),Ge=Ne.currentProgram.id+","+Q+","+te,De=Ne.programVariants.get(Ge);return De===void 0?(De=Es(A,V,oe),Ne.programVariants.set(Ge,De)):(Ne.currentProgram=De,Ne.uniformsList=null,Ne.outputColorSpace=Q,Ne.toneMapping=te),De}function xc(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=vs.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function _c(A,V){let oe=X.get(A);oe.outputColorSpace=V.outputColorSpace,oe.batching=V.batching,oe.batchingColor=V.batchingColor,oe.instancing=V.instancing,oe.instancingColor=V.instancingColor,oe.instancingMorph=V.instancingMorph,oe.skinning=V.skinning,oe.morphTargets=V.morphTargets,oe.morphNormals=V.morphNormals,oe.morphColors=V.morphColors,oe.morphTargetsCount=V.morphTargetsCount,oe.numClippingPlanes=V.numClippingPlanes,oe.numIntersection=V.numClipIntersection,oe.vertexAlphas=V.vertexAlphas,oe.vertexTangents=V.vertexTangents,oe.toneMapping=V.toneMapping}function hd(A,V,oe,Q,te){V.isScene!==!0&&(V=J),se.resetTextureUnits();let Ne=V.fog,Ge=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?V.environment:null,De=F===null?E.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ct.workingColorSpace,Be=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,qe=C.get(Q.envMap||Ge,Be),et=Q.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,ot=!!oe.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),We=!!oe.morphAttributes.position,lt=!!oe.morphAttributes.normal,Rt=!!oe.morphAttributes.color,Mt=Bn;Q.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Mt=E.toneMapping);let vt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Ht=vt!==void 0?vt.length:0,Xe=X.get(Q),Jt=b.state.lights;if(ze===!0&&(Ue===!0||A!==H)){let Tt=A===H&&Q.id===D;W.setState(Q,A,Tt)}let mt=!1,Ii=!1;Q.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==Jt.state.version||te.isBatchedMesh&&Xe.batching===!1||!te.isBatchedMesh&&Xe.batching===!0||te.isBatchedMesh&&Xe.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Xe.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Xe.instancing===!1||!te.isInstancedMesh&&Xe.instancing===!0||te.isSkinnedMesh&&Xe.skinning===!1||!te.isSkinnedMesh&&Xe.skinning===!0||te.isInstancedMesh&&Xe.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Xe.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Xe.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Xe.instancingMorph===!1&&te.morphTexture!==null||Xe.envMap!==qe||Q.fog===!0&&Xe.fog!==Ne||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==W.numPlanes||Xe.numIntersection!==W.numIntersection)||Xe.vertexAlphas!==et||Xe.vertexTangents!==ot||Xe.morphTargets!==We||Xe.morphNormals!==lt||Xe.morphColors!==Rt||Xe.morphTargetsCount!==Ht||Xe.numLightProbeGrids!==gc(b.state.lightProbeGridArray)?mt=!0:(Xe.outputColorSpace!==De||Xe.toneMapping!==Mt)&&(Ii=!0):(mt=!0,Xe.__version=Q.version);let Wt=Xe.currentProgram;(mt===!0||Ii===!0)&&(Wt=Ii===!0?cd(Q,V,te,De,Mt):Es(Q,V,te),O&&Q.isNodeMaterial&&O.onUpdateProgram(Q,Wt,Xe));let wr=!1,pi=!1,Pi=!1,ft=Wt.getUniforms(),kt=Xe.uniforms;if(k.useProgram(Wt.program)&&(wr=!0,pi=!0,Pi=!0),Q.id!==D&&(D=Q.id,pi=!0),wr||H!==A){k.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ft.setValue(R,"projectionMatrix",A.projectionMatrix),ft.setValue(R,"viewMatrix",A.matrixWorldInverse);let Bt=ft.map.cameraPosition;Bt!==void 0&&Bt.setValue(R,ve.setFromMatrixPosition(A.matrixWorld)),ge.logarithmicDepthBuffer&&ft.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ft.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),H!==A&&(H=A,pi=!0,Pi=!0)}if(Xe.needsLights&&(Jt.state.sunShadowMap.length>0&&ft.setValue(R,"sunShadowMap",Jt.state.sunShadowMap,se),Jt.state.directionalShadowMap.length>0&&ft.setValue(R,"directionalShadowMap",Jt.state.directionalShadowMap,se),Jt.state.spotShadowMap.length>0&&ft.setValue(R,"spotShadowMap",Jt.state.spotShadowMap,se),Jt.state.pointShadowMap.length>0&&ft.setValue(R,"pointShadowMap",Jt.state.pointShadowMap,se)),te.isSkinnedMesh){ft.setOptional(R,te,"bindMatrix"),ft.setOptional(R,te,"bindMatrixInverse");let Tt=te.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),ft.setValue(R,"boneTexture",Tt.boneTexture,se))}te.isBatchedMesh&&(ft.setOptional(R,te,"batchingTexture"),ft.setValue(R,"batchingTexture",te._matricesTexture,se),ft.setOptional(R,te,"batchingIdTexture"),ft.setValue(R,"batchingIdTexture",te._indirectTexture,se),ft.setOptional(R,te,"batchingColorTexture"),te._colorsTexture!==null&&ft.setValue(R,"batchingColorTexture",te._colorsTexture,se));let bn=oe.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&ae.update(te,oe,Wt),(pi||Xe.receiveShadow!==te.receiveShadow)&&(Xe.receiveShadow=te.receiveShadow,ft.setValue(R,"receiveShadow",te.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&V.environment!==null&&(kt.envMapIntensity.value=V.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=Jg()),pi){if(ft.setValue(R,"toneMappingExposure",E.toneMappingExposure),Xe.needsLights&&ud(kt,Pi),Ne&&Q.fog===!0&&_e.refreshFogUniforms(kt,Ne),_e.refreshMaterialUniforms(kt,Q,Ie,He,b.state.transmissionRenderTarget[A.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let Tt=M,Bt=0;for(let Xn of b.state.lightProbeGridArray)Xn.texture!==null&&(Tt.textures[Bt]=Xn.texture,Tt.min[Bt]=Xn.boundingBox.min,Tt.max[Bt]=Xn.boundingBox.max,Tt.resolution[Bt]=Xn.resolution,Bt++);for(let Xn in Tt)Tt[Xn].length=Bt;kt.probesSH.value=Tt.textures,kt.probesMin.value=Tt.min,kt.probesMax.value=Tt.max,kt.probesResolution.value=Tt.resolution}vs.upload(R,xc(Xe),kt,se)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(vs.upload(R,xc(Xe),kt,se),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ft.setValue(R,"center",te.center),ft.setValue(R,"modelViewMatrix",te.modelViewMatrix),ft.setValue(R,"normalMatrix",te.normalMatrix),ft.setValue(R,"modelMatrix",te.matrixWorld),Q.uniformsGroups!==void 0){let Tt=Q.uniformsGroups;for(let Bt=0,Xn=Tt.length;Bt<Xn;Bt++){let yc=Tt[Bt];Ye.update(yc,Wt),Ye.bind(yc,Wt)}}return Wt}function ud(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function dd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(A,V,oe){let Q=X.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),X.get(A.texture).__webglTexture=V,X.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:oe,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let oe=X.get(A);oe.__webglFramebuffer=V,oe.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,oe=0){F=A,ee=V,G=oe;let Q=null,te=!1,Ne=!1;if(A){let De=X.get(A);if(De.__useDefaultFramebuffer!==void 0){k.bindFramebuffer(R.FRAMEBUFFER,De.__webglFramebuffer),ie.copy(A.viewport),Me.copy(A.scissor),be=A.scissorTest,k.viewport(ie),k.scissor(Me),k.setScissorTest(be),D=-1;return}else if(De.__webglFramebuffer===void 0)se.setupRenderTarget(A);else if(De.__hasExternalTextures)se.rebindTextures(A,X.get(A.texture).__webglTexture,X.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let et=A.depthTexture;if(De.__boundDepthTexture!==et){if(et!==null&&X.has(et)&&(A.width!==et.image.width||A.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(A)}}let Be=A.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ne=!0);let qe=X.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qe[V])?Q=qe[V][oe]:Q=qe[V],te=!0):A.samples>0&&se.useMultisampledRTT(A)===!1?Q=X.get(A).__webglMultisampledFramebuffer:Array.isArray(qe)?Q=qe[oe]:Q=qe,ie.copy(A.viewport),Me.copy(A.scissor),be=A.scissorTest}else ie.copy(ue).multiplyScalar(Ie).floor(),Me.copy(xe).multiplyScalar(Ie).floor(),be=Se;if(oe!==0&&(Q=z),k.bindFramebuffer(R.FRAMEBUFFER,Q)&&k.drawBuffers(A,Q),k.viewport(ie),k.scissor(Me),k.setScissorTest(be),te){let De=X.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+V,De.__webglTexture,oe)}else if(Ne){let De=V;for(let Be=0;Be<A.textures.length;Be++){let qe=X.get(A.textures[Be]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Be,qe.__webglTexture,oe,De)}}else if(A!==null&&oe!==0){let De=X.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,De.__webglTexture,oe)}D=-1};function vc(A){let V=X.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=ge.textureFormatReadable(A.format),V.__typeReadable=ge.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,oe,Q,te,Ne,Ge,De=0){if(!(A&&A.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=X.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(Be=Be[Ge],Array.isArray(Be)&&(Be=Be[0])),Be){k.bindFramebuffer(R.FRAMEBUFFER,Be);try{let qe=A.textures[De],et=qe.format,ot=qe.type;A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+De);let We=vc(qe);if(We.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-Q&&oe>=0&&oe<=A.height-te&&R.readPixels(V,oe,Q,te,Ce.convert(et),Ce.convert(ot),Ne)}finally{let qe=F!==null?X.get(F).__webglFramebuffer:null;k.bindFramebuffer(R.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(A,V,oe,Q,te,Ne,Ge,De=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=X.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(Be=Be[Ge],Array.isArray(Be)&&(Be=Be[0])),Be)if(V>=0&&V<=A.width-Q&&oe>=0&&oe<=A.height-te){k.bindFramebuffer(R.FRAMEBUFFER,Be);let qe=A.textures[De],et=qe.format,ot=qe.type;A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+De);let We=vc(qe);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,lt),R.bufferData(R.PIXEL_PACK_BUFFER,Ne.byteLength,R.STREAM_READ),R.readPixels(V,oe,Q,te,Ce.convert(et),Ce.convert(ot),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let Rt=F!==null?X.get(F).__webglFramebuffer:null;k.bindFramebuffer(R.FRAMEBUFFER,Rt);let Mt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Ah(R,Mt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,lt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Ne),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(lt),R.deleteSync(Mt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,oe=0){let Q=Math.pow(2,-oe),te=Math.floor(A.image.width*Q),Ne=Math.floor(A.image.height*Q),Ge=V!==null?V.x:0,De=V!==null?V.y:0;se.setTexture2D(A,0),R.copyTexSubImage2D(R.TEXTURE_2D,oe,0,0,Ge,De,te,Ne),k.unbindTexture()},this.copyTextureToTexture=function(A,V,oe=null,Q=null,te=0,Ne=0){let Ge,De,Be,qe,et,ot,We,lt,Rt,Mt=A.isCompressedTexture?A.mipmaps[Ne]:A.image;if(oe!==null)Ge=oe.max.x-oe.min.x,De=oe.max.y-oe.min.y,Be=oe.isBox3?oe.max.z-oe.min.z:1,qe=oe.min.x,et=oe.min.y,ot=oe.isBox3?oe.min.z:0;else{let ft=Math.pow(2,-te);Ge=Math.floor(Mt.width*ft),De=Math.floor(Mt.height*ft),A.isDataArrayTexture?Be=Mt.depth:A.isData3DTexture?Be=Math.floor(Mt.depth*ft):Be=1,qe=0,et=0,ot=0}Q!==null?(We=Q.x,lt=Q.y,Rt=Q.z):(We=0,lt=0,Rt=0);let vt=Ce.convert(V.format),Ht=Ce.convert(V.type),Xe;V.isData3DTexture?(se.setTexture3D(V,0),Xe=R.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(se.setTexture2DArray(V,0),Xe=R.TEXTURE_2D_ARRAY):(se.setTexture2D(V,0),Xe=R.TEXTURE_2D),k.activeTexture(R.TEXTURE0),k.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,V.flipY),k.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),k.pixelStorei(R.UNPACK_ALIGNMENT,V.unpackAlignment);let Jt=k.getParameter(R.UNPACK_ROW_LENGTH),mt=k.getParameter(R.UNPACK_IMAGE_HEIGHT),Ii=k.getParameter(R.UNPACK_SKIP_PIXELS),Wt=k.getParameter(R.UNPACK_SKIP_ROWS),wr=k.getParameter(R.UNPACK_SKIP_IMAGES);k.pixelStorei(R.UNPACK_ROW_LENGTH,Mt.width),k.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Mt.height),k.pixelStorei(R.UNPACK_SKIP_PIXELS,qe),k.pixelStorei(R.UNPACK_SKIP_ROWS,et),k.pixelStorei(R.UNPACK_SKIP_IMAGES,ot);let pi=A.isDataArrayTexture||A.isData3DTexture,Pi=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let ft=X.get(A),kt=X.get(V),bn=X.get(ft.__renderTarget),Tt=X.get(kt.__renderTarget);k.bindFramebuffer(R.READ_FRAMEBUFFER,bn.__webglFramebuffer),k.bindFramebuffer(R.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Bt=0;Bt<Be;Bt++)pi&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,X.get(A).__webglTexture,te,ot+Bt),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,X.get(V).__webglTexture,Ne,Rt+Bt)),R.blitFramebuffer(qe,et,qe+Ge,et+De,We,lt,We+Ge,lt+De,R.DEPTH_BUFFER_BIT,R.NEAREST);k.bindFramebuffer(R.READ_FRAMEBUFFER,null),k.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(te!==0||A.isRenderTargetTexture||X.has(A)){let ft=X.get(A),kt=X.get(V);k.bindFramebuffer(R.READ_FRAMEBUFFER,U),k.bindFramebuffer(R.DRAW_FRAMEBUFFER,q);for(let bn=0;bn<Be;bn++)pi?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ft.__webglTexture,te,ot+bn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ft.__webglTexture,te),Pi?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,kt.__webglTexture,Ne,Rt+bn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,kt.__webglTexture,Ne),te!==0?R.blitFramebuffer(qe,et,qe+Ge,et+De,We,lt,We+Ge,lt+De,R.COLOR_BUFFER_BIT,R.NEAREST):Pi?R.copyTexSubImage3D(Xe,Ne,We,lt,Rt+bn,qe,et,Ge,De):R.copyTexSubImage2D(Xe,Ne,We,lt,qe,et,Ge,De);k.bindFramebuffer(R.READ_FRAMEBUFFER,null),k.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Pi?A.isDataTexture||A.isData3DTexture?R.texSubImage3D(Xe,Ne,We,lt,Rt,Ge,De,Be,vt,Ht,Mt.data):V.isCompressedArrayTexture?R.compressedTexSubImage3D(Xe,Ne,We,lt,Rt,Ge,De,Be,vt,Mt.data):R.texSubImage3D(Xe,Ne,We,lt,Rt,Ge,De,Be,vt,Ht,Mt):A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Ne,We,lt,Ge,De,vt,Ht,Mt.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Ne,We,lt,Mt.width,Mt.height,vt,Mt.data):R.texSubImage2D(R.TEXTURE_2D,Ne,We,lt,Ge,De,vt,Ht,Mt);k.pixelStorei(R.UNPACK_ROW_LENGTH,Jt),k.pixelStorei(R.UNPACK_IMAGE_HEIGHT,mt),k.pixelStorei(R.UNPACK_SKIP_PIXELS,Ii),k.pixelStorei(R.UNPACK_SKIP_ROWS,Wt),k.pixelStorei(R.UNPACK_SKIP_IMAGES,wr),Ne===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&R.generateMipmap(Xe),k.unbindTexture()},this.initRenderTarget=function(A){X.get(A).__webglFramebuffer===void 0&&se.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?se.setTextureCube(A,0):A.isData3DTexture?se.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?se.setTexture2DArray(A,0):se.setTexture2D(A,0),k.unbindTexture()},this.resetState=function(){ee=0,G=0,F=null,k.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var St=(i,e,t)=>new ne(i,e,t),{smoothstep:Xl}=Wi,oi=20;function vo(i,e){return{cuts:[-.302,-.074,.119,.306],slope:i.family?-.3:.23,width:(i.family?[0,.052,.064,.08,.096]:[0,.038,.047,.069,.073])[e],top:[0,.035,.043,.058,.052][e]}}var Kg=i=>i.x,fu=i=>i.y,ql=i=>i.z,xo=16,_o=32,Yl=64;function mo(i,e,t,n){let s=!1,r=!1;for(let c of i)for(let h of c)e(h)<t?s=!0:r=!0;if(!r)return[i,[]];if(!s)return[[],i];let a=[],o=[],l=[];for(let c of i){let h=[],p=[],u=c.at(-1),m=e(u)-t;for(let x of c){let v=e(x)-t;if(m<0!=v<0){let d=u.clone().lerp(x,m/(m-v));d.seam=n|u.seam&x.seam,h.push(d),p.push(d),l.push(d)}(v<0?h:p).push(x),u=x,m=v}h.length>2&&(h.interior=c.interior,a.push(h)),p.length>2&&(p.interior=c.interior,o.push(p))}if(l.length>=3){let c=St();for(let u of l)c.add(u);c.divideScalar(l.length);let h=e===ql?u=>Math.atan2(u.y-c.y,u.x-c.x):e===fu?u=>Math.atan2(u.x-c.x,u.z-c.z):u=>Math.atan2(u.z-c.z,u.y-c.y);l.sort((u,m)=>h(u)-h(m));let p=[...l].reverse();p.interior=l.interior=n,a.push(l),o.push(p)}return[a,o]}function du(i,e,t){let n=i%4;return e===Yl?St(0,n===3?-1:1,0):e===xo?St(0,0,n===1?1:-1):e===_o?St(0,0,n===2?-1:1):St(1,t,-.14).normalize().multiplyScalar(e===1<<(i>>2)?1:-1)}function $g(i,e,t){let n=e.interior;if(!n&&!e.some((a,o)=>a.seam&e[(o+1)%e.length].seam))return e;let s=St(),r=[s];for(let a=0;a<e.length;a++){let o=e[a],l=e[(a+1)%e.length],c=o.seam&l.seam;if(s.add(o),r.push(o),!c)continue;let h=o.distanceTo(l);!n&&h>.009&&i.edges.push({a:o,b:l,id:t,bit:c,normal:du(t,c,i.layout.slope)});let p=Math.ceil(h/i.pitch);for(let u=1;u<p;u++){let m=o.clone().lerp(l,u/p);m.seam=c,r.push(m)}}return s.divideScalar(e.length),n&&(s.seam=n,s.bend=du(t,n,i.layout.slope).multiplyScalar(-.018)),r.push(r[1]),r}function pu(i,e){for(let{a:t,b:n,id:s,bit:r,normal:a}of i.edges){let o=t.distanceTo(n);if(o<.021||e()>.29)continue;let l=St().subVectors(n,t).normalize(),c=St().crossVectors(a,l).normalize(),h=St().lerpVectors(t,n,e.range(.31,.69)),p=e.range(.022,.067),u=Math.min(o*.47,e.range(.007,.022)),m=e.range(-1.72,1.72),x=e.range(.81,2.4),v;for(let d=0;d<=5;d++){let f=[];for(let _ of[-1,1]){let y=d/5*(_===1?.79:1),M=y*x,T=_*u*.5*(1-y*.39),b=h.clone().addScaledVector(l,T).addScaledVector(a,-y*.008);b.seam=r,d&&(b.bend=St().addScaledVector(a,y*.008+p*Math.sin(M)/x).addScaledVector(c,p*(1-Math.cos(M))/x+T*Math.sin(y*m)).addScaledVector(l,T*(Math.cos(y*m)-1)),b.heat=d===5?.93:.22),f.push(b)}if(v){let _=[v[0],v[1],f[1],f[0]];i.poly(_,6910071,s,r),i.poly(_.reverse(),4539205,s,r)}v=f}}}function mu(i,e){let{parts:t,cells:n,open:s}=i.breakup;for(let r of t){r.breaches=[];let a=i.model.edges.filter(o=>n[o.id]===r&&s[o.id]&o.bit);for(let o=0;o<i.rank*6&&a.length&&r.breaches.length<i.rank;o++){let l=e.pick(a),c=St().lerpVectors(l.a,l.b,e.range(.13,.87));if(r.breaches.some(u=>u.point.distanceTo(c)<.052))continue;let h=l.normal.clone().addScaledVector(St(e()-.5,e()-.5,e()-.5),.68).normalize(),p=r.start+r.breaches.length*e.range(.38,.93)+e.range(.03,.29);r.breaches.push({point:c,n:h,delay:p,seed:Math.floor(e()*150),size:e.range(.58,1.37)})}r.breaches.length&&r.fire.copy(r.breaches[0].point)}}function gu(i,e,t,n){let{cuts:s,width:r,top:a,slope:o}=i.layout,l=h=>Kg(h)+o*h.y-.14*h.z;function c(h,p){for(let u of h)i.poly($g(i,u,p),u.interior?2697002:t,p,u.interior)}if(n.length===2&&n[1][0]-n[0][0]<.061&&n[0][3]<.048&&n[0][4]<.066){let h=n[0],p=n[1],u=(h[0]+p[0])*.5,m=(h[1]+p[1])*.5,x=(h[2]+p[2])*.5,v=0;for(;v<4&&u+o*m-.14*x>s[v];)v++;c(e,v*4+(x<-r?1:x>r?2:m>a?3:0));return}for(let h=0;h<5&&e.length;h++){let[p,u]=h===4?[e,[]]:mo(e,l,s[h],1<<h);if(e=u,!p.length)continue;let[m,x]=mo(p,ql,-r,xo),[v,d]=mo(x,ql,r,_o),[f,_]=mo(v,fu,a,Yl);c(f,h*4),c(m,h*4+1),c(d,h*4+2),c(_,h*4+3)}}function Qg(i,e,t,n,s){let r=e*4+t;return i==="core"?e===1?r+1:e===0?t===0?0:t:e===2&&t!==0?r+1:e===4&&t===n&&s?17:19:i==="drive"?e===0?t===n||s?r+1:1:e===1&&(t===n||t===3)?r+1:0:i==="fuel"?t===n&&e>=1&&e<=3?s?e:1:t===3&&e===2?12:e===4&&s?15:0:e<2?t===3&&s?5:0:e===4?t===n?17:18:t===0&&!s?8:r+1}function xu(i,e){let t=vo(i.f,i.rank),n=e()<.5?1:2,s=e()<.5,r=new Map,a=[],o=i.failure==="core"&&i.rank>=3,l=[-.514,...t.cuts,.524],c=St(-.19,0,0),h=i.failure==="drive"?-.37:i.failure==="magazine"?.16:o?-.19:.04,p=St(h,.018,o?0:(n===1?-1:1)*t.width*.55),u=o?.86:i.failure==="magazine"?1.32:i.failure==="drive"?1.1:.91;for(let d=0;d<oi;d++){let f=d>>2,_=d%4,y=Qg(i.failure,f,_,n,s),M=r.get(y);M||(M={id:y,min:St(1,1,1),max:St(-1,-1,-1),center:St(),offset:St(),q:new at,fall:o&&f===1},r.set(y,M));let T=t.width,b=i.f.family?T*2.7:T*2.05;M.min.min(St(l[f],_===3?t.top:-.061,_===1?-b:_===2?T:-T)),M.max.max(St(l[f+1],_===3?.136:t.top,_===1?-T:_===2?b:T)),a.push(M)}let m=[...r.values()];for(let d of m){let f=St().subVectors(d.max,d.min);d.center.lerpVectors(d.min,d.max,.5),d.radius=.5*f.length(),d.half=f.x*.5,d.wide=f.z*.5,d.high=f.y*.5;let _=Math.max(.15,f.x*.78+f.z*.95+f.y*.42),y=St().subVectors(d.center,p);y.y*=2.6,y.z*=1.53,y.add(St(e.range(-.085,.085),e.range(-.096,.096),e.range(-.057,.057))).normalize(),d.drift=y.multiplyScalar(u*e.range(.035,.073)/_),d.axis=St(e()-.5,e()-.5,e()-.5).normalize(),d.spin=e.range(.066,.163)/_,d.start=.064+d.center.distanceTo(p)*.24+e.range(.024,.121),i.failure==="magazine"&&(d.start+=Math.max(0,.23-d.center.x)*.58),d.duration=e.range(1.05,1.8),d.jet=St(e()-.5,e()-.5,e()-.5).normalize(),d.after=d.start+e.range(.35,1.89),d.impulse=d.fall||e()<.32?0:u*e.range(.011,.038)/_,d.twist=new at,d.fire=d.center.clone().addScaledVector(d.jet,-Math.min(.068,d.radius*.41)),d.field=c,d.warped=o,d.dead=!1}let x=new Uint8Array(oi);function v(d,f,_){a[d]!==a[f]&&(x[d]|=_,x[f]|=_)}for(let d=0;d<oi;d++)d+4<oi&&v(d,d+4,1<<(d>>2)),d%4===0&&(v(d,d+1,xo),v(d,d+2,_o),v(d,d+3,Yl),v(d+3,d+1,xo),v(d+3,d+2,_o));i.breakup={parts:m,cells:a,core:o,source:p,energy:u,open:x}}var go=St();function Zl(i,e){for(let t of i.breakup.parts){let n=Math.max(0,e-t.start),s=1-Math.exp(-n*14),r=s*.86+.69*Math.log1p(n*1.93)+n*.053,a=Math.max(0,e-t.after),o=t.impulse*(1-Math.exp(-a*8)+a*.079);if(t.q.setFromAxisAngle(t.axis,t.spin*(s*.78+Math.log1p(n*2.83)+n*.21)),o&&t.q.multiply(t.twist.setFromAxisAngle(t.jet,o*3.1)),go.copy(t.center).addScaledVector(t.drift,r).addScaledVector(t.jet,o),t.warped)if(t.fall){let l=Xl(n,.38,t.duration);go.lerp(t.field,l),t.dead=l>=1}else{let l=Xl(n,.34,1.7)*(1-Xl(n,2.52,4.95));go.lerp(t.field,l*.22)}t.offset.copy(t.center).applyQuaternion(t.q).negate().add(go)}}function Jl({cuts:i,width:e,top:t,slope:n},s){let r=0;for(;r<4&&s.x+n*s.y-.14*s.z>i[r];)r++;return r*4+(s.z<-e?1:s.z>e?2:s.y>t?3:0)}function _u(i,e){return i.breakup.cells[Jl(vo(i.f,i.rank),e)]}var li=(i,e,t)=>new ne(i,e,t),{smoothstep:jg}=Wi,Gn=.86;function $l(i,e,t){let n=t&&Number.isFinite(i.die);return{center:t?n?li(.204,.006,0):li(.204,.038,.123):li(-.19,0,0),time:e,radius:n?.181:t?.174:.165,bow:n?{pos:li(),rot:new at,length:i.length}:null}}function Ql(i,e){return i.radius*jg(e-i.time,0,Gn)}function Hn(i,e,t){let n=i.breach;return!!n&&t>n.time&&(e.distanceToSquared(n.center)<Ql(n,t)**2||n.bow&&t>=n.time+Gn&&e.x>n.center.x)}var ex=li(.56,.82,-.48).normalize(),Kl=new at;function yu(i,e){let{bow:t,time:n}=i.breach,s=Math.max(0,e-n-Gn),r=s-.7*(1-Math.exp(-s/.7)),a=.21*Math.log1p(r*.89)+.022*r;Kl.setFromAxisAngle(ex,a),t.rot.copy(i.rot).multiply(Kl),t.pos.set(-.42,0,0).applyQuaternion(Kl),t.pos.x+=.42+.009*r,t.pos.y+=.018*r,t.pos.z+=.011*r,t.pos.multiplyScalar(i.length).applyQuaternion(i.rot).add(i.pos)}function Mu(i,e){let t=i.breach,n=t.sites=[];if(i.model.rim.length)for(let s=0;s<320&&n.length<26;s++){let{point:r,zone:a}=e.pick(i.model.rim);if(n.some(c=>c.point.distanceToSquared(r)<.025**2))continue;let o=t.center.clone().sub(r).normalize();o.addScaledVector(li(e()-.5,e()-.5,e()-.5),.85).normalize();let l=Gn+(i.rank===4?.242:.115)*n.length+e.range(0,.35);n.push({point:r,n:o,zone:a,delay:l,seed:Math.floor(e()*150),size:e.range(.34,.79)})}}function vu(i,e){for(let{a:t,b:n,box:s}of i){if(!s.containsPoint(e))continue;let r=(e.x-t[0].x)/(n[0].x-t[0].x),a=!0,o=0,l=0;for(let c=0;c<=t.length;c++){let h=c%t.length,p=t[h].y+(n[h].y-t[h].y)*r-e.y,u=t[h].z+(n[h].z-t[h].z)*r-e.z;if(o*u-l*p<0){a=!1;break}o=p,l=u}if(a)return!0}return!1}function Su(i,e){let{radius:t,center:n}=e,s=new Bi(t,112,64),r=s.attributes.position,a=s.index.array,o=[],l=[],c=i.sections;for(let u=0;u<r.count;u++){let m=li().fromBufferAttribute(r,u).add(n);m.inside=vu(c,m),o.push(m)}let h=li();function p(u,m){let x=li(),v=0,d=1;for(let f=0;f<7;f++){let _=(v+d)*.5;x.lerpVectors(u,m,_),vu(c,x)===u.inside?v=_:d=_}return x}for(let u=0;u<a.length;u+=3){let m=o[a[u]],x=o[a[u+2]],v=o[a[u+1]];if(!m.inside&&!x.inside&&!v.inside)continue;let d=[],f=v,_;for(let M of[m,x,v])M.inside!==f.inside&&(_=p(f,M),d.push(_)),M.inside&&d.push(M),f=M;let y=Jl(i.layout,h.copy(m).add(x).add(v).divideScalar(3));_&&l.push({point:_,zone:y}),i.poly(d,4535603,-1-y)}return s.dispose(),l}var fe=(i,e,t)=>new ne(i,e,t),{clamp:ut,lerp:L1,smoothstep:dt}=Wi,ci=Math.PI*2,bu=[1.73,27,56,112,208];function tx(i){let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return e>>>0}function _t(i){let e=tx(i),t=()=>{let n=e+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return t.pick=n=>n[Math.floor(t()*n.length)],t.range=(n,s)=>n+(s-n)*t(),t}var nx=["Vesper","Arcadia","Kepler","Thalos","Sable","Tycho","Eidolon","Orion","Helion","Nereid","Kestrel","Aster","Oberon","Lysara","Varuna","Io","Rhea","Dione","Cygnus","Sirius","Selene","Altair","Lyra","Aurelia","Caelum","Bellatrix"],ix=["Alcyone","Antares","Carina","Eos","Hadar","Hesperus","Sadr","Mirach","Nashira","Calypso","Castor","Pollux","Draco","Bellona","Carme","Elara","Cressida","Nysa","Hydrus","Zosma","Ishtar","Galatea","Tethys","Ariel","Umbriel","Rigel","Praxis","Talitha","Alcor","Athena","Canopus","Rigelus","Atlas","Acheron","Miranda","Charon","Artemis","Mizar","Triton","Halcyon","Achernar","Metis","Nix","Deneb","Cetus","Maia","Eris","Ioannes","Proteus","Hyperion","Ceres","Fornax","Perseus","Andromeda"],sx=["Reach","Rift","Prime","Gate","Expanse","Drift","Minor","Strait","Pass","Veil","Belt","IX","Rise","IV","Deep","Terminus"],wu=["Valkyr","Aquila","Solis","Lyrian","Orion","Argent","Cygnus","Axiom","Corvus","Altair","Pavo","Atlas","Nadir","Oryn","Hydra","Hyperion","Vega","Nova","Arcturus","Vesta"],rx=["#86c6f4","#85b6ff","#80d7e5","#85ceee","#93afff"],ax=["#ff9b60","#ed805d","#ffb46f","#ff7654","#f0844f"];function tc(){return Array.from(crypto.getRandomValues(new Uint8Array(4)),i=>i.toString(16).padStart(2,"0")).join("")}var mn=172,yo=157,Tu=12.4,ui=.72;function dr(i,e){return e>i.depart?ut((e-i.depart)/ui,0,1)**3*2400:-(ut((i.arrive-e)/ui,0,1)**3)*(1150+i.length*2)}function Eu(i){let e=_t(i),t=_t(i+"/layout"),n=_t(i+"/names"),s=e.pick(nx),r=(n()<.34?s:n.pick(ix))+" "+e.pick(sx),a=e.pick(wu),o=e()<.5?0:1,l=e()<.5?1:0,c=[0,1].map(x=>({side:x,sign:1-x*2,name:x?e.pick(wu.filter(v=>v!==a)):a,light:e.pick(x?ax:rx),family:l^x,sweep:e.range(.65,1.3),arm:e.range(.82,1.14),fin:e.range(.85,1.35),ships:[],wings:[],squadrons:[]})),h={seed:i,name:r,fleets:c,winner:o,ships:[],fighters:[],kills:[],r:_t(i+"/sky")},p=0;for(let x of c){let v=x.sign,d=(y,M,T,b,g)=>{let w=bu[y]*t.range(.9,1.1),I={id:p++,f:x,rank:y,origin:fe(M*v,T,b*v),length:w,die:g,phase:t()*ci,yaw:t.range(.09,.49),pos:fe(),rot:new at,vel:fe(),spin:t.range(.6,1.4)};return x.ships.push(I),h.ships.push(I),g<mn&&h.kills.push(I),I},f=o===x.side,_=d(4,-181,x.side?21:-12,86,f?1/0:yo);_.yaw=.32,_.length=208,d(3,-255,57,-123,f?1/0:137),d(3,-187,-59,-69,f?118:107),d(3,-325,t.range(-64,-14),127,f?1/0:144);for(let y=0;y<7;y++){let M=y/7*ci+.6*x.side;d(2,-t.range(155,345),Math.sin(M)*98+t.range(-12,12),Math.cos(M)*241,f&&y%3===0?1/0:27+14*y+t.range(0,12))}for(let y=0;y<14;y++){let M=y%2;d(1,-t.range(112,357),t.range(-105,99),-255+Math.floor(y/2)*87+M*42,f&&y%5===0?1/0:t.range(21,146))}for(let y=0;y<25;y++){let M={f:x,index:y,phase:t()*ci,speed:t.range(.086,.172),high:t.range(24,92),range:t.range(72,235),y:t.range(-65,67),z:t.range(-204,204),bank:t.range(0,ci),x:t.range(-97,95),cross:t.range(25,92),members:[]};for(let T=0;T<8;T++){let b=(T%2?1:-1)*Math.ceil(T/2),g={id:p++,f:x,row:M,k:T,wing:b,rank:0,pos:fe(),rot:new at,vel:fe(),phase:t()*ci,length:bu[0]*t.range(.84,1.21),die:f&&t()<.48?1/0:t.range(12,154)};x.wings.push(g),M.members.push(g),h.fighters.push(g)}x.squadrons.push(M)}Object.assign(x.squadrons[0],{x:-34,y:18,z:159,high:19,phase:-.96,bank:.97,speed:.174,range:155,cross:58})}let u=_t(i+"/arrival");for(let x of c){for(let[v,d]of x.ships.entries()){let f=v===0?0:1+Math.floor((v-1)/5);d.arrive=(x.side?6.75:1.55)+(f?f*.65+u.range(-.19,.25):0)}for(let v of x.squadrons){v.launch=10.6+v.index*3.5+u.range(0,1.1),v.home=x.ships[v.index%4],v.side=v.index%2?1:-1;for(let d of v.members)d.arrive=v.launch+d.k*.17,d.die!==1/0&&(d.die=Math.max(d.die,d.arrive+u.range(14,32)))}}let m=_t(i+"/departure");for(let x of[...h.ships,...h.fighters])x.depart=x.die<mn?1/0:x.rank===4?168.1:x.rank?m.range(165.1,167.9):m.range(164.1,166.4);return ox(h.ships),h.kills.sort((x,v)=>x.die-v.die),ux(h),lx(h),h.events=cx(h),dx(h),hx(h),h}var nc=new yn(0,0,0,"YXZ");function Pn(i,e,t=i.pos){let{f:n,phase:s,origin:r,rank:a,yaw:o}=i,l=n.sign,c=[0,1.03,.82,.58,.47][a],h=s+e*.038;return t.copy(r),t.x+=l*(e*c+Math.sin(h)*5),t.z-=l*(e*c*Math.sin(o)+8*Math.cos(h)),t.y+=Math.sin(h*1.14)*6,t===i.pos&&(i.rot.setFromEuler(nc.set(.035*Math.cos(h),o+(l<0?Math.PI:0)+.1*Math.sin(h),.045*Math.sin(h*1.14))),i.vel.set(l*(c+.19*Math.cos(h)),.26*Math.cos(h*1.14),l*(.304*Math.sin(h)-c*Math.sin(o)))),t}function ox(i){let e=[...i].sort((r,a)=>a.length-r.length),t=fe(),n=[],s=e.map(r=>{let a=[];for(let o=0;o<=Math.ceil(Math.min(mn,r.die)/3);o++)Pn(r,Math.min(o*3,r.die)),t.set(1,0,0).applyQuaternion(r.rot),a.push({x:r.pos.x,z:r.pos.z,y:r.pos.y,c:t.x,s:t.z});return a});for(let r=0;r<e.length;r++){let a=e[r],o=.56*a.length,l=(a.f.family?.35:.205)*a.length;n.length=0;for(let u=0;u<r;u++){let m=e[u],x=.56*m.length,v=(m.f.family?.35:.205)*m.length,d=.113*(a.length+m.length)+1.5,f=1/0,_=-1/0;for(let y=0;y<Math.min(s[r].length,s[u].length);y++){let M=s[r][y],T=s[u][y],b=T.x-M.x,g=T.z-M.z,w=Math.abs(M.c*T.c+M.s*T.s),I=Math.abs(M.c*T.s-M.s*T.c);Math.abs(b*M.c+g*M.s)>o+x*w+v*I+3||Math.abs(g*M.c-b*M.s)>l+v*w+x*I+3||Math.abs(b*T.c+g*T.s)>x+o*w+l*I+3||Math.abs(g*T.c-b*T.s)>v+l*w+o*I+3||(f=Math.min(f,T.y-M.y-d),_=Math.max(_,T.y-M.y+d))}f<_&&n.push([f,_])}let c=0,h=0;n.sort((u,m)=>u[0]-m[0]);for(let[u,m]of n)c>u&&c<m&&(c=m);n.sort((u,m)=>m[1]-u[1]);for(let[u,m]of n)h<m&&h>u&&(h=u);let p=c<-h?c:h;a.origin.y+=p;for(let u of s[r])u.y+=p}}var jl=fe(),ec=fe();function Cu(i,e,t=i.pos){let{f:n,phase:s,row:r,wing:a}=i,o=n.sign,l=r.phase+e*r.speed-Math.abs(a)*.055,c=l*1.59+r.bank,h=s+e*.46;t.set((r.x+Math.sin(l)*r.range+Math.sin(h)*2.6)*o,r.y+Math.cos(c)*r.high+a*1.85+1.6*Math.cos(h),(r.z+r.cross*Math.sin(l*2+r.bank)+a*6.2+Math.cos(h)*4)*o);let p=e-i.arrive;if(p<8){let u=r.home;yt(u,-.06,.018,r.side*(u.f.family?.274:.18),jl),ec.set(1,.06,r.side*.42).applyQuaternion(u.rot),jl.addScaledVector(ec,Math.max(0,p)*21),t.lerp(jl,1-dt(p,1,8))}if(t===i.pos){let u=i.vel.set(o*(Math.cos(l)*r.range*r.speed+1.196*Math.cos(h)),-Math.sin(c)*r.high*r.speed*1.59-.736*Math.sin(h),o*(r.cross*Math.cos(l*2+r.bank)*2*r.speed-1.84*Math.sin(h)));p<8&&u.lerp(ec.multiplyScalar(21),1-dt(p,1,8)),i.rot.setFromEuler(nc.set(.58*Math.sin(c)+.14*Math.sin(h),Math.atan2(-u.z,u.x),Math.atan2(u.y,Math.hypot(u.x,u.z))))}return t}var pn=6,Mn=fe(),hi=fe(),Au=fe();function lx(i){let e=[],t=fe(),n=fe(),s=fe(),r=fe(),a=fe();i.collisions=[];let o=mn*pn+2;for(let l of i.fighters)l.path=new Float32Array(o*3),l.first=Math.ceil(l.arrive*pn),l.avoid=0,l.last=0,l.dodge=0;for(let l of i.ships)l.axis=fe();for(let l=0;l<o;l++){let c=l/pn;for(let h of i.ships)Pn(h,Math.min(c,h.die)),h.axis.set(1,0,0).applyQuaternion(h.rot),c>=h.die&&Zl(h,c-h.die);e.length=0;for(let h of i.fighters){if(l<h.first||l>Math.ceil(h.die*pn))continue;Cu(h,c,t),l===h.first&&t.toArray(h.path,l*3),Mn.fromArray(h.path,Math.max(l-1,h.first)*3),hi.copy(t),hi.y+=h.avoid,r.subVectors(hi,Mn).clampLength(0,10),h.avoid*=.93,h.dodge*=.75;let p=null;for(let u of i.ships){let m=u.length;if(t.distanceToSquared(u.pos)>(m*.84+36)**2||u===h.row.home&&c-h.arrive<1.6)continue;let v=Math.max(0,c-u.die)?u.breakup.parts:null;for(let d=0;d<(v?.length||1);d++){let f=v?.[d];if(f?.dead)continue;let _=f?f.half:.49;f?(a.set(1,0,0).applyQuaternion(f.q).applyQuaternion(u.rot),s.copy(f.center).applyQuaternion(f.q).add(f.offset).multiplyScalar(m).applyQuaternion(u.rot).add(u.pos)):(a.copy(u.axis),s.copy(u.pos)),n.subVectors(hi,s);let y=n.dot(a),M=(f?f.wide:u.f.family?.276:.18)*m+2,T=(f?f.high:.12)*m+2;if(Math.abs(y)>m*_+29)continue;n.addScaledVector(a,-ut(y,-m*_,m*_));let b=Math.hypot(n.x,n.z);if(b>M+24||Math.abs(n.y)>T+24)continue;let g=Math.sign(n.y)||1,w=Math.max(0,T+9-Math.abs(n.y))*(1-dt(b,M,M+24));if(h.avoid+=g*Math.min(4.4,w),b<M&&Math.abs(n.y)<T){let I=T-Math.abs(n.y);if(I>4.5&&Math.abs(r.y)>3.6&&c-h.arrive>3&&b<M*.77){p=u;break}h.avoid+=g*I}}if(p)break}t.y+=h.avoid;for(let u of e){if(u.die<=c||u.row===h.row)continue;let m=t.x-u.pos.x,x=t.y-u.pos.y,v=t.z-u.pos.z;if(m*m+x*x+v*v>289)continue;let d=3*Math.max(l-1,u.first);s.set(Mn.x-u.path[d],Mn.y-u.path[d+1],Mn.z-u.path[d+2]),n.set(m,x,v).sub(s);let f=n.lengthSq(),_=ut(-s.dot(n)/Math.max(1e-4,f),0,1),y=s.addScaledVector(n,_).length();if(y<1.32&&f>7&&c-h.arrive>1&&c-u.arrive>1){t.lerp(Mn,1-_),u.die=c,u.pos.copy(t),t.toArray(u.path,l*3),p=u;break}if(y<5){let M=(x<0?-1:1)*(5-y)*.65;h.avoid+=M,t.y+=M}}p&&(h.die=c,h.collision=!0,i.collisions.push({t:c,other:p,u:h,pos:t.clone(),velocity:r.clone().multiplyScalar(pn)})),h.pos.copy(t),t.toArray(h.path,l*3),e.push(h)}}}function Sn(i,e,t=i.pos){if(!i.path)return Cu(i,e,t);let n=ut(e*pn,i.first,Math.ceil(i.die*pn)),s=Math.min(Math.floor(n),mn*pn),r=Math.max(i.first,s-1),a=Math.min(s+1,Math.ceil(i.die*pn));if(Mn.fromArray(i.path,s*3),hi.fromArray(i.path,a*3),t.lerpVectors(Mn,hi,n-s),t===i.pos){Mn.fromArray(i.path,r*3);let o=i.vel.subVectors(hi,Mn).multiplyScalar(pn/Math.max(1,a-r));if(a>s){let l=Math.min(a+1,Math.ceil(i.die*pn),mn*pn+1);Mn.fromArray(i.path,s*3),hi.fromArray(i.path,l*3),Au.subVectors(hi,Mn).multiplyScalar(pn/(l-s)),o.lerp(Au,n-s)}i.rot.setFromEuler(nc.set(.53*Math.sin(i.row.bank+e*.29)+.15*Math.sin(i.phase+e*.46),Math.atan2(-o.z,o.x),Math.atan2(o.y,Math.hypot(o.x,o.z))))}return t}function Ru(i,e){for(let t of i.ships)Pn(t,Math.min(e,t.die)),t.breach?.bow&&yu(t,e),e>=t.die&&Zl(t,e-t.die);for(let t of i.fighters)Sn(t,Math.min(e,t.die))}function cx(i){let e=_t(i.seed+"/guns"),t=[];for(let n of i.fleets){let s=i.fleets[1-n.side];for(let r of[...n.ships,...n.wings.filter(a=>a.k===0)]){let a=r.rank>0,o=Math.max(Tu,r.arrive+4)+(r.rank===4?n.side*1.52:e()*9.7);for(;o<Math.min(r.die,yo);){let l=e(),c=a?o===Tu?n.family?"lance":"rail":n.family?l<.22?"ion":l<.4?"lance":l<.49?"missile":"plasma":l<.19?"missile":l<.38?"flak":l<.6?"rail":"cannon":"bolt",h=c==="lance"?.82:c==="missile"?e.range(2.9,4.7):c==="rail"?.34:e.range(.65,1.17),p=c==="flak"?s.wings.filter(m=>m.arrive+3<o&&m.die>o+h):s.ships.filter(m=>m.die>o+h),u=e.pick(p);u&&o+h<r.die&&(a||e()<.51)&&t.push({t:o,end:o+h,gun:r,target:u,kind:c,side:e()<.5?-1:1,at:e.range(-.39,.38),bias:e.range(-1,1)}),o+=a?e.range(5.2,10)/(1+.16*r.rank):e.range(3.2,6.3)}}}for(let n of i.kills){let s=i.fleets[1-n.f.side].ships.find(r=>r.die>n.die);s&&t.push({t:n.die-(s.f.family?1.31:.56),end:n.die,gun:s,target:n,kind:s.f.family?"lance":"rail",side:1,at:0,bias:.1,kill:!0})}return t.filter(n=>n.kill||!t.some(s=>s.kill&&n.gun===s.gun&&n.end+.55>s.t&&n.t<s.end+.55)).sort((n,s)=>n.t-s.t)}function hx(i){let e=_t(i.seed+"/batteries"),t=i.fleets.find(h=>!h.family).ships[0],n=i.fleets[1-t.f.side].ships[0],s=i.events.filter(h=>h.kill||h.gun!==t||h.t<13.75||h.t>24),r=i.fleets[1-t.f.side].ships.filter(h=>h.rank>=2&&h.die>26).sort((h,p)=>p.origin.y-h.origin.y)[0];s.push({t:18.46,end:19.44,gun:t,target:r,kind:"cannon",at:.22,bias:.5,side:1,featured:!0},{t:20.81,end:24.77,gun:t,target:n,kind:"missile",at:-.14,bias:.4,side:-1});for(let h of[...s]){if(h.gun.rank<2||h.kill||!["plasma","cannon","rail"].includes(h.kind)||!h.featured&&e()>.72)continue;let p=h.gun.rank>=3?3:2;h.mount=0,h.broadside=!0;for(let u=1;u<p;u++){let m=u*(h.featured?.255:.148);if(h.end+m>=Math.min(h.gun.die,h.target.die))break;s.push({...h,mount:u,t:h.t+m,end:h.end+m,at:ut(h.at-u*.092,-.421,.424),bias:e.range(-1,1)})}}let a=fe(),o=fe(),l=fe(),c=new Set(i.collisions.flatMap(h=>[h.u,h.other]));for(let h of i.fighters){if(!isFinite(h.die)||c.has(h))continue;let p=h.die-.59;Sn(h,h.die,a);let u=-1/0,m=null;for(let x of i.fleets[1-h.f.side].squadrons){let v=x.members[1+h.id%7];if(v.arrive+1>p||v.die<h.die)continue;Sn(v,p),l.subVectors(a,v.pos);let d=l.length();if(d<3||d>275)continue;let f=o.copy(v.vel).normalize().dot(l.normalize())-d*.0018;f>u&&(m=v,u=f)}m&&u>.06&&s.push({gun:m,target:h,kind:"bolt",t:p,end:h.die,at:0,bias:.1,side:1,intercept:!0})}i.events=s.sort((h,p)=>h.t-p.t)}function ux(i){let e=_t(i.seed+"/reactors");i.wells=[];for(let t of i.kills)t.failure=t.rank===4?"magazine":e.pick(["drive","magazine","fuel","core"]),(t.die===107||t.die===137)&&(t.failure="core"),xu(t,_t(i.seed+"/break/"+t.id)),t.failure==="core"&&t.rank>=3&&(Pn(t,t.die),t.breach=$l(t,t.die+.09,!1),i.wells.push({t:t.die+.6,p:yt(t,-.19,0,0),radius:t.length*1.28,source:t}));i.torpedoTime=e.range(51,56)}function dx(i){let e=i.fleets.find(c=>c.family),t=e.ships[0],n=i.fleets[1-e.side].ships[0],s=i.torpedoTime;Pn(n,s),n.breach=$l(n,s,!0);let{x:r,y:a,z:o}=n.breach.center,l=yt(n,r,a,o);i.wells.push({t:s,p:l,radius:118,source:n,weapon:!0});for(let c of i.events)c.kill&&c.gun===t&&c.end>s-4&&c.t<s+1&&(c.gun=e.ships.find(h=>h!==t&&h.die>c.end));i.events=i.events.filter(c=>c.gun!==t||c.end<s-4||c.t>s+1),i.events.push({t:s-3,end:s,gun:t,target:n,kind:"gravity",side:1,at:.24,bias:.29,field:l}),i.events.sort((c,h)=>c.t-h.t),i.wells.sort((c,h)=>c.t-h.t)}function yt(i,e,t,n,s=fe()){return s.set(e,t,n).multiplyScalar(i.length).applyQuaternion(i.rot).add(i.pos)}function Ms(i,e){let t=0,n=i.length;for(;t<n;){let s=t+n>>1;i[s].t<e?t=s+1:n=s}return t}var Ss=`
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
`;function Pu(){let i=new Uint8Array(131072),e=_t("dust");for(let n=0;n<i.length;n+=2)i[n]=e()*256;for(let n=0;n<256;n++)for(let s=0;s<256;s++)i[2*(256*n+s)+1]=i[2*((s+37)%256+256*((n+17)%256))];let t=new Rn(i,256,256,zn);return t.minFilter=t.magFilter=Lt,t.wrapS=t.wrapT=jn,t.needsUpdate=!0,t}var ic=`varying vec2 vUv;
void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}`,fx=Ss+`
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
}`,px=Ss+`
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
}`;function Iu(i,e,t,n){let s=new Dt(n,n/2,{depthBuffer:!1,wrapS:jn,minFilter:un,generateMipmaps:!0}),r=new Et(new In(2,2),new Pt({uniforms:e,vertexShader:ic,fragmentShader:t,depthTest:!1}));r.frustumCulled=!1;let a=i.getRenderTarget(),o=i.xr.enabled;try{i.xr.enabled=!1,i.setRenderTarget(s),i.render(r,new ii)}finally{i.setRenderTarget(a),i.xr.enabled=o,r.material.dispose(),r.geometry.dispose()}return s}var mx=`varying vec3 ray;
void main(){
  ray=position;
  vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);
  gl_Position=p.xyww;
}`,gx=`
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
}`,xx=[[1194090,5515861,14126454,3772372,1458538,12048356],[1196892,2504049,7058125,4896465,1524564,15325624],[1980003,6894152,13533018,15042117,8337188,16765094],[2702696,2959456,8946391,8752632,2828124,13485307],[1256801,2510967,12088135,4367359,1522541,12641023]];function Lu(i,e,t,n,s){let r=t.r,[a,o,l,c,h,p]=r.pick(xx).map(E=>new Ke(E)),u=r()<.43?1:0,m=fe(r.range(.79,.88),r.range(.018,.19),r.range(-.59,-.41)).normalize(),x=fe(r.range(.06,.34),r.range(.12,.34),-1).normalize(),v=r.range(-.41,.4),d=new $e().setFromMatrix4(new pt().makeRotationZ(v)),f=fe(Math.sin(v),Math.cos(v),r.range(.28,.65)).normalize(),_=r.range(.31,.445),y={randomMap:n,mist:a,dust:o,haze:l,tint:c,surface:h,cloud:p,planet:x,sun:m,tilt:d,ringN:f,angle:r.range(-.53,.61),offset:fe(r()*91,r()*73,r()*63),size:_,bands:u,dustBands:r.range(.39,.91),spin:0,seed:r()*49,moonSize:r.range(.042,.078),screenOutput:!1,moon:fe(.62,r.range(.13,.36),-.92).normalize(),moonB:fe(-.35,.028,-.93).normalize(),ringWidth:r.range(1.21,2.38)},M=_t(t.seed+"/system"),T=y.biome=Math.floor(M()*5);T===1?(x.set(M.range(.11,.37),-.54,-1).normalize(),y.size=.61,y.dustBands=0,y.bands=0,y.moonSize*=.47,c.setHex(5683934),h.setHex(1524067),p.setHex(12445680),m.set(.64,.36,-.77).normalize()):T===2?(x.set(.22,.15,-1).normalize(),y.size=.357,y.dustBands=0,y.bands=0,a.setHex(6498595),l.setHex(15898964),c.setHex(14639141),h.setHex(1904657),p.setHex(5520178),m.set(.85,-.129,-.58).normalize(),y.moon.set(.82,.31,-.86).normalize()):T===3?(y.bands=1,y.size=.478,y.dustBands=.36,x.set(.76,.19,-1).normalize(),f.set(-.68,.64,.34).normalize(),m.set(.08,.14,-1).normalize(),y.moon.set(.28,-.04,-.83).normalize(),c.setHex(5427149),h.setHex(1201505),p.setHex(13691342),a.setHex(1459795),o.setHex(2385262),l.setHex(9025694)):T===4&&(x.set(.09,.086,-1).normalize(),y.size=.256,y.bands=1,y.dustBands=.91,f.set(.86,.43,.45).normalize(),y.moon.set(.76,.07,-.76).normalize(),m.set(.55,.38,-.88).normalize(),h.setHex(3297685),c.setHex(9159149),o.setHex(5582690),l.setHex(8816601)),T!==0&&(x.x+=M.range(-.126,.133),x.normalize(),y.size*=M.range(.86,1.17),m.y+=M.range(-.14,.073),m.normalize());let b=Object.fromEntries(Object.entries(y).map(([E,P])=>[E,{value:P}])),g=Iu(e,b,fx,s?2048:4096),w=Iu(e,b,px,s?1024:2048);b.deepMap={value:g.texture},b.globe={value:w.texture};let I=new Et(new Mi(2,2,2),new Pt({uniforms:b,vertexShader:mx,fragmentShader:gx,side:Vt,depthWrite:!1,depthTest:!1}));return I.frustumCulled=!1,I.renderOrder=-9999,i.add(I),t.sun=m,{update(E,P){b.spin.value=E*12e-5,b.screenOutput.value=P},dispose(){i.remove(I),I.geometry.dispose(),I.material.dispose(),g.dispose(),w.dispose()}}}var Gt=5988968,bs=8488325,_x=10987682,Ft=3159612,Wn=1382686,ws=527376,Ei=10123342,vx=7487539,Du=11507330,sc=new Map,yx=i=>i.isColor?i:(sc.has(i)||sc.set(i,new Ke(i)),sc.get(i)),fr=class{p=[];n=[];c=[];zone=[];nozzle=[];engines=[];mounts=[];solids=[];tear=[];edges=[];constructor(e,t){this.layout=e,this.pitch=t}poly(e,t,n=0,s=!1){let r=yx(t),a=e[0],o=fe(),l=fe();for(let c=2;c<e.length;c++){let h=e[c-1],p=e[c];if(o.subVectors(h,a).cross(l.subVectors(p,a)),!(o.lengthSq()<1e-22)){o.normalize();for(let u of[a,h,p]){this.zone.push(n+32*s),this.p.push(u.x,u.y,u.z),this.n.push(o.x,o.y,o.z),u.bend?this.tear.push(u.bend.x,u.bend.y,u.bend.z,u.seam+(u.heat||0)*.5):this.tear.push(0,0,0,u.seam?u.seam+.5:0),this.c.push(r.r,r.g,r.b);let m=this.port;m?this.nozzle.push((u.y-m.y)/m.r,(u.z-m.z)/m.r):this.nozzle.push(4,4)}}}}loft(e,t,n=.61,s=8){let r,a=[],o=new tn,l=this.p.length/3;for(let c=0;c<e.length;c++){let[h,p,u,m,x,v=0]=e[c],d=[],f=Math.cos(v),_=Math.sin(v);for(let y=0;y<s;y++){let M=(y+.5)*ci/s,T=Math.cos(M),b=Math.sin(M);s===8&&(T=Math.sign(T)*(Math.abs(T)>.6?1:n),b=Math.sign(b)*(Math.abs(b)>.6?1:n)),s===4&&(T=Math.sign(T),b=Math.sign(b)),T*=m*.5,b*=x*.5,d.push(fe(h,p+T*f-b*_,u+b*f+T*_))}for(let y of d)o.expandByPoint(y);if(!r)a.push([...d].reverse());else for(let y=0;y<s;y++){let M=(y+1)%s;a.push([r[y],r[M],d[M],d[y]])}if(r&&this.cut&&r[0].x!==h){let y=new tn().setFromPoints(r).union(new tn().setFromPoints(d));y.distanceToPoint(this.cut.center)<=this.cut.radius&&this.sections.push({a:r,b:d,box:y})}c===e.length-1&&a.push(d),r=d}if(this.layout)gu(this,a,t,e);else for(let c of a)this.poly(c,t);this.solids.push({box:o,start:l,end:this.p.length/3})}box(e,t,n,s,r,a,o,l=0){this.loft([[e-s*.5,t,n,r,a],[e+s*.5,t,n,r,a]],o,l,l?8:4)}tube(e,t,n,s,r,a,o=10){this.loft([[e-s*.5,t,n,r,r],[e+s*.5,t,n,r,r]],a,0,o)}engine(e,t,n,s,r,a=!1){let o=a?18:16,l=(c,h,p,u)=>this.tube(e+s*c,t,n,s*h,s*p,u,o);this.loft([[e,t,n,s,s],[e+.54*s,t,n,s*.87,s*.87],[e+1.6*s,t,n,s*1.14,s*1.14]],Ft,0,o);for(let c=0;c<4;c++)l(.13+.22*c,.071,1.022-c*.016,c%2?Gt:Wn);l(0,.086,1.052,a?Ei:bs),l(-.032,.053,.91,ws),this.port={y:t,z:n,r:.384*s},l(-.053,.035,.768,r.clone().multiplyScalar(1.33)),this.port=null,this.engines.push({x:e-.08*s,y:t,z:n,size:s})}finish(){let e=new ln;for(let[t,n]of[["position",this.p],["normal",this.n],["color",this.c]])e.setAttribute(t,new At(n,3));return e.setAttribute("nozzle",new At(this.nozzle,2)),e.setAttribute("zone",new At(this.zone,1)),e.setAttribute("tear",new At(this.tear,4)),{geo:e,engines:this.engines,mounts:this.mounts,solids:this.solids,edges:this.edges,rim:this.rim}}};function Mx(i,e,t,n){let s=i.box.bind(i),r=i.loft.bind(i),a=[0,.072,.088,.117,.127][t]*e.arm,o=[0,.052,.061,.084,.069][t],l=e.color.clone().lerp(new Ke(1,.92,.79),.64).multiplyScalar(2.6),c=n.pick([bs,Gt,6910071,7566186]),h=n.pick([vx,Ei,6046261]),p=t===3?.79:t===4?.58:.38,u=f=>o*(1-ut((f-.09)*1.3,0,.54)),m=f=>a*(1-ut((f+.08)*1.78,0,1)*(1-p));r([[-.458,0,0,o*1.32,a*1.2],[-.3,0,0,o*1.41,a*1.69],[.06,0,0,o*1.36,a*1.52],[.408,.001,0,o*.74,a*p*1.6],[.51,.005,0,o*.58,a*p*1.2]],Ft,.48),s(-.04,-o*.26,0,.9,o*.68,a*1.34,Wn,.71);for(let f=0;f<8;f++){let _=-.427+f*.112,y=_+.105,M=f===3&&t!==4?h:n.pick([c,c,Gt,bs]),T=(b,g)=>[b,-.002,0,u(b)*1.68*g,m(b)*1.81*g];r([T(_,.92),T(_+.007,1),T(y-.008,1),T(y,.896)],M,.63);for(let b of[-1,1]){let g=m(_)*.67*b;s(_+.048,u(_)*.666,g,.061,.014,.015,Ft);for(let w=0;w<4;w++)s(_+.024+w*.015,u(_)*.745,g,.008,.012,.014,w===1?Gt:Wn)}}for(let f of[-1,1]){for(let y=0;y<14;y++){let M=-.396+y*.054,T=m(M)*f;if(s(M,-.004,T*.89,.052,o*.32,.017,ws),s(M,.008,T*.946,.051,.003,.012,Gt),y%3!==0&&s(M+.006,7e-4,T*.98,.026,.0018,.003,l),t>=2)for(let b=0;b<4;b++){let g=M-.021+b*.014;s(g,-.003,T*.99,.003,o*.24,.004,b%2?Gt:Ft)}}let _=a*f;r([[-.436,0,_*.95,.086,.073],[-.38,.004,_*.93,.113,.11],[-.21,.007,_*.98,.128,.116],[-.072,0,_*.85,.083,.073]],c,.54);for(let y=0;y<5;y++)s(-.393+y*.04,.009,_,.016,.105,.112,y===3?h:Ft,.64);for(let y=0;y<4;y++)s(-.282+y*.015,.069,_,.009,.006,.062,Wn);if(i.engine(-.495,0,_*.98,t===1?.051:.064,e.color),t>=2&&i.engine(-.49,-o*.41,_*.39,.04,e.color),t===4){for(let y of[-1,1])r([[-.18,y*.035,.128*f,.031,.083],[.025,y*.037,.134*f,.032,.089],[.31,y*.027,.098*f,.03,.063],[.417,y*.014,.067*f,.023,.057]],c,.77);r([[-.15,0,f*.118,.05,.058],[.31,0,f*.092,.04,.034]],ws,.74);for(let y=0;y<11;y++){let M=-.145+y*.041,T=f*(.157-Math.max(0,M)*.1);s(M,0,T,.006,.081,.017,Gt),s(M+.015,.016,T,.012,.0017,.003,y%3?l:h),s(M+.014,-.017,T,.018,.002,.003,Ft)}s(.019,.053,_,.19,.012,.031,Ft)}else if(t===3){r([[-.15,0,f*.121,.093,.069],[.04,0,f*.134,.124,.086],[.26,0,f*.11,.089,.073],[.408,.005,f*.062,.03,.047]],Gt,.46);for(let y=0;y<5;y++)s(-.064+y*.061,.006,f*.142,.052,.104,.087,y===3?h:c,.53);s(.388,0,.062*f,.174,.091,.058,c,.47),s(.466,0,.062*f,.023,.094,.061,Ft,.47)}else t===2?(r([[-.17,-.014,f*.086,.073,.064],[.16,-.024,f*.084,.05,.056],[.31,-.019,f*.052,.024,.026]],Gt,.63),s(.034,-.025,f*.091,.052,.054,.062,h,.59)):r([[.136,0,f*.038,.055,.036],[.51,.006,f*.045,.027,.02]],Gt,.46)}i.engine(-.508,.009,0,t>2?.078:.058,e.color);let x=t===4?-.154:-.21,v=t===4?-.042:0;for(let f=0;f<5;f++){let _=x-f*.009,y=.018*f;s(_,o*.76+y,v,.216-f*.034,.024,.09-f*.011,f===3?Wn:f===4?_x:c,.72),f===3&&s(_+.001,o*.76+y,v,.116,.0026,.061,l,.8)}for(let f=0;f<(t>=3?7:3);f++){let _=x-.046+n.range(-.034,.022),y=v+n.range(-.018,.018),M=n.range(.015,.074);s(_,o*.77+.063+M/2,y,.0023,M,.0017,Ft),s(_,o*.77+.061+M,y,.003,.0016,.009,Gt)}let d=t===1?23:t===2?54:t===3?122:204;for(let f=0;f<d;f++){let _=n.range(-.42,.373),y=n.range(-.57,.57)*m(_),M=u(_)*.79,T=n.range(.006,.061),b=n.range(.006,.019),g=n.range(.006,.021);s(_,M,y,T,g,b,n.pick([Wn,Ft,Gt,c])),f%3===0&&s(_,M+g*.5,y,T*.79,.0035,b*.46,f%6?bs:ws),f%5===0&&s(_,-M,y,T,.016,b,Gt)}for(let f of[1,-1]){let _=t===4?.135:t===3?.128:.103,y=t===3?.107:t===4?.098:.085;for(let T of[1,-1]){let b=_*T;s(.017,f*(y-.055),b*.72,.087,.031,_*.95,Ft,.6),s(.017,f*(y-.045),b,.077,.055,.07,c,.47),s(.017,f*(y-.023),b,.067,.012,.063,Wn,.39),i.mounts.push([.017,f*y,b])}let M=u(.29)*.96+.031;s(.283,f*(M-.042),0,.113,.052,.082,Ft,.48),s(.283,f*(M-.026),0,.079,.019,.071,c,.55),i.mounts.push([.283,f*M,0])}}function Sx(i,e,t,n){let s=i.loft.bind(i),r=n.pick([8742992,6705476,6444107,7493965]),a=n.pick([11179904,9864825,11116944]),o=3418920,l=1644827,c=[0,.136,.208,.266,.303][t]*e.arm,h=t===3?.081:t===1?.046:.062,p=e.fin,u=e.color.clone().multiplyScalar(2.79),m=v=>.014-.028*Math.cos(5*v),x=(v,d)=>[v,m(v),0,d*h*1.54,d*h*1.17];s([x(-.445,.1),x(-.35,.76),x(-.21,1.09),x(-.08,1.12),x(.09,.76),x(.28,.54),x(.42,.01)],l,.49,12);for(let v=0;v<18;v++){let d=-.362+v*.038,f=1.21-.9*Math.abs(d+.118)*1.64;s([x(d,f*.91),x(d+.008,f),x(d+.02,f*.95)],v%5===0?Ei:r,.52,10)}for(let v of[-1,1]){let d=n.range(.98,1.02),f=t===4?.514:t===3?.397:.48,_=(b,g=1,w=0)=>{let I=-.49+(f+.49)*b,E=Math.sin(Math.PI*b)**.76,P=.08+(t===1?.74:.81)*Math.sin(Math.PI*(.1+.83*b))**1.21,O=v*(c*P*(1.17-.66*b)+.014),z=h*(-.34+Math.sin(5.57*b)*.55)*p+w,U=h*(.085+E*(1.35-.46*b))*g;return[I,z,O*d,U,U*(1.36+.7*E)*e.sweep,v*(.42+.45*Math.sin(5*b))]},y=(b,g,w,I,E,P=0)=>{let O=[];for(let z=0;z<=I;z++)O.push(_(b+(g-b)*z/I,w*(z===0||z===I?.93:1),P));s(O,E,.47,10)};y(0,1,.78,24,o);let M=t===1?5:t===2?7:10;for(let b=0;b<M;b++)if(y(b/M+.002,(b+1)/M-.004,1.06,4,b%4===0?r:a),y(b/M+.004,b/M+.012,1.09,2,b%3===1?Ei:o),b>0&&b<M-1){let g=_((b+.15)/M);for(let w=0;w<3;w++){let I=_((b+.14+.12*w)/M,.067,g[3]*.4),E=_((b+.22+.12*w)/M,.035,g[3]*.46);I[2]+=.34*g[4]*v,E[2]+=.34*g[4]*v,s([I,E],w===0&&b%3===0?u:l,.55,6)}}let T=_(.16);i.engine(T[0]-.035,T[1]-.016,T[2]*.86,t===1?.034:.044,e.color,!0);for(let b=0;b<(t===4?3:2);b++){let g=b*.106;s([[-.328+g,.001,v*.025,.055,.061],[-.288+g,.017,v*c*.39,.05,c*.72],[-.19+g,.01,v*c*.7,.041,c*.75],[-.128+g,.008,v*c*.73,.016,.04]],b?Ft:r,.52,10)}if(t>1&&(s([[-.193,-.014,v*.041,.057,.063],[-.042,.002,v*.075,.064,.061],[.08,.015,v*.072,.044,.042],[.267,.018,v*.055,.037,.026],[.526,.014,v*.036,.005,.006]],r,.47,10),s([[.073,.028,v*.071,.011,.021],[.277,.037,v*.056,.008,.014],[.49,.018,v*.04,.002,.003]],Ei,.55,8)),t>=3){let b=(t===3?.154:.22)*p;for(let g=0;g<(t===3?2:3);g++){let w=-.362+.071*g,I=b*(1-g*.17),E=v*(.041+.014*g);s([[w-.028,I,E+.046*v,.005,.005],[w+.024,I*.77,E+.041*v,.061,.014],[w+.08,I*.45,E+.026*v,.09,.028],[w+.142,.019,E,.064,.051],[w+.21,.007,E,.016,.022]],g===1?o:a,.42,8),s([[w-.029,I,E+.047*v,.003,.003],[w+.022,I*.86,E+.042*v,.014,.017],[w+.123,.035,E,.022,.023]],r,.43,6)}}if(t>=2){let b=(g,w,I)=>{let E=_(g),P=E[5],O=w*E[3],z=I*E[4]*v;return E[1]+=O*Math.cos(P)-z*Math.sin(P),E[2]+=z*Math.cos(P)+O*Math.sin(P),E[3]=.0068,E[4]=.0048,E};for(let g=0;g<20;g++){let w=.18+g*.027,I=b(w,.23,.47),E=b(w+.026,.23,.47);s([I,E],l,.52,4);for(let P=0;P<3;P++){let O=b(w+P*.006+.003,.23,.489),z=b(w+P*.006+.006,.23,.489);O[3]=z[3]=.0016,s([O,z],(g+P)%4?u:Ei,.58,4)}}for(let g=0;g<13;g++){let w=.22+g*.035,I=b(w,.495,.14),E=b(w+.023,.495,.14);I[4]=E[4]=.015,s([I,E],g%4?Ft:Ei,.45,4)}}}i.engine(-.428,0,0,h*.88,e.color,!0);for(let v of[1,-1]){for(let d of[1,-1]){let f=d*Math.max(.108,c*.73),_=h*1.41+.021;s([[-.074,-.005,f*.84,.055,.058],[-.011,v*(_*.39),f,.101,.082],[.057,v*(_*.47),f,.095,.064],[.149,-.033,f*.82,.023,.039]],r,.47,10),i.box(.019,v*(_-.03),f,.071,.036,.059,Ft,.49),i.mounts.push([.019,v*_,f])}s([[.186,.002,0,.026,.13],[.274,v*.016,0,.076,.124],[.34,.005,0,.024,.092]],o,.41,10),i.mounts.push([.268,v*.071,0])}}function bx(i,e,t){let n=i.loft.bind(i),s=e.family?Du:bs,r=t?4:8;n([[-.445,0,0,.112,.206],[-.155,.008,0,.16,.212],[.542,.014,0,.021,.032]],Gt,.52,r);for(let a of[-1,1])e.family?n([[-.426,.073,a*.418,.019,.012],[-.22,.025,a*.255,.067,.312],[.02,-.005,a*.146,.079,.261],[.29,-.006,a*.12,.028,.081],[.43,0,a*.102,.004,.013]],s,.48,r):(n([[-.364,.002,a*.237,.038,.403],[.196,.013,a*.105,.028,.067]],s,.57,4),n([[-.462,.116,a*.144,.174,.021],[-.088,.035,a*.095,.068,.04]],Gt,.54,4)),t||(n([[-.433,.013,a*.112,.114,.117],[.11,.018,a*.099,.066,.059]],Ft,.52),i.box(-.243,.014,a*.111,.23,.112,.125,s,.53),i.box(-.446,.013,a*.112,.016,.064,.077,e.color.clone().multiplyScalar(4),.49),i.tube(.157,-.012,a*.19,.28,.018,Wn,6),i.engines.push({x:-.45,y:.013,z:a*.112,size:.076}));t||n([[-.154,.071,0,.047,.089],[.025,.086,0,.115,.126],[.258,.037,0,.034,.054]],ws,.52)}function Nu(i,e,t,n=!1){let s=new fr(t?vo(e,t):null,t>=3?.009:.016),r=_t(i.seed+"/yard/"+e.side+"/"+t);return s.cut=e.ships.find(a=>a.rank===t&&a.breach)?.breach,s.sections=[],t?e.family?Sx(s,e,t,r):Mx(s,e,t,r):bx(s,e,n),t&&pu(s,_t(i.seed+"/peel/"+e.side+"/"+t)),s.cut&&(s.rim=Su(s,s.cut)),s.finish()}function Uu(i){let e=new fr(!1),t=new fr(!1),n=i.family?.079:.072,s=i.family?Du:Gt;function r(a,o,l,c){for(let h=0;h<20;h++){let p=(u,m)=>fe(o*Math.cos(u*ci/20),a+m*l,o*Math.sin(u*ci/20));e.poly([p(h,0),p(h,1),p(h+1,1),p(h+1,0)],c),e.poly([fe(0,a+l,0),p(h+1,1),p(h,1)],c)}}r(-.022,.031,.009,Ft),r(-.013,.028,.005,s),r(-.008,.026,.003,Wn),e.box(-.012,-.003,0,.025,.02,.048,s,.47);for(let a of[-1,1]){e.loft([[-.02,-.002,a*.022,.018,.009],[.002,0,a*.022,.031,.012],[.016,-.003,a*.022,.018,.009]],s,.6,8),e.box(-.014,.008,a*.019,.016,.004,.008,Ft);let o=a*.0097;t.tube(.012,0,o,.036,.014,Wn,10),t.tube(.026,0,o,.021,.015,i.family?Ei:bs,10),t.tube((n+.032)/2,0,o,n-.032,.008,Ft,10),t.tube(n-.006,0,o,.012,.011,Gt,10),t.tube(n,0,o,.003,.008,ws,10)}return{...t.finish(),base:e.finish(),barrel:n}}function Fu(){let e=new Uint8Array(4194304),t=_t("armour shop");function n(r,a,o,l,c,h,p){for(let u=0;u<l;u++)for(let m=0;m<o;m++){let x=4*((r+m&1023)+1024*(a+u&1023)),v=Math.min(m,o-m-1,u,l-u-1);e[x]=v===0?32:v===1?145:c,e[x+1]=v===0?39:v===1?Math.min(255,h+27):h,e[x+2]=p,e[x+3]=v===1?148:0}}for(let r=0;r<1024;){let a=Math.floor(t.range(17,70));for(let o=0;o<1024;){let l=Math.floor(t.range(37,194)),c=t.range(82,138),h=t.range(119,178);if(n(o,r,l,a,c,h,t.range(57,163)),l>75&&t()<.36&&n(o+6,r+5,Math.round(l*.34),a-10,81,h*.75,131),t()<.14)for(let p=0;p<8;p++)n(o+l-32+p*3,r+4,3,Math.floor(a*.55),130,58,98);if(t()<.76)for(let p of[4,l-6])for(let u of[4,a-6])n(o+p,r+u,2,2,34,41,98);o+=l}r+=a}for(let r=0;r<e.length;r+=4)e[r+1]=Math.min(255,Math.max(0,e[r+1]+t.range(-10,10))),e[r+3]=Math.min(255,e[r+3]+t()*42);let s=new Rn(e,1024,1024);return s.wrapS=s.wrapT=jn,s.generateMipmaps=!0,s.magFilter=Lt,s.minFilter=un,s.anisotropy=4,s.needsUpdate=!0,s}function Ou(i,e,t,n,s){let r=t===4?1536:t===3?1024:512,a=new fs(-.6,.6,.6,-.6,.18,3.8);a.position.copy(s).applyAxisAngle(fe(0,1,0),-(.3+n.side*Math.PI)).multiplyScalar(2),a.lookAt(0,0,0),a.updateMatrixWorld();let o=new pt().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),l=new Dt(r,r,{minFilter:Ct,magFilter:Ct,depthTexture:new cn(r,r,Qt)}),c=new yi({side:nn,colorWrite:!1}),h=new Et(e,c);h.frustumCulled=!1;let p=i.getRenderTarget(),u=i.xr.enabled;try{i.xr.enabled=!1,i.setRenderTarget(l),i.render(h,a)}finally{i.setRenderTarget(p),i.xr.enabled=u,c.dispose()}return{projection:o,target:l}}var wx=`
attribute float wreck,zone;
attribute vec4 tear;
attribute vec2 nozzle;
varying vec2 vent;
attribute vec4 hitA,hitB,cavity;
attribute vec4 state;
uniform sampler2D pieces;
varying vec4 scarsA,scarsB;
varying vec4 cut;
varying vec3 breachInfo;
varying float internalFace,lip;
vec3 rotateChunk(vec3 p,vec4 q){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
varying vec3 vNormal,vLocal,vColor2,vWorld,rawNormal;
varying float damage,blackout;
void main(){
  vent=nozzle;
  vLocal=position;vColor2=color;rawNormal=normal;
  vec3 p=position,n=normal;
  damage=wreck;blackout=state.x;
  float rowId=state.w;
  internalFace=step(31.5,zone);lip=0.;
  cut=cavity;
  bool wall=zone<0.;
  if(wall&&state.y<${Gn}){gl_Position=vec4(0.,0.,2.,1.);return;}
  breachInfo=vec3(state.yz,wall?1.:0.);
  scarsA=hitA;scarsB=hitB;
  if(wreck>0.){
    ivec2 tile=ivec2(int(wall?-zone-1.:mod(zone,32.))*2,int(rowId));
    vec4 quat=texelFetch(pieces,tile,0),shift=texelFetch(pieces,tile+ivec2(1,0),0);
    int seams=int(shift.w);
    if(shift.w<0.||(internalFace>.5&&(int(zone/32.)&seams)==0)){
      gl_Position=vec4(0.,0.,2.,1.);return;
    }
    float age=wreck-fract(shift.w);
    float fold=smoothstep(-.04,.29,age);
    p.y+=sin(10.*p.x-.65)*.012*fold;
    if((int(tear.w)&seams)!=0){
      // Low frequency torsion, then individual teeth. Model-space phase
      // keeps the cap, outer plating and neighbouring triangles stitched.
      vec3 phase=position.yzx*87.+position.zxy*61.+rowId*2.39;
      vec3 buckle=sin(phase)+.58*sin(phase.yzx*2.14);
      vec3 teeth=sin(position*477.+phase.zxy*3.4+rowId);
      float curl=smoothstep(-.055,.24,age+.072*buckle.z);
      lip=2.*fract(tear.w)*curl;
      p+=tear.xyz*curl+lip*(.008*buckle+.0046*teeth);
    }
    p=rotateChunk(p,quat)+shift.xyz;
    n=rotateChunk(n,quat);
  }else if(internalFace>.5){gl_Position=vec4(0.,0.,2.,1.);return;}
  vec4 world=instanceMatrix*vec4(p,1.);
  vNormal=normalize(mat3(instanceMatrix)*n);
  vWorld=world.xyz;
  gl_Position=projectionMatrix*viewMatrix*world;
}`,Tx=Ss+`
varying vec2 vent;
varying vec4 scarsA,scarsB;
varying float internalFace,lip;
varying vec4 cut;
varying vec3 breachInfo;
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
  // The cut is welded to the unbroken local surface. Both halves and their
  // fracture cells retain it after the lens has faded or the camera jumps.
  float cutDist=length(vLocal-cut.xyz)-cut.w;
  bool wall=breachInfo.z>.5;
  if(cut.w>0.){
    if(!wall&&cutDist<0.)discard;
    if((vLocal.x-cut.x)*breachInfo.y<0.)discard;
  }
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
    if(lip>0.||internalFace>.5)n=normalize(cross(dp1,dp2));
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
      // MSAA can sample outside a slender splinter. Bound the interpolant
      // before exponentiation so one subpixel cannot flood the bloom pass.
      float rimHeat=clamp(lip,0.,1.);
      float hot=smoothstep(.28,.66,plate.r*.48+fine.r*.34+fine.a*.61);
      float vein=.5+.5*sin(dot(vLocal,vec3(117.,82.,62.))+3.1*plate.g);
      float edgeHeat=pow(rimHeat,7.)*(.11+hot*3.84);
      float cavities=internalFace*(.021+.69*hot*hot);
      float heat=(edgeHeat+cavities)*(.21+vein*vein)*exp(-damage*.34);
      color*=1.-.61*max(internalFace,rimHeat);
      color+=vec3(2.47,.26,.014)*heat+vec3(.39,.27,.078)*heat*heat;
    }else if(shadowed){
      color=wound(wound(color,scarsA,plate),scarsB,fine);
    }
  }else{
    if(blackout>0.)color*=.014+.986*smoothstep(0.,.09,abs(vLocal.x+.5-blackout*.7)-.45);
    if(damage>0.)color*=exp(-damage*5.);
  }
  if(cut.w>0.&&cutDist<.071){
    float age=max(0.,breachInfo.x);
    vec3 local=vLocal-cut.xyz;
    vec2 st=vec2(atan(local.z,local.x),local.y*10.);
    vec3 vein=vLocal*51.;
    float melt=noise3(vein)+.43*noise3(vein*3.23)+.19*noise3(vein*7.4);
    st+=vec2(melt-.8,noise3(vein.yzx*.53)-.5)*.064;
    vec4 slag=texture2D(atlas,st*vec2(.34,.48));
    vec4 crust=texture2D(atlas,st.yx*vec2(1.32,.93)+vLocal.xz*.87);
    float wave=noise3(vein*2.7+vec3(melt,age*1.8,melt));
    float cooling=exp(-max(0.,age-3.1)*.32);
    float heat;
    if(wall){
      // Scorched decks, ribs, and narrow channels of liquid metal recessed
      // behind the bright torn edge. Keep open space between disconnected bays.
      float metal=smoothstep(.22,.75,slag.r*.45+crust.a*.57+crust.r*.74);
      // Broken strata follow the frozen flow. The edges catch the light
      // independently of the embers, even after the cut has gone cold.
      float fissure=abs(melt-.84+.17*(crust.g-.5));
      float frame=exp(-abs(fissure-.054)*55.)*metal;
      float cavity=smoothstep(.013,.14,fissure)*smoothstep(.17,.61,slag.g);
      float light=.18+.82*max(dot(key,n),0.);
      color=mix(vec3(.006,.007,.01),vec3(.056,.067,.079),cavity*metal)*light;
      color+=vec3(.12,.139,.154)*(frame+.68*crust.a*crust.a)*light;
      float magma=smoothstep(.72,1.31,melt+.17*(wave-.5));
      heat=(.042+frame*(.05+.28*wave)+crust.a*.14+slag.a*.24)*(.09+1.64*metal*metal);
      heat+=magma*(.66+wave+metal*.68)+.45*exp(-abs(melt-.87)*41.);
    }else{
      float d=max(0.,cutDist);
      color*=.15+.85*smoothstep(.004,.069,d);
      heat=(.15+1.42*wave+slag.a)*exp(-d*(207.-99.*melt))+1.78*exp(-d*690.);
    }
    heat=clamp(heat*cooling,0.,3.7);
    color+=heat*vec3(2.17,.174,.009)+heat*heat*vec3(.38,.275,.048);
  }
  float fog=1.-exp(-dist*.00056);
  color=mix(color,vec3(.021,.035,.057),fog*(1.-lamp));
  if(screenOutput) color=pow(color/(1.+color),vec3(.455));
  gl_FragColor=vec4(color,1.);
}`;function Bu(i,e,t,n){return new Pt({vertexShader:wx,fragmentShader:Tx,vertexColors:!0,uniforms:{...i,small:{value:t},sideColor:{value:n},shadowed:{value:!!e},shadow:{value:e?.projection||new pt},depthMap:{value:e?.target.depthTexture||null}}})}var gn=new ds,mr=fe(),gr=fe(),xr=fe(),pr=fe(),_r=fe(),Ln=fe(),Ts=fe(),Ax=fe(1,0,0),Wu=fe(.46,0,0),So=new at;function jt(i,e,t){return t.copy(e).multiplyScalar(i.length).applyQuaternion(i.rot).add(i.pos)}function Mo(i,e){let t={...i,vel:fe(),pos:fe(),rot:new at};return i.rank?Pn(t,e):Sn(t,e),t}function zu(i,e,t,n,s,r){let a=i.model.geo.attributes.position;gn.origin.subVectors(e,i.pos).applyQuaternion(So.copy(i.rot).invert()).divideScalar(i.length);for(let o of[t,t*.46,-.17]){_r.set(o,i.f.family?-.003:.001,n*.019),gn.direction.subVectors(_r,gn.origin).normalize();let l=1/0;for(let c of i.model.solids)if(gn.intersectsBox(c.box))for(let h=c.start;h<c.end;h+=3){if(mr.fromBufferAttribute(a,h),gr.fromBufferAttribute(a,h+1),xr.fromBufferAttribute(a,h+2),!gn.intersectTriangle(mr,gr,xr,!1,pr)||Hn(i,pr,r))continue;let p=pr.distanceToSquared(gn.origin);p<l&&(l=p,s.local.copy(pr),Nn.getNormal(mr,gr,xr,s.normal),s.normal.dot(gn.direction)>0&&s.normal.negate())}if(isFinite(l))return}s.local.copy(_r),s.normal.copy(gn.direction).negate()}var Ex=fe(0,1,0),Cx=fe(1,0,0),Rx=fe(0,0,1),Ix=new at,Px=new at,Lx=new at,di=fe(),ku=fe(),rc=fe(),Vu=fe(),Gu=new at;function bo(i,e){let t=i.y<0?-1:1;return{yaw:Math.atan2(-t*e.z,e.x),pitch:Math.atan2(t*e.y,Math.hypot(e.x,e.z))}}function Xu(i,e,t,n,s,r){s.copy(i.rot),e.y<0&&s.multiply(Ix.setFromAxisAngle(Cx,Math.PI)),s.multiply(Px.setFromAxisAngle(Ex,t)),r.copy(s).multiply(Lx.setFromAxisAngle(Rx,n))}function Hu(i,e,t){let n=i.pivots[e],{yaw:s,pitch:r}=bo(n,t);if(Math.abs(s)>2.24||r<-.17||r>1.31)return!1;ku.set(-t.z,0,t.x).normalize();let a=i.geo.attributes.position;gn.direction.copy(t).normalize();for(let o of[-.01,0,.01]){gn.origin.copy(n).addScaledVector(ku,o);for(let l=0;l<i.pivots.length;l++){let c=i.pivots[l];if(l!==e&&gn.distanceSqToPoint(c)<(i.barrel+.019)**2)return!1}for(let l of i.solids)if(gn.intersectsBox(l.box)){for(let c=l.start;c<l.end;c+=3)if(mr.fromBufferAttribute(a,c),gr.fromBufferAttribute(a,c+1),xr.fromBufferAttribute(a,c+2),gn.intersectTriangle(mr,gr,xr,!1,pr))return!1}}return!0}function qu(i){if(i.hit||i.blocked)return;for(let u of i.overlap||[])qu(u);let e=Mo(i.gun,i.t),t=Mo(i.target,i.end),n=fe(),s=fe(),r=fe(),a=fe(),o=i.kind==="missile"||i.kind==="gravity",l=-1;i.gun.rank?Ln.copy(e.pos):jt(e,Wu,Ln),i.kind==="flak"||i.intercept?(n.set(0,i.intercept?0:.35,0),s.set(0,1,0)):zu(t,Ln,i.at,i.bias,{local:n,normal:s},i.end),i.kind==="lance"?zu(t,Ln,ut(i.at+i.side*.154,-.33,.33),i.bias,{local:a,normal:r},i.end):(a.copy(n),r.copy(s));let c=i.field?.clone()||jt(t,a,fe()),h;if(o)h=jt(e,fe(.16,.045,i.side*(e.f.family?.279:.191)),fe());else if(e.rank){let u=e.model;Gu.copy(e.rot).invert(),rc.subVectors(c,e.pos).applyQuaternion(Gu).divideScalar(e.length);let m=[];for(let[x,v]of u.pivots.entries()){if(Hn(e,v,i.t)||i.overlap.some(y=>y.hit?.mount===x))continue;di.subVectors(rc,v).normalize();let{yaw:d,pitch:f}=bo(v,di),_=(i.mount===x%3?4:0)+f-Math.abs(d)*.24+v.z*di.z;m.push({i:x,priority:_})}m.sort((x,v)=>v.priority-x.priority);for(let{i:x}of m){let v=u.pivots[x];if(di.subVectors(rc,v).normalize(),!!Hu(u,x,di)){if(i.kind==="lance"){let d=!1;for(let f of[0,.5,1]){let _=i.t+(i.end-i.t)*f,y=Mo(i.gun,_),M=Mo(i.target,_);if(jt(M,Ts.lerpVectors(n,a,f),Vu),jt(y,v,Ln),di.subVectors(Vu,Ln).applyQuaternion(So.copy(y.rot).invert()).normalize(),!Hu(u,x,di)){d=!0;break}}if(d)continue}l=x;break}}if(l<0){i.blocked=!0;return}jt(e,u.pivots[l],Ln),h=Ln.clone().addScaledVector(Ts.subVectors(c,Ln).normalize(),e.length*u.barrel)}else h=Ln.clone();let p=fe();if(l>=0){let u=e.model.pivots[l],m=bo(u,Ts.subVectors(c,Ln).applyQuaternion(So.copy(e.rot).invert()));Xu(e,u,m.yaw,m.pitch,Zu,wo),p.set(0,0,.0097*e.length).applyQuaternion(wo)}i.hit={local:n,normal:s,localB:a,normalB:r,end:c,launch:h,mount:l,twin:p}}function Dx(i){let e=new Map;for(let t of i.events){if(!t.gun.rank)continue;let n=(e.get(t.gun)||[]).filter(s=>s.end+3.1>=t.t);t.overlap=n,e.set(t.gun,[...n,t])}i.reserved=!0}function Yu(i,e){i.reserved||Dx(i);for(let t of i.ships)t.ion=0,t.orders.length=0,t.strikes.length=0,(t.wounds??=[]).length=0;for(let t=Ms(i.events,e-24);t<i.events.length;t++){let n=i.events[t];if(n.t>e+1.6)break;n.end+18<e||n.gun.die<n.t||n.target.die<n.end||(n.hit||qu(n),!n.blocked&&(n.gun.rank&&n.hit.mount>=0&&n.t-1.6<=e&&e<=n.end+1.48&&n.gun.orders.push(n),n.kind==="ion"&&e>=n.end&&e<n.end+3.1&&(n.target.ion=(e-n.end)*.77+.001),!n.field&&n.target.rank&&e>=n.end&&!Hn(n.target,n.hit.localB,e)&&(e<n.end+7.5&&n.target.strikes.push(n),n.kind!=="ion"&&n.kind!=="bolt"&&(n.heat=Math.exp(-(e-n.end)*.137)*(1-dt(e-n.end,14,18)),n.target.wounds.unshift(n)))))}}function ac(i,e,t){if(i.kind!=="lance")return t.copy(i.hit.end);let n=dt(e,i.t,i.end);return jt(i.target,Ts.lerpVectors(i.hit.local,i.hit.localB,n),t)}var Zu=new at,wo=new at;function oc(i,e,t,n,s,r=Zu){let a=i.model.pivots[e];jt(i,a,n);let o=i.orders.find(p=>p.hit.mount===e),l=-Math.sign(a.z*a.y)*.48,c=l,h=.105;if(o){ac(o,t,_r),di.subVectors(_r,n).applyQuaternion(So.copy(i.rot).invert()).normalize();let p=bo(a,di),u=dt(t,o.t-1.57,o.t-.08)*(1-dt(t,o.end+.09,o.end+1.47));c+=(ut(p.yaw,-2.24,2.24)-l)*u,h+=(ut(p.pitch,-.17,1.31)-h)*u}if(Xu(i,a,c,h,r,s),o&&t>o.t&&o.kind!=="lance"){let p=t-o.t,u=.014*i.length*Math.min(1,p*38)*Math.exp(-p*6.2);n.addScaledVector(Ts.copy(Ax).applyQuaternion(s),-u)}}function Ju(i,e,t,n=0){let s=i.gun;return s.rank?(oc(s,i.hit.mount,e,t,wo),t.add(Ts.set(s.model.barrel,0,.0097*n).applyQuaternion(wo).multiplyScalar(s.length))):jt(s,Wu,t)}function Ku(i,e,t,n){let s=[],r=[],a=new pt,o=fe(),l=fe(),c=new at,h=fe(),p=fe(),u=new at,m=new at().setFromAxisAngle(fe(1,0,0),Math.PI),x=new ni,v=new On,d=new pt;function f(E,P){return v.center.copy(E),v.radius=P,x.intersectsSphere(v)}function _(E){for(let P of E.breakup.parts)if(!P.dead&&(l.copy(P.center).applyQuaternion(P.q).add(P.offset).multiplyScalar(E.length).applyQuaternion(E.rot).add(E.pos),f(l,(P.radius+.17)*E.length)))return!0;return!1}let y=new Float32Array(e.ships.length*oi*8),M=new Rn(y,2*oi,e.ships.length,fn,sn);e.ships.forEach((E,P)=>E.slot=P);let T=e.sun.clone().add(fe(-.29,.87,.23)).normalize(),b={pieces:{value:M},key:{value:T},burstA:{value:fe()},burstB:{value:fe()},wattA:{value:0},wattB:{value:0},screenOutput:{value:!1},atlas:{value:Fu()},randomMap:{value:n}};function g(E,P,O,z,U){let q={};for(let F of["wreck","state","hitA","hitB","cavity"]){let D=F==="wreck"?1:4,H=new ti(new Float32Array(O*D),D);H.setUsage(Hi),P.geo.setAttribute(F,H),q[F]=H}let ee=Bu(b,z,U,E.color),G=new Oi(P.geo,ee,O);return G.frustumCulled=!1,G.instanceMatrix.setUsage(Hi),i.add(G),{mesh:G,attrs:q,shadow:z,model:P}}for(let E of e.fleets){E.color=new Ke(E.light);let P=Uu(E);r.push({...g(E,P,150,null,!0),race:g(E,P.base,150,null,!0),f:E});for(let O=-1;O<=4;O++){let z=Math.max(O,0),U=O===-1,q=z?E.ships.filter(F=>F.rank===z):E.wings,ee=Nu(e,E,z,U);ee.pivots=ee.mounts.map(F=>fe(...F)),ee.barrel=P.barrel;let G=z?Ou(t,ee.geo,z,E,T):null;if(!U)for(let F of q)F.model=ee,F.engines=ee.engines,F.orders=[],F.strikes=[],F.breakup&&mu(F,_t(e.seed+"/breaches/"+F.id)),F.breach&&Mu(F,_t(e.seed+"/cut-rim/"+F.id));s.push({...g(E,ee,q.length+(z===4?1:0),G,!z),units:q,distant:U})}}function w(E,P,O,z,U,q=0,ee=0){let G=E.mesh.count++;E.mesh.setMatrixAt(G,a.compose(O,z,o.setScalar(P.length))),E.attrs.wreck.setX(G,U);let F=P.breach,D=F?Math.max(0,q-F.time):0;if(E.attrs.state.setXYZW(G,P.ion||0,D,ee,P.slot||0),D){let{x:H,y:ie,z:Me}=F.center;E.attrs.cavity.setXYZW(G,H,ie,Me,Ql(F,q))}else E.attrs.cavity.setXYZW(G,0,0,0,0);for(let[H,ie]of["hitA","hitB"].entries()){let Me=U===0&&P.wounds?.[H];if(Me){let{x:be,y:$,z:we}=Me.hit.localB;E.attrs[ie].setXYZW(G,be,$,we,Me.heat)}else E.attrs[ie].setXYZW(G,0,0,0,-1)}}function I(E){E.mesh.instanceMatrix.needsUpdate=!0;for(let P of Object.values(E.attrs))P.needsUpdate=!0}return{update(E,P,O,z,U,q){b.screenOutput.value=P,P||x.setFromProjectionMatrix(d.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse));for(let G of e.kills){if(E<=G.die)break;let{cells:F,core:D,open:H}=G.breakup;for(let ie=0;ie<oi;ie++){let Me=F[ie],be=(G.slot*oi+ie)*8;Me.q.toArray(y,be),Me.offset.toArray(y,be+4),y[be+7]=Me.dead?-1:H[ie]+(D?128:0)+Me.start}}M.needsUpdate=!0;for(let[G,F]of["A","B"].entries())b["watt"+F].value=O[G]?.power||0,O[G]&&b["burst"+F].value.copy(O[G].p);let ee=U/(q?29:15);for(let G of s){G.mesh.count=0;for(let F of G.units){let D=Math.max(0,E-F.die);if(E>F.depart+ui)continue;if(F.rank){if(E<F.arrive-ui)continue}else if(E<F.arrive||D>0||z.position.distanceToSquared(F.pos)>(F.length*ee)**2!==G.distant)continue;let H=F.breach,ie=H?.bow&&E>=H.time+Gn;ie&&(P||f(H.bow.pos,F.length*.69))&&w(G,F,H.bow.pos,H.bow.rot,0,E,1),!(!P&&D>0&&!_(F))&&(l.copy(F.pos),(E<F.arrive||E>F.depart)&&l.add(h.set(dr(F,E),0,0).applyQuaternion(F.rot)),!(!P&&D===0&&!f(l,F.length*.69))&&w(G,F,l,F.rot,D,E,ie?-1:0))}I(G)}for(let G of r){G.mesh.count=G.race.mesh.count=0;for(let F of G.f.ships)if(!(E<F.arrive-ui||E>F.depart+ui)){for(let D=0;D<F.model.pivots.length;D++)if(!Hn(F,F.model.pivots[D],E)){if(E>F.die){let H=F.model.pivots[D],ie=_u(F,H);if(ie.dead)continue;l.copy(H).applyQuaternion(ie.q).add(ie.offset).multiplyScalar(F.length).applyQuaternion(F.rot).add(F.pos),c.copy(F.rot).multiply(ie.q),H.y<0&&c.multiply(m),p.copy(l),u.copy(c)}else p.copy(F.model.pivots[D]).multiplyScalar(F.length).applyQuaternion(F.rot).add(F.pos),oc(F,D,E,l,c,u);(E<F.arrive||E>F.depart)&&(h.set(dr(F,E),0,0).applyQuaternion(F.rot),l.add(h),p.add(h)),!(!P&&!f(l,F.length*.137))&&(w(G.race,F,p,u,0),w(G,F,l,c,0))}}I(G.race),I(G)}},dispose(){b.atlas.value.dispose(),M.dispose();for(let{mesh:E,shadow:P}of[...s,...r,...r.map(O=>O.race)])i.remove(E),E.geometry.dispose(),E.material.dispose(),E.dispose(),P?.target.dispose()}}}var To=fe(),Nx=fe(-.24,.963,.12).normalize(),vr=4.36;function Ao(i){return dt(i,0,.84)*(1-dt(i,3.05,vr))}function Eo(i,e,t,n,s,r,a,o,l){let c=h=>a*(.25+2.6*Math.log1p(Math.max(0,h-n)*o*1.3));i.copy(s).addScaledVector(r,c(t));for(let h of e){if(t<h.t)break;if(n>h.t+1.12)continue;let p=Math.max(n,h.t);To.subVectors(s,h.p).addScaledVector(r,c(p));let u=To.length()/h.radius;if(u>=1)continue;let m=.62+u*1.73+.54*(l/6.29),x=ut((t-p)/m,0,1);if(x>=1)return!1;let v=x*x;return To.applyAxisAngle(Nx,(1.27+.32*l)*(x+v*.55)),i.copy(h.p).addScaledVector(To,1-v),!0}return!0}var Ux=`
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
}`,Fx=`
varying vec3 vInk;
varying vec2 vShape;
varying float vTaper;
void main(){
  float y=abs(2.*vShape.y-1.);
  float x=vShape.x;
  float fade=1.-vTaper*x;
  float line=exp(-y*y*18.)+.105*exp(-y*y*3.);
  gl_FragColor=vec4(vInk*line*fade,1.);
}`,$u=`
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
}`,Qu=Ss+`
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
}`;function lc(i,e,t,n,s,r){let a=new Qs,o=new In(1,1);a.index=o.index,a.setAttribute("position",o.attributes.position),a.setAttribute("uv",o.attributes.uv);let l={};for(let[p,u]of Object.entries(e)){let m=new ti(new Float32Array(r*u),u);m.setUsage(Hi),a.setAttribute(p,m),l[p]=m}let c=new Pt({vertexShader:t,fragmentShader:n,uniforms:s,transparent:!0,depthWrite:!1,blending:er,side:nn,forceSinglePass:!0}),h=new Et(a,c);return h.frustumCulled=!1,h.renderOrder=10,i.add(h),{fields:l,n:0,capacity:r,mesh:h,upload(){a.instanceCount=this.n;for(let p of Object.values(l))p.clearUpdateRanges(),p.addUpdateRange(0,this.n*p.itemSize),p.needsUpdate=!0},dispose(){i.remove(h),a.dispose(),c.dispose()}}}function ju(i,e,t){let n={randomMap:{value:t},height:{value:800}},s=lc(i,{from:3,to:3,ink:3,props:2},Ux,Fx,n,7400),r=lc(i,{center:3,ink:3,props:4},$u,Qu,n,5900),a=lc(i,{center:3,ink:3,props:4},$u,Qu,n,1600);a.mesh.material.blending=Ai,a.mesh.renderOrder=9;function o(L,R,me,Y,ge=1,k=0){if(s.n>=s.capacity)return;let ye=s.n++,X=s.fields;X.from.setXYZ(ye,L.x,L.y,L.z),X.to.setXYZ(ye,R.x,R.y,R.z),X.props.setXY(ye,me,k),X.ink.setXYZ(ye,ge*Y.r,ge*Y.g,ge*Y.b)}function l(L,R,me,Y=1,ge=0,k=0,ye=0){let X=ge===7?a:r;if(X.n>=X.capacity||R<1e-4)return;let se=X.n++,C=X.fields;C.center.setXYZ(se,L.x,L.y,L.z),C.props.setXYZW(se,R,ge,k,ye),C.ink.setXYZ(se,Y*me.r,Y*me.g,Y*me.b)}let c=new Ke(1,.94,.81),h=new Ke(1,.39,.066),p=new Ke(.86,.12,.02),u=new Ke(.16,.58,1),m=new Ke(.32,.33,.41),x=fe(),v=fe(),d=fe(),f=fe(),_=fe(),y=fe(),M=[{power:0,p:fe()},{power:0,p:fe()}];function T(L,R){let me=M[0].power<M[1].power?M[0]:M[1];R>me.power&&(me.power=R,me.p.copy(L))}let b=_t(e.seed+"/fragments"),g=Array.from({length:187},()=>{let L=b.range(.06,.68);return{dir:fe(b()-.5,b()-.5,b()-.5).normalize().multiplyScalar(L),spin:b()*6,power:b.range(.45,1.52),delay:b.range(0,.64)}}),w=new Ke(.012,.017,.024),I=new Ke(1,.21,.023),E=new Oi(new Ks(1,0),new Pt({vertexShader:`varying vec3 n;
    void main(){n=normalize(mat3(instanceMatrix)*normal);
      gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:"varying vec3 n;void main(){gl_FragColor=vec4(vec3(.016,.022,.031)+vec3(.18,.15,.116)*max(0.,dot(n,vec3(.51,.68,-.52))),1.);}"}),6600);E.frustumCulled=!1,i.add(E);let P=new Yt,O=fe(),z=new Ke(.53,.58,1);E.instanceMatrix.setUsage(Hi);function U(L,R,me,Y,ge=!1){let k=E.count;if(k>=E.instanceMatrix.count)return;let ye=Math.log1p(me);P.position.copy(L),P.rotation.set(R.power*ye,R.spin*ye,R.spin+me*.063),P.scale.set(Y*(ge?3.7:2.1),Y,(ge?.22:.65)*Y),P.updateMatrix(),E.setMatrixAt(k,P.matrix),E.count++}let q=[.23,.47,.86,1.14];function ee(L,R,me,Y){let ge=L.failure;if(ge==="drive"&&R<4.2){yt(L,-.46,0,.03,de),ce.set(-1,0,0).applyQuaternion(L.rot);let k=(1-R/4.2)**2;l(de,me*1.12,u,k*4.8),l(de,me*2.48,c,k*1.28,6);for(let ye=0;ye<(Y?14:28);ye++){let X=g[ye+L.id%140],se=(R*.78+X.delay*1.8)%1;d.copy(de).addScaledVector(ce,se*me*3.2).addScaledVector(X.dir,me*(se+.12)),f.copy(d).addScaledVector(ce,-me*(.22+X.delay*.4)),o(d,f,me*(ye%3?.028:.096),ye%4?u:c,k*(1-se)*3.3,1),ye%3===0&&l(d,me*(.25+se*.5),m,1.03,7,se,X.spin)}}else if(ge==="magazine"&&R<4)for(let[k,ye]of q.entries()){let X=R-ye;if(X<0||X>2.42)continue;yt(L,L.breach?.bow?-.015-k*.105:.34-k*.171,.058,k%2?.055:-.055,de);let se=X/2.42,C=(1-se)**2,S=me*(.18+.85*Math.sqrt(se));l(de,S,c,3*C,1,se,L.id+k),l(de,S*2.14,h,2.1*C,6),T(de,me*me*3.62*C);for(let B=0;B<12;B++){let he=g[13*k+B];_.set(he.dir.x,.61+Math.abs(he.dir.y),he.dir.z).applyQuaternion(L.rot),d.copy(de).addScaledVector(_,me*Math.log1p(X*4)*he.power),f.copy(d).addScaledVector(_,-me*.126),o(d,f,.19,c,2.84*C,1),l(d,me*.084,h,1.8*C)}}else if(ge==="core"&&R<2.2){yt(L,-.19,0,0,de);let k=R/2.2,ye=1-dt(R,.12,1.48);l(de,me*(.47+ye),z,2.71*ye,5,k,L.id),l(de,me*2.8,u,ye*1.34,6);for(let X=0;X<34;X++){let se=g[X+L.id%140];d.copy(de).addScaledVector(se.dir,me*(.16+ye*2.1)*se.power),f.lerpVectors(d,de,.36),o(d,f,.28,z,(1-k)*4.2,1)}}}let G=fe(),F=fe(),D=fe(),H=fe(),ie=new Ke(.46,.61,.72);function Me(L,R,me,Y,ge){let{point:k,n:ye,delay:X,seed:se,size:C}=me,S=Y-X;if(S<0||S>2.42)return;let B=L.length*C;F.copy(k).applyQuaternion(R.q).add(R.offset),jt(L,F,F),D.copy(ye).applyQuaternion(R.q).applyQuaternion(L.rot);let he=(1-S/2.42)**2;for(let Z=0;Z<(ge?4:8);Z++){let W=g[se+Z],j=(S*1.72+Z*.127)%1;j>S*1.72||(d.copy(F).addScaledVector(D,B*(.014+j*.17)).addScaledVector(W.dir,B*.081*j*j),l(d,B*(.009+j*.032)*W.power,ie,he,7,j*.82,W.spin),Z%2===0&&l(d,B*(.008+j*.024),u,.52*he*(1-j),3,j,W.spin))}if(se%3===0||S>.97)return;let K=S/.97,_e=Math.exp(-6*S),pe=B*(.019+.077*Math.sqrt(K));l(F,pe,c,2.4*(1-K)**2,1,K,se),l(F,pe*2.9,h,2.16*_e,6),T(F,B*B*.017*_e);for(let Z=0;Z<(ge?5:12);Z++){let W=g[se+Z],j=S-W.delay*.21;j<=0||(_.copy(D).multiplyScalar(.18).add(W.dir),d.copy(F).addScaledVector(_,B*.26*Math.log1p(5*j)),f.copy(d).addScaledVector(_,-B*(.012+.036*_e)),o(d,f,B*.00126,Z%4?h:c,5.6*(1-K)**2,1),Z%3===0&&l(d,B*.004,h,2.1*(1-K)))}}function be(L,R){for(let me of L.breakup.parts){let Y=R-me.start;if(!(Y<=0)){for(let{point:ge,n:k,seed:ye,size:X}of me.breaches)if(!Hn(L,ge,L.die+me.start)){jt(L,ge,O);for(let se=0;se<3;se++){let C=g[ye+12+se];_.copy(k).multiplyScalar(.24).add(C.dir).applyQuaternion(L.rot),Eo(d,e.wells,L.die+R,L.die+me.start,O,_,L.length*.126,1,C.spin)&&(U(d,C,Y,L.length*.00167*C.power*X,!0),Y<1.46&&l(d,L.length*.006,I,2.1*(1-Y/1.46),0))}}}}}let $={p:fe(),radius:0,age:0};function we(L,R,me){let Y=L.length,{parts:ge,core:k,source:ye,energy:X}=L.breakup;L.breach?.bow?yt(L,-.04,.018,0,G):jt(L,ye,G);let se=Math.max(0,R-.074),C=1-Math.exp(-se*8),S=Math.exp(-Math.abs(R-.122)*14.4);if(L.rank>=2&&R<1.38&&Y>$.radius&&($.p.copy(G),$.radius=Y,$.age=R),R<1.8){if(T(G,Y*Y*(S*1.35+.068*Math.exp(-se*3))),l(G,Y*(.23+C*.59),c,4.35*S),l(G,Y*1.54,c,3.8*S,6),se>0&&se<.84&&L.rank!==4){let he=se/.84;l(G,Y*(.11+Math.sqrt(he)*1.23),k?u:c,1.22*(1-he)**3,2)}let B=(me?9:17)+L.rank*4;for(let he=0;he<B;he++){let K=g[(L.id*7+he)%g.length],_e=R-.071-K.delay*.22;if(_e<=0)continue;let pe=ut(_e/1.49,0,1);D.copy(K.dir).normalize(),D.y*=1.33,D.z*=1.19,D.applyQuaternion(L.rot);let Z=Y*X*(.16+.42*K.power),W=Z*(1-Math.exp(-_e*4.76)+_e*.49);d.copy(G).addScaledVector(D,W),f.copy(d).addScaledVector(D,-Z*(.034+.126*Math.exp(-_e*3.1))),o(d,f,Y*(he%5?.0017:.0051),k?u:he%3?h:c,4.3*(1-pe)**2,1),l(d,Y*.014*K.power,he%3?h:u,3.17*(1-pe)),he%3===0&&(H.copy(G).lerp(d,.61),l(H,Y*(.024+.11*pe)*K.power,w,1.18,7,pe,K.spin),l(H,Y*(.017+.046*pe)*K.power,c,1.34*(1-pe)**3,1,pe,K.spin))}}for(let B of ge){if(B.dead||R<B.start||!B.breaches.length)continue;for(let Z of B.breaches)Hn(L,Z.point,L.die+R)||Me(L,B,Z,R,me);if(Hn(L,B.fire,L.die+R))continue;F.copy(B.fire).applyQuaternion(B.q).add(B.offset).multiplyScalar(Y).applyQuaternion(L.rot).add(L.pos),D.copy(B.jet).applyQuaternion(B.q).applyQuaternion(L.rot);let he=R-B.start;if(he<.87){let Z=(1-he/.87)**2;l(F,Y*.116,c,1.54*Z,1,he/.87,B.id);for(let W=0;W<5;W++){let j=g[(B.id*5+W+L.id)%g.length];d.copy(F).addScaledVector(j.dir,Math.sqrt(he)*Y*.59),f.copy(d).addScaledVector(j.dir,-Y*.083),o(d,f,.19,h,4.8*Z,1)}}let K=R-B.after;if(!B.impulse||K<0||K>4.7)continue;let _e=Math.exp(-K*1.58),pe=Y*Math.min(.16,.047+B.impulse);K<1.17&&(l(F,pe*1.6,c,1.87*_e,1,K/1.17,B.id),l(F,pe*2.7,h,2.1*_e,6),T(F,pe*pe*4.6*_e));for(let Z=0;Z<(me?4:8);Z++){let W=(K*1.32+Z/8)%1,j=g[B.id+Z];d.copy(F).addScaledVector(D,-pe*(.1+W*2.7)).addScaledVector(j.dir,pe*W*.72),f.copy(d).addScaledVector(D,pe*.42),o(d,f,pe*.057,Z%4?h:c,_e*(1-W)*2.7,1),l(d,pe*(.14+W*.47),w,.93,7,Math.min(1,W*.76+K*.12),j.spin),Z%2===0&&l(d,pe*(.12+W*.34),c,_e*1.86,1,W,j.spin)}}}function Re(L,R,me){let Y=L.pos,ge=L.length,k=L.rank>0,ye=k?1:3.4,X=R*ye,se=L.failure==="core",C=L.failure==="fuel",S=L.failure==="drive",B=se?1.32:C?6.6:k?3.7:4.6,he=ut(X/B,0,1),K=ge*(k?.34:1.04),_e=(1-he)**2;if(k&&be(L,R),k&&X<7.4&&we(L,X,me),k&&X<4.2&&ee(L,X,K,me),L.rank===4&&X<3.8){let W=ut((X-.37)/3.43,0,1),j=Math.exp(-Math.abs(X-.53)*6);l(Y,ge*2.32,c,j*4.6,6),l(Y,ge*1.75,c,j*2.31),l(Y,ge*(.12+Math.sqrt(W)*2.1),c,(1-W)**3*1.38,2),T(Y,ge*ge*j*1.62)}if(X<B){k?yt(L,se?-.19:S?-.34:C?.09:L.breach?.bow?-.04:.18,0,0,O):O.copy(Y);let W=k?.48*(1-Math.exp(-Math.max(0,X-.056)*13))*Math.exp(-X*.9):0,j=K*(.16+W+Math.sqrt(X)*.76)*(se?.52:S?.81:1);if(l(O,j*2.28,se?u:C?I:h,_e*.89),l(O,j,se?u:c,_e*1.45,1,he,L.id),X<1.6){let ae=se?1-dt(X,0,1.24):Math.sqrt(X+.01);k||l(O,K*2.73*ae,c,(1-X/1.6)**2*.67,2),l(O,K*1.23,c,3*Math.exp(-X*4.3))}T(O,_e*K*K*2.9);let N=k?me?14:27:4;for(let ae=0;ae<N;ae++){let le=g[(L.id+ae)%g.length],Ae=X-le.delay*(ae?1.32:0);Ae<0||(d.copy(O).addScaledVector(le.dir,K*(.81+Ae*.73)*(se?.63:1)),l(d,j*.62*le.power,se?z:C?h:c,_e,1,he,le.spin*5))}}let pe=C?15:se?2.36:9;if(X<pe&&k)for(let W=0;W<(C?22:12);W++){let j=g[(L.id+W)%g.length];d.copy(Y).addScaledVector(j.dir,K*(1.14+X*.54)),l(d,K*(.16+Math.sqrt(X)*.29)*j.power,se?m:w,1,7,X/pe,j.spin)}let Z=k?[0,24,52,81,138][L.rank]:3;for(let W=0;W<Z;W++){let j=g[(L.id+W)%g.length],N=X-j.delay*.39;N<0||Eo(d,e.wells,L.die+R,L.die+j.delay*.39/ye,Y,j.dir,K,ye,j.spin)&&(X<3.3&&_e>0&&(f.copy(d).addScaledVector(j.dir,-K*(.15+.21*_e)),o(d,f,k?.32:.12,se?u:W%3?h:c,6.6*_e,1),l(d,(k?1.7:.62)*j.power,se?u:h,2.6*_e)),U(d,j,N,(k?K*.014+.051:.22)*j.power))}}let He={q:new at,offset:fe()};function Ie(L,R,me){let Y=L.source,ge=Y.breach,k=R-ge.time;if(!(k<Gn||k>10))for(let ye of ge.sites){let{point:X,zone:se,delay:C,seed:S,size:B}=ye,he=k-C;if(he<0||he>2.42)continue;let K=L.weapon?He:Y.breakup.cells[se];if(K.dead)continue;let _e=ge.bow&&X.x>ge.center.x?ge.bow:Y;Me(_e,K,ye,k,me);let pe=g[S],Z=(1-he/2.42)**2,W=.67+.33*Math.sin(13*he+S);l(F,Y.length*B*(.032+he*.019),I,Z*W,1,he/3.1,pe.spin),l(F,Y.length*B*.074,h,Z*1.48)}}let ke=new Et(new Bi(1,32,20),new yi({color:0}));ke.visible=!1,i.add(ke);function re(L,R,me){let Y=R-L.t,ge=L.radius;if(Y<0||Y>=vr)return;let k=Ao(Y);if(me&&(ke.visible=!0,ke.position.copy(L.p),ke.scale.setScalar(ge*.164*k),l(L.p,ge*.34*k,h,1.93,5,Y,L.source.id)),!L.weapon){for(let se=0;se<68;se++){let C=g[se],S=(Y*.53+C.delay*2.1)%1,B=C.spin+2.6*S*S,he=ge*(.17+.28*(1-S*S)*C.power);_.set(Math.cos(B),Math.sin(B)*.44,C.dir.z*.81).applyQuaternion(L.source.rot),d.copy(L.p).addScaledVector(_,he),_.set(Math.cos(B+.112),Math.sin(B+.112)*.44,C.dir.z*.8).applyQuaternion(L.source.rot),f.copy(L.p).addScaledVector(_,he*.89),o(d,f,.19,C.power>.87?h:u,k*2.2*S,1),l(d,.67*C.power,h,k*1.74)}return}let ye=L.source,X=ye.model.rim;for(let se=0;se<136&&X.length;se++){let C=g[se],S=L.t+C.delay*1.57;if(R<S)continue;let{point:B}=X[Math.floor(se*X.length/136)];O.subVectors(B,ye.breach.center).applyQuaternion(ye.rot).multiplyScalar(ye.length*(.34+C.delay)).add(L.p),Eo(d,e.wells,R,S,O,C.dir,ge*.04,1,C.spin)&&(U(d,C,R-S,.43*C.power),Y<3.4&&(f.lerpVectors(d,L.p,.085),o(d,f,.142,se%2?h:u,1.27,1),l(d,1.08,h,1.8)))}}function ue(L,R){let me=R-L.t;if(me<0||me>4.4)return;let Y=me/4.4;if(ce.copy(L.velocity).normalize(),d.copy(L.pos).addScaledVector(ce,Math.sqrt(me)*3),l(d,12*(.33+Y),w,1,7,Y,L.u.id),me>1.8)return;let ge=(1-me/1.8)**2;l(L.pos,12,c,ge*2.2,1,me/1.8,L.u.id),T(L.pos,450*ge);for(let k=0;k<38;k++){let ye=g[k+L.u.id%140];_.copy(ce).multiplyScalar(ye.power*11).addScaledVector(ye.dir,28),d.copy(L.pos).addScaledVector(_,me),f.copy(d).addScaledVector(_,-.094),o(d,f,.132,k%3?h:c,3.8*ge,1)}}function xe(L,R,me,Y){me.lerpVectors(x,v,R);let ge=Math.sin(R*Math.PI);return me.y+=ge*(L.bias*47+18+Y*10+7*Math.sin(R*10+Y)),me.z+=ge*(L.side*(38+Y*12)+5*Math.sin(R*17+Y*.41)),me}let Se=fe(),ce=fe(),de=fe(),ze=fe(),Ue=fe(),Ve=fe();function ve(L,R,me){let Y=L.gun.f.color,ge=L.end-L.t,k=R-L.t,ye=k/ge,X=R-L.end,se=L.kind==="lance",C=L.kind==="missile",S=L.kind==="bolt",B=L.kind==="rail",he=L.kind==="flak",K=L.kind==="ion",_e=L.kind==="plasma",pe=L.kill?1.64:S?.33:C?1.34:B?1.14:1,Z=L.target;if(L.hit){if(x.copy(L.hit.launch).addScaledVector(L.hit.twin,L.side),ac(L,R,v),C&&X<1.6){let W=me?18:32;for(let j=0;j<(L.gun.rank>=3?5:3);j++){let N=ye-j*.043;if(N<0)break;xe(L,Math.min(N,1),d,j),N<1?(l(d,4.27,h,2.77),l(d,1.53,c,4.1)):N<1.109&&l(v,6+12*(N-1),c,(1.109-N)*14,1,(N-1)*8,j+Z.id);for(let ae=1;ae<=W;ae++){let le=N-ae*.483/W;if(le<0)break;if(le>1)continue;xe(L,le,f,j);let Ae=ae/W;o(d,f,.72+Ae*1.72,m,(1-Ae)*.74),ae%2===0&&l(f,1.63+3.16*Ae,m,.64,7,Ae,L.bias*72+ae+j),d.copy(f)}}}if(X<0)if(se){Ju(L,R,x,L.side);let W=Math.min(1,k*14,-X*14)*(.86+.14*Math.sin(k*87));o(x,v,.285*pe,Y,W*4.1),o(x,v,.077*pe,c,W*1.25),l(x,4*pe,Y,W*1.23),l(v,6*pe,c,W*2.26),l(v,17*pe,h,W*1.45,6);for(let j=0;j<8;j++){let N=(k*3.1+j*.127)%1;d.copy(v).addScaledVector(g[j].dir,N*18*pe),f.copy(d).addScaledVector(g[j].dir,-2.83),o(d,f,.12,h,2*(1-N),1)}T(v,240*W)}else if(C)k<.32&&l(x,7,c,1.85*(1-k/.32),1,k*3,L.gun.id);else if(L.field){d.lerpVectors(x,v,ye),f.lerpVectors(x,v,Math.max(0,ye-.073)),o(d,f,1.08,z,.92,1),l(d,12,z,2.1,5,k,Z.id),l(d,5,u,1.74,2);for(let W=0;W<15;W++){let j=g[W];Ue.lerpVectors(d,f,(k*1.6+j.delay)%1).addScaledVector(j.dir,8),l(Ue,1.39,z,1.2)}}else if(K||_e)d.lerpVectors(x,v,ye),f.lerpVectors(x,v,Math.max(0,ye-.049)),o(d,f,K?.61:.3,Y,1.8,1),l(d,K?6.6:2.4,Y,1.49),l(d,K?9:3.1,Y,1.68,5,k,L.bias);else{let W=S?4:B||he?1:4;for(let j=0;j<W;j++){let N=ye-j*(S?.115:.077);if(N<0)continue;let ae=Ue.copy(L.hit.launch).addScaledVector(L.hit.twin,j%2?-L.side:L.side);d.lerpVectors(ae,v,N),f.lerpVectors(ae,v,Math.max(0,N-(B?.154:S?.047:.039))),o(d,f,(B?.42:.31)*pe,B?c:Y,B?5.4:4.7,1),l(d,(B?2.45:.73)*pe,c,1.96)}if(k<.19){if(l(x,(B?13:6)*pe,h,2.12),L.broadside){let j=k/.19;ce.subVectors(v,x).normalize(),f.copy(x).addScaledVector(ce,L.gun.length*(.037+j*.092)),o(x,f,L.gun.length*.042,h,6*(1-j),1),l(x,L.gun.length*.047,c,3*(1-j),1,j,L.gun.id),l(x,L.gun.length*.14,c,1.66*(1-j),6)}B&&l(x,36,c,1.21,6),T(x,L.broadside?460:B?210:26)}}if(he&&X>=0&&X<1.6){let W=X/1.6;for(let j=0;j<16;j++){let N=g[j+Z.k],ae=X-N.delay;ae<0||(d.copy(v).addScaledVector(N.dir,24),l(d,4+ae*4,w,1,7,W,N.spin),ae<.29&&l(d,5,c,2.75*(1-ae/.29),1,ae*3.2,N.spin),f.copy(d).addScaledVector(N.dir,ae*26),o(d,f,.085,h,1-W,1))}}else if(X>=0&&X<.93){let W=X/.93,j=(1-W)**2;l(v,8*pe,K?u:h,2.14*j),K||l(v,(3+7*W)*pe,c,1.75*j,1,W,Z.id),(B||C)&&l(v,21*pe,c,j,6),(K||S)&&l(v,pe*(9+14*W),Z.f.color,j*.94,4,Math.sqrt(W)),S||T(v,260*pe*j)}}}function Le(L,R){let me=L.target,Y=R-L.end;if(R>me.die||L.kind==="flak")return;let ge=L.kind==="bolt"?.55:L.kind==="missile"?1.45:1;jt(me,L.hit.localB,de),Se.copy(L.hit.normalB).applyQuaternion(me.rot),de.addScaledVector(Se,.12);let k=L.hit.localB.x;if(k<-.25&&Y<3.1){ce.set(-1,0,0).applyQuaternion(me.rot).addScaledVector(Se,.52);let X=1-Y/3.1;for(let se=0;se<8;se++){let C=g[se+me.id%140],S=(Y*1.54+C.delay*2)%1;d.copy(de).addScaledVector(ce,S*14*ge).addScaledVector(C.dir,S*4),f.copy(d).addScaledVector(ce,-1.7),o(d,f,.56,u,X*(1-S)*3.2,1)}}else if(k>.19&&Y<1.6)for(let X=0;X<4;X++){let se=Y-X*.22;se<0||se>.85||(ce.set(-1,0,0).applyQuaternion(me.rot),d.copy(de).addScaledVector(ce,X*me.length*.027).addScaledVector(Se,se*2),l(d,(1.6+se*4)*ge,c,2.5*(1-se/.85),1,se/.85,me.id+X))}if(L.kind==="ion"||L.kind==="plasma"&&Math.abs(k)<.1){for(let X=0;X<6&&Y<1.46;X++){Ue.copy(de);for(let se=1;se<=8;se++)d.copy(de).addScaledVector(g[X].dir,se*3.8).addScaledVector(g[(se+X+Math.floor(Y*22))%73].dir,2.3),o(Ue,d,.091,u,(1.46-Y)*2.1),Ue.copy(d)}return}let ye=Math.exp(-Y*.59);if(L.kind==="lance"){jt(me,L.hit.local,f),o(f,de,.59,I,ye*2.2);for(let X=0;X<6;X++)d.lerpVectors(f,de,X/5),l(d,1.4,I,ye*1.86)}l(de,2.2*ge,p,ye*2.5);for(let X=0;X<6;X++){let se=g[(X+me.id)%105];d.copy(de).addScaledVector(Se,Y*ge*(.6+X*.29)).addScaledVector(se.dir,Y*.48),l(d,(1+Math.sqrt(Y)*2.42)*ge,w,1,7,Y/7.5,se.spin),X<3&&l(d,2*ge,c,ye*.69,1,(Y*.7+se.delay)%.75,se.spin)}if(!(Y>1.92))for(let X=0;X<(L.kind==="bolt"?6:23);X++){let se=g[(me.id+X)%g.length];_.copy(se.dir),_.dot(Se)<0&&_.reflect(Se),_.addScaledVector(Se,.15),d.copy(de).addScaledVector(_,Y*26*se.power*ge),f.copy(d).addScaledVector(_,-1.23*ge),o(d,f,.085*ge,X%3?h:c,ye*2.7*(1-Y/1.92),1)}}function J(L,R){let me=R>L.depart-1.15,Y=R-(me?L.depart:L.arrive),ge=L.length,k=L.f.color;if(Y<-1.15||Y>2.8)return;ce.set(1,0,0).applyQuaternion(L.rot),yt(L,-.28,0,0,de);let ye=Math.exp(-Math.abs(Y)*4.5);if(Y<0){let X=1-dt(-Y,0,1.16);l(de,ge*(.039+X*.25),k,.87*X),l(de,ge*.72,k,X*.65,6)}if(Y>=-ui&&Y<1.06){d.copy(L.pos).addScaledVector(ce,dr(L,R));let X=1-dt(Y,.1,1.06);for(let se=0;se<(L.rank>=3?22:6);se++){let C=g[L.id%81+se];f.copy(d).addScaledVector(C.dir,ge*.29).addScaledVector(ce,-ge*(.04+C.delay*.59)),Ue.copy(f).addScaledVector(ce,-X*(176+ge*2.35)*C.power),o(f,Ue,.26+ge*.0054,k,2.56*X,1)}}if(Y>-.2){l(de,ge*.69,c,ye*4.8),l(de,ge*1.93,k,ye*2.25,6);let X=ut((Y+.19)/2.98,0,1);l(de,ge*(.27+Math.sqrt(X)*.72),k,.79*(1-X)**3,5,X,L.id),L.rank>=2&&Y<1.43&&l(de,ge*(.2+Math.sqrt(Math.max(0,Y+.18))*.83),c,1.66*(1-X)**4,2),T(de,ye*ge*ge*.17);for(let se=0;se<9;se++){let C=g[se+L.id%154];d.copy(de).addScaledVector(C.dir,ge*(.23+X*.7)),l(d,ge*(.09+X*.19),k,.22,7,X,C.spin)}}}function Ee(L,R,me,Y,ge){s.n=r.n=a.n=E.count=$.radius=0,n.height.value=me;for(let k of M)k.power=0;ke.visible=!1;for(let k of e.wells)re(k,L,ge),Ie(k,L,Y);for(let k of e.collisions)ue(k,L);for(let k of e.ships){let ye=L-k.die;if(ye>=0){Re(k,ye,Y);continue}if((L<k.arrive+2.8||L>=k.depart-1.15)&&J(k,L),!(L<k.arrive||L>=k.depart)){for(let X of k.engines){let{x:se,y:C,z:S,size:B}=X;yt(k,se,C,S,d),yt(k,se-B*.71,C,S,f);let he=k.length*B;l(d,he*.6,k.f.color,.21),o(d,f,he*.285,k.f.color,.45,1)}for(let X of k.strikes)Le(X,L);if(ye>-5.3){let X=1+ye/5.3;for(let se=0;se<5;se++){let C=g[(se+k.id)%g.length];yt(k,C.dir.x*.64,.059,C.dir.z*.19,d),l(d,k.length*.054*X,c,.77,1,(L*.44+C.spin)%1,C.spin)}}}}for(let k of e.fighters){if(L<k.arrive||L>=k.depart)continue;let ye=L-k.die;if(ye>=0){Re(k,ye,Y);continue}let X=R.position.distanceToSquared(k.pos);yt(k,-.447,.02,0,d);let se=k.f.color;if(l(d,k.length*.276,se,1.54),X<2200)for(let S of k.engines)yt(k,S.x,S.y,S.z,f),l(f,.34,se,1.9);if(X>51e3&&k.k%4!==0)continue;let C=Y?1:3;y.subVectors(d,k.pos);for(let S=1;S<=C;S++)Sn(k,Math.max(k.arrive,L-S*.21/C),f).add(y),o(d,f,.091,se,.55*(1-(S-1)/C),1/(C-S+1)),d.copy(f)}for(let k=Ms(e.events,L-6.6);k<e.events.length;k++){let ye=e.events[k];if(ye.t>L)break;ye.end+1.61>=L&&ye.gun.die>=ye.t&&ye.target.die>=ye.end&&ve(ye,L,Y)}return E.instanceMatrix.clearUpdateRanges(),E.count&&E.instanceMatrix.addUpdateRange(0,E.count*16),E.instanceMatrix.needsUpdate=!0,s.upload(),r.upload(),a.upload(),M}return{update:Ee,shockwave:$,dispose(){s.dispose(),r.dispose(),a.dispose(),i.remove(E,ke),ke.geometry.dispose(),ke.material.dispose(),E.dispose(),E.geometry.dispose(),E.material.dispose()}}}var Ox=`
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
}`,Bx=`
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
}`;function ed(i){let e=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float"),t=u=>new Dt(1,1,{depthBuffer:u,type:e?dn:$t}),n=t(!0),s=Array.from({length:5},()=>t(!1));n.depthTexture=new cn(1,1,Qt);let r=new ii,a={source:{value:null},pixel:{value:new rt},first:{value:!1}},o={frame:{value:n.texture},sunUv:{value:new rt},aspect:{value:1},strength:{value:0},fade:{value:1}};o.sceneDepth={value:n.depthTexture},o.spin={value:0},o.frontDepth={value:0};for(let u of["well","flashA","flashB","pressure"])o[u]={value:new wt(0,0,0,0)};for(let[u,m]of s.entries())o["halo"+u]={value:m.texture};function l(u,m){let x=new Et(new In(2,2),new Pt({vertexShader:ic,fragmentShader:u,uniforms:m,depthTest:!1,depthWrite:!1}));return x.frustumCulled=!1,x}let c=l(Ox,a),h=l(Bx,o),p=fe();return{hdr:e,resize(u,m,x=!1){n.samples=x?Math.min(i.capabilities.maxSamples,4):0,i.setSize(u,m,!1),n.setSize(u,m),o.aspect.value=u/m;for(let v of s)v.setSize(u=Math.max(2,u>>1),m=Math.max(2,m>>1))},render(u,m,x,v,d,f,_,y){i.setRenderTarget(n),i.render(u,m);let M=n;for(let w of s)a.source.value=M.texture,a.pixel.value.set(1/M.width,1/M.height),a.first.value=M===n,i.setRenderTarget(w),i.render(c,r),M=w;p.copy(x).multiplyScalar(2e3).add(m.position).project(m),o.fade.value=v,o.sunUv.value.set(p.x*.5+.5,p.y*.5+.5),o.strength.value=p.z>1?0:1-dt(Math.max(Math.abs(p.x),Math.abs(p.y)),.96,1.15);function T(w,I){return p.copy(w).project(m),I.set(p.x*.5+.5,p.y*.5+.5,.5+.5*p.z,0),p.z<1&&p.z>-.99}for(let[w,I]of["flashA","flashB"].entries()){let E=f[w],P=o[I].value;T(E.p,P)&&(P.w=ut(2.3*Math.sqrt(E.power)/m.position.distanceTo(E.p),0,1.27))}let b=o.pressure.value;if(b.w=0,y.radius>0&&T(y.p,b)){let w=dt(y.age,.059,1.37),I=m.position.distanceTo(y.p),E=y.radius*m.projectionMatrix.elements[5]/(2*I);b.z=E*(.032+Math.sqrt(w)*1.9),b.w=Math.min(.034,E*.066)*(1-w)**2*dt(y.age,.052,.095)}let g=o.well.value;if(g.z=0,o.spin.value=_,d&&T(d.p,g)){let w=_-d.t,I=Ao(w),E=.164*d.radius*m.projectionMatrix.elements[5]/(2*m.position.distanceTo(d.p));g.w=g.z,g.z=Math.min(.132,E)*I;let P=d.p.distanceTo(m.position),O=.164*d.radius*I;o.frontDepth.value=(1-g.w)*O/Math.max(1,P-O)}else g.z=0;i.setRenderTarget(null),i.render(h,r)}}}var cc=fe();function td(i,e,t,n){t.setScalar(0),n.setScalar(0);let s=0;for(let r=-8;r<=8;r++){let a=(1-r*r/81)**2;Sn(i,e+r*.16,cc),t.addScaledVector(cc,a),n.addScaledVector(cc,a*r),s+=a}t.divideScalar(s),n.y*=.77,n.normalize()}function zx(i,e,t,n){let s=fe(),r=fe(),a=fe(),o=fe(),l=fe(),c=-1/0,h;for(let p of i.fleets[e].squadrons)for(let u of p.members){if(u.die<=n+.92||u.arrive>t-7)continue;let m=0;s.setScalar(0);for(let x=t;x<n;x+=.31){Sn(u,x),td(u,x,l,r),m-=Math.max(0,l.distanceTo(u.pos)-1)*2.1,m-=Math.max(0,Math.abs(r.y)-.67)*42,l.addScaledVector(r,-17),l.y+=4,x>t&&(m-=Math.max(0,.998-r.dot(s))*310),s.copy(r),m-=u.pos.dot(r)*.007,m-=Math.max(0,12-u.vel.length())*.35;let v=1/0;for(let d of i.ships)if(!(x>d.die+5)){Pn(d,x),a.set(1,0,0).applyQuaternion(d.rot);for(let f of[l,u.pos]){o.subVectors(f,d.pos);let _=ut(o.dot(a),-d.length*.43,d.length*.43);o.addScaledVector(a,-_);let y=o.length()-d.length*.203;v=Math.min(v,y),y<8&&(m-=45)}}m+=Math.max(0,1.3-Math.abs(v-22)/42)}m>c&&(h=u,c=m)}return h}function nd(i){let e=_t(i.seed+"/camera"),t=[];for(let _=0;_<24;_++)t.push({u:e(),side:e()<.5?0:1,bank:e.range(-.085,.085)});let n=[0,16,25,34,43,53,62,70,80,89,99,110,121,131,141,151],s=["dawn","pass","escort","wide","duel","dawn","pass","escort","wide","duel","escort","pass","wide","dawn","duel","end"];for(let[_,y]of s.entries())y==="escort"&&(t[_].lead=zx(i,t[_].side,n[_],n[_+1]));let r=fe(),a=fe(),o=fe(),l=fe(),c=fe();function h(_,y){let M=n.findLastIndex(D=>y>=D),T=s[M],b=(y-n[M])/((n[M+1]||172)-n[M]),g=t[M],w=M?g.side:0,I=i.fleets[w],E=i.fleets[1-w],P=I.ships[0],O=E.ships[0],z=ut((1.32-_.aspect)*1.02,0,1),U=g.bank,q=48,ee=i.kills.find(D=>D.rank>=3&&y>D.die-2.75&&y<D.die+(D.failure==="core"?4.97:3.45)),G=i.wells.find(D=>D.weapon&&y>D.t-2.2&&y<D.t+7.25),F=T;if(y>=163.8){let D=i.fleets[i.winner].ships[0],H=(y-163.8)/8.2;yt(D,-.68+H*.43,.21+H*.11,.87+z*.74,a),yt(D,.04+H*.21,.014,0,r),q=49+z*16,U=.05-.12*H,F="departure"}else if(M===1){let D=i.fleets.find(ie=>!ie.family).ships[0],H=i.fleets[1-D.f.side].ships[0];if(y<20.38){let ie=(y-16)/4.38;yt(D,-.155+.113*ie,.177+z*.082,.22+.08*z-.043*ie,a),yt(D,.072+.138*ie,.084,.085,r),r.lerp(H.pos,.037*dt(ie,.19,.76)),q=58+z*16,U=-.04+.08*ie,F="guns"}else{let ie=(y-20.38)/4.62;yt(H,.46-ie*.52,.24+ie*.1,.49+z*.35,a),yt(H,-.12,.01,.05,r),r.lerp(D.pos,.119*(1-ie)),q=62+z*11,U=.054,F="incoming"}}else if(G){let D=y-G.t,H=G.source,ie=dt(D,1.8,6.9),Me=H.breach.bow?z*.14*dt(D,3,6.5):0;yt(H,.204-.074*ie+Me,.017,.041,r),a.set(.48-.099*D,.29+.23*ie,1.01-.18*ie).multiplyScalar(1+.36*z).multiplyScalar(H.length).applyQuaternion(H.rot).add(r),q=46+z*13,U=.08-D*.018,F="gravity"}else if(ee||T==="end"){let D=ee||i.fleets[1-i.winner].ships[0],H=y-D.die,ie=D.length*(1+.72*z),Me=(.28+H*.085)*D.f.sign;if(a.set(Math.sin(Me)*ie*1.24,ie*(.24+.09*Math.sin(H*.5)),Math.cos(Me)*ie*1.43).add(D.pos),r.copy(D.pos),q=43+ut(H,0,8)*2.7,U=.057,F="fall",D.breakup?.core)yt(D,-.39+H*.068,.36+.085*Math.cos(H*.81),D.f.sign*1.7,a),a.sub(D.pos).multiplyScalar(1+z*.87).add(D.pos),yt(D,-.066-.1*dt(H,-.42,2),0,0,r),q=44+dt(H,.12,3.8)*7;else if(H>3.45){let be=i.fleets[i.winner].ships[0],$=dt(H,3.45,12);r.lerp(be.pos,$*.88),a.addScaledVector(c.set(-.39,.24,.46),ie*$)}}else if(T==="dawn"){let D=I.sign,H=dt(y,3.6,10.6);a.set((-99+b*111-38*z)*D,40+29*b+30*z,(211-55*b+91*z)*D).add(P.pos),r.copy(P.pos).lerp(O.pos,(.153+.206*H)*(1-.46*z)),r.y+=12,q=46+z*16-b*3,U=-.032+.053*b}else if(T==="escort"){let D=g.lead||P;D.rank?(l.copy(D.pos),o.copy(D.vel).normalize()):td(D,y,l,o);let H=c.crossVectors(o,_.up).normalize();r.copy(l).lerp(D.pos,.24).addScaledVector(o,10),r.y+=2.2,a.copy(l).addScaledVector(o,-(14+7*z+b*3)).addScaledVector(H,3-5*b),a.y+=5.4,q=59+9*z,U=.08*Math.sin(b*3.1)}else if(T==="pass"){let D=I.ships.filter(H=>H.rank>=3&&H.die>n[M+1])[0]||P;yt(D,-.75+b*.88,.183+.09*Math.sin(3*b),.32+.25*z,a),yt(D,-.19+.78*b,.037,.008,r),r.lerp(O.pos,.088),q=58+7*z,U=-.09+.13*b}else if(T==="duel"){let D=i.kills.find(H=>H.die>n[M]+2&&H.die<n[M]+12&&H.rank>=2)||P;l.copy(i.fleets[1-D.f.side].ships[0].pos),a.copy(D.pos).addScaledVector(o.subVectors(D.pos,l).normalize(),D.length*.86),a.y+=37+b*16+z*40,a.z+=95-64*b,r.copy(D.pos).lerp(l,.37),q=53+12*z}else{let D=g.u*2.7+b*.61;a.set(389*Math.cos(D),172-90*b,389*Math.sin(D)).multiplyScalar(1+z*.47),r.copy(P.pos).lerp(O.pos,.5),q=56,U+=.053*b}return{mode:F,roll:U,fov:q}}let p=new Map,u=fe(),m=fe(),x=new at;function v(_,y,M){let T=n.findLastIndex(F=>y>=F),b=M==="fall"?i.kills.find(F=>F.rank>=3&&y>F.die-2.75&&y<F.die+(F.failure==="core"?4.97:3.45)):null,g=M==="gravity"?i.wells.find(F=>F.weapon):null,w=M==="fall"&&T===n.length-1,I=g?"gravity":w?"end":b?"fall"+b.id:M+T,E=ut((1.32-_.aspect)*1.02,0,1),P=p.get(I);if(P&&P.aspect===E)return P.dy;let O=g?g.t-2.199:w?n.at(-1):b?b.die-2.749:n[T],z=g?g.t+7.25:w?172:b?b.die+(b.failure==="core"?4.97:3.45):n[T+1],U=[];for(let F=O;F<z;F+=.16){for(let D of i.ships)Pn(D,Math.min(F,D.die));if(t[T].lead&&Sn(t[T].lead,F),h(_,F).mode===M)for(let D of i.ships){if(F>D.die+8)continue;let H=D.length;if(x.copy(D.rot).invert(),(b||g)&&D!==b&&D!==g?.source&&D.rank>=2&&F<D.die+2)for(let Me=.12;Me<=.82;Me+=.077){if(m.lerpVectors(a,r,Me).sub(D.pos).applyQuaternion(x),Math.abs(m.x)>H*.54+2||Math.abs(m.z)>H*(D.f.family?.283:.192)+3)continue;let be=H*.135+4;Math.abs(m.y)>be+(1-Me)*120||U.push([(-be-m.y)/(1-Me),(be-m.y)/(1-Me)])}if(u.subVectors(a,D.pos).applyQuaternion(x),Math.abs(u.x)>H*.57+4||Math.abs(u.z)>H*.255+4)continue;let ie=H*(M==="guns"?.115:.223)+4;U.push([-u.y-ie,-u.y+ie])}}let q=0,ee=0;U.sort((F,D)=>F[0]-D[0]);for(let[F,D]of U)q>F&&q<D&&(q=D);U.sort((F,D)=>D[1]-F[1]);for(let[F,D]of U)ee>F&&ee<D&&(ee=F);let G=q<-ee?q:ee;p.set(I,{dy:G,aspect:E});for(let F of i.ships)Pn(F,Math.min(y,F.die));return t[T].lead&&Sn(t[T].lead,y),h(_,y),G}function d(_,y){let{mode:M,roll:T,fov:b}=h(_,y),g=v(_,y,M);if(_.position.copy(a),_.position.y+=g,M==="fall")for(let w of i.kills){let I=y-w.die;if(I<0||I>1.8||w.rank<3)continue;let E=Math.exp(-Math.max(0,I-.13)*5.4)*dt(I,.045,.147)*w.length*.022;_.position.x+=Math.cos(I*46)*E,_.position.y+=Math.sin(I*58)*E}return _.lookAt(r),_.rotateZ(T),Math.abs(_.fov-b)>1e-4&&(_.fov=b,_.updateProjectionMatrix()),M}function f(_){for(let y of i.kills){if(y.rank<3)continue;let M=_-y.die;if(M>.19&&M<1.84)return 1-.58*dt(M,.19,.42)*(1-dt(M,1.19,1.84))}return 1}return{update:d,speed:f}}var tt=i=>document.getElementById(i),kx={mute:"M11 4 5 9H2v6h3l6 5z M16 9l6 6m0-6-6 6",sound:"M11 4 5 9H2v6h3l6 5z M15 8q4 4 0 8 M18 5q7 7 0 14",full:"M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5",reduce:"M4 9h5V4m11 5h-5V4M9 20v-5H4m11 5v-5h5",help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 0 1 6 0c0 2-3 2.4-3 4.5 M12 17v.1",close:"M6 6l12 12M6 18 18 6",camera:"M4 6h10q2 0 2 2v8q0 2-2 2H4q-2 0-2-2V8q0-2 2-2z M16 10l6-3v10l-6-3",flight:"M12 2 2 21l10-5 10 5Z M12 16V9",next:"M5 5v14l11-7z M19 5v14",link:"M10 13.8a4.8 4.8 0 0 0 6.7 0l3.5-3.5a4.6 4.6 0 0 0-6.5-6.5l-2 2 M14 10.2a4.8 4.8 0 0 0-6.7 0l-3.5 3.5a4.6 4.6 0 0 0 6.5 6.5l2-2",pause:"M8 5v14M16 5v14",play:"M6 4v16l13-8Z",up:"M5 15l7-7 7 7",down:"M5 9l7 7 7-7"};function xn(i,e,t,n=!1){let s=tt(i);s.querySelector("svg")?.remove(),s.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+kx[e]+'"/></svg>'),t&&(s.setAttribute("aria-label",t),s.title=t,n&&(s.querySelector("span").textContent=t))}var id=navigator.language.startsWith("sv"),Qe=(i,e)=>id?e:i;function sd({eye:i,canvas:e,touch:t,renderer:n,audio:s,next:r,seek:a,toggle:o}){let l=new Set,c=tt("guide"),h=tt("stick"),p=new yn(0,0,0,"YXZ"),u=!1,m=!1,x=0,v,d=!0,f=performance.now(),_=-1,y,M,T=-1,b=0,g=0,w=0,I=!1,E=!1,P=!1,O,z=!1;document.documentElement.lang=id?"sv":"en";let U=()=>{f=performance.now(),document.body.classList.remove("idle")};function q(J,Ee=2400){clearTimeout(O),tt("toast").textContent=J,tt("toast").classList.add("show"),O=setTimeout(()=>tt("toast").classList.remove("show"),Ee)}for(let J of document.querySelectorAll("[data-icon]"))xn(J.id,J.dataset.icon);xn("help","help",Qe("Controls and audio","Styrning och ljud")),xn("close","close",Qe("Close","St\xE4ng")),xn("full","full",Qe("Fullscreen","Helsk\xE4rm")),xn("share","link",Qe("Copy battle link","Kopiera l\xE4nk till slaget")),xn("next","next",Qe("Next battle","N\xE4sta slag"),!0),xn("director","camera",Qe("Director","Regiss\xF6r"),!0),xn("free","flight",Qe("Free flight","Fri flygning"),!0),xn("up","up",Qe("Ascend","Stig")),xn("down","down",Qe("Descend","Sjunk")),tt("seek").setAttribute("aria-label",Qe("Battle time","Tid i slaget"));let ee=()=>{xn("sound",d?"mute":"sound",d?Qe("Sound off","Ljud av"):Qe("Sound on","Ljud p\xE5"),!0),tt("sound").setAttribute("aria-pressed",String(!d))};ee();async function G(){try{d=!await s.toggle(x),ee()}catch(J){q(Qe("Audio unavailable in this browser","Ljud saknas i den h\xE4r webbl\xE4saren")),console.warn(J)}}tt("sound").onclick=G,tt("sfx").oninput=()=>s.volume(+tt("sfx").value),tt("fxlevel").firstElementChild.textContent=Qe("Volume","Volym"),tt("guide").querySelector("h2").textContent=Qe("Controls and audio","Styrning och ljud"),tt("info").textContent=Qe("The director follows the battle until one carrier falls. Use the link beside the title to share the same battle from the beginning.","Regiss\xF6ren f\xF6ljer striden tills ett av b\xE4rarskeppen faller. L\xE4nken vid titeln delar samma slag fr\xE5n b\xF6rjan.");let F=t?[[Qe("Look","Titta"),Qe("Drag the view","Dra p\xE5 bilden")],[Qe("Fly","Flyg"),Qe("Left stick","V\xE4nster spak")],[Qe("Boost","\xD6ka farten"),Qe("Drag past the rim","Dra utanf\xF6r ringen")],[Qe("Climb / dive","Stig / sjunk"),Qe("Right buttons","H\xF6gerknapparna")]]:[[Qe("Fly","Flyg"),"W A S D"],[Qe("Look","Titta"),Qe("Drag the view","Dra med musen")],[Qe("Ascend / descend","Stig / sjunk"),"Q / E"],[Qe("Boost","\xD6ka farten"),"Shift"],[Qe("Change camera","Byt kamera"),"F"],[Qe("Return to battle","Tillbaka till slaget"),"G"],[Qe("Pause","Paus"),Qe("Space","Mellanslag")],[Qe("Sound","Ljud"),"M"],[Qe("Next battle","N\xE4sta slag"),"N"],[Qe("Hide controls","D\xF6lj kontroller"),"H"]];for(let[J,Ee]of F){let L=document.createElement("div");for(let[R,me]of[["dt",J],["dd",Ee]]){let Y=document.createElement(R);Y.textContent=me,L.append(Y)}tt("shortcuts").append(L)}tt("help").onclick=()=>c.showModal(),tt("close").onclick=()=>c.close(),c.addEventListener("click",J=>{let Ee=c.getBoundingClientRect();J.target===c&&(J.clientX<Ee.left||J.clientX>Ee.right||J.clientY<Ee.top||J.clientY>Ee.bottom)&&c.close()}),c.onclose=U,tt("full").hidden=!document.fullscreenEnabled,tt("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{q(Qe("Fullscreen unavailable","Helsk\xE4rm \xE4r inte tillg\xE4nglig"))}},document.addEventListener("fullscreenchange",()=>xn("full",document.fullscreenElement?"reduce":"full",document.fullscreenElement?Qe("Exit fullscreen","L\xE4mna helsk\xE4rm"):Qe("Fullscreen","Helsk\xE4rm"))),tt("share").onclick=async()=>{let J=new URL(location.href);J.search="",J.hash="",J.searchParams.set("seed",v.seed);try{await navigator.clipboard.writeText(J.href),q(Qe("Battle link copied","L\xE4nk till slaget kopierad"))}catch{window.prompt(Qe("Copy this link","Kopiera l\xE4nken"),J.href)}};let D=tt("return"),H=tt("victory"),ie=fe(),Me=fe();D.querySelector("span").textContent=Qe("Return to battle","Tillbaka till slaget")+(t?"":"  \xB7  G");function be(){if(!u)return;Ie(),U();let J=v.fleets[v.winner].ships[0];i.position.copy(J.pos).multiplyScalar(1.25).add(He.set(-46,74,158)),i.lookAt(ie),p.setFromQuaternion(i.quaternion,"YXZ"),D.hidden=!0}D.onclick=be,tt("next").onclick=()=>r(),tt("pause").onclick=()=>o(),tt("seek").onpointerdown=()=>{E=!0,P=m,o(!0)},tt("seek").oninput=J=>a(+J.target.value);let $=()=>{E&&(E=!1,o(P))};window.addEventListener("pointerup",$),window.addEventListener("pointercancel",$);let we=fe(),Re=fe(),He=fe();function Ie(){_=T=-1,b=g=w=0,I=!1,l.clear(),we.setScalar(0),h.firstChild.style.transform=""}function ke(J,Ee=!0){u!==J&&(u=J,Ie(),U(),tt("free").setAttribute("aria-pressed",String(u)),tt("director").setAttribute("aria-pressed",String(!u)),tt("touch").hidden=!t||!u,u&&(p.setFromQuaternion(i.quaternion,"YXZ"),p.z=0,Ee&&q(t?Qe("Drag to look \xB7 Left stick to fly","Dra f\xF6r att titta \xB7 Flyg med v\xE4nster spak"):Qe("Drag to look \xB7 WASD to fly \xB7 Shift to boost","Dra f\xF6r att titta \xB7 Flyg med WASD \xB7 Shift \xF6kar farten"),3100)))}tt("director").onclick=()=>ke(!1),tt("free").onclick=()=>ke(!0),e.addEventListener("pointerdown",J=>{_!==-1||J.button!==0||(_=J.pointerId,e.setPointerCapture(_),y=J.clientX,M=J.clientY)}),e.addEventListener("pointermove",J=>{if(J.pointerId!==_)return;let Ee=J.clientX-y,L=J.clientY-M;if(!u&&Math.hypot(Ee,L)<4)return;u||(ke(!0,!1),_=J.pointerId);let R=J.pointerType==="touch"?.0048:.0034;p.y-=Ee*R,p.x=ut(p.x-L*R,-1.555,1.555),y=J.clientX,M=J.clientY}),e.onlostpointercapture=()=>{_=-1},e.addEventListener("wheel",J=>{J.preventDefault(),ke(!0,!1),we.addScaledVector(i.getWorldDirection(He),-Math.sign(J.deltaY)*55)},{passive:!1}),h.onpointerdown=J=>{T=J.pointerId,h.setPointerCapture(T),re(J)};function re(J){if(J.pointerId!==T)return;let Ee=h.getBoundingClientRect(),L=Ee.width*.34,R=J.clientX-Ee.x-Ee.width*.5,me=J.clientY-Ee.y-Ee.height*.5,Y=Math.hypot(R,me);b=R/Math.max(L,Y),g=me/Math.max(L,Y),I=Y>L*1.52,h.firstChild.style.transform="translate("+b*36+"px,"+g*36+"px)"}h.onpointermove=re,h.onlostpointercapture=()=>{T=-1,b=g=0,I=!1,h.firstChild.style.transform=""};for(let[J,Ee]of[["up",1],["down",-1]])tt(J).onpointerdown=L=>{tt(J).setPointerCapture(L.pointerId),w=Ee},tt(J).onlostpointercapture=()=>{w=0};let ue=["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE"];document.addEventListener("click",J=>{let Ee=J.target.closest("button");J.detail>0&&Ee&&Ee===document.activeElement&&Ee.blur()}),window.addEventListener("keydown",J=>{if(c.open){(J.key==="Escape"||J.code==="Escape")&&(J.preventDefault(),c.close());return}if(!(J.metaKey||J.altKey||J.ctrlKey)&&!(J.code==="Space"&&document.activeElement?.matches("button:focus-visible"))){if(J.code==="Space"&&J.preventDefault(),!J.repeat){if(J.code==="KeyH"&&!document.body.classList.contains("idle")){document.body.classList.add("idle"),f=-1/0;return}U(),J.code==="KeyF"&&ke(!u),J.code==="KeyG"&&be(),J.code==="KeyM"&&G(),J.code==="Space"&&o(),J.code==="KeyN"&&r(),J.code==="Escape"&&ke(!1),J.key==="?"&&c.showModal(),ue.includes(J.code)&&ke(!0,!1)}l.add(J.code)}}),window.addEventListener("keyup",J=>l.delete(J.code)),window.addEventListener("blur",()=>{Ie(),$()});for(let J of["pointermove","pointerdown","wheel","focusin"])window.addEventListener(J,U,{passive:!0});let xe=J=>l.has(J)?1:0,Se=new $n;Se.add(i);let ce;navigator.xr&&isSecureContext&&navigator.xr.isSessionSupported("immersive-vr").then(J=>{tt("xr").hidden=!J}).catch(()=>{}),tt("xr").onclick=async()=>{try{ce=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]}),n.xr.enabled=!0,n.xr.setReferenceSpaceType("local"),n.xr.setFramebufferScaleFactor(.8),Se.position.copy(i.position),Se.rotation.y=p.setFromQuaternion(i.quaternion,"YXZ").y,i.position.setScalar(0),i.quaternion.identity(),Se.updateMatrixWorld(!0),ce.addEventListener("end",()=>{ce=null,n.xr.enabled=!1,Se.position.setScalar(0),Se.rotation.set(0,0,0),Se.updateMatrixWorld(!0),ke(!1),U()},{once:!0}),await n.xr.setSession(ce)}catch(J){ce&&ce.end().catch(()=>{}),q(Qe("VR unavailable","VR \xE4r inte tillg\xE4ngligt")),console.warn(J)}};function de(J,Ee){if(Ee){let L=ce?.inputSources||[];for(let R of L){let me=R.gamepad?.axes;if(!me?.length)continue;let Y=me.at(-2),ge=me.at(-1),k=J*39;R.handedness==="left"?(Re.set(Y,0,ge),Re.length()>.12&&Se.position.addScaledVector(Re.applyQuaternion(i.quaternion).applyQuaternion(Se.quaternion),k)):Math.abs(ge)>.11&&(Se.position.y-=ge*k)}return Se.updateMatrixWorld(!0),!1}return u?(i.quaternion.setFromEuler(p),Re.set(xe("KeyD")-xe("KeyA")+b,0,xe("KeyS")-xe("KeyW")+g),Re.applyQuaternion(i.quaternion),Re.y+=xe("KeyQ")-xe("KeyE")+w,Re.clampLength(0,1).multiplyScalar(I||xe("ShiftLeft")||xe("ShiftRight")?204:49),we.lerp(Re,1-Math.exp(-7*J)),i.position.addScaledVector(we,J).clampLength(0,1650),Me.copy(ie).sub(i.position).applyQuaternion(ze.copy(i.quaternion).invert()),D.hidden=i.position.length()<405&&(i.position.length()<155||Me.z<-.21*Me.length()),D.hidden||(D.firstElementChild.style.transform="rotate("+Math.atan2(Me.x,Me.y)+"rad)"),!1):(D.hidden=!0,!0)}let ze=new at,Ue=-1;function Ve(J,Ee,L){x=J,!Ee&&!c.open&&L-f>6300&&!(u&&t)&&!E&&!document.body.classList.contains("idle")&&!document.querySelector("#hud :focus-visible")&&document.body.classList.add("idle"),E||(tt("seek").value=String(x),tt("seek").style.setProperty("--elapsed",100*x/mn+"%"));let R=x>yo+3.72&&x<168.1;if(R!==z&&(z=R,H.firstElementChild.textContent=R?v.name:"",H.lastElementChild.textContent=R?v.fleets[v.winner].name+Qe(" victorious"," segrar"):"",H.classList.toggle("show",R)),Ue!==Math.floor(x*4)){Ue=Math.floor(x*4),tt("clock").textContent=Math.floor(x/60)+":"+String(Math.floor(x%60)).padStart(2,"0");for(let me of v.fleets){let Y=tt(me.side?"two":"one"),ge=me.ships.reduce((ye,X)=>ye+ +(X.die>x),0)+me.wings.reduce((ye,X)=>ye+ +(X.die>x),0),k=Y.querySelector("b");(+k.textContent!==ge||!k.textContent)&&(k.textContent=String(ge))}}}function ve(J){v=J,x=0,Ue=-1,U(),z=!1,tt("toast").classList.remove("show"),tt("toast").textContent="",H.classList.remove("show"),D.hidden=!0,tt("sector").textContent=v.name,document.title=v.name+" \xB7 Armada";for(let Ee of v.fleets){let L=tt(Ee.side?"two":"one"),R=Ee.family?"M1 1 10 6 19 1 16 11 10 18 4 11 3 7 10 12 16 7 10 9Z":"M10 1 20 16 10 11 0 16Z M6 16 10 14 14 16 10 19Z";L.style.setProperty("--f",Ee.light),L.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="'+R+'"/></svg>'+Ee.name+"<b></b>"}ce||ke(!1)}function Le(J){m=J,U(),xn("pause",m?"play":"pause",m?Qe("Play","Spela"):Qe("Pause","Pausa"))}return{battle:ve,track:de,pause:Le,update:Ve}}function rd(i,e){let t=[],n=new Set,s=new WeakMap;function r(h,p){s.set(h,{dest:p,inputs:0})}function a(h){let p=s.get(h);p&&p.inputs++===0&&(h.connect(p.dest),a(p.dest))}function o(h){let p=s.get(h);p&&--p.inputs===0&&(h.disconnect(),o(p.dest))}function l(h,p,u=1){if(n.size>=e)return;let m=t.pop()??{fader:i.createGain()},x=p?i.createBufferSource():i.createOscillator();p&&(x.buffer=p);let{fader:v}=m;return v.gain.cancelScheduledValues(0),v.gain.value=u,x.connect(v),v.connect(h),a(h),m.src=x,m.fading=!1,n.add(m),x.onended=()=>{x.onended=null,x.disconnect(),v.disconnect(),o(h),m.src=null,n.delete(m),t.push(m)},x}function c(){let h=i.currentTime;for(let p of n)p.fading||(p.fading=!0,p.fader.gain.setTargetAtTime(0,h,.012),p.src.stop(h+.08))}return{route:r,source:l,fade:c,get size(){return n.size}}}var As=(i,e=0)=>Number.isFinite(i)?i:e;function ad(){let i,e,t,n,s,r,a,o=new Map,l,c=!1,h=!1,p=.82,u="",m=0,x=!1,v=fe(),d=fe(),f=fe(),_=fe(),y=fe(),M=fe();function T(re,ue){return r?r.route(re,ue):re.connect(ue),re}let b=(re,ue=1)=>{let xe=i.createGain();return xe.gain.value=ue,T(xe,re)};function g(re,ue,xe,Se=.55){let ce=i.createBiquadFilter();return ce.type=ue,ce.frequency.value=xe,ce.Q.value=Se,T(ce,re)}function w(re,ue){let xe=i.createStereoPanner();return xe.pan.value=ut(As(ue),-1,1),T(xe,re)}function I(re,ue,xe,Se,ce,de){let ze=b(re,0),Ue=ze.gain;return Ue.setValueAtTime(0,ue),Ue.linearRampToValueAtTime(xe,ue+Se),Ue.setValueAtTime(xe,ue+Se+ce),Ue.exponentialRampToValueAtTime(1e-5,ue+Se+ce+de),ze}let E=[];function P(re,ue,xe,Se){let ce=i.sampleRate,de=_t(re),ze=Math.round(xe*ce),Ue=i.createBuffer(1,ze,ce),Ve=Ue.getChannelData(0),ve=0,Le=0,J=0,Ee=0,L=.1,R=0,me=0;for(let Y=0;Y<ze;Y++){let ge=Y/ce,k=2*de()-1;ve+=.009*(k-ve),Le+=.061*(k-Le),J+=.27*(k-J),R+=.0013*(k-R),me+=.004*(ve-me),Ee+=Math.PI*2*ue*(.79+.76*Math.exp(-32*ge)+.21*Math.exp(-4*ge)+.74*R)/ce;let ye=Math.tanh((3.41*Le+J+k*.43)*Math.exp(-ge*36)),X=(Math.sin(Ee)+.32*Math.sin(Ee*1.83+.8)+3.6*ve)*Math.exp(-ge*(4.7+Se)),se=Math.tanh(12*me+4.5*ve+Le*.48)*Math.exp(-ge*3.86/xe),C=(J-Le)*(.19+.81*Math.sin(ge*84)**8)*Math.exp(-ge*3.6);Ve[Y]=(ye*.46+X*.74+se*.85+C*Se*.24)*Math.min(1,ge*640)*(1-Y/ze),L=Math.max(L,Math.abs(Ve[Y]))}for(let Y=0;Y<ze;Y++)Ve[Y]/=L;return Ue}function O(re,ue,xe,Se,ce=1){if(!Number.isFinite(ue)||!Number.isFinite(Se))return;let de=r.source(re,E[xe],Se);de&&(de.playbackRate.value=ut(As(ce,1),.64,1.56),de.start(ue))}function z(re,ue,xe,Se=0){let ce=r.source(re,n);ce&&(ce.loop=!0,ce.start(ue,As(Se)%4,xe))}function U(){i=new AudioContext({latencyHint:"interactive"});let re=i.sampleRate,ue=_t("armada/reverb");n=i.createBuffer(1,4*re,re);let xe=n.getChannelData(0);for(let Ee=0;Ee<xe.length;Ee++)xe[Ee]=ue()*2-1;E.push(P("implosion",43,4.7,.6),P("cannon",63,1.39,3.8),P("impact",54,2.38,1.7),P("flak",87,.68,5.1));let Se=i.createBuffer(2,Math.floor(re*2.7),re);for(let Ee=0;Ee<2;Ee++){let L=Se.getChannelData(Ee);for(let R=0;R<L.length;R++)L[R]=(2*ue()-1)*(1-R/L.length)**3.6*Math.min(1,R/1040)}e=i.createGain(),e.gain.value=0,e.connect(i.destination);let ce=i.createWaveShaper(),de=new Float32Array(4097);for(let Ee=0;Ee<de.length;Ee++)de[Ee]=.92*Math.tanh((Ee/2048-1)*1.71);ce.curve=de,ce.oversample="2x",ce.connect(e);let ze=g(ce,"lowshelf",111,.7);ze.gain.value=3.4;let Ue=g(ze,"peaking",196,.86);Ue.gain.value=2.2;let Ve=g(Ue,"highpass",24,.66),ve=i.createDynamicsCompressor();ve.threshold.value=-14,ve.knee.value=10,ve.ratio.value=4.2,ve.attack.value=.008,ve.release.value=.24,ve.connect(Ve);let Le=i.createConvolver();Le.buffer=Se,Le.connect(b(ve,.29));let J=b(ve);J.connect(Le),t=b(J),l=b(J),r=rd(i,96),i.addEventListener("statechange",Re)}function q(){r.fade(),o.clear(),u="",m=0}function ee(re,ue,xe=re.pos){_.subVectors(xe,ue.position);let Se=Math.max(1,_.length());if(!Number.isFinite(Se))return{gain:0,pan:0,doppler:1,dist:1e3};_.divideScalar(Se);let ce=As(y.subVectors(re.vel,d).dot(_)),de=ut(125/Math.max(1,125+ce),.63,1.64);return{gain:1/(1+(Se/147)**1.64),pan:ut(As(_.dot(f)),-1,1)*.94,doppler:de,dist:Se}}function G(re,ue,xe,Se){let ce=r.source(re);if(ce)return ce.frequency.setValueAtTime(xe,ue),ce.start(ue),ce.stop(ue+Se),ce.frequency}function F(re,ue,xe,Se,ce){let de=re.source.die,ze=re.t+.72;if(Se<de||xe>=ze)return 1;let Ue=ee(re.source,ue,re.p),Ve=.36+.91*Ue.gain;if(Se<ze){let J=o.get(re);if(!J){let R=w(l,Ue.pan),me=b(R,0),Y=g(me,"bandpass",160,2.4);z(b(Y,2.7),ce,4.4,1.3),J={stereo:R,amp:me,air:Y,lo:G(b(me,.21),ce,62,4.4),hi:G(b(me,.11),ce,428,4.4)},o.set(re,J)}let Ee=(Se-de)/(ze-de),L=Ee*Ee;return J.stereo.pan.setTargetAtTime(Ue.pan*(1-.78*Ee),ce,.04),J.air.frequency.setTargetAtTime(165+1650*L,ce,.024),J.lo?.setTargetAtTime(62+204*L,ce,.025),J.hi?.setTargetAtTime(428-162*L,ce,.025),J.amp.gain.setTargetAtTime(Ve*(.11+1.23*L)*(1-dt(Ee,.89,.966)),ce,.016),1-.97*dt(Ee,.05,.79)}o.get(re)?.amp.gain.setTargetAtTime(0,ce,.009),o.delete(re);let ve=w(l,Ue.pan*.52);for(let[J,Ee,L,R,me]of[[0,168,38,1.38,2.95],[.012,311,79,.62,1.86],[.019,446,119,.34,1.21]]){let Y=ce+J,ge=G(I(ve,Y,Ve*R,.009,.061,me),Y,Ee,me+.1);ge?.exponentialRampToValueAtTime(L,Y+.19),ge?.exponentialRampToValueAtTime(L*.79,Y+me)}O(ve,ce,0,Ve*1.12,.69);let Le=g(I(ve,ce,Ve*3.7,.006,.02,1.7),"lowpass",880,1.45);Le.frequency.setValueAtTime(880,ce),Le.frequency.exponentialRampToValueAtTime(84,ce+.29),z(Le,ce,1.8);for(let J of[-1,1]){let Ee=ce+.46+J*.139,L=w(l,J*.73);O(g(L,"lowpass",247),Ee,2,Ve*.57,.76+J*.08),z(g(I(L,Ee,Ve*1.59,.18,.08,3.54),"bandpass",94+J*22,1.74),Ee,3.9)}return .03}function D(re,ue,xe,Se){O(re,ue,0,xe*1.72,.79+.09*Se),O(re,ue+.046,2,xe*.94,1.02+.18*Se);let ce=g(I(re,ue,xe*4.25,.004,.046,1.28),"lowpass",385,1.31);ce.frequency.exponentialRampToValueAtTime(82,ue+.66),z(ce,ue,1.51,Se*2.7),z(g(I(re,ue+.036,xe*3.1,.12,.19,2.4),"bandpass",153,.89),ue+.036,2.89,2.79);for(let de of[-1,1]){let ze=w(re,de*.77),Ue=de<0?.075:.136,Ve=g(I(ze,ue+Ue,xe*2.1,.014,.09,1.06),"bandpass",560+de*182,1.1);z(Ve,ue+Ue,1.24,2.3+de*.42),z(g(I(ze,ue+Ue+.083,xe*4.2,.26,.28,4.24),"lowpass",83+de*13,1.14),ue+Ue+.083,4.86,1.1+de*.51)}}function H(re,ue,xe,Se){let ce=ee(re,ue),de=w(t,ce.pan*.82),ze=re.rank===4,Ue=(.28+.86*ce.gain)*(ze?1:re.rank===3?.48:.12);if(Se){let Ve=g(I(de,xe,Ue*1.6,.64,0,.25),"bandpass",78,1.6);Ve.frequency.setValueAtTime(78,xe),Ve.frequency.exponentialRampToValueAtTime(1540,xe+.65),z(Ve,xe,.92,re.id*.37),z(g(I(de,xe,Ue*4.8,.58,.04,.32),"lowpass",118,1.5),xe,.97,2.6)}else{let Ve=g(I(de,xe,Ue*4.2,.009,.03,2.62),"lowpass",2200,1.25);Ve.frequency.setValueAtTime(2200,xe),Ve.frequency.exponentialRampToValueAtTime(55,xe+1.34),z(Ve,xe,2.78,.41*re.id),z(g(I(de,xe,Ue*.34,.002,0,.29),"highpass",640),xe,.33),O(de,xe,0,Ue*1.54,re.rank===4?.91:1.16),ze&&D(de,xe,Ue*1.12,re.f.side),ze&&z(g(I(de,xe+.12,Ue*3.1,.19,.04,3.8),"lowpass",112),xe+.12,4.14)}}function ie(re,ue,xe){let Se=ee(re,ue),ce=(.17+re.rank*.21)*(.24+.88*Se.gain),de=xe+Math.min(.22,Se.dist*53e-5),ze=w(t,Se.pan),Ue=.63+re.rank*.76;if(re.rank>=2&&D(ze,de,ce*(re.rank===4?1.86:1.04),Math.abs(Math.sin(re.id))),re.rank>=2){let ve=w(t,Se.pan*.84),Le=g(I(ve,de,ce*1.53,.002,.048,.5),"bandpass",1180,.73);z(Le,de,.58,re.id*.37);for(let J of re.breakup.parts)J.impulse&&(O(ve,de+J.start,3,ce*.3,1+J.spin*.57),O(ve,de+J.after,2,ce*Math.min(.67,J.impulse*5),.67+J.spin*.46))}if(re.rank===4){let ve=w(l,Se.pan*.45);D(ve,de+1.12,1.09,.21);for(let Le=0;Le<9;Le++)O(ve,de+1.55+Le*.193,2,(1-Le/10)*.8,.72+.42*Math.abs(Math.sin(Le)))}let Ve=g(I(ze,de,ce*3.15,.007,.035,Ue),"lowpass",1700*Se.doppler,1.1);if(Ve.frequency.setValueAtTime(1700*Se.doppler,de),Ve.frequency.exponentialRampToValueAtTime(88,de+Ue*.6),z(Ve,de,Ue+.1,re.id*.17),z(g(I(ze,de,ce*4.2,.05,.06,Ue*1.62),"lowpass",103),de,Ue*1.82,.9),O(ze,de,re.rank>=2?0:2,ce*1.84,(1.13-re.rank*.053)*Se.doppler),re.failure==="magazine")for(let[ve,Le]of[.23,.47,.86,1.14].entries())O(ze,de+Le,1,ce*(1.26-ve*.16),.84+ve*.11);if(re.failure==="drive"&&z(g(I(ze,de,ce*2.7,.05,.44,2.37),"lowpass",570),de,3.1,2.4),re.rank>=2)for(let ve=0;ve<re.rank*2;ve++){let Le=de+.13+ve*.18+.075*Math.sin(ve+re.id),J=g(I(ze,Le,ce*(1.1-ve*.086),.006,.032,.87),"lowpass",300+750*Math.abs(Math.sin(re.id+ve)));z(J,Le,1.02,ve*.39)}}function Me(re,ue,xe,Se){if(!re.kill&&r.size>=64)return;let ce=ee(Se?re.target:re.gun,ue),de=w(t,ce.pan),ze=xe+Math.min(.24,ce.dist*44e-5),Ue=(.087+.91*ce.gain)*(re.broadside?.89:re.kind==="bolt"?.48:.98),Ve=re.kind==="rail"||re.kind==="missile",ve=g(de,"lowpass",Math.max(360,5800/(1+ce.dist*.018)),.71);if(Se){if(O(ve,ze,Ve?2:3,Ue*(Ve?1.09:.48),ce.doppler),re.kind==="flak")for(let Le=1;Le<=6;Le++)O(ve,ze+Le*.047,3,Ue*.29,.86+Le*.089)}else if(re.kind==="missile"||re.kind==="gravity")z(g(I(ve,ze,Ue*1.39,.05,.21,1.2),"lowpass",690,1.2),ze,1.53),O(ve,ze,1,Ue*.59,.87);else if(re.kind==="lance"||re.kind==="ion"){let Le=re.kind==="lance"?.62:.19;z(g(I(ve,ze,Ue*1.27,.022,Le,.54),"bandpass",291,1.26),ze,Le+.63),z(g(I(ve,ze,Ue*2.73,.014,Le,.72),"lowpass",139,1.45),ze,Le+.8),O(ve,ze,1,Ue*.84,.84)}else{let Le=re.kind==="bolt";if(O(ve,ze,Le?3:1,Ue*(Le?.32:Ve?1.36:.82),ce.doppler),re.kind==="rail"||re.broadside){let J=g(I(ve,ze,Ue*2.74,.005,.033,1.26),"lowpass",352,1.53);J.frequency.exponentialRampToValueAtTime(73,ze+.71),z(J,ze,1.43,re.gun.id*.16),O(ve,ze+.033,2,Ue*.78,.81)}!Le&&!Ve&&O(ve,ze+.083,1,Ue*.36,ce.doppler*1.16)}}let be,$=0,we;function Re(){if(!c||h||i.state==="running"||i.state==="closed"||be||performance.now()<$)return;let re=be=i.resume();re.catch(()=>{be===re&&($=performance.now()+1e3)}).finally(()=>{be===re&&(be=null)})}function He(re){h=re,c&&(re?(be=null,$=0,i.suspend()):Re())}function Ie(re,ue,xe,Se,ce){if(!c||h||!i||!Number.isFinite(re)||!Number.isFinite(ue))return;if(i.state!=="running"){Re();return}let de=i.currentTime;x&&(q(),x=!1);let ze=s.kills.at(-1).die,Ue=ze-ue,Ve=Ue>0&&Ue<.58?.034:1;u!==ce||!(Se>0)?d.setScalar(0):d.subVectors(xe.position,v).multiplyScalar(1/Se).clampLength(0,75),v.copy(xe.position),u=ce,f.set(1,0,0).applyQuaternion(xe.quaternion);for(let ve of s.ships)ve.arrive-.67>re&&ve.arrive-.67<=ue&&(ve.rank>=3||ve.id%4===0)&&H(ve,xe,de,!0),ve.arrive>re&&ve.arrive<=ue&&H(ve,xe,de,!1),ve.depart-.67>re&&ve.depart-.67<=ue&&H(ve,xe,de,!0),ve.depart>re&&ve.depart<=ue&&H(ve,xe,de,!1),ve.die>re&&ve.die<=ue&&!ve.breakup.core&&ie(ve,xe,de);for(let ve of s.collisions){if(ve.t<=re||ve.t>ue)continue;let Le=ee(ve.u,xe),J=w(t,Le.pan),Ee=.16+.96*Le.gain;O(J,de,2,Ee,.78);for(let L=0;L<5;L++)O(J,de+.03+L*.047,3,Ee*(.45-L*.07),.84+L*.12);z(g(I(J,de,Ee*1.28,.018,.04,1.37),"bandpass",762,.74),de,1.52,ve.u.id*.1)}for(let ve of s.wells){let Le=ve.source.breach;if(Le?.sites&&ue>ve.t+(ve.weapon?3.09:.72)&&re<Le.time+8)for(let J of Le.sites){let Ee=Le.time+J.delay;if(Ee<=re||Ee>ue||J.seed%3!==1)continue;let L=Le.bow&&J.point.x>Le.center.x?Le.bow:ve.source;M.copy(J.point);let R=ve.weapon?null:ve.source.breakup.cells[J.zone];if(R?.dead)continue;R&&M.applyQuaternion(R.q).add(R.offset),M.multiplyScalar(L.length).applyQuaternion(L.rot).add(L.pos);let me=ee(ve.source,xe,M);O(w(l,me.pan),de,3,(.12+.55*me.gain)*J.size,.77+J.size*.63)}if(!ve.weapon)Ve=Math.min(Ve,F(ve,xe,re,ue,de)),ue>=ve.t+.72&&(Ve=Math.min(Ve,.03+.97*dt(ue-ve.t,.91,2.55)));else if(ve.t>=re&&ve.t<ue){let J=ee(ve.source,xe),Ee=w(t,J.pan),L=.42+J.gain;z(g(I(Ee,de,L*3.5,2.83,.045,.36),"lowpass",118,1.56),de,3.43,2.1),D(Ee,de+3.09,L*1.04,.17)}}Ve!==we&&(t.gain.setTargetAtTime(Ve,de,Ve<1?.06:.012),we=Ve);for(let ve=Ms(s.events,re-5);ve<s.events.length&&s.events[ve].t<ue;ve++){let Le=s.events[ve];Le.blocked||(Le.t>=re&&(de>m+.071||Le.kill)&&(Me(Le,xe,de,!1),m=de),Le.end>re&&Le.end<=ue&&!Le.kill&&Me(Le,xe,de,!0))}for(let ve of s.fighters)ve.die>re&&ve.die<=ue&&ve.pos.distanceToSquared(xe.position)<3900&&ie(ve,xe,de)}async function ke(){return i||U(),c=!c,c&&(x=!0,await i.resume(),h&&await i.suspend()),e.gain.setTargetAtTime(c?p:0,i.currentTime,.029),c||setTimeout(()=>{c||i.suspend()},240),c}return{toggle:ke,update:Ie,pause:He,seek(){x=!0},battle(re){s=re,x=!0},volume(re){p=ut(As(re,p),0,1),c&&e&&e.gain.setTargetAtTime(p,i.currentTime,.04)},status(){return c?i.state:"off"},record(){return a||(a=i.createMediaStreamDestination(),e.connect(a)),a.stream}}}var Ci=i=>document.getElementById(i),yr=new URLSearchParams(location.search),od=matchMedia("(pointer:coarse)").matches,Mr=od||innerWidth<700,Sr=Ci("space");function Co(i){Ci("splash").hidden=!0,Ci("hud").hidden=!0,Ci("error").hidden=!1,Ci("error").textContent=i}async function Vx(){let i=Sr.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!i){Co("Armada needs WebGL 2. Enable hardware acceleration or try a different browser.");return}let e=new uo({canvas:Sr,context:i,alpha:!1});e.info.autoReset=!1,e.debug.onShaderError=(be,$,we,Re)=>{let He=[be.getProgramInfoLog($),be.getShaderInfoLog(we),be.getShaderInfoLog(Re)].join(" ");console.error(He),Co("Unable to render the scene. "+He)};let t=new Ws,n=new Kt(49,innerWidth/innerHeight,.16,9e3),s=ed(e),r=Pu(),a=ad(),o=sd({eye:n,canvas:Sr,touch:od,renderer:e,audio:a,next:q,seek:U,toggle:z}),l,c,h,p,u,m=0,x=1,v=0,d=!1,f=!0,_,y=0,M=0,T=0,b=0,g=0,w,I=4,E=yr.has("test"),P={};function O(){let be=Math.min(devicePixelRatio,Mr?1.5:1.55,Math.sqrt((Mr?122e4:374e4)/(innerWidth*innerHeight)));n.aspect=innerWidth/innerHeight,n.updateProjectionMatrix(),w=Math.max(2,Math.round(innerHeight*be*x)),e.xr.isPresenting||s.resize(Math.max(2,Math.round(innerWidth*be*x)),w,!Mr&&x>.9)}function z(be=!d){d=be,o.pause(d),a.pause(d),m=0}function U(be){v=ut(be,0,mn-.01),a.seek(v)}function q(be=tc()){let $=new URL(location.href);$.searchParams.set("seed",be),history.replaceState(null,"",$),c?.dispose(),h?.dispose(),p?.dispose(),l=Eu(be),c=Lu(t,e,l,r,Mr),h=Ku(t,l,e,r),p=ju(t,l,r),u=nd(l),v=0,a.battle(l),o.battle(l),m=0,I=4,M=y=0,z(!1)}let ee=[],G=[],F=[],D=new Yt,H=yr.has("bench")&&i.getExtension("EXT_disjoint_timer_query_webgl2");function ie(be){if(!(E||document.hidden||be<=0||e.xr.isPresenting)){if(I>0){I--;return}if(M+=Math.min(.55,be),y++,M>=1.55){T=y/M,y=M=0,b=T<53?b+1:0,g=T>55?g+1:0;let $=x;(b>=2||T<22)&&($=Math.max(.5,x*(T<35?.73:.88))),g>=6&&($=Math.min(1,x+.056)),$!==x&&(x=$,O(),b=g=0)}}}function Me(be){let $=e.xr.isPresenting,we=m?Math.max(0,(be-m)/1e3):0;m=be;let Re=Math.min(.25,we);ie(we);let He=v;d||(v+=Re*u.speed(v)),v>=mn&&q(),Ru(l,v),Yu(l,v),_=o.track(Re,$)?u.update(n,v):$?"xr":"free",$||n.updateWorldMatrix(!0,!1);let Ie=x<.83||Mr||$;e.info.reset(),c.update(v,$),$&&(n.getWorldPosition(D.position),n.getWorldQuaternion(D.quaternion));let ke=$?D:n,re=p.update(v,ke,w,Ie,$);if(h.update(v,$,re,ke,w,Ie),d||a.update(He,v,ke,Re,_),H&&F.length<20){let ue=i.createQuery();i.beginQuery(H.TIME_ELAPSED_EXT,ue),F.push(ue)}if($?e.render(t,n):s.render(t,n,l.sun,1-dt(v,mn-2.2,mn),l.wells.find(ue=>v>=ue.t&&v<ue.t+vr),re,v,p.shockwave),H)for(i.getQuery(H.TIME_ELAPSED_EXT,i.CURRENT_QUERY)&&i.endQuery(H.TIME_ELAPSED_EXT);F.length&&i.getQueryParameter(F[0],i.QUERY_RESULT_AVAILABLE);){let ue=F.shift();!i.getParameter(H.GPU_DISJOINT_EXT)&&G.length<36e3&&G.push(i.getQueryParameter(ue,i.QUERY_RESULT)/1e6),i.deleteQuery(ue)}o.update(v,d,be),f&&(Ci("splash").style.opacity=0,setTimeout(()=>Ci("splash").hidden=!0,550),f=!1),Object.assign(P,{t:v,mode:_,paused:d,scale:x,average:T,seed:l.seed,draws:e.info.render.calls,triangles:e.info.render.triangles,hdr:s.hdr,flashes:re[0].power+re[1].power,audio:a.status(),camera:ke.position.toArray()}),yr.has("bench")&&we>0&&ee.length<36e3&&ee.push(we*1e3)}window.addEventListener("resize",O),document.addEventListener("visibilitychange",()=>{m=0,a.pause(document.hidden||d)}),Sr.addEventListener("webglcontextlost",be=>{be.preventDefault(),Co("Graphics context lost. Reconnecting\u2026")}),Sr.addEventListener("webglcontextrestored",()=>location.reload()),e.xr.addEventListener("sessionend",O),O(),q(yr.get("seed")?.slice(0,64)||tc()),(E||yr.has("bench"))&&(window.armada={stats:P,metrics:ee,gpu:G,frame(be){E&&(U(be),m=0,Me(performance.now()))},next:q,get world(){return l},eye:n,renderer:e,audio:a,ui:o}),E?(Me(0),Ci("splash").hidden=!0):e.setAnimationLoop(Me)}Vx().catch(i=>{console.error(i),Co(String(i))});
