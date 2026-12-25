import{Ba as Te,Ca as qe,Cb as l,Db as H,Fb as L,Jb as Fe,L as we,La as Ae,N as be,Na as Pe,Rb as K,Sb as me,Ta as Be,Ua as Qe,Ub as We,Yb as Le,ab as D,ba as ke,ea as q,fb as he,ib as Ie,ka as ze,kb as Ve,qa as de,ra as Se,ta as J,ua as fe,wa as ie,xa as Me,zb as pe}from"./chunk-DJ34O3WR.js";var rt=Math.PI*(3-Math.sqrt(5)),ue=new Map;function st(e,i=620){let o=[...e.toArray(),i].join();if(ue.has(o))return ue.get(o);let{x:t,y:a,z:s}=e,r=[],d=l(),c=l(),n=l(),h=l(),y=620/i,f=.1*Math.sqrt(y),p=[0];for(let g=1;g<=256;g++){let x=(g-.5)/256*Math.PI,b=Math.sin(x);p.push(p[g-1]+b*Math.hypot(t*b,(a+s)/2*Math.cos(x)))}for(let g=0,x=1;g<i;g++){let b=(g+.5)/i*p[256];for(;p[x]<b;)x++;let k=(x-1+(b-p[x-1])/(p[x]-p[x-1]))/256*Math.PI,z=g*rt;r.push(l(Math.cos(k),Math.sin(k)*Math.cos(z),Math.sin(k)*Math.sin(z)).multiply(e))}let P=()=>r.map((g,x)=>{let b=[];for(let k=Math.max(0,x-90);k<Math.min(i,x+91);k++){let z=r[k],S=(g.x-z.x)**2+(g.y-z.y)**2+(g.z-z.z)**2;k!==x&&S<.027*y&&b.push([S,k])}return b.sort((k,z)=>k[0]-z[0]).slice(0,13).map(k=>k[1])});function u(g,x){d.copy(r[g]).divide(e).divide(e).normalize(),c.set(0,1,0),Math.abs(d.y)>.8&&c.set(0,0,1),c.cross(d).normalize(),n.crossVectors(d,c);let b=[[-f,-f],[f,-f],[f,f],[-f,f]];for(let k of x){h.subVectors(r[k],r[g]);let z=h.dot(c),S=h.dot(n),w=(z*z+S*S)/2,T=[];for(let Q=0;Q<b.length;Q++){let I=b[Q],oe=b[(Q+1)%b.length],O=w-I[0]*z-I[1]*S,ce=w-oe[0]*z-oe[1]*S;O>=0&&T.push(I),O*ce<0&&T.push([I[0]+(oe[0]-I[0])*O/(O-ce),I[1]+(oe[1]-I[1])*O/(O-ce)])}b=T}return b}let m;for(let g=0;g<12;g++){g%4===0&&(m=P());for(let x=0;x<i;x++){let b=u(x,m[x]),k=0,z=0,S=0;for(let w=0;w<b.length;w++){let T=b[w],Q=b[(w+1)%b.length],I=T[0]*Q[1]-Q[0]*T[1];k+=I,z+=(T[0]+Q[0])*I,S+=(T[1]+Q[1])*I}r[x].addScaledVector(c,z/(3*k)).addScaledVector(n,S/(3*k)).divide(e).normalize().multiply(e)}}m=P();let A=[],B=[],W=[],F=[];for(let g=0;g<i;g++){let x=u(g,m[g]),b=Math.sin(g*127.1)*43758.5453%1,k=Math.abs(b),z=W.length/2,S=(w,T,Q)=>{A.push(r[g].x,r[g].y,r[g].z),B.push(c.x*w+n.x*T,c.y*w+n.y*T,c.z*w+n.z*T),W.push(Q,k)};S(0,0,0);for(let w=0;w<x.length;w++)S(...x[w],1),F.push(z,z+1+w,z+1+(w+1)%x.length)}let E={centre:new Float32Array(A),offset:new Float32Array(B),edge:new Float32Array(W),index:new Uint16Array(F)};return ue.set(o,E),E}var lt=`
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
}`,ct=`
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
}`,Ue={strike:3,origin:3,ink:3,tint:3,radii:3,wave:4,style:4};function _e(e,{geometry:i,...o},t,a,s,r,d=!1){for(let[m,A]of Object.entries(Ue))i.setAttribute(m,new Te(new Float32Array(a*A),A).setUsage(ke));let c=new Pe({...o,uniforms:{...o.uniforms,intensity:{value:1},lean:{value:+s},quiet:{value:+d}},transparent:!0,blending:be,depthWrite:!1,side:we,forceSinglePass:!0}),n=new qe(i,c,a);n.frustumCulled=!1,n.renderOrder=8,e.add(n);let h=i.attributes,y=new ze,f=l(),p=[n.instanceMatrix,...Object.keys(Ue).map(m=>h[m])],P=!1,u=0;return h.radii.setXYZ(0,t.x,t.y,t.z),h.strike.setX(0,t.x),h.wave.setX(0,-1),h.style.setW(0,1),{reset(m){u=n.count=0,c.uniforms.intensity.value=d?.6:m?.72:1,c.uniforms.lean.value=+(s||m)},add(m,A,B,W,F,E,g,x,b,k,z,S){if(u++>=a||!r(m.pos,m.length*(F===1?1.8:1.2)))return;let w=n.count++,T=m.f.color;n.setMatrixAt(w,y.compose(m.pos,m.rot,f.setScalar(m.length))),h.strike.setXYZ(w,A.x,A.y,A.z),h.origin.setXYZ(w,B.x,B.y,B.z),h.ink.setXYZ(w,T.r,T.g,T.b),h.tint.setXYZ(w,S.r,S.g,S.b),h.radii.setXYZ(w,t.x,t.y,t.z),h.wave.setXYZW(w,W,F,E,g),h.style.setXYZW(w,x,b,k,z)},upload(){if(!P&&!n.count&&(n.count=1),P=!0,n.visible=n.count>0,!!n.count)for(let m of p)m.clearUpdateRanges(),m.addUpdateRange(0,n.count*m.itemSize),m.needsUpdate=!0},dispose(){e.remove(n),i.dispose(),n.dispose(),c.dispose()}}}function Ee(e,i){let o=st(e,i),t=new ie;return t.setAttribute("position",new J(o.centre,3)),t.setAttribute("offset",new J(o.offset,3)),t.setAttribute("edge",new J(o.edge,2)),t.setIndex(new J(o.index,1)),{geometry:t,vertexShader:lt,fragmentShader:ct,uniforms:{paneScale:{value:32*Math.sqrt(i/620)}}}}var dt=`
attribute vec3 strike,origin,ink,tint,radii;
attribute vec4 wave,style;`,ft=dt+`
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
}`,ht=`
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
}`;function De(e,i,o){let t=new Ae(1,i&&!o?84:48,i&&!o?52:28);return t.rotateZ(Math.PI/2).scale(...e.toArray()),t.deleteAttribute("uv"),t.deleteAttribute("normal"),{geometry:t,vertexShader:ft,fragmentShader:ht,uniforms:{grain:{value:i?15:11},fine:{value:+(i&&!o)}}}}var pt=`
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
}`,mt=`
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
}`;function Ce(e,i,o){let t=i?o?30:52:18,a=i&&!o?80:48,s=[],r=[],d=[],c=e.x*1.94/t/2;for(let h=0;h<t;h++){let y=e.x*.97*((h+.5)/t*2-1),f=Math.sqrt(1-(y/e.x)**2);for(let p=0;p<=a;p++){let P=p/a*Math.PI*2;for(let u of[-1,1])s.push(y,e.y*f*Math.cos(P),e.z*f*Math.sin(P)),r.push(P,u,h);if(p<a){let u=(h*(a+1)+p)*2;d.push(u,u+1,u+2,u+2,u+1,u+3)}}}let n=new ie;return n.setAttribute("position",new fe(s,3)),n.setAttribute("hoop",new fe(r,3)),n.setIndex(d),{geometry:n,vertexShader:pt,fragmentShader:mt,uniforms:{spacing:{value:c},wire:{value:i?.17:.19}}}}var ge=[0,35,56,89,138],Ne={bolt:5,cannon:15,plasma:17,lance:27,rail:31,ion:39,driver:66,arc:16,vortex:40,swarm:6,prism:43,shard:52},Ye=4.5,Ze=25,Ge=e=>e+Ye+.23*Ze,ee=[l(.625,.235,.28),l(.65,.3,.44),l(.63,.255,.38)];function ut(e,i){if(i>=e.systems?.shield.down)return 0;let o=ge[e.rank],t=e.shieldLog.findLast(a=>a.at<=i);return t?t.left===0&&i<Ge(t.at)?0:Math.min(o,t.left+Math.max(0,i-t.at-Ye)*o/Ze):o}var te=new q,ae=l(),$=l();function je(e,i,o,t,a,s=!1){let r=e.fieldSize;te.copy(e.rot).invert(),$.subVectors(i,e.pos).applyQuaternion(te).divideScalar(e.length).divide(r),ae.subVectors(o,i).applyQuaternion(te).divide(r).normalize();let d=$.dot(ae),c=d*d-$.lengthSq()+1;return c<0||$.lengthSq()<1||!ae.lengthSq()||s&&d>0?!1:(t.copy($).addScaledVector(ae,-d-Math.sqrt(c)).normalize(),a.copy(t).divide(r).normalize(),t.multiply(r),!0)}function gt(e){for(let i of[...e.events,...e.impacts??[]].sort((o,t)=>o.end-t.end)){let o=i.target;if(!o.rank||!i.hit||i.blocked||i.end>o.die)continue;let t=i.impact?e.fieldAt(o,i.end):i.field_;if(!t||!t.before)continue;let a=i.kind==="arc"||i.kind==="lance"&&!i.kill?i.t:i.end,s={...o,pos:l(),rot:new q,vel:l()};K(s,a);let r=l(),d=l(),c=a===i.t?i.hit.local.clone().multiplyScalar(o.length).applyQuaternion(s.rot).add(s.pos):i.hit.end;(i.debris||!je(s,i.hit.source??i.hit.launch,c,r,d))&&(r.copy(c).sub(s.pos).applyQuaternion(te.copy(s.rot).invert()).divide(o.fieldSize),r.lengthSq()<1e-9&&r.set(0,1,0),d.copy(r.normalize()).divide(o.fieldSize).normalize(),r.multiply(o.fieldSize));let n={at:a,left:t.after,local:r,normal:d,collapse:!!t.broke,deflect:!i.debris&&!t.through,power:t.before,health:t.after,seed:(o.shieldLog.length*.618+o.id*.137)%1};o.shieldLog.push(n),i.shield=n}}function Oe(e){for(let o of e.ships)o.shieldLog=[],o.fieldSize=ee[o.f.family];if(e.game){gt(e);return}let i=o=>o.kind==="arc"||o.kind==="lance"&&!o.kill?o.t:o.end;for(let o of[...e.events,...e.impacts??[]].sort((t,a)=>i(t)-i(a))){let t=o.target,a=o.system==="shield"&&o.end===t.systems.shield.down;if(!t.rank||!o.hit||o.blocked||o.missedField||o.kind==="missile"&&!a||o.end>t.die||!o.impact&&o.t>=o.gun.die)continue;let s=i(o),r=ut(t,a?s-1e-6:s),d=a||o.kill||o.kind==="gravity"||o.kind==="ram"&&!o.debris||o.breaks||o.kind==="driver"&&r<=Ne.driver;if(!r)continue;let c={...t,pos:l(),rot:new q,vel:l()};K(c,s);let n=l(),h=l(),y=s===o.t?o.hit.local.clone().multiplyScalar(t.length).applyQuaternion(c.rot).add(c.pos):o.hit.end;if(o.debris)n.copy(y).sub(c.pos).applyQuaternion(te.copy(c.rot).invert()).divide(t.fieldSize),n.lengthSq()<1e-9&&n.set(0,1,0),h.copy(n.normalize()).divide(t.fieldSize).normalize(),n.multiply(t.fieldSize);else if(!je(c,o.hit.source??o.hit.launch,y,n,h)){if(!d)continue;h.set(1,0,0),n.set(t.fieldSize.x,0,0)}let f=d?0:Math.max(0,r-(o.drain??Ne[o.kind])),p={at:s,left:f,local:n,normal:h,collapse:f===0,deflect:!d&&!o.debris,power:r/ge[t.rank],health:f/ge[t.rank],seed:(t.shieldLog.length*.618+t.id*.137)%1};t.shieldLog.push(p),o.shield=p}for(let o of e.ships)o.reboots=o.shieldLog.filter(t=>t.collapse).map(t=>Ge(t.at)).filter(t=>t<Math.min(o.die,o.depart,o.systems?.shield.down??1/0,Fe)-1)}var vt={bolt:4,cannon:11,plasma:16,lance:13,rail:17,ion:21,flak:9,missile:16,gravity:46,driver:44,arc:19,vortex:40,swarm:8,prism:27,shard:34,ram:62,blast:58},xt=new Set(["bolt","plasma","lance","ion","arc","vortex","prism"]),Xt=e=>e.collapse?2.35:1.75,Yt=2.1;function Zt(e,i,o,t,a=!1){let s=[n=>Ee(ee[0],n?o?320:620:170),n=>De(ee[1],n,o),n=>Ce(ee[2],n,o)],r=i.map(n=>n.family).sort(),d=r.flatMap(n=>[!1,!0].map(h=>_e(e,s[n](h),ee[n],48,o,t,a))),c=n=>d[r.indexOf(n.f.family)*2+(n.rank>2)];return{reset(n){for(let h of d)h.reset(n)},add(n,h,y,f,p,P,u){let m=Math.min(.62,.075+vt[h.kind]/n.length);c(n).add(n,f,p,P,+y.collapse,y.share??1,+u,+xt.has(h.kind),y.health,y.seed,m,h.gun.f.color)},reboot(n,h){c(n).add(n,Xe,Xe,h,2,1,0,0,.7,0,.4,n.f.color)},upload(){for(let n of d)n.upload()},dispose(){for(let n of d)n.dispose()}}}var Xe=l();var v=new Me,X=l(),Y=l(),Z=l(),C=l(),_=l(),V=l(),R=l(),yt=l(1,0,0),ot=l(.46,0,0),j=new q;function wt(e){return e.hit&&!e.blocked&&e.gun.die>=e.t&&e.target.die>=e.end&&(!e.from||wt(e.from))}var $t=e=>e.system?1:e.gun.rank>=3?5:e.gun.rank?3:2,eo=.043,bt=e=>e.kind==="bolt"||e.kind==="cannon"?4:1,to=e=>e.kind==="bolt"?.115:.077,oo=(e,i)=>i%2&&bt(e)>1?-e.side:e.side,He=l(),Re=l();function io(e,i,o,t,a,s){a.lerpVectors(i,o,t);let r=Math.sin(t*Math.PI);return a.y+=r*(e.bias*47+18+s*10+7*Math.sin(t*10+s)),a.z+=r*(e.side*(38+s*12)+5*Math.sin(t*17+s*.41)),e.system&&(He.set(0,1,0).applyQuaternion(e.target.rot),Re.copy(o).addScaledVector(He,(1-t)*e.target.length*2.7),a.lerp(Re,L(t,.63,1))),a}function M(e,i,o){return Qe(e,i.x,i.y,i.z,o).multiplyScalar(e.length).applyQuaternion(e.rot).add(e.pos)}function N(e,i){let o={...e,vel:l(),pos:l(),rot:new q};return e.rank?K(o,i):We(o,i),o}var Je=new WeakMap;function kt(e,i){let o=Je.get(e);if(o)return o;o=[];let t=96;for(let a=e.start;a<e.end;a+=t){let s=Math.min(a+t,e.end),r=new Se().setFromArray(i.array.subarray(a*3,s*3)).expandByScalar(1e-7);o.push({start:a,end:s,box:r})}return Je.set(e,o),o}function G(e,i,o,t,a,s,r){let d=e.model.geo.attributes.position;v.origin.subVectors(i,e.pos).applyQuaternion(j.copy(e.rot).invert()).divideScalar(e.length),r&&v.origin.set(r.x,.63,r.z);for(let c of[o,o*.46,-.17]){_.set(c,e.f.family?-.003:.001,t*.019),r&&_.set(r.x,-.15,r.z),v.direction.subVectors(_,v.origin).normalize();let n=1/0;for(let h of e.model.solids)if(v.intersectsBox(h.box)){for(let y of kt(h,d))if(v.intersectsBox(y.box))for(let f=y.start;f<y.end;f+=3){if(X.fromBufferAttribute(d,f),Y.fromBufferAttribute(d,f+1),Z.fromBufferAttribute(d,f+2),!v.intersectTriangle(X,Y,Z,!1,C)||D(e,C,s))continue;let p=C.distanceToSquared(v.origin);p<n&&(n=p,a.local.copy(C),de.getNormal(X,Y,Z,a.normal),a.normal.dot(v.direction)>0&&a.normal.negate())}}if(isFinite(n))return}a.local.copy(_),a.normal.copy(v.direction).negate()}function no(e,i,o){let t=e.model.geo.attributes.position;v.origin.subVectors(i,e.pos).applyQuaternion(j.copy(e.rot).invert()).divideScalar(e.length),_.subVectors(o,e.pos).applyQuaternion(j).divideScalar(e.length);let a=v.origin.distanceTo(_);if(a<1e-6)return!1;v.direction.subVectors(_,v.origin).divideScalar(a);for(let s of e.model.solids)if(v.intersectsBox(s.box)){for(let r=s.start;r<s.end;r+=3)if(X.fromBufferAttribute(t,r),Y.fromBufferAttribute(t,r+1),Z.fromBufferAttribute(t,r+2),v.intersectTriangle(X,Y,Z,!1,C)&&C.distanceTo(v.origin)<a)return!0}return!1}var ve=new de,re=l();function zt(e,i,o,t){let a=e.model.geo.attributes.position;v.origin.subVectors(i,e.pos).applyQuaternion(j.copy(e.rot).invert()).divideScalar(e.length);let s=1/0;for(let r of[...e.model.solids].sort((d,c)=>d.box.distanceToPoint(v.origin)-c.box.distanceToPoint(v.origin))){if(r.box.distanceToPoint(v.origin)**2>=s)break;for(let d=r.start;d<r.end;d+=3){ve.setFromAttributeAndIndices(a,d,d+1,d+2),ve.closestPointToPoint(v.origin,re);let c=re.distanceToSquared(v.origin);c>=s||D(e,re,t)||(s=c,o.local.copy(re),ve.getNormal(o.normal))}}isFinite(s)||G(e,i,0,0,o,t)}var St=l(0,1,0),Mt=l(1,0,0),Tt=l(0,0,1),qt=new q,At=new q,Pt=new q,U=l(),Ke=l(),xe=l(),$e=l(),et=new q;function se(e,i){let o=e.y<0?-1:1;return{yaw:Math.atan2(-o*i.z,i.x),pitch:Math.atan2(o*i.y,Math.hypot(i.x,i.z))}}function it(e,i,o,t,a,s){a.copy(e.rot),i.y<0&&a.multiply(qt.setFromAxisAngle(Mt,Math.PI)),a.multiply(At.setFromAxisAngle(St,o)),s.copy(a).multiply(Pt.setFromAxisAngle(Tt,t))}function tt(e,i,o){let t=e.pivots[i],{yaw:a,pitch:s}=se(t,o);if(Math.abs(a)>2.24||s<-.17||s>1.31)return!1;Ke.set(-o.z,0,o.x).normalize();let r=e.geo.attributes.position;v.direction.copy(o).normalize();for(let d of[-.01,0,.01]){v.origin.copy(t).addScaledVector(Ke,d);for(let c=0;c<e.pivots.length;c++){let n=e.pivots[c],h=e.barrels?.[c]??e.barrel;if(c!==i&&v.distanceSqToPoint(n)<(h+.019)**2)return!1}for(let c of e.solids)if(v.intersectsBox(c.box)){for(let n=c.start;n<c.end;n+=3)if(X.fromBufferAttribute(r,n),Y.fromBufferAttribute(r,n+1),Z.fromBufferAttribute(r,n+2),v.intersectTriangle(X,Y,Z,!1,C))return!1}}return!0}function Bt(e){let i=N(e.target,e.end),o=l(),t=l(),a;if(e.from){if(ye(e.from),!e.from.hit){e.blocked=!0;return}a=e.from.hit.end.clone()}else{let d=N(e.gun,e.t),c=Ve(e,l());if(!e.game&&D(d,c,e.end)){e.blocked=!0;return}a=M(d,c,c)}let s=e.kind==="shard"?M(i,pe(e,0,l()),l()):a;G(i,s,e.at,e.bias,{local:o,normal:t},e.end);let r;if(e.kind==="prism"){r=[];for(let d=0;d<6;d++){let c=l();G(i,s,H(e.at+(d-2.5)*.115,-.4,.4),e.bias+(d%2?.8:-.8),{local:c,normal:l()},e.end),r.push(c)}}if(e.kind==="shard"){r=[];for(let d=1;d<Ie;d++){let c=pe(e,d,l()),n=l();G(i,M(i,c,l()),H(c.x,-.42,.42),e.bias,{local:n,normal:l()},e.end),r.push(n)}}e.hit={local:o,normal:t,localB:o.clone(),normalB:t.clone(),end:M(i,o,l()),launch:a,mount:-1,twin:l(),...r&&{[e.kind==="shard"?"needles":"spots"]:r,source:s}}}function ye(e){if(e.hit||e.blocked)return;if(!e.game&&e.gun.systems&&(e.kind==="lance"?e.end:e.t)>=e.gun.systems.guns.down){e.blocked=!0;return}if(he.has(e.kind)){Bt(e);return}for(let f of e.overlap||[])ye(f);let i=N(e.gun,e.t),o=N(e.target,e.end),t=l(),a=l(),s=l(),r=l(),d=e.kind==="missile"||e.kind==="gravity",c=-1;e.gun.rank?V.copy(i.pos):M(i,ot,V),e.miss?(t.set(0,0,0),a.set(0,1,0)):e.kind==="flak"||e.intercept?(t.set(0,e.intercept?0:.35,0),a.set(0,1,0)):G(o,V,e.at,e.bias,{local:t,normal:a},e.end,e.deck),e.kind==="lance"?G(o,V,H(e.at+e.side*.154,-.33,.33),e.bias,{local:r,normal:s},e.end):(r.copy(t),s.copy(a));let n=e.interceptPos?.clone()||e.field?.clone()||M(o,r,l());e.miss&&!e.interceptPos&&n.sub(e.miss);let h;if(d){let f=i.model?.ramp;h=i.rank?M(i,f?l(f[0]+.015,f[1]+.006,e.side*(f[2]+.014)):l(.16,.045,e.side*Be[i.f.family].ramp),l()):M(i,l(.22,-.07,e.side*.24),l())}else if(i.rank){let f=i.model;et.copy(i.rot).invert(),xe.subVectors(n,i.pos).applyQuaternion(et).divideScalar(i.length);let p=[];for(let[u,m]of f.pivots.entries()){if(D(i,m,e.t)||i.breach?.guns?.[u]&&e.end>i.breach.time-1.6||e.overlap.some(E=>E.hit?.mount===u))continue;U.subVectors(xe,m).normalize();let{yaw:A,pitch:B}=se(m,U),F=(f.turrets?.[u]===e.kind?6:0)+(e.mount===u%3?4:0)+B-Math.abs(A)*.24+m.z*U.z;p.push({i:u,priority:F})}p.sort((u,m)=>m.priority-u.priority);for(let{i:u}of p){let m=f.pivots[u];if(U.subVectors(xe,m).normalize(),!!tt(f,u,U)){if(e.kind==="lance"){let A=!1;for(let B of[0,.5,1]){let W=e.t+(e.end-e.t)*B,F=N(e.gun,W),E=N(e.target,W);if(M(E,R.lerpVectors(t,r,B),$e),M(F,m,V),U.subVectors($e,V).applyQuaternion(j.copy(F.rot).invert()).normalize(),!tt(f,u,U)){A=!0;break}}if(A)continue}c=u;break}}if(c<0&&e.source&&(c=p[0]?.i??e.overlap.find(u=>u.hit?.mount>=0)?.hit.mount??-1),c<0){e.blocked=!0;return}M(i,f.pivots[c],V);let P=f.barrels?.[c]??f.barrel;h=V.clone().addScaledVector(R.subVectors(n,V).normalize(),i.length*P)}else h=V.clone();let y=l();if(c>=0){let f=i.model.pivots[c],p=se(f,R.subVectors(n,V).applyQuaternion(j.copy(i.rot).invert()));it(i,f,p.yaw,p.pitch,nt,le),y.set(0,0,.0097*i.length).applyQuaternion(le)}e.hit={local:t,normal:a,localB:r,normalB:s,end:n,launch:h,mount:c,twin:y}}function Qt(e){let i=new Map;for(let t of e.events){if(!t.gun.rank||he.has(t.kind))continue;let a=(i.get(t.gun)||[]).filter(s=>s.end+(e.game?1.5:3.1)>=t.t);t.overlap=a,i.set(t.gun,[...a,t])}for(let t of e.events)ye(t);e.impacts??=[];let o=e.impacts.some(t=>!t.hit);for(let t of e.impacts){if(t.hit)continue;let a=N(t.target,t.end),s=l(),r=l();t.contact?zt(a,t.contact,{local:s,normal:r},t.end):G(a,t.source,t.at,0,{local:s,normal:r},t.end),t.hit={local:s,normal:r,localB:s.clone(),normalB:r.clone(),end:M(a,s,l()),launch:t.source,source:t.source,mount:-1,twin:l()}}o&&(e.impacts=e.impacts.filter(t=>{if(!t.scrape)return!0;let a=e.impacts.find(s=>s!==t&&s.contact===t.contact);return a?t.hit.end.distanceTo(a.hit.end)<6:t.hit.end.distanceTo(t.contact)<8})),Oe(e),e.reserved=!0;for(let t of e.kills)t.breakup?.bent&&It(e,t)}function It(e,i){for(let a of e.ships)me(a,i.die);Vt(e,i.die);let o=l(),t=i.rot.clone().invert();i.breakup.bent.aims=i.model.pivots.map((a,s)=>{let r=new q,d=new q;return at(i,s,i.die,o,r,d),{tube:r.premultiply(t),race:d.premultiply(t)}})}function Vt(e,i){if(!e.reserved){Qt(e);for(let o of e.ships)me(o,i)}for(let o of e.ships)o.ion=0,o.orders.length=0,o.strikes.length=0,(o.wounds??=[]).length=0;for(let o=Le(e.events,i-24);o<e.events.length;o++){let t=e.events[o];if(t.t>i+1.6)break;t.end+18<i||t.gun.die<t.t||t.target.die<t.end||t.blocked||(t.gun.rank&&t.hit.mount>=0&&t.t-1.6<=i&&i<=t.end+1.48&&t.gun.orders.push(t),!(t.shield?.deflect||t.miss)&&((t.kind==="ion"||t.kind==="arc"||t.kind==="vortex")&&i>=t.end&&i<t.end+3.1&&(t.target.ion=(i-t.end)*.77+.001),!t.field&&t.target.rank&&i>=t.end&&!D(t.target,t.hit.localB,i)&&(i<t.end+7.5&&t.target.strikes.push(t),t.kind!=="ion"&&t.kind!=="bolt"&&t.kind!=="arc"&&(t.heat=Math.exp(-(i-t.end)*.137)*(1-L(i-t.end,14,18)),t.target.wounds.unshift(t)))))}for(let o of e.impacts){let t=i-o.end;t<0||t>18||o.target.die<=i||o.shield?.deflect||o.kind==="blast"&&o.power<.3||D(o.target,o.hit.localB,i)||(o.heat=Math.exp(-t*.137)*(1-L(t,14,18))*(o.kind==="ram"?1.5:o.power),o.target.wounds.unshift(o))}}function Ft(e,i,o){if(e.kind!=="lance")return o.copy(e.hit.end);let t=L(i,e.t,e.end);return M(e.target,R.lerpVectors(e.hit.local,e.hit.localB,t),o)}var nt=new q,le=new q;function at(e,i,o,t,a,s=nt){let r=e.model.pivots[i];M(e,r,t);let d=e.orders.find(f=>f.hit.mount===i),c=-Math.sign(r.z*r.y)*.48,n=c,h=.105,y=e.breach?.guns?.[i];if(d){Ft(d,o,_),U.subVectors(_,t).applyQuaternion(j.copy(e.rot).invert()).normalize();let f=se(r,U),p=L(o,d.t-1.57,d.t-.08)*(1-L(o,d.end+.09,d.end+1.47));n+=(H(f.yaw,-2.24,2.24)-c)*p,h+=(H(f.pitch,-.17,1.31)-h)*p}if(y){let f=L(o,e.breach.time-1.6,e.breach.time);n+=(y.yaw-n)*f,h+=(y.pitch-h)*f}if(e.systems&&o>=e.systems.guns.down){let f=L(o-e.systems.guns.down,0,1.72);h+=(-.16-h)*f}if(it(e,r,n,h,s,a),d&&o>d.t&&d.kind!=="lance"){let f=o-d.t,p=.014*e.length*Math.min(1,f*38)*Math.exp(-f*6.2);t.addScaledVector(R.copy(yt).applyQuaternion(a),-p)}}function ao(e,i,o,t=0){let a=e.gun;if(!a.rank)return M(a,ot,o);at(a,e.hit.mount,i,o,le);let s=a.model.barrels?.[e.hit.mount]??a.model.barrel;return o.add(R.set(s,0,.0097*t).applyQuaternion(le).multiplyScalar(a.length))}var ro=(e,i,o=0)=>e.shield?.deflect?M(e.target,e.shield.local,i):o>e.end&&o<e.target.die?M(e.target,e.hit.local,i):i.copy(e.hit.end);export{je as a,Xt as b,Yt as c,Zt as d,wt as e,$t as f,eo as g,bt as h,to as i,oo as j,io as k,M as l,no as m,it as n,Vt as o,Ft as p,at as q,ao as r,ro as s};
