import{w as it}from"./chunk-CUWTCUQ5.js";import{Ba as Qe,ba as Pe,qa as ue,ra as Ie,sa as Be}from"./chunk-G7GA4V75.js";import{$ as Ce,Ab as tt,B as We,Ca as Ze,Ea as N,H as ge,I as _e,J as K,Ja as $,K as ve,M as ae,Ma as je,N as De,Oa as Ge,R as Ue,S as Ee,b as Ve,ba as Ne,bb as xe,d as Fe,db as He,eb as d,fb as E,ha as Xe,hb as F,ib as ee,ja as Oe,kb as ye,lb as Re,ma as se,na as Ye,pb as Je,s as Le,tb as C,ub as ke,v as P,vb as Ke,wb as $e,yb as et,zb as we}from"./chunk-A7XSFFXW.js";var qt=Math.PI*(3-Math.sqrt(5)),be=new Map;function At(e,o=620){let i=[...e.toArray(),o].join();if(be.has(i))return be.get(i);let{x:t,y:s,z:c}=e,l=[],h=d(),p=d(),r=d(),u=d(),y=620/o,n=.1*Math.sqrt(y),a=[0];for(let w=1;w<=256;w++){let b=(w-.5)/256*Math.PI,T=Math.sin(b);a.push(a[w-1]+T*Math.hypot(t*T,(s+c)/2*Math.cos(b)))}for(let w=0,b=1;w<o;w++){let T=(w+.5)/o*a[256];for(;a[b]<T;)b++;let q=(b-1+(T-a[b-1])/(a[b]-a[b-1]))/256*Math.PI,A=w*qt;l.push(d(Math.cos(q),Math.sin(q)*Math.cos(A),Math.sin(q)*Math.sin(A)).multiply(e))}let g=()=>l.map((w,b)=>{let T=[];for(let q=Math.max(0,b-90);q<Math.min(o,b+91);q++){let A=l[q],I=(w.x-A.x)**2+(w.y-A.y)**2+(w.z-A.z)**2;q!==b&&I<.027*y&&T.push([I,q])}return T.sort((q,A)=>q[0]-A[0]).slice(0,13).map(q=>q[1])});function m(w,b){h.copy(l[w]).divide(e).divide(e).normalize(),p.set(0,1,0),Math.abs(h.y)>.8&&p.set(0,0,1),p.cross(h).normalize(),r.crossVectors(h,p);let T=[[-n,-n],[n,-n],[n,n],[-n,n]];for(let q of b){u.subVectors(l[q],l[w]);let A=u.dot(p),I=u.dot(r),M=(A*A+I*I)/2,B=[];for(let V=0;V<T.length;V++){let L=T[V],oe=T[(V+1)%T.length],R=M-L[0]*A-L[1]*I,me=M-oe[0]*A-oe[1]*I;R>=0&&B.push(L),R*me<0&&B.push([L[0]+(oe[0]-L[0])*R/(R-me),L[1]+(oe[1]-L[1])*R/(R-me)])}T=B}return T}let f;for(let w=0;w<12;w++){w%4===0&&(f=g());for(let b=0;b<o;b++){let T=m(b,f[b]),q=0,A=0,I=0;for(let M=0;M<T.length;M++){let B=T[M],V=T[(M+1)%T.length],L=B[0]*V[1]-V[0]*B[1];q+=L,A+=(B[0]+V[0])*L,I+=(B[1]+V[1])*L}l[b].addScaledVector(p,A/(3*q)).addScaledVector(r,I/(3*q)).divide(e).normalize().multiply(e)}}f=g();let x=[],S=[],v=[],k=[];for(let w=0;w<o;w++){let b=m(w,f[w]),T=Math.sin(w*127.1)*43758.5453%1,q=Math.abs(T),A=v.length/2,I=(M,B,V)=>{x.push(l[w].x,l[w].y,l[w].z),S.push(p.x*M+r.x*B,p.y*M+r.y*B,p.z*M+r.z*B),v.push(V,q)};I(0,0,0);for(let M=0;M<b.length;M++)I(...b[M],1),k.push(A,A+1+M,A+1+(M+1)%b.length)}let _={centre:new Float32Array(x),offset:new Float32Array(S),edge:new Float32Array(v),index:new Uint16Array(k)};return be.set(i,_),_}var Pt=`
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
}`,It=`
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
}`,nt={strike:3,origin:3,ink:3,tint:3,radii:3,wave:4,style:4};function ot(e,{geometry:o,...i},t,s,c,l,h=!1){for(let[f,x]of Object.entries(nt))o.setAttribute(f,new Ue(new Float32Array(s*x),x).setUsage(Le));let p=new Ne({...i,uniforms:{...i.uniforms,intensity:{value:1},lean:{value:+c},quiet:{value:+h}},transparent:!0,blending:Fe,depthWrite:!1,side:Ve,forceSinglePass:!0}),r=new Ee(o,p,s);r.frustumCulled=!1,r.renderOrder=8,e.add(r);let u=o.attributes,y=new We,n=d(),a=[r.instanceMatrix,...Object.keys(nt).map(f=>u[f])],g=!1,m=0;return u.radii.setXYZ(0,t.x,t.y,t.z),u.strike.setX(0,t.x),u.wave.setX(0,-1),u.style.setW(0,1),{reset(f){m=r.count=0,p.uniforms.intensity.value=h?.6:f?.72:1,p.uniforms.lean.value=+(c||f)},add(f,x,S,v,k,_,w,b,T,q,A,I){if(m++>=s||!l(f.pos,f.length*(k===1?1.8:1.2)))return;let M=r.count++,B=f.f.color,V=(f.fieldSize?.z??t.z)/t.z;r.setMatrixAt(M,y.compose(f.pos,f.rot,n.set(f.length,f.length,f.length*V))),u.strike.setXYZ(M,x.x,x.y,x.z/V),u.origin.setXYZ(M,S.x,S.y,S.z/V),u.ink.setXYZ(M,B.r,B.g,B.b),u.tint.setXYZ(M,I.r,I.g,I.b),u.radii.setXYZ(M,t.x,t.y,t.z),u.wave.setXYZW(M,v,k,_,w),u.style.setXYZW(M,b,T,q,A)},upload(){if(!g&&!r.count&&(r.count=1),g=!0,r.visible=r.count>0,!!r.count)for(let f of a)f.clearUpdateRanges(),f.addUpdateRange(0,r.count*f.itemSize),f.needsUpdate=!0},dispose(){e.remove(r),o.dispose(),r.dispose(),p.dispose()}}}function at(e,o){let i=At(e,o),t=new ae;return t.setAttribute("position",new K(i.centre,3)),t.setAttribute("offset",new K(i.offset,3)),t.setAttribute("edge",new K(i.edge,2)),t.setIndex(new K(i.index,1)),{geometry:t,vertexShader:Pt,fragmentShader:It,uniforms:{paneScale:{value:32*Math.sqrt(o/620)}}}}var Bt=`
attribute vec3 strike,origin,ink,tint,radii;
attribute vec4 wave,style;`,Qt=Bt+`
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
}`,Vt=`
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
}`;function st(e,o,i){let t=new Ce(1,o&&!i?84:48,o&&!i?52:28);return t.rotateZ(Math.PI/2).scale(...e.toArray()),t.deleteAttribute("uv"),t.deleteAttribute("normal"),{geometry:t,vertexShader:Qt,fragmentShader:Vt,uniforms:{grain:{value:o?15:11},fine:{value:+(o&&!i)}}}}var Ft=`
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
}`,Lt=`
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
}`;function rt(e,o,i){let t=o?i?30:52:18,s=o&&!i?80:48,c=[],l=[],h=[],p=e.x*1.94/t/2;for(let u=0;u<t;u++){let y=e.x*.97*((u+.5)/t*2-1),n=Math.sqrt(1-(y/e.x)**2);for(let a=0;a<=s;a++){let g=a/s*Math.PI*2;for(let m of[-1,1])c.push(y,e.y*n*Math.cos(g),e.z*n*Math.sin(g)),l.push(g,m,u);if(a<s){let m=(u*(s+1)+a)*2;h.push(m,m+1,m+2,m+2,m+1,m+3)}}}let r=new ae;return r.setAttribute("position",new ve(c,3)),r.setAttribute("hoop",new ve(l,3)),r.setIndex(h),{geometry:r,vertexShader:Ft,fragmentShader:Lt,uniforms:{spacing:{value:p},wire:{value:o?.17:.19}}}}var ze=[0,35,56,89,138],lt={bolt:5,cannon:15,plasma:17,lance:27,rail:31,ion:39,driver:66,arc:16,vortex:40,swarm:6,prism:43,shard:52},dt=4.5,ft=25,ht=e=>e+dt+.23*ft,ie=[d(.625,.235,.28),d(.65,.3,.44),d(.63,.255,.38)],Wt=d(.625,.235,.395);function _t(e,o){if(o>=e.systems?.shield.down)return 0;let i=ze[e.rank],t=e.shieldLog.findLast(s=>s.at<=o);return t?t.left===0&&o<ht(t.at)?0:Math.min(i,t.left+Math.max(0,o-t.at-dt)*i/ft):i}var ne=new P,le=d(),te=d();function pt(e,o,i,t,s,c=!1){let l=e.fieldSize;ne.copy(e.rot).invert(),te.subVectors(o,e.pos).applyQuaternion(ne).divideScalar(e.length).divide(l),le.subVectors(i,o).applyQuaternion(ne).divide(l).normalize();let h=te.dot(le),p=h*h-te.lengthSq()+1;return p<0||te.lengthSq()<1||!le.lengthSq()||c&&h>0?!1:(t.copy(te).addScaledVector(le,-h-Math.sqrt(p)).normalize(),s.copy(t).divide(l).normalize(),t.multiply(l),!0)}function Dt(e){for(let o of[...e.events,...e.impacts??[]].sort((i,t)=>i.end-t.end)){let i=o.target;if(!i.rank||!o.hit||o.blocked||o.end>i.die)continue;let t=o.impact?e.fieldAt(i,o.end):o.field_;if(!t||!t.before)continue;let s=o.kind==="arc"||o.kind==="lance"&&!o.kill?o.t:o.end,c={...i,pos:d(),rot:new P,vel:d()};C(c,s);let l=d(),h=d(),p=s===o.t?o.hit.local.clone().multiplyScalar(i.length).applyQuaternion(c.rot).add(c.pos):o.hit.end;(o.debris||!pt(c,o.hit.source??o.hit.launch,p,l,h))&&(l.copy(p).sub(c.pos).applyQuaternion(ne.copy(c.rot).invert()).divide(i.fieldSize),l.lengthSq()<1e-9&&l.set(0,1,0),h.copy(l.normalize()).divide(i.fieldSize).normalize(),l.multiply(i.fieldSize));let r={at:s,left:t.after,local:l,normal:h,collapse:!!t.broke,deflect:!o.debris&&!t.through,power:t.before,health:t.after,seed:(i.shieldLog.length*.618+i.id*.137)%1};i.shieldLog.push(r),o.shield=r}}function mt(e){for(let i of e.ships)i.shieldLog=[],i.fieldSize=se(i)?Wt:ie[i.f.family];if(e.game){Dt(e);return}let o=i=>i.kind==="arc"||i.kind==="lance"&&!i.kill?i.t:i.end;for(let i of[...e.events,...e.impacts??[]].sort((t,s)=>o(t)-o(s))){let t=i.target,s=i.system==="shield"&&i.end===t.systems.shield.down;if(!t.rank||!i.hit||i.blocked||i.missedField||i.kind==="missile"&&!s||i.end>t.die||!i.impact&&i.t>=i.gun.die)continue;let c=o(i),l=_t(t,s?c-1e-6:c),h=s||i.kill||i.kind==="gravity"||i.kind==="ram"&&!i.debris||i.breaks||i.kind==="driver"&&l<=lt.driver;if(!l)continue;let p={...t,pos:d(),rot:new P,vel:d()};C(p,c);let r=d(),u=d(),y=c===i.t?i.hit.local.clone().multiplyScalar(t.length).applyQuaternion(p.rot).add(p.pos):i.hit.end;if(i.debris)r.copy(y).sub(p.pos).applyQuaternion(ne.copy(p.rot).invert()).divide(t.fieldSize),r.lengthSq()<1e-9&&r.set(0,1,0),u.copy(r.normalize()).divide(t.fieldSize).normalize(),r.multiply(t.fieldSize);else if(!pt(p,i.hit.source??i.hit.launch,y,r,u)){if(!h)continue;u.set(1,0,0),r.set(t.fieldSize.x,0,0)}let n=h?0:Math.max(0,l-(i.drain??lt[i.kind])),a={at:c,left:n,local:r,normal:u,collapse:n===0,deflect:!h&&!i.debris,power:l/ze[t.rank],health:n/ze[t.rank],seed:(t.shieldLog.length*.618+t.id*.137)%1};t.shieldLog.push(a),i.shield=a}for(let i of e.ships)i.reboots=i.shieldLog.filter(t=>t.collapse).map(t=>ht(t.at)).filter(t=>t<Math.min(i.die,i.depart,i.systems?.shield.down??1/0,Re)-1)}var Ut={bolt:4,cannon:11,plasma:16,lance:13,rail:17,ion:21,flak:9,missile:16,gravity:46,driver:44,arc:19,vortex:40,swarm:8,prism:27,shard:34,ram:62,blast:58},Et=new Set(["bolt","plasma","lance","ion","arc","vortex","prism"]),yi=e=>e.collapse?2.35:1.75,ki=2.1;function wi(e,o,i,t,s=!1){let c=[r=>at(ie[0],r?i?320:620:170),r=>st(ie[1],r,i),r=>rt(ie[2],r,i)],l=o.map(r=>r.family).sort(),h=l.flatMap(r=>[!1,!0].map(u=>ot(e,c[r](u),ie[r],48,i,t,s))),p=r=>h[l.indexOf(r.f.family)*2+(r.rank>2)];return{reset(r){for(let u of h)u.reset(r)},add(r,u,y,n,a,g,m){let f=Math.min(.62,.075+Ut[u.kind]/r.length);p(r).add(r,n,a,g,+y.collapse,y.share??1,+m,+Et.has(u.kind),y.health,y.seed,f,u.gun.f.color)},reboot(r,u){p(r).add(r,ct,ct,u,2,1,0,0,.7,0,.4,r.f.color)},upload(){for(let r of h)r.upload()},dispose(){for(let r of h)r.dispose()}}}var ct=d();var z=new De,Y=d(),Z=d(),j=d(),X=d(),U=d(),W=d(),J=d(),Ct=d(1,0,0),bt=d(.46,0,0),H=new P;function Nt(e){return e.hit&&!e.blocked&&e.gun.die>=e.t&&e.target.die>=e.end&&(!e.from||Nt(e.from))}var Pi=e=>e.system?1:e.gun.rank>=3?5:e.gun.rank?3:2,Ii=.043,Xt=e=>e.kind==="bolt"||e.kind==="cannon"?4:1,Bi=e=>e.kind==="bolt"?.115:.077,Qi=(e,o)=>o%2&&Xt(e)>1?-e.side:e.side,ut=d(),gt=d();function Vi(e,o,i,t,s,c){s.lerpVectors(o,i,t);let l=Math.sin(t*Math.PI);return s.y+=l*(e.bias*47+18+c*10+7*Math.sin(t*10+c)),s.z+=l*(e.side*(38+c*12)+5*Math.sin(t*17+c*.41)),e.system&&(ut.set(0,1,0).applyQuaternion(e.target.rot),gt.copy(i).addScaledVector(ut,(1-t)*e.target.length*2.7),s.lerp(gt,F(t,.63,1))),s}var Ot=(e,o,i)=>i.copy(o).multiplyScalar(e.length).applyQuaternion(e.rot).add(e.pos);function Q(e,o,i){return Xe(e,o.x,o.y,o.z,i).multiplyScalar(e.length).applyQuaternion(e.rot).add(e.pos)}function O(e,o){let i={...e,vel:d(),pos:d(),rot:new P};return e.rank?C(i,o):$e(i,o),i}var vt=new WeakMap;function Yt(e,o){let i=vt.get(e);if(i)return i;i=[];let t=96;for(let s=e.start;s<e.end;s+=t){let c=Math.min(s+t,e.end),l=new _e().setFromArray(o.array.subarray(s*3,c*3)).expandByScalar(1e-7);i.push({start:s,end:c,box:l})}return vt.set(e,i),i}function G(e,o,i,t,s,c,l){let h=e.model.geo.attributes.position;z.origin.subVectors(o,e.pos).applyQuaternion(H.copy(e.rot).invert()).divideScalar(e.length),l&&z.origin.set(l.x,.63,l.z);for(let p of[i,i*.46,-.17]){U.set(p,e.f.family?-.003:.001,t*.019),l&&U.set(l.x,-.15,l.z),z.direction.subVectors(U,z.origin).normalize();let r=1/0;for(let u of e.model.solids)if(z.intersectsBox(u.box)){for(let y of Yt(u,h))if(z.intersectsBox(y.box))for(let n=y.start;n<y.end;n+=3){if(Y.fromBufferAttribute(h,n),Z.fromBufferAttribute(h,n+1),j.fromBufferAttribute(h,n+2),!z.intersectTriangle(Y,Z,j,!1,X)||N(e,X,c))continue;let a=X.distanceToSquared(z.origin);a<r&&(r=a,s.local.copy(X),ge.getNormal(Y,Z,j,s.normal),s.normal.dot(z.direction)>0&&s.normal.negate())}}if(isFinite(r))return}s.local.copy(U),s.normal.copy(z.direction).negate()}function Fi(e,o,i){let t=e.model.geo.attributes.position;z.origin.subVectors(o,e.pos).applyQuaternion(H.copy(e.rot).invert()).divideScalar(e.length),U.subVectors(i,e.pos).applyQuaternion(H).divideScalar(e.length);let s=z.origin.distanceTo(U);if(s<1e-6)return!1;z.direction.subVectors(U,z.origin).divideScalar(s);for(let c of e.model.solids)if(z.intersectsBox(c.box)){for(let l=c.start;l<c.end;l+=3)if(Y.fromBufferAttribute(t,l),Z.fromBufferAttribute(t,l+1),j.fromBufferAttribute(t,l+2),z.intersectTriangle(Y,Z,j,!1,X)&&X.distanceTo(z.origin)<s)return!0}return!1}var Me=new ge,ce=d();function Zt(e,o,i,t){let s=e.model.geo.attributes.position;z.origin.subVectors(o,e.pos).applyQuaternion(H.copy(e.rot).invert()).divideScalar(e.length);let c=1/0;for(let l of[...e.model.solids].sort((h,p)=>h.box.distanceToPoint(z.origin)-p.box.distanceToPoint(z.origin))){if(l.box.distanceToPoint(z.origin)**2>=c)break;for(let h=l.start;h<l.end;h+=3){Me.setFromAttributeAndIndices(s,h,h+1,h+2),Me.closestPointToPoint(z.origin,ce);let p=ce.distanceToSquared(z.origin);p>=c||N(e,ce,t)||(c=p,i.local.copy(ce),Me.getNormal(i.normal))}}isFinite(c)||G(e,o,0,0,i,t)}var jt=d(0,1,0),Gt=d(1,0,0),Ht=d(0,0,1),Rt=new P,Jt=new P,Kt=new P,D=d(),xt=d(),Se=d(),yt=d(),kt=new P;function de(e,o){let i=e.y<0?-1:1;return{yaw:Math.atan2(-i*o.z,o.x),pitch:Math.atan2(i*o.y,Math.hypot(o.x,o.z))}}function zt(e,o,i,t,s,c){s.copy(e.rot),o.y<0&&s.multiply(Rt.setFromAxisAngle(Gt,Math.PI)),s.multiply(Jt.setFromAxisAngle(jt,i)),c.copy(s).multiply(Kt.setFromAxisAngle(Ht,t))}function wt(e,o,i){let t=e.pivots[o],{yaw:s,pitch:c}=de(t,i);if(Math.abs(s)>2.24||c<-.17||c>1.31)return!1;xt.set(-i.z,0,i.x).normalize();let l=e.geo.attributes.position;z.direction.copy(i).normalize();for(let h of[-.01,0,.01]){z.origin.copy(t).addScaledVector(xt,h);for(let p=0;p<e.pivots.length;p++){let r=e.pivots[p],u=e.barrels?.[p]??e.barrel;if(p!==o&&z.distanceSqToPoint(r)<(u+.019)**2)return!1}for(let p of e.solids)if(z.intersectsBox(p.box)){for(let r=p.start;r<p.end;r+=3)if(Y.fromBufferAttribute(l,r),Z.fromBufferAttribute(l,r+1),j.fromBufferAttribute(l,r+2),z.intersectTriangle(Y,Z,j,!1,X))return!1}}return!0}function $t(e){let o=O(e.target,e.end),i=d(),t=d(),s;if(e.from){if(Te(e.from),!e.from.hit){e.blocked=!0;return}s=e.from.hit.end.clone()}else{let h=O(e.gun,e.t),p=Ge(e,d());if(!e.game&&N(h,p,e.end)){e.blocked=!0;return}s=Q(h,p,p)}let c=e.kind==="shard"?Q(o,xe(e,0,d()),d()):s;G(o,c,e.at,e.bias,{local:i,normal:t},e.end);let l;if(e.kind==="prism"){l=[];for(let h=0;h<6;h++){let p=d();G(o,c,E(e.at+(h-2.5)*.115,-.4,.4),e.bias+(h%2?.8:-.8),{local:p,normal:d()},e.end),l.push(p)}}if(e.kind==="shard"){l=[];for(let h=1;h<je;h++){let p=xe(e,h,d()),r=d();G(o,Q(o,p,d()),E(p.x,-.42,.42),e.bias,{local:r,normal:d()},e.end),l.push(r)}}e.hit={local:i,normal:t,localB:i.clone(),normalB:t.clone(),end:Q(o,i,d()),launch:s,mount:-1,twin:d(),...l&&{[e.kind==="shard"?"needles":"spots"]:l,source:c}}}function Te(e){if(e.hit||e.blocked)return;if(!e.game&&e.gun.systems&&(e.kind==="lance"?e.end:e.t)>=e.gun.systems.guns.down){e.blocked=!0;return}if($.has(e.kind)){$t(e);return}for(let n of e.overlap||[])Te(n);let o=O(e.gun,e.t),i=O(e.target,e.end),t=d(),s=d(),c=d(),l=d(),h=e.kind==="missile"||e.kind==="gravity",p=-1;e.gun.rank?W.copy(o.pos):Q(o,bt,W),e.miss?(t.set(0,0,0),s.set(0,1,0)):e.kind==="flak"||e.intercept?(t.set(0,e.intercept?0:.35,0),s.set(0,1,0)):G(i,W,e.at,e.bias,{local:t,normal:s},e.end,e.deck),e.kind==="lance"?G(i,W,E(e.at+e.side*.154,-.33,.33),e.bias,{local:l,normal:c},e.end):(l.copy(t),c.copy(s));let r=e.interceptPos?.clone()||e.field?.clone()||Q(i,l,d());e.miss&&!e.interceptPos&&r.sub(e.miss);let u;if(h){let n=o.model?.ramp;u=o.rank?Q(o,n?d(n[0]+.015,n[1]+.006,e.side*(n[2]+.014)):d(.16,.045,e.side*Ye(o).ramp),d()):Q(o,d(.22,-.07,e.side*.24),d())}else if(o.rank){let n=o.model;kt.copy(o.rot).invert(),Se.subVectors(r,o.pos).applyQuaternion(kt).divideScalar(o.length);let a=[];for(let[m,f]of n.pivots.entries()){if(N(o,f,e.t)||o.breach?.guns?.[m]&&e.end>o.breach.time-1.6||e.overlap.some(_=>_.hit?.mount===m))continue;D.subVectors(Se,f).normalize();let{yaw:x,pitch:S}=de(f,D),k=(n.turrets?.[m]===e.kind?6:0)+(e.mount===m%3?4:0)+S-Math.abs(x)*.24+f.z*D.z;a.push({i:m,priority:k})}a.sort((m,f)=>f.priority-m.priority);for(let{i:m}of a){let f=n.pivots[m];if(D.subVectors(Se,f).normalize(),!!wt(n,m,D)){if(e.kind==="lance"){let x=!1;for(let S of[0,.5,1]){let v=e.t+(e.end-e.t)*S,k=O(e.gun,v),_=O(e.target,v);if(Q(_,J.lerpVectors(t,l,S),yt),Q(k,f,W),D.subVectors(yt,W).applyQuaternion(H.copy(k.rot).invert()).normalize(),!wt(n,m,D)){x=!0;break}}if(x)continue}p=m;break}}if(p<0&&e.source&&(p=a[0]?.i??e.overlap.find(m=>m.hit?.mount>=0)?.hit.mount??-1),p<0){e.blocked=!0;return}Q(o,n.pivots[p],W);let g=n.barrels?.[p]??n.barrel;u=W.clone().addScaledVector(J.subVectors(r,W).normalize(),o.length*g)}else u=W.clone();let y=d();if(p>=0){let n=o.model.pivots[p],a=de(n,J.subVectors(r,W).applyQuaternion(H.copy(o.rot).invert()));zt(o,n,a.yaw,a.pitch,Mt,fe),y.set(0,0,.0097*o.length).applyQuaternion(fe)}e.hit={local:t,normal:s,localB:l,normalB:c,end:r,launch:u,mount:p,twin:y}}function ei(e){let o=new Map;for(let t of e.events){if(!t.gun.rank||$.has(t.kind))continue;let s=(o.get(t.gun)||[]).filter(c=>c.end+(e.game?1.5:3.1)>=t.t);t.overlap=s,o.set(t.gun,[...s,t])}for(let t of e.events)Te(t);e.impacts??=[];let i=e.impacts.some(t=>!t.hit);for(let t of e.impacts){if(t.hit)continue;let s=O(t.target,t.end),c=d(),l=d();t.contact?Zt(s,t.contact,{local:c,normal:l},t.end):G(s,t.source,t.at,0,{local:c,normal:l},t.end),t.hit={local:c,normal:l,localB:c.clone(),normalB:l.clone(),end:Q(s,c,d()),launch:t.source,source:t.source,mount:-1,twin:d()}}i&&(e.impacts=e.impacts.filter(t=>{if(!t.scrape)return!0;let s=e.impacts.find(c=>c!==t&&c.contact===t.contact);return s?t.hit.end.distanceTo(s.hit.end)<6:t.hit.end.distanceTo(t.contact)<8})),mt(e),e.reserved=!0;for(let t of e.kills)t.breakup?.bent&&ti(e,t)}function ti(e,o){for(let s of e.ships)ke(s,o.die);ii(e,o.die);let i=d(),t=o.rot.clone().invert();o.breakup.bent.aims=o.model.pivots.map((s,c)=>{let l=new P,h=new P;return St(o,c,o.die,i,l,h),{tube:l.premultiply(t),race:h.premultiply(t)}})}function ii(e,o){if(!e.reserved){ei(e);for(let i of e.ships)ke(i,o)}for(let i of e.ships)i.ion=0,i.orders.length=0,i.strikes.length=0,(i.wounds??=[]).length=0;for(let i=tt(e.events,o-24);i<e.events.length;i++){let t=e.events[i];if(t.t>o+1.6)break;t.end+18<o||t.gun.die<t.t||t.target.die<t.end||t.blocked||(t.gun.rank&&t.hit.mount>=0&&t.t-1.6<=o&&o<=t.end+1.48&&t.gun.orders.push(t),!(t.shield?.deflect||t.miss)&&((t.kind==="ion"||t.kind==="arc"||t.kind==="vortex")&&o>=t.end&&o<t.end+3.1&&(t.target.ion=(o-t.end)*.77+.001),!t.field&&t.target.rank&&o>=t.end&&!N(t.target,t.hit.localB,o)&&(o<t.end+7.5&&t.target.strikes.push(t),t.kind!=="ion"&&t.kind!=="bolt"&&t.kind!=="arc"&&(t.heat=Math.exp(-(o-t.end)*.137)*(1-F(o-t.end,14,18)),t.target.wounds.unshift(t)))))}for(let i of e.impacts){let t=o-i.end;t<0||t>18||i.target.die<=o||i.shield?.deflect||i.kind==="blast"&&i.power<.3||N(i.target,i.hit.localB,o)||(i.heat=Math.exp(-t*.137)*(1-F(t,14,18))*(i.kind==="ram"?1.5:i.power),i.target.wounds.unshift(i))}}function ni(e,o,i){if(e.kind!=="lance")return i.copy(e.hit.end);let t=F(o,e.t,e.end);return Q(e.target,J.lerpVectors(e.hit.local,e.hit.localB,t),i)}var Mt=new P,fe=new P;function St(e,o,i,t,s,c=Mt){let l=e.model.pivots[o];Q(e,l,t);let h=e.orders.find(n=>n.hit.mount===o),p=-Math.sign(l.z*l.y)*.48,r=p,u=.105,y=e.breach?.guns?.[o];if(h){ni(h,i,U),D.subVectors(U,t).applyQuaternion(H.copy(e.rot).invert()).normalize();let n=de(l,D),a=F(i,h.t-1.57,h.t-.08)*(1-F(i,h.end+.09,h.end+1.47));r+=(E(n.yaw,-2.24,2.24)-p)*a,u+=(E(n.pitch,-.17,1.31)-u)*a}if(y){let n=F(i,e.breach.time-1.6,e.breach.time);r+=(y.yaw-r)*n,u+=(y.pitch-u)*n}if(e.systems&&i>=e.systems.guns.down){let n=F(i-e.systems.guns.down,0,1.72);u+=(-.16-u)*n}if(zt(e,l,r,u,c,s),h&&i>h.t&&h.kind!=="lance"){let n=i-h.t,a=.014*e.length*Math.min(1,n*38)*Math.exp(-n*6.2);t.addScaledVector(J.copy(Ct).applyQuaternion(s),-a)}}function Li(e,o,i,t=0){let s=e.gun;if(!s.rank)return Q(s,bt,i);St(s,e.hit.mount,o,i,fe);let c=s.model.barrels?.[e.hit.mount]??s.model.barrel;return i.add(J.set(c,0,.0097*t).applyQuaternion(fe).multiplyScalar(s.length))}var Wi=(e,o,i=0)=>e.shield?.deflect?Ot(e.target,e.shield.local,o):i>e.end&&i<e.target.die?Q(e.target,e.hit.local,o):o.copy(e.hit.end);var he=d(),oi=d(-.24,.963,.12).normalize(),qe=4.36,ai=3.05;function Ui(e){return F(e,0,.84)*(1-F(e,ai,qe))}function Tt(e,o,i){return o*(.25+2.6*Math.log1p(Math.max(0,e)*i*1.3))}function Ei(e,o,i,t,s,c,l,h,p){e.copy(s).addScaledVector(c,Tt(i-t,l,h));for(let r=0;r<o.length;r++){let u=o[r];if(i<u.t)break;if(t>u.t+1.12)continue;let y=Math.max(t,u.t);he.subVectors(s,u.p).addScaledVector(c,Tt(y-t,l,h));let n=he.length()/u.radius;if(n>=1)continue;let a=.62+n*1.73+.54*(p/6.29),g=E((i-y)/a,0,1);if(g>=1)return!1;let m=g*g;return he.applyAxisAngle(oi,(1.27+.32*p)*(g+m*.55)),e.copy(u.p).addScaledVector(he,1-m),!0}return!0}var pe=7.5,si=150,Ae=[1.9,40,68,112,172],ri={front:[4,34,-28,16],back:[38,-34,46],flag:[-30]},li=[.45,2.3],ci=[.5,2.7];function nn(e,o="5-"+Math.random().toString(16).slice(2,10)){let i=ye(o),t={seed:o,game:!0,name:"",winner:e.winner,tempo:"melee",firstShot:pe,finale:pe+e.t,ships:[],fighters:[],kills:[],raids:[],highlights:[],collisions:[],wells:[],breachedRanks:new Set,shards:Je(o)};t.sky=e.fleets[1].sky,t.boss=!!e.fleets[1].boss,t.departBase=t.finale+99,t.end=t.finale+16,t.fleets=e.fleets.map((n,a)=>({side:a,sign:1-a*2,name:n.name,light:n.light,family:n.family,sweep:i.range(.8,1.2),arm:i.range(.88,1.08),fin:i.range(.9,1.25),plan:"game",arrival:"echelon",blackout:1/0,ships:[],wings:[],squadrons:[],heavy:[]}));let s=0,c=n=>n+pe;for(let n of e.units){let a=t.fleets[n.side],g=a.sign;if(n.wing)continue;let m=ri[n.row][n.index]??0,f=n.z+i.range(-9,9),x=Ae[n.rank]*(n.row==="flag"?e.fleets[n.side].big??1:i.range(.97,1.03)),S=n.row==="flag"?Math.max(0,x-Ae[4])/2:0,v=n.ship={id:s++,f:a,rank:n.rank,origin:d((n.x-S+i.range(-16,16))*g,m+i.range(-8,8),f*g),length:x,die:n.die<1/0?c(n.die):1/0,depart:1/0,phase:i()*ee,yaw:i.range(.04,.16),pos:d(),rot:new P,vel:d(),spin:i.range(.6,1.4),medic:n.kind==="medic"||n.kind==="carrier"&&"carrier",strain:0,refit:Qe(n.level),dent:Math.floor(i()*16),link:{down:1/0},lane:new Float32Array(534),unit:n};v.maneuver={wing:0,flank:1,approach:e.approach??si,start:i.range(5,13),turn:i.range(0,3),retreat:1/0,dodges:[]},v.arrive=li[n.side]+(n.row==="flag"?0:i.range(...ci)),a.ships.push(v),t.ships.push(v),v.die<1/0&&t.kills.push(v)}for(let n of t.fleets)n.ships.sort((a,g)=>g.rank-a.rank);for(let n of e.units){if(!n.wing)continue;let a=t.fleets[n.side],g=n.kind==="bombers",m=n.squad={f:a,index:a.squadrons.length,phase:i()*ee,speed:i.range(.13,.19),high:i.range(20,46),range:i.range(70,130),y:i.range(-20,30),z:i.range(-60,60),bank:i()*ee,x:i.range(-60,40),cross:i.range(25,60),members:[],home:(n.in.find(f=>f.kind==="hangar"&&f.from.kind==="carrier")??n.in.find(f=>f.kind==="hangar"))?.from.ship??a.ships[0],base:a.ships[0],hangar:n.in.some(f=>f.kind==="hangar"),side:n.index%2?1:-1,launch:n.from?c(n.from)-1.1:pe-1.1+n.index*.5,mission:"strike",target:t.fleets[1-n.side].ships[0]};for(let f=0;f<Pe[n.kind].craft;f++){let x={id:s++,f:a,row:m,k:f,unit:n,wing:(f%2?1:-1)*Math.ceil(f/2),rank:0,pos:d(),rot:new P,vel:d(),phase:i()*ee,length:Ae[0]*i.range(.95,1.15)*(g?1.38:1),bomber:g,arrive:m.launch+f*.15,die:1/0,depart:1/0};se(m.home)&&(x.arrive=(Math.ceil(m.launch*6)+f)/6-1e-6),m.members.push(x),a.wings.push(x),t.fighters.push(x)}m.left=[...m.members],a.squadrons.push(m)}for(let n of t.fleets)for(let a of n.squadrons){let g=t.fleets[1-n.side],m=g.squadrons[a.index%Math.max(1,g.squadrons.length)];!a.members[0].bomber&&m?(a.mission="hunt",a.prey=m):a.members[0].bomber||(a.target=i.pick(g.ships))}let l=[],h=new Map,p=new Map,r=t.flares=[],u=(n,a=0)=>n.squad.left[a%Math.max(1,n.squad.left.length)]??n.squad.members.at(-1);for(let n of[...e.events].sort((a,g)=>a.end-g.end)){if(!n.to.wing||n.late)continue;let a=n.to.squad.left,g=c(n.end);if(n.downs&&a.length){n.victim=a.shift(),n.victim.die=g;for(let m=1;m<n.downs&&a.length;m++)a.shift().die=g+m*.11}}for(let n of e.events){if(n.late)continue;let a=(p.get(n.u)??0)+1;p.set(n.u,a);let g=c(n.t),m=c(n.end),f=(k,_,w)=>k.squad.members.filter(b=>b.arrive<_&&b.die>=w),x=n.u.wing?f(n.u,g,g+.01)[a%2]??f(n.u,g,g+.01)[0]:n.u.ship,S=n.to.wing?n.victim??i.pick(f(n.to,g,m+.01).concat(n.to.squad.members.filter(k=>k.die>=m)).slice(0,6)):n.to.ship;if(!x||!S||x.die<g||S.die<m)continue;let v={game:!0,t:g,end:m,gun:x,target:S,kind:n.kind,side:i()<.5?-1:1,at:i.range(-.36,.36),bias:i.range(-1,1),seed:Math.floor(i()*997),source:n};if((n.miss||n.decoy)&&(v.miss=d(0,(i()<.5?-1:1)*(5+S.length*.14),(i()<.5?-1:1)*(9+S.length*.2))),S.rank||(v.intercept=!0),n.decoy&&r.push(v),n.kill&&S.rank&&(v.kill=!0),n.field&&(v.field_={...n.field,through:!!n.dealt}),n.kind==="arc"){v.until=c(n.until),v.hop=n.hop;let k=n.from;for(;k&&!h.has(k);)k=k.from;k?v.from=h.get(k):v.hop=0}if(n.kind==="swarm"&&(v.pack=n.pack,v.lead=n.lead&&h.get(n.lead)||null,v.lead?(v.seed=v.lead.seed+n.pack*31,v.side=n.pack%2?-v.lead.side:v.lead.side):v.pack=0),h.set(n,v),l.push(v),S.rank&&x.rank>=3&&["cannon","plasma","ion"].includes(n.kind)&&n.u.arms[0].every===n.arm?.every&&(v.mount=0,v.broadside=!0,!n.u.cloaks?.some(k=>k.until<=n.t&&k.until>n.t-.31)))for(let k=1;k<x.rank-1;k++)l.push({...v,source:null,kill:!1,mount:k,t:g-k*.15,end:m-k*.15,at:Math.max(-.4,Math.min(.4,v.at+k*.09)),field_:v.field_&&{before:v.field_.before,after:v.field_.before,broke:!1,through:!1}})}for(let n of l){if(n.kind!=="gravity")continue;let a=n.target,g=!a.unit.dodge&&a.die<1/0&&a.die>n.end+9,m=g?d(i.range(.17,.23),0,0):d(i.range(-.02,.2),i.range(0,.03),(i()<.5?1:-1)*i.range(.1,.13)),f=g?.21:.19*(1-.45*a.unit.dodge);C(a,n.end);let x=a.breach||a.die<=n.end+1.2?0:a.unit.dodge;if(x){let k=Math.sign(we(a,0,0,m.z).z-a.pos.z);a.maneuver.dodges.push({end:n.end,side:-Math.sign(m.z),evasion:d(0,-6,-k*30).multiplyScalar(x/.7),hold:qe}),C(a,n.end)}a.die>n.end+1.2&&!a.breach&&(a.breach=Ze(a,n.end,!0,{split:g,center:m,radius:f}));let S=we(a,m.x,m.y,m.z),v=Math.min(140,f*a.length*.66/.164);Object.assign(n,{field:S,outcome:g?"split":"graze"}),t.breachedRanks.add(a.f.side+":"+a.rank),t.gravityTarget=a,t.wells.push({t:n.end,p:S,radius:v,source:a,weapon:!0,outcome:n.outcome,victims:[a],miss:a.breach?.time!==n.end})}t.kills.sort((n,a)=>n.die-a.die),et(t),He(t,ye(o+"/aftermath"));let y=new Map;for(let n of e.marks)n.u.ship&&(y.has(n.u.ship)||y.set(n.u.ship,[]),y.get(n.u.ship).push(n));for(let n of t.ships){let a=n.unit,g=e.events.filter(f=>f.kind==="gravity"&&f.to===a&&f.dealt),m=(y.get(n)??[]).map(f=>({t:c(f.t),hp:f.hp,pull:g.find(x=>x.end===f.t&&f.dmg)?.dealt})).filter(f=>f.t<n.die-.01);if(e.shown===a){let f=((Be[a.kind]??0)+(a.spec?.id??0)%ue*5)%16,x=a.hurt?it({rank:a.rank,family:n.f.family,grade:Ie(a.hurt),nr:(a.spec?.id??0)%ue,dent:f}):null;n.dent=f,n.rend=x,n.strain=x?.strain??0;continue}n.strains=Oe(m,a.hp0,a.max,Math.min(n.die,t.end))}Ke(t),t.wells.sort((n,a)=>n.t-a.t),t.events=l.sort((n,a)=>n.t-a.t),t.heavy=t.events.filter(n=>$.has(n.kind)&&!n.hop&&!n.pack),t.fieldAt=(n,a)=>{let g=y.get(n)?.findLast(x=>c(x.t)<=a),m=n.unit,f=m.shieldMax?(g?g.shield:m.shieldMax)/m.shieldMax:0;return f?{before:f,after:f,broke:!1}:null};for(let n of t.ships)n.reboots=(y.get(n)??[]).filter(a=>a.up).map(a=>c(a.t)).filter(a=>a<n.die-.5);for(let n of t.ships)n.unit.cloaks&&(n.veils=n.unit.cloaks.map(a=>({from:a.from?c(a.from):n.arrive+.6,until:Math.min(c(Math.min(a.until,e.t)),n.die)})));for(let n of t.fighters)n.unit.cloaks&&(n.veils=n.unit.cloaks.map(a=>({from:a.from?c(a.from):n.arrive+1.2,until:Math.min(c(Math.min(a.until,e.t)),n.die)})).filter(a=>a.from<a.until));return t.welds=e.welds.map(n=>({from:n.from.ship,to:n.to.ship,t:c(n.t),until:c(n.until)})),t.marks=e.marks.map(n=>({...n,t:c(n.t)})),t}function on(e){let o=null;for(let i of e.kills){if(i.rank<3||!i.breakup)continue;let t=i.die+Math.min(...i.breakup.parts.map(s=>s.start))+.3;(!o||t<o.t)&&(o={t,u:i})}return o}export{pt as a,yi as b,ki as c,wi as d,Nt as e,Pi as f,Ii as g,Xt as h,Bi as i,Qi as j,Vi as k,Ot as l,Q as m,Fi as n,zt as o,ii as p,ni as q,St as r,Li as s,Wi as t,qe as u,ai as v,Ui as w,Tt as x,Ei as y,pe as z,Ae as A,nn as B,on as C};
