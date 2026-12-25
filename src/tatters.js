import * as T from 'three';
import {vec,rackDelays} from './world.js';
import {movePart} from './fracture.js';
import {carried} from './bend.js';
import {removed} from './breach.js';
import {noiseCode} from './sky.js';
import {realHead} from './realism.js';
import {instanceUpload} from './instances.js';
import {pigment} from './hulls.js';

// What a break leaves behind: bands of plating that still hang on, and the
// places where the air of the rooms gets out. The idea is from h0bb3/deform-lab.
// A band is tied to both sides at first and spans the gap. When the gap has
// outgrown it, the far end lets go, recoils and stays bent.
const {exp,sin,cos,abs,min,max,hypot}=Math;
const clamp01=x=>min(1,max(0,x));

// How hot a cut gets. Only where something burned: around the blast, and
// around the fire of each body. The hull shader has the same sums.
export const rackAt=(i,out)=>out.set(.34-i*.171,.058,i%2?.055:-.055);
const rack=vec();
export function hearth(u,g){
  const b=u.breakup,p=g.fire??g.center;
  if(u.failure==='magazine'&&!u.breach?.bow)for(let i=0;i<rackDelays.length;i++){
    rackAt(i,rack);
    if(rack.x>g.center.x-g.half&&rack.x<g.center.x+g.half&&abs(rack.z-g.center.z)<(g.wide??.1)+.03)return [...rack.toArray(),1];
  }
  const lit=g.breaches?.some(s=>s.seed%3)??g.n>90;
  return [p.x,p.y,p.z,lit?.8:0];
}
export function burnt(source,p,[x,y,z,melt]){
  const d=p.distanceToSquared(source),f=(p.x-x)**2+(p.y-y)**2+(p.z-z)**2;
  return min(1,1.15*exp(-d/.036)+melt*exp(-f/.0075));
}
// The glow of a cut, from the seconds since it opened. Dark after about three.
export const glow=t=>1.5*exp(-.62*max(0,t)-.13*max(0,t)**2);
export const heatCode=`
float burnt(vec3 p,vec3 source,vec4 hearth){
  vec3 d=p-source,f=p-hearth.xyz;
  return min(1.,1.15*exp(-dot(d,d)/.036)+hearth.w*exp(-dot(f,f)/.0075));
}`;
export const glowCode='float glow(float t){t=max(0.,t);return 1.5*exp(-.62*t-.13*t*t);}\n';

const across=(id,bit)=>{ // the zone on the other side of a cut
  const col=id>>2,band=id%4;
  if(bit<16)return bit===1<<col?id+4:id-4;
  if(bit===64)return col*4+(band===3?0:3);
  return band===1||band===2?-1:col*4+(bit===16?1:2);
};
// The hull shader frays an open edge: it folds and buckles every corner of the
// plating there. A band has to hold on to the edge as it is drawn, so these
// are the same sums, for the two corners it sits between.
const fray=vec(),phase=vec();
function grip(e,p,row){
  const long=e.a.distanceTo(e.b),k=clamp01(e.a.distanceTo(p)/max(1e-9,long)),n=max(1,e.steps),j=min(n-1,Math.floor(k*n));
  return [0,1].map(end=>{
    const v=vec().lerpVectors(e.a,e.b,(j+end)/n),share=end?k*n-j:1-k*n+j;
    phase.set(v.y*87+v.z*61,v.z*87+v.x*61,v.x*87+v.y*61).addScalar(row*2.39);
    const buckle=vec(sin(phase.x)+.58*sin(phase.y*2.14),sin(phase.y)+.58*sin(phase.z*2.14),sin(phase.z)+.58*sin(phase.x*2.14)),late=.072*buckle.z;
    const to=buckle.multiplyScalar(.008);
    to.x+=.0046*sin(v.x*477+phase.z*3.4+row);to.y+=.0046*sin(v.y*477+phase.x*3.4+row);to.z+=.0046*sin(v.z*477+phase.y*3.4+row);
    return {to:to.multiplyScalar(share),late,fold:share*.012*sin(10*v.x-.65)};
  });
}
// Where the edge at p is drawn. The place without the fraying goes in bare.
const bare=vec();
export function held(u,g,p,at,age,out,plain=bare){
  const bent=!!u.breakup.bent,t=(age-g.start)*(bent?.3:1);
  carried(u,g,p,age,plain);fray.setScalar(0);
  for(const c of at){
    fray.addScaledVector(c.to,T.MathUtils.smoothstep(t+c.late,-.055,.24));
    if(!bent)fray.y+=c.fold*T.MathUtils.smoothstep(t,-.04,.29);
  }
  return out.copy(fray).applyQuaternion(g.q).add(plain);
}
const near=vec(),span=vec();
function closest(edges,p,out){
  let best=null,least=.013**2;
  for(const e of edges){
    span.subVectors(e.b,e.a);
    near.copy(e.a).addScaledVector(span,clamp01(p.clone().sub(e.a).dot(span)/max(1e-9,span.lengthSq())));
    const d=near.distanceToSquared(p);
    if(d<least){least=d;best=e;out.copy(near);}
  }
  return best;
}
// Chooses the bands and the leaks of one wreck, along the cuts that open.
export function tatter(u,r,small){
  const b=u.breakup,{open,host}=b,glass=u.f.family===2,byCut=new Map(),cut=u.breach;
  b.bands=[];b.leaks=[];
  for(const e of u.model.edges){
    if(!(open[e.id]&e.bit))continue;
    const key=e.id*128+e.bit;(byCut.get(key)??byCut.set(key,[]).get(key)).push(e);
  }
  const many=[0,0,1,2,3][u.rank]*(small?.67:1),pace=b.bent?.pace??1.6;
  for(const [key,edges] of byCut){
    const id=key>>7,bit=key&127,other=across(id,bit);
    const beyond=other<0?null:byCut.get(other*128+bit);
    if(!beyond)continue;
    const long=edges.map(e=>e.a.distanceTo(e.b)),total=long.reduce((a,c)=>a+c,0);
    const pick=()=>{let k=r()*total;const i=long.findIndex(l=>(k-=l)<0);return edges[max(0,i)];};
    // Both sides of a cut have a turn, so each gets half.
    const n=many*(bit<16?1:.35),bands=Math.floor(n)+(r()<n%1?1:0),taken=[];
    for(let i=0,left=bands,tries=0;left&&tries<bands*7;tries++){
      const e=pick(),room=e.a.distanceTo(e.b);
      if(room<.013)continue;
      const root=vec().lerpVectors(e.a,e.b,r.range(.2,.8)),mate=vec();
      if(taken.some(p=>p.distanceTo(root)<.03)||cut&&(root.distanceTo(cut.center)<cut.radius+.01||cut.bow&&root.x>cut.center.x))continue;
      const facing=closest(beyond,root,mate);
      if(!facing)continue;
      const a=host[b.at(root,id)],c=host[b.at(mate,other)];
      if(!a||!c||a===c||a.fall||a.radius<.045)continue;
      taken.push(root);
      const along=vec().subVectors(e.b,e.a).normalize(),out=vec().crossVectors(e.normal,along).normalize(),dir=vec().crossVectors(along,out).normalize();
      if(dir.dot(e.normal)<0)dir.negate();
      const start=min(a.start,c.start),hot=burnt(b.source,root,a.hearth??=hearth(u,a));
      if(!i++){
        // One leak for each side, from the widest room behind the plating.
        const reach=min(room*.45,.05);
        b.leaks.push({a,c,root,mate,out,dir,along,reach,start,hot,power:r.range(.55,1)*(bit<16?1:.7),seed:Math.floor(r()*140)});
      }
      left--;
      const beam=r()<.16,len=(r()<.2?r.range(.13,.2):r.range(.055,.13))*(glass?.55:1)*(beam?.8:1);
      const width=min(room*.9,beam?r.range(.0032,.0055):r.range(.013,.034));
      const band={a,c,root,mate,hold:grip(e,root,u.row??0),grab:grip(facing,mate,u.row??0),out,dir,along,start,hot,len,width,thick:beam?width*.8:r.range(.0009,.0018),
        curl:(r()<.78?1:-.45)*r.range(.7,2.5)*(glass?.3:1),lean:r.range(-.45,.45),wring:r.range(-1.3,1.3)*(glass?.3:1),
        seed:r()*50,color:pigment(e.color),pace,snap:Infinity,rest:vec()};
      part(u,band);b.bands.push(band);
    }
  }
}
// When the gap has outgrown the band, and where its end was then.
const p0=vec(),p1=vec(),turn=new T.Quaternion();
function part(u,s){
  const whole=age=>{
    movePart(s.a,age);movePart(s.c,age);
    if(s.a.dead||s.c.dead)return false;
    held(u,s.a,s.root,s.hold,age,p0);held(u,s.c,s.mate,s.grab,age,p1);
    return p1.distanceTo(p0)<=s.len;
  };
  for(let age=s.start;age<14;age+=.08){
    if(whole(age))continue;
    if(s.a.dead)return;
    // The very moment. A blast can carry the gap far past the band in a step.
    let from=max(s.start,age-.08),to=age;
    for(let i=0;i<9;i++){const mid=(from+to)/2;if(whole(mid))from=mid;else to=mid;}
    whole(from);
    s.snap=to;s.rest.subVectors(p1,p0).clampLength(0,s.len).applyQuaternion(turn.copy(s.a.q).invert());
    return;
  }
}

const vertex=`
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
}`;
const fragment=noiseCode+realHead.slice(0,realHead.indexOf('float sunlight(){')).replace('varying float tile;','')+`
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
}`;
// A flat bar with four long sides and a closed far end.
function bar(steps){
  const p=[],index=[],ring=[[-1,-1],[0,-1],[1,-1],[1,1],[0,1],[-1,1]],n=ring.length;
  for(let i=0;i<=steps;i++)for(const [y,z] of ring)p.push(i/steps,y,z);
  for(let i=0;i<steps;i++)for(let j=0;j<n;j++){
    const a=i*n+j,b=i*n+(j+1)%n;index.push(a,b,a+n,b,b+n,a+n);
  }
  const e=steps*n;for(let j=1;j<n-1;j++)index.push(e,e+j,e+j+1);
  const geo=new T.InstancedBufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(index);
  return geo;
}
const place=new T.Matrix4(),size=vec(),P0=vec(),P1=vec(),dir=vec(),out=vec(),wide=vec(),T0=vec(),T1=vec(),W1=vec(),q=vec(),end=vec(),q1=vec();
const tidy=x=>Number.isFinite(x)?x:0;
export function bandLayer(scene,common,fleet,make,most,small,{visible,depth}){
  const geo=bar(small?10:18),names=['root','tip','pull0','pull1','side0','side1','paint'],at={};
  for(const name of names){
    const a=new T.InstancedBufferAttribute(new Float32Array(most*(name==='paint'?3:4)),name==='paint'?3:4);
    a.setUsage(T.DynamicDrawUsage);geo.setAttribute(name,a);at[name]=a;
  }
  const mat=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,side:T.DoubleSide,uniforms:{...common,make:{value:make},
    seam:{value:1},shaded:{value:false},shadeMap:{value:null},shadeLo:{value:vec()},shadeSize:{value:vec(1,1,1)}}});
  const mesh=new T.Mesh(geo,mat);mesh.frustumCulled=false;scene.add(mesh);
  const send=instanceUpload(mesh,Object.values(at));
  let n=0;
  function add(u,s,age){
    const {a,c}=s;
    if(age<s.start||a.dead||n>=most||removed(u,s.root,u.die+age))return;
    const L=u.length;
    place.compose(u.pos,u.rot,size.setScalar(L));
    held(u,a,s.root,s.hold,age,P0,q1);
    if(!visible(end.copy(P0).applyMatrix4(place),s.len*L*1.3))return;
    // A band across the lens is only a grey wall.
    const open=T.MathUtils.smoothstep(depth(end),s.len*L*.35,s.len*L*1.1);
    if(!open)return;
    carried(u,a,q.copy(s.root).addScaledVector(s.dir,-.008),age,dir).sub(q1).normalize().negate();
    carried(u,a,q.copy(s.root).addScaledVector(s.out,.008),age,out).sub(q1);
    out.addScaledVector(dir,-out.dot(dir)).normalize();wide.crossVectors(dir,out);
    let long=s.len,twist=0,tied=0;
    if(age<s.snap&&!c.dead){
      held(u,c,s.mate,s.grab,age,P1,q1);
      const gap=P1.distanceTo(P0),slack=max(0,min(s.len,gap*1.22+.006)-gap);
      long=gap+slack;tied=2;
      T0.copy(dir).multiplyScalar(gap*.9).addScaledVector(out,slack*2.2);
      carried(u,c,q.copy(s.mate).addScaledVector(s.dir,.008),age,T1).sub(q1).normalize();
      P1.addScaledVector(T1,.009);T1.multiplyScalar(gap*.9).addScaledVector(out,-slack*2.2);
      W1.copy(wide);
    }else{
      const t=(age-s.snap)*s.pace*.62,k=exp(-1.9*t);
      const bend=s.curl*(1-exp(-1.15*t))+.2*exp(-.55*t)*sin(3.6*t+s.seed),f=abs(bend)<.02?.02:bend;
      P1.copy(dir).multiplyScalar(s.len*sin(f)/f).addScaledVector(out,s.len*(1-cos(f))/f).addScaledVector(wide,s.len*s.lean*(1-k)*.6);
      P1.lerp(q.copy(s.rest).applyQuaternion(a.q),k).add(P0);
      T0.copy(dir).multiplyScalar(s.len*(1-.25*k));
      T1.copy(dir).multiplyScalar(s.len*cos(f)).addScaledVector(out,s.len*sin(f)).addScaledVector(wide,s.len*s.lean*.8);
      twist=s.wring*(1-k);
      W1.copy(wide).multiplyScalar(cos(twist)).addScaledVector(q.crossVectors(T1,wide).normalize(),sin(twist));
    }
    // Its root goes on a little way under the plating.
    P0.addScaledVector(dir,-.009).addScaledVector(out,-.0012);
    const heat=s.hot*glow(age-s.start),k=min(1,(age-s.start)*s.pace*3);
    const grid=max(.9,.27*L**.62),i=n++;
    P0.applyMatrix4(place);P1.applyMatrix4(place);
    for(const v of [T0,T1])v.multiplyScalar(L).applyQuaternion(u.rot);
    wide.applyQuaternion(u.rot);W1.applyQuaternion(u.rot);
    at.root.setXYZW(i,P0.x,P0.y,P0.z,s.width*L*k*open);
    at.tip.setXYZW(i,P1.x,P1.y,P1.z,s.thick*L*k*open);
    at.pull0.setXYZW(i,T0.x,T0.y,T0.z,s.seed);
    at.pull1.setXYZW(i,T1.x,T1.y,T1.z,heat);
    at.side0.setXYZW(i,wide.x,wide.y,wide.z,long*grid);
    at.side1.setXYZW(i,tidy(W1.x),tidy(W1.y),tidy(W1.z),tied+min(1,(age-s.start)*s.pace*.7));
    at.paint.setXYZ(i,s.color.r,s.color.g,s.color.b);
  }
  return {update(t){
    n=0;
    for(const u of fleet){
      const age=t-u.die;
      if(age<=0)continue;
      if(t>u.depart||!visible(u.pos,u.length*1.6))continue;
      for(const s of u.breakup.bands)add(u,s,age);
    }
    geo.instanceCount=n;send(n);
  },get count(){return n;},dispose(){scene.remove(mesh);geo.dispose();mat.dispose();}};
}
