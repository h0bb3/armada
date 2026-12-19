/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ih=0,cl=1,sh=2;var sr=1,rh=2,xs=3,Ri=0,Gt=1,Jt=2,Vi=0,Ii=1,Gi=2,hl=3,ul=4,oh=5;var Hi=100,ah=101,lh=102,ch=103,hh=104,uh=200,dh=201,fh=202,ph=203,dl=204,fl=205,mh=206,gh=207,xh=208,_h=209,vh=210,yh=211,Mh=212,Sh=213,bh=214,eo=0,to=1,no=2,cs=3,io=4,so=5,ro=6,oo=7,pl=0,wh=1,Th=2,Gn=0,ml=1,gl=2,xl=3,_l=4,vl=5,yl=6,Ml=7;var Sl=300,Wi=301,_s=302,Ro=303,Io=304,ii=1e3,zn=1001,ao=1002,Rt=1003,Ah=1004;var rr=1005;var Dt=1006,Po=1007;var pn=1008;var jt=1009,bl=1010,wl=1011,vs=1012,Lo=1013,en=1014,on=1015,mn=1016,Do=1017,No=1018,Xi=1020,Tl=35902,Al=35899,El=1021,Cl=1022,gn=1023,si=1026,ci=1027,Uo=1028,Fo=1029,Hn=1030,Oo=1031;var Bo=1033,or=33776,ar=33777,lr=33778,cr=33779,zo=35840,ko=35841,Vo=35842,Go=35843,Ho=36196,Wo=37492,Xo=37496,qo=37488,Yo=37489,hr=37490,Zo=37491,Jo=37808,Ko=37809,$o=37810,Qo=37811,jo=37812,ea=37813,ta=37814,na=37815,ia=37816,sa=37817,ra=37818,oa=37819,aa=37820,la=37821,ca=36492,ha=36494,ua=36495,da=36283,fa=36284,ur=36285,pa=36286;var Gs=2300,lo=2301,Qr=2302,il=2303,sl=2400,rl=2401,ol=2402;var Eh=3200;var Rl=0,Ch=1,hi="",hn="srgb",Hs="srgb-linear",Ws="linear",xt="srgb";var jr=7680;var Rh=519,Ih=512,Ph=513,Lh=514,Il=515,Dh=516,Nh=517,Pl=518,Ll=519,Uh=35044,qi=35048;var Dl="300 es",Sn=2e3,Xs=2001;function Fd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Od(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fh(){let i=qs("canvas");return i.style.display="block",i}var Dc={},hs=null;function Nl(...i){let e="THREE."+i.shift();hs?hs("log",e,...i):console.log(e,...i)}function Oh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=Oh(i);let e="THREE."+i.shift();if(hs)hs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=Oh(i);let e="THREE."+i.shift();if(hs)hs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function zs(...i){let e=i.join(" ");e in Dc||(Dc[e]=!0,Ke(...i))}function Bh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zh={[eo]:eo,[no]:ro,[io]:io,[cs]:so,[to]:to,[ro]:no,[oo]:oo,[so]:cs},kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nc=1234567,ks=Math.PI/180,us=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function Ul(i,e){return(i%e+e)%e}function Bd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function zd(i,e,t){return i!==e?(t-i)/(e-i):0}function Vs(i,e,t){return(1-t)*i+t*e}function kd(i,e,t,n){return Vs(i,e,1-Math.exp(-t*n))}function Vd(i,e=1){return e-Math.abs(Ul(i,e*2)-e)}function Gd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xd(i,e){return i+Math.random()*(e-i)}function qd(i){return i*(.5-Math.random())}function Yd(i){i!==void 0&&(Nc=i);let e=Nc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zd(i){return i*ks}function Jd(i){return i*us}function Kd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function $d(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qd(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*f,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*h,a*l);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ol(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kh(i,e){if(e.constructor===Float32Array)return i;let t=Ol(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Vh(i,e){if(e.constructor===Float32Array)return i;let t=Ol(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ui={DEG2RAD:ks,RAD2DEG:us,generateUUID:ys,clamp:dt,euclideanModulo:Ul,mapLinear:Bd,inverseLerp:zd,lerp:Vs,damp:kd,pingpong:Vd,smoothstep:Gd,smootherstep:Hd,randInt:Wd,randFloat:Xd,randFloatSpread:qd,seededRandom:Yd,degToRad:Zd,radToDeg:Jd,isPowerOfTwo:Kd,ceilPowerOfTwo:$d,floorPowerOfTwo:Fl,setQuaternionFromProperEuler:Qd,normalize:Vh,denormalize:kh},at=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(f!==v||c!==u||l!==p||h!==g){let m=c*u+l*p+h*g+f*v;m<0&&(u=-u,p=-p,g=-g,v=-v,m=-m);let d=1-a;if(m<.9995){let x=Math.acos(m),S=Math.sin(x);d=Math.sin(d*x)/S,a=Math.sin(a*x)/S,c=c*d+u*a,l=l*d+p*a,h=h*d+g*a,f=f*d+v*a}else{c=c*d+u*a,l=l*d+p*a,h=h*d+g*a,f=f*d+v*a;let x=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=x,l*=x,h*=x,f*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*f+c*p-l*u,e[t+1]=c*g+h*u+l*f-a*p,e[t+2]=l*g+h*p+a*u-c*f,e[t+3]=h*g-a*f-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"YZX":this._x=u*h*f+l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f-u*p*g;break;case"XZY":this._x=u*h*f-l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f+u*p*g;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ae=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ba.copy(this).projectOnVector(e),this.sub(Ba)}reflect(e){return this.sub(Ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ba=new ae,Uc=new et,Qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],v=s[0],m=s[3],d=s[6],x=s[1],S=s[4],b=s[7],A=s[2],T=s[5],_=s[8];return r[0]=o*v+a*x+c*A,r[3]=o*m+a*S+c*T,r[6]=o*d+a*b+c*_,r[1]=l*v+h*x+f*A,r[4]=l*m+h*S+f*T,r[7]=l*d+h*b+f*_,r[2]=u*v+p*x+g*A,r[5]=u*m+p*S+g*T,r[8]=u*d+p*b+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,u=a*c-h*r,p=l*r-o*c,g=t*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(s*l-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=u*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return zs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(za.makeScale(e,t)),this}rotate(e){return zs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(za.makeRotation(-e)),this}translate(e,t){return zs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},za=new Qe,Fc=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oc=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jd(){let i={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?Ws:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hs]:{primaries:e,whitePoint:n,transfer:Ws,toXYZ:Fc,fromXYZ:Oc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Fc,fromXYZ:Oc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var ut=jd();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zi,co=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zi===void 0&&(Zi=qs("canvas")),Zi.width=e.width,Zi.height=e.height;let s=Zi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ni(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ef=0,ds=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ka(s[o].image)):r.push(ka(s[o]))}else r=ka(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?co.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var tf=0,Va=new ae,sn=class i extends kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zn,s=zn,r=Dt,o=pn,a=gn,c=jt,l=i.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=ys(),this.name="",this.source=new ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Va).x}get height(){return this.source.getSize(Va).y}get depth(){return this.source.getSize(Va).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ii:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ii:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Sl;sn.DEFAULT_ANISOTROPY=1;var wt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],g=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,b=(p+1)/2,A=(d+1)/2,T=(h+u)/4,_=(f+v)/4,w=(g+m)/4;return S>b&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=_/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=w/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(f-v)/x,this.z=(u-h)/x,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ho=class extends kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ds(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nt=class extends ho{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ys=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var uo=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ft=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,h,f,u,p,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,f,u,p,g,v,m)}set(e,t,n,s,r,o,a,c,l,h,f,u,p,g,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ji.setFromMatrixColumn(e,0).length(),r=1/Ji.setFromMatrixColumn(e,1).length(),o=1/Ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,p=o*f,g=a*h,v=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=p+g*l,t[5]=u-v*l,t[9]=-a*c,t[2]=v-u*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,p=c*f,g=l*h,v=l*f;t[0]=u+v*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=v+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,p=c*f,g=l*h,v=l*f;t[0]=u-v*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,p=o*f,g=a*h,v=a*f;t[0]=c*h,t[4]=g*l-p,t[8]=u*l+v,t[1]=c*f,t[5]=v*l+u,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-u*f,t[8]=g*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*f+g,t[10]=u-v*f}else if(e.order==="XZY"){let u=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+v,t[5]=o*h,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nf,e,sf)}lookAt(e,t,n){let s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),vi.crossVectors(n,ln),vi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),vi.crossVectors(n,ln)),vi.normalize(),Pr.crossVectors(ln,vi),s[0]=vi.x,s[4]=Pr.x,s[8]=ln.x,s[1]=vi.y,s[5]=Pr.y,s[9]=ln.y,s[2]=vi.z,s[6]=Pr.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],x=n[3],S=n[7],b=n[11],A=n[15],T=s[0],_=s[4],w=s[8],F=s[12],I=s[1],U=s[5],Y=s[9],Q=s[13],D=s[2],z=s[6],J=s[10],Z=s[14],pe=s[3],G=s[7],O=s[11],ee=s[15];return r[0]=o*T+a*I+c*D+l*pe,r[4]=o*_+a*U+c*z+l*G,r[8]=o*w+a*Y+c*J+l*O,r[12]=o*F+a*Q+c*Z+l*ee,r[1]=h*T+f*I+u*D+p*pe,r[5]=h*_+f*U+u*z+p*G,r[9]=h*w+f*Y+u*J+p*O,r[13]=h*F+f*Q+u*Z+p*ee,r[2]=g*T+v*I+m*D+d*pe,r[6]=g*_+v*U+m*z+d*G,r[10]=g*w+v*Y+m*J+d*O,r[14]=g*F+v*Q+m*Z+d*ee,r[3]=x*T+S*I+b*D+A*pe,r[7]=x*_+S*U+b*z+A*G,r[11]=x*w+S*Y+b*J+A*O,r[15]=x*F+S*Q+b*Z+A*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],p=e[14],g=e[3],v=e[7],m=e[11],d=e[15],x=c*p-l*u,S=a*p-l*f,b=a*u-c*f,A=o*p-l*h,T=o*u-c*h,_=o*f-a*h;return t*(v*x-m*S+d*b)-n*(g*x-m*A+d*T)+s*(g*S-v*A+d*_)-r*(g*b-v*T+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],p=e[11],g=e[12],v=e[13],m=e[14],d=e[15],x=t*a-n*o,S=t*c-s*o,b=t*l-r*o,A=n*c-s*a,T=n*l-r*a,_=s*l-r*c,w=h*v-f*g,F=h*m-u*g,I=h*d-p*g,U=f*m-u*v,Y=f*d-p*v,Q=u*d-p*m,D=x*Q-S*Y+b*U+A*I-T*F+_*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/D;return e[0]=(a*Q-c*Y+l*U)*z,e[1]=(s*Y-n*Q-r*U)*z,e[2]=(v*_-m*T+d*A)*z,e[3]=(u*T-f*_-p*A)*z,e[4]=(c*I-o*Q-l*F)*z,e[5]=(t*Q-s*I+r*F)*z,e[6]=(m*b-g*_-d*S)*z,e[7]=(h*_-u*b+p*S)*z,e[8]=(o*Y-a*I+l*w)*z,e[9]=(n*I-t*Y-r*w)*z,e[10]=(g*T-v*b+d*x)*z,e[11]=(f*b-h*T-p*x)*z,e[12]=(a*F-o*U-c*w)*z,e[13]=(t*U-n*F+s*w)*z,e[14]=(v*S-g*A-m*x)*z,e[15]=(h*A-f*S+u*x)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,u=r*l,p=r*h,g=r*f,v=o*h,m=o*f,d=a*f,x=c*l,S=c*h,b=c*f,A=n.x,T=n.y,_=n.z;return s[0]=(1-(v+d))*A,s[1]=(p+b)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(p-b)*T,s[5]=(1-(u+d))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(g+S)*_,s[9]=(m-x)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ji.set(s[0],s[1],s[2]).length(),a=Ji.set(s[4],s[5],s[6]).length(),c=Ji.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Cn.copy(this);let l=1/o,h=1/a,f=1/c;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=f,Cn.elements[9]*=f,Cn.elements[10]*=f,t.setFromRotationMatrix(Cn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Sn,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===Sn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Xs)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Sn,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===Sn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Xs)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ji=new ae,Cn=new ft,nf=new ae(0,0,0),sf=new ae(1,1,1),vi=new ae,Pr=new ae,ln=new ae,Bc=new ft,zc=new et,bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zc.setFromEuler(this),this.setFromQuaternion(zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rf=0,kc=new ae,Ki=new et,Kn=new ft,Lr=new ae,Ds=new ae,of=new ae,af=new et,Vc=new ae(1,0,0),Gc=new ae(0,1,0),Hc=new ae(0,0,1),Wc={type:"added"},lf={type:"removed"},$i={type:"childadded",child:null},Ga={type:"childremoved",child:null},Zt=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ae,t=new bn,n=new et,s=new ae(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new Qe}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.premultiply(Ki),this}rotateX(e){return this.rotateOnAxis(Vc,e)}rotateY(e){return this.rotateOnAxis(Gc,e)}rotateZ(e){return this.rotateOnAxis(Hc,e)}translateOnAxis(e,t){return kc.copy(e).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vc,e)}translateY(e){return this.translateOnAxis(Gc,e)}translateZ(e){return this.translateOnAxis(Hc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lr.copy(e):Lr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Ds,Lr,this.up):Kn.lookAt(Lr,Ds,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(Kn),this.quaternion.premultiply(Ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wc),$i.child=e,this.dispatchEvent($i),$i.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lf),Ga.child=e,this.dispatchEvent(Ga),Ga.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wc),$i.child=e,this.dispatchEvent($i),$i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,e,of),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,af,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zt.DEFAULT_UP=new ae(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},cf={type:"move"},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ae,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ae),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ae,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ae,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function Ha(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=Ul(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ha(o,r,e+1/3),this.g=Ha(o,r,e),this.b=Ha(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=Gh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return ut.workingToColorSpace(Yt.copy(this),e),Math.round(dt(Yt.r*255,0,255))*65536+Math.round(dt(Yt.g*255,0,255))*256+Math.round(dt(Yt.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,s=Yt.g,r=Yt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=hn){ut.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,s=Yt.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(Dr);let n=Vs(yi.h,Dr.h,t),s=Vs(yi.s,Dr.s,t),r=Vs(yi.l,Dr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Ze;Ze.NAMES=Gh;var Js=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new ae,$n=new ae,Wa=new ae,Qn=new ae,Qi=new ae,ji=new ae,Xc=new ae,Xa=new ae,qa=new ae,Ya=new ae,Za=new wt,Ja=new wt,Ka=new wt,Mn=class i{constructor(e=new ae,t=new ae,n=new ae){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),$n.subVectors(n,t),Wa.subVectors(e,t);let o=Rn.dot(Rn),a=Rn.dot($n),c=Rn.dot(Wa),l=$n.dot($n),h=$n.dot(Wa),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(o,Qn.y),c.addScaledVector(a,Qn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Za.setScalar(0),Ja.setScalar(0),Ka.setScalar(0),Za.fromBufferAttribute(e,t),Ja.fromBufferAttribute(e,n),Ka.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Za,r.x),o.addScaledVector(Ja,r.y),o.addScaledVector(Ka,r.z),o}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),$n.subVectors(e,t),Rn.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Rn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Qi.subVectors(s,n),ji.subVectors(r,n),Xa.subVectors(e,n);let c=Qi.dot(Xa),l=ji.dot(Xa);if(c<=0&&l<=0)return t.copy(n);qa.subVectors(e,s);let h=Qi.dot(qa),f=ji.dot(qa);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(Qi,o);Ya.subVectors(e,r);let p=Qi.dot(Ya),g=ji.dot(Ya);if(g>=0&&p<=g)return t.copy(r);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ji,a);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return Xc.subVectors(r,s),a=(f-h)/(f-h+(p-g)),t.copy(s).addScaledVector(Xc,a);let d=1/(m+v+u);return o=v*d,a=u*d,t.copy(n).addScaledVector(Qi,o).addScaledVector(ji,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rn=class{constructor(e=new ae(1/0,1/0,1/0),t=new ae(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,In):In.fromBufferAttribute(r,o),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(e.matrixWorld),this.union(Nr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ns),Ur.subVectors(this.max,Ns),es.subVectors(e.a,Ns),ts.subVectors(e.b,Ns),ns.subVectors(e.c,Ns),Mi.subVectors(ts,es),Si.subVectors(ns,ts),Fi.subVectors(es,ns);let t=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Fi.z,Fi.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Fi.z,0,-Fi.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Fi.y,Fi.x,0];return!$a(t,es,ts,ns,Ur)||(t=[1,0,0,0,1,0,0,0,1],!$a(t,es,ts,ns,Ur))?!1:(Fr.crossVectors(Mi,Si),t=[Fr.x,Fr.y,Fr.z],$a(t,es,ts,ns,Ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jn=[new ae,new ae,new ae,new ae,new ae,new ae,new ae,new ae],In=new ae,Nr=new rn,es=new ae,ts=new ae,ns=new ae,Mi=new ae,Si=new ae,Fi=new ae,Ns=new ae,Ur=new ae,Fr=new ae,Oi=new ae;function $a(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Oi.fromArray(i,r);let a=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),c=e.dot(Oi),l=t.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Pt=new ae,Or=new at,hf=0,Ln=class extends kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uh,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=e!==void 0?Ol(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Or.fromBufferAttribute(this,t),Or.applyMatrix3(e),this.setXY(t,Or.x,Or.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vh(e,this.array)}};var Ks=class extends Ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $s=class extends Ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends Ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},uf=new rn,Us=new ae,Qa=new ae,Vn=class{constructor(e=new ae,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):uf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Us.subVectors(e,this.center);let t=Us.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Us,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Us.copy(e.center).add(Qa)),this.expandByPoint(Us.copy(e.center).sub(Qa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},df=0,yn=new ft,ja=new Zt,is=new ae,cn=new rn,Fs=new rn,zt=new ae,un=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fd(e)?$s:Ks)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return ja.lookAt(e),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ae(-1/0,-1/0,-1/0),new ae(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ae,1/0);return}if(e){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Fs.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(cn.min,Fs.min),cn.expandByPoint(zt),zt.addVectors(cn.max,Fs.max),cn.expandByPoint(zt)):(cn.expandByPoint(Fs.min),cn.expandByPoint(Fs.max))}cn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)zt.fromBufferAttribute(a,l),c&&(is.fromBufferAttribute(e,l),zt.add(is)),s=Math.max(s,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new ae,c[F]=new ae;let h=new ae,f=new ae,u=new ae,p=new at,g=new at,v=new at,m=new ae,d=new ae;function x(F,I,U){l[F]=l[I]=l[U]=1,h.fromBufferAttribute(n,F),f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,U),p.fromBufferAttribute(r,F),g.fromBufferAttribute(r,I),v.fromBufferAttribute(r,U),f.sub(h),u.sub(h),g.sub(p),v.sub(p);let Y=1/(g.x*v.y-v.x*g.y);isFinite(Y)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(Y),d.copy(u).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(Y),a[F].add(m),a[I].add(m),a[U].add(m),c[F].add(d),c[I].add(d),c[U].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let F=0,I=S.length;F<I;++F){let U=S[F],Y=U.start,Q=U.count;for(let D=Y,z=Y+Q;D<z;D+=3)x(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let b=new ae,A=new ae,T=new ae,_=new ae;function w(F){T.fromBufferAttribute(s,F),_.copy(T);let I=a[F];b.copy(I),b.sub(T.multiplyScalar(T.dot(I))).normalize(),A.crossVectors(_,I);let Y=A.dot(c[F])<0?-1:1;o.setXYZW(F,b.x,b.y,b.z,Y)}for(let F=0,I=n.count;F<I;++F)l[F]&&w(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new ae,r=new ae,o=new ae,a=new ae,c=new ae,l=new ae,h=new ae,f=new ae;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),p=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*h;for(let d=0;d<h;d++)u[g++]=l[p++]}return new Ln(u,h,f)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],p=e(u,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let p=l[f];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var el=new ae,ff=new ae,pf=new Qe,Pn=class{constructor(e=new ae(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=el.subVectors(n,t).cross(ff.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(el),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pf.getNormalMatrix(e),s=this.coplanarPoint(el).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mf=0,ki=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=Ii,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dl,this.blendDst=fl,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jr,this.stencilZFail=jr,this.stencilZPass=jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ei=new ae,tl=new ae,Br=new ae,zr=new ae,ps=class{constructor(e=new ae,t=new ae(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){tl.copy(e).add(t).multiplyScalar(.5),Br.copy(t).sub(e).normalize(),zr.copy(this.origin).sub(tl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Br),a=zr.dot(this.direction),c=-zr.dot(Br),l=zr.lengthSq(),h=Math.abs(1-o*o),f,u,p,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let v=1/h;f*=v,u*=v,p=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(tl).addScaledVector(Br,u),p}intersectSphere(e,t){if(e.radius<0)return null;ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,p=e.z-o.z,g=t.x-o.x,v=t.y-o.y,m=t.z-o.z,d=n.x-o.x,x=n.y-o.y,S=n.z-o.z,b=Math.abs(c),A=Math.abs(l),T=Math.abs(h),_,w,F,I,U,Y,Q,D,z,J,Z,pe;if(b>=A&&b>=T?(F=c,Y=f,z=g,pe=d,c>=0?(_=l,w=h,I=u,U=p,Q=v,D=m,J=x,Z=S):(_=h,w=l,I=p,U=u,Q=m,D=v,J=S,Z=x)):A>=T?(F=l,Y=u,z=v,pe=x,l>=0?(_=h,w=c,I=p,U=f,Q=m,D=g,J=S,Z=d):(_=c,w=h,I=f,U=p,Q=g,D=m,J=d,Z=S)):(F=h,Y=p,z=m,pe=S,h>=0?(_=c,w=l,I=f,U=u,Q=g,D=v,J=d,Z=x):(_=l,w=c,I=u,U=f,Q=v,D=g,J=x,Z=d)),F===0)return null;let G=_/F,O=w/F,ee=1/F,de=I-G*Y,se=U-O*Y,$=Q-G*z,ge=D-O*z,be=J-G*pe,Ce=Z-O*pe,Se=be*ge-Ce*$,ze=de*Ce-se*be,Je=$*se-ge*de;if(s){if(Se<0||ze<0||Je<0)return null}else if((Se<0||ze<0||Je<0)&&(Se>0||ze>0||Je>0))return null;let Be=Se+ze+Je;if(Be===0)return null;let rt=ee*(Se*Y+ze*z+Je*pe);return(Be>0?rt<0:rt>0)?null:this.at(rt/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wi=class extends ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qc=new ft,Bi=new ps,kr=new Vn,Yc=new ae,Vr=new ae,Gr=new ae,Hr=new ae,nl=new ae,Wr=new ae,Zc=new ae,Xr=new ae,Et=class extends Zt{constructor(e=new un,t=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Wr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(nl.fromBufferAttribute(f,e),o?Wr.addScaledVector(nl,h):Wr.addScaledVector(nl.sub(t),h))}t.add(Wr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(r),Bi.copy(e.ray).recast(e.near),!(kr.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(kr,Yc)===null||Bi.origin.distanceToSquared(Yc)>(e.far-e.near)**2))&&(qc.copy(r).invert(),Bi.copy(e.ray).applyMatrix4(qc),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],d=o[m.materialIndex],x=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=x,A=S;b<A;b+=3){let T=a.getX(b),_=a.getX(b+1),w=a.getX(b+2);s=qr(this,d,e,n,l,h,f,T,_,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let x=a.getX(m),S=a.getX(m+1),b=a.getX(m+2);s=qr(this,o,e,n,l,h,f,x,S,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],d=o[m.materialIndex],x=Math.max(m.start,p.start),S=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let b=x,A=S;b<A;b+=3){let T=b,_=b+1,w=b+2;s=qr(this,d,e,n,l,h,f,T,_,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let x=m,S=m+1,b=m+2;s=qr(this,o,e,n,l,h,f,x,S,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function gf(i,e,t,n,s,r,o,a){let c;if(e.side===Gt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Ri,a),c===null)return null;Xr.copy(a),Xr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Xr);return l<t.near||l>t.far?null:{distance:l,point:Xr.clone(),object:i}}function qr(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Vr),i.getVertexPosition(c,Gr),i.getVertexPosition(l,Hr);let h=gf(i,e,t,n,Vr,Gr,Hr,Zc);if(h){let f=new ae;Mn.getBarycoord(Zc,Vr,Gr,Hr,f),s&&(h.uv=Mn.getInterpolatedAttribute(s,a,c,l,f,new at)),r&&(h.uv1=Mn.getInterpolatedAttribute(r,a,c,l,f,new at)),o&&(h.normal=Mn.getInterpolatedAttribute(o,a,c,l,f,new ae),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new ae,materialIndex:0};Mn.getNormal(Vr,Gr,Hr,u.normal),h.face=u,h.barycoord=f}return h}var Dn=class extends sn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Rt,h=Rt,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class extends Ln{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ss=new ft,Jc=new ft,Yr=[],Kc=new rn,xf=new ft,Os=new Et,Bs=new Vn,ri=class extends Et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Nn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),Kc.copy(e.boundingBox).applyMatrix4(ss),this.boundingBox.union(Kc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),Bs.copy(e.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Os.geometry=this.geometry,Os.material=this.material,Os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(n),e.ray.intersectsSphere(Bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),Jc.multiplyMatrices(n,ss),Os.matrixWorld=Jc,Os.raycast(e,Yr);for(let o=0,a=Yr.length;o<a;o++){let c=Yr[o];c.instanceId=r,c.object=this,t.push(c)}Yr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dn(new Float32Array(s*this.count),s,this.count,Uo,on));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zi=new Vn,_f=new at(.5,.5),Zr=new ae,oi=class{constructor(e=new Pn,t=new Pn,n=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],v=r[9],m=r[10],d=r[11],x=r[12],S=r[13],b=r[14],A=r[15];if(s[0].setComponents(l-o,p-h,d-g,A-x).normalize(),s[1].setComponents(l+o,p+h,d+g,A+x).normalize(),s[2].setComponents(l+a,p+f,d+v,A+S).normalize(),s[3].setComponents(l-a,p-f,d-v,A-S).normalize(),n)s[4].setComponents(c,u,m,b).normalize(),s[5].setComponents(l-c,p-u,d-m,A-b).normalize();else if(s[4].setComponents(l-c,p-u,d-m,A-b).normalize(),t===Sn)s[5].setComponents(l+c,p+u,d+m,A+b).normalize();else if(t===Xs)s[5].setComponents(c,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);let t=_f.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Zr.x=s.normal.x>0?e.max.x:e.min.x,Zr.y=s.normal.y>0?e.max.y:e.min.y,Zr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$c=new ft,fo=class i{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];$c.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new oi),n[s].setFromProjectionMatrix($c,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new oi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Qs=class extends sn{constructor(e=[],t=Wi,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var dn=class extends sn{constructor(e,t,n=en,s,r,o,a=Rt,c=Rt,l,h=si,f=1){if(h!==si&&h!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},js=class extends dn{constructor(e,t=en,n=Wi,s,r,o=Rt,a=Rt,c,l=si){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},er=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ti=class i extends un{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(f,2));function g(v,m,d,x,S,b,A,T,_,w,F){let I=b/_,U=A/w,Y=b/2,Q=A/2,D=T/2,z=_+1,J=w+1,Z=0,pe=0,G=new ae;for(let O=0;O<J;O++){let ee=O*U-Q;for(let de=0;de<z;de++){let se=de*I-Y;G[v]=se*x,G[m]=ee*S,G[d]=D,l.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[d]=T>0?1:-1,h.push(G.x,G.y,G.z),f.push(de/_),f.push(1-O/w),Z+=1}}for(let O=0;O<w;O++)for(let ee=0;ee<_;ee++){let de=u+ee+z*O,se=u+ee+z*(O+1),$=u+(ee+1)+z*(O+1),ge=u+(ee+1)+z*O;c.push(de,se,ge),c.push(se,$,ge),pe+=6}a.addGroup(p,pe,F),p+=pe,u+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var po=class i extends un{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new At(r,3)),this.setAttribute("normal",new At(r.slice(),3)),this.setAttribute("uv",new At(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let S=new ae,b=new ae,A=new ae;for(let T=0;T<t.length;T+=3)p(t[T+0],S),p(t[T+1],b),p(t[T+2],A),c(S,b,A,x)}function c(x,S,b,A){let T=A+1,_=[];for(let w=0;w<=T;w++){_[w]=[];let F=x.clone().lerp(b,w/T),I=S.clone().lerp(b,w/T),U=T-w;for(let Y=0;Y<=U;Y++)Y===0&&w===T?_[w][Y]=F:_[w][Y]=F.clone().lerp(I,Y/U)}for(let w=0;w<T;w++)for(let F=0;F<2*(T-w)-1;F++){let I=Math.floor(F/2);F%2===0?(u(_[w][I+1]),u(_[w+1][I]),u(_[w][I])):(u(_[w][I+1]),u(_[w+1][I+1]),u(_[w+1][I]))}}function l(x){let S=new ae;for(let b=0;b<r.length;b+=3)S.x=r[b+0],S.y=r[b+1],S.z=r[b+2],S.normalize().multiplyScalar(x),r[b+0]=S.x,r[b+1]=S.y,r[b+2]=S.z}function h(){let x=new ae;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let b=m(x)/2/Math.PI+.5,A=d(x)/Math.PI+.5;o.push(b,1-A)}g(),f()}function f(){for(let x=0;x<o.length;x+=6){let S=o[x+0],b=o[x+2],A=o[x+4],T=Math.max(S,b,A),_=Math.min(S,b,A);T>.9&&_<.1&&(S<.2&&(o[x+0]+=1),b<.2&&(o[x+2]+=1),A<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function p(x,S){let b=x*3;S.x=e[b+0],S.y=e[b+1],S.z=e[b+2]}function g(){let x=new ae,S=new ae,b=new ae,A=new ae,T=new at,_=new at,w=new at;for(let F=0,I=0;F<r.length;F+=9,I+=6){x.set(r[F+0],r[F+1],r[F+2]),S.set(r[F+3],r[F+4],r[F+5]),b.set(r[F+6],r[F+7],r[F+8]),T.set(o[I+0],o[I+1]),_.set(o[I+2],o[I+3]),w.set(o[I+4],o[I+5]),A.copy(x).add(S).add(b).divideScalar(3);let U=m(A);v(T,I+0,x,U),v(_,I+2,S,U),v(w,I+4,b,U)}}function v(x,S,b,A){A<0&&x.x===1&&(o[S]=x.x-1),b.x===0&&b.z===0&&(o[S]=A/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var tr=class i extends po{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Un=class i extends un{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,u=t/c,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){let x=d*u-o;for(let S=0;S<l;S++){let b=S*f-r;g.push(b,-x,0),v.push(0,0,1),m.push(S/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let x=0;x<a;x++){let S=x+l*d,b=x+l*(d+1),A=x+1+l*(d+1),T=x+1+l*d;p.push(S,b,T),p.push(b,A,T)}this.setIndex(p),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(v,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ai=class i extends un{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new ae,u=new ae,p=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){let x=[],S=d/n,b=o+S*a,A=e*Math.cos(b),T=Math.sqrt(e*e-A*A),_=0;d===0&&o===0?_=.5/t:d===n&&c===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let F=w/t,I=s+F*r;f.x=-T*Math.cos(I),f.y=A,f.z=T*Math.sin(I),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(F+_,1-S),x.push(l++)}h.push(x)}for(let d=0;d<n;d++)for(let x=0;x<t;x++){let S=h[d][x+1],b=h[d][x],A=h[d+1][x],T=h[d+1][x+1];(d!==0||o>0)&&p.push(S,b,T),(d!==n-1||c<Math.PI)&&p.push(b,A,T)}this.setIndex(p),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(v,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Yi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Qc(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Qc(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Kt(i){let e={};for(let t=0;t<i.length;t++){let n=Yi(i[t]);for(let s in n)e[s]=n[s]}return e}function Qc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Hh={clone:Yi,merge:Kt},yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yf,this.fragmentShader=Mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new at().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v4":this.uniforms[n].value=new wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mo=class extends Ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var go=class extends ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xo=class extends ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Jr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_o=class extends Ai{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sl,endingEnd:sl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rl:r=e,a=2*t-n;break;case ol:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rl:o=e,c=2*n-t;break;case ol:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,d=-u*m+2*u*v-u*g,x=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,S=(-1-p)*m+(1.5+p)*v+.5*g,b=p*m-p*v;for(let A=0;A!==a;++A)r[A]=d*o[h+A]+x*o[l+A]+S*o[c+A]+b*o[f+A];return r}},vo=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},yo=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Mo=class extends Ai{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),v=1-g;for(let m=0;m!==a;++m)r[m]=o[l+m]*v+o[c+m]*g;return r}let u=a*2,p=e-1;for(let g=0;g!==a;++g){let v=o[l+g],m=o[c+g],d=p*u+g*2,x=f[d],S=f[d+1],b=e*u+g*2,A=h[b],T=h[b+1],_=bf(n,t,x,A,s);r[g]=Wh(_,v,S,T,m)}return r}};function Wh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Sf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function bf(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Wh(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Sf(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rs(t,this.TimeBufferType),this.values=rs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rs(e.times,Array),values:rs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Jr(e.settings)&&(n.settings={inTangents:rs(e.settings.inTangents,Array),outTangents:rs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Mo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gs:t=this.InterpolantFactoryMethodDiscrete;break;case lo:t=this.InterpolantFactoryMethodLinear;break;case Qr:t=this.InterpolantFactoryMethodSmooth;break;case il:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return lo;case this.InterpolantFactoryMethodSmooth:return Qr;case this.InterpolantFactoryMethodBezier:return il}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Jr(this.settings)&&(jc(this.settings.inTangents,e),jc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Jr(this.settings)&&(eh(this.settings.inTangents,e),eh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){je("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){je("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Od(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){je("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qr,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let v=t[f+g];if(v!==t[u+g]||v!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Jr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function eh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=lo;var Ei=class extends fn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Gs;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};So.prototype.ValueTypeName="color";var bo=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};bo.prototype.ValueTypeName="number";var wo=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)et.slerpFlat(r,0,o,l-a,o,l,c);return r}},nr=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends fn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Gs;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};To.prototype.ValueTypeName="vector";var Ao=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xh=new Ao,Eo=class{constructor(e){this.manager=e!==void 0?e:Xh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=new ae,$r=new et,Bn=new ae,li=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kr,$r,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kr,$r,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Kr,$r,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kr,$r,Bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bi=new ae,th=new at,nh=new at,Qt=class extends li{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return us*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,th,nh),t.subVectors(nh,th)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ks*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ms=class extends li{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ir=class extends un{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var os=-90,as=1,gs=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(os,as,e,t);s.layers=this.layers,this.add(s);let r=new Qt(os,as,e,t);r.layers=this.layers,this.add(r);let o=new Qt(os,as,e,t);o.layers=this.layers,this.add(o);let a=new Qt(os,as,e,t);a.layers=this.layers,this.add(a);let c=new Qt(os,as,e,t);c.layers=this.layers,this.add(c);let l=new Qt(os,as,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Co=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var zl="\\[\\]\\.:\\/",wf=new RegExp("["+zl+"]","g"),kl="[^"+zl+"]",Tf="[^"+zl.replace("\\.","")+"]",Af=/((?:WC+[\/:])*)/.source.replace("WC",kl),Ef=/(WCOD+)?/.source.replace("WCOD",Tf),Cf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kl),Rf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kl),If=new RegExp("^"+Af+Ef+Cf+Rf+"$"),Pf=["material","materials","bones","map"],al=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wf,"")}static parseTrackName(e){let t=If.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=al;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E_=new Float32Array(1);var ll=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Vl(i,e,t,n){let s=Lf(n);switch(t){case El:return i*e;case Uo:return i*e/s.components*s.byteLength;case Fo:return i*e/s.components*s.byteLength;case Hn:return i*e*2/s.components*s.byteLength;case Oo:return i*e*2/s.components*s.byteLength;case Cl:return i*e*3/s.components*s.byteLength;case gn:return i*e*4/s.components*s.byteLength;case Bo:return i*e*4/s.components*s.byteLength;case or:case ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ko:case Go:return Math.max(i,16)*Math.max(e,8)/4;case zo:case Vo:return Math.max(i,8)*Math.max(e,8)/2;case Ho:case Wo:case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xo:case hr:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ea:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ta:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case na:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ia:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ra:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case oa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case aa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case la:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ca:case ha:case ua:return Math.ceil(i/4)*Math.ceil(e/4)*16;case da:case fa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ur:case pa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lf(i){switch(i){case jt:case bl:return{byteLength:1,components:1};case vs:case wl:case mn:return{byteLength:2,components:1};case Do:case No:return{byteLength:2,components:4};case en:case Lo:case on:return{byteLength:4,components:1};case Tl:case Al:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fu(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Nf(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){let g=f[u],v=f[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let v=f[p];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ff=`#ifdef USE_ALPHAHASH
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
#endif`,Of=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vf=`#ifdef USE_AOMAP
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
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hf=`#ifdef USE_BATCHING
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
#endif`,Wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zf=`#ifdef USE_IRIDESCENCE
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
#endif`,Jf=`#ifdef USE_BUMPMAP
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sp=`#define PI 3.141592653589793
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
} // validated`,rp=`vec3 transformedNormal = objectNormal;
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
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mp=`#ifdef USE_GRADIENTMAP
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
}`,Sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pp=`PhysicalMaterial material;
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
#endif`,Lp=`uniform sampler2D dfgLUT;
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
}`,Dp=`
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
#endif`,Np=`#if defined( RE_IndirectDiffuse )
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wp=`#if defined( USE_POINTS_UV )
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
#endif`,Xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`#ifdef USE_MORPHTARGETS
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
#endif`,$p=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,im=`#ifdef USE_NORMALMAP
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
#endif`,sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vm=`float getShadowMask() {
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
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,Sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Em=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Rm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Um=`uniform sampler2D t2D;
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`uniform float backgroundBlurriness;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`#include <common>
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
}`,Vm=`#if DEPTH_PACKING == 3200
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
}`,Gm=`#define DISTANCE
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
}`,Hm=`#define DISTANCE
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`uniform float scale;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Km=`#define LAMBERT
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
}`,$m=`#define LAMBERT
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
}`,Qm=`#define MATCAP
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
}`,jm=`#define MATCAP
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
}`,eg=`#define NORMAL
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
}`,ng=`#define PHONG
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
}`,ig=`#define PHONG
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
}`,sg=`#define STANDARD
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
}`,rg=`#define STANDARD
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
}`,og=`#define TOON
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
}`,ag=`#define TOON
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
}`,lg=`uniform float size;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 color;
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
}`,dg=`uniform float rotation;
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
}`,ot={alphahash_fragment:Uf,alphahash_pars_fragment:Ff,alphamap_fragment:Of,alphamap_pars_fragment:Bf,alphatest_fragment:zf,alphatest_pars_fragment:kf,aomap_fragment:Vf,aomap_pars_fragment:Gf,batching_pars_vertex:Hf,batching_vertex:Wf,begin_vertex:Xf,beginnormal_vertex:qf,bsdfs:Yf,iridescence_fragment:Zf,bumpmap_pars_fragment:Jf,clipping_planes_fragment:Kf,clipping_planes_pars_fragment:$f,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:jf,color_fragment:ep,color_pars_fragment:tp,color_pars_vertex:np,color_vertex:ip,common:sp,defaultnormal_vertex:rp,displacementmap_pars_vertex:op,displacementmap_vertex:ap,emissivemap_fragment:lp,emissivemap_pars_fragment:cp,colorspace_fragment:hp,colorspace_pars_fragment:up,envmap_fragment:dp,envmap_common_pars_fragment:fp,envmap_pars_fragment:pp,envmap_pars_vertex:mp,envmap_physical_pars_fragment:Ap,envmap_vertex:gp,fog_vertex:xp,fog_pars_vertex:_p,fog_fragment:vp,fog_pars_fragment:yp,gradientmap_pars_fragment:Mp,lightmap_pars_fragment:Sp,lights_lambert_fragment:bp,lights_lambert_pars_fragment:wp,lights_pars_begin:Tp,lights_toon_fragment:Ep,lights_toon_pars_fragment:Cp,lights_phong_fragment:Rp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Pp,lights_physical_pars_fragment:Lp,lights_fragment_begin:Dp,lights_fragment_maps:Np,lights_fragment_end:Up,lightprobes_pars_fragment:Fp,logdepthbuf_fragment:Op,logdepthbuf_pars_fragment:Bp,logdepthbuf_pars_vertex:zp,logdepthbuf_vertex:kp,map_fragment:Vp,map_pars_fragment:Gp,map_particle_fragment:Hp,map_particle_pars_fragment:Wp,metalnessmap_fragment:Xp,metalnessmap_pars_fragment:qp,morphinstance_vertex:Yp,morphcolor_vertex:Zp,morphnormal_vertex:Jp,morphtarget_pars_vertex:Kp,morphtarget_vertex:$p,normal_fragment_begin:Qp,normal_fragment_maps:jp,normal_pars_fragment:em,normal_pars_vertex:tm,normal_vertex:nm,normalmap_pars_fragment:im,clearcoat_normal_fragment_begin:sm,clearcoat_normal_fragment_maps:rm,clearcoat_pars_fragment:om,iridescence_pars_fragment:am,opaque_fragment:lm,packing:cm,premultiplied_alpha_fragment:hm,project_vertex:um,dithering_fragment:dm,dithering_pars_fragment:fm,roughnessmap_fragment:pm,roughnessmap_pars_fragment:mm,shadowmap_pars_fragment:gm,shadowmap_pars_vertex:xm,shadowmap_vertex:_m,shadowmask_pars_fragment:vm,skinbase_vertex:ym,skinning_pars_vertex:Mm,skinning_vertex:Sm,skinnormal_vertex:bm,specularmap_fragment:wm,specularmap_pars_fragment:Tm,tonemapping_fragment:Am,tonemapping_pars_fragment:Em,transmission_fragment:Cm,transmission_pars_fragment:Rm,uv_pars_fragment:Im,uv_pars_vertex:Pm,uv_vertex:Lm,worldpos_vertex:Dm,background_vert:Nm,background_frag:Um,backgroundCube_vert:Fm,backgroundCube_frag:Om,cube_vert:Bm,cube_frag:zm,depth_vert:km,depth_frag:Vm,distance_vert:Gm,distance_frag:Hm,equirect_vert:Wm,equirect_frag:Xm,linedashed_vert:qm,linedashed_frag:Ym,meshbasic_vert:Zm,meshbasic_frag:Jm,meshlambert_vert:Km,meshlambert_frag:$m,meshmatcap_vert:Qm,meshmatcap_frag:jm,meshnormal_vert:eg,meshnormal_frag:tg,meshphong_vert:ng,meshphong_frag:ig,meshphysical_vert:sg,meshphysical_frag:rg,meshtoon_vert:og,meshtoon_frag:ag,points_vert:lg,points_frag:cg,shadow_vert:hg,shadow_frag:ug,sprite_vert:dg,sprite_frag:fg},Ne={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Xn={basic:{uniforms:Kt([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Kt([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Kt([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Kt([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Kt([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Kt([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Kt([Ne.points,Ne.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Kt([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Kt([Ne.common,Ne.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Kt([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Kt([Ne.sprite,Ne.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Kt([Ne.common,Ne.displacementmap,{referencePosition:{value:new ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Kt([Ne.lights,Ne.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Xn.physical={uniforms:Kt([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var ma={r:0,b:0,g:0},pg=new ft,pu=new Qe;pu.set(-1,0,0,0,1,0,0,0,1);function mg(i,e,t,n,s,r){let o=new Ze(0),a=s===!0?0:1,c,l,h=null,f=0,u=null;function p(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let b=x.backgroundBlurriness>0;S=e.get(S,b)}return S}function g(x){let S=!1,b=p(x);b===null?m(o,a):b&&b.isColor&&(m(b,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,S){let b=p(S);b&&b.isCubeTexture?(l===void 0&&(l=new Et(new Ti(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:Yi(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pg.makeRotationFromEuler(S.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pu),l.material.toneMapped=ut.getTransfer(b.colorSpace)!==xt,(h!==b||f!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Et(new Un(2,2),new Ct({name:"BackgroundMaterial",uniforms:Yi(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ut.getTransfer(b.colorSpace)!==xt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,S){x.getRGB(ma,Bl(i)),t.buffers.color.setClear(ma.r,ma.g,ma.b,S,r)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,S=1){o.set(x),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:g,addToRenderList:v,dispose:d}}function gg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(U,Y,Q,D,z){let J=!1,Z=f(U,D,Q,Y);r!==Z&&(r=Z,l(r.object)),J=p(U,D,Q,z),J&&g(U,D,Q,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,b(U,Y,Q,D),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function f(U,Y,Q,D){let z=D.wireframe===!0,J=n[Y.id];J===void 0&&(J={},n[Y.id]=J);let Z=U.isInstancedMesh===!0?U.id:0,pe=J[Z];pe===void 0&&(pe={},J[Z]=pe);let G=pe[Q.id];G===void 0&&(G={},pe[Q.id]=G);let O=G[z];return O===void 0&&(O=u(c()),G[z]=O),O}function u(U){let Y=[],Q=[],D=[];for(let z=0;z<t;z++)Y[z]=0,Q[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:Q,attributeDivisors:D,object:U,attributes:{},index:null}}function p(U,Y,Q,D){let z=r.attributes,J=Y.attributes,Z=0,pe=Q.getAttributes();for(let G in pe)if(pe[G].location>=0){let ee=z[G],de=J[G];if(de===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(de=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(de=U.instanceColor)),ee===void 0||ee.attribute!==de||de&&ee.data!==de.data)return!0;Z++}return r.attributesNum!==Z||r.index!==D}function g(U,Y,Q,D){let z={},J=Y.attributes,Z=0,pe=Q.getAttributes();for(let G in pe)if(pe[G].location>=0){let ee=J[G];ee===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor));let de={};de.attribute=ee,ee&&ee.data&&(de.data=ee.data),z[G]=de,Z++}r.attributes=z,r.attributesNum=Z,r.index=D}function v(){let U=r.newAttributes;for(let Y=0,Q=U.length;Y<Q;Y++)U[Y]=0}function m(U){d(U,0)}function d(U,Y){let Q=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;Q[U]=1,D[U]===0&&(i.enableVertexAttribArray(U),D[U]=1),z[U]!==Y&&(i.vertexAttribDivisor(U,Y),z[U]=Y)}function x(){let U=r.newAttributes,Y=r.enabledAttributes;for(let Q=0,D=Y.length;Q<D;Q++)Y[Q]!==U[Q]&&(i.disableVertexAttribArray(Q),Y[Q]=0)}function S(U,Y,Q,D,z,J,Z){Z===!0?i.vertexAttribIPointer(U,Y,Q,z,J):i.vertexAttribPointer(U,Y,Q,D,z,J)}function b(U,Y,Q,D){v();let z=D.attributes,J=Q.getAttributes(),Z=Y.defaultAttributeValues;for(let pe in J){let G=J[pe];if(G.location>=0){let O=z[pe];if(O===void 0&&(pe==="instanceMatrix"&&U.instanceMatrix&&(O=U.instanceMatrix),pe==="instanceColor"&&U.instanceColor&&(O=U.instanceColor)),O!==void 0){let ee=O.normalized,de=O.itemSize,se=e.get(O);if(se===void 0)continue;let $=se.buffer,ge=se.type,be=se.bytesPerElement,Ce=ge===i.INT||ge===i.UNSIGNED_INT||O.gpuType===Lo;if(O.isInterleavedBufferAttribute){let Se=O.data,ze=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,Je=O.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Be=0;Be<G.locationSize;Be++)d(G.location+Be,Se.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Be=0;Be<G.locationSize;Be++)m(G.location+Be);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Be=0;Be<G.locationSize;Be++)S(G.location+Be,de/G.locationSize,ge,ee,ze*be,(Je+de/G.locationSize*Be)*be,Ce)}else{if(O.isInstancedBufferAttribute){for(let Se=0;Se<G.locationSize;Se++)d(G.location+Se,O.meshPerAttribute);U.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Se=0;Se<G.locationSize;Se++)m(G.location+Se);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Se=0;Se<G.locationSize;Se++)S(G.location+Se,de/G.locationSize,ge,ee,de*be,de/G.locationSize*Se*be,Ce)}}else if(Z!==void 0){let ee=Z[pe];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(G.location,ee);break;case 3:i.vertexAttrib3fv(G.location,ee);break;case 4:i.vertexAttrib4fv(G.location,ee);break;default:i.vertexAttrib1fv(G.location,ee)}}}}x()}function A(){F();for(let U in n){let Y=n[U];for(let Q in Y){let D=Y[Q];for(let z in D){let J=D[z];for(let Z in J)h(J[Z].object),delete J[Z];delete D[z]}}delete n[U]}}function T(U){if(n[U.id]===void 0)return;let Y=n[U.id];for(let Q in Y){let D=Y[Q];for(let z in D){let J=D[z];for(let Z in J)h(J[Z].object),delete J[Z];delete D[z]}}delete n[U.id]}function _(U){for(let Y in n){let Q=n[Y];for(let D in Q){let z=Q[D];if(z[U.id]===void 0)continue;let J=z[U.id];for(let Z in J)h(J[Z].object),delete J[Z];delete z[U.id]}}}function w(U){for(let Y in n){let Q=n[Y],D=U.isInstancedMesh===!0?U.id:0,z=Q[D];if(z!==void 0){for(let J in z){let Z=z[J];for(let pe in Z)h(Z[pe].object),delete Z[pe];delete z[J]}delete Q[D],Object.keys(Q).length===0&&delete n[Y]}}}function F(){I(),o=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function xg(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function _g(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==gn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let w=_===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==jt&&_!==on&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:b,maxSamples:A,samples:T}}function vg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Pn,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let x=r?0:n,S=x*4,b=d.clippingState||null;c.value=b,b=h(g,u,S,p);for(let A=0;A!==S;++A)b[A]=t[A];d.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let d=p+v*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,b=p;S!==v;++S,b+=4)o.copy(f[S]).applyMatrix4(x,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var pr=class extends Nt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ti(5,5,5),r=new Ct({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Vi});r.uniforms.tEquirect.value=t;let o=new Et(s,r),a=t.minFilter;return t.minFilter===pn&&(t.minFilter=Dt),new gs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},qh=256,yg=3,Mg=20,mu=256,gu=16,Sg=3,bg=new ae,wg=new Ze,xa=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gs(1,10,null),this._boxMesh=new Et(new Ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=bg}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(wg));let m=new gs(n,s,h);return m.position.copy(a),m.update(c,e),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qh,Fl(e))}_fromTexture(e,t){e.mapping===Wi||e.mapping===_s?this._setSize(e.image.length===0?qh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Yh(e,!1,!1),n=Math.log2(e)-yg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Wi||e.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Tg(),this._integrationMaterial=Ag());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/gu);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Sg)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(mu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Eg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Yh(i,e,t){return new pr(i,{minFilter:pn,generateMipmaps:e,type:mn,colorSpace:Hs,depthBuffer:t})}function mr(i,e,t){return new Ct({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:Gt,blending:Vi,depthTest:!1,depthWrite:!1})}function Tg(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mu}u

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
	`)}function Ag(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gu}},`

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
	`)}function Eg(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mg}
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
	`)}function Zh(){return mr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jh(){return mr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Cg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Ro||p===Io)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new pr(g.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",l),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===Ro||p===Io,v=p===Wi||p===_s;if(g||v){let m=t.get(u),d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new xa(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return g&&x&&x.height>0||v&&x&&c(x)?(n===null&&(n=new xa(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,p){return p===Ro?u.mapping=Wi:p===Io&&(u.mapping=_s),u}function c(u){let p=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&p++;return p===g}function l(u){let p=u.target;p.removeEventListener("dispose",l);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Rg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&zs("WebGLRenderer: "+n+" extension not supported."),s}}}function Ig(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function f(g){let v=g.index,m=g.attributes.position,d=0;if(m===void 0)return;let x=v!==null?v.array.length:m.array.length/3-1,S=m.count>=65535?$s:Ks,b=new S(Math.ceil(x/3)*6,1),A=b.array;if(v!==null){let _=v.array;d=v.version;for(let w=0,F=0;w<x;w+=3){let I=_[w+0],U=_[w+1],Y=_[w+2];A[F++]=I,A[F++]=U,A[F++]=U,A[F++]=Y,A[F++]=Y,A[F++]=I}}else{d=m.version;for(let _=0,w=0;_<x;_+=3){let F=_+0,I=_+1,U=_+2;A[w++]=F,A[w++]=I,A[w++]=I,A[w++]=U,A[w++]=U,A[w++]=F}}b.version=d;let T=r.get(g);T&&e.remove(T),r.set(g,b)}function u(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:u,dispose:p}}function Pg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function l(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),t.update(u,n,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let v=0;for(let m=0;m<p;m++)v+=u[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Lg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Dg(i,e,t){let n=new WeakMap,s=new wt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let F=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let b=a.attributes.position.count*S,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let T=new Float32Array(b*A*4*f),_=new Ys(T,b,A,f);_.type=on,_.needsUpdate=!0;let w=S*4;for(let I=0;I<f;I++){let U=m[I],Y=d[I],Q=x[I],D=b*A*4*I;for(let z=0;z<U.count;z++){let J=z*w;p===!0&&(s.fromBufferAttribute(U,z),T[D+J+0]=s.x,T[D+J+1]=s.y,T[D+J+2]=s.z,T[D+J+3]=0),g===!0&&(s.fromBufferAttribute(Y,z),T[D+J+4]=s.x,T[D+J+5]=s.y,T[D+J+6]=s.z,T[D+J+7]=0),v===!0&&(s.fromBufferAttribute(Q,z),T[D+J+8]=s.x,T[D+J+9]=s.y,T[D+J+10]=s.z,T[D+J+11]=Q.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new at(b,A)},n.set(a,u),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ng(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Ug={[ml]:"LINEAR_TONE_MAPPING",[gl]:"REINHARD_TONE_MAPPING",[xl]:"CINEON_TONE_MAPPING",[_l]:"ACES_FILMIC_TONE_MAPPING",[yl]:"AGX_TONE_MAPPING",[Ml]:"NEUTRAL_TONE_MAPPING",[vl]:"CUSTOM_TONE_MAPPING"};function Fg(i,e,t,n,s,r){let o=new Nt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new un;h.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new At([0,2,0,0,2,0],2));let f=new mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Et(h,f),p=new ms(-1,1,1,-1,0,1),g=null,v=null,m=!1,d,x=null,S=[],b=!1;this.setSize=function(A,T){o.setSize(A,T),a!==null&&a.setSize(A,T),c!==null&&c.setSize(A,T);for(let _=0;_<S.length;_++){let w=S[_];w.setSize&&w.setSize(A,T)}},this.setEffects=function(A){S=A,b=S.length>0&&S[0].isRenderPass===!0;let T=o.width,_=o.height;S.length>0&&a===null&&(a=new Nt(T,_,{type:mn,depthBuffer:!1,stencilBuffer:!1}),c=new Nt(T,_,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&S.some(F=>F.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new dn(T,_),r===!0&&(l.format=ci,l.type=Xi)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let F=0;F<S.length;F++){let I=S[F];I.setSize&&I.setSize(T,_),w&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(A,T){if(m||A.toneMapping===Gn&&S.length===0)return!1;if(x=T,T!==null){let _=T.width,w=T.height;(o.width!==_||o.height!==w)&&this.setSize(_,w)}return b===!1&&A.setRenderTarget(o),d=A.toneMapping,A.toneMapping=Gn,!0},this.hasRenderPass=function(){return b},this.end=function(A,T){A.toneMapping=d,m=!0;let _=o,w=a;for(let F=0;F<S.length;F++){let I=S[F];I.enabled!==!1&&(I.render(A,w,_,T),I.needsSwap!==!1&&(_=w,w=w===a?c:a))}if(g!==A.outputColorSpace||v!==A.toneMapping){g=A.outputColorSpace,v=A.toneMapping,f.defines={},ut.getTransfer(g)===xt&&(f.defines.SRGB_TRANSFER="");let F=Ug[v];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(x),A.render(u,p),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var xu=new sn,_u=new dn(1,1),vu=new js(1),yu=new Ys,Mu=new uo,Su=new Qs,Kh=[],$h=[],Qh=new Float32Array(16),jh=new Float32Array(9),eu=new Float32Array(4);function Ss(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kh[s];if(r===void 0&&(r=new Float32Array(s),Kh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function va(i,e){let t=$h[e];t===void 0&&(t=new Int32Array(e),$h[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Og(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function Vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;eu.set(n),i.uniformMatrix2fv(this.addr,!1,eu),Ft(t,n)}}function Gg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;jh.set(n),i.uniformMatrix3fv(this.addr,!1,jh),Ft(t,n)}}function Hg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Qh.set(n),i.uniformMatrix4fv(this.addr,!1,Qh),Ft(t,n)}}function Wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function Zg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function ya(i){return i.version===0&&(i.compareFunction=Ll,i.needsUpdate=!0),i}function Qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ya(_u):r=xu,t.setTexture2D(e||r,s)}function jg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mu,s)}function e0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ya(vu):r=Su,t.setTextureCube(e||r,s)}function t0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yu,s)}function n0(i){switch(i){case 5126:return Og;case 35664:return Bg;case 35665:return zg;case 35666:return kg;case 35674:return Vg;case 35675:return Gg;case 35676:return Hg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return Zg;case 36294:return Jg;case 36295:return Kg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return e0;case 36289:case 36303:case 36311:case 36292:return t0}}function i0(i,e){i.uniform1fv(this.addr,e)}function s0(i,e){let t=Ss(e,this.size,2);i.uniform2fv(this.addr,t)}function r0(i,e){let t=Ss(e,this.size,3);i.uniform3fv(this.addr,t)}function o0(i,e){let t=Ss(e,this.size,4);i.uniform4fv(this.addr,t)}function a0(i,e){let t=Ss(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function l0(i,e){let t=Ss(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function c0(i,e){let t=Ss(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function h0(i,e){i.uniform1iv(this.addr,e)}function u0(i,e){i.uniform2iv(this.addr,e)}function d0(i,e){i.uniform3iv(this.addr,e)}function f0(i,e){i.uniform4iv(this.addr,e)}function p0(i,e){i.uniform1uiv(this.addr,e)}function m0(i,e){i.uniform2uiv(this.addr,e)}function g0(i,e){i.uniform3uiv(this.addr,e)}function x0(i,e){i.uniform4uiv(this.addr,e)}function _0(i,e,t){let n=this.cache,s=e.length,r=va(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ya(_u):o=xu;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function v0(i,e,t){let n=this.cache,s=e.length,r=va(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Mu,r[o])}function y0(i,e,t){let n=this.cache,s=e.length,r=va(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ya(vu):o=Su;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function M0(i,e,t){let n=this.cache,s=e.length,r=va(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||yu,r[o])}function S0(i){switch(i){case 5126:return i0;case 35664:return s0;case 35665:return r0;case 35666:return o0;case 35674:return a0;case 35675:return l0;case 35676:return c0;case 5124:case 35670:return h0;case 35667:case 35671:return u0;case 35668:case 35672:return d0;case 35669:case 35673:return f0;case 5125:return p0;case 36294:return m0;case 36295:return g0;case 36296:return x0;case 35678:case 36198:case 36298:case 36306:case 35682:return _0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return M0}}var Wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=n0(t.type)}},Xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S0(t.type)}},ql=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Gl=/(\w+)(\])?(\[|\.)?/g;function tu(i,e){i.seq.push(e),i.map[e.id]=e}function b0(i,e,t){let n=i.name,s=n.length;for(Gl.lastIndex=0;;){let r=Gl.exec(n),o=Gl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){tu(t,l===void 0?new Wl(a,i,e):new Xl(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new ql(a),tu(t,f)),t=f}}}var Ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);b0(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function nu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var w0=37297,T0=0;function A0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var iu=new Qe;function E0(i){ut._getMatrix(iu,ut.workingColorSpace,i);let e=`mat3( ${iu.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Ws:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function su(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+A0(i.getShaderSource(e),a)}else return r}function C0(i,e){let t=E0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var R0={[ml]:"Linear",[gl]:"Reinhard",[xl]:"Cineon",[_l]:"ACESFilmic",[yl]:"AgX",[Ml]:"Neutral",[vl]:"Custom"};function I0(i,e){let t=R0[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ga=new ae;function P0(){ut.getLuminanceCoefficients(ga);let i=ga.x.toFixed(4),e=ga.y.toFixed(4),t=ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function D0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function N0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function fr(i){return i!==""}function ru(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ou(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var U0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(i){return i.replace(U0,F0)}function F0(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yl(t)}var O0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function au(i){return i.replace(O0,B0)}function B0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var z0={[sr]:"SHADOWMAP_TYPE_PCF",[xs]:"SHADOWMAP_TYPE_VSM"};function k0(i){return z0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var V0={[_s]:"ENVMAP_MODE_REFRACTION"};function G0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":V0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var H0={[pl]:"ENVMAP_BLENDING_MULTIPLY",[wh]:"ENVMAP_BLENDING_MIX",[Th]:"ENVMAP_BLENDING_ADD"};function W0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":H0[i.combine]||"ENVMAP_BLENDING_NONE"}function X0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=k0(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=G0(t),f=W0(t),u=L0(t),p=D0(r),g=s.createProgram(),v,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(fr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(fr).join(`
`),m.length>0&&(m+=`
`)):(v=[lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),m=[lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?ot.tonemapping_pars_fragment:"",t.toneMapping!==Gn?I0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,C0("linearToOutputTexel",t.outputColorSpace),P0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fr).join(`
`)),o=Yl(o),o=ru(o,t),o=ou(o,t),a=Yl(a),a=ru(a,t),a=ou(a,t),o=au(o),a=au(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=d+v+o,S=d+m+a,b=nu(s,s.VERTEX_SHADER,x),A=nu(s,s.FRAGMENT_SHADER,S);s.attachShader(g,b),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(I){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",Y=s.getShaderInfoLog(b)||"",Q=s.getShaderInfoLog(A)||"",D=U.trim(),z=Y.trim(),J=Q.trim(),Z=!0,pe=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,A);else{let G=su(s,b,"vertex"),O=su(s,A,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+G+`
`+O)}else D!==""?Ke("WebGLProgram: Program Info Log:",D):(z===""||J==="")&&(pe=!1);pe&&(I.diagnostics={runnable:Z,programLog:D,vertexShader:{log:z,prefix:v},fragmentShader:{log:J,prefix:m}})}s.deleteShader(b),s.deleteShader(A),_=new Ms(s,g),w=N0(s,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,w0)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=A,this}var q0=0,Zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jl(e),t.set(e,n)),n}},Jl=class{constructor(e){this.id=q0++,this.code=e,this.usedTimes=0}};function Y0(i){return i===Hn||i===hr||i===ur}function Z0(i,e,t,n,s,r){let o=new Zs,a=new Zl,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,w,F,I,U,Y){let Q=I.fog,D=U.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Z=e.get(_.envMap||z,J),pe=u[_.type],G=n.precision;_.precision!==null&&(G=n.getMaxPrecision(_.precision),G!==_.precision&&Ke("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));let O=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ee=O!==void 0?O.length:0,de=0;D.morphAttributes.position!==void 0&&(de=1),D.morphAttributes.normal!==void 0&&(de=2),D.morphAttributes.color!==void 0&&(de=3);let se,$,ge,be;if(pe){let De=Xn[pe];se=De.vertexShader,$=De.fragmentShader}else{se=_.vertexShader,$=_.fragmentShader;let De=a.getVertexShaderStage(_),_t=a.getFragmentShaderStage(_);a.update(_,De,_t),ge=De.id,be=_t.id}let Ce=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),ze=U.isInstancedMesh===!0,Je=U.isBatchedMesh===!0,Be=!!_.map,rt=!!_.matcap,tt=!!Z,qe=tt&&Z.isPMREMTexture===!0,nt=!!_.aoMap,Pe=!!_.lightMap,oe=!!_.bumpMap&&_.wireframe===!1,_e=!!_.normalMap,Te=!!_.displacementMap,we=!!_.emissiveMap,ve=!!_.metalnessMap,ye=!!_.roughnessMap,Fe=_.anisotropy>0,N=_.clearcoat>0,ke=_.diffuseRoughness>0,Ee=_.dispersion>0,xe=_.retroreflectivity>0,me=_.iridescence>0,L=_.sheen>0,q=_.transmission>0,ne=Fe&&!!_.anisotropyMap,y=N&&!!_.clearcoatMap,M=N&&!!_.clearcoatNormalMap,C=N&&!!_.clearcoatRoughnessMap,k=ke&&!!_.diffuseRoughnessMap,R=me&&!!_.iridescenceMap,B=me&&!!_.iridescenceThicknessMap,K=L&&!!_.sheenColorMap,V=L&&!!_.sheenRoughnessMap,H=!!_.specularMap,he=!!_.specularColorMap,P=!!_.specularIntensityMap,j=q&&!!_.transmissionMap,X=q&&!!_.thicknessMap,ue=!!_.gradientMap,ie=!!_.alphaMap,te=_.alphaTest>0,Ae=!!_.alphaHash,Le=!!_.extensions,Me=Gn;_.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(Me=i.toneMapping);let Oe=qe?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,it={shaderID:pe,shaderType:_.type,shaderName:_.name,vertexShader:se,fragmentShader:$,defines:_.defines,customVertexShaderID:ge,customFragmentShaderID:be,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:Je,batchingColor:Je&&U._colorsTexture!==null,instancing:ze,instancingColor:ze&&U.instanceColor!==null,instancingMorph:ze&&U.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Be,matcap:rt,envMap:tt,envMapMode:tt&&Z.mapping,envMapPMREM:qe,envMapMaxLod:qe?Oe.length-1:null,envMapSize:qe?Oe[0].width:null,aoMap:nt,lightMap:Pe,bumpMap:oe,normalMap:_e,displacementMap:Te,emissiveMap:we,normalMapObjectSpace:_e&&_.normalMapType===Ch,normalMapTangentSpace:_e&&_.normalMapType===Rl,packedNormalMap:_e&&_.normalMapType===Rl&&Y0(_.normalMap.format),metalnessMap:ve,roughnessMap:ye,anisotropy:Fe,anisotropyMap:ne,clearcoat:N,clearcoatMap:y,clearcoatNormalMap:M,clearcoatRoughnessMap:C,diffuseRoughness:ke,diffuseRoughnessMap:k,dispersion:Ee,retroreflection:xe,iridescence:me,iridescenceMap:R,iridescenceThicknessMap:B,sheen:L,sheenColorMap:K,sheenRoughnessMap:V,specularMap:H,specularColorMap:he,specularIntensityMap:P,transmission:q,transmissionMap:j,thicknessMap:X,gradientMap:ue,opaque:_.transparent===!1&&_.blending===Ii&&_.alphaToCoverage===!1,alphaMap:ie,alphaTest:te,alphaHash:Ae,combine:_.combine,mapUv:Be&&p(_.map.channel),aoMapUv:nt&&p(_.aoMap.channel),lightMapUv:Pe&&p(_.lightMap.channel),bumpMapUv:oe&&p(_.bumpMap.channel),normalMapUv:_e&&p(_.normalMap.channel),displacementMapUv:Te&&p(_.displacementMap.channel),emissiveMapUv:we&&p(_.emissiveMap.channel),metalnessMapUv:ve&&p(_.metalnessMap.channel),roughnessMapUv:ye&&p(_.roughnessMap.channel),anisotropyMapUv:ne&&p(_.anisotropyMap.channel),clearcoatMapUv:y&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:C&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:k&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:R&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:B&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:K&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:V&&p(_.sheenRoughnessMap.channel),specularMapUv:H&&p(_.specularMap.channel),specularColorMapUv:he&&p(_.specularColorMap.channel),specularIntensityMapUv:P&&p(_.specularIntensityMap.channel),transmissionMapUv:j&&p(_.transmissionMap.channel),thicknessMapUv:X&&p(_.thicknessMap.channel),alphaMapUv:ie&&p(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(_e||Fe),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(Be||ie),fog:!!Q,useFog:_.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&_e===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Se,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:de,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:Y.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:Be&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===xt,decodeVideoTextureEmissive:we&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===xt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Jt,flipSided:_.side===Gt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Le&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&_.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it}function v(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)w.push(F),w.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(m(w,_),d(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function d(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){let w=u[_.type],F;if(w){let I=Xn[w];F=Hh.clone(I.uniforms)}else F=_.uniforms;return F}function S(_,w){let F=h.get(w);return F!==void 0?++F.usedTimes:(F=new X0(i,w,_,s),l.push(F),h.set(w,F)),F}function b(_){if(--_.usedTimes===0){let w=l.indexOf(_);l[w]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){a.remove(_)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:S,releaseProgram:b,releaseShaderCache:A,programs:l,dispose:T}}function J0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function K0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function cu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,g,v,m,d){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:p,material:g,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:d},i[e]=x):(x.id=u.id,x.object=u,x.geometry=p,x.material=g,x.materialVariant=o(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=m,x.group=d),e++,x}function c(u,p,g,v,m,d,x){x.reversedDepth===!0&&(m=-m);let S=a(u,p,g,v,m,d);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function l(u,p,g,v,m,d){let x=a(u,p,g,v,m,d);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function h(u,p){t.length>1&&t.sort(u||K0),n.length>1&&n.sort(p||cu),s.length>1&&s.sort(p||cu)}function f(){for(let u=e,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function $0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new hu,i.set(n,[o])):s>=r.length?(o=new hu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Q0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ae,color:new Ze};break;case"SpotLight":t={position:new ae,direction:new ae,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ae,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ae,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new ae,halfWidth:new ae,halfHeight:new ae};break}return i[e.id]=t,t}}}function j0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ex=0;function tx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function nx(i){let e=new Q0,t=j0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new ae);let s=new ae,r=new ft,o=new ft;function a(l){let h=0,f=0,u=0;for(let Y=0;Y<9;Y++)n.probe[Y].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,x=0,S=0,b=0,A=0,T=0,_=0,w=0,F=0,I=0;l.sort(tx);for(let Y=0,Q=l.length;Y<Q;Y++){let D=l[Y],z=D.color,J=D.intensity,Z=D.distance,pe=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Hn?pe=D.shadow.map.texture:pe=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=z.r*J,f+=z.g*J,u+=z.b*J;else if(D.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(D.sh.coefficients[G],J);I++}else if(D.isSunLight){let G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let O=D.shadow,ee=t.get(D);ee.shadowIntensity=O.intensity,ee.shadowBias=O.bias,ee.shadowNormalBias=O.normalBias,ee.shadowRadius=O.radius,ee.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=pe;let de=O.getViewportCount();for(let se=0;se<de;se++)n.sunShadowMatrix[v+se]=O.getMatrix(se),n.sunShadowCascade[v+se]=O._cascadeData[se];v+=de,g++}n.sun[p]=G,p++}else if(D.isDirectionalLight){let G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let O=D.shadow,ee=t.get(D);ee.shadowIntensity=O.intensity,ee.shadowBias=O.bias,ee.shadowNormalBias=O.normalBias,ee.shadowRadius=O.radius,ee.shadowMapSize=O.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=pe,n.directionalShadowMatrix[m]=D.shadow.matrix,A++}n.directional[m]=G,m++}else if(D.isSpotLight){let G=e.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(z).multiplyScalar(J),G.distance=Z,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,n.spot[x]=G;let O=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,O.updateMatrices(D),D.castShadow&&F++),n.spotLightMatrix[x]=O.matrix,D.castShadow){let ee=t.get(D);ee.shadowIntensity=O.intensity,ee.shadowBias=O.bias,ee.shadowNormalBias=O.normalBias,ee.shadowRadius=O.radius,ee.shadowMapSize=O.mapSize,n.spotShadow[x]=ee,n.spotShadowMap[x]=pe,_++}x++}else if(D.isRectAreaLight){let G=e.get(D);G.color.copy(z).multiplyScalar(J),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=G,S++}else if(D.isPointLight){let G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){let O=D.shadow,ee=t.get(D);ee.shadowIntensity=O.intensity,ee.shadowBias=O.bias,ee.shadowNormalBias=O.normalBias,ee.shadowRadius=O.radius,ee.shadowMapSize=O.mapSize,ee.shadowCameraNear=O.camera.near,ee.shadowCameraFar=O.camera.far,n.pointShadow[d]=ee,n.pointShadowMap[d]=pe,n.pointShadowMatrix[d]=D.shadow.matrix,T++}n.point[d]=G,d++}else if(D.isHemisphereLight){let G=e.get(D);G.skyColor.copy(D.color).multiplyScalar(J),G.groundColor.copy(D.groundColor).multiplyScalar(J),n.hemi[b]=G,b++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let U=n.hash;(U.sunLength!==p||U.directionalLength!==m||U.pointLength!==d||U.spotLength!==x||U.rectAreaLength!==S||U.hemiLength!==b||U.numSunShadows!==g||U.numDirectionalShadows!==A||U.numPointShadows!==T||U.numSpotShadows!==_||U.numSpotMaps!==w||U.numLightProbes!==I)&&(n.sun.length=p,n.directional.length=m,n.spot.length=x,n.rectArea.length=S,n.point.length=d,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-F,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=I,U.sunLength=p,U.directionalLength=m,U.pointLength=d,U.spotLength=x,U.rectAreaLength=S,U.hemiLength=b,U.numSunShadows=g,U.numDirectionalShadows=A,U.numPointShadows=T,U.numSpotShadows=_,U.numSpotMaps=w,U.numLightProbes=I,n.version=ex++)}function c(l,h){let f=0,u=0,p=0,g=0,v=0,m=0,d=h.matrixWorldInverse;for(let x=0,S=l.length;x<S;x++){let b=l[x];if(b.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(d),f++}else if(b.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),u++}else if(b.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),g++}else if(b.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(d),o.identity(),r.copy(b.matrixWorld),r.premultiply(d),o.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(d),p++}else if(b.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(d),m++}}}return{setup:a,setupView:c,state:n}}function uu(i){let e=new nx(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function c(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function ix(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new uu(i),e.set(s,[a])):r>=o.length?(a=new uu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rx=`uniform sampler2D shadow_pass;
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
}`,ox=[new ae(1,0,0),new ae(-1,0,0),new ae(0,1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1)],ax=[new ae(0,-1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1),new ae(0,-1,0),new ae(0,-1,0)],du=new ft,dr=new ae,Hl=new ae;function lx(i,e,t){let n=new oi,s=new at,r=new at,o=new wt,a=new go,c=new xo,l={},h=t.maxTextureSize,f={[Ri]:Gt,[Gt]:Ri,[Jt]:Jt},u=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:sx,fragmentShader:rx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new un;g.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Et(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let d=this.type;this.render=function(T,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===rh&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let F=i.getRenderTarget(),I=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Vi),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let Q=d!==this.type;Q&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(z=>z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,z=T.length;D<z;D++){let J=T[D],Z=J.shadow;if(Z===void 0){Ke("WebGLShadowMap:",J,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let pe=Z.getFrameExtents();s.multiply(pe),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pe.x),s.x=r.x*pe.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pe.y),s.y=r.y*pe.y,Z.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=G,Z.map===null||Q===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===xs){if(J.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Nt(s.x,s.y,{format:Hn,type:mn,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),Z.map.texture.name=J.name+".shadowMap",Z.map.depthTexture=new dn(s.x,s.y,on),Z.map.depthTexture.name=J.name+".shadowMapDepth",Z.map.depthTexture.format=si,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Rt,Z.map.depthTexture.magFilter=Rt}else J.isPointLight?(Z.map=new pr(s.x),Z.map.depthTexture=new js(s.x,en)):(Z.map=new Nt(s.x,s.y),Z.map.depthTexture=new dn(s.x,s.y,en)),Z.map.depthTexture.name=J.name+".shadowMap",Z.map.depthTexture.format=si,this.type===sr?(Z.map.depthTexture.compareFunction=G?Pl:Il,Z.map.depthTexture.minFilter=Dt,Z.map.depthTexture.magFilter=Dt):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Rt,Z.map.depthTexture.magFilter=Rt);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let O=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();J.isPointLight!==!0&&Z.updateMatrices(J,w);let ee=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:w.layers;for(let de=0;de<O;de++){let se=Z.getCamera(de);if(J.isPointLight){let $=Z.camera,ge=Z.matrix,be=J.distance||$.far;be!==$.far&&($.far=be,$.updateProjectionMatrix()),dr.setFromMatrixPosition(J.matrixWorld),$.position.copy(dr),Hl.copy($.position),Hl.add(ox[de]),$.up.copy(ax[de]),$.lookAt(Hl),$.updateMatrixWorld(),ge.makeTranslation(-dr.x,-dr.y,-dr.z),du.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(du,$.coordinateSystem,$.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,de),i.clear();else{de===0&&(i.setRenderTarget(Z.map),i.clear());let $=Z.getViewport(de);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),Y.viewport(o)}n=Z.getFrustum(de),b(_,w,se,J,ee,this.type)}Z.isPointLightShadow!==!0&&this.type===xs&&x(Z,w),Z.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(F,I,U)};function x(T,_){let w=e.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Nt(s.x,s.y,{format:Hn,type:mn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,w,u,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,w,p,v,null)}function S(T,_,w,F){let I=null,U=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)I=U;else if(I=w.isPointLight===!0?c:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let Y=I.uuid,Q=_.uuid,D=l[Y];D===void 0&&(D={},l[Y]=D);let z=D[Q];z===void 0&&(z=I.clone(),D[Q]=z,_.addEventListener("dispose",A)),I=z}if(I.visible=_.visible,I.wireframe=_.wireframe,F===xs?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:f[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let Y=i.properties.get(I);Y.light=w}return I}function b(T,_,w,F,I,U){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===xs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let D=e.update(T),z=T.material;if(Array.isArray(z)){let J=D.groups;for(let Z=0,pe=J.length;Z<pe;Z++){let G=J[Z],O=z[G.materialIndex];if(O&&O.visible){let ee=S(T,O,F,U);T.onBeforeShadow(i,T,_,w,D,ee,G),i.renderBufferDirect(w,null,D,ee,T,G),T.onAfterShadow(i,T,_,w,D,ee,G)}}}else if(z.visible){let J=S(T,z,F,U);T.onBeforeShadow(i,T,_,w,D,J,null),i.renderBufferDirect(w,null,D,J,T,null),T.onAfterShadow(i,T,_,w,D,J,null)}}let Q=T.children;for(let D=0,z=Q.length;D<z;D++)b(Q[D],_,w,F,I,U)}function A(T){T.target.removeEventListener("dispose",A);for(let w in l){let F=l[w],I=T.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}}function cx(i,e){function t(){let P=!1,j=new wt,X=null,ue=new wt(0,0,0,0);return{setMask:function(ie){X!==ie&&!P&&(i.colorMask(ie,ie,ie,ie),X=ie)},setLocked:function(ie){P=ie},setClear:function(ie,te,Ae,Le,Me){Me===!0&&(ie*=Le,te*=Le,Ae*=Le),j.set(ie,te,Ae,Le),ue.equals(j)===!1&&(i.clearColor(ie,te,Ae,Le),ue.copy(j))},reset:function(){P=!1,X=null,ue.set(-1,0,0,0)}}}function n(){let P=!1,j=!1,X=null,ue=null,ie=null;return{setReversed:function(te){if(j!==te){let Ae=e.get("EXT_clip_control");te?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),j=te;let Le=ie;ie=null,this.setClear(Le)}},getReversed:function(){return j},setTest:function(te){te?Se(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(te){X!==te&&!P&&(i.depthMask(te),X=te)},setFunc:function(te){if(j&&(te=zh[te]),ue!==te){switch(te){case eo:i.depthFunc(i.NEVER);break;case to:i.depthFunc(i.ALWAYS);break;case no:i.depthFunc(i.LESS);break;case cs:i.depthFunc(i.LEQUAL);break;case io:i.depthFunc(i.EQUAL);break;case so:i.depthFunc(i.GEQUAL);break;case ro:i.depthFunc(i.GREATER);break;case oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=te}},setLocked:function(te){P=te},setClear:function(te){ie!==te&&(ie=te,j&&(te=1-te),i.clearDepth(te))},reset:function(){P=!1,X=null,ue=null,ie=null,j=!1}}}function s(){let P=!1,j=null,X=null,ue=null,ie=null,te=null,Ae=null,Le=null,Me=null;return{setTest:function(Oe){P||(Oe?Se(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(Oe){j!==Oe&&!P&&(i.stencilMask(Oe),j=Oe)},setFunc:function(Oe,it,De){(X!==Oe||ue!==it||ie!==De)&&(i.stencilFunc(Oe,it,De),X=Oe,ue=it,ie=De)},setOp:function(Oe,it,De){(te!==Oe||Ae!==it||Le!==De)&&(i.stencilOp(Oe,it,De),te=Oe,Ae=it,Le=De)},setLocked:function(Oe){P=Oe},setClear:function(Oe){Me!==Oe&&(i.clearStencil(Oe),Me=Oe)},reset:function(){P=!1,j=null,X=null,ue=null,ie=null,te=null,Ae=null,Le=null,Me=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},f={},u={},p=new WeakMap,g=[],v=null,m=!1,d=null,x=null,S=null,b=null,A=null,T=null,_=null,w=new Ze(0,0,0),F=0,I=!1,U=null,Y=null,Q=null,D=null,z=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,pe=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(G)[1]),Z=pe>=1):G.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Z=pe>=2);let O=null,ee={},de=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),$=new wt().fromArray(de),ge=new wt().fromArray(se);function be(P,j,X,ue){let ie=new Uint8Array(4),te=i.createTexture();i.bindTexture(P,te),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<X;Ae++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(j+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return te}let Ce={};Ce[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Se(i.DEPTH_TEST),o.setFunc(cs),oe(!1),_e(cl),Se(i.CULL_FACE),nt(Vi);function Se(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function ze(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Je(P,j){return u[P]!==j?(i.bindFramebuffer(P,j),u[P]=j,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=j),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=j),!0):!1}function Be(P,j){let X=g,ue=!1;if(P){X=p.get(j),X===void 0&&(X=[],p.set(j,X));let ie=P.textures;if(X.length!==ie.length||X[0]!==i.COLOR_ATTACHMENT0){for(let te=0,Ae=ie.length;te<Ae;te++)X[te]=i.COLOR_ATTACHMENT0+te;X.length=ie.length,ue=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,ue=!0);ue&&i.drawBuffers(X)}function rt(P){return v!==P?(i.useProgram(P),v=P,!0):!1}let tt={[Hi]:i.FUNC_ADD,[ah]:i.FUNC_SUBTRACT,[lh]:i.FUNC_REVERSE_SUBTRACT};tt[ch]=i.MIN,tt[hh]=i.MAX;let qe={[uh]:i.ZERO,[dh]:i.ONE,[fh]:i.SRC_COLOR,[dl]:i.SRC_ALPHA,[vh]:i.SRC_ALPHA_SATURATE,[xh]:i.DST_COLOR,[mh]:i.DST_ALPHA,[ph]:i.ONE_MINUS_SRC_COLOR,[fl]:i.ONE_MINUS_SRC_ALPHA,[_h]:i.ONE_MINUS_DST_COLOR,[gh]:i.ONE_MINUS_DST_ALPHA,[yh]:i.CONSTANT_COLOR,[Mh]:i.ONE_MINUS_CONSTANT_COLOR,[Sh]:i.CONSTANT_ALPHA,[bh]:i.ONE_MINUS_CONSTANT_ALPHA};function nt(P,j,X,ue,ie,te,Ae,Le,Me,Oe){if(P===Vi){m===!0&&(ze(i.BLEND),m=!1);return}if(m===!1&&(Se(i.BLEND),m=!0),P!==oh){if(P!==d||Oe!==I){if((x!==Hi||A!==Hi)&&(i.blendEquation(i.FUNC_ADD),x=Hi,A=Hi),Oe)switch(P){case Ii:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFunc(i.ONE,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",P);break}else switch(P){case Ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hl:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ul:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",P);break}S=null,b=null,T=null,_=null,w.set(0,0,0),F=0,d=P,I=Oe}return}ie=ie||j,te=te||X,Ae=Ae||ue,(j!==x||ie!==A)&&(i.blendEquationSeparate(tt[j],tt[ie]),x=j,A=ie),(X!==S||ue!==b||te!==T||Ae!==_)&&(i.blendFuncSeparate(qe[X],qe[ue],qe[te],qe[Ae]),S=X,b=ue,T=te,_=Ae),(Le.equals(w)===!1||Me!==F)&&(i.blendColor(Le.r,Le.g,Le.b,Me),w.copy(Le),F=Me),d=P,I=!1}function Pe(P,j){P.side===Jt?ze(i.CULL_FACE):Se(i.CULL_FACE);let X=P.side===Gt;j&&(X=!X),oe(X),P.blending===Ii&&P.transparent===!1?nt(Vi):nt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let ue=P.stencilWrite;a.setTest(ue),ue&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),we(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(P){U!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),U=P)}function _e(P){P!==ih?(Se(i.CULL_FACE),P!==Y&&(P===cl?i.cullFace(i.BACK):P===sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),Y=P}function Te(P){P!==Q&&(Z&&i.lineWidth(P),Q=P)}function we(P,j,X){P?(Se(i.POLYGON_OFFSET_FILL),(D!==j||z!==X)&&(D=j,z=X,o.getReversed()&&(j=-j,X=-X),i.polygonOffset(j,X))):ze(i.POLYGON_OFFSET_FILL)}function ve(P){P?Se(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function ye(P){P===void 0&&(P=i.TEXTURE0+J-1),O!==P&&(i.activeTexture(P),O=P)}function Fe(P,j,X){X===void 0&&(O===null?X=i.TEXTURE0+J-1:X=O);let ue=ee[X];ue===void 0&&(ue={type:void 0,texture:void 0},ee[X]=ue),(ue.type!==P||ue.texture!==j)&&(O!==X&&(i.activeTexture(X),O=X),i.bindTexture(P,j||Ce[P]),ue.type=P,ue.texture=j)}function N(){let P=ee[O];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ke(){try{i.compressedTexImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function xe(){try{i.texSubImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function me(){try{i.texSubImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function L(){try{i.compressedTexSubImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function q(){try{i.compressedTexSubImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function ne(){try{i.texStorage2D(...arguments)}catch(P){je("WebGLState:",P)}}function y(){try{i.texStorage3D(...arguments)}catch(P){je("WebGLState:",P)}}function M(){try{i.texImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function C(){try{i.texImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function k(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function R(P,j){f[P]!==j&&(i.pixelStorei(P,j),f[P]=j)}function B(P){$.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),$.copy(P))}function K(P){ge.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ge.copy(P))}function V(P,j){let X=l.get(j);X===void 0&&(X=new WeakMap,l.set(j,X));let ue=X.get(P);ue===void 0&&(ue=i.getUniformBlockIndex(j,P.name),i.uniformBlockBinding(j,ue,ue),X.set(P,ue))}function H(P,j,X){let ie=l.get(j).get(P);c[ie]!==X&&(i.bindBufferBase(i.UNIFORM_BUFFER,ie,X),c[ie]=X)}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},O=null,ee={},u={},c={},p=new WeakMap,g=[],v=null,m=!1,d=null,x=null,S=null,b=null,A=null,T=null,_=null,w=new Ze(0,0,0),F=0,I=!1,U=null,Y=null,Q=null,D=null,z=null,$.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Se,disable:ze,bindFramebuffer:Je,drawBuffers:Be,useProgram:rt,setBlending:nt,setMaterial:Pe,setFlipSided:oe,setCullFace:_e,setLineWidth:Te,setPolygonOffset:we,setScissorTest:ve,activeTexture:ye,bindTexture:Fe,unbindTexture:N,compressedTexImage2D:ke,compressedTexImage3D:Ee,texImage2D:M,texImage3D:C,pixelStorei:R,getParameter:k,updateUBOMapping:V,uniformBlockBinding:H,texStorage2D:ne,texStorage3D:y,texSubImage2D:xe,texSubImage3D:me,compressedTexSubImage2D:L,compressedTexSubImage3D:q,scissor:B,viewport:K,reset:he}}function hx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,h=new WeakMap,f=new Set,u,p=new WeakMap,g=new Set,v=new FinalizationRegistry(y=>g.delete(y)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(y,M){return m?new OffscreenCanvas(y,M):qs("canvas")}function x(y,M,C){let k=1,R=ne(y);if((R.width>C||R.height>C)&&(k=C/Math.max(R.width,R.height)),k<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let B=Math.floor(k*R.width),K=Math.floor(k*R.height);u===void 0&&(u=d(B,K));let V=M?d(B,K):u;return V.width=B,V.height=K,V.getContext("2d").drawImage(y,0,0,B,K),Ke("WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+B+"x"+K+")."),V}else return"data"in y&&Ke("WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),y;return y}function S(y){return y.generateMipmaps}function b(y){i.generateMipmap(y)}function A(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(y,M,C,k,R,B=!1){if(y!==null){if(i[y]!==void 0)return i[y];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let K;k&&(K=e.get("EXT_texture_norm16"),K||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=M;if(M===i.RED&&(C===i.FLOAT&&(V=i.R32F),C===i.HALF_FLOAT&&(V=i.R16F),C===i.UNSIGNED_BYTE&&(V=i.R8),C===i.UNSIGNED_SHORT&&K&&(V=K.R16_EXT),C===i.SHORT&&K&&(V=K.R16_SNORM_EXT)),M===i.RED_INTEGER&&(C===i.UNSIGNED_BYTE&&(V=i.R8UI),C===i.UNSIGNED_SHORT&&(V=i.R16UI),C===i.UNSIGNED_INT&&(V=i.R32UI),C===i.BYTE&&(V=i.R8I),C===i.SHORT&&(V=i.R16I),C===i.INT&&(V=i.R32I)),M===i.RG&&(C===i.FLOAT&&(V=i.RG32F),C===i.HALF_FLOAT&&(V=i.RG16F),C===i.UNSIGNED_BYTE&&(V=i.RG8),C===i.UNSIGNED_SHORT&&K&&(V=K.RG16_EXT),C===i.SHORT&&K&&(V=K.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(C===i.UNSIGNED_BYTE&&(V=i.RG8UI),C===i.UNSIGNED_SHORT&&(V=i.RG16UI),C===i.UNSIGNED_INT&&(V=i.RG32UI),C===i.BYTE&&(V=i.RG8I),C===i.SHORT&&(V=i.RG16I),C===i.INT&&(V=i.RG32I)),M===i.RGB_INTEGER&&(C===i.UNSIGNED_BYTE&&(V=i.RGB8UI),C===i.UNSIGNED_SHORT&&(V=i.RGB16UI),C===i.UNSIGNED_INT&&(V=i.RGB32UI),C===i.BYTE&&(V=i.RGB8I),C===i.SHORT&&(V=i.RGB16I),C===i.INT&&(V=i.RGB32I)),M===i.RGBA_INTEGER&&(C===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),C===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),C===i.UNSIGNED_INT&&(V=i.RGBA32UI),C===i.BYTE&&(V=i.RGBA8I),C===i.SHORT&&(V=i.RGBA16I),C===i.INT&&(V=i.RGBA32I)),M===i.RGB&&(C===i.UNSIGNED_SHORT&&K&&(V=K.RGB16_EXT),C===i.SHORT&&K&&(V=K.RGB16_SNORM_EXT),C===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),C===i.UNSIGNED_INT_10F_11F_11F_REV&&(V=i.R11F_G11F_B10F)),M===i.RGBA){let H=B?Ws:ut.getTransfer(R);C===i.FLOAT&&(V=i.RGBA32F),C===i.HALF_FLOAT&&(V=i.RGBA16F),C===i.UNSIGNED_BYTE&&(V=H===xt?i.SRGB8_ALPHA8:i.RGBA8),C===i.UNSIGNED_SHORT&&K&&(V=K.RGBA16_EXT),C===i.SHORT&&K&&(V=K.RGBA16_SNORM_EXT),C===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),C===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function _(y,M){let C;return y?M===null||M===en||M===Xi?C=i.DEPTH24_STENCIL8:M===on?C=i.DEPTH32F_STENCIL8:M===vs&&(C=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===en||M===Xi?C=i.DEPTH_COMPONENT24:M===on?C=i.DEPTH_COMPONENT32F:M===vs&&(C=i.DEPTH_COMPONENT16),C}function w(y,M){return S(y)===!0||y.isFramebufferTexture&&y.minFilter!==Rt&&y.minFilter!==Dt?Math.log2(Math.max(M.width,M.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?M.mipmaps.length:1}function F(y){let M=new WeakRef(y);n.get(y).__ref=M,g.add(M),v.register(y,M,M)}function I(y){let M=n.get(y).__ref;M!==void 0&&(g.delete(M),v.unregister(M))}function U(y){Q(y.target)}function Y(y){D(y.target)}function Q(y){y.removeEventListener("dispose",U),I(y),J(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&f.delete(y)}function D(y){y.removeEventListener("dispose",Y),I(y),pe(y)}function z(){for(let y of g){let M=y.deref();M!==void 0&&(M.isRenderTarget===!0?D(M):Q(M))}g.clear(),f.clear()}function J(y){let M=n.get(y);if(M.__webglInit===void 0)return;let C=y.source,k=p.get(C);if(k){let R=k[M.__cacheKey];R.usedTimes--,R.usedTimes===0&&Z(y),Object.keys(k).length===0&&p.delete(C)}n.remove(y)}function Z(y){let M=n.get(y);i.deleteTexture(M.__webglTexture);let C=y.source,k=p.get(C);delete k[M.__cacheKey],o.memory.textures--}function pe(y){let M=n.get(y);M.__depthDisposeCallback&&M.__depthDisposeCallback();let C=y.depthTexture;if(C&&C.renderTarget===y&&Q(C),y.isWebGLCubeRenderTarget)for(let R=0;R<6;R++){if(Array.isArray(M.__webglFramebuffer[R]))for(let B=0;B<M.__webglFramebuffer[R].length;B++)i.deleteFramebuffer(M.__webglFramebuffer[R][B]);else i.deleteFramebuffer(M.__webglFramebuffer[R]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[R])}else{if(Array.isArray(M.__webglFramebuffer))for(let R=0;R<M.__webglFramebuffer.length;R++)i.deleteFramebuffer(M.__webglFramebuffer[R]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let R=0;R<M.__webglColorRenderbuffer.length;R++)M.__webglColorRenderbuffer[R]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[R]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let k=y.textures;for(let R=0,B=k.length;R<B;R++){let K=n.get(k[R]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(k[R])}n.remove(y)}let G=0;function O(){G=0}function ee(){return G}function de(y){G=y}function se(){let y=G;return y>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,y}function $(y){let M=[];return M.push(y.wrapS),M.push(y.wrapT),M.push(y.wrapR||0),M.push(y.magFilter),M.push(y.minFilter),M.push(y.anisotropy),M.push(y.internalFormat),M.push(y.format),M.push(y.type),M.push(y.generateMipmaps),M.push(y.mipmapsAutoUpdate),M.push(y.premultiplyAlpha),M.push(y.flipY),M.push(y.unpackAlignment),M.push(y.colorSpace),M.join()}function ge(y,M){let C=n.get(y);if(y.isVideoTexture&&L(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&C.__version!==y.version){let k=y.image;if(k===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(C,y,M);return}}else y.isExternalTexture&&(C.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,C.__webglTexture,i.TEXTURE0+M)}function be(y,M){let C=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&C.__version!==y.version){Pe(C,y,M);return}else y.isExternalTexture&&(C.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,C.__webglTexture,i.TEXTURE0+M)}function Ce(y,M){let C=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&C.__version!==y.version){Pe(C,y,M);return}t.bindTexture(i.TEXTURE_3D,C.__webglTexture,i.TEXTURE0+M)}function Se(y,M){let C=n.get(y);if(y.version>0&&C.__version!==y.version){oe(C,y,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+M)}let ze={[ii]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[ao]:i.MIRRORED_REPEAT},Je={[Rt]:i.NEAREST,[Ah]:i.NEAREST_MIPMAP_NEAREST,[rr]:i.NEAREST_MIPMAP_LINEAR,[Dt]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[pn]:i.LINEAR_MIPMAP_LINEAR},Be={[Ih]:i.NEVER,[Ll]:i.ALWAYS,[Ph]:i.LESS,[Il]:i.LEQUAL,[Lh]:i.EQUAL,[Pl]:i.GEQUAL,[Dh]:i.GREATER,[Nh]:i.NOTEQUAL};function rt(y,M){if(M.type===on&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Dt||M.magFilter===Po||M.magFilter===rr||M.magFilter===pn||M.minFilter===Dt||M.minFilter===Po||M.minFilter===rr||M.minFilter===pn)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,ze[M.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,ze[M.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,ze[M.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,Je[M.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,Je[M.minFilter]),M.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Be[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Rt||M.minFilter!==rr&&M.minFilter!==pn||M.type===on&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let C=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,C.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function tt(y,M){let C=!1;y.__webglInit===void 0&&(y.__webglInit=!0,M.addEventListener("dispose",U),F(M));let k=M.source,R=p.get(k);R===void 0&&(R={},p.set(k,R));let B=$(M);if(B!==y.__cacheKey){R[B]===void 0&&(R[B]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,C=!0),R[B].usedTimes++;let K=R[y.__cacheKey];K!==void 0&&(R[y.__cacheKey].usedTimes--,K.usedTimes===0&&Z(M)),y.__cacheKey=B,y.__webglTexture=R[B].texture}return C}function qe(y,M,C){return Math.floor(Math.floor(y/C)/M)}function nt(y,M,C,k){let B=y.updateRanges;if(B.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,C,k,M.data);else{B.sort((P,j)=>P.start-j.start);let K=0;for(let P=1;P<B.length;P++){let j=B[K],X=B[P],ue=j.start+j.count,ie=qe(X.start,M.width,4),te=qe(j.start,M.width,4);X.start<=ue+1&&ie===te&&qe(X.start+X.count-1,M.width,4)===ie?j.count=Math.max(j.count,X.start+X.count-j.start):(++K,B[K]=X)}B.length=K+1;let V=t.getParameter(i.UNPACK_ROW_LENGTH),H=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let P=0,j=B.length;P<j;P++){let X=B[P],ue=Math.floor(X.start/4),ie=Math.ceil(X.count/4),te=ue%M.width,Ae=Math.floor(ue/M.width),Le=ie,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(i.TEXTURE_2D,0,te,Ae,Le,Me,C,k,M.data)}y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,V),t.pixelStorei(i.UNPACK_SKIP_PIXELS,H),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function Pe(y,M,C){let k=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(k=i.TEXTURE_3D);let R=tt(y,M),B=M.source;t.bindTexture(k,y.__webglTexture,i.TEXTURE0+C);let K=n.get(B);if(B.version!==K.__version||R===!0){if(t.activeTexture(i.TEXTURE0+C),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Me=ut.getPrimaries(ut.workingColorSpace),Oe=M.colorSpace===hi?null:ut.getPrimaries(M.colorSpace),it=M.colorSpace===hi||Me===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let H=x(M.image,!1,s.maxTextureSize);H=q(M,H);let he=r.convert(M.format,M.colorSpace),P=r.convert(M.type),j=T(M.internalFormat,he,P,M.normalized,M.colorSpace,M.isVideoTexture);rt(k,M);let X,ue=M.mipmaps,ie=M.isVideoTexture!==!0,te=K.__version===void 0||R===!0,Ae=B.dataReady,Le=w(M,H);if(M.isDepthTexture)j=_(M.format===ci,M.type),te&&(ie?t.texStorage2D(i.TEXTURE_2D,1,j,H.width,H.height):t.texImage2D(i.TEXTURE_2D,0,j,H.width,H.height,0,he,P,null));else if(M.isDataTexture)if(ue.length>0){ie&&te&&t.texStorage2D(i.TEXTURE_2D,Le,j,ue[0].width,ue[0].height);for(let Me=0,Oe=ue.length;Me<Oe;Me++)X=ue[Me],ie?Ae&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,X.width,X.height,he,P,X.data):t.texImage2D(i.TEXTURE_2D,Me,j,X.width,X.height,0,he,P,X.data);M.generateMipmaps=!1}else ie?(te&&t.texStorage2D(i.TEXTURE_2D,Le,j,H.width,H.height),Ae&&nt(M,H,he,P)):t.texImage2D(i.TEXTURE_2D,0,j,H.width,H.height,0,he,P,H.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ie&&te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,j,ue[0].width,ue[0].height,H.depth);for(let Me=0,Oe=ue.length;Me<Oe;Me++)if(X=ue[Me],M.format!==gn)if(he!==null)if(ie){if(Ae)if(M.layerUpdates.size>0){let it=Vl(X.width,X.height,M.format,M.type);for(let De of M.layerUpdates){let _t=X.data.subarray(De*it/X.data.BYTES_PER_ELEMENT,(De+1)*it/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,De,X.width,X.height,1,he,_t)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,X.width,X.height,H.depth,he,X.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,j,X.width,X.height,H.depth,0,X.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,X.width,X.height,H.depth,he,P,X.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,j,X.width,X.height,H.depth,0,he,P,X.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ie&&te&&t.texStorage2D(i.TEXTURE_2D,Le,j,ue[0].width,ue[0].height);for(let Me=0,Oe=ue.length;Me<Oe;Me++)X=ue[Me],M.format!==gn?he!==null?ie?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,X.width,X.height,he,X.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,j,X.width,X.height,0,X.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?Ae&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,X.width,X.height,he,P,X.data):t.texImage2D(i.TEXTURE_2D,Me,j,X.width,X.height,0,he,P,X.data)}else if(M.isDataArrayTexture)if(ie){if(te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,j,H.width,H.height,H.depth),Ae)if(M.layerUpdates.size>0){let Me=Vl(H.width,H.height,M.format,M.type);for(let Oe of M.layerUpdates){let it=H.data.subarray(Oe*Me/H.data.BYTES_PER_ELEMENT,(Oe+1)*Me/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,H.width,H.height,1,he,P,it)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,he,P,H.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,j,H.width,H.height,H.depth,0,he,P,H.data);else if(M.isData3DTexture)ie?(te&&t.texStorage3D(i.TEXTURE_3D,Le,j,H.width,H.height,H.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,he,P,H.data)):t.texImage3D(i.TEXTURE_3D,0,j,H.width,H.height,H.depth,0,he,P,H.data);else if(M.isFramebufferTexture){if(te)if(ie)t.texStorage2D(i.TEXTURE_2D,Le,j,H.width,H.height);else{let Me=H.width,Oe=H.height;for(let it=0;it<Le;it++)t.texImage2D(i.TEXTURE_2D,it,j,Me,Oe,0,he,P,null),Me>>=1,Oe>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),H.parentNode!==Me){Me.appendChild(H),f.add(M),Me.onpaint=Oe=>{let it=Oe.changedElements;for(let De of f)it.includes(De.image)&&(De.needsUpdate=!0)},Me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,H);else{let it=i.RGBA,De=i.RGBA,_t=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,it,De,_t,H)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ie&&te){let Me=ne(ue[0]);t.texStorage2D(i.TEXTURE_2D,Le,j,Me.width,Me.height)}for(let Me=0,Oe=ue.length;Me<Oe;Me++)X=ue[Me],ie?Ae&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,he,P,X):t.texImage2D(i.TEXTURE_2D,Me,j,he,P,X);M.generateMipmaps=!1}else if(ie){if(te){let Me=ne(H);t.texStorage2D(i.TEXTURE_2D,Le,j,Me.width,Me.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,P,H)}else t.texImage2D(i.TEXTURE_2D,0,j,he,P,H);S(M)&&M.mipmapsAutoUpdate===!0&&b(k),K.__version=B.version,M.onUpdate&&M.onUpdate(M)}y.__version=M.version}function oe(y,M,C){if(M.image.length!==6)return;let k=tt(y,M),R=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+C);let B=n.get(R);if(R.version!==B.__version||k===!0){t.activeTexture(i.TEXTURE0+C);let K=ut.getPrimaries(ut.workingColorSpace),V=M.colorSpace===hi?null:ut.getPrimaries(M.colorSpace),H=M.colorSpace===hi||K===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let he=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,j=[];for(let De=0;De<6;De++)!he&&!P?j[De]=x(M.image[De],!0,s.maxCubemapSize):j[De]=P?M.image[De].image:M.image[De],j[De]=q(M,j[De]);let X=j[0],ue=r.convert(M.format,M.colorSpace),ie=r.convert(M.type),te=T(M.internalFormat,ue,ie,M.normalized,M.colorSpace),Ae=M.isVideoTexture!==!0,Le=B.__version===void 0||k===!0,Me=R.dataReady,Oe=w(M,X);rt(i.TEXTURE_CUBE_MAP,M);let it;if(M.isDepthTexture){if(te=_(M.format===ci,M.type),Le)if(Ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,te,X.width,X.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,te,X.width,X.height,0,ue,ie,null)}else if(he){Ae&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,te,X.width,X.height);for(let De=0;De<6;De++){it=j[De].mipmaps;for(let _t=0;_t<it.length;_t++){let Ot=it[_t];M.format!==gn?ue!==null?Ae?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,_t,0,0,Ot.width,Ot.height,ue,Ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,_t,te,Ot.width,Ot.height,0,Ot.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,_t,0,0,Ot.width,Ot.height,ue,ie,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,_t,te,Ot.width,Ot.height,0,ue,ie,Ot.data)}}}else{if(it=M.mipmaps,Ae&&Le){it.length>0&&Oe++;let De=ne(j[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,te,De.width,De.height)}for(let De=0;De<6;De++)if(P){Ae?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,j[De].width,j[De].height,ue,ie,j[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,te,j[De].width,j[De].height,0,ue,ie,j[De].data);for(let _t=0;_t<it.length;_t++){let xi=it[_t].image[De].image;Ae?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,_t+1,0,0,xi.width,xi.height,ue,ie,xi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,_t+1,te,xi.width,xi.height,0,ue,ie,xi.data)}}else{Ae?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,ue,ie,j[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,te,ue,ie,j[De]);for(let _t=0;_t<it.length;_t++){let Ot=it[_t];Ae?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,_t+1,0,0,ue,ie,Ot.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,_t+1,te,ue,ie,Ot.image[De])}}}S(M)&&M.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),B.__version=R.version,M.onUpdate&&M.onUpdate(M)}y.__version=M.version}function _e(y,M,C,k,R,B){let K=r.convert(C.format,C.colorSpace),V=r.convert(C.type),H=T(C.internalFormat,K,V,C.normalized,C.colorSpace),he=n.get(M),P=n.get(C);if(P.__renderTarget=M,!he.__hasExternalTextures){let j=Math.max(1,M.width>>B),X=Math.max(1,M.height>>B);R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?t.texImage3D(R,B,H,j,X,M.depth,0,K,V,null):t.texImage2D(R,B,H,j,X,0,K,V,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),me(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,R,P.__webglTexture,0,xe(M)):(R===i.TEXTURE_2D||R>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&R<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,R,P.__webglTexture,B),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(y,M,C){if(i.bindRenderbuffer(i.RENDERBUFFER,y),M.depthBuffer){let k=M.depthTexture,R=k&&k.isDepthTexture?k.type:null,B=_(M.stencilBuffer,R),K=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(M),B,M.width,M.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(M),B,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,B,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,y)}else{let k=M.textures;for(let R=0;R<k.length;R++){let B=k[R],K=r.convert(B.format,B.colorSpace),V=r.convert(B.type),H=T(B.internalFormat,K,V,B.normalized,B.colorSpace);me(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(M),H,M.width,M.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(M),H,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,H,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(y,M,C){let k=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let R=n.get(M.depthTexture);R.__renderTarget=M;let B=k?M.depthTexture.image[0]:M.depthTexture.image;(!R.__webglTexture||B.width!==M.width||B.height!==M.height)&&(B.width=M.width,B.height=M.height,M.depthTexture.needsUpdate=!0),k?Se(M.depthTexture,0):ge(M.depthTexture,0);let K=R.__webglTexture,V=xe(M),H=k?i.TEXTURE_CUBE_MAP_POSITIVE_X+C:i.TEXTURE_2D,he=M.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===si)me(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,H,K,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,he,H,K,0);else if(M.depthTexture.format===ci)me(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,H,K,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,he,H,K,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ve(y){let M=n.get(y),C=y.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==y.depthTexture){let k=y.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),k){let R=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,k.removeEventListener("dispose",R)};k.addEventListener("dispose",R),M.__depthDisposeCallback=R}M.__boundDepthTexture=k}if(y.depthTexture&&!M.__autoAllocateDepthBuffer)if(C)for(let k=0;k<6;k++)we(M.__webglFramebuffer[k],y,k);else y.texture.mipmaps.length>0?we(M.__webglFramebuffer[0],y,0):we(M.__webglFramebuffer,y,0);else if(C){M.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[k]),M.__webglDepthbuffer[k]===void 0)M.__webglDepthbuffer[k]=i.createRenderbuffer(),Te(M.__webglDepthbuffer[k],y,!1);else{let R=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=M.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,R,i.RENDERBUFFER,B)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Te(M.__webglDepthbuffer,y,!1);else{let R=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,R,i.RENDERBUFFER,B)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(y,M,C){let k=n.get(y);M!==void 0&&_e(k.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),C!==void 0&&ve(y)}function Fe(y){let M=y.texture,C=n.get(y),k=n.get(M);y.addEventListener("dispose",Y),F(y);let R=y.textures,B=y.isWebGLCubeRenderTarget===!0,K=R.length>1;if(K||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=M.version,o.memory.textures++),B){C.__webglFramebuffer=[];for(let V=0;V<6;V++)if(M.mipmaps.length>0){C.__webglFramebuffer[V]=[];for(let H=0;H<M.mipmaps.length;H++)C.__webglFramebuffer[V][H]=i.createFramebuffer()}else C.__webglFramebuffer[V]=i.createFramebuffer()}else{if(M.mipmaps.length>0){C.__webglFramebuffer=[];for(let V=0;V<M.mipmaps.length;V++)C.__webglFramebuffer[V]=i.createFramebuffer()}else C.__webglFramebuffer=i.createFramebuffer();if(K)for(let V=0,H=R.length;V<H;V++){let he=n.get(R[V]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),o.memory.textures++)}if(y.samples>0&&me(y)===!1){C.__webglMultisampledFramebuffer=i.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let V=0;V<R.length;V++){let H=R[V];C.__webglColorRenderbuffer[V]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,C.__webglColorRenderbuffer[V]);let he=r.convert(H.format,H.colorSpace),P=r.convert(H.type),j=T(H.internalFormat,he,P,H.normalized,H.colorSpace,y.isXRRenderTarget===!0),X=xe(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,j,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,C.__webglColorRenderbuffer[V])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(C.__webglDepthRenderbuffer=i.createRenderbuffer(),Te(C.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(B){t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),rt(i.TEXTURE_CUBE_MAP,M);for(let V=0;V<6;V++)if(M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)_e(C.__webglFramebuffer[V][H],y,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,H);else _e(C.__webglFramebuffer[V],y,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);S(M)?b(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(K){for(let V=0,H=R.length;V<H;V++){let he=R[V],P=n.get(he),j=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(j=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,P.__webglTexture),rt(j,he),_e(C.__webglFramebuffer,y,he,i.COLOR_ATTACHMENT0+V,j,0),S(he)&&b(j)}t.unbindTexture()}else{let V=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(V=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(V,k.__webglTexture),rt(V,M),M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)_e(C.__webglFramebuffer[H],y,M,i.COLOR_ATTACHMENT0,V,H);else _e(C.__webglFramebuffer,y,M,i.COLOR_ATTACHMENT0,V,0);S(M)?b(V):M.mipmaps.length>0&&i.texParameteri(V,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&ve(y)}function N(y){let M=y.textures;for(let C=0,k=M.length;C<k;C++){let R=M[C];if(S(R)&&R.mipmapsAutoUpdate===!0){let B=A(y),K=n.get(R).__webglTexture;t.bindTexture(B,K),b(B),t.unbindTexture()}}}let ke=[];function Ee(y){if(y.samples>0){if(me(y)===!1){let M=y.textures,C=y.width,k=y.height,R=i.COLOR_BUFFER_BIT,B=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=n.get(y),V=M.length>1;if(V)for(let he=0;he<M.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let he=0;he<M.length;he++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(R|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(R|=i.STENCIL_BUFFER_BIT)),V){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,K.__webglColorRenderbuffer[he]);let P=n.get(M[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,C,k,0,0,C,k,R,i.NEAREST),c===!0&&(ke.length=0,ke.push(i.COLOR_ATTACHMENT0+he),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&ke.push(B),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),V)for(let he=0;he<M.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,K.__webglColorRenderbuffer[he]);let P=n.get(M[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&c){let M=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function xe(y){return Math.min(s.maxSamples,y.samples)}function me(y){let M=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function L(y){let M=o.render.frame;h.get(y)!==M&&(h.set(y,M),y.update())}function q(y,M){let C=y.colorSpace,k=y.format,R=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||C!==Hs&&C!==hi&&(ut.getTransfer(C)===xt?(k!==gn||R!==jt)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",C)),M}function ne(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(l.width=y.naturalWidth||y.width,l.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(l.width=y.displayWidth,l.height=y.displayHeight):(l.width=y.width,l.height=y.height),l}this.allocateTextureUnit=se,this.resetTextureUnits=O,this.getTextureUnits=ee,this.setTextureUnits=de,this.setTexture2D=ge,this.setTexture2DArray=be,this.setTexture3D=Ce,this.setTextureCube=Se,this.rebindTextures=ye,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=me,this.dispose=z}function ux(i,e){function t(n,s=hi){let r,o=ut.getTransfer(s);if(n===jt)return i.UNSIGNED_BYTE;if(n===Do)return i.UNSIGNED_SHORT_4_4_4_4;if(n===No)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Al)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bl)return i.BYTE;if(n===wl)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===Lo)return i.INT;if(n===en)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===El)return i.ALPHA;if(n===Cl)return i.RGB;if(n===gn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===Uo)return i.RED;if(n===Fo)return i.RED_INTEGER;if(n===Hn)return i.RG;if(n===Oo)return i.RG_INTEGER;if(n===Bo)return i.RGBA_INTEGER;if(n===or||n===ar||n===lr||n===cr)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zo||n===ko||n===Vo||n===Go)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ho||n===Wo||n===Xo||n===qo||n===Yo||n===hr||n===Zo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ho||n===Wo)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xo)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===qo)return r.COMPRESSED_R11_EAC;if(n===Yo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===hr)return r.COMPRESSED_RG11_EAC;if(n===Zo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jo||n===Ko||n===$o||n===Qo||n===jo||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jo)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qo)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jo)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ea)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ta)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===na)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ia)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sa)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ra)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oa)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===aa)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===la)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ca||n===ha||n===ua)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ca)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===da||n===fa||n===ur||n===pa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===da)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ur)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var dx=`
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

}`,Kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new er(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ct({vertexShader:dx,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$l=class extends kn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new Kl,d={},x=t.getContextAttributes(),S=null,b=null,A=[],T=[],_=new at,w=null,F=null,I=new Qt;I.viewport=new wt;let U=new Qt;U.viewport=new wt;let Y=[I,U],Q=new Co,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ge=A[$];return ge===void 0&&(ge=new fs,A[$]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function($){let ge=A[$];return ge===void 0&&(ge=new fs,A[$]=ge),ge.getGripSpace()},this.getHand=function($){let ge=A[$];return ge===void 0&&(ge=new fs,A[$]=ge),ge.getHandSpace()};function J($){let ge=T.indexOf($.inputSource);if(ge===-1)return;let be=A[ge];be!==void 0&&(be.update($.inputSource,$.frame,l||o),be.dispatchEvent({type:$.type,data:$.inputSource}))}function Z(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",pe);for(let $=0;$<A.length;$++){let ge=T[$];ge!==null&&(T[$]=null,A[$].disconnect(ge))}D=null,z=null,m.reset();for(let $ in d)delete d[$];if(e.setRenderTarget(S),p=null,u=null,f=null,s=null,b=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),F!==null){let $=F.camera;$.fov=F.fov,$.zoom=F.zoom,$.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",pe),x.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ce=null,Se=null;x.depth&&(Se=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=x.stencil?ci:si,Ce=x.stencil?Xi:en);let ze={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ze),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Nt(u.textureWidth,u.textureHeight,{format:gn,type:jt,depthTexture:new dn(u.textureWidth,u.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let be={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Nt(p.framebufferWidth,p.framebufferHeight,{format:gn,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function pe($){for(let ge=0;ge<$.removed.length;ge++){let be=$.removed[ge],Ce=T.indexOf(be);Ce>=0&&(T[Ce]=null,A[Ce].disconnect(be))}for(let ge=0;ge<$.added.length;ge++){let be=$.added[ge],Ce=T.indexOf(be);if(Ce===-1){for(let ze=0;ze<A.length;ze++)if(ze>=T.length){T.push(be),Ce=ze;break}else if(T[ze]===null){T[ze]=be,Ce=ze;break}if(Ce===-1)break}let Se=A[Ce];Se&&Se.connect(be)}}function G($,ge){ge===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ge.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ge=$.near,be=$.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(be=m.depthFar)),Q.near=U.near=I.near=ge,Q.far=U.far=I.far=be,(D!==Q.near||z!==Q.far)&&(s.updateRenderState({depthNear:Q.near,depthFar:Q.far}),D=Q.near,z=Q.far),Q.layers.mask=$.layers.mask|6,I.layers.mask=Q.layers.mask&-5,U.layers.mask=Q.layers.mask&-3;let Ce=$.parent,Se=Q.cameras;G(Q,Ce);for(let ze=0;ze<Se.length;ze++)G(Se[ze],Ce);Q.projectionMatrix.copy(I.projectionMatrix),Q.projectionMatrixInverse.copy(I.projectionMatrixInverse),F===null&&$.isPerspectiveCamera&&(F={camera:$,fov:$.fov,zoom:$.zoom}),O($,Q,Ce)};function O($,ge,be){be===null?$.matrix.copy(ge.matrixWorld):($.matrix.copy(be.matrixWorld),$.matrix.invert(),$.matrix.multiply(ge.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ge.projectionMatrix),$.projectionMatrixInverse.copy(ge.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=us*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function($){c=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Q)},this.getCameraTexture=function($){return d[$]};let ee=null;function de($,ge){if(h=ge.getViewerPose(l||o),g=ge,h!==null){let be=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Ce=!1;be.length!==Q.cameras.length&&(Q.cameras.length=0,Ce=!0);for(let Be=0;Be<be.length;Be++){let rt=be[Be],tt=null;if(p!==null)tt=p.getViewport(rt);else{let nt=f.getViewSubImage(u,rt);tt=nt.viewport,Be===0&&(e.setRenderTargetTextures(b,nt.colorTexture,nt.depthStencilTexture),e.setRenderTarget(b))}let qe=Y[Be];qe===void 0&&(qe=new Qt,qe.layers.enable(Be),qe.viewport=new wt,Y[Be]=qe),qe.matrix.fromArray(rt.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(rt.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(tt.x,tt.y,tt.width,tt.height),Be===0&&(Q.matrix.copy(qe.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),Ce===!0&&Q.cameras.push(qe)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Be=f.getDepthInformation(be[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,s.renderState)}if(Se&&Se.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let Be=0;Be<be.length;Be++){let rt=be[Be].camera;if(rt){let tt=d[rt];tt||(tt=new er,d[rt]=tt);let qe=f.getCameraImage(rt);tt.sourceTexture=qe}}}}for(let be=0;be<A.length;be++){let Ce=T[be],Se=A[be];Ce!==null&&Se!==void 0&&Se.update(Ce,ge,l||o)}ee&&ee($,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),g=null}let se=new fu;se.setAnimationLoop(de),this.setAnimationLoop=function($){ee=$},this.dispose=function(){}}},px=new ft,bu=new Qe;bu.set(-1,0,0,0,1,0,0,0,1);function mx(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Bl(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,x,S,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,b)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,x,S):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Gt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Gt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let x=e.get(d),S=x.envMap,b=x.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(bu),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,x,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*x,m.scale.value=S*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,x){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Gt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let x=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gx(i,e,t,n){let s={},r={};function o(x,S){let b=S.program;n.uniformBlockBinding(x,b,s[x.id])}function a(x,S){let b=s[x.id];b===void 0&&(g(x),b=c(x),s[x.id]=b,x.addEventListener("dispose",m));let A=S.program;n.updateUBOMapping(x,A);let T=e.render.frame;r[x.id]!==T&&(l(x),r[x.id]=T)}function c(x){let S=i.createBuffer(),b=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,b,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(x){let S=s[x.id],b=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,_=b.length;T<_;T++){let w=b[T];if(Array.isArray(w))for(let F=0,I=w.length;F<I;F++)h(w[F],T,F,A);else h(w,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,S,b,A){if(u(x,S,b,A)===!0){let T=x.__offset,_=x.value;if(Array.isArray(_)){let w=0;for(let F=0;F<_.length;F++){let I=_[F],U=v(I,!0);f(I,x.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}function f(x,S,b){typeof x=="number"||typeof x=="boolean"?S[b]=x:x.isMatrix3?(S[b]=x.elements[0],S[b+1]=x.elements[1],S[b+2]=x.elements[2],S[b+3]=0,S[b+4]=x.elements[3],S[b+5]=x.elements[4],S[b+6]=x.elements[5],S[b+7]=0,S[b+8]=x.elements[6],S[b+9]=x.elements[7],S[b+10]=x.elements[8],S[b+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-b),b):x.toArray(S,b)}function u(x,S,b,A){let T=x.value,_=S+"_"+b;if(Array.isArray(T)){A[_]===void 0&&(A[_]=[]);let w=A[_],F=!1;for(let I=0;I<T.length;I++)p(T[I],w,I)===!0&&(F=!0);return F}return p(T,A,_)}function p(x,S,b){if(S[b]===void 0)return typeof x=="number"||typeof x=="boolean"?S[b]=x:ArrayBuffer.isView(x)?S[b]=x.slice():S[b]=x.clone(),!0;{let A=S[b];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return S[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function g(x){let S=x.uniforms,b=0,A=16;for(let _=0,w=S.length;_<w;_++){let F=Array.isArray(S[_])?S[_]:[S[_]];for(let I=0,U=F.length;I<U;I++){let Y=F[I],Q=Array.isArray(Y.value)?Y.value:[Y.value],D=Array.isArray(S[_])||Array.isArray(Y.value),z=b;for(let Z=0,pe=Q.length;Z<pe;Z++){let G=Q[Z],O=v(G,D),ee=b%A,de=ee%O.boundary,se=ee+de;b+=de,se!==0&&A-se<O.storage&&(b+=A-se),Z===0&&(z=b),b+=O.storage}let J=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new J((b-z)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=z}}let T=b%A;return T>0&&(b+=A-T),x.__size=b,x.__cache={},this}function v(x,S){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(x){let S=x.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:d}}var xx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wn=null;function _x(){return Wn===null&&(Wn=new Dn(xx,16,16,Hn,mn),Wn.name="DFG_LUT",Wn.minFilter=Dt,Wn.magFilter=Dt,Wn.wrapS=zn,Wn.wrapT=zn,Wn.generateMipmaps=!1,Wn.needsUpdate=!0),Wn}var _a=class{constructor(e={}){let{canvas:t=Fh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=jt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=p,m=new Set([Bo,Oo,Fo]),d=new Set([jt,en,vs,Xi,Do,No]),x=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},A=null,T=null,_=[],w=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,Y=null,Q=null,D=null,z=null;this._outputColorSpace=hn;let J=0,Z=0,pe=null,G=-1,O=null,ee=new wt,de=new wt,se=null,$=new Ze(0),ge=0,be=t.width,Ce=t.height,Se=1,ze=null,Je=null,Be=new wt(0,0,be,Ce),rt=new wt(0,0,be,Ce),tt=!1,qe=new oi,nt=new fo,Pe=!1,oe=!1,_e=new ft,Te=new ae,we=new wt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function Fe(){return pe===null?Se:1}let N=n;function ke(E,W){return t.getContext(E,W)}let Ee,xe,me,L,q,ne,y,M,C,k,R,B,K,V,H,he,P,j,X,ue,ie,te,Ae;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",De,!1),N===null){let W="webgl2";if(N=ke(W,E),N===null)throw ke(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(E){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",De,!1),je("WebGLRenderer: "+E.message),E}function Le(){Ee=new Rg(N),Ee.init(),ie=new ux(N,Ee),xe=new _g(N,Ee,e,ie),me=new cx(N,Ee),xe.reversedDepthBuffer&&u&&me.buffers.depth.setReversed(!0),Q=N.createFramebuffer(),D=N.createFramebuffer(),z=N.createFramebuffer(),L=new Lg(N),q=new J0,ne=new hx(N,Ee,me,q,xe,ie,L),y=new Cg(I),M=new Nf(N),te=new gg(N,M),C=new Ig(N,M,L,te),k=new Ng(N,C,M,te,L),j=new Dg(N,xe,ne),H=new vg(q),R=new Z0(I,y,Ee,xe,te,H),B=new mx(I,q),K=new $0,V=new ix(Ee),P=new mg(I,y,me,k,g,c),he=new lx(I,k,xe),Ae=new gx(N,L,xe,me),X=new xg(N,Ee,L),ue=new Pg(N,Ee,L),L.programs=R.programs,I.capabilities=xe,I.extensions=Ee,I.properties=q,I.renderLists=K,I.shadowMap=he,I.state=me,I.info=L}v!==jt&&(F=new Fg(v,t.width,t.height,a,s,r));let Me=new $l(I,N);this.xr=Me,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=Ee.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ee.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(E){E!==void 0&&(Se=E,this.setSize(be,Ce,!1))},this.getSize=function(E){return E.set(be,Ce)},this.setSize=function(E,W,fe=!0){if(Me.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}be=E,Ce=W,t.width=Math.floor(E*Se),t.height=Math.floor(W*Se),fe===!0&&(t.style.width=E+"px",t.style.height=W+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,E,W)},this.getDrawingBufferSize=function(E){return E.set(be*Se,Ce*Se).floor()},this.setDrawingBufferSize=function(E,W,fe){be=E,Ce=W,Se=fe,t.width=Math.floor(E*fe),t.height=Math.floor(W*fe),this.setViewport(0,0,E,W)},this.setEffects=function(E){if(v===jt){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let W=0;W<E.length;W++)if(E[W].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ee)},this.getViewport=function(E){return E.copy(Be)},this.setViewport=function(E,W,fe,re){E.isVector4?Be.set(E.x,E.y,E.z,E.w):Be.set(E,W,fe,re),me.viewport(ee.copy(Be).multiplyScalar(Fe()).round())},this.getScissor=function(E){return E.copy(rt)},this.setScissor=function(E,W,fe,re){E.isVector4?rt.set(E.x,E.y,E.z,E.w):rt.set(E,W,fe,re),me.scissor(de.copy(rt).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(E){me.setScissorTest(tt=E)},this.setOpaqueSort=function(E){ze=E},this.setTransparentSort=function(E){Je=E},this.getClearColor=function(E){return E.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(E=!0,W=!0,fe=!0){let re=0;if(E){let le=!1;if(pe!==null){let Ie=pe.texture.format;le=m.has(Ie)}if(le){let Ie=pe.texture.type,Ge=d.has(Ie),Re=P.getClearColor(),Ue=P.getClearAlpha(),Xe=Re.r,st=Re.g,ct=Re.b;Ge?(x[0]=Xe,x[1]=st,x[2]=ct,x[3]=Ue,N.clearBufferuiv(N.COLOR,0,x)):(S[0]=Xe,S[1]=st,S[2]=ct,S[3]=Ue,N.clearBufferiv(N.COLOR,0,S))}else re|=N.COLOR_BUFFER_BIT}W&&(re|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(re|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&N.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),Y=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",De,!1),P.dispose(),K.dispose(),V.dispose(),ne.dispose(),q.dispose(),y.dispose(),k.dispose(),C.dispose(),te.dispose(),Ae.dispose(),R.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",bc),Me.removeEventListener("sessionend",wc),Di.stop()};function Oe(E){E.preventDefault(),Nl("WebGLRenderer: Context Lost."),U=!0}function it(){Nl("WebGLRenderer: Context Restored."),U=!1;let E=L.autoReset,W=he.enabled,fe=he.autoUpdate,re=he.needsUpdate,le=he.type;Le(),L.autoReset=E,he.enabled=W,he.autoUpdate=fe,he.needsUpdate=re,he.type=le}function De(E){je("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function _t(E){let W=E.target;W.removeEventListener("dispose",_t),Ot(W)}function Ot(E){xi(E),q.remove(E)}function xi(E){let W=q.get(E).programs;W!==void 0&&(W.forEach(function(fe){R.releaseProgram(fe)}),E.isShaderMaterial&&R.releaseShaderCache(E))}this.renderBufferDirect=function(E,W,fe,re,le,Ie){W===null&&(W=ve);let Ge=le.isMesh&&le.matrixWorld.determinantAffine()<0,Re=Dd(E,W,fe,re,le);me.setMaterial(re,Ge);let Ue=fe.index,Xe=1;if(re.wireframe===!0){if(Ue=C.getWireframeAttribute(fe),Ue===void 0)return;Xe=2}let st=fe.drawRange,ct=fe.attributes.position,He=st.start*Xe,ht=(st.start+st.count)*Xe;Ie!==null&&(He=Math.max(He,Ie.start*Xe),ht=Math.min(ht,(Ie.start+Ie.count)*Xe)),Ue!==null?(He=Math.max(He,0),ht=Math.min(ht,Ue.count)):ct!=null&&(He=Math.max(He,0),ht=Math.min(ht,ct.count));let It=ht-He;if(It<0||It===1/0)return;te.setup(le,re,Re,fe,Ue);let Mt,yt=X;if(Ue!==null&&(Mt=M.get(Ue),yt=ue,yt.setIndex(Mt)),le.isMesh)re.wireframe===!0?(me.setLineWidth(re.wireframeLinewidth*Fe()),yt.setMode(N.LINES)):yt.setMode(N.TRIANGLES);else if(le.isLine){let Wt=re.linewidth;Wt===void 0&&(Wt=1),me.setLineWidth(Wt*Fe()),le.isLineSegments?yt.setMode(N.LINES):le.isLineLoop?yt.setMode(N.LINE_LOOP):yt.setMode(N.LINE_STRIP)}else le.isPoints?yt.setMode(N.POINTS):le.isSprite&&yt.setMode(N.TRIANGLES);if(le.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))yt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let Wt=le._multiDrawStarts,We=le._multiDrawCounts,$t=le._multiDrawCount,gt=Ue?M.get(Ue).bytesPerElement:1,Ni=q.get(re).currentProgram.getUniforms();for(let Xt=0;Xt<$t;Xt++)Ni.setValue(N,"_gl_DrawID",Xt),yt.render(Wt[Xt]/gt,We[Xt])}else if(le.isInstancedMesh)yt.renderInstances(He,It,le.count);else if(fe.isInstancedBufferGeometry){let Wt=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,We=Math.min(fe.instanceCount,Wt);yt.renderInstances(He,It,We)}else yt.render(He,It)};function Sc(E,W,fe,re){Y!==null&&E.isNodeMaterial&&Y.setObject(re,E),Pe===!0&&H.setState(E,fe,!1),E.transparent===!0&&E.side===Jt&&E.forceSinglePass===!1?(E.side=Gt,E.needsUpdate=!0,Ls(E,W,re),E.side=Ri,E.needsUpdate=!0,Ls(E,W,re),E.side=Jt):Ls(E,W,re)}this.compile=function(E,W,fe=null){fe===null&&(fe=E),Y!==null&&Y.renderStart(E,W,fe),T=V.get(fe),T.init(W),w.push(T),fe.traverseVisible(function(le){le.isLight&&le.layers.test(W.layers)&&(T.pushLight(le),le.castShadow&&T.pushShadow(le))}),E!==fe&&E.traverseVisible(function(le){le.isLight&&le.layers.test(W.layers)&&(T.pushLight(le),le.castShadow&&T.pushShadow(le))}),T.setupLights(),Y!==null&&Y.updateLights(T.state.lightsArray),oe=this.localClippingEnabled,Pe=H.init(this.clippingPlanes,oe),Pe===!0&&H.setGlobalState(this.clippingPlanes,W),Y!==null&&he.render(T.state.shadowsArray,fe,W);let re=new Set;return E.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let Ie=le.material;if(Ie)if(Array.isArray(Ie))for(let Ge=0;Ge<Ie.length;Ge++){let Re=Ie[Ge];Sc(Re,fe,W,le),re.add(Re)}else Sc(Ie,fe,W,le),re.add(Ie)}),T=w.pop(),Y!==null&&Y.renderEnd(),re},this.compileAsync=function(E,W,fe=null){let re=this.compile(E,W,fe);return new Promise(le=>{function Ie(){if(re.forEach(function(Ge){let Ue=q.get(Ge).currentProgram;(Ue===void 0||Ue.isReady())&&re.delete(Ge)}),re.size===0){le(E);return}setTimeout(Ie,10)}Ee.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Fa=null;function Pd(E){Fa&&Fa(E)}function bc(){Di.stop()}function wc(){Di.start()}let Di=new fu;Di.setAnimationLoop(Pd),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(E){Fa=E,Me.setAnimationLoop(E),E===null?Di.stop():Di.start()},Me.addEventListener("sessionstart",bc),Me.addEventListener("sessionend",wc),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;Y!==null&&Y.renderStart(E,W);let fe=Me.enabled===!0&&Me.isPresenting===!0,re=F!==null&&(pe===null||fe)&&F.begin(I,pe);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(W),W=Me.getCamera()),E.isScene===!0&&E.onBeforeRender(I,E,W,pe),T=V.get(E,w.length),T.init(W),T.state.textureUnits=ne.getTextureUnits(),w.push(T),_e.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?nt.setFromArrayCamera(W):qe.setFromProjectionMatrix(_e,Sn,W.reversedDepth),oe=this.localClippingEnabled,Pe=H.init(this.clippingPlanes,oe),A=K.get(E,_.length),A.init(),_.push(A),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Ge=I.xr.getDepthSensingMesh();Ge!==null&&Oa(Ge,W,-1/0,I.sortObjects)}Oa(E,W,0,I.sortObjects),A.finish(),Y!==null&&Y.updateLights(T.state.lightsArray),I.sortObjects===!0&&A.sort(ze,Je),ye=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,ye&&P.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&H.beginShadows();let le=T.state.shadowsArray;if(he.render(le,E,W),Pe===!0&&H.endShadows(),(re&&F.hasRenderPass())===!1){let Ge=A.opaque,Re=A.transmissive;if(T.setupLights(),W.isArrayCamera){let Ue=W.cameras;if(Re.length>0)for(let Xe=0,st=Ue.length;Xe<st;Xe++){let ct=Ue[Xe];Ac(Ge,Re,E,ct)}ye&&P.render(E);for(let Xe=0,st=Ue.length;Xe<st;Xe++){let ct=Ue[Xe];Tc(A,E,ct,ct.viewport)}}else Re.length>0&&Ac(Ge,Re,E,W),ye&&P.render(E),Tc(A,E,W)}pe!==null&&Z===0&&(ne.updateMultisampleRenderTarget(pe),ne.updateRenderTargetMipmap(pe)),re&&F.end(I),E.isScene===!0&&E.onAfterRender(I,E,W),te.resetDefaultState(),G=-1,O=null,w.pop(),w.length>0?(T=w[w.length-1],ne.setTextureUnits(T.state.textureUnits),Pe===!0&&H.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,Y!==null&&Y.renderEnd()};function Oa(E,W,fe,re){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)fe=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){let Ge=W.isArrayCamera?nt:qe;if(!E.frustumCulled||E.intersectsFrustum(Ge)){re&&we.setFromMatrixPosition(E.matrixWorld).applyMatrix4(_e);let Re=k.update(E),Ue=E.material;Ue.visible&&A.push(E,Re,Ue,fe,we.z,null,W)}}else if(E.isMesh||E.isLine||E.isPoints){let Ge=W.isArrayCamera?nt:qe;if(!E.frustumCulled||E.intersectsFrustum(Ge)){let Re=k.update(E),Ue=E.material;if(re&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),we.copy(E.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),we.copy(Re.boundingSphere.center)),we.applyMatrix4(E.matrixWorld).applyMatrix4(_e)),Array.isArray(Ue)){let Xe=Re.groups;for(let st=0,ct=Xe.length;st<ct;st++){let He=Xe[st],ht=Ue[He.materialIndex];ht&&ht.visible&&A.push(E,Re,ht,fe,we.z,He,W)}}else Ue.visible&&A.push(E,Re,Ue,fe,we.z,null,W)}}}let Ie=E.children;for(let Ge=0,Re=Ie.length;Ge<Re;Ge++)Oa(Ie[Ge],W,fe,re)}function Tc(E,W,fe,re){let{opaque:le,transmissive:Ie,transparent:Ge}=E;T.setupLightsView(fe),Pe===!0&&H.setGlobalState(I.clippingPlanes,fe),re&&me.viewport(ee.copy(re)),le.length>0&&Rr(le,W,fe),Ie.length>0&&Rr(Ie,W,fe),Ge.length>0&&Rr(Ge,W,fe),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ac(E,W,fe,re){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[re.id]===void 0){let He=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[re.id]=new Nt(1,1,{generateMipmaps:!0,type:He?mn:jt,minFilter:pn,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Ie=T.state.transmissionRenderTarget[re.id],Ge=re.viewport||ee;Ie.setSize(Ge.z*I.transmissionResolutionScale,Ge.w*I.transmissionResolutionScale);let Re=I.getRenderTarget(),Ue=I.getActiveCubeFace(),Xe=I.getActiveMipmapLevel();I.setRenderTarget(Ie),I.getClearColor($),ge=I.getClearAlpha(),ge<1&&I.setClearColor(16777215,.5),I.clear(),ye&&P.render(fe);let st=I.toneMapping;I.toneMapping=Gn;let ct=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),T.setupLightsView(re),Pe===!0&&H.setGlobalState(I.clippingPlanes,re),Rr(E,fe,re),ne.updateMultisampleRenderTarget(Ie),ne.updateRenderTargetMipmap(Ie),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let ht=0,It=W.length;ht<It;ht++){let Mt=W[ht],{object:yt,geometry:Wt,material:We,group:$t}=Mt;if(We.side===Jt&&yt.layers.test(re.layers)){let gt=We.side;We.side=Gt,We.needsUpdate=!0,Ec(yt,fe,re,Wt,We,$t),We.side=gt,We.needsUpdate=!0,He=!0}}He===!0&&(ne.updateMultisampleRenderTarget(Ie),ne.updateRenderTargetMipmap(Ie))}I.setRenderTarget(Re,Ue,Xe),I.setClearColor($,ge),ct!==void 0&&(re.viewport=ct),I.toneMapping=st}function Rr(E,W,fe){let re=W.isScene===!0?W.overrideMaterial:null;for(let le=0,Ie=E.length;le<Ie;le++){let Ge=E[le],{object:Re,geometry:Ue,group:Xe}=Ge,st=Ge.material;st.allowOverride===!0&&re!==null&&(st=re),Re.layers.test(fe.layers)&&Ec(Re,W,fe,Ue,st,Xe)}}function Ec(E,W,fe,re,le,Ie){Y!==null&&le.isNodeMaterial&&Y.setObject(E,le),E.onBeforeRender(I,W,fe,re,le,Ie),E.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),le.onBeforeRender(I,W,fe,re,E,Ie),le.transparent===!0&&le.side===Jt&&le.forceSinglePass===!1?(le.side=Gt,le.needsUpdate=!0,I.renderBufferDirect(fe,W,re,le,E,Ie),le.side=Ri,le.needsUpdate=!0,I.renderBufferDirect(fe,W,re,le,E,Ie),le.side=Jt):I.renderBufferDirect(fe,W,re,le,E,Ie),E.onAfterRender(I,W,fe,re,le,Ie)}function Cc(E){let W=0;for(let fe of E)fe.texture!==null&&W++;return W}function Ls(E,W,fe){W.isScene!==!0&&(W=ve);let re=q.get(E),le=T.state.lights,Ie=T.state.shadowsArray,Ge=le.state.version,Re=R.getParameters(E,le.state,Ie,W,fe,T.state.lightProbeGridArray),Ue=R.getProgramCacheKey(Re),Xe=re.programs;re.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?W.environment:null,re.fog=W.fog;let st=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;re.envMap=y.get(E.envMap||re.environment,st),re.envMapRotation=re.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,Xe===void 0&&(E.addEventListener("dispose",_t),Xe=new Map,re.programs=Xe,re.programVariants=new Map);let ct=Xe.get(Ue);if(ct!==void 0){if(re.currentProgram===ct&&re.lightsStateVersion===Ge)return Ic(E,Re),ct}else Re.uniforms=R.getUniforms(E),Y!==null&&E.isNodeMaterial&&Y.build(E,fe,Re),E.onBeforeCompile(Re,I),ct=R.acquireProgram(Re,Ue),Xe.set(Ue,ct),re.uniforms=Re.uniforms;let He=re.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(He.clippingPlanes=H.uniform),Ic(E,Re),re.needsLights=Ud(E),re.lightsStateVersion=Ge,re.needsLights&&(He.ambientLightColor.value=le.state.ambient,He.lightProbe.value=le.state.probe,He.sunLights.value=le.state.sun,He.sunLightShadows.value=le.state.sunShadow,He.directionalLights.value=le.state.directional,He.directionalLightShadows.value=le.state.directionalShadow,He.spotLights.value=le.state.spot,He.spotLightShadows.value=le.state.spotShadow,He.rectAreaLights.value=le.state.rectArea,He.ltc_1.value=le.state.rectAreaLTC1,He.ltc_2.value=le.state.rectAreaLTC2,He.pointLights.value=le.state.point,He.pointLightShadows.value=le.state.pointShadow,He.hemisphereLights.value=le.state.hemi,He.sunShadowMatrix.value=le.state.sunShadowMatrix,He.sunShadowCascade.value=le.state.sunShadowCascade,He.directionalShadowMatrix.value=le.state.directionalShadowMatrix,He.spotLightMatrix.value=le.state.spotLightMatrix,He.spotLightMap.value=le.state.spotLightMap,He.pointShadowMatrix.value=le.state.pointShadowMatrix),re.numLightProbeGrids=Cc(T.state.lightProbeGridArray),re.currentProgram=ct,re.uniformsList=null,ct}function Ld(E,W,fe,re,le){let Ie=q.get(E),Ge=Ie.currentProgram.id+","+re+","+le,Re=Ie.programVariants.get(Ge);return Re===void 0?(Re=Ls(E,W,fe),Ie.programVariants.set(Ge,Re)):(Ie.currentProgram=Re,Ie.uniformsList=null,Ie.outputColorSpace=re,Ie.toneMapping=le),Re}function Rc(E){if(E.uniformsList===null){let W=E.currentProgram.getUniforms();E.uniformsList=Ms.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function Ic(E,W){let fe=q.get(E);fe.outputColorSpace=W.outputColorSpace,fe.batching=W.batching,fe.batchingColor=W.batchingColor,fe.instancing=W.instancing,fe.instancingColor=W.instancingColor,fe.instancingMorph=W.instancingMorph,fe.skinning=W.skinning,fe.morphTargets=W.morphTargets,fe.morphNormals=W.morphNormals,fe.morphColors=W.morphColors,fe.morphTargetsCount=W.morphTargetsCount,fe.numClippingPlanes=W.numClippingPlanes,fe.numIntersection=W.numClipIntersection,fe.vertexAlphas=W.vertexAlphas,fe.vertexTangents=W.vertexTangents,fe.toneMapping=W.toneMapping}function Dd(E,W,fe,re,le){W.isScene!==!0&&(W=ve),ne.resetTextureUnits();let Ie=W.fog,Ge=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?W.environment:null,Re=pe===null?I.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:ut.workingColorSpace,Ue=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,Xe=y.get(re.envMap||Ge,Ue),st=re.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,ct=!!fe.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),He=!!fe.morphAttributes.position,ht=!!fe.morphAttributes.normal,It=!!fe.morphAttributes.color,Mt=Gn;re.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(Mt=I.toneMapping);let yt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Wt=yt!==void 0?yt.length:0,We=q.get(re),$t=T.state.lights;if(Pe===!0&&(oe===!0||E!==O)){let Tt=E===O&&re.id===G;H.setState(re,E,Tt)}let gt=!1,Ni=!1;re.version===We.__version?We.needsLights&&We.lightsStateVersion!==$t.state.version||le.isBatchedMesh&&We.batching===!1||!le.isBatchedMesh&&We.batching===!0||le.isBatchedMesh&&We.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&We.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&We.instancing===!1||!le.isInstancedMesh&&We.instancing===!0||le.isSkinnedMesh&&We.skinning===!1||!le.isSkinnedMesh&&We.skinning===!0||le.isInstancedMesh&&We.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&We.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&We.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&We.instancingMorph===!1&&le.morphTexture!==null||We.envMap!==Xe||re.fog===!0&&We.fog!==Ie||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==H.numPlanes||We.numIntersection!==H.numIntersection)||We.vertexAlphas!==st||We.vertexTangents!==ct||We.morphTargets!==He||We.morphNormals!==ht||We.morphColors!==It||We.morphTargetsCount!==Wt||We.numLightProbeGrids!==Cc(T.state.lightProbeGridArray)?gt=!0:(We.outputColorSpace!==Re||We.toneMapping!==Mt)&&(Ni=!0):(gt=!0,We.__version=re.version);let Xt=We.currentProgram;(gt===!0||Ni===!0)&&(Xt=Ni===!0?Ld(re,W,le,Re,Mt):Ls(re,W,le),Y&&re.isNodeMaterial&&Y.onUpdateProgram(re,Xt,We));let Ir=!1,_i=!1,Ui=!1,pt=Xt.getUniforms(),Vt=We.uniforms;if(me.useProgram(Xt.program)&&(Ir=!0,_i=!0,Ui=!0),re.id!==G&&(G=re.id,_i=!0),Ir||O!==E){me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),pt.setValue(N,"projectionMatrix",E.projectionMatrix),pt.setValue(N,"viewMatrix",E.matrixWorldInverse);let Bt=pt.map.cameraPosition;Bt!==void 0&&Bt.setValue(N,Te.setFromMatrixPosition(E.matrixWorld)),xe.logarithmicDepthBuffer&&pt.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&pt.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),O!==E&&(O=E,_i=!0,Ui=!0)}if(We.needsLights&&($t.state.sunShadowMap.length>0&&pt.setValue(N,"sunShadowMap",$t.state.sunShadowMap,ne),$t.state.directionalShadowMap.length>0&&pt.setValue(N,"directionalShadowMap",$t.state.directionalShadowMap,ne),$t.state.spotShadowMap.length>0&&pt.setValue(N,"spotShadowMap",$t.state.spotShadowMap,ne),$t.state.pointShadowMap.length>0&&pt.setValue(N,"pointShadowMap",$t.state.pointShadowMap,ne)),le.isSkinnedMesh){pt.setOptional(N,le,"bindMatrix"),pt.setOptional(N,le,"bindMatrixInverse");let Tt=le.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),pt.setValue(N,"boneTexture",Tt.boneTexture,ne))}le.isBatchedMesh&&(pt.setOptional(N,le,"batchingTexture"),pt.setValue(N,"batchingTexture",le._matricesTexture,ne),pt.setOptional(N,le,"batchingIdTexture"),pt.setValue(N,"batchingIdTexture",le._indirectTexture,ne),pt.setOptional(N,le,"batchingColorTexture"),le._colorsTexture!==null&&pt.setValue(N,"batchingColorTexture",le._colorsTexture,ne));let En=fe.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&j.update(le,fe,Xt),(_i||We.receiveShadow!==le.receiveShadow)&&(We.receiveShadow=le.receiveShadow,pt.setValue(N,"receiveShadow",le.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&W.environment!==null&&(Vt.envMapIntensity.value=W.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=_x()),_i){if(pt.setValue(N,"toneMappingExposure",I.toneMappingExposure),We.needsLights&&Nd(Vt,Ui),Ie&&re.fog===!0&&B.refreshFogUniforms(Vt,Ie),B.refreshMaterialUniforms(Vt,re,Se,Ce,T.state.transmissionRenderTarget[E.id]),We.needsLights&&We.numLightProbeGrids>0){let Tt=b,Bt=0;for(let Jn of T.state.lightProbeGridArray)Jn.texture!==null&&(Tt.textures[Bt]=Jn.texture,Tt.min[Bt]=Jn.boundingBox.min,Tt.max[Bt]=Jn.boundingBox.max,Tt.resolution[Bt]=Jn.resolution,Bt++);for(let Jn in Tt)Tt[Jn].length=Bt;Vt.probesSH.value=Tt.textures,Vt.probesMin.value=Tt.min,Vt.probesMax.value=Tt.max,Vt.probesResolution.value=Tt.resolution}Ms.upload(N,Rc(We),Vt,ne)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Ms.upload(N,Rc(We),Vt,ne),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&pt.setValue(N,"center",le.center),pt.setValue(N,"modelViewMatrix",le.modelViewMatrix),pt.setValue(N,"normalMatrix",le.normalMatrix),pt.setValue(N,"modelMatrix",le.matrixWorld),re.uniformsGroups!==void 0){let Tt=re.uniformsGroups;for(let Bt=0,Jn=Tt.length;Bt<Jn;Bt++){let Lc=Tt[Bt];Ae.update(Lc,Xt),Ae.bind(Lc,Xt)}}return Xt}function Nd(E,W){E.ambientLightColor.needsUpdate=W,E.lightProbe.needsUpdate=W,E.sunLights.needsUpdate=W,E.sunLightShadows.needsUpdate=W,E.directionalLights.needsUpdate=W,E.directionalLightShadows.needsUpdate=W,E.pointLights.needsUpdate=W,E.pointLightShadows.needsUpdate=W,E.spotLights.needsUpdate=W,E.spotLightShadows.needsUpdate=W,E.rectAreaLights.needsUpdate=W,E.hemisphereLights.needsUpdate=W}function Ud(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(E,W,fe){let re=q.get(E);re.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),q.get(E.texture).__webglTexture=W,q.get(E.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:fe,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,W){let fe=q.get(E);fe.__webglFramebuffer=W,fe.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(E,W=0,fe=0){pe=E,J=W,Z=fe;let re=null,le=!1,Ie=!1;if(E){let Re=q.get(E);if(Re.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(N.FRAMEBUFFER,Re.__webglFramebuffer),ee.copy(E.viewport),de.copy(E.scissor),se=E.scissorTest,me.viewport(ee),me.scissor(de),me.setScissorTest(se),G=-1;return}else if(Re.__webglFramebuffer===void 0)ne.setupRenderTarget(E);else if(Re.__hasExternalTextures)ne.rebindTextures(E,q.get(E.texture).__webglTexture,q.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let st=E.depthTexture;if(Re.__boundDepthTexture!==st){if(st!==null&&q.has(st)&&(E.width!==st.image.width||E.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(E)}}let Ue=E.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ie=!0);let Xe=q.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xe[W])?re=Xe[W][fe]:re=Xe[W],le=!0):E.samples>0&&ne.useMultisampledRTT(E)===!1?re=q.get(E).__webglMultisampledFramebuffer:Array.isArray(Xe)?re=Xe[fe]:re=Xe,ee.copy(E.viewport),de.copy(E.scissor),se=E.scissorTest}else ee.copy(Be).multiplyScalar(Se).floor(),de.copy(rt).multiplyScalar(Se).floor(),se=tt;if(fe!==0&&(re=Q),me.bindFramebuffer(N.FRAMEBUFFER,re)&&me.drawBuffers(E,re),me.viewport(ee),me.scissor(de),me.setScissorTest(se),le){let Re=q.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+W,Re.__webglTexture,fe)}else if(Ie){let Re=W;for(let Ue=0;Ue<E.textures.length;Ue++){let Xe=q.get(E.textures[Ue]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ue,Xe.__webglTexture,fe,Re)}}else if(E!==null&&fe!==0){let Re=q.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Re.__webglTexture,fe)}G=-1};function Pc(E){let W=q.get(E);return(W.__readFormat!==E.format||W.__readType!==E.type)&&(W.__readFormat=E.format,W.__readType=E.type,W.__formatReadable=xe.textureFormatReadable(E.format),W.__typeReadable=xe.textureTypeReadable(E.type)),W}this.readRenderTargetPixels=function(E,W,fe,re,le,Ie,Ge,Re=0){if(!(E&&E.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=q.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ue=Ue[Ge],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){me.bindFramebuffer(N.FRAMEBUFFER,Ue);try{let Xe=E.textures[Re],st=Xe.format,ct=Xe.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Re);let He=Pc(Xe);if(He.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=E.width-re&&fe>=0&&fe<=E.height-le&&N.readPixels(W,fe,re,le,ie.convert(st),ie.convert(ct),Ie)}finally{let Xe=pe!==null?q.get(pe).__webglFramebuffer:null;me.bindFramebuffer(N.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(E,W,fe,re,le,Ie,Ge,Re=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=q.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ue=Ue[Ge],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(W>=0&&W<=E.width-re&&fe>=0&&fe<=E.height-le){me.bindFramebuffer(N.FRAMEBUFFER,Ue);let Xe=E.textures[Re],st=Xe.format,ct=Xe.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Re);let He=Pc(Xe);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ht),N.bufferData(N.PIXEL_PACK_BUFFER,Ie.byteLength,N.STREAM_READ),N.readPixels(W,fe,re,le,ie.convert(st),ie.convert(ct),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let It=pe!==null?q.get(pe).__webglFramebuffer:null;me.bindFramebuffer(N.FRAMEBUFFER,It);let Mt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Bh(N,Mt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ht),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ie),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(ht),N.deleteSync(Mt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,W=null,fe=0){let re=Math.pow(2,-fe),le=Math.floor(E.image.width*re),Ie=Math.floor(E.image.height*re),Ge=W!==null?W.x:0,Re=W!==null?W.y:0;ne.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,fe,0,0,Ge,Re,le,Ie),me.unbindTexture()},this.copyTextureToTexture=function(E,W,fe=null,re=null,le=0,Ie=0){let Ge,Re,Ue,Xe,st,ct,He,ht,It,Mt=E.isCompressedTexture?E.mipmaps[Ie]:E.image;if(fe!==null)Ge=fe.max.x-fe.min.x,Re=fe.max.y-fe.min.y,Ue=fe.isBox3?fe.max.z-fe.min.z:1,Xe=fe.min.x,st=fe.min.y,ct=fe.isBox3?fe.min.z:0;else{let pt=Math.pow(2,-le);Ge=Math.floor(Mt.width*pt),Re=Math.floor(Mt.height*pt),E.isDataArrayTexture?Ue=Mt.depth:E.isData3DTexture?Ue=Math.floor(Mt.depth*pt):Ue=1,Xe=0,st=0,ct=0}re!==null?(He=re.x,ht=re.y,It=re.z):(He=0,ht=0,It=0);let yt=ie.convert(W.format),Wt=ie.convert(W.type),We;W.isData3DTexture?(ne.setTexture3D(W,0),We=N.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ne.setTexture2DArray(W,0),We=N.TEXTURE_2D_ARRAY):(ne.setTexture2D(W,0),We=N.TEXTURE_2D),me.activeTexture(N.TEXTURE0),me.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,W.flipY),me.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),me.pixelStorei(N.UNPACK_ALIGNMENT,W.unpackAlignment);let $t=me.getParameter(N.UNPACK_ROW_LENGTH),gt=me.getParameter(N.UNPACK_IMAGE_HEIGHT),Ni=me.getParameter(N.UNPACK_SKIP_PIXELS),Xt=me.getParameter(N.UNPACK_SKIP_ROWS),Ir=me.getParameter(N.UNPACK_SKIP_IMAGES);me.pixelStorei(N.UNPACK_ROW_LENGTH,Mt.width),me.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Mt.height),me.pixelStorei(N.UNPACK_SKIP_PIXELS,Xe),me.pixelStorei(N.UNPACK_SKIP_ROWS,st),me.pixelStorei(N.UNPACK_SKIP_IMAGES,ct);let _i=E.isDataArrayTexture||E.isData3DTexture,Ui=W.isDataArrayTexture||W.isData3DTexture;if(E.isDepthTexture){let pt=q.get(E),Vt=q.get(W),En=q.get(pt.__renderTarget),Tt=q.get(Vt.__renderTarget);me.bindFramebuffer(N.READ_FRAMEBUFFER,En.__webglFramebuffer),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Bt=0;Bt<Ue;Bt++)_i&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,q.get(E).__webglTexture,le,ct+Bt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,q.get(W).__webglTexture,Ie,It+Bt)),N.blitFramebuffer(Xe,st,Xe+Ge,st+Re,He,ht,He+Ge,ht+Re,N.DEPTH_BUFFER_BIT,N.NEAREST);me.bindFramebuffer(N.READ_FRAMEBUFFER,null),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(le!==0||E.isRenderTargetTexture||q.has(E)){let pt=q.get(E),Vt=q.get(W);me.bindFramebuffer(N.READ_FRAMEBUFFER,D),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,z);for(let En=0;En<Ue;En++)_i?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,pt.__webglTexture,le,ct+En):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pt.__webglTexture,le),Ui?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Vt.__webglTexture,Ie,It+En):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Vt.__webglTexture,Ie),le!==0?N.blitFramebuffer(Xe,st,Xe+Ge,st+Re,He,ht,He+Ge,ht+Re,N.COLOR_BUFFER_BIT,N.NEAREST):Ui?N.copyTexSubImage3D(We,Ie,He,ht,It+En,Xe,st,Ge,Re):N.copyTexSubImage2D(We,Ie,He,ht,Xe,st,Ge,Re);me.bindFramebuffer(N.READ_FRAMEBUFFER,null),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ui?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(We,Ie,He,ht,It,Ge,Re,Ue,yt,Wt,Mt.data):W.isCompressedArrayTexture?N.compressedTexSubImage3D(We,Ie,He,ht,It,Ge,Re,Ue,yt,Mt.data):N.texSubImage3D(We,Ie,He,ht,It,Ge,Re,Ue,yt,Wt,Mt):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ie,He,ht,Ge,Re,yt,Wt,Mt.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ie,He,ht,Mt.width,Mt.height,yt,Mt.data):N.texSubImage2D(N.TEXTURE_2D,Ie,He,ht,Ge,Re,yt,Wt,Mt);me.pixelStorei(N.UNPACK_ROW_LENGTH,$t),me.pixelStorei(N.UNPACK_IMAGE_HEIGHT,gt),me.pixelStorei(N.UNPACK_SKIP_PIXELS,Ni),me.pixelStorei(N.UNPACK_SKIP_ROWS,Xt),me.pixelStorei(N.UNPACK_SKIP_IMAGES,Ir),Ie===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&N.generateMipmap(We),me.unbindTexture()},this.initRenderTarget=function(E){q.get(E).__webglFramebuffer===void 0&&ne.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ne.setTextureCube(E,0):E.isData3DTexture?ne.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ne.setTexture2DArray(E,0):ne.setTexture2D(E,0),me.unbindTexture()},this.resetState=function(){J=0,Z=0,pe=null,me.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var St=(i,e,t)=>new ae(i,e,t),{smoothstep:Ql}=ui,di=20;function Ta(i,e){return{cuts:[-.302,-.074,.119,.306],slope:i.family?-.3:.23,width:(i.family?[0,.052,.064,.08,.096]:[0,.038,.047,.069,.073])[e],top:[0,.035,.043,.058,.052][e]}}var vx=i=>i.x,Tu=i=>i.y,jl=i=>i.z,ba=16,wa=32,ec=64;function Ma(i,e,t,n){let s=!1,r=!1;for(let l of i)for(let h of l)e(h)<t?s=!0:r=!0;if(!r)return[i,[]];if(!s)return[[],i];let o=[],a=[],c=[];for(let l of i){let h=[],f=[],u=l.at(-1),p=e(u)-t;for(let g of l){let v=e(g)-t;if(p<0!=v<0){let m=u.clone().lerp(g,p/(p-v));m.seam=n|u.seam&g.seam,h.push(m),f.push(m),c.push(m)}(v<0?h:f).push(g),u=g,p=v}h.length>2&&(h.interior=l.interior,o.push(h)),f.length>2&&(f.interior=l.interior,a.push(f))}if(c.length>=3){let l=St();for(let u of c)l.add(u);l.divideScalar(c.length);let h=e===jl?u=>Math.atan2(u.y-l.y,u.x-l.x):e===Tu?u=>Math.atan2(u.x-l.x,u.z-l.z):u=>Math.atan2(u.z-l.z,u.y-l.y);c.sort((u,p)=>h(u)-h(p));let f=[...c].reverse();f.interior=c.interior=n,o.push(c),a.push(f)}return[o,a]}function wu(i,e,t){let n=i%4;return e===ec?St(0,n===3?-1:1,0):e===ba?St(0,0,n===1?1:-1):e===wa?St(0,0,n===2?-1:1):St(1,t,-.14).normalize().multiplyScalar(e===1<<(i>>2)?1:-1)}function yx(i,e,t){let n=e.interior;if(!n&&!e.some((o,a)=>o.seam&e[(a+1)%e.length].seam))return e;let s=St(),r=[s];for(let o=0;o<e.length;o++){let a=e[o],c=e[(o+1)%e.length],l=a.seam&c.seam;if(s.add(a),r.push(a),!l)continue;let h=a.distanceTo(c);!n&&h>.009&&i.edges.push({a,b:c,id:t,bit:l,normal:wu(t,l,i.layout.slope)});let f=Math.ceil(h/i.pitch);for(let u=1;u<f;u++){let p=a.clone().lerp(c,u/f);p.seam=l,r.push(p)}}return s.divideScalar(e.length),n&&(s.seam=n,s.bend=wu(t,n,i.layout.slope).multiplyScalar(-.018)),r.push(r[1]),r}function Au(i,e){for(let{a:t,b:n,id:s,bit:r,normal:o}of i.edges){let a=t.distanceTo(n);if(a<.021||e()>.29)continue;let c=St().subVectors(n,t).normalize(),l=St().crossVectors(o,c).normalize(),h=St().lerpVectors(t,n,e.range(.31,.69)),f=e.range(.022,.067),u=Math.min(a*.47,e.range(.007,.022)),p=e.range(-1.72,1.72),g=e.range(.81,2.4),v;for(let m=0;m<=5;m++){let d=[];for(let x of[-1,1]){let S=m/5*(x===1?.79:1),b=S*g,A=x*u*.5*(1-S*.39),T=h.clone().addScaledVector(c,A).addScaledVector(o,-S*.008);T.seam=r,m&&(T.bend=St().addScaledVector(o,S*.008+f*Math.sin(b)/g).addScaledVector(l,f*(1-Math.cos(b))/g+A*Math.sin(S*p)).addScaledVector(c,A*(Math.cos(S*p)-1)),T.heat=m===5?.93:.22),d.push(T)}if(v){let x=[v[0],v[1],d[1],d[0]];i.poly(x,6910071,s,r),i.poly(x.reverse(),4539205,s,r)}v=d}}}function Eu(i,e){let{parts:t,cells:n,open:s}=i.breakup;for(let r of t){r.breaches=[];let o=i.model.edges.filter(a=>n[a.id]===r&&s[a.id]&a.bit);for(let a=0;a<i.rank*6&&o.length&&r.breaches.length<i.rank;a++){let c=e.pick(o),l=St().lerpVectors(c.a,c.b,e.range(.13,.87));if(r.breaches.some(u=>u.point.distanceTo(l)<.052))continue;let h=c.normal.clone().addScaledVector(St(e()-.5,e()-.5,e()-.5),.68).normalize(),f=r.start+r.breaches.length*e.range(.38,.93)+e.range(.03,.29);r.breaches.push({point:l,n:h,delay:f,seed:Math.floor(e()*150),size:e.range(.58,1.37)})}r.breaches.length&&r.fire.copy(r.breaches[0].point)}}function Cu(i,e,t,n){let{cuts:s,width:r,top:o,slope:a}=i.layout,c=h=>vx(h)+a*h.y-.14*h.z;function l(h,f){for(let u of h)i.poly(yx(i,u,f),u.interior?2697002:t,f,u.interior)}if(n.length===2&&n[1][0]-n[0][0]<.061&&n[0][3]<.048&&n[0][4]<.066){let h=n[0],f=n[1],u=(h[0]+f[0])*.5,p=(h[1]+f[1])*.5,g=(h[2]+f[2])*.5,v=0;for(;v<4&&u+a*p-.14*g>s[v];)v++;l(e,v*4+(g<-r?1:g>r?2:p>o?3:0));return}for(let h=0;h<5&&e.length;h++){let[f,u]=h===4?[e,[]]:Ma(e,c,s[h],1<<h);if(e=u,!f.length)continue;let[p,g]=Ma(f,jl,-r,ba),[v,m]=Ma(g,jl,r,wa),[d,x]=Ma(v,Tu,o,ec);l(d,h*4),l(p,h*4+1),l(m,h*4+2),l(x,h*4+3)}}function Mx(i,e,t,n,s){let r=e*4+t;return i==="core"?e===1?r+1:e===0?t===0?0:t:e===2&&t!==0?r+1:e===4&&t===n&&s?17:19:i==="drive"?e===0?t===n||s?r+1:1:e===1&&(t===n||t===3)?r+1:0:i==="fuel"?t===n&&e>=1&&e<=3?s?e:1:t===3&&e===2?12:e===4&&s?15:0:e<2?t===3&&s?5:0:e===4?t===n?17:18:t===0&&!s?8:r+1}function Ru(i,e){let t=Ta(i.f,i.rank),n=e()<.5?1:2,s=e()<.5,r=new Map,o=[],a=i.failure==="core"&&i.rank>=3,c=[-.514,...t.cuts,.524],l=St(-.19,0,0),h=i.failure==="drive"?-.37:i.failure==="magazine"?.16:a?-.19:.04,f=St(h,.018,a?0:(n===1?-1:1)*t.width*.55),u=a?.86:i.failure==="magazine"?1.32:i.failure==="drive"?1.1:.91;for(let m=0;m<di;m++){let d=m>>2,x=m%4,S=Mx(i.failure,d,x,n,s),b=r.get(S);b||(b={id:S,min:St(1,1,1),max:St(-1,-1,-1),center:St(),offset:St(),q:new et,fall:a&&d===1},r.set(S,b));let A=t.width,T=i.f.family?A*2.7:A*2.05;b.min.min(St(c[d],x===3?t.top:-.061,x===1?-T:x===2?A:-A)),b.max.max(St(c[d+1],x===3?.136:t.top,x===1?-A:x===2?T:A)),o.push(b)}let p=[...r.values()];for(let m of p){let d=St().subVectors(m.max,m.min);m.center.lerpVectors(m.min,m.max,.5),m.radius=.5*d.length(),m.half=d.x*.5,m.wide=d.z*.5,m.high=d.y*.5;let x=Math.max(.15,d.x*.78+d.z*.95+d.y*.42),S=St().subVectors(m.center,f);S.y*=2.6,S.z*=1.53,S.add(St(e.range(-.085,.085),e.range(-.096,.096),e.range(-.057,.057))).normalize(),m.drift=S.multiplyScalar(u*e.range(.035,.073)/x),m.axis=St(e()-.5,e()-.5,e()-.5).normalize(),m.spin=e.range(.066,.163)/x,m.start=.064+m.center.distanceTo(f)*.24+e.range(.024,.121),i.failure==="magazine"&&(m.start+=Math.max(0,.23-m.center.x)*.58),m.duration=e.range(1.05,1.8),m.jet=St(e()-.5,e()-.5,e()-.5).normalize(),m.after=m.start+e.range(.35,1.89),m.impulse=m.fall||e()<.32?0:u*e.range(.011,.038)/x,m.twist=new et,m.fire=m.center.clone().addScaledVector(m.jet,-Math.min(.068,m.radius*.41)),m.field=l,m.warped=a,m.dead=!1}let g=new Uint8Array(di);function v(m,d,x){o[m]!==o[d]&&(g[m]|=x,g[d]|=x)}for(let m=0;m<di;m++)m+4<di&&v(m,m+4,1<<(m>>2)),m%4===0&&(v(m,m+1,ba),v(m,m+2,wa),v(m,m+3,ec),v(m+3,m+1,ba),v(m+3,m+2,wa));i.breakup={parts:p,cells:o,core:a,source:f,energy:u,open:g}}var Sa=St();function tc(i,e){for(let t of i.breakup.parts){let n=Math.max(0,e-t.start),s=1-Math.exp(-n*14),r=s*.86+.69*Math.log1p(n*1.93)+n*.053,o=Math.max(0,e-t.after),a=t.impulse*(1-Math.exp(-o*8)+o*.079);if(t.q.setFromAxisAngle(t.axis,t.spin*(s*.78+Math.log1p(n*2.83)+n*.21)),a&&t.q.multiply(t.twist.setFromAxisAngle(t.jet,a*3.1)),Sa.copy(t.center).addScaledVector(t.drift,r).addScaledVector(t.jet,a),t.warped)if(t.fall){let c=Ql(n,.38,t.duration);Sa.lerp(t.field,c),t.dead=c>=1}else{let c=Ql(n,.34,1.7)*(1-Ql(n,2.52,4.95));Sa.lerp(t.field,c*.22)}t.offset.copy(t.center).applyQuaternion(t.q).negate().add(Sa)}}function nc({cuts:i,width:e,top:t,slope:n},s){let r=0;for(;r<4&&s.x+n*s.y-.14*s.z>i[r];)r++;return r*4+(s.z<-e?1:s.z>e?2:s.y>t?3:0)}function Iu(i,e){return i.breakup.cells[nc(Ta(i.f,i.rank),e)]}var fi=(i,e,t)=>new ae(i,e,t),{smoothstep:Sx}=ui,wn=.86;function sc(i,e,t){let n=t&&Number.isFinite(i.die);return{center:t?n?fi(.204,.006,0):fi(.204,.038,.123):fi(-.19,0,0),time:e,radius:n?.181:t?.174:.165,bow:n?{pos:fi(),rot:new et,length:i.length}:null}}function bs(i,e){return i.radius*Sx(e-i.time,0,wn)}function Tn(i,e,t){let n=i.breach;return!!n&&t>n.time&&(e.distanceToSquared(n.center)<bs(n,t)**2||n.bow&&t>=n.time+wn&&e.x>n.center.x)}var bx=fi(.56,.82,-.48).normalize(),ic=new et;function Lu(i,e){let{bow:t,time:n}=i.breach,s=Math.max(0,e-n-wn),r=s-.7*(1-Math.exp(-s/.7)),o=.21*Math.log1p(r*.89)+.022*r;ic.setFromAxisAngle(bx,o),t.rot.copy(i.rot).multiply(ic),t.pos.set(-.42,0,0).applyQuaternion(ic),t.pos.x+=.42+.009*r,t.pos.y+=.018*r,t.pos.z+=.011*r,t.pos.multiplyScalar(i.length).applyQuaternion(i.rot).add(i.pos)}function Du(i,e){let t=i.breach,n=t.sites=[];if(i.model.rim.length)for(let s=0;s<320&&n.length<26;s++){let{point:r,zone:o}=e.pick(i.model.rim);if(n.some(l=>l.point.distanceToSquared(r)<.025**2))continue;let a=t.center.clone().sub(r).normalize();a.addScaledVector(fi(e()-.5,e()-.5,e()-.5),.85).normalize();let c=wn+(i.rank===4?.242:.115)*n.length+e.range(0,.35);n.push({point:r,n:a,zone:o,delay:c,seed:Math.floor(e()*150),size:e.range(.34,.79)})}}function Pu(i,e){for(let{a:t,b:n,box:s}of i){if(!s.containsPoint(e))continue;let r=(e.x-t[0].x)/(n[0].x-t[0].x),o=!0,a=0,c=0;for(let l=0;l<=t.length;l++){let h=l%t.length,f=t[h].y+(n[h].y-t[h].y)*r-e.y,u=t[h].z+(n[h].z-t[h].z)*r-e.z;if(a*u-c*f<0){o=!1;break}a=f,c=u}if(o)return!0}return!1}function Nu(i,e){let{radius:t,center:n}=e,s=new ai(t,112,64),r=s.attributes.position,o=s.index.array,a=[],c=[],l=i.sections;for(let u=0;u<r.count;u++){let p=fi().fromBufferAttribute(r,u).add(n);p.inside=Pu(l,p),a.push(p)}let h=fi();function f(u,p){let g=fi(),v=0,m=1;for(let d=0;d<7;d++){let x=(v+m)*.5;g.lerpVectors(u,p,x),Pu(l,g)===u.inside?v=x:m=x}return g}for(let u=0;u<o.length;u+=3){let p=a[o[u]],g=a[o[u+2]],v=a[o[u+1]];if(!p.inside&&!g.inside&&!v.inside)continue;let m=[],d=v,x;for(let b of[p,g,v])b.inside!==d.inside&&(x=f(d,b),m.push(x)),b.inside&&m.push(b),d=b;let S=nc(i.layout,h.copy(p).add(g).add(v).divideScalar(3));x&&c.push({point:x,zone:S}),i.poly(m,4535603,-1-S)}return s.dispose(),c}var{smoothstep:Yn,clamp:wx}=ui,rc=(i,e,t)=>new ae(i,e,t),Tx=["guns","shield","drive","command"];function Ax(i){let e=i.f.family,t=i.rank===4,n=e?(t?.303:.266)*.73*i.f.arm:t?.135:.128,s=[[e?.019:.017,n],[.136,0],[-.374,0],[t?-.19:-.239,t&&!e?-.042:0]];return Object.fromEntries(Tx.map((r,o)=>{let[a,c]=s[o];return[r,{key:r,x:a,z:c,radius:o===0?.054:.072,hits:[],down:1/0}]}))}function Ea(i,e){let t=100;for(let n of i.hits)n.end<=e&&(t-=n.damage);return Math.max(0,t)}function Ex(i,e,t){if(i.systems)return Object.values(i.systems).find(n=>(e-n.x)**2+(t-n.z)**2<=n.radius**2)}function gr(i,e){return e>=i.link.down||e>=i.f.blackout}function Fu(i,e){i.raids=[],i.highlights=[];for(let r of i.fleets){r.blackout=1/0;for(let[l,h]of r.ships.entries()){h.rank>=3&&(h.systems=Ax(h));let f=l%3,u=r.ships[1+f];h.maneuver={wing:f,flank:Math.sign(u.origin.z)||1,start:25+f*4,turn:e.range(0,4),retreat:1/0,dodges:[]}}for(let l of r.ships)l.link=l.rank>=3?l.systems.command:r.ships[1+l.maneuver.wing].systems.command;let o=(l,h)=>l.origin.z-h.origin.z,a=r.ships.filter(l=>l.rank===2).sort(o),c=r.ships.filter(l=>l.rank===1).sort(o);for(let[l,h]of a.entries()){h.maneuver.flank=Math.sign(h.origin.z)*r.sign||1;for(let f=0;f<2;f++){let u=c[2*l+f],p=u.maneuver;u.link=h.link,p.lead=h,p.flank=h.maneuver.flank,p.start=h.maneuver.start,p.slot=rc(h.origin.x-u.origin.x-r.sign*49,0,h.origin.z-u.origin.z+(f?32:-32))}}}let t=i.fleets[1-i.winner],n=i.fleets[i.winner];function s(r,o,a,c=!1){let l=i.fleets[1-r.f.side],h=r.systems[o],f=l.ships.filter(v=>v.rank<3&&v.die>a+1),u=f.length?e.pick(f):l.ships[0],p=a-e.range(4.9,7.3),g=Math.floor(e.range(36,59));for(let[v,m]of[[p,g],[a,100-g]]){let d={x:h.x+e.range(-.012,.012),z:h.z+e.range(-.009,.009)},x=Ex(r,d.x,d.z),S={gun:u,target:r,t:v-3.68,end:v,kind:"missile",at:d.x,bias:e.range(-.6,.6),side:e()<.5?-1:1,deck:d,system:x.key,damage:m};i.raids.push(S),x.hits.push(S),Ea(x,v)||(x.down=v)}o==="command"&&r.rank===4&&(r.f.blackout=h.down),o!=="drive"&&(r.maneuver.retreat=Math.min(r.maneuver.retreat,h.down+1.6)),c&&i.highlights.push(h.hits.at(-1))}s(t.ships[1],"shield",38.6,!0),s(n.ships[2],"guns",46.1,!0),s(t.ships[2],"drive",65.4,!0),s(t.ships[0],"command",84.3,!0),s(n.ships[3],"command",e.range(68,77)),s(t.ships[3],"guns",e.range(94,103)),s(t.ships[1],"drive",e.range(108,114)),s(n.ships[1],"shield",e.range(91,100));for(let r of i.fleets){let o=i.fleets[1-r.side];for(let[a,c]of r.ships.entries())if(!(c.rank===4||c.die<38)&&(a%3===0||a===1)){let l=a===1?32.8+r.side*.5:e.range(29,Math.min(83,c.die-2));if(l>=c.systems?.drive.down)continue;let h=e()<.5?-1:1,f=rc(0,h*(7+c.length*.134),h*(19+c.length*.31));c.maneuver.dodges.push({end:l,side:h,evasion:f}),i.raids.push({gun:o.ships[0],target:c,kind:"missile",t:l-4.1,end:l,side:h,bias:e.range(-.5,.5),at:0,miss:f})}for(let a of r.squadrons)if(a.mission=a.index%3===1?"escort":a.index%3===2?"hunt":"strike",a.mission==="hunt"&&(a.prey=o.squadrons[a.index-1]),r===t&&a.index>=23)for(let c of a.members)c.die=e.range(160.1,163.7)}i.raids.sort((r,o)=>r.t-o.t)}function Uu(i,e,t){let n=i.maneuver,s=i.f.sign,r=n.flank,o=i.rank<3,a=Yn(e,n.start,n.start+26),c=Yn(e,n.start+28,n.start+59),l=Yn(e,Math.min(i.link.down,i.f.blackout),Math.min(i.link.down,i.f.blackout)+12),h=Yn(e,n.retreat,n.retreat+22),f=Yn(e,25+n.turn,43+n.turn)*(1-Yn(e,77,108)),u=o?1:i.rank===3?.58:.15;if(n.slot){let v=Yn(e,19,44)*(1-Yn(e,n.lead.die,n.lead.die+10))*(1-l);t.addScaledVector(n.slot,v),t.x-=s*.21*e*v,t.z+=s*e*(1.03*Math.sin(i.yaw)-.82*Math.sin(n.lead.yaw))*v}t.x+=s*(u*(68*a+21*c)-h*(i.rank===4?33:81)),t.z+=s*r*u*(91*a-134*c),t.z+=l*u*39*Math.sin(i.phase),t.x+=l*u*29*Math.cos(i.phase);let p=0;for(let{end:v,side:m,evasion:d}of n.dodges){let x=e-v;if(x<-3.8||x>6)continue;let S=Yn(x,-3.8,0)*(1-Yn(x,0,6));t.addScaledVector(d,S),p+=m*.31*S}return{yaw:(o?r*(.59*c-.38*a)+l*.54*Math.sin(i.phase):f*(i.rank===4?.78:1.04)+l*.32*Math.sin(i.phase))+h*.54,bank:p+.19*r*Math.sin(a*Math.PI)*u}}var Aa=rc();function Ou(i,e,t,n){let s=i.systems?.drive.down??1/0,r=Math.max(0,e-s),o=e-r,a=Uu(i,o,t.setScalar(0));if(Uu(i,o-.05,Aa.setScalar(0)),Aa.subVectors(t,Aa).multiplyScalar(20),n.add(Aa),e>s){t.addScaledVector(n,r);let c=r-1.6*(1-Math.exp(-r/1.6));a.yaw+=.087*c,a.bank+=.18*Math.sin(c*.17)}return a}function Bu(i,e){for(let t of i.fleets){let n=i.fleets[1-t.side],s=new Map,r=new Map,o=i.events.filter(h=>h.gun.f===n&&h.gun.rank),a=0,c,l=0;for(let h of i.events){if(h.gun.f!==t||h.t<25||h.kill||h.kind==="gravity"||h.kind==="flak")continue;for(;l<o.length&&o[l].t<=h.t;){let u=o[l++];r.set(u.gun,u.t)}if(h.t>=a||!c||c.die<=h.end){a=h.t+e.range(5,9);let u=-1/0;for(let p of n.ships){if(p.die<=h.end)continue;let g=Object.values(p.systems||{}).filter(x=>Ea(x,h.t)<100).length,v=wx(1-(h.t-(s.get(p)??-100))/9,0,1),m=h.t-(r.get(p)??-100)<3?1.8:0,d=e()*3.6+p.rank*.35+g*.71+v+m+(p.rank===4?.62:0);d>u&&(u=d,c=p)}}let f=h.gun.rank?h.gun:h.gun.row.home;!c||c.die<=h.end||gr(f,h.t)||e()>.49||(h.target=c,h.focus=!0,s.set(c,h.t))}}i.events.push(...i.raids),i.events.sort((t,n)=>t.t-n.t)}var ce=(i,e,t)=>new ae(i,e,t),{clamp:lt,lerp:yM,smoothstep:Ye}=ui,Fn=Math.PI*2,zu=[1.73,27,56,112,208];function Cx(i){let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return e>>>0}function mt(i){let e=Cx(i),t=()=>{let n=e+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return t.pick=n=>n[Math.floor(t()*n.length)],t.range=(n,s)=>n+(s-n)*t(),t}var Rx=["Vesper","Arcadia","Kepler","Thalos","Sable","Tycho","Eidolon","Orion","Helion","Nereid","Kestrel","Aster","Oberon","Lysara","Varuna","Io","Rhea","Dione","Cygnus","Sirius","Selene","Altair","Lyra","Aurelia","Caelum","Bellatrix"],Ix=["Alcyone","Antares","Carina","Eos","Hadar","Hesperus","Sadr","Mirach","Nashira","Calypso","Castor","Pollux","Draco","Bellona","Carme","Elara","Cressida","Nysa","Hydrus","Zosma","Ishtar","Galatea","Tethys","Ariel","Umbriel","Rigel","Praxis","Talitha","Alcor","Athena","Canopus","Rigelus","Atlas","Acheron","Miranda","Charon","Artemis","Mizar","Triton","Halcyon","Achernar","Metis","Nix","Deneb","Cetus","Maia","Eris","Ioannes","Proteus","Hyperion","Ceres","Fornax","Perseus","Andromeda"],Px=["Reach","Rift","Prime","Gate","Expanse","Drift","Minor","Strait","Pass","Veil","Belt","IX","Rise","IV","Deep","Terminus"],ku=["Valkyr","Aquila","Solis","Lyrian","Orion","Argent","Cygnus","Axiom","Corvus","Altair","Pavo","Atlas","Nadir","Oryn","Hydra","Hyperion","Vega","Nova","Arcturus","Vesta"],Lx=["#86c6f4","#85b6ff","#80d7e5","#85ceee","#93afff"],Dx=["#ff9b60","#ed805d","#ffb46f","#ff7654","#f0844f"];function lc(){return Array.from(crypto.getRandomValues(new Uint8Array(4)),i=>i.toString(16).padStart(2,"0")).join("")}var _n=172,Ca=157,Vu=12.4,mi=.72;function xr(i,e){return e>i.depart?lt((e-i.depart)/mi,0,1)**3*2400:-(lt((i.arrive-e)/mi,0,1)**3)*(1150+i.length*2)}function Hu(i){let e=mt(i),t=mt(i+"/layout"),n=mt(i+"/names"),s=e.pick(Rx),r=(n()<.34?s:n.pick(Ix))+" "+e.pick(Px),o=e.pick(ku),a=e()<.5?0:1,c=e()<.5?1:0,l=[0,1].map(g=>({side:g,sign:1-g*2,name:g?e.pick(ku.filter(v=>v!==o)):o,light:e.pick(g?Dx:Lx),family:c^g,sweep:e.range(.65,1.3),arm:e.range(.82,1.14),fin:e.range(.85,1.35),ships:[],wings:[],squadrons:[]})),h={seed:i,name:r,fleets:l,winner:a,ships:[],fighters:[],kills:[],r:mt(i+"/sky")},f=0;for(let g of l){let v=g.sign,m=(S,b,A,T,_)=>{let w=zu[S]*t.range(.9,1.1),F={id:f++,f:g,rank:S,origin:ce(b*v,A,T*v),length:w,die:_,phase:t()*Fn,yaw:t.range(.09,.49),pos:ce(),rot:new et,vel:ce(),spin:t.range(.6,1.4)};return g.ships.push(F),h.ships.push(F),_<_n&&h.kills.push(F),F},d=a===g.side,x=m(4,-181,g.side?21:-12,86,d?1/0:Ca);x.yaw=.32,x.length=208,m(3,-255,57,-123,d?1/0:137),m(3,-187,-59,-69,d?118:107),m(3,-325,t.range(-64,-14),127,d?1/0:144);for(let S=0;S<7;S++){let b=S/7*Fn+.6*g.side;m(2,-t.range(155,345),Math.sin(b)*98+t.range(-12,12),Math.cos(b)*241,d&&S%3===0?1/0:27+14*S+t.range(0,12))}for(let S=0;S<14;S++){let b=S%2;m(1,-t.range(112,357),t.range(-105,99),-255+Math.floor(S/2)*87+b*42,d&&S%5===0?1/0:t.range(21,146))}for(let S=0;S<25;S++){let b={f:g,index:S,phase:t()*Fn,speed:t.range(.086,.172),high:t.range(24,92),range:t.range(72,235),y:t.range(-65,67),z:t.range(-204,204),bank:t.range(0,Fn),x:t.range(-97,95),cross:t.range(25,92),members:[]};for(let A=0;A<8;A++){let T=(A%2?1:-1)*Math.ceil(A/2),_={id:f++,f:g,row:b,k:A,wing:T,rank:0,pos:ce(),rot:new et,vel:ce(),phase:t()*Fn,length:zu[0]*t.range(.84,1.21),die:d&&t()<.48?1/0:t.range(12,154)};g.wings.push(_),b.members.push(_),h.fighters.push(_)}g.squadrons.push(b)}Object.assign(g.squadrons[0],{x:-34,y:18,z:159,high:19,phase:-.96,bank:.97,speed:.174,range:155,cross:58})}let u=mt(i+"/arrival");for(let g of l){for(let[v,m]of g.ships.entries()){let d=v===0?0:1+Math.floor((v-1)/5);m.arrive=(g.side?6.75:1.55)+(d?d*.65+u.range(-.19,.25):0)}for(let v of g.squadrons){v.launch=10.6+v.index*3.5+u.range(0,1.1),v.home=g.ships[v.index%4],v.side=v.index%2?1:-1;for(let m of v.members)m.arrive=v.launch+m.k*.17,m.die!==1/0&&(m.die=Math.max(m.die,m.arrive+u.range(14,32)))}}let p=mt(i+"/departure");for(let g of[...h.ships,...h.fighters])g.depart=g.die<_n?1/0:g.rank===4?168.1:g.rank?p.range(165.1,167.9):p.range(164.1,166.4);return Fu(h,mt(i+"/tactics")),Ux(h.ships),h.kills.sort((g,v)=>g.die-v.die),kx(h),Fx(h),h.events=Ox(h),Vx(h),Bu(h,mt(i+"/orders")),Bx(h),zx(h),h}var cc=new bn(0,0,0,"YXZ"),Nx=ce();function nn(i,e,t=i.pos){let{f:n,phase:s,origin:r,rank:o,yaw:a}=i,c=n.sign,l=[0,1.03,.82,.58,.47][o],h=Math.min(e,i.systems?.drive.down??1/0),f=s+h*.038,u=t===i.pos?i.vel:Nx;u.set(c*(l+.19*Math.cos(f)),.26*Math.cos(f*1.14),c*(.304*Math.sin(f)-l*Math.sin(a)));let p=Ou(i,e,t,u);return t.add(r),t.x+=c*(h*l+Math.sin(f)*5),t.z-=c*(h*l*Math.sin(a)+8*Math.cos(f)),t.y+=Math.sin(f*1.14)*6,t===i.pos&&i.rot.setFromEuler(cc.set(.035*Math.cos(f)+p.bank,a+(c<0?Math.PI:0)+.1*Math.sin(f)+p.yaw,.045*Math.sin(f*1.14))),t}function Ux(i){let e=[...i].sort((r,o)=>o.length-r.length),t=ce(),n=[],s=e.map(r=>{let o=[];for(let a=0;a<=Math.ceil(Math.min(_n,r.die));a++)nn(r,Math.min(a,r.die)),t.set(1,0,0).applyQuaternion(r.rot),o.push({x:r.pos.x,z:r.pos.z,y:r.pos.y,c:t.x,s:t.z});return o});for(let r=0;r<e.length;r++){let o=e[r],a=.56*o.length,c=(o.f.family?.35:.205)*o.length;n.length=0;for(let u=0;u<r;u++){let p=e[u],g=.56*p.length,v=(p.f.family?.35:.205)*p.length,m=.113*(o.length+p.length)+1.5,d=1/0,x=-1/0;for(let S=0;S<Math.min(s[r].length,s[u].length);S++){let b=s[r][S],A=s[u][S],T=A.x-b.x,_=A.z-b.z,w=Math.abs(b.c*A.c+b.s*A.s),F=Math.abs(b.c*A.s-b.s*A.c);Math.abs(T*b.c+_*b.s)>a+g*w+v*F+3||Math.abs(_*b.c-T*b.s)>c+v*w+g*F+3||Math.abs(T*A.c+_*A.s)>g+a*w+c*F+3||Math.abs(_*A.c-T*A.s)>v+c*w+a*F+3||(d=Math.min(d,A.y-b.y-m),x=Math.max(x,A.y-b.y+m))}d<x&&n.push([d,x])}let l=0,h=0;n.sort((u,p)=>u[0]-p[0]);for(let[u,p]of n)l>u&&l<p&&(l=p);n.sort((u,p)=>p[1]-u[1]);for(let[u,p]of n)h<p&&h>u&&(h=u);let f=l<-h?l:h;o.origin.y+=f;for(let u of s[r])u.y+=f}}var oc=ce(),ac=ce(),ws=ce();function Wu(i,e,t=i.pos){let{f:n,phase:s,row:r,wing:o}=i,a=n.sign,c=r.phase+e*r.speed-Math.abs(o)*.055,l=c*1.59+r.bank,h=s+e*.46;t.set((r.x+Math.sin(c)*r.range+Math.sin(h)*2.6)*a,r.y+Math.cos(l)*r.high+o*1.85+1.6*Math.cos(h),(r.z+r.cross*Math.sin(c*2+r.bank)+o*6.2+Math.cos(h)*4)*a);let f=e-i.arrive,u=r.home,p=Math.min(u.link.down,n.blackout,u.die),g=Ye(f,6,r.mission==="hunt"?18:13)*(1-Ye(e,p,p+7));if(g>0&&r.mission==="escort"){let v=e*.171+r.bank+o*.046;ws.set(Math.cos(v)*(u.length*.61+37)-Math.abs(o)*4,18+10*Math.sin(v*2)+o*2.7,r.side*(u.length*.33+28)+Math.sin(v)*23+o*4.4),t.lerp(ws.applyQuaternion(u.rot).add(u.pos),g)}else if(g>0&&r.mission==="hunt"){let v=r.prey.members[i.k],m=e-1.05-Math.abs(o)*.19,d=g*(1-Ye(m,v.die,v.die+8));m>v.arrive&&d>0&&(tn(v,Math.min(m,v.die),ws),ws.y+=5+o*1.45,ws.z+=o*2.7,t.lerp(ws,d),t.y+=Math.sin(d*Math.PI)*(36+o*3))}if(e>p){let v=Ye(e,p,p+9);t.z+=v*o*13,t.y+=v*Math.sin(s)*31,e>n.ships[0].die&&(t.x-=a*6*(e-n.ships[0].die)**2)}if(f<8&&(vt(u,-.06,.018,r.side*(u.f.family?.274:.18),oc),ac.set(1,.06,r.side*.42).applyQuaternion(u.rot),oc.addScaledVector(ac,Math.max(0,f)*21),t.lerp(oc,1-Ye(f,1,8))),t===i.pos){let v=i.vel.set(a*(Math.cos(c)*r.range*r.speed+1.196*Math.cos(h)),-Math.sin(l)*r.high*r.speed*1.59-.736*Math.sin(h),a*(r.cross*Math.cos(c*2+r.bank)*2*r.speed-1.84*Math.sin(h)));f<8&&v.lerp(ac.multiplyScalar(21),1-Ye(f,1,8)),i.rot.setFromEuler(cc.set(.58*Math.sin(l)+.14*Math.sin(h),Math.atan2(-v.z,v.x),Math.atan2(v.y,Math.hypot(v.x,v.z))))}return t}var xn=6,An=ce(),pi=ce(),Gu=ce();function Fx(i){let e=[],t=ce(),n=ce(),s=ce(),r=ce(),o=ce();i.collisions=[];let a=_n*xn+2;for(let c of i.fighters)c.path=new Float32Array(a*3),c.first=Math.ceil(c.arrive*xn),c.avoid=0,c.last=0,c.dodge=0;for(let c of i.ships)c.axis=ce();for(let c=0;c<a;c++){let l=c/xn;for(let h of i.ships)nn(h,Math.min(l,h.die)),h.axis.set(1,0,0).applyQuaternion(h.rot),l>=h.die&&tc(h,l-h.die);e.length=0;for(let h of i.fighters){if(c<h.first||c>Math.ceil(h.die*xn))continue;Wu(h,l,t),c===h.first&&t.toArray(h.path,c*3),An.fromArray(h.path,Math.max(c-1,h.first)*3),pi.copy(t),pi.y+=h.avoid,r.subVectors(pi,An).clampLength(0,10),h.avoid*=.93,h.dodge*=.75;let f=null;for(let u of i.ships){let p=u.length;if(t.distanceToSquared(u.pos)>(p*.84+36)**2||u===h.row.home&&l-h.arrive<1.6)continue;let v=Math.max(0,l-u.die)?u.breakup.parts:null;for(let m=0;m<(v?.length||1);m++){let d=v?.[m];if(d?.dead)continue;let x=d?d.half:.49;d?(o.set(1,0,0).applyQuaternion(d.q).applyQuaternion(u.rot),s.copy(d.center).applyQuaternion(d.q).add(d.offset).multiplyScalar(p).applyQuaternion(u.rot).add(u.pos)):(o.copy(u.axis),s.copy(u.pos)),n.subVectors(pi,s);let S=n.dot(o),b=(d?d.wide:u.f.family?.276:.18)*p+2,A=(d?d.high:.12)*p+2;if(Math.abs(S)>p*x+29)continue;n.addScaledVector(o,-lt(S,-p*x,p*x));let T=Math.hypot(n.x,n.z);if(T>b+24||Math.abs(n.y)>A+24)continue;let _=Math.sign(n.y)||1,w=Math.max(0,A+9-Math.abs(n.y))*(1-Ye(T,b,b+24)),F=Math.min(h.row.mission==="hunt"?7:4.4,w);if(h.avoid+=_*F,T<b&&Math.abs(n.y)<A){let I=Math.max(0,A-Math.abs(n.y)-F);if(I>4.5&&Math.abs(r.y)>3.6&&l-h.arrive>3&&T<b*.77){f=u;break}h.avoid+=_*I}}if(f)break}t.y+=h.avoid;for(let u of e){if(u.die<=l||u.row===h.row)continue;let p=t.x-u.pos.x,g=t.y-u.pos.y,v=t.z-u.pos.z;if(p*p+g*g+v*v>289)continue;let m=3*Math.max(c-1,u.first);s.set(An.x-u.path[m],An.y-u.path[m+1],An.z-u.path[m+2]),n.set(p,g,v).sub(s);let d=n.lengthSq(),x=lt(-s.dot(n)/Math.max(1e-4,d),0,1),S=s.addScaledVector(n,x).length();if(S<1.32&&d>7&&l-h.arrive>1&&l-u.arrive>1){t.lerp(An,1-x),u.die=l,u.pos.copy(t),t.toArray(u.path,c*3),f=u;break}if(S<5){let b=(g<0?-1:1)*(5-S)*.65;h.avoid+=b,t.y+=b}}f&&(h.die=l,h.collision=!0,i.collisions.push({t:l,other:f,u:h,pos:t.clone(),velocity:r.clone().multiplyScalar(xn)})),h.pos.copy(t),t.toArray(h.path,c*3),e.push(h)}}}function tn(i,e,t=i.pos){if(!i.path)return Wu(i,e,t);let n=lt(e*xn,i.first,Math.ceil(i.die*xn)),s=Math.min(Math.floor(n),_n*xn),r=Math.max(i.first,s-1),o=Math.min(s+1,Math.ceil(i.die*xn));if(An.fromArray(i.path,s*3),pi.fromArray(i.path,o*3),t.lerpVectors(An,pi,n-s),t===i.pos){An.fromArray(i.path,r*3);let a=i.vel.subVectors(pi,An).multiplyScalar(xn/Math.max(1,o-r));if(o>s){let c=Math.min(o+1,Math.ceil(i.die*xn),_n*xn+1);An.fromArray(i.path,s*3),pi.fromArray(i.path,c*3),Gu.subVectors(pi,An).multiplyScalar(xn/(c-s)),a.lerp(Gu,n-s)}i.rot.setFromEuler(cc.set(.53*Math.sin(i.row.bank+e*.29)+.15*Math.sin(i.phase+e*.46),Math.atan2(-a.z,a.x),Math.atan2(a.y,Math.hypot(a.x,a.z))))}return t}function Xu(i,e){for(let t of i.ships)nn(t,Math.min(e,t.die)),t.breach?.bow&&Lu(t,e),e>=t.die&&tc(t,e-t.die);for(let t of i.fighters)tn(t,Math.min(e,t.die))}function Ox(i){let e=mt(i.seed+"/guns"),t=[];for(let n of i.fleets){let s=i.fleets[1-n.side];for(let r of[...n.ships,...n.wings.filter(o=>o.k===0)]){let o=r.rank>0,a=Math.max(Vu,r.arrive+4)+(r.rank===4?n.side*1.52:e()*9.7);for(;a<Math.min(r.die,Ca);){let c=e(),l=o?a===Vu?n.family?"lance":"rail":n.family?c<.22?"ion":c<.4?"lance":c<.49?"missile":"plasma":c<.19?"missile":c<.38?"flak":c<.6?"rail":"cannon":"bolt",h=l==="lance"?.82:l==="missile"?e.range(2.9,4.7):l==="rail"?.34:e.range(.65,1.17),f=l==="flak"?s.wings.filter(p=>p.arrive+3<a&&p.die>a+h):s.ships.filter(p=>p.die>a+h),u=e.pick(f);u&&a+h<r.die&&(o||e()<.51)&&t.push({t:a,end:a+h,gun:r,target:u,kind:l,side:e()<.5?-1:1,at:e.range(-.39,.38),bias:e.range(-1,1)}),a+=o?e.range(5.2,10)/(1+.16*r.rank):e.range(3.2,6.3)}}}for(let n of i.kills){let s=i.fleets[1-n.f.side].ships.find(r=>r.die>n.die);s&&t.push({t:n.die-(s.f.family?1.31:.56),end:n.die,gun:s,target:n,kind:s.f.family?"lance":"rail",side:1,at:0,bias:.1,kill:!0})}return t.filter(n=>n.kill||!t.some(s=>s.kill&&n.gun===s.gun&&n.end+.55>s.t&&n.t<s.end+.55)).sort((n,s)=>n.t-s.t)}function Bx(i){let e=ce(),t=ce();for(let n of i.events){let s=n.gun,r=s.row;if(!r||r.mission==="strike"||n.t<s.arrive+9||gr(r.home,n.t)||n.t>r.home.die)continue;tn(s,n.t),t.copy(s.vel).normalize();let o=r.prey?.members||i.fleets[1-s.f.side].wings,a=-1/0,c;for(let l of o){if(l.arrive>n.t||l.die<=n.end)continue;tn(l,n.end,e),e.sub(s.pos);let h=e.length(),f=t.dot(e.normalize());if(h<3||h>122||f<.35)continue;let u=f-h*.006;u>a&&(a=u,c=l)}c&&(n.target=c,n.intercept=!0,n.focus=!1)}}function zx(i){let e=mt(i.seed+"/batteries"),t=i.fleets.find(f=>!f.family).ships[0],n=i.fleets[1-t.f.side].ships[0],s=i.events.filter(f=>f.kill||f.gun!==t||f.t<13.75||f.t>24),r=i.fleets[1-t.f.side].ships.filter(f=>f.rank>=2&&f.die>26).sort((f,u)=>u.origin.y-f.origin.y)[0];s.push({t:18.46,end:19.44,gun:t,target:r,kind:"cannon",at:.22,bias:.5,side:1,featured:!0},{t:20.81,end:24.77,gun:t,target:n,kind:"missile",at:-.14,bias:.4,side:-1});let o=t.f.ships.filter(f=>f.rank<4&&f.die>23).sort((f,u)=>(f.origin.z-u.origin.z)*t.f.sign+.48*(u.origin.y-f.origin.y))[0];s.push({t:21.12,end:21.78,gun:o,target:n,kind:"rail",at:-.28,bias:.68,side:1,cover:!0});for(let f of[...s]){if(f.cover||f.gun.rank<2||f.kill||!["plasma","cannon","rail"].includes(f.kind)||!f.featured&&e()>.72||gr(f.gun,f.t))continue;let u=f.gun.rank>=3?3:2;f.mount=0,f.broadside=!0;for(let p=1;p<u;p++){let g=p*(f.featured?.255:.148);if(f.end+g>=Math.min(f.gun.die,f.target.die))break;s.push({...f,mount:p,t:f.t+g,end:f.end+g,at:lt(f.at-p*.092,-.421,.424),bias:e.range(-1,1)})}}let a=ce(),c=ce(),l=ce(),h=new Set(i.collisions.flatMap(f=>[f.u,f.other]));for(let f of i.fighters){if(!isFinite(f.die)||h.has(f))continue;let u=f.die-.59;tn(f,f.die,a);let p=-1/0,g=null;for(let v of i.fleets[1-f.f.side].squadrons){let m=v.members[1+f.id%7];if(m.arrive+1>u||m.die<f.die)continue;tn(m,u),l.subVectors(a,m.pos);let d=l.length();if(d<3||d>275)continue;let x=v.prey===f.row&&!gr(v.home,u),S=c.copy(m.vel).normalize().dot(l.normalize())-d*.0018+(x?.18:0);S>p&&(g=m,p=S)}g&&p>.06&&s.push({gun:g,target:f,kind:"bolt",t:u,end:f.die,at:0,bias:.1,side:1,intercept:!0})}i.events=s.sort((f,u)=>f.t-u.t)}function kx(i){let e=mt(i.seed+"/reactors");i.wells=[];for(let t of i.kills)t.failure=t.rank===4?"magazine":e.pick(["drive","magazine","fuel","core"]),(t.die===107||t.die===137)&&(t.failure="core"),Ru(t,mt(i.seed+"/break/"+t.id)),t.failure==="core"&&t.rank>=3&&(nn(t,t.die),t.breach=sc(t,t.die+.09,!1),i.wells.push({t:t.die+.6,p:vt(t,-.19,0,0),radius:t.length*1.28,source:t}));i.torpedoTime=e.range(51,56)}function Vx(i){let e=i.fleets.find(l=>l.family),t=e.ships[0],n=i.fleets[1-e.side].ships[0],s=i.torpedoTime;nn(n,s),n.breach=sc(n,s,!0);let{x:r,y:o,z:a}=n.breach.center,c=vt(n,r,o,a);i.wells.push({t:s,p:c,radius:118,source:n,weapon:!0});for(let l of i.events)l.kill&&l.gun===t&&l.end>s-4&&l.t<s+1&&(l.gun=e.ships.find(h=>h!==t&&h.die>l.end));i.events=i.events.filter(l=>l.gun!==t||l.end<s-4||l.t>s+1),i.events.push({t:s-3,end:s,gun:t,target:n,kind:"gravity",side:1,at:.24,bias:.29,field:c}),i.events.sort((l,h)=>l.t-h.t),i.wells.sort((l,h)=>l.t-h.t)}function vt(i,e,t,n,s=ce()){return s.set(e,t,n).multiplyScalar(i.length).applyQuaternion(i.rot).add(i.pos)}function Ts(i,e){let t=0,n=i.length;for(;t<n;){let s=t+n>>1;i[s].t<e?t=s+1:n=s}return t}var As=`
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
`;function Yu(){let i=new Uint8Array(131072),e=mt("dust");for(let n=0;n<i.length;n+=2)i[n]=e()*256;for(let n=0;n<256;n++)for(let s=0;s<256;s++)i[2*(256*n+s)+1]=i[2*((s+37)%256+256*((n+17)%256))];let t=new Dn(i,256,256,Hn);return t.minFilter=t.magFilter=Dt,t.wrapS=t.wrapT=ii,t.needsUpdate=!0,t}var hc=`varying vec2 vUv;
void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}`,Gx=As+`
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
}`,Hx=As+`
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
}`;function qu(i,e,t,n){let s=new Nt(n,n/2,{depthBuffer:!1,wrapS:ii,minFilter:pn,generateMipmaps:!0}),r=new Et(new Un(2,2),new Ct({uniforms:e,vertexShader:hc,fragmentShader:t,depthTest:!1}));r.frustumCulled=!1;let o=i.getRenderTarget(),a=i.xr.enabled;try{i.xr.enabled=!1,i.setRenderTarget(s),i.render(r,new li)}finally{i.setRenderTarget(o),i.xr.enabled=a,r.material.dispose(),r.geometry.dispose()}return s}var Wx=`varying vec3 ray;
void main(){
  ray=position;
  vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);
  gl_Position=p.xyww;
}`,Xx=`
varying vec3 ray;
uniform sampler2D deepMap, globe;
uniform vec3 sun,starColor,planet,tint,surface,cloud,ringN,moon,moonB;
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
}`,qx=[[1194090,5515861,14126454,3772372,1458538,12048356],[1196892,2504049,7058125,4896465,1524564,15325624],[1980003,6894152,13533018,15042117,8337188,16765094],[2702696,2959456,8946391,8752632,2828124,13485307],[1256801,2510967,12088135,4367359,1522541,12641023]],Yx=[[1,.82,.61],[.86,.85,.96],[1.18,.78,.49],[1.06,.81,.65],[.81,.845,1.035]];function Zx(i,e){let t=i.r,[n,s,r,o,a,c]=t.pick(qx).map(S=>new Ze(S)),l=t()<.43?1:0,h=ce(t.range(.79,.88),t.range(.018,.19),t.range(-.59,-.41)).normalize(),f=ce(t.range(.06,.34),t.range(.12,.34),-1).normalize(),u=t.range(-.41,.4),p=new Qe().setFromMatrix4(new ft().makeRotationZ(u)),g=ce(Math.sin(u),Math.cos(u),t.range(.28,.65)).normalize(),v=t.range(.31,.445),m={randomMap:e,mist:n,dust:s,haze:r,tint:o,surface:a,cloud:c,planet:f,sun:h,tilt:p,ringN:g,angle:t.range(-.53,.61),offset:ce(t()*91,t()*73,t()*63),size:v,bands:l,dustBands:t.range(.39,.91),spin:0,seed:t()*49,moonSize:t.range(.042,.078),screenOutput:!1,moon:ce(.62,t.range(.13,.36),-.92).normalize(),moonB:ce(-.35,.028,-.93).normalize(),ringWidth:t.range(1.21,2.38)},d=mt(i.seed+"/system"),x=m.biome=Math.floor(d()*5);return x===1?(f.set(d.range(.11,.37),-.54,-1).normalize(),m.size=.61,m.dustBands=0,m.bands=0,m.moonSize*=.47,o.setHex(5683934),a.setHex(1524067),c.setHex(12445680),h.set(.64,.36,-.77).normalize()):x===2?(f.set(.22,.15,-1).normalize(),m.size=.357,m.dustBands=0,m.bands=0,n.setHex(6498595),r.setHex(15898964),o.setHex(14639141),a.setHex(1904657),c.setHex(5520178),h.set(.85,-.129,-.58).normalize(),m.moon.set(.82,.31,-.86).normalize()):x===3?(m.bands=1,m.size=.478,m.dustBands=.36,f.set(.76,.19,-1).normalize(),g.set(-.68,.64,.34).normalize(),h.set(.08,.14,-1).normalize(),m.moon.set(.28,-.04,-.83).normalize(),o.setHex(5427149),a.setHex(1201505),c.setHex(13691342),n.setHex(1459795),s.setHex(2385262),r.setHex(9025694)):x===4&&(f.set(.09,.086,-1).normalize(),m.size=.256,m.bands=1,m.dustBands=.91,g.set(.86,.43,.45).normalize(),m.moon.set(.76,.07,-.76).normalize(),h.set(.55,.38,-.88).normalize(),a.setHex(3297685),o.setHex(9159149),s.setHex(5582690),r.setHex(8816601)),x!==0&&(f.x+=d.range(-.126,.133),f.normalize(),m.size*=d.range(.86,1.17),h.y+=d.range(-.14,.073),h.normalize()),m.starColor=new Ze(...Yx[x]),m}function Jx({planet:i,size:e,sun:t,surface:n,tint:s,cloud:r,mist:o,dust:a,haze:c,starColor:l}){let h=t.clone().addScaledVector(i,-.74).add(ce(.04,.19,0)).normalize(),f=.5-.5*i.dot(h),u=v=>v.multiplyScalar(1/Math.max(.001,v.r,v.g,v.b)),p=u(s.clone().lerp(n,.33)).lerp(r,.2).multiplyScalar(e*e*(.29+.29*f)),g=u(o.clone().lerp(a,.48).lerp(c,.16)).multiplyScalar(.027);return{starColor:l,ambient:g,bounce:p,planet:i,limb:Math.sqrt(1-e*e)}}function Zu(i,e,t,n,s){let r=Zx(t,n),o=Object.fromEntries(Object.entries(r).map(([h,f])=>[h,{value:f}])),a=qu(e,o,Gx,s?2048:4096),c=qu(e,o,Hx,s?1024:2048);o.deepMap={value:a.texture},o.globe={value:c.texture};let l=new Et(new Ti(2,2,2),new Ct({uniforms:o,vertexShader:Wx,fragmentShader:Xx,side:Gt,depthWrite:!1,depthTest:!1}));return l.frustumCulled=!1,l.renderOrder=-9999,i.add(l),t.sun=r.sun,t.light=Jx(r),{update(h,f){o.spin.value=h*12e-5,o.screenOutput.value=f},dispose(){i.remove(l),l.geometry.dispose(),l.material.dispose(),a.dispose(),c.dispose()}}}var Ht=5988968,Es=8488325,Kx=10987682,Lt=3159612,Zn=1382686,Cs=527376,Pi=10123342,$x=7487539,Ju=11507330,uc=new Map,Qx=i=>i.isColor?i:(uc.has(i)||uc.set(i,new Ze(i)),uc.get(i)),_r=class{p=[];n=[];c=[];zone=[];nozzle=[];engines=[];mounts=[];solids=[];tear=[];edges=[];constructor(e,t){this.layout=e,this.pitch=t}poly(e,t,n=0,s=!1){let r=Qx(t),o=e[0],a=ce(),c=ce();for(let l=2;l<e.length;l++){let h=e[l-1],f=e[l];if(a.subVectors(h,o).cross(c.subVectors(f,o)),!(a.lengthSq()<1e-22)){a.normalize();for(let u of[o,h,f]){this.zone.push(n+32*s),this.p.push(u.x,u.y,u.z),this.n.push(a.x,a.y,a.z),u.bend?this.tear.push(u.bend.x,u.bend.y,u.bend.z,u.seam+(u.heat||0)*.5):this.tear.push(0,0,0,u.seam?u.seam+.5:0),this.c.push(r.r,r.g,r.b);let p=this.port;p?this.nozzle.push((u.y-p.y)/p.r,(u.z-p.z)/p.r):this.nozzle.push(4,4)}}}}loft(e,t,n=.61,s=8){let r,o=[],a=new rn,c=this.p.length/3;for(let l=0;l<e.length;l++){let[h,f,u,p,g,v=0]=e[l],m=[],d=Math.cos(v),x=Math.sin(v);for(let S=0;S<s;S++){let b=(S+.5)*Fn/s,A=Math.cos(b),T=Math.sin(b);s===8&&(A=Math.sign(A)*(Math.abs(A)>.6?1:n),T=Math.sign(T)*(Math.abs(T)>.6?1:n)),s===4&&(A=Math.sign(A),T=Math.sign(T)),A*=p*.5,T*=g*.5,m.push(ce(h,f+A*d-T*x,u+T*d+A*x))}for(let S of m)a.expandByPoint(S);if(!r)o.push([...m].reverse());else for(let S=0;S<s;S++){let b=(S+1)%s;o.push([r[S],r[b],m[b],m[S]])}if(r&&this.cut&&r[0].x!==h){let S=new rn().setFromPoints(r).union(new rn().setFromPoints(m));S.distanceToPoint(this.cut.center)<=this.cut.radius&&this.sections.push({a:r,b:m,box:S})}l===e.length-1&&o.push(m),r=m}if(this.layout)Cu(this,o,t,e);else for(let l of o)this.poly(l,t);this.solids.push({box:a,start:c,end:this.p.length/3})}box(e,t,n,s,r,o,a,c=0){this.loft([[e-s*.5,t,n,r,o],[e+s*.5,t,n,r,o]],a,c,c?8:4)}tube(e,t,n,s,r,o,a=10){this.loft([[e-s*.5,t,n,r,r],[e+s*.5,t,n,r,r]],o,0,a)}engine(e,t,n,s,r,o=!1){let a=o?18:16,c=(l,h,f,u)=>this.tube(e+s*l,t,n,s*h,s*f,u,a);this.loft([[e,t,n,s,s],[e+.54*s,t,n,s*.87,s*.87],[e+1.6*s,t,n,s*1.14,s*1.14]],Lt,0,a);for(let l=0;l<4;l++)c(.13+.22*l,.071,1.022-l*.016,l%2?Ht:Zn);c(0,.086,1.052,o?Pi:Es),c(-.032,.053,.91,Cs),this.port={y:t,z:n,r:.384*s},c(-.053,.035,.768,r.clone().multiplyScalar(1.33)),this.port=null,this.engines.push({x:e-.08*s,y:t,z:n,size:s})}finish(){let e=new un;for(let[t,n]of[["position",this.p],["normal",this.n],["color",this.c]])e.setAttribute(t,new At(n,3));return e.setAttribute("nozzle",new At(this.nozzle,2)),e.setAttribute("zone",new At(this.zone,1)),e.setAttribute("tear",new At(this.tear,4)),{geo:e,engines:this.engines,mounts:this.mounts,solids:this.solids,edges:this.edges,rim:this.rim}}};function jx(i,e,t,n){let s=i.box.bind(i),r=i.loft.bind(i),o=[0,.072,.088,.117,.127][t]*e.arm,a=[0,.052,.061,.084,.069][t],c=e.color.clone().lerp(new Ze(1,.92,.79),.64).multiplyScalar(2.6),l=n.pick([Es,Ht,6910071,7566186]),h=n.pick([$x,Pi,6046261]),f=t===3?.79:t===4?.58:.38,u=d=>a*(1-lt((d-.09)*1.3,0,.54)),p=d=>o*(1-lt((d+.08)*1.78,0,1)*(1-f));r([[-.458,0,0,a*1.32,o*1.2],[-.3,0,0,a*1.41,o*1.69],[.06,0,0,a*1.36,o*1.52],[.408,.001,0,a*.74,o*f*1.6],[.51,.005,0,a*.58,o*f*1.2]],Lt,.48),s(-.04,-a*.26,0,.9,a*.68,o*1.34,Zn,.71);for(let d=0;d<8;d++){let x=-.427+d*.112,S=x+.105,b=d===3&&t!==4?h:n.pick([l,l,Ht,Es]),A=(T,_)=>[T,-.002,0,u(T)*1.68*_,p(T)*1.81*_];r([A(x,.92),A(x+.007,1),A(S-.008,1),A(S,.896)],b,.63);for(let T of[-1,1]){let _=p(x)*.67*T;s(x+.048,u(x)*.666,_,.061,.014,.015,Lt);for(let w=0;w<4;w++)s(x+.024+w*.015,u(x)*.745,_,.008,.012,.014,w===1?Ht:Zn)}}for(let d of[-1,1]){for(let S=0;S<14;S++){let b=-.396+S*.054,A=p(b)*d;if(s(b,-.004,A*.89,.052,a*.32,.017,Cs),s(b,.008,A*.946,.051,.003,.012,Ht),S%3!==0&&s(b+.006,7e-4,A*.98,.026,.0018,.003,c),t>=2)for(let T=0;T<4;T++){let _=b-.021+T*.014;s(_,-.003,A*.99,.003,a*.24,.004,T%2?Ht:Lt)}}let x=o*d;r([[-.436,0,x*.95,.086,.073],[-.38,.004,x*.93,.113,.11],[-.21,.007,x*.98,.128,.116],[-.072,0,x*.85,.083,.073]],l,.54);for(let S=0;S<5;S++)s(-.393+S*.04,.009,x,.016,.105,.112,S===3?h:Lt,.64);for(let S=0;S<4;S++)s(-.282+S*.015,.069,x,.009,.006,.062,Zn);if(i.engine(-.495,0,x*.98,t===1?.051:.064,e.color),t>=2&&i.engine(-.49,-a*.41,x*.39,.04,e.color),t===4){for(let S of[-1,1])r([[-.18,S*.035,.128*d,.031,.083],[.025,S*.037,.134*d,.032,.089],[.31,S*.027,.098*d,.03,.063],[.417,S*.014,.067*d,.023,.057]],l,.77);r([[-.15,0,d*.118,.05,.058],[.31,0,d*.092,.04,.034]],Cs,.74);for(let S=0;S<11;S++){let b=-.145+S*.041,A=d*(.157-Math.max(0,b)*.1);s(b,0,A,.006,.081,.017,Ht),s(b+.015,.016,A,.012,.0017,.003,S%3?c:h),s(b+.014,-.017,A,.018,.002,.003,Lt)}s(.019,.053,x,.19,.012,.031,Lt)}else if(t===3){r([[-.15,0,d*.121,.093,.069],[.04,0,d*.134,.124,.086],[.26,0,d*.11,.089,.073],[.408,.005,d*.062,.03,.047]],Ht,.46);for(let S=0;S<5;S++)s(-.064+S*.061,.006,d*.142,.052,.104,.087,S===3?h:l,.53);s(.388,0,.062*d,.174,.091,.058,l,.47),s(.466,0,.062*d,.023,.094,.061,Lt,.47)}else t===2?(r([[-.17,-.014,d*.086,.073,.064],[.16,-.024,d*.084,.05,.056],[.31,-.019,d*.052,.024,.026]],Ht,.63),s(.034,-.025,d*.091,.052,.054,.062,h,.59)):r([[.136,0,d*.038,.055,.036],[.51,.006,d*.045,.027,.02]],Ht,.46)}i.engine(-.508,.009,0,t>2?.078:.058,e.color);let g=t===4?-.154:-.21,v=t===4?-.042:0;for(let d=0;d<5;d++){let x=g-d*.009,S=.018*d;s(x,a*.76+S,v,.216-d*.034,.024,.09-d*.011,d===3?Zn:d===4?Kx:l,.72),d===3&&s(x+.001,a*.76+S,v,.116,.0026,.061,c,.8)}for(let d=0;d<(t>=3?7:3);d++){let x=g-.046+n.range(-.034,.022),S=v+n.range(-.018,.018),b=n.range(.015,.074);s(x,a*.77+.063+b/2,S,.0023,b,.0017,Lt),s(x,a*.77+.061+b,S,.003,.0016,.009,Ht)}let m=t===1?23:t===2?54:t===3?122:204;for(let d=0;d<m;d++){let x=n.range(-.42,.373),S=n.range(-.57,.57)*p(x),b=u(x)*.79,A=n.range(.006,.061),T=n.range(.006,.019),_=n.range(.006,.021);s(x,b,S,A,_,T,n.pick([Zn,Lt,Ht,l])),d%3===0&&s(x,b+_*.5,S,A*.79,.0035,T*.46,d%6?Es:Cs),d%5===0&&s(x,-b,S,A,.016,T,Ht)}for(let d of[1,-1]){let x=t===4?.135:t===3?.128:.103,S=t===3?.107:t===4?.098:.085;for(let A of[1,-1]){let T=x*A;s(.017,d*(S-.055),T*.72,.087,.031,x*.95,Lt,.6),s(.017,d*(S-.045),T,.077,.055,.07,l,.47),s(.017,d*(S-.023),T,.067,.012,.063,Zn,.39),i.mounts.push([.017,d*S,T])}let b=u(.29)*.96+.031;s(.283,d*(b-.042),0,.113,.052,.082,Lt,.48),s(.283,d*(b-.026),0,.079,.019,.071,l,.55),i.mounts.push([.283,d*b,0])}}function e_(i,e,t,n){let s=i.loft.bind(i),r=n.pick([8742992,6705476,6444107,7493965]),o=n.pick([11179904,9864825,11116944]),a=3418920,c=1644827,l=[0,.136,.208,.266,.303][t]*e.arm,h=t===3?.081:t===1?.046:.062,f=e.fin,u=e.color.clone().multiplyScalar(2.79),p=v=>.014-.028*Math.cos(5*v),g=(v,m)=>[v,p(v),0,m*h*1.54,m*h*1.17];s([g(-.445,.1),g(-.35,.76),g(-.21,1.09),g(-.08,1.12),g(.09,.76),g(.28,.54),g(.42,.01)],c,.49,12);for(let v=0;v<18;v++){let m=-.362+v*.038,d=1.21-.9*Math.abs(m+.118)*1.64;s([g(m,d*.91),g(m+.008,d),g(m+.02,d*.95)],v%5===0?Pi:r,.52,10)}for(let v of[-1,1]){let m=n.range(.98,1.02),d=t===4?.514:t===3?.397:.48,x=(T,_=1,w=0)=>{let F=-.49+(d+.49)*T,I=Math.sin(Math.PI*T)**.76,U=.08+(t===1?.74:.81)*Math.sin(Math.PI*(.1+.83*T))**1.21,Y=v*(l*U*(1.17-.66*T)+.014),Q=h*(-.34+Math.sin(5.57*T)*.55)*f+w,D=h*(.085+I*(1.35-.46*T))*_;return[F,Q,Y*m,D,D*(1.36+.7*I)*e.sweep,v*(.42+.45*Math.sin(5*T))]},S=(T,_,w,F,I,U=0)=>{let Y=[];for(let Q=0;Q<=F;Q++)Y.push(x(T+(_-T)*Q/F,w*(Q===0||Q===F?.93:1),U));s(Y,I,.47,10)};S(0,1,.78,24,a);let b=t===1?5:t===2?7:10;for(let T=0;T<b;T++)if(S(T/b+.002,(T+1)/b-.004,1.06,4,T%4===0?r:o),S(T/b+.004,T/b+.012,1.09,2,T%3===1?Pi:a),T>0&&T<b-1){let _=x((T+.15)/b);for(let w=0;w<3;w++){let F=x((T+.14+.12*w)/b,.067,_[3]*.4),I=x((T+.22+.12*w)/b,.035,_[3]*.46);F[2]+=.34*_[4]*v,I[2]+=.34*_[4]*v,s([F,I],w===0&&T%3===0?u:c,.55,6)}}let A=x(.16);i.engine(A[0]-.035,A[1]-.016,A[2]*.86,t===1?.034:.044,e.color,!0);for(let T=0;T<(t===4?3:2);T++){let _=T*.106;s([[-.328+_,.001,v*.025,.055,.061],[-.288+_,.017,v*l*.39,.05,l*.72],[-.19+_,.01,v*l*.7,.041,l*.75],[-.128+_,.008,v*l*.73,.016,.04]],T?Lt:r,.52,10)}if(t>1&&(s([[-.193,-.014,v*.041,.057,.063],[-.042,.002,v*.075,.064,.061],[.08,.015,v*.072,.044,.042],[.267,.018,v*.055,.037,.026],[.526,.014,v*.036,.005,.006]],r,.47,10),s([[.073,.028,v*.071,.011,.021],[.277,.037,v*.056,.008,.014],[.49,.018,v*.04,.002,.003]],Pi,.55,8)),t>=3){let T=(t===3?.154:.22)*f;for(let _=0;_<(t===3?2:3);_++){let w=-.362+.071*_,F=T*(1-_*.17),I=v*(.041+.014*_);s([[w-.028,F,I+.046*v,.005,.005],[w+.024,F*.77,I+.041*v,.061,.014],[w+.08,F*.45,I+.026*v,.09,.028],[w+.142,.019,I,.064,.051],[w+.21,.007,I,.016,.022]],_===1?a:o,.42,8),s([[w-.029,F,I+.047*v,.003,.003],[w+.022,F*.86,I+.042*v,.014,.017],[w+.123,.035,I,.022,.023]],r,.43,6)}}if(t>=2){let T=(_,w,F)=>{let I=x(_),U=I[5],Y=w*I[3],Q=F*I[4]*v;return I[1]+=Y*Math.cos(U)-Q*Math.sin(U),I[2]+=Q*Math.cos(U)+Y*Math.sin(U),I[3]=.0068,I[4]=.0048,I};for(let _=0;_<20;_++){let w=.18+_*.027,F=T(w,.23,.47),I=T(w+.026,.23,.47);s([F,I],c,.52,4);for(let U=0;U<3;U++){let Y=T(w+U*.006+.003,.23,.489),Q=T(w+U*.006+.006,.23,.489);Y[3]=Q[3]=.0016,s([Y,Q],(_+U)%4?u:Pi,.58,4)}}for(let _=0;_<13;_++){let w=.22+_*.035,F=T(w,.495,.14),I=T(w+.023,.495,.14);F[4]=I[4]=.015,s([F,I],_%4?Lt:Pi,.45,4)}}}i.engine(-.428,0,0,h*.88,e.color,!0);for(let v of[1,-1]){for(let m of[1,-1]){let d=m*Math.max(.108,l*.73),x=h*1.41+.021;s([[-.074,-.005,d*.84,.055,.058],[-.011,v*(x*.39),d,.101,.082],[.057,v*(x*.47),d,.095,.064],[.149,-.033,d*.82,.023,.039]],r,.47,10),i.box(.019,v*(x-.03),d,.071,.036,.059,Lt,.49),i.mounts.push([.019,v*x,d])}s([[.186,.002,0,.026,.13],[.274,v*.016,0,.076,.124],[.34,.005,0,.024,.092]],a,.41,10),i.mounts.push([.268,v*.071,0])}}function t_(i,e,t){let n=i.loft.bind(i),s=e.family?Ju:Es,r=t?4:8;n([[-.445,0,0,.112,.206],[-.155,.008,0,.16,.212],[.542,.014,0,.021,.032]],Ht,.52,r);for(let o of[-1,1])e.family?n([[-.426,.073,o*.418,.019,.012],[-.22,.025,o*.255,.067,.312],[.02,-.005,o*.146,.079,.261],[.29,-.006,o*.12,.028,.081],[.43,0,o*.102,.004,.013]],s,.48,r):(n([[-.364,.002,o*.237,.038,.403],[.196,.013,o*.105,.028,.067]],s,.57,4),n([[-.462,.116,o*.144,.174,.021],[-.088,.035,o*.095,.068,.04]],Ht,.54,4)),t||(n([[-.433,.013,o*.112,.114,.117],[.11,.018,o*.099,.066,.059]],Lt,.52),i.box(-.243,.014,o*.111,.23,.112,.125,s,.53),i.box(-.446,.013,o*.112,.016,.064,.077,e.color.clone().multiplyScalar(4),.49),i.tube(.157,-.012,o*.19,.28,.018,Zn,6),i.engines.push({x:-.45,y:.013,z:o*.112,size:.076}));t||n([[-.154,.071,0,.047,.089],[.025,.086,0,.115,.126],[.258,.037,0,.034,.054]],Cs,.52)}function Ku(i,e,t,n=!1){let s=new _r(t?Ta(e,t):null,t>=3?.009:.016),r=mt(i.seed+"/yard/"+e.side+"/"+t);return s.cut=e.ships.find(o=>o.rank===t&&o.breach)?.breach,s.sections=[],t?e.family?e_(s,e,t,r):jx(s,e,t,r):t_(s,e,n),t&&Au(s,mt(i.seed+"/peel/"+e.side+"/"+t)),s.cut&&(s.rim=Nu(s,s.cut)),s.finish()}function $u(i){let e=new _r(!1),t=new _r(!1),n=i.family?.079:.072,s=i.family?Ju:Ht;function r(o,a,c,l){for(let h=0;h<20;h++){let f=(u,p)=>ce(a*Math.cos(u*Fn/20),o+p*c,a*Math.sin(u*Fn/20));e.poly([f(h,0),f(h,1),f(h+1,1),f(h+1,0)],l),e.poly([ce(0,o+c,0),f(h+1,1),f(h,1)],l)}}r(-.022,.031,.009,Lt),r(-.013,.028,.005,s),r(-.008,.026,.003,Zn),e.box(-.012,-.003,0,.025,.02,.048,s,.47);for(let o of[-1,1]){e.loft([[-.02,-.002,o*.022,.018,.009],[.002,0,o*.022,.031,.012],[.016,-.003,o*.022,.018,.009]],s,.6,8),e.box(-.014,.008,o*.019,.016,.004,.008,Lt);let a=o*.0097;t.tube(.012,0,a,.036,.014,Zn,10),t.tube(.026,0,a,.021,.015,i.family?Pi:Es,10),t.tube((n+.032)/2,0,a,n-.032,.008,Lt,10),t.tube(n-.006,0,a,.012,.011,Ht,10),t.tube(n,0,a,.003,.008,Cs,10);for(let c=0;c<10;c++){let l=h=>ce(n,Math.cos((h+.5)*Fn/10),Math.sin((h+.5)*Fn/10));t.poly([ce(n,0,0),l(c),l(c+1)],Lt,o<0?-91:-92)}}return{...t.finish(),base:e.finish(),barrel:n}}function Qu(){let e=new Uint8Array(4194304),t=mt("armour shop");function n(r,o,a,c,l,h,f){for(let u=0;u<c;u++)for(let p=0;p<a;p++){let g=4*((r+p&1023)+1024*(o+u&1023)),v=Math.min(p,a-p-1,u,c-u-1);e[g]=v===0?32:v===1?145:l,e[g+1]=v===0?39:v===1?Math.min(255,h+27):h,e[g+2]=f,e[g+3]=v===1?148:0}}for(let r=0;r<1024;){let o=Math.floor(t.range(17,70));for(let a=0;a<1024;){let c=Math.floor(t.range(37,194)),l=t.range(82,138),h=t.range(119,178);if(n(a,r,c,o,l,h,t.range(57,163)),c>75&&t()<.36&&n(a+6,r+5,Math.round(c*.34),o-10,81,h*.75,131),t()<.14)for(let f=0;f<8;f++)n(a+c-32+f*3,r+4,3,Math.floor(o*.55),130,58,98);if(t()<.76)for(let f of[4,c-6])for(let u of[4,o-6])n(a+f,r+u,2,2,34,41,98);a+=c}r+=o}for(let r=0;r<e.length;r+=4)e[r+1]=Math.min(255,Math.max(0,e[r+1]+t.range(-10,10))),e[r+3]=Math.min(255,e[r+3]+t()*42);let s=new Dn(e,1024,1024);return s.wrapS=s.wrapT=ii,s.generateMipmaps=!0,s.magFilter=Dt,s.minFilter=pn,s.anisotropy=4,s.needsUpdate=!0,s}function ju(i,e,t,n,s){let r=t===4?1536:t===3?1024:512,o=new ms(-.6,.6,.6,-.6,.18,3.8);o.position.copy(s).applyAxisAngle(ce(0,1,0),-(.3+n.side*Math.PI)).multiplyScalar(2),o.lookAt(0,0,0),o.updateMatrixWorld();let a=new ft().multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),c=new Nt(r,r,{minFilter:Rt,magFilter:Rt,depthTexture:new dn(r,r,en)}),l=new wi({side:Jt,colorWrite:!1}),h=new Et(e,l);h.frustumCulled=!1;let f=i.getRenderTarget(),u=i.xr.enabled;try{i.xr.enabled=!1,i.setRenderTarget(c),i.render(h,o)}finally{i.setRenderTarget(f),i.xr.enabled=u,l.dispose()}return{projection:a,target:c}}var n_=`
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
varying float damage,blackout,faults;
void main(){
  vent=nozzle;
  vLocal=position;vColor2=color;rawNormal=normal;
  vec3 p=position,n=normal;
  damage=wreck;blackout=mod(state.x,4.);faults=floor(state.x*.25);
  float rowId=state.w;
  internalFace=step(31.5,zone);lip=0.;
  cut=cavity;
  bool wall=zone<0.;
  if(zone< -90.){
    float z=zone== -91.?-.0097:.0097;
    vec2 delta=cavity.yz-vec2(0.,z);
    float h=cavity.w*cavity.w-dot(delta,delta);
    float x=cavity.x-sqrt(max(0.,h));
    if(h<=0.||x<-.006||x>position.x+.0015){gl_Position=vec4(0.,0.,2.,1.);return;}
    float r=x<.0365?.0075:x>position.x-.012?.0055:.004;
    vec2 yz=position.yz*r+vec2(0.,z);
    delta=cavity.yz-yz;
    p=vec3(cavity.x-sqrt(max(0.,cavity.w*cavity.w-dot(delta,delta))),yz);
    vLocal=p;n=normalize(cavity.xyz-p);rawNormal=n;
  }else if(wall&&state.y<${wn}){gl_Position=vec4(0.,0.,2.,1.);return;}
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
}`,i_=As+`
varying vec2 vent;
varying vec4 scarsA,scarsB;
varying float internalFace,lip;
varying vec4 cut;
varying vec3 breachInfo;
varying vec3 vNormal,vLocal,vColor2,vWorld,rawNormal;
varying float damage,blackout,faults;
uniform vec3 key,sideColor,burstA,burstB;
uniform vec3 starColor,nebula,planetLight,planetDir;
uniform float planetLimb;
uniform bool reflections;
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
    if(mod(faults,2.)>.5)ready=0.;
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
    vec3 env=vec3(.032,.048,.075)+nebula+vec3(.086,.119,.155)*max(n.y,0.);
    env+=vec3(.043,.082,.113)*edge*edge;
    float facing=dot(n,planetDir);
    env+=planetLight*max(0.,.21+.79*facing);
    color=base*(env+starColor*diff*1.86*direct);
    color+=mix(starColor,vec3(.84),.32)*spec*(.39+.65*plate.a)*direct;
    color+=(vec3(.058,.093,.132)+nebula)*rim*(.25+diff)*(.36+.64*direct);
    if(reflections){
      // Broaden the reflected limb on rough panels. Mobile, XR and reduced
      // render scales keep the diffuse bounce without this specular lobe.
      float alignment=dot(reflect(-v,n),planetDir);
      float blur=.06+.24*plate.b;
      float disc=smoothstep(planetLimb-blur,planetLimb+blur,alignment);
      color+=planetLight*(.32*rim*max(facing,0.)+disc*(.18+.31*rim));
    }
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
    if(faults>1.5)color*=.045;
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
      float frame=exp(-abs(fissure-.054)*29.)*metal;
      float cavity=smoothstep(.013,.14,fissure)*smoothstep(.17,.61,slag.g);
      float light=.22+.76*max(dot(key,n),0.);
      vec3 fill=starColor*light+nebula*2.+planetLight*max(0.,dot(n,planetDir));
      color=mix(vec3(.012,.014,.018),vec3(.06,.069,.081),cavity*metal)*fill;
      color+=vec3(.073,.086,.099)*frame*fill;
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
}`;function ed(i,e,t,n){return new Ct({vertexShader:n_,fragmentShader:i_,vertexColors:!0,uniforms:{...i,small:{value:t},sideColor:{value:n},shadowed:{value:!!e},shadow:{value:e?.projection||new ft},depthMap:{value:e?.target.depthTexture||null}}})}var td=[0,35,56,89,138],s_={bolt:5,cannon:15,plasma:17,lance:27,rail:31,ion:39},r_=4.5,o_=25;function a_(i,e){if(e>=i.systems?.shield.down)return 0;let t=td[i.rank],n=i.shieldLog.findLast(r=>r.at<=e);if(!n)return t;let s=Math.min(t,n.left+Math.max(0,e-n.at-r_)*t/o_);return n.left===0&&s<t*.23?0:s}var dc=new et,fc=ce(),vr=ce();function pc(i,e,t,n,s){let r=i.fieldSize;dc.copy(i.rot).invert(),vr.subVectors(e,i.pos).applyQuaternion(dc).divideScalar(i.length).divide(r),fc.subVectors(t,e).applyQuaternion(dc).divide(r).normalize();let o=vr.dot(fc),a=o*o-vr.lengthSq()+1;return a<0||vr.lengthSq()<1?!1:(n.copy(vr).addScaledVector(fc,-o-Math.sqrt(a)).normalize(),s.copy(n).divide(r).normalize(),n.multiply(r),!0)}function nd(i){for(let t of i.ships)t.shieldLog=[],t.fieldSize=t.f.family?ce(.615,.24,.425):ce(.61,.212,.274);let e=t=>t.kind==="lance"&&!t.kill?t.t:t.end;for(let t of[...i.events].sort((n,s)=>e(n)-e(s))){let n=t.target,s=t.system==="shield"&&t.end===n.systems.shield.down;if(!n.rank||!t.hit||t.kind==="missile"&&!s||t.end>n.die||t.t>=t.gun.die)continue;let r=e(t),o=a_(n,s?r-1e-6:r),a=s||t.kill||t.kind==="gravity";if(!o&&!a)continue;let c={...n,pos:ce(),rot:new et,vel:ce()};nn(c,r);let l=ce(),h=ce(),f=r===t.t?t.hit.local.clone().multiplyScalar(n.length).applyQuaternion(c.rot).add(c.pos):t.hit.end;if(!pc(c,t.hit.launch,f,l,h)){if(!a)continue;h.set(1,0,0),l.set(n.fieldSize.x,0,0)}let u=a?0:Math.max(0,o-s_[t.kind]),p={at:r,left:u,local:l,normal:h,collapse:u===0,deflect:!a,power:o/td[n.rank]};n.shieldLog.push(p),o&&(t.shield=p)}}var l_=`
attribute vec3 strike,ink,radii;
attribute vec4 wave;
varying vec3 vInk,point,impact,axis;
varying vec4 pulse;
void main(){
  point=position*radii;impact=strike;axis=normalize(strike/(radii*radii));
  vInk=ink;pulse=wave;
  gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(point,1.);
}`,c_=`
varying vec3 vInk,point,impact,axis;
varying vec4 pulse;
uniform float intensity;
void main(){
  vec3 delta=point-impact;
  float d=length(delta),age=pulse.x,broken=pulse.y;
  float reach=.038+sqrt(age)*mix(.44,1.14,broken);
  float tail=1.-smoothstep(.0,.32,reach-d);
  float rim=mix(1.-smoothstep(.12,.36,reach),1.,broken);
  float edge=(1.-smoothstep(.0,.057,abs(reach-d)))*rim;
  float field=(1.-smoothstep(reach,reach+.036,d))*(.21+(.14+.39*rim)*tail+.48*edge);
  if(field<.001)discard;
  vec3 ref=abs(axis.y)<.9?vec3(0.,1.,0.):vec3(0.,0.,1.);
  vec3 x=normalize(cross(axis,ref)),y=cross(axis,x);
  vec2 uv=vec2(dot(delta,x),dot(delta,y))*32.;
  vec2 cell=vec2(1.,1.73205);
  vec2 a=mod(uv+.5*cell,cell)-.5*cell,b=mod(uv,cell)-.5*cell;
  vec2 f=dot(a,a)<dot(b,b)?a:b;
  float id=fract(sin(dot(floor((uv-f)*2.+.5),vec2(11.13,71.73)))*4375.1);
  f=abs(f);
  float h=.5-max(f.x,dot(f,vec2(.5,.866025)));
  float aa=clamp(fwidth(h),.012,.17);
  float seam=1.-smoothstep(.016,.038+aa,h);
  float flicker=.67+.33*sin(24.*age-58.*d+id*3.);
  float holes=smoothstep(.03,.38,age)*.24;
  float burn=mix(1.,(.59+.41*sin(40.*age+id*4.))*smoothstep(age-.24+holes,age+.06+holes,id),broken);
  float light=field*(.14+.92*seam+.39*edge)*flicker*burn;
  light+=exp(-d*22.)*(.46+.47*pulse.w);
  vec3 col=vInk*(.84+.16*pulse.z)+vec3(.11)*edge;
  gl_FragColor=vec4(col*light*1.46*mix(intensity,1.,broken),1.-smoothstep(.06,mix(.92,1.38,broken),age));
}`;function id(i){let e=new ai(1,40,22),t=64,n=new Ct({vertexShader:l_,fragmentShader:c_,uniforms:{intensity:{value:1}},transparent:!0,blending:Gi,depthWrite:!1,side:Jt,forceSinglePass:!0}),s=new ri(e,n,t);s.frustumCulled=!1,s.renderOrder=8,i.add(s);let r=e.attributes,o=new ft,a=ce();for(let c of["strike","ink","radii","wave"]){let l=c==="wave"?4:3;e.setAttribute(c,new Nn(new Float32Array(t*l),l))}return{reset(c){s.count=0,n.uniforms.intensity.value=c?.53:.91},add(c,l,h,f,u){if(s.count>=t||f>1.38)return;let p=s.count++,g=c.f.color,v=c.fieldSize;s.setMatrixAt(p,o.compose(c.pos,c.rot,a.setScalar(c.length))),r.strike.setXYZ(p,h.x,h.y,h.z),r.ink.setXYZ(p,g.r,g.g,g.b),r.radii.setXYZ(p,v.x,v.y,v.z),r.wave.setXYZW(p,f,+l.collapse,l.power,+u)},upload(){if(s.count){s.instanceMatrix.needsUpdate=!0;for(let c of["strike","ink","radii","wave"])r[c].needsUpdate=!0}},dispose(){i.remove(s),e.dispose(),s.dispose(),n.dispose()}}}var an=new ps,Mr=ce(),Sr=ce(),br=ce(),yr=ce(),Rs=ce(),On=ce(),Is=ce(),h_=ce(1,0,0),cd=ce(.46,0,0),Ia=new et;function kt(i,e,t){return t.copy(e).multiplyScalar(i.length).applyQuaternion(i.rot).add(i.pos)}function Ra(i,e){let t={...i,vel:ce(),pos:ce(),rot:new et};return i.rank?nn(t,e):tn(t,e),t}function sd(i,e,t,n,s,r,o){let a=i.model.geo.attributes.position;an.origin.subVectors(e,i.pos).applyQuaternion(Ia.copy(i.rot).invert()).divideScalar(i.length),o&&an.origin.set(o.x,.63,o.z);for(let c of[t,t*.46,-.17]){Rs.set(c,i.f.family?-.003:.001,n*.019),o&&Rs.set(o.x,-.15,o.z),an.direction.subVectors(Rs,an.origin).normalize();let l=1/0;for(let h of i.model.solids)if(an.intersectsBox(h.box))for(let f=h.start;f<h.end;f+=3){if(Mr.fromBufferAttribute(a,f),Sr.fromBufferAttribute(a,f+1),br.fromBufferAttribute(a,f+2),!an.intersectTriangle(Mr,Sr,br,!1,yr)||Tn(i,yr,r))continue;let u=yr.distanceToSquared(an.origin);u<l&&(l=u,s.local.copy(yr),Mn.getNormal(Mr,Sr,br,s.normal),s.normal.dot(an.direction)>0&&s.normal.negate())}if(isFinite(l))return}s.local.copy(Rs),s.normal.copy(an.direction).negate()}var u_=ce(0,1,0),d_=ce(1,0,0),f_=ce(0,0,1),p_=new et,m_=new et,g_=new et,gi=ce(),rd=ce(),mc=ce(),od=ce(),ad=new et;function Pa(i,e){let t=i.y<0?-1:1;return{yaw:Math.atan2(-t*e.z,e.x),pitch:Math.atan2(t*e.y,Math.hypot(e.x,e.z))}}function hd(i,e,t,n,s,r){s.copy(i.rot),e.y<0&&s.multiply(p_.setFromAxisAngle(d_,Math.PI)),s.multiply(m_.setFromAxisAngle(u_,t)),r.copy(s).multiply(g_.setFromAxisAngle(f_,n))}function ld(i,e,t){let n=i.pivots[e],{yaw:s,pitch:r}=Pa(n,t);if(Math.abs(s)>2.24||r<-.17||r>1.31)return!1;rd.set(-t.z,0,t.x).normalize();let o=i.geo.attributes.position;an.direction.copy(t).normalize();for(let a of[-.01,0,.01]){an.origin.copy(n).addScaledVector(rd,a);for(let c=0;c<i.pivots.length;c++){let l=i.pivots[c];if(c!==e&&an.distanceSqToPoint(l)<(i.barrel+.019)**2)return!1}for(let c of i.solids)if(an.intersectsBox(c.box)){for(let l=c.start;l<c.end;l+=3)if(Mr.fromBufferAttribute(o,l),Sr.fromBufferAttribute(o,l+1),br.fromBufferAttribute(o,l+2),an.intersectTriangle(Mr,Sr,br,!1,yr))return!1}}return!0}function ud(i){if(i.hit||i.blocked)return;if(i.gun.systems&&(i.kind==="lance"?i.end:i.t)>=i.gun.systems.guns.down){i.blocked=!0;return}for(let u of i.overlap||[])ud(u);let e=Ra(i.gun,i.t),t=Ra(i.target,i.end),n=ce(),s=ce(),r=ce(),o=ce(),a=i.kind==="missile"||i.kind==="gravity",c=-1;i.gun.rank?On.copy(e.pos):kt(e,cd,On),i.miss?(n.set(0,0,0),s.set(0,1,0)):i.kind==="flak"||i.intercept?(n.set(0,i.intercept?0:.35,0),s.set(0,1,0)):sd(t,On,i.at,i.bias,{local:n,normal:s},i.end,i.deck),i.kind==="lance"?sd(t,On,lt(i.at+i.side*.154,-.33,.33),i.bias,{local:o,normal:r},i.end):(o.copy(n),r.copy(s));let l=i.field?.clone()||kt(t,o,ce());i.miss&&l.sub(i.miss);let h;if(a)h=kt(e,ce(.16,.045,i.side*(e.f.family?.279:.191)),ce());else if(e.rank){let u=e.model;ad.copy(e.rot).invert(),mc.subVectors(l,e.pos).applyQuaternion(ad).divideScalar(e.length);let p=[];for(let[g,v]of u.pivots.entries()){if(Tn(e,v,i.t)||e.breach?.guns?.[g]&&i.end>e.breach.time-1.6||i.overlap.some(S=>S.hit?.mount===g))continue;gi.subVectors(mc,v).normalize();let{yaw:m,pitch:d}=Pa(v,gi),x=(i.mount===g%3?4:0)+d-Math.abs(m)*.24+v.z*gi.z;p.push({i:g,priority:x})}p.sort((g,v)=>v.priority-g.priority);for(let{i:g}of p){let v=u.pivots[g];if(gi.subVectors(mc,v).normalize(),!!ld(u,g,gi)){if(i.kind==="lance"){let m=!1;for(let d of[0,.5,1]){let x=i.t+(i.end-i.t)*d,S=Ra(i.gun,x),b=Ra(i.target,x);if(kt(b,Is.lerpVectors(n,o,d),od),kt(S,v,On),gi.subVectors(od,On).applyQuaternion(Ia.copy(S.rot).invert()).normalize(),!ld(u,g,gi)){m=!0;break}}if(m)continue}c=g;break}}if(c<0){i.blocked=!0;return}kt(e,u.pivots[c],On),h=On.clone().addScaledVector(Is.subVectors(l,On).normalize(),e.length*u.barrel)}else h=On.clone();let f=ce();if(c>=0){let u=e.model.pivots[c],p=Pa(u,Is.subVectors(l,On).applyQuaternion(Ia.copy(e.rot).invert()));hd(e,u,p.yaw,p.pitch,fd,La),f.set(0,0,.0097*e.length).applyQuaternion(La)}i.hit={local:n,normal:s,localB:o,normalB:r,end:l,launch:h,mount:c,twin:f}}function x_(i){let e=new Map;for(let t of i.events){if(!t.gun.rank)continue;let n=(e.get(t.gun)||[]).filter(s=>s.end+3.1>=t.t);t.overlap=n,e.set(t.gun,[...n,t])}for(let t of i.events)ud(t);nd(i),i.reserved=!0}function dd(i,e){i.reserved||x_(i);for(let t of i.ships)t.ion=0,t.orders.length=0,t.strikes.length=0,(t.wounds??=[]).length=0;for(let t=Ts(i.events,e-24);t<i.events.length;t++){let n=i.events[t];if(n.t>e+1.6)break;n.end+18<e||n.gun.die<n.t||n.target.die<n.end||n.blocked||(n.gun.rank&&n.hit.mount>=0&&n.t-1.6<=e&&e<=n.end+1.48&&n.gun.orders.push(n),!(n.shield?.deflect||n.miss)&&(n.kind==="ion"&&e>=n.end&&e<n.end+3.1&&(n.target.ion=(e-n.end)*.77+.001),!n.field&&n.target.rank&&e>=n.end&&!Tn(n.target,n.hit.localB,e)&&(e<n.end+7.5&&n.target.strikes.push(n),n.kind!=="ion"&&n.kind!=="bolt"&&(n.heat=Math.exp(-(e-n.end)*.137)*(1-Ye(e-n.end,14,18)),n.target.wounds.unshift(n)))))}}function gc(i,e,t){if(i.kind!=="lance")return t.copy(i.hit.end);let n=Ye(e,i.t,i.end);return kt(i.target,Is.lerpVectors(i.hit.local,i.hit.localB,n),t)}var fd=new et,La=new et;function xc(i,e,t,n,s,r=fd){let o=i.model.pivots[e];kt(i,o,n);let a=i.orders.find(u=>u.hit.mount===e),c=-Math.sign(o.z*o.y)*.48,l=c,h=.105,f=i.breach?.guns?.[e];if(a){gc(a,t,Rs),gi.subVectors(Rs,n).applyQuaternion(Ia.copy(i.rot).invert()).normalize();let u=Pa(o,gi),p=Ye(t,a.t-1.57,a.t-.08)*(1-Ye(t,a.end+.09,a.end+1.47));l+=(lt(u.yaw,-2.24,2.24)-c)*p,h+=(lt(u.pitch,-.17,1.31)-h)*p}if(f){let u=Ye(t,i.breach.time-1.6,i.breach.time);l+=(f.yaw-l)*u,h+=(f.pitch-h)*u}if(i.systems&&t>=i.systems.guns.down){let u=Ye(t-i.systems.guns.down,0,1.72);h+=(-.16-h)*u}if(hd(i,o,l,h,r,s),a&&t>a.t&&a.kind!=="lance"){let u=t-a.t,p=.014*i.length*Math.min(1,u*38)*Math.exp(-u*6.2);n.addScaledVector(Is.copy(h_).applyQuaternion(s),-p)}}function _c(i,e,t,n=0){let s=i.gun;return s.rank?(xc(s,i.hit.mount,e,t,La),t.add(Is.set(s.model.barrel,0,.0097*n).applyQuaternion(La).multiplyScalar(s.length))):kt(s,cd,t)}var Da=ce(),__=ce(-.24,.963,.12).normalize(),wr=4.36;function Na(i){return Ye(i,0,.84)*(1-Ye(i,3.05,wr))}function Ps(i,e,t,n,s,r,o,a,c){let l=h=>o*(.25+2.6*Math.log1p(Math.max(0,h-n)*a*1.3));i.copy(s).addScaledVector(r,l(t));for(let h of e){if(t<h.t)break;if(n>h.t+1.12)continue;let f=Math.max(n,h.t);Da.subVectors(s,h.p).addScaledVector(r,l(f));let u=Da.length()/h.radius;if(u>=1)continue;let p=.62+u*1.73+.54*(c/6.29),g=lt((t-f)/p,0,1);if(g>=1)return!1;let v=g*g;return Da.applyAxisAngle(__,(1.27+.32*c)*(g+v*.55)),i.copy(h.p).addScaledVector(Da,1-v),!0}return!0}var pd=new Mn,md=ce();function gd(i,e){let t=i.attributes.position,n=1/0;for(let s=0;s<t.count;s+=3)i.attributes.zone.getX(s)<0||(pd.setFromAttributeAndIndices(t,s,s+1,s+2),pd.closestPointToPoint(e,md),n=Math.min(n,md.distanceToSquared(e)));return Math.sqrt(n)}function xd(i,e){let t=i.breach;if(!t)return;let{center:n,time:s,radius:r}=t;t.guns=i.model.pivots.map((o,a)=>{if(o.distanceTo(n)>r+e.barrel+.024)return null;let c=t.bow?Math.sign(o.y*o.z)*.59:0,l=t.bow?-.14:.026,h=new et().setFromAxisAngle(ce(1,0,0),o.y<0?Math.PI:0).multiply(new et().setFromAxisAngle(ce(0,1,0),c)),f=h.clone().multiply(new et().setFromAxisAngle(ce(0,0,1),l)),u=T=>n.clone().sub(o).applyQuaternion(T.clone().invert()),p=u(f),g=gd(e.base.geo,u(h)),v=gd(e.geo,p),m=Math.min(g,v);if(m>r)return null;function d(T){if(T>r)return 1/0;let _=s,w=s+wn;for(let F=0;F<20;F++){let I=(_+w)*.5;bs(t,I)<T?_=I:w=I}return w}let x=d(m),S=d(g),b={...i,vel:ce(),pos:ce(),rot:new et};nn(b,Math.min(i.die,isFinite(S)?S:x));let A=o.clone().multiplyScalar(i.length).applyQuaternion(b.rot).add(b.pos);return{index:a,yaw:c,pitch:l,hit:x,release:S,origin:A,clip:p,race:h,tube:f,rotation:b.rot,spin:1.9+a*.71,axis:ce(.56,o.y*7,.34+o.z).normalize()}})}var vc=new et,v_=ce();function _d(i,e,t,n,s,r){return Ps(n,e,t,i.release,i.origin,v_,0,1,i.spin)?(vc.setFromAxisAngle(i.axis,(t-i.release)*i.spin).premultiply(i.rotation),r.multiplyQuaternions(vc,i.race),s.multiplyQuaternions(vc,i.tube),!0):!1}function vd(i,e,t,n){let s=[],r=[],o=new ft,a=ce(),c=ce(),l=new et,h=ce(),f=ce(),u=new et,p=new et().setFromAxisAngle(ce(1,0,0),Math.PI),g=new oi,v=new Vn,m=new ft;function d(z,J){return v.center.copy(z),v.radius=J,g.intersectsSphere(v)}function x(z){for(let J of z.breakup.parts)if(!J.dead&&(c.copy(J.center).applyQuaternion(J.q).add(J.offset).multiplyScalar(z.length).applyQuaternion(z.rot).add(z.pos),d(c,(J.radius+.17)*z.length)))return!0;return!1}let S=new Float32Array(e.ships.length*di*8),b=new Dn(S,2*di,e.ships.length,gn,on);e.ships.forEach((z,J)=>z.slot=J);let A=e.sun.clone().add(ce(-.29,.87,.23)).normalize(),{starColor:T,ambient:_,bounce:w,planet:F,limb:I}=e.light,U={pieces:{value:b},key:{value:A},burstA:{value:ce()},burstB:{value:ce()},wattA:{value:0},wattB:{value:0},starColor:{value:T},nebula:{value:_},planetLight:{value:w},planetDir:{value:F},planetLimb:{value:I},reflections:{value:!0},screenOutput:{value:!1},atlas:{value:Qu()},randomMap:{value:n}};function Y(z,J,Z,pe,G){let O={};for(let se of["wreck","state","hitA","hitB","cavity"]){let $=se==="wreck"?1:4,ge=new Nn(new Float32Array(Z*$),$);ge.setUsage(qi),J.geo.setAttribute(se,ge),O[se]=ge}let ee=ed(U,pe,G,z.color),de=new ri(J.geo,ee,Z);return de.frustumCulled=!1,de.instanceMatrix.setUsage(qi),i.add(de),{mesh:de,attrs:O,shadow:pe,model:J}}for(let z of e.fleets){z.color=new Ze(z.light);let J=$u(z);r.push({...Y(z,J,150,null,!0),race:Y(z,J.base,150,null,!0),f:z});for(let Z=-1;Z<=4;Z++){let pe=Math.max(Z,0),G=Z===-1,O=pe?z.ships.filter(se=>se.rank===pe):z.wings,ee=Ku(e,z,pe,G);ee.pivots=ee.mounts.map(se=>ce(...se)),ee.barrel=J.barrel;let de=pe?ju(t,ee.geo,pe,z,A):null;if(!G)for(let se of O)se.model=ee,se.engines=ee.engines,se.orders=[],se.strikes=[],se.breakup&&Eu(se,mt(e.seed+"/breaches/"+se.id)),se.breach&&(Du(se,mt(e.seed+"/cut-rim/"+se.id)),xd(se,J));s.push({...Y(z,ee,O.length+(pe===4?1:0),de,!pe),units:O,distant:G})}}function Q(z,J,Z,pe,G,O=0,ee=0){let de=z.mesh.count++;z.mesh.setMatrixAt(de,o.compose(Z,pe,a.setScalar(J.length))),z.attrs.wreck.setX(de,G);let se=J.breach,$=se?Math.max(0,O-se.time):0,ge=J.systems?(O>=J.systems.drive.down?4:0)+(O>=J.systems.command.down?8:0):0;if(z.attrs.state.setXYZW(de,(J.ion||0)+ge,$,ee,J.slot||0),$){let{x:be,y:Ce,z:Se}=se.center;z.attrs.cavity.setXYZW(de,be,Ce,Se,bs(se,O))}else z.attrs.cavity.setXYZW(de,0,0,0,0);for(let[be,Ce]of["hitA","hitB"].entries()){let Se=G===0&&J.wounds?.[be];if(Se){let{x:ze,y:Je,z:Be}=Se.hit.localB;z.attrs[Ce].setXYZW(de,ze,Je,Be,Se.heat)}else z.attrs[Ce].setXYZW(de,0,0,0,-1)}}function D(z){z.mesh.instanceMatrix.needsUpdate=!0;for(let J of Object.values(z.attrs))J.needsUpdate=!0}return{update(z,J,Z,pe,G,O){U.screenOutput.value=J,U.reflections.value=!O,J||g.setFromProjectionMatrix(m.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse));for(let de of e.kills){if(z<=de.die)break;let{cells:se,core:$,open:ge}=de.breakup;for(let be=0;be<di;be++){let Ce=se[be],Se=(de.slot*di+be)*8;Ce.q.toArray(S,Se),Ce.offset.toArray(S,Se+4),S[Se+7]=Ce.dead?-1:ge[be]+($?128:0)+Ce.start}}b.needsUpdate=!0;for(let[de,se]of["A","B"].entries())U["watt"+se].value=Z[de]?.power||0,Z[de]&&U["burst"+se].value.copy(Z[de].p);let ee=G/(O?29:15);for(let de of s){de.mesh.count=0;for(let se of de.units){let $=Math.max(0,z-se.die);if(z>se.depart+mi)continue;if(se.rank){if(z<se.arrive-mi)continue}else if(z<se.arrive||$>0||pe.position.distanceToSquared(se.pos)>(se.length*ee)**2!==de.distant)continue;let ge=se.breach,be=ge?.bow&&z>=ge.time+wn;be&&(J||d(ge.bow.pos,se.length*.69))&&Q(de,se,ge.bow.pos,ge.bow.rot,0,z,1),!(!J&&$>0&&!x(se))&&(c.copy(se.pos),(z<se.arrive||z>se.depart)&&c.add(h.set(xr(se,z),0,0).applyQuaternion(se.rot)),!(!J&&$===0&&!d(c,se.length*.69))&&Q(de,se,c,se.rot,$,z,be?-1:0))}D(de)}for(let de of r){de.mesh.count=de.race.mesh.count=0;for(let se of de.f.ships)if(!(z<se.arrive-mi||z>se.depart+mi))for(let $=0;$<se.model.pivots.length;$++){let ge=se.breach?.guns[$];if(ge&&z>=ge.release){if(!_d(ge,e.wells,z,c,l,u))continue;f.copy(c)}else{if(Tn(se,se.model.pivots[$],z))continue;if(z>se.die){let Ce=se.model.pivots[$],Se=Iu(se,Ce);if(Se.dead)continue;c.copy(Ce).applyQuaternion(Se.q).add(Se.offset).multiplyScalar(se.length).applyQuaternion(se.rot).add(se.pos),l.copy(se.rot).multiply(Se.q),f.copy(c),ge?(u.multiplyQuaternions(l,ge.race),l.multiply(ge.tube)):(Ce.y<0&&l.multiply(p),u.copy(l))}else f.copy(se.model.pivots[$]).multiplyScalar(se.length).applyQuaternion(se.rot).add(se.pos),xc(se,$,z,c,l,u)}if((z<se.arrive||z>se.depart)&&(h.set(xr(se,z),0,0).applyQuaternion(se.rot),c.add(h),f.add(h)),!(!J&&!d(c,se.length*.137))&&(Q(de.race,se,f,u,0),Q(de,se,c,l,0),ge&&z>=ge.hit)){let{x:Ce,y:Se,z:ze}=ge.clip,Je=de.mesh.count-1;de.attrs.cavity.setXYZW(Je,Ce,Se,ze,bs(se.breach,Math.min(z,ge.release))),de.attrs.state.setY(Je,z-ge.hit)}}D(de.race),D(de)}},dispose(){U.atlas.value.dispose(),b.dispose();for(let{mesh:z,shadow:J}of[...s,...r,...r.map(Z=>Z.race)])i.remove(z),z.geometry.dispose(),z.material.dispose(),z.dispose(),J?.target.dispose()}}}var y_=`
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
}`,M_=`
varying vec3 vInk;
varying vec2 vShape;
varying float vTaper;
void main(){
  float y=abs(2.*vShape.y-1.);
  float x=vShape.x;
  float fade=1.-vTaper*x;
  float line=exp(-y*y*18.)+.105*exp(-y*y*3.);
  gl_FragColor=vec4(vInk*line*fade,1.);
}`,yd=`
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
}`,Md=As+`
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
}`;function yc(i,e,t,n,s,r){let o=new ir,a=new Un(1,1);o.index=a.index,o.setAttribute("position",a.attributes.position),o.setAttribute("uv",a.attributes.uv);let c={};for(let[f,u]of Object.entries(e)){let p=new Nn(new Float32Array(r*u),u);p.setUsage(qi),o.setAttribute(f,p),c[f]=p}let l=new Ct({vertexShader:t,fragmentShader:n,uniforms:s,transparent:!0,depthWrite:!1,blending:Gi,side:Jt,forceSinglePass:!0}),h=new Et(o,l);return h.frustumCulled=!1,h.renderOrder=10,i.add(h),{fields:c,n:0,capacity:r,mesh:h,upload(){o.instanceCount=this.n;for(let f of Object.values(c))f.clearUpdateRanges(),f.addUpdateRange(0,this.n*f.itemSize),f.needsUpdate=!0},dispose(){i.remove(h),o.dispose(),l.dispose()}}}function Sd(i,e,t){let n=id(i),s={randomMap:{value:t},height:{value:800}},r=yc(i,{from:3,to:3,ink:3,props:2},y_,M_,s,7400),o=yc(i,{center:3,ink:3,props:4},yd,Md,s,5900),a=yc(i,{center:3,ink:3,props:4},yd,Md,s,1600);a.mesh.material.blending=Ii,a.mesh.renderOrder=9;function c(L,q,ne,y,M=1,C=0){if(r.n>=r.capacity)return;let k=r.n++,R=r.fields;R.from.setXYZ(k,L.x,L.y,L.z),R.to.setXYZ(k,q.x,q.y,q.z),R.props.setXY(k,ne,C),R.ink.setXYZ(k,M*y.r,M*y.g,M*y.b)}function l(L,q,ne,y=1,M=0,C=0,k=0){let R=M===7?a:o;if(R.n>=R.capacity||q<1e-4)return;let B=R.n++,K=R.fields;K.center.setXYZ(B,L.x,L.y,L.z),K.props.setXYZW(B,q,M,C,k),K.ink.setXYZ(B,y*ne.r,y*ne.g,y*ne.b)}let h=new Ze(1,.94,.81),f=new Ze(1,.39,.066),u=new Ze(.86,.12,.02),p=new Ze(.16,.58,1),g=new Ze(.32,.33,.41),v=ce(),m=ce(),d=ce(),x=ce(),S=ce(),b=ce(),A=[{power:0,p:ce()},{power:0,p:ce()}];function T(L,q){let ne=A[0].power<A[1].power?A[0]:A[1];q>ne.power&&(ne.power=q,ne.p.copy(L))}let _=mt(e.seed+"/fragments"),w=Array.from({length:187},()=>{let L=_.range(.06,.68);return{dir:ce(_()-.5,_()-.5,_()-.5).normalize().multiplyScalar(L),spin:_()*6,power:_.range(.45,1.52),delay:_.range(0,.64)}}),F=new Ze(.012,.017,.024),I=new Ze(1,.21,.023),U=new ri(new tr(1,0),new Ct({vertexShader:`varying vec3 n;
    void main(){n=normalize(mat3(instanceMatrix)*normal);
      gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:"varying vec3 n;void main(){gl_FragColor=vec4(vec3(.016,.022,.031)+vec3(.18,.15,.116)*max(0.,dot(n,vec3(.51,.68,-.52))),1.);}"}),6600);U.frustumCulled=!1,i.add(U);let Y=new Zt,Q=ce(),D=new Ze(.53,.58,1);U.instanceMatrix.setUsage(qi);function z(L,q,ne,y,M=!1){let C=U.count;if(C>=U.instanceMatrix.count)return;let k=Math.log1p(ne);Y.position.copy(L),Y.rotation.set(q.power*k,q.spin*k,q.spin+ne*.063),Y.scale.set(y*(M?3.7:2.1),y,(M?.22:.65)*y),Y.updateMatrix(),U.setMatrixAt(C,Y.matrix),U.count++}let J=[.23,.47,.86,1.14];function Z(L,q,ne,y){let M=L.failure;if(M==="drive"&&q<4.2){vt(L,-.46,0,.03,Pe),nt.set(-1,0,0).applyQuaternion(L.rot);let C=(1-q/4.2)**2;l(Pe,ne*1.12,p,C*4.8),l(Pe,ne*2.48,h,C*1.28,6);for(let k=0;k<(y?14:28);k++){let R=w[k+L.id%140],B=(q*.78+R.delay*1.8)%1;d.copy(Pe).addScaledVector(nt,B*ne*3.2).addScaledVector(R.dir,ne*(B+.12)),x.copy(d).addScaledVector(nt,-ne*(.22+R.delay*.4)),c(d,x,ne*(k%3?.028:.096),k%4?p:h,C*(1-B)*3.3,1),k%3===0&&l(d,ne*(.25+B*.5),g,1.03,7,B,R.spin)}}else if(M==="magazine"&&q<4)for(let[C,k]of J.entries()){let R=q-k;if(R<0||R>2.42)continue;vt(L,L.breach?.bow?-.015-C*.105:.34-C*.171,.058,C%2?.055:-.055,Pe);let B=R/2.42,K=(1-B)**2,V=ne*(.18+.85*Math.sqrt(B));l(Pe,V,h,3*K,1,B,L.id+C),l(Pe,V*2.14,f,2.1*K,6),T(Pe,ne*ne*3.62*K);for(let H=0;H<12;H++){let he=w[13*C+H];S.set(he.dir.x,.61+Math.abs(he.dir.y),he.dir.z).applyQuaternion(L.rot),d.copy(Pe).addScaledVector(S,ne*Math.log1p(R*4)*he.power),x.copy(d).addScaledVector(S,-ne*.126),c(d,x,.19,h,2.84*K,1),l(d,ne*.084,f,1.8*K)}}else if(M==="core"&&q<2.2){vt(L,-.19,0,0,Pe);let C=q/2.2,k=1-Ye(q,.12,1.48);l(Pe,ne*(.47+k),D,2.71*k,5,C,L.id),l(Pe,ne*2.8,p,k*1.34,6);for(let R=0;R<34;R++){let B=w[R+L.id%140];d.copy(Pe).addScaledVector(B.dir,ne*(.16+k*2.1)*B.power),x.lerpVectors(d,Pe,.36),c(d,x,.28,D,(1-C)*4.2,1)}}}let pe=ce(),G=ce(),O=ce(),ee=ce(),de=new Ze(.46,.61,.72);function se(L,q,ne,y,M){let{point:C,n:k,delay:R,seed:B,size:K}=ne,V=y-R;if(V<0||V>2.42)return;let H=L.length*K;G.copy(C).applyQuaternion(q.q).add(q.offset),kt(L,G,G),O.copy(k).applyQuaternion(q.q).applyQuaternion(L.rot);let he=(1-V/2.42)**2;for(let ue=0;ue<(M?4:8);ue++){let ie=w[B+ue],te=(V*1.72+ue*.127)%1;te>V*1.72||(d.copy(G).addScaledVector(O,H*(.014+te*.17)).addScaledVector(ie.dir,H*.081*te*te),l(d,H*(.009+te*.032)*ie.power,de,he,7,te*.82,ie.spin),ue%2===0&&l(d,H*(.008+te*.024),p,.52*he*(1-te),3,te,ie.spin))}if(B%3===0||V>.97)return;let P=V/.97,j=Math.exp(-6*V),X=H*(.019+.077*Math.sqrt(P));l(G,X,h,2.4*(1-P)**2,1,P,B),l(G,X*2.9,f,2.16*j,6),T(G,H*H*.017*j);for(let ue=0;ue<(M?5:12);ue++){let ie=w[B+ue],te=V-ie.delay*.21;te<=0||(S.copy(O).multiplyScalar(.18).add(ie.dir),d.copy(G).addScaledVector(S,H*.26*Math.log1p(5*te)),x.copy(d).addScaledVector(S,-H*(.012+.036*j)),c(d,x,H*.00126,ue%4?f:h,5.6*(1-P)**2,1),ue%3===0&&l(d,H*.004,f,2.1*(1-P)))}}function $(L,q){for(let ne of L.breakup.parts){let y=q-ne.start;if(!(y<=0)){for(let{point:M,n:C,seed:k,size:R}of ne.breaches)if(!Tn(L,M,L.die+ne.start)){kt(L,M,Q);for(let B=0;B<3;B++){let K=w[k+12+B];S.copy(C).multiplyScalar(.24).add(K.dir).applyQuaternion(L.rot),Ps(d,e.wells,L.die+q,L.die+ne.start,Q,S,L.length*.126,1,K.spin)&&(z(d,K,y,L.length*.00167*K.power*R,!0),y<1.46&&l(d,L.length*.006,I,2.1*(1-y/1.46),0))}}}}}let ge={p:ce(),radius:0,age:0};function be(L,q,ne){let y=L.length,{parts:M,core:C,source:k,energy:R}=L.breakup;L.breach?.bow?vt(L,-.04,.018,0,pe):kt(L,k,pe);let B=Math.max(0,q-.074),K=1-Math.exp(-B*8),V=Math.exp(-Math.abs(q-.122)*14.4);if(L.rank>=2&&q<1.38&&y>ge.radius&&(ge.p.copy(pe),ge.radius=y,ge.age=q),q<1.8){if(T(pe,y*y*(V*1.35+.068*Math.exp(-B*3))),l(pe,y*(.23+K*.59),h,4.35*V),l(pe,y*1.54,h,3.8*V,6),B>0&&B<.84&&L.rank!==4){let he=B/.84;l(pe,y*(.11+Math.sqrt(he)*1.23),C?p:h,1.22*(1-he)**3,2)}let H=(ne?9:17)+L.rank*4;for(let he=0;he<H;he++){let P=w[(L.id*7+he)%w.length],j=q-.071-P.delay*.22;if(j<=0)continue;let X=lt(j/1.49,0,1);O.copy(P.dir).normalize(),O.y*=1.33,O.z*=1.19,O.applyQuaternion(L.rot);let ue=y*R*(.16+.42*P.power),ie=ue*(1-Math.exp(-j*4.76)+j*.49);d.copy(pe).addScaledVector(O,ie),x.copy(d).addScaledVector(O,-ue*(.034+.126*Math.exp(-j*3.1))),c(d,x,y*(he%5?.0017:.0051),C?p:he%3?f:h,4.3*(1-X)**2,1),l(d,y*.014*P.power,he%3?f:p,3.17*(1-X)),he%3===0&&(ee.copy(pe).lerp(d,.61),l(ee,y*(.024+.11*X)*P.power,F,1.18,7,X,P.spin),l(ee,y*(.017+.046*X)*P.power,h,1.34*(1-X)**3,1,X,P.spin))}}for(let H of M){if(H.dead||q<H.start||!H.breaches.length)continue;for(let ue of H.breaches)Tn(L,ue.point,L.die+q)||se(L,H,ue,q,ne);if(Tn(L,H.fire,L.die+q))continue;G.copy(H.fire).applyQuaternion(H.q).add(H.offset).multiplyScalar(y).applyQuaternion(L.rot).add(L.pos),O.copy(H.jet).applyQuaternion(H.q).applyQuaternion(L.rot);let he=q-H.start;if(he<.87){let ue=(1-he/.87)**2;l(G,y*.116,h,1.54*ue,1,he/.87,H.id);for(let ie=0;ie<5;ie++){let te=w[(H.id*5+ie+L.id)%w.length];d.copy(G).addScaledVector(te.dir,Math.sqrt(he)*y*.59),x.copy(d).addScaledVector(te.dir,-y*.083),c(d,x,.19,f,4.8*ue,1)}}let P=q-H.after;if(!H.impulse||P<0||P>4.7)continue;let j=Math.exp(-P*1.58),X=y*Math.min(.16,.047+H.impulse);P<1.17&&(l(G,X*1.6,h,1.87*j,1,P/1.17,H.id),l(G,X*2.7,f,2.1*j,6),T(G,X*X*4.6*j));for(let ue=0;ue<(ne?4:8);ue++){let ie=(P*1.32+ue/8)%1,te=w[H.id+ue];d.copy(G).addScaledVector(O,-X*(.1+ie*2.7)).addScaledVector(te.dir,X*ie*.72),x.copy(d).addScaledVector(O,X*.42),c(d,x,X*.057,ue%4?f:h,j*(1-ie)*2.7,1),l(d,X*(.14+ie*.47),F,.93,7,Math.min(1,ie*.76+P*.12),te.spin),ue%2===0&&l(d,X*(.12+ie*.34),h,j*1.86,1,ie,te.spin)}}}function Ce(L,q,ne){let y=L.pos,M=L.length,C=L.rank>0,k=C?1:3.4,R=q*k,B=L.failure==="core",K=L.failure==="fuel",V=L.failure==="drive",H=B?1.32:K?6.6:C?3.7:4.6,he=lt(R/H,0,1),P=M*(C?.34:1.04),j=(1-he)**2;if(C&&$(L,q),C&&R<7.4&&be(L,R,ne),C&&R<4.2&&Z(L,R,P,ne),L.rank===4&&R<3.8){let ie=lt((R-.37)/3.43,0,1),te=Math.exp(-Math.abs(R-.53)*6);l(y,M*2.32,h,te*4.6,6),l(y,M*1.75,h,te*2.31),l(y,M*(.12+Math.sqrt(ie)*2.1),h,(1-ie)**3*1.38,2),T(y,M*M*te*1.62)}if(R<H){C?vt(L,B?-.19:V?-.34:K?.09:L.breach?.bow?-.04:.18,0,0,Q):Q.copy(y);let ie=C?.48*(1-Math.exp(-Math.max(0,R-.056)*13))*Math.exp(-R*.9):0,te=P*(.16+ie+Math.sqrt(R)*.76)*(B?.52:V?.81:1);if(l(Q,te*2.28,B?p:K?I:f,j*.89),l(Q,te,B?p:h,j*1.45,1,he,L.id),R<1.6){let Le=B?1-Ye(R,0,1.24):Math.sqrt(R+.01);C||l(Q,P*2.73*Le,h,(1-R/1.6)**2*.67,2),l(Q,P*1.23,h,3*Math.exp(-R*4.3))}T(Q,j*P*P*2.9);let Ae=C?ne?14:27:4;for(let Le=0;Le<Ae;Le++){let Me=w[(L.id+Le)%w.length],Oe=R-Me.delay*(Le?1.32:0);Oe<0||(d.copy(Q).addScaledVector(Me.dir,P*(.81+Oe*.73)*(B?.63:1)),l(d,te*.62*Me.power,B?D:K?f:h,j,1,he,Me.spin*5))}}let X=K?15:B?2.36:9;if(R<X&&C)for(let ie=0;ie<(K?22:12);ie++){let te=w[(L.id+ie)%w.length];d.copy(y).addScaledVector(te.dir,P*(1.14+R*.54)),l(d,P*(.16+Math.sqrt(R)*.29)*te.power,B?g:F,1,7,R/X,te.spin)}let ue=C?[0,24,52,81,138][L.rank]:3;for(let ie=0;ie<ue;ie++){let te=w[(L.id+ie)%w.length],Ae=R-te.delay*.39;Ae<0||Ps(d,e.wells,L.die+q,L.die+te.delay*.39/k,y,te.dir,P,k,te.spin)&&(R<3.3&&j>0&&(x.copy(d).addScaledVector(te.dir,-P*(.15+.21*j)),c(d,x,C?.32:.12,B?p:ie%3?f:h,6.6*j,1),l(d,(C?1.7:.62)*te.power,B?p:f,2.6*j)),z(d,te,Ae,(C?P*.014+.051:.22)*te.power))}}let Se={q:new et,offset:ce()};function ze(L,q,ne){let y=L.source,M=y.breach,C=q-M.time;if(C>=0&&C<2.4)for(let k of M.guns){if(!k)continue;let R=q-(isFinite(k.release)?k.release:k.hit);if(R<0||R>1.45)continue;let B=(1-R/1.45)**2,K=y.length*(isFinite(k.release)?.072:.033);Pe.copy(k.origin),isFinite(k.release)||Pe.addScaledVector(nt.set(1,0,0).applyQuaternion(k.tube).applyQuaternion(k.rotation),y.length*.058),l(Pe,K*(.54+R),f,3.8*B,1,R/1.45,k.index),T(Pe,220*B);for(let V=0;V<(ne?9:19);V++){let H=w[V+k.index*21];d.copy(Pe).addScaledVector(H.dir,R*K*4.8),x.copy(d).lerp(L.p,.08*R).addScaledVector(H.dir,-K*.53),c(d,x,.19,f,4.2*B,1)}}if(!(C<wn||C>10))for(let k of M.sites){let{point:R,zone:B,delay:K,seed:V,size:H}=k,he=C-K;if(he<0||he>2.42)continue;let P=L.weapon?Se:y.breakup.cells[B];if(P.dead)continue;let j=M.bow&&R.x>M.center.x?M.bow:y;se(j,P,k,C,ne);let X=w[V],ue=(1-he/2.42)**2,ie=.67+.33*Math.sin(13*he+V);l(G,y.length*H*(.032+he*.019),I,ue*ie,1,he/3.1,X.spin),l(G,y.length*H*.074,f,ue*1.48)}}let Je=new Et(new ai(1,32,20),new wi({color:0}));Je.visible=!1,i.add(Je);function Be(L,q,ne){let y=q-L.t,M=L.radius;if(y<0||y>=wr)return;let C=Na(y);if(ne&&(Je.visible=!0,Je.position.copy(L.p),Je.scale.setScalar(M*.164*C),l(L.p,M*.34*C,f,1.93,5,y,L.source.id)),!L.weapon){for(let B=0;B<68;B++){let K=w[B],V=(y*.53+K.delay*2.1)%1,H=K.spin+2.6*V*V,he=M*(.17+.28*(1-V*V)*K.power);S.set(Math.cos(H),Math.sin(H)*.44,K.dir.z*.81).applyQuaternion(L.source.rot),d.copy(L.p).addScaledVector(S,he),S.set(Math.cos(H+.112),Math.sin(H+.112)*.44,K.dir.z*.8).applyQuaternion(L.source.rot),x.copy(L.p).addScaledVector(S,he*.89),c(d,x,.19,K.power>.87?f:p,C*2.2*V,1),l(d,.67*K.power,f,C*1.74)}return}let k=L.source,R=k.model.rim;for(let B=0;B<136&&R.length;B++){let K=w[B],V=L.t+K.delay*1.57;if(q<V)continue;let{point:H}=R[Math.floor(B*R.length/136)];Q.subVectors(H,k.breach.center).applyQuaternion(k.rot).multiplyScalar(k.length*(.34+K.delay)).add(L.p),Ps(d,e.wells,q,V,Q,K.dir,M*.04,1,K.spin)&&(z(d,K,q-V,.43*K.power),y<3.4&&(x.lerpVectors(d,L.p,.085),c(d,x,.142,B%2?f:p,1.27,1),l(d,1.08,f,1.8)))}}function rt(L,q){let ne=q-L.t;if(ne<0||ne>4.4)return;let y=ne/4.4;if(nt.copy(L.velocity).normalize(),d.copy(L.pos).addScaledVector(nt,Math.sqrt(ne)*3),l(d,12*(.33+y),F,1,7,y,L.u.id),ne>1.8)return;let M=(1-ne/1.8)**2;l(L.pos,12,h,M*2.2,1,ne/1.8,L.u.id),T(L.pos,450*M);for(let C=0;C<38;C++){let k=w[C+L.u.id%140];S.copy(nt).multiplyScalar(k.power*11).addScaledVector(k.dir,28),d.copy(L.pos).addScaledVector(S,ne),x.copy(d).addScaledVector(S,-.094),c(d,x,.132,C%3?f:h,3.8*M,1)}}function tt(L,q,ne,y){ne.lerpVectors(v,m,q);let M=Math.sin(q*Math.PI);return ne.y+=M*(L.bias*47+18+y*10+7*Math.sin(q*10+y)),ne.z+=M*(L.side*(38+y*12)+5*Math.sin(q*17+y*.41)),L.system&&(nt.set(0,1,0).applyQuaternion(L.target.rot),oe.copy(m).addScaledVector(nt,(1-q)*L.target.length*2.7),ne.lerp(oe,Ye(q,.63,1))),ne}let qe=ce(),nt=ce(),Pe=ce(),oe=ce(),_e=ce(),Te=ce(),we=ce(),ve=ce(),ye=ce();function Fe(L,q,ne,y){let M=L.target,C=L.shield,k=M.f.color,R=q-C.at;if(we.copy(C.local),ve.copy(C.normal),y&&(_c(L,Math.min(L.end,q),v,L.side),pc(M,v,m,we,ve)),kt(M,we,Pe),ve.applyQuaternion(M.rot),C.deflect&&m.copy(Pe),R<0||R>1.38)return;n.add(M,C,we,R,y);let B=y&&q<L.end?.78:Math.max(0,1-R/.54)**2;if(!B)return;let K=Math.min(9,1.9+.049*M.length)*(L.kind==="bolt"?.55:1);if(l(Pe,K*1.35,k,2.38*B),l(Pe,K*.55,h,3.8*B),T(Pe,153*B),!C.deflect)return;ye.subVectors(Pe,v).normalize().reflect(ve);let H=(y?0:R)*247;d.copy(Pe).addScaledVector(ye,Math.max(0,H-24)),x.copy(Pe).addScaledVector(ye,y?74:H+14),c(d,x,y?.35:.49,k,5.6*B,1),y||(c(d,x,.18,h,3.3*B,1),l(x,1.52,h,3.1*B));for(let he=0;he<(ne?6:13);he++){let P=w[(L.target.id+he)%w.length],j=y&&q<L.end?(R+P.delay)%.39:R;S.copy(ye).multiplyScalar(.49+P.delay).addScaledVector(P.dir,1.9),S.dot(ve)<0&&S.reflect(ve),d.copy(Pe).addScaledVector(S,j*K*7),x.copy(d).addScaledVector(S,K*.81),c(d,x,.116,he%3?k:h,B*3.1,1),he%3===0&&z(d,P,j,K*.023*P.power,!0)}}function N(L,q,ne){let y=L.gun.f.color,M=L.end-L.t,C=q-L.t,k=C/M,R=q-L.end,B=L.kind==="lance",K=L.kind==="missile",V=L.kind==="bolt",H=L.kind==="rail",he=L.kind==="flak",P=L.kind==="ion",j=L.kind==="plasma",X=L.kill?1.64:V?.33:K?1.34:H?1.14:1,ue=L.target;if(L.hit){if(v.copy(L.hit.launch).addScaledVector(L.hit.twin,L.side),gc(L,q,m),L.shield&&Fe(L,q,ne,B&&L.shield.deflect),K&&R<1.6){let ie=ne?18:32;for(let te=0;te<(L.system?1:L.gun.rank>=3?5:3);te++){let Ae=k-te*.043;if(Ae<0)break;tt(L,Math.min(Ae,1),d,te),Ae<1?(l(d,4.27,f,2.77),l(d,1.53,h,4.1)):Ae<1.109&&l(m,6+12*(Ae-1),h,(1.109-Ae)*14,1,(Ae-1)*8,te+ue.id);for(let Le=1;Le<=ie;Le++){let Me=Ae-Le*.483/ie;if(Me<0)break;if(Me>1)continue;tt(L,Me,x,te);let Oe=Le/ie;c(d,x,.72+Oe*1.72,g,(1-Oe)*.74),Le%2===0&&l(x,1.63+3.16*Oe,g,.64,7,Oe,L.bias*72+Le+te),d.copy(x)}}}if(R<0)if(B){_c(L,q,v,L.side);let ie=Math.min(1,C*14,-R*14)*(.86+.14*Math.sin(C*87));c(v,m,.285*X,y,ie*4.1),c(v,m,.077*X,h,ie*1.25),l(v,4*X,y,ie*1.23),l(m,6*X,h,ie*2.26),L.shield?.deflect||l(m,17*X,f,ie*1.45,6);for(let te=0;te<(L.shield?.deflect?0:8);te++){let Ae=(C*3.1+te*.127)%1;d.copy(m).addScaledVector(w[te].dir,Ae*18*X),x.copy(d).addScaledVector(w[te].dir,-2.83),c(d,x,.12,f,2*(1-Ae),1)}T(m,240*ie)}else if(K)C<.32&&l(v,7,h,1.85*(1-C/.32),1,C*3,L.gun.id);else if(L.field){d.lerpVectors(v,m,k),x.lerpVectors(v,m,Math.max(0,k-.073)),c(d,x,1.08,D,.92,1),l(d,12,D,2.1,5,C,ue.id),l(d,5,p,1.74,2);for(let ie=0;ie<15;ie++){let te=w[ie];_e.lerpVectors(d,x,(C*1.6+te.delay)%1).addScaledVector(te.dir,8),l(_e,1.39,D,1.2)}}else if(P||j)d.lerpVectors(v,m,k),x.lerpVectors(v,m,Math.max(0,k-.049)),c(d,x,P?.61:.3,y,1.8,1),l(d,P?6.6:2.4,y,1.49),l(d,P?9:3.1,y,1.68,5,C,L.bias);else{let ie=V?4:H||he?1:4;for(let te=0;te<ie;te++){let Ae=k-te*(V?.115:.077);if(Ae<0)continue;let Le=_e.copy(L.hit.launch).addScaledVector(L.hit.twin,te%2?-L.side:L.side);d.lerpVectors(Le,m,Ae),x.lerpVectors(Le,m,Math.max(0,Ae-(H?.154:V?.047:.039))),c(d,x,(H?.42:.31)*X,H?h:y,H?5.4:4.7,1),l(d,(H?2.45:.73)*X,h,1.96)}if(C<.19){if(l(v,(H?13:6)*X,f,2.12),L.broadside){let te=C/.19;nt.subVectors(m,v).normalize(),x.copy(v).addScaledVector(nt,L.gun.length*(.037+te*.092)),c(v,x,L.gun.length*.042,f,6*(1-te),1),l(v,L.gun.length*.047,h,3*(1-te),1,te,L.gun.id),l(v,L.gun.length*.14,h,1.66*(1-te),6)}H&&l(v,36,h,1.21,6),T(v,L.broadside?460:H?210:26)}}if(!L.shield?.deflect){if(he&&R>=0&&R<1.6){let ie=R/1.6;for(let te=0;te<16;te++){let Ae=w[te+ue.k],Le=R-Ae.delay;Le<0||(d.copy(m).addScaledVector(Ae.dir,24),l(d,4+Le*4,F,1,7,ie,Ae.spin),Le<.29&&l(d,5,h,2.75*(1-Le/.29),1,Le*3.2,Ae.spin),x.copy(d).addScaledVector(Ae.dir,Le*26),c(d,x,.085,f,1-ie,1))}}else if(R>=0&&R<.93){let ie=R/.93,te=(1-ie)**2;l(m,8*X,P?p:f,2.14*te),P||l(m,(3+7*ie)*X,h,1.75*te,1,ie,ue.id),(H||K)&&l(m,21*X,h,te,6),(P||V)&&l(m,X*(9+14*ie),ue.f.color,te*.94,4,Math.sqrt(ie)),V||T(m,260*X*te)}}}}function ke(L,q){let ne=L.target,y=q-L.end;if(q>ne.die||L.kind==="flak")return;let M=L.kind==="bolt"?.55:L.kind==="missile"?1.45:1;kt(ne,L.hit.localB,Pe),qe.copy(L.hit.normalB).applyQuaternion(ne.rot),Pe.addScaledVector(qe,.12);let C=L.hit.localB.x;if(C<-.25&&y<3.1){nt.set(-1,0,0).applyQuaternion(ne.rot).addScaledVector(qe,.52);let R=1-y/3.1;for(let B=0;B<8;B++){let K=w[B+ne.id%140],V=(y*1.54+K.delay*2)%1;d.copy(Pe).addScaledVector(nt,V*14*M).addScaledVector(K.dir,V*4),x.copy(d).addScaledVector(nt,-1.7),c(d,x,.56,p,R*(1-V)*3.2,1)}}else if(C>.19&&y<1.6)for(let R=0;R<4;R++){let B=y-R*.22;B<0||B>.85||(nt.set(-1,0,0).applyQuaternion(ne.rot),d.copy(Pe).addScaledVector(nt,R*ne.length*.027).addScaledVector(qe,B*2),l(d,(1.6+B*4)*M,h,2.5*(1-B/.85),1,B/.85,ne.id+R))}if(L.kind==="ion"||L.kind==="plasma"&&Math.abs(C)<.1){for(let R=0;R<6&&y<1.46;R++){_e.copy(Pe);for(let B=1;B<=8;B++)d.copy(Pe).addScaledVector(w[R].dir,B*3.8).addScaledVector(w[(B+R+Math.floor(y*22))%73].dir,2.3),c(_e,d,.091,p,(1.46-y)*2.1),_e.copy(d)}return}let k=Math.exp(-y*.59);if(L.kind==="lance"){kt(ne,L.hit.local,x),c(x,Pe,.59,I,k*2.2);for(let R=0;R<6;R++)d.lerpVectors(x,Pe,R/5),l(d,1.4,I,k*1.86)}l(Pe,2.2*M,u,k*2.5);for(let R=0;R<6;R++){let B=w[(R+ne.id)%105];d.copy(Pe).addScaledVector(qe,y*M*(.6+R*.29)).addScaledVector(B.dir,y*.48),l(d,(1+Math.sqrt(y)*2.42)*M,F,1,7,y/7.5,B.spin),R<3&&l(d,2*M,h,k*.69,1,(y*.7+B.delay)%.75,B.spin)}if(!(y>1.92))for(let R=0;R<(L.kind==="bolt"?6:23);R++){let B=w[(ne.id+R)%w.length];S.copy(B.dir),S.dot(qe)<0&&S.reflect(qe),S.addScaledVector(qe,.15),d.copy(Pe).addScaledVector(S,y*26*B.power*M),x.copy(d).addScaledVector(S,-1.23*M),c(d,x,.085*M,R%3?f:h,k*2.7*(1-y/1.92),1)}}function Ee(L,q){let ne=q>L.depart-1.15,y=q-(ne?L.depart:L.arrive),M=L.length,C=L.f.color;if(y<-1.15||y>2.8)return;nt.set(1,0,0).applyQuaternion(L.rot),vt(L,-.28,0,0,Pe);let k=Math.exp(-Math.abs(y)*4.5);if(y<0){let R=1-Ye(-y,0,1.16);l(Pe,M*(.039+R*.25),C,.87*R),l(Pe,M*.72,C,R*.65,6)}if(y>=-mi&&y<1.06){d.copy(L.pos).addScaledVector(nt,xr(L,q));let R=1-Ye(y,.1,1.06);for(let B=0;B<(L.rank>=3?22:6);B++){let K=w[L.id%81+B];x.copy(d).addScaledVector(K.dir,M*.29).addScaledVector(nt,-M*(.04+K.delay*.59)),_e.copy(x).addScaledVector(nt,-R*(176+M*2.35)*K.power),c(x,_e,.26+M*.0054,C,2.56*R,1)}}if(y>-.2){l(Pe,M*.69,h,k*4.8),l(Pe,M*1.93,C,k*2.25,6);let R=lt((y+.19)/2.98,0,1);l(Pe,M*(.27+Math.sqrt(R)*.72),C,.79*(1-R)**3,5,R,L.id),L.rank>=2&&y<1.43&&l(Pe,M*(.2+Math.sqrt(Math.max(0,y+.18))*.83),h,1.66*(1-R)**4,2),T(Pe,k*M*M*.17);for(let B=0;B<9;B++){let K=w[B+L.id%154];d.copy(Pe).addScaledVector(K.dir,M*(.23+R*.7)),l(d,M*(.09+R*.19),C,.22,7,R,K.spin)}}}function xe(L,q,ne){let{guns:y,shield:M,drive:C,command:k}=L.systems,R=L.length;for(let B of[y,M,C,k]){if(!B.hits.length||q<B.hits[0].end)continue;let K=q>=B.down,V=q-(K?B.down:B.hits[0].end),H=B.hits[K?1:0].hit;if(!H||Tn(L,H.localB,q))continue;kt(L,H.localB,Pe);let he=(K?1:.46)*Math.exp(-V*.105),P=L.id%107;if(he>.03){l(Pe,R*.064,I,he*(1.3+.39*Math.sin(13*V)),1,V*.39%1,P);for(let j=0;j<(ne?3:6);j++){let X=w[j+P],ue=(V*.53+X.delay*2)%1;d.copy(Pe).addScaledVector(X.dir,R*.12*ue),d.y+=R*ue*.121,l(d,R*(.031+ue*.079),F,he,7,ue,X.spin)}}if(K){if(B===y&&V<3.6)for(let[j,X]of L.model.pivots.entries()){let ue=V-.27*j;ue<0||ue>1.59||Tn(L,X,q)||(kt(L,X,d),l(d,R*(.054+.042*ue),f,2.4*(1-ue/1.59)**2,1,ue/1.59,P+j),x.copy(d).addScaledVector(nt.set(0,Math.sign(X.y),0).applyQuaternion(L.rot),R*.1*ue),c(d,x,.38,I,1.8-ue,1))}else if(B===C&&V<19){nt.set(-1,0,0).applyQuaternion(L.rot);for(let[j,X]of L.engines.entries()){let ue=w[P+j],ie=.5+.5*Math.sin((9+ue.spin)*V+j*4.3+2*Math.sin(V*7.7)),te=Math.exp(-V*.28),Ae=ie**4*te;vt(L,X.x,X.y,X.z,d),l(d,R*X.size*.84,I,(.37+Ae*1.8)*te,1,V*.94%1,j);for(let Le=0;Le<(ne?6:11);Le++){let Me=w[P+j*11+Le],Oe=(V*(1.34+Me.delay)+Me.spin)%1;S.copy(nt).multiplyScalar(.066+Me.delay*.2).addScaledVector(Me.dir,.24),x.copy(d).addScaledVector(S,R*Oe).addScaledVector(ue.dir,R*Oe*Oe*.09),Le%3===0&&l(x,R*(.023+Oe*.079),g,te*(1-Oe)*1.24,7,Oe,Me.spin),oe.copy(x).addScaledVector(S,R*(.06+.21*Ae));let it=(.38*te+2.6*Ae)*(1-Oe);c(x,oe,R*(Le%3?.0018:.006),Le%3?f:p,it*2.4,1),Le%3===0&&l(x,R*.023,p,it)}}}else if((B===k||B===M)&&V<3.3){let j=B===k?f:p,X=1-V/3.3;l(Pe,R*.33,j,X,4,Math.sqrt(1-X));for(let ue=0;ue<5;ue++){_e.copy(Pe);for(let ie=1;ie<=7;ie++){let te=w[(Math.floor(V*18)+ue*13+ie)%160];d.copy(Pe).addScaledVector(w[ue+P].dir,R*ie*.052).addScaledVector(te.dir,R*.035),c(_e,d,.16,j,X*3),_e.copy(d)}}}}}}function me(L,q,ne,y,M){n.reset(y),r.n=o.n=a.n=U.count=ge.radius=0,s.height.value=ne;for(let C of A)C.power=0;Je.visible=!1;for(let C of e.wells)Be(C,L,M),ze(C,L,y);for(let C of e.collisions)rt(C,L);for(let C of e.ships){let k=L-C.die;if(k>=0){Ce(C,k,y);continue}if((L<C.arrive+2.8||L>=C.depart-1.15)&&Ee(C,L),!(L<C.arrive||L>=C.depart)){if(C.systems&&xe(C,L,y),!C.systems||L<C.systems.drive.down)for(let R of C.engines){let{x:B,y:K,z:V,size:H}=R;vt(C,B,K,V,d),vt(C,B-H*.71,K,V,x);let he=C.length*H;l(d,he*.6,C.f.color,.21),c(d,x,he*.285,C.f.color,.45,1)}for(let R of C.strikes)ke(R,L);if(k>-5.3){let R=1+k/5.3;for(let B=0;B<5;B++){let K=w[(B+C.id)%w.length];vt(C,K.dir.x*.64,.059,K.dir.z*.19,d),l(d,C.length*.054*R,h,.77,1,(L*.44+K.spin)%1,K.spin)}}}}for(let C of e.fighters){if(L<C.arrive||L>=C.depart)continue;let k=L-C.die;if(k>=0){Ce(C,k,y);continue}let R=q.position.distanceToSquared(C.pos);vt(C,-.447,.02,0,d);let B=C.f.color;if(l(d,C.length*.276,B,1.54),R<2200)for(let V of C.engines)vt(C,V.x,V.y,V.z,x),l(x,.34,B,1.9);if(R>51e3&&C.k%4!==0)continue;let K=y?1:3;b.subVectors(d,C.pos);for(let V=1;V<=K;V++)tn(C,Math.max(C.arrive,L-V*.21/K),x).add(b),c(d,x,.091,B,.55*(1-(V-1)/K),1/(K-V+1)),d.copy(x)}for(let C=Ts(e.events,L-6.6);C<e.events.length;C++){let k=e.events[C];if(k.t>L)break;k.end+1.61>=L&&k.gun.die>=k.t&&k.target.die>=k.end&&N(k,L,y)}return U.instanceMatrix.clearUpdateRanges(),U.count&&U.instanceMatrix.addUpdateRange(0,U.count*16),U.instanceMatrix.needsUpdate=!0,r.upload(),o.upload(),a.upload(),n.upload(),A}return{update:me,shockwave:ge,dispose(){n.dispose(),r.dispose(),o.dispose(),a.dispose(),i.remove(U,Je),Je.geometry.dispose(),Je.material.dispose(),U.dispose(),U.geometry.dispose(),U.material.dispose()}}}var S_=`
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
}`,b_=`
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
}`;function bd(i){let e=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float"),t=u=>new Nt(1,1,{depthBuffer:u,type:e?mn:jt}),n=t(!0),s=Array.from({length:5},()=>t(!1));n.depthTexture=new dn(1,1,en);let r=new li,o={source:{value:null},pixel:{value:new at},first:{value:!1}},a={frame:{value:n.texture},sunUv:{value:new at},aspect:{value:1},strength:{value:0},fade:{value:1}};a.sceneDepth={value:n.depthTexture},a.spin={value:0},a.frontDepth={value:0};for(let u of["well","flashA","flashB","pressure"])a[u]={value:new wt(0,0,0,0)};for(let[u,p]of s.entries())a["halo"+u]={value:p.texture};function c(u,p){let g=new Et(new Un(2,2),new Ct({vertexShader:hc,fragmentShader:u,uniforms:p,depthTest:!1,depthWrite:!1}));return g.frustumCulled=!1,g}let l=c(S_,o),h=c(b_,a),f=ce();return{hdr:e,resize(u,p,g=!1){n.samples=g?Math.min(i.capabilities.maxSamples,4):0,i.setSize(u,p,!1),n.setSize(u,p),a.aspect.value=u/p;for(let v of s)v.setSize(u=Math.max(2,u>>1),p=Math.max(2,p>>1))},render(u,p,g,v,m,d,x,S){i.setRenderTarget(n),i.render(u,p);let b=n;for(let w of s)o.source.value=b.texture,o.pixel.value.set(1/b.width,1/b.height),o.first.value=b===n,i.setRenderTarget(w),i.render(l,r),b=w;f.copy(g).multiplyScalar(2e3).add(p.position).project(p),a.fade.value=v,a.sunUv.value.set(f.x*.5+.5,f.y*.5+.5),a.strength.value=f.z>1?0:1-Ye(Math.max(Math.abs(f.x),Math.abs(f.y)),.96,1.15);function A(w,F){return f.copy(w).project(p),F.set(f.x*.5+.5,f.y*.5+.5,.5+.5*f.z,0),f.z<1&&f.z>-.99}for(let[w,F]of["flashA","flashB"].entries()){let I=d[w],U=a[F].value;A(I.p,U)&&(U.w=lt(2.3*Math.sqrt(I.power)/p.position.distanceTo(I.p),0,1.27))}let T=a.pressure.value;if(T.w=0,S.radius>0&&A(S.p,T)){let w=Ye(S.age,.059,1.37),F=p.position.distanceTo(S.p),I=S.radius*p.projectionMatrix.elements[5]/(2*F);T.z=I*(.032+Math.sqrt(w)*1.9),T.w=Math.min(.034,I*.066)*(1-w)**2*Ye(S.age,.052,.095)}let _=a.well.value;if(_.z=0,a.spin.value=x,m&&A(m.p,_)){let w=x-m.t,F=Na(w),I=.164*m.radius*p.projectionMatrix.elements[5]/(2*p.position.distanceTo(m.p));_.w=_.z,_.z=Math.min(.132,I)*F;let U=m.p.distanceTo(p.position),Y=.164*m.radius*F;a.frontDepth.value=(1-_.w)*Y/Math.max(1,U-Y)}else _.z=0;i.setRenderTarget(null),i.render(h,r)}}}var Mc=ce();function wd(i,e,t,n){t.setScalar(0),n.setScalar(0);let s=0;for(let r=-8;r<=8;r++){let o=(1-r*r/81)**2;tn(i,e+r*.16,Mc),t.addScaledVector(Mc,o),n.addScaledVector(Mc,o*r),s+=o}t.divideScalar(s),n.y*=.77,n.normalize()}function w_(i,e,t,n){let s=ce(),r=ce(),o=ce(),a=ce(),c=ce(),l=-1/0,h;for(let f of i.fleets[e].squadrons)for(let u of f.members){if(u.die<=n+.92||u.arrive>t-7)continue;let p=0;s.setScalar(0);for(let g=t;g<n;g+=.31){if(tn(u,g),wd(u,g,c,r),p-=Math.max(0,c.distanceTo(u.pos)-1)*2.1,p-=Math.max(0,Math.abs(r.y)-.67)*42,c.addScaledVector(r,-17),c.y+=4,g>t){let m=r.dot(s);p-=Math.max(0,.998-m)*310,m<.91&&(p-=1e4)}s.copy(r),p-=u.pos.dot(r)*.007,p-=Math.max(0,12-u.vel.length())*.35;let v=1/0;for(let m of i.ships)if(!(g>m.die+5)){nn(m,g),o.set(1,0,0).applyQuaternion(m.rot);for(let d of[c,u.pos]){a.subVectors(d,m.pos);let x=lt(a.dot(o),-m.length*.43,m.length*.43);a.addScaledVector(o,-x);let S=a.length()-m.length*.203;v=Math.min(v,S),S<8&&(p-=45)}}p+=Math.max(0,1.3-Math.abs(v-22)/42)}p>l&&(h=u,l=p)}return h}function Td(i){let e=mt(i.seed+"/camera"),t=[];for(let S=0;S<24;S++)t.push({u:e(),side:e()<.5?0:1,bank:e.range(-.085,.085)});let n=[0,16,25,34,43,53,62,70,80,89,99,110,121,131,141,151],s=["dawn","pass","escort","wide","duel","dawn","pass","escort","wide","duel","escort","pass","wide","dawn","duel","end"];for(let[S,b]of s.entries())b==="escort"&&(t[S].lead=w_(i,t[S].side,n[S],n[S+1])),t[S].raid=i.highlights.find(A=>A.end>=n[S]&&A.end<n[S+1]);let r=ce(),o=ce(),a=ce(),c=ce(),l=ce();function h(S,b){let A=n.findLastIndex(O=>b>=O),T=s[A],_=(b-n[A])/((n[A+1]||172)-n[A]),w=t[A],F=A?w.side:0,I=i.fleets[F],U=i.fleets[1-F],Y=I.ships[0],Q=U.ships[0],D=lt((1.32-S.aspect)*1.02,0,1),z=w.bank,J=48,Z=i.kills.find(O=>O.rank>=3&&b>O.die-2.75&&b<O.die+(O.failure==="core"?4.97:3.45)),pe=i.wells.find(O=>O.weapon&&b>O.t-2.2&&b<O.t+7.25),G=T;if(b>=163.8){let O=i.fleets[i.winner].ships[0],ee=(b-163.8)/8.2;vt(O,-.68+ee*.43,.21+ee*.11,.87+D*.74,o),vt(O,.04+ee*.21,.014,0,r),J=49+D*16,z=.05-.12*ee,G="departure"}else if(A===1){let O=i.fleets.find(de=>!de.family).ships[0],ee=i.fleets[1-O.f.side].ships[0];if(b<20.38){let de=(b-16)/4.38;vt(O,-.155+.113*de,.177+D*.082,.22+.08*D-.043*de,o),vt(O,.072+.138*de,.084,.085,r),r.lerp(ee.pos,.037*Ye(de,.19,.76)),J=58+D*16,z=-.04+.08*de,G="guns"}else{let de=(b-20.38)/4.62;vt(ee,.46-de*.52,.24+de*.1,.77+D*.2,o),vt(ee,-.062,.01,.165,r),r.lerp(O.pos,.119*(1-de)),J=62+D*11,z=.054,G="incoming"}}else if(pe){let O=b-pe.t,ee=pe.source,de=Ye(O,1.8,6.9),se=ee.breach.bow?D*.14*Ye(O,3,6.5):0;vt(ee,.204-.074*de+se,.017,.041,r),o.set(.48-.099*O,.29+.23*de,1.01-.18*de).multiplyScalar(1+.36*D).multiplyScalar(ee.length).applyQuaternion(ee.rot).add(r),J=46+D*13,z=.08-O*.018,G="gravity"}else if(Z||T==="end"){let O=Z||i.fleets[1-i.winner].ships[0],ee=b-O.die,de=O.length*(1+.72*D),se=(.28+ee*.085)*O.f.sign;if(o.set(Math.sin(se)*de*1.24,de*(.24+.09*Math.sin(ee*.5)),Math.cos(se)*de*1.43).add(O.pos),r.copy(O.pos),J=43+lt(ee,0,8)*2.7,z=.057,G="fall",O.breakup?.core)vt(O,-.39+ee*.068,.36+.085*Math.cos(ee*.81),O.f.sign*1.7,o),o.sub(O.pos).multiplyScalar(1+D*.87).add(O.pos),vt(O,-.066-.1*Ye(ee,-.42,2),0,0,r),J=44+Ye(ee,.12,3.8)*7;else if(ee>3.45){let $=i.fleets[i.winner].ships[0],ge=Ye(ee,3.45,12);r.lerp($.pos,ge*.88),o.addScaledVector(l.set(-.39,.24,.46),de*ge)}}else if(w.raid){let{target:O,system:ee}=w.raid,de=O.systems[ee],se=ee==="drive",$=ee==="guns",ge=ee==="command",be=1+.64*D;o.set(se?-.94+.31*_:$?.52-.87*_:ge?-.51+.57*_:.8-.51*_,se?.31+.24*_:$?.34:ge?.72:.5,se?.45+.37*_:$?.64:ge?-.59:.88),o.multiplyScalar(be*O.length).applyQuaternion(O.rot).add(O.pos),vt(O,de.x*.83,ge?.08:.048,de.z*.72,r),J=($?51:48)+D*14,z=(_-.5)*.11,G="system"}else if(T==="dawn"){let O=I.sign,ee=Ye(b,3.6,10.6);o.set((-99+_*111-38*D)*O,40+29*_+30*D,(211-55*_+91*D)*O).add(Y.pos),r.copy(Y.pos).lerp(Q.pos,(.153+.206*ee)*(1-.46*D)),r.y+=12,J=46+D*16-_*3,z=-.032+.053*_}else if(T==="escort"){let O=w.lead||Y;O.rank?(c.copy(O.pos),a.copy(O.vel).normalize()):wd(O,b,c,a);let ee=l.crossVectors(a,S.up).normalize();r.copy(c).lerp(O.pos,.24).addScaledVector(a,10),r.y+=2.2,o.copy(c).addScaledVector(a,-(14+7*D+_*3)).addScaledVector(ee,3-5*_),o.y+=5.4,J=59+9*D,z=.08*Math.sin(_*3.1)}else if(T==="pass"){let O=I.ships.filter(ee=>ee.rank>=3&&ee.die>n[A+1])[0]||Y;vt(O,-.75+_*.88,.183+.09*Math.sin(3*_),.32+.25*D,o),vt(O,-.19+.78*_,.037,.008,r),r.lerp(Q.pos,.088),J=58+7*D,z=-.09+.13*_}else if(A===9){let O=i.fleets[1-i.winner].ships[0];o.copy(O.pos).addScaledVector(l.set(-.84+_*.88,.55,.98).applyQuaternion(O.rot),O.length*(1+.58*D)),r.copy(O.pos).lerp(i.fleets[i.winner].ships[0].pos,.19-.12*D),J=56+8*D,G="retreat"}else if(T==="duel"){let O=i.kills.find(ee=>ee.die>n[A]+2&&ee.die<n[A]+12&&ee.rank>=2)||Y;c.copy(i.fleets[1-O.f.side].ships[0].pos),o.copy(O.pos).addScaledVector(a.subVectors(O.pos,c).normalize(),O.length*.86),o.y+=37+_*16+D*40,o.z+=95-64*_,r.copy(O.pos).lerp(c,.37),J=53+12*D}else{let O=w.u*2.7+_*.61;o.set(389*Math.cos(O),172-90*_,389*Math.sin(O)).multiplyScalar(1+D*.47),r.copy(Y.pos).lerp(Q.pos,.5),J=56,z+=.053*_}return{mode:G,roll:z,fov:J}}let f=new Map,u=ce(),p=ce(),g=new et;function v(S,b,A){let T=n.findLastIndex(G=>b>=G),_=A==="fall"?i.kills.find(G=>G.rank>=3&&b>G.die-2.75&&b<G.die+(G.failure==="core"?4.97:3.45)):null,w=A==="gravity"?i.wells.find(G=>G.weapon):null,F=A==="fall"&&T===n.length-1,I=w?"gravity":F?"end":_?"fall"+_.id:A+T,U=lt((1.32-S.aspect)*1.02,0,1),Y=f.get(I);if(Y&&Y.aspect===U)return Y.dy;let Q=w?w.t-2.199:F?n.at(-1):_?_.die-2.749:n[T],D=w?w.t+7.25:F?172:_?_.die+(_.failure==="core"?4.97:3.45):n[T+1],z=[];for(let G=Q;G<D;G+=.16){for(let O of i.ships)nn(O,Math.min(G,O.die));if(t[T].lead&&tn(t[T].lead,G),h(S,G).mode===A)for(let O of i.ships){if(G>O.die+8)continue;let ee=O.length;if(g.copy(O.rot).invert(),(_||w||A==="system")&&O!==_&&O!==w?.source&&O!==t[T].raid?.target&&O.rank>=2&&G<O.die+2)for(let se=.12;se<=.82;se+=.077){if(p.lerpVectors(o,r,se).sub(O.pos).applyQuaternion(g),Math.abs(p.x)>ee*.54+2||Math.abs(p.z)>ee*(O.f.family?.283:.192)+3)continue;let $=ee*.135+4;Math.abs(p.y)>$+(1-se)*120||z.push([(-$-p.y)/(1-se),($-p.y)/(1-se)])}if(u.subVectors(o,O.pos).applyQuaternion(g),Math.abs(u.x)>ee*.57+4||Math.abs(u.z)>ee*.255+4)continue;let de=ee*(A==="guns"?.115:.223)+4;z.push([-u.y-de,-u.y+de])}}let J=0,Z=0;z.sort((G,O)=>G[0]-O[0]);for(let[G,O]of z)J>G&&J<O&&(J=O);z.sort((G,O)=>O[1]-G[1]);for(let[G,O]of z)Z>G&&Z<O&&(Z=G);let pe=J<-Z?J:Z;f.set(I,{dy:pe,aspect:U});for(let G of i.ships)nn(G,Math.min(b,G.die));return t[T].lead&&tn(t[T].lead,b),h(S,b),pe}function m(S,b){let{mode:A,roll:T,fov:_}=h(S,b),w=v(S,b,A);if(S.position.copy(o),S.position.y+=w,A==="fall")for(let F of i.kills){let I=b-F.die;if(I<0||I>1.8||F.rank<3)continue;let U=Math.exp(-Math.max(0,I-.13)*5.4)*Ye(I,.045,.147)*F.length*.022;S.position.x+=Math.cos(I*46)*U,S.position.y+=Math.sin(I*58)*U}return S.lookAt(r),S.rotateZ(T),Math.abs(S.fov-_)>1e-4&&(S.fov=_,S.updateProjectionMatrix()),A}function d(S){for(let b of i.kills){if(b.rank<3)continue;let A=S-b.die;if(A>.19&&A<1.84)return 1-.58*Ye(A,.19,.42)*(1-Ye(A,1.19,1.84))}return 1}function x(S){let b=n.findLastIndex(A=>S>=A);return t[b].lead}return{update:m,speed:d,subject:x}}var $e=i=>document.getElementById(i),T_={mute:"M11 4 5 9H2v6h3l6 5z M16 9l6 6m0-6-6 6",sound:"M11 4 5 9H2v6h3l6 5z M15 8q4 4 0 8 M18 5q7 7 0 14",full:"M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5",reduce:"M4 9h5V4m11 5h-5V4M9 20v-5H4m11 5v-5h5",help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 0 1 6 0c0 2-3 2.4-3 4.5 M12 17v.1",close:"M6 6l12 12M6 18 18 6",camera:"M4 6h10q2 0 2 2v8q0 2-2 2H4q-2 0-2-2V8q0-2 2-2z M16 10l6-3v10l-6-3",flight:"M12 2 2 21l10-5 10 5Z M12 16V9",next:"M5 5v14l11-7z M19 5v14",link:"M10 13.8a4.8 4.8 0 0 0 6.7 0l3.5-3.5a4.6 4.6 0 0 0-6.5-6.5l-2 2 M14 10.2a4.8 4.8 0 0 0-6.7 0l-3.5 3.5a4.6 4.6 0 0 0 6.5 6.5l2-2",pause:"M8 5v14M16 5v14",play:"M6 4v16l13-8Z",up:"M5 15l7-7 7 7",down:"M5 9l7 7 7-7"};function vn(i,e,t,n=!1){let s=$e(i);s.querySelector("svg")?.remove(),s.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+T_[e]+'"/></svg>'),t&&(s.setAttribute("aria-label",t),s.title=t,n&&(s.querySelector("span").textContent=t))}var Ad=navigator.language.startsWith("sv"),Ve=(i,e)=>Ad?e:i;function Ed({eye:i,canvas:e,touch:t,renderer:n,audio:s,next:r,seek:o,toggle:a}){let c=new Set,l=$e("guide"),h=$e("stick"),f=new bn(0,0,0,"YXZ"),u=!1,p=!1,g=0,v,m=!0,d=performance.now(),x=-1,S,b,A=-1,T=0,_=0,w=0,F=!1,I=!1,U=!1,Y,Q=!1;document.documentElement.lang=Ad?"sv":"en";let D=()=>{d=performance.now(),document.body.classList.remove("idle")};function z(y,M=2400){clearTimeout(Y),$e("toast").textContent=y,$e("toast").classList.add("show"),Y=setTimeout(()=>$e("toast").classList.remove("show"),M)}for(let y of document.querySelectorAll("[data-icon]"))vn(y.id,y.dataset.icon);vn("help","help",Ve("Controls and audio","Styrning och ljud")),vn("close","close",Ve("Close","St\xE4ng")),vn("full","full",Ve("Fullscreen","Helsk\xE4rm")),vn("share","link",Ve("Copy battle link","Kopiera l\xE4nk till slaget")),vn("next","next",Ve("Next battle","N\xE4sta slag"),!0),vn("director","camera",Ve("Director","Regiss\xF6r"),!0),vn("free","flight",Ve("Free flight","Fri flygning"),!0),vn("up","up",Ve("Ascend","Stig")),vn("down","down",Ve("Descend","Sjunk")),$e("seek").setAttribute("aria-label",Ve("Battle time","Tid i slaget"));let J=()=>{vn("sound",m?"mute":"sound",m?Ve("Sound off","Ljud av"):Ve("Sound on","Ljud p\xE5"),!0),$e("sound").setAttribute("aria-pressed",String(!m))};J();async function Z(){try{m=!await s.toggle(g),J()}catch(y){z(Ve("Audio unavailable in this browser","Ljud saknas i den h\xE4r webbl\xE4saren")),console.warn(y)}}$e("sound").onclick=Z,$e("sfx").oninput=()=>s.volume(+$e("sfx").value),$e("fxlevel").firstElementChild.textContent=Ve("Volume","Volym"),$e("guide").querySelector("h2").textContent=Ve("Controls and audio","Styrning och ljud"),$e("info").textContent=Ve("The director follows the battle until one carrier falls. Use the link beside the title to share the same battle from the beginning.","Regiss\xF6ren f\xF6ljer striden tills ett av b\xE4rarskeppen faller. L\xE4nken vid titeln delar samma slag fr\xE5n b\xF6rjan.");let pe=t?[[Ve("Look","Titta"),Ve("Drag the view","Dra p\xE5 bilden")],[Ve("Fly","Flyg"),Ve("Left stick","V\xE4nster spak")],[Ve("Boost","\xD6ka farten"),Ve("Drag past the rim","Dra utanf\xF6r ringen")],[Ve("Climb / dive","Stig / sjunk"),Ve("Right buttons","H\xF6gerknapparna")]]:[[Ve("Fly","Flyg"),"W A S D"],[Ve("Look","Titta"),Ve("Drag the view","Dra med musen")],[Ve("Ascend / descend","Stig / sjunk"),"Q / E"],[Ve("Boost","\xD6ka farten"),"Shift"],[Ve("Change camera","Byt kamera"),"F"],[Ve("Return to battle","Tillbaka till slaget"),"G"],[Ve("Pause","Paus"),Ve("Space","Mellanslag")],[Ve("Sound","Ljud"),"M"],[Ve("Next battle","N\xE4sta slag"),"N"],[Ve("Hide controls","D\xF6lj kontroller"),"H"]];for(let[y,M]of pe){let C=document.createElement("div");for(let[k,R]of[["dt",y],["dd",M]]){let B=document.createElement(k);B.textContent=R,C.append(B)}$e("shortcuts").append(C)}$e("help").onclick=()=>l.showModal(),$e("close").onclick=()=>l.close(),l.addEventListener("click",y=>{let M=l.getBoundingClientRect();y.target===l&&(y.clientX<M.left||y.clientX>M.right||y.clientY<M.top||y.clientY>M.bottom)&&l.close()}),l.onclose=D,$e("full").hidden=!document.fullscreenEnabled,$e("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{z(Ve("Fullscreen unavailable","Helsk\xE4rm \xE4r inte tillg\xE4nglig"))}},document.addEventListener("fullscreenchange",()=>vn("full",document.fullscreenElement?"reduce":"full",document.fullscreenElement?Ve("Exit fullscreen","L\xE4mna helsk\xE4rm"):Ve("Fullscreen","Helsk\xE4rm"))),$e("share").onclick=async()=>{let y=new URL(location.href);y.search="",y.hash="",y.searchParams.set("seed",v.seed);try{await navigator.clipboard.writeText(y.href),z(Ve("Battle link copied","L\xE4nk till slaget kopierad"))}catch{window.prompt(Ve("Copy this link","Kopiera l\xE4nken"),y.href)}};let G=$e("return"),O=$e("victory"),ee=ce(),de=ce();G.querySelector("span").textContent=Ve("Return to battle","Tillbaka till slaget")+(t?"":"  \xB7  G");function se(){if(!u)return;Se(),D();let y=v.fleets[v.winner].ships[0];i.position.copy(y.pos).multiplyScalar(1.25).add(Ce.set(-46,74,158)),i.lookAt(ee),f.setFromQuaternion(i.quaternion,"YXZ"),G.hidden=!0}G.onclick=se,$e("next").onclick=()=>r(),$e("pause").onclick=()=>a(),$e("seek").onpointerdown=()=>{I=!0,U=p,a(!0)},$e("seek").oninput=y=>o(+y.target.value);let $=()=>{I&&(I=!1,a(U))};window.addEventListener("pointerup",$),window.addEventListener("pointercancel",$);let ge=ce(),be=ce(),Ce=ce();function Se(){x=A=-1,T=_=w=0,F=!1,c.clear(),ge.setScalar(0),h.firstChild.style.transform=""}function ze(y,M=!0){u!==y&&(u=y,Se(),D(),$e("free").setAttribute("aria-pressed",String(u)),$e("director").setAttribute("aria-pressed",String(!u)),$e("touch").hidden=!t||!u,u&&(f.setFromQuaternion(i.quaternion,"YXZ"),f.z=0,M&&z(t?Ve("Drag to look \xB7 Left stick to fly","Dra f\xF6r att titta \xB7 Flyg med v\xE4nster spak"):Ve("Drag to look \xB7 WASD to fly \xB7 Shift to boost","Dra f\xF6r att titta \xB7 Flyg med WASD \xB7 Shift \xF6kar farten"),3100)))}$e("director").onclick=()=>ze(!1),$e("free").onclick=()=>ze(!0),e.addEventListener("pointerdown",y=>{x!==-1||y.button!==0||(x=y.pointerId,e.setPointerCapture(x),S=y.clientX,b=y.clientY)}),e.addEventListener("pointermove",y=>{if(y.pointerId!==x)return;let M=y.clientX-S,C=y.clientY-b;if(!u&&Math.hypot(M,C)<4)return;u||(ze(!0,!1),x=y.pointerId);let k=y.pointerType==="touch"?.0048:.0034;f.y-=M*k,f.x=lt(f.x-C*k,-1.555,1.555),S=y.clientX,b=y.clientY}),e.onlostpointercapture=()=>{x=-1},e.addEventListener("wheel",y=>{y.preventDefault(),ze(!0,!1),ge.addScaledVector(i.getWorldDirection(Ce),-Math.sign(y.deltaY)*55)},{passive:!1}),h.onpointerdown=y=>{A=y.pointerId,h.setPointerCapture(A),Je(y)};function Je(y){if(y.pointerId!==A)return;let M=h.getBoundingClientRect(),C=M.width*.34,k=y.clientX-M.x-M.width*.5,R=y.clientY-M.y-M.height*.5,B=Math.hypot(k,R);T=k/Math.max(C,B),_=R/Math.max(C,B),F=B>C*1.52,h.firstChild.style.transform="translate("+T*36+"px,"+_*36+"px)"}h.onpointermove=Je,h.onlostpointercapture=()=>{A=-1,T=_=0,F=!1,h.firstChild.style.transform=""};for(let[y,M]of[["up",1],["down",-1]])$e(y).onpointerdown=C=>{$e(y).setPointerCapture(C.pointerId),w=M},$e(y).onlostpointercapture=()=>{w=0};let Be=["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE"];document.addEventListener("click",y=>{let M=y.target.closest("button");y.detail>0&&M&&M===document.activeElement&&M.blur()}),window.addEventListener("keydown",y=>{if(l.open){(y.key==="Escape"||y.code==="Escape")&&(y.preventDefault(),l.close());return}if(!(y.metaKey||y.altKey||y.ctrlKey)&&!(y.code==="Space"&&document.activeElement?.matches("button:focus-visible"))){if(y.code==="Space"&&y.preventDefault(),!y.repeat){if(y.code==="KeyH"&&!document.body.classList.contains("idle")){document.body.classList.add("idle"),d=-1/0;return}D(),y.code==="KeyF"&&ze(!u),y.code==="KeyG"&&se(),y.code==="KeyM"&&Z(),y.code==="Space"&&a(),y.code==="KeyN"&&r(),y.code==="Escape"&&ze(!1),y.key==="?"&&l.showModal(),Be.includes(y.code)&&ze(!0,!1)}c.add(y.code)}}),window.addEventListener("keyup",y=>c.delete(y.code)),window.addEventListener("blur",()=>{Se(),$()});for(let y of["pointermove","pointerdown","wheel","focusin"])window.addEventListener(y,D,{passive:!0});let rt=y=>c.has(y)?1:0,tt=new ti;tt.add(i);let qe;navigator.xr&&isSecureContext&&navigator.xr.isSessionSupported("immersive-vr").then(y=>{$e("xr").hidden=!y}).catch(()=>{}),$e("xr").onclick=async()=>{try{qe=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]}),n.xr.enabled=!0,n.xr.setReferenceSpaceType("local"),n.xr.setFramebufferScaleFactor(.8),tt.position.copy(i.position),tt.rotation.y=f.setFromQuaternion(i.quaternion,"YXZ").y,i.position.setScalar(0),i.quaternion.identity(),tt.updateMatrixWorld(!0),qe.addEventListener("end",()=>{qe=null,n.xr.enabled=!1,tt.position.setScalar(0),tt.rotation.set(0,0,0),tt.updateMatrixWorld(!0),ze(!1),D()},{once:!0}),await n.xr.setSession(qe)}catch(y){qe&&qe.end().catch(()=>{}),z(Ve("VR unavailable","VR \xE4r inte tillg\xE4ngligt")),console.warn(y)}};function nt(y,M){if(M){let C=qe?.inputSources||[];for(let k of C){let R=k.gamepad?.axes;if(!R?.length)continue;let B=R.at(-2),K=R.at(-1),V=y*39;k.handedness==="left"?(be.set(B,0,K),be.length()>.12&&tt.position.addScaledVector(be.applyQuaternion(i.quaternion).applyQuaternion(tt.quaternion),V)):Math.abs(K)>.11&&(tt.position.y-=K*V)}return tt.updateMatrixWorld(!0),!1}return u?(i.quaternion.setFromEuler(f),be.set(rt("KeyD")-rt("KeyA")+T,0,rt("KeyS")-rt("KeyW")+_),be.applyQuaternion(i.quaternion),be.y+=rt("KeyQ")-rt("KeyE")+w,be.clampLength(0,1).multiplyScalar(F||rt("ShiftLeft")||rt("ShiftRight")?204:49),ge.lerp(be,1-Math.exp(-7*y)),i.position.addScaledVector(ge,y).clampLength(0,1650),de.copy(ee).sub(i.position).applyQuaternion(Pe.copy(i.quaternion).invert()),G.hidden=i.position.length()<405&&(i.position.length()<155||de.z<-.21*de.length()),G.hidden||(G.firstElementChild.style.transform="rotate("+Math.atan2(de.x,de.y)+"rad)"),!1):(G.hidden=!0,!0)}let Pe=new et,oe=-1,_e=$e("intel"),Te=_e.querySelector("circle"),we=ce(),ve=$e("unit"),ye=$e("action"),Fe=$e("callout"),N=Fe.querySelector("rect"),ke={guns:Ve("Gunnery","Vapen"),shield:Ve("Shield generator","Sk\xF6ldgenerator"),drive:Ve("Propulsion","Drivning"),command:Ve("Command","Ledning")},Ee={guns:Ve("Battery silenced","Batteri utslaget"),shield:Ve("Shields down","Sk\xF6ld utslagen"),drive:Ve("Drifting","Driver fritt"),command:Ve("Fleet link lost","Flottkontakt bruten")},xe={escort:Ve("Escort","Eskort"),hunt:Ve("Pursuit","F\xF6rf\xF6ljande"),strike:Ve("Attack run","Anfall")};function me(y,M){if(u||qe||d===-1/0||l.open){_e.toggleAttribute("hidden",!0);return}let C,k,R,B;if(y==="system"){let ie=v.highlights.find(Le=>g>=Le.t&&g<Le.end+3.46);if(!ie?.hit){_e.toggleAttribute("hidden",!0);return}C=ie.target,R=ie.t,B=ie.end+3.46;let te=C.systems[ie.system],Ae=Ea(te,g);k=Ae?ke[te.key]+"  \xB7  "+Ae+"%":Ee[te.key],!Ae&&te.key==="shield"&&ie.shield?.collapse&&g<ie.end+1.1&&(k=Ve("Shields collapsing","Sk\xF6lden kollapsar")),we.copy(ie.hit.localB).multiplyScalar(C.length).applyQuaternion(C.rot).add(C.pos)}else if(y==="retreat")C=v.fleets[1-v.winner].ships[0],R=89.4,B=94,we.copy(C.pos),k=Ve("Withdrawing","Drar sig undan");else if(M){C=M,R=g<34?25.5:g<80?70.5:99.5,B=R+3.4;let ie=C.row.home;k=g<Math.min(ie.die,ie.link.down,C.f.blackout)?xe[C.row.mission]:Ve("Link lost","Kontakt f\xF6rlorad"),we.copy(C.pos)}else{_e.toggleAttribute("hidden",!0);return}if(g<R||g>B){_e.toggleAttribute("hidden",!0);return}we.project(i);let K=(we.x+1)*innerWidth/2,V=(1-we.y)*innerHeight/2;if(we.z>1||K<10||K>innerWidth-10||V<30||V>innerHeight-35){_e.toggleAttribute("hidden",!0);return}_e.toggleAttribute("hidden",!1),_e.style.opacity=.93*Ye(g,R,R+.4)*(1-Ye(g,B-.66,B)),_e.style.setProperty("--ink",C.f.light),Te.setAttribute("cx",K),Te.setAttribute("cy",V);let H=lt(K-innerWidth*.235,20,innerWidth-196),he=lt(V-Math.min(155,innerHeight*.22),Math.min(88,innerHeight*.21),innerHeight-115),P=H+84-K,j=he+26-V,X=Math.hypot(P,j)||1;$e("leader").setAttribute("d",`M${K+P*10/X} ${V+j*10/X} L${H+84} ${he+26} h-84`);let ue=C.f.name+"   /   "+(M?Ve("Wing ","Grupp ")+(M.row.index+1):C.rank===4?Ve("Flagship","Flaggskepp"):Ve("Battleship","Slagskepp"));Fe.setAttribute("transform",`translate(${H} ${he})`),(ve.textContent!==ue||ye.textContent!==k)&&(ve.textContent=ue,ye.textContent=k,N.setAttribute("width",Math.ceil(Math.max(ve.getComputedTextLength(),ye.getComputedTextLength()))+14))}function L(y,M,C,k,R){g=y,me(k,R),!M&&!l.open&&C-d>6300&&!(u&&t)&&!I&&!document.body.classList.contains("idle")&&!document.querySelector("#hud :focus-visible")&&document.body.classList.add("idle"),I||($e("seek").value=String(g),$e("seek").style.setProperty("--elapsed",100*g/_n+"%"));let B=g>Ca+3.72&&g<168.1;if(B!==Q&&(Q=B,O.firstElementChild.textContent=B?v.name:"",O.lastElementChild.textContent=B?v.fleets[v.winner].name+Ve(" victorious"," segrar"):"",O.classList.toggle("show",B)),oe!==Math.floor(g*4)){oe=Math.floor(g*4),$e("clock").textContent=Math.floor(g/60)+":"+String(Math.floor(g%60)).padStart(2,"0");for(let K of v.fleets){let V=$e(K.side?"two":"one"),H=K.ships.reduce((P,j)=>P+ +(j.die>g),0)+K.wings.reduce((P,j)=>P+ +(j.die>g),0),he=V.querySelector("b");(+he.textContent!==H||!he.textContent)&&(he.textContent=String(H))}}}function q(y){v=y,g=0,oe=-1,D(),Q=!1,$e("toast").classList.remove("show"),$e("toast").textContent="",O.classList.remove("show"),G.hidden=!0,$e("sector").textContent=v.name,document.title=v.name+" \xB7 Armada";for(let M of v.fleets){let C=$e(M.side?"two":"one"),k=M.family?"M1 1 10 6 19 1 16 11 10 18 4 11 3 7 10 12 16 7 10 9Z":"M10 1 20 16 10 11 0 16Z M6 16 10 14 14 16 10 19Z";C.style.setProperty("--f",M.light),C.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="'+k+'"/></svg>'+M.name+"<b></b>"}qe||ze(!1)}function ne(y){p=y,D(),vn("pause",p?"play":"pause",p?Ve("Play","Spela"):Ve("Pause","Pausa"))}return{battle:q,track:nt,pause:ne,update:L}}function Cd(i,e,t=e){let n=[],s=new Set,r=new WeakMap,o=0;function a(u,p){r.set(u,{dest:p,inputs:0})}function c(u){let p=r.get(u);p&&p.inputs++===0&&(u.connect(p.dest),c(p.dest))}function l(u){let p=r.get(u);p&&--p.inputs===0&&(u.disconnect(),l(p.dest))}function h(u,p,g=1,v=!1){if(s.size>=e||v&&o>=t)return;let m=n.pop()??{fader:i.createGain()},d=p?i.createBufferSource():i.createOscillator();p&&(d.buffer=p);let{fader:x}=m;return x.gain.cancelScheduledValues(0),x.gain.value=g,d.connect(x),x.connect(u),c(u),m.src=d,m.fading=!1,s.add(m),v&&o++,d.onended=()=>{d.onended=null,d.disconnect(),x.disconnect(),l(u),v&&o--,m.src=null,s.delete(m),n.push(m)},d}function f(){let u=i.currentTime;for(let p of s)p.fading||(p.fading=!0,p.fader.gain.setTargetAtTime(0,u,.012),p.src.stop(u+.08))}return{route:a,source:h,fade:f,get size(){return s.size}}}var Tr=(i,e=0)=>Number.isFinite(i)?i:e;function Rd(){let i,e,t,n,s,r,o,a=new Map,c,l=!1,h=!1,f=.82,u="",p=0,g=!1,v=ce(),m=ce(),d=ce(),x=ce(),S=ce(),b=ce();function A(oe,_e){return r?r.route(oe,_e):oe.connect(_e),oe}let T=(oe,_e=1)=>{let Te=i.createGain();return Te.gain.value=_e,A(Te,oe)};function _(oe,_e,Te,we=.55){let ve=i.createBiquadFilter();return ve.type=_e,ve.frequency.value=Te,ve.Q.value=we,A(ve,oe)}function w(oe,_e){let Te=i.createStereoPanner();return Te.pan.value=lt(Tr(_e),-1,1),A(Te,oe)}function F(oe,_e,Te,we,ve,ye){let Fe=T(oe,0),N=Fe.gain;return N.setValueAtTime(0,_e),N.linearRampToValueAtTime(Te,_e+we),N.setValueAtTime(Te,_e+we+ve),N.exponentialRampToValueAtTime(1e-5,_e+we+ve+ye),Fe}let I={};function U(oe,_e,Te,we,ve,ye,Fe){let N=i.sampleRate,ke=mt(oe),Ee=Math.round(_e*N),xe=i.createBuffer(1,Ee,N),me=xe.getChannelData(0),L=ke.range(.17,.31),q=ke.range(.42,.63),ne=[1,ke.range(1.05,1.13),ke.range(1.42,1.68),ke.range(1.92,2.38),ke.range(2.69,3.32)];for(let[M,C]of ne.entries()){let k=[1,.72,.55,.41,.29][M],R=ye*ke.range(-.68,1.2),B=M*ke.range(.003,.018),K=1.6+.54*M,V=2*Math.PI*we*C/N,H=(ve/we)**(1/Ee),he=ke()*2*Math.PI,P=V;for(let j=0;j<Ee;j++){let X=j/Ee,ue=Ye(X,L-.06,L+.04)-.82*Ye(X,q,q+.23);he+=P*(1+R*ue),P*=H,me[j]+=k*Math.sin(he)*Ye(j/N,B,B+Te)*(1-X)**K}}for(let M of[Te*.48,_e*L]){let C=Math.round(M*N),k=Math.min(Ee-C,Math.round(ke.range(.14,.34)*N)),R=Fe*ke.range(.72,1.24),B=ke.range(-.34,.27),K=ke.range(.16,.24),V=0;for(let H=0;H<k;H++){let he=H/k;V+=2*Math.PI*R/N*(1+B*Ye(he,0,.81)),me[C+H]+=K*Math.sin(V)*Ye(he,0,.15)*(1-he)**1.7}}let y=.01;for(let M of me)y=Math.max(y,Math.abs(M));for(let M=0;M<Ee;M++)me[M]*=.64/y;return xe}function Y(){I.shield=[U("refraction",1.04,.14,278,430,.18,1480),U("ripple",.82,.12,361,272,.19,1730),U("deflection",1.12,.13,452,295,.25,1340)],I.quench=[U("discharge",1.89,.23,417,216,.31,1170),U("field loss",2.12,.24,365,204,.36,1450)],I.arc=[U("filament",.55,.074,506,803,.17,1990),U("spark",.48,.082,742,424,.23,2130),U("bolt",.71,.095,597,411,.29,1660)],I.plasma=[U("ion",1.06,.14,426,228,.18,1310),U("plasma",.87,.11,337,575,.19,1820),U("lance",1.32,.16,271,369,.24,1530)],I.rail=[U("bore",1.2,.15,308,541,.27,1830),U("rail",.89,.13,534,253,.33,2170),U("coil",1.06,.16,363,212,.31,1920)],I.steel=[U("plate",1.29,.17,297,213,.34,1950),U("hull",1.57,.22,228,302,.41,1470),U("shear",1.04,.14,396,201,.37,2240)],I.fracture=[U("keel",2.36,.31,92,57,.39,1030),U("seam",1.82,.26,116,76,.43,1530),U("brace",2.12,.27,83,105,.38,1280)],I.drive=[U("spindle",1.91,.24,184,68,.22,1130),U("rotor",2.24,.31,153,51,.18,945)]}let Q=(oe,_e)=>mt(s.seed+"/audio/"+oe+"/"+_e);function D(oe,_e,Te,we,ve,ye=1){if(!Number.isFinite(_e)||!Number.isFinite(we))return;let Fe=ve.pick(I[Te]),N=ve.range(.78,1.26),ke=r.source(oe,Fe,we,!0);ke&&(ke.playbackRate.value=lt(Tr(ye,1)*N,.65,1.65),ke.start(_e))}function z(oe){let _e=i.createBuffer(1,4*oe,oe),Te=_e.getChannelData(0),we=mt("armada/pressure");for(let ve of[43.25,57.5,65.75,81.5,93.25,103.75,124,159.5,201.75]){let ye=we()*2*Math.PI,Fe=2*Math.PI*ve/oe;for(let N=0;N<Te.length;N++)Te[N]+=.02*Math.sin(ye+N*Fe)}return _e}function J(oe,_e,Te,we,ve,ye,Fe=ye){let N=we()*4,ke=r.source(oe,n,ve,Math.max(ye,Fe)>=380);if(ke)return ke.loop=!0,ke.playbackRate.setValueAtTime(ye/96,_e),ke.start(_e,N,Te),ke.playbackRate}function Z(oe,_e,Te,we,ve,ye,Fe,N,ke){let Ee=F(oe,_e,we,ve,ye,Fe);J(Ee,_e,ve+ye+Fe,Te,1,N,ke)?.exponentialRampToValueAtTime(ke/96,_e+ve+ye+Fe*.53)}function pe(oe,_e,Te,we){Z(oe,_e,Te,we*4.8,Te.range(.16,.29),.23,Te.range(2.4,3.8),Te.range(141,284),Te.range(39,70)),Z(oe,_e+Te.range(.06,.21),Te,we*5.4,Te.range(.31,.53),.18,4.1,Te.range(61,98),Te.range(34,48))}function G(){i=new AudioContext({latencyHint:"interactive"});let oe=i.sampleRate,_e=mt("armada/reverb");n=z(oe),Y();let Te=i.createBuffer(2,Math.floor(oe*2.7),oe);for(let q=0;q<2;q++){let ne=Te.getChannelData(q);for(let y=0;y<460;y++){let M=(y+_e())/460;ne[Math.floor(oe*.025+M*(ne.length-oe*.025))]=(y%2?-1:1)*(1-M)**3.6}}e=i.createGain(),e.gain.value=0,e.connect(i.destination);let we=i.createWaveShaper(),ve=new Float32Array(4097);for(let q=0;q<ve.length;q++)ve[q]=.92*Math.tanh((q/2048-1)*1.71);let ye=_(_(e,"lowpass",3900,-5.33),"lowpass",3900,2.32),Fe=_(ye,"highshelf",3200);Fe.gain.value=-10,we.curve=ve,we.oversample="2x",we.connect(Fe);let N=_(we,"lowshelf",111,.7);N.gain.value=3.4;let ke=_(N,"peaking",196,.86);ke.gain.value=2.2;let Ee=_(ke,"highpass",24,.66),xe=i.createDynamicsCompressor();xe.threshold.value=-14,xe.knee.value=10,xe.ratio.value=4.2,xe.attack.value=.008,xe.release.value=.24,xe.connect(Ee);let me=i.createConvolver();me.buffer=Te,me.connect(T(xe,.29));let L=T(xe);L.connect(me),t=T(L),c=T(L),r=Cd(i,96,16),i.addEventListener("statechange",tt)}function O(){r.fade(),a.clear(),u="",p=0}function ee(oe,_e,Te=oe.pos){x.subVectors(Te,_e.position);let we=Math.max(1,x.length());if(!Number.isFinite(we))return{gain:0,pan:0,doppler:1,dist:1e3};x.divideScalar(we);let ve=Tr(S.subVectors(oe.vel,m).dot(x)),ye=lt(125/Math.max(1,125+ve),.63,1.64);return{gain:1/(1+(we/147)**1.64),pan:lt(Tr(x.dot(d)),-1,1)*.94,doppler:ye,dist:we}}function de(oe,_e,Te,we){let ve=r.source(oe);if(ve)return ve.frequency.setValueAtTime(Te,_e),ve.start(_e),ve.stop(_e+we),ve.frequency}function se(oe,_e,Te,we,ve){let ye=oe.source.die,Fe=oe.t+.72;if(we<ye||Te>=Fe)return 1;let N=ee(oe.source,_e,oe.p),ke=.36+.91*N.gain;if(we<Fe){let q=a.get(oe);if(!q){let M=Q("intake",oe.t),C=M.range(.92,1.12),k=w(c,N.pan),R=T(k,0),B=J(R,ve,4.4,M,1.14,98,345);q={stereo:k,amp:R,strain:B,tuning:C,lo:de(T(R,.21),ve,62,4.4),hi:de(T(R,.11),ve,428,4.4)},a.set(oe,q)}let ne=(we-ye)/(Fe-ye),y=ne*ne;return q.stereo.pan.setTargetAtTime(N.pan*(1-.78*ne),ve,.04),q.strain?.setTargetAtTime((98+247*y)*q.tuning/96,ve,.055),q.lo?.setTargetAtTime((62+204*y)*q.tuning,ve,.025),q.hi?.setTargetAtTime((428-162*y)*q.tuning,ve,.025),q.amp.gain.setTargetAtTime(ke*(.11+1.23*y)*Ye(ne,0,.24)*(1-Ye(ne,.89,.966)),ve,.036),1-.97*Ye(ne,.05,.79)}a.get(oe)?.amp.gain.setTargetAtTime(0,ve,.009),a.delete(oe);let Ee=w(c,N.pan*.52),xe=Q("core",oe.t),me=xe.range(44,55);de(F(Ee,ve,ke*.53,.34,.21,3.8),ve,me,4.36)?.exponentialRampToValueAtTime(me*.69,ve+2.7),pe(Ee,ve,xe,ke),D(Ee,ve,"fracture",ke*.31,xe,.75);for(let q of[-1,1]){let ne=w(c,q*.73);Z(ne,ve+xe.range(.16,.52),xe,ke*2.7,.32,.16,3.7,xe.range(110,220),xe.range(55,80))}return .03}let $=1.46;function ge(oe,_e,Te,we){let ve=Q(oe.id,oe.arrive),ye=w(t,ee(oe,_e).pan*.21),Fe=ve.range(46,51),N=Fe*.55**(we/$);for(let[ke,Ee]of[[1,.28],[2.04,.105]])de(F(ye,Te,Ee,we,.014,1.13),Te,N*ke,we+1.15)?.exponentialRampToValueAtTime(Fe*ke,Te+we);Z(ye,Te,ve,3.8,we*.94,.04,1.28,79,295)}function be(oe,_e,Te){let we=ee(oe,_e),ve=Q(oe.id,oe.arrive);if(oe.rank<4){let Ee=(.24+.76*we.gain)*(oe.rank===3?1.86:oe.rank===2?.86:.33);Z(w(t,we.pan),Te,ve,Ee,ve.range(.19,.42),.07,ve.range(1.7,2.9),ve.range(127,290),ve.range(56,112));return}let ye=ve.range(46,51),Fe=.83+.31*we.gain,N=w(t,we.pan*.28);de(F(N,Te,Fe*.56,.31,.38,5.7),Te,ye*.92,6.4)?.exponentialRampToValueAtTime(ye*.67,Te+3.4),Z(N,Te,ve,Fe*5.7,.28,.26,4.7,198,49);for(let Ee of[-1,1]){let xe=w(t,Ee*.84),me=Te+ve.range(.08,.31),L=ye*(Ee<0?1.91:2.86),q=F(xe,me,Fe*(Ee<0?.16:.11),.47,.19,6);q.gain.exponentialRampToValueAtTime(Fe*.012,me+3.28),de(q,me,L,6.68)?.exponentialRampToValueAtTime(L*ve.range(.73,.85),me+4.9),Z(xe,me,ve,Fe*3.1,.64,.27,5.7,ve.range(191,294),ve.range(62,95))}}function Ce(oe,_e,Te,we,ve){let ye=ee(oe,_e),Fe=w(t,ye.pan*.82),N=Q(oe.id,ve),ke=oe.rank===4,Ee=(.28+.86*ye.gain)*(ke?1:oe.rank===3?.48:.12);we?(Z(Fe,Te,N,Ee*1.6,.64,0,.25,N.range(72,113),N.range(282,454)),Z(Fe,Te,N,Ee*4.8,.58,.04,.32,58,N.range(92,161))):(Z(Fe,Te,N,Ee*2.6,N.range(.15,.26),.08,2.4,N.range(165,316),72),D(Fe,Te,"drive",Ee*.38,N),ke&&pe(Fe,Te,N,Ee*1.54))}function Se(oe,_e,Te){let we=ee(oe,_e),ve=(.17+oe.rank*.21)*(.24+.88*we.gain),ye=Te+Math.min(.22,we.dist*53e-5),Fe=w(t,we.pan),N=Q(oe.id,oe.die),ke=.9+oe.rank*.64;if(D(Fe,ye,"fracture",ve*.53,N,we.doppler),Z(Fe,ye,N,ve*2.65,N.range(.21,.32),.14,ke,N.range(139,248)*we.doppler,N.range(57,95)),!(oe.rank<2)){pe(Fe,ye,N,ve*(oe.rank===4?1.87:1.13)),D(Fe,ye,"steel",ve*.56,N,.82);for(let Ee of oe.breakup.parts){if(!Ee.impulse)continue;let xe=ve*Math.min(.41,Ee.impulse*4),me=N()<.32||oe.rank===4&&Ee.after>1;D(Fe,ye+Ee.after,me?"steel":"fracture",xe*.66,N,.73+Ee.spin*.38),oe.failure==="magazine"&&N()<.4&&D(Fe,ye+Ee.start,"fracture",xe*.43,N,.71)}if(oe.failure==="drive"&&D(Fe,ye,"drive",ve*.45,N),oe.rank===4){let Ee=w(c,we.pan*.45);Z(Ee,ye+N.range(.64,1.08),N,4.6,.47,.29,3.35,162,63),D(Ee,ye+N.range(.51,.89),"steel",.68,N,.7)}}}function ze(oe,_e,Te,we){if(!oe.kill&&!oe.shield?.collapse&&r.size>=64)return;let ve=ee(we?oe.target:oe.gun,_e),ye=Q(oe.gun.id,we?oe.end:oe.t),Fe=oe.kind==="bolt",N=oe.broadside&&oe.mount>0,ke=Fe?.11+.76*ve.gain:N?.23+.61*ve.gain:.46+.88*ve.gain;if(!oe.kill&&!oe.featured&&!oe.shield?.collapse&&oe.kind!=="gravity"&&ye()>ke)return;let Ee=Te+Math.min(.24,ve.dist*44e-5),xe=(.048+.95*ve.gain)*(N?.54:Fe?.43:.98)*ye.range(.55,1.11),me=oe.kind==="rail"||oe.kind==="missile",L=oe.kind==="lance"||oe.kind==="ion",q=_(w(t,ve.pan),"lowpass",ye.range(2800,4300)/(1+ve.dist*.009),-3);if(Fe&&oe.t>s.kills.at(-1).die)D(q,Ee,"plasma",xe*.23,ye,.76);else if(we&&oe.shield){let ne=oe.shield.collapse;D(q,Ee,ne?"quench":"shield",xe*(ne?.71:.48),ye,ne?.92:ve.doppler),ne&&Z(q,Ee,ye,xe*1.9,.37,.22,2.6,ye.range(78,98),52)}else if(we&&oe.system==="drive")D(q,Ee,"drive",xe*.56,ye,.83),Z(q,Ee,ye,xe*1.8,.33,.31,2.4,126,56);else if(we){let ne=Fe?"arc":L||oe.kind==="flak"?"fracture":"steel";D(q,Ee,ne,xe*(me?.87:.42),ye,ve.doppler)}else if(oe.kind==="missile"||oe.kind==="gravity")D(q,Ee,"drive",xe*.41,ye,1.18),Z(q,Ee,ye,xe*1.73,.24,.28,1.34,ye.range(108,150),ye.range(341,515));else if(L){let ne=oe.kind==="lance"?.62:.19;Z(q,Ee,ye,xe*1.63,.175,ne,1.1,ye.range(225,390),ye.range(120,235)),D(q,Ee,"plasma",xe*.67,ye,ve.doppler)}else{let ne=Fe?"arc":oe.kind==="flak"?"steel":oe.kind==="plasma"?"plasma":"rail";D(q,Ee,ne,xe*(Fe?.49:me?1.03:.78),ye,ve.doppler),!N&&(oe.broadside||me)&&Z(q,Ee,ye,xe*3.4,ye.range(.14,.26),ye.range(.19,.42),ye.range(1.25,2.1),ye.range(180,386),ye.range(72,145))}}let Je,Be=0,rt;function tt(){if(!l||h||i.state==="running"||i.state==="closed"||Je||performance.now()<Be)return;let oe=Je=i.resume();oe.catch(()=>{Je===oe&&(Be=performance.now()+1e3)}).finally(()=>{Je===oe&&(Je=null)})}function qe(oe){h=oe,l&&(oe?(Je=null,Be=0,i.suspend()):tt())}function nt(oe,_e,Te,we,ve){if(!l||h||!i||!Number.isFinite(oe)||!Number.isFinite(_e))return;if(i.state!=="running"){tt();return}let ye=i.currentTime,Fe=g;g&&(O(),g=!1);let N=s.kills.at(-1).die,ke=N-_e,Ee=ke>0&&ke<.58?.034:1;u!==ve||!(we>0)?m.setScalar(0):m.subVectors(Te.position,v).multiplyScalar(1/we).clampLength(0,75),v.copy(Te.position),u=ve,d.set(1,0,0).applyQuaternion(Te.quaternion);for(let xe of s.ships){let me=xe.arrive-_e;xe.rank===4&&me>.12&&me<=$&&(Fe||oe<xe.arrive-$)&&ge(xe,Te,ye,me),xe.arrive>oe&&xe.arrive<=_e&&be(xe,Te,ye),xe.depart-.67>oe&&xe.depart-.67<=_e&&Ce(xe,Te,ye,!0,xe.depart-.67),xe.depart>oe&&xe.depart<=_e&&Ce(xe,Te,ye,!1,xe.depart),xe.die>oe&&xe.die<=_e&&!xe.breakup.core&&Se(xe,Te,ye)}for(let xe of s.collisions){if(xe.t<=oe||xe.t>_e)continue;let me=ee(xe.u,Te),L=w(t,me.pan),q=.16+.96*me.gain,ne=Q(xe.u.id,xe.t);D(L,ye,"steel",q,ne,.79),Z(L,ye,ne,q*2.6,.19,.15,2.01,ne.range(220,362),85)}for(let xe of s.wells){let me=xe.source.breach;if(me?.sites&&_e>xe.t+(xe.weapon?3.09:.72)&&oe<me.time+8)for(let L of me.sites){let q=me.time+L.delay;if(q<=oe||q>_e||L.seed%3!==1)continue;let ne=me.bow&&L.point.x>me.center.x?me.bow:xe.source;b.copy(L.point);let y=xe.weapon?null:xe.source.breakup.cells[L.zone];if(y?.dead)continue;y&&b.applyQuaternion(y.q).add(y.offset),b.multiplyScalar(ne.length).applyQuaternion(ne.rot).add(ne.pos);let M=ee(xe.source,Te,b),C=Q(L.seed,q),k=w(c,M.pan),R=(.16+.58*M.gain)*L.size;D(k,ye,"fracture",R*.72,C,.67+L.size*.38),Z(k,ye,C,R*2.1,.35,.21,2.6,C.range(79,125),C.range(40,61))}if(!xe.weapon)Ee=Math.min(Ee,se(xe,Te,oe,_e,ye)),_e>=xe.t+.72&&(Ee=Math.min(Ee,.03+.97*Ye(_e-xe.t,.91,2.55)));else if(xe.t>=oe&&xe.t<_e){let L=ee(xe.source,Te),q=w(t,L.pan),ne=.42+L.gain,y=Q("torpedo",xe.t);Z(q,ye,y,ne*4.2,2.83,.045,.36,y.range(53,78),y.range(130,192)),pe(q,ye+3.09,y,ne*1.25),D(q,ye+3.09,"steel",ne*.68,y,.78)}}Ee!==rt&&(t.gain.setTargetAtTime(Ee,ye,Ee<1?.06:.012),rt=Ee);for(let xe=Ts(s.events,oe-5);xe<s.events.length&&s.events[xe].t<_e;xe++){let me=s.events[xe];if(me.blocked)continue;me.t>=oe&&(ye>=p||me.kill||me.featured&&me.mount===0)&&(ze(me,Te,ye,!1),p=ye+Q("spacing",me.t).range(.045,.127));let L=me.shield?.at??me.end;!me.miss&&(L===me.t?L>=oe:L>oe)&&L<=_e&&(!me.kill||me.shield)&&ze(me,Te,ye,!0)}for(let xe of s.fighters)xe.die>oe&&xe.die<=_e&&xe.pos.distanceToSquared(Te.position)<3900&&Se(xe,Te,ye)}async function Pe(){return i||G(),l=!l,l&&(g=!0,await i.resume(),h&&await i.suspend()),e.gain.setTargetAtTime(l?f:0,i.currentTime,.029),l||setTimeout(()=>{l||i.suspend()},240),l}return{toggle:Pe,update:nt,pause:qe,seek(){g=!0},battle(oe){s=oe,g=!0},volume(oe){f=lt(Tr(oe,f),0,1),l&&e&&e.gain.setTargetAtTime(f,i.currentTime,.04)},status(){return l?i.state:"off"},record(){return o||(o=i.createMediaStreamDestination(),e.connect(o)),o.stream}}}var Li=i=>document.getElementById(i),Ar=new URLSearchParams(location.search),Id=matchMedia("(pointer:coarse)").matches,Er=Id||innerWidth<700,Cr=Li("space");function Ua(i){Li("splash").hidden=!0,Li("hud").hidden=!0,Li("error").hidden=!1,Li("error").textContent=i}async function A_(){let i=Cr.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!i){Ua("Armada needs WebGL 2. Enable hardware acceleration or try a different browser.");return}let e=new _a({canvas:Cr,context:i,alpha:!1});e.info.autoReset=!1,e.debug.onShaderError=(se,$,ge,be)=>{let Ce=[se.getProgramInfoLog($),se.getShaderInfoLog(ge),se.getShaderInfoLog(be)].join(" ");console.error(Ce),Ua("Unable to render the scene. "+Ce)};let t=new Js,n=new Qt(49,innerWidth/innerHeight,.16,9e3),s=bd(e),r=Yu(),o=Rd(),a=Ed({eye:n,canvas:Cr,touch:Id,renderer:e,audio:o,next:z,seek:D,toggle:Q}),c,l,h,f,u,p=0,g=1,v=0,m=!1,d=!0,x,S=0,b=0,A=0,T=0,_=0,w,F=4,I=Ar.has("test"),U={};function Y(){let se=Math.min(devicePixelRatio,Er?1.5:1.55,Math.sqrt((Er?122e4:374e4)/(innerWidth*innerHeight)));n.aspect=innerWidth/innerHeight,n.updateProjectionMatrix(),w=Math.max(2,Math.round(innerHeight*se*g)),e.xr.isPresenting||s.resize(Math.max(2,Math.round(innerWidth*se*g)),w,!Er&&g>.9)}function Q(se=!m){m=se,a.pause(m),o.pause(m),p=0}function D(se){v=lt(se,0,_n-.01),o.seek(v)}function z(se=lc()){let $=new URL(location.href);$.searchParams.set("seed",se),history.replaceState(null,"",$),l?.dispose(),h?.dispose(),f?.dispose(),c=Hu(se),l=Zu(t,e,c,r,Er),h=vd(t,c,e,r),f=Sd(t,c,r),u=Td(c),v=0,o.battle(c),a.battle(c),p=0,F=4,b=S=0,Q(!1)}let J=[],Z=[],pe=[],G=new Zt,O=Ar.has("bench")&&i.getExtension("EXT_disjoint_timer_query_webgl2");function ee(se){if(!(I||document.hidden||se<=0||e.xr.isPresenting)){if(F>0){F--;return}if(b+=Math.min(.55,se),S++,b>=1.55){A=S/b,S=b=0,T=A<53?T+1:0,_=A>55?_+1:0;let $=g;(T>=2||A<22)&&($=Math.max(.5,g*(A<35?.73:.88))),_>=6&&($=Math.min(1,g+.056)),$!==g&&(g=$,Y(),T=_=0)}}}function de(se){let $=e.xr.isPresenting,ge=p?Math.max(0,(se-p)/1e3):0;p=se;let be=Math.min(.25,ge);ee(ge);let Ce=v;m||(v+=be*u.speed(v)),v>=_n&&z(),Xu(c,v),dd(c,v),x=a.track(be,$)?u.update(n,v):$?"xr":"free",$||n.updateWorldMatrix(!0,!1);let Se=g<.83||Er||$;e.info.reset(),l.update(v,$),$&&(n.getWorldPosition(G.position),n.getWorldQuaternion(G.quaternion));let ze=$?G:n,Je=f.update(v,ze,w,Se,$);if(h.update(v,$,Je,ze,w,Se),m||o.update(Ce,v,ze,be,x),O&&pe.length<20){let Be=i.createQuery();i.beginQuery(O.TIME_ELAPSED_EXT,Be),pe.push(Be)}if($?e.render(t,n):s.render(t,n,c.sun,1-Ye(v,_n-2.2,_n),c.wells.find(Be=>v>=Be.t&&v<Be.t+wr),Je,v,f.shockwave),O)for(i.getQuery(O.TIME_ELAPSED_EXT,i.CURRENT_QUERY)&&i.endQuery(O.TIME_ELAPSED_EXT);pe.length&&i.getQueryParameter(pe[0],i.QUERY_RESULT_AVAILABLE);){let Be=pe.shift();!i.getParameter(O.GPU_DISJOINT_EXT)&&Z.length<36e3&&Z.push(i.getQueryParameter(Be,i.QUERY_RESULT)/1e6),i.deleteQuery(Be)}a.update(v,m,se,x,x==="escort"?u.subject(v):null),d&&(Li("splash").style.opacity=0,setTimeout(()=>Li("splash").hidden=!0,550),d=!1),Object.assign(U,{t:v,mode:x,paused:m,scale:g,average:A,seed:c.seed,draws:e.info.render.calls,triangles:e.info.render.triangles,hdr:s.hdr,flashes:Je[0].power+Je[1].power,audio:o.status(),camera:ze.position.toArray()}),Ar.has("bench")&&ge>0&&J.length<36e3&&J.push(ge*1e3)}window.addEventListener("resize",Y),document.addEventListener("visibilitychange",()=>{p=0,o.pause(document.hidden||m)}),Cr.addEventListener("webglcontextlost",se=>{se.preventDefault(),Ua("Graphics context lost. Reconnecting\u2026")}),Cr.addEventListener("webglcontextrestored",()=>location.reload()),e.xr.addEventListener("sessionend",Y),Y(),z(Ar.get("seed")?.slice(0,64)||lc()),(I||Ar.has("bench"))&&(window.armada={stats:U,metrics:J,gpu:Z,frame(se){I&&(D(se),p=0,de(performance.now()))},next:z,get world(){return c},eye:n,renderer:e,audio:o,ui:a}),I?(de(0),Li("splash").hidden=!0):e.setAnimationLoop(de)}A_().catch(i=>{console.error(i),Ua(String(i))});
