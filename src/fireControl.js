import * as T from 'three';
import {styleOf} from './styles.js';
import {vec,course,driftShip,fly,clamp,smoothstep,eventIndex} from './world.js';
import {removed} from './breach.js';
import {shields} from './shields.js';
import {heavy,mountPoint,needles,needlePerch} from './arsenal.js';

const ray=new T.Ray(),a=vec(),b=vec(),c=vec(),p=vec(),dest=vec(),pivot=vec(),dir=vec();
const forward=vec(1,0,0),nose=vec(.46,0,0),inv=new T.Quaternion();
// The renderer and sound must agree even when a reserved salvo is cancelled.
export function fired(e){
  return e.hit&&!e.blocked&&e.gun.die>=e.t&&e.target.die>=e.end&&(!e.from||fired(e.from));
}
export const missileCount=e=>e.system?1:e.gun.rank>=3?5:e.gun.rank?3:2;
export const missileSpacing=.043;
// Alternate barrels within a burst. Tracers share one impact flash,
// whereas each missile has its own arrival.
export const burstCount=e=>e.kind==='bolt'||e.kind==='cannon'?4:1;
// paced: a salvo whose way became shorter is still fired as fast as it was (stopAt).
export const burstSpacing=e=>(e.kind==='bolt'?.115:.077)*(e.paced??1);
export const barrelSide=(e,i)=>i%2&&burstCount(e)>1?-e.side:e.side;
const vertical=vec(),dive=vec();
// The rendered trail and the moving audio source use the same path.
export function missilePosition(e,start,end,frac,p,j){
  p.lerpVectors(start,end,frac);
  const h=Math.sin(frac*Math.PI);
  p.y+=h*(e.bias*47+18+j*10+7*Math.sin(frac*10+j));
  p.z+=h*(e.side*(38+j*12)+5*Math.sin(frac*17+j*.41));
  if(e.system){
    vertical.set(0,1,0).applyQuaternion(e.target.rot);
    dive.copy(end).addScaledVector(vertical,(1-frac)*e.target.length*2.7);
    p.lerp(dive,smoothstep(frac,.63,1));
  }
  return p;
}
export function transform(u,point,out){
  return out.copy(point).multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos);
}
function pose(u,t){
  const copy={...u,vel:vec(),pos:vec(),rot:new T.Quaternion()};
  if(u.rank)course(copy,t);else fly(copy,t);
  return copy;
}
// A single long plate can contain thousands of triangles after cutting
// and sealing it. Cull short, consecutive runs without sorting the faces:
// the first of two equally close hits determines the armour normal.
const runs=new WeakMap();
function plating(solid,position){
  let list=runs.get(solid);
  if(list)return list;
  list=[];
  const stride=32*3;
  for(let start=solid.start;start<solid.end;start+=stride){
    const end=Math.min(start+stride,solid.end);
    const box=new T.Box3().setFromArray(position.array.subarray(start*3,end*3)).expandByScalar(1e-7);
    list.push({start,end,box});
  }
  runs.set(solid,list);
  return list;
}
// Intersect actual plating in model space. Cache the welded local hit so
// scorch marks and fragments stay on the same panel as the target moves.
function trace(target,source,at,bias,hit,t,system){
  const position=target.model.geo.attributes.position;
  ray.origin.subVectors(source,target.pos).applyQuaternion(inv.copy(target.rot).invert()).divideScalar(target.length);
  if(system)ray.origin.set(system.x,.63,system.z);
  for(const x of [at,at*.46,-.17]){
    dest.set(x,target.f.family?-.003:.001,bias*.019);
    if(system)dest.set(system.x,-.15,system.z);
    ray.direction.subVectors(dest,ray.origin).normalize();
    let best=Infinity;
    for(const solid of target.model.solids){
      if(!ray.intersectsBox(solid.box))continue;
      for(const run of plating(solid,position)){
        if(!ray.intersectsBox(run.box))continue;
        for(let i=run.start;i<run.end;i+=3){
          a.fromBufferAttribute(position,i);b.fromBufferAttribute(position,i+1);c.fromBufferAttribute(position,i+2);
          if(!ray.intersectTriangle(a,b,c,false,p)||removed(target,p,t))continue;
          const d=p.distanceToSquared(ray.origin);
          if(d<best){
            best=d;hit.local.copy(p);
            T.Triangle.getNormal(a,b,c,hit.normal);
            if(hit.normal.dot(ray.direction)>0)hit.normal.negate();
          }
        }
      }
    }
    if(isFinite(best))return;
  }
  hit.local.copy(dest);hit.normal.copy(ray.direction).negate();
}
// Whether a hull stands between two points in the world.
export function hides(u,from,to){
  const position=u.model.geo.attributes.position;
  ray.origin.subVectors(from,u.pos).applyQuaternion(inv.copy(u.rot).invert()).divideScalar(u.length);
  dest.subVectors(to,u.pos).applyQuaternion(inv).divideScalar(u.length);
  const reach=ray.origin.distanceTo(dest);
  if(reach<1e-6)return false;
  ray.direction.subVectors(dest,ray.origin).divideScalar(reach);
  for(const solid of u.model.solids){
    if(!ray.intersectsBox(solid.box))continue;
    for(let i=solid.start;i<solid.end;i+=3){
      a.fromBufferAttribute(position,i);b.fromBufferAttribute(position,i+1);c.fromBufferAttribute(position,i+2);
      if(ray.intersectTriangle(a,b,c,false,p)&&p.distanceTo(ray.origin)<reach)return true;
    }
  }
  return false;
}
// The plating nearest to a point, for blows between hulls.
const face=new T.Triangle(),near=vec();
function touch(target,point,hit,t){
  const position=target.model.geo.attributes.position;
  ray.origin.subVectors(point,target.pos).applyQuaternion(inv.copy(target.rot).invert()).divideScalar(target.length);
  let best=Infinity;
  for(const solid of [...target.model.solids].sort((a,b)=>a.box.distanceToPoint(ray.origin)-b.box.distanceToPoint(ray.origin))){
    if(solid.box.distanceToPoint(ray.origin)**2>=best)break;
    for(let i=solid.start;i<solid.end;i+=3){
      face.setFromAttributeAndIndices(position,i,i+1,i+2);
      face.closestPointToPoint(ray.origin,near);
      const d=near.distanceToSquared(ray.origin);
      if(d>=best||removed(target,near,t))continue;
      best=d;hit.local.copy(near);face.getNormal(hit.normal);
    }
  }
  if(!isFinite(best))trace(target,point,0,0,hit,t);
}
// The race has a hard stop aft. Only the tubes can elevate. Ventral
// batteries have their own outward normal, with the same local stops.
const up=vec(0,1,0),xAxis=vec(1,0,0),zAxis=vec(0,0,1);
const rollQ=new T.Quaternion(),yawQ=new T.Quaternion(),pitchQ=new T.Quaternion();
const sight=vec(),lateral=vec(),relative=vec(),shot=vec(),inverted=new T.Quaternion();
function angles(base,vector){
  const sign=base.y<0?-1:1;
  return {yaw:Math.atan2(-sign*vector.z,vector.x),pitch:Math.atan2(sign*vector.y,Math.hypot(vector.x,vector.z))};
}
export function attitude(ship,base,yaw,pitch,cradle,tube){
  cradle.copy(ship.rot);
  if(base.y<0)cradle.multiply(rollQ.setFromAxisAngle(xAxis,Math.PI));
  cradle.multiply(yawQ.setFromAxisAngle(up,yaw));
  tube.copy(cradle).multiply(pitchQ.setFromAxisAngle(zAxis,pitch));
}
// Test both bore axes against the actual 3D plating. Bounding boxes reject
// most solid modules before we visit the triangles. A conservative envelope
// reserves the full moving/swept volume of every other gun on that deck.
export function clearShot(model,index,vector){
  const base=model.pivots[index];
  const {yaw,pitch}=angles(base,vector);
  if(Math.abs(yaw)>2.24||pitch<-.17||pitch>1.31)return false;
  lateral.set(-vector.z,0,vector.x).normalize();
  const attr=model.geo.attributes.position;
  ray.direction.copy(vector).normalize();
  for(const bore of [-.01,0,.01]){
    ray.origin.copy(base).addScaledVector(lateral,bore);
    for(let i=0;i<model.pivots.length;i++){
      const other=model.pivots[i];
      const otherBarrel=model.barrels?.[i]??model.barrel;
      if(i!==index&&ray.distanceSqToPoint(other)<(otherBarrel+.019)**2)return false;
    }
    for(const solid of model.solids){
      if(!ray.intersectsBox(solid.box))continue;
      for(let j=solid.start;j<solid.end;j+=3){
        a.fromBufferAttribute(attr,j);b.fromBufferAttribute(attr,j+1);c.fromBufferAttribute(attr,j+2);
        if(ray.intersectTriangle(a,b,c,false,p))return false;
      }
    }
  }
  return true;
}
// Fixed mounts and hops never claim a turret or its place in the queue.
function resolveHeavy(e){
  const target=pose(e.target,e.end),local=vec(),normal=vec();
  let launch;
  if(e.from){
    resolve(e.from);
    if(!e.from.hit){e.blocked=true;return;}
    launch=e.from.hit.end.clone();
  }else{
    const from=pose(e.gun,e.t),mount=mountPoint(e,vec());
    if(!e.game&&removed(from,mount,e.end)){e.blocked=true;return;}
    launch=transform(from,mount,mount);
  }
  // Needles strike from above. Every one has its own spot on the plating.
  const source=e.kind==='shard'?transform(target,needlePerch(e,0,vec()),vec()):launch;
  trace(target,source,e.at,e.bias,{local,normal},e.end);
  let spots;
  if(e.kind==='prism'){
    // Where each colour first bites, on plating, spread along the hull.
    spots=[];
    for(let i=0;i<6;i++){
      const spot=vec();
      trace(target,source,clamp(e.at+(i-2.5)*.115,-.4,.4),e.bias+(i%2?.8:-.8),{local:spot,normal:vec()},e.end);
      spots.push(spot);
    }
  }
  if(e.kind==='shard'){
    spots=[];
    for(let k=1;k<needles;k++){
      const perch=needlePerch(e,k,vec()),spot=vec();
      trace(target,transform(target,perch,vec()),clamp(perch.x,-.42,.42),e.bias,{local:spot,normal:vec()},e.end);
      spots.push(spot);
    }
  }
  e.hit={local,normal,localB:local.clone(),normalB:normal.clone(),end:transform(target,local,vec()),
    launch,mount:-1,twin:vec(),...spots&&{[e.kind==='shard'?'needles':'spots']:spots,source}};
}
function resolve(e){
  if(e.hit||e.blocked)return;
  if(!e.game&&e.gun.systems&&(e.kind==='lance'?e.end:e.t)>=e.gun.systems.guns.down){e.blocked=true;return;}
  if(heavy.has(e.kind)){resolveHeavy(e);return;}
  for(const previous of e.overlap||[])resolve(previous);
  const from=pose(e.gun,e.t),target=pose(e.target,e.end);
  const local=vec(),normal=vec(),normalB=vec(),localB=vec();
  const rocket=e.kind==='missile'||e.kind==='gravity';
  let mount=-1;
  if(e.gun.rank)pivot.copy(from.pos);
  else transform(from,nose,pivot);
  if(e.miss){
    local.set(0,0,0);normal.set(0,1,0);
  }else if(e.kind==='flak'||e.intercept){
    local.set(0,e.intercept?0:.35,0);normal.set(0,1,0);
  }else trace(target,pivot,e.at,e.bias,{local,normal},e.end,e.deck);
  if(e.kind==='lance')trace(target,pivot,clamp(e.at+e.side*.154,-.33,.33),e.bias,{local:localB,normal:normalB},e.end);
  else {localB.copy(local);normalB.copy(normal);}
  const end=e.interceptPos?.clone()||e.field?.clone()||transform(target,localB,vec());
  if(e.miss&&!e.interceptPos)end.sub(e.miss);
  let launch;
  if(rocket){
    // Missiles clear the hull's torpedo ramp/pod on capital ships or underwing pods on bombers.
    const ramp=from.model?.ramp;
    launch=from.rank?transform(from,ramp?vec(ramp[0]+.015,ramp[1]+.006,e.side*(ramp[2]+.014)):vec(.16,.045,e.side*styleOf(from).ramp),vec()):
      transform(from,vec(.22,-.07,e.side*.24),vec());
  }else if(from.rank){
    const model=from.model;
    inverted.copy(from.rot).invert();
    relative.subVectors(end,from.pos).applyQuaternion(inverted).divideScalar(from.length);
    const candidates=[];
    for(const [i,base] of model.pivots.entries()){
      if(removed(from,base,e.t))continue;
      if(from.breach?.guns?.[i]&&e.end>from.breach.time-1.6)continue;
      if(e.held===undefined?e.overlap.some(other=>other.hit?.mount===i):e.held!==i)continue;
      sight.subVectors(relative,base).normalize();
      const {yaw,pitch}=angles(base,sight);
      const match=model.turrets?.[i]===e.kind?6:0;
      const priority=match+(e.mount===i%3?4:0)+pitch-Math.abs(yaw)*.24+base.z*sight.z;
      candidates.push({i,priority});
    }
    candidates.sort((a,b)=>b.priority-a.priority);
    for(const {i} of candidates){
      const base=model.pivots[i];
      sight.subVectors(relative,base).normalize();
      if(!clearShot(model,i,sight))continue;
      if(e.kind==='lance'){
        let blocked=false;
        for(const phase of [0,.5,1]){
          const at=e.t+(e.end-e.t)*phase;
          const source=pose(e.gun,at),victim=pose(e.target,at);
          transform(victim,dir.lerpVectors(local,localB,phase),shot);
          transform(source,base,pivot);
          sight.subVectors(shot,pivot).applyQuaternion(inv.copy(source.rot).invert()).normalize();
          if(!clearShot(model,i,sight)){blocked=true;break;}
        }
        if(blocked)continue;
      }
      mount=i;break;
    }
    // Every shot in the game counts, so one with no clear line still leaves
    // from the best gun.
    if(mount<0&&e.source&&e.held===undefined)mount=candidates[0]?.i??e.overlap.find(o=>o.hit?.mount>=0)?.hit.mount??-1;
    if(mount<0){e.blocked=true;return;}
    transform(from,model.pivots[mount],pivot);
    const barrel=model.barrels?.[mount]??model.barrel;
    launch=pivot.clone().addScaledVector(dir.subVectors(end,pivot).normalize(),from.length*barrel);
  }else launch=pivot.clone();
  const twin=vec();
  if(mount>=0){
    const base=from.model.pivots[mount];
    const aim=angles(base,dir.subVectors(end,pivot).applyQuaternion(inv.copy(from.rot).invert()));
    attitude(from,base,aim.yaw,aim.pitch,race,tubeQ);
    twin.set(0,0,.0097*from.length).applyQuaternion(tubeQ);
  }
  e.hit={local,normal,localB,normalB,end,launch,mount,twin};
}
// A shot of the game that something stops on its way at that time (src/fleet/ice.js) is laid
// on that instead, by the same gun: the others are at work, or will be. It leaves when it
// did, and so does the rest of its salvo. False if the gun can not, and then it flies as
// it did.
export function stopAt(e,point,end){
  const {hit,blocked,interceptPos,end:was}=e;if(!(hit?.mount>=0))return false;
  e.held=hit.mount;e.hit=null;e.blocked=false;e.interceptPos=point.clone();e.end=end;resolve(e);delete e.held;
  if(e.hit&&!e.blocked){e.paced=(was-e.t)/(end-e.t);return true;}
  Object.assign(e,{hit,blocked,interceptPos,end:was});return false;
}
function reserve(w){
  const log=new Map();
  for(const e of w.events){
    if(!e.gun.rank||heavy.has(e.kind))continue;
    const pending=(log.get(e.gun)||[]).filter(o=>o.end+(w.game?1.5:3.1)>=e.t);
    e.overlap=pending;
    log.set(e.gun,[...pending,e]);
  }
  for(const e of w.events)resolve(e);
  // Blows from other hulls land on the plating that faces them.
  w.impacts??=[];
  const fresh=w.impacts.some(e=>!e.hit);
  for(const e of w.impacts){
    if(e.hit)continue;
    const target=pose(e.target,e.end),local=vec(),normal=vec();
    if(e.contact)touch(target,e.contact,{local,normal},e.end);
    else trace(target,e.source,e.at,0,{local,normal},e.end);
    e.hit={local,normal,localB:local.clone(),normalB:normal.clone(),end:transform(target,local,vec()),launch:e.source,source:e.source,mount:-1,twin:vec()};
  }
  // The planner knows the hulls by their outline. Where the plating itself
  // stays clear, the ships only passed close by.
  if(fresh)w.impacts=w.impacts.filter(e=>{
    if(!e.scrape)return true;
    const other=w.impacts.find(o=>o!==e&&o.contact===e.contact);
    return other?e.hit.end.distanceTo(other.hit.end)<6:e.hit.end.distanceTo(e.contact)<8;
  });
  shields(w);
  w.reserved=true;
  for(const u of w.kills)if(u.breakup?.bent)holdAim(w,u);
}
// The guns of a bent wreck stay where they pointed when the ship died.
function holdAim(w,u){
  for(const other of w.ships)driftShip(other,u.die);
  prepareFire(w,u.die);
  const point=vec(),back=u.rot.clone().invert();
  u.breakup.bent.aims=u.model.pivots.map((_,i)=>{
    const tube=new T.Quaternion(),race=new T.Quaternion();
    layGun(u,i,u.die,point,tube,race);
    return {tube:tube.premultiply(back),race:race.premultiply(back)};
  });
}
export function prepareFire(w,t){
  if(!w.reserved){
    reserve(w);
    // The held guns were laid at the moment each ship died.
    for(const u of w.ships)driftShip(u,t);
  }
  for(const u of w.ships){u.ion=0;u.orders.length=0;u.strikes.length=0;(u.wounds??=[]).length=0;}
  for(let i=eventIndex(w.events,t-24);i<w.events.length;i++){
    const e=w.events[i];
    if(e.t>t+1.6)break;
    if(e.end+18<t||e.gun.die<e.t||e.target.die<e.end)continue;
    if(e.blocked)continue;
    if(e.gun.rank&&e.hit.mount>=0&&e.t-1.6<=t&&t<=e.end+1.48)e.gun.orders.push(e);
    if(e.shield?.deflect||e.miss)continue;
    if((e.kind==='ion'||e.kind==='arc'||e.kind==='vortex')&&t>=e.end&&t<e.end+3.1)e.target.ion=(t-e.end)*.77+.001;
    if(!e.field&&e.target.rank&&t>=e.end&&!removed(e.target,e.hit.localB,t)){
      if(t<e.end+7.5)e.target.strikes.push(e);
      if(e.kind!=='ion'&&e.kind!=='bolt'&&e.kind!=='arc'){
        e.heat=Math.exp(-(t-e.end)*.137)*(1-smoothstep(t-e.end,14,18));
        e.target.wounds.unshift(e);
      }
    }
  }
  for(const e of w.impacts){
    const dt=t-e.end;
    if(dt<0||dt>18||e.target.die<=t||e.shield?.deflect||e.kind==='blast'&&e.power<.3||removed(e.target,e.hit.localB,t))continue;
    e.heat=Math.exp(-dt*.137)*(1-smoothstep(dt,14,18))*(e.kind==='ram'?1.5:e.power);
    e.target.wounds.unshift(e);
  }
}
export function aimAt(e,t,out){
  if(e.kind!=='lance')return out.copy(e.hit.end);
  const q=smoothstep(t,e.t,e.end);
  return transform(e.target,dir.lerpVectors(e.hit.local,e.hit.localB,q),out);
}
const race=new T.Quaternion(),tubeQ=new T.Quaternion();
export function layGun(u,index,t,point,tube,baseRot=race){
  const base=u.model.pivots[index];
  transform(u,base,point);
  const order=u.orders.find(e=>e.hit.mount===index);
  const restYaw=-Math.sign(base.z*base.y)*.48;
  let yaw=restYaw,pitch=.105;
  const damage=u.breach?.guns?.[index];
  if(order){
    aimAt(order,t,dest);
    sight.subVectors(dest,point).applyQuaternion(inv.copy(u.rot).invert()).normalize();
    const aim=angles(base,sight);
    const progress=smoothstep(t,order.t-1.57,order.t-.08)*(1-smoothstep(t,order.end+.09,order.end+1.47));
    yaw+=(clamp(aim.yaw,-2.24,2.24)-restYaw)*progress;
    pitch+=(clamp(aim.pitch,-.17,1.31)-pitch)*progress;
  }
  if(damage){
    const train=smoothstep(t,u.breach.time-1.6,u.breach.time);
    yaw+=(damage.yaw-yaw)*train;pitch+=(damage.pitch-pitch)*train;
  }
  if(u.systems&&t>=u.systems.guns.down){
    const limp=smoothstep(t-u.systems.guns.down,0,1.72);
    pitch+=(-.16-pitch)*limp;
  }
  attitude(u,base,yaw,pitch,baseRot,tube);
  if(order&&t>order.t&&order.kind!=='lance'){
    const dt=t-order.t;
    const recoil=.014*u.length*Math.min(1,dt*38)*Math.exp(-dt*6.2);
    point.addScaledVector(dir.copy(forward).applyQuaternion(tube),-recoil);
  }
}
export function muzzle(e,t,out,side=0){
  const u=e.gun;
  if(!u.rank)return transform(u,nose,out);
  layGun(u,e.hit.mount,t,out,tubeQ);
  const barrel=u.model.barrels?.[e.hit.mount]??u.model.barrel;
  return out.add(dir.set(barrel,0,.0097*side).applyQuaternion(tubeQ).multiplyScalar(u.length));
}

// A field stops rings and drones on its skin, short of the armour. The point
// follows the hull. Picture, sound and camera all aim here.
// With a time after the strike, a wound in the armour moves with the ship.
export const strikePoint=(e,out,t=0)=>e.shield?.deflect?transform(e.target,e.shield.local,out):
  t>e.end&&t<e.target.die?transform(e.target,e.hit.local,out):out.copy(e.hit.end);
