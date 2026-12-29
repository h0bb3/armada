import * as T from 'three';
import {vec} from './world.js';

// The field is a shell of separate glass plates. A relaxed Voronoi mesh on
// the ellipsoid gives mostly hexagons of equal size, also around the bow and
// stern where a projected honeycomb would smear.
const golden=Math.PI*(3-Math.sqrt(5));
const cache=new Map();
export function plateShell(radii,count=620){
  const key=[...radii.toArray(),count].join();
  if(cache.has(key))return cache.get(key);
  const {x:a,y:b,z:c}=radii,p=[],n=vec(),u=vec(),v=vec(),d=vec();
  const wide=620/count,half=.1*Math.sqrt(wide);
  // Seed by surface area along the hull, then relax tangentially.
  const area=[0];
  for(let i=1;i<=256;i++){
    const th=(i-.5)/256*Math.PI,r=Math.sin(th);
    area.push(area[i-1]+r*Math.hypot(a*r,(b+c)/2*Math.cos(th)));
  }
  for(let i=0,j=1;i<count;i++){
    const target=(i+.5)/count*area[256];
    while(area[j]<target)j++;
    const th=(j-1+(target-area[j-1])/(area[j]-area[j-1]))/256*Math.PI,phi=i*golden;
    p.push(vec(Math.cos(th),Math.sin(th)*Math.cos(phi),Math.sin(th)*Math.sin(phi)).multiply(radii));
  }
  // The golden spiral is ordered along the hull. Search a window of it.
  const near=()=>p.map((q,i)=>{
    const found=[];
    for(let j=Math.max(0,i-90);j<Math.min(count,i+91);j++){
      const o=p[j],k=(q.x-o.x)**2+(q.y-o.y)**2+(q.z-o.z)**2;
      if(j!==i&&k<.027*wide)found.push([k,j]);
    }
    return found.sort((x,y)=>x[0]-y[0]).slice(0,13).map(x=>x[1]);
  });
  // Clip a square in the tangent plane by the bisector of every neighbour.
  function cell(i,list){
    n.copy(p[i]).divide(radii).divide(radii).normalize();
    u.set(0,1,0);if(Math.abs(n.y)>.8)u.set(0,0,1);
    u.cross(n).normalize();v.crossVectors(n,u);
    let poly=[[-half,-half],[half,-half],[half,half],[-half,half]];
    for(const j of list){
      d.subVectors(p[j],p[i]);
      const x=d.dot(u),y=d.dot(v),k=(x*x+y*y)/2,next=[];
      for(let m=0;m<poly.length;m++){
        const s=poly[m],e=poly[(m+1)%poly.length];
        const f=k-s[0]*x-s[1]*y,g=k-e[0]*x-e[1]*y;
        if(f>=0)next.push(s);
        if(f*g<0)next.push([s[0]+(e[0]-s[0])*f/(f-g),s[1]+(e[1]-s[1])*f/(f-g)]);
      }
      poly=next;
    }
    return poly;
  }
  let list;
  for(let pass=0;pass<12;pass++){
    if(pass%4===0)list=near();
    for(let i=0;i<count;i++){
      const poly=cell(i,list[i]);
      let sum=0,x=0,y=0;
      for(let m=0;m<poly.length;m++){
        const s=poly[m],e=poly[(m+1)%poly.length],k=s[0]*e[1]-e[0]*s[1];
        sum+=k;x+=(s[0]+e[0])*k;y+=(s[1]+e[1])*k;
      }
      p[i].addScaledVector(u,x/(3*sum)).addScaledVector(v,y/(3*sum)).divide(radii).normalize().multiply(radii);
    }
  }
  list=near();
  const centre=[],offset=[],edge=[],index=[];
  for(let i=0;i<count;i++){
    const poly=cell(i,list[i]);
    const id=(Math.sin(i*127.1)*43758.5453)%1,seed=Math.abs(id);
    const hub=edge.length/2,put=(x,y,rim)=>{
      centre.push(p[i].x,p[i].y,p[i].z);
      offset.push(u.x*x+v.x*y,u.y*x+v.y*y,u.z*x+v.z*y);edge.push(rim,seed);
    };
    put(0,0,0);
    for(let m=0;m<poly.length;m++){
      put(...poly[m],1);index.push(hub,hub+1+m,hub+1+(m+1)%poly.length);
    }
  }
  const shell={centre:new Float32Array(centre),offset:new Float32Array(offset),edge:new Float32Array(edge),index:new Uint16Array(index)};
  cache.set(key,shell);
  return shell;
}

// All motion is a function of the time since the hit, so a seek and an
// uninterrupted run agree. Every plate moves as one rigid piece.
const vertexShader=`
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
}`;
const fragmentShader=`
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
}`;
const sizes={strike:3,origin:3,ink:3,tint:3,radii:3,wave:4,style:4};
// Every fleet has its own skin, but they share contacts, charge and timing:
// one instance per hit, collapse or restart. A skin is a geometry in hull
// lengths and a pair of shaders reading the attributes in "sizes".
export function fieldLayer(scene,{geometry,...shaders},radii,limit,lean,visible,quiet=false){
  for(const [key,n] of Object.entries(sizes)){
    geometry.setAttribute(key,new T.InstancedBufferAttribute(new Float32Array(limit*n),n).setUsage(T.DynamicDrawUsage));
  }
  const mat=new T.ShaderMaterial({...shaders,uniforms:{...shaders.uniforms,intensity:{value:1},lean:{value:+lean},quiet:{value:+quiet}},transparent:true,
    blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,forceSinglePass:true});
  const mesh=new T.InstancedMesh(geometry,mat,limit);
  mesh.frustumCulled=false;mesh.renderOrder=8;scene.add(mesh);
  const attrs=geometry.attributes,matrix=new T.Matrix4(),scale=vec();
  const dynamic=[mesh.instanceMatrix,...Object.keys(sizes).map(k=>attrs[k])];
  // The first frame draws one unlit shell behind the title, so that the
  // shader is ready before the first hit.
  let primed=false,total=0;
  attrs.radii.setXYZ(0,radii.x,radii.y,radii.z);attrs.strike.setX(0,radii.x);
  attrs.wave.setX(0,-1);attrs.style.setW(0,1);
  return {
    reset(low){total=mesh.count=0;mat.uniforms.intensity.value=quiet?.6:low?.72:1;mat.uniforms.lean.value=+(lean||low);},
    add(u,p,from,age,mode,charge,beam,energy,health,seed,reach,tint){
      // Allow the full displacement of a collapsing plate or sprung hoop.
      if(total++>=limit||!visible(u.pos,u.length*(mode===1?1.8:1.2)))return;
      // The shell of a broad ship is the same one, drawn out sideways.
      const i=mesh.count++,c=u.f.color,k=(u.fieldSize?.z??radii.z)/radii.z;
      mesh.setMatrixAt(i,matrix.compose(u.pos,u.rot,scale.set(u.length,u.length,u.length*k)));
      attrs.strike.setXYZ(i,p.x,p.y,p.z/k);attrs.origin.setXYZ(i,from.x,from.y,from.z/k);
      attrs.ink.setXYZ(i,c.r,c.g,c.b);attrs.tint.setXYZ(i,tint.r,tint.g,tint.b);
      attrs.radii.setXYZ(i,radii.x,radii.y,radii.z);
      attrs.wave.setXYZW(i,age,mode,charge,beam);
      attrs.style.setXYZW(i,energy,health,seed,reach);
    },
    upload(){
      if(!primed&&!mesh.count)mesh.count=1;
      primed=true;mesh.visible=mesh.count>0;
      if(!mesh.count)return;
      for(const a of dynamic){
        a.clearUpdateRanges();a.addUpdateRange(0,mesh.count*a.itemSize);a.needsUpdate=true;
      }
    },
    dispose(){scene.remove(mesh);geometry.dispose();mesh.dispose();mat.dispose();}
  };
}
export function plateSkin(radii,count){
  const shell=plateShell(radii,count),geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.BufferAttribute(shell.centre,3));
  geometry.setAttribute('offset',new T.BufferAttribute(shell.offset,3));
  geometry.setAttribute('edge',new T.BufferAttribute(shell.edge,2));
  geometry.setIndex(new T.BufferAttribute(shell.index,1));
  return {geometry,vertexShader,fragmentShader,uniforms:{paneScale:{value:32*Math.sqrt(count/620)}}};
}
