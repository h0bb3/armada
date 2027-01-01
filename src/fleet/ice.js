import * as T from 'three';
import {random,vec,stepWorld} from '../world.js';
import {noiseCode} from '../sky.js';
import {where,free} from './field.js';
import {stones} from './rocks.js';
import {stopAt} from '../fireControl.js';

// The ice among the stones (field.js lays them out, rocks.js draws the rest). Light goes
// through it: what comes in on the far side comes out turquoise where a block is thin and
// deep blue where it is thick, and what lies behind it is seen. Its edges are ground to
// frost, old breaks hang inside it like veils, and the floes have cracks down into the
// blue. A ship that blows up beside it, or a shell that a block has stopped, breaks it to
// pieces and a cloud of glitter.
const {min,max,abs,sin,cos,exp,sqrt,floor,PI}=Math;

// ---- the shapes ------------------------------------------------------------------
// Ice breaks along flat planes, so every body is what a handful of them leave, with each
// edge ground off a little. Faces are [x, y, z] in order round their normal.
function cut(faces,n,d){
  const out=[],rim=[];
  for(const f of faces){
    const list=[];
    for(let i=0;i<f.p.length;i++){
      const a=f.p[i],b=f.p[(i+1)%f.p.length],x=a.dot(n)-d,y=b.dot(n)-d;
      if(x<=1e-7)list.push(a);
      if(x<-1e-7&&y>1e-7||x>1e-7&&y<-1e-7){const c=a.clone().lerp(b,x/(x-y));list.push(c);rim.push(c);}
      else if(abs(x)<=1e-7)rim.push(a);
    }
    if(list.length>2)out.push({...f,p:list});
  }
  if(out.length===faces.length&&!rim.length||rim.length<3)return out.length?out:faces;
  const mid=rim.reduce((s,p)=>s.add(p),vec()).multiplyScalar(1/rim.length),u=vec();
  for(const p of rim)if(u.subVectors(p,mid).lengthSq()>1e-8)break;
  u.normalize();const v=vec().crossVectors(n,u),seen=[];
  const round=rim.map(p=>({p,k:Math.atan2(vec().subVectors(p,mid).dot(v),vec().subVectors(p,mid).dot(u))})).sort((a,b)=>a.k-b.k);
  for(const {p} of round)if(!seen.some(q=>q.distanceToSquared(p)<1e-9))seen.push(p);
  if(seen.length>2)out.push({n:n.clone(),p:seen});
  return out;
}
const cube=s=>[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(([x,y,z])=>{
  const n=vec(x,y,z),u=vec(y,z,x),v=vec().crossVectors(n,u);
  return {n,p:[[1,1],[-1,1],[-1,-1],[1,-1]].map(([a,b])=>vec().addScaledVector(n,s).addScaledVector(u,a*s).addScaledVector(v,b*s))};
});
function body(planes,ground,r,at=vec(),turn=new T.Quaternion(),chips=7){
  let faces=cube(2.4);for(const [n,d] of planes)faces=cut(faces,n.normalize(),d);
  const plain=faces,clear=new Map(plain.map(f=>[f,r()]));
  // Every edge once, from the two faces that meet there.
  const edges=[];
  for(const [i,f] of plain.entries())for(const g of plain.slice(0,i)){
    const both=f.p.filter(p=>g.p.some(q=>q.distanceToSquared(p)<1e-8));
    if(both.length>1)edges.push([vec().addVectors(f.n,g.n).normalize(),both[0]]);
  }
  let worn=plain.map(f=>({...f,clear:clear.get(f)}));
  for(const [n,p] of edges)worn=cut(worn,n,n.dot(p)-ground*r.range(.35,1.3));
  // And corners that were knocked off, or the outline of it is drawn with a ruler.
  for(let i=0;i<chips;i++){
    const all=worn.flatMap(f=>f.p),p=r.pick(all),n=askew(p.clone().normalize(),r,.75),far=max(...all.map(q=>q.dot(n)));
    worn=cut(worn,n,far-r.range(.25,1)*ground*2.2);
  }
  const place=list=>list.map(f=>({n:f.n.clone().applyQuaternion(turn),p:f.p.map(p=>p.clone().applyQuaternion(turn).add(at)),clear:f.clear}));
  return [place(worn),place(plain.map(f=>({...f,clear:clear.get(f)})))];
}
const way=r=>vec(r.range(-1,1),r.range(-1,1),r.range(-1,1)).normalize(),askew=(n,r,much)=>n.addScaledVector(way(r),much).normalize();
const some=(n,f)=>Array.from({length:n},(_,i)=>f(i));
// Planes on every side, as evenly as on a ball of wool, or the body has no end.
const around=(r,n,least,most)=>{const k=r()*7;return some(n,i=>{const y=1-2*(i+.5)/n,w=sqrt(1-y*y);return [askew(vec(cos(k+i*2.4)*w,y,sin(k+i*2.4)*w),r,.3),r.range(least,most)];});};
// wide: about how far it goes along each axis, for the way of the light through it.
const makes=[
  // A berg, still square from the glacier it came off.
  {wide:[1,.72,.84],make:r=>[body([...[[1,0,0],[-1,0,0]].map(n=>[askew(vec(...n),r,.24),r.range(.8,.98)]),...[[0,1,0],[0,-1,0]].map(n=>[askew(vec(...n),r,.2),r.range(.52,.66)]),...[[0,0,1],[0,0,-1]].map(n=>[askew(vec(...n),r,.24),r.range(.66,.82)]),
    ...some(7,()=>[way(r),r.range(.72,.94)])],.05,r)]},
  // A splinter off something larger.
  {wide:[1.2,.36,.4],make:r=>[body([...some(6,i=>[askew(vec(r.range(-.1,.1),cos(i*PI/3),sin(i*PI/3)),r,.12),r.range(.28,.42)]),...some(3,i=>[vec(1,cos(i*2.1+1)*.9,sin(i*2.1+1)*.9),r.range(.62,.82)]),...some(3,i=>[vec(-1,cos(i*2.1)*.6,sin(i*2.1)*.6),r.range(.78,1)])],.032,r)]},
  // A floe, with what the pressure has heaved up on it.
  {wide:[1.1,.24,.95],cracks:1,make:r=>{
    const sheet=(size,thick,at,tip)=>body([[askew(vec(0,1,0),r,.05),thick],[askew(vec(0,-1,0),r,.16),thick*1.15],...some(9,i=>{const k=(i+r.range(-.34,.34))*PI/4.5;return [vec(cos(k),r.range(-.5,.16),sin(k)),size*r.range(.72,1)];})],.03,r,at,new T.Quaternion().setFromUnitVectors(vec(0,1,0),askew(vec(0,1,0),r,tip)),9);
    // Three sheets pushed into each other, and along the seam what broke.
    const lie=r.range(0,2*PI),on=(x,y,z)=>vec(x*cos(lie)-z*sin(lie),y,x*sin(lie)+z*cos(lie)),pile=(x,z,size)=>body(around(r,9,size*.45,size),.018,r,on(x,.13+size*.2,z),undefined,3);
    return [sheet(.82,.15,on(-.2,0,.05),.05),sheet(.5,.13,on(.56,.05,-.16),.2),sheet(.4,.11,on(.28,.08,.5),.26),...some(7,i=>pile(.3+r.range(-.11,.11),-.5+i*.15+r.range(-.05,.05),r.range(.05,.13)*(i%3?1:1.5)))];}},
  // Crystals that grew out of one root.
  {wide:[.62,.6,.62],make:r=>some(8,i=>{
    const out=i?way(r):vec(0,1,0);if(out.y<-.35)out.y*=-1;const long=i?r.range(.42,.78):.98,thick=r.range(.11,.2)*(i?1:1.25),turn=new T.Quaternion().setFromUnitVectors(vec(0,1,0),out.normalize());
    return body([...some(6,k=>[vec(cos(k*PI/3),.05,sin(k*PI/3)),thick*r.range(.8,1.1)]),...some(3,k=>[vec(cos(k*2.1+i)*1.1,1,sin(k*2.1+i)*1.1),long*r.range(.6,.7)]),[vec(0,-1,0),.16]],.014,r,vec(),turn,2);})},
  // A chip, for the small ones and for what a larger one breaks into.
  {wide:[.74,.62,.66],make:r=>[body(around(r,11,.42,.86),.05,r)]}];
export const kinds=makes.length,chip=4,floe=2;
// Flat triangles. rim.x is how far it is to the edge of the face, and rim.y how frosted
// the face is by itself: an edge that was ground off is, a fresh break is hardly.
function mesh(parts,wide){
  const position=[],normal=[],rim=[];let reach=0;
  for(const f of parts){
    const mid=f.p.reduce((s,p)=>s.add(p),vec()).multiplyScalar(1/f.p.length),frost=f.clear===undefined?.8:.3*f.clear**2;let inner=Infinity;
    f.p.forEach((a,i)=>{const b=f.p[(i+1)%f.p.length],e=vec().subVectors(b,a),l=e.length();if(l>1e-6)inner=min(inner,vec().subVectors(mid,a).cross(e).length()/l);});
    f.p.forEach((a,i)=>{
      const b=f.p[(i+1)%f.p.length],turn=vec().subVectors(a,mid).cross(vec().subVectors(b,mid)).dot(f.n)>0?[mid,a,b]:[mid,b,a];
      for(const p of turn){position.push(p.x,p.y,p.z);normal.push(f.n.x,f.n.y,f.n.z);rim.push(p===mid?inner:0,frost);reach=max(reach,p.length());}
    });
  }
  return {position,normal,rim,reach,wide};
}
let grown=null;
export const blocks=()=>grown??=makes.map((m,i)=>{const parts=m.make(random('ice/'+i)),levels=[0,1].map(k=>mesh(parts.flatMap(p=>p[k]),m.wide));return {levels,reach:levels[1].reach,cracks:m.cracks??(i?.25:.6)};});

// ---- which of the stones are ice -------------------------------------------------
// The places are those of stones, and a block never reaches farther than the stone it
// stands for, so it keeps as clear of every ship and of the camera as they do. Whole
// clusters are ice, as they were one body once, with some stone in them, and now and then
// a piece has found its way in among the stones.
export function freeze(all,w){
  const r=random(w.seed+'/ice'),shapes=blocks(),much=r.pick([.24,.34,.34,.46,.62]),hearts=new Map();
  for(const s of all.stones)if(s.cluster&&s.r>=(hearts.get(s.cluster)?.r??0))hearts.set(s.cluster,s);
  const icy=new Set(),list=[...hearts.values()];
  for(const s of list)if(r()<much)icy.add(s.cluster);
  // One of the large ones that are near the battle always is.
  const near=list.filter(s=>s.cluster.at.y>-190).sort((a,b)=>b.r-a.r).slice(0,5);
  if(near.length&&!near.some(s=>icy.has(s.cluster)))icy.add(r.pick(near).cluster);
  let slabs=0;
  for(const s of all.stones){
    const heart=s.cluster&&hearts.get(s.cluster)===s,of=s.cluster&&icy.has(s.cluster);
    if(!(heart?of:r()<(of?.8:s.cluster?.05:much*.55)))continue;
    const kind=heart?(s.r>15&&(!slabs||r()<.3)?floe:r()<.82?0:3):s.r<2.2?chip:r.pick([0,0,1,1,3,3,chip,chip,chip,floe]);if(heart&&kind===floe)slabs++;
    const pull=vec(r.range(.86,1.16),r.range(.86,1.16),r.range(.86,1.16)),k=s.reach/(shapes[kind].reach*max(pull.x,pull.y,pull.z));
    Object.assign(s,{ice:kind+1,size:pull.multiplyScalar(k),
      // A floe lies as it drifts, and only rocks. The rest tumble as the stones do.
      ...(kind===floe&&heart?{axis:vec(r.range(-.12,.12),1,r.range(-.12,.12)).normalize()}:{}),
      // The larger the bluer, and one is milkier than another.
      dense:min(2.3,.75+k*.045)*(s.r<5?r.range(.7,2.4):r.range(.85,1.2)),milk:r()**2});
  }
  for(const p of all.puffs)if(icy.has(p.cluster))p.ice=true;
  return all;
}
// Where a shot at the middle of a stone or a block meets it, as it lies at that moment.
const turned=new T.Quaternion();
export function surface(s,t,from){
  const at=where(s,t),o=from.clone().sub(at).applyQuaternion(turned.setFromAxisAngle(s.axis,s.k+t*s.spin).invert()).divide(s.size),d=o.clone().negate();
  const g=s.ice?blocks()[s.ice-1].levels[0]:stones()[s.shape].levels[1],u=vec(),v=vec(),c=vec(),h=vec(),e=vec(),n=(g.index??g.position).length/(g.index?1:3);let least=Infinity;
  const corner=(i,out)=>out.fromArray(g.position,(g.index?g.index[i]:i)*3);
  for(let i=0;i<n;i+=3){
    corner(i,c);corner(i+1,u).sub(c);corner(i+2,v).sub(c);h.crossVectors(d,v);const k=u.dot(h);if(abs(k)<1e-12)continue;
    e.subVectors(o,c);const a=e.dot(h)/k;if(a<0||a>1)continue;e.cross(u);const b=d.dot(e)/k;if(b<0||a+b>1)continue;
    const x=v.dot(e)/k;if(x>0&&x<least)least=x;
  }
  return least<1?from.clone().lerp(at,least):null;
}
// A shell that the rules let a rock stop (e.rock in combat.js) flies to one that lies on
// its way, stone or ice, and bursts on it. Nothing of the battle changes by that.
const nobody=new Set(['driver','vortex','shard','prism','swarm','arc']);
function aimed(all,w,gone){
  const solid=all.stones.filter(s=>s.r>=1.6),p=vec(),gun=vec(),line=vec(),shots=[];
  for(const e of w.events??[]){
    if(!e.source?.rock||!e.miss||!e.gun?.rank||!e.target?.rank||nobody.has(e.kind))continue;
    stepWorld(w,e.end);line.copy(e.target.pos);stepWorld(w,e.t);gun.copy(e.gun.pos);line.sub(gun);
    const long=line.length(),middle=(e.t+e.end)/2,there=k=>e.t+(e.end-e.t)*min(.95,k/long);let best=null,least=Infinity;line.divideScalar(long);
    for(const s of solid){
      where(s,middle,p).sub(gun);const k=p.dot(line);if(k<e.gun.length*.9+s.reach||k>long-e.target.length*.8-s.reach||there(k)>=(gone.get(s)??Infinity))continue;
      // About as far beside the line as a gunner is off the mark, and sooner ice than stone.
      const off=max(0,p.addScaledVector(line,-k).length()-s.reach*.7),far=off/(s.ice?1.6:1)+k*.01;if(off<(s.ice?8:5)+k*.07&&far<least){least=far;best={e,s,t:there(k),from:gun.clone()};}
    }
    if(best)shots.push(best);
  }
  return shots.sort((a,b)=>a.t-b.t);
}
// When a block goes to pieces, and when a large one only sheds its frost. All of it in the
// order in which it happens: nothing hits a block that is no longer there.
export function breaks(all,w,lanes,small){
  const ice=all.stones.filter(s=>s.ice&&s.r>=1.6),p=vec(),q=vec(),events=[],blasts=[],gone=new Map(),hits=new Map();
  // The pieces stay close together, but need some room that no ship comes through.
  const room=new Set(ice.filter(s=>s.r<15&&free({...s,reach:s.reach*2.3},lanes,1)));
  for(const u of w.kills){
    if(!(u.die<w.end))continue;
    stepWorld(w,u.die);const far=u.length*.95+34;q.copy(u.pos);
    for(const {s,d} of ice.map(s=>({s,d:where(s,u.die,p).distanceTo(q)-s.reach})).filter(x=>x.d<far&&x.s.r>=2.2).sort((a,b)=>a.d-b.d).slice(0,small?6:9)){
      const t=u.die+.12+max(0,d)/150;blasts.push({t,s,from:q.clone(),force:1});if(room.has(s))gone.set(s,min(t,gone.get(s)??Infinity));
    }
  }
  const shots=aimed(all,w,gone);stepWorld(w,0);
  for(const h of [...blasts,...shots].sort((a,b)=>a.t-b.t)){
    const {s,t,e,from,force}=h;if(s.broke!==undefined)continue;
    if(e){const at=surface(s,t,from);if(!at||!stopAt(e,at,t)||!s.ice)continue;}
    // A small one goes to pieces, a larger one takes a few, and the largest only lose some.
    const n=e?(hits.get(s)??0)+1:Infinity;hits.set(s,n);
    if(room.has(s)&&n>=(s.r<3.4?1:s.r<6?2:s.r<11?4:Infinity)){s.broke=t;events.push({t,s,from,all:true,force:force??.9});}
    else if(!events.some(o=>o.s===s&&abs(o.t-t)<.6))events.push({t,s,from,force:force?.6:.5});
  }
  // What is left of each, thrown away from where the blow came, and splinters that are
  // soon too far apart to be seen.
  for(const e of events)if(e.all){
    const r=random(`${w.seed}/broken/${e.s.seed}`),away=where(e.s,e.t).sub(e.from).normalize();
    e.s.pieces=some(6+floor(r()*5),()=>{const out=way(r);return {out:out.clone().multiplyScalar(r.range(.25,.5)),go:out.addScaledVector(away,.4).multiplyScalar(r.range(.35,1)),size:r.range(.24,.56),kind:r()<.25?1:chip,axis:way(r),k:r()*6.28,spin:r.range(-2.2,2.2)};}).concat(some(small?9:14,()=>{const out=way(r);return {out:out.clone().multiplyScalar(.5),go:out.addScaledVector(away,.5).multiplyScalar(r.range(1,2.9)),size:r.range(.05,.15),kind:r()<.5?1:chip,axis:way(r),k:r()*6.28,spin:r.range(-9,9),gone:r.range(3.5,8)};}));
  }
  return events;
}
// How far they have flown, in radii of the block: fast at first and then hardly.
const flown=x=>.9*(1-exp(-x*1.3))+.012*x;
// Where a piece is, x seconds after the block broke.
export const astray=(s,piece,x,out)=>out.addScaledVector(piece.out,s.r).addScaledVector(piece.go,s.r*flown(x));

// ---- glitter ---------------------------------------------------------------------
const cold=new T.Color(.55,.86,1),bright=new T.Color(.9,.98,1),sea=new T.Color(.2,.78,.9),mist=new T.Color(.3,.45,.52);
export function glitter(events,all,small){
  const a=vec(),b=vec(),c=vec(),n=small?22:40,table=some(64,(i,r=random('glitter/'+i))=>({out:way(r),far:r.range(.5,2.3),q:r.range(5,13),k:r()*6.28,size:r.range(.1,.34)}));
  // Diamond dust about the large ones, seen only as it turns to the light.
  const dust=all.stones.filter(s=>s.ice&&s.r>9&&s.cluster).slice(0,small?7:12).flatMap((s,j)=>some(small?5:8,i=>({s,...table[(j*11+i)%64],i})));
  return (t,{dot,line})=>{
    for(const m of dust){
      const flash=max(0,sin(t*m.q*.32+m.k*3+m.i))**14;if(flash<.02||m.s.broke<t)continue;
      where(m.s,t,a).addScaledVector(m.out,m.s.reach*(.9+m.far*.28));dot(a,.16+m.size*.8,bright,2.1*flash);
    }
    for(const [j,e] of events.entries()){
      const x=t-e.t,long=e.all?4.6:3;if(x<0)break;if(x>long)continue;
      const R=e.s.r,fade=(1-x/long)**1.4,spread=1-exp(-x*1.05);where(e.s,t,c);
      if(!e.all)c.addScaledVector(a.subVectors(e.from,c).normalize(),R*.7);
      const S=1.1+R*.3;
      if(x<.35)dot(c,S*(2.2+x*9),bright,1.7*e.force*(1-x/.35)**2);
      // The frost that comes off hangs there as a mist, and the crystals in it flash as they
      // turn to the light.
      dot(c,(R*(e.all?1:.6)+1.5)*(.9+2.1*spread),mist,.62*e.force*fade,7,.5,j*3.1+t*.05);
      for(let i=0;i<(e.all?n:n*.6);i++){
        const m=table[(i+j*17)%64],far=R*.4+(R*.7+3)*m.far*spread*(e.all?1:.7),turn=max(0,sin(x*m.q+m.k*5+i))**6;
        a.copy(c).addScaledVector(m.out,far);
        if(i%3===0){b.copy(a).addScaledVector(m.out,-min(far*.6,S*1.5*exp(-x*1.7)+.12));line(a,b,.12+m.size*.5,i%2?cold:sea,(1.3+2.6*turn)*fade,1);}
        else dot(a,.16+m.size*(.6+S*.35),i%3===1?bright:cold,(.5+5.5*turn)*fade);
      }
    }
  };
}

// ---- drawing ---------------------------------------------------------------------
const soak='vec3(1.7,.46,.19)'; // what a length of ice takes of red, green and blue
const vertex=`attribute vec2 rim;attribute vec3 wide;attribute vec4 look,trait;
uniform vec3 sun,burstA,burstB;uniform float wattA,wattB;
varying vec3 n,nl,q,world,into,light,boom;varying vec3 girth;varying vec2 edge;varying vec4 mark,make;varying float deep;
vec3 fire(vec3 p,float w,vec3 at,vec3 m){vec3 d=p-at;float s=dot(d,d)+60.;return vec3(1.,.62,.34)*(.5*w*max(0.,.45+.55*dot(d,m)/sqrt(s))/s);}
void main(){
  mat3 m=mat3(instanceMatrix);vec3 s=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));vec4 p=instanceMatrix*vec4(position,1.);
  n=normalize(m*(normal/s));nl=normal;q=position;world=p.xyz;girth=wide;edge=rim;mark=look;make=trait;
  // The same directions as the block itself has them.
  into=((p.xyz-cameraPosition)*m)/s;light=(sun*m)/sqrt(s);
  boom=min(fire(burstA,wattA,world,n)+fire(burstB,wattB,world,n),vec3(2.4));
  gl_Position=projectionMatrix*viewMatrix*p;deep=gl_Position.w;}`;
const fragment=noiseCode+`uniform vec3 sun,glow,air,bounce,planet;
varying vec3 n,nl,q,world,into,light,boom;varying vec3 girth;varying vec2 edge;varying vec4 mark,make;varying float deep;
// mark: where in the noise it lies, how near it is drawn (0 to 1), from where it thins out
// before the lens, how much it soaks up. make: cracks, milk, grains across, and what a pixel
// is in the measure of the block.
const mat3 tilt=mat3(.8,.36,-.48,-.6,.48,-.64,0.,.8,.6);
float grain(vec3 p,float much,float step){return mix(.5,noise3(p*much),1.-smoothstep(.34,.85,step*much));}
void main(){
  vec3 m=normalize(n),l=normalize(nl),see=normalize(world-cameraPosition),d=normalize(into),sl=normalize(light);
  float seed=mark.x,near=mark.y,broad=.5,grit=.5,fine=.5;
  #ifdef NEAR
  // How much of it a pixel covers. Not from its slopes: there are slopes of what comes of it.
  float step_=make.w/max(.25,abs(dot(m,see)));
  broad=noise3(q*1.9+seed);grit=grain(q+seed,6.7,step_);fine=grain(tilt*q-seed,9.+make.z*.11,step_)*.6+grain(tilt*q.yzx+seed,17.+make.z*.23,step_)*.4;
  // No break is quite flat: it goes in shallow waves.
  vec3 wave=(vec3(broad,grit,noise3(q.zxy*3.1+seed+40.))-.5)*.22*near;
  m=normalize(m+wave);l=normalize(l+wave);
  #endif
  // The way of the light in there, as if it were as round as it is wide, and large enough
  // for this corner of it.
  vec3 go=refract(d,l,.763);if(dot(go,go)<.5)go=d;
  vec3 o=q/girth,k=go/girth;float a=dot(k,k),b=dot(o,k),e=dot(o,o),h=b*b-a*(e-max(1.,e*1.04));
  float far=max(0.,(-b+sqrt(max(0.,h)))/a),thick=max(.06,far)*mark.w*(.62+.76*broad);
  vec3 thin=exp(-thick*${soak});
  vec3 end=q+go*far,out_=normalize(end/(girth*girth)+1e-5);
  float front=max(0.,dot(m,sun)),half_=.5+.5*dot(l,sl),back=max(0.,dot(out_,sl)),along=max(0.,dot(go,sl));
  // What the body gives back is blue where it is thick, and what comes through it from the
  // other side is turquoise where it is thin.
  vec3 body=mix(vec3(.002,.022,.078),vec3(.018,.155,.2),thin.g*thin.g);
  vec3 c=glow*(thin*vec3(.33,.76,.83)*(.12*back+.62*along*along*along*along)+body*(.07+.8*half_*half_))+body*(air*3.+bounce*1.3)+boom*(thin*.6+body);
  float white=0.,split=0.,lip=0.;
  #ifdef NEAR
  // Clouds of bubbles at two depths.
  float milk=smoothstep(.5,.86,noise3((q+go*far*.3)*2.9+seed*1.7))*.6+smoothstep(.52,.84,noise3((q+go*far*.68)*1.9+seed*2.3))*.5;
  milk*=(.25+make.y)*near;c+=milk*glow*(.06+.3*half_)*exp(-thick*.45*${soak})*vec3(.42,.82,.95);
  // Old breaks go through all of it. Inside they are sheets that catch the light, and
  // where one comes to the surface it has opened, down into the blue.
  for(int i=0;i<PLANES;i++){
    float f=float(i)*2.4+seed;vec3 plane=normalize(vec3(sin(f*1.7),cos(f*2.3)*.8*girth.y,sin(f*3.1+1.)));
    float off=.5*sin(f*5.3)*dot(abs(plane),girth),wob=(noise3(q*2.6+f)-.5)*.2+(grit-.5)*.05,on=abs(dot(plane,q)-off+wob);
    float open=make.x*(.35+.65*abs(sin(f*7.7)))*near;
    split=max(split,(1.-smoothstep(.006,.022,on))*open);lip=max(lip,exp(-on*16.)*open);
    float meet=dot(plane,go),s=(off-dot(plane,q))/(abs(meet)<.02?.02:meet);
    if(s>0.&&s<far){
      vec3 at=q+go*s;float sheet=smoothstep(.42,.78,noise3(at*3.7+seed+f))*(.2+.8*(1.-abs(meet)));
      c+=glow*exp(-s*mark.w*${soak})*vec3(.4,.88,1.)*sheet*(.03+.34*half_*half_)*near;white=max(white,sheet*.5*near);
    }
  }
  c=mix(c+glow*lip*(1.-split)*vec3(.02,.17,.2)*half_,vec3(.002,.03,.1)*(.5+half_),split*.9);
  #endif
  // Frost: along every edge, and in patches where it has lain longest.
  float frost=max(1.-smoothstep(0.,.03+.2*grit*fine,edge.x+(fine-.5)*.03),edge.y*(.6+.8*grit));
  frost=clamp(max(frost*(.5+.6*broad),max(lip*.45*fine*2.,smoothstep(.55,.66,broad*.8+grit*.2+(fine-.5)*.16)*(.35+.5*make.x)*(.5+fine))),0.,1.)*(1.-.9*split);
  #ifdef NEAR
  // Snow is rough: the light finds its grain, as it does on the stones.
  float h_=(grit*.5+fine*.36)*frost*near*min(1.6,.1+.0115*(make.z-26.));
  vec3 dx=dFdx(world),dy=dFdy(world),ca=cross(dy,m),cb=cross(m,dx);float det=dot(dx,ca);
  vec3 rough=normalize(abs(det)*m-sign(det)*(dFdx(h_)*ca+dFdy(h_)*cb)+m*1e-7);front=max(0.,dot(rough,sun));
  #endif
  float lit=mix(front,sqrt(front),.25);
  c=mix(c,vec3(.52,.66,.74)*(.55+.75*mix(grit,fine,.6))*(glow*(1.25*lit+.05*half_)+air*1.5+boom+bounce*max(0.,.25+.75*dot(m,planet)))+c*.45,frost*.88);
  // The faces that are smooth mirror the star and the sky.
  float graze=1.-abs(dot(m,see)),f=.025+.5*graze*graze*graze*graze;vec3 mirror=reflect(see,m);float glint=max(0.,dot(mirror,sun));
  c+=glow*(pow(glint,300.)*4.+pow(glint,30.)*.2)*(1.-.85*frost)+f*(1.-frost)*(air*2.6+bounce*.9+glow*.07*smoothstep(0.,1.,mirror.y*.5+.5));
  #ifdef NEAR
  // Some grains of the frost look just this way.
  vec3 cell=q*make.z,id=floor(cell),luck=fract(sin(vec3(dot(id,vec3(12.99,78.23,37.7)),dot(id,vec3(39.35,11.14,83.2)),dot(id,vec3(73.16,52.24,9.15))))*43758.55);
  float spot=1.-smoothstep(.1,.42,length(fract(cell)-.3-.4*luck.zxy));
  c+=glow*pow(max(0.,dot(reflect(see,normalize(m+(luck-.5)*1.3)),sun)),60.)*6.*step(.8,luck.x)*spot*(.1+frost)*near*(1.-smoothstep(.45,1.1,step_*make.z));
  #endif
  // The rest is what lies behind it, in the colour that the ice lets through.
  float through=dot(thin,vec3(.2,.5,.3))*(1.-clamp(frost*1.2+white+split,0.,1.))*(1.-f)*.94;
  float dim=smoothstep(420.,1500.,deep)*.6;
  gl_FragColor=vec4(mix(c,air*.34,dim),1.-through*(1.-dim));
  // Thins out before the lens. Last, for no slope can be asked for after it.
  if(deep<mark.z&&fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))>smoothstep(mark.z*.35,mark.z,deep))discard;
}`;

// Draws the ice of a field, as quarry() draws the stones. uniforms are those of the
// stones: the light is the same. Two models of each kind, and the far ones without any
// noise in them.
export function floes(scene,all,uniforms,small){
  const list=all.stones.filter(s=>s.ice);if(!list.length)return null;
  const common={uniforms,vertexShader:vertex,fragmentShader:fragment,transparent:true,depthWrite:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor};
  const near=new T.ShaderMaterial({...common,defines:{NEAR:'',PLANES:small?2:3}}),plain=new T.ShaderMaterial(common);
  const count=new Map();for(const s of list){const more=(k,n)=>count.set(k,(count.get(k)??0)+n);more(s.ice-1,1);for(const p of s.pieces??[])more(p.kind,1);}
  const meshes=blocks().map((b,kind)=>b.levels.map((g,level)=>{
    const most=count.get(kind);if(!most)return null;
    const geo=new T.BufferGeometry();for(const [k,n] of [['position',3],['normal',3],['rim',2]])geo.setAttribute(k,new T.BufferAttribute(Float32Array.from(g[k]),n));
    geo.setAttribute('wide',new T.BufferAttribute(Float32Array.from({length:g.position.length},(_,i)=>g.wide[i%3]),3));
    for(const k of ['look','trait']){const a=new T.InstancedBufferAttribute(new Float32Array(most*4),4);a.setUsage(T.DynamicDrawUsage);geo.setAttribute(k,a);}
    const o=new T.InstancedMesh(geo,level?plain:near,most);o.instanceMatrix.setUsage(T.DynamicDrawUsage);
    // After everything solid and before the sparks, which it hides if they are behind it.
    o.frustumCulled=false;o.count=0;o.renderOrder=1;scene.add(o);return o;
  }));
  const drawn=meshes.flat().filter(Boolean),p=vec(),turn=new T.Quaternion(),scale=vec(),m=new T.Matrix4(),queue=[],shapes=blocks(),from=small?26:20;let first=true;
  return {
    draw(t,eye,height,bounds){
      for(const o of drawn)o.count=0;
      const wide=height*eye.projectionMatrix.elements[5]/2;let n=0;
      const add=(kind,r,s,axis,k,size)=>{
        const reach=r*1.7;if(!bounds.visible(p,reach))return;
        const deep=bounds.depth(p),px=r*wide/max(1,deep-reach*.6);if(px<.4)return;
        const q=queue[n]??={p:vec(),size:vec()};n++;q.p.copy(p);q.size.copy(size);Object.assign(q,{kind,r,s,axis,k,px,deep});
      };
      for(const s of list){
        where(s,t,p);
        if(t<s.broke||s.broke===undefined){add(s.ice-1,s.r,s,s.axis,s.k+t*s.spin,s.size);continue;}
        const x=t-s.broke,at=p.clone();
        for(const c of s.pieces){const r=s.r*c.size*(c.gone?max(0,1-(x/c.gone)**2):1);if(!r)continue;astray(s,c,x,p.copy(at));add(c.kind,r,s,c.axis,c.k+c.spin*(1-exp(-x*.5))*2+x*c.spin*.16,scale.setScalar(r));}
      }
      // From the back, for one is seen through the other.
      const order=queue.slice(0,n).sort((a,b)=>b.deep-a.deep);
      for(const q of order){
        const o=meshes[q.kind][q.px>from?0:1],i=o.count++,{look,trait}=o.geometry.attributes;
        turn.setFromAxisAngle(q.axis,q.k);m.compose(q.p,turn,q.size);o.setMatrixAt(i,m);
        look.setXYZW(i,q.s.seed,min(1,max(0,q.px/from-1)*1.2),q.s.veil,q.s.dense);trait.setXYZW(i,shapes[q.kind].cracks,q.s.milk,min(190,26+q.r*2.6),q.r/(q.px*q.size.x));
      }
      // One of each far out of sight in the first picture, or the battle stops for the shader
      // when a block first comes near.
      if(first){first=false;for(const level of [0,1]){const o=meshes.find(l=>l)[level];if(!o.count)o.setMatrixAt(o.count++,m.makeTranslation(0,-9e4,0));}}
      for(const o of drawn){o.visible=o.count>0;if(!o.count)continue;for(const b of [o.instanceMatrix,o.geometry.attributes.look,o.geometry.attributes.trait]){b.clearUpdateRanges();b.addUpdateRange(0,o.count*b.itemSize);b.needsUpdate=true;}}
    },
    list:drawn,
    get drawn(){return drawn.map(o=>o.count);},
    dispose(){for(const o of drawn){scene.remove(o);o.geometry.dispose();o.dispose();}near.dispose();plain.dispose();}
  };
}
