import * as T from 'three';
import {course,clamp,smoothstep,vec} from './world.js';
import {iron,steel,carbon,brass} from './paint.js';
import {removed} from './breach.js';

// Reaction control. The jets answer the motion the ship really makes: the
// course is a function of time, so its angular and linear acceleration give
// the couple and the push that the thrusters have to deliver.
const slabs=[.36,-.36];
// Drop a ray on the hull built so far. Boxes around each part cut the work.
function drop(yard,origin,dir){
  const ray=new T.Ray(origin,dir),a=vec(),b=vec(),c=vec(),hit=vec(),p=yard.p;
  let best=Infinity;
  for(const {box,start,end} of yard.solids){
    if(!ray.intersectsBox(box))continue;
    for(let i=start*3;i<end*3;i+=9){
      a.fromArray(p,i);b.fromArray(p,i+3);c.fromArray(p,i+6);
      if(ray.intersectTriangle(a,b,c,false,hit))best=Math.min(best,origin.distanceTo(hit));
    }
  }
  return best;
}
export function fitThrusters(yard,f,rank){
  const jets=yard.thrusters=[],size=[0,.0125,.0105,.0095,.0085][rank];
  const place=(x,y,z,dx,dy,dz)=>{
    // Curved hulls leave gaps. Search inwards along the keel for plating.
    const dir=vec(dx,dy,dz),back=dir.clone().negate();
    let p;
    for(const [k,off] of [[1,0],[1,.025],[1,-.025],[.86,0],[.86,-.03],[.7,0],[.7,.03],[.55,0],[.55,-.03],[.4,0]]){
      const from=vec(x*k,y+(dy?0:off),z+(dz||dx?0:off)).addScaledVector(dir,.8),d=drop(yard,from,back);
      if(d<.8){p=from.addScaledVector(dir,-d);break;}
      if(dx)return;
    }
    if(!p)return;
    jets.push(Object.assign(p.addScaledVector(dir,size*.9),{dx,dy,dz,size}));
  };
  for(const x of slabs)for(const s of [-1,1]){
    place(x,0,0,0,0,s);
    for(const z of [-.03,.03])place(x*.94,0,z,0,s,0);
  }
  for(const s of [-1,1])for(const up of [1,-1])place(-.12,0,s*.075,0,up,0);
  for(const s of [-1,1])place(0,0,s*.035,1,0,0);
  // Housings go on last, so that no jet sits on another jet's block.
  const c=[steel,brass,0x3d3b50][f.family];
  for(const {x,y,z,dx,dy,dz} of jets){
    const k=size,at=-.9*k,X=x+dx*at,Y=y+dy*at,Z=z+dz*at;
    if(dx){yard.box(X-k,Y,Z,k*3.4,k*1.7,k*1.7,c,.6);yard.box(X+k*.75,Y,Z,k*.3,k,k,carbon,.6);continue;}
    yard.box(X,Y,Z,k*4.6,k*(dy?1.3:2),k*(dz?1.3:2),c,.6);
    for(const i of [-1,0,1])yard.box(X+i*k*1.35,Y+dy*k*.62,Z+dz*k*.62,k*.95,k*(dy?.5:1.2),k*(dz?.5:1.2),i?iron:carbon,.55);
  }
}

const step=.25;
const before={pos:vec(),vel:vec(),rot:new T.Quaternion()},now={pos:vec(),vel:vec(),rot:new T.Quaternion()},after={pos:vec(),vel:vec(),rot:new T.Quaternion()};
const turn=new T.Quaternion();
function pose(u,t,slot){
  const probe=u.probe??=Object.assign(Object.create(u),{});
  Object.assign(probe,slot);course(probe,t);
}
function spin(a,b,out){
  turn.copy(a.rot).invert().multiply(b.rot);
  return out.set(turn.x,turn.y,turn.z).multiplyScalar((turn.w<0?-2:2)/step);
}
const w0=vec();
// Couple and push in ship axes. One is a hard but ordinary manoeuvre.
export function helm(u,t,out){
  pose(u,t-step,before);pose(u,t,now);pose(u,t+step,after);
  spin(before,now,w0);spin(now,after,out.couple).sub(w0).divideScalar(step);
  out.push.copy(after.pos).add(before.pos).addScaledVector(now.pos,-2).divideScalar(step*step)
    .applyQuaternion(turn.copy(now.rot).invert());
  out.couple.divideScalar(.0065);out.push.divideScalar(1.5);
  return out;
}
// Above this the pulses run together into one steady burn.
const steady=.874;
// Force is opposite to the exhaust. Torque is arm times force.
export function wanted({x,y,z,dx,dy,dz},{couple,push}){
  return smoothstep(-(couple.x*(y*dz-z*dy)*9+couple.y*(z*dx-x*dz)*2.8+couple.z*(x*dy-y*dx)*2.8)
    -(push.x*dx+push.y*dy+push.z*dz)*.55,.12,1);
}
export const demand=()=>({couple:vec(),push:vec()});
const noise=(a,b)=>{const x=Math.sin(a*12.9898+b*78.233)*43758.5453;return x-Math.floor(x);};
// How hard one jet burns, 0 to 1. Weak demands are met with short pulses,
// strong ones with a steady burn. In between, small puffs hold the attitude.
export function burn(u,jet,i,t,order){
  const need=wanted(jet,order);
  let level=0;
  if(need>0){
    const slot=t*3.1+noise(u.id,3)*9,n=Math.floor(slot),q=slot-n;
    const duty=.22+.95*need;
    level=(.45+.55*need)*smoothstep(q,0,.05)*(1-smoothstep(q,duty-.1,duty))*(duty>1?1:.7+.3*noise(n+i,u.id));
    if(need>steady)level=.45+.55*need;
  }
  const slot=t/2.7+noise(u.id,7),n=Math.floor(slot),q=(slot-n)*2.7-noise(n,u.id)*2;
  if(q>0&&q<.2&&Math.floor(noise(u.id+5,n)*9)===i%9)level=Math.max(level,.5*Math.sin(q/.2*Math.PI));
  return clamp(level,0,1);
}

export function jetPoint(u,{x,y,z},out){return out.set(x,y,z).multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos);}
// Moments when a large ship opens its jets for a real manoeuvre. The mixer
// plays one sound for each, from the jet that works hardest.
const order=demand();
export function burns(u){
  // A gravity cut takes its jets with it.
  const list=[],jets=u.model?.thrusters??[],end=Math.min(u.die,u.depart-2,u.systems?.drive.down??Infinity,170);
  if(!jets.length)return list;
  const hardest=t=>{
    helm(u,t,order);
    let best=0,jet=null;
    for(const j of jets){const need=wanted(j,order);if(need>best&&!removed(u,j,t)){best=need;jet=j;}}
    return {best,jet};
  };
  let last=-9,was=true;
  for(let t=Math.max(u.arrive+3,1);t<end;t+=.5){
    const on=hardest(t).best>steady;
    if(on&&!was&&t-last>4){
      let a=t-.5,b=t;
      for(let i=0;i<5;i++){const m=(a+b)/2;if(hardest(m).best>steady)b=m;else a=m;}
      list.push({t:b,jet:hardest(b).jet});last=b;
    }
    was=on;
  }
  return list;
}
