import {random,vec,rackDelays,timeEnd,onHull,fireballOrigin,fireballCount} from './world.js';
import {aimAt,muzzle,fired,missileCount,missileSpacing,transform,burstCount,burstSpacing,barrelSide,strikePoint} from './fireControl.js';
import {heavy,chargeTime,mountPoint,dronePosition,droneLost,droneTime,packSize,vortexPosition,strafes,needles,needleHit,needleBlast,needlePoint} from './arsenal.js';
import {fieldDecay} from './gravity.js';
import {removed,swallowed,looseAt} from './breach.js';
import {bodyAt} from './pieces.js';
import {poolOf,pools} from './audio/design.js';
import {burns,jetPoint} from './helm.js';

// Index the resolved simulation once, after prepareFire. Never sample shots
// by probability or leave a minimum gap between unrelated events.
export function battleEvents(world){
  const events=[];
  function add(t,kind,unit,data){
    if(t>=0&&t<timeEnd)events.push({t,kind,unit,...data});
  }
  for(const e of world.events){
    if(!fired(e))continue;
    if(heavy.has(e.kind)){heavyCues(e,add);continue;}
    const rocket=e.kind==='missile';
    const count=rocket?missileCount(e):burstCount(e);
    for(let i=0;i<count;i++){
      const delay=i*(rocket?missileSpacing:burstSpacing(e))*(e.end-e.t);
      add(e.t+delay,'shot',e.gun,{e,i});
      if(i&&!rocket)continue;
      if(e.miss||e.missedField){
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
  const carriers=world.ships.filter(u=>u.rank===4&&u.arrive>=0).sort((a,b)=>a.arrive-b.arrive);
  for(const u of world.ships){
    if(u.rank===4&&u.arrive>=0){
      if(u===carriers[0]&&u.arrive<4)add(0,'intake',u);
      else add(Math.max(.4,u.arrive-1.15),'crossing',u);
    }
    const neighbours=world.ships.filter(s=>Math.abs(s.arrive-u.arrive)<.16).length;
    add(u.arrive,'warp',u,{neighbours});
    add(u.depart,'exit',u);
    if(u.rank>2)for(const {t,jet} of u.burnList??=burns(u))add(t,'rcs',u,{jet});
    if(u.rank>1)for(const t of u.reboots??[])add(t,'reboot',u);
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
    add(u.die,'blast',u,{radius:u.length});
    add(u.die+.122,'front',u,{radius:u.length*.6});
    if(u.rank===4)add(u.die+.53,'shock',u,{radius:u.length});
    // detonate() draws a separate expanding ball at each shard. Even
    // the first one (zero delay) is offset from the main explosion.
    for(let i=0;i<fireballCount(false);i++){
      const shard=world.shards[(u.id+i)%world.shards.length];
      add(u.die+(i?shard.delay*1.32:0),'fireball',u,{i,shard,radius:u.length*.07*shard.power});
    }
    if(u.failure==='magazine')rackDelays.forEach((delay,i)=>add(u.die+delay,'rack',u,{i,radius:u.length*.34}));
    for(const part of u.breakup.parts){
      if(!part.breaches?.length)continue;
      function tear(kind,point,delay,size,body){
        const at=u.die+delay;
        if(!swallowed(u,point,at))add(at,kind,u,{part:body??part,point,radius:u.length*size});
      }
      tear('tear',part.fire,part.start,.116,part.fireBody);
      if(part.impulse)tear('aftershock',part.fire,part.after,Math.min(.16,.047+part.impulse)*1.6,part.fireBody);
      for(const site of part.breaches)if(site.seed%3)tear('vent',site.point,site.delay,.096*site.size,site.body);
    }
  }
  for(const u of world.fighters){
    if(u.arrive<Math.min(u.die,u.depart))add(u.arrive,'thrust',u);
    if(u.die>=u.arrive&&u.die<u.depart)add(u.die,'fighter',u);
  }
  for(const hit of world.collisions)add(hit.t,'collision',hit.u,{position:hit.pos});
  for(const e of world.impacts??[]){
    if(e.t>=e.target.die)continue;
    if(e.shield){
      add(e.t,'shield',e.target,{e});
      if(e.shield.collapse)add(e.t,'collapse',e.target,{e});
    }
    if(e.hit&&swallowed(e.target,e.hit.localB,e.t))continue;
    if(e.kind==='ram')add(e.t,'ram',e.target,{e,radius:Math.min(e.target.length,(e.size??e.gun.length)*2.2)*.3*e.power});
    else if(!e.shield?.deflect&&e.power>.2)add(e.t,'buffet',e.target,{e,radius:e.target.length*.12*e.power});
  }
  for(const crash of world.crashes??[])add(crash.t,'crunch',crash.a,{crash,radius:crash.size*(.5+crash.power)});
  for(const field of world.wells){
    const u=field.source,cut=field.miss?null:u.breach;
    add(field.t,'well',u,{field});
    add(field.t+(field.weapon?fieldDecay:.72),'implode',u,{field});
    if(!cut)continue;
    for(const gun of cut.guns??[]){
      if(gun)add(Number.isFinite(gun.release)?gun.release:gun.hit,'battery',u,{position:gun.origin});
    }
    for(const site of cut.sites??[]){
      const plate=looseAt(u,site.point,cut.time+site.delay),hull=plate?u.loose:cut.bow&&site.point.x>cut.center.x?cut.bow:u;
      add(cut.time+site.delay,'rim',u,{hull,point:site.point,radius:u.length*.074*site.size,part:plate??(field.weapon?null:bodyAt(u,site.point))});
    }
  }
  events.sort((a,b)=>a.t-b.t);
  deal(events,random(world.seed+'/explosions'));
  return events;
}

// Deal the takes in playback order, independent of frame rate and seeks. A
// reshuffled pool never opens with the take it ended on. Phones skip some
// fireballs, so those are fitted in afterwards, unlike both neighbours.
function deal(events,r){
  const decks={},extra=cue=>cue.kind==='fireball'&&cue.i>=fireballCount(true);
  for(const cue of events){
    const pool=poolOf(cue);
    if(!pool)continue;
    const deck=decks[pool]??={left:[],cues:[]};
    deck.cues.push(cue);
    if(extra(cue))continue;
    if(!deck.left.length){
      deck.left=[...pools[pool]];
      for(let i=deck.left.length-1;i;i--){const k=Math.floor(r()*(i+1));[deck.left[i],deck.left[k]]=[deck.left[k],deck.left[i]];}
      if(deck.left.at(-1)===deck.last)deck.left.unshift(deck.left.pop());
    }
    cue.take=deck.last=deck.left.pop();
  }
  for(const [pool,{cues}] of Object.entries(decks)){
    let next=null;
    // Backwards, so that the take that follows is always known.
    for(let i=cues.length-1;i>=0;i--){
      if(extra(cues[i])){
        let k=i-1;while(k>=0&&extra(cues[k]))k--;
        cues[i].take=r.pick(pools[pool].filter(take=>take!==next&&take!==cues[k]?.take));
      }
      next=cues[i].take;
    }
  }
}

// Charge, launch, each strike and each lost drone are separate events. The
// six packs of a swarm share one engine sound, which follows the first.
function heavyCues(e,add){
  if(!e.hop&&!e.pack){
    if(chargeTime[e.kind])add(e.t-chargeTime[e.kind],'charge',e.gun,{e});
    add(e.t,'shot',e.gun,{e,i:0});
  }
  if(e.shield){
    add(e.shield.at,'shield',e.target,{e});
    if(e.shield.collapse)add(e.shield.at,'collapse',e.target,{e});
  }
  if(e.kind!=='swarm'){
    if(e.kind!=='arc'||e.hop)add(e.kind==='arc'?e.t:e.end,'hit',e.target,{e,i:0});
    if(e.kind==='shard')for(let k=0;k<needles;k++){
      add(needleHit(e,k),'embed',e.target,{e,k});
      if(k)add(needleBlast(e,k),'splinter',e.target,{e,k});
    }
    return;
  }
  add(e.end,'hit',e.target,{e,i:0});
  for(let k=0;k<packSize;k++){
    const [born,done]=droneTime(e,k),lost=droneLost(e,k);
    if(lost<1)add(born+(done-born)*lost,'drone',e.target,{e,k});
  }
  const [born,done]=droneTime(e,0);
  for(const at of strafes(e,0)){
    const q=(at-born)/(done-born);
    if(q<droneLost(e,0))add(at,'strafe',e.target,{e,k:0});
  }
}

// Use the actual muzzle, shield skin or armour contact, not the carrier's
// centre. Local points follow the same moving parts as the flashes.
const contactPoint=vec();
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
    case 'crunch':return out.copy(cue.crash.at).addScaledVector(cue.crash.drift,t-cue.crash.t);
    case 'charge':return transform(u,mountPoint(e,out),out);
    case 'drone':
    case 'strafe':return dronePosition(e,e.hit.launch,strikePoint(e,contactPoint),cue.t,cue.k,out);
    case 'embed':
    case 'splinter':return needlePoint(e,cue.k,out);
    case 'rcs':return jetPoint(u,cue.jet,out);
    case 'reboot':return u.pos;
    case 'thrust':return onHull(u,-.447,.02,0,out);
    case 'shot':
      if(e.kind==='swarm')return dronePosition(e,e.hit.launch,strikePoint(e,contactPoint),t,0,out);
      if(e.kind==='vortex')return vortexPosition(e,e.hit.launch,strikePoint(e,contactPoint),t,out);
      if(e.kind==='lance')return muzzle(e,Math.min(t,e.end),out,e.side);
      return out.copy(e.hit.launch).addScaledVector(e.hit.twin,barrelSide(e,i));
    case 'ram':
    case 'buffet':return transform(u,e.hit.local,out);
    case 'shield':
    case 'collapse':return transform(u,e.shield.local,out);
    case 'hit':if(heavy.has(e.kind))return strikePoint(e,out,t);
      return e.kind==='lance'?aimAt(e,t,out):e.hit.end;
    case 'failure':return transform(u,e.hit.localB,out);
    case 'rack':return onHull(u,u.breach?.bow?-.015-i*.105:.34-i*.171,.058,i%2?.055:-.055,out);
    case 'fireball': {
      const age=Math.max(0,t-cue.t);
      return fireballOrigin(u,out).addScaledVector(cue.shard.dir,u.length*.34*(.81+age*.73)*(u.failure==='core'?.63:1));
    }
    case 'front':
    case 'blast':return u.breach?.bow?onHull(u,-.04,.018,0,out):transform(u,u.breakup.source,out);
    case 'warp':
    case 'exit':return onHull(u,-.28,0,0,out);
    default:return u.pos;
  }
}
