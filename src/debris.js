import {MathUtils,Quaternion,Vector3} from 'three';
import {driftShip} from './world.js';
import {movePart} from './fracture.js';
import {ballast,lattice} from './ballast.js';
const {clamp}=MathUtils,vec=(x,y,z)=>new Vector3(x,y,z);

// Battles marked "4-" and up: the large sections of a wreck have weight. They knock
// into each other and into ships that are still flying. The whole course of
// events is worked out once, in time order, and kept as a few changes of
// velocity and spin per section. movePart() stays a function of time alone,
// so a seek, the camera and the fighters all see the same collision.
export const crumbles=seed=>/^[4-6]-/.test(seed);
const step=.25,heavy=4.6,smallest=2.1,bounce=.28,grip=.22,fastest=1.15,quickest=1.5;

// Balls that fill the measured volume of the hull, from tools/ballast.mjs.
function balls(u,list){
  // The arms of the organic hulls follow the span of the fleet.
  const wide=u.f.family===1?u.f.arm/.98:1;
  return list.map(b=>({cell:b.cell,at:vec(b.x,b.y,b.z*wide),r:b.r}));
}
const weigh=(list,length)=>list.reduce((sum,b)=>sum+b.r**3,0)*4.2*length**3;

const spin=new Quaternion(),before=vec(),arm=vec(),armB=vec(),turn=vec(),other=vec(),speed=vec(),speedB=vec(),n=vec(),slide=vec(),spot=vec(),spotB=vec(),lever=vec();
// The place of a section and of its balls, in the world.
function place(s,t){
  const {u,g}=s,L=u.length;
  s.now.copy(movePart(g,t-u.die)).multiplyScalar(L).applyQuaternion(s.rot).add(s.base).addScaledVector(s.way,t-u.die);
  s.q.copy(s.rot).multiply(g.q);
  return s.now;
}
const ball=(s,b,out)=>out.copy(b.at).sub(s.g.center).multiplyScalar(s.u.length).applyQuaternion(s.q).add(s.now);
function motion(s,t,v,w){
  place(s,t-.02);before.copy(s.now);spin.copy(s.q).invert();
  place(s,t);v.subVectors(s.now,before).divideScalar(.02);
  spin.premultiply(s.q);if(spin.w<0)spin.set(-spin.x,-spin.y,-spin.z,-spin.w);
  w.set(spin.x,spin.y,spin.z).multiplyScalar(2/.02);
}
// How deep a section is in another one or in a whole ship. n points towards
// the section, weighed over every place where the two touch.
const sum=vec(),touch=[];
function overlap(a,rows,q,L,center,out){
  let deep=0;
  sum.setScalar(0);out.at.setScalar(0);
  spin.copy(q).invert();let weight=0,inside=0;
  // Leave out what the section cannot reach.
  touch.length=0;spot.subVectors(a.now,center).applyQuaternion(spin);
  for(const b of rows){
    const x=spot.x-b.at.x*L,y=spot.y-b.at.y*L,z=spot.z-b.at.z*L,far=a.reach+b.r*L;
    if(x*x+y*y+z*z<far*far)touch.push(b);
  }
  if(!touch.length)return 0;
  for(const p of a.balls){
    ball(a,p,spot).sub(center).applyQuaternion(spin);
    const r=p.r*a.u.length;let under=0;
    for(const b of touch){
      const x=spot.x-b.at.x*L,y=spot.y-b.at.y*L,z=spot.z-b.at.z*L,reach=r+b.r*L,d2=x*x+y*y+z*z;
      if(d2>=reach*reach)continue;
      const d=Math.sqrt(d2)||1e-6,over=reach-d,f=over/d;
      deep=Math.max(deep,over);under=Math.max(under,over);weight+=over;
      sum.x+=x*f;sum.y+=y*f;sum.z+=z*f;
      const k=over*(b.r*L-over*.5)/d;
      out.at.x+=b.at.x*L*over+x*k;out.at.y+=b.at.y*L*over+y*k;out.at.z+=b.at.z*L*over+z*k;
    }
    if(under>r)inside++;
  }
  out.buried=inside/a.balls.length;
  if(!deep)return 0;
  if(sum.lengthSq()<1e-8)sum.set(0,1,0);
  out.n.copy(sum).normalize().applyQuaternion(q);
  out.at.divideScalar(weight).applyQuaternion(q).add(center);
  return deep;
}
const between=(a,b,out)=>overlap(a,b.balls,b.q,b.u.length,spotB.copy(b.g.center).multiplyScalar(-b.u.length).applyQuaternion(b.q).add(b.now),out);
const against=(s,ship,hull,out)=>overlap(s,hull,ship.rot,ship.length,ship.pos,out);
// The change of speed along the normal: a bounce, and for hulls that are
// already wedged into each other a push that parts them.
const part=(closing,deep)=>closing+Math.max(closing*bounce,Math.min(6,deep*.8));
// Pass on momentum and spin. Kept in the frame of the wreck it belongs to.
// No section ends up spinning like a top, and one that rattles about in a
// gap loses its spin to the walls.
const pace=vec(),whirl=vec();
function knock(s,t,push,at,calm){
  const {u,g}=s;
  lever.subVectors(at,s.now);
  turn.crossVectors(lever,push).multiplyScalar(s.mass/s.inertia).clampLength(0,fastest);
  motion(s,t,pace,whirl);
  if(calm)turn.copy(whirl).multiplyScalar(.4);
  else turn.add(whirl).clampLength(0,Math.max(quickest,whirl.length()));
  s.last=t;
  spin.copy(s.rot).invert();
  const axis=turn.clone().applyQuaternion(spin),rate=axis.length();
  (g.hits??=[]).push({at:t-u.die,dv:push.clone().applyQuaternion(spin).divideScalar(u.length),axis:axis.normalize(),rate,q:g.q.clone()});
}

// hit(ship,section,...) hands a blow over to the ship. It answers with the
// ships that were lost to it, whose wrecks then join in.
export function debris(w,{until,hit}){
  w.crashes=[];
  const sections=[],waiting=[...w.kills].sort((a,b)=>a.die-b.die),ships=w.ships.filter(u=>u.rank);
  const parted=new Set(),rest=new Map(),wedged=new Map(),tries=new Map(),found={n:vec(),at:vec()},hulls=new Map(ships.map(u=>[u,balls(u,lattice(u))])),spans=new Map([...hulls].map(([u,list])=>[u,Math.max(...list.map(b=>b.at.length()+b.r))*u.length])),weights=new Map(ships.map(u=>[u,weigh(balls(u,ballast(u)),u.length)]));
  let count=0;
  function enter(u){
    if(u.breakup.core||u.breach)return;
    driftShip(u,u.die);
    const all=balls(u,ballast(u)),rot=u.rot.clone(),base=u.pos.clone(),way=(u.wake??u.vel).clone();
    for(const k of u.knocks??[])way.add(k.push);
    for(const g of u.breakup.parts){
      const list=all.filter(b=>u.breakup.cells[b.cell]===g);
      if(!list.length)continue;
      const reach=Math.max(...list.map(b=>b.at.distanceTo(g.center)+b.r))*u.length;
      if(reach<smallest)continue;
      const mass=weigh(list,u.length);
      sections.push({id:count++,u,g,rot,base,way,balls:list,reach,mass,inertia:mass*(reach*.58)**2,big:reach>=heavy,last:0,now:vec(),q:new Quaternion()});
    }
  }
  const first=waiting[0]?.die??Infinity;
  for(let t=Math.ceil(first/step)*step;t<until;t+=step){
    while(waiting.length&&waiting[0].die<=t)enter(waiting.shift());
    for(const s of sections)place(s,t);
    for(let i=0;i<sections.length;i++){
      const a=sections[i],age=t-a.u.die;
      if(!a.big||age<a.g.start+.7)continue;
      for(let j=0;j<i;j++){
        const b=sections[j];if(!b.big)continue;
        const dx=a.now.x-b.now.x,dy=a.now.y-b.now.y,dz=a.now.z-b.now.z,far=a.reach+b.reach;
        if(dx*dx+dy*dy+dz*dz>far*far){if(a.u===b.u)parted.add(a.id*4096+b.id);continue;}
        if(t-b.u.die<b.g.start+.7)continue;
        const key=a.id*4096+b.id;
        const deep=between(a,b,found);
        // Neighbours start out in contact. They count once they have parted.
        if(a.u===b.u&&!parted.has(key)){if(!deep)parted.add(key);continue;}
        if(deep)collide(a,b,t,deep);
      }
    }
    for(const u of ships){
      if(t<u.arrive+1||t>=u.die||t>=u.depart)continue;
      let ready=false;
      for(const s of sections){
        if(t-s.u.die<s.g.start+.7)continue;
        if(!ready){driftShip(u,t);ready=true;}
        if(!s.big&&u.rank<2)continue;
        const far=s.reach+spans.get(u);
        if(s.now.distanceToSquared(u.pos)>far*far)continue;
        const key='s'+s.id+'/'+u.id;
        const deep=against(s,u,hulls.get(u),found);
        if(!deep){wedged.delete(key);continue;}
        strike(s,u,t,key,deep);
      }
    }
  }
  // Find the instant of contact inside the step.
  function meet(t,test){
    if(test(t-step))return test(t),t; // still in contact since the last look
    let lo=t-step,hi=t;
    for(let i=0;i<5;i++){const mid=(lo+hi)/2;if(test(mid))hi=mid;else lo=mid;}
    test(hi);return hi;
  }
  // The first moment after since, inside the step, when the two still touch. A
  // second blow has to see the motion that the first one left behind.
  function moment(t,since,test){
    const hit=meet(t,test);
    if(hit>=since)return hit;
    return test(since)?since:null;
  }
  function collide(a,b,t,deep){
    const since=Math.max(a.u.die+a.g.start+.05,b.u.die+b.g.start+.05,a.last+.03,b.last+.03);
    const at=moment(t,since,x=>{place(a,x);place(b,x);return between(a,b,found)>0;});
    if(at===null){place(a,t);place(b,t);return;}
    n.copy(found.n);
    motion(a,at,speed,turn);speed.add(slide.crossVectors(turn,arm.subVectors(found.at,a.now)));
    motion(b,at,speedB,other);speedB.add(slide.crossVectors(other,armB.subVectors(found.at,b.now)));
    speed.sub(speedB);
    const closing=-speed.dot(n),leave=part(closing,deep);
    if(leave>.12){
      const j=leave/(1/a.mass+1/b.mass+lever.crossVectors(arm,n).lengthSq()/a.inertia+turn.crossVectors(armB,n).lengthSq()/b.inertia);
      slide.copy(speed).addScaledVector(n,closing).clampLength(0,leave).multiplyScalar(-grip);
      const push=n.clone().add(slide.divideScalar(leave)).multiplyScalar(j);
      knock(a,at,push.clone().divideScalar(a.mass),found.at);
      knock(b,at,push.clone().divideScalar(-b.mass),found.at);
      const size=Math.min(a.reach,b.reach);
      const key=a.id*4096+b.id,fresh=(rest.get(key)??0)<=at;
      rest.set(key,at+.9);
      if(fresh&&closing>.5)w.crashes.push({t:at,at:found.at.clone(),normal:n.clone(),drift:speedB.clone().addScaledVector(speed,.5),
        a:a.u,b:b.u,partA:a.g,partB:b.g,size,closing,power:clamp(.16+closing*.07+size*.006,.16,1)});
    }
    place(a,t);place(b,t);
  }
  function strike(s,u,t,key,deep){
    const since=Math.max(s.u.die+s.g.start+.05,u.arrive+1,s.last+.03);
    const at=moment(t,since,x=>{place(s,x);driftShip(u,x);return against(s,u,hulls.get(u),found)>0;});
    if(at===null){place(s,t);driftShip(u,t);return;}
    n.copy(found.n);
    // Inside a hull the nearest walls point every way. A section that is
    // stuck there leaves straight out from the keel, always the same way.
    const stuck=wedged.get(key);
    if(!stuck){
      spin.copy(u.rot).invert();
      const out=s.now.clone().sub(u.pos).applyQuaternion(spin);
      out.x-=clamp(out.x,-.4*u.length,.4*u.length);
      if(out.lengthSq()<.01)out.set(0,1,0);
      wedged.set(key,out.normalize());
    }else if(found.buried>.6)n.copy(stuck).applyQuaternion(u.rot);
    motion(s,at,speed,turn);speed.add(slide.crossVectors(turn,arm.subVectors(found.at,s.now)));
    speed.sub(u.vel);
    const met=tries.get(key),count=met&&at-met.t<4?met.count+1:1,calm=count>4;
    tries.set(key,{t:at,count});
    const closing=-speed.dot(n),weight=weights.get(u);
    const leave=calm&&found.buried<=.6?closing+Math.min(1.5,deep*.4):part(closing,deep);
    if(leave>.12){
      const j=leave/(1/s.mass+1/weight+lever.crossVectors(arm,n).lengthSq()/s.inertia);
      slide.copy(speed).addScaledVector(n,closing).clampLength(0,leave).multiplyScalar(-grip);
      const push=n.clone().add(slide.divideScalar(leave)).multiplyScalar(j);
      knock(s,at,push.clone().divideScalar(s.mass),found.at,calm);
      const fresh=(rest.get(key)??0)<=at;
      rest.set(key,at+1.4);
      for(const lost of hit(u,s,at,{contact:found.at.clone(),push:push.divideScalar(-weight),closing,fresh:fresh&&closing>.5,share:s.mass/weight})){
        if(!waiting.includes(lost))waiting.push(lost);
        waiting.sort((a,b)=>a.die-b.die);
      }
    }
    place(s,t);driftShip(u,t);
  }
  // Several pieces of one wreck can land together. They make one blow.
  const seen=new Map();
  w.crashes=w.crashes.sort((a,b)=>b.power-a.power).filter(c=>{
    const list=seen.get(c.a)??[];seen.set(c.a,list);
    return list.every(t=>Math.abs(t-c.t)>.08)&&!!list.push(c.t);
  }).sort((a,b)=>a.t-b.t);
}
