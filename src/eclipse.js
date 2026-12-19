import {rackDelays,timeEnd,onHull} from './world.js';
import {aimAt,muzzle,fired,missileCount,missileSpacing,transform,burstCount,burstSpacing,barrelSide} from './fireControl.js';
import {fieldDecay} from './gravity.js';
import {removed} from './breach.js';

// Index the resolved simulation once, after prepareFire. Never sample shots
// by probability or leave a minimum gap between unrelated events.
export function battleEvents(world){
  const events=[];
  function add(t,kind,unit,data){
    if(t>=0&&t<timeEnd)events.push({t,kind,unit,...data});
  }
  for(const e of world.events){
    if(!fired(e))continue;
    const rocket=e.kind==='missile';
    const count=rocket?missileCount(e):burstCount(e);
    for(let i=0;i<count;i++){
      const delay=i*(rocket?missileSpacing:burstSpacing(e))*(e.end-e.t);
      add(e.t+delay,'shot',e.gun,{e,i});
      if(i&&!rocket)continue;
      if(e.miss){
        // A dodged missile still bursts at the empty point in space.
        if(e.kind==='missile')add(e.end+delay,'burst',e.target,{e,i,position:e.hit.end});
        continue;
      }
      if(e.shield&&!i){
        add(e.shield.at,'shield',e.target,{e});
        if(e.shield.collapse)add(e.shield.at,'collapse',e.target,{e});
      }
      if(e.shield?.deflect)continue;
      // The beam illuminates its target immediately. The heat left behind
      // at switch-off isn't a second impact.
      add(e.kind==='lance'?e.t:e.end+delay,'hit',e.target,{e,i});
    }
  }
  for(const u of world.ships){
    if(u.rank===4&&u.arrive>=0){
      if(u.arrive<4)add(0,'intake',u);
      else add(u.arrive-1.15,'crossing',u);
    }
    add(u.arrive,'warp',u);
    add(u.depart,'exit',u);
    for(const zone of Object.values(u.systems??{})){
      const e=zone.hits.find(hit=>hit.end===zone.down);
      if(!e||!fired(e)||removed(u,e.hit.localB,zone.down))continue;
      add(zone.down,'failure',u,{e,system:zone.key});
      if(zone.key==='guns')u.model.pivots.forEach((point,i)=>{
        const at=zone.down+.27*i;
        if(at<u.die&&!removed(u,point,at))add(at,'battery',u,{point,i});
      });
    }
    if(!(u.die<timeEnd))continue;
    add(u.die,'blast',u);
    if(u.failure==='magazine')rackDelays.forEach((delay,i)=>add(u.die+delay,'rack',u,{i}));
    for(const part of u.breakup.parts){
      if(!part.breaches?.length)continue;
      function tear(point,delay){
        const at=u.die+delay;
        if(!removed(u,point,at))add(at,'tear',u,{part,point});
      }
      tear(part.fire,part.start);
      if(part.impulse)tear(part.fire,part.after);
      for(const site of part.breaches)if(site.seed%3)tear(site.point,site.delay);
    }
  }
  for(const u of world.fighters){
    if(u.arrive<Math.min(u.die,u.depart))add(u.arrive,'thrust',u);
    if(u.die>=u.arrive&&u.die<u.depart)add(u.die,'fighter',u);
  }
  for(const hit of world.collisions)add(hit.t,'collision',hit.u,{position:hit.pos});
  for(const field of world.wells){
    const u=field.source,cut=u.breach;
    add(field.t,'well',u,{field});
    add(field.t+(field.weapon?fieldDecay:.72),'implode',u,{field});
    for(const gun of cut.guns??[]){
      if(gun)add(Number.isFinite(gun.release)?gun.release:gun.hit,'battery',u,{position:gun.origin});
    }
    for(const site of cut.sites??[]){
      const hull=cut.bow&&site.point.x>cut.center.x?cut.bow:u;
      add(cut.time+site.delay,'rim',u,{hull,point:site.point,part:field.weapon?null:u.breakup.cells[site.zone]});
    }
  }
  return events.sort((a,b)=>a.t-b.t);
}

// Use the actual muzzle, shield skin or armour contact, not the carrier's
// centre. Local points follow the same moving parts as the flashes.
export function soundPosition(cue,out,t=cue.t){
  const {kind,unit:u,e,i,part,point}=cue;
  if(cue.position)return cue.position;
  if(cue.field)return cue.field.p;
  if(point){
    out.copy(point);
    if(part)out.applyQuaternion(part.q).add(part.offset);
    return transform(cue.hull??u,out,out);
  }
  switch(kind){
    case 'thrust':return onHull(u,-.447,.02,0,out);
    case 'shot':
      if(e.kind==='lance')return muzzle(e,Math.min(t,e.end),out,e.side);
      return out.copy(e.hit.launch).addScaledVector(e.hit.twin,barrelSide(e,i));
    case 'shield':
    case 'collapse':return transform(u,e.shield.local,out);
    case 'hit':return e.kind==='lance'?aimAt(e,t,out):e.hit.end;
    case 'failure':return transform(u,e.hit.localB,out);
    case 'rack':return onHull(u,u.breach?.bow?-.015-i*.105:.34-i*.171,.058,i%2?.055:-.055,out);
    case 'blast':return u.breach?.bow?onHull(u,-.04,.018,0,out):transform(u,u.breakup.source,out);
    case 'warp':
    case 'exit':return onHull(u,-.28,0,0,out);
    default:return u.pos;
  }
}
