import{a as rt,f as lt,t as ct,u as ft,v as dt}from"./chunk-7J3LBMHI.js";import{Ca as He,Cb as X,D as Ue,Da as Re,Db as Te,Eb as nt,Fb as it,H as Xe,Hb as at,Ib as Ae,J as be,Jb as st,K as ce,L as $,La as Ke,M as ze,Na as Y,O as fe,P as Ye,Sa as ee,T as je,U as Ce,Va as Je,Xa as $e,b as _e,ba as Oe,d as Ee,da as Ze,ja as de,ka as Ne,kb as Se,mb as et,nb as d,ob as U,qb as W,ra as Ge,rb as te,tb as oe,u as De,ub as tt,x as I,xa as Me,yb as ot}from"./chunk-5L2EH3KZ.js";import{La as We,Va as Le,ta as le}from"./chunk-XGAH2PS3.js";var Wt=Math.PI*(3-Math.sqrt(5)),qe=new Map;function Lt(e,i=620){let n=[...e.toArray(),i].join();if(qe.has(n))return qe.get(n);let{x:t,y:l,z:c}=e,r=[],h=d(),p=d(),f=d(),u=d(),w=620/i,o=.1*Math.sqrt(w),a=[0];for(let b=1;b<=256;b++){let z=(b-.5)/256*Math.PI,T=Math.sin(z);a.push(a[b-1]+T*Math.hypot(t*T,(l+c)/2*Math.cos(z)))}for(let b=0,z=1;b<i;b++){let T=(b+.5)/i*a[256];for(;a[z]<T;)z++;let A=(z-1+(T-a[z-1])/(a[z]-a[z-1]))/256*Math.PI,q=b*Wt;r.push(d(Math.cos(A),Math.sin(A)*Math.cos(q),Math.sin(A)*Math.sin(q)).multiply(e))}let g=()=>r.map((b,z)=>{let T=[];for(let A=Math.max(0,z-90);A<Math.min(i,z+91);A++){let q=r[A],P=(b.x-q.x)**2+(b.y-q.y)**2+(b.z-q.z)**2;A!==z&&P<.027*w&&T.push([P,A])}return T.sort((A,q)=>A[0]-q[0]).slice(0,13).map(A=>A[1])});function s(b,z){h.copy(r[b]).divide(e).divide(e).normalize(),p.set(0,1,0),Math.abs(h.y)>.8&&p.set(0,0,1),p.cross(h).normalize(),f.crossVectors(h,p);let T=[[-o,-o],[o,-o],[o,o],[-o,o]];for(let A of z){u.subVectors(r[A],r[b]);let q=u.dot(p),P=u.dot(f),S=(q*q+P*P)/2,Q=[];for(let V=0;V<T.length;V++){let L=T[V],re=T[(V+1)%T.length],R=S-L[0]*q-L[1]*P,ke=S-re[0]*q-re[1]*P;R>=0&&Q.push(L),R*ke<0&&Q.push([L[0]+(re[0]-L[0])*R/(R-ke),L[1]+(re[1]-L[1])*R/(R-ke)])}T=Q}return T}let m;for(let b=0;b<12;b++){b%4===0&&(m=g());for(let z=0;z<i;z++){let T=s(z,m[z]),A=0,q=0,P=0;for(let S=0;S<T.length;S++){let Q=T[S],V=T[(S+1)%T.length],L=Q[0]*V[1]-V[0]*Q[1];A+=L,q+=(Q[0]+V[0])*L,P+=(Q[1]+V[1])*L}r[z].addScaledVector(p,q/(3*A)).addScaledVector(f,P/(3*A)).divide(e).normalize().multiply(e)}}m=g();let v=[],k=[],x=[],y=[];for(let b=0;b<i;b++){let z=s(b,m[b]),T=Math.sin(b*127.1)*43758.5453%1,A=Math.abs(T),q=x.length/2,P=(S,Q,V)=>{v.push(r[b].x,r[b].y,r[b].z),k.push(p.x*S+f.x*Q,p.y*S+f.y*Q,p.z*S+f.z*Q),x.push(V,A)};P(0,0,0);for(let S=0;S<z.length;S++)P(...z[S],1),y.push(q,q+1+S,q+1+(S+1)%z.length)}let F={centre:new Float32Array(v),offset:new Float32Array(k),edge:new Float32Array(x),index:new Uint16Array(y)};return qe.set(n,F),F}var _t=`
attribute vec3 offset,strike,origin,ink,tint,radii;
attribute vec2 edge;
attribute vec4 wave,style;
uniform float paneScale,lean,quiet;
varying vec3 vInk,vTint;
varying vec2 vEdge,vPane;
varying vec4 vGlow;
varying vec3 vState;
float rand(float n){return fract(sin(n*78.233)*43758.5453);}
vec3 spin(vec3 v,vec3 k,float a){return v*cos(a)+cross(k,v)*sin(a)+k*dot(k,v)*(1.-cos(a));}
void main(){
  float age=wave.x,mode=wave.y,beam=wave.w; // wave.z: share of a blow in parts
  float energy=style.x,health=style.y,seed=style.z,reach=style.w;
  float id=edge.y,strain=1.-health;
  vec3 n=normalize(position/(radii*radii));
  // A beam leaves a hot track between its first and current contact.
  vec3 track=strike-origin;
  float along=clamp(dot(position-origin,track)/max(dot(track,track),1e-6),0.,1.);
  vec3 from=position-mix(strike,origin+track*along,beam);
  float d=length(from);
  vec3 radial=normalize(from-n*dot(from,n)+vec3(1e-5,2e-5,0.));
  vec3 hinge=normalize(cross(n,radial));
  float lit=0.,sink=0.,tilt=0.,size=1.,rim=0.,fill=0.,shard=0.;
  vec3 drift=vec3(0.);
  float speed=mix(1.75,.62,energy)*(.45+reach*1.35);
  float a=age-d/speed,fall=exp(-d*d/(reach*reach)*1.7);
  if(a>0.&&mode<1.5){
    float pop=smoothstep(0.,.045,a);
    if(energy<.5){
      // A slug drives the plates in. They ring on their mounts.
      float ring=exp(-a*4.6);
      lit=fall*pop*(exp(-a*7.)*1.1+exp(-a*2.7)*.42);
      sink=-reach*.24*fall*ring*cos(a*21.)*pop;
      tilt=1.05*fall*exp(-a*4.)*sin(a*21.+.35)*smoothstep(0.,reach*.3,d);
      rim=lit*1.25;fill=lit*(.26+.5*exp(-a*15.));
    }else{
      // Energy soaks in and is conducted outwards from rim to rim.
      float soak=smoothstep(0.,.13,a)*exp(-a*(2.35+1.2*id));
      lit=fall*soak*1.25;
      sink=reach*.028*lit*sin(a*9.+id*6.28);
      rim=lit*(.75+.35*sin(a*17.-d*40.));
      fill=lit*(.2+.2*exp(-d*d/(reach*reach)*9.)+.1*sin(a*13.-d*30.));
    }
  }
  // A tired field drops plates and lets the rest shiver out of line.
  float weak=smoothstep(.42,.92,strain)*(1.-step(1.5,mode));
  float gate=rand(id*31.7+floor(age*19.)+seed*7.);
  float out_=step(gate,weak*.46);
  lit*=1.-out_*.93;rim*=1.-out_*.8;fill*=1.-out_;
  tilt+=weak*.24*(rand(id*17.+floor(age*31.))-.5);
  vec3 axis=hinge;
  if(mode>.5&&mode<1.5&&quiet>.5){
    // The field fails in a blink. Plates near the breach crack and burst into
    // small splinters. Further off they only go dark, one after another.
    float near=exp(-d*d*11.),s=age-(.03+d*.3+id*.12);
    if(s<0.){
      float strainUp=smoothstep(-.09,0.,s);
      lit=max(lit*.5*(.2+.8*near),strainUp*(.028+.32*near));rim=lit*1.1;fill=lit*.12;
      tilt=strainUp*.12*(rand(id*9.+floor(age*40.))-.5);
    }else{
      float r1=rand(id*3.1),r2=rand(id*5.7),slow=1.-exp(-s*3.4);
      drift=n*(.02+.09*r1)*slow+radial*(.02+.1*r2)*slow+(vec3(r1,r2,rand(id*8.3))-.5)*.06*slow;
      axis=normalize(vec3(r1,r2,rand(id*11.9))-.5+hinge*.4);
      tilt=(2.+5.*r2)*slow;
      float life=1.-smoothstep(.1+.25*r1,.34+.5*r1,s);
      size=mix(.12,.42,life)*life;shard=life;
      lit=life*(.04+.34*exp(-s*9.))*(.2+.8*near);rim=lit;fill=lit*.3;
    }
  }else if(mode>.5&&mode<1.5){
    // Collapse. The entire shell shows itself for an instant, then bursts
    // plate by plate as the rupture runs from the breach to the far end.
    float hold=.1+d*.52+id*.1,s=age-hold;
    float flash=exp(-age*11.)*.32+.1*smoothstep(0.,.05,age);
    if(s<0.){
      float strainUp=smoothstep(-.17,0.,s);
      lit=max(lit,flash+strainUp*.7);
      rim=max(rim,flash*1.1+strainUp*1.15);fill=max(fill,flash*.14+strainUp*.16);
      tilt+=strainUp*.34*(rand(id*9.+floor(age*40.))-.5);
    }else{
      float r1=rand(id*3.1),r2=rand(id*5.7),slow=1.-exp(-s*2.6);
      drift=n*(.05+.13*r1)*slow*1.35+radial*(.03+.15*r2)*slow
        +(vec3(r1,r2,rand(id*8.3))-.5)*.1*slow;
      axis=normalize(vec3(r1,r2,rand(id*11.9))-.5+hinge*.4);
      tilt=(2.6+7.*r2)*slow*1.35;
      float life=1.-smoothstep(.35+.5*r1,1.05+.5*r1,s);
      size=mix(.34,.86,life)*life;
      shard=life;
      lit=life*(.2+1.1*exp(-s*8.));rim=lit*1.1;fill=lit*.34;
    }
  }else if(mode>1.5){
    // The generator is back. A seam sweeps forward and lays the plates down.
    float front=-radii.x*1.15+age*1.12,q=(position.x-front)/.15;
    float s=(front-position.x)/1.12;
    lit=exp(-q*q*(q>0.?9.:1.))*.62+step(0.,s)*exp(-s*3.4)*.2;
    rim=lit*1.15;fill=lit*.14;
    size=smoothstep(-.05,.1,s+.03*id);
    tilt=(1.-size)*1.5;
  }
  // The shell of a broad ship is stretched, so its normals lean the other way.
  mat3 lay=mat3(instanceMatrix);lay=mat3(lay[0]/dot(lay[0],lay[0]),lay[1]/dot(lay[1],lay[1]),lay[2]/dot(lay[2],lay[2]));
  vec3 out3=lay*n;
  bool hidden=lean>.5&&dot(out3,cameraPosition-(instanceMatrix*vec4(position,1.)).xyz)<0.;
  if(lit+rim<.006||size<.01||hidden){gl_Position=vec4(0.,0.,2.,1.);return;}
  vec3 pane=spin(offset*size*.965,axis,tilt);
  vec3 face=spin(n,axis,tilt);
  vec4 world=instanceMatrix*vec4(position+n*sink+drift+pane,1.);
  gl_Position=projectionMatrix*viewMatrix*world;
  // A pane that drifts past the lens thins out instead of filling the view.
  float reachOut=length(cameraPosition-(instanceMatrix*vec4(position+n*sink+drift,1.)).xyz)/(length(instanceMatrix[0].xyz)*.045);
  float clear=smoothstep(2.4,8.,reachOut);
  rim*=mix(.3,1.,clear);fill*=clear;
  vec3 view=normalize(cameraPosition-world.xyz);
  vec3 nw=normalize(lay*face);
  float facing=dot(nw,view);
  // Plates on the far side stay behind the hull. Tilted ones catch light.
  float behind=mix(.34,1.,smoothstep(-.25,.2,dot(normalize(lay*n),view)));
  float glint=pow(max(0.,1.-abs(abs(facing)-.82)*3.2),3.)*min(abs(tilt),2.4)*.85;
  // The dot of two unit vectors can pass one in 32 bits.
  float graze=pow(max(0.,1.-abs(facing)),3.);
  vInk=ink;vTint=tint;vEdge=edge;
  vec3 e1=normalize(abs(n.y)>.8?cross(vec3(0.,0.,1.),n):cross(vec3(0.,1.,0.),n));
  vPane=vec2(dot(offset,e1),dot(offset,cross(n,e1)))*paneScale;
  float hot=exp(-d*d/(reach*reach)*mix(14.,5.,energy))*exp(-age*mix(9.,2.4,energy)*(1.-beam*.6));
  vGlow=vec4(rim*behind*(1.+graze*.8),fill*behind+glint*lit*behind,hot*lit,d);
  // Broken panes cool from the overload back to the fleet's own colour.
  vState=vec3(shard>0.?.72:health,max(weak,step(.5,mode)*step(mode,1.5)*(1.-shard*.4)*(1.-.7*quiet)),energy*fall);
}`,Et=`
varying vec3 vInk,vTint,vState;
varying vec2 vEdge,vPane;
varying vec4 vGlow;
uniform float intensity,quiet;
void main(){
  // MSAA extrapolates outside thin panes. Clamp before any power.
  float e=clamp(vEdge.x,0.,1.),aa=fwidth(vEdge.x);
  vec4 glow=clamp(vGlow,0.,8.);
  // Bevel, inner highlight and a clear pane. Distant plates blend evenly.
  float line=smoothstep(.86-aa,.93,e)*(1.-.45*smoothstep(1.-aa*.8,1.,e));
  line=mix(line,.13,smoothstep(.3,1.,aa));
  float bevel=pow(e,5.)*.3;
  // Conducted energy laps over the panes as fine bands.
  float band=.5+.5*sin(glow.w*170.-vState.z*3.+vPane.x*.6);
  float light=glow.x*(line*1.35+bevel)+glow.y*(.3+.62*e*e)*mix(1.,.55+.75*band,min(1.,vState.z*2.));
  // Fractures run through the panes of a field about to fail.
  float s=vEdge.y*6.2832,crack=0.;
  if(vState.y>.02){
    vec2 q=vPane+.21*vec2(cos(s*5.),sin(s*5.));
    vec2 k=vec2(cos(s),sin(s)),m=vec2(cos(s+1.1+vEdge.y),sin(s+1.1+vEdge.y));
    float w=.016+fwidth(q.x)*.75;
    float bend=.05*sin(q.y*13.+s)+.03*sin(q.x*21.);
    crack=1.-smoothstep(w*.4,w,abs(dot(q,k)+bend));
    crack=max(crack,(1.-smoothstep(w*.4,w,abs(dot(q,m)-bend)))*step(0.,dot(q,k)));
    crack*=vState.y*step(vEdge.y,.25+vState.y*.7)*(1.-.6*quiet);
  }
  light+=crack*(glow.x*1.5+glow.y);
  // The fleet's colour burns out as the charge drains.
  vec3 spent=vInk.b>vInk.r?vec3(1.,.21,.06):vec3(1.,.09,.05);
  spent=mix(spent,vec3(.8,.3,.17),quiet);
  vec3 col=mix(pow(max(vInk,0.),vec3(1.45)),spent,smoothstep(.6,.08,vState.x)*.8);
  col=mix(col,vTint,vState.z*.55);
  col=mix(col,vec3(1.,.96,.9),clamp(glow.z*1.3+crack*.3+max(0.,glow.x-1.5)*.4,0.,.8));
  light+=glow.z*1.25;
  gl_FragColor=vec4(col*light*intensity,1.);
}`,ht={strike:3,origin:3,ink:3,tint:3,radii:3,wave:4,style:4};function pt(e,{geometry:i,...n},t,l,c,r,h=!1){for(let[m,v]of Object.entries(ht))i.setAttribute(m,new je(new Float32Array(l*v),v).setUsage(De));let p=new Ze({...n,uniforms:{...n.uniforms,intensity:{value:1},lean:{value:+c},quiet:{value:+h}},transparent:!0,blending:Ee,depthWrite:!1,side:_e,forceSinglePass:!0}),f=new Ce(i,p,l);f.frustumCulled=!1,f.renderOrder=8,e.add(f);let u=i.attributes,w=new Ue,o=d(),a=[f.instanceMatrix,...Object.keys(ht).map(m=>u[m])],g=!1,s=0;return u.radii.setXYZ(0,t.x,t.y,t.z),u.strike.setX(0,t.x),u.wave.setX(0,-1),u.style.setW(0,1),{reset(m){s=f.count=0,p.uniforms.intensity.value=h?.6:m?.72:1,p.uniforms.lean.value=+(c||m)},add(m,v,k,x,y,F,b,z,T,A,q,P){if(s++>=l||!r(m.pos,m.length*(y===1?1.8:1.2)))return;let S=f.count++,Q=m.f.color,V=(m.fieldSize?.z??t.z)/t.z;f.setMatrixAt(S,w.compose(m.pos,m.rot,o.set(m.length,m.length,m.length*V))),u.strike.setXYZ(S,v.x,v.y,v.z/V),u.origin.setXYZ(S,k.x,k.y,k.z/V),u.ink.setXYZ(S,Q.r,Q.g,Q.b),u.tint.setXYZ(S,P.r,P.g,P.b),u.radii.setXYZ(S,t.x,t.y,t.z),u.wave.setXYZW(S,x,y,F,b),u.style.setXYZW(S,z,T,A,q)},upload(){if(!g&&!f.count&&(f.count=1),g=!0,f.visible=f.count>0,!!f.count)for(let m of a)m.clearUpdateRanges(),m.addUpdateRange(0,f.count*m.itemSize),m.needsUpdate=!0},dispose(){e.remove(f),i.dispose(),f.dispose(),p.dispose()}}}function mt(e,i){let n=Lt(e,i),t=new fe;return t.setAttribute("position",new $(n.centre,3)),t.setAttribute("offset",new $(n.offset,3)),t.setAttribute("edge",new $(n.edge,2)),t.setIndex(new $(n.index,1)),{geometry:t,vertexShader:_t,fragmentShader:Et,uniforms:{paneScale:{value:32*Math.sqrt(i/620)}}}}var Dt=`
attribute vec3 strike,origin,ink,tint,radii;
attribute vec4 wave,style;`,Ut=Dt+`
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
}`,Xt=`
varying vec3 vP,vN,vView,vInk,vTint;
varying vec4 vWave,vStyle;
varying vec3 vD;
uniform float intensity,lean,grain,fine,quiet;
float sq(float x){return x*x;} // pow() of a negative base is undefined
float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){
  vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
    mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
}
void main(){
  float age=vWave.x,mode=vWave.y,energy=vStyle.x,health=clamp(vStyle.y,0.,1.),seed=vStyle.z,reach=max(vStyle.w,.02);
  float d=max(vD.x,0.),near=exp(-d*d/(reach*reach)*1.25);
  if(age<0.||mode<.5&&near<.008)discard;
  vec3 view=normalize(vView),n=normalize(vN);
  float side=dot(n,view);
  if(lean>.5&&side<0.&&vD.y<.5)discard;
  float graze=pow(clamp(1.-abs(side),0.,1.),2.6),strain=1.-health;
  // Nerves: thin ridges in a field that drifts slowly under the skin.
  vec3 q=vP*grain+seed*9.;
  float slow=noise(q*.55+vec3(0.,age*.22,0.));
  float a1=abs(noise(q+slow*2.4)-.5)*2.,w1=fwidth(a1);
  float nerve=1.-smoothstep(.03*(1.-.6*quiet),.1*(1.-.5*quiet)+w1,a1);
  if(fine>.5){float a2=abs(noise(q*2.3-slow*3.)-.5)*2.;nerve=max(nerve,(1.-smoothstep(.02,.09+fwidth(a2),a2))*.55);}
  nerve*=1.-smoothstep(.5,1.6,w1*4.);
  float light=0.,hot=0.,skin=0.;
  if(mode<.5){
    float speed=mix(.62,.42,energy),wide=.022+reach*.06+age*.035;
    float front=d-age*speed,lead=exp(-front*front/(wide*wide));
    float second=front+.075+reach*.12,echo=exp(-second*second/(wide*wide*1.6));
    float fade=exp(-age*1.9);
    // A signal runs out along the nerves, ahead of the swell.
    float signal=exp(-sq(max(0.,abs(d-age*speed*1.7)-.02)/.09))*exp(-age*2.2);
    float calm=smoothstep(0.,.05,age)*exp(-age*mix(3.1,1.9,energy));
    light=near*((lead*.95+echo*.42)*fade+nerve*(signal*1.7+calm*1.15));
    skin=near*calm*(.15+.35*graze+.1*slow)+near*lead*fade*.18;
    hot=exp(-d*d/(reach*reach)*mix(26.,9.,energy))*exp(-age*mix(8.,2.6,energy)*(1.-vWave.w*.6));
    // Starved skin wears thin. Pores open, each with a glowing lip.
    float pore=noise(q*.9+floor(age*7.)*.13)-strain*.62+.12;
    float open=smoothstep(.05,-.02,pore)*smoothstep(.4,.8,strain);
    light=light*(1.-open*.9)+near*calm*exp(-sq(pore/.05))*smoothstep(.4,.8,strain)*.9;
    skin*=1.-open;
  }else if(mode<1.5){
    // The wound opens. Behind the lip only threads hold on, then they snap.
    float ragged=(noise(q*.8)-.5)*.2+(noise(q*2.1)-.5)*.07;
    float torn=d+ragged-max(0.,age-.1)*mix(.78,1.5,quiet);
    float up=smoothstep(0.,.09,age),behind=clamp(-torn/.24,0.,1.);
    float lip=exp(-sq(max(torn,0.)/.035))*step(0.,torn);
    float whole=step(0.,torn);
    float shine=exp(-age*1.1);
    light=whole*up*(nerve*(.5+.7*exp(-torn*4.))+.12*graze)*shine+lip*1.7*up;
    skin=whole*up*(.07+.22*graze+.1*exp(-torn*7.))*shine;
    float thread=(1.-whole)*nerve*(1.-smoothstep(.2,.95,behind+.35*slow));
    light+=thread*1.25;
    hot=lip*.8+thread*.25;
    // Quietly: only the skin around the wound burns, and soon nothing does.
    float hush=mix(1.,(.1+.36*exp(-d*d*9.))*exp(-age*1.5),quiet);
    light*=hush;skin*=hush;hot*=hush;
  }else{
    // It grows back from four buds along the spine, nerves first.
    float reachNow=age*.52,g=9.;
    for(int i=0;i<4;i++){vec3 bud=vec3(-.45+.3*float(i),.2,0.);g=min(g,length((vP-bud)*vec3(1.,.8,.8))+float(i)*.03);}
    g+=(slow-.5)*.16;
    float grown=reachNow-g,tip=exp(-sq(grown/.03)),settled=smoothstep(0.,.25,grown);
    float fade=1.-smoothstep(1.25,2.,age);
    light=(tip*(.35+nerve)+step(0.,grown)*nerve*exp(-max(grown,0.)*3.4)*.9)*fade;
    skin=settled*exp(-max(grown,0.)*4.)*(.05+.16*graze)*fade;
    hot=tip*nerve*.3*fade;
  }
  float behindHull=mix(.4,1.,smoothstep(-.25,.2,side));
  light=clamp(light*(1.+graze*.9),0.,5.)*behindHull;skin=clamp(skin,0.,1.)*behindHull;
  float share=vWave.z*clamp(vD.z,0.,1.);
  light*=share;skin*=share;hot*=share;
  float total=light+skin+hot;
  if(total<.006)discard;
  // Honey in the skin, embers in the nerves, and red when it starves.
  vec3 own=pow(max(vInk,0.),vec3(1.25)),blood=mix(vec3(1.,.07,.03),vec3(.8,.26,.14),quiet);
  vec3 flesh=mix(own*vec3(1.,.72,.5),blood,smoothstep(.65,.1,health)*.75);
  vec3 signal=mix(mix(own,vec3(1.,.62,.24),.45),vTint,energy*near*step(mode,.5)*.5);
  signal=mix(signal,blood,smoothstep(.5,.06,health)*.6);
  vec3 col=flesh*skin*1.5+signal*light+vec3(1.,.93,.8)*(hot*1.15+max(0.,light-1.4)*.35);
  gl_FragColor=vec4(clamp(col,0.,12.)*intensity,1.);
}`;function ut(e,i,n){let t=new Oe(1,i&&!n?84:48,i&&!n?52:28);return t.rotateZ(Math.PI/2).scale(...e.toArray()),t.deleteAttribute("uv"),t.deleteAttribute("normal"),{geometry:t,vertexShader:Ut,fragmentShader:Xt,uniforms:{grain:{value:i?15:11},fine:{value:+(i&&!n)}}}}var Yt=`
attribute vec3 strike,origin,ink,tint,radii,hoop;
attribute vec4 wave,style;
varying vec3 vInk,vTint;
varying vec4 vLight,vWire;
uniform float spacing,quiet;
float sq(float x){return x*x;} // pow() of a negative base is undefined
float rand(float n){return fract(sin(n*78.233)*43758.5453);}
vec3 spin(vec3 v,vec3 k,float a){return v*cos(a)+cross(k,v)*sin(a)+k*dot(k,v)*(1.-cos(a));}
// Is the camera within the field? Then the near half is behind the lens.
float enclosed(){
  vec3 eye=(cameraPosition-instanceMatrix[3].xyz)*mat3(instanceMatrix)/dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz);
  return 1.-step(1.,length(eye/radii));
}
void main(){
  float age=wave.x,mode=wave.y,beam=wave.w,energy=style.x,health=style.y,seed=style.z,reach=style.w;
  float phi=hoop.x,across=hoop.y,id=hoop.z,strain=1.-health,r0=rand(id*13.7+seed);
  vec3 track=strike-origin;
  float along=clamp(dot(position-origin,track)/max(dot(track,track),1e-6),0.,1.);
  vec3 from=mix(strike,origin+track*along,beam);
  float d=length(position-from),dx=abs(position.x-from.x);
  float struck=atan(from.z/radii.z,from.y/radii.y+1e-4);
  float turn=abs(mod(phi-struck+3.14159265,6.2831853)-3.14159265);
  float girth=max(.03,sqrt(max(0.,1.-position.x*position.x/(radii.x*radii.x))))*(radii.y+radii.z)*.5;
  float arc=turn*girth,shut=3.14159265*girth;
  float near=exp(-dx*dx/(reach*reach)*1.15),local=exp(-d*d/(reach*reach)*2.2);
  float light=0.,hot=0.,slip=0.,lift=0.,gone=0.;
  vec3 centre=vec3(position.x,0.,0.),arm=position-centre,axis=vec3(1.,0.,0.),drift=vec3(0.);
  float tilt=0.,grow=1.;
  if(age>=0.&&mode<.5){
    float a=age-dx/1.5;
    if(a>0.){
      float speed=mix(.95,.7,energy),run=a*speed,wide=.03+reach*.05;
      float pulse=exp(-sq((arc-run)/wide))+exp(-sq((2.*shut-arc-run)/wide));
      // Both pulses arrive opposite the hit at once and flare.
      float meet=exp(-sq((run-shut)/.07))*exp(-sq((shut-arc)/.09));
      float tone=exp(-a*2.3);
      light=near*(pulse*1.9*tone+meet*1.3+.42*tone)+local*exp(-a*mix(3.6,2.,energy))*2.1;
      // The hoop itself swings as a plucked string.
      float swing=near*exp(-a*3.4)*sin(a*(24.+r0*9.));
      slip=swing*spacing*1.5*cos(turn*.5);lift=-local*exp(-a*5.)*cos(a*20.)*reach*.2*(1.-energy*.7);
      hot=exp(-d*d/(reach*reach)*mix(22.,8.,energy))*exp(-age*mix(8.,2.5,energy)*(1.-beam*.6));
    }
    // A starved harp goes out of tune: hoops flicker and lean.
    float weak=smoothstep(.42,.92,strain);
    light*=1.-weak*step(rand(id*31.7+floor(age*17.)+seed*7.),.55)*.92;
    axis=vec3(0.,cos(r0*6.),sin(r0*6.));tilt=weak*.16*(r0-.5);
  }else if(mode<1.5){
    float s=age-(.09+dx*.62+r0*.08),up=smoothstep(0.,.06,age);
    if(s<0.)light=up*(.45+.8*smoothstep(-.16,0.,s))*exp(-age*.7);
    else{
      // Each hoop breaks where it faces the wound and springs open.
      float free=s*(2.4+r0*1.4);
      gone=smoothstep(-.02,.0,free-turn);
      float slow=1.-exp(-s*2.4);
      grow=1.+slow*(.35+.4*r0);
      drift=vec3(sign(position.x-strike.x+1e-4)*slow*(.08+.16*r0),0.,0.)-normalize(vec3(0.,strike.yz)+vec3(0.,1e-4,0.))*slow*(.05+.12*r0);
      axis=normalize(vec3(.25,cos(r0*19.),sin(r0*19.)));tilt=slow*(.5+1.5*rand(id*5.1))*(r0>.5?1.:-1.);
      float life=1.-smoothstep(.45+.4*r0,1.15+.4*r0,s);
      light=life*(.5+1.1*exp(-s*5.))*(1.-gone);
      hot=life*exp(-sq((turn-free)/.09))*.9*(1.-gone);
    }
    float hush=mix(1.,(.12+.4*exp(-dx*dx*11.))*exp(-age*1.3),quiet);light*=hush;hot*=hush;
  }else{
    // Strung again from stern to bow, each hoop from the keel upwards.
    float s=age-(position.x/radii.x+1.)*.52,keel=3.14159265-abs(mod(phi+3.14159265,6.2831853)-3.14159265);
    float drawn=s*7.;
    gone=1.-step(keel,drawn);
    light=step(0.,s)*(exp(-max(s,0.)*2.4)*.75+exp(-sq((keel-drawn)/.3))*.9)*(1.-gone)*(1.-smoothstep(1.7,2.05,age));
  }
  vec3 n=normalize(position/(radii*radii)),meridian=normalize(cross(vec3(0.,-sin(phi)*radii.y,cos(phi)*radii.z),n)+vec3(1e-5,0.,0.));
  // Dark stretches keep their place: a corner moved away would drag the
  // lit part of the strip into a wedge. The fragments are dropped instead.
  vec3 at=centre+spin(arm*grow+n*lift+meridian*(slip+across*spacing),axis,tilt)+drift;
  vec4 world=instanceMatrix*vec4(at,1.);
  gl_Position=projectionMatrix*viewMatrix*world;
  vec3 view=normalize(cameraPosition-world.xyz),nw=normalize(mat3(instanceMatrix)*spin(n,axis,tilt));
  float side=dot(nw,view);
  float behind=mix(.42,1.,smoothstep(-.25,.2,side));
  vInk=ink;vTint=mix(ink,tint,energy*local);
  float close=wave.z*mix(.3,1.,smoothstep(.03,.3,length(cameraPosition-world.xyz)/length(instanceMatrix[0].xyz)));
  vLight=vec4(light*behind*close,hot*behind*close,mode>.5&&mode<1.5?max(health,.6):health,side);
  vWire=vec4(across,id*.37+turn*.35-age*.8,mode,enclosed());
}`,jt=`
varying vec3 vInk,vTint;
varying vec4 vLight,vWire;
uniform float intensity,lean,wire,quiet;
void main(){
  if(vLight.x+vLight.y<.006||lean>.5&&vLight.w<0.&&vWire.z<.5&&vWire.w<.5)discard;
  float s=clamp(abs(vWire.x),0.,1.),aa=fwidth(vWire.x),light=clamp(vLight.x,0.,6.),hot=clamp(vLight.y,0.,3.);
  // Never thinner than a pixel. Far away it dims instead of breaking up.
  float w=max(wire,aa*.9),core=(1.-smoothstep(w*.35,w,s))*min(1.,wire/max(aa*.9,1e-4)*1.6);
  float halo=pow(1.-s,3.)*.13;
  // The hoops split light, but the fleet's own colour carries the field.
  vec3 split=.5+.5*cos(6.2831853*(vWire.y+vec3(0.,.33,.67)));
  vec3 own=pow(max(vInk,0.),vec3(1.2));
  vec3 col=mix(own,split*1.15,mix(.34,.07,quiet));
  col=mix(col,vTint,.25);
  col=mix(col,mix(vec3(1.,.12,.16),vec3(.8,.3,.24),quiet),smoothstep(.5,.06,vLight.z)*.7);
  float glow=light*(core*1.5+halo)+hot*(core*1.2+halo*2.6);
  col=mix(col,vec3(1.),clamp(hot*.6+max(0.,light-1.3)*.4,0.,.85)*max(core,.35));
  gl_FragColor=vec4(clamp(col*glow,0.,12.)*intensity,1.);
}`;function gt(e,i,n){let t=i?n?30:52:18,l=i&&!n?80:48,c=[],r=[],h=[],p=e.x*1.94/t/2;for(let u=0;u<t;u++){let w=e.x*.97*((u+.5)/t*2-1),o=Math.sqrt(1-(w/e.x)**2);for(let a=0;a<=l;a++){let g=a/l*Math.PI*2;for(let s of[-1,1])c.push(w,e.y*o*Math.cos(g),e.z*o*Math.sin(g)),r.push(g,s,u);if(a<l){let s=(u*(l+1)+a)*2;h.push(s,s+1,s+2,s+2,s+1,s+3)}}}let f=new fe;return f.setAttribute("position",new ze(c,3)),f.setAttribute("hoop",new ze(r,3)),f.setIndex(h),{geometry:f,vertexShader:Yt,fragmentShader:jt,uniforms:{spacing:{value:p},wire:{value:i?.17:.19}}}}var Ie=[0,35,56,89,138],vt={bolt:5,cannon:15,plasma:17,lance:27,rail:31,ion:39,driver:66,arc:16,vortex:40,swarm:6,prism:43,shard:52},yt=4.5,wt=25,kt=e=>e+yt+.23*wt,ae=[d(.625,.235,.28),d(.65,.3,.44),d(.63,.255,.38)],Ct=d(.625,.235,.395);function Ot(e,i){if(i>=e.systems?.shield.down)return 0;let n=Ie[e.rank],t=e.shieldLog.findLast(l=>l.at<=i);return t?t.left===0&&i<kt(t.at)?0:Math.min(n,t.left+Math.max(0,i-t.at-yt)*n/wt):n}var se=new I,he=d(),ie=d();function bt(e,i,n,t,l,c=!1){let r=e.fieldSize;se.copy(e.rot).invert(),ie.subVectors(i,e.pos).applyQuaternion(se).divideScalar(e.length).divide(r),he.subVectors(n,i).applyQuaternion(se).divide(r).normalize();let h=ie.dot(he),p=h*h-ie.lengthSq()+1;return p<0||ie.lengthSq()<1||!he.lengthSq()||c&&h>0?!1:(t.copy(ie).addScaledVector(he,-h-Math.sqrt(p)).normalize(),l.copy(t).divide(r).normalize(),t.multiply(r),!0)}function Zt(e){for(let i of[...e.events,...e.impacts??[]].sort((n,t)=>n.end-t.end)){let n=i.target;if(!n.rank||!i.hit||i.blocked||i.end>n.die)continue;let t=i.impact?e.fieldAt(n,i.end):i.field_;if(!t||!t.before)continue;let l=i.kind==="arc"||i.kind==="lance"&&!i.kill?i.t:i.end,c={...n,pos:d(),rot:new I,vel:d()};X(c,l);let r=d(),h=d(),p=l===i.t?i.hit.local.clone().multiplyScalar(n.length).applyQuaternion(c.rot).add(c.pos):i.hit.end;(i.debris||!bt(c,i.hit.source??i.hit.launch,p,r,h))&&(r.copy(p).sub(c.pos).applyQuaternion(se.copy(c.rot).invert()).divide(n.fieldSize),r.lengthSq()<1e-9&&r.set(0,1,0),h.copy(r.normalize()).divide(n.fieldSize).normalize(),r.multiply(n.fieldSize));let f={at:l,left:t.after,local:r,normal:h,collapse:!!t.broke,deflect:!i.debris&&!t.through,power:t.before,health:t.after,seed:(n.shieldLog.length*.618+n.id*.137)%1};n.shieldLog.push(f),i.shield=f}}function zt(e){for(let n of e.ships)n.shieldLog=[],n.fieldSize=de(n)?Ct:ae[n.f.family];if(e.game){Zt(e);return}let i=n=>n.kind==="arc"||n.kind==="lance"&&!n.kill?n.t:n.end;for(let n of[...e.events,...e.impacts??[]].sort((t,l)=>i(t)-i(l))){let t=n.target,l=n.system==="shield"&&n.end===t.systems.shield.down;if(!t.rank||!n.hit||n.blocked||n.missedField||n.kind==="missile"&&!l||n.end>t.die||!n.impact&&n.t>=n.gun.die)continue;let c=i(n),r=Ot(t,l?c-1e-6:c),h=l||n.kill||n.kind==="gravity"||n.kind==="ram"&&!n.debris||n.breaks||n.kind==="driver"&&r<=vt.driver;if(!r)continue;let p={...t,pos:d(),rot:new I,vel:d()};X(p,c);let f=d(),u=d(),w=c===n.t?n.hit.local.clone().multiplyScalar(t.length).applyQuaternion(p.rot).add(p.pos):n.hit.end;if(n.debris)f.copy(w).sub(p.pos).applyQuaternion(se.copy(p.rot).invert()).divide(t.fieldSize),f.lengthSq()<1e-9&&f.set(0,1,0),u.copy(f.normalize()).divide(t.fieldSize).normalize(),f.multiply(t.fieldSize);else if(!bt(p,n.hit.source??n.hit.launch,w,f,u)){if(!h)continue;u.set(1,0,0),f.set(t.fieldSize.x,0,0)}let o=h?0:Math.max(0,r-(n.drain??vt[n.kind])),a={at:c,left:o,local:f,normal:u,collapse:o===0,deflect:!h&&!n.debris,power:r/Ie[t.rank],health:o/Ie[t.rank],seed:(t.shieldLog.length*.618+t.id*.137)%1};t.shieldLog.push(a),n.shield=a}for(let n of e.ships)n.reboots=n.shieldLog.filter(t=>t.collapse).map(t=>kt(t.at)).filter(t=>t<Math.min(n.die,n.depart,n.systems?.shield.down??1/0,tt)-1)}var Nt={bolt:4,cannon:11,plasma:16,lance:13,rail:17,ion:21,flak:9,missile:16,gravity:46,driver:44,arc:19,vortex:40,swarm:8,prism:27,shard:34,ram:62,blast:58},Gt=new Set(["bolt","plasma","lance","ion","arc","vortex","prism"]),qo=e=>e.collapse?2.35:1.75,Io=2.1;function Po(e,i,n,t,l=!1){let c=[f=>mt(ae[0],f?n?320:620:170),f=>ut(ae[1],f,n),f=>gt(ae[2],f,n)],r=i.map(f=>f.family).sort(),h=r.flatMap(f=>[!1,!0].map(u=>pt(e,c[f](u),ae[f],48,n,t,l))),p=f=>h[r.indexOf(f.f.family)*2+(f.rank>2)];return{reset(f){for(let u of h)u.reset(f)},add(f,u,w,o,a,g,s){let m=Math.min(.62,.075+Nt[u.kind]/f.length);p(f).add(f,o,a,g,+w.collapse,w.share??1,+s,+Gt.has(u.kind),w.health,w.seed,m,u.gun.f.color)},reboot(f,u){p(f).add(f,xt,xt,u,2,1,0,0,.7,0,.4,f.f.color)},upload(){for(let f of h)f.upload()},dispose(){for(let f of h)f.dispose()}}}var xt=d();var M=new Ye,O=d(),Z=d(),N=d(),j=d(),D=d(),_=d(),K=d(),Ht=d(1,0,0),Bt=d(.46,0,0),H=new I;function Rt(e){return e.hit&&!e.blocked&&e.gun.die>=e.t&&e.target.die>=e.end&&(!e.from||Rt(e.from))}var _o=e=>e.system?1:e.gun.rank>=3?5:e.gun.rank?3:2,Eo=.043,Kt=e=>e.kind==="bolt"||e.kind==="cannon"?4:1,Do=e=>(e.kind==="bolt"?.115:.077)*(e.paced??1),Uo=(e,i)=>i%2&&Kt(e)>1?-e.side:e.side,Mt=d(),St=d();function Xo(e,i,n,t,l,c){l.lerpVectors(i,n,t);let r=Math.sin(t*Math.PI);return l.y+=r*(e.bias*47+18+c*10+7*Math.sin(t*10+c)),l.z+=r*(e.side*(38+c*12)+5*Math.sin(t*17+c*.41)),e.system&&(Mt.set(0,1,0).applyQuaternion(e.target.rot),St.copy(n).addScaledVector(Mt,(1-t)*e.target.length*2.7),l.lerp(St,W(t,.63,1))),l}function B(e,i,n){return n.copy(i).multiplyScalar(e.length).applyQuaternion(e.rot).add(e.pos)}function C(e,i){let n={...e,vel:d(),pos:d(),rot:new I};return e.rank?X(n,i):it(n,i),n}var Tt=new WeakMap;function Jt(e,i){let n=Tt.get(e);if(n)return n;n=[];let t=96;for(let l=e.start;l<e.end;l+=t){let c=Math.min(l+t,e.end),r=new ce().setFromArray(i.array.subarray(l*3,c*3)).expandByScalar(1e-7);n.push({start:l,end:c,box:r})}return Tt.set(e,n),n}function G(e,i,n,t,l,c,r){let h=e.model.geo.attributes.position;M.origin.subVectors(i,e.pos).applyQuaternion(H.copy(e.rot).invert()).divideScalar(e.length),r&&M.origin.set(r.x,.63,r.z);for(let p of[n,n*.46,-.17]){D.set(p,e.f.family?-.003:.001,t*.019),r&&D.set(r.x,-.15,r.z),M.direction.subVectors(D,M.origin).normalize();let f=1/0;for(let u of e.model.solids)if(M.intersectsBox(u.box)){for(let w of Jt(u,h))if(M.intersectsBox(w.box))for(let o=w.start;o<w.end;o+=3){if(O.fromBufferAttribute(h,o),Z.fromBufferAttribute(h,o+1),N.fromBufferAttribute(h,o+2),!M.intersectTriangle(O,Z,N,!1,j)||Y(e,j,c))continue;let a=j.distanceToSquared(M.origin);a<f&&(f=a,l.local.copy(j),be.getNormal(O,Z,N,l.normal),l.normal.dot(M.direction)>0&&l.normal.negate())}}if(isFinite(f))return}l.local.copy(D),l.normal.copy(M.direction).negate()}function Yo(e,i,n){let t=e.model.geo.attributes.position;M.origin.subVectors(i,e.pos).applyQuaternion(H.copy(e.rot).invert()).divideScalar(e.length),D.subVectors(n,e.pos).applyQuaternion(H).divideScalar(e.length);let l=M.origin.distanceTo(D);if(l<1e-6)return!1;M.direction.subVectors(D,M.origin).divideScalar(l);for(let c of e.model.solids)if(M.intersectsBox(c.box)){for(let r=c.start;r<c.end;r+=3)if(O.fromBufferAttribute(t,r),Z.fromBufferAttribute(t,r+1),N.fromBufferAttribute(t,r+2),M.intersectTriangle(O,Z,N,!1,j)&&j.distanceTo(M.origin)<l)return!0}return!1}var Pe=new be,pe=d();function $t(e,i,n,t){let l=e.model.geo.attributes.position;M.origin.subVectors(i,e.pos).applyQuaternion(H.copy(e.rot).invert()).divideScalar(e.length);let c=1/0;for(let r of[...e.model.solids].sort((h,p)=>h.box.distanceToPoint(M.origin)-p.box.distanceToPoint(M.origin))){if(r.box.distanceToPoint(M.origin)**2>=c)break;for(let h=r.start;h<r.end;h+=3){Pe.setFromAttributeAndIndices(l,h,h+1,h+2),Pe.closestPointToPoint(M.origin,pe);let p=pe.distanceToSquared(M.origin);p>=c||Y(e,pe,t)||(c=p,n.local.copy(pe),Pe.getNormal(n.normal))}}isFinite(c)||G(e,i,0,0,n,t)}var eo=d(0,1,0),to=d(1,0,0),oo=d(0,0,1),no=new I,io=new I,ao=new I,E=d(),At=d(),Be=d(),qt=d(),It=new I;function me(e,i){let n=e.y<0?-1:1;return{yaw:Math.atan2(-n*i.z,i.x),pitch:Math.atan2(n*i.y,Math.hypot(i.x,i.z))}}function ge(e,i,n,t,l,c){l.copy(e.rot),i.y<0&&l.multiply(no.setFromAxisAngle(to,Math.PI)),l.multiply(io.setFromAxisAngle(eo,n)),c.copy(l).multiply(ao.setFromAxisAngle(oo,t))}function Pt(e,i,n){let t=e.pivots[i],{yaw:l,pitch:c}=me(t,n);if(Math.abs(l)>2.24||c<-.17||c>1.31)return!1;At.set(-n.z,0,n.x).normalize();let r=e.geo.attributes.position;M.direction.copy(n).normalize();for(let h of[-.01,0,.01]){M.origin.copy(t).addScaledVector(At,h);for(let p=0;p<e.pivots.length;p++){let f=e.pivots[p],u=e.barrels?.[p]??e.barrel;if(p!==i&&M.distanceSqToPoint(f)<(u+.019)**2)return!1}for(let p of e.solids)if(M.intersectsBox(p.box)){for(let f=p.start;f<p.end;f+=3)if(O.fromBufferAttribute(r,f),Z.fromBufferAttribute(r,f+1),N.fromBufferAttribute(r,f+2),M.intersectTriangle(O,Z,N,!1,j))return!1}}return!0}function so(e){let i=C(e.target,e.end),n=d(),t=d(),l;if(e.from){if(ve(e.from),!e.from.hit){e.blocked=!0;return}l=e.from.hit.end.clone()}else{let h=C(e.gun,e.t),p=$e(e,d());if(!e.game&&Y(h,p,e.end)){e.blocked=!0;return}l=B(h,p,p)}let c=e.kind==="shard"?B(i,Se(e,0,d()),d()):l;G(i,c,e.at,e.bias,{local:n,normal:t},e.end);let r;if(e.kind==="prism"){r=[];for(let h=0;h<6;h++){let p=d();G(i,c,U(e.at+(h-2.5)*.115,-.4,.4),e.bias+(h%2?.8:-.8),{local:p,normal:d()},e.end),r.push(p)}}if(e.kind==="shard"){r=[];for(let h=1;h<Je;h++){let p=Se(e,h,d()),f=d();G(i,B(i,p,d()),U(p.x,-.42,.42),e.bias,{local:f,normal:d()},e.end),r.push(f)}}e.hit={local:n,normal:t,localB:n.clone(),normalB:t.clone(),end:B(i,n,d()),launch:l,mount:-1,twin:d(),...r&&{[e.kind==="shard"?"needles":"spots"]:r,source:c}}}function ve(e){if(e.hit||e.blocked)return;if(!e.game&&e.gun.systems&&(e.kind==="lance"?e.end:e.t)>=e.gun.systems.guns.down){e.blocked=!0;return}if(ee.has(e.kind)){so(e);return}for(let o of e.overlap||[])ve(o);let i=C(e.gun,e.t),n=C(e.target,e.end),t=d(),l=d(),c=d(),r=d(),h=e.kind==="missile"||e.kind==="gravity",p=-1;e.gun.rank?_.copy(i.pos):B(i,Bt,_),e.miss?(t.set(0,0,0),l.set(0,1,0)):e.kind==="flak"||e.intercept?(t.set(0,e.intercept?0:.35,0),l.set(0,1,0)):G(n,_,e.at,e.bias,{local:t,normal:l},e.end,e.deck),e.kind==="lance"?G(n,_,U(e.at+e.side*.154,-.33,.33),e.bias,{local:r,normal:c},e.end):(r.copy(t),c.copy(l));let f=e.interceptPos?.clone()||e.field?.clone()||B(n,r,d());e.miss&&!e.interceptPos&&f.sub(e.miss);let u;if(h){let o=i.model?.ramp;u=i.rank?B(i,o?d(o[0]+.015,o[1]+.006,e.side*(o[2]+.014)):d(.16,.045,e.side*Ne(i).ramp),d()):B(i,d(.22,-.07,e.side*.24),d())}else if(i.rank){let o=i.model;It.copy(i.rot).invert(),Be.subVectors(f,i.pos).applyQuaternion(It).divideScalar(i.length);let a=[];for(let[s,m]of o.pivots.entries()){if(Y(i,m,e.t)||i.breach?.guns?.[s]&&e.end>i.breach.time-1.6||(e.held===void 0?e.overlap.some(F=>F.hit?.mount===s):e.held!==s))continue;E.subVectors(Be,m).normalize();let{yaw:v,pitch:k}=me(m,E),y=(o.turrets?.[s]===e.kind?6:0)+(e.mount===s%3?4:0)+k-Math.abs(v)*.24+m.z*E.z;a.push({i:s,priority:y})}a.sort((s,m)=>m.priority-s.priority);for(let{i:s}of a){let m=o.pivots[s];if(E.subVectors(Be,m).normalize(),!!Pt(o,s,E)){if(e.kind==="lance"){let v=!1;for(let k of[0,.5,1]){let x=e.t+(e.end-e.t)*k,y=C(e.gun,x),F=C(e.target,x);if(B(F,K.lerpVectors(t,r,k),qt),B(y,m,_),E.subVectors(qt,_).applyQuaternion(H.copy(y.rot).invert()).normalize(),!Pt(o,s,E)){v=!0;break}}if(v)continue}p=s;break}}if(p<0&&e.source&&e.held===void 0&&(p=a[0]?.i??e.overlap.find(s=>s.hit?.mount>=0)?.hit.mount??-1),p<0){e.blocked=!0;return}B(i,o.pivots[p],_);let g=o.barrels?.[p]??o.barrel;u=_.clone().addScaledVector(K.subVectors(f,_).normalize(),i.length*g)}else u=_.clone();let w=d();if(p>=0){let o=i.model.pivots[p],a=me(o,K.subVectors(f,_).applyQuaternion(H.copy(i.rot).invert()));ge(i,o,a.yaw,a.pitch,Qt,ue),w.set(0,0,.0097*i.length).applyQuaternion(ue)}e.hit={local:t,normal:l,localB:r,normalB:c,end:f,launch:u,mount:p,twin:w}}function jo(e,i,n){let{hit:t,blocked:l,interceptPos:c,end:r}=e;return t?.mount>=0?(e.held=t.mount,e.hit=null,e.blocked=!1,e.interceptPos=i.clone(),e.end=n,ve(e),delete e.held,e.hit&&!e.blocked?(e.paced=(r-e.t)/(n-e.t),!0):(Object.assign(e,{hit:t,blocked:l,interceptPos:c,end:r}),!1)):!1}function ro(e){let i=new Map;for(let t of e.events){if(!t.gun.rank||ee.has(t.kind))continue;let l=(i.get(t.gun)||[]).filter(c=>c.end+(e.game?1.5:3.1)>=t.t);t.overlap=l,i.set(t.gun,[...l,t])}for(let t of e.events)ve(t);e.impacts??=[];let n=e.impacts.some(t=>!t.hit);for(let t of e.impacts){if(t.hit)continue;let l=C(t.target,t.end),c=d(),r=d();t.contact?$t(l,t.contact,{local:c,normal:r},t.end):G(l,t.source,t.at,0,{local:c,normal:r},t.end),t.hit={local:c,normal:r,localB:c.clone(),normalB:r.clone(),end:B(l,c,d()),launch:t.source,source:t.source,mount:-1,twin:d()}}n&&(e.impacts=e.impacts.filter(t=>{if(!t.scrape)return!0;let l=e.impacts.find(c=>c!==t&&c.contact===t.contact);return l?t.hit.end.distanceTo(l.hit.end)<6:t.hit.end.distanceTo(t.contact)<8})),zt(e),e.reserved=!0;for(let t of e.kills)t.breakup?.bent&&lo(e,t)}function lo(e,i){for(let l of e.ships)Te(l,i.die);co(e,i.die);let n=d(),t=i.rot.clone().invert();i.breakup.bent.aims=i.model.pivots.map((l,c)=>{let r=new I,h=new I;return Vt(i,c,i.die,n,r,h),{tube:r.premultiply(t),race:h.premultiply(t)}})}function co(e,i){if(!e.reserved){ro(e);for(let n of e.ships)Te(n,i)}for(let n of e.ships)n.ion=0,n.orders.length=0,n.strikes.length=0,(n.wounds??=[]).length=0;for(let n=st(e.events,i-24);n<e.events.length;n++){let t=e.events[n];if(t.t>i+1.6)break;t.end+18<i||t.gun.die<t.t||t.target.die<t.end||t.blocked||(t.gun.rank&&t.hit.mount>=0&&t.t-1.6<=i&&i<=t.end+1.48&&t.gun.orders.push(t),!(t.shield?.deflect||t.miss)&&((t.kind==="ion"||t.kind==="arc"||t.kind==="vortex")&&i>=t.end&&i<t.end+3.1&&(t.target.ion=(i-t.end)*.77+.001),!t.field&&t.target.rank&&i>=t.end&&!Y(t.target,t.hit.localB,i)&&(i<t.end+7.5&&t.target.strikes.push(t),t.kind!=="ion"&&t.kind!=="bolt"&&t.kind!=="arc"&&(t.heat=Math.exp(-(i-t.end)*.137)*(1-W(i-t.end,14,18)),t.target.wounds.unshift(t)))))}for(let n of e.impacts){let t=i-n.end;t<0||t>18||n.target.die<=i||n.shield?.deflect||n.kind==="blast"&&n.power<.3||Y(n.target,n.hit.localB,i)||(n.heat=Math.exp(-t*.137)*(1-W(t,14,18))*(n.kind==="ram"?1.5:n.power),n.target.wounds.unshift(n))}}function fo(e,i,n){if(e.kind!=="lance")return n.copy(e.hit.end);let t=W(i,e.t,e.end);return B(e.target,K.lerpVectors(e.hit.local,e.hit.localB,t),n)}var Qt=new I,ue=new I;function Vt(e,i,n,t,l,c=Qt){let r=e.model.pivots[i];B(e,r,t);let h=e.orders.find(o=>o.hit.mount===i),p=-Math.sign(r.z*r.y)*.48,f=p,u=.105,w=e.breach?.guns?.[i];if(h){fo(h,n,D),E.subVectors(D,t).applyQuaternion(H.copy(e.rot).invert()).normalize();let o=me(r,E),a=W(n,h.t-1.57,h.t-.08)*(1-W(n,h.end+.09,h.end+1.47));f+=(U(o.yaw,-2.24,2.24)-p)*a,u+=(U(o.pitch,-.17,1.31)-u)*a}if(w){let o=W(n,e.breach.time-1.6,e.breach.time);f+=(w.yaw-f)*o,u+=(w.pitch-u)*o}if(e.systems&&n>=e.systems.guns.down){let o=W(n-e.systems.guns.down,0,1.72);u+=(-.16-u)*o}if(ge(e,r,f,u,c,l),h&&n>h.t&&h.kind!=="lance"){let o=n-h.t,a=.014*e.length*Math.min(1,o*38)*Math.exp(-o*6.2);t.addScaledVector(K.copy(Ht).applyQuaternion(l),-a)}}function Co(e,i,n,t=0){let l=e.gun;if(!l.rank)return B(l,Bt,n);Vt(l,e.hit.mount,i,n,ue);let c=l.model.barrels?.[e.hit.mount]??l.model.barrel;return n.add(K.set(c,0,.0097*t).applyQuaternion(ue).multiplyScalar(l.length))}var Oo=(e,i,n=0)=>e.shield?.deflect?B(e.target,e.shield.local,i):n>e.end&&n<e.target.die?B(e.target,e.hit.local,i):i.copy(e.hit.end);var xe=d(),ho=d(-.24,.963,.12).normalize(),Qe=4.36,po=3.05;function Go(e){return W(e,0,.84)*(1-W(e,po,Qe))}function Ft(e,i,n){return i*(.25+2.6*Math.log1p(Math.max(0,e)*n*1.3))}function Ho(e,i,n,t,l,c,r,h,p){e.copy(l).addScaledVector(c,Ft(n-t,r,h));for(let f=0;f<i.length;f++){let u=i[f];if(n<u.t)break;if(t>u.t+1.12)continue;let w=Math.max(t,u.t);xe.subVectors(l,u.p).addScaledVector(c,Ft(w-t,r,h));let o=xe.length()/u.radius;if(o>=1)continue;let a=.62+o*1.73+.54*(p/6.29),g=U((n-w)/a,0,1);if(g>=1)return!1;let s=g*g;return xe.applyAxisAngle(ho,(1.27+.32*p)*(g+s*.55)),e.copy(u.p).addScaledVector(xe,1-s),!0}return!0}var ye=7.5,mo=150,J=[1.9,40,68,112,172],uo={front:[4,34,-28,16],back:[38,-34,46],flag:[-30]},go=[.45,2.3],vo=[.5,2.7];function hn(e,i="5-"+Math.random().toString(16).slice(2,10)){let n=oe(i),t={seed:i,game:!0,name:"",winner:e.winner,tempo:"melee",firstShot:ye,finale:ye+e.t,ships:[],fighters:[],kills:[],raids:[],highlights:[],collisions:[],wells:[],breachedRanks:new Set,shards:ot(i)};t.sky=e.fleets[1].sky,t.boss=!!e.fleets[1].boss,t.departBase=t.finale+99,t.end=t.finale+16,t.ground=e.fleets[1].ground,t.fleets=e.fleets.map((o,a)=>({side:a,sign:1-a*2,name:o.name,light:o.light,family:o.family,sweep:n.range(.8,1.2),arm:n.range(.88,1.08),fin:n.range(.9,1.25),plan:"game",arrival:"echelon",blackout:1/0,ships:[],wings:[],squadrons:[],heavy:[],...a?{}:{...Ve[0],yard:we}}));let l=0,c=o=>o+ye;for(let o of e.units){let a=t.fleets[o.side],g=a.sign;if(o.wing)continue;let s=uo[o.row][o.index]??0,m=o.z+n.range(-9,9),v=o.guest?1:o.rank,k=J[o.rank]*(o.guest?.86:1)*(o.row==="flag"?e.fleets[o.side].big??1:n.range(.97,1.03)),x=o.row==="flag"?Math.max(0,k-J[4])/2:0,y=o.ship={id:l++,f:a,rank:v,origin:d((o.x-x+n.range(-16,16))*g,s+n.range(-8,8),m*g),length:k,die:o.die<1/0?c(o.die):1/0,depart:1/0,phase:n()*te,yaw:n.range(.04,.16),pos:d(),rot:new I,vel:d(),spin:n.range(.6,1.4),medic:o.guest?"freighter":o.kind==="medic"||o.kind==="carrier"&&"carrier",load:o.spec?.load,wear:0,refit:Le(o.level),dent:Math.floor(n()*16),link:{down:1/0},lane:new Float32Array(534),unit:o};y.maneuver={wing:0,flank:1,approach:e.approach??mo,start:n.range(5,13),turn:n.range(0,3),retreat:1/0,dodges:[]},y.arrive=o.from>0?c(o.from)-.4:go[o.side]+(o.row==="flag"?0:n.range(...vo)),o.guest&&!o.from&&!t.cargo&&(t.cargo=y,y.arrive=2.75),a.ships.push(y),t.ships.push(y),y.die<1/0&&t.kills.push(y)}for(let o of t.fleets)o.ships.sort((a,g)=>g.rank-a.rank);for(let o of e.units){if(!o.wing)continue;let a=t.fleets[o.side],g=o.kind==="bombers",s=o.squad={f:a,index:a.squadrons.length,phase:n()*te,speed:n.range(.13,.19),high:n.range(20,46),range:n.range(70,130),y:n.range(-20,30),z:n.range(-60,60),bank:n()*te,x:n.range(-60,40),cross:n.range(25,60),members:[],home:(o.in.find(m=>m.kind==="hangar"&&m.from.kind==="carrier")??o.in.find(m=>m.kind==="hangar"))?.from.ship??a.ships[0],base:a.ships[0],hangar:o.in.some(m=>m.kind==="hangar"),side:o.index%2?1:-1,launch:o.from?c(o.from)-1.1:ye-1.1+o.index*.5,mission:"strike",target:t.fleets[1-o.side].ships[0]};for(let m=0;m<le[o.kind].craft;m++){let v={id:l++,f:a,row:s,k:m,unit:o,wing:(m%2?1:-1)*Math.ceil(m/2),rank:0,pos:d(),rot:new I,vel:d(),phase:n()*te,length:J[0]*n.range(.95,1.15)*(g?1.38:1),bomber:g,arrive:s.launch+m*.15,die:1/0,depart:1/0};de(s.home)&&(v.arrive=(Math.ceil(s.launch*6)+m)/6-1e-6),s.members.push(v),a.wings.push(v),t.fighters.push(v)}s.left=[...s.members],a.squadrons.push(s)}for(let o of t.fleets)for(let a of o.squadrons){let g=t.fleets[1-o.side],s=g.squadrons[a.index%Math.max(1,g.squadrons.length)];!a.members[0].bomber&&s?(a.mission="hunt",a.prey=s):a.members[0].bomber||(a.target=n.pick(g.ships))}let r=[],h=new Map,p=new Map,f=t.flares=[],u=(o,a=0)=>o.squad.left[a%Math.max(1,o.squad.left.length)]??o.squad.members.at(-1);for(let o of[...e.events].sort((a,g)=>a.end-g.end)){if(!o.to.wing||o.late)continue;let a=o.to.squad.left,g=c(o.end);if(o.downs&&a.length){o.victim=a.shift(),o.victim.die=g;for(let s=1;s<o.downs&&a.length;s++)a.shift().die=g+s*.11}}for(let o of e.events){if(o.late)continue;let a=(p.get(o.u)??0)+1;p.set(o.u,a);let g=c(o.t),s=c(o.end),m=(y,F,b)=>y.squad.members.filter(z=>z.arrive<F&&z.die>=b),v=o.u.wing?m(o.u,g,g+.01)[a%2]??m(o.u,g,g+.01)[0]:o.u.ship,k=o.to.wing?o.victim??n.pick(m(o.to,g,s+.01).concat(o.to.squad.members.filter(y=>y.die>=s)).slice(0,6)):o.to.ship;if(!v||!k||v.die<g||k.die<s)continue;let x={game:!0,t:g,end:s,gun:v,target:k,kind:o.kind,side:n()<.5?-1:1,at:n.range(-.36,.36),bias:n.range(-1,1),seed:Math.floor(n()*997),source:o};if((o.miss||o.decoy)&&(x.miss=d(0,(n()<.5?-1:1)*(5+k.length*.14),(n()<.5?-1:1)*(9+k.length*.2))),k.rank||(x.intercept=!0),o.decoy&&f.push(x),o.kill&&k.rank&&(x.kill=!0),o.field&&(x.field_={...o.field,through:!!o.dealt}),o.kind==="arc"){x.until=c(o.until),x.hop=o.hop;let y=o.from;for(;y&&!h.has(y);)y=y.from;y?x.from=h.get(y):x.hop=0}if(o.kind==="swarm"&&(x.pack=o.pack,x.lead=o.lead&&h.get(o.lead)||null,x.lead?(x.seed=x.lead.seed+o.pack*31,x.side=o.pack%2?-x.lead.side:x.lead.side):x.pack=0),h.set(o,x),r.push(x),k.rank&&v.rank>=3&&["cannon","plasma","ion"].includes(o.kind)&&o.u.arms[0].every===o.arm?.every&&(x.mount=0,x.broadside=!0,!o.u.cloaks?.some(y=>y.until<=o.t&&y.until>o.t-.31)))for(let y=1;y<v.rank-1;y++)r.push({...x,source:null,kill:!1,mount:y,t:g-y*.15,end:s-y*.15,at:Math.max(-.4,Math.min(.4,x.at+y*.09)),field_:x.field_&&{before:x.field_.before,after:x.field_.before,broke:!1,through:!1}})}for(let o of r){if(o.kind!=="gravity")continue;let a=o.target,g=!a.unit.dodge&&a.die<1/0&&a.die>o.end+9,s=g?d(n.range(.17,.23),0,0):d(n.range(-.02,.2),n.range(0,.03),(n()<.5?1:-1)*n.range(.1,.13)),m=g?.21:.19*(1-.45*a.unit.dodge);X(a,o.end);let v=a.breach||a.die<=o.end+1.2?0:a.unit.dodge;if(v){let y=Math.sign(Ae(a,0,0,s.z).z-a.pos.z);a.maneuver.dodges.push({end:o.end,side:-Math.sign(s.z),evasion:d(0,-6,-y*30).multiplyScalar(v/.7),hold:Qe}),X(a,o.end)}a.die>o.end+1.2&&!a.breach&&(a.breach=Ke(a,o.end,!0,{split:g,center:s,radius:m}));let k=Ae(a,s.x,s.y,s.z),x=Math.min(140,m*a.length*.66/.164);Object.assign(o,{field:k,outcome:g?"split":"graze"}),t.breachedRanks.add(a.f.side+":"+a.rank),t.gravityTarget=a,t.wells.push({t:o.end,p:k,radius:x,source:a,weapon:!0,outcome:o.outcome,victims:[a],miss:a.breach?.time!==o.end})}t.kills.sort((o,a)=>o.die-a.die),at(t),et(t,oe(i+"/aftermath"));let w=new Map;for(let o of e.marks)o.u.ship&&(w.has(o.u.ship)||w.set(o.u.ship,[]),w.get(o.u.ship).push(o));for(let o of t.ships){let a=o.unit,g=e.events.filter(v=>v.kind==="gravity"&&v.to===a&&v.dealt),s=v=>{if(v.kind!=="gravity"||!v.dmg)return;let k=-1;return g.forEach((x,y)=>{x.end===v.t&&!(k>=0&&Math.abs(g[k].dealt-v.dmg)<=Math.abs(x.dealt-v.dmg))&&(k=y)}),k<0?void 0:g.splice(k,1)[0].dealt},m=(w.get(o)??[]).map(v=>({t:c(v.t),hp:v.hp,pull:s(v)})).filter(v=>v.t<o.die-.01);if((e.shown===a||!a.side&&!a.guest)&&(o.dent=We(a.kind,a.spec?.id)),e.shown===a){o.wear=a.hurt??0;continue}o.wears=He(m,a.hp0,a.max,Math.min(o.die,t.end)),o.blown=Re(o.wears)}nt(t),t.wells.sort((o,a)=>o.t-a.t),t.events=r.sort((o,a)=>o.t-a.t),t.heavy=t.events.filter(o=>ee.has(o.kind)&&!o.hop&&!o.pack),t.fieldAt=(o,a)=>{let g=w.get(o)?.findLast(v=>c(v.t)<=a),s=o.unit,m=s.shieldMax?(g?g.shield:s.shieldMax)/s.shieldMax:0;return m?{before:m,after:m,broke:!1}:null};for(let o of t.ships)o.reboots=(w.get(o)??[]).filter(a=>a.up).map(a=>c(a.t)).filter(a=>a<o.die-.5);for(let o of t.ships)o.unit.cloaks&&(o.veils=o.unit.cloaks.map(a=>({from:a.from?c(a.from):o.arrive+.6,until:Math.min(c(Math.min(a.until,e.t)),o.die)})));for(let o of t.fighters)o.unit.cloaks&&(o.veils=o.unit.cloaks.map(a=>({from:a.from?c(a.from):o.arrive+1.2,until:Math.min(c(Math.min(a.until,e.t)),o.die)})).filter(a=>a.from<a.until));if(t.welds=e.welds.map(o=>({from:o.from.ship,to:o.to.ship,t:c(o.t),until:c(o.until)})),t.marks=e.marks.map(o=>({...o,t:c(o.t)})),t.struck=(e.struck??[]).map(o=>({t:c(o.t),key:o.key,ship:o.u.ship})),e.why==="guest"&&(t.last=e.units.filter(o=>o.guest&&o.side!==e.winner&&o.die<1/0).sort((o,a)=>a.die-o.die)[0]?.ship),e.why==="time"){let o=e.fleets[1].task?.key,g=(o==="hold"?t.fleets[1].ships:o==="chase"?[t.fleets[1].ships[0]]:e.units.filter(s=>s.guest).map(s=>s.ship)).filter(s=>s.die===1/0&&s.arrive<t.finale);if(g.forEach((s,m)=>{s.depart=t.finale+1.5+m*.28}),t.leaves=g[0],o==="hold")for(let s of t.fleets[1].wings)s.die===1/0&&(s.depart=t.finale+2+s.id%7*.12)}return t}function pn(e){let i=null;for(let n of e.kills){if(n.rank<3||!n.breakup)continue;let t=n.die+Math.min(...n.breakup.parts.map(l=>l.start))+.3;(!i||t<i.t)&&(i={t,u:n})}return i}function xo(e){let i={position:[],normal:[],color:[],nozzle:[],zone:[],tear:[]},n=d(),t=d(),l=[];for(let c of[0,1,2]){for(let{geo:r,at:h,rot:p,gun:f=0,home:u=0,end:w=1/0,scarred:o=w}of e){let a=r.attributes,g=a.zone.array;for(let s=0;s<g.length;s++)g[s]<0||(g[s]>31||s>=o?2:s>=w?1:0)!==c||(n.fromBufferAttribute(a.position,s),t.fromBufferAttribute(a.normal,s),h&&(n.applyQuaternion(p).add(h),t.applyQuaternion(p)),i.position.push(n.x,n.y,n.z),i.normal.push(t.x,t.y,t.z),i.color.push(a.color.getX(s),a.color.getY(s),a.color.getZ(s)),i.nozzle.push(a.nozzle.getX(s),a.nozzle.getY(s)),i.zone.push(f?u:g[s]),f?i.tear.push(f,0,0,0):i.tear.push(a.tear.getX(s),a.tear.getY(s),a.tear.getZ(s),a.tear.getW(s)))}l.push(i.zone.length)}return{position:new Float32Array(i.position),normal:Int8Array.from(i.normal,c=>Math.round(c*127)),color:new Float32Array(i.color),nozzle:new Float32Array(i.nozzle),zone:Float32Array.from(i.zone),tear:new Float32Array(i.tear),skin:l[0],scarred:l[1]}}var we="5-dock",Fe=oe(we),Ve=[0,1].map(()=>({sweep:Fe.range(.8,1.2),arm:Fe.range(.88,1.08),fin:Fe.range(.9,1.25)}));function bn({kind:e,side:i,family:n,light:t,load:l}){let c=le[e],r=c.rank??0,h=r&&Ge({family:n},r),p={...Ve[i],side:i,sign:1-i*2,family:n,light:t,color:rt(new Xe(t)),ships:[],wings:[]},u=ct({seed:we},p,r,!1,e==="bombers",r&&"small",c.pic==="m"||(c.pic??!1),l),w=[{geo:u.geo,end:u.solids.at(-1).end,scarred:u.scarred}],o=new ce;if(r){let a=ft(p),g={rot:new I},s=Object.fromEntries([...new Set(a)].map(m=>[m,dt(p,m)]));n===1&&lt(u.geo,.95),u.mounts.forEach((m,v)=>{let k=d(...m),x=new I,y=new I,F=s[a[v]];ge(g,k,-Math.sign(k.z*k.y)*.12,.105,x,y),w.push({geo:F.base.geo,at:k,rot:x,gun:v+1,home:Me(h,k)},{geo:F.geo,at:k,rot:y,gun:v+1,home:Me(h,k)})})}for(let a of u.solids)o.union(a.box);return{...xo(w),holes:u.holes,low:o.min.toArray(),high:o.max.toArray(),engines:u.engines.map(({x:a,y:g,z:s,size:m})=>({x:a,y:g,z:s,size:m})),edges:Float32Array.from((u.edges??[]).flatMap(({a,b:g,id:s,bit:m,normal:v})=>[a.x,a.y,a.z,g.x,g.y,g.z,s,m,v.x,v.y,v.z])),mounts:r?u.mounts:[],jets:u.thrusters.map(({x:a,y:g,z:s,dx:m,dy:v,dz:k})=>({x:a,y:g,z:s,dx:m,dy:v,dz:k})),length:r?J[r]:J[0]*(e==="bombers"?1.38:1)}}export{bt as a,qo as b,Io as c,Po as d,Rt as e,_o as f,Eo as g,Kt as h,Do as i,Uo as j,Xo as k,B as l,Yo as m,jo as n,co as o,fo as p,Vt as q,Co as r,Oo as s,Qe as t,po as u,Go as v,Ft as w,Ho as x,we as y,Fe as z,Ve as A,bn as B,ye as C,hn as D,pn as E};
