import{v as $e}from"./chunk-KNIT4U6U.js";import{J as Ae,m as Se,w as pe,x as Te,y as qe}from"./chunk-3KUDWPC4.js";import{Ab as Ke,B as Qe,Ca as Ne,Ea as D,H as me,I as Ve,Ja as $,K,L as ue,Ma as Xe,N as ae,O as Fe,Oa as Ye,S as Le,T as We,aa as _e,b as Pe,bb as ge,ca as Ue,d as Ie,db as Ze,eb as d,fb as R,hb as _,ia as Ee,ib as ee,ka as De,kb as ve,lb as je,na as Ce,pb as Ge,s as Be,tb as C,ub as xe,v as A,vb as Oe,wb as He,yb as Re,zb as Je}from"./chunk-LGWXN7ZB.js";var zt=Math.PI*(3-Math.sqrt(5)),ye=new Map;function Mt(e,o=620){let i=[...e.toArray(),o].join();if(ye.has(i))return ye.get(i);let{x:t,y:s,z:c}=e,r=[],f=d(),h=d(),l=d(),u=d(),n=620/o,a=.1*Math.sqrt(n),p=[0];for(let y=1;y<=256;y++){let z=(y-.5)/256*Math.PI,S=Math.sin(z);p.push(p[y-1]+S*Math.hypot(t*S,(s+c)/2*Math.cos(z)))}for(let y=0,z=1;y<o;y++){let S=(y+.5)/o*p[256];for(;p[z]<S;)z++;let T=(z-1+(S-p[z-1])/(p[z]-p[z-1]))/256*Math.PI,q=y*zt;r.push(d(Math.cos(T),Math.sin(T)*Math.cos(q),Math.sin(T)*Math.sin(q)).multiply(e))}let v=()=>r.map((y,z)=>{let S=[];for(let T=Math.max(0,z-90);T<Math.min(o,z+91);T++){let q=r[T],P=(y.x-q.x)**2+(y.y-q.y)**2+(y.z-q.z)**2;T!==z&&P<.027*n&&S.push([P,T])}return S.sort((T,q)=>T[0]-q[0]).slice(0,13).map(T=>T[1])});function m(y,z){f.copy(r[y]).divide(e).divide(e).normalize(),h.set(0,1,0),Math.abs(f.y)>.8&&h.set(0,0,1),h.cross(f).normalize(),l.crossVectors(f,h);let S=[[-a,-a],[a,-a],[a,a],[-a,a]];for(let T of z){u.subVectors(r[T],r[y]);let q=u.dot(h),P=u.dot(l),M=(q*q+P*P)/2,B=[];for(let V=0;V<S.length;V++){let F=S[V],oe=S[(V+1)%S.length],H=M-F[0]*q-F[1]*P,he=M-oe[0]*q-oe[1]*P;H>=0&&B.push(F),H*he<0&&B.push([F[0]+(oe[0]-F[0])*H/(H-he),F[1]+(oe[1]-F[1])*H/(H-he)])}S=B}return S}let g;for(let y=0;y<12;y++){y%4===0&&(g=v());for(let z=0;z<o;z++){let S=m(z,g[z]),T=0,q=0,P=0;for(let M=0;M<S.length;M++){let B=S[M],V=S[(M+1)%S.length],F=B[0]*V[1]-V[0]*B[1];T+=F,q+=(B[0]+V[0])*F,P+=(B[1]+V[1])*F}r[z].addScaledVector(h,q/(3*T)).addScaledVector(l,P/(3*T)).divide(e).normalize().multiply(e)}}g=v();let w=[],x=[],k=[],Q=[];for(let y=0;y<o;y++){let z=m(y,g[y]),S=Math.sin(y*127.1)*43758.5453%1,T=Math.abs(S),q=k.length/2,P=(M,B,V)=>{w.push(r[y].x,r[y].y,r[y].z),x.push(h.x*M+l.x*B,h.y*M+l.y*B,h.z*M+l.z*B),k.push(V,T)};P(0,0,0);for(let M=0;M<z.length;M++)P(...z[M],1),Q.push(q,q+1+M,q+1+(M+1)%z.length)}let W={centre:new Float32Array(w),offset:new Float32Array(x),edge:new Float32Array(k),index:new Uint16Array(Q)};return ye.set(i,W),W}var St=`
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
}`,et={strike:3,origin:3,ink:3,tint:3,radii:3,wave:4,style:4};function tt(e,{geometry:o,...i},t,s,c,r,f=!1){for(let[g,w]of Object.entries(et))o.setAttribute(g,new Le(new Float32Array(s*w),w).setUsage(Be));let h=new Ue({...i,uniforms:{...i.uniforms,intensity:{value:1},lean:{value:+c},quiet:{value:+f}},transparent:!0,blending:Ie,depthWrite:!1,side:Pe,forceSinglePass:!0}),l=new We(o,h,s);l.frustumCulled=!1,l.renderOrder=8,e.add(l);let u=o.attributes,n=new Qe,a=d(),p=[l.instanceMatrix,...Object.keys(et).map(g=>u[g])],v=!1,m=0;return u.radii.setXYZ(0,t.x,t.y,t.z),u.strike.setX(0,t.x),u.wave.setX(0,-1),u.style.setW(0,1),{reset(g){m=l.count=0,h.uniforms.intensity.value=f?.6:g?.72:1,h.uniforms.lean.value=+(c||g)},add(g,w,x,k,Q,W,y,z,S,T,q,P){if(m++>=s||!r(g.pos,g.length*(Q===1?1.8:1.2)))return;let M=l.count++,B=g.f.color;l.setMatrixAt(M,n.compose(g.pos,g.rot,a.setScalar(g.length))),u.strike.setXYZ(M,w.x,w.y,w.z),u.origin.setXYZ(M,x.x,x.y,x.z),u.ink.setXYZ(M,B.r,B.g,B.b),u.tint.setXYZ(M,P.r,P.g,P.b),u.radii.setXYZ(M,t.x,t.y,t.z),u.wave.setXYZW(M,k,Q,W,y),u.style.setXYZW(M,z,S,T,q)},upload(){if(!v&&!l.count&&(l.count=1),v=!0,l.visible=l.count>0,!!l.count)for(let g of p)g.clearUpdateRanges(),g.addUpdateRange(0,l.count*g.itemSize),g.needsUpdate=!0},dispose(){e.remove(l),o.dispose(),l.dispose(),h.dispose()}}}function it(e,o){let i=Mt(e,o),t=new ae;return t.setAttribute("position",new K(i.centre,3)),t.setAttribute("offset",new K(i.offset,3)),t.setAttribute("edge",new K(i.edge,2)),t.setIndex(new K(i.index,1)),{geometry:t,vertexShader:St,fragmentShader:Tt,uniforms:{paneScale:{value:32*Math.sqrt(o/620)}}}}var qt=`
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
}`;function ot(e,o,i){let t=o?i?30:52:18,s=o&&!i?80:48,c=[],r=[],f=[],h=e.x*1.94/t/2;for(let u=0;u<t;u++){let n=e.x*.97*((u+.5)/t*2-1),a=Math.sqrt(1-(n/e.x)**2);for(let p=0;p<=s;p++){let v=p/s*Math.PI*2;for(let m of[-1,1])c.push(n,e.y*a*Math.cos(v),e.z*a*Math.sin(v)),r.push(v,m,u);if(p<s){let m=(u*(s+1)+p)*2;f.push(m,m+1,m+2,m+2,m+1,m+3)}}}let l=new ae;return l.setAttribute("position",new ue(c,3)),l.setAttribute("hoop",new ue(r,3)),l.setIndex(f),{geometry:l,vertexShader:It,fragmentShader:Bt,uniforms:{spacing:{value:h},wire:{value:o?.17:.19}}}}var ke=[0,35,56,89,138],at={bolt:5,cannon:15,plasma:17,lance:27,rail:31,ion:39,driver:66,arc:16,vortex:40,swarm:6,prism:43,shard:52},rt=4.5,lt=25,ct=e=>e+rt+.23*lt,ie=[d(.625,.235,.28),d(.65,.3,.44),d(.63,.255,.38)];function Qt(e,o){if(o>=e.systems?.shield.down)return 0;let i=ke[e.rank],t=e.shieldLog.findLast(s=>s.at<=o);return t?t.left===0&&o<ct(t.at)?0:Math.min(i,t.left+Math.max(0,o-t.at-rt)*i/lt):i}var ne=new A,re=d(),te=d();function dt(e,o,i,t,s,c=!1){let r=e.fieldSize;ne.copy(e.rot).invert(),te.subVectors(o,e.pos).applyQuaternion(ne).divideScalar(e.length).divide(r),re.subVectors(i,o).applyQuaternion(ne).divide(r).normalize();let f=te.dot(re),h=f*f-te.lengthSq()+1;return h<0||te.lengthSq()<1||!re.lengthSq()||c&&f>0?!1:(t.copy(te).addScaledVector(re,-f-Math.sqrt(h)).normalize(),s.copy(t).divide(r).normalize(),t.multiply(r),!0)}function Vt(e){for(let o of[...e.events,...e.impacts??[]].sort((i,t)=>i.end-t.end)){let i=o.target;if(!i.rank||!o.hit||o.blocked||o.end>i.die)continue;let t=o.impact?e.fieldAt(i,o.end):o.field_;if(!t||!t.before)continue;let s=o.kind==="arc"||o.kind==="lance"&&!o.kill?o.t:o.end,c={...i,pos:d(),rot:new A,vel:d()};C(c,s);let r=d(),f=d(),h=s===o.t?o.hit.local.clone().multiplyScalar(i.length).applyQuaternion(c.rot).add(c.pos):o.hit.end;(o.debris||!dt(c,o.hit.source??o.hit.launch,h,r,f))&&(r.copy(h).sub(c.pos).applyQuaternion(ne.copy(c.rot).invert()).divide(i.fieldSize),r.lengthSq()<1e-9&&r.set(0,1,0),f.copy(r.normalize()).divide(i.fieldSize).normalize(),r.multiply(i.fieldSize));let l={at:s,left:t.after,local:r,normal:f,collapse:!!t.broke,deflect:!o.debris&&!t.through,power:t.before,health:t.after,seed:(i.shieldLog.length*.618+i.id*.137)%1};i.shieldLog.push(l),o.shield=l}}function ft(e){for(let i of e.ships)i.shieldLog=[],i.fieldSize=ie[i.f.family];if(e.game){Vt(e);return}let o=i=>i.kind==="arc"||i.kind==="lance"&&!i.kill?i.t:i.end;for(let i of[...e.events,...e.impacts??[]].sort((t,s)=>o(t)-o(s))){let t=i.target,s=i.system==="shield"&&i.end===t.systems.shield.down;if(!t.rank||!i.hit||i.blocked||i.missedField||i.kind==="missile"&&!s||i.end>t.die||!i.impact&&i.t>=i.gun.die)continue;let c=o(i),r=Qt(t,s?c-1e-6:c),f=s||i.kill||i.kind==="gravity"||i.kind==="ram"&&!i.debris||i.breaks||i.kind==="driver"&&r<=at.driver;if(!r)continue;let h={...t,pos:d(),rot:new A,vel:d()};C(h,c);let l=d(),u=d(),n=c===i.t?i.hit.local.clone().multiplyScalar(t.length).applyQuaternion(h.rot).add(h.pos):i.hit.end;if(i.debris)l.copy(n).sub(h.pos).applyQuaternion(ne.copy(h.rot).invert()).divide(t.fieldSize),l.lengthSq()<1e-9&&l.set(0,1,0),u.copy(l.normalize()).divide(t.fieldSize).normalize(),l.multiply(t.fieldSize);else if(!dt(h,i.hit.source??i.hit.launch,n,l,u)){if(!f)continue;u.set(1,0,0),l.set(t.fieldSize.x,0,0)}let a=f?0:Math.max(0,r-(i.drain??at[i.kind])),p={at:c,left:a,local:l,normal:u,collapse:a===0,deflect:!f&&!i.debris,power:r/ke[t.rank],health:a/ke[t.rank],seed:(t.shieldLog.length*.618+t.id*.137)%1};t.shieldLog.push(p),i.shield=p}for(let i of e.ships)i.reboots=i.shieldLog.filter(t=>t.collapse).map(t=>ct(t.at)).filter(t=>t<Math.min(i.die,i.depart,i.systems?.shield.down??1/0,je)-1)}var Ft={bolt:4,cannon:11,plasma:16,lance:13,rail:17,ion:21,flak:9,missile:16,gravity:46,driver:44,arc:19,vortex:40,swarm:8,prism:27,shard:34,ram:62,blast:58},Lt=new Set(["bolt","plasma","lance","ion","arc","vortex","prism"]),di=e=>e.collapse?2.35:1.75,fi=2.1;function hi(e,o,i,t,s=!1){let c=[l=>it(ie[0],l?i?320:620:170),l=>nt(ie[1],l,i),l=>ot(ie[2],l,i)],r=o.map(l=>l.family).sort(),f=r.flatMap(l=>[!1,!0].map(u=>tt(e,c[l](u),ie[l],48,i,t,s))),h=l=>f[r.indexOf(l.f.family)*2+(l.rank>2)];return{reset(l){for(let u of f)u.reset(l)},add(l,u,n,a,p,v,m){let g=Math.min(.62,.075+Ft[u.kind]/l.length);h(l).add(l,a,p,v,+n.collapse,n.share??1,+m,+Lt.has(u.kind),n.health,n.seed,g,u.gun.f.color)},reboot(l,u){h(l).add(l,st,st,u,2,1,0,0,.7,0,.4,l.f.color)},upload(){for(let l of f)l.upload()},dispose(){for(let l of f)l.dispose()}}}var st=d();var b=new Fe,Y=d(),Z=d(),j=d(),N=d(),E=d(),L=d(),J=d(),Wt=d(1,0,0),yt=d(.46,0,0),O=new A;function _t(e){return e.hit&&!e.blocked&&e.gun.die>=e.t&&e.target.die>=e.end&&(!e.from||_t(e.from))}var ki=e=>e.system?1:e.gun.rank>=3?5:e.gun.rank?3:2,wi=.043,Ut=e=>e.kind==="bolt"||e.kind==="cannon"?4:1,bi=e=>e.kind==="bolt"?.115:.077,zi=(e,o)=>o%2&&Ut(e)>1?-e.side:e.side,ht=d(),pt=d();function Mi(e,o,i,t,s,c){s.lerpVectors(o,i,t);let r=Math.sin(t*Math.PI);return s.y+=r*(e.bias*47+18+c*10+7*Math.sin(t*10+c)),s.z+=r*(e.side*(38+c*12)+5*Math.sin(t*17+c*.41)),e.system&&(ht.set(0,1,0).applyQuaternion(e.target.rot),pt.copy(i).addScaledVector(ht,(1-t)*e.target.length*2.7),s.lerp(pt,_(t,.63,1))),s}function I(e,o,i){return Ee(e,o.x,o.y,o.z,i).multiplyScalar(e.length).applyQuaternion(e.rot).add(e.pos)}function X(e,o){let i={...e,vel:d(),pos:d(),rot:new A};return e.rank?C(i,o):He(i,o),i}var mt=new WeakMap;function Et(e,o){let i=mt.get(e);if(i)return i;i=[];let t=96;for(let s=e.start;s<e.end;s+=t){let c=Math.min(s+t,e.end),r=new Ve().setFromArray(o.array.subarray(s*3,c*3)).expandByScalar(1e-7);i.push({start:s,end:c,box:r})}return mt.set(e,i),i}function G(e,o,i,t,s,c,r){let f=e.model.geo.attributes.position;b.origin.subVectors(o,e.pos).applyQuaternion(O.copy(e.rot).invert()).divideScalar(e.length),r&&b.origin.set(r.x,.63,r.z);for(let h of[i,i*.46,-.17]){E.set(h,e.f.family?-.003:.001,t*.019),r&&E.set(r.x,-.15,r.z),b.direction.subVectors(E,b.origin).normalize();let l=1/0;for(let u of e.model.solids)if(b.intersectsBox(u.box)){for(let n of Et(u,f))if(b.intersectsBox(n.box))for(let a=n.start;a<n.end;a+=3){if(Y.fromBufferAttribute(f,a),Z.fromBufferAttribute(f,a+1),j.fromBufferAttribute(f,a+2),!b.intersectTriangle(Y,Z,j,!1,N)||D(e,N,c))continue;let p=N.distanceToSquared(b.origin);p<l&&(l=p,s.local.copy(N),me.getNormal(Y,Z,j,s.normal),s.normal.dot(b.direction)>0&&s.normal.negate())}}if(isFinite(l))return}s.local.copy(E),s.normal.copy(b.direction).negate()}function Si(e,o,i){let t=e.model.geo.attributes.position;b.origin.subVectors(o,e.pos).applyQuaternion(O.copy(e.rot).invert()).divideScalar(e.length),E.subVectors(i,e.pos).applyQuaternion(O).divideScalar(e.length);let s=b.origin.distanceTo(E);if(s<1e-6)return!1;b.direction.subVectors(E,b.origin).divideScalar(s);for(let c of e.model.solids)if(b.intersectsBox(c.box)){for(let r=c.start;r<c.end;r+=3)if(Y.fromBufferAttribute(t,r),Z.fromBufferAttribute(t,r+1),j.fromBufferAttribute(t,r+2),b.intersectTriangle(Y,Z,j,!1,N)&&N.distanceTo(b.origin)<s)return!0}return!1}var we=new me,le=d();function Dt(e,o,i,t){let s=e.model.geo.attributes.position;b.origin.subVectors(o,e.pos).applyQuaternion(O.copy(e.rot).invert()).divideScalar(e.length);let c=1/0;for(let r of[...e.model.solids].sort((f,h)=>f.box.distanceToPoint(b.origin)-h.box.distanceToPoint(b.origin))){if(r.box.distanceToPoint(b.origin)**2>=c)break;for(let f=r.start;f<r.end;f+=3){we.setFromAttributeAndIndices(s,f,f+1,f+2),we.closestPointToPoint(b.origin,le);let h=le.distanceToSquared(b.origin);h>=c||D(e,le,t)||(c=h,i.local.copy(le),we.getNormal(i.normal))}}isFinite(c)||G(e,o,0,0,i,t)}var Ct=d(0,1,0),Nt=d(1,0,0),Xt=d(0,0,1),Yt=new A,Zt=new A,jt=new A,U=d(),ut=d(),be=d(),gt=d(),vt=new A;function ce(e,o){let i=e.y<0?-1:1;return{yaw:Math.atan2(-i*o.z,o.x),pitch:Math.atan2(i*o.y,Math.hypot(o.x,o.z))}}function kt(e,o,i,t,s,c){s.copy(e.rot),o.y<0&&s.multiply(Yt.setFromAxisAngle(Nt,Math.PI)),s.multiply(Zt.setFromAxisAngle(Ct,i)),c.copy(s).multiply(jt.setFromAxisAngle(Xt,t))}function xt(e,o,i){let t=e.pivots[o],{yaw:s,pitch:c}=ce(t,i);if(Math.abs(s)>2.24||c<-.17||c>1.31)return!1;ut.set(-i.z,0,i.x).normalize();let r=e.geo.attributes.position;b.direction.copy(i).normalize();for(let f of[-.01,0,.01]){b.origin.copy(t).addScaledVector(ut,f);for(let h=0;h<e.pivots.length;h++){let l=e.pivots[h],u=e.barrels?.[h]??e.barrel;if(h!==o&&b.distanceSqToPoint(l)<(u+.019)**2)return!1}for(let h of e.solids)if(b.intersectsBox(h.box)){for(let l=h.start;l<h.end;l+=3)if(Y.fromBufferAttribute(r,l),Z.fromBufferAttribute(r,l+1),j.fromBufferAttribute(r,l+2),b.intersectTriangle(Y,Z,j,!1,N))return!1}}return!0}function Gt(e){let o=X(e.target,e.end),i=d(),t=d(),s;if(e.from){if(ze(e.from),!e.from.hit){e.blocked=!0;return}s=e.from.hit.end.clone()}else{let f=X(e.gun,e.t),h=Ye(e,d());if(!e.game&&D(f,h,e.end)){e.blocked=!0;return}s=I(f,h,h)}let c=e.kind==="shard"?I(o,ge(e,0,d()),d()):s;G(o,c,e.at,e.bias,{local:i,normal:t},e.end);let r;if(e.kind==="prism"){r=[];for(let f=0;f<6;f++){let h=d();G(o,c,R(e.at+(f-2.5)*.115,-.4,.4),e.bias+(f%2?.8:-.8),{local:h,normal:d()},e.end),r.push(h)}}if(e.kind==="shard"){r=[];for(let f=1;f<Xe;f++){let h=ge(e,f,d()),l=d();G(o,I(o,h,d()),R(h.x,-.42,.42),e.bias,{local:l,normal:d()},e.end),r.push(l)}}e.hit={local:i,normal:t,localB:i.clone(),normalB:t.clone(),end:I(o,i,d()),launch:s,mount:-1,twin:d(),...r&&{[e.kind==="shard"?"needles":"spots"]:r,source:c}}}function ze(e){if(e.hit||e.blocked)return;if(!e.game&&e.gun.systems&&(e.kind==="lance"?e.end:e.t)>=e.gun.systems.guns.down){e.blocked=!0;return}if($.has(e.kind)){Gt(e);return}for(let a of e.overlap||[])ze(a);let o=X(e.gun,e.t),i=X(e.target,e.end),t=d(),s=d(),c=d(),r=d(),f=e.kind==="missile"||e.kind==="gravity",h=-1;e.gun.rank?L.copy(o.pos):I(o,yt,L),e.miss?(t.set(0,0,0),s.set(0,1,0)):e.kind==="flak"||e.intercept?(t.set(0,e.intercept?0:.35,0),s.set(0,1,0)):G(i,L,e.at,e.bias,{local:t,normal:s},e.end,e.deck),e.kind==="lance"?G(i,L,R(e.at+e.side*.154,-.33,.33),e.bias,{local:r,normal:c},e.end):(r.copy(t),c.copy(s));let l=e.interceptPos?.clone()||e.field?.clone()||I(i,r,d());e.miss&&!e.interceptPos&&l.sub(e.miss);let u;if(f){let a=o.model?.ramp;u=o.rank?I(o,a?d(a[0]+.015,a[1]+.006,e.side*(a[2]+.014)):d(.16,.045,e.side*Ce[o.f.family].ramp),d()):I(o,d(.22,-.07,e.side*.24),d())}else if(o.rank){let a=o.model;vt.copy(o.rot).invert(),be.subVectors(l,o.pos).applyQuaternion(vt).divideScalar(o.length);let p=[];for(let[m,g]of a.pivots.entries()){if(D(o,g,e.t)||o.breach?.guns?.[m]&&e.end>o.breach.time-1.6||e.overlap.some(W=>W.hit?.mount===m))continue;U.subVectors(be,g).normalize();let{yaw:w,pitch:x}=ce(g,U),Q=(a.turrets?.[m]===e.kind?6:0)+(e.mount===m%3?4:0)+x-Math.abs(w)*.24+g.z*U.z;p.push({i:m,priority:Q})}p.sort((m,g)=>g.priority-m.priority);for(let{i:m}of p){let g=a.pivots[m];if(U.subVectors(be,g).normalize(),!!xt(a,m,U)){if(e.kind==="lance"){let w=!1;for(let x of[0,.5,1]){let k=e.t+(e.end-e.t)*x,Q=X(e.gun,k),W=X(e.target,k);if(I(W,J.lerpVectors(t,r,x),gt),I(Q,g,L),U.subVectors(gt,L).applyQuaternion(O.copy(Q.rot).invert()).normalize(),!xt(a,m,U)){w=!0;break}}if(w)continue}h=m;break}}if(h<0&&e.source&&(h=p[0]?.i??e.overlap.find(m=>m.hit?.mount>=0)?.hit.mount??-1),h<0){e.blocked=!0;return}I(o,a.pivots[h],L);let v=a.barrels?.[h]??a.barrel;u=L.clone().addScaledVector(J.subVectors(l,L).normalize(),o.length*v)}else u=L.clone();let n=d();if(h>=0){let a=o.model.pivots[h],p=ce(a,J.subVectors(l,L).applyQuaternion(O.copy(o.rot).invert()));kt(o,a,p.yaw,p.pitch,wt,de),n.set(0,0,.0097*o.length).applyQuaternion(de)}e.hit={local:t,normal:s,localB:r,normalB:c,end:l,launch:u,mount:h,twin:n}}function Ot(e){let o=new Map;for(let t of e.events){if(!t.gun.rank||$.has(t.kind))continue;let s=(o.get(t.gun)||[]).filter(c=>c.end+(e.game?1.5:3.1)>=t.t);t.overlap=s,o.set(t.gun,[...s,t])}for(let t of e.events)ze(t);e.impacts??=[];let i=e.impacts.some(t=>!t.hit);for(let t of e.impacts){if(t.hit)continue;let s=X(t.target,t.end),c=d(),r=d();t.contact?Dt(s,t.contact,{local:c,normal:r},t.end):G(s,t.source,t.at,0,{local:c,normal:r},t.end),t.hit={local:c,normal:r,localB:c.clone(),normalB:r.clone(),end:I(s,c,d()),launch:t.source,source:t.source,mount:-1,twin:d()}}i&&(e.impacts=e.impacts.filter(t=>{if(!t.scrape)return!0;let s=e.impacts.find(c=>c!==t&&c.contact===t.contact);return s?t.hit.end.distanceTo(s.hit.end)<6:t.hit.end.distanceTo(t.contact)<8})),ft(e),e.reserved=!0;for(let t of e.kills)t.breakup?.bent&&Ht(e,t)}function Ht(e,o){for(let s of e.ships)xe(s,o.die);Rt(e,o.die);let i=d(),t=o.rot.clone().invert();o.breakup.bent.aims=o.model.pivots.map((s,c)=>{let r=new A,f=new A;return bt(o,c,o.die,i,r,f),{tube:r.premultiply(t),race:f.premultiply(t)}})}function Rt(e,o){if(!e.reserved){Ot(e);for(let i of e.ships)xe(i,o)}for(let i of e.ships)i.ion=0,i.orders.length=0,i.strikes.length=0,(i.wounds??=[]).length=0;for(let i=Ke(e.events,o-24);i<e.events.length;i++){let t=e.events[i];if(t.t>o+1.6)break;t.end+18<o||t.gun.die<t.t||t.target.die<t.end||t.blocked||(t.gun.rank&&t.hit.mount>=0&&t.t-1.6<=o&&o<=t.end+1.48&&t.gun.orders.push(t),!(t.shield?.deflect||t.miss)&&((t.kind==="ion"||t.kind==="arc"||t.kind==="vortex")&&o>=t.end&&o<t.end+3.1&&(t.target.ion=(o-t.end)*.77+.001),!t.field&&t.target.rank&&o>=t.end&&!D(t.target,t.hit.localB,o)&&(o<t.end+7.5&&t.target.strikes.push(t),t.kind!=="ion"&&t.kind!=="bolt"&&t.kind!=="arc"&&(t.heat=Math.exp(-(o-t.end)*.137)*(1-_(o-t.end,14,18)),t.target.wounds.unshift(t)))))}for(let i of e.impacts){let t=o-i.end;t<0||t>18||i.target.die<=o||i.shield?.deflect||i.kind==="blast"&&i.power<.3||D(i.target,i.hit.localB,o)||(i.heat=Math.exp(-t*.137)*(1-_(t,14,18))*(i.kind==="ram"?1.5:i.power),i.target.wounds.unshift(i))}}function Jt(e,o,i){if(e.kind!=="lance")return i.copy(e.hit.end);let t=_(o,e.t,e.end);return I(e.target,J.lerpVectors(e.hit.local,e.hit.localB,t),i)}var wt=new A,de=new A;function bt(e,o,i,t,s,c=wt){let r=e.model.pivots[o];I(e,r,t);let f=e.orders.find(a=>a.hit.mount===o),h=-Math.sign(r.z*r.y)*.48,l=h,u=.105,n=e.breach?.guns?.[o];if(f){Jt(f,i,E),U.subVectors(E,t).applyQuaternion(O.copy(e.rot).invert()).normalize();let a=ce(r,U),p=_(i,f.t-1.57,f.t-.08)*(1-_(i,f.end+.09,f.end+1.47));l+=(R(a.yaw,-2.24,2.24)-h)*p,u+=(R(a.pitch,-.17,1.31)-u)*p}if(n){let a=_(i,e.breach.time-1.6,e.breach.time);l+=(n.yaw-l)*a,u+=(n.pitch-u)*a}if(e.systems&&i>=e.systems.guns.down){let a=_(i-e.systems.guns.down,0,1.72);u+=(-.16-u)*a}if(kt(e,r,l,u,c,s),f&&i>f.t&&f.kind!=="lance"){let a=i-f.t,p=.014*e.length*Math.min(1,a*38)*Math.exp(-a*6.2);t.addScaledVector(J.copy(Wt).applyQuaternion(s),-p)}}function Ti(e,o,i,t=0){let s=e.gun;if(!s.rank)return I(s,yt,i);bt(s,e.hit.mount,o,i,de);let c=s.model.barrels?.[e.hit.mount]??s.model.barrel;return i.add(J.set(c,0,.0097*t).applyQuaternion(de).multiplyScalar(s.length))}var qi=(e,o,i=0)=>e.shield?.deflect?I(e.target,e.shield.local,o):i>e.end&&i<e.target.die?I(e.target,e.hit.local,o):o.copy(e.hit.end);var fe=7.5,Kt=150,Me=[1.9,40,68,112,172],$t={front:[4,34,-28,16],back:[38,-34,46],flag:[-30]},ei=[.45,2.3],ti=[.5,2.7];function Ci(e,o="5-"+Math.random().toString(16).slice(2,10)){let i=ve(o),t={seed:o,game:!0,name:"",winner:e.winner,tempo:"melee",firstShot:fe,finale:fe+e.t,ships:[],fighters:[],kills:[],raids:[],highlights:[],collisions:[],wells:[],breachedRanks:new Set,shards:Ge(o)};t.sky=e.fleets[1].sky,t.boss=!!e.fleets[1].boss,t.departBase=t.finale+99,t.end=t.finale+16,t.fleets=e.fleets.map((n,a)=>({side:a,sign:1-a*2,name:n.name,light:n.light,family:n.family,sweep:i.range(.8,1.2),arm:i.range(.88,1.08),fin:i.range(.9,1.25),plan:"game",arrival:"echelon",blackout:1/0,ships:[],wings:[],squadrons:[],heavy:[]}));let s=0,c=n=>n+fe;for(let n of e.units){let a=t.fleets[n.side],p=a.sign;if(n.wing)continue;let v=$t[n.row][n.index]??0,m=n.z+i.range(-9,9),g=Me[n.rank]*(n.row==="flag"?e.fleets[n.side].big??1:i.range(.97,1.03)),w=n.row==="flag"?Math.max(0,g-Me[4])/2:0,x=n.ship={id:s++,f:a,rank:n.rank,origin:d((n.x-w+i.range(-16,16))*p,v+i.range(-8,8),m*p),length:g,die:n.die<1/0?c(n.die):1/0,depart:1/0,phase:i()*ee,yaw:i.range(.04,.16),pos:d(),rot:new A,vel:d(),spin:i.range(.6,1.4),medic:n.kind==="medic",strain:0,refit:Ae(n.level),dent:Math.floor(i()*16),link:{down:1/0},lane:new Float32Array(534),unit:n};x.maneuver={wing:0,flank:1,approach:e.approach??Kt,start:i.range(5,13),turn:i.range(0,3),retreat:1/0,dodges:[]},x.arrive=ei[n.side]+(n.row==="flag"?0:i.range(...ti)),a.ships.push(x),t.ships.push(x),x.die<1/0&&t.kills.push(x)}for(let n of t.fleets)n.ships.sort((a,p)=>p.rank-a.rank);for(let n of e.units){if(!n.wing)continue;let a=t.fleets[n.side],p=n.kind==="bombers",v=n.squad={f:a,index:a.squadrons.length,phase:i()*ee,speed:i.range(.13,.19),high:i.range(20,46),range:i.range(70,130),y:i.range(-20,30),z:i.range(-60,60),bank:i()*ee,x:i.range(-60,40),cross:i.range(25,60),members:[],home:n.in.find(m=>m.kind==="hangar")?.from.ship??a.ships[0],base:a.ships[0],hangar:n.in.some(m=>m.kind==="hangar"),side:n.index%2?1:-1,launch:fe-1.1+n.index*.5,mission:"strike",target:t.fleets[1-n.side].ships[0]};for(let m=0;m<Se[n.kind].craft;m++){let g={id:s++,f:a,row:v,k:m,unit:n,wing:(m%2?1:-1)*Math.ceil(m/2),rank:0,pos:d(),rot:new A,vel:d(),phase:i()*ee,length:Me[0]*i.range(.95,1.15)*(p?1.38:1),bomber:p,arrive:v.launch+m*.15,die:1/0,depart:1/0};v.members.push(g),a.wings.push(g),t.fighters.push(g)}v.left=[...v.members],a.squadrons.push(v)}for(let n of t.fleets)for(let a of n.squadrons){let p=t.fleets[1-n.side],v=p.squadrons[a.index%Math.max(1,p.squadrons.length)];!a.members[0].bomber&&v?(a.mission="hunt",a.prey=v):a.members[0].bomber||(a.target=i.pick(p.ships))}let r=[],f=new Map,h=new Map,l=(n,a=0)=>n.squad.left[a%Math.max(1,n.squad.left.length)]??n.squad.members.at(-1);for(let n of[...e.events].sort((a,p)=>a.end-p.end)){if(!n.to.wing||n.late)continue;let a=n.to.squad.left,p=c(n.end);if(n.downs&&a.length){n.victim=a.shift(),n.victim.die=p;for(let v=1;v<n.downs&&a.length;v++)a.shift().die=p+v*.11}}for(let n of e.events){if(n.late)continue;let a=(h.get(n.u)??0)+1;h.set(n.u,a);let p=c(n.t),v=c(n.end),m=(k,Q,W)=>k.squad.members.filter(y=>y.arrive<Q&&y.die>=W),g=n.u.wing?m(n.u,p,p+.01)[a%2]??m(n.u,p,p+.01)[0]:n.u.ship,w=n.to.wing?n.victim??i.pick(m(n.to,p,v+.01).concat(n.to.squad.members.filter(k=>k.die>=v)).slice(0,6)):n.to.ship;if(!g||!w||g.die<p||w.die<v)continue;let x={game:!0,t:p,end:v,gun:g,target:w,kind:n.kind,side:i()<.5?-1:1,at:i.range(-.36,.36),bias:i.range(-1,1),seed:Math.floor(i()*997),source:n};if(n.miss&&w.rank&&(x.miss=d(0,(i()<.5?-1:1)*(5+w.length*.14),(i()<.5?-1:1)*(9+w.length*.2))),w.rank||(x.intercept=!0),n.kill&&w.rank&&(x.kill=!0),n.field&&(x.field_={...n.field,through:!!n.dealt}),n.kind==="arc"){x.until=c(n.until),x.hop=n.hop;let k=n.from;for(;k&&!f.has(k);)k=k.from;k?x.from=f.get(k):x.hop=0}if(n.kind==="swarm"&&(x.pack=n.pack,x.lead=n.lead&&f.get(n.lead)||null,x.lead?(x.seed=x.lead.seed+n.pack*31,x.side=n.pack%2?-x.lead.side:x.lead.side):x.pack=0),f.set(n,x),r.push(x),w.rank&&g.rank>=3&&["cannon","plasma","ion"].includes(n.kind)&&n.u.arms[0].every===n.arm?.every&&(x.mount=0,x.broadside=!0,!n.u.cloaks?.some(k=>k.until<=n.t&&k.until>n.t-.31)))for(let k=1;k<g.rank-1;k++)r.push({...x,source:null,kill:!1,mount:k,t:p-k*.15,end:v-k*.15,at:Math.max(-.4,Math.min(.4,x.at+k*.09)),field_:x.field_&&{before:x.field_.before,after:x.field_.before,broke:!1,through:!1}})}for(let n of r){if(n.kind!=="gravity")continue;let a=n.target,p=a.die<1/0&&a.die>n.end+9,v=p?d(i.range(.17,.23),0,0):d(i.range(-.02,.2),i.range(0,.03),(i()<.5?1:-1)*i.range(.1,.13)),m=p?.21:.19;C(a,n.end),a.die>n.end+1.2&&!a.breach&&(a.breach=Ne(a,n.end,!0,{split:p,center:v,radius:m}));let g=Je(a,v.x,v.y,v.z),w=Math.min(140,m*a.length*.66/.164);Object.assign(n,{field:g,outcome:p?"split":"graze"}),t.breachedRanks.add(a.f.side+":"+a.rank),t.gravityTarget=a,t.wells.push({t:n.end,p:g,radius:w,source:a,weapon:!0,outcome:n.outcome,victims:[a],miss:a.breach?.time!==n.end})}t.kills.sort((n,a)=>n.die-a.die),Re(t),Ze(t,ve(o+"/aftermath")),Oe(t),t.wells.sort((n,a)=>n.t-a.t),t.events=r.sort((n,a)=>n.t-a.t),t.heavy=t.events.filter(n=>$.has(n.kind)&&!n.hop&&!n.pack);let u=new Map;for(let n of e.marks)n.u.ship&&(u.has(n.u.ship)||u.set(n.u.ship,[]),u.get(n.u.ship).push(n));t.fieldAt=(n,a)=>{let p=u.get(n)?.findLast(g=>c(g.t)<=a),v=n.unit,m=v.shieldMax?(p?p.shield:v.shieldMax)/v.shieldMax:0;return m?{before:m,after:m,broke:!1}:null};for(let n of t.ships){let a=n.unit,p=e.events.filter(m=>m.kind==="gravity"&&m.to===a&&m.dealt),v=(u.get(n)??[]).map(m=>({t:c(m.t),hp:m.hp,pull:p.find(g=>g.end===m.t&&m.dmg)?.dealt})).filter(m=>m.t<n.die-.01);if(e.shown===a){let m=((qe[a.kind]??0)+(a.spec?.id??0)%pe*5)%16,g=a.hurt?$e({rank:a.rank,family:n.f.family,grade:Te(a.hurt),nr:(a.spec?.id??0)%pe,dent:m}):null;n.dent=m,n.rend=g,n.strain=g?.strain??0;continue}n.strains=De(v,a.hp0,a.max,Math.min(n.die,t.end))}for(let n of t.ships)n.reboots=(u.get(n)??[]).filter(a=>a.up).map(a=>c(a.t)).filter(a=>a<n.die-.5);for(let n of t.ships)n.unit.cloaks&&(n.veils=n.unit.cloaks.map(a=>({from:a.from?c(a.from):n.arrive+.6,until:Math.min(c(Math.min(a.until,e.t)),n.die)})));return t.welds=e.welds.map(n=>({from:n.from.ship,to:n.to.ship,t:c(n.t),until:c(n.until)})),t.marks=e.marks.map(n=>({...n,t:c(n.t)})),t}function Ni(e){let o=null;for(let i of e.kills){if(i.rank<3||!i.breakup)continue;let t=i.die+Math.min(...i.breakup.parts.map(s=>s.start))+.3;(!o||t<o.t)&&(o={t,u:i})}return o}export{dt as a,di as b,fi as c,hi as d,_t as e,ki as f,wi as g,Ut as h,bi as i,zi as j,Mi as k,I as l,Si as m,kt as n,Rt as o,Jt as p,bt as q,Ti as r,qi as s,fe as t,Me as u,Ci as v,Ni as w};
