import {driftShip,timeEnd,clamp,vec} from './world.js';
import {crosses} from './arsenal.js';

// The guided route in VR. Every stop is one calm place in space with an
// event in front of it. Nothing turns, tilts or shakes the visitor: a stop
// only drifts along with its subject, at walking pace on the scale of ships.
const least=12,lead=5.2,pace=4.5;
const keel=vec(),d=vec();
// From a point to the plating of a hull, roughly. Hulls are long and slim.
function clearOf(u,p){
  keel.set(1,0,0).applyQuaternion(u.rot);d.subVectors(p,u.pos);
  const x=clamp(d.dot(keel),-.42*u.length,.42*u.length);
  return d.addScaledVector(keel,-x).length()-u.length*.17;
}
function moments(w){
  const list=[],add=(t,weight,unit,at,size)=>list.push({t,weight,unit,at,size});
  const last=w.kills.at(-1);
  for(const u of w.kills)if(u.rank>1&&u!==last)add(u.die,.5+u.rank*.5,u,null,u.length);
  for(const e of w.heavy??[])add(e.t+1,1.7,e.target,null,e.target.length);
  for(const h of w.highlights??[])add(h.t+1,1.6,h.target,null,h.target.length);
  for(const f of w.wells)add(f.t,f.weapon?4:3,f.source,f.p,60+(f.radius??40));
  for(const m of w.rams??[])add(m.to,3.4,m.b,null,m.b.length);
  add(w.firstShot+1.5,2.2,w.fleets[1].ships[0],null,w.fleets[1].ships[0].length);
  add(w.finale,9,w.fleets[1-w.winner].ships[0],null,w.fleets[1-w.winner].ships[0].length);
  return list;
}
export function tour(w){
  // Open on the first carrier to come out of hyperspace.
  const [hero]=w.fleets.map(f=>f.ships[0]).sort((a,b)=>a.arrive-b.arrive);
  const stops=[{t:hero.arrive+1.2,unit:hero,at:null,size:hero.length*1.25}];
  const free=t=>stops.every(s=>Math.abs(s.t-t)>=least+1.5)&&t<w.finale+1&&t>8;
  for(const m of moments(w).sort((a,b)=>b.weight-a.weight||a.t-b.t))if(free(m.t))stops.push(m);
  // Long quiet stretches get a look at a flagship.
  for(let t=20,side=1;t<w.finale-least;t+=4)if(stops.every(s=>Math.abs(s.t-t)>=20)){
    const u=w.fleets[side].ships[0];side=1-side;
    if(u.die>t+least)stops.push({t,unit:u,at:null,size:u.length});
  }
  // Close on the winner as it jumps away.
  const winner=w.fleets[w.winner].ships[0];
  stops.push({t:w.departBase-.3,lead:4,unit:winner,at:null,size:winner.length*1.1});
  stops.sort((a,b)=>a.t-b.t);
  for(const [i,s] of stops.entries())s.start=i?s.t-(s.lead??lead):0;
  for(const [i,s] of stops.entries())s.end=stops[i+1]?.start??timeEnd;
  let before=null;
  for(const s of stops){settle(w,s,before);before=s;}
  return stops;
}
const place=vec(),aim=vec(),sun=vec();
function settle(w,s,before){
  const span=s.end-s.start,count=Math.ceil(span/4),times=[s.t,...Array.from({length:count+1},(_,i)=>s.start+(span-.1)*i/count)];
  // Poses once per moment. Every candidate then reads the same list.
  const scenes=times.map(t=>w.ships.filter(u=>t>u.arrive-1.5&&t<Math.min(u.depart,u.die+12)).map(u=>{
    driftShip(u,t);return {pos:u.pos.clone(),rot:u.rot.clone(),length:u.length,f:u.f,unit:u,dead:t>u.die};
  }));
  const at=t=>{if(s.at)return s.at.clone();driftShip(s.unit,clamp(t,s.unit.arrive+1,Math.min(s.unit.die,s.unit.depart-.4)));return s.unit.pos.clone();};
  const from=at(s.start),to=at(s.end),focus=at(s.t);
  s.drift=to.sub(from).divideScalar(Math.max(1,s.end-s.start)).clampLength(0,pace);
  if(w.sun)sun.copy(w.sun).normalize();else sun.set(0,1,0);
  let best=null;
  const reach=Math.max(78,s.size*.72+46);
  for(const far of [1,1.3,1.7])for(const up of [.12,.3,-.1])for(let k=0;k<20;k++){
    const a=k*Math.PI/10,dir=vec(Math.sin(a)*Math.cos(up),Math.sin(up),Math.cos(a)*Math.cos(up));
    const home=focus.clone().addScaledVector(dir,reach*far);
    let cost=far*.8+Math.abs(up-.12)*.7+.45*Math.max(0,-dir.dot(sun));
    if(before)cost+=.5*Math.max(0,1-home.distanceTo(before.home)/120);
    for(const [i,scene] of scenes.entries()){
      place.copy(home).addScaledVector(s.drift,times[i]-s.t);aim.copy(focus).addScaledVector(s.drift,times[i]-s.t);
      for(const u of scene){
        const gap=clearOf(u,place);
        if(gap<50)cost+=3+(50-gap)*.12;
        else if(u.unit!==s.unit&&!u.dead&&crosses(u,place,aim))cost+=(i?2.8/count:1.6);
      }
      for(const f of w.wells)if(times[i]>f.t-1&&times[i]<f.t+7&&place.distanceTo(f.p)<95)cost+=6;
    }
    if(!best||cost<best.cost)best={cost,home,dir};
  }
  s.home=best.home;s.cost=best.cost;s.focus=focus;
  s.yaw=Math.atan2(s.home.x-focus.x,s.home.z-focus.z);
}
export const stopAt=(stops,t)=>Math.max(0,stops.findLastIndex(s=>t>=s.start));
export const spot=(s,t,out)=>out.copy(s.home).addScaledVector(s.drift,t-s.t);
