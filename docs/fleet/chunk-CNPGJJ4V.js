import{h as Ze,i as G,j as $e,k as Ee,r as Ge}from"./chunk-NGH6CFWE.js";import{B as O,Ba as ie,Bb as le,Ea as Qe,L as Ve,M as De,P as Pe,Q as re,R as Ie,S as Ne,U as He,Y as je,b as oe,ca as ne,eb as f,fa as Ue,g as Le,ga as Oe,i as me,j as Be,k as Ce,kb as Xe,m as Fe,ma as _e,nb as Ye,qa as E,ra as Re,s as Ae,t as ae,v as qe,z as We,za as he}from"./chunk-IH2UID3D.js";function Lt(){let t=new He,e=new O,i=new De,o,n;function a(c,p){o=c?.matrixWorldInverse.elements,o&&(t.setFromProjectionMatrix(e.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),n=2/(p*c.projectionMatrix.elements[5]))}function d(c,p){return o?(i.center.copy(c),i.radius=p,t.intersectsSphere(i)):!0}let l=c=>-(o[2]*c.x+o[6]*c.y+o[10]*c.z+o[14]);function s(c,p){return!o||d(c,Math.SQRT2*Math.max(p,2*n*l(c))+.001)}function u(c,p,v){if(!o)return!0;let y=Math.max(v,1.35*n*Math.max(l(c),l(p)))+.001;for(let h of t.planes)if(h.distanceToPoint(c)<-y&&h.distanceToPoint(p)<-y)return!1;return!0}return{update:a,visible:d,depth:c=>o?l(c):1/0,sprite:s,ribbon:u}}function Ke(t,e){let i=!0;return o=>{if(t.visible=i||o>0,i=!1,!!o)for(let n of e)n.clearUpdateRanges(),n.addUpdateRange(0,o*n.itemSize),n.needsUpdate=!0}}var{exp:Z,sin:b,cos:xe,abs:tt,min:H,max:q,hypot:It}=Math,ot=t=>H(1,q(0,t)),dt=(t,e)=>e.set(.34-t*.171,.058,t%2?.055:-.055),K=f();function ft(t,e){let i=t.breakup,o=e.fire??e.center;if(t.failure==="magazine"&&!t.breach?.bow){for(let a=0;a<Ye.length;a++)if(dt(a,K),K.x>e.center.x-e.half&&K.x<e.center.x+e.half&&tt(K.z-e.center.z)<(e.wide??.1)+.03)return[...K.toArray(),1]}let n=e.breaches?.some(a=>a.seed%3)??e.n>90;return[o.x,o.y,o.z,n?.8:0]}function pt(t,e,[i,o,n,a]){let d=e.distanceToSquared(t),l=(e.x-i)**2+(e.y-o)**2+(e.z-n)**2;return H(1,1.15*Z(-d/.036)+a*Z(-l/.0075))}var vt=t=>1.5*Z(-.62*q(0,t)-.13*q(0,t)**2),at=`
float burnt(vec3 p,vec3 source,vec4 hearth){
  vec3 d=p-source,f=p-hearth.xyz;
  return min(1.,1.15*exp(-dot(d,d)/.036)+hearth.w*exp(-dot(f,f)/.0075));
}`,rt=`float glow(float t){t=max(0.,t);return 1.5*exp(-.62*t-.13*t*t);}
`,ut=(t,e)=>{let i=t>>2,o=t%4;return e<16?e===1<<i?t+4:t-4:e===64?i*4+(o===3?0:3):o===1||o===2?-1:i*4+(e===16?1:2)},ce=f(),F=f();function Je(t,e,i){let o=t.a.distanceTo(t.b),n=ot(t.a.distanceTo(e)/q(1e-9,o)),a=q(1,t.steps),d=H(a-1,Math.floor(n*a));return[0,1].map(l=>{let s=f().lerpVectors(t.a,t.b,(d+l)/a),u=l?n*a-d:1-n*a+d;F.set(s.y*87+s.z*61,s.z*87+s.x*61,s.x*87+s.y*61).addScalar(i*2.39);let c=f(b(F.x)+.58*b(F.y*2.14),b(F.y)+.58*b(F.z*2.14),b(F.z)+.58*b(F.x*2.14)),p=.072*c.z,v=c.multiplyScalar(.008);return v.x+=.0046*b(s.x*477+F.z*3.4+i),v.y+=.0046*b(s.y*477+F.x*3.4+i),v.z+=.0046*b(s.z*477+F.y*3.4+i),{to:v.multiplyScalar(u),late:p,fold:u*.012*b(10*s.x-.65)}})}var mt=f();function fe(t,e,i,o,n,a,d=mt){let l=!!t.breakup.bent,s=(n-e.start)*(l?.3:1);E(t,e,i,n,d),ce.setScalar(0);for(let u of o)ce.addScaledVector(u.to,ae.smoothstep(s+u.late,-.055,.24)),l||(ce.y+=u.fold*ae.smoothstep(s,-.04,.29));return a.copy(ce).applyQuaternion(e.q).add(d)}var ge=f(),se=f();function ht(t,e,i){let o=null,n=.013**2;for(let a of t){se.subVectors(a.b,a.a),ge.copy(a.a).addScaledVector(se,ot(e.clone().sub(a.a).dot(se)/q(1e-9,se.lengthSq())));let d=ge.distanceToSquared(e);d<n&&(n=d,o=a,i.copy(ge))}return o}function Nt(t,e,i){let o=t.breakup,{open:n,host:a}=o,d=t.f.family===2,l=new Map,s=t.breach;o.bands=[],o.leaks=[];for(let p of t.model.edges){if(!(n[p.id]&p.bit))continue;let v=p.id*128+p.bit;(l.get(v)??l.set(v,[]).get(v)).push(p)}let u=[0,0,1,2,3][t.rank]*(i?.67:1),c=o.bent?.pace??1.6;for(let[p,v]of l){let y=p>>7,h=p&127,T=ut(y,h),m=T<0?null:l.get(T*128+h);if(!m)continue;let r=v.map(L=>L.a.distanceTo(L.b)),g=r.reduce((L,C)=>L+C,0),W=()=>{let L=e()*g,C=r.findIndex(U=>(L-=U)<0);return v[q(0,C)]},_=u*(h<16?1:.35),S=Math.floor(_)+(e()<_%1?1:0),R=[];for(let L=0,C=S,U=0;C&&U<S*7;U++){let k=W(),Q=k.a.distanceTo(k.b);if(Q<.013)continue;let M=f().lerpVectors(k.a,k.b,e.range(.2,.8)),z=f();if(R.some(ue=>ue.distanceTo(M)<.03)||s&&(M.distanceTo(s.center)<s.radius+.01||s.bow&&M.x>s.center.x))continue;let w=ht(m,M,z);if(!w)continue;let x=a[o.at(M,y)],j=a[o.at(z,T)];if(!x||!j||x===j||x.fall||x.radius<.045)continue;R.push(M);let B=f().subVectors(k.b,k.a).normalize(),pe=f().crossVectors(k.normal,B).normalize(),te=f().crossVectors(B,pe).normalize();te.dot(k.normal)<0&&te.negate();let ke=H(x.start,j.start),Me=pt(o.source,M,x.hearth??=ft(t,x));if(!L++){let ue=H(Q*.45,.05);o.leaks.push({a:x,c:j,root:M,mate:z,out:pe,dir:te,along:B,reach:ue,start:ke,hot:Me,power:e.range(.55,1)*(h<16?1:.7),seed:Math.floor(e()*140)})}C--;let ve=e()<.16,ct=(e()<.2?e.range(.13,.2):e.range(.055,.13))*(d?.55:1)*(ve?.8:1),Te=H(Q*.9,ve?e.range(.0032,.0055):e.range(.013,.034)),Se={a:x,c:j,root:M,mate:z,hold:Je(k,M,t.row??0),grab:Je(w,z,t.row??0),out:pe,dir:te,along:B,start:ke,hot:Me,len:ct,width:Te,thick:ve?Te*.8:e.range(9e-4,.0018),curl:(e()<.78?1:-.45)*e.range(.7,2.5)*(d?.3:1),lean:e.range(-.45,.45),wring:e.range(-1.3,1.3)*(d?.3:1),seed:e()*50,color:Ge(k.color),pace:c,snap:1/0,rest:f()};gt(t,Se),o.bands.push(Se)}}}var ye=f(),we=f(),xt=new qe;function gt(t,e){let i=o=>(he(e.a,o),he(e.c,o),e.a.dead||e.c.dead?!1:(fe(t,e.a,e.root,e.hold,o,ye),fe(t,e.c,e.mate,e.grab,o,we),we.distanceTo(ye)<=e.len));for(let o=e.start;o<14;o+=.08){if(i(o))continue;if(e.a.dead)return;let n=q(e.start,o-.08),a=o;for(let d=0;d<9;d++){let l=(n+a)/2;i(l)?n=l:a=l}i(n),e.snap=a,e.rest.subVectors(we,ye).clampLength(0,e.len).applyQuaternion(xt.copy(e.a.q).invert());return}}var yt=`
attribute vec4 root,tip,pull0,pull1,side0,side1;
attribute vec3 paint;
varying vec3 vWorld,vPaint;
varying vec4 vBand;
varying float vHeat;
void main(){
  float s=position.x,seed=pull0.w,len=length(pull0.xyz)+1e-6;
  // Torn at a slant, with teeth, once the far end has let go.
  bool tied=side1.w>1.5;float set=tied?side1.w-2.:side1.w;
  if(!tied)s*=1.-.07*(1.+position.y*sin(seed*3.1))-.035*sin(position.y*7.+seed);
  float q=1.-s;
  vec3 p=q*q*(1.+2.*s)*root.xyz+s*s*(3.-2.*s)*tip.xyz+s*q*q*pull0.xyz-s*s*q*pull1.xyz;
  vec3 along=6.*s*q*(tip.xyz-root.xyz)+q*(1.-3.*s)*pull0.xyz+s*(3.*s-2.)*pull1.xyz;
  along=normalize(along+pull0.xyz*1e-4);
  vec3 wide=mix(side0.xyz,side1.xyz,s);
  wide=normalize(wide-along*dot(wide,along)+vec3(0.,1e-6,0.));
  vec3 up=cross(along,wide);
  // Sharp folds, not waves: plate gives way along a line. Each side is torn
  // on its own.
  float loose=min(1.,6.*s*(1.-s)),bay=s*(2.+1.6*fract(seed*.37))+seed;
  p+=up*min(.07*len,1.1*root.w)*loose*((abs(fract(bay*.5)-.5)*4.-1.)+.27*(abs(fract(bay*1.3)-.5)*4.-1.))*set;
  float notch=fract(sin(floor(s*11.+seed*position.y)*12.9898+seed)*43758.5453);
  float w=root.w*(1.-.62*s*s)*(.72+.5*notch);
  vec3 at=p+wide*position.y*w*.5+up*(position.z*tip.w*.5+.34*w*loose*position.y*position.y*sin(seed+floor(bay)*2.4));
  vWorld=at;vPaint=paint;vBand=vec4(position.x*side0.w,position.y*side0.w*root.w*.5/len,position.y,seed);
  vHeat=pull1.w;
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);
}`,wt=le+G.slice(0,G.indexOf("float sunlight(){")).replace("varying float tile;","")+`
uniform vec3 key,starColor,nebula,planetLight,planetDir,burstA,burstB;
uniform float wattA,wattB;
uniform bool screenOutput;
varying vec3 vWorld,vPaint;
varying vec4 vBand;
varying float vHeat;
vec3 fire(vec3 p,float w,vec3 n){
  vec3 dir=p-vWorld;
  return vec3(1.,.36,.1)*w*(.06+.94*max(dot(normalize(dir),n),0.))/(64.+dot(dir,dir));
}
void main(){
  vec3 v=cameraPosition-vWorld;float dist=length(v);v/=dist;
  vec3 n=normalize(cross(dFdx(vWorld),dFdy(vWorld)));
  vec4 rough1=texture2D(relief,vBand.xy+vBand.w),stock1=texture2D(stock,vBand.xy+vBand.w);
  n=normalize(n+(rough1.xyz-.5)*.35);
  float value=dot(vPaint,vec3(.2126,.7152,.0722));
  // Bare along the torn sides, scorched where it burned.
  float torn=smoothstep(.55,1.,abs(vBand.z)+.3*(stock1.r-.5));
  float bare=clamp(make.x*.6+stock1.g*.6+torn*.7,0.,1.);
  vec3 paint=mix(vec3(value),vPaint,make.z)*make.w*mix(1.,.085/max(value,.02),.5)*(.6+.8*stock1.r)*(1.-.6*stock1.a);
  float rough=clamp(make.y+.1+(rough1.b-.47)*.9-torn*.08,.2,.95);
  vec3 f0=mix(vec3(.04),vec3(.46,.46,.47),bare),matte=paint*(1.-bare);
  vec3 color=starColor*3.2*(matte*max(0.,dot(n,key))+glint(n,v,key,rough,f0)*.42);
  vec3 sky=surroundings(n,5.5);
  sky=mix(vec3(dot(sky,vec3(.3,.5,.2))),sky,.45)*1.05+nebula*.22+vec3(.007,.008,.0098);
  color+=matte*(sky+planetLight*1.5*max(0.,.21+.79*dot(n,planetDir)))*.7;
  vec2 share=reflected(clamp(dot(n,v),.02,1.),rough);
  color+=(surroundings(reflect(-v,n),1.+rough*4.6)*1.6+planetLight*.5*max(0.,dot(reflect(-v,n),planetDir)))*(f0*share.x+share.y)*.6;
  color+=(fire(burstA,wattA,n)+fire(burstB,wattB,n))*(matte+f0*.6+.02)*1.15;
  float heat=vHeat*(.03+1.5*torn*torn*torn)*(.15+1.5*noise3(vec3(vBand.xy*5.,vBand.w)));
  heat=clamp(heat,0.,3.);
  color+=heat*vec3(2.47,.26,.014)+heat*heat*vec3(.39,.27,.078);
  color=mix(color,vec3(.021,.035,.057),1.-exp(-dist*.0002));
  if(screenOutput)color=pow(color/(1.+color),vec3(.455));
  gl_FragColor=vec4(color,1.);
}`;function bt(t){let e=[],i=[],o=[[-1,-1],[0,-1],[1,-1],[1,1],[0,1],[-1,1]],n=o.length;for(let l=0;l<=t;l++)for(let[s,u]of o)e.push(l/t,s,u);for(let l=0;l<t;l++)for(let s=0;s<n;s++){let u=l*n+s,c=l*n+(s+1)%n;i.push(u,c,u+n,c,c+n,u+n)}let a=t*n;for(let l=1;l<n-1;l++)i.push(a,a+l,a+l+1);let d=new Oe;return d.setAttribute("position",new Ve(e,3)),d.setIndex(i),d}var de=new O,zt=f(),V=f(),D=f(),P=f(),I=f(),A=f(),X=f(),N=f(),Y=f(),J=f(),et=f(),ee=f(),be=t=>Number.isFinite(t)?t:0;function Ht(t,e,i,o,n,a,{visible:d,depth:l}){let s=bt(a?10:18),u=["root","tip","pull0","pull1","side0","side1","paint"],c={};for(let m of u){let r=new Ne(new Float32Array(n*(m==="paint"?3:4)),m==="paint"?3:4);r.setUsage(Ae),s.setAttribute(m,r),c[m]=r}let p=new ne({vertexShader:yt,fragmentShader:wt,side:oe,uniforms:{...e,make:{value:o},seam:{value:1},shaded:{value:!1},shadeMap:{value:null},shadeLo:{value:f()},shadeSize:{value:f(1,1,1)}}}),v=new re(s,p);v.frustumCulled=!1,t.add(v);let y=Ke(v,Object.values(c)),h=0;function T(m,r,g){let{a:W,c:_}=r;if(g<r.start||W.dead||h>=n||Qe(m,r.root,m.die+g))return;let S=m.length;if(de.compose(m.pos,m.rot,zt.setScalar(S)),fe(m,W,r.root,r.hold,g,V,ee),!d(et.copy(V).applyMatrix4(de),r.len*S*1.3))return;let R=ae.smoothstep(l(et),r.len*S*.35,r.len*S*1.1);if(!R)return;E(m,W,J.copy(r.root).addScaledVector(r.dir,-.008),g,P).sub(ee).normalize().negate(),E(m,W,J.copy(r.root).addScaledVector(r.out,.008),g,I).sub(ee),I.addScaledVector(P,-I.dot(P)).normalize(),A.crossVectors(P,I);let L=r.len,C=0,U=0;if(g<r.snap&&!_.dead){fe(m,_,r.mate,r.grab,g,D,ee);let w=D.distanceTo(V),x=q(0,H(r.len,w*1.22+.006)-w);L=w+x,U=2,X.copy(P).multiplyScalar(w*.9).addScaledVector(I,x*2.2),E(m,_,J.copy(r.mate).addScaledVector(r.dir,.008),g,N).sub(ee).normalize(),D.addScaledVector(N,.009),N.multiplyScalar(w*.9).addScaledVector(I,-x*2.2),Y.copy(A)}else{let w=(g-r.snap)*r.pace*.62,x=Z(-1.9*w),j=r.curl*(1-Z(-1.15*w))+.2*Z(-.55*w)*b(3.6*w+r.seed),B=tt(j)<.02?.02:j;D.copy(P).multiplyScalar(r.len*b(B)/B).addScaledVector(I,r.len*(1-xe(B))/B).addScaledVector(A,r.len*r.lean*(1-x)*.6),D.lerp(J.copy(r.rest).applyQuaternion(W.q),x).add(V),X.copy(P).multiplyScalar(r.len*(1-.25*x)),N.copy(P).multiplyScalar(r.len*xe(B)).addScaledVector(I,r.len*b(B)).addScaledVector(A,r.len*r.lean*.8),C=r.wring*(1-x),Y.copy(A).multiplyScalar(xe(C)).addScaledVector(J.crossVectors(N,A).normalize(),b(C))}V.addScaledVector(P,-.009).addScaledVector(I,-.0012);let k=r.hot*vt(g-r.start),Q=H(1,(g-r.start)*r.pace*3),M=q(.9,.27*S**.62),z=h++;V.applyMatrix4(de),D.applyMatrix4(de);for(let w of[X,N])w.multiplyScalar(S).applyQuaternion(m.rot);A.applyQuaternion(m.rot),Y.applyQuaternion(m.rot),c.root.setXYZW(z,V.x,V.y,V.z,r.width*S*Q*R),c.tip.setXYZW(z,D.x,D.y,D.z,r.thick*S*Q*R),c.pull0.setXYZW(z,X.x,X.y,X.z,r.seed),c.pull1.setXYZW(z,N.x,N.y,N.z,k),c.side0.setXYZW(z,A.x,A.y,A.z,L*M),c.side1.setXYZW(z,be(Y.x),be(Y.y),be(Y.z),U+H(1,(g-r.start)*r.pace*.7)),c.paint.setXYZ(z,r.color.r,r.color.g,r.color.b)}return{update(m){h=0;for(let r of i){let g=m-r.die;if(!(g<=0)&&!(m>r.depart||!d(r.pos,r.length*1.6)))for(let W of r.breakup.bands)T(r,W,g)}s.instanceCount=h,y(h)},get count(){return h},dispose(){t.remove(v),s.dispose(),p.dispose()}}}function Zt(){let e=new Uint8Array(4194304),i=Xe("armour shop");function o(a,d,l,s,u,c,p){for(let v=0;v<s;v++)for(let y=0;y<l;y++){let h=4*((a+y&1023)+1024*(d+v&1023)),T=Math.min(y,l-y-1,v,s-v-1);e[h]=T===0?32:T===1?145:u,e[h+1]=T===0?39:T===1?Math.min(255,c+27):c,e[h+2]=p,e[h+3]=T===1?148:0}}for(let a=0;a<1024;){let d=Math.floor(i.range(17,70));for(let l=0;l<1024;){let s=Math.floor(i.range(37,194)),u=i.range(82,138),c=i.range(119,178);if(o(l,a,s,d,u,c,i.range(57,163)),s>75&&i()<.36&&o(l+6,a+5,Math.round(s*.34),d-10,81,c*.75,131),i()<.14)for(let p=0;p<8;p++)o(l+s-32+p*3,a+4,3,Math.floor(d*.55),130,58,98);if(i()<.76)for(let p of[4,s-6])for(let v of[4,d-6])o(l+p,a+v,2,2,34,41,98);l+=s}a+=d}for(let a=0;a<e.length;a+=4)e[a+1]=Math.min(255,Math.max(0,e[a+1]+i.range(-10,10))),e[a+3]=Math.min(255,e[a+3]+i()*42);let n=new Ie(e,1024,1024);return n.wrapS=n.wrapT=Le,n.generateMipmaps=!0,n.magFilter=Be,n.minFilter=Ce,n.anisotropy=4,n.needsUpdate=!0,n}function $t(t,e,i,o,n,a=1){let d=(i===4?1536:i===3?1024:512)*a,l=new Ue(-.6,.6,.6,-.6,.18,3.8);l.position.copy(n).applyAxisAngle(f(0,1,0),-(.3+o.side*Math.PI)).multiplyScalar(2),l.lookAt(0,0,0),l.updateMatrixWorld();let s=new O().multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),u=new We(d,d,{minFilter:me,magFilter:me,depthTexture:new je(d,d,Fe)}),c=new Pe({side:oe,colorWrite:!1}),p=new re(e,c);p.frustumCulled=!1;let v=t.getRenderTarget(),y=t.xr.enabled;try{t.xr.enabled=!1,t.setRenderTarget(u),t.render(p,l)}finally{t.setRenderTarget(v),t.xr.enabled=y,c.dispose()}return{projection:s,target:u}}var it=`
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
${Re}
${_e}
varying vec2 worn;
varying float hidden,refit;
${at}
vec3 rotateChunk(vec3 p,vec4 q){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
varying vec3 vNormal,vLocal,vColor2,vWorld,rawNormal;
varying float damage,blackout,faults;
void main(){
  vent=nozzle;
  vLocal=position;vColor2=color;rawNormal=normal;
  vec3 p=position,n=normal;
  // Below zero it is a living ship that is on its way out of sight.
  damage=max(0.,wreck);hidden=max(0.,-wreck);blackout=mod(state.x,4.);faults=mod(floor(state.x*.25),4.);
  // How far a hull has given way, and which way.
  float load=floor(state.x/16.+.0001);worn=vec2(mod(load,256.)/255.,mod(floor(load/256.),16.));refit=floor(load/4096.);
  bool bent=worn.x>0.;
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
  }else if(wall&&state.y<${ie}){gl_Position=vec4(0.,0.,2.,1.);return;}
  breachInfo=vec3(state.yz,wall?1.:0.);
  scarsA=hitA;scarsB=hitB;
  vec3 side0=vec3(0.),up0=vec3(0.);
  if(bent&&zone> -90.){
    // Three points of the surface give its new slope.
    side0=normalize(cross(n,abs(n.x)<.8?vec3(1.,0.,0.):vec3(0.,1.,0.)));up0=cross(n,side0);
    p=strained(position,worn.x,worn.y);
    n=normalize(cross(strained(position+side0*.002,worn.x,worn.y)-p,strained(position+up0*.002,worn.x,worn.y)-p));
  }
  if(wreck>0.){
    ivec2 tile=ivec2(int(wall?-zone-1.:mod(zone,32.))*2,int(rowId));
    vec4 quat=texelFetch(pieces,tile,0),shift=texelFetch(pieces,tile+ivec2(1,0),0);
    int seams=int(shift.w);
    if(shift.w<0.||(internalFace>.5&&(int(zone/32.)&seams)==0)){
      gl_Position=vec4(0.,0.,2.,1.);return;
    }
    float age=wreck-fract(shift.w);
    bool heavy=hitB.w>=0.;
    // Where it burned, and the time since the plating here let go.
    scarsB=vec4(age,1.,0.,0.);
    ivec2 row=ivec2(tile.x/2*3,int(heavy?hitB.w:-2.-hitB.w));
    vec4 crook=vec4(0.),seat=vec4(0.);
    if(hitB.w!=-1.){
      crook=texelFetch(bends,row,0);seat=texelFetch(bends,row+ivec2(1,0),0);
      scarsB=vec4(wreck-crook.w,burnt(position,hitA.xyz,texelFetch(bends,row+ivec2(2,0),0)),0.,0.);
    }
    if(heavy){
      // Three points of the surface give its new slope.
      vec3 side=normalize(cross(n,abs(n.x)<.8?vec3(1.,0.,0.):vec3(0.,1.,0.))),up=cross(n,side);
      vec3 whole=p;
      p=deform(whole,wreck,crook,seat);
      n=normalize(cross(deform(whole+side*.002,wreck,crook,seat)-p,deform(whole+up*.002,wreck,crook,seat)-p));
      age=(wreck-crook.w)*.3;
    }else{
      float fold=smoothstep(-.04,.29,age);
      p.y+=sin(10.*p.x-.65)*.012*fold;
    }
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
}`,lt=le+rt+`
varying vec2 vent;
varying vec4 scarsA,scarsB;
varying float internalFace,lip;
varying vec4 cut;
varying vec3 breachInfo;
varying vec3 vNormal,vLocal,vColor2,vWorld,rawNormal;
varying float damage,blackout,faults;
varying vec2 worn;
varying float hidden,refit;
uniform vec3 key,sideColor,burstA,burstB;
uniform vec3 starColor,nebula,planetLight,planetDir;
uniform float planetLimb;
uniform bool reflections,gem;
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
  // A cloak takes the plates away in flakes with a bright edge.
  float flake=1.;
  if(hidden>0.){
    flake=.8*noise3(vLocal*vec3(23.,41.,41.))+.2*noise3(vLocal*vec3(97.,151.,151.))-hidden*1.02;
    if(flake<0.)discard;
  }
  // The cut is welded to the unbroken local surface. Both halves and their
  // fracture cells retain it after the lens has faded or the camera jumps.
  float cutDist=length(vLocal-cut.xyz)-cut.w;
  bool wall=breachInfo.z>.5;
  if(cut.w>0.){
    if(!wall&&cutDist<0.)discard;
    if((vLocal.x-cut.x)*breachInfo.y<0.)discard;
  }
  // Plates have gone where the hull gave way. What is under them shows.
  float torn=0.;
  if(worn.x>.12&&!wall&&internalFace<.5){
    float gash=noise3(vLocal*vec3(11.,25.,25.)+worn.y*3.7)+.35*noise3(vLocal*vec3(43.,79.,79.)+worn.y);
    torn=gash-(1.13-.42*worn.x);
    if(torn>.07)discard;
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
    if(gem)ionHue=pow(sideColor/max(sideColor.r,max(sideColor.g,sideColor.b)),vec3(1.7));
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
    n=normalize(n-sign(det)*grad*(gem?.012:.046)/max(.00004,abs(det)));
    float rim=pow(1.-clamp(dot(v,n),0.,1.),4.);
    float direct=shadowed?visibility():1.;
    if(damage>0.)direct=mix(direct,.87,min(1.,damage));
    float diff=max(0.,dot(n,key));
    vec3 halfV=normalize(v+key);
    float spec=pow(max(0.,dot(n,halfV)),gem?96.:mix(148.,19.,plate.b));
    float edge=max(0.,dot(n,normalize(vec3(-.57,.14,.77))));
    float detail=(plate.g*1.41+.12)*(.58+fine.g*.69);
    // The third fleet is cut from dark glass, without panels or rivets.
    if(gem)detail=.62+.5*plate.g+.24*fine.g;
    base*=detail;
    vec3 env=vec3(.032,.048,.075)+nebula+vec3(.086,.119,.155)*max(n.y,0.);
    env+=vec3(.043,.082,.113)*edge*edge;
    float facing=dot(n,planetDir);
    env+=planetLight*max(0.,.21+.79*facing);
    color=base*(env+starColor*diff*1.86*direct);
    color+=mix(starColor,vec3(.84),.32)*spec*(.39+.65*plate.a)*direct;
    color+=(vec3(.058,.093,.132)+nebula)*rim*(.25+diff)*(.36+.64*direct);
    if(gem){
      // Thin film colours slide over the facets. Lit cracks run inside them.
      float graze=1.-clamp(dot(v,n),0.,1.);
      vec3 film=.5+.5*cos(6.283*(graze*.8+vLocal.x*.3+vec3(.62,.38,.2)));
      film=mix(film,sideColor,.45)*vec3(.8,.75,1.);
      color+=film*graze*graze*(env*1.1+starColor*(.02+.13*diff*direct));
      color+=starColor*spec*.5*direct;
      if(!small){
        // One octave where reflections are off, three on a full screen.
        float vein=noise3(vLocal*vec3(9.,21.,21.)+3.7),lit=.55;
        if(reflections){
          vein=abs(vein+.4*noise3(vLocal*vec3(31.,57.,57.))-.72);
          lit=smoothstep(.35,.75,noise3(vLocal*vec3(5.,11.,11.)+8.1));
        }else vein=abs(vein-.55);
        color+=sideColor*exp(-vein*190.)*1.1*lit*exp(-damage*.6);
      }
    }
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
      // Hot only where it burned, and dark again after some three seconds.
      float burned=clamp(scarsB.y*1.25+(hot-.5)*.35*step(.02,scarsB.y),0.,1.);
      float heat=(edgeHeat+cavities)*(.21+vein*vein)*burned*glow(scarsB.x);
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
  if(worn.x>.12&&torn> -.2){
    color*=1.-.9*smoothstep(-.2,.02,torn);
    // Only here and there does a lip of the gash still glow.
    float ember=smoothstep(.62,.95,noise3(vLocal*vec3(9.,17.,17.)+worn.y*1.3+4.));
    color+=vec3(1.35,.2,.024)*smoothstep(.03,.068,torn)*(.05+.95*ember)*(.3+.7*noise3(vLocal*vec3(31.,53.,53.)))*exp(-damage*.5);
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
  if(hidden>0.)color+=(sideColor+vec3(.08))*.7*exp(-flake*34.)*min(1.,hidden*6.);
  float fog=1.-exp(-dist*.00056);
  color=mix(color,vec3(.021,.035,.057),fog*(1.-lamp));
  if(screenOutput) color=pow(color/(1.+color),vec3(.455));
  gl_FragColor=vec4(color,1.);
}`;function nt(t,e,i,o){let n=t.indexOf(e),a=t.indexOf(i,n+1);if(n<0||a<0)throw Error("Hull shader has changed");return t.slice(0,n)+o+t.slice(a)}function $(t,e,i){if(!t.includes(e))throw Error("Hull shader has changed");return t.replace(e,()=>i)}function kt(){let t=it.replace(/\bzone\b/g,"area");return t=$(t,"attribute float wreck,area;",`attribute float wreck,zone;
float area,tag;`),t=$(t,"void main(){",`varying float tile;
void main(){
  area=zone;tag=0.;
  if(abs(zone)>4095.){
    float code=zone<0.?-zone-1.:zone;
    tag=floor(code/4096.);code-=tag*4096.;area=zone<0.?-1.-code:code;
  }`),t=$(t,"int(wall?-area-1.:mod(area,32.))*2","int(max(tag-1.,0.))*2"),t=$(t,`  if(wreck>0.){
`,`  bool plates=state.z>1.5;
  if(plates)breachInfo.y=0.;
  if(wreck<=0.&&state.w>=0.&&tag>0.&&state.y>=${ie}){
    ivec2 at=ivec2(int(tag-1.)*2,int(state.w));
    vec4 shift=texelFetch(pieces,at+ivec2(1,0),0);
    if((shift.w>=0.)!=plates){gl_Position=vec4(0.,0.,2.,1.);return;}
    if(plates){
      vec4 quat=texelFetch(pieces,at,0);
      p=rotateChunk(p,quat)+shift.xyz;n=rotateChunk(n,quat);
      damage=.001+state.y-${ie};
    }
  }else if(plates){gl_Position=vec4(0.,0.,2.,1.);return;}
  if(wreck>0.){
`),$(t,"vec4 world=instanceMatrix*",Ze+`
  vec4 world=instanceMatrix*`)}var ze,Mt;function Tt(){if(ze)return ze;let t=nt(lt,"  }else if(lamp<.5){",`    if(damage>0.){
      // MSAA`,$e);t=nt(t,`  }else{
    if(blackout>0.)color*=.014`,"    if(blackout>0.)color*=.014",Ee);for(let[e,i]of[["void main(){",`void main(){
  vec4 plate=vec4(0.),fine=vec4(0.);vec3 even0=normalize(rawNormal);`],["vec3 fire(vec3 p",G+"vec3 fire(vec3 p"],["exp(-dist*.00056)","exp(-dist*.0002)"]])t=$(t,e,i);return ze=t}function Et(t,e,i,o,n=!1,a=null){return new ne({vertexShader:a?Mt??=kt():it,fragmentShader:a?Tt():lt,vertexColors:!0,uniforms:{...t,small:{value:i},sideColor:{value:o},gem:{value:n},shadowed:{value:!!e},shadow:{value:e?.projection||new O},depthMap:{value:e?.target.depthTexture||null},...a&&{make:{value:a.make},seam:{value:a.seam},shaded:{value:!!a.shade},shadeMap:{value:a.shade?.target.texture??null},shadeLo:{value:a.shade?.lo??f()},shadeSize:{value:a.shade?.size??f(1,1,1)}}}})}export{Lt as a,Ke as b,ft as c,Nt as d,Ht as e,Zt as f,$t as g,Et as h};
