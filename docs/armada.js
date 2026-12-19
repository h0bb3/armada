/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ih=0,cl=1,sh=2;var rr=1,rh=2,xs=3,Ri=0,Gt=1,Jt=2,Vi=0,Ii=1,Gi=2,hl=3,ul=4,oh=5;var Hi=100,ah=101,lh=102,ch=103,hh=104,uh=200,dh=201,fh=202,ph=203,dl=204,fl=205,mh=206,gh=207,xh=208,_h=209,vh=210,yh=211,Mh=212,Sh=213,bh=214,eo=0,to=1,no=2,cs=3,io=4,so=5,ro=6,oo=7,pl=0,wh=1,Th=2,Gn=0,ml=1,gl=2,xl=3,_l=4,vl=5,yl=6,Ml=7;var Sl=300,Wi=301,_s=302,Ro=303,Io=304,ii=1e3,zn=1001,ao=1002,Rt=1003,Ah=1004;var or=1005;var Dt=1006,Po=1007;var pn=1008;var jt=1009,bl=1010,wl=1011,vs=1012,Lo=1013,en=1014,on=1015,mn=1016,Do=1017,No=1018,Xi=1020,Tl=35902,Al=35899,El=1021,Cl=1022,gn=1023,si=1026,ci=1027,Uo=1028,Fo=1029,Hn=1030,Oo=1031;var Bo=1033,ar=33776,lr=33777,cr=33778,hr=33779,zo=35840,ko=35841,Vo=35842,Go=35843,Ho=36196,Wo=37492,Xo=37496,qo=37488,Yo=37489,ur=37490,Zo=37491,Jo=37808,Ko=37809,$o=37810,Qo=37811,jo=37812,ea=37813,ta=37814,na=37815,ia=37816,sa=37817,ra=37818,oa=37819,aa=37820,la=37821,ca=36492,ha=36494,ua=36495,da=36283,fa=36284,dr=36285,pa=36286;var Hs=2300,lo=2301,Qr=2302,il=2303,sl=2400,rl=2401,ol=2402;var Eh=3200;var Rl=0,Ch=1,hi="",hn="srgb",Ws="srgb-linear",Xs="linear",xt="srgb";var jr=7680;var Rh=519,Ih=512,Ph=513,Lh=514,Il=515,Dh=516,Nh=517,Pl=518,Ll=519,Uh=35044,qi=35048;var Dl="300 es",Sn=2e3,qs=2001;function Fd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Od(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fh(){let i=Ys("canvas");return i.style.display="block",i}var Dc={},hs=null;function Nl(...i){let e="THREE."+i.shift();hs?hs("log",e,...i):console.log(e,...i)}function Oh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=Oh(i);let e="THREE."+i.shift();if(hs)hs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=Oh(i);let e="THREE."+i.shift();if(hs)hs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ks(...i){let e=i.join(" ");e in Dc||(Dc[e]=!0,Je(...i))}function Bh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zh={[eo]:eo,[no]:ro,[io]:io,[cs]:so,[to]:to,[ro]:no,[oo]:oo,[so]:cs},kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nc=1234567,Vs=Math.PI/180,us=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function Ul(i,e){return(i%e+e)%e}function Bd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function zd(i,e,t){return i!==e?(t-i)/(e-i):0}function Gs(i,e,t){return(1-t)*i+t*e}function kd(i,e,t,n){return Gs(i,e,1-Math.exp(-t*n))}function Vd(i,e=1){return e-Math.abs(Ul(i,e*2)-e)}function Gd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xd(i,e){return i+Math.random()*(e-i)}function qd(i){return i*(.5-Math.random())}function Yd(i){i!==void 0&&(Nc=i);let e=Nc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zd(i){return i*Vs}function Jd(i){return i*us}function Kd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function $d(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qd(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),m=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*f,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*m,a*l);break;case"YXY":i.set(c*m,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*m,a*h,a*l);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ol(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kh(i,e){if(e.constructor===Float32Array)return i;let t=Ol(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Vh(i,e){if(e.constructor===Float32Array)return i;let t=Ol(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ui={DEG2RAD:Vs,RAD2DEG:us,generateUUID:ys,clamp:dt,euclideanModulo:Ul,mapLinear:Bd,inverseLerp:zd,lerp:Gs,damp:kd,pingpong:Vd,smoothstep:Gd,smootherstep:Hd,randInt:Wd,randFloat:Xd,randFloatSpread:qd,seededRandom:Yd,degToRad:Zd,radToDeg:Jd,isPowerOfTwo:Kd,ceilPowerOfTwo:$d,floorPowerOfTwo:Fl,setQuaternionFromProperEuler:Qd,normalize:Vh,denormalize:kh},lt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],m=r[o+1],g=r[o+2],v=r[o+3];if(f!==v||c!==u||l!==m||h!==g){let p=c*u+l*m+h*g+f*v;p<0&&(u=-u,m=-m,g=-g,v=-v,p=-p);let d=1-a;if(p<.9995){let _=Math.acos(p),S=Math.sin(_);d=Math.sin(d*_)/S,a=Math.sin(a*_)/S,c=c*d+u*a,l=l*d+m*a,h=h*d+g*a,f=f*d+v*a}else{c=c*d+u*a,l=l*d+m*a,h=h*d+g*a,f=f*d+v*a;let _=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=_,l*=_,h*=_,f*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+h*f+c*m-l*u,e[t+1]=c*g+h*u+l*f-a*m,e[t+2]=l*g+h*m+a*u-c*f,e[t+3]=h*g-a*f-c*u-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*m*g,this._y=l*m*f-u*h*g,this._z=l*h*g+u*m*f,this._w=l*h*f-u*m*g;break;case"YXZ":this._x=u*h*f+l*m*g,this._y=l*m*f-u*h*g,this._z=l*h*g-u*m*f,this._w=l*h*f+u*m*g;break;case"ZXY":this._x=u*h*f-l*m*g,this._y=l*m*f+u*h*g,this._z=l*h*g+u*m*f,this._w=l*h*f-u*m*g;break;case"ZYX":this._x=u*h*f-l*m*g,this._y=l*m*f+u*h*g,this._z=l*h*g-u*m*f,this._w=l*h*f+u*m*g;break;case"YZX":this._x=u*h*f+l*m*g,this._y=l*m*f+u*h*g,this._z=l*h*g-u*m*f,this._w=l*h*f-u*m*g;break;case"XZY":this._x=u*h*f-l*m*g,this._y=l*m*f-u*h*g,this._z=l*h*g+u*m*f,this._w=l*h*f+u*m*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},re=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ba.copy(this).projectOnVector(e),this.sub(Ba)}reflect(e){return this.sub(Ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ba=new re,Uc=new et,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],m=n[5],g=n[8],v=s[0],p=s[3],d=s[6],_=s[1],S=s[4],b=s[7],A=s[2],T=s[5],x=s[8];return r[0]=o*v+a*_+c*A,r[3]=o*p+a*S+c*T,r[6]=o*d+a*b+c*x,r[1]=l*v+h*_+f*A,r[4]=l*p+h*S+f*T,r[7]=l*d+h*b+f*x,r[2]=u*v+m*_+g*A,r[5]=u*p+m*S+g*T,r[8]=u*d+m*b+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,u=a*c-h*r,m=l*r-o*c,g=t*f+n*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(s*l-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=u*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=m*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(za.makeScale(e,t)),this}rotate(e){return ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(za.makeRotation(-e)),this}translate(e,t){return ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},za=new $e,Fc=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oc=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jd(){let i={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?Xs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ws]:{primaries:e,whitePoint:n,transfer:Xs,toXYZ:Fc,fromXYZ:Oc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Fc,fromXYZ:Oc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var ut=jd();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zi,co=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zi===void 0&&(Zi=Ys("canvas")),Zi.width=e.width,Zi.height=e.height;let s=Zi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ys("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ni(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ef=0,ds=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ka(s[o].image)):r.push(ka(s[o]))}else r=ka(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?co.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var tf=0,Va=new re,sn=class i extends kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zn,s=zn,r=Dt,o=pn,a=gn,c=jt,l=i.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=ys(),this.name="",this.source=new ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Va).x}get height(){return this.source.getSize(Va).y}get depth(){return this.source.getSize(Va).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ii:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ii:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Sl;sn.DEFAULT_ANISOTROPY=1;var wt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],g=c[9],v=c[2],p=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,b=(m+1)/2,A=(d+1)/2,T=(h+u)/4,x=(f+v)/4,w=(g+p)/4;return S>b&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=x/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(f-v)/_,this.z=(u-h)/_,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ho=class extends kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ds(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nt=class extends ho{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zs=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var uo=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ft=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,h,f,u,m,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,f,u,m,g,v,p)}set(e,t,n,s,r,o,a,c,l,h,f,u,m,g,v,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=g,d[11]=v,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ji.setFromMatrixColumn(e,0).length(),r=1/Ji.setFromMatrixColumn(e,1).length(),o=1/Ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,m=o*f,g=a*h,v=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=m+g*l,t[5]=u-v*l,t[9]=-a*c,t[2]=v-u*l,t[6]=g+m*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,m=c*f,g=l*h,v=l*f;t[0]=u+v*a,t[4]=g*a-m,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=m*a-g,t[6]=v+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,m=c*f,g=l*h,v=l*f;t[0]=u-v*a,t[4]=-o*f,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,m=o*f,g=a*h,v=a*f;t[0]=c*h,t[4]=g*l-m,t[8]=u*l+v,t[1]=c*f,t[5]=v*l+u,t[9]=m*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,m=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-u*f,t[8]=g*f+m,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=m*f+g,t[10]=u-v*f}else if(e.order==="XZY"){let u=o*c,m=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+v,t[5]=o*h,t[9]=m*f-g,t[2]=g*f-m,t[6]=a*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nf,e,sf)}lookAt(e,t,n){let s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),vi.crossVectors(n,ln),vi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),vi.crossVectors(n,ln)),vi.normalize(),Pr.crossVectors(ln,vi),s[0]=vi.x,s[4]=Pr.x,s[8]=ln.x,s[1]=vi.y,s[5]=Pr.y,s[9]=ln.y,s[2]=vi.z,s[6]=Pr.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],m=n[13],g=n[2],v=n[6],p=n[10],d=n[14],_=n[3],S=n[7],b=n[11],A=n[15],T=s[0],x=s[4],w=s[8],U=s[12],R=s[1],N=s[5],Y=s[9],K=s[13],L=s[2],B=s[6],X=s[10],$=s[14],pe=s[3],G=s[7],F=s[11],ee=s[15];return r[0]=o*T+a*R+c*L+l*pe,r[4]=o*x+a*N+c*B+l*G,r[8]=o*w+a*Y+c*X+l*F,r[12]=o*U+a*K+c*$+l*ee,r[1]=h*T+f*R+u*L+m*pe,r[5]=h*x+f*N+u*B+m*G,r[9]=h*w+f*Y+u*X+m*F,r[13]=h*U+f*K+u*$+m*ee,r[2]=g*T+v*R+p*L+d*pe,r[6]=g*x+v*N+p*B+d*G,r[10]=g*w+v*Y+p*X+d*F,r[14]=g*U+v*K+p*$+d*ee,r[3]=_*T+S*R+b*L+A*pe,r[7]=_*x+S*N+b*B+A*G,r[11]=_*w+S*Y+b*X+A*F,r[15]=_*U+S*K+b*$+A*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],m=e[14],g=e[3],v=e[7],p=e[11],d=e[15],_=c*m-l*u,S=a*m-l*f,b=a*u-c*f,A=o*m-l*h,T=o*u-c*h,x=o*f-a*h;return t*(v*_-p*S+d*b)-n*(g*_-p*A+d*T)+s*(g*S-v*A+d*x)-r*(g*b-v*T+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],m=e[11],g=e[12],v=e[13],p=e[14],d=e[15],_=t*a-n*o,S=t*c-s*o,b=t*l-r*o,A=n*c-s*a,T=n*l-r*a,x=s*l-r*c,w=h*v-f*g,U=h*p-u*g,R=h*d-m*g,N=f*p-u*v,Y=f*d-m*v,K=u*d-m*p,L=_*K-S*Y+b*N+A*R-T*U+x*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/L;return e[0]=(a*K-c*Y+l*N)*B,e[1]=(s*Y-n*K-r*N)*B,e[2]=(v*x-p*T+d*A)*B,e[3]=(u*T-f*x-m*A)*B,e[4]=(c*R-o*K-l*U)*B,e[5]=(t*K-s*R+r*U)*B,e[6]=(p*b-g*x-d*S)*B,e[7]=(h*x-u*b+m*S)*B,e[8]=(o*Y-a*R+l*w)*B,e[9]=(n*R-t*Y-r*w)*B,e[10]=(g*T-v*b+d*_)*B,e[11]=(f*b-h*T-m*_)*B,e[12]=(a*U-o*N-c*w)*B,e[13]=(t*N-n*U+s*w)*B,e[14]=(v*S-g*A-p*_)*B,e[15]=(h*A-f*S+u*_)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,u=r*l,m=r*h,g=r*f,v=o*h,p=o*f,d=a*f,_=c*l,S=c*h,b=c*f,A=n.x,T=n.y,x=n.z;return s[0]=(1-(v+d))*A,s[1]=(m+b)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(m-b)*T,s[5]=(1-(u+d))*T,s[6]=(p+_)*T,s[7]=0,s[8]=(g+S)*x,s[9]=(p-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ji.set(s[0],s[1],s[2]).length(),a=Ji.set(s[4],s[5],s[6]).length(),c=Ji.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Cn.copy(this);let l=1/o,h=1/a,f=1/c;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=f,Cn.elements[9]*=f,Cn.elements[10]*=f,t.setFromRotationMatrix(Cn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Sn,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),m=(n+s)/(n-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===Sn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===qs)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Sn,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),m=-(n+s)/(n-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===Sn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===qs)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ji=new re,Cn=new ft,nf=new re(0,0,0),sf=new re(1,1,1),vi=new re,Pr=new re,ln=new re,Bc=new ft,zc=new et,bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zc.setFromEuler(this),this.setFromQuaternion(zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rf=0,kc=new re,Ki=new et,Kn=new ft,Lr=new re,Ns=new re,of=new re,af=new et,Vc=new re(1,0,0),Gc=new re(0,1,0),Hc=new re(0,0,1),Wc={type:"added"},lf={type:"removed"},$i={type:"childadded",child:null},Ga={type:"childremoved",child:null},Zt=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new re,t=new bn,n=new et,s=new re(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new $e}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.premultiply(Ki),this}rotateX(e){return this.rotateOnAxis(Vc,e)}rotateY(e){return this.rotateOnAxis(Gc,e)}rotateZ(e){return this.rotateOnAxis(Hc,e)}translateOnAxis(e,t){return kc.copy(e).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vc,e)}translateY(e){return this.translateOnAxis(Gc,e)}translateZ(e){return this.translateOnAxis(Hc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lr.copy(e):Lr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Ns,Lr,this.up):Kn.lookAt(Lr,Ns,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(Kn),this.quaternion.premultiply(Ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wc),$i.child=e,this.dispatchEvent($i),$i.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lf),Ga.child=e,this.dispatchEvent(Ga),Ga.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wc),$i.child=e,this.dispatchEvent($i),$i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,e,of),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,af,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zt.DEFAULT_UP=new re(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},cf={type:"move"},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new re,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new re),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new re,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new re,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),d=this._getHandJoint(l,v);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,g=.005;l.inputState.pinching&&u>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function Ha(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=Ul(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ha(o,r,e+1/3),this.g=Ha(o,r,e),this.b=Ha(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=Gh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return ut.workingToColorSpace(Yt.copy(this),e),Math.round(dt(Yt.r*255,0,255))*65536+Math.round(dt(Yt.g*255,0,255))*256+Math.round(dt(Yt.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,s=Yt.g,r=Yt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=hn){ut.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,s=Yt.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(Dr);let n=Gs(yi.h,Dr.h,t),s=Gs(yi.s,Dr.s,t),r=Gs(yi.l,Dr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Ze;Ze.NAMES=Gh;var Ks=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new re,$n=new re,Wa=new re,Qn=new re,Qi=new re,ji=new re,Xc=new re,Xa=new re,qa=new re,Ya=new re,Za=new wt,Ja=new wt,Ka=new wt,Mn=class i{constructor(e=new re,t=new re,n=new re){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),$n.subVectors(n,t),Wa.subVectors(e,t);let o=Rn.dot(Rn),a=Rn.dot($n),c=Rn.dot(Wa),l=$n.dot($n),h=$n.dot(Wa),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(o,Qn.y),c.addScaledVector(a,Qn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Za.setScalar(0),Ja.setScalar(0),Ka.setScalar(0),Za.fromBufferAttribute(e,t),Ja.fromBufferAttribute(e,n),Ka.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Za,r.x),o.addScaledVector(Ja,r.y),o.addScaledVector(Ka,r.z),o}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),$n.subVectors(e,t),Rn.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Rn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Qi.subVectors(s,n),ji.subVectors(r,n),Xa.subVectors(e,n);let c=Qi.dot(Xa),l=ji.dot(Xa);if(c<=0&&l<=0)return t.copy(n);qa.subVectors(e,s);let h=Qi.dot(qa),f=ji.dot(qa);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(Qi,o);Ya.subVectors(e,r);let m=Qi.dot(Ya),g=ji.dot(Ya);if(g>=0&&m<=g)return t.copy(r);let v=m*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ji,a);let p=h*g-m*f;if(p<=0&&f-h>=0&&m-g>=0)return Xc.subVectors(r,s),a=(f-h)/(f-h+(m-g)),t.copy(s).addScaledVector(Xc,a);let d=1/(p+v+u);return o=v*d,a=u*d,t.copy(n).addScaledVector(Qi,o).addScaledVector(ji,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rn=class{constructor(e=new re(1/0,1/0,1/0),t=new re(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,In):In.fromBufferAttribute(r,o),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(e.matrixWorld),this.union(Nr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Us),Ur.subVectors(this.max,Us),es.subVectors(e.a,Us),ts.subVectors(e.b,Us),ns.subVectors(e.c,Us),Mi.subVectors(ts,es),Si.subVectors(ns,ts),Fi.subVectors(es,ns);let t=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Fi.z,Fi.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Fi.z,0,-Fi.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Fi.y,Fi.x,0];return!$a(t,es,ts,ns,Ur)||(t=[1,0,0,0,1,0,0,0,1],!$a(t,es,ts,ns,Ur))?!1:(Fr.crossVectors(Mi,Si),t=[Fr.x,Fr.y,Fr.z],$a(t,es,ts,ns,Ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jn=[new re,new re,new re,new re,new re,new re,new re,new re],In=new re,Nr=new rn,es=new re,ts=new re,ns=new re,Mi=new re,Si=new re,Fi=new re,Us=new re,Ur=new re,Fr=new re,Oi=new re;function $a(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Oi.fromArray(i,r);let a=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),c=e.dot(Oi),l=t.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Pt=new re,Or=new lt,hf=0,Ln=class extends kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uh,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=e!==void 0?Ol(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Or.fromBufferAttribute(this,t),Or.applyMatrix3(e),this.setXY(t,Or.x,Or.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vh(e,this.array)}};var $s=class extends Ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qs=class extends Ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends Ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},uf=new rn,Fs=new re,Qa=new re,Vn=class{constructor(e=new re,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):uf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fs.subVectors(e,this.center);let t=Fs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fs.copy(e.center).add(Qa)),this.expandByPoint(Fs.copy(e.center).sub(Qa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},df=0,yn=new ft,ja=new Zt,is=new re,cn=new rn,Os=new rn,zt=new re,un=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fd(e)?Qs:$s)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return ja.lookAt(e),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new re(-1/0,-1/0,-1/0),new re(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new re,1/0);return}if(e){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Os.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(cn.min,Os.min),cn.expandByPoint(zt),zt.addVectors(cn.max,Os.max),cn.expandByPoint(zt)):(cn.expandByPoint(Os.min),cn.expandByPoint(Os.max))}cn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)zt.fromBufferAttribute(a,l),c&&(is.fromBufferAttribute(e,l),zt.add(is)),s=Math.max(s,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let U=0;U<n.count;U++)a[U]=new re,c[U]=new re;let h=new re,f=new re,u=new re,m=new lt,g=new lt,v=new lt,p=new re,d=new re;function _(U,R,N){l[U]=l[R]=l[N]=1,h.fromBufferAttribute(n,U),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),m.fromBufferAttribute(r,U),g.fromBufferAttribute(r,R),v.fromBufferAttribute(r,N),f.sub(h),u.sub(h),g.sub(m),v.sub(m);let Y=1/(g.x*v.y-v.x*g.y);isFinite(Y)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(Y),d.copy(u).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(Y),a[U].add(p),a[R].add(p),a[N].add(p),c[U].add(d),c[R].add(d),c[N].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,R=S.length;U<R;++U){let N=S[U],Y=N.start,K=N.count;for(let L=Y,B=Y+K;L<B;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let b=new re,A=new re,T=new re,x=new re;function w(U){T.fromBufferAttribute(s,U),x.copy(T);let R=a[U];b.copy(R),b.sub(T.multiplyScalar(T.dot(R))).normalize(),A.crossVectors(x,R);let Y=A.dot(c[U])<0?-1:1;o.setXYZW(U,b.x,b.y,b.z,Y)}for(let U=0,R=n.count;U<R;++U)l[U]&&w(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new re,r=new re,o=new re,a=new re,c=new re,l=new re,h=new re,f=new re;if(e)for(let u=0,m=e.count;u<m;u+=3){let g=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,m=t.count;u<m;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),m=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?m=c[v]*a.data.stride+a.offset:m=c[v]*h;for(let d=0;d<h;d++)u[g++]=l[m++]}return new Ln(u,h,f)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],m=e(u,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let m=l[f];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var el=new re,ff=new re,pf=new $e,Pn=class{constructor(e=new re(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=el.subVectors(n,t).cross(ff.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(el),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pf.getNormalMatrix(e),s=this.coplanarPoint(el).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mf=0,ki=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=Ii,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dl,this.blendDst=fl,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jr,this.stencilZFail=jr,this.stencilZPass=jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new lt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ei=new re,tl=new re,Br=new re,zr=new re,ps=class{constructor(e=new re,t=new re(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){tl.copy(e).add(t).multiplyScalar(.5),Br.copy(t).sub(e).normalize(),zr.copy(this.origin).sub(tl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Br),a=zr.dot(this.direction),c=-zr.dot(Br),l=zr.lengthSq(),h=Math.abs(1-o*o),f,u,m,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let v=1/h;f*=v,u*=v,m=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(tl).addScaledVector(Br,u),m}intersectSphere(e,t){if(e.radius<0)return null;ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,m=e.z-o.z,g=t.x-o.x,v=t.y-o.y,p=t.z-o.z,d=n.x-o.x,_=n.y-o.y,S=n.z-o.z,b=Math.abs(c),A=Math.abs(l),T=Math.abs(h),x,w,U,R,N,Y,K,L,B,X,$,pe;if(b>=A&&b>=T?(U=c,Y=f,B=g,pe=d,c>=0?(x=l,w=h,R=u,N=m,K=v,L=p,X=_,$=S):(x=h,w=l,R=m,N=u,K=p,L=v,X=S,$=_)):A>=T?(U=l,Y=u,B=v,pe=_,l>=0?(x=h,w=c,R=m,N=f,K=p,L=g,X=S,$=d):(x=c,w=h,R=f,N=m,K=g,L=p,X=d,$=S)):(U=h,Y=m,B=p,pe=S,h>=0?(x=c,w=l,R=f,N=u,K=g,L=v,X=d,$=_):(x=l,w=c,R=u,N=f,K=v,L=g,X=_,$=d)),U===0)return null;let G=x/U,F=w/U,ee=1/U,fe=R-G*Y,te=N-F*Y,Z=K-G*B,me=L-F*B,Se=X-G*pe,Ce=$-F*pe,be=Se*me-Ce*Z,Be=fe*Ce-te*Se,nt=Z*te-me*fe;if(s){if(be<0||Be<0||nt<0)return null}else if((be<0||Be<0||nt<0)&&(be>0||Be>0||nt>0))return null;let ke=be+Be+nt;if(ke===0)return null;let rt=ee*(be*Y+Be*B+nt*pe);return(ke>0?rt<0:rt>0)?null:this.at(rt/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wi=class extends ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qc=new ft,Bi=new ps,kr=new Vn,Yc=new re,Vr=new re,Gr=new re,Hr=new re,nl=new re,Wr=new re,Zc=new re,Xr=new re,Et=class extends Zt{constructor(e=new un,t=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Wr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(nl.fromBufferAttribute(f,e),o?Wr.addScaledVector(nl,h):Wr.addScaledVector(nl.sub(t),h))}t.add(Wr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(r),Bi.copy(e.ray).recast(e.near),!(kr.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(kr,Yc)===null||Bi.origin.distanceToSquared(Yc)>(e.far-e.near)**2))&&(qc.copy(r).invert(),Bi.copy(e.ray).applyMatrix4(qc),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let p=u[g],d=o[p.materialIndex],_=Math.max(p.start,m.start),S=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let b=_,A=S;b<A;b+=3){let T=a.getX(b),x=a.getX(b+1),w=a.getX(b+2);s=qr(this,d,e,n,l,h,f,T,x,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){let _=a.getX(p),S=a.getX(p+1),b=a.getX(p+2);s=qr(this,o,e,n,l,h,f,_,S,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let p=u[g],d=o[p.materialIndex],_=Math.max(p.start,m.start),S=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let b=_,A=S;b<A;b+=3){let T=b,x=b+1,w=b+2;s=qr(this,d,e,n,l,h,f,T,x,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){let _=p,S=p+1,b=p+2;s=qr(this,o,e,n,l,h,f,_,S,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function gf(i,e,t,n,s,r,o,a){let c;if(e.side===Gt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Ri,a),c===null)return null;Xr.copy(a),Xr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Xr);return l<t.near||l>t.far?null:{distance:l,point:Xr.clone(),object:i}}function qr(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Vr),i.getVertexPosition(c,Gr),i.getVertexPosition(l,Hr);let h=gf(i,e,t,n,Vr,Gr,Hr,Zc);if(h){let f=new re;Mn.getBarycoord(Zc,Vr,Gr,Hr,f),s&&(h.uv=Mn.getInterpolatedAttribute(s,a,c,l,f,new lt)),r&&(h.uv1=Mn.getInterpolatedAttribute(r,a,c,l,f,new lt)),o&&(h.normal=Mn.getInterpolatedAttribute(o,a,c,l,f,new re),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new re,materialIndex:0};Mn.getNormal(Vr,Gr,Hr,u.normal),h.face=u,h.barycoord=f}return h}var Dn=class extends sn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Rt,h=Rt,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class extends Ln{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ss=new ft,Jc=new ft,Yr=[],Kc=new rn,xf=new ft,Bs=new Et,zs=new Vn,ri=class extends Et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Nn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),Kc.copy(e.boundingBox).applyMatrix4(ss),this.boundingBox.union(Kc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),zs.copy(e.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),e.ray.intersectsSphere(zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),Jc.multiplyMatrices(n,ss),Bs.matrixWorld=Jc,Bs.raycast(e,Yr);for(let o=0,a=Yr.length;o<a;o++){let c=Yr[o];c.instanceId=r,c.object=this,t.push(c)}Yr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dn(new Float32Array(s*this.count),s,this.count,Uo,on));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zi=new Vn,_f=new lt(.5,.5),Zr=new re,oi=class{constructor(e=new Pn,t=new Pn,n=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],m=r[7],g=r[8],v=r[9],p=r[10],d=r[11],_=r[12],S=r[13],b=r[14],A=r[15];if(s[0].setComponents(l-o,m-h,d-g,A-_).normalize(),s[1].setComponents(l+o,m+h,d+g,A+_).normalize(),s[2].setComponents(l+a,m+f,d+v,A+S).normalize(),s[3].setComponents(l-a,m-f,d-v,A-S).normalize(),n)s[4].setComponents(c,u,p,b).normalize(),s[5].setComponents(l-c,m-u,d-p,A-b).normalize();else if(s[4].setComponents(l-c,m-u,d-p,A-b).normalize(),t===Sn)s[5].setComponents(l+c,m+u,d+p,A+b).normalize();else if(t===qs)s[5].setComponents(c,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);let t=_f.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Zr.x=s.normal.x>0?e.max.x:e.min.x,Zr.y=s.normal.y>0?e.max.y:e.min.y,Zr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$c=new ft,fo=class i{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];$c.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new oi),n[s].setFromProjectionMatrix($c,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new oi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var js=class extends sn{constructor(e=[],t=Wi,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var dn=class extends sn{constructor(e,t,n=en,s,r,o,a=Rt,c=Rt,l,h=si,f=1){if(h!==si&&h!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},er=class extends dn{constructor(e,t=en,n=Wi,s,r,o=Rt,a=Rt,c,l=si){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tr=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ti=class i extends un{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(f,2));function g(v,p,d,_,S,b,A,T,x,w,U){let R=b/x,N=A/w,Y=b/2,K=A/2,L=T/2,B=x+1,X=w+1,$=0,pe=0,G=new re;for(let F=0;F<X;F++){let ee=F*N-K;for(let fe=0;fe<B;fe++){let te=fe*R-Y;G[v]=te*_,G[p]=ee*S,G[d]=L,l.push(G.x,G.y,G.z),G[v]=0,G[p]=0,G[d]=T>0?1:-1,h.push(G.x,G.y,G.z),f.push(fe/x),f.push(1-F/w),$+=1}}for(let F=0;F<w;F++)for(let ee=0;ee<x;ee++){let fe=u+ee+B*F,te=u+ee+B*(F+1),Z=u+(ee+1)+B*(F+1),me=u+(ee+1)+B*F;c.push(fe,te,me),c.push(te,Z,me),pe+=6}a.addGroup(m,pe,U),m+=pe,u+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var po=class i extends un{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new At(r,3)),this.setAttribute("normal",new At(r.slice(),3)),this.setAttribute("uv",new At(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let S=new re,b=new re,A=new re;for(let T=0;T<t.length;T+=3)m(t[T+0],S),m(t[T+1],b),m(t[T+2],A),c(S,b,A,_)}function c(_,S,b,A){let T=A+1,x=[];for(let w=0;w<=T;w++){x[w]=[];let U=_.clone().lerp(b,w/T),R=S.clone().lerp(b,w/T),N=T-w;for(let Y=0;Y<=N;Y++)Y===0&&w===T?x[w][Y]=U:x[w][Y]=U.clone().lerp(R,Y/N)}for(let w=0;w<T;w++)for(let U=0;U<2*(T-w)-1;U++){let R=Math.floor(U/2);U%2===0?(u(x[w][R+1]),u(x[w+1][R]),u(x[w][R])):(u(x[w][R+1]),u(x[w+1][R+1]),u(x[w+1][R]))}}function l(_){let S=new re;for(let b=0;b<r.length;b+=3)S.x=r[b+0],S.y=r[b+1],S.z=r[b+2],S.normalize().multiplyScalar(_),r[b+0]=S.x,r[b+1]=S.y,r[b+2]=S.z}function h(){let _=new re;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let b=p(_)/2/Math.PI+.5,A=d(_)/Math.PI+.5;o.push(b,1-A)}g(),f()}function f(){for(let _=0;_<o.length;_+=6){let S=o[_+0],b=o[_+2],A=o[_+4],T=Math.max(S,b,A),x=Math.min(S,b,A);T>.9&&x<.1&&(S<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function m(_,S){let b=_*3;S.x=e[b+0],S.y=e[b+1],S.z=e[b+2]}function g(){let _=new re,S=new re,b=new re,A=new re,T=new lt,x=new lt,w=new lt;for(let U=0,R=0;U<r.length;U+=9,R+=6){_.set(r[U+0],r[U+1],r[U+2]),S.set(r[U+3],r[U+4],r[U+5]),b.set(r[U+6],r[U+7],r[U+8]),T.set(o[R+0],o[R+1]),x.set(o[R+2],o[R+3]),w.set(o[R+4],o[R+5]),A.copy(_).add(S).add(b).divideScalar(3);let N=p(A);v(T,R+0,_,N),v(x,R+2,S,N),v(w,R+4,b,N)}}function v(_,S,b,A){A<0&&_.x===1&&(o[S]=_.x-1),b.x===0&&b.z===0&&(o[S]=A/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var nr=class i extends po{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Un=class i extends un{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,u=t/c,m=[],g=[],v=[],p=[];for(let d=0;d<h;d++){let _=d*u-o;for(let S=0;S<l;S++){let b=S*f-r;g.push(b,-_,0),v.push(0,0,1),p.push(S/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){let S=_+l*d,b=_+l*(d+1),A=_+1+l*(d+1),T=_+1+l*d;m.push(S,b,T),m.push(b,A,T)}this.setIndex(m),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(v,3)),this.setAttribute("uv",new At(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ai=class i extends un{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new re,u=new re,m=[],g=[],v=[],p=[];for(let d=0;d<=n;d++){let _=[],S=d/n,b=o+S*a,A=e*Math.cos(b),T=Math.sqrt(e*e-A*A),x=0;d===0&&o===0?x=.5/t:d===n&&c===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let U=w/t,R=s+U*r;f.x=-T*Math.cos(R),f.y=A,f.z=T*Math.sin(R),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),p.push(U+x,1-S),_.push(l++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){let S=h[d][_+1],b=h[d][_],A=h[d+1][_],T=h[d+1][_+1];(d!==0||o>0)&&m.push(S,b,T),(d!==n-1||c<Math.PI)&&m.push(b,A,T)}this.setIndex(m),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(v,3)),this.setAttribute("uv",new At(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Yi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Qc(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Qc(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Kt(i){let e={};for(let t=0;t<i.length;t++){let n=Yi(i[t]);for(let s in n)e[s]=n[s]}return e}function Qc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Hh={clone:Yi,merge:Kt},yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yf,this.fragmentShader=Mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new lt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new re().fromArray(s.value);break;case"v4":this.uniforms[n].value=new wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mo=class extends Ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var go=class extends ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xo=class extends ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Jr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_o=class extends Ai{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sl,endingEnd:sl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rl:r=e,a=2*t-n;break;case ol:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rl:o=e,c=2*n-t;break;case ol:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),v=g*g,p=v*g,d=-u*p+2*u*v-u*g,_=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*g+1,S=(-1-m)*p+(1.5+m)*v+.5*g,b=m*p-m*v;for(let A=0;A!==a;++A)r[A]=d*o[h+A]+_*o[l+A]+S*o[c+A]+b*o[f+A];return r}},vo=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},yo=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Mo=class extends Ai{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),v=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*v+o[c+p]*g;return r}let u=a*2,m=e-1;for(let g=0;g!==a;++g){let v=o[l+g],p=o[c+g],d=m*u+g*2,_=f[d],S=f[d+1],b=e*u+g*2,A=h[b],T=h[b+1],x=bf(n,t,_,A,s);r[g]=Wh(x,v,S,T,p)}return r}};function Wh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Sf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function bf(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Wh(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Sf(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rs(t,this.TimeBufferType),this.values=rs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rs(e.times,Array),values:rs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Jr(e.settings)&&(n.settings={inTangents:rs(e.settings.inTangents,Array),outTangents:rs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Mo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Hs:t=this.InterpolantFactoryMethodDiscrete;break;case lo:t=this.InterpolantFactoryMethodLinear;break;case Qr:t=this.InterpolantFactoryMethodSmooth;break;case il:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return lo;case this.InterpolantFactoryMethodSmooth:return Qr;case this.InterpolantFactoryMethodBezier:return il}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Jr(this.settings)&&(jc(this.settings.inTangents,e),jc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Jr(this.settings)&&(eh(this.settings.inTangents,e),eh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){je("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){je("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Od(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){je("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qr,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,u=f-n,m=f+n;for(let g=0;g!==n;++g){let v=t[f+g];if(v!==t[u+g]||v!==t[m+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let m=0;m!==n;++m)t[u+m]=t[f+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Jr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function eh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=lo;var Ei=class extends fn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Hs;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};So.prototype.ValueTypeName="color";var bo=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};bo.prototype.ValueTypeName="number";var wo=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)et.slerpFlat(r,0,o,l-a,o,l,c);return r}},ir=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}};ir.prototype.ValueTypeName="quaternion";ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends fn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Hs;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};To.prototype.ValueTypeName="vector";var Ao=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let m=l[f],g=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xh=new Ao,Eo=class{constructor(e){this.manager=e!==void 0?e:Xh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=new re,$r=new et,Bn=new re,li=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kr,$r,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kr,$r,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Kr,$r,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kr,$r,Bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bi=new re,th=new lt,nh=new lt,Qt=class extends li{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return us*2*Math.atan(Math.tan(Vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,th,nh),t.subVectors(nh,th)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ms=class extends li{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var sr=class extends un{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var os=-90,as=1,gs=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(os,as,e,t);s.layers=this.layers,this.add(s);let r=new Qt(os,as,e,t);r.layers=this.layers,this.add(r);let o=new Qt(os,as,e,t);o.layers=this.layers,this.add(o);let a=new Qt(os,as,e,t);a.layers=this.layers,this.add(a);let c=new Qt(os,as,e,t);c.layers=this.layers,this.add(c);let l=new Qt(os,as,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Co=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var zl="\\[\\]\\.:\\/",wf=new RegExp("["+zl+"]","g"),kl="[^"+zl+"]",Tf="[^"+zl.replace("\\.","")+"]",Af=/((?:WC+[\/:])*)/.source.replace("WC",kl),Ef=/(WCOD+)?/.source.replace("WCOD",Tf),Cf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kl),Rf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kl),If=new RegExp("^"+Af+Ef+Cf+Rf+"$"),Pf=["material","materials","bones","map"],al=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wf,"")}static parseTrackName(e){let t=If.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=al;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E_=new Float32Array(1);var ll=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Vl(i,e,t,n){let s=Lf(n);switch(t){case El:return i*e;case Uo:return i*e/s.components*s.byteLength;case Fo:return i*e/s.components*s.byteLength;case Hn:return i*e*2/s.components*s.byteLength;case Oo:return i*e*2/s.components*s.byteLength;case Cl:return i*e*3/s.components*s.byteLength;case gn:return i*e*4/s.components*s.byteLength;case Bo:return i*e*4/s.components*s.byteLength;case ar:case lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cr:case hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ko:case Go:return Math.max(i,16)*Math.max(e,8)/4;case zo:case Vo:return Math.max(i,8)*Math.max(e,8)/2;case Ho:case Wo:case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xo:case ur:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ea:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ta:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case na:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ia:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ra:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case oa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case aa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case la:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ca:case ha:case ua:return Math.ceil(i/4)*Math.ceil(e/4)*16;case da:case fa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case dr:case pa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lf(i){switch(i){case jt:case bl:return{byteLength:1,components:1};case vs:case wl:case mn:return{byteLength:2,components:1};case Do:case No:return{byteLength:2,components:4};case en:case Lo:case on:return{byteLength:4,components:1};case Tl:case Al:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fu(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Nf(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<f.length;m++){let g=f[u],v=f[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let m=0,g=f.length;m<g;m++){let v=f[m];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Uf=`#ifdef USE_ALPHAHASH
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
}`,e0=`#define NORMAL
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
}`,t0=`#define NORMAL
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
}`,n0=`#define PHONG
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
}`,i0=`#define PHONG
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
}`,s0=`#define STANDARD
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
}`,r0=`#define STANDARD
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
}`,o0=`#define TOON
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
}`,a0=`#define TOON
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
}`,l0=`uniform float size;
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
}`,c0=`uniform vec3 diffuse;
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
}`,h0=`#include <common>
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
}`,u0=`uniform vec3 color;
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
}`,d0=`uniform float rotation;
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
}`,f0=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Uf,alphahash_pars_fragment:Ff,alphamap_fragment:Of,alphamap_pars_fragment:Bf,alphatest_fragment:zf,alphatest_pars_fragment:kf,aomap_fragment:Vf,aomap_pars_fragment:Gf,batching_pars_vertex:Hf,batching_vertex:Wf,begin_vertex:Xf,beginnormal_vertex:qf,bsdfs:Yf,iridescence_fragment:Zf,bumpmap_pars_fragment:Jf,clipping_planes_fragment:Kf,clipping_planes_pars_fragment:$f,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:jf,color_fragment:ep,color_pars_fragment:tp,color_pars_vertex:np,color_vertex:ip,common:sp,defaultnormal_vertex:rp,displacementmap_pars_vertex:op,displacementmap_vertex:ap,emissivemap_fragment:lp,emissivemap_pars_fragment:cp,colorspace_fragment:hp,colorspace_pars_fragment:up,envmap_fragment:dp,envmap_common_pars_fragment:fp,envmap_pars_fragment:pp,envmap_pars_vertex:mp,envmap_physical_pars_fragment:Ap,envmap_vertex:gp,fog_vertex:xp,fog_pars_vertex:_p,fog_fragment:vp,fog_pars_fragment:yp,gradientmap_pars_fragment:Mp,lightmap_pars_fragment:Sp,lights_lambert_fragment:bp,lights_lambert_pars_fragment:wp,lights_pars_begin:Tp,lights_toon_fragment:Ep,lights_toon_pars_fragment:Cp,lights_phong_fragment:Rp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Pp,lights_physical_pars_fragment:Lp,lights_fragment_begin:Dp,lights_fragment_maps:Np,lights_fragment_end:Up,lightprobes_pars_fragment:Fp,logdepthbuf_fragment:Op,logdepthbuf_pars_fragment:Bp,logdepthbuf_pars_vertex:zp,logdepthbuf_vertex:kp,map_fragment:Vp,map_pars_fragment:Gp,map_particle_fragment:Hp,map_particle_pars_fragment:Wp,metalnessmap_fragment:Xp,metalnessmap_pars_fragment:qp,morphinstance_vertex:Yp,morphcolor_vertex:Zp,morphnormal_vertex:Jp,morphtarget_pars_vertex:Kp,morphtarget_vertex:$p,normal_fragment_begin:Qp,normal_fragment_maps:jp,normal_pars_fragment:em,normal_pars_vertex:tm,normal_vertex:nm,normalmap_pars_fragment:im,clearcoat_normal_fragment_begin:sm,clearcoat_normal_fragment_maps:rm,clearcoat_pars_fragment:om,iridescence_pars_fragment:am,opaque_fragment:lm,packing:cm,premultiplied_alpha_fragment:hm,project_vertex:um,dithering_fragment:dm,dithering_pars_fragment:fm,roughnessmap_fragment:pm,roughnessmap_pars_fragment:mm,shadowmap_pars_fragment:gm,shadowmap_pars_vertex:xm,shadowmap_vertex:_m,shadowmask_pars_fragment:vm,skinbase_vertex:ym,skinning_pars_vertex:Mm,skinning_vertex:Sm,skinnormal_vertex:bm,specularmap_fragment:wm,specularmap_pars_fragment:Tm,tonemapping_fragment:Am,tonemapping_pars_fragment:Em,transmission_fragment:Cm,transmission_pars_fragment:Rm,uv_pars_fragment:Im,uv_pars_vertex:Pm,uv_vertex:Lm,worldpos_vertex:Dm,background_vert:Nm,background_frag:Um,backgroundCube_vert:Fm,backgroundCube_frag:Om,cube_vert:Bm,cube_frag:zm,depth_vert:km,depth_frag:Vm,distance_vert:Gm,distance_frag:Hm,equirect_vert:Wm,equirect_frag:Xm,linedashed_vert:qm,linedashed_frag:Ym,meshbasic_vert:Zm,meshbasic_frag:Jm,meshlambert_vert:Km,meshlambert_frag:$m,meshmatcap_vert:Qm,meshmatcap_frag:jm,meshnormal_vert:e0,meshnormal_frag:t0,meshphong_vert:n0,meshphong_frag:i0,meshphysical_vert:s0,meshphysical_frag:r0,meshtoon_vert:o0,meshtoon_frag:a0,points_vert:l0,points_frag:c0,shadow_vert:h0,shadow_frag:u0,sprite_vert:d0,sprite_frag:f0},Ne={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Xn={basic:{uniforms:Kt([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Kt([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Kt([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Kt([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Kt([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Kt([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Kt([Ne.points,Ne.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Kt([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Kt([Ne.common,Ne.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Kt([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Kt([Ne.sprite,Ne.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Kt([Ne.common,Ne.displacementmap,{referencePosition:{value:new re},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Kt([Ne.lights,Ne.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Xn.physical={uniforms:Kt([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var ma={r:0,b:0,g:0},p0=new ft,pu=new $e;pu.set(-1,0,0,0,1,0,0,0,1);function m0(i,e,t,n,s,r){let o=new Ze(0),a=s===!0?0:1,c,l,h=null,f=0,u=null;function m(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let b=_.backgroundBlurriness>0;S=e.get(S,b)}return S}function g(_){let S=!1,b=m(_);b===null?p(o,a):b&&b.isColor&&(p(b,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,S){let b=m(S);b&&b.isCubeTexture?(l===void 0&&(l=new Et(new Ti(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:Yi(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(p0.makeRotationFromEuler(S.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pu),l.material.toneMapped=ut.getTransfer(b.colorSpace)!==xt,(h!==b||f!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Et(new Un(2,2),new Ct({name:"BackgroundMaterial",uniforms:Yi(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ut.getTransfer(b.colorSpace)!==xt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,S){_.getRGB(ma,Bl(i)),t.buffers.color.setClear(ma.r,ma.g,ma.b,S,r)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,S=1){o.set(_),a=S,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:g,addToRenderList:v,dispose:d}}function g0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(N,Y,K,L,B){let X=!1,$=f(N,L,K,Y);r!==$&&(r=$,l(r.object)),X=m(N,L,K,B),X&&g(N,L,K,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,b(N,Y,K,L),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,Y,K,L){let B=L.wireframe===!0,X=n[Y.id];X===void 0&&(X={},n[Y.id]=X);let $=N.isInstancedMesh===!0?N.id:0,pe=X[$];pe===void 0&&(pe={},X[$]=pe);let G=pe[K.id];G===void 0&&(G={},pe[K.id]=G);let F=G[B];return F===void 0&&(F=u(c()),G[B]=F),F}function u(N){let Y=[],K=[],L=[];for(let B=0;B<t;B++)Y[B]=0,K[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:K,attributeDivisors:L,object:N,attributes:{},index:null}}function m(N,Y,K,L){let B=r.attributes,X=Y.attributes,$=0,pe=K.getAttributes();for(let G in pe)if(pe[G].location>=0){let ee=B[G],fe=X[G];if(fe===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(fe=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(fe=N.instanceColor)),ee===void 0||ee.attribute!==fe||fe&&ee.data!==fe.data)return!0;$++}return r.attributesNum!==$||r.index!==L}function g(N,Y,K,L){let B={},X=Y.attributes,$=0,pe=K.getAttributes();for(let G in pe)if(pe[G].location>=0){let ee=X[G];ee===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(ee=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(ee=N.instanceColor));let fe={};fe.attribute=ee,ee&&ee.data&&(fe.data=ee.data),B[G]=fe,$++}r.attributes=B,r.attributesNum=$,r.index=L}function v(){let N=r.newAttributes;for(let Y=0,K=N.length;Y<K;Y++)N[Y]=0}function p(N){d(N,0)}function d(N,Y){let K=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;K[N]=1,L[N]===0&&(i.enableVertexAttribArray(N),L[N]=1),B[N]!==Y&&(i.vertexAttribDivisor(N,Y),B[N]=Y)}function _(){let N=r.newAttributes,Y=r.enabledAttributes;for(let K=0,L=Y.length;K<L;K++)Y[K]!==N[K]&&(i.disableVertexAttribArray(K),Y[K]=0)}function S(N,Y,K,L,B,X,$){$===!0?i.vertexAttribIPointer(N,Y,K,B,X):i.vertexAttribPointer(N,Y,K,L,B,X)}function b(N,Y,K,L){v();let B=L.attributes,X=K.getAttributes(),$=Y.defaultAttributeValues;for(let pe in X){let G=X[pe];if(G.location>=0){let F=B[pe];if(F===void 0&&(pe==="instanceMatrix"&&N.instanceMatrix&&(F=N.instanceMatrix),pe==="instanceColor"&&N.instanceColor&&(F=N.instanceColor)),F!==void 0){let ee=F.normalized,fe=F.itemSize,te=e.get(F);if(te===void 0)continue;let Z=te.buffer,me=te.type,Se=te.bytesPerElement,Ce=me===i.INT||me===i.UNSIGNED_INT||F.gpuType===Lo;if(F.isInterleavedBufferAttribute){let be=F.data,Be=be.isInterleavedBuffer===!0?be.stride:be.itemSize,nt=F.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let ke=0;ke<G.locationSize;ke++)d(G.location+ke,be.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let ke=0;ke<G.locationSize;ke++)p(G.location+ke);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ke=0;ke<G.locationSize;ke++)S(G.location+ke,fe/G.locationSize,me,ee,Be*Se,(nt+fe/G.locationSize*ke)*Se,Ce)}else{if(F.isInstancedBufferAttribute){for(let be=0;be<G.locationSize;be++)d(G.location+be,F.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let be=0;be<G.locationSize;be++)p(G.location+be);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let be=0;be<G.locationSize;be++)S(G.location+be,fe/G.locationSize,me,ee,fe*Se,fe/G.locationSize*be*Se,Ce)}}else if($!==void 0){let ee=$[pe];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(G.location,ee);break;case 3:i.vertexAttrib3fv(G.location,ee);break;case 4:i.vertexAttrib4fv(G.location,ee);break;default:i.vertexAttrib1fv(G.location,ee)}}}}_()}function A(){U();for(let N in n){let Y=n[N];for(let K in Y){let L=Y[K];for(let B in L){let X=L[B];for(let $ in X)h(X[$].object),delete X[$];delete L[B]}}delete n[N]}}function T(N){if(n[N.id]===void 0)return;let Y=n[N.id];for(let K in Y){let L=Y[K];for(let B in L){let X=L[B];for(let $ in X)h(X[$].object),delete X[$];delete L[B]}}delete n[N.id]}function x(N){for(let Y in n){let K=n[Y];for(let L in K){let B=K[L];if(B[N.id]===void 0)continue;let X=B[N.id];for(let $ in X)h(X[$].object),delete X[$];delete B[N.id]}}}function w(N){for(let Y in n){let K=n[Y],L=N.isInstancedMesh===!0?N.id:0,B=K[L];if(B!==void 0){for(let X in B){let $=B[X];for(let pe in $)h($[pe].object),delete $[pe];delete B[X]}delete K[L],Object.keys(K).length===0&&delete n[Y]}}}function U(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function x0(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let m=0;m<h;m++)u+=l[m];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function _0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==gn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==jt&&x!==on&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Je("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:b,maxSamples:A,samples:T}}function v0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Pn,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,m){let g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let _=r?0:n,S=_*4,b=d.clippingState||null;c.value=b,b=h(g,u,S,m);for(let A=0;A!==S;++A)b[A]=t[A];d.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,m,g){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let d=m+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<d)&&(p=new Float32Array(d));for(let S=0,b=m;S!==v;++S,b+=4)o.copy(f[S]).applyMatrix4(_,a),o.normal.toArray(p,b),p[b+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var mr=class extends Nt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new js(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ti(5,5,5),r=new Ct({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Vi});r.uniforms.tEquirect.value=t;let o=new Et(s,r),a=t.minFilter;return t.minFilter===pn&&(t.minFilter=Dt),new gs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},qh=256,y0=3,M0=20,mu=256,gu=16,S0=3,b0=new re,w0=new Ze,xa=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gs(1,10,null),this._boxMesh=new Et(new Ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=b0}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,m=c.autoClearDepth,g=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(w0));let p=new gs(n,s,h);return p.position.copy(a),p.update(c,e),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=m,c.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qh,Fl(e))}_fromTexture(e,t){e.mapping===Wi||e.mapping===_s?this._setSize(e.image.length===0?qh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Yh(e,!1,!1),n=Math.log2(e)-y0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Wi||e.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=T0(),this._integrationMaterial=A0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/gu);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-S0)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(mu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=E0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Yh(i,e,t){return new mr(i,{minFilter:pn,generateMipmaps:e,type:mn,colorSpace:Ws,depthBuffer:t})}function gr(i,e,t){return new Ct({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:Gt,blending:Vi,depthTest:!1,depthWrite:!1})}function T0(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function A0(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gu}},`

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
	`)}function E0(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M0}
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
	`)}function Zh(){return gr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jh(){return gr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function C0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?o(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Ro||m===Io)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new mr(g.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",l),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,g=m===Ro||m===Io,v=m===Wi||m===_s;if(g||v){let p=t.get(u),d=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new xa(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return g&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new xa(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,m){return m===Ro?u.mapping=Wi:m===Io&&(u.mapping=_s),u}function c(u){let m=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&m++;return m===g}function l(u){let m=u.target;m.removeEventListener("dispose",l);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function R0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ks("WebGLRenderer: "+n+" extension not supported."),s}}}function I0(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function f(g){let v=g.index,p=g.attributes.position,d=0;if(p===void 0)return;let _=v!==null?v.array.length:p.array.length/3-1,S=p.count>=65535?Qs:$s,b=new S(Math.ceil(_/3)*6,1),A=b.array;if(v!==null){let x=v.array;d=v.version;for(let w=0,U=0;w<_;w+=3){let R=x[w+0],N=x[w+1],Y=x[w+2];A[U++]=R,A[U++]=N,A[U++]=N,A[U++]=Y,A[U++]=Y,A[U++]=R}}else{d=p.version;for(let x=0,w=0;x<_;x+=3){let U=x+0,R=x+1,N=x+2;A[w++]=U,A[w++]=R,A[w++]=R,A[w++]=N,A[w++]=N,A[w++]=U}}b.version=d;let T=r.get(g);T&&e.remove(T),r.set(g,b)}function u(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&f(g)}else f(g);return r.get(g)}function m(){for(let g in s){let v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:u,dispose:m}}function P0(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function l(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*o,m),t.update(u,n,m))}function h(f,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let v=0;for(let p=0;p<m;p++)v+=u[p];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function L0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function D0(i,e,t){let n=new WeakMap,s=new wt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let U=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;m===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let b=a.attributes.position.count*S,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let T=new Float32Array(b*A*4*f),x=new Zs(T,b,A,f);x.type=on,x.needsUpdate=!0;let w=S*4;for(let R=0;R<f;R++){let N=p[R],Y=d[R],K=_[R],L=b*A*4*R;for(let B=0;B<N.count;B++){let X=B*w;m===!0&&(s.fromBufferAttribute(N,B),T[L+X+0]=s.x,T[L+X+1]=s.y,T[L+X+2]=s.z,T[L+X+3]=0),g===!0&&(s.fromBufferAttribute(Y,B),T[L+X+4]=s.x,T[L+X+5]=s.y,T[L+X+6]=s.z,T[L+X+7]=0),v===!0&&(s.fromBufferAttribute(K,B),T[L+X+8]=s.x,T[L+X+9]=s.y,T[L+X+10]=s.z,T[L+X+11]=K.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new lt(b,A)},n.set(a,u),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function N0(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var U0={[ml]:"LINEAR_TONE_MAPPING",[gl]:"REINHARD_TONE_MAPPING",[xl]:"CINEON_TONE_MAPPING",[_l]:"ACES_FILMIC_TONE_MAPPING",[yl]:"AGX_TONE_MAPPING",[Ml]:"NEUTRAL_TONE_MAPPING",[vl]:"CUSTOM_TONE_MAPPING"};function F0(i,e,t,n,s,r){let o=new Nt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new un;h.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new At([0,2,0,0,2,0],2));let f=new mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Et(h,f),m=new ms(-1,1,1,-1,0,1),g=null,v=null,p=!1,d,_=null,S=[],b=!1;this.setSize=function(A,T){o.setSize(A,T),a!==null&&a.setSize(A,T),c!==null&&c.setSize(A,T);for(let x=0;x<S.length;x++){let w=S[x];w.setSize&&w.setSize(A,T)}},this.setEffects=function(A){S=A,b=S.length>0&&S[0].isRenderPass===!0;let T=o.width,x=o.height;S.length>0&&a===null&&(a=new Nt(T,x,{type:mn,depthBuffer:!1,stencilBuffer:!1}),c=new Nt(T,x,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&S.some(U=>U.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new dn(T,x),r===!0&&(l.format=ci,l.type=Xi)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let U=0;U<S.length;U++){let R=S[U];R.setSize&&R.setSize(T,x),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(A,T){if(p||A.toneMapping===Gn&&S.length===0)return!1;if(_=T,T!==null){let x=T.width,w=T.height;(o.width!==x||o.height!==w)&&this.setSize(x,w)}return b===!1&&A.setRenderTarget(o),d=A.toneMapping,A.toneMapping=Gn,!0},this.hasRenderPass=function(){return b},this.end=function(A,T){A.toneMapping=d,p=!0;let x=o,w=a;for(let U=0;U<S.length;U++){let R=S[U];R.enabled!==!1&&(R.render(A,w,x,T),R.needsSwap!==!1&&(x=w,w=w===a?c:a))}if(g!==A.outputColorSpace||v!==A.toneMapping){g=A.outputColorSpace,v=A.toneMapping,f.defines={},ut.getTransfer(g)===xt&&(f.defines.SRGB_TRANSFER="");let U=U0[v];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(_),A.render(u,m),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var xu=new sn,_u=new dn(1,1),vu=new er(1),yu=new Zs,Mu=new uo,Su=new js,Kh=[],$h=[],Qh=new Float32Array(16),jh=new Float32Array(9),eu=new Float32Array(4);function Ss(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kh[s];if(r===void 0&&(r=new Float32Array(s),Kh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function va(i,e){let t=$h[e];t===void 0&&(t=new Int32Array(e),$h[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function O0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function B0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function k0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function V0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;eu.set(n),i.uniformMatrix2fv(this.addr,!1,eu),Ft(t,n)}}function G0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;jh.set(n),i.uniformMatrix3fv(this.addr,!1,jh),Ft(t,n)}}function H0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Qh.set(n),i.uniformMatrix4fv(this.addr,!1,Qh),Ft(t,n)}}function W0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function X0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function Z0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function K0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function $0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function ya(i){return i.version===0&&(i.compareFunction=Ll,i.needsUpdate=!0),i}function Q0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ya(_u):r=xu,t.setTexture2D(e||r,s)}function j0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mu,s)}function eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ya(vu):r=Su,t.setTextureCube(e||r,s)}function tg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yu,s)}function ng(i){switch(i){case 5126:return O0;case 35664:return B0;case 35665:return z0;case 35666:return k0;case 35674:return V0;case 35675:return G0;case 35676:return H0;case 5124:case 35670:return W0;case 35667:case 35671:return X0;case 35668:case 35672:return q0;case 35669:case 35673:return Y0;case 5125:return Z0;case 36294:return J0;case 36295:return K0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return tg}}function ig(i,e){i.uniform1fv(this.addr,e)}function sg(i,e){let t=Ss(e,this.size,2);i.uniform2fv(this.addr,t)}function rg(i,e){let t=Ss(e,this.size,3);i.uniform3fv(this.addr,t)}function og(i,e){let t=Ss(e,this.size,4);i.uniform4fv(this.addr,t)}function ag(i,e){let t=Ss(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function lg(i,e){let t=Ss(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function cg(i,e){let t=Ss(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function hg(i,e){i.uniform1iv(this.addr,e)}function ug(i,e){i.uniform2iv(this.addr,e)}function dg(i,e){i.uniform3iv(this.addr,e)}function fg(i,e){i.uniform4iv(this.addr,e)}function pg(i,e){i.uniform1uiv(this.addr,e)}function mg(i,e){i.uniform2uiv(this.addr,e)}function gg(i,e){i.uniform3uiv(this.addr,e)}function xg(i,e){i.uniform4uiv(this.addr,e)}function _g(i,e,t){let n=this.cache,s=e.length,r=va(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ya(_u):o=xu;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function vg(i,e,t){let n=this.cache,s=e.length,r=va(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Mu,r[o])}function yg(i,e,t){let n=this.cache,s=e.length,r=va(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ya(vu):o=Su;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Mg(i,e,t){let n=this.cache,s=e.length,r=va(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||yu,r[o])}function Sg(i){switch(i){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return og;case 35674:return ag;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return Mg}}var Wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ng(t.type)}},Xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sg(t.type)}},ql=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Gl=/(\w+)(\])?(\[|\.)?/g;function tu(i,e){i.seq.push(e),i.map[e.id]=e}function bg(i,e,t){let n=i.name,s=n.length;for(Gl.lastIndex=0;;){let r=Gl.exec(n),o=Gl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){tu(t,l===void 0?new Wl(a,i,e):new Xl(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new ql(a),tu(t,f)),t=f}}}var Ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);bg(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function nu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var wg=37297,Tg=0;function Ag(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var iu=new $e;function Eg(i){ut._getMatrix(iu,ut.workingColorSpace,i);let e=`mat3( ${iu.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Xs:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function su(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ag(i.getShaderSource(e),a)}else return r}function Cg(i,e){let t=Eg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Rg={[ml]:"Linear",[gl]:"Reinhard",[xl]:"Cineon",[_l]:"ACESFilmic",[yl]:"AgX",[Ml]:"Neutral",[vl]:"Custom"};function Ig(i,e){let t=Rg[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ga=new re;function Pg(){ut.getLuminanceCoefficients(ga);let i=ga.x.toFixed(4),e=ga.y.toFixed(4),t=ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function Dg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ng(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function pr(i){return i!==""}function ru(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ou(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(i){return i.replace(Ug,Fg)}function Fg(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yl(t)}var Og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function au(i){return i.replace(Og,Bg)}function Bg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var zg={[rr]:"SHADOWMAP_TYPE_PCF",[xs]:"SHADOWMAP_TYPE_VSM"};function kg(i){return zg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vg={[_s]:"ENVMAP_MODE_REFRACTION"};function Gg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Vg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hg={[pl]:"ENVMAP_BLENDING_MULTIPLY",[wh]:"ENVMAP_BLENDING_MIX",[Th]:"ENVMAP_BLENDING_ADD"};function Wg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hg[i.combine]||"ENVMAP_BLENDING_NONE"}function Xg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=kg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Gg(t),f=Wg(t),u=Lg(t),m=Dg(r),g=s.createProgram(),v,p,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(pr).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(pr).join(`
`),p.length>0&&(p+=`
`)):(v=[lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),p=[lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?ot.tonemapping_pars_fragment:"",t.toneMapping!==Gn?Ig("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Cg("linearToOutputTexel",t.outputColorSpace),Pg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pr).join(`
`)),o=Yl(o),o=ru(o,t),o=ou(o,t),a=Yl(a),a=ru(a,t),a=ou(a,t),o=au(o),a=au(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=d+v+o,S=d+p+a,b=nu(s,s.VERTEX_SHADER,_),A=nu(s,s.FRAGMENT_SHADER,S);s.attachShader(g,b),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",Y=s.getShaderInfoLog(b)||"",K=s.getShaderInfoLog(A)||"",L=N.trim(),B=Y.trim(),X=K.trim(),$=!0,pe=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,A);else{let G=su(s,b,"vertex"),F=su(s,A,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+G+`
`+F)}else L!==""?Je("WebGLProgram: Program Info Log:",L):(B===""||X==="")&&(pe=!1);pe&&(R.diagnostics={runnable:$,programLog:L,vertexShader:{log:B,prefix:v},fragmentShader:{log:X,prefix:p}})}s.deleteShader(b),s.deleteShader(A),x=new Ms(s,g),w=Ng(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,wg)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=A,this}var qg=0,Zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jl(e),t.set(e,n)),n}},Jl=class{constructor(e){this.id=qg++,this.code=e,this.usedTimes=0}};function Yg(i){return i===Hn||i===ur||i===dr}function Zg(i,e,t,n,s,r){let o=new Js,a=new Zl,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,w,U,R,N,Y){let K=R.fog,L=N.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,$=e.get(x.envMap||B,X),pe=u[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Je("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let F=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ee=F!==void 0?F.length:0,fe=0;L.morphAttributes.position!==void 0&&(fe=1),L.morphAttributes.normal!==void 0&&(fe=2),L.morphAttributes.color!==void 0&&(fe=3);let te,Z,me,Se;if(pe){let De=Xn[pe];te=De.vertexShader,Z=De.fragmentShader}else{te=x.vertexShader,Z=x.fragmentShader;let De=a.getVertexShaderStage(x),_t=a.getFragmentShaderStage(x);a.update(x,De,_t),me=De.id,Se=_t.id}let Ce=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Be=N.isInstancedMesh===!0,nt=N.isBatchedMesh===!0,ke=!!x.map,rt=!!x.matcap,se=!!$,ve=se&&$.isPMREMTexture===!0,ye=!!x.aoMap,ge=!!x.lightMap,we=!!x.bumpMap&&x.wireframe===!1,_e=!!x.normalMap,qe=!!x.displacementMap,Ee=!!x.emissiveMap,Ye=!!x.metalnessMap,xe=!!x.roughnessMap,Pe=x.anisotropy>0,z=x.clearcoat>0,tt=x.diffuseRoughness>0,Fe=x.dispersion>0,ze=x.retroreflectivity>0,Te=x.iridescence>0,D=x.sheen>0,le=x.transmission>0,de=Pe&&!!x.anisotropyMap,y=z&&!!x.clearcoatMap,M=z&&!!x.clearcoatNormalMap,C=z&&!!x.clearcoatRoughnessMap,V=tt&&!!x.diffuseRoughnessMap,I=Te&&!!x.iridescenceMap,O=Te&&!!x.iridescenceThicknessMap,J=D&&!!x.sheenColorMap,k=D&&!!x.sheenRoughnessMap,H=!!x.specularMap,ce=!!x.specularColorMap,P=!!x.specularIntensityMap,Q=le&&!!x.transmissionMap,q=le&&!!x.thicknessMap,he=!!x.gradientMap,ne=!!x.alphaMap,j=x.alphaTest>0,Ae=!!x.alphaHash,Le=!!x.extensions,Me=Gn;x.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(Me=i.toneMapping);let Oe=ve?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,it={shaderID:pe,shaderType:x.type,shaderName:x.name,vertexShader:te,fragmentShader:Z,defines:x.defines,customVertexShaderID:me,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:nt,batchingColor:nt&&N._colorsTexture!==null,instancing:Be,instancingColor:Be&&N.instanceColor!==null,instancingMorph:Be&&N.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ke,matcap:rt,envMap:se,envMapMode:se&&$.mapping,envMapPMREM:ve,envMapMaxLod:ve?Oe.length-1:null,envMapSize:ve?Oe[0].width:null,aoMap:ye,lightMap:ge,bumpMap:we,normalMap:_e,displacementMap:qe,emissiveMap:Ee,normalMapObjectSpace:_e&&x.normalMapType===Ch,normalMapTangentSpace:_e&&x.normalMapType===Rl,packedNormalMap:_e&&x.normalMapType===Rl&&Yg(x.normalMap.format),metalnessMap:Ye,roughnessMap:xe,anisotropy:Pe,anisotropyMap:de,clearcoat:z,clearcoatMap:y,clearcoatNormalMap:M,clearcoatRoughnessMap:C,diffuseRoughness:tt,diffuseRoughnessMap:V,dispersion:Fe,retroreflection:ze,iridescence:Te,iridescenceMap:I,iridescenceThicknessMap:O,sheen:D,sheenColorMap:J,sheenRoughnessMap:k,specularMap:H,specularColorMap:ce,specularIntensityMap:P,transmission:le,transmissionMap:Q,thicknessMap:q,gradientMap:he,opaque:x.transparent===!1&&x.blending===Ii&&x.alphaToCoverage===!1,alphaMap:ne,alphaTest:j,alphaHash:Ae,combine:x.combine,mapUv:ke&&m(x.map.channel),aoMapUv:ye&&m(x.aoMap.channel),lightMapUv:ge&&m(x.lightMap.channel),bumpMapUv:we&&m(x.bumpMap.channel),normalMapUv:_e&&m(x.normalMap.channel),displacementMapUv:qe&&m(x.displacementMap.channel),emissiveMapUv:Ee&&m(x.emissiveMap.channel),metalnessMapUv:Ye&&m(x.metalnessMap.channel),roughnessMapUv:xe&&m(x.roughnessMap.channel),anisotropyMapUv:de&&m(x.anisotropyMap.channel),clearcoatMapUv:y&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:C&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:V&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:I&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:O&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:J&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:k&&m(x.sheenRoughnessMap.channel),specularMapUv:H&&m(x.specularMap.channel),specularColorMapUv:ce&&m(x.specularColorMap.channel),specularIntensityMapUv:P&&m(x.specularIntensityMap.channel),transmissionMapUv:Q&&m(x.transmissionMap.channel),thicknessMapUv:q&&m(x.thicknessMap.channel),alphaMapUv:ne&&m(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(_e||Pe),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(ke||ne),fog:!!K,useFog:x.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&_e===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:be,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:fe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:Y.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:ke&&x.map.isVideoTexture===!0&&ut.getTransfer(x.map.colorSpace)===xt,decodeVideoTextureEmissive:Ee&&x.emissiveMap.isVideoTexture===!0&&ut.getTransfer(x.emissiveMap.colorSpace)===xt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Jt,flipSided:x.side===Gt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Le&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&x.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let U in x.defines)w.push(U),w.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(p(w,x),d(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function d(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let w=u[x.type],U;if(w){let R=Xn[w];U=Hh.clone(R.uniforms)}else U=x.uniforms;return U}function S(x,w){let U=h.get(w);return U!==void 0?++U.usedTimes:(U=new Xg(i,w,x,s),l.push(U),h.set(w,U)),U}function b(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:S,releaseProgram:b,releaseShaderCache:A,programs:l,dispose:T}}function Jg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Kg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function cu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function a(u,m,g,v,p,d){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:m,material:g,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:d},i[e]=_):(_.id=u.id,_.object=u,_.geometry=m,_.material=g,_.materialVariant=o(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=p,_.group=d),e++,_}function c(u,m,g,v,p,d,_){_.reversedDepth===!0&&(p=-p);let S=a(u,m,g,v,p,d);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function l(u,m,g,v,p,d){let _=a(u,m,g,v,p,d);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,m){t.length>1&&t.sort(u||Kg),n.length>1&&n.sort(m||cu),s.length>1&&s.sort(m||cu)}function f(){for(let u=e,m=i.length;u<m;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function $g(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new hu,i.set(n,[o])):s>=r.length?(o=new hu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Qg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new re,color:new Ze};break;case"SpotLight":t={position:new re,direction:new re,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new re,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new re,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new re,halfWidth:new re,halfHeight:new re};break}return i[e.id]=t,t}}}function jg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ex=0;function tx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function nx(i){let e=new Qg,t=jg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new re);let s=new re,r=new ft,o=new ft;function a(l){let h=0,f=0,u=0;for(let Y=0;Y<9;Y++)n.probe[Y].set(0,0,0);let m=0,g=0,v=0,p=0,d=0,_=0,S=0,b=0,A=0,T=0,x=0,w=0,U=0,R=0;l.sort(tx);for(let Y=0,K=l.length;Y<K;Y++){let L=l[Y],B=L.color,X=L.intensity,$=L.distance,pe=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Hn?pe=L.shadow.map.texture:pe=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*X,f+=B.g*X,u+=B.b*X;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],X);R++}else if(L.isSunLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let F=L.shadow,ee=t.get(L);ee.shadowIntensity=F.intensity,ee.shadowBias=F.bias,ee.shadowNormalBias=F.normalBias,ee.shadowRadius=F.radius,ee.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=pe;let fe=F.getViewportCount();for(let te=0;te<fe;te++)n.sunShadowMatrix[v+te]=F.getMatrix(te),n.sunShadowCascade[v+te]=F._cascadeData[te];v+=fe,g++}n.sun[m]=G,m++}else if(L.isDirectionalLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let F=L.shadow,ee=t.get(L);ee.shadowIntensity=F.intensity,ee.shadowBias=F.bias,ee.shadowNormalBias=F.normalBias,ee.shadowRadius=F.radius,ee.shadowMapSize=F.mapSize,n.directionalShadow[p]=ee,n.directionalShadowMap[p]=pe,n.directionalShadowMatrix[p]=L.shadow.matrix,A++}n.directional[p]=G,p++}else if(L.isSpotLight){let G=e.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(B).multiplyScalar(X),G.distance=$,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[_]=G;let F=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,F.updateMatrices(L),L.castShadow&&U++),n.spotLightMatrix[_]=F.matrix,L.castShadow){let ee=t.get(L);ee.shadowIntensity=F.intensity,ee.shadowBias=F.bias,ee.shadowNormalBias=F.normalBias,ee.shadowRadius=F.radius,ee.shadowMapSize=F.mapSize,n.spotShadow[_]=ee,n.spotShadowMap[_]=pe,x++}_++}else if(L.isRectAreaLight){let G=e.get(L);G.color.copy(B).multiplyScalar(X),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=G,S++}else if(L.isPointLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){let F=L.shadow,ee=t.get(L);ee.shadowIntensity=F.intensity,ee.shadowBias=F.bias,ee.shadowNormalBias=F.normalBias,ee.shadowRadius=F.radius,ee.shadowMapSize=F.mapSize,ee.shadowCameraNear=F.camera.near,ee.shadowCameraFar=F.camera.far,n.pointShadow[d]=ee,n.pointShadowMap[d]=pe,n.pointShadowMatrix[d]=L.shadow.matrix,T++}n.point[d]=G,d++}else if(L.isHemisphereLight){let G=e.get(L);G.skyColor.copy(L.color).multiplyScalar(X),G.groundColor.copy(L.groundColor).multiplyScalar(X),n.hemi[b]=G,b++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let N=n.hash;(N.sunLength!==m||N.directionalLength!==p||N.pointLength!==d||N.spotLength!==_||N.rectAreaLength!==S||N.hemiLength!==b||N.numSunShadows!==g||N.numDirectionalShadows!==A||N.numPointShadows!==T||N.numSpotShadows!==x||N.numSpotMaps!==w||N.numLightProbes!==R)&&(n.sun.length=m,n.directional.length=p,n.spot.length=_,n.rectArea.length=S,n.point.length=d,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-U,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=R,N.sunLength=m,N.directionalLength=p,N.pointLength=d,N.spotLength=_,N.rectAreaLength=S,N.hemiLength=b,N.numSunShadows=g,N.numDirectionalShadows=A,N.numPointShadows=T,N.numSpotShadows=x,N.numSpotMaps=w,N.numLightProbes=R,n.version=ex++)}function c(l,h){let f=0,u=0,m=0,g=0,v=0,p=0,d=h.matrixWorldInverse;for(let _=0,S=l.length;_<S;_++){let b=l[_];if(b.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(d),f++}else if(b.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),u++}else if(b.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),g++}else if(b.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(d),o.identity(),r.copy(b.matrixWorld),r.premultiply(d),o.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let A=n.point[m];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(d),m++}else if(b.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(d),p++}}}return{setup:a,setupView:c,state:n}}function uu(i){let e=new nx(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function c(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function ix(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new uu(i),e.set(s,[a])):r>=o.length?(a=new uu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var sx=`void main() {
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
}`,ox=[new re(1,0,0),new re(-1,0,0),new re(0,1,0),new re(0,-1,0),new re(0,0,1),new re(0,0,-1)],ax=[new re(0,-1,0),new re(0,-1,0),new re(0,0,1),new re(0,0,-1),new re(0,-1,0),new re(0,-1,0)],du=new ft,fr=new re,Hl=new re;function lx(i,e,t){let n=new oi,s=new lt,r=new lt,o=new wt,a=new go,c=new xo,l={},h=t.maxTextureSize,f={[Ri]:Gt,[Gt]:Ri,[Jt]:Jt},u=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:sx,fragmentShader:rx}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new un;g.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Et(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let d=this.type;this.render=function(T,x,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===rh&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);let U=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Vi),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let K=d!==this.type;K&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=T.length;L<B;L++){let X=T[L],$=X.shadow;if($===void 0){Je("WebGLShadowMap:",X,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let pe=$.getFrameExtents();s.multiply(pe),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pe.x),s.x=r.x*pe.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pe.y),s.y=r.y*pe.y,$.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=G,$.map===null||K===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===xs){if(X.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Nt(s.x,s.y,{format:Hn,type:mn,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),$.map.texture.name=X.name+".shadowMap",$.map.depthTexture=new dn(s.x,s.y,on),$.map.depthTexture.name=X.name+".shadowMapDepth",$.map.depthTexture.format=si,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Rt,$.map.depthTexture.magFilter=Rt}else X.isPointLight?($.map=new mr(s.x),$.map.depthTexture=new er(s.x,en)):($.map=new Nt(s.x,s.y),$.map.depthTexture=new dn(s.x,s.y,en)),$.map.depthTexture.name=X.name+".shadowMap",$.map.depthTexture.format=si,this.type===rr?($.map.depthTexture.compareFunction=G?Pl:Il,$.map.depthTexture.minFilter=Dt,$.map.depthTexture.magFilter=Dt):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Rt,$.map.depthTexture.magFilter=Rt);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let F=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();X.isPointLight!==!0&&$.updateMatrices(X,w);let ee=($.camera.layers.mask&4294967294)!==0?$.camera.layers:w.layers;for(let fe=0;fe<F;fe++){let te=$.getCamera(fe);if(X.isPointLight){let Z=$.camera,me=$.matrix,Se=X.distance||Z.far;Se!==Z.far&&(Z.far=Se,Z.updateProjectionMatrix()),fr.setFromMatrixPosition(X.matrixWorld),Z.position.copy(fr),Hl.copy(Z.position),Hl.add(ox[fe]),Z.up.copy(ax[fe]),Z.lookAt(Hl),Z.updateMatrixWorld(),me.makeTranslation(-fr.x,-fr.y,-fr.z),du.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$._frustum.setFromProjectionMatrix(du,Z.coordinateSystem,Z.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,fe),i.clear();else{fe===0&&(i.setRenderTarget($.map),i.clear());let Z=$.getViewport(fe);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),Y.viewport(o)}n=$.getFrustum(fe),b(x,w,te,X,ee,this.type)}$.isPointLightShadow!==!0&&this.type===xs&&_($,w),$.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(U,R,N)};function _(T,x){let w=e.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new Nt(s.x,s.y,{format:Hn,type:mn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,w,u,v,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,w,m,v,null)}function S(T,x,w,U){let R=null,N=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)R=N;else if(R=w.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let Y=R.uuid,K=x.uuid,L=l[Y];L===void 0&&(L={},l[Y]=L);let B=L[K];B===void 0&&(B=R.clone(),L[K]=B,x.addEventListener("dispose",A)),R=B}if(R.visible=x.visible,R.wireframe=x.wireframe,U===xs?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let Y=i.properties.get(R);Y.light=w}return R}function b(T,x,w,U,R,N){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===xs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let L=e.update(T),B=T.material;if(Array.isArray(B)){let X=L.groups;for(let $=0,pe=X.length;$<pe;$++){let G=X[$],F=B[G.materialIndex];if(F&&F.visible){let ee=S(T,F,U,N);T.onBeforeShadow(i,T,x,w,L,ee,G),i.renderBufferDirect(w,null,L,ee,T,G),T.onAfterShadow(i,T,x,w,L,ee,G)}}}else if(B.visible){let X=S(T,B,U,N);T.onBeforeShadow(i,T,x,w,L,X,null),i.renderBufferDirect(w,null,L,X,T,null),T.onAfterShadow(i,T,x,w,L,X,null)}}let K=T.children;for(let L=0,B=K.length;L<B;L++)b(K[L],x,w,U,R,N)}function A(T){T.target.removeEventListener("dispose",A);for(let w in l){let U=l[w],R=T.target.uuid;R in U&&(U[R].dispose(),delete U[R])}}}function cx(i,e){function t(){let P=!1,Q=new wt,q=null,he=new wt(0,0,0,0);return{setMask:function(ne){q!==ne&&!P&&(i.colorMask(ne,ne,ne,ne),q=ne)},setLocked:function(ne){P=ne},setClear:function(ne,j,Ae,Le,Me){Me===!0&&(ne*=Le,j*=Le,Ae*=Le),Q.set(ne,j,Ae,Le),he.equals(Q)===!1&&(i.clearColor(ne,j,Ae,Le),he.copy(Q))},reset:function(){P=!1,q=null,he.set(-1,0,0,0)}}}function n(){let P=!1,Q=!1,q=null,he=null,ne=null;return{setReversed:function(j){if(Q!==j){let Ae=e.get("EXT_clip_control");j?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),Q=j;let Le=ne;ne=null,this.setClear(Le)}},getReversed:function(){return Q},setTest:function(j){j?be(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(j){q!==j&&!P&&(i.depthMask(j),q=j)},setFunc:function(j){if(Q&&(j=zh[j]),he!==j){switch(j){case eo:i.depthFunc(i.NEVER);break;case to:i.depthFunc(i.ALWAYS);break;case no:i.depthFunc(i.LESS);break;case cs:i.depthFunc(i.LEQUAL);break;case io:i.depthFunc(i.EQUAL);break;case so:i.depthFunc(i.GEQUAL);break;case ro:i.depthFunc(i.GREATER);break;case oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=j}},setLocked:function(j){P=j},setClear:function(j){ne!==j&&(ne=j,Q&&(j=1-j),i.clearDepth(j))},reset:function(){P=!1,q=null,he=null,ne=null,Q=!1}}}function s(){let P=!1,Q=null,q=null,he=null,ne=null,j=null,Ae=null,Le=null,Me=null;return{setTest:function(Oe){P||(Oe?be(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(Oe){Q!==Oe&&!P&&(i.stencilMask(Oe),Q=Oe)},setFunc:function(Oe,it,De){(q!==Oe||he!==it||ne!==De)&&(i.stencilFunc(Oe,it,De),q=Oe,he=it,ne=De)},setOp:function(Oe,it,De){(j!==Oe||Ae!==it||Le!==De)&&(i.stencilOp(Oe,it,De),j=Oe,Ae=it,Le=De)},setLocked:function(Oe){P=Oe},setClear:function(Oe){Me!==Oe&&(i.clearStencil(Oe),Me=Oe)},reset:function(){P=!1,Q=null,q=null,he=null,ne=null,j=null,Ae=null,Le=null,Me=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},f={},u={},m=new WeakMap,g=[],v=null,p=!1,d=null,_=null,S=null,b=null,A=null,T=null,x=null,w=new Ze(0,0,0),U=0,R=!1,N=null,Y=null,K=null,L=null,B=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,pe=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(G)[1]),$=pe>=1):G.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),$=pe>=2);let F=null,ee={},fe=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),Z=new wt().fromArray(fe),me=new wt().fromArray(te);function Se(P,Q,q,he){let ne=new Uint8Array(4),j=i.createTexture();i.bindTexture(P,j),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<q;Ae++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(Q+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return j}let Ce={};Ce[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),be(i.DEPTH_TEST),o.setFunc(cs),we(!1),_e(cl),be(i.CULL_FACE),ye(Vi);function be(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Be(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function nt(P,Q){return u[P]!==Q?(i.bindFramebuffer(P,Q),u[P]=Q,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Q),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function ke(P,Q){let q=g,he=!1;if(P){q=m.get(Q),q===void 0&&(q=[],m.set(Q,q));let ne=P.textures;if(q.length!==ne.length||q[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Ae=ne.length;j<Ae;j++)q[j]=i.COLOR_ATTACHMENT0+j;q.length=ne.length,he=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,he=!0);he&&i.drawBuffers(q)}function rt(P){return v!==P?(i.useProgram(P),v=P,!0):!1}let se={[Hi]:i.FUNC_ADD,[ah]:i.FUNC_SUBTRACT,[lh]:i.FUNC_REVERSE_SUBTRACT};se[ch]=i.MIN,se[hh]=i.MAX;let ve={[uh]:i.ZERO,[dh]:i.ONE,[fh]:i.SRC_COLOR,[dl]:i.SRC_ALPHA,[vh]:i.SRC_ALPHA_SATURATE,[xh]:i.DST_COLOR,[mh]:i.DST_ALPHA,[ph]:i.ONE_MINUS_SRC_COLOR,[fl]:i.ONE_MINUS_SRC_ALPHA,[_h]:i.ONE_MINUS_DST_COLOR,[gh]:i.ONE_MINUS_DST_ALPHA,[yh]:i.CONSTANT_COLOR,[Mh]:i.ONE_MINUS_CONSTANT_COLOR,[Sh]:i.CONSTANT_ALPHA,[bh]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(P,Q,q,he,ne,j,Ae,Le,Me,Oe){if(P===Vi){p===!0&&(Be(i.BLEND),p=!1);return}if(p===!1&&(be(i.BLEND),p=!0),P!==oh){if(P!==d||Oe!==R){if((_!==Hi||A!==Hi)&&(i.blendEquation(i.FUNC_ADD),_=Hi,A=Hi),Oe)switch(P){case Ii:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFunc(i.ONE,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",P);break}else switch(P){case Ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hl:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ul:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",P);break}S=null,b=null,T=null,x=null,w.set(0,0,0),U=0,d=P,R=Oe}return}ne=ne||Q,j=j||q,Ae=Ae||he,(Q!==_||ne!==A)&&(i.blendEquationSeparate(se[Q],se[ne]),_=Q,A=ne),(q!==S||he!==b||j!==T||Ae!==x)&&(i.blendFuncSeparate(ve[q],ve[he],ve[j],ve[Ae]),S=q,b=he,T=j,x=Ae),(Le.equals(w)===!1||Me!==U)&&(i.blendColor(Le.r,Le.g,Le.b,Me),w.copy(Le),U=Me),d=P,R=!1}function ge(P,Q){P.side===Jt?Be(i.CULL_FACE):be(i.CULL_FACE);let q=P.side===Gt;Q&&(q=!q),we(q),P.blending===Ii&&P.transparent===!1?ye(Vi):ye(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let he=P.stencilWrite;a.setTest(he),he&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ee(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(P){N!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),N=P)}function _e(P){P!==ih?(be(i.CULL_FACE),P!==Y&&(P===cl?i.cullFace(i.BACK):P===sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),Y=P}function qe(P){P!==K&&($&&i.lineWidth(P),K=P)}function Ee(P,Q,q){P?(be(i.POLYGON_OFFSET_FILL),(L!==Q||B!==q)&&(L=Q,B=q,o.getReversed()&&(Q=-Q,q=-q),i.polygonOffset(Q,q))):Be(i.POLYGON_OFFSET_FILL)}function Ye(P){P?be(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function xe(P){P===void 0&&(P=i.TEXTURE0+X-1),F!==P&&(i.activeTexture(P),F=P)}function Pe(P,Q,q){q===void 0&&(F===null?q=i.TEXTURE0+X-1:q=F);let he=ee[q];he===void 0&&(he={type:void 0,texture:void 0},ee[q]=he),(he.type!==P||he.texture!==Q)&&(F!==q&&(i.activeTexture(q),F=q),i.bindTexture(P,Q||Ce[P]),he.type=P,he.texture=Q)}function z(){let P=ee[F];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function tt(){try{i.compressedTexImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function Fe(){try{i.compressedTexImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function ze(){try{i.texSubImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function Te(){try{i.texSubImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function D(){try{i.compressedTexSubImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function de(){try{i.texStorage2D(...arguments)}catch(P){je("WebGLState:",P)}}function y(){try{i.texStorage3D(...arguments)}catch(P){je("WebGLState:",P)}}function M(){try{i.texImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function C(){try{i.texImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function V(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function I(P,Q){f[P]!==Q&&(i.pixelStorei(P,Q),f[P]=Q)}function O(P){Z.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function J(P){me.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),me.copy(P))}function k(P,Q){let q=l.get(Q);q===void 0&&(q=new WeakMap,l.set(Q,q));let he=q.get(P);he===void 0&&(he=i.getUniformBlockIndex(Q,P.name),i.uniformBlockBinding(Q,he,he),q.set(P,he))}function H(P,Q,q){let ne=l.get(Q).get(P);c[ne]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,ne,q),c[ne]=q)}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},F=null,ee={},u={},c={},m=new WeakMap,g=[],v=null,p=!1,d=null,_=null,S=null,b=null,A=null,T=null,x=null,w=new Ze(0,0,0),U=0,R=!1,N=null,Y=null,K=null,L=null,B=null,Z.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:be,disable:Be,bindFramebuffer:nt,drawBuffers:ke,useProgram:rt,setBlending:ye,setMaterial:ge,setFlipSided:we,setCullFace:_e,setLineWidth:qe,setPolygonOffset:Ee,setScissorTest:Ye,activeTexture:xe,bindTexture:Pe,unbindTexture:z,compressedTexImage2D:tt,compressedTexImage3D:Fe,texImage2D:M,texImage3D:C,pixelStorei:I,getParameter:V,updateUBOMapping:k,uniformBlockBinding:H,texStorage2D:de,texStorage3D:y,texSubImage2D:ze,texSubImage3D:Te,compressedTexSubImage2D:D,compressedTexSubImage3D:le,scissor:O,viewport:J,reset:ce}}function hx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lt,h=new WeakMap,f=new Set,u,m=new WeakMap,g=new Set,v=new FinalizationRegistry(y=>g.delete(y)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(y,M){return p?new OffscreenCanvas(y,M):Ys("canvas")}function _(y,M,C){let V=1,I=de(y);if((I.width>C||I.height>C)&&(V=C/Math.max(I.width,I.height)),V<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let O=Math.floor(V*I.width),J=Math.floor(V*I.height);u===void 0&&(u=d(O,J));let k=M?d(O,J):u;return k.width=O,k.height=J,k.getContext("2d").drawImage(y,0,0,O,J),Je("WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+O+"x"+J+")."),k}else return"data"in y&&Je("WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),y;return y}function S(y){return y.generateMipmaps}function b(y){i.generateMipmap(y)}function A(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(y,M,C,V,I,O=!1){if(y!==null){if(i[y]!==void 0)return i[y];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let J;V&&(J=e.get("EXT_texture_norm16"),J||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=M;if(M===i.RED&&(C===i.FLOAT&&(k=i.R32F),C===i.HALF_FLOAT&&(k=i.R16F),C===i.UNSIGNED_BYTE&&(k=i.R8),C===i.UNSIGNED_SHORT&&J&&(k=J.R16_EXT),C===i.SHORT&&J&&(k=J.R16_SNORM_EXT)),M===i.RED_INTEGER&&(C===i.UNSIGNED_BYTE&&(k=i.R8UI),C===i.UNSIGNED_SHORT&&(k=i.R16UI),C===i.UNSIGNED_INT&&(k=i.R32UI),C===i.BYTE&&(k=i.R8I),C===i.SHORT&&(k=i.R16I),C===i.INT&&(k=i.R32I)),M===i.RG&&(C===i.FLOAT&&(k=i.RG32F),C===i.HALF_FLOAT&&(k=i.RG16F),C===i.UNSIGNED_BYTE&&(k=i.RG8),C===i.UNSIGNED_SHORT&&J&&(k=J.RG16_EXT),C===i.SHORT&&J&&(k=J.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(C===i.UNSIGNED_BYTE&&(k=i.RG8UI),C===i.UNSIGNED_SHORT&&(k=i.RG16UI),C===i.UNSIGNED_INT&&(k=i.RG32UI),C===i.BYTE&&(k=i.RG8I),C===i.SHORT&&(k=i.RG16I),C===i.INT&&(k=i.RG32I)),M===i.RGB_INTEGER&&(C===i.UNSIGNED_BYTE&&(k=i.RGB8UI),C===i.UNSIGNED_SHORT&&(k=i.RGB16UI),C===i.UNSIGNED_INT&&(k=i.RGB32UI),C===i.BYTE&&(k=i.RGB8I),C===i.SHORT&&(k=i.RGB16I),C===i.INT&&(k=i.RGB32I)),M===i.RGBA_INTEGER&&(C===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),C===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),C===i.UNSIGNED_INT&&(k=i.RGBA32UI),C===i.BYTE&&(k=i.RGBA8I),C===i.SHORT&&(k=i.RGBA16I),C===i.INT&&(k=i.RGBA32I)),M===i.RGB&&(C===i.UNSIGNED_SHORT&&J&&(k=J.RGB16_EXT),C===i.SHORT&&J&&(k=J.RGB16_SNORM_EXT),C===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),C===i.UNSIGNED_INT_10F_11F_11F_REV&&(k=i.R11F_G11F_B10F)),M===i.RGBA){let H=O?Xs:ut.getTransfer(I);C===i.FLOAT&&(k=i.RGBA32F),C===i.HALF_FLOAT&&(k=i.RGBA16F),C===i.UNSIGNED_BYTE&&(k=H===xt?i.SRGB8_ALPHA8:i.RGBA8),C===i.UNSIGNED_SHORT&&J&&(k=J.RGBA16_EXT),C===i.SHORT&&J&&(k=J.RGBA16_SNORM_EXT),C===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),C===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&e.get("EXT_color_buffer_float"),k}function x(y,M){let C;return y?M===null||M===en||M===Xi?C=i.DEPTH24_STENCIL8:M===on?C=i.DEPTH32F_STENCIL8:M===vs&&(C=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===en||M===Xi?C=i.DEPTH_COMPONENT24:M===on?C=i.DEPTH_COMPONENT32F:M===vs&&(C=i.DEPTH_COMPONENT16),C}function w(y,M){return S(y)===!0||y.isFramebufferTexture&&y.minFilter!==Rt&&y.minFilter!==Dt?Math.log2(Math.max(M.width,M.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?M.mipmaps.length:1}function U(y){let M=new WeakRef(y);n.get(y).__ref=M,g.add(M),v.register(y,M,M)}function R(y){let M=n.get(y).__ref;M!==void 0&&(g.delete(M),v.unregister(M))}function N(y){K(y.target)}function Y(y){L(y.target)}function K(y){y.removeEventListener("dispose",N),R(y),X(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&f.delete(y)}function L(y){y.removeEventListener("dispose",Y),R(y),pe(y)}function B(){for(let y of g){let M=y.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):K(M))}g.clear(),f.clear()}function X(y){let M=n.get(y);if(M.__webglInit===void 0)return;let C=y.source,V=m.get(C);if(V){let I=V[M.__cacheKey];I.usedTimes--,I.usedTimes===0&&$(y),Object.keys(V).length===0&&m.delete(C)}n.remove(y)}function $(y){let M=n.get(y);i.deleteTexture(M.__webglTexture);let C=y.source,V=m.get(C);delete V[M.__cacheKey],o.memory.textures--}function pe(y){let M=n.get(y);M.__depthDisposeCallback&&M.__depthDisposeCallback();let C=y.depthTexture;if(C&&C.renderTarget===y&&K(C),y.isWebGLCubeRenderTarget)for(let I=0;I<6;I++){if(Array.isArray(M.__webglFramebuffer[I]))for(let O=0;O<M.__webglFramebuffer[I].length;O++)i.deleteFramebuffer(M.__webglFramebuffer[I][O]);else i.deleteFramebuffer(M.__webglFramebuffer[I]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[I])}else{if(Array.isArray(M.__webglFramebuffer))for(let I=0;I<M.__webglFramebuffer.length;I++)i.deleteFramebuffer(M.__webglFramebuffer[I]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let I=0;I<M.__webglColorRenderbuffer.length;I++)M.__webglColorRenderbuffer[I]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[I]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=y.textures;for(let I=0,O=V.length;I<O;I++){let J=n.get(V[I]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(V[I])}n.remove(y)}let G=0;function F(){G=0}function ee(){return G}function fe(y){G=y}function te(){let y=G;return y>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,y}function Z(y){let M=[];return M.push(y.wrapS),M.push(y.wrapT),M.push(y.wrapR||0),M.push(y.magFilter),M.push(y.minFilter),M.push(y.anisotropy),M.push(y.internalFormat),M.push(y.format),M.push(y.type),M.push(y.generateMipmaps),M.push(y.mipmapsAutoUpdate),M.push(y.premultiplyAlpha),M.push(y.flipY),M.push(y.unpackAlignment),M.push(y.colorSpace),M.join()}function me(y,M){let C=n.get(y);if(y.isVideoTexture&&D(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&C.__version!==y.version){let V=y.image;if(V===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(C,y,M);return}}else y.isExternalTexture&&(C.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,C.__webglTexture,i.TEXTURE0+M)}function Se(y,M){let C=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&C.__version!==y.version){ge(C,y,M);return}else y.isExternalTexture&&(C.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,C.__webglTexture,i.TEXTURE0+M)}function Ce(y,M){let C=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&C.__version!==y.version){ge(C,y,M);return}t.bindTexture(i.TEXTURE_3D,C.__webglTexture,i.TEXTURE0+M)}function be(y,M){let C=n.get(y);if(y.version>0&&C.__version!==y.version){we(C,y,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+M)}let Be={[ii]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[ao]:i.MIRRORED_REPEAT},nt={[Rt]:i.NEAREST,[Ah]:i.NEAREST_MIPMAP_NEAREST,[or]:i.NEAREST_MIPMAP_LINEAR,[Dt]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[pn]:i.LINEAR_MIPMAP_LINEAR},ke={[Ih]:i.NEVER,[Ll]:i.ALWAYS,[Ph]:i.LESS,[Il]:i.LEQUAL,[Lh]:i.EQUAL,[Pl]:i.GEQUAL,[Dh]:i.GREATER,[Nh]:i.NOTEQUAL};function rt(y,M){if(M.type===on&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Dt||M.magFilter===Po||M.magFilter===or||M.magFilter===pn||M.minFilter===Dt||M.minFilter===Po||M.minFilter===or||M.minFilter===pn)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,Be[M.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,Be[M.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,Be[M.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,nt[M.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,nt[M.minFilter]),M.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,ke[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Rt||M.minFilter!==or&&M.minFilter!==pn||M.type===on&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let C=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,C.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function se(y,M){let C=!1;y.__webglInit===void 0&&(y.__webglInit=!0,M.addEventListener("dispose",N),U(M));let V=M.source,I=m.get(V);I===void 0&&(I={},m.set(V,I));let O=Z(M);if(O!==y.__cacheKey){I[O]===void 0&&(I[O]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,C=!0),I[O].usedTimes++;let J=I[y.__cacheKey];J!==void 0&&(I[y.__cacheKey].usedTimes--,J.usedTimes===0&&$(M)),y.__cacheKey=O,y.__webglTexture=I[O].texture}return C}function ve(y,M,C){return Math.floor(Math.floor(y/C)/M)}function ye(y,M,C,V){let O=y.updateRanges;if(O.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,C,V,M.data);else{O.sort((P,Q)=>P.start-Q.start);let J=0;for(let P=1;P<O.length;P++){let Q=O[J],q=O[P],he=Q.start+Q.count,ne=ve(q.start,M.width,4),j=ve(Q.start,M.width,4);q.start<=he+1&&ne===j&&ve(q.start+q.count-1,M.width,4)===ne?Q.count=Math.max(Q.count,q.start+q.count-Q.start):(++J,O[J]=q)}O.length=J+1;let k=t.getParameter(i.UNPACK_ROW_LENGTH),H=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let P=0,Q=O.length;P<Q;P++){let q=O[P],he=Math.floor(q.start/4),ne=Math.ceil(q.count/4),j=he%M.width,Ae=Math.floor(he/M.width),Le=ne,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(i.TEXTURE_2D,0,j,Ae,Le,Me,C,V,M.data)}y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,k),t.pixelStorei(i.UNPACK_SKIP_PIXELS,H),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function ge(y,M,C){let V=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(V=i.TEXTURE_3D);let I=se(y,M),O=M.source;t.bindTexture(V,y.__webglTexture,i.TEXTURE0+C);let J=n.get(O);if(O.version!==J.__version||I===!0){if(t.activeTexture(i.TEXTURE0+C),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Me=ut.getPrimaries(ut.workingColorSpace),Oe=M.colorSpace===hi?null:ut.getPrimaries(M.colorSpace),it=M.colorSpace===hi||Me===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let H=_(M.image,!1,s.maxTextureSize);H=le(M,H);let ce=r.convert(M.format,M.colorSpace),P=r.convert(M.type),Q=T(M.internalFormat,ce,P,M.normalized,M.colorSpace,M.isVideoTexture);rt(V,M);let q,he=M.mipmaps,ne=M.isVideoTexture!==!0,j=J.__version===void 0||I===!0,Ae=O.dataReady,Le=w(M,H);if(M.isDepthTexture)Q=x(M.format===ci,M.type),j&&(ne?t.texStorage2D(i.TEXTURE_2D,1,Q,H.width,H.height):t.texImage2D(i.TEXTURE_2D,0,Q,H.width,H.height,0,ce,P,null));else if(M.isDataTexture)if(he.length>0){ne&&j&&t.texStorage2D(i.TEXTURE_2D,Le,Q,he[0].width,he[0].height);for(let Me=0,Oe=he.length;Me<Oe;Me++)q=he[Me],ne?Ae&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,q.width,q.height,ce,P,q.data):t.texImage2D(i.TEXTURE_2D,Me,Q,q.width,q.height,0,ce,P,q.data);M.generateMipmaps=!1}else ne?(j&&t.texStorage2D(i.TEXTURE_2D,Le,Q,H.width,H.height),Ae&&ye(M,H,ce,P)):t.texImage2D(i.TEXTURE_2D,0,Q,H.width,H.height,0,ce,P,H.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ne&&j&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Q,he[0].width,he[0].height,H.depth);for(let Me=0,Oe=he.length;Me<Oe;Me++)if(q=he[Me],M.format!==gn)if(ce!==null)if(ne){if(Ae)if(M.layerUpdates.size>0){let it=Vl(q.width,q.height,M.format,M.type);for(let De of M.layerUpdates){let _t=q.data.subarray(De*it/q.data.BYTES_PER_ELEMENT,(De+1)*it/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,De,q.width,q.height,1,ce,_t)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,q.width,q.height,H.depth,ce,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,Q,q.width,q.height,H.depth,0,q.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,q.width,q.height,H.depth,ce,P,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,Q,q.width,q.height,H.depth,0,ce,P,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ne&&j&&t.texStorage2D(i.TEXTURE_2D,Le,Q,he[0].width,he[0].height);for(let Me=0,Oe=he.length;Me<Oe;Me++)q=he[Me],M.format!==gn?ce!==null?ne?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,q.width,q.height,ce,q.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,Q,q.width,q.height,0,q.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?Ae&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,q.width,q.height,ce,P,q.data):t.texImage2D(i.TEXTURE_2D,Me,Q,q.width,q.height,0,ce,P,q.data)}else if(M.isDataArrayTexture)if(ne){if(j&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Q,H.width,H.height,H.depth),Ae)if(M.layerUpdates.size>0){let Me=Vl(H.width,H.height,M.format,M.type);for(let Oe of M.layerUpdates){let it=H.data.subarray(Oe*Me/H.data.BYTES_PER_ELEMENT,(Oe+1)*Me/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,H.width,H.height,1,ce,P,it)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,ce,P,H.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,H.width,H.height,H.depth,0,ce,P,H.data);else if(M.isData3DTexture)ne?(j&&t.texStorage3D(i.TEXTURE_3D,Le,Q,H.width,H.height,H.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,ce,P,H.data)):t.texImage3D(i.TEXTURE_3D,0,Q,H.width,H.height,H.depth,0,ce,P,H.data);else if(M.isFramebufferTexture){if(j)if(ne)t.texStorage2D(i.TEXTURE_2D,Le,Q,H.width,H.height);else{let Me=H.width,Oe=H.height;for(let it=0;it<Le;it++)t.texImage2D(i.TEXTURE_2D,it,Q,Me,Oe,0,ce,P,null),Me>>=1,Oe>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),H.parentNode!==Me){Me.appendChild(H),f.add(M),Me.onpaint=Oe=>{let it=Oe.changedElements;for(let De of f)it.includes(De.image)&&(De.needsUpdate=!0)},Me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,H);else{let it=i.RGBA,De=i.RGBA,_t=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,it,De,_t,H)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(ne&&j){let Me=de(he[0]);t.texStorage2D(i.TEXTURE_2D,Le,Q,Me.width,Me.height)}for(let Me=0,Oe=he.length;Me<Oe;Me++)q=he[Me],ne?Ae&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ce,P,q):t.texImage2D(i.TEXTURE_2D,Me,Q,ce,P,q);M.generateMipmaps=!1}else if(ne){if(j){let Me=de(H);t.texStorage2D(i.TEXTURE_2D,Le,Q,Me.width,Me.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,P,H)}else t.texImage2D(i.TEXTURE_2D,0,Q,ce,P,H);S(M)&&M.mipmapsAutoUpdate===!0&&b(V),J.__version=O.version,M.onUpdate&&M.onUpdate(M)}y.__version=M.version}function we(y,M,C){if(M.image.length!==6)return;let V=se(y,M),I=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+C);let O=n.get(I);if(I.version!==O.__version||V===!0){t.activeTexture(i.TEXTURE0+C);let J=ut.getPrimaries(ut.workingColorSpace),k=M.colorSpace===hi?null:ut.getPrimaries(M.colorSpace),H=M.colorSpace===hi||J===k?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let ce=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,Q=[];for(let De=0;De<6;De++)!ce&&!P?Q[De]=_(M.image[De],!0,s.maxCubemapSize):Q[De]=P?M.image[De].image:M.image[De],Q[De]=le(M,Q[De]);let q=Q[0],he=r.convert(M.format,M.colorSpace),ne=r.convert(M.type),j=T(M.internalFormat,he,ne,M.normalized,M.colorSpace),Ae=M.isVideoTexture!==!0,Le=O.__version===void 0||V===!0,Me=I.dataReady,Oe=w(M,q);rt(i.TEXTURE_CUBE_MAP,M);let it;if(M.isDepthTexture){if(j=x(M.format===ci,M.type),Le)if(Ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,j,q.width,q.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,j,q.width,q.height,0,he,ne,null)}else if(ce){Ae&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,j,q.width,q.height);for(let De=0;De<6;De++){it=Q[De].mipmaps;for(let _t=0;_t<it.length;_t++){let Ot=it[_t];M.format!==gn?he!==null?Ae?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,_t,0,0,Ot.width,Ot.height,he,Ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,_t,j,Ot.width,Ot.height,0,Ot.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,_t,0,0,Ot.width,Ot.height,he,ne,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,_t,j,Ot.width,Ot.height,0,he,ne,Ot.data)}}}else{if(it=M.mipmaps,Ae&&Le){it.length>0&&Oe++;let De=de(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,j,De.width,De.height)}for(let De=0;De<6;De++)if(P){Ae?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,Q[De].width,Q[De].height,he,ne,Q[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,j,Q[De].width,Q[De].height,0,he,ne,Q[De].data);for(let _t=0;_t<it.length;_t++){let xi=it[_t].image[De].image;Ae?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,_t+1,0,0,xi.width,xi.height,he,ne,xi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,_t+1,j,xi.width,xi.height,0,he,ne,xi.data)}}else{Ae?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,he,ne,Q[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,j,he,ne,Q[De]);for(let _t=0;_t<it.length;_t++){let Ot=it[_t];Ae?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,_t+1,0,0,he,ne,Ot.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,_t+1,j,he,ne,Ot.image[De])}}}S(M)&&M.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),O.__version=I.version,M.onUpdate&&M.onUpdate(M)}y.__version=M.version}function _e(y,M,C,V,I,O){let J=r.convert(C.format,C.colorSpace),k=r.convert(C.type),H=T(C.internalFormat,J,k,C.normalized,C.colorSpace),ce=n.get(M),P=n.get(C);if(P.__renderTarget=M,!ce.__hasExternalTextures){let Q=Math.max(1,M.width>>O),q=Math.max(1,M.height>>O);I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?t.texImage3D(I,O,H,Q,q,M.depth,0,J,k,null):t.texImage2D(I,O,H,Q,q,0,J,k,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),Te(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,I,P.__webglTexture,0,ze(M)):(I===i.TEXTURE_2D||I>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,I,P.__webglTexture,O),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(y,M,C){if(i.bindRenderbuffer(i.RENDERBUFFER,y),M.depthBuffer){let V=M.depthTexture,I=V&&V.isDepthTexture?V.type:null,O=x(M.stencilBuffer,I),J=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Te(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(M),O,M.width,M.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(M),O,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,O,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,y)}else{let V=M.textures;for(let I=0;I<V.length;I++){let O=V[I],J=r.convert(O.format,O.colorSpace),k=r.convert(O.type),H=T(O.internalFormat,J,k,O.normalized,O.colorSpace);Te(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(M),H,M.width,M.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(M),H,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,H,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(y,M,C){let V=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let I=n.get(M.depthTexture);I.__renderTarget=M;let O=V?M.depthTexture.image[0]:M.depthTexture.image;(!I.__webglTexture||O.width!==M.width||O.height!==M.height)&&(O.width=M.width,O.height=M.height,M.depthTexture.needsUpdate=!0),V?be(M.depthTexture,0):me(M.depthTexture,0);let J=I.__webglTexture,k=ze(M),H=V?i.TEXTURE_CUBE_MAP_POSITIVE_X+C:i.TEXTURE_2D,ce=M.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===si)Te(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,H,J,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,ce,H,J,0);else if(M.depthTexture.format===ci)Te(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,H,J,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,ce,H,J,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(y){let M=n.get(y),C=y.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==y.depthTexture){let V=y.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),V){let I=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,V.removeEventListener("dispose",I)};V.addEventListener("dispose",I),M.__depthDisposeCallback=I}M.__boundDepthTexture=V}if(y.depthTexture&&!M.__autoAllocateDepthBuffer)if(C)for(let V=0;V<6;V++)Ee(M.__webglFramebuffer[V],y,V);else y.texture.mipmaps.length>0?Ee(M.__webglFramebuffer[0],y,0):Ee(M.__webglFramebuffer,y,0);else if(C){M.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[V]),M.__webglDepthbuffer[V]===void 0)M.__webglDepthbuffer[V]=i.createRenderbuffer(),qe(M.__webglDepthbuffer[V],y,!1);else{let I=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=M.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,I,i.RENDERBUFFER,O)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),qe(M.__webglDepthbuffer,y,!1);else{let I=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,I,i.RENDERBUFFER,O)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(y,M,C){let V=n.get(y);M!==void 0&&_e(V.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),C!==void 0&&Ye(y)}function Pe(y){let M=y.texture,C=n.get(y),V=n.get(M);y.addEventListener("dispose",Y),U(y);let I=y.textures,O=y.isWebGLCubeRenderTarget===!0,J=I.length>1;if(J||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=M.version,o.memory.textures++),O){C.__webglFramebuffer=[];for(let k=0;k<6;k++)if(M.mipmaps.length>0){C.__webglFramebuffer[k]=[];for(let H=0;H<M.mipmaps.length;H++)C.__webglFramebuffer[k][H]=i.createFramebuffer()}else C.__webglFramebuffer[k]=i.createFramebuffer()}else{if(M.mipmaps.length>0){C.__webglFramebuffer=[];for(let k=0;k<M.mipmaps.length;k++)C.__webglFramebuffer[k]=i.createFramebuffer()}else C.__webglFramebuffer=i.createFramebuffer();if(J)for(let k=0,H=I.length;k<H;k++){let ce=n.get(I[k]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(y.samples>0&&Te(y)===!1){C.__webglMultisampledFramebuffer=i.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let k=0;k<I.length;k++){let H=I[k];C.__webglColorRenderbuffer[k]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,C.__webglColorRenderbuffer[k]);let ce=r.convert(H.format,H.colorSpace),P=r.convert(H.type),Q=T(H.internalFormat,ce,P,H.normalized,H.colorSpace,y.isXRRenderTarget===!0),q=ze(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,Q,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.RENDERBUFFER,C.__webglColorRenderbuffer[k])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(C.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(C.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(O){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),rt(i.TEXTURE_CUBE_MAP,M);for(let k=0;k<6;k++)if(M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)_e(C.__webglFramebuffer[k][H],y,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,H);else _e(C.__webglFramebuffer[k],y,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);S(M)?b(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(J){for(let k=0,H=I.length;k<H;k++){let ce=I[k],P=n.get(ce),Q=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(Q=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,P.__webglTexture),rt(Q,ce),_e(C.__webglFramebuffer,y,ce,i.COLOR_ATTACHMENT0+k,Q,0),S(ce)&&b(Q)}t.unbindTexture()}else{let k=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(k=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,V.__webglTexture),rt(k,M),M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)_e(C.__webglFramebuffer[H],y,M,i.COLOR_ATTACHMENT0,k,H);else _e(C.__webglFramebuffer,y,M,i.COLOR_ATTACHMENT0,k,0);S(M)?b(k):M.mipmaps.length>0&&i.texParameteri(k,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&Ye(y)}function z(y){let M=y.textures;for(let C=0,V=M.length;C<V;C++){let I=M[C];if(S(I)&&I.mipmapsAutoUpdate===!0){let O=A(y),J=n.get(I).__webglTexture;t.bindTexture(O,J),b(O),t.unbindTexture()}}}let tt=[];function Fe(y){if(y.samples>0){if(Te(y)===!1){let M=y.textures,C=y.width,V=y.height,I=i.COLOR_BUFFER_BIT,O=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=n.get(y),k=M.length>1;if(k)for(let ce=0;ce<M.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let ce=0;ce<M.length;ce++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(I|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(I|=i.STENCIL_BUFFER_BIT)),k){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,J.__webglColorRenderbuffer[ce]);let P=n.get(M[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,C,V,0,0,C,V,I,i.NEAREST),c===!0&&(tt.length=0,tt.push(i.COLOR_ATTACHMENT0+ce),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&tt.push(O),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),k)for(let ce=0;ce<M.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,J.__webglColorRenderbuffer[ce]);let P=n.get(M[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&c){let M=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ze(y){return Math.min(s.maxSamples,y.samples)}function Te(y){let M=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function D(y){let M=o.render.frame;h.get(y)!==M&&(h.set(y,M),y.update())}function le(y,M){let C=y.colorSpace,V=y.format,I=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||C!==Ws&&C!==hi&&(ut.getTransfer(C)===xt?(V!==gn||I!==jt)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",C)),M}function de(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(l.width=y.naturalWidth||y.width,l.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(l.width=y.displayWidth,l.height=y.displayHeight):(l.width=y.width,l.height=y.height),l}this.allocateTextureUnit=te,this.resetTextureUnits=F,this.getTextureUnits=ee,this.setTextureUnits=fe,this.setTexture2D=me,this.setTexture2DArray=Se,this.setTexture3D=Ce,this.setTextureCube=be,this.rebindTextures=xe,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Te,this.dispose=B}function ux(i,e){function t(n,s=hi){let r,o=ut.getTransfer(s);if(n===jt)return i.UNSIGNED_BYTE;if(n===Do)return i.UNSIGNED_SHORT_4_4_4_4;if(n===No)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Al)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bl)return i.BYTE;if(n===wl)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===Lo)return i.INT;if(n===en)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===El)return i.ALPHA;if(n===Cl)return i.RGB;if(n===gn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===Uo)return i.RED;if(n===Fo)return i.RED_INTEGER;if(n===Hn)return i.RG;if(n===Oo)return i.RG_INTEGER;if(n===Bo)return i.RGBA_INTEGER;if(n===ar||n===lr||n===cr||n===hr)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zo||n===ko||n===Vo||n===Go)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ho||n===Wo||n===Xo||n===qo||n===Yo||n===ur||n===Zo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ho||n===Wo)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xo)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===qo)return r.COMPRESSED_R11_EAC;if(n===Yo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ur)return r.COMPRESSED_RG11_EAC;if(n===Zo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jo||n===Ko||n===$o||n===Qo||n===jo||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jo)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qo)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jo)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ea)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ta)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===na)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ia)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sa)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ra)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oa)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===aa)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===la)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ca||n===ha||n===ua)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ca)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===da||n===fa||n===dr||n===pa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===da)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var dx=`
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

}`,Kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ct({vertexShader:dx,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$l=class extends kn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,g=null,v=typeof XRWebGLBinding<"u",p=new Kl,d={},_=t.getContextAttributes(),S=null,b=null,A=[],T=[],x=new lt,w=null,U=null,R=new Qt;R.viewport=new wt;let N=new Qt;N.viewport=new wt;let Y=[R,N],K=new Co,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let me=A[Z];return me===void 0&&(me=new fs,A[Z]=me),me.getTargetRaySpace()},this.getControllerGrip=function(Z){let me=A[Z];return me===void 0&&(me=new fs,A[Z]=me),me.getGripSpace()},this.getHand=function(Z){let me=A[Z];return me===void 0&&(me=new fs,A[Z]=me),me.getHandSpace()};function X(Z){let me=T.indexOf(Z.inputSource);if(me===-1)return;let Se=A[me];Se!==void 0&&(Se.update(Z.inputSource,Z.frame,l||o),Se.dispatchEvent({type:Z.type,data:Z.inputSource}))}function $(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",pe);for(let Z=0;Z<A.length;Z++){let me=T[Z];me!==null&&(T[Z]=null,A[Z].disconnect(me))}L=null,B=null,p.reset();for(let Z in d)delete d[Z];if(e.setRenderTarget(S),m=null,u=null,f=null,s=null,b=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),U!==null){let Z=U.camera;Z.fov=U.fov,Z.zoom=U.zoom,Z.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",$),s.addEventListener("inputsourceschange",pe),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ce=null,be=null;_.depth&&(be=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=_.stencil?ci:si,Ce=_.stencil?Xi:en);let Be={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Be),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Nt(u.textureWidth,u.textureHeight,{format:gn,type:jt,depthTexture:new dn(u.textureWidth,u.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Se={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Nt(m.framebufferWidth,m.framebufferHeight,{format:gn,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function pe(Z){for(let me=0;me<Z.removed.length;me++){let Se=Z.removed[me],Ce=T.indexOf(Se);Ce>=0&&(T[Ce]=null,A[Ce].disconnect(Se))}for(let me=0;me<Z.added.length;me++){let Se=Z.added[me],Ce=T.indexOf(Se);if(Ce===-1){for(let Be=0;Be<A.length;Be++)if(Be>=T.length){T.push(Se),Ce=Be;break}else if(T[Be]===null){T[Be]=Se,Ce=Be;break}if(Ce===-1)break}let be=A[Ce];be&&be.connect(Se)}}function G(Z,me){me===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(me.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let me=Z.near,Se=Z.far;p.texture!==null&&(p.depthNear>0&&(me=p.depthNear),p.depthFar>0&&(Se=p.depthFar)),K.near=N.near=R.near=me,K.far=N.far=R.far=Se,(L!==K.near||B!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),L=K.near,B=K.far),K.layers.mask=Z.layers.mask|6,R.layers.mask=K.layers.mask&-5,N.layers.mask=K.layers.mask&-3;let Ce=Z.parent,be=K.cameras;G(K,Ce);for(let Be=0;Be<be.length;Be++)G(be[Be],Ce);K.projectionMatrix.copy(R.projectionMatrix),K.projectionMatrixInverse.copy(R.projectionMatrixInverse),U===null&&Z.isPerspectiveCamera&&(U={camera:Z,fov:Z.fov,zoom:Z.zoom}),F(Z,K,Ce)};function F(Z,me,Se){Se===null?Z.matrix.copy(me.matrixWorld):(Z.matrix.copy(Se.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(me.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(me.projectionMatrix),Z.projectionMatrixInverse.copy(me.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=us*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(K)},this.getCameraTexture=function(Z){return d[Z]};let ee=null;function fe(Z,me){if(h=me.getViewerPose(l||o),g=me,h!==null){let Se=h.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let Ce=!1;Se.length!==K.cameras.length&&(K.cameras.length=0,Ce=!0);for(let ke=0;ke<Se.length;ke++){let rt=Se[ke],se=null;if(m!==null)se=m.getViewport(rt);else{let ye=f.getViewSubImage(u,rt);se=ye.viewport,ke===0&&(e.setRenderTargetTextures(b,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(b))}let ve=Y[ke];ve===void 0&&(ve=new Qt,ve.layers.enable(ke),ve.viewport=new wt,Y[ke]=ve),ve.matrix.fromArray(rt.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(rt.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(se.x,se.y,se.width,se.height),ke===0&&(K.matrix.copy(ve.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),Ce===!0&&K.cameras.push(ve)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let ke=f.getDepthInformation(Se[0]);ke&&ke.isValid&&ke.texture&&p.init(ke,s.renderState)}if(be&&be.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let ke=0;ke<Se.length;ke++){let rt=Se[ke].camera;if(rt){let se=d[rt];se||(se=new tr,d[rt]=se);let ve=f.getCameraImage(rt);se.sourceTexture=ve}}}}for(let Se=0;Se<A.length;Se++){let Ce=T[Se],be=A[Se];Ce!==null&&be!==void 0&&be.update(Ce,me,l||o)}ee&&ee(Z,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),g=null}let te=new fu;te.setAnimationLoop(fe),this.setAnimationLoop=function(Z){ee=Z},this.dispose=function(){}}},px=new ft,bu=new $e;bu.set(-1,0,0,0,1,0,0,0,1);function mx(i,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Bl(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,_,S,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&m(p,d,b)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),v(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,_,S):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Gt&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Gt&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let _=e.get(d),S=_.envMap,b=_.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(bu),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,_,S){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*_,p.scale.value=S*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,_){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Gt&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){let _=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gx(i,e,t,n){let s={},r={};function o(_,S){let b=S.program;n.uniformBlockBinding(_,b,s[_.id])}function a(_,S){let b=s[_.id];b===void 0&&(g(_),b=c(_),s[_.id]=b,_.addEventListener("dispose",p));let A=S.program;n.updateUBOMapping(_,A);let T=e.render.frame;r[_.id]!==T&&(l(_),r[_.id]=T)}function c(_){let S=i.createBuffer(),b=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,b,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(_){let S=s[_.id],b=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,x=b.length;T<x;T++){let w=b[T];if(Array.isArray(w))for(let U=0,R=w.length;U<R;U++)h(w[U],T,U,A);else h(w,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,S,b,A){if(u(_,S,b,A)===!0){let T=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let U=0;U<x.length;U++){let R=x[U],N=v(R,!0);f(R,_.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function f(_,S,b){typeof _=="number"||typeof _=="boolean"?S[b]=_:_.isMatrix3?(S[b]=_.elements[0],S[b+1]=_.elements[1],S[b+2]=_.elements[2],S[b+3]=0,S[b+4]=_.elements[3],S[b+5]=_.elements[4],S[b+6]=_.elements[5],S[b+7]=0,S[b+8]=_.elements[6],S[b+9]=_.elements[7],S[b+10]=_.elements[8],S[b+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-b),b):_.toArray(S,b)}function u(_,S,b,A){let T=_.value,x=S+"_"+b;if(Array.isArray(T)){A[x]===void 0&&(A[x]=[]);let w=A[x],U=!1;for(let R=0;R<T.length;R++)m(T[R],w,R)===!0&&(U=!0);return U}return m(T,A,x)}function m(_,S,b){if(S[b]===void 0)return typeof _=="number"||typeof _=="boolean"?S[b]=_:ArrayBuffer.isView(_)?S[b]=_.slice():S[b]=_.clone(),!0;{let A=S[b];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return S[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){let S=_.uniforms,b=0,A=16;for(let x=0,w=S.length;x<w;x++){let U=Array.isArray(S[x])?S[x]:[S[x]];for(let R=0,N=U.length;R<N;R++){let Y=U[R],K=Array.isArray(Y.value)?Y.value:[Y.value],L=Array.isArray(S[x])||Array.isArray(Y.value),B=b;for(let $=0,pe=K.length;$<pe;$++){let G=K[$],F=v(G,L),ee=b%A,fe=ee%F.boundary,te=ee+fe;b+=fe,te!==0&&A-te<F.storage&&(b+=A-te),$===0&&(B=b),b+=F.storage}let X=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new X((b-B)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=B}}let T=b%A;return T>0&&(b+=A-T),_.__size=b,_.__cache={},this}function v(_,S){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(_){let S=_.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:d}}var xx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wn=null;function _x(){return Wn===null&&(Wn=new Dn(xx,16,16,Hn,mn),Wn.name="DFG_LUT",Wn.minFilter=Dt,Wn.magFilter=Dt,Wn.wrapS=zn,Wn.wrapT=zn,Wn.generateMipmaps=!1,Wn.needsUpdate=!0),Wn}var _a=class{constructor(e={}){let{canvas:t=Fh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=jt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=m,p=new Set([Bo,Oo,Fo]),d=new Set([jt,en,vs,Xi,Do,No]),_=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},A=null,T=null,x=[],w=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,Y=null,K=null,L=null,B=null;this._outputColorSpace=hn;let X=0,$=0,pe=null,G=-1,F=null,ee=new wt,fe=new wt,te=null,Z=new Ze(0),me=0,Se=t.width,Ce=t.height,be=1,Be=null,nt=null,ke=new wt(0,0,Se,Ce),rt=new wt(0,0,Se,Ce),se=!1,ve=new oi,ye=new fo,ge=!1,we=!1,_e=new ft,qe=new re,Ee=new wt,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Pe(){return pe===null?be:1}let z=n;function tt(E,W){return t.getContext(E,W)}let Fe,ze,Te,D,le,de,y,M,C,V,I,O,J,k,H,ce,P,Q,q,he,ne,j,Ae;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",De,!1),z===null){let W="webgl2";if(z=tt(W,E),z===null)throw tt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(E){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",De,!1),je("WebGLRenderer: "+E.message),E}function Le(){Fe=new R0(z),Fe.init(),ne=new ux(z,Fe),ze=new _0(z,Fe,e,ne),Te=new cx(z,Fe),ze.reversedDepthBuffer&&u&&Te.buffers.depth.setReversed(!0),K=z.createFramebuffer(),L=z.createFramebuffer(),B=z.createFramebuffer(),D=new L0(z),le=new Jg,de=new hx(z,Fe,Te,le,ze,ne,D),y=new C0(R),M=new Nf(z),j=new g0(z,M),C=new I0(z,M,D,j),V=new N0(z,C,M,j,D),Q=new D0(z,ze,de),H=new v0(le),I=new Zg(R,y,Fe,ze,j,H),O=new mx(R,le),J=new $g,k=new ix(Fe),P=new m0(R,y,Te,V,g,c),ce=new lx(R,V,ze),Ae=new gx(z,D,ze,Te),q=new x0(z,Fe,D),he=new P0(z,Fe,D),D.programs=I.programs,R.capabilities=ze,R.extensions=Fe,R.properties=le,R.renderLists=J,R.shadowMap=ce,R.state=Te,R.info=D}v!==jt&&(U=new F0(v,t.width,t.height,a,s,r));let Me=new $l(R,z);this.xr=Me,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=Fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(E){E!==void 0&&(be=E,this.setSize(Se,Ce,!1))},this.getSize=function(E){return E.set(Se,Ce)},this.setSize=function(E,W,ue=!0){if(Me.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=E,Ce=W,t.width=Math.floor(E*be),t.height=Math.floor(W*be),ue===!0&&(t.style.width=E+"px",t.style.height=W+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,E,W)},this.getDrawingBufferSize=function(E){return E.set(Se*be,Ce*be).floor()},this.setDrawingBufferSize=function(E,W,ue){Se=E,Ce=W,be=ue,t.width=Math.floor(E*ue),t.height=Math.floor(W*ue),this.setViewport(0,0,E,W)},this.setEffects=function(E){if(v===jt){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let W=0;W<E.length;W++)if(E[W].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ee)},this.getViewport=function(E){return E.copy(ke)},this.setViewport=function(E,W,ue,ie){E.isVector4?ke.set(E.x,E.y,E.z,E.w):ke.set(E,W,ue,ie),Te.viewport(ee.copy(ke).multiplyScalar(Pe()).round())},this.getScissor=function(E){return E.copy(rt)},this.setScissor=function(E,W,ue,ie){E.isVector4?rt.set(E.x,E.y,E.z,E.w):rt.set(E,W,ue,ie),Te.scissor(fe.copy(rt).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(E){Te.setScissorTest(se=E)},this.setOpaqueSort=function(E){Be=E},this.setTransparentSort=function(E){nt=E},this.getClearColor=function(E){return E.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(E=!0,W=!0,ue=!0){let ie=0;if(E){let oe=!1;if(pe!==null){let Ie=pe.texture.format;oe=p.has(Ie)}if(oe){let Ie=pe.texture.type,Ge=d.has(Ie),Re=P.getClearColor(),Ue=P.getClearAlpha(),Xe=Re.r,st=Re.g,ct=Re.b;Ge?(_[0]=Xe,_[1]=st,_[2]=ct,_[3]=Ue,z.clearBufferuiv(z.COLOR,0,_)):(S[0]=Xe,S[1]=st,S[2]=ct,S[3]=Ue,z.clearBufferiv(z.COLOR,0,S))}else ie|=z.COLOR_BUFFER_BIT}W&&(ie|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(ie|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&z.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),Y=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",De,!1),P.dispose(),J.dispose(),k.dispose(),de.dispose(),le.dispose(),y.dispose(),V.dispose(),C.dispose(),j.dispose(),Ae.dispose(),I.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",bc),Me.removeEventListener("sessionend",wc),Di.stop()};function Oe(E){E.preventDefault(),Nl("WebGLRenderer: Context Lost."),N=!0}function it(){Nl("WebGLRenderer: Context Restored."),N=!1;let E=D.autoReset,W=ce.enabled,ue=ce.autoUpdate,ie=ce.needsUpdate,oe=ce.type;Le(),D.autoReset=E,ce.enabled=W,ce.autoUpdate=ue,ce.needsUpdate=ie,ce.type=oe}function De(E){je("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function _t(E){let W=E.target;W.removeEventListener("dispose",_t),Ot(W)}function Ot(E){xi(E),le.remove(E)}function xi(E){let W=le.get(E).programs;W!==void 0&&(W.forEach(function(ue){I.releaseProgram(ue)}),E.isShaderMaterial&&I.releaseShaderCache(E))}this.renderBufferDirect=function(E,W,ue,ie,oe,Ie){W===null&&(W=Ye);let Ge=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,Re=Dd(E,W,ue,ie,oe);Te.setMaterial(ie,Ge);let Ue=ue.index,Xe=1;if(ie.wireframe===!0){if(Ue=C.getWireframeAttribute(ue),Ue===void 0)return;Xe=2}let st=ue.drawRange,ct=ue.attributes.position,He=st.start*Xe,ht=(st.start+st.count)*Xe;Ie!==null&&(He=Math.max(He,Ie.start*Xe),ht=Math.min(ht,(Ie.start+Ie.count)*Xe)),Ue!==null?(He=Math.max(He,0),ht=Math.min(ht,Ue.count)):ct!=null&&(He=Math.max(He,0),ht=Math.min(ht,ct.count));let It=ht-He;if(It<0||It===1/0)return;j.setup(oe,ie,Re,ue,Ue);let Mt,yt=q;if(Ue!==null&&(Mt=M.get(Ue),yt=he,yt.setIndex(Mt)),oe.isMesh)ie.wireframe===!0?(Te.setLineWidth(ie.wireframeLinewidth*Pe()),yt.setMode(z.LINES)):yt.setMode(z.TRIANGLES);else if(oe.isLine){let Wt=ie.linewidth;Wt===void 0&&(Wt=1),Te.setLineWidth(Wt*Pe()),oe.isLineSegments?yt.setMode(z.LINES):oe.isLineLoop?yt.setMode(z.LINE_LOOP):yt.setMode(z.LINE_STRIP)}else oe.isPoints?yt.setMode(z.POINTS):oe.isSprite&&yt.setMode(z.TRIANGLES);if(oe.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))yt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let Wt=oe._multiDrawStarts,We=oe._multiDrawCounts,$t=oe._multiDrawCount,mt=Ue?M.get(Ue).bytesPerElement:1,Ni=le.get(ie).currentProgram.getUniforms();for(let Xt=0;Xt<$t;Xt++)Ni.setValue(z,"_gl_DrawID",Xt),yt.render(Wt[Xt]/mt,We[Xt])}else if(oe.isInstancedMesh)yt.renderInstances(He,It,oe.count);else if(ue.isInstancedBufferGeometry){let Wt=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,We=Math.min(ue.instanceCount,Wt);yt.renderInstances(He,It,We)}else yt.render(He,It)};function Sc(E,W,ue,ie){Y!==null&&E.isNodeMaterial&&Y.setObject(ie,E),ge===!0&&H.setState(E,ue,!1),E.transparent===!0&&E.side===Jt&&E.forceSinglePass===!1?(E.side=Gt,E.needsUpdate=!0,Ds(E,W,ie),E.side=Ri,E.needsUpdate=!0,Ds(E,W,ie),E.side=Jt):Ds(E,W,ie)}this.compile=function(E,W,ue=null){ue===null&&(ue=E),Y!==null&&Y.renderStart(E,W,ue),T=k.get(ue),T.init(W),w.push(T),ue.traverseVisible(function(oe){oe.isLight&&oe.layers.test(W.layers)&&(T.pushLight(oe),oe.castShadow&&T.pushShadow(oe))}),E!==ue&&E.traverseVisible(function(oe){oe.isLight&&oe.layers.test(W.layers)&&(T.pushLight(oe),oe.castShadow&&T.pushShadow(oe))}),T.setupLights(),Y!==null&&Y.updateLights(T.state.lightsArray),we=this.localClippingEnabled,ge=H.init(this.clippingPlanes,we),ge===!0&&H.setGlobalState(this.clippingPlanes,W),Y!==null&&ce.render(T.state.shadowsArray,ue,W);let ie=new Set;return E.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Ie=oe.material;if(Ie)if(Array.isArray(Ie))for(let Ge=0;Ge<Ie.length;Ge++){let Re=Ie[Ge];Sc(Re,ue,W,oe),ie.add(Re)}else Sc(Ie,ue,W,oe),ie.add(Ie)}),T=w.pop(),Y!==null&&Y.renderEnd(),ie},this.compileAsync=function(E,W,ue=null){let ie=this.compile(E,W,ue);return new Promise(oe=>{function Ie(){if(ie.forEach(function(Ge){let Ue=le.get(Ge).currentProgram;(Ue===void 0||Ue.isReady())&&ie.delete(Ge)}),ie.size===0){oe(E);return}setTimeout(Ie,10)}Fe.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Fa=null;function Pd(E){Fa&&Fa(E)}function bc(){Di.stop()}function wc(){Di.start()}let Di=new fu;Di.setAnimationLoop(Pd),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(E){Fa=E,Me.setAnimationLoop(E),E===null?Di.stop():Di.start()},Me.addEventListener("sessionstart",bc),Me.addEventListener("sessionend",wc),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;Y!==null&&Y.renderStart(E,W);let ue=Me.enabled===!0&&Me.isPresenting===!0,ie=U!==null&&(pe===null||ue)&&U.begin(R,pe);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(W),W=Me.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,W,pe),T=k.get(E,w.length),T.init(W),T.state.textureUnits=de.getTextureUnits(),w.push(T),_e.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?ye.setFromArrayCamera(W):ve.setFromProjectionMatrix(_e,Sn,W.reversedDepth),we=this.localClippingEnabled,ge=H.init(this.clippingPlanes,we),A=J.get(E,x.length),A.init(),x.push(A),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Ge=R.xr.getDepthSensingMesh();Ge!==null&&Oa(Ge,W,-1/0,R.sortObjects)}Oa(E,W,0,R.sortObjects),A.finish(),Y!==null&&Y.updateLights(T.state.lightsArray),R.sortObjects===!0&&A.sort(Be,nt),xe=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,xe&&P.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),ge===!0&&H.beginShadows();let oe=T.state.shadowsArray;if(ce.render(oe,E,W),ge===!0&&H.endShadows(),(ie&&U.hasRenderPass())===!1){let Ge=A.opaque,Re=A.transmissive;if(T.setupLights(),W.isArrayCamera){let Ue=W.cameras;if(Re.length>0)for(let Xe=0,st=Ue.length;Xe<st;Xe++){let ct=Ue[Xe];Ac(Ge,Re,E,ct)}xe&&P.render(E);for(let Xe=0,st=Ue.length;Xe<st;Xe++){let ct=Ue[Xe];Tc(A,E,ct,ct.viewport)}}else Re.length>0&&Ac(Ge,Re,E,W),xe&&P.render(E),Tc(A,E,W)}pe!==null&&$===0&&(de.updateMultisampleRenderTarget(pe),de.updateRenderTargetMipmap(pe)),ie&&U.end(R),E.isScene===!0&&E.onAfterRender(R,E,W),j.resetDefaultState(),G=-1,F=null,w.pop(),w.length>0?(T=w[w.length-1],de.setTextureUnits(T.state.textureUnits),ge===!0&&H.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,Y!==null&&Y.renderEnd()};function Oa(E,W,ue,ie){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)ue=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){let Ge=W.isArrayCamera?ye:ve;if(!E.frustumCulled||E.intersectsFrustum(Ge)){ie&&Ee.setFromMatrixPosition(E.matrixWorld).applyMatrix4(_e);let Re=V.update(E),Ue=E.material;Ue.visible&&A.push(E,Re,Ue,ue,Ee.z,null,W)}}else if(E.isMesh||E.isLine||E.isPoints){let Ge=W.isArrayCamera?ye:ve;if(!E.frustumCulled||E.intersectsFrustum(Ge)){let Re=V.update(E),Ue=E.material;if(ie&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ee.copy(E.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ee.copy(Re.boundingSphere.center)),Ee.applyMatrix4(E.matrixWorld).applyMatrix4(_e)),Array.isArray(Ue)){let Xe=Re.groups;for(let st=0,ct=Xe.length;st<ct;st++){let He=Xe[st],ht=Ue[He.materialIndex];ht&&ht.visible&&A.push(E,Re,ht,ue,Ee.z,He,W)}}else Ue.visible&&A.push(E,Re,Ue,ue,Ee.z,null,W)}}}let Ie=E.children;for(let Ge=0,Re=Ie.length;Ge<Re;Ge++)Oa(Ie[Ge],W,ue,ie)}function Tc(E,W,ue,ie){let{opaque:oe,transmissive:Ie,transparent:Ge}=E;T.setupLightsView(ue),ge===!0&&H.setGlobalState(R.clippingPlanes,ue),ie&&Te.viewport(ee.copy(ie)),oe.length>0&&Rr(oe,W,ue),Ie.length>0&&Rr(Ie,W,ue),Ge.length>0&&Rr(Ge,W,ue),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Ac(E,W,ue,ie){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ie.id]===void 0){let He=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ie.id]=new Nt(1,1,{generateMipmaps:!0,type:He?mn:jt,minFilter:pn,samples:Math.max(4,ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Ie=T.state.transmissionRenderTarget[ie.id],Ge=ie.viewport||ee;Ie.setSize(Ge.z*R.transmissionResolutionScale,Ge.w*R.transmissionResolutionScale);let Re=R.getRenderTarget(),Ue=R.getActiveCubeFace(),Xe=R.getActiveMipmapLevel();R.setRenderTarget(Ie),R.getClearColor(Z),me=R.getClearAlpha(),me<1&&R.setClearColor(16777215,.5),R.clear(),xe&&P.render(ue);let st=R.toneMapping;R.toneMapping=Gn;let ct=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),T.setupLightsView(ie),ge===!0&&H.setGlobalState(R.clippingPlanes,ie),Rr(E,ue,ie),de.updateMultisampleRenderTarget(Ie),de.updateRenderTargetMipmap(Ie),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let ht=0,It=W.length;ht<It;ht++){let Mt=W[ht],{object:yt,geometry:Wt,material:We,group:$t}=Mt;if(We.side===Jt&&yt.layers.test(ie.layers)){let mt=We.side;We.side=Gt,We.needsUpdate=!0,Ec(yt,ue,ie,Wt,We,$t),We.side=mt,We.needsUpdate=!0,He=!0}}He===!0&&(de.updateMultisampleRenderTarget(Ie),de.updateRenderTargetMipmap(Ie))}R.setRenderTarget(Re,Ue,Xe),R.setClearColor(Z,me),ct!==void 0&&(ie.viewport=ct),R.toneMapping=st}function Rr(E,W,ue){let ie=W.isScene===!0?W.overrideMaterial:null;for(let oe=0,Ie=E.length;oe<Ie;oe++){let Ge=E[oe],{object:Re,geometry:Ue,group:Xe}=Ge,st=Ge.material;st.allowOverride===!0&&ie!==null&&(st=ie),Re.layers.test(ue.layers)&&Ec(Re,W,ue,Ue,st,Xe)}}function Ec(E,W,ue,ie,oe,Ie){Y!==null&&oe.isNodeMaterial&&Y.setObject(E,oe),E.onBeforeRender(R,W,ue,ie,oe,Ie),E.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),oe.onBeforeRender(R,W,ue,ie,E,Ie),oe.transparent===!0&&oe.side===Jt&&oe.forceSinglePass===!1?(oe.side=Gt,oe.needsUpdate=!0,R.renderBufferDirect(ue,W,ie,oe,E,Ie),oe.side=Ri,oe.needsUpdate=!0,R.renderBufferDirect(ue,W,ie,oe,E,Ie),oe.side=Jt):R.renderBufferDirect(ue,W,ie,oe,E,Ie),E.onAfterRender(R,W,ue,ie,oe,Ie)}function Cc(E){let W=0;for(let ue of E)ue.texture!==null&&W++;return W}function Ds(E,W,ue){W.isScene!==!0&&(W=Ye);let ie=le.get(E),oe=T.state.lights,Ie=T.state.shadowsArray,Ge=oe.state.version,Re=I.getParameters(E,oe.state,Ie,W,ue,T.state.lightProbeGridArray),Ue=I.getProgramCacheKey(Re),Xe=ie.programs;ie.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?W.environment:null,ie.fog=W.fog;let st=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;ie.envMap=y.get(E.envMap||ie.environment,st),ie.envMapRotation=ie.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,Xe===void 0&&(E.addEventListener("dispose",_t),Xe=new Map,ie.programs=Xe,ie.programVariants=new Map);let ct=Xe.get(Ue);if(ct!==void 0){if(ie.currentProgram===ct&&ie.lightsStateVersion===Ge)return Ic(E,Re),ct}else Re.uniforms=I.getUniforms(E),Y!==null&&E.isNodeMaterial&&Y.build(E,ue,Re),E.onBeforeCompile(Re,R),ct=I.acquireProgram(Re,Ue),Xe.set(Ue,ct),ie.uniforms=Re.uniforms;let He=ie.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(He.clippingPlanes=H.uniform),Ic(E,Re),ie.needsLights=Ud(E),ie.lightsStateVersion=Ge,ie.needsLights&&(He.ambientLightColor.value=oe.state.ambient,He.lightProbe.value=oe.state.probe,He.sunLights.value=oe.state.sun,He.sunLightShadows.value=oe.state.sunShadow,He.directionalLights.value=oe.state.directional,He.directionalLightShadows.value=oe.state.directionalShadow,He.spotLights.value=oe.state.spot,He.spotLightShadows.value=oe.state.spotShadow,He.rectAreaLights.value=oe.state.rectArea,He.ltc_1.value=oe.state.rectAreaLTC1,He.ltc_2.value=oe.state.rectAreaLTC2,He.pointLights.value=oe.state.point,He.pointLightShadows.value=oe.state.pointShadow,He.hemisphereLights.value=oe.state.hemi,He.sunShadowMatrix.value=oe.state.sunShadowMatrix,He.sunShadowCascade.value=oe.state.sunShadowCascade,He.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,He.spotLightMatrix.value=oe.state.spotLightMatrix,He.spotLightMap.value=oe.state.spotLightMap,He.pointShadowMatrix.value=oe.state.pointShadowMatrix),ie.numLightProbeGrids=Cc(T.state.lightProbeGridArray),ie.currentProgram=ct,ie.uniformsList=null,ct}function Ld(E,W,ue,ie,oe){let Ie=le.get(E),Ge=Ie.currentProgram.id+","+ie+","+oe,Re=Ie.programVariants.get(Ge);return Re===void 0?(Re=Ds(E,W,ue),Ie.programVariants.set(Ge,Re)):(Ie.currentProgram=Re,Ie.uniformsList=null,Ie.outputColorSpace=ie,Ie.toneMapping=oe),Re}function Rc(E){if(E.uniformsList===null){let W=E.currentProgram.getUniforms();E.uniformsList=Ms.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function Ic(E,W){let ue=le.get(E);ue.outputColorSpace=W.outputColorSpace,ue.batching=W.batching,ue.batchingColor=W.batchingColor,ue.instancing=W.instancing,ue.instancingColor=W.instancingColor,ue.instancingMorph=W.instancingMorph,ue.skinning=W.skinning,ue.morphTargets=W.morphTargets,ue.morphNormals=W.morphNormals,ue.morphColors=W.morphColors,ue.morphTargetsCount=W.morphTargetsCount,ue.numClippingPlanes=W.numClippingPlanes,ue.numIntersection=W.numClipIntersection,ue.vertexAlphas=W.vertexAlphas,ue.vertexTangents=W.vertexTangents,ue.toneMapping=W.toneMapping}function Dd(E,W,ue,ie,oe){W.isScene!==!0&&(W=Ye),de.resetTextureUnits();let Ie=W.fog,Ge=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?W.environment:null,Re=pe===null?R.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:ut.workingColorSpace,Ue=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,Xe=y.get(ie.envMap||Ge,Ue),st=ie.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,ct=!!ue.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),He=!!ue.morphAttributes.position,ht=!!ue.morphAttributes.normal,It=!!ue.morphAttributes.color,Mt=Gn;ie.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(Mt=R.toneMapping);let yt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Wt=yt!==void 0?yt.length:0,We=le.get(ie),$t=T.state.lights;if(ge===!0&&(we===!0||E!==F)){let Tt=E===F&&ie.id===G;H.setState(ie,E,Tt)}let mt=!1,Ni=!1;ie.version===We.__version?We.needsLights&&We.lightsStateVersion!==$t.state.version||oe.isBatchedMesh&&We.batching===!1||!oe.isBatchedMesh&&We.batching===!0||oe.isBatchedMesh&&We.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&We.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&We.instancing===!1||!oe.isInstancedMesh&&We.instancing===!0||oe.isSkinnedMesh&&We.skinning===!1||!oe.isSkinnedMesh&&We.skinning===!0||oe.isInstancedMesh&&We.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&We.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&We.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&We.instancingMorph===!1&&oe.morphTexture!==null||We.envMap!==Xe||ie.fog===!0&&We.fog!==Ie||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==H.numPlanes||We.numIntersection!==H.numIntersection)||We.vertexAlphas!==st||We.vertexTangents!==ct||We.morphTargets!==He||We.morphNormals!==ht||We.morphColors!==It||We.morphTargetsCount!==Wt||We.numLightProbeGrids!==Cc(T.state.lightProbeGridArray)?mt=!0:(We.outputColorSpace!==Re||We.toneMapping!==Mt)&&(Ni=!0):(mt=!0,We.__version=ie.version);let Xt=We.currentProgram;(mt===!0||Ni===!0)&&(Xt=Ni===!0?Ld(ie,W,oe,Re,Mt):Ds(ie,W,oe),Y&&ie.isNodeMaterial&&Y.onUpdateProgram(ie,Xt,We));let Ir=!1,_i=!1,Ui=!1,pt=Xt.getUniforms(),Vt=We.uniforms;if(Te.useProgram(Xt.program)&&(Ir=!0,_i=!0,Ui=!0),ie.id!==G&&(G=ie.id,_i=!0),Ir||F!==E){Te.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),pt.setValue(z,"projectionMatrix",E.projectionMatrix),pt.setValue(z,"viewMatrix",E.matrixWorldInverse);let Bt=pt.map.cameraPosition;Bt!==void 0&&Bt.setValue(z,qe.setFromMatrixPosition(E.matrixWorld)),ze.logarithmicDepthBuffer&&pt.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&pt.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),F!==E&&(F=E,_i=!0,Ui=!0)}if(We.needsLights&&($t.state.sunShadowMap.length>0&&pt.setValue(z,"sunShadowMap",$t.state.sunShadowMap,de),$t.state.directionalShadowMap.length>0&&pt.setValue(z,"directionalShadowMap",$t.state.directionalShadowMap,de),$t.state.spotShadowMap.length>0&&pt.setValue(z,"spotShadowMap",$t.state.spotShadowMap,de),$t.state.pointShadowMap.length>0&&pt.setValue(z,"pointShadowMap",$t.state.pointShadowMap,de)),oe.isSkinnedMesh){pt.setOptional(z,oe,"bindMatrix"),pt.setOptional(z,oe,"bindMatrixInverse");let Tt=oe.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),pt.setValue(z,"boneTexture",Tt.boneTexture,de))}oe.isBatchedMesh&&(pt.setOptional(z,oe,"batchingTexture"),pt.setValue(z,"batchingTexture",oe._matricesTexture,de),pt.setOptional(z,oe,"batchingIdTexture"),pt.setValue(z,"batchingIdTexture",oe._indirectTexture,de),pt.setOptional(z,oe,"batchingColorTexture"),oe._colorsTexture!==null&&pt.setValue(z,"batchingColorTexture",oe._colorsTexture,de));let En=ue.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&Q.update(oe,ue,Xt),(_i||We.receiveShadow!==oe.receiveShadow)&&(We.receiveShadow=oe.receiveShadow,pt.setValue(z,"receiveShadow",oe.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&W.environment!==null&&(Vt.envMapIntensity.value=W.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=_x()),_i){if(pt.setValue(z,"toneMappingExposure",R.toneMappingExposure),We.needsLights&&Nd(Vt,Ui),Ie&&ie.fog===!0&&O.refreshFogUniforms(Vt,Ie),O.refreshMaterialUniforms(Vt,ie,be,Ce,T.state.transmissionRenderTarget[E.id]),We.needsLights&&We.numLightProbeGrids>0){let Tt=b,Bt=0;for(let Jn of T.state.lightProbeGridArray)Jn.texture!==null&&(Tt.textures[Bt]=Jn.texture,Tt.min[Bt]=Jn.boundingBox.min,Tt.max[Bt]=Jn.boundingBox.max,Tt.resolution[Bt]=Jn.resolution,Bt++);for(let Jn in Tt)Tt[Jn].length=Bt;Vt.probesSH.value=Tt.textures,Vt.probesMin.value=Tt.min,Vt.probesMax.value=Tt.max,Vt.probesResolution.value=Tt.resolution}Ms.upload(z,Rc(We),Vt,de)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Ms.upload(z,Rc(We),Vt,de),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&pt.setValue(z,"center",oe.center),pt.setValue(z,"modelViewMatrix",oe.modelViewMatrix),pt.setValue(z,"normalMatrix",oe.normalMatrix),pt.setValue(z,"modelMatrix",oe.matrixWorld),ie.uniformsGroups!==void 0){let Tt=ie.uniformsGroups;for(let Bt=0,Jn=Tt.length;Bt<Jn;Bt++){let Lc=Tt[Bt];Ae.update(Lc,Xt),Ae.bind(Lc,Xt)}}return Xt}function Nd(E,W){E.ambientLightColor.needsUpdate=W,E.lightProbe.needsUpdate=W,E.sunLights.needsUpdate=W,E.sunLightShadows.needsUpdate=W,E.directionalLights.needsUpdate=W,E.directionalLightShadows.needsUpdate=W,E.pointLights.needsUpdate=W,E.pointLightShadows.needsUpdate=W,E.spotLights.needsUpdate=W,E.spotLightShadows.needsUpdate=W,E.rectAreaLights.needsUpdate=W,E.hemisphereLights.needsUpdate=W}function Ud(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(E,W,ue){let ie=le.get(E);ie.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),le.get(E.texture).__webglTexture=W,le.get(E.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ue,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,W){let ue=le.get(E);ue.__webglFramebuffer=W,ue.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(E,W=0,ue=0){pe=E,X=W,$=ue;let ie=null,oe=!1,Ie=!1;if(E){let Re=le.get(E);if(Re.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(z.FRAMEBUFFER,Re.__webglFramebuffer),ee.copy(E.viewport),fe.copy(E.scissor),te=E.scissorTest,Te.viewport(ee),Te.scissor(fe),Te.setScissorTest(te),G=-1;return}else if(Re.__webglFramebuffer===void 0)de.setupRenderTarget(E);else if(Re.__hasExternalTextures)de.rebindTextures(E,le.get(E.texture).__webglTexture,le.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let st=E.depthTexture;if(Re.__boundDepthTexture!==st){if(st!==null&&le.has(st)&&(E.width!==st.image.width||E.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(E)}}let Ue=E.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ie=!0);let Xe=le.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xe[W])?ie=Xe[W][ue]:ie=Xe[W],oe=!0):E.samples>0&&de.useMultisampledRTT(E)===!1?ie=le.get(E).__webglMultisampledFramebuffer:Array.isArray(Xe)?ie=Xe[ue]:ie=Xe,ee.copy(E.viewport),fe.copy(E.scissor),te=E.scissorTest}else ee.copy(ke).multiplyScalar(be).floor(),fe.copy(rt).multiplyScalar(be).floor(),te=se;if(ue!==0&&(ie=K),Te.bindFramebuffer(z.FRAMEBUFFER,ie)&&Te.drawBuffers(E,ie),Te.viewport(ee),Te.scissor(fe),Te.setScissorTest(te),oe){let Re=le.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+W,Re.__webglTexture,ue)}else if(Ie){let Re=W;for(let Ue=0;Ue<E.textures.length;Ue++){let Xe=le.get(E.textures[Ue]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ue,Xe.__webglTexture,ue,Re)}}else if(E!==null&&ue!==0){let Re=le.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Re.__webglTexture,ue)}G=-1};function Pc(E){let W=le.get(E);return(W.__readFormat!==E.format||W.__readType!==E.type)&&(W.__readFormat=E.format,W.__readType=E.type,W.__formatReadable=ze.textureFormatReadable(E.format),W.__typeReadable=ze.textureTypeReadable(E.type)),W}this.readRenderTargetPixels=function(E,W,ue,ie,oe,Ie,Ge,Re=0){if(!(E&&E.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ue=Ue[Ge],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){Te.bindFramebuffer(z.FRAMEBUFFER,Ue);try{let Xe=E.textures[Re],st=Xe.format,ct=Xe.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Re);let He=Pc(Xe);if(He.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=E.width-ie&&ue>=0&&ue<=E.height-oe&&z.readPixels(W,ue,ie,oe,ne.convert(st),ne.convert(ct),Ie)}finally{let Xe=pe!==null?le.get(pe).__webglFramebuffer:null;Te.bindFramebuffer(z.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(E,W,ue,ie,oe,Ie,Ge,Re=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ue=Ue[Ge],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(W>=0&&W<=E.width-ie&&ue>=0&&ue<=E.height-oe){Te.bindFramebuffer(z.FRAMEBUFFER,Ue);let Xe=E.textures[Re],st=Xe.format,ct=Xe.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Re);let He=Pc(Xe);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ht),z.bufferData(z.PIXEL_PACK_BUFFER,Ie.byteLength,z.STREAM_READ),z.readPixels(W,ue,ie,oe,ne.convert(st),ne.convert(ct),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let It=pe!==null?le.get(pe).__webglFramebuffer:null;Te.bindFramebuffer(z.FRAMEBUFFER,It);let Mt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Bh(z,Mt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ht),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ie),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ht),z.deleteSync(Mt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,W=null,ue=0){let ie=Math.pow(2,-ue),oe=Math.floor(E.image.width*ie),Ie=Math.floor(E.image.height*ie),Ge=W!==null?W.x:0,Re=W!==null?W.y:0;de.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,ue,0,0,Ge,Re,oe,Ie),Te.unbindTexture()},this.copyTextureToTexture=function(E,W,ue=null,ie=null,oe=0,Ie=0){let Ge,Re,Ue,Xe,st,ct,He,ht,It,Mt=E.isCompressedTexture?E.mipmaps[Ie]:E.image;if(ue!==null)Ge=ue.max.x-ue.min.x,Re=ue.max.y-ue.min.y,Ue=ue.isBox3?ue.max.z-ue.min.z:1,Xe=ue.min.x,st=ue.min.y,ct=ue.isBox3?ue.min.z:0;else{let pt=Math.pow(2,-oe);Ge=Math.floor(Mt.width*pt),Re=Math.floor(Mt.height*pt),E.isDataArrayTexture?Ue=Mt.depth:E.isData3DTexture?Ue=Math.floor(Mt.depth*pt):Ue=1,Xe=0,st=0,ct=0}ie!==null?(He=ie.x,ht=ie.y,It=ie.z):(He=0,ht=0,It=0);let yt=ne.convert(W.format),Wt=ne.convert(W.type),We;W.isData3DTexture?(de.setTexture3D(W,0),We=z.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(de.setTexture2DArray(W,0),We=z.TEXTURE_2D_ARRAY):(de.setTexture2D(W,0),We=z.TEXTURE_2D),Te.activeTexture(z.TEXTURE0),Te.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,W.flipY),Te.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Te.pixelStorei(z.UNPACK_ALIGNMENT,W.unpackAlignment);let $t=Te.getParameter(z.UNPACK_ROW_LENGTH),mt=Te.getParameter(z.UNPACK_IMAGE_HEIGHT),Ni=Te.getParameter(z.UNPACK_SKIP_PIXELS),Xt=Te.getParameter(z.UNPACK_SKIP_ROWS),Ir=Te.getParameter(z.UNPACK_SKIP_IMAGES);Te.pixelStorei(z.UNPACK_ROW_LENGTH,Mt.width),Te.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Mt.height),Te.pixelStorei(z.UNPACK_SKIP_PIXELS,Xe),Te.pixelStorei(z.UNPACK_SKIP_ROWS,st),Te.pixelStorei(z.UNPACK_SKIP_IMAGES,ct);let _i=E.isDataArrayTexture||E.isData3DTexture,Ui=W.isDataArrayTexture||W.isData3DTexture;if(E.isDepthTexture){let pt=le.get(E),Vt=le.get(W),En=le.get(pt.__renderTarget),Tt=le.get(Vt.__renderTarget);Te.bindFramebuffer(z.READ_FRAMEBUFFER,En.__webglFramebuffer),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Bt=0;Bt<Ue;Bt++)_i&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,le.get(E).__webglTexture,oe,ct+Bt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,le.get(W).__webglTexture,Ie,It+Bt)),z.blitFramebuffer(Xe,st,Xe+Ge,st+Re,He,ht,He+Ge,ht+Re,z.DEPTH_BUFFER_BIT,z.NEAREST);Te.bindFramebuffer(z.READ_FRAMEBUFFER,null),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(oe!==0||E.isRenderTargetTexture||le.has(E)){let pt=le.get(E),Vt=le.get(W);Te.bindFramebuffer(z.READ_FRAMEBUFFER,L),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,B);for(let En=0;En<Ue;En++)_i?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pt.__webglTexture,oe,ct+En):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pt.__webglTexture,oe),Ui?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Vt.__webglTexture,Ie,It+En):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Vt.__webglTexture,Ie),oe!==0?z.blitFramebuffer(Xe,st,Xe+Ge,st+Re,He,ht,He+Ge,ht+Re,z.COLOR_BUFFER_BIT,z.NEAREST):Ui?z.copyTexSubImage3D(We,Ie,He,ht,It+En,Xe,st,Ge,Re):z.copyTexSubImage2D(We,Ie,He,ht,Xe,st,Ge,Re);Te.bindFramebuffer(z.READ_FRAMEBUFFER,null),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ui?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(We,Ie,He,ht,It,Ge,Re,Ue,yt,Wt,Mt.data):W.isCompressedArrayTexture?z.compressedTexSubImage3D(We,Ie,He,ht,It,Ge,Re,Ue,yt,Mt.data):z.texSubImage3D(We,Ie,He,ht,It,Ge,Re,Ue,yt,Wt,Mt):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ie,He,ht,Ge,Re,yt,Wt,Mt.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ie,He,ht,Mt.width,Mt.height,yt,Mt.data):z.texSubImage2D(z.TEXTURE_2D,Ie,He,ht,Ge,Re,yt,Wt,Mt);Te.pixelStorei(z.UNPACK_ROW_LENGTH,$t),Te.pixelStorei(z.UNPACK_IMAGE_HEIGHT,mt),Te.pixelStorei(z.UNPACK_SKIP_PIXELS,Ni),Te.pixelStorei(z.UNPACK_SKIP_ROWS,Xt),Te.pixelStorei(z.UNPACK_SKIP_IMAGES,Ir),Ie===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&z.generateMipmap(We),Te.unbindTexture()},this.initRenderTarget=function(E){le.get(E).__webglFramebuffer===void 0&&de.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?de.setTextureCube(E,0):E.isData3DTexture?de.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?de.setTexture2DArray(E,0):de.setTexture2D(E,0),Te.unbindTexture()},this.resetState=function(){X=0,$=0,pe=null,Te.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var St=(i,e,t)=>new re(i,e,t),{smoothstep:Ql}=ui,di=20;function Ta(i,e){return{cuts:[-.302,-.074,.119,.306],slope:i.family?-.3:.23,width:(i.family?[0,.052,.064,.08,.096]:[0,.038,.047,.069,.073])[e],top:[0,.035,.043,.058,.052][e]}}var vx=i=>i.x,Tu=i=>i.y,jl=i=>i.z,ba=16,wa=32,ec=64;function Ma(i,e,t,n){let s=!1,r=!1;for(let l of i)for(let h of l)e(h)<t?s=!0:r=!0;if(!r)return[i,[]];if(!s)return[[],i];let o=[],a=[],c=[];for(let l of i){let h=[],f=[],u=l.at(-1),m=e(u)-t;for(let g of l){let v=e(g)-t;if(m<0!=v<0){let p=u.clone().lerp(g,m/(m-v));p.seam=n|u.seam&g.seam,h.push(p),f.push(p),c.push(p)}(v<0?h:f).push(g),u=g,m=v}h.length>2&&(h.interior=l.interior,o.push(h)),f.length>2&&(f.interior=l.interior,a.push(f))}if(c.length>=3){let l=St();for(let u of c)l.add(u);l.divideScalar(c.length);let h=e===jl?u=>Math.atan2(u.y-l.y,u.x-l.x):e===Tu?u=>Math.atan2(u.x-l.x,u.z-l.z):u=>Math.atan2(u.z-l.z,u.y-l.y);c.sort((u,m)=>h(u)-h(m));let f=[...c].reverse();f.interior=c.interior=n,o.push(c),a.push(f)}return[o,a]}function wu(i,e,t){let n=i%4;return e===ec?St(0,n===3?-1:1,0):e===ba?St(0,0,n===1?1:-1):e===wa?St(0,0,n===2?-1:1):St(1,t,-.14).normalize().multiplyScalar(e===1<<(i>>2)?1:-1)}function yx(i,e,t){let n=e.interior;if(!n&&!e.some((o,a)=>o.seam&e[(a+1)%e.length].seam))return e;let s=St(),r=[s];for(let o=0;o<e.length;o++){let a=e[o],c=e[(o+1)%e.length],l=a.seam&c.seam;if(s.add(a),r.push(a),!l)continue;let h=a.distanceTo(c);!n&&h>.009&&i.edges.push({a,b:c,id:t,bit:l,normal:wu(t,l,i.layout.slope)});let f=Math.ceil(h/i.pitch);for(let u=1;u<f;u++){let m=a.clone().lerp(c,u/f);m.seam=l,r.push(m)}}return s.divideScalar(e.length),n&&(s.seam=n,s.bend=wu(t,n,i.layout.slope).multiplyScalar(-.018)),r.push(r[1]),r}function Au(i,e){for(let{a:t,b:n,id:s,bit:r,normal:o}of i.edges){let a=t.distanceTo(n);if(a<.021||e()>.29)continue;let c=St().subVectors(n,t).normalize(),l=St().crossVectors(o,c).normalize(),h=St().lerpVectors(t,n,e.range(.31,.69)),f=e.range(.022,.067),u=Math.min(a*.47,e.range(.007,.022)),m=e.range(-1.72,1.72),g=e.range(.81,2.4),v;for(let p=0;p<=5;p++){let d=[];for(let _ of[-1,1]){let S=p/5*(_===1?.79:1),b=S*g,A=_*u*.5*(1-S*.39),T=h.clone().addScaledVector(c,A).addScaledVector(o,-S*.008);T.seam=r,p&&(T.bend=St().addScaledVector(o,S*.008+f*Math.sin(b)/g).addScaledVector(l,f*(1-Math.cos(b))/g+A*Math.sin(S*m)).addScaledVector(c,A*(Math.cos(S*m)-1)),T.heat=p===5?.93:.22),d.push(T)}if(v){let _=[v[0],v[1],d[1],d[0]];i.poly(_,6910071,s,r),i.poly(_.reverse(),4539205,s,r)}v=d}}}function Eu(i,e){let{parts:t,cells:n,open:s}=i.breakup;for(let r of t){r.breaches=[];let o=i.model.edges.filter(a=>n[a.id]===r&&s[a.id]&a.bit);for(let a=0;a<i.rank*6&&o.length&&r.breaches.length<i.rank;a++){let c=e.pick(o),l=St().lerpVectors(c.a,c.b,e.range(.13,.87));if(r.breaches.some(u=>u.point.distanceTo(l)<.052))continue;let h=c.normal.clone().addScaledVector(St(e()-.5,e()-.5,e()-.5),.68).normalize(),f=r.start+r.breaches.length*e.range(.38,.93)+e.range(.03,.29);r.breaches.push({point:l,n:h,delay:f,seed:Math.floor(e()*150),size:e.range(.58,1.37)})}r.breaches.length&&r.fire.copy(r.breaches[0].point)}}function Cu(i,e,t,n){let{cuts:s,width:r,top:o,slope:a}=i.layout,c=h=>vx(h)+a*h.y-.14*h.z;function l(h,f){for(let u of h)i.poly(yx(i,u,f),u.interior?2697002:t,f,u.interior)}if(n.length===2&&n[1][0]-n[0][0]<.061&&n[0][3]<.048&&n[0][4]<.066){let h=n[0],f=n[1],u=(h[0]+f[0])*.5,m=(h[1]+f[1])*.5,g=(h[2]+f[2])*.5,v=0;for(;v<4&&u+a*m-.14*g>s[v];)v++;l(e,v*4+(g<-r?1:g>r?2:m>o?3:0));return}for(let h=0;h<5&&e.length;h++){let[f,u]=h===4?[e,[]]:Ma(e,c,s[h],1<<h);if(e=u,!f.length)continue;let[m,g]=Ma(f,jl,-r,ba),[v,p]=Ma(g,jl,r,wa),[d,_]=Ma(v,Tu,o,ec);l(d,h*4),l(m,h*4+1),l(p,h*4+2),l(_,h*4+3)}}function Mx(i,e,t,n,s){let r=e*4+t;return i==="core"?e===1?r+1:e===0?t===0?0:t:e===2&&t!==0?r+1:e===4&&t===n&&s?17:19:i==="drive"?e===0?t===n||s?r+1:1:e===1&&(t===n||t===3)?r+1:0:i==="fuel"?t===n&&e>=1&&e<=3?s?e:1:t===3&&e===2?12:e===4&&s?15:0:e<2?t===3&&s?5:0:e===4?t===n?17:18:t===0&&!s?8:r+1}function Ru(i,e){let t=Ta(i.f,i.rank),n=e()<.5?1:2,s=e()<.5,r=new Map,o=[],a=i.failure==="core"&&i.rank>=3,c=[-.514,...t.cuts,.524],l=St(-.19,0,0),h=i.failure==="drive"?-.37:i.failure==="magazine"?.16:a?-.19:.04,f=St(h,.018,a?0:(n===1?-1:1)*t.width*.55),u=a?.86:i.failure==="magazine"?1.32:i.failure==="drive"?1.1:.91;for(let p=0;p<di;p++){let d=p>>2,_=p%4,S=Mx(i.failure,d,_,n,s),b=r.get(S);b||(b={id:S,min:St(1,1,1),max:St(-1,-1,-1),center:St(),offset:St(),q:new et,fall:a&&d===1},r.set(S,b));let A=t.width,T=i.f.family?A*2.7:A*2.05;b.min.min(St(c[d],_===3?t.top:-.061,_===1?-T:_===2?A:-A)),b.max.max(St(c[d+1],_===3?.136:t.top,_===1?-A:_===2?T:A)),o.push(b)}let m=[...r.values()];for(let p of m){let d=St().subVectors(p.max,p.min);p.center.lerpVectors(p.min,p.max,.5),p.radius=.5*d.length(),p.half=d.x*.5,p.wide=d.z*.5,p.high=d.y*.5;let _=Math.max(.15,d.x*.78+d.z*.95+d.y*.42),S=St().subVectors(p.center,f);S.y*=2.6,S.z*=1.53,S.add(St(e.range(-.085,.085),e.range(-.096,.096),e.range(-.057,.057))).normalize(),p.drift=S.multiplyScalar(u*e.range(.035,.073)/_),p.axis=St(e()-.5,e()-.5,e()-.5).normalize(),p.spin=e.range(.066,.163)/_,p.start=.064+p.center.distanceTo(f)*.24+e.range(.024,.121),i.failure==="magazine"&&(p.start+=Math.max(0,.23-p.center.x)*.58),p.duration=e.range(1.05,1.8),p.jet=St(e()-.5,e()-.5,e()-.5).normalize(),p.after=p.start+e.range(.35,1.89),p.impulse=p.fall||e()<.32?0:u*e.range(.011,.038)/_,p.twist=new et,p.fire=p.center.clone().addScaledVector(p.jet,-Math.min(.068,p.radius*.41)),p.field=l,p.warped=a,p.dead=!1}let g=new Uint8Array(di);function v(p,d,_){o[p]!==o[d]&&(g[p]|=_,g[d]|=_)}for(let p=0;p<di;p++)p+4<di&&v(p,p+4,1<<(p>>2)),p%4===0&&(v(p,p+1,ba),v(p,p+2,wa),v(p,p+3,ec),v(p+3,p+1,ba),v(p+3,p+2,wa));i.breakup={parts:m,cells:o,core:a,source:f,energy:u,open:g}}var Sa=St();function tc(i,e){for(let t of i.breakup.parts){let n=Math.max(0,e-t.start),s=1-Math.exp(-n*14),r=s*.86+.69*Math.log1p(n*1.93)+n*.053,o=Math.max(0,e-t.after),a=t.impulse*(1-Math.exp(-o*8)+o*.079);if(t.q.setFromAxisAngle(t.axis,t.spin*(s*.78+Math.log1p(n*2.83)+n*.21)),a&&t.q.multiply(t.twist.setFromAxisAngle(t.jet,a*3.1)),Sa.copy(t.center).addScaledVector(t.drift,r).addScaledVector(t.jet,a),t.warped)if(t.fall){let c=Ql(n,.38,t.duration);Sa.lerp(t.field,c),t.dead=c>=1}else{let c=Ql(n,.34,1.7)*(1-Ql(n,2.52,4.95));Sa.lerp(t.field,c*.22)}t.offset.copy(t.center).applyQuaternion(t.q).negate().add(Sa)}}function nc({cuts:i,width:e,top:t,slope:n},s){let r=0;for(;r<4&&s.x+n*s.y-.14*s.z>i[r];)r++;return r*4+(s.z<-e?1:s.z>e?2:s.y>t?3:0)}function Iu(i,e){return i.breakup.cells[nc(Ta(i.f,i.rank),e)]}var fi=(i,e,t)=>new re(i,e,t),{smoothstep:Sx}=ui,wn=.86;function sc(i,e,t){let n=t&&Number.isFinite(i.die);return{center:t?n?fi(.204,.006,0):fi(.204,.038,.123):fi(-.19,0,0),time:e,radius:n?.181:t?.174:.165,bow:n?{pos:fi(),rot:new et,length:i.length}:null}}function bs(i,e){return i.radius*Sx(e-i.time,0,wn)}function Tn(i,e,t){let n=i.breach;return!!n&&t>n.time&&(e.distanceToSquared(n.center)<bs(n,t)**2||n.bow&&t>=n.time+wn&&e.x>n.center.x)}var bx=fi(.56,.82,-.48).normalize(),ic=new et;function Lu(i,e){let{bow:t,time:n}=i.breach,s=Math.max(0,e-n-wn),r=s-.7*(1-Math.exp(-s/.7)),o=.21*Math.log1p(r*.89)+.022*r;ic.setFromAxisAngle(bx,o),t.rot.copy(i.rot).multiply(ic),t.pos.set(-.42,0,0).applyQuaternion(ic),t.pos.x+=.42+.009*r,t.pos.y+=.018*r,t.pos.z+=.011*r,t.pos.multiplyScalar(i.length).applyQuaternion(i.rot).add(i.pos)}function Du(i,e){let t=i.breach,n=t.sites=[];if(i.model.rim.length)for(let s=0;s<320&&n.length<26;s++){let{point:r,zone:o}=e.pick(i.model.rim);if(n.some(l=>l.point.distanceToSquared(r)<.025**2))continue;let a=t.center.clone().sub(r).normalize();a.addScaledVector(fi(e()-.5,e()-.5,e()-.5),.85).normalize();let c=wn+(i.rank===4?.242:.115)*n.length+e.range(0,.35);n.push({point:r,n:a,zone:o,delay:c,seed:Math.floor(e()*150),size:e.range(.34,.79)})}}function Pu(i,e){for(let{a:t,b:n,box:s}of i){if(!s.containsPoint(e))continue;let r=(e.x-t[0].x)/(n[0].x-t[0].x),o=!0,a=0,c=0;for(let l=0;l<=t.length;l++){let h=l%t.length,f=t[h].y+(n[h].y-t[h].y)*r-e.y,u=t[h].z+(n[h].z-t[h].z)*r-e.z;if(a*u-c*f<0){o=!1;break}a=f,c=u}if(o)return!0}return!1}function Nu(i,e){let{radius:t,center:n}=e,s=new ai(t,112,64),r=s.attributes.position,o=s.index.array,a=[],c=[],l=i.sections;for(let u=0;u<r.count;u++){let m=fi().fromBufferAttribute(r,u).add(n);m.inside=Pu(l,m),a.push(m)}let h=fi();function f(u,m){let g=fi(),v=0,p=1;for(let d=0;d<7;d++){let _=(v+p)*.5;g.lerpVectors(u,m,_),Pu(l,g)===u.inside?v=_:p=_}return g}for(let u=0;u<o.length;u+=3){let m=a[o[u]],g=a[o[u+2]],v=a[o[u+1]];if(!m.inside&&!g.inside&&!v.inside)continue;let p=[],d=v,_;for(let b of[m,g,v])b.inside!==d.inside&&(_=f(d,b),p.push(_)),b.inside&&p.push(b),d=b;let S=nc(i.layout,h.copy(m).add(g).add(v).divideScalar(3));_&&c.push({point:_,zone:S}),i.poly(p,4535603,-1-S)}return s.dispose(),c}var{smoothstep:Yn,clamp:wx}=ui,rc=(i,e,t)=>new re(i,e,t),Tx=["guns","shield","drive","command"];function Ax(i){let e=i.f.family,t=i.rank===4,n=e?(t?.303:.266)*.73*i.f.arm:t?.135:.128,s=[[e?.019:.017,n],[.136,0],[-.374,0],[t?-.19:-.239,t&&!e?-.042:0]];return Object.fromEntries(Tx.map((r,o)=>{let[a,c]=s[o];return[r,{key:r,x:a,z:c,radius:o===0?.054:.072,hits:[],down:1/0}]}))}function Ea(i,e){let t=100;for(let n of i.hits)n.end<=e&&(t-=n.damage);return Math.max(0,t)}function Ex(i,e,t){if(i.systems)return Object.values(i.systems).find(n=>(e-n.x)**2+(t-n.z)**2<=n.radius**2)}function xr(i,e){return e>=i.link.down||e>=i.f.blackout}function Fu(i,e){i.raids=[],i.highlights=[];for(let r of i.fleets){r.blackout=1/0;for(let[l,h]of r.ships.entries()){h.rank>=3&&(h.systems=Ax(h));let f=l%3,u=r.ships[1+f];h.maneuver={wing:f,flank:Math.sign(u.origin.z)||1,start:25+f*4,turn:e.range(0,4),retreat:1/0,dodges:[]}}for(let l of r.ships)l.link=l.rank>=3?l.systems.command:r.ships[1+l.maneuver.wing].systems.command;let o=(l,h)=>l.origin.z-h.origin.z,a=r.ships.filter(l=>l.rank===2).sort(o),c=r.ships.filter(l=>l.rank===1).sort(o);for(let[l,h]of a.entries()){h.maneuver.flank=Math.sign(h.origin.z)*r.sign||1;for(let f=0;f<2;f++){let u=c[2*l+f],m=u.maneuver;u.link=h.link,m.lead=h,m.flank=h.maneuver.flank,m.start=h.maneuver.start,m.slot=rc(h.origin.x-u.origin.x-r.sign*49,0,h.origin.z-u.origin.z+(f?32:-32))}}}let t=i.fleets[1-i.winner],n=i.fleets[i.winner];function s(r,o,a,c=!1){let l=i.fleets[1-r.f.side],h=r.systems[o],f=l.ships.filter(v=>v.rank<3&&v.die>a+1),u=f.length?e.pick(f):l.ships[0],m=a-e.range(4.9,7.3),g=Math.floor(e.range(36,59));for(let[v,p]of[[m,g],[a,100-g]]){let d={x:h.x+e.range(-.012,.012),z:h.z+e.range(-.009,.009)},_=Ex(r,d.x,d.z),S={gun:u,target:r,t:v-3.68,end:v,kind:"missile",at:d.x,bias:e.range(-.6,.6),side:e()<.5?-1:1,deck:d,system:_.key,damage:p};i.raids.push(S),_.hits.push(S),Ea(_,v)||(_.down=v)}o==="command"&&r.rank===4&&(r.f.blackout=h.down),o!=="drive"&&(r.maneuver.retreat=Math.min(r.maneuver.retreat,h.down+1.6)),c&&i.highlights.push(h.hits.at(-1))}s(t.ships[1],"shield",38.6,!0),s(n.ships[2],"guns",46.1,!0),s(t.ships[2],"drive",65.4,!0),s(t.ships[0],"command",84.3,!0),s(n.ships[3],"command",e.range(68,77)),s(t.ships[3],"guns",e.range(94,103)),s(t.ships[1],"drive",e.range(108,114)),s(n.ships[1],"shield",e.range(91,100));for(let r of i.fleets){let o=i.fleets[1-r.side];for(let[a,c]of r.ships.entries())if(!(c.rank===4||c.die<38)&&(a%3===0||a===1)){let l=a===1?32.8+r.side*.5:e.range(29,Math.min(83,c.die-2));if(l>=c.systems?.drive.down)continue;let h=e()<.5?-1:1,f=rc(0,h*(7+c.length*.134),h*(19+c.length*.31));c.maneuver.dodges.push({end:l,side:h,evasion:f}),i.raids.push({gun:o.ships[0],target:c,kind:"missile",t:l-4.1,end:l,side:h,bias:e.range(-.5,.5),at:0,miss:f})}for(let a of r.squadrons)if(a.mission=a.index%3===1?"escort":a.index%3===2?"hunt":"strike",a.mission==="hunt"&&(a.prey=o.squadrons[a.index-1]),r===t&&a.index>=23)for(let c of a.members)c.die=e.range(160.1,163.7)}i.raids.sort((r,o)=>r.t-o.t)}function Uu(i,e,t){let n=i.maneuver,s=i.f.sign,r=n.flank,o=i.rank<3,a=Yn(e,n.start,n.start+26),c=Yn(e,n.start+28,n.start+59),l=Yn(e,Math.min(i.link.down,i.f.blackout),Math.min(i.link.down,i.f.blackout)+12),h=Yn(e,n.retreat,n.retreat+22),f=Yn(e,25+n.turn,43+n.turn)*(1-Yn(e,77,108)),u=o?1:i.rank===3?.58:.15;if(n.slot){let v=Yn(e,19,44)*(1-Yn(e,n.lead.die,n.lead.die+10))*(1-l);t.addScaledVector(n.slot,v),t.x-=s*.21*e*v,t.z+=s*e*(1.03*Math.sin(i.yaw)-.82*Math.sin(n.lead.yaw))*v}t.x+=s*(u*(68*a+21*c)-h*(i.rank===4?33:81)),t.z+=s*r*u*(91*a-134*c),t.z+=l*u*39*Math.sin(i.phase),t.x+=l*u*29*Math.cos(i.phase);let m=0;for(let{end:v,side:p,evasion:d}of n.dodges){let _=e-v;if(_<-3.8||_>6)continue;let S=Yn(_,-3.8,0)*(1-Yn(_,0,6));t.addScaledVector(d,S),m+=p*.31*S}return{yaw:(o?r*(.59*c-.38*a)+l*.54*Math.sin(i.phase):f*(i.rank===4?.78:1.04)+l*.32*Math.sin(i.phase))+h*.54,bank:m+.19*r*Math.sin(a*Math.PI)*u}}var Aa=rc();function Ou(i,e,t,n){let s=i.systems?.drive.down??1/0,r=Math.max(0,e-s),o=e-r,a=Uu(i,o,t.setScalar(0));if(Uu(i,o-.05,Aa.setScalar(0)),Aa.subVectors(t,Aa).multiplyScalar(20),n.add(Aa),e>s){t.addScaledVector(n,r);let c=r-1.6*(1-Math.exp(-r/1.6));a.yaw+=.087*c,a.bank+=.18*Math.sin(c*.17)}return a}function Bu(i,e){for(let t of i.fleets){let n=i.fleets[1-t.side],s=new Map,r=new Map,o=i.events.filter(h=>h.gun.f===n&&h.gun.rank),a=0,c,l=0;for(let h of i.events){if(h.gun.f!==t||h.t<25||h.kill||h.kind==="gravity"||h.kind==="flak")continue;for(;l<o.length&&o[l].t<=h.t;){let u=o[l++];r.set(u.gun,u.t)}if(h.t>=a||!c||c.die<=h.end){a=h.t+e.range(5,9);let u=-1/0;for(let m of n.ships){if(m.die<=h.end)continue;let g=Object.values(m.systems||{}).filter(_=>Ea(_,h.t)<100).length,v=wx(1-(h.t-(s.get(m)??-100))/9,0,1),p=h.t-(r.get(m)??-100)<3?1.8:0,d=e()*3.6+m.rank*.35+g*.71+v+p+(m.rank===4?.62:0);d>u&&(u=d,c=m)}}let f=h.gun.rank?h.gun:h.gun.row.home;!c||c.die<=h.end||xr(f,h.t)||e()>.49||(h.target=c,h.focus=!0,s.set(c,h.t))}}i.events.push(...i.raids),i.events.sort((t,n)=>t.t-n.t)}var ae=(i,e,t)=>new re(i,e,t),{clamp:at,lerp:yM,smoothstep:Qe}=ui,Fn=Math.PI*2,zu=[1.73,27,56,112,208];function Cx(i){let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return e>>>0}function gt(i){let e=Cx(i),t=()=>{let n=e+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return t.pick=n=>n[Math.floor(t()*n.length)],t.range=(n,s)=>n+(s-n)*t(),t}var Rx=["Vesper","Arcadia","Kepler","Thalos","Sable","Tycho","Eidolon","Orion","Helion","Nereid","Kestrel","Aster","Oberon","Lysara","Varuna","Io","Rhea","Dione","Cygnus","Sirius","Selene","Altair","Lyra","Aurelia","Caelum","Bellatrix"],Ix=["Alcyone","Antares","Carina","Eos","Hadar","Hesperus","Sadr","Mirach","Nashira","Calypso","Castor","Pollux","Draco","Bellona","Carme","Elara","Cressida","Nysa","Hydrus","Zosma","Ishtar","Galatea","Tethys","Ariel","Umbriel","Rigel","Praxis","Talitha","Alcor","Athena","Canopus","Rigelus","Atlas","Acheron","Miranda","Charon","Artemis","Mizar","Triton","Halcyon","Achernar","Metis","Nix","Deneb","Cetus","Maia","Eris","Ioannes","Proteus","Hyperion","Ceres","Fornax","Perseus","Andromeda"],Px=["Reach","Rift","Prime","Gate","Expanse","Drift","Minor","Strait","Pass","Veil","Belt","IX","Rise","IV","Deep","Terminus"],ku=["Valkyr","Aquila","Solis","Lyrian","Orion","Argent","Cygnus","Axiom","Corvus","Altair","Pavo","Atlas","Nadir","Oryn","Hydra","Hyperion","Vega","Nova","Arcturus","Vesta"],Lx=["#86c6f4","#85b6ff","#80d7e5","#85ceee","#93afff"],Dx=["#ff9b60","#ed805d","#ffb46f","#ff7654","#f0844f"];function lc(){return Array.from(crypto.getRandomValues(new Uint8Array(4)),i=>i.toString(16).padStart(2,"0")).join("")}var _n=172,Ca=157,Vu=12.4,mi=.72;function _r(i,e){return e>i.depart?at((e-i.depart)/mi,0,1)**3*2400:-(at((i.arrive-e)/mi,0,1)**3)*(1150+i.length*2)}function Hu(i){let e=gt(i),t=gt(i+"/layout"),n=gt(i+"/names"),s=e.pick(Rx),r=(n()<.34?s:n.pick(Ix))+" "+e.pick(Px),o=e.pick(ku),a=e()<.5?0:1,c=e()<.5?1:0,l=[0,1].map(g=>({side:g,sign:1-g*2,name:g?e.pick(ku.filter(v=>v!==o)):o,light:e.pick(g?Dx:Lx),family:c^g,sweep:e.range(.65,1.3),arm:e.range(.82,1.14),fin:e.range(.85,1.35),ships:[],wings:[],squadrons:[]})),h={seed:i,name:r,fleets:l,winner:a,ships:[],fighters:[],kills:[],r:gt(i+"/sky")},f=0;for(let g of l){let v=g.sign,p=(S,b,A,T,x)=>{let w=zu[S]*t.range(.9,1.1),U={id:f++,f:g,rank:S,origin:ae(b*v,A,T*v),length:w,die:x,phase:t()*Fn,yaw:t.range(.09,.49),pos:ae(),rot:new et,vel:ae(),spin:t.range(.6,1.4)};return g.ships.push(U),h.ships.push(U),x<_n&&h.kills.push(U),U},d=a===g.side,_=p(4,-181,g.side?21:-12,86,d?1/0:Ca);_.yaw=.32,_.length=208,p(3,-255,57,-123,d?1/0:137),p(3,-187,-59,-69,d?118:107),p(3,-325,t.range(-64,-14),127,d?1/0:144);for(let S=0;S<7;S++){let b=S/7*Fn+.6*g.side;p(2,-t.range(155,345),Math.sin(b)*98+t.range(-12,12),Math.cos(b)*241,d&&S%3===0?1/0:27+14*S+t.range(0,12))}for(let S=0;S<14;S++){let b=S%2;p(1,-t.range(112,357),t.range(-105,99),-255+Math.floor(S/2)*87+b*42,d&&S%5===0?1/0:t.range(21,146))}for(let S=0;S<25;S++){let b={f:g,index:S,phase:t()*Fn,speed:t.range(.086,.172),high:t.range(24,92),range:t.range(72,235),y:t.range(-65,67),z:t.range(-204,204),bank:t.range(0,Fn),x:t.range(-97,95),cross:t.range(25,92),members:[]};for(let A=0;A<8;A++){let T=(A%2?1:-1)*Math.ceil(A/2),x={id:f++,f:g,row:b,k:A,wing:T,rank:0,pos:ae(),rot:new et,vel:ae(),phase:t()*Fn,length:zu[0]*t.range(.84,1.21),die:d&&t()<.48?1/0:t.range(12,154)};g.wings.push(x),b.members.push(x),h.fighters.push(x)}g.squadrons.push(b)}Object.assign(g.squadrons[0],{x:-34,y:18,z:159,high:19,phase:-.96,bank:.97,speed:.174,range:155,cross:58})}let u=gt(i+"/arrival");for(let g of l){for(let[v,p]of g.ships.entries()){let d=v===0?0:1+Math.floor((v-1)/5);p.arrive=(g.side?6.75:1.55)+(d?d*.65+u.range(-.19,.25):0)}for(let v of g.squadrons){v.launch=10.6+v.index*3.5+u.range(0,1.1),v.home=g.ships[v.index%4],v.side=v.index%2?1:-1;for(let p of v.members)p.arrive=v.launch+p.k*.17,p.die!==1/0&&(p.die=Math.max(p.die,p.arrive+u.range(14,32)))}}let m=gt(i+"/departure");for(let g of[...h.ships,...h.fighters])g.depart=g.die<_n?1/0:g.rank===4?168.1:g.rank?m.range(165.1,167.9):m.range(164.1,166.4);return Fu(h,gt(i+"/tactics")),Ux(h.ships),h.kills.sort((g,v)=>g.die-v.die),kx(h),Fx(h),h.events=Ox(h),Vx(h),Bu(h,gt(i+"/orders")),Bx(h),zx(h),h}var cc=new bn(0,0,0,"YXZ"),Nx=ae();function nn(i,e,t=i.pos){let{f:n,phase:s,origin:r,rank:o,yaw:a}=i,c=n.sign,l=[0,1.03,.82,.58,.47][o],h=Math.min(e,i.systems?.drive.down??1/0),f=s+h*.038,u=t===i.pos?i.vel:Nx;u.set(c*(l+.19*Math.cos(f)),.26*Math.cos(f*1.14),c*(.304*Math.sin(f)-l*Math.sin(a)));let m=Ou(i,e,t,u);return t.add(r),t.x+=c*(h*l+Math.sin(f)*5),t.z-=c*(h*l*Math.sin(a)+8*Math.cos(f)),t.y+=Math.sin(f*1.14)*6,t===i.pos&&i.rot.setFromEuler(cc.set(.035*Math.cos(f)+m.bank,a+(c<0?Math.PI:0)+.1*Math.sin(f)+m.yaw,.045*Math.sin(f*1.14))),t}function Ux(i){let e=[...i].sort((r,o)=>o.length-r.length),t=ae(),n=[],s=e.map(r=>{let o=[];for(let a=0;a<=Math.ceil(Math.min(_n,r.die));a++)nn(r,Math.min(a,r.die)),t.set(1,0,0).applyQuaternion(r.rot),o.push({x:r.pos.x,z:r.pos.z,y:r.pos.y,c:t.x,s:t.z});return o});for(let r=0;r<e.length;r++){let o=e[r],a=.56*o.length,c=(o.f.family?.35:.205)*o.length;n.length=0;for(let u=0;u<r;u++){let m=e[u],g=.56*m.length,v=(m.f.family?.35:.205)*m.length,p=.113*(o.length+m.length)+1.5,d=1/0,_=-1/0;for(let S=0;S<Math.min(s[r].length,s[u].length);S++){let b=s[r][S],A=s[u][S],T=A.x-b.x,x=A.z-b.z,w=Math.abs(b.c*A.c+b.s*A.s),U=Math.abs(b.c*A.s-b.s*A.c);Math.abs(T*b.c+x*b.s)>a+g*w+v*U+3||Math.abs(x*b.c-T*b.s)>c+v*w+g*U+3||Math.abs(T*A.c+x*A.s)>g+a*w+c*U+3||Math.abs(x*A.c-T*A.s)>v+c*w+a*U+3||(d=Math.min(d,A.y-b.y-p),_=Math.max(_,A.y-b.y+p))}d<_&&n.push([d,_])}let l=0,h=0;n.sort((u,m)=>u[0]-m[0]);for(let[u,m]of n)l>u&&l<m&&(l=m);n.sort((u,m)=>m[1]-u[1]);for(let[u,m]of n)h<m&&h>u&&(h=u);let f=l<-h?l:h;o.origin.y+=f;for(let u of s[r])u.y+=f}}var oc=ae(),ac=ae(),ws=ae();function Wu(i,e,t=i.pos){let{f:n,phase:s,row:r,wing:o}=i,a=n.sign,c=r.phase+e*r.speed-Math.abs(o)*.055,l=c*1.59+r.bank,h=s+e*.46;t.set((r.x+Math.sin(c)*r.range+Math.sin(h)*2.6)*a,r.y+Math.cos(l)*r.high+o*1.85+1.6*Math.cos(h),(r.z+r.cross*Math.sin(c*2+r.bank)+o*6.2+Math.cos(h)*4)*a);let f=e-i.arrive,u=r.home,m=Math.min(u.link.down,n.blackout,u.die),g=Qe(f,6,r.mission==="hunt"?18:13)*(1-Qe(e,m,m+7));if(g>0&&r.mission==="escort"){let v=e*.171+r.bank+o*.046;ws.set(Math.cos(v)*(u.length*.61+37)-Math.abs(o)*4,18+10*Math.sin(v*2)+o*2.7,r.side*(u.length*.33+28)+Math.sin(v)*23+o*4.4),t.lerp(ws.applyQuaternion(u.rot).add(u.pos),g)}else if(g>0&&r.mission==="hunt"){let v=r.prey.members[i.k],p=e-1.05-Math.abs(o)*.19,d=g*(1-Qe(p,v.die,v.die+8));p>v.arrive&&d>0&&(tn(v,Math.min(p,v.die),ws),ws.y+=5+o*1.45,ws.z+=o*2.7,t.lerp(ws,d),t.y+=Math.sin(d*Math.PI)*(36+o*3))}if(e>m){let v=Qe(e,m,m+9);t.z+=v*o*13,t.y+=v*Math.sin(s)*31,e>n.ships[0].die&&(t.x-=a*6*(e-n.ships[0].die)**2)}if(f<8&&(vt(u,-.06,.018,r.side*(u.f.family?.274:.18),oc),ac.set(1,.06,r.side*.42).applyQuaternion(u.rot),oc.addScaledVector(ac,Math.max(0,f)*21),t.lerp(oc,1-Qe(f,1,8))),t===i.pos){let v=i.vel.set(a*(Math.cos(c)*r.range*r.speed+1.196*Math.cos(h)),-Math.sin(l)*r.high*r.speed*1.59-.736*Math.sin(h),a*(r.cross*Math.cos(c*2+r.bank)*2*r.speed-1.84*Math.sin(h)));f<8&&v.lerp(ac.multiplyScalar(21),1-Qe(f,1,8)),i.rot.setFromEuler(cc.set(.58*Math.sin(l)+.14*Math.sin(h),Math.atan2(-v.z,v.x),Math.atan2(v.y,Math.hypot(v.x,v.z))))}return t}var xn=6,An=ae(),pi=ae(),Gu=ae();function Fx(i){let e=[],t=ae(),n=ae(),s=ae(),r=ae(),o=ae();i.collisions=[];let a=_n*xn+2;for(let c of i.fighters)c.path=new Float32Array(a*3),c.first=Math.ceil(c.arrive*xn),c.avoid=0,c.last=0,c.dodge=0;for(let c of i.ships)c.axis=ae();for(let c=0;c<a;c++){let l=c/xn;for(let h of i.ships)nn(h,Math.min(l,h.die)),h.axis.set(1,0,0).applyQuaternion(h.rot),l>=h.die&&tc(h,l-h.die);e.length=0;for(let h of i.fighters){if(c<h.first||c>Math.ceil(h.die*xn))continue;Wu(h,l,t),c===h.first&&t.toArray(h.path,c*3),An.fromArray(h.path,Math.max(c-1,h.first)*3),pi.copy(t),pi.y+=h.avoid,r.subVectors(pi,An).clampLength(0,10),h.avoid*=.93,h.dodge*=.75;let f=null;for(let u of i.ships){let m=u.length;if(t.distanceToSquared(u.pos)>(m*.84+36)**2||u===h.row.home&&l-h.arrive<1.6)continue;let v=Math.max(0,l-u.die)?u.breakup.parts:null;for(let p=0;p<(v?.length||1);p++){let d=v?.[p];if(d?.dead)continue;let _=d?d.half:.49;d?(o.set(1,0,0).applyQuaternion(d.q).applyQuaternion(u.rot),s.copy(d.center).applyQuaternion(d.q).add(d.offset).multiplyScalar(m).applyQuaternion(u.rot).add(u.pos)):(o.copy(u.axis),s.copy(u.pos)),n.subVectors(pi,s);let S=n.dot(o),b=(d?d.wide:u.f.family?.276:.18)*m+2,A=(d?d.high:.12)*m+2;if(Math.abs(S)>m*_+29)continue;n.addScaledVector(o,-at(S,-m*_,m*_));let T=Math.hypot(n.x,n.z);if(T>b+24||Math.abs(n.y)>A+24)continue;let x=Math.sign(n.y)||1,w=Math.max(0,A+9-Math.abs(n.y))*(1-Qe(T,b,b+24)),U=Math.min(h.row.mission==="hunt"?7:4.4,w);if(h.avoid+=x*U,T<b&&Math.abs(n.y)<A){let R=Math.max(0,A-Math.abs(n.y)-U);if(R>4.5&&Math.abs(r.y)>3.6&&l-h.arrive>3&&T<b*.77){f=u;break}h.avoid+=x*R}}if(f)break}t.y+=h.avoid;for(let u of e){if(u.die<=l||u.row===h.row)continue;let m=t.x-u.pos.x,g=t.y-u.pos.y,v=t.z-u.pos.z;if(m*m+g*g+v*v>289)continue;let p=3*Math.max(c-1,u.first);s.set(An.x-u.path[p],An.y-u.path[p+1],An.z-u.path[p+2]),n.set(m,g,v).sub(s);let d=n.lengthSq(),_=at(-s.dot(n)/Math.max(1e-4,d),0,1),S=s.addScaledVector(n,_).length();if(S<1.32&&d>7&&l-h.arrive>1&&l-u.arrive>1){t.lerp(An,1-_),u.die=l,u.pos.copy(t),t.toArray(u.path,c*3),f=u;break}if(S<5){let b=(g<0?-1:1)*(5-S)*.65;h.avoid+=b,t.y+=b}}f&&(h.die=l,h.collision=!0,i.collisions.push({t:l,other:f,u:h,pos:t.clone(),velocity:r.clone().multiplyScalar(xn)})),h.pos.copy(t),t.toArray(h.path,c*3),e.push(h)}}}function tn(i,e,t=i.pos){if(!i.path)return Wu(i,e,t);let n=at(e*xn,i.first,Math.ceil(i.die*xn)),s=Math.min(Math.floor(n),_n*xn),r=Math.max(i.first,s-1),o=Math.min(s+1,Math.ceil(i.die*xn));if(An.fromArray(i.path,s*3),pi.fromArray(i.path,o*3),t.lerpVectors(An,pi,n-s),t===i.pos){An.fromArray(i.path,r*3);let a=i.vel.subVectors(pi,An).multiplyScalar(xn/Math.max(1,o-r));if(o>s){let c=Math.min(o+1,Math.ceil(i.die*xn),_n*xn+1);An.fromArray(i.path,s*3),pi.fromArray(i.path,c*3),Gu.subVectors(pi,An).multiplyScalar(xn/(c-s)),a.lerp(Gu,n-s)}i.rot.setFromEuler(cc.set(.53*Math.sin(i.row.bank+e*.29)+.15*Math.sin(i.phase+e*.46),Math.atan2(-a.z,a.x),Math.atan2(a.y,Math.hypot(a.x,a.z))))}return t}function Xu(i,e){for(let t of i.ships)nn(t,Math.min(e,t.die)),t.breach?.bow&&Lu(t,e),e>=t.die&&tc(t,e-t.die);for(let t of i.fighters)tn(t,Math.min(e,t.die))}function Ox(i){let e=gt(i.seed+"/guns"),t=[];for(let n of i.fleets){let s=i.fleets[1-n.side];for(let r of[...n.ships,...n.wings.filter(o=>o.k===0)]){let o=r.rank>0,a=Math.max(Vu,r.arrive+4)+(r.rank===4?n.side*1.52:e()*9.7);for(;a<Math.min(r.die,Ca);){let c=e(),l=o?a===Vu?n.family?"lance":"rail":n.family?c<.22?"ion":c<.4?"lance":c<.49?"missile":"plasma":c<.19?"missile":c<.38?"flak":c<.6?"rail":"cannon":"bolt",h=l==="lance"?.82:l==="missile"?e.range(2.9,4.7):l==="rail"?.34:e.range(.65,1.17),f=l==="flak"?s.wings.filter(m=>m.arrive+3<a&&m.die>a+h):s.ships.filter(m=>m.die>a+h),u=e.pick(f);u&&a+h<r.die&&(o||e()<.51)&&t.push({t:a,end:a+h,gun:r,target:u,kind:l,side:e()<.5?-1:1,at:e.range(-.39,.38),bias:e.range(-1,1)}),a+=o?e.range(5.2,10)/(1+.16*r.rank):e.range(3.2,6.3)}}}for(let n of i.kills){let s=i.fleets[1-n.f.side].ships.find(r=>r.die>n.die);s&&t.push({t:n.die-(s.f.family?1.31:.56),end:n.die,gun:s,target:n,kind:s.f.family?"lance":"rail",side:1,at:0,bias:.1,kill:!0})}return t.filter(n=>n.kill||!t.some(s=>s.kill&&n.gun===s.gun&&n.end+.55>s.t&&n.t<s.end+.55)).sort((n,s)=>n.t-s.t)}function Bx(i){let e=ae(),t=ae();for(let n of i.events){let s=n.gun,r=s.row;if(!r||r.mission==="strike"||n.t<s.arrive+9||xr(r.home,n.t)||n.t>r.home.die)continue;tn(s,n.t),t.copy(s.vel).normalize();let o=r.prey?.members||i.fleets[1-s.f.side].wings,a=-1/0,c;for(let l of o){if(l.arrive>n.t||l.die<=n.end)continue;tn(l,n.end,e),e.sub(s.pos);let h=e.length(),f=t.dot(e.normalize());if(h<3||h>122||f<.35)continue;let u=f-h*.006;u>a&&(a=u,c=l)}c&&(n.target=c,n.intercept=!0,n.focus=!1)}}function zx(i){let e=gt(i.seed+"/batteries"),t=i.fleets.find(f=>!f.family).ships[0],n=i.fleets[1-t.f.side].ships[0],s=i.events.filter(f=>f.kill||f.gun!==t||f.t<13.75||f.t>24),r=i.fleets[1-t.f.side].ships.filter(f=>f.rank>=2&&f.die>26).sort((f,u)=>u.origin.y-f.origin.y)[0];s.push({t:18.46,end:19.44,gun:t,target:r,kind:"cannon",at:.22,bias:.5,side:1,featured:!0},{t:20.81,end:24.77,gun:t,target:n,kind:"missile",at:-.14,bias:.4,side:-1});let o=t.f.ships.filter(f=>f.rank<4&&f.die>23).sort((f,u)=>(f.origin.z-u.origin.z)*t.f.sign+.48*(u.origin.y-f.origin.y))[0];s.push({t:21.12,end:21.78,gun:o,target:n,kind:"rail",at:-.28,bias:.68,side:1,cover:!0});for(let f of[...s]){if(f.cover||f.gun.rank<2||f.kill||!["plasma","cannon","rail"].includes(f.kind)||!f.featured&&e()>.72||xr(f.gun,f.t))continue;let u=f.gun.rank>=3?3:2;f.mount=0,f.broadside=!0;for(let m=1;m<u;m++){let g=m*(f.featured?.255:.148);if(f.end+g>=Math.min(f.gun.die,f.target.die))break;s.push({...f,mount:m,t:f.t+g,end:f.end+g,at:at(f.at-m*.092,-.421,.424),bias:e.range(-1,1)})}}let a=ae(),c=ae(),l=ae(),h=new Set(i.collisions.flatMap(f=>[f.u,f.other]));for(let f of i.fighters){if(!isFinite(f.die)||h.has(f))continue;let u=f.die-.59;tn(f,f.die,a);let m=-1/0,g=null;for(let v of i.fleets[1-f.f.side].squadrons){let p=v.members[1+f.id%7];if(p.arrive+1>u||p.die<f.die)continue;tn(p,u),l.subVectors(a,p.pos);let d=l.length();if(d<3||d>275)continue;let _=v.prey===f.row&&!xr(v.home,u),S=c.copy(p.vel).normalize().dot(l.normalize())-d*.0018+(_?.18:0);S>m&&(g=p,m=S)}g&&m>.06&&s.push({gun:g,target:f,kind:"bolt",t:u,end:f.die,at:0,bias:.1,side:1,intercept:!0})}i.events=s.sort((f,u)=>f.t-u.t)}function kx(i){let e=gt(i.seed+"/reactors");i.wells=[];for(let t of i.kills)t.failure=t.rank===4?"magazine":e.pick(["drive","magazine","fuel","core"]),(t.die===107||t.die===137)&&(t.failure="core"),Ru(t,gt(i.seed+"/break/"+t.id)),t.failure==="core"&&t.rank>=3&&(nn(t,t.die),t.breach=sc(t,t.die+.09,!1),i.wells.push({t:t.die+.6,p:vt(t,-.19,0,0),radius:t.length*1.28,source:t}));i.torpedoTime=e.range(51,56)}function Vx(i){let e=i.fleets.find(l=>l.family),t=e.ships[0],n=i.fleets[1-e.side].ships[0],s=i.torpedoTime;nn(n,s),n.breach=sc(n,s,!0);let{x:r,y:o,z:a}=n.breach.center,c=vt(n,r,o,a);i.wells.push({t:s,p:c,radius:118,source:n,weapon:!0});for(let l of i.events)l.kill&&l.gun===t&&l.end>s-4&&l.t<s+1&&(l.gun=e.ships.find(h=>h!==t&&h.die>l.end));i.events=i.events.filter(l=>l.gun!==t||l.end<s-4||l.t>s+1),i.events.push({t:s-3,end:s,gun:t,target:n,kind:"gravity",side:1,at:.24,bias:.29,field:c}),i.events.sort((l,h)=>l.t-h.t),i.wells.sort((l,h)=>l.t-h.t)}function vt(i,e,t,n,s=ae()){return s.set(e,t,n).multiplyScalar(i.length).applyQuaternion(i.rot).add(i.pos)}function Ts(i,e){let t=0,n=i.length;for(;t<n;){let s=t+n>>1;i[s].t<e?t=s+1:n=s}return t}var As=`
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
`;function Yu(){let i=new Uint8Array(131072),e=gt("dust");for(let n=0;n<i.length;n+=2)i[n]=e()*256;for(let n=0;n<256;n++)for(let s=0;s<256;s++)i[2*(256*n+s)+1]=i[2*((s+37)%256+256*((n+17)%256))];let t=new Dn(i,256,256,Hn);return t.minFilter=t.magFilter=Dt,t.wrapS=t.wrapT=ii,t.needsUpdate=!0,t}var hc=`varying vec2 vUv;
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
}`,qx=[[1194090,5515861,14126454,3772372,1458538,12048356],[1196892,2504049,7058125,4896465,1524564,15325624],[1980003,6894152,13533018,15042117,8337188,16765094],[2702696,2959456,8946391,8752632,2828124,13485307],[1256801,2510967,12088135,4367359,1522541,12641023]],Yx=[[1,.82,.61],[.86,.85,.96],[1.18,.78,.49],[1.06,.81,.65],[.81,.845,1.035]];function Zx(i,e){let t=i.r,[n,s,r,o,a,c]=t.pick(qx).map(S=>new Ze(S)),l=t()<.43?1:0,h=ae(t.range(.79,.88),t.range(.018,.19),t.range(-.59,-.41)).normalize(),f=ae(t.range(.06,.34),t.range(.12,.34),-1).normalize(),u=t.range(-.41,.4),m=new $e().setFromMatrix4(new ft().makeRotationZ(u)),g=ae(Math.sin(u),Math.cos(u),t.range(.28,.65)).normalize(),v=t.range(.31,.445),p={randomMap:e,mist:n,dust:s,haze:r,tint:o,surface:a,cloud:c,planet:f,sun:h,tilt:m,ringN:g,angle:t.range(-.53,.61),offset:ae(t()*91,t()*73,t()*63),size:v,bands:l,dustBands:t.range(.39,.91),spin:0,seed:t()*49,moonSize:t.range(.042,.078),screenOutput:!1,moon:ae(.62,t.range(.13,.36),-.92).normalize(),moonB:ae(-.35,.028,-.93).normalize(),ringWidth:t.range(1.21,2.38)},d=gt(i.seed+"/system"),_=p.biome=Math.floor(d()*5);return _===1?(f.set(d.range(.11,.37),-.54,-1).normalize(),p.size=.61,p.dustBands=0,p.bands=0,p.moonSize*=.47,o.setHex(5683934),a.setHex(1524067),c.setHex(12445680),h.set(.64,.36,-.77).normalize()):_===2?(f.set(.22,.15,-1).normalize(),p.size=.357,p.dustBands=0,p.bands=0,n.setHex(6498595),r.setHex(15898964),o.setHex(14639141),a.setHex(1904657),c.setHex(5520178),h.set(.85,-.129,-.58).normalize(),p.moon.set(.82,.31,-.86).normalize()):_===3?(p.bands=1,p.size=.478,p.dustBands=.36,f.set(.76,.19,-1).normalize(),g.set(-.68,.64,.34).normalize(),h.set(.08,.14,-1).normalize(),p.moon.set(.28,-.04,-.83).normalize(),o.setHex(5427149),a.setHex(1201505),c.setHex(13691342),n.setHex(1459795),s.setHex(2385262),r.setHex(9025694)):_===4&&(f.set(.09,.086,-1).normalize(),p.size=.256,p.bands=1,p.dustBands=.91,g.set(.86,.43,.45).normalize(),p.moon.set(.76,.07,-.76).normalize(),h.set(.55,.38,-.88).normalize(),a.setHex(3297685),o.setHex(9159149),s.setHex(5582690),r.setHex(8816601)),_!==0&&(f.x+=d.range(-.126,.133),f.normalize(),p.size*=d.range(.86,1.17),h.y+=d.range(-.14,.073),h.normalize()),p.starColor=new Ze(...Yx[_]),p}function Jx({planet:i,size:e,sun:t,surface:n,tint:s,cloud:r,mist:o,dust:a,haze:c,starColor:l}){let h=t.clone().addScaledVector(i,-.74).add(ae(.04,.19,0)).normalize(),f=.5-.5*i.dot(h),u=v=>v.multiplyScalar(1/Math.max(.001,v.r,v.g,v.b)),m=u(s.clone().lerp(n,.33)).lerp(r,.2).multiplyScalar(e*e*(.29+.29*f)),g=u(o.clone().lerp(a,.48).lerp(c,.16)).multiplyScalar(.027);return{starColor:l,ambient:g,bounce:m,planet:i,limb:Math.sqrt(1-e*e)}}function Zu(i,e,t,n,s){let r=Zx(t,n),o=Object.fromEntries(Object.entries(r).map(([h,f])=>[h,{value:f}])),a=qu(e,o,Gx,s?2048:4096),c=qu(e,o,Hx,s?1024:2048);o.deepMap={value:a.texture},o.globe={value:c.texture};let l=new Et(new Ti(2,2,2),new Ct({uniforms:o,vertexShader:Wx,fragmentShader:Xx,side:Gt,depthWrite:!1,depthTest:!1}));return l.frustumCulled=!1,l.renderOrder=-9999,i.add(l),t.sun=r.sun,t.light=Jx(r),{update(h,f){o.spin.value=h*12e-5,o.screenOutput.value=f},dispose(){i.remove(l),l.geometry.dispose(),l.material.dispose(),a.dispose(),c.dispose()}}}var Ht=5988968,Es=8488325,Kx=10987682,Lt=3159612,Zn=1382686,Cs=527376,Pi=10123342,$x=7487539,Ju=11507330,uc=new Map,Qx=i=>i.isColor?i:(uc.has(i)||uc.set(i,new Ze(i)),uc.get(i)),vr=class{p=[];n=[];c=[];zone=[];nozzle=[];engines=[];mounts=[];solids=[];tear=[];edges=[];constructor(e,t){this.layout=e,this.pitch=t}poly(e,t,n=0,s=!1){let r=Qx(t),o=e[0],a=ae(),c=ae();for(let l=2;l<e.length;l++){let h=e[l-1],f=e[l];if(a.subVectors(h,o).cross(c.subVectors(f,o)),!(a.lengthSq()<1e-22)){a.normalize();for(let u of[o,h,f]){this.zone.push(n+32*s),this.p.push(u.x,u.y,u.z),this.n.push(a.x,a.y,a.z),u.bend?this.tear.push(u.bend.x,u.bend.y,u.bend.z,u.seam+(u.heat||0)*.5):this.tear.push(0,0,0,u.seam?u.seam+.5:0),this.c.push(r.r,r.g,r.b);let m=this.port;m?this.nozzle.push((u.y-m.y)/m.r,(u.z-m.z)/m.r):this.nozzle.push(4,4)}}}}loft(e,t,n=.61,s=8){let r,o=[],a=new rn,c=this.p.length/3;for(let l=0;l<e.length;l++){let[h,f,u,m,g,v=0]=e[l],p=[],d=Math.cos(v),_=Math.sin(v);for(let S=0;S<s;S++){let b=(S+.5)*Fn/s,A=Math.cos(b),T=Math.sin(b);s===8&&(A=Math.sign(A)*(Math.abs(A)>.6?1:n),T=Math.sign(T)*(Math.abs(T)>.6?1:n)),s===4&&(A=Math.sign(A),T=Math.sign(T)),A*=m*.5,T*=g*.5,p.push(ae(h,f+A*d-T*_,u+T*d+A*_))}for(let S of p)a.expandByPoint(S);if(!r)o.push([...p].reverse());else for(let S=0;S<s;S++){let b=(S+1)%s;o.push([r[S],r[b],p[b],p[S]])}if(r&&this.cut&&r[0].x!==h){let S=new rn().setFromPoints(r).union(new rn().setFromPoints(p));S.distanceToPoint(this.cut.center)<=this.cut.radius&&this.sections.push({a:r,b:p,box:S})}l===e.length-1&&o.push(p),r=p}if(this.layout)Cu(this,o,t,e);else for(let l of o)this.poly(l,t);this.solids.push({box:a,start:c,end:this.p.length/3})}box(e,t,n,s,r,o,a,c=0){this.loft([[e-s*.5,t,n,r,o],[e+s*.5,t,n,r,o]],a,c,c?8:4)}tube(e,t,n,s,r,o,a=10){this.loft([[e-s*.5,t,n,r,r],[e+s*.5,t,n,r,r]],o,0,a)}engine(e,t,n,s,r,o=!1){let a=o?18:16,c=(l,h,f,u)=>this.tube(e+s*l,t,n,s*h,s*f,u,a);this.loft([[e,t,n,s,s],[e+.54*s,t,n,s*.87,s*.87],[e+1.6*s,t,n,s*1.14,s*1.14]],Lt,0,a);for(let l=0;l<4;l++)c(.13+.22*l,.071,1.022-l*.016,l%2?Ht:Zn);c(0,.086,1.052,o?Pi:Es),c(-.032,.053,.91,Cs),this.port={y:t,z:n,r:.384*s},c(-.053,.035,.768,r.clone().multiplyScalar(1.33)),this.port=null,this.engines.push({x:e-.08*s,y:t,z:n,size:s})}finish(){let e=new un;for(let[t,n]of[["position",this.p],["normal",this.n],["color",this.c]])e.setAttribute(t,new At(n,3));return e.setAttribute("nozzle",new At(this.nozzle,2)),e.setAttribute("zone",new At(this.zone,1)),e.setAttribute("tear",new At(this.tear,4)),{geo:e,engines:this.engines,mounts:this.mounts,solids:this.solids,edges:this.edges,rim:this.rim}}};function jx(i,e,t,n){let s=i.box.bind(i),r=i.loft.bind(i),o=[0,.072,.088,.117,.127][t]*e.arm,a=[0,.052,.061,.084,.069][t],c=e.color.clone().lerp(new Ze(1,.92,.79),.64).multiplyScalar(2.6),l=n.pick([Es,Ht,6910071,7566186]),h=n.pick([$x,Pi,6046261]),f=t===3?.79:t===4?.58:.38,u=d=>a*(1-at((d-.09)*1.3,0,.54)),m=d=>o*(1-at((d+.08)*1.78,0,1)*(1-f));r([[-.458,0,0,a*1.32,o*1.2],[-.3,0,0,a*1.41,o*1.69],[.06,0,0,a*1.36,o*1.52],[.408,.001,0,a*.74,o*f*1.6],[.51,.005,0,a*.58,o*f*1.2]],Lt,.48),s(-.04,-a*.26,0,.9,a*.68,o*1.34,Zn,.71);for(let d=0;d<8;d++){let _=-.427+d*.112,S=_+.105,b=d===3&&t!==4?h:n.pick([l,l,Ht,Es]),A=(T,x)=>[T,-.002,0,u(T)*1.68*x,m(T)*1.81*x];r([A(_,.92),A(_+.007,1),A(S-.008,1),A(S,.896)],b,.63);for(let T of[-1,1]){let x=m(_)*.67*T;s(_+.048,u(_)*.666,x,.061,.014,.015,Lt);for(let w=0;w<4;w++)s(_+.024+w*.015,u(_)*.745,x,.008,.012,.014,w===1?Ht:Zn)}}for(let d of[-1,1]){for(let S=0;S<14;S++){let b=-.396+S*.054,A=m(b)*d;if(s(b,-.004,A*.89,.052,a*.32,.017,Cs),s(b,.008,A*.946,.051,.003,.012,Ht),S%3!==0&&s(b+.006,7e-4,A*.98,.026,.0018,.003,c),t>=2)for(let T=0;T<4;T++){let x=b-.021+T*.014;s(x,-.003,A*.99,.003,a*.24,.004,T%2?Ht:Lt)}}let _=o*d;r([[-.436,0,_*.95,.086,.073],[-.38,.004,_*.93,.113,.11],[-.21,.007,_*.98,.128,.116],[-.072,0,_*.85,.083,.073]],l,.54);for(let S=0;S<5;S++)s(-.393+S*.04,.009,_,.016,.105,.112,S===3?h:Lt,.64);for(let S=0;S<4;S++)s(-.282+S*.015,.069,_,.009,.006,.062,Zn);if(i.engine(-.495,0,_*.98,t===1?.051:.064,e.color),t>=2&&i.engine(-.49,-a*.41,_*.39,.04,e.color),t===4){for(let S of[-1,1])r([[-.18,S*.035,.128*d,.031,.083],[.025,S*.037,.134*d,.032,.089],[.31,S*.027,.098*d,.03,.063],[.417,S*.014,.067*d,.023,.057]],l,.77);r([[-.15,0,d*.118,.05,.058],[.31,0,d*.092,.04,.034]],Cs,.74);for(let S=0;S<11;S++){let b=-.145+S*.041,A=d*(.157-Math.max(0,b)*.1);s(b,0,A,.006,.081,.017,Ht),s(b+.015,.016,A,.012,.0017,.003,S%3?c:h),s(b+.014,-.017,A,.018,.002,.003,Lt)}s(.019,.053,_,.19,.012,.031,Lt)}else if(t===3){r([[-.15,0,d*.121,.093,.069],[.04,0,d*.134,.124,.086],[.26,0,d*.11,.089,.073],[.408,.005,d*.062,.03,.047]],Ht,.46);for(let S=0;S<5;S++)s(-.064+S*.061,.006,d*.142,.052,.104,.087,S===3?h:l,.53);s(.388,0,.062*d,.174,.091,.058,l,.47),s(.466,0,.062*d,.023,.094,.061,Lt,.47)}else t===2?(r([[-.17,-.014,d*.086,.073,.064],[.16,-.024,d*.084,.05,.056],[.31,-.019,d*.052,.024,.026]],Ht,.63),s(.034,-.025,d*.091,.052,.054,.062,h,.59)):r([[.136,0,d*.038,.055,.036],[.51,.006,d*.045,.027,.02]],Ht,.46)}i.engine(-.508,.009,0,t>2?.078:.058,e.color);let g=t===4?-.154:-.21,v=t===4?-.042:0;for(let d=0;d<5;d++){let _=g-d*.009,S=.018*d;s(_,a*.76+S,v,.216-d*.034,.024,.09-d*.011,d===3?Zn:d===4?Kx:l,.72),d===3&&s(_+.001,a*.76+S,v,.116,.0026,.061,c,.8)}for(let d=0;d<(t>=3?7:3);d++){let _=g-.046+n.range(-.034,.022),S=v+n.range(-.018,.018),b=n.range(.015,.074);s(_,a*.77+.063+b/2,S,.0023,b,.0017,Lt),s(_,a*.77+.061+b,S,.003,.0016,.009,Ht)}let p=t===1?23:t===2?54:t===3?122:204;for(let d=0;d<p;d++){let _=n.range(-.42,.373),S=n.range(-.57,.57)*m(_),b=u(_)*.79,A=n.range(.006,.061),T=n.range(.006,.019),x=n.range(.006,.021);s(_,b,S,A,x,T,n.pick([Zn,Lt,Ht,l])),d%3===0&&s(_,b+x*.5,S,A*.79,.0035,T*.46,d%6?Es:Cs),d%5===0&&s(_,-b,S,A,.016,T,Ht)}for(let d of[1,-1]){let _=t===4?.135:t===3?.128:.103,S=t===3?.107:t===4?.098:.085;for(let A of[1,-1]){let T=_*A;s(.017,d*(S-.055),T*.72,.087,.031,_*.95,Lt,.6),s(.017,d*(S-.045),T,.077,.055,.07,l,.47),s(.017,d*(S-.023),T,.067,.012,.063,Zn,.39),i.mounts.push([.017,d*S,T])}let b=u(.29)*.96+.031;s(.283,d*(b-.042),0,.113,.052,.082,Lt,.48),s(.283,d*(b-.026),0,.079,.019,.071,l,.55),i.mounts.push([.283,d*b,0])}}function e_(i,e,t,n){let s=i.loft.bind(i),r=n.pick([8742992,6705476,6444107,7493965]),o=n.pick([11179904,9864825,11116944]),a=3418920,c=1644827,l=[0,.136,.208,.266,.303][t]*e.arm,h=t===3?.081:t===1?.046:.062,f=e.fin,u=e.color.clone().multiplyScalar(2.79),m=v=>.014-.028*Math.cos(5*v),g=(v,p)=>[v,m(v),0,p*h*1.54,p*h*1.17];s([g(-.445,.1),g(-.35,.76),g(-.21,1.09),g(-.08,1.12),g(.09,.76),g(.28,.54),g(.42,.01)],c,.49,12);for(let v=0;v<18;v++){let p=-.362+v*.038,d=1.21-.9*Math.abs(p+.118)*1.64;s([g(p,d*.91),g(p+.008,d),g(p+.02,d*.95)],v%5===0?Pi:r,.52,10)}for(let v of[-1,1]){let p=n.range(.98,1.02),d=t===4?.514:t===3?.397:.48,_=(T,x=1,w=0)=>{let U=-.49+(d+.49)*T,R=Math.sin(Math.PI*T)**.76,N=.08+(t===1?.74:.81)*Math.sin(Math.PI*(.1+.83*T))**1.21,Y=v*(l*N*(1.17-.66*T)+.014),K=h*(-.34+Math.sin(5.57*T)*.55)*f+w,L=h*(.085+R*(1.35-.46*T))*x;return[U,K,Y*p,L,L*(1.36+.7*R)*e.sweep,v*(.42+.45*Math.sin(5*T))]},S=(T,x,w,U,R,N=0)=>{let Y=[];for(let K=0;K<=U;K++)Y.push(_(T+(x-T)*K/U,w*(K===0||K===U?.93:1),N));s(Y,R,.47,10)};S(0,1,.78,24,a);let b=t===1?5:t===2?7:10;for(let T=0;T<b;T++)if(S(T/b+.002,(T+1)/b-.004,1.06,4,T%4===0?r:o),S(T/b+.004,T/b+.012,1.09,2,T%3===1?Pi:a),T>0&&T<b-1){let x=_((T+.15)/b);for(let w=0;w<3;w++){let U=_((T+.14+.12*w)/b,.067,x[3]*.4),R=_((T+.22+.12*w)/b,.035,x[3]*.46);U[2]+=.34*x[4]*v,R[2]+=.34*x[4]*v,s([U,R],w===0&&T%3===0?u:c,.55,6)}}let A=_(.16);i.engine(A[0]-.035,A[1]-.016,A[2]*.86,t===1?.034:.044,e.color,!0);for(let T=0;T<(t===4?3:2);T++){let x=T*.106;s([[-.328+x,.001,v*.025,.055,.061],[-.288+x,.017,v*l*.39,.05,l*.72],[-.19+x,.01,v*l*.7,.041,l*.75],[-.128+x,.008,v*l*.73,.016,.04]],T?Lt:r,.52,10)}if(t>1&&(s([[-.193,-.014,v*.041,.057,.063],[-.042,.002,v*.075,.064,.061],[.08,.015,v*.072,.044,.042],[.267,.018,v*.055,.037,.026],[.526,.014,v*.036,.005,.006]],r,.47,10),s([[.073,.028,v*.071,.011,.021],[.277,.037,v*.056,.008,.014],[.49,.018,v*.04,.002,.003]],Pi,.55,8)),t>=3){let T=(t===3?.154:.22)*f;for(let x=0;x<(t===3?2:3);x++){let w=-.362+.071*x,U=T*(1-x*.17),R=v*(.041+.014*x);s([[w-.028,U,R+.046*v,.005,.005],[w+.024,U*.77,R+.041*v,.061,.014],[w+.08,U*.45,R+.026*v,.09,.028],[w+.142,.019,R,.064,.051],[w+.21,.007,R,.016,.022]],x===1?a:o,.42,8),s([[w-.029,U,R+.047*v,.003,.003],[w+.022,U*.86,R+.042*v,.014,.017],[w+.123,.035,R,.022,.023]],r,.43,6)}}if(t>=2){let T=(x,w,U)=>{let R=_(x),N=R[5],Y=w*R[3],K=U*R[4]*v;return R[1]+=Y*Math.cos(N)-K*Math.sin(N),R[2]+=K*Math.cos(N)+Y*Math.sin(N),R[3]=.0068,R[4]=.0048,R};for(let x=0;x<20;x++){let w=.18+x*.027,U=T(w,.23,.47),R=T(w+.026,.23,.47);s([U,R],c,.52,4);for(let N=0;N<3;N++){let Y=T(w+N*.006+.003,.23,.489),K=T(w+N*.006+.006,.23,.489);Y[3]=K[3]=.0016,s([Y,K],(x+N)%4?u:Pi,.58,4)}}for(let x=0;x<13;x++){let w=.22+x*.035,U=T(w,.495,.14),R=T(w+.023,.495,.14);U[4]=R[4]=.015,s([U,R],x%4?Lt:Pi,.45,4)}}}i.engine(-.428,0,0,h*.88,e.color,!0);for(let v of[1,-1]){for(let p of[1,-1]){let d=p*Math.max(.108,l*.73),_=h*1.41+.021;s([[-.074,-.005,d*.84,.055,.058],[-.011,v*(_*.39),d,.101,.082],[.057,v*(_*.47),d,.095,.064],[.149,-.033,d*.82,.023,.039]],r,.47,10),i.box(.019,v*(_-.03),d,.071,.036,.059,Lt,.49),i.mounts.push([.019,v*_,d])}s([[.186,.002,0,.026,.13],[.274,v*.016,0,.076,.124],[.34,.005,0,.024,.092]],a,.41,10),i.mounts.push([.268,v*.071,0])}}function t_(i,e,t){let n=i.loft.bind(i),s=e.family?Ju:Es,r=t?4:8;n([[-.445,0,0,.112,.206],[-.155,.008,0,.16,.212],[.542,.014,0,.021,.032]],Ht,.52,r);for(let o of[-1,1])e.family?n([[-.426,.073,o*.418,.019,.012],[-.22,.025,o*.255,.067,.312],[.02,-.005,o*.146,.079,.261],[.29,-.006,o*.12,.028,.081],[.43,0,o*.102,.004,.013]],s,.48,r):(n([[-.364,.002,o*.237,.038,.403],[.196,.013,o*.105,.028,.067]],s,.57,4),n([[-.462,.116,o*.144,.174,.021],[-.088,.035,o*.095,.068,.04]],Ht,.54,4)),t||(n([[-.433,.013,o*.112,.114,.117],[.11,.018,o*.099,.066,.059]],Lt,.52),i.box(-.243,.014,o*.111,.23,.112,.125,s,.53),i.box(-.446,.013,o*.112,.016,.064,.077,e.color.clone().multiplyScalar(4),.49),i.tube(.157,-.012,o*.19,.28,.018,Zn,6),i.engines.push({x:-.45,y:.013,z:o*.112,size:.076}));t||n([[-.154,.071,0,.047,.089],[.025,.086,0,.115,.126],[.258,.037,0,.034,.054]],Cs,.52)}function Ku(i,e,t,n=!1){let s=new vr(t?Ta(e,t):null,t>=3?.009:.016),r=gt(i.seed+"/yard/"+e.side+"/"+t);return s.cut=e.ships.find(o=>o.rank===t&&o.breach)?.breach,s.sections=[],t?e.family?e_(s,e,t,r):jx(s,e,t,r):t_(s,e,n),t&&Au(s,gt(i.seed+"/peel/"+e.side+"/"+t)),s.cut&&(s.rim=Nu(s,s.cut)),s.finish()}function $u(i){let e=new vr(!1),t=new vr(!1),n=i.family?.079:.072,s=i.family?Ju:Ht;function r(o,a,c,l){for(let h=0;h<20;h++){let f=(u,m)=>ae(a*Math.cos(u*Fn/20),o+m*c,a*Math.sin(u*Fn/20));e.poly([f(h,0),f(h,1),f(h+1,1),f(h+1,0)],l),e.poly([ae(0,o+c,0),f(h+1,1),f(h,1)],l)}}r(-.022,.031,.009,Lt),r(-.013,.028,.005,s),r(-.008,.026,.003,Zn),e.box(-.012,-.003,0,.025,.02,.048,s,.47);for(let o of[-1,1]){e.loft([[-.02,-.002,o*.022,.018,.009],[.002,0,o*.022,.031,.012],[.016,-.003,o*.022,.018,.009]],s,.6,8),e.box(-.014,.008,o*.019,.016,.004,.008,Lt);let a=o*.0097;t.tube(.012,0,a,.036,.014,Zn,10),t.tube(.026,0,a,.021,.015,i.family?Pi:Es,10),t.tube((n+.032)/2,0,a,n-.032,.008,Lt,10),t.tube(n-.006,0,a,.012,.011,Ht,10),t.tube(n,0,a,.003,.008,Cs,10);for(let c=0;c<10;c++){let l=h=>ae(n,Math.cos((h+.5)*Fn/10),Math.sin((h+.5)*Fn/10));t.poly([ae(n,0,0),l(c),l(c+1)],Lt,o<0?-91:-92)}}return{...t.finish(),base:e.finish(),barrel:n}}function Qu(){let e=new Uint8Array(4194304),t=gt("armour shop");function n(r,o,a,c,l,h,f){for(let u=0;u<c;u++)for(let m=0;m<a;m++){let g=4*((r+m&1023)+1024*(o+u&1023)),v=Math.min(m,a-m-1,u,c-u-1);e[g]=v===0?32:v===1?145:l,e[g+1]=v===0?39:v===1?Math.min(255,h+27):h,e[g+2]=f,e[g+3]=v===1?148:0}}for(let r=0;r<1024;){let o=Math.floor(t.range(17,70));for(let a=0;a<1024;){let c=Math.floor(t.range(37,194)),l=t.range(82,138),h=t.range(119,178);if(n(a,r,c,o,l,h,t.range(57,163)),c>75&&t()<.36&&n(a+6,r+5,Math.round(c*.34),o-10,81,h*.75,131),t()<.14)for(let f=0;f<8;f++)n(a+c-32+f*3,r+4,3,Math.floor(o*.55),130,58,98);if(t()<.76)for(let f of[4,c-6])for(let u of[4,o-6])n(a+f,r+u,2,2,34,41,98);a+=c}r+=o}for(let r=0;r<e.length;r+=4)e[r+1]=Math.min(255,Math.max(0,e[r+1]+t.range(-10,10))),e[r+3]=Math.min(255,e[r+3]+t()*42);let s=new Dn(e,1024,1024);return s.wrapS=s.wrapT=ii,s.generateMipmaps=!0,s.magFilter=Dt,s.minFilter=pn,s.anisotropy=4,s.needsUpdate=!0,s}function ju(i,e,t,n,s){let r=t===4?1536:t===3?1024:512,o=new ms(-.6,.6,.6,-.6,.18,3.8);o.position.copy(s).applyAxisAngle(ae(0,1,0),-(.3+n.side*Math.PI)).multiplyScalar(2),o.lookAt(0,0,0),o.updateMatrixWorld();let a=new ft().multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),c=new Nt(r,r,{minFilter:Rt,magFilter:Rt,depthTexture:new dn(r,r,en)}),l=new wi({side:Jt,colorWrite:!1}),h=new Et(e,l);h.frustumCulled=!1;let f=i.getRenderTarget(),u=i.xr.enabled;try{i.xr.enabled=!1,i.setRenderTarget(c),i.render(h,o)}finally{i.setRenderTarget(f),i.xr.enabled=u,l.dispose()}return{projection:a,target:c}}var n_=`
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
}`;function ed(i,e,t,n){return new Ct({vertexShader:n_,fragmentShader:i_,vertexColors:!0,uniforms:{...i,small:{value:t},sideColor:{value:n},shadowed:{value:!!e},shadow:{value:e?.projection||new ft},depthMap:{value:e?.target.depthTexture||null}}})}var td=[0,35,56,89,138],s_={bolt:5,cannon:15,plasma:17,lance:27,rail:31,ion:39},r_=4.5,o_=25;function a_(i,e){if(e>=i.systems?.shield.down)return 0;let t=td[i.rank],n=i.shieldLog.findLast(r=>r.at<=e);if(!n)return t;let s=Math.min(t,n.left+Math.max(0,e-n.at-r_)*t/o_);return n.left===0&&s<t*.23?0:s}var dc=new et,fc=ae(),yr=ae();function pc(i,e,t,n,s){let r=i.fieldSize;dc.copy(i.rot).invert(),yr.subVectors(e,i.pos).applyQuaternion(dc).divideScalar(i.length).divide(r),fc.subVectors(t,e).applyQuaternion(dc).divide(r).normalize();let o=yr.dot(fc),a=o*o-yr.lengthSq()+1;return a<0||yr.lengthSq()<1?!1:(n.copy(yr).addScaledVector(fc,-o-Math.sqrt(a)).normalize(),s.copy(n).divide(r).normalize(),n.multiply(r),!0)}function nd(i){for(let t of i.ships)t.shieldLog=[],t.fieldSize=t.f.family?ae(.615,.24,.425):ae(.61,.212,.274);let e=t=>t.kind==="lance"&&!t.kill?t.t:t.end;for(let t of[...i.events].sort((n,s)=>e(n)-e(s))){let n=t.target,s=t.system==="shield"&&t.end===n.systems.shield.down;if(!n.rank||!t.hit||t.kind==="missile"&&!s||t.end>n.die||t.t>=t.gun.die)continue;let r=e(t),o=a_(n,s?r-1e-6:r),a=s||t.kill||t.kind==="gravity";if(!o&&!a)continue;let c={...n,pos:ae(),rot:new et,vel:ae()};nn(c,r);let l=ae(),h=ae(),f=r===t.t?t.hit.local.clone().multiplyScalar(n.length).applyQuaternion(c.rot).add(c.pos):t.hit.end;if(!pc(c,t.hit.launch,f,l,h)){if(!a)continue;h.set(1,0,0),l.set(n.fieldSize.x,0,0)}let u=a?0:Math.max(0,o-s_[t.kind]),m={at:r,left:u,local:l,normal:h,collapse:u===0,deflect:!a,power:o/td[n.rank]};n.shieldLog.push(m),o&&(t.shield=m)}}var l_=`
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
}`;function id(i){let e=new ai(1,40,22),t=64,n=new Ct({vertexShader:l_,fragmentShader:c_,uniforms:{intensity:{value:1}},transparent:!0,blending:Gi,depthWrite:!1,side:Jt,forceSinglePass:!0}),s=new ri(e,n,t);s.frustumCulled=!1,s.renderOrder=8,i.add(s);let r=e.attributes,o=new ft,a=ae();for(let c of["strike","ink","radii","wave"]){let l=c==="wave"?4:3;e.setAttribute(c,new Nn(new Float32Array(t*l),l))}return{reset(c){s.count=0,n.uniforms.intensity.value=c?.53:.91},add(c,l,h,f,u){if(s.count>=t||f>1.38)return;let m=s.count++,g=c.f.color,v=c.fieldSize;s.setMatrixAt(m,o.compose(c.pos,c.rot,a.setScalar(c.length))),r.strike.setXYZ(m,h.x,h.y,h.z),r.ink.setXYZ(m,g.r,g.g,g.b),r.radii.setXYZ(m,v.x,v.y,v.z),r.wave.setXYZW(m,f,+l.collapse,l.power,+u)},upload(){if(s.count){s.instanceMatrix.needsUpdate=!0;for(let c of["strike","ink","radii","wave"])r[c].needsUpdate=!0}},dispose(){i.remove(s),e.dispose(),s.dispose(),n.dispose()}}}var an=new ps,Sr=ae(),br=ae(),wr=ae(),Mr=ae(),Rs=ae(),On=ae(),Is=ae(),h_=ae(1,0,0),cd=ae(.46,0,0),Ia=new et;function kt(i,e,t){return t.copy(e).multiplyScalar(i.length).applyQuaternion(i.rot).add(i.pos)}function Ra(i,e){let t={...i,vel:ae(),pos:ae(),rot:new et};return i.rank?nn(t,e):tn(t,e),t}function sd(i,e,t,n,s,r,o){let a=i.model.geo.attributes.position;an.origin.subVectors(e,i.pos).applyQuaternion(Ia.copy(i.rot).invert()).divideScalar(i.length),o&&an.origin.set(o.x,.63,o.z);for(let c of[t,t*.46,-.17]){Rs.set(c,i.f.family?-.003:.001,n*.019),o&&Rs.set(o.x,-.15,o.z),an.direction.subVectors(Rs,an.origin).normalize();let l=1/0;for(let h of i.model.solids)if(an.intersectsBox(h.box))for(let f=h.start;f<h.end;f+=3){if(Sr.fromBufferAttribute(a,f),br.fromBufferAttribute(a,f+1),wr.fromBufferAttribute(a,f+2),!an.intersectTriangle(Sr,br,wr,!1,Mr)||Tn(i,Mr,r))continue;let u=Mr.distanceToSquared(an.origin);u<l&&(l=u,s.local.copy(Mr),Mn.getNormal(Sr,br,wr,s.normal),s.normal.dot(an.direction)>0&&s.normal.negate())}if(isFinite(l))return}s.local.copy(Rs),s.normal.copy(an.direction).negate()}var u_=ae(0,1,0),d_=ae(1,0,0),f_=ae(0,0,1),p_=new et,m_=new et,g_=new et,gi=ae(),rd=ae(),mc=ae(),od=ae(),ad=new et;function Pa(i,e){let t=i.y<0?-1:1;return{yaw:Math.atan2(-t*e.z,e.x),pitch:Math.atan2(t*e.y,Math.hypot(e.x,e.z))}}function hd(i,e,t,n,s,r){s.copy(i.rot),e.y<0&&s.multiply(p_.setFromAxisAngle(d_,Math.PI)),s.multiply(m_.setFromAxisAngle(u_,t)),r.copy(s).multiply(g_.setFromAxisAngle(f_,n))}function ld(i,e,t){let n=i.pivots[e],{yaw:s,pitch:r}=Pa(n,t);if(Math.abs(s)>2.24||r<-.17||r>1.31)return!1;rd.set(-t.z,0,t.x).normalize();let o=i.geo.attributes.position;an.direction.copy(t).normalize();for(let a of[-.01,0,.01]){an.origin.copy(n).addScaledVector(rd,a);for(let c=0;c<i.pivots.length;c++){let l=i.pivots[c];if(c!==e&&an.distanceSqToPoint(l)<(i.barrel+.019)**2)return!1}for(let c of i.solids)if(an.intersectsBox(c.box)){for(let l=c.start;l<c.end;l+=3)if(Sr.fromBufferAttribute(o,l),br.fromBufferAttribute(o,l+1),wr.fromBufferAttribute(o,l+2),an.intersectTriangle(Sr,br,wr,!1,Mr))return!1}}return!0}function ud(i){if(i.hit||i.blocked)return;if(i.gun.systems&&(i.kind==="lance"?i.end:i.t)>=i.gun.systems.guns.down){i.blocked=!0;return}for(let u of i.overlap||[])ud(u);let e=Ra(i.gun,i.t),t=Ra(i.target,i.end),n=ae(),s=ae(),r=ae(),o=ae(),a=i.kind==="missile"||i.kind==="gravity",c=-1;i.gun.rank?On.copy(e.pos):kt(e,cd,On),i.miss?(n.set(0,0,0),s.set(0,1,0)):i.kind==="flak"||i.intercept?(n.set(0,i.intercept?0:.35,0),s.set(0,1,0)):sd(t,On,i.at,i.bias,{local:n,normal:s},i.end,i.deck),i.kind==="lance"?sd(t,On,at(i.at+i.side*.154,-.33,.33),i.bias,{local:o,normal:r},i.end):(o.copy(n),r.copy(s));let l=i.field?.clone()||kt(t,o,ae());i.miss&&l.sub(i.miss);let h;if(a)h=kt(e,ae(.16,.045,i.side*(e.f.family?.279:.191)),ae());else if(e.rank){let u=e.model;ad.copy(e.rot).invert(),mc.subVectors(l,e.pos).applyQuaternion(ad).divideScalar(e.length);let m=[];for(let[g,v]of u.pivots.entries()){if(Tn(e,v,i.t)||e.breach?.guns?.[g]&&i.end>e.breach.time-1.6||i.overlap.some(S=>S.hit?.mount===g))continue;gi.subVectors(mc,v).normalize();let{yaw:p,pitch:d}=Pa(v,gi),_=(i.mount===g%3?4:0)+d-Math.abs(p)*.24+v.z*gi.z;m.push({i:g,priority:_})}m.sort((g,v)=>v.priority-g.priority);for(let{i:g}of m){let v=u.pivots[g];if(gi.subVectors(mc,v).normalize(),!!ld(u,g,gi)){if(i.kind==="lance"){let p=!1;for(let d of[0,.5,1]){let _=i.t+(i.end-i.t)*d,S=Ra(i.gun,_),b=Ra(i.target,_);if(kt(b,Is.lerpVectors(n,o,d),od),kt(S,v,On),gi.subVectors(od,On).applyQuaternion(Ia.copy(S.rot).invert()).normalize(),!ld(u,g,gi)){p=!0;break}}if(p)continue}c=g;break}}if(c<0){i.blocked=!0;return}kt(e,u.pivots[c],On),h=On.clone().addScaledVector(Is.subVectors(l,On).normalize(),e.length*u.barrel)}else h=On.clone();let f=ae();if(c>=0){let u=e.model.pivots[c],m=Pa(u,Is.subVectors(l,On).applyQuaternion(Ia.copy(e.rot).invert()));hd(e,u,m.yaw,m.pitch,fd,La),f.set(0,0,.0097*e.length).applyQuaternion(La)}i.hit={local:n,normal:s,localB:o,normalB:r,end:l,launch:h,mount:c,twin:f}}function x_(i){let e=new Map;for(let t of i.events){if(!t.gun.rank)continue;let n=(e.get(t.gun)||[]).filter(s=>s.end+3.1>=t.t);t.overlap=n,e.set(t.gun,[...n,t])}for(let t of i.events)ud(t);nd(i),i.reserved=!0}function dd(i,e){i.reserved||x_(i);for(let t of i.ships)t.ion=0,t.orders.length=0,t.strikes.length=0,(t.wounds??=[]).length=0;for(let t=Ts(i.events,e-24);t<i.events.length;t++){let n=i.events[t];if(n.t>e+1.6)break;n.end+18<e||n.gun.die<n.t||n.target.die<n.end||n.blocked||(n.gun.rank&&n.hit.mount>=0&&n.t-1.6<=e&&e<=n.end+1.48&&n.gun.orders.push(n),!(n.shield?.deflect||n.miss)&&(n.kind==="ion"&&e>=n.end&&e<n.end+3.1&&(n.target.ion=(e-n.end)*.77+.001),!n.field&&n.target.rank&&e>=n.end&&!Tn(n.target,n.hit.localB,e)&&(e<n.end+7.5&&n.target.strikes.push(n),n.kind!=="ion"&&n.kind!=="bolt"&&(n.heat=Math.exp(-(e-n.end)*.137)*(1-Qe(e-n.end,14,18)),n.target.wounds.unshift(n)))))}}function gc(i,e,t){if(i.kind!=="lance")return t.copy(i.hit.end);let n=Qe(e,i.t,i.end);return kt(i.target,Is.lerpVectors(i.hit.local,i.hit.localB,n),t)}var fd=new et,La=new et;function xc(i,e,t,n,s,r=fd){let o=i.model.pivots[e];kt(i,o,n);let a=i.orders.find(u=>u.hit.mount===e),c=-Math.sign(o.z*o.y)*.48,l=c,h=.105,f=i.breach?.guns?.[e];if(a){gc(a,t,Rs),gi.subVectors(Rs,n).applyQuaternion(Ia.copy(i.rot).invert()).normalize();let u=Pa(o,gi),m=Qe(t,a.t-1.57,a.t-.08)*(1-Qe(t,a.end+.09,a.end+1.47));l+=(at(u.yaw,-2.24,2.24)-c)*m,h+=(at(u.pitch,-.17,1.31)-h)*m}if(f){let u=Qe(t,i.breach.time-1.6,i.breach.time);l+=(f.yaw-l)*u,h+=(f.pitch-h)*u}if(i.systems&&t>=i.systems.guns.down){let u=Qe(t-i.systems.guns.down,0,1.72);h+=(-.16-h)*u}if(hd(i,o,l,h,r,s),a&&t>a.t&&a.kind!=="lance"){let u=t-a.t,m=.014*i.length*Math.min(1,u*38)*Math.exp(-u*6.2);n.addScaledVector(Is.copy(h_).applyQuaternion(s),-m)}}function _c(i,e,t,n=0){let s=i.gun;return s.rank?(xc(s,i.hit.mount,e,t,La),t.add(Is.set(s.model.barrel,0,.0097*n).applyQuaternion(La).multiplyScalar(s.length))):kt(s,cd,t)}var Da=ae(),__=ae(-.24,.963,.12).normalize(),Tr=4.36;function Na(i){return Qe(i,0,.84)*(1-Qe(i,3.05,Tr))}function Ps(i,e,t,n,s,r,o,a,c){let l=h=>o*(.25+2.6*Math.log1p(Math.max(0,h-n)*a*1.3));i.copy(s).addScaledVector(r,l(t));for(let h of e){if(t<h.t)break;if(n>h.t+1.12)continue;let f=Math.max(n,h.t);Da.subVectors(s,h.p).addScaledVector(r,l(f));let u=Da.length()/h.radius;if(u>=1)continue;let m=.62+u*1.73+.54*(c/6.29),g=at((t-f)/m,0,1);if(g>=1)return!1;let v=g*g;return Da.applyAxisAngle(__,(1.27+.32*c)*(g+v*.55)),i.copy(h.p).addScaledVector(Da,1-v),!0}return!0}var pd=new Mn,md=ae();function gd(i,e){let t=i.attributes.position,n=1/0;for(let s=0;s<t.count;s+=3)i.attributes.zone.getX(s)<0||(pd.setFromAttributeAndIndices(t,s,s+1,s+2),pd.closestPointToPoint(e,md),n=Math.min(n,md.distanceToSquared(e)));return Math.sqrt(n)}function xd(i,e){let t=i.breach;if(!t)return;let{center:n,time:s,radius:r}=t;t.guns=i.model.pivots.map((o,a)=>{if(o.distanceTo(n)>r+e.barrel+.024)return null;let c=t.bow?Math.sign(o.y*o.z)*.59:0,l=t.bow?-.14:.026,h=new et().setFromAxisAngle(ae(1,0,0),o.y<0?Math.PI:0).multiply(new et().setFromAxisAngle(ae(0,1,0),c)),f=h.clone().multiply(new et().setFromAxisAngle(ae(0,0,1),l)),u=T=>n.clone().sub(o).applyQuaternion(T.clone().invert()),m=u(f),g=gd(e.base.geo,u(h)),v=gd(e.geo,m),p=Math.min(g,v);if(p>r)return null;function d(T){if(T>r)return 1/0;let x=s,w=s+wn;for(let U=0;U<20;U++){let R=(x+w)*.5;bs(t,R)<T?x=R:w=R}return w}let _=d(p),S=d(g),b={...i,vel:ae(),pos:ae(),rot:new et};nn(b,Math.min(i.die,isFinite(S)?S:_));let A=o.clone().multiplyScalar(i.length).applyQuaternion(b.rot).add(b.pos);return{index:a,yaw:c,pitch:l,hit:_,release:S,origin:A,clip:m,race:h,tube:f,rotation:b.rot,spin:1.9+a*.71,axis:ae(.56,o.y*7,.34+o.z).normalize()}})}var vc=new et,v_=ae();function _d(i,e,t,n,s,r){return Ps(n,e,t,i.release,i.origin,v_,0,1,i.spin)?(vc.setFromAxisAngle(i.axis,(t-i.release)*i.spin).premultiply(i.rotation),r.multiplyQuaternions(vc,i.race),s.multiplyQuaternions(vc,i.tube),!0):!1}function vd(i,e,t,n){let s=[],r=[],o=new ft,a=ae(),c=ae(),l=new et,h=ae(),f=ae(),u=new et,m=new et().setFromAxisAngle(ae(1,0,0),Math.PI),g=new oi,v=new Vn,p=new ft;function d(B,X){return v.center.copy(B),v.radius=X,g.intersectsSphere(v)}function _(B){for(let X of B.breakup.parts)if(!X.dead&&(c.copy(X.center).applyQuaternion(X.q).add(X.offset).multiplyScalar(B.length).applyQuaternion(B.rot).add(B.pos),d(c,(X.radius+.17)*B.length)))return!0;return!1}let S=new Float32Array(e.ships.length*di*8),b=new Dn(S,2*di,e.ships.length,gn,on);e.ships.forEach((B,X)=>B.slot=X);let A=e.sun.clone().add(ae(-.29,.87,.23)).normalize(),{starColor:T,ambient:x,bounce:w,planet:U,limb:R}=e.light,N={pieces:{value:b},key:{value:A},burstA:{value:ae()},burstB:{value:ae()},wattA:{value:0},wattB:{value:0},starColor:{value:T},nebula:{value:x},planetLight:{value:w},planetDir:{value:U},planetLimb:{value:R},reflections:{value:!0},screenOutput:{value:!1},atlas:{value:Qu()},randomMap:{value:n}};function Y(B,X,$,pe,G){let F={};for(let te of["wreck","state","hitA","hitB","cavity"]){let Z=te==="wreck"?1:4,me=new Nn(new Float32Array($*Z),Z);me.setUsage(qi),X.geo.setAttribute(te,me),F[te]=me}let ee=ed(N,pe,G,B.color),fe=new ri(X.geo,ee,$);return fe.frustumCulled=!1,fe.instanceMatrix.setUsage(qi),i.add(fe),{mesh:fe,attrs:F,shadow:pe,model:X}}for(let B of e.fleets){B.color=new Ze(B.light);let X=$u(B);r.push({...Y(B,X,150,null,!0),race:Y(B,X.base,150,null,!0),f:B});for(let $=-1;$<=4;$++){let pe=Math.max($,0),G=$===-1,F=pe?B.ships.filter(te=>te.rank===pe):B.wings,ee=Ku(e,B,pe,G);ee.pivots=ee.mounts.map(te=>ae(...te)),ee.barrel=X.barrel;let fe=pe?ju(t,ee.geo,pe,B,A):null;if(!G)for(let te of F)te.model=ee,te.engines=ee.engines,te.orders=[],te.strikes=[],te.breakup&&Eu(te,gt(e.seed+"/breaches/"+te.id)),te.breach&&(Du(te,gt(e.seed+"/cut-rim/"+te.id)),xd(te,X));s.push({...Y(B,ee,F.length+(pe===4?1:0),fe,!pe),units:F,distant:G})}}function K(B,X,$,pe,G,F=0,ee=0){let fe=B.mesh.count++;B.mesh.setMatrixAt(fe,o.compose($,pe,a.setScalar(X.length))),B.attrs.wreck.setX(fe,G);let te=X.breach,Z=te?Math.max(0,F-te.time):0,me=X.systems?(F>=X.systems.drive.down?4:0)+(F>=X.systems.command.down?8:0):0;if(B.attrs.state.setXYZW(fe,(X.ion||0)+me,Z,ee,X.slot||0),Z){let{x:Se,y:Ce,z:be}=te.center;B.attrs.cavity.setXYZW(fe,Se,Ce,be,bs(te,F))}else B.attrs.cavity.setXYZW(fe,0,0,0,0);for(let[Se,Ce]of["hitA","hitB"].entries()){let be=G===0&&X.wounds?.[Se];if(be){let{x:Be,y:nt,z:ke}=be.hit.localB;B.attrs[Ce].setXYZW(fe,Be,nt,ke,be.heat)}else B.attrs[Ce].setXYZW(fe,0,0,0,-1)}}function L(B){B.mesh.instanceMatrix.needsUpdate=!0;for(let X of Object.values(B.attrs))X.needsUpdate=!0}return{update(B,X,$,pe,G,F){N.screenOutput.value=X,N.reflections.value=!F,X||g.setFromProjectionMatrix(p.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse));for(let fe of e.kills){if(B<=fe.die)break;let{cells:te,core:Z,open:me}=fe.breakup;for(let Se=0;Se<di;Se++){let Ce=te[Se],be=(fe.slot*di+Se)*8;Ce.q.toArray(S,be),Ce.offset.toArray(S,be+4),S[be+7]=Ce.dead?-1:me[Se]+(Z?128:0)+Ce.start}}b.needsUpdate=!0;for(let[fe,te]of["A","B"].entries())N["watt"+te].value=$[fe]?.power||0,$[fe]&&N["burst"+te].value.copy($[fe].p);let ee=G/(F?29:15);for(let fe of s){fe.mesh.count=0;for(let te of fe.units){let Z=Math.max(0,B-te.die);if(B>te.depart+mi)continue;if(te.rank){if(B<te.arrive-mi)continue}else if(B<te.arrive||Z>0||pe.position.distanceToSquared(te.pos)>(te.length*ee)**2!==fe.distant)continue;let me=te.breach,Se=me?.bow&&B>=me.time+wn;Se&&(X||d(me.bow.pos,te.length*.69))&&K(fe,te,me.bow.pos,me.bow.rot,0,B,1),!(!X&&Z>0&&!_(te))&&(c.copy(te.pos),(B<te.arrive||B>te.depart)&&c.add(h.set(_r(te,B),0,0).applyQuaternion(te.rot)),!(!X&&Z===0&&!d(c,te.length*.69))&&K(fe,te,c,te.rot,Z,B,Se?-1:0))}L(fe)}for(let fe of r){fe.mesh.count=fe.race.mesh.count=0;for(let te of fe.f.ships)if(!(B<te.arrive-mi||B>te.depart+mi))for(let Z=0;Z<te.model.pivots.length;Z++){let me=te.breach?.guns[Z];if(me&&B>=me.release){if(!_d(me,e.wells,B,c,l,u))continue;f.copy(c)}else{if(Tn(te,te.model.pivots[Z],B))continue;if(B>te.die){let Ce=te.model.pivots[Z],be=Iu(te,Ce);if(be.dead)continue;c.copy(Ce).applyQuaternion(be.q).add(be.offset).multiplyScalar(te.length).applyQuaternion(te.rot).add(te.pos),l.copy(te.rot).multiply(be.q),f.copy(c),me?(u.multiplyQuaternions(l,me.race),l.multiply(me.tube)):(Ce.y<0&&l.multiply(m),u.copy(l))}else f.copy(te.model.pivots[Z]).multiplyScalar(te.length).applyQuaternion(te.rot).add(te.pos),xc(te,Z,B,c,l,u)}if((B<te.arrive||B>te.depart)&&(h.set(_r(te,B),0,0).applyQuaternion(te.rot),c.add(h),f.add(h)),!(!X&&!d(c,te.length*.137))&&(K(fe.race,te,f,u,0),K(fe,te,c,l,0),me&&B>=me.hit)){let{x:Ce,y:be,z:Be}=me.clip,nt=fe.mesh.count-1;fe.attrs.cavity.setXYZW(nt,Ce,be,Be,bs(te.breach,Math.min(B,me.release))),fe.attrs.state.setY(nt,B-me.hit)}}L(fe.race),L(fe)}},dispose(){N.atlas.value.dispose(),b.dispose();for(let{mesh:B,shadow:X}of[...s,...r,...r.map($=>$.race)])i.remove(B),B.geometry.dispose(),B.material.dispose(),B.dispose(),X?.target.dispose()}}}var y_=`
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
}`;function yc(i,e,t,n,s,r){let o=new sr,a=new Un(1,1);o.index=a.index,o.setAttribute("position",a.attributes.position),o.setAttribute("uv",a.attributes.uv);let c={};for(let[f,u]of Object.entries(e)){let m=new Nn(new Float32Array(r*u),u);m.setUsage(qi),o.setAttribute(f,m),c[f]=m}let l=new Ct({vertexShader:t,fragmentShader:n,uniforms:s,transparent:!0,depthWrite:!1,blending:Gi,side:Jt,forceSinglePass:!0}),h=new Et(o,l);return h.frustumCulled=!1,h.renderOrder=10,i.add(h),{fields:c,n:0,capacity:r,mesh:h,upload(){o.instanceCount=this.n;for(let f of Object.values(c))f.clearUpdateRanges(),f.addUpdateRange(0,this.n*f.itemSize),f.needsUpdate=!0},dispose(){i.remove(h),o.dispose(),l.dispose()}}}function Sd(i,e,t){let n=id(i),s={randomMap:{value:t},height:{value:800}},r=yc(i,{from:3,to:3,ink:3,props:2},y_,M_,s,7400),o=yc(i,{center:3,ink:3,props:4},yd,Md,s,5900),a=yc(i,{center:3,ink:3,props:4},yd,Md,s,1600);a.mesh.material.blending=Ii,a.mesh.renderOrder=9;function c(D,le,de,y,M=1,C=0){if(r.n>=r.capacity)return;let V=r.n++,I=r.fields;I.from.setXYZ(V,D.x,D.y,D.z),I.to.setXYZ(V,le.x,le.y,le.z),I.props.setXY(V,de,C),I.ink.setXYZ(V,M*y.r,M*y.g,M*y.b)}function l(D,le,de,y=1,M=0,C=0,V=0){let I=M===7?a:o;if(I.n>=I.capacity||le<1e-4)return;let O=I.n++,J=I.fields;J.center.setXYZ(O,D.x,D.y,D.z),J.props.setXYZW(O,le,M,C,V),J.ink.setXYZ(O,y*de.r,y*de.g,y*de.b)}let h=new Ze(1,.94,.81),f=new Ze(1,.39,.066),u=new Ze(.86,.12,.02),m=new Ze(.16,.58,1),g=new Ze(.32,.33,.41),v=ae(),p=ae(),d=ae(),_=ae(),S=ae(),b=ae(),A=[{power:0,p:ae()},{power:0,p:ae()}];function T(D,le){let de=A[0].power<A[1].power?A[0]:A[1];le>de.power&&(de.power=le,de.p.copy(D))}let x=gt(e.seed+"/fragments"),w=Array.from({length:187},()=>{let D=x.range(.06,.68);return{dir:ae(x()-.5,x()-.5,x()-.5).normalize().multiplyScalar(D),spin:x()*6,power:x.range(.45,1.52),delay:x.range(0,.64)}}),U=new Ze(.012,.017,.024),R=new Ze(1,.21,.023),N=new ri(new nr(1,0),new Ct({vertexShader:`varying vec3 n;
    void main(){n=normalize(mat3(instanceMatrix)*normal);
      gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:"varying vec3 n;void main(){gl_FragColor=vec4(vec3(.016,.022,.031)+vec3(.18,.15,.116)*max(0.,dot(n,vec3(.51,.68,-.52))),1.);}"}),6600);N.frustumCulled=!1,i.add(N);let Y=new Zt,K=ae(),L=new Ze(.53,.58,1);N.instanceMatrix.setUsage(qi);function B(D,le,de,y,M=!1){let C=N.count;if(C>=N.instanceMatrix.count)return;let V=Math.log1p(de);Y.position.copy(D),Y.rotation.set(le.power*V,le.spin*V,le.spin+de*.063),Y.scale.set(y*(M?3.7:2.1),y,(M?.22:.65)*y),Y.updateMatrix(),N.setMatrixAt(C,Y.matrix),N.count++}let X=[.23,.47,.86,1.14];function $(D,le,de,y){let M=D.failure;if(M==="drive"&&le<4.2){vt(D,-.46,0,.03,ge),ye.set(-1,0,0).applyQuaternion(D.rot);let C=(1-le/4.2)**2;l(ge,de*1.12,m,C*4.8),l(ge,de*2.48,h,C*1.28,6);for(let V=0;V<(y?14:28);V++){let I=w[V+D.id%140],O=(le*.78+I.delay*1.8)%1;d.copy(ge).addScaledVector(ye,O*de*3.2).addScaledVector(I.dir,de*(O+.12)),_.copy(d).addScaledVector(ye,-de*(.22+I.delay*.4)),c(d,_,de*(V%3?.028:.096),V%4?m:h,C*(1-O)*3.3,1),V%3===0&&l(d,de*(.25+O*.5),g,1.03,7,O,I.spin)}}else if(M==="magazine"&&le<4)for(let[C,V]of X.entries()){let I=le-V;if(I<0||I>2.42)continue;vt(D,D.breach?.bow?-.015-C*.105:.34-C*.171,.058,C%2?.055:-.055,ge);let O=I/2.42,J=(1-O)**2,k=de*(.18+.85*Math.sqrt(O));l(ge,k,h,3*J,1,O,D.id+C),l(ge,k*2.14,f,2.1*J,6),T(ge,de*de*3.62*J);for(let H=0;H<12;H++){let ce=w[13*C+H];S.set(ce.dir.x,.61+Math.abs(ce.dir.y),ce.dir.z).applyQuaternion(D.rot),d.copy(ge).addScaledVector(S,de*Math.log1p(I*4)*ce.power),_.copy(d).addScaledVector(S,-de*.126),c(d,_,.19,h,2.84*J,1),l(d,de*.084,f,1.8*J)}}else if(M==="core"&&le<2.2){vt(D,-.19,0,0,ge);let C=le/2.2,V=1-Qe(le,.12,1.48);l(ge,de*(.47+V),L,2.71*V,5,C,D.id),l(ge,de*2.8,m,V*1.34,6);for(let I=0;I<34;I++){let O=w[I+D.id%140];d.copy(ge).addScaledVector(O.dir,de*(.16+V*2.1)*O.power),_.lerpVectors(d,ge,.36),c(d,_,.28,L,(1-C)*4.2,1)}}}let pe=ae(),G=ae(),F=ae(),ee=ae(),fe=new Ze(.46,.61,.72);function te(D,le,de,y,M){let{point:C,n:V,delay:I,seed:O,size:J}=de,k=y-I;if(k<0||k>2.42)return;let H=D.length*J;G.copy(C).applyQuaternion(le.q).add(le.offset),kt(D,G,G),F.copy(V).applyQuaternion(le.q).applyQuaternion(D.rot);let ce=(1-k/2.42)**2;for(let he=0;he<(M?4:8);he++){let ne=w[O+he],j=(k*1.72+he*.127)%1;j>k*1.72||(d.copy(G).addScaledVector(F,H*(.014+j*.17)).addScaledVector(ne.dir,H*.081*j*j),l(d,H*(.009+j*.032)*ne.power,fe,ce,7,j*.82,ne.spin),he%2===0&&l(d,H*(.008+j*.024),m,.52*ce*(1-j),3,j,ne.spin))}if(O%3===0||k>.97)return;let P=k/.97,Q=Math.exp(-6*k),q=H*(.019+.077*Math.sqrt(P));l(G,q,h,2.4*(1-P)**2,1,P,O),l(G,q*2.9,f,2.16*Q,6),T(G,H*H*.017*Q);for(let he=0;he<(M?5:12);he++){let ne=w[O+he],j=k-ne.delay*.21;j<=0||(S.copy(F).multiplyScalar(.18).add(ne.dir),d.copy(G).addScaledVector(S,H*.26*Math.log1p(5*j)),_.copy(d).addScaledVector(S,-H*(.012+.036*Q)),c(d,_,H*.00126,he%4?f:h,5.6*(1-P)**2,1),he%3===0&&l(d,H*.004,f,2.1*(1-P)))}}function Z(D,le){for(let de of D.breakup.parts){let y=le-de.start;if(!(y<=0)){for(let{point:M,n:C,seed:V,size:I}of de.breaches)if(!Tn(D,M,D.die+de.start)){kt(D,M,K);for(let O=0;O<3;O++){let J=w[V+12+O];S.copy(C).multiplyScalar(.24).add(J.dir).applyQuaternion(D.rot),Ps(d,e.wells,D.die+le,D.die+de.start,K,S,D.length*.126,1,J.spin)&&(B(d,J,y,D.length*.00167*J.power*I,!0),y<1.46&&l(d,D.length*.006,R,2.1*(1-y/1.46),0))}}}}}let me={p:ae(),radius:0,age:0};function Se(D,le,de){let y=D.length,{parts:M,core:C,source:V,energy:I}=D.breakup;D.breach?.bow?vt(D,-.04,.018,0,pe):kt(D,V,pe);let O=Math.max(0,le-.074),J=1-Math.exp(-O*8),k=Math.exp(-Math.abs(le-.122)*14.4);if(D.rank>=2&&le<1.38&&y>me.radius&&(me.p.copy(pe),me.radius=y,me.age=le),le<1.8){if(T(pe,y*y*(k*1.35+.068*Math.exp(-O*3))),l(pe,y*(.23+J*.59),h,4.35*k),l(pe,y*1.54,h,3.8*k,6),O>0&&O<.84&&D.rank!==4){let ce=O/.84;l(pe,y*(.11+Math.sqrt(ce)*1.23),C?m:h,1.22*(1-ce)**3,2)}let H=(de?9:17)+D.rank*4;for(let ce=0;ce<H;ce++){let P=w[(D.id*7+ce)%w.length],Q=le-.071-P.delay*.22;if(Q<=0)continue;let q=at(Q/1.49,0,1);F.copy(P.dir).normalize(),F.y*=1.33,F.z*=1.19,F.applyQuaternion(D.rot);let he=y*I*(.16+.42*P.power),ne=he*(1-Math.exp(-Q*4.76)+Q*.49);d.copy(pe).addScaledVector(F,ne),_.copy(d).addScaledVector(F,-he*(.034+.126*Math.exp(-Q*3.1))),c(d,_,y*(ce%5?.0017:.0051),C?m:ce%3?f:h,4.3*(1-q)**2,1),l(d,y*.014*P.power,ce%3?f:m,3.17*(1-q)),ce%3===0&&(ee.copy(pe).lerp(d,.61),l(ee,y*(.024+.11*q)*P.power,U,1.18,7,q,P.spin),l(ee,y*(.017+.046*q)*P.power,h,1.34*(1-q)**3,1,q,P.spin))}}for(let H of M){if(H.dead||le<H.start||!H.breaches.length)continue;for(let he of H.breaches)Tn(D,he.point,D.die+le)||te(D,H,he,le,de);if(Tn(D,H.fire,D.die+le))continue;G.copy(H.fire).applyQuaternion(H.q).add(H.offset).multiplyScalar(y).applyQuaternion(D.rot).add(D.pos),F.copy(H.jet).applyQuaternion(H.q).applyQuaternion(D.rot);let ce=le-H.start;if(ce<.87){let he=(1-ce/.87)**2;l(G,y*.116,h,1.54*he,1,ce/.87,H.id);for(let ne=0;ne<5;ne++){let j=w[(H.id*5+ne+D.id)%w.length];d.copy(G).addScaledVector(j.dir,Math.sqrt(ce)*y*.59),_.copy(d).addScaledVector(j.dir,-y*.083),c(d,_,.19,f,4.8*he,1)}}let P=le-H.after;if(!H.impulse||P<0||P>4.7)continue;let Q=Math.exp(-P*1.58),q=y*Math.min(.16,.047+H.impulse);P<1.17&&(l(G,q*1.6,h,1.87*Q,1,P/1.17,H.id),l(G,q*2.7,f,2.1*Q,6),T(G,q*q*4.6*Q));for(let he=0;he<(de?4:8);he++){let ne=(P*1.32+he/8)%1,j=w[H.id+he];d.copy(G).addScaledVector(F,-q*(.1+ne*2.7)).addScaledVector(j.dir,q*ne*.72),_.copy(d).addScaledVector(F,q*.42),c(d,_,q*.057,he%4?f:h,Q*(1-ne)*2.7,1),l(d,q*(.14+ne*.47),U,.93,7,Math.min(1,ne*.76+P*.12),j.spin),he%2===0&&l(d,q*(.12+ne*.34),h,Q*1.86,1,ne,j.spin)}}}function Ce(D,le,de){let y=D.pos,M=D.length,C=D.rank>0,V=C?1:3.4,I=le*V,O=D.failure==="core",J=D.failure==="fuel",k=D.failure==="drive",H=O?1.32:J?6.6:C?3.7:4.6,ce=at(I/H,0,1),P=M*(C?.34:1.04),Q=(1-ce)**2;if(C&&Z(D,le),C&&I<7.4&&Se(D,I,de),C&&I<4.2&&$(D,I,P,de),D.rank===4&&I<3.8){let ne=at((I-.37)/3.43,0,1),j=Math.exp(-Math.abs(I-.53)*6);l(y,M*2.32,h,j*4.6,6),l(y,M*1.75,h,j*2.31),l(y,M*(.12+Math.sqrt(ne)*2.1),h,(1-ne)**3*1.38,2),T(y,M*M*j*1.62)}if(I<H){C?vt(D,O?-.19:k?-.34:J?.09:D.breach?.bow?-.04:.18,0,0,K):K.copy(y);let ne=C?.48*(1-Math.exp(-Math.max(0,I-.056)*13))*Math.exp(-I*.9):0,j=P*(.16+ne+Math.sqrt(I)*.76)*(O?.52:k?.81:1);if(l(K,j*2.28,O?m:J?R:f,Q*.89),l(K,j,O?m:h,Q*1.45,1,ce,D.id),I<1.6){let Le=O?1-Qe(I,0,1.24):Math.sqrt(I+.01);C||l(K,P*2.73*Le,h,(1-I/1.6)**2*.67,2),l(K,P*1.23,h,3*Math.exp(-I*4.3))}T(K,Q*P*P*2.9);let Ae=C?de?14:27:4;for(let Le=0;Le<Ae;Le++){let Me=w[(D.id+Le)%w.length],Oe=I-Me.delay*(Le?1.32:0);Oe<0||(d.copy(K).addScaledVector(Me.dir,P*(.81+Oe*.73)*(O?.63:1)),l(d,j*.62*Me.power,O?L:J?f:h,Q,1,ce,Me.spin*5))}}let q=J?15:O?2.36:9;if(I<q&&C)for(let ne=0;ne<(J?22:12);ne++){let j=w[(D.id+ne)%w.length];d.copy(y).addScaledVector(j.dir,P*(1.14+I*.54)),l(d,P*(.16+Math.sqrt(I)*.29)*j.power,O?g:U,1,7,I/q,j.spin)}let he=C?[0,24,52,81,138][D.rank]:3;for(let ne=0;ne<he;ne++){let j=w[(D.id+ne)%w.length],Ae=I-j.delay*.39;Ae<0||Ps(d,e.wells,D.die+le,D.die+j.delay*.39/V,y,j.dir,P,V,j.spin)&&(I<3.3&&Q>0&&(_.copy(d).addScaledVector(j.dir,-P*(.15+.21*Q)),c(d,_,C?.32:.12,O?m:ne%3?f:h,6.6*Q,1),l(d,(C?1.7:.62)*j.power,O?m:f,2.6*Q)),B(d,j,Ae,(C?P*.014+.051:.22)*j.power))}}let be={q:new et,offset:ae()};function Be(D,le,de){let y=D.source,M=y.breach,C=le-M.time;if(C>=0&&C<2.4)for(let V of M.guns){if(!V)continue;let I=le-(isFinite(V.release)?V.release:V.hit);if(I<0||I>1.45)continue;let O=(1-I/1.45)**2,J=y.length*(isFinite(V.release)?.072:.033);ge.copy(V.origin),isFinite(V.release)||ge.addScaledVector(ye.set(1,0,0).applyQuaternion(V.tube).applyQuaternion(V.rotation),y.length*.058),l(ge,J*(.54+I),f,3.8*O,1,I/1.45,V.index),T(ge,220*O);for(let k=0;k<(de?9:19);k++){let H=w[k+V.index*21];d.copy(ge).addScaledVector(H.dir,I*J*4.8),_.copy(d).lerp(D.p,.08*I).addScaledVector(H.dir,-J*.53),c(d,_,.19,f,4.2*O,1)}}if(!(C<wn||C>10))for(let V of M.sites){let{point:I,zone:O,delay:J,seed:k,size:H}=V,ce=C-J;if(ce<0||ce>2.42)continue;let P=D.weapon?be:y.breakup.cells[O];if(P.dead)continue;let Q=M.bow&&I.x>M.center.x?M.bow:y;te(Q,P,V,C,de);let q=w[k],he=(1-ce/2.42)**2,ne=.67+.33*Math.sin(13*ce+k);l(G,y.length*H*(.032+ce*.019),R,he*ne,1,ce/3.1,q.spin),l(G,y.length*H*.074,f,he*1.48)}}let nt=new Et(new ai(1,32,20),new wi({color:0}));nt.visible=!1,i.add(nt);function ke(D,le,de){let y=le-D.t,M=D.radius;if(y<0||y>=Tr)return;let C=Na(y);if(de&&(nt.visible=!0,nt.position.copy(D.p),nt.scale.setScalar(M*.164*C),l(D.p,M*.34*C,f,1.93,5,y,D.source.id)),!D.weapon){for(let O=0;O<68;O++){let J=w[O],k=(y*.53+J.delay*2.1)%1,H=J.spin+2.6*k*k,ce=M*(.17+.28*(1-k*k)*J.power);S.set(Math.cos(H),Math.sin(H)*.44,J.dir.z*.81).applyQuaternion(D.source.rot),d.copy(D.p).addScaledVector(S,ce),S.set(Math.cos(H+.112),Math.sin(H+.112)*.44,J.dir.z*.8).applyQuaternion(D.source.rot),_.copy(D.p).addScaledVector(S,ce*.89),c(d,_,.19,J.power>.87?f:m,C*2.2*k,1),l(d,.67*J.power,f,C*1.74)}return}let V=D.source,I=V.model.rim;for(let O=0;O<136&&I.length;O++){let J=w[O],k=D.t+J.delay*1.57;if(le<k)continue;let{point:H}=I[Math.floor(O*I.length/136)];K.subVectors(H,V.breach.center).applyQuaternion(V.rot).multiplyScalar(V.length*(.34+J.delay)).add(D.p),Ps(d,e.wells,le,k,K,J.dir,M*.04,1,J.spin)&&(B(d,J,le-k,.43*J.power),y<3.4&&(_.lerpVectors(d,D.p,.085),c(d,_,.142,O%2?f:m,1.27,1),l(d,1.08,f,1.8)))}}function rt(D,le){let de=le-D.t;if(de<0||de>4.4)return;let y=de/4.4;if(ye.copy(D.velocity).normalize(),d.copy(D.pos).addScaledVector(ye,Math.sqrt(de)*3),l(d,12*(.33+y),U,1,7,y,D.u.id),de>1.8)return;let M=(1-de/1.8)**2;l(D.pos,12,h,M*2.2,1,de/1.8,D.u.id),T(D.pos,450*M);for(let C=0;C<38;C++){let V=w[C+D.u.id%140];S.copy(ye).multiplyScalar(V.power*11).addScaledVector(V.dir,28),d.copy(D.pos).addScaledVector(S,de),_.copy(d).addScaledVector(S,-.094),c(d,_,.132,C%3?f:h,3.8*M,1)}}function se(D,le,de,y){de.lerpVectors(v,p,le);let M=Math.sin(le*Math.PI);return de.y+=M*(D.bias*47+18+y*10+7*Math.sin(le*10+y)),de.z+=M*(D.side*(38+y*12)+5*Math.sin(le*17+y*.41)),D.system&&(ye.set(0,1,0).applyQuaternion(D.target.rot),we.copy(p).addScaledVector(ye,(1-le)*D.target.length*2.7),de.lerp(we,Qe(le,.63,1))),de}let ve=ae(),ye=ae(),ge=ae(),we=ae(),_e=ae(),qe=ae(),Ee=ae(),Ye=ae(),xe=ae();function Pe(D,le,de,y){let M=D.target,C=D.shield,V=M.f.color,I=le-C.at;if(Ee.copy(C.local),Ye.copy(C.normal),y&&(_c(D,Math.min(D.end,le),v,D.side),pc(M,v,p,Ee,Ye)),kt(M,Ee,ge),Ye.applyQuaternion(M.rot),C.deflect&&p.copy(ge),I<0||I>1.38)return;n.add(M,C,Ee,I,y);let O=y&&le<D.end?.78:Math.max(0,1-I/.54)**2;if(!O)return;let J=Math.min(9,1.9+.049*M.length)*(D.kind==="bolt"?.55:1);if(l(ge,J*1.35,V,2.38*O),l(ge,J*.55,h,3.8*O),T(ge,153*O),!C.deflect)return;xe.subVectors(ge,v).normalize().reflect(Ye);let H=(y?0:I)*247;d.copy(ge).addScaledVector(xe,Math.max(0,H-24)),_.copy(ge).addScaledVector(xe,y?74:H+14),c(d,_,y?.35:.49,V,5.6*O,1),y||(c(d,_,.18,h,3.3*O,1),l(_,1.52,h,3.1*O));for(let ce=0;ce<(de?6:13);ce++){let P=w[(D.target.id+ce)%w.length],Q=y&&le<D.end?(I+P.delay)%.39:I;S.copy(xe).multiplyScalar(.49+P.delay).addScaledVector(P.dir,1.9),S.dot(Ye)<0&&S.reflect(Ye),d.copy(ge).addScaledVector(S,Q*J*7),_.copy(d).addScaledVector(S,J*.81),c(d,_,.116,ce%3?V:h,O*3.1,1),ce%3===0&&B(d,P,Q,J*.023*P.power,!0)}}function z(D,le,de){let y=D.gun.f.color,M=D.end-D.t,C=le-D.t,V=C/M,I=le-D.end,O=D.kind==="lance",J=D.kind==="missile",k=D.kind==="bolt",H=D.kind==="rail",ce=D.kind==="flak",P=D.kind==="ion",Q=D.kind==="plasma",q=D.kill?1.64:k?.33:J?1.34:H?1.14:1,he=D.target;if(D.hit){if(v.copy(D.hit.launch).addScaledVector(D.hit.twin,D.side),gc(D,le,p),D.shield&&Pe(D,le,de,O&&D.shield.deflect),J&&I<1.6){let ne=de?18:32;for(let j=0;j<(D.system?1:D.gun.rank>=3?5:3);j++){let Ae=V-j*.043;if(Ae<0)break;se(D,Math.min(Ae,1),d,j),Ae<1?(l(d,4.27,f,2.77),l(d,1.53,h,4.1)):Ae<1.109&&l(p,6+12*(Ae-1),h,(1.109-Ae)*14,1,(Ae-1)*8,j+he.id);for(let Le=1;Le<=ne;Le++){let Me=Ae-Le*.483/ne;if(Me<0)break;if(Me>1)continue;se(D,Me,_,j);let Oe=Le/ne;c(d,_,.72+Oe*1.72,g,(1-Oe)*.74),Le%2===0&&l(_,1.63+3.16*Oe,g,.64,7,Oe,D.bias*72+Le+j),d.copy(_)}}}if(I<0)if(O){_c(D,le,v,D.side);let ne=Math.min(1,C*14,-I*14)*(.86+.14*Math.sin(C*87));c(v,p,.285*q,y,ne*4.1),c(v,p,.077*q,h,ne*1.25),l(v,4*q,y,ne*1.23),l(p,6*q,h,ne*2.26),D.shield?.deflect||l(p,17*q,f,ne*1.45,6);for(let j=0;j<(D.shield?.deflect?0:8);j++){let Ae=(C*3.1+j*.127)%1;d.copy(p).addScaledVector(w[j].dir,Ae*18*q),_.copy(d).addScaledVector(w[j].dir,-2.83),c(d,_,.12,f,2*(1-Ae),1)}T(p,240*ne)}else if(J)C<.32&&l(v,7,h,1.85*(1-C/.32),1,C*3,D.gun.id);else if(D.field){d.lerpVectors(v,p,V),_.lerpVectors(v,p,Math.max(0,V-.073)),c(d,_,1.08,L,.92,1),l(d,12,L,2.1,5,C,he.id),l(d,5,m,1.74,2);for(let ne=0;ne<15;ne++){let j=w[ne];_e.lerpVectors(d,_,(C*1.6+j.delay)%1).addScaledVector(j.dir,8),l(_e,1.39,L,1.2)}}else if(P||Q)d.lerpVectors(v,p,V),_.lerpVectors(v,p,Math.max(0,V-.049)),c(d,_,P?.61:.3,y,1.8,1),l(d,P?6.6:2.4,y,1.49),l(d,P?9:3.1,y,1.68,5,C,D.bias);else{let ne=k?4:H||ce?1:4;for(let j=0;j<ne;j++){let Ae=V-j*(k?.115:.077);if(Ae<0)continue;let Le=_e.copy(D.hit.launch).addScaledVector(D.hit.twin,j%2?-D.side:D.side);d.lerpVectors(Le,p,Ae),_.lerpVectors(Le,p,Math.max(0,Ae-(H?.154:k?.047:.039))),c(d,_,(H?.42:.31)*q,H?h:y,H?5.4:4.7,1),l(d,(H?2.45:.73)*q,h,1.96)}if(C<.19){if(l(v,(H?13:6)*q,f,2.12),D.broadside){let j=C/.19;ye.subVectors(p,v).normalize(),_.copy(v).addScaledVector(ye,D.gun.length*(.037+j*.092)),c(v,_,D.gun.length*.042,f,6*(1-j),1),l(v,D.gun.length*.047,h,3*(1-j),1,j,D.gun.id),l(v,D.gun.length*.14,h,1.66*(1-j),6)}H&&l(v,36,h,1.21,6),T(v,D.broadside?460:H?210:26)}}if(!D.shield?.deflect){if(ce&&I>=0&&I<1.6){let ne=I/1.6;for(let j=0;j<16;j++){let Ae=w[j+he.k],Le=I-Ae.delay;Le<0||(d.copy(p).addScaledVector(Ae.dir,24),l(d,4+Le*4,U,1,7,ne,Ae.spin),Le<.29&&l(d,5,h,2.75*(1-Le/.29),1,Le*3.2,Ae.spin),_.copy(d).addScaledVector(Ae.dir,Le*26),c(d,_,.085,f,1-ne,1))}}else if(I>=0&&I<.93){let ne=I/.93,j=(1-ne)**2;l(p,8*q,P?m:f,2.14*j),P||l(p,(3+7*ne)*q,h,1.75*j,1,ne,he.id),(H||J)&&l(p,21*q,h,j,6),(P||k)&&l(p,q*(9+14*ne),he.f.color,j*.94,4,Math.sqrt(ne)),k||T(p,260*q*j)}}}}function tt(D,le){let de=D.target,y=le-D.end;if(le>de.die||D.kind==="flak")return;let M=D.kind==="bolt"?.55:D.kind==="missile"?1.45:1;kt(de,D.hit.localB,ge),ve.copy(D.hit.normalB).applyQuaternion(de.rot),ge.addScaledVector(ve,.12);let C=D.hit.localB.x;if(C<-.25&&y<3.1){ye.set(-1,0,0).applyQuaternion(de.rot).addScaledVector(ve,.52);let I=1-y/3.1;for(let O=0;O<8;O++){let J=w[O+de.id%140],k=(y*1.54+J.delay*2)%1;d.copy(ge).addScaledVector(ye,k*14*M).addScaledVector(J.dir,k*4),_.copy(d).addScaledVector(ye,-1.7),c(d,_,.56,m,I*(1-k)*3.2,1)}}else if(C>.19&&y<1.6)for(let I=0;I<4;I++){let O=y-I*.22;O<0||O>.85||(ye.set(-1,0,0).applyQuaternion(de.rot),d.copy(ge).addScaledVector(ye,I*de.length*.027).addScaledVector(ve,O*2),l(d,(1.6+O*4)*M,h,2.5*(1-O/.85),1,O/.85,de.id+I))}if(D.kind==="ion"||D.kind==="plasma"&&Math.abs(C)<.1){for(let I=0;I<6&&y<1.46;I++){_e.copy(ge);for(let O=1;O<=8;O++)d.copy(ge).addScaledVector(w[I].dir,O*3.8).addScaledVector(w[(O+I+Math.floor(y*22))%73].dir,2.3),c(_e,d,.091,m,(1.46-y)*2.1),_e.copy(d)}return}let V=Math.exp(-y*.59);if(D.kind==="lance"){kt(de,D.hit.local,_),c(_,ge,.59,R,V*2.2);for(let I=0;I<6;I++)d.lerpVectors(_,ge,I/5),l(d,1.4,R,V*1.86)}l(ge,2.2*M,u,V*2.5);for(let I=0;I<6;I++){let O=w[(I+de.id)%105];d.copy(ge).addScaledVector(ve,y*M*(.6+I*.29)).addScaledVector(O.dir,y*.48),l(d,(1+Math.sqrt(y)*2.42)*M,U,1,7,y/7.5,O.spin),I<3&&l(d,2*M,h,V*.69,1,(y*.7+O.delay)%.75,O.spin)}if(!(y>1.92))for(let I=0;I<(D.kind==="bolt"?6:23);I++){let O=w[(de.id+I)%w.length];S.copy(O.dir),S.dot(ve)<0&&S.reflect(ve),S.addScaledVector(ve,.15),d.copy(ge).addScaledVector(S,y*26*O.power*M),_.copy(d).addScaledVector(S,-1.23*M),c(d,_,.085*M,I%3?f:h,V*2.7*(1-y/1.92),1)}}function Fe(D,le){let de=le>D.depart-1.15,y=le-(de?D.depart:D.arrive),M=D.length,C=D.f.color;if(y<-1.15||y>2.8)return;ye.set(1,0,0).applyQuaternion(D.rot),vt(D,-.28,0,0,ge);let V=Math.exp(-Math.abs(y)*4.5);if(y<0){let I=1-Qe(-y,0,1.16);l(ge,M*(.039+I*.25),C,.87*I),l(ge,M*.72,C,I*.65,6)}if(y>=-mi&&y<1.06){d.copy(D.pos).addScaledVector(ye,_r(D,le));let I=1-Qe(y,.1,1.06);for(let O=0;O<(D.rank>=3?22:6);O++){let J=w[D.id%81+O];_.copy(d).addScaledVector(J.dir,M*.29).addScaledVector(ye,-M*(.04+J.delay*.59)),_e.copy(_).addScaledVector(ye,-I*(176+M*2.35)*J.power),c(_,_e,.26+M*.0054,C,2.56*I,1)}}if(y>-.2){l(ge,M*.69,h,V*4.8),l(ge,M*1.93,C,V*2.25,6);let I=at((y+.19)/2.98,0,1);l(ge,M*(.27+Math.sqrt(I)*.72),C,.79*(1-I)**3,5,I,D.id),D.rank>=2&&y<1.43&&l(ge,M*(.2+Math.sqrt(Math.max(0,y+.18))*.83),h,1.66*(1-I)**4,2),T(ge,V*M*M*.17);for(let O=0;O<9;O++){let J=w[O+D.id%154];d.copy(ge).addScaledVector(J.dir,M*(.23+I*.7)),l(d,M*(.09+I*.19),C,.22,7,I,J.spin)}}}function ze(D,le,de){let{guns:y,shield:M,drive:C,command:V}=D.systems,I=D.length;for(let O of[y,M,C,V]){if(!O.hits.length||le<O.hits[0].end)continue;let J=le>=O.down,k=le-(J?O.down:O.hits[0].end),H=O.hits[J?1:0].hit;if(!H||Tn(D,H.localB,le))continue;kt(D,H.localB,ge);let ce=(J?1:.46)*Math.exp(-k*.105),P=D.id%107;if(ce>.03){l(ge,I*.064,R,ce*(1.3+.39*Math.sin(13*k)),1,k*.39%1,P);for(let Q=0;Q<(de?3:6);Q++){let q=w[Q+P],he=(k*.53+q.delay*2)%1;d.copy(ge).addScaledVector(q.dir,I*.12*he),d.y+=I*he*.121,l(d,I*(.031+he*.079),U,ce,7,he,q.spin)}}if(J){if(O===y&&k<3.6)for(let[Q,q]of D.model.pivots.entries()){let he=k-.27*Q;he<0||he>1.59||Tn(D,q,le)||(kt(D,q,d),l(d,I*(.054+.042*he),f,2.4*(1-he/1.59)**2,1,he/1.59,P+Q),_.copy(d).addScaledVector(ye.set(0,Math.sign(q.y),0).applyQuaternion(D.rot),I*.1*he),c(d,_,.38,R,1.8-he,1))}else if(O===C&&k<19){ye.set(-1,0,0).applyQuaternion(D.rot);for(let[Q,q]of D.engines.entries()){let he=w[P+Q],ne=.5+.5*Math.sin((9+he.spin)*k+Q*4.3+2*Math.sin(k*7.7)),j=Math.exp(-k*.28),Ae=ne**4*j;vt(D,q.x,q.y,q.z,d),l(d,I*q.size*.84,R,(.37+Ae*1.8)*j,1,k*.94%1,Q);for(let Le=0;Le<(de?6:11);Le++){let Me=w[P+Q*11+Le],Oe=(k*(1.34+Me.delay)+Me.spin)%1;S.copy(ye).multiplyScalar(.066+Me.delay*.2).addScaledVector(Me.dir,.24),_.copy(d).addScaledVector(S,I*Oe).addScaledVector(he.dir,I*Oe*Oe*.09),Le%3===0&&l(_,I*(.023+Oe*.079),g,j*(1-Oe)*1.24,7,Oe,Me.spin),we.copy(_).addScaledVector(S,I*(.06+.21*Ae));let it=(.38*j+2.6*Ae)*(1-Oe);c(_,we,I*(Le%3?.0018:.006),Le%3?f:m,it*2.4,1),Le%3===0&&l(_,I*.023,m,it)}}}else if((O===V||O===M)&&k<3.3){let Q=O===V?f:m,q=1-k/3.3;l(ge,I*.33,Q,q,4,Math.sqrt(1-q));for(let he=0;he<5;he++){_e.copy(ge);for(let ne=1;ne<=7;ne++){let j=w[(Math.floor(k*18)+he*13+ne)%160];d.copy(ge).addScaledVector(w[he+P].dir,I*ne*.052).addScaledVector(j.dir,I*.035),c(_e,d,.16,Q,q*3),_e.copy(d)}}}}}}function Te(D,le,de,y,M){n.reset(y),r.n=o.n=a.n=N.count=me.radius=0,s.height.value=de;for(let C of A)C.power=0;nt.visible=!1;for(let C of e.wells)ke(C,D,M),Be(C,D,y);for(let C of e.collisions)rt(C,D);for(let C of e.ships){let V=D-C.die;if(V>=0){Ce(C,V,y);continue}if((D<C.arrive+2.8||D>=C.depart-1.15)&&Fe(C,D),!(D<C.arrive||D>=C.depart)){if(C.systems&&ze(C,D,y),!C.systems||D<C.systems.drive.down)for(let I of C.engines){let{x:O,y:J,z:k,size:H}=I;vt(C,O,J,k,d),vt(C,O-H*.71,J,k,_);let ce=C.length*H;l(d,ce*.6,C.f.color,.21),c(d,_,ce*.285,C.f.color,.45,1)}for(let I of C.strikes)tt(I,D);if(V>-5.3){let I=1+V/5.3;for(let O=0;O<5;O++){let J=w[(O+C.id)%w.length];vt(C,J.dir.x*.64,.059,J.dir.z*.19,d),l(d,C.length*.054*I,h,.77,1,(D*.44+J.spin)%1,J.spin)}}}}for(let C of e.fighters){if(D<C.arrive||D>=C.depart)continue;let V=D-C.die;if(V>=0){Ce(C,V,y);continue}let I=le.position.distanceToSquared(C.pos);vt(C,-.447,.02,0,d);let O=C.f.color;if(l(d,C.length*.276,O,1.54),I<2200)for(let k of C.engines)vt(C,k.x,k.y,k.z,_),l(_,.34,O,1.9);if(I>51e3&&C.k%4!==0)continue;let J=y?1:3;b.subVectors(d,C.pos);for(let k=1;k<=J;k++)tn(C,Math.max(C.arrive,D-k*.21/J),_).add(b),c(d,_,.091,O,.55*(1-(k-1)/J),1/(J-k+1)),d.copy(_)}for(let C=Ts(e.events,D-6.6);C<e.events.length;C++){let V=e.events[C];if(V.t>D)break;V.end+1.61>=D&&V.gun.die>=V.t&&V.target.die>=V.end&&z(V,D,y)}return N.instanceMatrix.clearUpdateRanges(),N.count&&N.instanceMatrix.addUpdateRange(0,N.count*16),N.instanceMatrix.needsUpdate=!0,r.upload(),o.upload(),a.upload(),n.upload(),A}return{update:Te,shockwave:me,dispose(){n.dispose(),r.dispose(),o.dispose(),a.dispose(),i.remove(N,nt),nt.geometry.dispose(),nt.material.dispose(),N.dispose(),N.geometry.dispose(),N.material.dispose()}}}var S_=`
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
}`;function bd(i){let e=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float"),t=u=>new Nt(1,1,{depthBuffer:u,type:e?mn:jt}),n=t(!0),s=Array.from({length:5},()=>t(!1));n.depthTexture=new dn(1,1,en);let r=new li,o={source:{value:null},pixel:{value:new lt},first:{value:!1}},a={frame:{value:n.texture},sunUv:{value:new lt},aspect:{value:1},strength:{value:0},fade:{value:1}};a.sceneDepth={value:n.depthTexture},a.spin={value:0},a.frontDepth={value:0};for(let u of["well","flashA","flashB","pressure"])a[u]={value:new wt(0,0,0,0)};for(let[u,m]of s.entries())a["halo"+u]={value:m.texture};function c(u,m){let g=new Et(new Un(2,2),new Ct({vertexShader:hc,fragmentShader:u,uniforms:m,depthTest:!1,depthWrite:!1}));return g.frustumCulled=!1,g}let l=c(S_,o),h=c(b_,a),f=ae();return{hdr:e,resize(u,m,g=!1){n.samples=g?Math.min(i.capabilities.maxSamples,4):0,i.setSize(u,m,!1),n.setSize(u,m),a.aspect.value=u/m;for(let v of s)v.setSize(u=Math.max(2,u>>1),m=Math.max(2,m>>1))},render(u,m,g,v,p,d,_,S){i.setRenderTarget(n),i.render(u,m);let b=n;for(let w of s)o.source.value=b.texture,o.pixel.value.set(1/b.width,1/b.height),o.first.value=b===n,i.setRenderTarget(w),i.render(l,r),b=w;f.copy(g).multiplyScalar(2e3).add(m.position).project(m),a.fade.value=v,a.sunUv.value.set(f.x*.5+.5,f.y*.5+.5),a.strength.value=f.z>1?0:1-Qe(Math.max(Math.abs(f.x),Math.abs(f.y)),.96,1.15);function A(w,U){return f.copy(w).project(m),U.set(f.x*.5+.5,f.y*.5+.5,.5+.5*f.z,0),f.z<1&&f.z>-.99}for(let[w,U]of["flashA","flashB"].entries()){let R=d[w],N=a[U].value;A(R.p,N)&&(N.w=at(2.3*Math.sqrt(R.power)/m.position.distanceTo(R.p),0,1.27))}let T=a.pressure.value;if(T.w=0,S.radius>0&&A(S.p,T)){let w=Qe(S.age,.059,1.37),U=m.position.distanceTo(S.p),R=S.radius*m.projectionMatrix.elements[5]/(2*U);T.z=R*(.032+Math.sqrt(w)*1.9),T.w=Math.min(.034,R*.066)*(1-w)**2*Qe(S.age,.052,.095)}let x=a.well.value;if(x.z=0,a.spin.value=_,p&&A(p.p,x)){let w=_-p.t,U=Na(w),R=.164*p.radius*m.projectionMatrix.elements[5]/(2*m.position.distanceTo(p.p));x.w=x.z,x.z=Math.min(.132,R)*U;let N=p.p.distanceTo(m.position),Y=.164*p.radius*U;a.frontDepth.value=(1-x.w)*Y/Math.max(1,N-Y)}else x.z=0;i.setRenderTarget(null),i.render(h,r)}}}var Mc=ae();function wd(i,e,t,n){t.setScalar(0),n.setScalar(0);let s=0;for(let r=-8;r<=8;r++){let o=(1-r*r/81)**2;tn(i,e+r*.16,Mc),t.addScaledVector(Mc,o),n.addScaledVector(Mc,o*r),s+=o}t.divideScalar(s),n.y*=.77,n.normalize()}function w_(i,e,t,n){let s=ae(),r=ae(),o=ae(),a=ae(),c=ae(),l=-1/0,h;for(let f of i.fleets[e].squadrons)for(let u of f.members){if(u.die<=n+.92||u.arrive>t-7)continue;let m=0;s.setScalar(0);for(let g=t;g<n;g+=.31){if(tn(u,g),wd(u,g,c,r),m-=Math.max(0,c.distanceTo(u.pos)-1)*2.1,m-=Math.max(0,Math.abs(r.y)-.67)*42,c.addScaledVector(r,-17),c.y+=4,g>t){let p=r.dot(s);m-=Math.max(0,.998-p)*310,p<.91&&(m-=1e4)}s.copy(r),m-=u.pos.dot(r)*.007,m-=Math.max(0,12-u.vel.length())*.35;let v=1/0;for(let p of i.ships)if(!(g>p.die+5)){nn(p,g),o.set(1,0,0).applyQuaternion(p.rot);for(let d of[c,u.pos]){a.subVectors(d,p.pos);let _=at(a.dot(o),-p.length*.43,p.length*.43);a.addScaledVector(o,-_);let S=a.length()-p.length*.203;v=Math.min(v,S),S<8&&(m-=45)}}m+=Math.max(0,1.3-Math.abs(v-22)/42)}m>l&&(h=u,l=m)}return h}function Td(i){let e=gt(i.seed+"/camera"),t=[];for(let S=0;S<24;S++)t.push({u:e(),side:e()<.5?0:1,bank:e.range(-.085,.085)});let n=[0,16,25,34,43,53,62,70,80,89,99,110,121,131,141,151],s=["dawn","pass","escort","wide","duel","dawn","pass","escort","wide","duel","escort","pass","wide","dawn","duel","end"];for(let[S,b]of s.entries())b==="escort"&&(t[S].lead=w_(i,t[S].side,n[S],n[S+1])),t[S].raid=i.highlights.find(A=>A.end>=n[S]&&A.end<n[S+1]);let r=ae(),o=ae(),a=ae(),c=ae(),l=ae();function h(S,b){let A=n.findLastIndex(F=>b>=F),T=s[A],x=(b-n[A])/((n[A+1]||172)-n[A]),w=t[A],U=A?w.side:0,R=i.fleets[U],N=i.fleets[1-U],Y=R.ships[0],K=N.ships[0],L=at((1.32-S.aspect)*1.02,0,1),B=w.bank,X=48,$=i.kills.find(F=>F.rank>=3&&b>F.die-2.75&&b<F.die+(F.failure==="core"?4.97:3.45)),pe=i.wells.find(F=>F.weapon&&b>F.t-2.2&&b<F.t+7.25),G=T;if(b>=163.8){let F=i.fleets[i.winner].ships[0],ee=(b-163.8)/8.2;vt(F,-.68+ee*.43,.21+ee*.11,.87+L*.74,o),vt(F,.04+ee*.21,.014,0,r),X=49+L*16,B=.05-.12*ee,G="departure"}else if(A===1){let F=i.fleets.find(fe=>!fe.family).ships[0],ee=i.fleets[1-F.f.side].ships[0];if(b<20.38){let fe=(b-16)/4.38;vt(F,-.155+.113*fe,.177+L*.082,.22+.08*L-.043*fe,o),vt(F,.072+.138*fe,.084,.085,r),r.lerp(ee.pos,.037*Qe(fe,.19,.76)),X=58+L*16,B=-.04+.08*fe,G="guns"}else{let fe=(b-20.38)/4.62;vt(ee,.46-fe*.52,.24+fe*.1,.77+L*.2,o),vt(ee,-.062,.01,.165,r),r.lerp(F.pos,.119*(1-fe)),X=62+L*11,B=.054,G="incoming"}}else if(pe){let F=b-pe.t,ee=pe.source,fe=Qe(F,1.8,6.9),te=ee.breach.bow?L*.14*Qe(F,3,6.5):0;vt(ee,.204-.074*fe+te,.017,.041,r),o.set(.48-.099*F,.29+.23*fe,1.01-.18*fe).multiplyScalar(1+.36*L).multiplyScalar(ee.length).applyQuaternion(ee.rot).add(r),X=46+L*13,B=.08-F*.018,G="gravity"}else if($||T==="end"){let F=$||i.fleets[1-i.winner].ships[0],ee=b-F.die,fe=F.length*(1+.72*L),te=(.28+ee*.085)*F.f.sign;if(o.set(Math.sin(te)*fe*1.24,fe*(.24+.09*Math.sin(ee*.5)),Math.cos(te)*fe*1.43).add(F.pos),r.copy(F.pos),X=43+at(ee,0,8)*2.7,B=.057,G="fall",F.breakup?.core)vt(F,-.39+ee*.068,.36+.085*Math.cos(ee*.81),F.f.sign*1.7,o),o.sub(F.pos).multiplyScalar(1+L*.87).add(F.pos),vt(F,-.066-.1*Qe(ee,-.42,2),0,0,r),X=44+Qe(ee,.12,3.8)*7;else if(ee>3.45){let Z=i.fleets[i.winner].ships[0],me=Qe(ee,3.45,12);r.lerp(Z.pos,me*.88),o.addScaledVector(l.set(-.39,.24,.46),fe*me)}}else if(w.raid){let{target:F,system:ee}=w.raid,fe=F.systems[ee],te=ee==="drive",Z=ee==="guns",me=ee==="command",Se=1+.64*L;o.set(te?-.94+.31*x:Z?.52-.87*x:me?-.51+.57*x:.8-.51*x,te?.31+.24*x:Z?.34:me?.72:.5,te?.45+.37*x:Z?.64:me?-.59:.88),o.multiplyScalar(Se*F.length).applyQuaternion(F.rot).add(F.pos),vt(F,fe.x*.83,me?.08:.048,fe.z*.72,r),X=(Z?51:48)+L*14,B=(x-.5)*.11,G="system"}else if(T==="dawn"){let F=R.sign,ee=Qe(b,3.6,10.6);o.set((-99+x*111-38*L)*F,40+29*x+30*L,(211-55*x+91*L)*F).add(Y.pos),r.copy(Y.pos).lerp(K.pos,(.153+.206*ee)*(1-.46*L)),r.y+=12,X=46+L*16-x*3,B=-.032+.053*x}else if(T==="escort"){let F=w.lead||Y;F.rank?(c.copy(F.pos),a.copy(F.vel).normalize()):wd(F,b,c,a);let ee=l.crossVectors(a,S.up).normalize();r.copy(c).lerp(F.pos,.24).addScaledVector(a,10),r.y+=2.2,o.copy(c).addScaledVector(a,-(14+7*L+x*3)).addScaledVector(ee,3-5*x),o.y+=5.4,X=59+9*L,B=.08*Math.sin(x*3.1)}else if(T==="pass"){let F=R.ships.filter(ee=>ee.rank>=3&&ee.die>n[A+1])[0]||Y;vt(F,-.75+x*.88,.183+.09*Math.sin(3*x),.32+.25*L,o),vt(F,-.19+.78*x,.037,.008,r),r.lerp(K.pos,.088),X=58+7*L,B=-.09+.13*x}else if(A===9){let F=i.fleets[1-i.winner].ships[0];o.copy(F.pos).addScaledVector(l.set(-.84+x*.88,.55,.98).applyQuaternion(F.rot),F.length*(1+.58*L)),r.copy(F.pos).lerp(i.fleets[i.winner].ships[0].pos,.19-.12*L),X=56+8*L,G="retreat"}else if(T==="duel"){let F=i.kills.find(ee=>ee.die>n[A]+2&&ee.die<n[A]+12&&ee.rank>=2)||Y;c.copy(i.fleets[1-F.f.side].ships[0].pos),o.copy(F.pos).addScaledVector(a.subVectors(F.pos,c).normalize(),F.length*.86),o.y+=37+x*16+L*40,o.z+=95-64*x,r.copy(F.pos).lerp(c,.37),X=53+12*L}else{let F=w.u*2.7+x*.61;o.set(389*Math.cos(F),172-90*x,389*Math.sin(F)).multiplyScalar(1+L*.47),r.copy(Y.pos).lerp(K.pos,.5),X=56,B+=.053*x}return{mode:G,roll:B,fov:X}}let f=new Map,u=ae(),m=ae(),g=new et;function v(S,b,A){let T=n.findLastIndex(G=>b>=G),x=A==="fall"?i.kills.find(G=>G.rank>=3&&b>G.die-2.75&&b<G.die+(G.failure==="core"?4.97:3.45)):null,w=A==="gravity"?i.wells.find(G=>G.weapon):null,U=A==="fall"&&T===n.length-1,R=w?"gravity":U?"end":x?"fall"+x.id:A+T,N=at((1.32-S.aspect)*1.02,0,1),Y=f.get(R);if(Y&&Y.aspect===N)return Y.dy;let K=w?w.t-2.199:U?n.at(-1):x?x.die-2.749:n[T],L=w?w.t+7.25:U?172:x?x.die+(x.failure==="core"?4.97:3.45):n[T+1],B=[];for(let G=K;G<L;G+=.16){for(let F of i.ships)nn(F,Math.min(G,F.die));if(t[T].lead&&tn(t[T].lead,G),h(S,G).mode===A)for(let F of i.ships){if(G>F.die+8)continue;let ee=F.length;if(g.copy(F.rot).invert(),(x||w||A==="system")&&F!==x&&F!==w?.source&&F!==t[T].raid?.target&&F.rank>=2&&G<F.die+2)for(let te=.12;te<=.82;te+=.077){if(m.lerpVectors(o,r,te).sub(F.pos).applyQuaternion(g),Math.abs(m.x)>ee*.54+2||Math.abs(m.z)>ee*(F.f.family?.283:.192)+3)continue;let Z=ee*.135+4;Math.abs(m.y)>Z+(1-te)*120||B.push([(-Z-m.y)/(1-te),(Z-m.y)/(1-te)])}if(u.subVectors(o,F.pos).applyQuaternion(g),Math.abs(u.x)>ee*.57+4||Math.abs(u.z)>ee*.255+4)continue;let fe=ee*(A==="guns"?.115:.223)+4;B.push([-u.y-fe,-u.y+fe])}}let X=0,$=0;B.sort((G,F)=>G[0]-F[0]);for(let[G,F]of B)X>G&&X<F&&(X=F);B.sort((G,F)=>F[1]-G[1]);for(let[G,F]of B)$>G&&$<F&&($=G);let pe=X<-$?X:$;f.set(R,{dy:pe,aspect:N});for(let G of i.ships)nn(G,Math.min(b,G.die));return t[T].lead&&tn(t[T].lead,b),h(S,b),pe}function p(S,b){let{mode:A,roll:T,fov:x}=h(S,b),w=v(S,b,A);if(S.position.copy(o),S.position.y+=w,A==="fall")for(let U of i.kills){let R=b-U.die;if(R<0||R>1.8||U.rank<3)continue;let N=Math.exp(-Math.max(0,R-.13)*5.4)*Qe(R,.045,.147)*U.length*.022;S.position.x+=Math.cos(R*46)*N,S.position.y+=Math.sin(R*58)*N}return S.lookAt(r),S.rotateZ(T),Math.abs(S.fov-x)>1e-4&&(S.fov=x,S.updateProjectionMatrix()),A}function d(S){for(let b of i.kills){if(b.rank<3)continue;let A=S-b.die;if(A>.19&&A<1.84)return 1-.58*Qe(A,.19,.42)*(1-Qe(A,1.19,1.84))}return 1}function _(S){let b=n.findLastIndex(A=>S>=A);return t[b].lead}return{update:p,speed:d,subject:_}}var Ke=i=>document.getElementById(i),T_={mute:"M11 4 5 9H2v6h3l6 5z M16 9l6 6m0-6-6 6",sound:"M11 4 5 9H2v6h3l6 5z M15 8q4 4 0 8 M18 5q7 7 0 14",full:"M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5",reduce:"M4 9h5V4m11 5h-5V4M9 20v-5H4m11 5v-5h5",help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 0 1 6 0c0 2-3 2.4-3 4.5 M12 17v.1",close:"M6 6l12 12M6 18 18 6",camera:"M4 6h10q2 0 2 2v8q0 2-2 2H4q-2 0-2-2V8q0-2 2-2z M16 10l6-3v10l-6-3",flight:"M12 2 2 21l10-5 10 5Z M12 16V9",next:"M5 5v14l11-7z M19 5v14",link:"M10 13.8a4.8 4.8 0 0 0 6.7 0l3.5-3.5a4.6 4.6 0 0 0-6.5-6.5l-2 2 M14 10.2a4.8 4.8 0 0 0-6.7 0l-3.5 3.5a4.6 4.6 0 0 0 6.5 6.5l2-2",pause:"M8 5v14M16 5v14",play:"M6 4v16l13-8Z",up:"M5 15l7-7 7 7",down:"M5 9l7 7 7-7"};function vn(i,e,t,n=!1){let s=Ke(i);s.querySelector("svg")?.remove(),s.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+T_[e]+'"/></svg>'),t&&(s.setAttribute("aria-label",t),s.title=t,n&&(s.querySelector("span").textContent=t))}var Ad=navigator.language.startsWith("sv"),Ve=(i,e)=>Ad?e:i;function Ed({eye:i,canvas:e,touch:t,renderer:n,audio:s,next:r,seek:o,toggle:a}){let c=new Set,l=Ke("guide"),h=Ke("stick"),f=new bn(0,0,0,"YXZ"),u=!1,m=!1,g=0,v,p=!0,d=performance.now(),_=-1,S,b,A=-1,T=0,x=0,w=0,U=!1,R=!1,N=!1,Y,K=!1;document.documentElement.lang=Ad?"sv":"en";let L=()=>{d=performance.now(),document.body.classList.remove("idle")};function B(y,M=2400){clearTimeout(Y),Ke("toast").textContent=y,Ke("toast").classList.add("show"),Y=setTimeout(()=>Ke("toast").classList.remove("show"),M)}for(let y of document.querySelectorAll("[data-icon]"))vn(y.id,y.dataset.icon);vn("help","help",Ve("Controls and audio","Styrning och ljud")),vn("close","close",Ve("Close","St\xE4ng")),vn("full","full",Ve("Fullscreen","Helsk\xE4rm")),vn("share","link",Ve("Copy battle link","Kopiera l\xE4nk till slaget")),vn("next","next",Ve("Next battle","N\xE4sta slag"),!0),vn("director","camera",Ve("Director","Regiss\xF6r"),!0),vn("free","flight",Ve("Free flight","Fri flygning"),!0),vn("up","up",Ve("Ascend","Stig")),vn("down","down",Ve("Descend","Sjunk")),Ke("seek").setAttribute("aria-label",Ve("Battle time","Tid i slaget"));let X=()=>{vn("sound",p?"mute":"sound",p?Ve("Sound off","Ljud av"):Ve("Sound on","Ljud p\xE5"),!0),Ke("sound").setAttribute("aria-pressed",String(!p))};X();async function $(){try{p=!await s.toggle(g),X()}catch(y){B(Ve("Audio unavailable in this browser","Ljud saknas i den h\xE4r webbl\xE4saren")),console.warn(y)}}Ke("sound").onclick=$,Ke("sfx").oninput=()=>s.volume(+Ke("sfx").value),Ke("fxlevel").firstElementChild.textContent=Ve("Volume","Volym"),Ke("guide").querySelector("h2").textContent=Ve("Controls and audio","Styrning och ljud"),Ke("info").textContent=Ve("The director follows the battle until one carrier falls. Use the link beside the title to share the same battle from the beginning.","Regiss\xF6ren f\xF6ljer striden tills ett av b\xE4rarskeppen faller. L\xE4nken vid titeln delar samma slag fr\xE5n b\xF6rjan.");let pe=t?[[Ve("Look","Titta"),Ve("Drag the view","Dra p\xE5 bilden")],[Ve("Fly","Flyg"),Ve("Left stick","V\xE4nster spak")],[Ve("Boost","\xD6ka farten"),Ve("Drag past the rim","Dra utanf\xF6r ringen")],[Ve("Climb / dive","Stig / sjunk"),Ve("Right buttons","H\xF6gerknapparna")]]:[[Ve("Fly","Flyg"),"W A S D"],[Ve("Look","Titta"),Ve("Drag the view","Dra med musen")],[Ve("Ascend / descend","Stig / sjunk"),"Q / E"],[Ve("Boost","\xD6ka farten"),"Shift"],[Ve("Change camera","Byt kamera"),"F"],[Ve("Return to battle","Tillbaka till slaget"),"G"],[Ve("Pause","Paus"),Ve("Space","Mellanslag")],[Ve("Sound","Ljud"),"M"],[Ve("Next battle","N\xE4sta slag"),"N"],[Ve("Hide controls","D\xF6lj kontroller"),"H"]];for(let[y,M]of pe){let C=document.createElement("div");for(let[V,I]of[["dt",y],["dd",M]]){let O=document.createElement(V);O.textContent=I,C.append(O)}Ke("shortcuts").append(C)}Ke("help").onclick=()=>l.showModal(),Ke("close").onclick=()=>l.close(),l.addEventListener("click",y=>{let M=l.getBoundingClientRect();y.target===l&&(y.clientX<M.left||y.clientX>M.right||y.clientY<M.top||y.clientY>M.bottom)&&l.close()}),l.onclose=L,Ke("full").hidden=!document.fullscreenEnabled,Ke("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{B(Ve("Fullscreen unavailable","Helsk\xE4rm \xE4r inte tillg\xE4nglig"))}},document.addEventListener("fullscreenchange",()=>vn("full",document.fullscreenElement?"reduce":"full",document.fullscreenElement?Ve("Exit fullscreen","L\xE4mna helsk\xE4rm"):Ve("Fullscreen","Helsk\xE4rm"))),Ke("share").onclick=async()=>{let y=new URL(location.href);y.search="",y.hash="",y.searchParams.set("seed",v.seed);try{await navigator.clipboard.writeText(y.href),B(Ve("Battle link copied","L\xE4nk till slaget kopierad"))}catch{window.prompt(Ve("Copy this link","Kopiera l\xE4nken"),y.href)}};let G=Ke("return"),F=Ke("victory"),ee=ae(),fe=ae();G.querySelector("span").textContent=Ve("Return to battle","Tillbaka till slaget")+(t?"":"  \xB7  G");function te(){if(!u)return;be(),L();let y=v.fleets[v.winner].ships[0];i.position.copy(y.pos).multiplyScalar(1.25).add(Ce.set(-46,74,158)),i.lookAt(ee),f.setFromQuaternion(i.quaternion,"YXZ"),G.hidden=!0}G.onclick=te,Ke("next").onclick=()=>r(),Ke("pause").onclick=()=>a(),Ke("seek").onpointerdown=()=>{R=!0,N=m,a(!0)},Ke("seek").oninput=y=>o(+y.target.value);let Z=()=>{R&&(R=!1,a(N))};window.addEventListener("pointerup",Z),window.addEventListener("pointercancel",Z);let me=ae(),Se=ae(),Ce=ae();function be(){_=A=-1,T=x=w=0,U=!1,c.clear(),me.setScalar(0),h.firstChild.style.transform=""}function Be(y,M=!0){u!==y&&(u=y,be(),L(),Ke("free").setAttribute("aria-pressed",String(u)),Ke("director").setAttribute("aria-pressed",String(!u)),Ke("touch").hidden=!t||!u,u&&(f.setFromQuaternion(i.quaternion,"YXZ"),f.z=0,M&&B(t?Ve("Drag to look \xB7 Left stick to fly","Dra f\xF6r att titta \xB7 Flyg med v\xE4nster spak"):Ve("Drag to look \xB7 WASD to fly \xB7 Shift to boost","Dra f\xF6r att titta \xB7 Flyg med WASD \xB7 Shift \xF6kar farten"),3100)))}Ke("director").onclick=()=>Be(!1),Ke("free").onclick=()=>Be(!0),e.addEventListener("pointerdown",y=>{_!==-1||y.button!==0||(_=y.pointerId,e.setPointerCapture(_),S=y.clientX,b=y.clientY)}),e.addEventListener("pointermove",y=>{if(y.pointerId!==_)return;let M=y.clientX-S,C=y.clientY-b;if(!u&&Math.hypot(M,C)<4)return;u||(Be(!0,!1),_=y.pointerId);let V=y.pointerType==="touch"?.0048:.0034;f.y-=M*V,f.x=at(f.x-C*V,-1.555,1.555),S=y.clientX,b=y.clientY}),e.onlostpointercapture=()=>{_=-1},e.addEventListener("wheel",y=>{y.preventDefault(),Be(!0,!1),me.addScaledVector(i.getWorldDirection(Ce),-Math.sign(y.deltaY)*55)},{passive:!1}),h.onpointerdown=y=>{A=y.pointerId,h.setPointerCapture(A),nt(y)};function nt(y){if(y.pointerId!==A)return;let M=h.getBoundingClientRect(),C=M.width*.34,V=y.clientX-M.x-M.width*.5,I=y.clientY-M.y-M.height*.5,O=Math.hypot(V,I);T=V/Math.max(C,O),x=I/Math.max(C,O),U=O>C*1.52,h.firstChild.style.transform="translate("+T*36+"px,"+x*36+"px)"}h.onpointermove=nt,h.onlostpointercapture=()=>{A=-1,T=x=0,U=!1,h.firstChild.style.transform=""};for(let[y,M]of[["up",1],["down",-1]])Ke(y).onpointerdown=C=>{Ke(y).setPointerCapture(C.pointerId),w=M},Ke(y).onlostpointercapture=()=>{w=0};let ke=["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE"];document.addEventListener("click",y=>{let M=y.target.closest("button");y.detail>0&&M&&M===document.activeElement&&M.blur()}),window.addEventListener("keydown",y=>{if(l.open){(y.key==="Escape"||y.code==="Escape")&&(y.preventDefault(),l.close());return}if(!(y.metaKey||y.altKey||y.ctrlKey)&&!(y.code==="Space"&&document.activeElement?.matches("button:focus-visible"))){if(y.code==="Space"&&y.preventDefault(),!y.repeat){if(y.code==="KeyH"&&!document.body.classList.contains("idle")){document.body.classList.add("idle"),d=-1/0;return}L(),y.code==="KeyF"&&Be(!u),y.code==="KeyG"&&te(),y.code==="KeyM"&&$(),y.code==="Space"&&a(),y.code==="KeyN"&&r(),y.code==="Escape"&&Be(!1),y.key==="?"&&l.showModal(),ke.includes(y.code)&&Be(!0,!1)}c.add(y.code)}}),window.addEventListener("keyup",y=>c.delete(y.code)),window.addEventListener("blur",()=>{be(),Z()});for(let y of["pointermove","pointerdown","wheel","focusin"])window.addEventListener(y,L,{passive:!0});let rt=y=>c.has(y)?1:0,se=new ti;se.add(i);let ve;navigator.xr&&isSecureContext&&navigator.xr.isSessionSupported("immersive-vr").then(y=>{Ke("xr").hidden=!y}).catch(()=>{}),Ke("xr").onclick=async()=>{try{ve=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]}),n.xr.enabled=!0,n.xr.setReferenceSpaceType("local"),n.xr.setFramebufferScaleFactor(.8),se.position.copy(i.position),se.rotation.y=f.setFromQuaternion(i.quaternion,"YXZ").y,i.position.setScalar(0),i.quaternion.identity(),se.updateMatrixWorld(!0),ve.addEventListener("end",()=>{ve=null,n.xr.enabled=!1,se.position.setScalar(0),se.rotation.set(0,0,0),se.updateMatrixWorld(!0),Be(!1),L()},{once:!0}),await n.xr.setSession(ve)}catch(y){ve&&ve.end().catch(()=>{}),B(Ve("VR unavailable","VR \xE4r inte tillg\xE4ngligt")),console.warn(y)}};function ye(y,M){if(M){let C=ve?.inputSources||[];for(let V of C){let I=V.gamepad?.axes;if(!I?.length)continue;let O=I.at(-2),J=I.at(-1),k=y*39;V.handedness==="left"?(Se.set(O,0,J),Se.length()>.12&&se.position.addScaledVector(Se.applyQuaternion(i.quaternion).applyQuaternion(se.quaternion),k)):Math.abs(J)>.11&&(se.position.y-=J*k)}return se.updateMatrixWorld(!0),!1}return u?(i.quaternion.setFromEuler(f),Se.set(rt("KeyD")-rt("KeyA")+T,0,rt("KeyS")-rt("KeyW")+x),Se.applyQuaternion(i.quaternion),Se.y+=rt("KeyQ")-rt("KeyE")+w,Se.clampLength(0,1).multiplyScalar(U||rt("ShiftLeft")||rt("ShiftRight")?204:49),me.lerp(Se,1-Math.exp(-7*y)),i.position.addScaledVector(me,y).clampLength(0,1650),fe.copy(ee).sub(i.position).applyQuaternion(ge.copy(i.quaternion).invert()),G.hidden=i.position.length()<405&&(i.position.length()<155||fe.z<-.21*fe.length()),G.hidden||(G.firstElementChild.style.transform="rotate("+Math.atan2(fe.x,fe.y)+"rad)"),!1):(G.hidden=!0,!0)}let ge=new et,we=-1,_e=Ke("intel"),qe=_e.querySelector("circle"),Ee=ae(),Ye=Ke("unit"),xe=Ke("action"),Pe=Ke("callout"),z=Pe.querySelector("rect"),tt={guns:Ve("Gunnery","Vapen"),shield:Ve("Shield generator","Sk\xF6ldgenerator"),drive:Ve("Propulsion","Drivning"),command:Ve("Command","Ledning")},Fe={guns:Ve("Battery silenced","Batteri utslaget"),shield:Ve("Shields down","Sk\xF6ld utslagen"),drive:Ve("Drifting","Driver fritt"),command:Ve("Fleet link lost","Flottkontakt bruten")},ze={escort:Ve("Escort","Eskort"),hunt:Ve("Pursuit","F\xF6rf\xF6ljande"),strike:Ve("Attack run","Anfall")};function Te(y,M){if(u||ve||d===-1/0||l.open){_e.toggleAttribute("hidden",!0);return}let C,V,I,O;if(y==="system"){let ne=v.highlights.find(Le=>g>=Le.t&&g<Le.end+3.46);if(!ne?.hit){_e.toggleAttribute("hidden",!0);return}C=ne.target,I=ne.t,O=ne.end+3.46;let j=C.systems[ne.system],Ae=Ea(j,g);V=Ae?tt[j.key]+"  \xB7  "+Ae+"%":Fe[j.key],!Ae&&j.key==="shield"&&ne.shield?.collapse&&g<ne.end+1.1&&(V=Ve("Shields collapsing","Sk\xF6lden kollapsar")),Ee.copy(ne.hit.localB).multiplyScalar(C.length).applyQuaternion(C.rot).add(C.pos)}else if(y==="retreat")C=v.fleets[1-v.winner].ships[0],I=89.4,O=94,Ee.copy(C.pos),V=Ve("Withdrawing","Drar sig undan");else if(M){C=M,I=g<34?25.5:g<80?70.5:99.5,O=I+3.4;let ne=C.row.home;V=g<Math.min(ne.die,ne.link.down,C.f.blackout)?ze[C.row.mission]:Ve("Link lost","Kontakt f\xF6rlorad"),Ee.copy(C.pos)}else{_e.toggleAttribute("hidden",!0);return}if(g<I||g>O){_e.toggleAttribute("hidden",!0);return}Ee.project(i);let J=(Ee.x+1)*innerWidth/2,k=(1-Ee.y)*innerHeight/2;if(Ee.z>1||J<10||J>innerWidth-10||k<30||k>innerHeight-35){_e.toggleAttribute("hidden",!0);return}_e.toggleAttribute("hidden",!1),_e.style.opacity=.93*Qe(g,I,I+.4)*(1-Qe(g,O-.66,O)),_e.style.setProperty("--ink",C.f.light),qe.setAttribute("cx",J),qe.setAttribute("cy",k);let H=at(J-innerWidth*.235,20,innerWidth-196),ce=at(k-Math.min(155,innerHeight*.22),Math.min(88,innerHeight*.21),innerHeight-115),P=H+84-J,Q=ce+26-k,q=Math.hypot(P,Q)||1;Ke("leader").setAttribute("d",`M${J+P*10/q} ${k+Q*10/q} L${H+84} ${ce+26} h-84`);let he=C.f.name+"   /   "+(M?Ve("Wing ","Grupp ")+(M.row.index+1):C.rank===4?Ve("Flagship","Flaggskepp"):Ve("Battleship","Slagskepp"));Pe.setAttribute("transform",`translate(${H} ${ce})`),(Ye.textContent!==he||xe.textContent!==V)&&(Ye.textContent=he,xe.textContent=V,z.setAttribute("width",Math.ceil(Math.max(Ye.getComputedTextLength(),xe.getComputedTextLength()))+14))}function D(y,M,C,V,I){g=y,Te(V,I),!M&&!l.open&&C-d>6300&&!(u&&t)&&!R&&!document.body.classList.contains("idle")&&!document.querySelector("#hud :focus-visible")&&document.body.classList.add("idle"),R||(Ke("seek").value=String(g),Ke("seek").style.setProperty("--elapsed",100*g/_n+"%"));let O=g>Ca+3.72&&g<168.1;if(O!==K&&(K=O,F.firstElementChild.textContent=O?v.name:"",F.lastElementChild.textContent=O?v.fleets[v.winner].name+Ve(" victorious"," segrar"):"",F.classList.toggle("show",O)),we!==Math.floor(g*4)){we=Math.floor(g*4),Ke("clock").textContent=Math.floor(g/60)+":"+String(Math.floor(g%60)).padStart(2,"0");for(let J of v.fleets){let k=Ke(J.side?"two":"one"),H=J.ships.reduce((P,Q)=>P+ +(Q.die>g),0)+J.wings.reduce((P,Q)=>P+ +(Q.die>g),0),ce=k.querySelector("b");(+ce.textContent!==H||!ce.textContent)&&(ce.textContent=String(H))}}}function le(y){v=y,g=0,we=-1,L(),K=!1,Ke("toast").classList.remove("show"),Ke("toast").textContent="",F.classList.remove("show"),G.hidden=!0,Ke("sector").textContent=v.name,document.title=v.name+" \xB7 Armada";for(let M of v.fleets){let C=Ke(M.side?"two":"one"),V=M.family?"M1 1 10 6 19 1 16 11 10 18 4 11 3 7 10 12 16 7 10 9Z":"M10 1 20 16 10 11 0 16Z M6 16 10 14 14 16 10 19Z";C.style.setProperty("--f",M.light),C.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="'+V+'"/></svg>'+M.name+"<b></b>"}ve||Be(!1)}function de(y){m=y,L(),vn("pause",m?"play":"pause",m?Ve("Play","Spela"):Ve("Pause","Pausa"))}return{battle:le,track:ye,pause:de,update:D}}function Cd(i,e){let t=[],n=new Set,s=new WeakMap;function r(h,f){s.set(h,{dest:f,inputs:0})}function o(h){let f=s.get(h);f&&f.inputs++===0&&(h.connect(f.dest),o(f.dest))}function a(h){let f=s.get(h);f&&--f.inputs===0&&(h.disconnect(),a(f.dest))}function c(h,f,u=1){if(n.size>=e)return;let m=t.pop()??{fader:i.createGain()},g=f?i.createBufferSource():i.createOscillator();f&&(g.buffer=f);let{fader:v}=m;return v.gain.cancelScheduledValues(0),v.gain.value=u,g.connect(v),v.connect(h),o(h),m.src=g,m.fading=!1,n.add(m),g.onended=()=>{g.onended=null,g.disconnect(),v.disconnect(),a(h),m.src=null,n.delete(m),t.push(m)},g}function l(){let h=i.currentTime;for(let f of n)f.fading||(f.fading=!0,f.fader.gain.setTargetAtTime(0,h,.012),f.src.stop(h+.08))}return{route:r,source:c,fade:l,get size(){return n.size}}}var Ls=(i,e=0)=>Number.isFinite(i)?i:e;function Rd(){let i,e,t,n,s,r,o,a=new Map,c,l=!1,h=!1,f=.82,u="",m=0,g=!1,v=ae(),p=ae(),d=ae(),_=ae(),S=ae(),b=ae();function A(se,ve){return r?r.route(se,ve):se.connect(ve),se}let T=(se,ve=1)=>{let ye=i.createGain();return ye.gain.value=ve,A(ye,se)};function x(se,ve,ye,ge=.55){let we=i.createBiquadFilter();return we.type=ve,we.frequency.value=ye,we.Q.value=ge,A(we,se)}function w(se,ve){let ye=i.createStereoPanner();return ye.pan.value=at(Ls(ve),-1,1),A(ye,se)}function U(se,ve,ye,ge,we,_e){let qe=T(se,0),Ee=qe.gain;return Ee.setValueAtTime(0,ve),Ee.linearRampToValueAtTime(ye,ve+ge),Ee.setValueAtTime(ye,ve+ge+we),Ee.exponentialRampToValueAtTime(1e-5,ve+ge+we+_e),qe}let R={};function N(se,ve,ye,ge,we,_e,qe){let Ee=i.sampleRate,Ye=gt(se),xe=Math.round(ve*Ee),Pe=i.createBuffer(1,xe,Ee),z=Pe.getChannelData(0),tt=Ye.range(1.38,1.81),Fe=Ye.range(.12,.48),ze=(we/ge)**(1/xe),Te=ge,D=0,le=0,de=0,y=0,M=0,C=0,V=0,I=.01;for(let O=0;O<xe;O++){let J=O/Ee,k=O/xe,H=2*Ye()-1;y+=(H-y)*85/Ee,M+=(y-M)*36/Ee;let ce=2*Math.PI*Te/Ee*(1+at(3*M,-.17,.17));Te*=ze;let P=Math.min(.48,ce);D+=P*le,le+=P*(H-D-_e*le),de+=.39*(H-de),C+=ce,V+=ce*(tt+Fe*k);let Q=Math.sin(C)+.47*Math.sin(V),q=qe*(.38+Math.min(.9,Math.abs(22*y)))*Q,he=Qe(J,0,ye)*(1-k)**2;z[O]=(le+q+.09*(de-D))*he,I=Math.max(I,Math.abs(z[O]))}for(let O=0;O<xe;O++)z[O]/=I;return Pe}function Y(){R.shield=[N("refraction",.87,.089,930,2630,.23,.47),N("ripple",.68,.072,1410,2240,.31,.38),N("deflection",.91,.094,1860,1120,.27,.39)],R.quench=[N("discharge",1.68,.15,2420,376,.39,.31),N("field loss",1.94,.18,1780,325,.57,.28)],R.arc=[N("filament",.55,.058,1240,2740,.53,.13),N("spark",.48,.064,2380,960,.69,.085),N("bolt",.71,.075,1780,1260,.37,.14)],R.plasma=[N("ion",1.06,.127,970,490,.53,.21),N("plasma",.87,.09,710,1630,.61,.22),N("lance",1.32,.16,510,1060,.74,.15)],R.rail=[N("bore",1.2,.104,385,1240,.68,.054),N("rail",.79,.084,1580,370,.39,.11),N("coil",.93,.112,680,284,.83,.079)],R.steel=[N("plate",1.13,.098,745,530,.41,.075),N("hull",1.43,.17,465,830,.47,.057),N("shear",.83,.086,1140,660,.57,.05)],R.vent=[N("gas",1.31,.102,2650,730,1.12,.008),N("seam",.85,.069,980,3460,.87,.014),N("jet",1.74,.147,1770,380,1.34,.021)]}let K=(se,ve)=>gt(s.seed+"/audio/"+se+"/"+ve);function L(se,ve,ye,ge,we,_e=1){if(!Number.isFinite(ve)||!Number.isFinite(ge))return;let qe=r.source(se,we.pick(R[ye]),ge);qe&&(qe.playbackRate.value=at(Ls(_e,1)*we.range(.78,1.26),.65,1.65),qe.start(ve))}function B(se,ve,ye,ge=0){let we=r.source(se,n);we&&(we.loop=!0,we.start(ve,Ls(ge)%4,ye))}function X(se,ve,ye,ge,we,_e,qe,Ee,Ye,xe=.81){let Pe=x(U(se,ve,ge,we,_e,qe),"bandpass",Ee,xe);Pe.frequency.setValueAtTime(Ee,ve),Pe.frequency.exponentialRampToValueAtTime(Ye,ve+we+_e+qe*.53),B(Pe,ve,we+_e+qe,ye()*4)}function $(se,ve,ye,ge){X(se,ve,ye,ge*4.8,ye.range(.16,.29),.23,ye.range(2.4,3.8),ye.range(141,284),ye.range(39,70)),X(se,ve+ye.range(.06,.21),ye,ge*5.4,ye.range(.31,.53),.18,4.1,ye.range(61,98),ye.range(34,48),1.25)}function pe(){i=new AudioContext({latencyHint:"interactive"});let se=i.sampleRate,ve=gt("armada/reverb");n=i.createBuffer(1,4*se,se);let ye=n.getChannelData(0);for(let tt=0;tt<ye.length;tt++)ye[tt]=ve()*2-1;Y();let ge=i.createBuffer(2,Math.floor(se*2.7),se);for(let tt=0;tt<2;tt++){let Fe=ge.getChannelData(tt);for(let ze=0;ze<Fe.length;ze++)Fe[ze]=(2*ve()-1)*(1-ze/Fe.length)**3.6*Math.min(1,ze/1040)}e=i.createGain(),e.gain.value=0,e.connect(i.destination);let we=i.createWaveShaper(),_e=new Float32Array(4097);for(let tt=0;tt<_e.length;tt++)_e[tt]=.92*Math.tanh((tt/2048-1)*1.71);we.curve=_e,we.oversample="2x",we.connect(e);let qe=x(we,"lowshelf",111,.7);qe.gain.value=3.4;let Ee=x(qe,"peaking",196,.86);Ee.gain.value=2.2;let Ye=x(Ee,"highpass",24,.66),xe=i.createDynamicsCompressor();xe.threshold.value=-14,xe.knee.value=10,xe.ratio.value=4.2,xe.attack.value=.008,xe.release.value=.24,xe.connect(Ye);let Pe=i.createConvolver();Pe.buffer=ge,Pe.connect(T(xe,.29));let z=T(xe);z.connect(Pe),t=T(z),c=T(z),r=Cd(i,96),i.addEventListener("statechange",Be)}function G(){r.fade(),a.clear(),u="",m=0}function F(se,ve,ye=se.pos){_.subVectors(ye,ve.position);let ge=Math.max(1,_.length());if(!Number.isFinite(ge))return{gain:0,pan:0,doppler:1,dist:1e3};_.divideScalar(ge);let we=Ls(S.subVectors(se.vel,p).dot(_)),_e=at(125/Math.max(1,125+we),.63,1.64);return{gain:1/(1+(ge/147)**1.64),pan:at(Ls(_.dot(d)),-1,1)*.94,doppler:_e,dist:ge}}function ee(se,ve,ye,ge){let we=r.source(se);if(we)return we.frequency.setValueAtTime(ye,ve),we.start(ve),we.stop(ve+ge),we.frequency}function fe(se,ve,ye,ge,we){let _e=se.source.die,qe=se.t+.72;if(ge<_e||ye>=qe)return 1;let Ee=F(se.source,ve,se.p),Ye=.36+.91*Ee.gain;if(ge<qe){let Fe=a.get(se);if(!Fe){let D=K("intake",se.t),le=D.range(.92,1.12),de=w(c,Ee.pan),y=T(de,0),M=x(y,"bandpass",160,D.range(1.9,3.2));B(T(M,2.7),we,4.4,D()*4),Fe={stereo:de,amp:y,air:M,tuning:le,lo:ee(T(y,.21),we,62,4.4),hi:ee(T(y,.11),we,428,4.4)},a.set(se,Fe)}let ze=(ge-_e)/(qe-_e),Te=ze*ze;return Fe.stereo.pan.setTargetAtTime(Ee.pan*(1-.78*ze),we,.04),Fe.air.frequency.setTargetAtTime((165+1650*Te)*Fe.tuning,we,.024),Fe.lo?.setTargetAtTime((62+204*Te)*Fe.tuning,we,.025),Fe.hi?.setTargetAtTime((428-162*Te)*Fe.tuning,we,.025),Fe.amp.gain.setTargetAtTime(Ye*(.11+1.23*Te)*Qe(ze,0,.24)*(1-Qe(ze,.89,.966)),we,.036),1-.97*Qe(ze,.05,.79)}a.get(se)?.amp.gain.setTargetAtTime(0,we,.009),a.delete(se);let xe=w(c,Ee.pan*.52),Pe=K("core",se.t),z=Pe.range(44,55);ee(U(xe,we,Ye*.53,.34,.21,3.8),we,z,4.36)?.exponentialRampToValueAtTime(z*.69,we+2.7),$(xe,we,Pe,Ye),L(xe,we,"vent",Ye*.54,Pe,.75);for(let Fe of[-1,1]){let ze=w(c,Fe*.73);X(ze,we+Pe.range(.16,.52),Pe,Ye*2.7,.32,.16,3.7,Pe.range(110,220),Pe.range(55,80),1.45)}return .03}function te(se,ve,ye,ge,we){let _e=F(se,ve),qe=w(t,_e.pan*.82),Ee=K(se.id,we),Ye=se.rank===4,xe=(.28+.86*_e.gain)*(Ye?1:se.rank===3?.48:.12);ge?(X(qe,ye,Ee,xe*1.6,.64,0,.25,Ee.range(72,113),Ee.range(1380,2110),1.6),X(qe,ye,Ee,xe*4.8,.58,.04,.32,58,Ee.range(92,161))):(X(qe,ye,Ee,xe*2.6,Ee.range(.08,.15),.08,2.4,Ee.range(870,1940),72),L(qe,ye,"vent",xe*.56,Ee),Ye&&$(qe,ye,Ee,xe*1.54))}function Z(se,ve,ye){let ge=F(se,ve),we=(.17+se.rank*.21)*(.24+.88*ge.gain),_e=ye+Math.min(.22,ge.dist*53e-5),qe=w(t,ge.pan),Ee=K(se.id,se.die),Ye=.9+se.rank*.64;if(L(qe,_e,"vent",we*.88,Ee,ge.doppler),X(qe,_e,Ee,we*2.65,Ee.range(.106,.21),.09,Ye,Ee.range(430,970)*ge.doppler,Ee.range(67,140)),!(se.rank<2)){$(qe,_e,Ee,we*(se.rank===4?1.87:1.13)),L(qe,_e,"steel",we*.81,Ee,.82);for(let xe of se.breakup.parts){if(!xe.impulse)continue;let Pe=we*Math.min(.41,xe.impulse*4);L(qe,_e+xe.after,Ee()<.52?"steel":"vent",Pe,Ee,.83+xe.spin),se.failure==="magazine"&&Ee()<.4&&L(qe,_e+xe.start,"vent",Pe*.72,Ee)}if(se.failure==="drive"&&X(qe,_e,Ee,we*2.2,.24,.41,2.48,340,Ee.range(860,1510),1.98),se.rank===4){let xe=w(c,ge.pan*.45);$(xe,_e+Ee.range(.64,1.08),Ee,1.29),L(xe,_e+Ee.range(.51,.89),"steel",.68,Ee,.7)}}}function me(se,ve,ye,ge){if(!se.kill&&!se.shield?.collapse&&r.size>=64)return;let we=F(ge?se.target:se.gun,ve),_e=K(se.gun.id,ge?se.end:se.t),qe=se.kind==="bolt",Ee=se.broadside&&se.mount>0,Ye=qe?.11+.76*we.gain:Ee?.23+.61*we.gain:.46+.88*we.gain;if(!se.kill&&!se.featured&&!se.shield?.collapse&&se.kind!=="gravity"&&_e()>Ye)return;let xe=ye+Math.min(.24,we.dist*44e-5),Pe=(.048+.95*we.gain)*(Ee?.54:qe?.43:.98)*_e.range(.55,1.11),z=se.kind==="rail"||se.kind==="missile",tt=se.kind==="lance"||se.kind==="ion",Fe=x(w(t,we.pan),"lowpass",_e.range(4100,7600)/(1+we.dist*.012),.71);if(ge&&se.shield){let ze=se.shield.collapse;L(Fe,xe,ze?"quench":"shield",Pe*(ze?1.14:.76),_e,ze?.92:we.doppler),ze&&X(Fe,xe,_e,Pe*1.85,.16,.12,1.44,_e.range(1650,2470),345,1.47)}else if(ge&&se.system==="drive")L(Fe,xe,"vent",Pe*.81,_e,.83),X(Fe,xe,_e,Pe*.93,.24,.31,1.8,2310,525,1.16);else if(ge){let ze=qe?"arc":tt||se.kind==="flak"?"vent":"steel";L(Fe,xe,ze,Pe*(z?.87:.42),_e,we.doppler)}else if(se.kind==="missile"||se.kind==="gravity")L(Fe,xe,"vent",Pe*.66,_e),X(Fe,xe,_e,Pe*1.73,.19,.28,1.34,_e.range(195,330),_e.range(790,1670));else if(tt){let ze=se.kind==="lance"?.62:.19;X(Fe,xe,_e,Pe*1.63,.127,ze,1.1,_e.range(330,690),_e.range(120,310),1.34),L(Fe,xe,"plasma",Pe*.67,_e,we.doppler)}else{let ze=qe?"arc":se.kind==="flak"?"vent":se.kind==="plasma"?"plasma":"rail";L(Fe,xe,ze,Pe*(qe?.49:z?1.03:.78),_e,we.doppler),!Ee&&(se.broadside||z)&&X(Fe,xe,_e,Pe*3.4,_e.range(.14,.26),_e.range(.19,.42),_e.range(1.25,2.1),_e.range(180,386),_e.range(72,145))}}let Se,Ce=0,be;function Be(){if(!l||h||i.state==="running"||i.state==="closed"||Se||performance.now()<Ce)return;let se=Se=i.resume();se.catch(()=>{Se===se&&(Ce=performance.now()+1e3)}).finally(()=>{Se===se&&(Se=null)})}function nt(se){h=se,l&&(se?(Se=null,Ce=0,i.suspend()):Be())}function ke(se,ve,ye,ge,we){if(!l||h||!i||!Number.isFinite(se)||!Number.isFinite(ve))return;if(i.state!=="running"){Be();return}let _e=i.currentTime;g&&(G(),g=!1);let qe=s.kills.at(-1).die,Ee=qe-ve,Ye=Ee>0&&Ee<.58?.034:1;u!==we||!(ge>0)?p.setScalar(0):p.subVectors(ye.position,v).multiplyScalar(1/ge).clampLength(0,75),v.copy(ye.position),u=we,d.set(1,0,0).applyQuaternion(ye.quaternion);for(let xe of s.ships)xe.arrive-.67>se&&xe.arrive-.67<=ve&&(xe.rank>=3||xe.id%4===0)&&te(xe,ye,_e,!0,xe.arrive-.67),xe.arrive>se&&xe.arrive<=ve&&te(xe,ye,_e,!1,xe.arrive),xe.depart-.67>se&&xe.depart-.67<=ve&&te(xe,ye,_e,!0,xe.depart-.67),xe.depart>se&&xe.depart<=ve&&te(xe,ye,_e,!1,xe.depart),xe.die>se&&xe.die<=ve&&!xe.breakup.core&&Z(xe,ye,_e);for(let xe of s.collisions){if(xe.t<=se||xe.t>ve)continue;let Pe=F(xe.u,ye),z=w(t,Pe.pan),tt=.16+.96*Pe.gain,Fe=K(xe.u.id,xe.t);L(z,_e,"steel",tt,Fe,.79),X(z,_e,Fe,tt*1.52,.083,.05,1.56,Fe.range(970,1560),224)}for(let xe of s.wells){let Pe=xe.source.breach;if(Pe?.sites&&ve>xe.t+(xe.weapon?3.09:.72)&&se<Pe.time+8)for(let z of Pe.sites){let tt=Pe.time+z.delay;if(tt<=se||tt>ve||z.seed%3!==1)continue;let Fe=Pe.bow&&z.point.x>Pe.center.x?Pe.bow:xe.source;b.copy(z.point);let ze=xe.weapon?null:xe.source.breakup.cells[z.zone];if(ze?.dead)continue;ze&&b.applyQuaternion(ze.q).add(ze.offset),b.multiplyScalar(Fe.length).applyQuaternion(Fe.rot).add(Fe.pos);let Te=F(xe.source,ye,b),D=K(z.seed,tt);L(w(c,Te.pan),_e,D()<.72?"vent":"steel",(.12+.55*Te.gain)*z.size,D,.81+z.size*.57)}if(!xe.weapon)Ye=Math.min(Ye,fe(xe,ye,se,ve,_e)),ve>=xe.t+.72&&(Ye=Math.min(Ye,.03+.97*Qe(ve-xe.t,.91,2.55)));else if(xe.t>=se&&xe.t<ve){let z=F(xe.source,ye),tt=w(t,z.pan),Fe=.42+z.gain,ze=K("torpedo",xe.t);X(tt,_e,ze,Fe*4.2,2.83,.045,.36,ze.range(53,78),ze.range(130,192),1.49),$(tt,_e+3.09,ze,Fe*1.25),L(tt,_e+3.09,"steel",Fe*.68,ze,.78)}}Ye!==be&&(t.gain.setTargetAtTime(Ye,_e,Ye<1?.06:.012),be=Ye);for(let xe=Ts(s.events,se-5);xe<s.events.length&&s.events[xe].t<ve;xe++){let Pe=s.events[xe];if(Pe.blocked)continue;Pe.t>=se&&(_e>=m||Pe.kill||Pe.featured&&Pe.mount===0)&&(me(Pe,ye,_e,!1),m=_e+K("spacing",Pe.t).range(.045,.127));let z=Pe.shield?.at??Pe.end;!Pe.miss&&(z===Pe.t?z>=se:z>se)&&z<=ve&&(!Pe.kill||Pe.shield)&&me(Pe,ye,_e,!0)}for(let xe of s.fighters)xe.die>se&&xe.die<=ve&&xe.pos.distanceToSquared(ye.position)<3900&&Z(xe,ye,_e)}async function rt(){return i||pe(),l=!l,l&&(g=!0,await i.resume(),h&&await i.suspend()),e.gain.setTargetAtTime(l?f:0,i.currentTime,.029),l||setTimeout(()=>{l||i.suspend()},240),l}return{toggle:rt,update:ke,pause:nt,seek(){g=!0},battle(se){s=se,g=!0},volume(se){f=at(Ls(se,f),0,1),l&&e&&e.gain.setTargetAtTime(f,i.currentTime,.04)},status(){return l?i.state:"off"},record(){return o||(o=i.createMediaStreamDestination(),e.connect(o)),o.stream}}}var Li=i=>document.getElementById(i),Ar=new URLSearchParams(location.search),Id=matchMedia("(pointer:coarse)").matches,Er=Id||innerWidth<700,Cr=Li("space");function Ua(i){Li("splash").hidden=!0,Li("hud").hidden=!0,Li("error").hidden=!1,Li("error").textContent=i}async function A_(){let i=Cr.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!i){Ua("Armada needs WebGL 2. Enable hardware acceleration or try a different browser.");return}let e=new _a({canvas:Cr,context:i,alpha:!1});e.info.autoReset=!1,e.debug.onShaderError=(te,Z,me,Se)=>{let Ce=[te.getProgramInfoLog(Z),te.getShaderInfoLog(me),te.getShaderInfoLog(Se)].join(" ");console.error(Ce),Ua("Unable to render the scene. "+Ce)};let t=new Ks,n=new Qt(49,innerWidth/innerHeight,.16,9e3),s=bd(e),r=Yu(),o=Rd(),a=Ed({eye:n,canvas:Cr,touch:Id,renderer:e,audio:o,next:B,seek:L,toggle:K}),c,l,h,f,u,m=0,g=1,v=0,p=!1,d=!0,_,S=0,b=0,A=0,T=0,x=0,w,U=4,R=Ar.has("test"),N={};function Y(){let te=Math.min(devicePixelRatio,Er?1.5:1.55,Math.sqrt((Er?122e4:374e4)/(innerWidth*innerHeight)));n.aspect=innerWidth/innerHeight,n.updateProjectionMatrix(),w=Math.max(2,Math.round(innerHeight*te*g)),e.xr.isPresenting||s.resize(Math.max(2,Math.round(innerWidth*te*g)),w,!Er&&g>.9)}function K(te=!p){p=te,a.pause(p),o.pause(p),m=0}function L(te){v=at(te,0,_n-.01),o.seek(v)}function B(te=lc()){let Z=new URL(location.href);Z.searchParams.set("seed",te),history.replaceState(null,"",Z),l?.dispose(),h?.dispose(),f?.dispose(),c=Hu(te),l=Zu(t,e,c,r,Er),h=vd(t,c,e,r),f=Sd(t,c,r),u=Td(c),v=0,o.battle(c),a.battle(c),m=0,U=4,b=S=0,K(!1)}let X=[],$=[],pe=[],G=new Zt,F=Ar.has("bench")&&i.getExtension("EXT_disjoint_timer_query_webgl2");function ee(te){if(!(R||document.hidden||te<=0||e.xr.isPresenting)){if(U>0){U--;return}if(b+=Math.min(.55,te),S++,b>=1.55){A=S/b,S=b=0,T=A<53?T+1:0,x=A>55?x+1:0;let Z=g;(T>=2||A<22)&&(Z=Math.max(.5,g*(A<35?.73:.88))),x>=6&&(Z=Math.min(1,g+.056)),Z!==g&&(g=Z,Y(),T=x=0)}}}function fe(te){let Z=e.xr.isPresenting,me=m?Math.max(0,(te-m)/1e3):0;m=te;let Se=Math.min(.25,me);ee(me);let Ce=v;p||(v+=Se*u.speed(v)),v>=_n&&B(),Xu(c,v),dd(c,v),_=a.track(Se,Z)?u.update(n,v):Z?"xr":"free",Z||n.updateWorldMatrix(!0,!1);let be=g<.83||Er||Z;e.info.reset(),l.update(v,Z),Z&&(n.getWorldPosition(G.position),n.getWorldQuaternion(G.quaternion));let Be=Z?G:n,nt=f.update(v,Be,w,be,Z);if(h.update(v,Z,nt,Be,w,be),p||o.update(Ce,v,Be,Se,_),F&&pe.length<20){let ke=i.createQuery();i.beginQuery(F.TIME_ELAPSED_EXT,ke),pe.push(ke)}if(Z?e.render(t,n):s.render(t,n,c.sun,1-Qe(v,_n-2.2,_n),c.wells.find(ke=>v>=ke.t&&v<ke.t+Tr),nt,v,f.shockwave),F)for(i.getQuery(F.TIME_ELAPSED_EXT,i.CURRENT_QUERY)&&i.endQuery(F.TIME_ELAPSED_EXT);pe.length&&i.getQueryParameter(pe[0],i.QUERY_RESULT_AVAILABLE);){let ke=pe.shift();!i.getParameter(F.GPU_DISJOINT_EXT)&&$.length<36e3&&$.push(i.getQueryParameter(ke,i.QUERY_RESULT)/1e6),i.deleteQuery(ke)}a.update(v,p,te,_,_==="escort"?u.subject(v):null),d&&(Li("splash").style.opacity=0,setTimeout(()=>Li("splash").hidden=!0,550),d=!1),Object.assign(N,{t:v,mode:_,paused:p,scale:g,average:A,seed:c.seed,draws:e.info.render.calls,triangles:e.info.render.triangles,hdr:s.hdr,flashes:nt[0].power+nt[1].power,audio:o.status(),camera:Be.position.toArray()}),Ar.has("bench")&&me>0&&X.length<36e3&&X.push(me*1e3)}window.addEventListener("resize",Y),document.addEventListener("visibilitychange",()=>{m=0,o.pause(document.hidden||p)}),Cr.addEventListener("webglcontextlost",te=>{te.preventDefault(),Ua("Graphics context lost. Reconnecting\u2026")}),Cr.addEventListener("webglcontextrestored",()=>location.reload()),e.xr.addEventListener("sessionend",Y),Y(),B(Ar.get("seed")?.slice(0,64)||lc()),(R||Ar.has("bench"))&&(window.armada={stats:N,metrics:X,gpu:$,frame(te){R&&(L(te),m=0,fe(performance.now()))},next:B,get world(){return c},eye:n,renderer:e,audio:o,ui:a}),R?(fe(0),Li("splash").hidden=!0):e.setAnimationLoop(fe)}A_().catch(i=>{console.error(i),Ua(String(i))});
