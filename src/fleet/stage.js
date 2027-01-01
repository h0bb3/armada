import {Quaternion} from 'three';
import {vec,random,TAU,course,onHull,fragments,planFlights,setupFailures,settleTurn} from '../world.js';
import {heavy} from '../arsenal.js';
import {aftermath} from '../aftermath.js';
import {breach} from '../breach.js';
import {fieldDuration} from '../gravity.js';
import {cards,dents,gradeOf,looks,refit} from './cards.js';
import {rows,spot} from './combat.js';
import {bending} from '../strain.js';
import {rend} from '../rend.js';
import {isFlattop} from '../styles.js';

// Turns a battle that has been fought in numbers into a battle that can be
// flown. Every shot, miss and loss in the record becomes one on screen.
export const openAt=7.5;
// How much farther out the ships arrive. They close in while the first shots fall.
const approach=150;
export const lengths=[1.9,40,68,112,172];
const levels={front:[4,34,-28,16],back:[38,-34,46],flag:[-30]};
// Each fleet jumps in as a wave: first the flagship, then the rest around it.
const wave=[.45,2.3],after=[.5,2.7];

export function stage(record,seed='5-'+Math.random().toString(16).slice(2,10)){
  const r=random(seed),w={seed,game:true,name:'',winner:record.winner,tempo:'melee',firstShot:openAt,finale:openAt+record.t,
    ships:[],fighters:[],kills:[],raids:[],highlights:[],collisions:[],wells:[],breachedRanks:new Set(),shards:fragments(seed)};
  // Every sector has its own sky.
  w.sky=record.fleets[1].sky;
  w.boss=!!record.fleets[1].boss;
  w.departBase=w.finale+99;w.end=w.finale+16;
  // Where it is, and whom that has struck when (terrain.js draws it).
  w.ground=record.fleets[1].ground;
  w.fleets=record.fleets.map((f,side)=>({side,sign:1-side*2,name:f.name,light:f.light,family:f.family,
    sweep:r.range(.8,1.2),arm:r.range(.88,1.08),fin:r.range(.9,1.25),plan:'game',arrival:'echelon',blackout:Infinity,
    ships:[],wings:[],squadrons:[],heavy:[]}));
  let uid=0;const time=t=>t+openAt;
  for(const u of record.units){
    const f=w.fleets[u.side],s=f.sign;
    if(u.wing)continue;
    const y=levels[u.row][u.index]??0,z=u.z+r.range(-9,9);
    // A flagship grows with its admiral, and a boss is larger than any. It stays
    // clear of the row in front of it.
    // What is nobody's card is a freighter: large, unarmed and soon broken (hauler.js).
    const rank=u.guest?1:u.rank,length=lengths[u.rank]*(u.guest?.86:1)*(u.row==='flag'?record.fleets[u.side].big??1:r.range(.97,1.03)),back=u.row==='flag'?Math.max(0,length-lengths[4])/2:0;
    const ship=u.ship={id:uid++,f,rank,origin:vec((u.x-back+r.range(-16,16))*s,y+r.range(-8,8),z*s),
      length,die:u.die<Infinity?time(u.die):Infinity,depart:Infinity,
      phase:r()*TAU,yaw:r.range(.04,.16),pos:vec(),rot:new Quaternion(),vel:vec(),spin:r.range(.6,1.4),medic:u.guest?'freighter':u.kind==='medic'||(u.kind==='carrier'&&'carrier'),load:u.spec?.load,strain:0,refit:refit(u.level),dent:Math.floor(r()*16),
      link:{down:Infinity},lane:new Float32Array(178*3),unit:u};
    ship.maneuver={wing:0,flank:1,approach:record.approach??approach,start:r.range(5,13),turn:r.range(0,3),retreat:Infinity,dodges:[]};
    ship.arrive=u.from>0?time(u.from)-.4:wave[u.side]+(u.row==='flag'?0:r.range(...after));
    // The first freighter comes while the camera waits for it (cinema.js).
    if(u.guest&&!u.from&&!w.cargo){w.cargo=ship;ship.arrive=2.75;}
    f.ships.push(ship);w.ships.push(ship);
    if(ship.die<Infinity)w.kills.push(ship);
  }
  for(const f of w.fleets)f.ships.sort((a,b)=>b.rank-a.rank);
  // Wings. Losses fall on one craft after the other.
  for(const u of record.units){
    if(!u.wing)continue;
    const f=w.fleets[u.side],bomber=u.kind==='bombers';
    const row=u.squad={f,index:f.squadrons.length,phase:r()*TAU,speed:r.range(.13,.19),high:r.range(20,46),range:r.range(70,130),
      y:r.range(-20,30),z:r.range(-60,60),bank:r()*TAU,x:r.range(-60,40),cross:r.range(25,60),members:[],
      // They leave from the ship with the hangar, but fight on without it.
      home:(u.in.find(l=>l.kind==='hangar'&&l.from.kind==='carrier')??u.in.find(l=>l.kind==='hangar'))?.from.ship??f.ships[0],base:f.ships[0],hangar:u.in.some(l=>l.kind==='hangar'),side:u.index%2?1:-1,launch:u.from?time(u.from)-1.1:openAt-1.1+u.index*.5,mission:'strike',target:w.fleets[1-u.side].ships[0]};
    for(let k=0;k<cards[u.kind].craft;k++){
      const craft={id:uid++,f,row,k,unit:u,wing:(k%2?1:-1)*Math.ceil(k/2),rank:0,pos:vec(),rot:new Quaternion(),vel:vec(),
        phase:r()*TAU,length:lengths[0]*r.range(.95,1.15)*(bomber?1.38:1),bomber,arrive:row.launch+k*.15,die:Infinity,depart:Infinity};
      // One to each step of the paths (planFlights), or two would share a place.
      if(isFlattop(row.home))craft.arrive=(Math.ceil(row.launch*6)+k)/6-1e-6;
      row.members.push(craft);f.wings.push(craft);w.fighters.push(craft);
    }
    row.left=[...row.members];
    f.squadrons.push(row);
  }
  for(const f of w.fleets)for(const row of f.squadrons){
    const foes=w.fleets[1-f.side],prey=foes.squadrons[row.index%Math.max(1,foes.squadrons.length)];
    if(!row.members[0].bomber&&prey){row.mission='hunt';row.prey=prey;}
    else if(!row.members[0].bomber)row.target=r.pick(foes.ships);
  }
  // The shots.
  const events=[],drawn=new Map(),turns=new Map(),flares=w.flares=[];
  const craft=(u,k=0)=>u.squad.left[(k)%Math.max(1,u.squad.left.length)]??u.squad.members.at(-1);
  // Losses are handed out in the order the hits land.
  for(const e of [...record.events].sort((a,b)=>a.end-b.end)){
    if(!e.to.wing||e.late)continue;
    const list=e.to.squad.left,end=time(e.end);
    if(e.downs&&list.length){
      e.victim=list.shift();e.victim.die=end;
      for(let i=1;i<e.downs&&list.length;i++)list.shift().die=end+i*.11;
    }
  }
  for(const e of record.events){
    if(e.late)continue;
    const n=(turns.get(e.u)??0)+1;turns.set(e.u,n);
    const t=time(e.t),end=time(e.end);
    const flying=(u,from,until)=>u.squad.members.filter(m=>m.arrive<from&&m.die>=until);
    const gun=e.u.wing?flying(e.u,t,t+.01)[n%2]??flying(e.u,t,t+.01)[0]:e.u.ship;
    const target=e.to.wing?e.victim??r.pick(flying(e.to,t,end+.01).concat(e.to.squad.members.filter(m=>m.die>=end)).slice(0,6)):e.to.ship;
    if(!gun||!target||gun.die<t||target.die<end)continue;
    const shot={game:true,t,end,gun,target,kind:e.kind,side:r()<.5?-1:1,at:r.range(-.36,.36),bias:r.range(-1,1),seed:Math.floor(r()*997),source:e};
    if(e.miss||e.decoy)shot.miss=vec(0,(r()<.5?-1:1)*(5+target.length*.14),(r()<.5?-1:1)*(9+target.length*.2));
    if(!target.rank)shot.intercept=true;
    // It goes for a flare that the craft lets go of just before.
    if(e.decoy)flares.push(shot);
    if(e.kill&&target.rank)shot.kill=true;
    if(e.field)shot.field_={...e.field,through:!!e.dealt};
    if(e.kind==='arc'){
      shot.until=time(e.until);shot.hop=e.hop;
      let from=e.from;while(from&&!drawn.has(from))from=from.from;
      if(from)shot.from=drawn.get(from);else shot.hop=0;
    }
    if(e.kind==='swarm'){
      shot.pack=e.pack;shot.lead=e.lead&&drawn.get(e.lead)||null;
      if(shot.lead){shot.seed=shot.lead.seed+e.pack*31;shot.side=e.pack%2?-shot.lead.side:shot.lead.side;}
      else shot.pack=0;
    }
    drawn.set(e,shot);events.push(shot);
    // A capital ship fires a salvo. The last round is the one that counts.
    if(target.rank&&gun.rank>=3&&['cannon','plasma','ion'].includes(e.kind)&&e.u.arms[0].every===e.arm?.every){
      shot.mount=0;shot.broadside=true;
      // Nothing leaves a cloaked ship before it shows itself.
      if(!e.u.cloaks?.some(c=>c.until<=e.t&&c.until>e.t-.31))for(let i=1;i<gun.rank-1;i++)events.push({...shot,source:null,kill:false,mount:i,t:t-i*.15,end:end-i*.15,at:Math.max(-.4,Math.min(.4,shot.at+i*.09)),
        field_:shot.field_&&{before:shot.field_.before,after:shot.field_.before,broke:false,through:false}});
    }
  }
  // Black holes tear a piece out of the flagship.
  for(const e of events){
    if(e.kind!=='gravity')continue;
    const u=e.target,split=!u.unit.dodge&&u.die<Infinity&&u.die>e.end+9;
    const center=split?vec(r.range(.17,.23),0,0):vec(r.range(-.02,.2),r.range(0,.03),(r()<.5?1:-1)*r.range(.1,.13)),size=split?.21:.19*(1-.45*u.unit.dodge);
    course(u,e.end);
    // Thrusters pull it away as the hole comes, so that less of it is caught, and
    // it stays away until the hole has closed. The next hole finds it as it lies.
    const slip=u.breach||u.die<=e.end+1.2?0:u.unit.dodge;
    if(slip){
      const out=Math.sign(onHull(u,0,0,center.z).z-u.pos.z);
      u.maneuver.dodges.push({end:e.end,side:-Math.sign(center.z),evasion:vec(0,-6,-out*30).multiplyScalar(slip/.7),hold:fieldDuration});
      course(u,e.end);
    }
    if(u.die>e.end+1.2&&!u.breach)u.breach=breach(u,e.end,true,{split,center,radius:size});
    const p=onHull(u,center.x,center.y,center.z);
    const radius=Math.min(140,size*u.length*.66/.164);
    Object.assign(e,{field:p,outcome:split?'split':'graze'});
    w.breachedRanks.add(u.f.side+':'+u.rank);w.gravityTarget=u;
    w.wells.push({t:e.end,p,radius,source:u,weapon:true,outcome:e.outcome,victims:[u],miss:u.breach?.time!==e.end});
  }
  w.kills.sort((a,b)=>a.die-b.die);
  setupFailures(w);
  aftermath(w,random(seed+'/aftermath'));
  const tracks=new Map();
  for(const m of record.marks)if(m.u.ship){if(!tracks.has(m.u.ship))tracks.set(m.u.ship,[]);tracks.get(m.u.ship).push(m);}
  // The hull bends with what it has lost, and a wreck keeps the shape it had.
  // Straightening takes longer than giving way. All of it is known before the
  // shots are laid, so that they land on the plate as it stands by then, and
  // before the wings are, that fly out along a hull that may be bent.
  for(const ship of w.ships){
    const u=ship.unit,holes=record.events.filter(e=>e.kind==='gravity'&&e.to===u&&e.dealt);
    const hits=(tracks.get(ship)??[]).map(m=>({t:time(m.t),hp:m.hp,pull:holes.find(e=>e.end===m.t&&m.dmg)?.dealt})).filter(h=>h.t<ship.die-.01);
    // On show it lies as it does on the board.
    if(record.shown===u){
      const dent=((dents[u.kind]??0)+(u.spec?.id??0)%looks*5)%16,k=u.hurt?rend({rank:u.rank,family:ship.f.family,grade:gradeOf(u.hurt),nr:(u.spec?.id??0)%looks,dent}):null;
      ship.dent=dent;ship.rend=k;ship.strain=k?.strain??0;continue;
    }
    ship.strains=bending(hits,u.hp0,u.max,Math.min(ship.die,w.end));
  }
  planFlights(w);
  w.wells.sort((a,b)=>a.t-b.t);
  w.events=events.sort((a,b)=>a.t-b.t);
  w.heavy=w.events.filter(e=>heavy.has(e.kind)&&!e.hop&&!e.pack);
  // What the field of a ship held at any time.
  w.fieldAt=(ship,t)=>{
    const m=tracks.get(ship)?.findLast(m=>time(m.t)<=t),u=ship.unit;
    const now=u.shieldMax?(m?m.shield:u.shieldMax)/u.shieldMax:0;
    return now?{before:now,after:now,broke:false}:null;
  };
  for(const u of w.ships)u.reboots=(tracks.get(u)??[]).filter(m=>m.up).map(m=>time(m.t)).filter(t=>t<u.die-.5);
  // When a ship is out of sight. It comes in for all to see and then fades. At
  // the end of the battle every cloak goes off.
  for(const u of w.ships)if(u.unit.cloaks)u.veils=u.unit.cloaks.map(c=>({from:c.from?time(c.from):u.arrive+.6,until:Math.min(time(Math.min(c.until,record.t)),u.die)}));
  for(const u of w.fighters)if(u.unit.cloaks)u.veils=u.unit.cloaks.map(c=>({from:c.from?time(c.from):u.arrive+1.2,until:Math.min(time(Math.min(c.until,record.t)),u.die)})).filter(v=>v.from<v.until);
  w.welds=record.welds.map(e=>({from:e.from.ship,to:e.to.ship,t:time(e.t),until:time(e.until)}));
  w.marks=record.marks.map(m=>({...m,t:time(m.t)}));
  w.struck=(record.struck??[]).map(h=>({t:time(h.t),key:h.key,ship:h.u.ship}));
  // Not every battle ends with a flagship (sites.js). When the time is up, whoever
  // got what it came for jumps away: the camera is with the first of them.
  if(record.why==='guest')w.last=record.units.filter(u=>u.guest&&u.side!==record.winner&&u.die<Infinity).sort((a,b)=>b.die-a.die)[0]?.ship;
  if(record.why==='time'){
    const task=record.fleets[1].task?.key,off=task==='hold'?w.fleets[1].ships:task==='chase'?[w.fleets[1].ships[0]]:record.units.filter(u=>u.guest).map(u=>u.ship);
    const gone=off.filter(u=>u.die===Infinity&&u.arrive<w.finale);gone.forEach((u,i)=>{u.depart=w.finale+1.5+i*.28;});
    w.leaves=gone[0];
    if(task==='hold')for(const u of w.fleets[1].wings)if(u.die===Infinity)u.depart=w.finale+2+(u.id%7)*.12;
  }
  return w;
}
// When a large ship first comes apart, and which one: a moment after the first
// section lets go, when the gap can be seen. Null in a battle without one.
export function firstTear(w){
  let best=null;
  for(const u of w.kills){
    if(u.rank<3||!u.breakup)continue;
    const t=u.die+Math.min(...u.breakup.parts.map(g=>g.start))+.3;
    if(!best||t<best.t)best={t,u};
  }
  return best;
}
