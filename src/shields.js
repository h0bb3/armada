import * as T from 'three';
import {vec,course,timeEnd} from './world.js';
import {isFlattop} from './styles.js';
import {fieldLayer,plateSkin} from './plates.js';
import {membraneSkin} from './membrane.js';
import {harpSkin} from './harp.js';

const capacity=[0,35,56,89,138];
const drain={bolt:5,cannon:15,plasma:17,lance:27,rail:31,ion:39,driver:66,arc:16,vortex:40,swarm:6,prism:43,shard:52};
const delay=4.5, refill=25, restartAt=at=>at+delay+.23*refill;
const shells=[vec(.625,.235,.28),vec(.65,.3,.44),vec(.63,.255,.38)],broad=vec(.625,.235,.395);
export function strength(u,t){
  if(t>=u.systems?.shield.down)return 0;
  const max=capacity[u.rank],last=u.shieldLog.findLast(h=>h.at<=t);
  if(!last)return max;
  // Test against the same instant as the reboot event. Rounding the
  // charge back to a percentage can miss that exact frame.
  if(last.left===0&&t<restartAt(last.at))return 0;
  return Math.min(max,last.left+Math.max(0,t-last.at-delay)*max/refill);
}

// Shared battles use the line through the two positions, including the
// backward extension on some fighter misses. Only the regression tests opt
// into a forward ray until a new seed generation can change shield history.
const inv=new T.Quaternion(),ray=vec(),source=vec();
export function contact(u,from,towards,local,normal,forwardOnly=false){
  const radii=u.fieldSize;
  inv.copy(u.rot).invert();
  source.subVectors(from,u.pos).applyQuaternion(inv).divideScalar(u.length).divide(radii);
  ray.subVectors(towards,from).applyQuaternion(inv).divide(radii).normalize();
  const b=source.dot(ray),d=b*b-source.lengthSq()+1;
  // Outside the unit sphere both roots have the same sign. If the closest
  // approach is behind the muzzle, the entry point is behind it too.
  if(d<0||source.lengthSq()<1||!ray.lengthSq()||(forwardOnly&&b>0))return false;
  local.copy(source).addScaledVector(ray,-b-Math.sqrt(d)).normalize();
  normal.copy(local).divide(radii).normalize();
  local.multiply(radii);
  return true;
}
// The game has already counted what every field takes. Only the place on the
// shell is worked out here.
function countedShields(w){
  for(const e of [...w.events,...w.impacts??[]].sort((a,b)=>a.end-b.end)){
    const u=e.target;
    if(!u.rank||!e.hit||e.blocked||e.end>u.die)continue;
    const field=e.impact?w.fieldAt(u,e.end):e.field_;
    if(!field||!field.before)continue;
    const time=e.kind==='arc'||e.kind==='lance'&&!e.kill?e.t:e.end,target={...u,pos:vec(),rot:new T.Quaternion(),vel:vec()};
    course(target,time);
    const local=vec(),normal=vec();
    const aim=time===e.t?e.hit.local.clone().multiplyScalar(u.length).applyQuaternion(target.rot).add(target.pos):e.hit.end;
    if(e.debris||!contact(target,e.hit.source??e.hit.launch,aim,local,normal)){
      local.copy(aim).sub(target.pos).applyQuaternion(inv.copy(target.rot).invert()).divide(u.fieldSize);
      if(local.lengthSq()<1e-9)local.set(0,1,0);
      normal.copy(local.normalize()).divide(u.fieldSize).normalize();local.multiply(u.fieldSize);
    }
    const impact={at:time,left:field.after,local,normal,collapse:!!field.broke,deflect:!e.debris&&!field.through,
      power:field.before,health:field.after,seed:(u.shieldLog.length*.618+u.id*.137)%1};
    u.shieldLog.push(impact);e.shield=impact;
  }
}
export function shields(w){
  for(const u of w.ships){
    u.shieldLog=[];
    u.fieldSize=isFlattop(u)?broad:shells[u.f.family];
  }
  if(w.game){countedShields(w);return;}
  // Hull and weapon traces are immutable. Resolve in *impact* order once,
  // so a late seek never grants free charge or counts a blocked salvo.
  // Lightning and beams land the moment they light.
  const at=e=>e.kind==='arc'||e.kind==='lance'&&!e.kill?e.t:e.end;
  for(const e of [...w.events,...w.impacts??[]].sort((a,b)=>at(a)-at(b))){
    const u=e.target;
    const generator=e.system==='shield'&&e.end===u.systems.shield.down;
    if(!u.rank||!e.hit||e.blocked||e.missedField||e.kind==='missile'&&!generator||e.end>u.die||!e.impact&&e.t>=e.gun.die)continue;
    const time=at(e),charge=strength(u,generator?time-1e-6:time);
    // A mass driver slug keeps going when it breaks the field.
    // Nor does it stop a hull, or the blast of one at arm's length.
    const overload=generator||e.kill||e.kind==='gravity'||e.kind==='ram'&&!e.debris||e.breaks||e.kind==='driver'&&charge<=drain.driver;
    // A blow to a dead field neither drains it nor delays its return.
    if(!charge)continue;
    const target={...u,pos:vec(),rot:new T.Quaternion(),vel:vec()};
    course(target,time);
    const local=vec(),normal=vec();
    const aim=time===e.t?e.hit.local.clone().multiplyScalar(u.length).applyQuaternion(target.rot).add(target.pos):e.hit.end;
    if(e.debris){
      // It lies against the plating already: the field met it straight above.
      local.copy(aim).sub(target.pos).applyQuaternion(inv.copy(target.rot).invert()).divide(u.fieldSize);
      if(local.lengthSq()<1e-9)local.set(0,1,0);
      normal.copy(local.normalize()).divide(u.fieldSize).normalize();local.multiply(u.fieldSize);
    }else if(!contact(target,e.hit.source??e.hit.launch,aim,local,normal)){
      if(!overload)continue;
      normal.set(1,0,0);local.set(u.fieldSize.x,0,0);
    }
    const left=overload?0:Math.max(0,charge-(e.drain??drain[e.kind]));
    // Wreckage has too much mass to stop. It drains the field on its way in.
    const impact={at:time,left,local,normal,collapse:left===0,deflect:!overload&&!e.debris,
      power:charge/capacity[u.rank],
      health:left/capacity[u.rank],seed:(u.shieldLog.length*.618+u.id*.137)%1};
    u.shieldLog.push(impact);
    e.shield=impact;
  }
  // A field that went down comes back once the charge passes the threshold.
  for(const u of w.ships){
    u.reboots=u.shieldLog.filter(h=>h.collapse).map(h=>restartAt(h.at))
      .filter(t=>t<Math.min(u.die,u.depart,u.systems?.shield.down??Infinity,timeEnd)-1);
  }
}

// How far a hit spreads over the skin, in metres/10 plus a share of the
// hull, so that a fighter's bolt only wakes a few plates on a carrier.
const spread={bolt:4,cannon:11,plasma:16,lance:13,rail:17,ion:21,flak:9,missile:16,gravity:46,driver:44,arc:19,vortex:40,swarm:8,prism:27,shard:34,ram:62,blast:58};
export const energyWeapons=new Set(['bolt','plasma','lance','ion','arc','vortex','prism']);
export const shieldLife=hit=>hit.collapse?2.35:1.75;
export const rebootTime=2.1;
export function shieldSurface(scene,fleets,small,visible,quiet=false){
  // Grey ships stand behind armoured glass, organic ones inside a living
  // membrane and the glass fleet inside a harp of light. Escorts get fewer
  // and larger parts. Fine detail on a small, distant hull turns into noise.
  const skins=[
    big=>plateSkin(shells[0],big?small?320:620:170),
    big=>membraneSkin(shells[1],big,small),
    big=>harpSkin(shells[2],big,small)];
  // Keep the draw order stable, but only build the two skins in this battle.
  const families=fleets.map(f=>f.family).sort();
  const layers=families.flatMap(f=>[false,true].map(big=>fieldLayer(scene,skins[f](big),shells[f],48,small,visible,quiet)));
  const layer=u=>layers[families.indexOf(u.f.family)*2+(u.rank>2)];
  return {
    reset(low){for(const l of layers)l.reset(low);},
    add(u,e,hit,local,from,age,beam){
      const reach=Math.min(.62,.075+spread[e.kind]/u.length);
      layer(u).add(u,local,from,age,+hit.collapse,hit.share??1,+beam,
        +energyWeapons.has(e.kind),hit.health,hit.seed,reach,e.gun.f.color);
    },
    reboot(u,age){
      layer(u).add(u,origin,origin,age,2,1,0,0,.7,0,.4,u.f.color);
    },
    upload(){for(const l of layers)l.upload();},
    dispose(){for(const l of layers)l.dispose();}
  };
}
const origin=vec();
