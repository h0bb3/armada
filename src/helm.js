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
// A housing needs a seat: plating on at least three sides of the nozzle, at
// about the same depth, and nothing that stands up into the exhaust.
const around=[[1.7,0],[-1.7,0],[0,1.7],[0,-1.7]];
function seat(yard,x,y,z,dir,size,strict){
  const back=dir.clone().negate(),from=vec(x,y,z).addScaledVector(dir,.8),d=drop(yard,from,back);
  if(!(d<.79))return null;
  let firm=0;
  for(const [p,q] of around){
    const o=from.clone();
    if(dir.x){o.y+=p*size;o.z+=q*size;}else{o.x+=p*size;if(dir.y)o.z+=q*size;else o.y+=q*size;}
    const e=drop(yard,o,back);
    if(e<d-size*1.5)return null;
    firm+=e<d+size*strict;
  }
  return firm>2?from.addScaledVector(dir,-d):null;
}
export function fitThrusters(yard,f,rank){
  const jets=yard.thrusters=[],size=[0,.0125,.0105,.0095,.0085][rank];
  // Port and starboard take the same candidate, so that the pair balances.
  const pair=(dir,places)=>{
    for(const strict of [1.6,4])for(const [x,y,z] of places){
      const sides=[1,-1].map(s=>vec(dir[0],dir[1],dir[2]*s)),found=[];
      for(const [i,s] of [1,-1].entries()){
        const p=seat(yard,x,y,z*s,sides[i],size,strict);
        if(!p||jets.some(j=>j.distanceTo(p)<size*5))break;
        found.push(p);
      }
      if(found.length<2||found[0].distanceTo(vec(found[1].x,found[1].y,-found[1].z))>.03)continue;
      found.forEach((p,i)=>jets.push(Object.assign(p.addScaledVector(sides[i],size*.9),{dx:sides[i].x,dy:sides[i].y,dz:sides[i].z,size})));
      return;
    }
  };
  const along=[1,.9,1.1,.78,.66,.54,.42];
  for(const x of slabs){
    pair([0,0,1],along.flatMap(k=>[0,.02,-.02,.04,-.04].map(y=>[x*k,y,0])));
    for(const up of [1,-1])pair([0,up,0],along.flatMap(k=>[.03,.045,.065,.018,.09,.125,.17].map(z=>[x*k*.94,0,z])));
  }
  for(const up of [1,-1])pair([0,up,0],[0,.06,-.06,.1,-.12].flatMap(o=>[.075,.1,.055,.14,.18,.22].map(z=>[-.12+o,0,z])));
  // Brakes look for the foremost seat, away from the guns.
  const bows=[.035,.055,.08,.11,.145,.18,.215,.25].flatMap(z=>[0,.02,-.02,.04,-.04].map(y=>[0,y,z]))
    .map(c=>[drop(yard,vec(.8,c[1],c[2]),vec(-1,0,0)),c]).filter(c=>c[0]<.75).sort((a,b)=>a[0]-b[0]);
  const count=jets.length;
  pair([1,0,0],bows.map(c=>c[1]));
  // A prow of blades has no such seat. Use blisters on the flanks instead.
  if(jets.length===count)for(let i=0;i<30&&jets.length===count;i++){
    const x=.36-.05*(i%10),y=[0,.025,-.025][Math.floor(i/10)],found=[];
    for(const s of [1,-1]){
      const p=seat(yard,x,y,0,vec(0,0,s),size,4);
      if(!p||jets.some(j=>j.distanceTo(p)<size*6))break;
      p.z+=s*size*.8;
      if(drop(yard,vec(.9,p.y,p.z),vec(-1,0,0))<.9-p.x-size)break;
      found.push(Object.assign(p,{dx:1,dy:0,dz:0,size}));
    }
    if(found.length>1)jets.push(...found);
  }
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
// A blow from outside is not the work of the jets. They only answer it.
const struck=(u,t)=>u.ram&&t>u.ram.from-step||u.shoves?.some(s=>t>s.t-step*1.1&&t<s.t+step*1.1);
export function helm(u,t,out){
  if(struck(u,t)){out.couple.set(0,0,0);out.push.set(0,0,0);return out;}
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
  if(u.ram&&t>u.ram.from)return 0;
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
// A cut that takes the seat takes the nozzle, although its lip stands proud.
export const severed=(u,j,t)=>removed(u,j,t)||!!j.seat&&removed(u,j.seat,t);
// Moments when a large ship opens its jets for a real manoeuvre. The mixer
// plays one sound for each, from the jet that works hardest.
const order=demand();
export function burns(u){
  // A gravity cut takes its jets with it.
  const list=[],jets=u.model?.thrusters??[],end=Math.min(u.die,u.depart-2,u.systems?.drive.down??Infinity,170)-.6;
  if(!jets.length)return list;
  const hardest=t=>{
    helm(u,t,order);
    let best=0,jet=null;
    for(const j of jets){const need=wanted(j,order);if(need>best&&!severed(u,j,t)){best=need;jet=j;}}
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
