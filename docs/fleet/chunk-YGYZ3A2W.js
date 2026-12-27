import{w as $e}from"./chunk-BET2LJQR.js";import{B as pe,C as Te,D as qe,M as Ae,o as Se}from"./chunk-IX5QAQ3S.js";import{$ as _e,B as Qe,Ba as Ne,Da as D,H as me,I as Ve,Ia as $,J as K,K as ue,La as Xe,M as ae,N as Fe,Na as Ye,R as Le,S as We,ab as ge,b as Pe,ba as Ue,cb as Ze,d as Ie,db as d,eb as R,gb as _,ha as Ee,hb as ee,ja as De,jb as ve,kb as je,ma as Ce,ob as Ge,s as Be,sb as C,tb as xe,ub as Oe,v as P,vb as He,xb as Re,yb as Je,zb as Ke}from"./chunk-6N4GCH5Y.js";var zt=Math.PI*(3-Math.sqrt(5)),ye=new Map;function Mt(e,o=620){let i=[...e.toArray(),o].join();if(ye.has(i))return ye.get(i);let{x:t,y:s,z:c}=e,l=[],f=d(),h=d(),r=d(),u=d(),y=620/o,n=.1*Math.sqrt(y),a=[0];for(let k=1;k<=256;k++){let b=(k-.5)/256*Math.PI,T=Math.sin(b);a.push(a[k-1]+T*Math.hypot(t*T,(s+c)/2*Math.cos(b)))}for(let k=0,b=1;k<o;k++){let T=(k+.5)/o*a[256];for(;a[b]<T;)b++;let q=(b-1+(T-a[b-1])/(a[b]-a[b-1]))/256*Math.PI,A=k*zt;l.push(d(Math.cos(q),Math.sin(q)*Math.cos(A),Math.sin(q)*Math.sin(A)).multiply(e))}let g=()=>l.map((k,b)=>{let T=[];for(let q=Math.max(0,b-90);q<Math.min(o,b+91);q++){let A=l[q],I=(k.x-A.x)**2+(k.y-A.y)**2+(k.z-A.z)**2;q!==b&&I<.027*y&&T.push([I,q])}return T.sort((q,A)=>q[0]-A[0]).slice(0,13).map(q=>q[1])});function m(k,b){f.copy(l[k]).divide(e).divide(e).normalize(),h.set(0,1,0),Math.abs(f.y)>.8&&h.set(0,0,1),h.cross(f).normalize(),r.crossVectors(f,h);let T=[[-n,-n],[n,-n],[n,n],[-n,n]];for(let q of b){u.subVectors(l[q],l[k]);let A=u.dot(h),I=u.dot(r),M=(A*A+I*I)/2,Q=[];for(let V=0;V<T.length;V++){let F=T[V],oe=T[(V+1)%T.length],H=M-F[0]*A-F[1]*I,he=M-oe[0]*A-oe[1]*I;H>=0&&Q.push(F),H*he<0&&Q.push([F[0]+(oe[0]-F[0])*H/(H-he),F[1]+(oe[1]-F[1])*H/(H-he)])}T=Q}return T}let p;for(let k=0;k<12;k++){k%4===0&&(p=g());for(let b=0;b<o;b++){let T=m(b,p[b]),q=0,A=0,I=0;for(let M=0;M<T.length;M++){let Q=T[M],V=T[(M+1)%T.length],F=Q[0]*V[1]-V[0]*Q[1];q+=F,A+=(Q[0]+V[0])*F,I+=(Q[1]+V[1])*F}l[b].addScaledVector(h,A/(3*q)).addScaledVector(r,I/(3*q)).divide(e).normalize().multiply(e)}}p=g();let x=[],S=[],v=[],w=[];for(let k=0;k<o;k++){let b=m(k,p[k]),T=Math.sin(k*127.1)*43758.5453%1,q=Math.abs(T),A=v.length/2,I=(M,Q,V)=>{x.push(l[k].x,l[k].y,l[k].z),S.push(h.x*M+r.x*Q,h.y*M+r.y*Q,h.z*M+r.z*Q),v.push(V,q)};I(0,0,0);for(let M=0;M<b.length;M++)I(...b[M],1),w.push(A,A+1+M,A+1+(M+1)%b.length)}let W={centre:new Float32Array(x),offset:new Float32Array(S),edge:new Float32Array(v),index:new Uint16Array(w)};return ye.set(i,W),W}var St=`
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
  vec3 out3=mat3(instanceMatrix)*n;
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
  vec3 nw=normalize(mat3(instanceMatrix)*face);
  float facing=dot(nw,view);
  // Plates on the far side stay behind the hull. Tilted ones catch light.
  float behind=mix(.34,1.,smoothstep(-.25,.2,dot(normalize(mat3(instanceMatrix)*n),view)));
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
}`,Tt=`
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
}`,et={strike:3,origin:3,ink:3,tint:3,radii:3,wave:4,style:4};function tt(e,{geometry:o,...i},t,s,c,l,f=!1){for(let[p,x]of Object.entries(et))o.setAttribute(p,new Le(new Float32Array(s*x),x).setUsage(Be));let h=new Ue({...i,uniforms:{...i.uniforms,intensity:{value:1},lean:{value:+c},quiet:{value:+f}},transparent:!0,blending:Ie,depthWrite:!1,side:Pe,forceSinglePass:!0}),r=new We(o,h,s);r.frustumCulled=!1,r.renderOrder=8,e.add(r);let u=o.attributes,y=new Qe,n=d(),a=[r.instanceMatrix,...Object.keys(et).map(p=>u[p])],g=!1,m=0;return u.radii.setXYZ(0,t.x,t.y,t.z),u.strike.setX(0,t.x),u.wave.setX(0,-1),u.style.setW(0,1),{reset(p){m=r.count=0,h.uniforms.intensity.value=f?.6:p?.72:1,h.uniforms.lean.value=+(c||p)},add(p,x,S,v,w,W,k,b,T,q,A,I){if(m++>=s||!l(p.pos,p.length*(w===1?1.8:1.2)))return;let M=r.count++,Q=p.f.color;r.setMatrixAt(M,y.compose(p.pos,p.rot,n.setScalar(p.length))),u.strike.setXYZ(M,x.x,x.y,x.z),u.origin.setXYZ(M,S.x,S.y,S.z),u.ink.setXYZ(M,Q.r,Q.g,Q.b),u.tint.setXYZ(M,I.r,I.g,I.b),u.radii.setXYZ(M,t.x,t.y,t.z),u.wave.setXYZW(M,v,w,W,k),u.style.setXYZW(M,b,T,q,A)},upload(){if(!g&&!r.count&&(r.count=1),g=!0,r.visible=r.count>0,!!r.count)for(let p of a)p.clearUpdateRanges(),p.addUpdateRange(0,r.count*p.itemSize),p.needsUpdate=!0},dispose(){e.remove(r),o.dispose(),r.dispose(),h.dispose()}}}function it(e,o){let i=Mt(e,o),t=new ae;return t.setAttribute("position",new K(i.centre,3)),t.setAttribute("offset",new K(i.offset,3)),t.setAttribute("edge",new K(i.edge,2)),t.setIndex(new K(i.index,1)),{geometry:t,vertexShader:St,fragmentShader:Tt,uniforms:{paneScale:{value:32*Math.sqrt(o/620)}}}}var qt=`
attribute vec3 strike,origin,ink,tint,radii;
attribute vec4 wave,style;`,At=qt+`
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
}`,Pt=`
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
}`;function nt(e,o,i){let t=new _e(1,o&&!i?84:48,o&&!i?52:28);return t.rotateZ(Math.PI/2).scale(...e.toArray()),t.deleteAttribute("uv"),t.deleteAttribute("normal"),{geometry:t,vertexShader:At,fragmentShader:Pt,uniforms:{grain:{value:o?15:11},fine:{value:+(o&&!i)}}}}var It=`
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
}`,Bt=`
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
}`;function ot(e,o,i){let t=o?i?30:52:18,s=o&&!i?80:48,c=[],l=[],f=[],h=e.x*1.94/t/2;for(let u=0;u<t;u++){let y=e.x*.97*((u+.5)/t*2-1),n=Math.sqrt(1-(y/e.x)**2);for(let a=0;a<=s;a++){let g=a/s*Math.PI*2;for(let m of[-1,1])c.push(y,e.y*n*Math.cos(g),e.z*n*Math.sin(g)),l.push(g,m,u);if(a<s){let m=(u*(s+1)+a)*2;f.push(m,m+1,m+2,m+2,m+1,m+3)}}}let r=new ae;return r.setAttribute("position",new ue(c,3)),r.setAttribute("hoop",new ue(l,3)),r.setIndex(f),{geometry:r,vertexShader:It,fragmentShader:Bt,uniforms:{spacing:{value:h},wire:{value:o?.17:.19}}}}var ke=[0,35,56,89,138],at={bolt:5,cannon:15,plasma:17,lance:27,rail:31,ion:39,driver:66,arc:16,vortex:40,swarm:6,prism:43,shard:52},rt=4.5,lt=25,ct=e=>e+rt+.23*lt,ie=[d(.625,.235,.28),d(.65,.3,.44),d(.63,.255,.38)];function Qt(e,o){if(o>=e.systems?.shield.down)return 0;let i=ke[e.rank],t=e.shieldLog.findLast(s=>s.at<=o);return t?t.left===0&&o<ct(t.at)?0:Math.min(i,t.left+Math.max(0,o-t.at-rt)*i/lt):i}var ne=new P,re=d(),te=d();function dt(e,o,i,t,s,c=!1){let l=e.fieldSize;ne.copy(e.rot).invert(),te.subVectors(o,e.pos).applyQuaternion(ne).divideScalar(e.length).divide(l),re.subVectors(i,o).applyQuaternion(ne).divide(l).normalize();let f=te.dot(re),h=f*f-te.lengthSq()+1;return h<0||te.lengthSq()<1||!re.lengthSq()||c&&f>0?!1:(t.copy(te).addScaledVector(re,-f-Math.sqrt(h)).normalize(),s.copy(t).divide(l).normalize(),t.multiply(l),!0)}function Vt(e){for(let o of[...e.events,...e.impacts??[]].sort((i,t)=>i.end-t.end)){let i=o.target;if(!i.rank||!o.hit||o.blocked||o.end>i.die)continue;let t=o.impact?e.fieldAt(i,o.end):o.field_;if(!t||!t.before)continue;let s=o.kind==="arc"||o.kind==="lance"&&!o.kill?o.t:o.end,c={...i,pos:d(),rot:new P,vel:d()};C(c,s);let l=d(),f=d(),h=s===o.t?o.hit.local.clone().multiplyScalar(i.length).applyQuaternion(c.rot).add(c.pos):o.hit.end;(o.debris||!dt(c,o.hit.source??o.hit.launch,h,l,f))&&(l.copy(h).sub(c.pos).applyQuaternion(ne.copy(c.rot).invert()).divide(i.fieldSize),l.lengthSq()<1e-9&&l.set(0,1,0),f.copy(l.normalize()).divide(i.fieldSize).normalize(),l.multiply(i.fieldSize));let r={at:s,left:t.after,local:l,normal:f,collapse:!!t.broke,deflect:!o.debris&&!t.through,power:t.before,health:t.after,seed:(i.shieldLog.length*.618+i.id*.137)%1};i.shieldLog.push(r),o.shield=r}}function ft(e){for(let i of e.ships)i.shieldLog=[],i.fieldSize=ie[i.f.family];if(e.game){Vt(e);return}let o=i=>i.kind==="arc"||i.kind==="lance"&&!i.kill?i.t:i.end;for(let i of[...e.events,...e.impacts??[]].sort((t,s)=>o(t)-o(s))){let t=i.target,s=i.system==="shield"&&i.end===t.systems.shield.down;if(!t.rank||!i.hit||i.blocked||i.missedField||i.kind==="missile"&&!s||i.end>t.die||!i.impact&&i.t>=i.gun.die)continue;let c=o(i),l=Qt(t,s?c-1e-6:c),f=s||i.kill||i.kind==="gravity"||i.kind==="ram"&&!i.debris||i.breaks||i.kind==="driver"&&l<=at.driver;if(!l)continue;let h={...t,pos:d(),rot:new P,vel:d()};C(h,c);let r=d(),u=d(),y=c===i.t?i.hit.local.clone().multiplyScalar(t.length).applyQuaternion(h.rot).add(h.pos):i.hit.end;if(i.debris)r.copy(y).sub(h.pos).applyQuaternion(ne.copy(h.rot).invert()).divide(t.fieldSize),r.lengthSq()<1e-9&&r.set(0,1,0),u.copy(r.normalize()).divide(t.fieldSize).normalize(),r.multiply(t.fieldSize);else if(!dt(h,i.hit.source??i.hit.launch,y,r,u)){if(!f)continue;u.set(1,0,0),r.set(t.fieldSize.x,0,0)}let n=f?0:Math.max(0,l-(i.drain??at[i.kind])),a={at:c,left:n,local:r,normal:u,collapse:n===0,deflect:!f&&!i.debris,power:l/ke[t.rank],health:n/ke[t.rank],seed:(t.shieldLog.length*.618+t.id*.137)%1};t.shieldLog.push(a),i.shield=a}for(let i of e.ships)i.reboots=i.shieldLog.filter(t=>t.collapse).map(t=>ct(t.at)).filter(t=>t<Math.min(i.die,i.depart,i.systems?.shield.down??1/0,je)-1)}var Ft={bolt:4,cannon:11,plasma:16,lance:13,rail:17,ion:21,flak:9,missile:16,gravity:46,driver:44,arc:19,vortex:40,swarm:8,prism:27,shard:34,ram:62,blast:58},Lt=new Set(["bolt","plasma","lance","ion","arc","vortex","prism"]),di=e=>e.collapse?2.35:1.75,fi=2.1;function hi(e,o,i,t,s=!1){let c=[r=>it(ie[0],r?i?320:620:170),r=>nt(ie[1],r,i),r=>ot(ie[2],r,i)],l=o.map(r=>r.family).sort(),f=l.flatMap(r=>[!1,!0].map(u=>tt(e,c[r](u),ie[r],48,i,t,s))),h=r=>f[l.indexOf(r.f.family)*2+(r.rank>2)];return{reset(r){for(let u of f)u.reset(r)},add(r,u,y,n,a,g,m){let p=Math.min(.62,.075+Ft[u.kind]/r.length);h(r).add(r,n,a,g,+y.collapse,y.share??1,+m,+Lt.has(u.kind),y.health,y.seed,p,u.gun.f.color)},reboot(r,u){h(r).add(r,st,st,u,2,1,0,0,.7,0,.4,r.f.color)},upload(){for(let r of f)r.upload()},dispose(){for(let r of f)r.dispose()}}}var st=d();var z=new Fe,Y=d(),Z=d(),j=d(),N=d(),E=d(),L=d(),J=d(),Wt=d(1,0,0),yt=d(.46,0,0),O=new P;function _t(e){return e.hit&&!e.blocked&&e.gun.die>=e.t&&e.target.die>=e.end&&(!e.from||_t(e.from))}var ki=e=>e.system?1:e.gun.rank>=3?5:e.gun.rank?3:2,wi=.043,Ut=e=>e.kind==="bolt"||e.kind==="cannon"?4:1,bi=e=>e.kind==="bolt"?.115:.077,zi=(e,o)=>o%2&&Ut(e)>1?-e.side:e.side,ht=d(),pt=d();function Mi(e,o,i,t,s,c){s.lerpVectors(o,i,t);let l=Math.sin(t*Math.PI);return s.y+=l*(e.bias*47+18+c*10+7*Math.sin(t*10+c)),s.z+=l*(e.side*(38+c*12)+5*Math.sin(t*17+c*.41)),e.system&&(ht.set(0,1,0).applyQuaternion(e.target.rot),pt.copy(i).addScaledVector(ht,(1-t)*e.target.length*2.7),s.lerp(pt,_(t,.63,1))),s}function B(e,o,i){return Ee(e,o.x,o.y,o.z,i).multiplyScalar(e.length).applyQuaternion(e.rot).add(e.pos)}function X(e,o){let i={...e,vel:d(),pos:d(),rot:new P};return e.rank?C(i,o):He(i,o),i}var mt=new WeakMap;function Et(e,o){let i=mt.get(e);if(i)return i;i=[];let t=96;for(let s=e.start;s<e.end;s+=t){let c=Math.min(s+t,e.end),l=new Ve().setFromArray(o.array.subarray(s*3,c*3)).expandByScalar(1e-7);i.push({start:s,end:c,box:l})}return mt.set(e,i),i}function G(e,o,i,t,s,c,l){let f=e.model.geo.attributes.position;z.origin.subVectors(o,e.pos).applyQuaternion(O.copy(e.rot).invert()).divideScalar(e.length),l&&z.origin.set(l.x,.63,l.z);for(let h of[i,i*.46,-.17]){E.set(h,e.f.family?-.003:.001,t*.019),l&&E.set(l.x,-.15,l.z),z.direction.subVectors(E,z.origin).normalize();let r=1/0;for(let u of e.model.solids)if(z.intersectsBox(u.box)){for(let y of Et(u,f))if(z.intersectsBox(y.box))for(let n=y.start;n<y.end;n+=3){if(Y.fromBufferAttribute(f,n),Z.fromBufferAttribute(f,n+1),j.fromBufferAttribute(f,n+2),!z.intersectTriangle(Y,Z,j,!1,N)||D(e,N,c))continue;let a=N.distanceToSquared(z.origin);a<r&&(r=a,s.local.copy(N),me.getNormal(Y,Z,j,s.normal),s.normal.dot(z.direction)>0&&s.normal.negate())}}if(isFinite(r))return}s.local.copy(E),s.normal.copy(z.direction).negate()}function Si(e,o,i){let t=e.model.geo.attributes.position;z.origin.subVectors(o,e.pos).applyQuaternion(O.copy(e.rot).invert()).divideScalar(e.length),E.subVectors(i,e.pos).applyQuaternion(O).divideScalar(e.length);let s=z.origin.distanceTo(E);if(s<1e-6)return!1;z.direction.subVectors(E,z.origin).divideScalar(s);for(let c of e.model.solids)if(z.intersectsBox(c.box)){for(let l=c.start;l<c.end;l+=3)if(Y.fromBufferAttribute(t,l),Z.fromBufferAttribute(t,l+1),j.fromBufferAttribute(t,l+2),z.intersectTriangle(Y,Z,j,!1,N)&&N.distanceTo(z.origin)<s)return!0}return!1}var we=new me,le=d();function Dt(e,o,i,t){let s=e.model.geo.attributes.position;z.origin.subVectors(o,e.pos).applyQuaternion(O.copy(e.rot).invert()).divideScalar(e.length);let c=1/0;for(let l of[...e.model.solids].sort((f,h)=>f.box.distanceToPoint(z.origin)-h.box.distanceToPoint(z.origin))){if(l.box.distanceToPoint(z.origin)**2>=c)break;for(let f=l.start;f<l.end;f+=3){we.setFromAttributeAndIndices(s,f,f+1,f+2),we.closestPointToPoint(z.origin,le);let h=le.distanceToSquared(z.origin);h>=c||D(e,le,t)||(c=h,i.local.copy(le),we.getNormal(i.normal))}}isFinite(c)||G(e,o,0,0,i,t)}var Ct=d(0,1,0),Nt=d(1,0,0),Xt=d(0,0,1),Yt=new P,Zt=new P,jt=new P,U=d(),ut=d(),be=d(),gt=d(),vt=new P;function ce(e,o){let i=e.y<0?-1:1;return{yaw:Math.atan2(-i*o.z,o.x),pitch:Math.atan2(i*o.y,Math.hypot(o.x,o.z))}}function kt(e,o,i,t,s,c){s.copy(e.rot),o.y<0&&s.multiply(Yt.setFromAxisAngle(Nt,Math.PI)),s.multiply(Zt.setFromAxisAngle(Ct,i)),c.copy(s).multiply(jt.setFromAxisAngle(Xt,t))}function xt(e,o,i){let t=e.pivots[o],{yaw:s,pitch:c}=ce(t,i);if(Math.abs(s)>2.24||c<-.17||c>1.31)return!1;ut.set(-i.z,0,i.x).normalize();let l=e.geo.attributes.position;z.direction.copy(i).normalize();for(let f of[-.01,0,.01]){z.origin.copy(t).addScaledVector(ut,f);for(let h=0;h<e.pivots.length;h++){let r=e.pivots[h],u=e.barrels?.[h]??e.barrel;if(h!==o&&z.distanceSqToPoint(r)<(u+.019)**2)return!1}for(let h of e.solids)if(z.intersectsBox(h.box)){for(let r=h.start;r<h.end;r+=3)if(Y.fromBufferAttribute(l,r),Z.fromBufferAttribute(l,r+1),j.fromBufferAttribute(l,r+2),z.intersectTriangle(Y,Z,j,!1,N))return!1}}return!0}function Gt(e){let o=X(e.target,e.end),i=d(),t=d(),s;if(e.from){if(ze(e.from),!e.from.hit){e.blocked=!0;return}s=e.from.hit.end.clone()}else{let f=X(e.gun,e.t),h=Ye(e,d());if(!e.game&&D(f,h,e.end)){e.blocked=!0;return}s=B(f,h,h)}let c=e.kind==="shard"?B(o,ge(e,0,d()),d()):s;G(o,c,e.at,e.bias,{local:i,normal:t},e.end);let l;if(e.kind==="prism"){l=[];for(let f=0;f<6;f++){let h=d();G(o,c,R(e.at+(f-2.5)*.115,-.4,.4),e.bias+(f%2?.8:-.8),{local:h,normal:d()},e.end),l.push(h)}}if(e.kind==="shard"){l=[];for(let f=1;f<Xe;f++){let h=ge(e,f,d()),r=d();G(o,B(o,h,d()),R(h.x,-.42,.42),e.bias,{local:r,normal:d()},e.end),l.push(r)}}e.hit={local:i,normal:t,localB:i.clone(),normalB:t.clone(),end:B(o,i,d()),launch:s,mount:-1,twin:d(),...l&&{[e.kind==="shard"?"needles":"spots"]:l,source:c}}}function ze(e){if(e.hit||e.blocked)return;if(!e.game&&e.gun.systems&&(e.kind==="lance"?e.end:e.t)>=e.gun.systems.guns.down){e.blocked=!0;return}if($.has(e.kind)){Gt(e);return}for(let n of e.overlap||[])ze(n);let o=X(e.gun,e.t),i=X(e.target,e.end),t=d(),s=d(),c=d(),l=d(),f=e.kind==="missile"||e.kind==="gravity",h=-1;e.gun.rank?L.copy(o.pos):B(o,yt,L),e.miss?(t.set(0,0,0),s.set(0,1,0)):e.kind==="flak"||e.intercept?(t.set(0,e.intercept?0:.35,0),s.set(0,1,0)):G(i,L,e.at,e.bias,{local:t,normal:s},e.end,e.deck),e.kind==="lance"?G(i,L,R(e.at+e.side*.154,-.33,.33),e.bias,{local:l,normal:c},e.end):(l.copy(t),c.copy(s));let r=e.interceptPos?.clone()||e.field?.clone()||B(i,l,d());e.miss&&!e.interceptPos&&r.sub(e.miss);let u;if(f){let n=o.model?.ramp;u=o.rank?B(o,n?d(n[0]+.015,n[1]+.006,e.side*(n[2]+.014)):d(.16,.045,e.side*Ce[o.f.family].ramp),d()):B(o,d(.22,-.07,e.side*.24),d())}else if(o.rank){let n=o.model;vt.copy(o.rot).invert(),be.subVectors(r,o.pos).applyQuaternion(vt).divideScalar(o.length);let a=[];for(let[m,p]of n.pivots.entries()){if(D(o,p,e.t)||o.breach?.guns?.[m]&&e.end>o.breach.time-1.6||e.overlap.some(W=>W.hit?.mount===m))continue;U.subVectors(be,p).normalize();let{yaw:x,pitch:S}=ce(p,U),w=(n.turrets?.[m]===e.kind?6:0)+(e.mount===m%3?4:0)+S-Math.abs(x)*.24+p.z*U.z;a.push({i:m,priority:w})}a.sort((m,p)=>p.priority-m.priority);for(let{i:m}of a){let p=n.pivots[m];if(U.subVectors(be,p).normalize(),!!xt(n,m,U)){if(e.kind==="lance"){let x=!1;for(let S of[0,.5,1]){let v=e.t+(e.end-e.t)*S,w=X(e.gun,v),W=X(e.target,v);if(B(W,J.lerpVectors(t,l,S),gt),B(w,p,L),U.subVectors(gt,L).applyQuaternion(O.copy(w.rot).invert()).normalize(),!xt(n,m,U)){x=!0;break}}if(x)continue}h=m;break}}if(h<0&&e.source&&(h=a[0]?.i??e.overlap.find(m=>m.hit?.mount>=0)?.hit.mount??-1),h<0){e.blocked=!0;return}B(o,n.pivots[h],L);let g=n.barrels?.[h]??n.barrel;u=L.clone().addScaledVector(J.subVectors(r,L).normalize(),o.length*g)}else u=L.clone();let y=d();if(h>=0){let n=o.model.pivots[h],a=ce(n,J.subVectors(r,L).applyQuaternion(O.copy(o.rot).invert()));kt(o,n,a.yaw,a.pitch,wt,de),y.set(0,0,.0097*o.length).applyQuaternion(de)}e.hit={local:t,normal:s,localB:l,normalB:c,end:r,launch:u,mount:h,twin:y}}function Ot(e){let o=new Map;for(let t of e.events){if(!t.gun.rank||$.has(t.kind))continue;let s=(o.get(t.gun)||[]).filter(c=>c.end+(e.game?1.5:3.1)>=t.t);t.overlap=s,o.set(t.gun,[...s,t])}for(let t of e.events)ze(t);e.impacts??=[];let i=e.impacts.some(t=>!t.hit);for(let t of e.impacts){if(t.hit)continue;let s=X(t.target,t.end),c=d(),l=d();t.contact?Dt(s,t.contact,{local:c,normal:l},t.end):G(s,t.source,t.at,0,{local:c,normal:l},t.end),t.hit={local:c,normal:l,localB:c.clone(),normalB:l.clone(),end:B(s,c,d()),launch:t.source,source:t.source,mount:-1,twin:d()}}i&&(e.impacts=e.impacts.filter(t=>{if(!t.scrape)return!0;let s=e.impacts.find(c=>c!==t&&c.contact===t.contact);return s?t.hit.end.distanceTo(s.hit.end)<6:t.hit.end.distanceTo(t.contact)<8})),ft(e),e.reserved=!0;for(let t of e.kills)t.breakup?.bent&&Ht(e,t)}function Ht(e,o){for(let s of e.ships)xe(s,o.die);Rt(e,o.die);let i=d(),t=o.rot.clone().invert();o.breakup.bent.aims=o.model.pivots.map((s,c)=>{let l=new P,f=new P;return bt(o,c,o.die,i,l,f),{tube:l.premultiply(t),race:f.premultiply(t)}})}function Rt(e,o){if(!e.reserved){Ot(e);for(let i of e.ships)xe(i,o)}for(let i of e.ships)i.ion=0,i.orders.length=0,i.strikes.length=0,(i.wounds??=[]).length=0;for(let i=Ke(e.events,o-24);i<e.events.length;i++){let t=e.events[i];if(t.t>o+1.6)break;t.end+18<o||t.gun.die<t.t||t.target.die<t.end||t.blocked||(t.gun.rank&&t.hit.mount>=0&&t.t-1.6<=o&&o<=t.end+1.48&&t.gun.orders.push(t),!(t.shield?.deflect||t.miss)&&((t.kind==="ion"||t.kind==="arc"||t.kind==="vortex")&&o>=t.end&&o<t.end+3.1&&(t.target.ion=(o-t.end)*.77+.001),!t.field&&t.target.rank&&o>=t.end&&!D(t.target,t.hit.localB,o)&&(o<t.end+7.5&&t.target.strikes.push(t),t.kind!=="ion"&&t.kind!=="bolt"&&t.kind!=="arc"&&(t.heat=Math.exp(-(o-t.end)*.137)*(1-_(o-t.end,14,18)),t.target.wounds.unshift(t)))))}for(let i of e.impacts){let t=o-i.end;t<0||t>18||i.target.die<=o||i.shield?.deflect||i.kind==="blast"&&i.power<.3||D(i.target,i.hit.localB,o)||(i.heat=Math.exp(-t*.137)*(1-_(t,14,18))*(i.kind==="ram"?1.5:i.power),i.target.wounds.unshift(i))}}function Jt(e,o,i){if(e.kind!=="lance")return i.copy(e.hit.end);let t=_(o,e.t,e.end);return B(e.target,J.lerpVectors(e.hit.local,e.hit.localB,t),i)}var wt=new P,de=new P;function bt(e,o,i,t,s,c=wt){let l=e.model.pivots[o];B(e,l,t);let f=e.orders.find(n=>n.hit.mount===o),h=-Math.sign(l.z*l.y)*.48,r=h,u=.105,y=e.breach?.guns?.[o];if(f){Jt(f,i,E),U.subVectors(E,t).applyQuaternion(O.copy(e.rot).invert()).normalize();let n=ce(l,U),a=_(i,f.t-1.57,f.t-.08)*(1-_(i,f.end+.09,f.end+1.47));r+=(R(n.yaw,-2.24,2.24)-h)*a,u+=(R(n.pitch,-.17,1.31)-u)*a}if(y){let n=_(i,e.breach.time-1.6,e.breach.time);r+=(y.yaw-r)*n,u+=(y.pitch-u)*n}if(e.systems&&i>=e.systems.guns.down){let n=_(i-e.systems.guns.down,0,1.72);u+=(-.16-u)*n}if(kt(e,l,r,u,c,s),f&&i>f.t&&f.kind!=="lance"){let n=i-f.t,a=.014*e.length*Math.min(1,n*38)*Math.exp(-n*6.2);t.addScaledVector(J.copy(Wt).applyQuaternion(s),-a)}}function Ti(e,o,i,t=0){let s=e.gun;if(!s.rank)return B(s,yt,i);bt(s,e.hit.mount,o,i,de);let c=s.model.barrels?.[e.hit.mount]??s.model.barrel;return i.add(J.set(c,0,.0097*t).applyQuaternion(de).multiplyScalar(s.length))}var qi=(e,o,i=0)=>e.shield?.deflect?B(e.target,e.shield.local,o):i>e.end&&i<e.target.die?B(e.target,e.hit.local,o):o.copy(e.hit.end);var fe=7.5,Kt=150,Me=[1.9,40,68,112,172],$t={front:[4,34,-28,16],back:[38,-34,46],flag:[-30]},ei=[.45,2.3],ti=[.5,2.7];function Ci(e,o="5-"+Math.random().toString(16).slice(2,10)){let i=ve(o),t={seed:o,game:!0,name:"",winner:e.winner,tempo:"melee",firstShot:fe,finale:fe+e.t,ships:[],fighters:[],kills:[],raids:[],highlights:[],collisions:[],wells:[],breachedRanks:new Set,shards:Ge(o)};t.sky=e.fleets[1].sky,t.boss=!!e.fleets[1].boss,t.departBase=t.finale+99,t.end=t.finale+16,t.fleets=e.fleets.map((n,a)=>({side:a,sign:1-a*2,name:n.name,light:n.light,family:n.family,sweep:i.range(.8,1.2),arm:i.range(.88,1.08),fin:i.range(.9,1.25),plan:"game",arrival:"echelon",blackout:1/0,ships:[],wings:[],squadrons:[],heavy:[]}));let s=0,c=n=>n+fe;for(let n of e.units){let a=t.fleets[n.side],g=a.sign;if(n.wing)continue;let m=$t[n.row][n.index]??0,p=n.z+i.range(-9,9),x=Me[n.rank]*(n.row==="flag"?e.fleets[n.side].big??1:i.range(.97,1.03)),S=n.row==="flag"?Math.max(0,x-Me[4])/2:0,v=n.ship={id:s++,f:a,rank:n.rank,origin:d((n.x-S+i.range(-16,16))*g,m+i.range(-8,8),p*g),length:x,die:n.die<1/0?c(n.die):1/0,depart:1/0,phase:i()*ee,yaw:i.range(.04,.16),pos:d(),rot:new P,vel:d(),spin:i.range(.6,1.4),medic:n.kind==="medic",strain:0,refit:Ae(n.level),dent:Math.floor(i()*16),link:{down:1/0},lane:new Float32Array(534),unit:n};v.maneuver={wing:0,flank:1,approach:e.approach??Kt,start:i.range(5,13),turn:i.range(0,3),retreat:1/0,dodges:[]},v.arrive=ei[n.side]+(n.row==="flag"?0:i.range(...ti)),a.ships.push(v),t.ships.push(v),v.die<1/0&&t.kills.push(v)}for(let n of t.fleets)n.ships.sort((a,g)=>g.rank-a.rank);for(let n of e.units){if(!n.wing)continue;let a=t.fleets[n.side],g=n.kind==="bombers",m=n.squad={f:a,index:a.squadrons.length,phase:i()*ee,speed:i.range(.13,.19),high:i.range(20,46),range:i.range(70,130),y:i.range(-20,30),z:i.range(-60,60),bank:i()*ee,x:i.range(-60,40),cross:i.range(25,60),members:[],home:n.in.find(p=>p.kind==="hangar")?.from.ship??a.ships[0],base:a.ships[0],hangar:n.in.some(p=>p.kind==="hangar"),side:n.index%2?1:-1,launch:fe-1.1+n.index*.5,mission:"strike",target:t.fleets[1-n.side].ships[0]};for(let p=0;p<Se[n.kind].craft;p++){let x={id:s++,f:a,row:m,k:p,unit:n,wing:(p%2?1:-1)*Math.ceil(p/2),rank:0,pos:d(),rot:new P,vel:d(),phase:i()*ee,length:Me[0]*i.range(.95,1.15)*(g?1.38:1),bomber:g,arrive:m.launch+p*.15,die:1/0,depart:1/0};m.members.push(x),a.wings.push(x),t.fighters.push(x)}m.left=[...m.members],a.squadrons.push(m)}for(let n of t.fleets)for(let a of n.squadrons){let g=t.fleets[1-n.side],m=g.squadrons[a.index%Math.max(1,g.squadrons.length)];!a.members[0].bomber&&m?(a.mission="hunt",a.prey=m):a.members[0].bomber||(a.target=i.pick(g.ships))}let l=[],f=new Map,h=new Map,r=t.flares=[],u=(n,a=0)=>n.squad.left[a%Math.max(1,n.squad.left.length)]??n.squad.members.at(-1);for(let n of[...e.events].sort((a,g)=>a.end-g.end)){if(!n.to.wing||n.late)continue;let a=n.to.squad.left,g=c(n.end);if(n.downs&&a.length){n.victim=a.shift(),n.victim.die=g;for(let m=1;m<n.downs&&a.length;m++)a.shift().die=g+m*.11}}for(let n of e.events){if(n.late)continue;let a=(h.get(n.u)??0)+1;h.set(n.u,a);let g=c(n.t),m=c(n.end),p=(w,W,k)=>w.squad.members.filter(b=>b.arrive<W&&b.die>=k),x=n.u.wing?p(n.u,g,g+.01)[a%2]??p(n.u,g,g+.01)[0]:n.u.ship,S=n.to.wing?n.victim??i.pick(p(n.to,g,m+.01).concat(n.to.squad.members.filter(w=>w.die>=m)).slice(0,6)):n.to.ship;if(!x||!S||x.die<g||S.die<m)continue;let v={game:!0,t:g,end:m,gun:x,target:S,kind:n.kind,side:i()<.5?-1:1,at:i.range(-.36,.36),bias:i.range(-1,1),seed:Math.floor(i()*997),source:n};if((n.miss||n.decoy)&&(v.miss=d(0,(i()<.5?-1:1)*(5+S.length*.14),(i()<.5?-1:1)*(9+S.length*.2))),S.rank||(v.intercept=!0),n.decoy&&r.push(v),n.kill&&S.rank&&(v.kill=!0),n.field&&(v.field_={...n.field,through:!!n.dealt}),n.kind==="arc"){v.until=c(n.until),v.hop=n.hop;let w=n.from;for(;w&&!f.has(w);)w=w.from;w?v.from=f.get(w):v.hop=0}if(n.kind==="swarm"&&(v.pack=n.pack,v.lead=n.lead&&f.get(n.lead)||null,v.lead?(v.seed=v.lead.seed+n.pack*31,v.side=n.pack%2?-v.lead.side:v.lead.side):v.pack=0),f.set(n,v),l.push(v),S.rank&&x.rank>=3&&["cannon","plasma","ion"].includes(n.kind)&&n.u.arms[0].every===n.arm?.every&&(v.mount=0,v.broadside=!0,!n.u.cloaks?.some(w=>w.until<=n.t&&w.until>n.t-.31)))for(let w=1;w<x.rank-1;w++)l.push({...v,source:null,kill:!1,mount:w,t:g-w*.15,end:m-w*.15,at:Math.max(-.4,Math.min(.4,v.at+w*.09)),field_:v.field_&&{before:v.field_.before,after:v.field_.before,broke:!1,through:!1}})}for(let n of l){if(n.kind!=="gravity")continue;let a=n.target,g=a.die<1/0&&a.die>n.end+9,m=g?d(i.range(.17,.23),0,0):d(i.range(-.02,.2),i.range(0,.03),(i()<.5?1:-1)*i.range(.1,.13)),p=g?.21:.19;C(a,n.end),a.die>n.end+1.2&&!a.breach&&(a.breach=Ne(a,n.end,!0,{split:g,center:m,radius:p}));let x=Je(a,m.x,m.y,m.z),S=Math.min(140,p*a.length*.66/.164);Object.assign(n,{field:x,outcome:g?"split":"graze"}),t.breachedRanks.add(a.f.side+":"+a.rank),t.gravityTarget=a,t.wells.push({t:n.end,p:x,radius:S,source:a,weapon:!0,outcome:n.outcome,victims:[a],miss:a.breach?.time!==n.end})}t.kills.sort((n,a)=>n.die-a.die),Re(t),Ze(t,ve(o+"/aftermath")),Oe(t),t.wells.sort((n,a)=>n.t-a.t),t.events=l.sort((n,a)=>n.t-a.t),t.heavy=t.events.filter(n=>$.has(n.kind)&&!n.hop&&!n.pack);let y=new Map;for(let n of e.marks)n.u.ship&&(y.has(n.u.ship)||y.set(n.u.ship,[]),y.get(n.u.ship).push(n));t.fieldAt=(n,a)=>{let g=y.get(n)?.findLast(x=>c(x.t)<=a),m=n.unit,p=m.shieldMax?(g?g.shield:m.shieldMax)/m.shieldMax:0;return p?{before:p,after:p,broke:!1}:null};for(let n of t.ships){let a=n.unit,g=e.events.filter(p=>p.kind==="gravity"&&p.to===a&&p.dealt),m=(y.get(n)??[]).map(p=>({t:c(p.t),hp:p.hp,pull:g.find(x=>x.end===p.t&&p.dmg)?.dealt})).filter(p=>p.t<n.die-.01);if(e.shown===a){let p=((qe[a.kind]??0)+(a.spec?.id??0)%pe*5)%16,x=a.hurt?$e({rank:a.rank,family:n.f.family,grade:Te(a.hurt),nr:(a.spec?.id??0)%pe,dent:p}):null;n.dent=p,n.rend=x,n.strain=x?.strain??0;continue}n.strains=De(m,a.hp0,a.max,Math.min(n.die,t.end))}for(let n of t.ships)n.reboots=(y.get(n)??[]).filter(a=>a.up).map(a=>c(a.t)).filter(a=>a<n.die-.5);for(let n of t.ships)n.unit.cloaks&&(n.veils=n.unit.cloaks.map(a=>({from:a.from?c(a.from):n.arrive+.6,until:Math.min(c(Math.min(a.until,e.t)),n.die)})));for(let n of t.fighters)n.unit.cloaks&&(n.veils=n.unit.cloaks.map(a=>({from:a.from?c(a.from):n.arrive+1.2,until:Math.min(c(Math.min(a.until,e.t)),n.die)})).filter(a=>a.from<a.until));return t.welds=e.welds.map(n=>({from:n.from.ship,to:n.to.ship,t:c(n.t),until:c(n.until)})),t.marks=e.marks.map(n=>({...n,t:c(n.t)})),t}function Ni(e){let o=null;for(let i of e.kills){if(i.rank<3||!i.breakup)continue;let t=i.die+Math.min(...i.breakup.parts.map(s=>s.start))+.3;(!o||t<o.t)&&(o={t,u:i})}return o}export{dt as a,di as b,fi as c,hi as d,_t as e,ki as f,wi as g,Ut as h,bi as i,zi as j,Mi as k,B as l,Si as m,kt as n,Rt as o,Jt as p,bt as q,Ti as r,qi as s,fe as t,Me as u,Ci as v,Ni as w};
