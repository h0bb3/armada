import {strained,strainAt} from './strain.js';
import {makeFracture,moveParts} from './fracture.js';
import {styles,styleOf,isFlattop,slip} from './styles.js';
import {breach,moveBow,moveLoose} from './breach.js';
import {tactics,steer,orders,disrupted} from './tactics.js';
import {arsenal} from './arsenal.js';
import {careful,lean,sway,traffic} from './traffic.js';
import {aftermath} from './aftermath.js';
import {slacken} from './bend.js';
import {Vector3, Quaternion, Euler, MathUtils} from 'three';
export const vec = (x,y,z)=>new Vector3(x,y,z);
export const {clamp,lerp, smoothstep} = MathUtils;
export const TAU = Math.PI*2;
export const lengths = [1.73,27,56,112,208];
export const classes = ['Fighter','Destroyer','Cruiser','Battleship','Carrier'];
export function hash(str) {
  let a = 0x811c9dc5;
  for (let i=0;i<str.length;i++) a = Math.imul(a ^ str.charCodeAt(i),16777619);
  return a>>>0;
}
export function random(str) {
  let s = hash(str);
  const r = () => {
    let a = s += 0x6d2b79f5;
    a = Math.imul(a ^ (a>>>15), a|1);
    a ^= a + Math.imul(a ^ (a>>>7), a|61);
    return ((a ^ (a>>>14))>>>0) / 4294967296;
  };
  r.pick = arr=>arr[Math.floor(r()*arr.length)];
  r.range = (a,b)=>a+(b-a)*r();
  return r;
}
export const sectors = ['Vesper','Arcadia','Kepler','Thalos','Sable','Tycho','Eidolon','Orion','Helion','Nereid','Kestrel','Aster','Oberon','Lysara','Varuna','Io','Rhea','Dione','Cygnus','Sirius','Selene','Altair','Lyra','Aurelia','Caelum','Bellatrix'];
const outerSectors=['Alcyone','Antares','Carina','Eos','Hadar','Hesperus','Sadr','Mirach','Nashira','Calypso','Castor','Pollux','Draco','Bellona','Carme','Elara','Cressida','Nysa','Hydrus','Zosma','Ishtar','Galatea','Tethys','Ariel','Umbriel','Rigel','Praxis','Talitha','Alcor','Athena','Canopus','Rigelus','Atlas','Acheron','Miranda','Charon','Artemis','Mizar','Triton','Halcyon','Achernar','Metis','Nix','Deneb','Cetus','Maia','Eris','Ioannes','Proteus','Hyperion','Ceres','Fornax','Perseus','Andromeda'];
const regions = ['Reach','Rift','Prime','Gate','Expanse','Drift','Minor','Strait','Pass','Veil','Belt','IX','Rise','IV','Deep','Terminus'];
const houses = ['Valkyr','Aquila','Solis','Lyrian','Orion','Argent','Cygnus','Axiom','Corvus','Altair','Pavo','Atlas','Nadir','Oryn','Hydra','Hyperion','Vega','Nova','Arcturus','Vesta'];
const cold=['#86c6f4','#85b6ff','#80d7e5','#85ceee','#93afff'];
const hot=['#ff9b60','#ed805d','#ffb46f','#ff7654','#f0844f'];
const glass=['#b58cff','#7df0b4','#ef86e8','#a6f279','#8f9bff'];
// Links from before the third fleet keep their two styles. New battles carry
// a mark in the seed and draw their pair from all three.
const marked=/^[2-6]-/;
export function stylePair(seed){
  if(!marked.test(seed))return null;
  const c=random(seed+'/styles'),pair=c.pick([[0,1],[0,2],[0,2],[1,2],[1,2]]);
  const turn=c()<.5,light=c.pick(glass);
  return {pair:turn?[pair[1],pair[0]]:pair,light};
}
// New battles let wreckage collide. Those behind
// ?look=classic do not.
export function nextSeed(crumbling=true){
  return (crumbling?'5-':'3-')+Array.from(crypto.getRandomValues(new Uint8Array(4)),x=>x.toString(16).padStart(2,'0')).join('');
}
export const timeEnd = 150; // the longest battle; each one stops at its own w.end
export const finale = 157;
export const firstShot=12.4;
export const warpDuration=.72;
export const rackDelays=[.23,.47,.86,1.14];
export const fireballCount=low=>low?14:27;
// The same fragments drive the visible fireballs and their spatial voices.
export function fragments(seed){
  const rng=random(seed+'/fragments');
  return Array.from({length:187},()=>{
    const speed=rng.range(.06,.68);
    return {dir:vec(rng()-.5,rng()-.5,rng()-.5).normalize().multiplyScalar(speed),
      spin:rng()*6,power:rng.range(.45,1.52),delay:rng.range(0,.64)};
  });
}
export function fireballOrigin(u,out){
  return onHull(u,u.failure==='core'?-.19:u.failure==='drive'?-.34:u.failure==='fuel'?.09:u.breach?.bow?-.04:.18,0,0,out);
}
export function battleSpeed(w,t){
  for(const m of w.kills){
    if(m.rank<3)continue;
    const dt=t-m.die;
    if(dt>.19&&dt<1.84)return 1-.58*smoothstep(dt,.19,.42)*(1-smoothstep(dt,1.19,1.84));
  }
  return 1;
}
// Ship positions stay at real-space coordinates for targeting and camera
// blocking. Only the arrival shot traverses the final jump corridor.
export function warpOffset(u,t){
  if(t>u.depart)return clamp((t-u.depart)/warpDuration,0,1)**3*2400;
  const left=clamp((u.arrive-t)/warpDuration,0,1);
  return -(left**3)*(1150+u.length*2);
}
export function makeWorld(seed) {
  const r = random(seed), formation=random(seed+'/layout'), sc=random(seed+'/scenario');
  const catalog=random(seed+'/names'),inner=r.pick(sectors);
  const name=(catalog()<.34?inner:catalog.pick(outerSectors))+' '+r.pick(regions);
  const first = r.pick(houses);
  const winner = r()<.5?0:1, family = r()<.5?1:0;
  const tempo = sc.pick(['ambush','escalation','siege','melee']);
  const cfg = {
    ambush:{first:[5.4,8.2],end:[139,149],warp:[[.75,1.85],[2.3,4.3]],bias:.74,winLoss:[.42,.60]},
    melee:{first:[7.2,10.5],end:[143,154],warp:[[.95,2.2],[1.8,3.9]],bias:1.0,winLoss:[.48,.68]},
    escalation:{first:[10.2,13.4],end:[150,158],warp:[[1.2,2.4],[4.8,7.3]],bias:1.28,winLoss:[.34,.55]},
    siege:{first:[12.2,15.0],end:[154,160],warp:[[1.3,2.5],[5.5,8.2]],bias:1.55,winLoss:[.30,.48]}
  }[tempo];
  const worldFirst = +sc.range(...cfg.first).toFixed(2);
  const worldFinale = +sc.range(...cfg.end).toFixed(2);
  const departBase = +Math.min(168.4,worldFinale+7.6).toFixed(2);
  // The next battle opens a few seconds after the winner's jump, however early it was won.
  const end = +Math.min(timeEnd,departBase+4).toFixed(2);
  const warpBases = [sc.range(...cfg.warp[0]),sc.range(...cfg.warp[1])];
  if(sc()<.5)warpBases.reverse();
  const plans=['pincer','spearhead','defense','swarm'];
  const arrivals=['echelon','simultaneous','flanking'];
  const fleets = [0,1].map(side=>({
    side, sign:1-side*2, name:side?r.pick(houses.filter(h=>h!==first)):first,
    light:r.pick(side?hot:cold), family:family^side, sweep:r.range(.65,1.3),
    arm:r.range(.82,1.14), fin:r.range(.85,1.35),
    plan:sc.pick(plans), arrival:sc.pick(arrivals),
    ships:[], wings:[], squadrons:[]
  }));
  const styled=stylePair(seed);
  if(styled)for(const f of fleets){
    f.family=styled.pair[f.side];
    if(f.family===2)f.light=styled.light;
  }
  const world = {seed,name,fleets,winner,tempo,firstShot:worldFirst,finale:worldFinale,
    departBase,end,ships:[],fighters:[],kills:[]};
  world.shards=fragments(seed);
  let uid=0;
  for(const f of fleets){
    const s=f.sign, won=winner===f.side;
    const plan=f.plan;
    const counts={
      spearhead:{bb:2+Math.floor(sc()*3),cr:5+Math.floor(sc()*4),dd:8+Math.floor(sc()*6),sq:15+Math.floor(sc()*7)},
      pincer:{bb:2+Math.floor(sc()*2),cr:6+Math.floor(sc()*4),dd:10+Math.floor(sc()*7),sq:17+Math.floor(sc()*7)},
      defense:{bb:3+Math.floor(sc()*2),cr:5+Math.floor(sc()*4),dd:9+Math.floor(sc()*6),sq:15+Math.floor(sc()*6)},
      swarm:{bb:1+Math.floor(sc()*2),cr:4+Math.floor(sc()*4),dd:12+Math.floor(sc()*7),sq:22+Math.floor(sc()*8)}
    }[plan];
    const add=(rank,x,y,z,die)=>{
      const length=lengths[rank]*formation.range(.9,1.1);
      const ship = {id:uid++, f,rank, origin:vec(x*s,y,z*s), length,die,
        phase:formation()*TAU, yaw:formation.range(.09,.49), pos:vec(), rot:new Quaternion(),
        vel:vec(), spin:formation.range(.6,1.4)};
      f.ships.push(ship); world.ships.push(ship);
      if(die<timeEnd) world.kills.push(ship);
      return ship;
    };
    const cx=plan==='spearhead'?-formation.range(164,196):plan==='defense'?-formation.range(212,248):-formation.range(184,234);
    const cz=plan==='spearhead'?formation.range(-56,56):formation.range(-98,98);
    const carrier=add(4,cx,formation.range(-24,28),cz,won?Infinity:worldFinale);
    carrier.yaw=formation.range(.18,.38); carrier.length=208;
    const winRate=sc.range(...cfg.winLoss);
    const capWinStart=Math.max(worldFirst+24,tempo==='ambush'?36:tempo==='melee'?44:58);
    const capWinEnd=worldFinale-7;
    const winBbLoss=won?(sc()<.34?0:sc()<.78?1:Math.min(2,counts.bb-1)):counts.bb;
    const bbDieTimes=[];
    for(let i=0;i<winBbLoss;i++){
      const frac=(i+.5)/Math.max(1,winBbLoss);
      const tDie=lerp(capWinStart,capWinEnd,clamp(frac+formation.range(-.14,.14),.04,.96));
      bbDieTimes.push(+tDie.toFixed(2));
    }
    for(let i=0;i<counts.bb;i++){
      const lane=counts.bb===1?0:((i/(counts.bb-1))*2-1);
      const bx=plan==='spearhead'?-formation.range(166,254):plan==='defense'?-formation.range(218,302):-formation.range(185,318);
      const bz=plan==='spearhead'?lane*formation.range(64,118)+formation.range(-18,18):
        plan==='pincer'?(i%2?1:-1)*formation.range(118,225):
        lane*formation.range(130,220)+formation.range(-24,24);
      const by=formation.range(-66,66);
      const die=i<bbDieTimes.length?bbDieTimes[i]:Infinity;
      add(3,bx,by,bz,die);
    }
    const shipTime=()=>lerp(worldFirst+8,worldFinale-3.5,clamp(formation()**cfg.bias,.02,.98));
    for(let i=0;i<counts.cr;i++){
      const a=i/counts.cr*TAU+.6*f.side;
      const rx=plan==='spearhead'?-formation.range(135,285):plan==='defense'?-formation.range(185,335):-formation.range(145,340);
      const rz=plan==='spearhead'?Math.cos(a)*165:plan==='pincer'?(i%2?1:-1)*formation.range(135,275):Math.cos(a)*245;
      const ry=Math.sin(a)*96+formation.range(-14,14);
      const die=won&&formation()>winRate?Infinity:shipTime();
      add(2,rx,ry,rz,die);
    }
    for(let i=0;i<counts.dd;i++){
      const lane=i%2,span=Math.max(1,Math.ceil(counts.dd/2)-1);
      const frac=Math.floor(i/2)/span;
      const dx=plan==='swarm'?-formation.range(98,295):plan==='defense'?-formation.range(160,348):-formation.range(115,350);
      const dz=plan==='spearhead'?lerp(-165,165,frac)+lane*28:
        plan==='pincer'?(lane?1:-1)*formation.range(125,285):
        lerp(-255,255,frac)+lane*36;
      const dy=formation.range(-104,100);
      const die=won&&formation()>winRate?Infinity:shipTime();
      add(1,dx,dy,dz,die);
    }
    for(let j=0;j<counts.sq;j++) {
      const row = {f, index:j, phase:formation()*TAU, speed:formation.range(.086,.172),
        high:formation.range(24,92), range:formation.range(72,235),
        y:formation.range(-65,67), z:formation.range(-204,204), bank:formation.range(0,TAU),
        x:formation.range(-97,95), cross:formation.range(25,92), members:[]};
      for(let k=0;k<8;k++){
        const wing = (k%2?1:-1)*Math.ceil(k/2);
        const unit = {id:uid++,f,row,k,wing,rank:0,pos:vec(),rot:new Quaternion(),vel:vec(),
          phase:formation()*TAU, length:lengths[0]*formation.range(.84,1.21),
          die:won&&formation()<.48?Infinity:formation.range(worldFirst+4,worldFinale-2)};
        f.wings.push(unit); row.members.push(unit); world.fighters.push(unit);
      }
      f.squadrons.push(row);
    }
    // A close escort for the opening tracking shot.
    Object.assign(f.squadrons[0],{x:-34,y:18,z:159,high:19,phase:-.96,bank:.97,
      speed:.174,range:155,cross:58});
  }
  const staging=random(seed+'/arrival');
  for(const f of fleets){
    const base=warpBases[f.side];
    const capitals=f.ships.filter(u=>u.rank>=3);
    for(const [i,u] of f.ships.entries()){
      if(i===0){u.arrive=base;continue;}
      if(f.arrival==='simultaneous'){
        u.arrive=Math.min(worldFirst-1.1,base+staging.range(.08,1.08));
      }else if(f.arrival==='flanking'&&u.rank<=2&&i%3===0){
        u.arrive=worldFirst+staging.range(2.2,10.8);
      }else{
        const group=1+Math.floor((i-1)/5);
        u.arrive=Math.min(worldFirst-1.1,base+group*staging.range(.45,.72)+staging.range(-.12,.18));
      }
      if(u.die<timeEnd&&u.rank<4){
        u.die=clamp(Math.max(u.die,u.arrive+15),u.arrive+15,worldFinale-2.2);
      }
    }
    const launchStart=Math.max(4.0,Math.min(worldFirst-1.4,base+6.5));
    const launchStep=Math.min(3.4,(worldFinale-34-launchStart)/Math.max(1,f.squadrons.length));
    for(const row of f.squadrons){
      row.launch=launchStart+row.index*launchStep+staging.range(0,1.0);
      row.home=capitals[row.index%capitals.length];
      row.side=row.index%2?1:-1;
      for(const fighter of row.members){
        fighter.arrive=row.launch+fighter.k*.17;
        if(fighter.die!==Infinity){
          fighter.die=Math.min(worldFinale+1.5,Math.max(fighter.die,fighter.arrive+staging.range(12,28)));
          if(fighter.die<=fighter.arrive+2)fighter.die=Math.min(timeEnd-2.5,fighter.arrive+10);
        }
      }
    }
  }
  const exit=random(seed+'/departure');
  for(const u of [...world.ships,...world.fighters])u.depart=u.die<timeEnd?Infinity:
    u.rank===4?departBase:u.rank?exit.range(departBase-3.0,departBase-.2):exit.range(departBase-4.0,departBase-1.6);
  tactics(world,random(seed+'/tactics'));
  const sc2=random(seed+'/smallcraft');
  for(const f of fleets){
    const heavy=fleets[1-f.side].ships.filter(u=>u.rank>=2);
    for(const row of f.squadrons){
      if(row.mission==='strike'){
        row.target=sc2.pick(heavy);
        for(const u of row.members){u.bomber=true;u.length*=1.38;}
      }
    }
  }
  if(careful(seed))traffic(world);else separateFormations(world.ships);
  planGravity(world);
  world.kills.sort((a,b)=>a.die-b.die);
  setupFailures(world);
  aftermath(world,random(seed+'/aftermath'));
  planFlights(world);
  world.events=salvos(world);
  emitGravity(world);
  orders(world,random(seed+'/orders'));
  intercepts(world);
  batteries(world);
  smallCraftCombat(world,random(seed+'/smallcraft-fire'));
  arsenal(world,random(seed+'/arsenal'));
  return world;
}
const orientation = new Euler(0,0,0,'YXZ');
const drift=vec();
export function course(ship,t,p=ship.pos) {
  if(ship.strains)ship.strain=strainAt(ship.strains,t);
  const {f,phase,origin,rank,yaw}=ship, s=f.sign;
  const rate = [0,1.03,.82,.58,.47][rank];
  const at=Math.min(t,ship.systems?.drive.down??Infinity),a=phase+at*.038;
  const velocity=p===ship.pos?ship.vel:drift;
  velocity.set(s*(rate+.19*Math.cos(a)),.26*Math.cos(a*1.14),s*(.304*Math.sin(a)-rate*Math.sin(yaw)));
  const steering=steer(ship,t,p,velocity);
  p.add(origin);
  p.x += s*(at*rate+Math.sin(a)*5);
  p.z -= s*(at*rate*Math.sin(yaw)+8*Math.cos(a));
  p.y += Math.sin(a*1.14)*6;
  const swayed=ship.lane?sway(ship,t,p,velocity):null;
  if(p===ship.pos){
    orientation.set(.035*Math.cos(a)+steering.bank,yaw+(s<0?Math.PI:0)+.1*Math.sin(a)+steering.yaw,.045*Math.sin(a*1.14));
    if(swayed){
      orientation.x+=lean.bank;orientation.y+=lean.yaw;
      if(lean.charge){
        // A ship that has lost its helm runs nose first into the crash.
        // It comes round the same way all through, also from nearly astern.
        const from=orientation.y+(ship.ram.way??0),turn=Math.atan2(-lean.run.z,lean.run.x)-from;
        lean.turn=(ship.ram.way??0)+Math.atan2(Math.sin(turn),Math.cos(turn));
        orientation.y+=lean.turn*lean.charge;
        orientation.z+=(Math.atan2(lean.run.y,Math.hypot(lean.run.x,lean.run.z))-orientation.z)*lean.charge;
      }
    }
    ship.rot.setFromEuler(orientation);
  }
  return p;
}
// Settle once which way a runaway turns: the way its last heading asks for.
export function settleTurn(ship){
  ship.ram.way=0;
  course(ship,ship.ram.to);
  ship.ram.way=lean.turn;
}
export function driftShip(ship,t){
  course(ship,Math.min(t,ship.die));
  if(t>ship.die&&!ship.breakup?.core){
    ship.pos.addScaledVector(ship.wake??ship.vel,t-ship.die);
    if(ship.knocks)for(const k of ship.knocks)if(t>k.t)ship.pos.addScaledVector(k.push,t-k.t);
  }
}
// four horizontal separating axes, accounting for both ships' changing yaw.
// The offset is constant for the entire encounter, even when seeking.
function separateFormations(ships){
  const fleet=[...ships].sort((a,b)=>b.length-a.length);
  const keel=vec(),clearance=[];
  const tracks=fleet.map(u=>{
    const path=[];
    for(let i=0;i<=Math.ceil(Math.min(timeEnd,u.die));i++){
      course(u,Math.min(i,u.die));keel.set(1,0,0).applyQuaternion(u.rot);
      path.push({x:u.pos.x,z:u.pos.z,y:u.pos.y,c:keel.x,s:keel.z});
    }
    return path;
  });
  for(let i=0;i<fleet.length;i++){
    const a=fleet[i],ax=.56*a.length,az=styles[a.f.family].half*a.length;
    clearance.length=0;
    for(let j=0;j<i;j++){
      const b=fleet[j],bx=.56*b.length,bz=styles[b.f.family].half*b.length;
      const margin=.113*(a.length+b.length)+1.5;
      let low=Infinity,high=-Infinity;
      for(let k=0;k<Math.min(tracks[i].length,tracks[j].length);k++){
        const u=tracks[i][k],v=tracks[j][k],x=v.x-u.x,z=v.z-u.z;
        const c=Math.abs(u.c*v.c+u.s*v.s),s=Math.abs(u.c*v.s-u.s*v.c);
        if(Math.abs(x*u.c+z*u.s)>ax+bx*c+bz*s+3||
           Math.abs(z*u.c-x*u.s)>az+bz*c+bx*s+3||
           Math.abs(x*v.c+z*v.s)>bx+ax*c+az*s+3||
           Math.abs(z*v.c-x*v.s)>bz+az*c+ax*s+3)continue;
        low=Math.min(low,v.y-u.y-margin);high=Math.max(high,v.y-u.y+margin);
      }
      if(low<high)clearance.push([low,high]);
    }
    let up=0,down=0;
    clearance.sort((a,b)=>a[0]-b[0]);
    for(const [lo,hi] of clearance)if(up>lo&&up<hi)up=hi;
    clearance.sort((a,b)=>b[1]-a[1]);
    for(const [lo,hi] of clearance)if(down<hi&&down>lo)down=lo;
    const delta=up<-down?up:down;
    a.origin.y+=delta;
    for(const v of tracks[i])v.y+=delta;
  }
}
const hangar=vec(),departure=vec(),rally=vec();
function route(u,t,p=u.pos) {
  const {f,phase,row:r,wing}=u, s=f.sign;
  const a = r.phase + t*r.speed - Math.abs(wing)*.055;
  const b = a*1.59+r.bank;
  const wave = phase+t*.46;
  p.set((r.x+Math.sin(a)*r.range+Math.sin(wave)*2.6)*s,
    r.y+Math.cos(b)*r.high+wing*1.85+1.6*Math.cos(wave),
    (r.z+r.cross*Math.sin(a*2+r.bank)+wing*6.2+Math.cos(wave)*4)*s);
  const age=t-u.arrive;
  const home=r.home,link=Math.min(home.link.down,f.blackout,(r.base??home).die);
  const join=smoothstep(age,6,r.mission==='hunt'?18:13)*(1-smoothstep(t,link,link+7));
  if(join>0&&r.mission==='escort'){
    const turn=t*.171+r.bank+wing*.046;
    rally.set(Math.cos(turn)*(home.length*.61+37)-Math.abs(wing)*4,
      18+10*Math.sin(turn*2)+wing*2.7,r.side*(home.length*.33+28)+Math.sin(turn)*23+wing*4.4);
    p.lerp(rally.applyQuaternion(home.rot).add(home.pos),join);
  }else if(join>0&&r.mission==='hunt'){
    const prey=r.prey.members[u.k%r.prey.members.length],trailTime=t-1.05-Math.abs(wing)*.19;
    const chase=join*(1-smoothstep(trailTime,prey.die,prey.die+8));
    if(trailTime>prey.arrive&&chase>0){
      fly(prey,Math.min(trailTime,prey.die),rally);
      rally.y+=5+wing*1.45;rally.z+=wing*2.7;
      p.lerp(rally,chase);
      // Climb over the line during the long intercept, then drop in astern.
      p.y+=Math.sin(chase*Math.PI)*(36+wing*3);
    }
  }else if(join>0&&r.mission==='strike'&&r.target){
    const target=r.target,engage=join*(1-smoothstep(t,target.die-1,target.die+5));
    if(engage>0){
      const pass=t*.34+r.bank+wing*.055;
      rally.set(Math.cos(pass)*(target.length*.78+44)-Math.abs(wing)*4.5,
        Math.sin(pass*2)*(target.length*.26+24)+wing*3.2,
        Math.sin(pass)*(target.length*.52+34)+r.side*14+wing*4.8);
      p.lerp(rally.applyQuaternion(target.rot).add(target.pos),engage*.88);
    }
  }
  if(t>link){
    const scatter=smoothstep(t,link,link+9);
    p.z+=scatter*wing*13;p.y+=scatter*Math.sin(phase)*31;
    if(t>f.ships[0].die)p.x-=s*6*(t-f.ships[0].die)**2;
  }
  let pace=21,hold=1;
  if(age<8){
    // Out over the side, or straight ahead between the hangars of a carrier.
    const ahead=isFlattop(home);pace=ahead?slip.speed:21;hold=ahead?slip.until:1;
    // A damaged hull bends, and the way out bends with it as far as the bow.
    const run=slip.x+Math.max(0,age)*pace/home.length,out=Math.min(run,.56);
    if(ahead)onHull(home,out,slip.y,r.side*slip.z,hangar);else onHull(home,-.06,.018,r.side*styles[home.f.family].bay,hangar);
    (ahead?departure.set(1,0,0):departure.set(1,.06,r.side*.42)).applyQuaternion(home.rot);
    hangar.addScaledVector(departure,ahead?(run-out)*home.length:Math.max(0,age)*pace);
    p.lerp(hangar,1-smoothstep(age,hold,8));
  }
  if(p===u.pos){
    const v=u.vel.set(s*(Math.cos(a)*r.range*r.speed+1.196*Math.cos(wave)),
      -Math.sin(b)*r.high*r.speed*1.59-.736*Math.sin(wave),
      s*(r.cross*Math.cos(a*2+r.bank)*2*r.speed-1.84*Math.sin(wave)));
    if(age<8)v.lerp(departure.multiplyScalar(pace),1-smoothstep(age,hold,8));
    u.rot.setFromEuler(orientation.set(.58*Math.sin(b)+.14*Math.sin(wave),
      Math.atan2(-v.z,v.x),Math.atan2(v.y, Math.hypot(v.x,v.z))));
  }
  return p;
}
const steps=6;
const pointA=vec(),pointB=vec(),slope=vec();
// Sample deterministic flight paths with anticipatory separation. The
// timelines are shared by rendering, targeting, collision and camera replay.
export function planFlights(w){
  const active=new Map(),spot=vec(),ahead=vec(),d=vec(),forward=vec(),tangent=vec();
  // Only fighters within 17 units can interact. During avoidance only
  // height changes, so each x strip can retain the original flight order.
  function remember(u){
    for(let i=Math.floor((u.pos.x-17)/32);i<=Math.floor((u.pos.x+17)/32);i++){
      if(!active.has(i))active.set(i,[]);
      active.get(i).push(u);
    }
  }
  w.collisions=[];
  const count=timeEnd*steps+2;
  for(const u of w.fighters){
    u.path=new Float32Array(count*3);
    u.first=Math.ceil(u.arrive*steps);
    u.avoid=0;u.last=0;u.dodge=0;
  }
  for(const ship of w.ships)ship.axis=vec();
  for(let k=0;k<count;k++){
    const t=k/steps;
    for(const s of w.ships){
      driftShip(s,t);
      s.axis.set(1,0,0).applyQuaternion(s.rot);
      if(t>=s.die)moveParts(s,t-s.die);
    }
    for(const strip of active.values())strip.length=0;
    for(const u of w.fighters){
      if(k<u.first||k>Math.ceil(u.die*steps))continue;
      route(u,t,spot);
      if(k===u.first)spot.toArray(u.path,k*3);
      pointA.fromArray(u.path,Math.max(k-1,u.first)*3);
      pointB.copy(spot);pointB.y+=u.avoid;
      forward.subVectors(pointB,pointA).clampLength(0,10);
      u.avoid*=.93;u.dodge*=.75;
      let victim=null;
      if(!w.game)for(const b of w.blasts??[])if(t>=b.t&&t<b.t+.5&&t-u.arrive>2&&spot.distanceTo(b.u.pos)<b.reach*.62){
        victim=b.u;u.scorched=true;break;
      }
      if(!victim)for(const s of w.ships){
        const l=s.length;
        if(spot.distanceToSquared(s.pos)>(l*.84+36)**2)continue;
        // Out of the slip it is still dead ahead of its carrier for a while.
        const own=s===u.row.home,care=own&&isFlattop(s)?smoothstep(t-u.arrive,slip.until,slip.until+2.6):own&&t-u.arrive<1.6?0:1;
        if(!care)continue;
        const age=Math.max(0,t-s.die);
        const parts=age?s.breakup.parts:null;
        for(let index=0;index<(parts?.length||1);index++){
          const chunk=parts?.[index];
          if(chunk?.dead)continue;
          const half=chunk?chunk.half:.49;
          if(chunk){
            tangent.set(1,0,0).applyQuaternion(chunk.q).applyQuaternion(s.rot);
            d.copy(chunk.center).applyQuaternion(chunk.q).add(chunk.offset).multiplyScalar(l).applyQuaternion(s.rot).add(s.pos);
          }else{tangent.copy(s.axis);d.copy(s.pos);}
          ahead.subVectors(pointB,d);
          const along=ahead.dot(tangent);
          const wide=(chunk?chunk.wide:s.f.family||isFlattop(s)?styleOf(s).bay+.002:.18)*l+2,high=(chunk?chunk.high:.12)*l+2;
          if(Math.abs(along)>l*half+29)continue;
          ahead.addScaledVector(tangent,-clamp(along,-l*half,l*half));
          const lateral=Math.hypot(ahead.x,ahead.z);
          if(lateral>wide+24||Math.abs(ahead.y)>high+24)continue;
          const sign=Math.sign(ahead.y)||1;
          const lift=Math.max(0,high+9-Math.abs(ahead.y))*(1-smoothstep(lateral,wide,wide+24));
          // A fast intercept may approach from below the keel. Account
          // for the avoidance burn before testing the residual overlap.
          const evade=Math.min(u.row.mission==='hunt'?7:4.4,lift)*care;
          u.avoid+=sign*evade;
          if(lateral<wide&&Math.abs(ahead.y)<high){
            const deficit=Math.max(0,high-Math.abs(ahead.y)-evade)*care;
            if(deficit>4.5&&Math.abs(forward.y)>3.6&&t-u.arrive>3&&lateral<wide*.77){
              victim=s;break;
            }
            u.avoid+=sign*deficit;
          }
        }
        if(victim)break;
      }
      spot.y+=u.avoid;
      // Swept closest approach catches head-on crossings between samples.
      for(const v of active.get(Math.floor(spot.x/32))??[]){
        if(v.die<=t||v.row===u.row)continue;
        // Two wings share a slip, each on its own side of it.
        if(v.row.home===u.row.home&&isFlattop(u.row.home)&&v.row.side!==u.row.side&&t-Math.max(u.arrive,v.arrive)<slip.until)continue;
        const dx=spot.x-v.pos.x,dy=spot.y-v.pos.y,dz=spot.z-v.pos.z;
        if(dx*dx+dy*dy+dz*dz>289)continue;
        const q=3*Math.max(k-1,v.first);
        d.set(pointA.x-v.path[q],pointA.y-v.path[q+1],pointA.z-v.path[q+2]);
        ahead.set(dx,dy,dz).sub(d);
        const rate=ahead.lengthSq(),f=clamp(-d.dot(ahead)/Math.max(.0001,rate),0,1);
        const near=d.addScaledVector(ahead,f).length();
        if(!w.game&&near<1.32&&rate>7&&t-u.arrive>1&&t-v.arrive>1){
          spot.lerp(pointA,1-f);v.die=t;v.pos.copy(spot);spot.toArray(v.path,k*3);
          victim=v;break;
        }
        if(near<5){
          const step=(dy<0?-1:1)*(5-near)*.65;
          u.avoid+=step;spot.y+=step;
        }
      }
      if(victim&&w.game)victim=null;
      if(victim){
        u.die=t;
        if(u.scorched){u.pos.copy(spot);spot.toArray(u.path,k*3);remember(u);continue;}
        u.collision=true;
        w.collisions.push({t,other:victim,u,pos:spot.clone(),velocity:forward.clone().multiplyScalar(steps)});
      }
      u.pos.copy(spot);spot.toArray(u.path,k*3);remember(u);
    }
  }
}
export function fly(u,t,p=u.pos){
  if(!u.path)return route(u,t,p);
  const frame=clamp(t*steps,u.first,Math.ceil(u.die*steps));
  const i=Math.min(Math.floor(frame),timeEnd*steps);
  const m=Math.max(u.first,i-1),n=Math.min(i+1,Math.ceil(u.die*steps));
  pointA.fromArray(u.path,i*3);pointB.fromArray(u.path,n*3);
  p.lerpVectors(pointA,pointB,frame-i);
  if(p===u.pos){
    pointA.fromArray(u.path,m*3);
    const v=u.vel.subVectors(pointB,pointA).multiplyScalar(steps/Math.max(1,n-m));
    if(n>i){
      const after=Math.min(n+1,Math.ceil(u.die*steps),timeEnd*steps+1);
      pointA.fromArray(u.path,i*3);pointB.fromArray(u.path,after*3);
      slope.subVectors(pointB,pointA).multiplyScalar(steps/(after-i));
      v.lerp(slope,frame-i);
    }
    u.rot.setFromEuler(orientation.set(.53*Math.sin(u.row.bank+t*.29)+.15*Math.sin(u.phase+t*.46),
      Math.atan2(-v.z,v.x),Math.atan2(v.y, Math.hypot(v.x,v.z))));
  }
  return p;
}
export function stepWorld(w,t){
  for(const ship of w.ships){
    driftShip(ship,t);
    if(ship.breach?.bow)moveBow(ship,t);
    if(ship.loose)moveLoose(ship.loose,t);
    if(t>=ship.die)moveParts(ship,t-ship.die);
  }
  for(const u of w.fighters)fly(u,Math.min(t,u.die));
}
// Events are a time-indexed score. No random draws during rendering or on frame skips.
function salvos(w) {
  const r=random(w.seed+'/guns'), events=[];
  const startAt=w.firstShot, endAt=w.finale;
  for(const f of w.fleets){
    const opponents=w.fleets[1-f.side];
    for(const gun of [...f.ships,...f.wings.filter(u=>u.k===0)]){
      const large = gun.rank>0;
      let t = Math.max(startAt,gun.arrive+4)+(gun.rank===4?f.side*1.52:r()*9.7);
      while(t<Math.min(gun.die,endAt)){
        const roll=r();
        const kind=!large?'bolt':t===startAt?(f.family?'lance':'rail'):
          f.family===2?(roll<.3?'ion':roll<.56?'lance':roll<.65?'missile':'rail'):
          f.family?(roll<.22?'ion':roll<.40?'lance':roll<.49?'missile':'plasma'):
          roll<.19?'missile':roll<.38?'flak':roll<.6?'rail':'cannon';
        const dur=kind==='lance'?.82:kind==='missile'?r.range(2.9,4.7):kind==='rail'?.34:r.range(.65,1.17);
        const targets=kind==='flak'?opponents.wings.filter(m=>m.arrive+3<t&&m.die>t+dur):
          opponents.ships.filter(m=>m.arrive+1<t&&m.die>t+dur);
        const target=r.pick(targets);
        if(target&&t+dur<gun.die && (large || r()<.51)){
          events.push({t,end:t+dur,gun,target,kind,side:r()<.5?-1:1,at:r.range(-.39,.38),bias:r.range(-1,1)});
        }
        t+=large?r.range(5.2,10)/(1+.16*gun.rank):r.range(3.2,6.3);
      }
    }
  }
  for(const target of w.kills){
    if(target.felled==='blast')continue;
    // A ship about to run wild takes the shot that costs it the helm.
    const last=target.ram?.from??target.die;
    const gun = w.fleets[1-target.f.side].ships.find(u=>u.arrive+2<last-2&&u.die>target.die&&!(u.ram&&last>u.ram.from));
    if(gun) events.push({t:last-(gun.f.family?1.31:.56),end:last,gun,target,
      kind:gun.f.family?'lance':'rail',side:1,at:0,bias:.1,kill:true});
  }
  return events.filter(e=>e.kill||!(e.gun.ram&&e.end>e.gun.ram.from)&&!events.some(k=>k.kill&&e.gun===k.gun&&e.end+.55>k.t&&e.t<k.end+.55))
    .sort((a,b)=>a.t-b.t);
}
// A hunting wing fires on the squadron it is following. An escort screens
// its carrier against nearby fighters crossing its forward hemisphere.
function intercepts(w){
  const delta=vec(),forward=vec();
  for(const e of w.events){
    const pilot=e.gun,row=pilot.row;
    if(!row||row.mission==='strike'||e.t<pilot.arrive+9||disrupted(row.home,e.t)||e.t>row.home.die)continue;
    fly(pilot,e.t);forward.copy(pilot.vel).normalize();
    const screen=row.prey?.members||w.fleets[1-pilot.f.side].wings;
    let best=-Infinity,prey;
    for(const enemy of screen){
      if(enemy.arrive>e.t||enemy.die<=e.end)continue;
      fly(enemy,e.end,delta);delta.sub(pilot.pos);
      const d=delta.length(),dot=forward.dot(delta.normalize());
      if(d<3||d>122||dot<.35)continue;
      const score=dot-d*.006;
      if(score>best){best=score;prey=enemy;}
    }
    if(prey){e.target=prey;e.intercept=true;e.focus=false;}
  }
}
// Staggered mounts give a broadside a readable direction. Reserve a
// close pass over the guns, followed by counterfire from the opposite ship.
function batteries(w){
  const r=random(w.seed+'/batteries');
  const opener=r()<.5?w.fleets[0]:w.fleets[1];
  const gun=opener.ships[0],target=w.fleets[1-gun.f.side].ships[0];
  const openAt=Math.min(26,Math.max(w.firstShot+3.2,gun.arrive+6.5,target.arrive+4.5)+r.range(.4,4.2));
  const shots=w.events.filter(e=>e.kill||e.kind==='gravity'||e.system||e.miss||e.gun!==gun||e.t<openAt-4.5||e.t>openAt+5.8);
  // A clear upward intercept showcases the dorsal battery on the opening pass.
  const highTarget=w.fleets[1-gun.f.side].ships.filter(u=>u.rank>=2&&u.arrive+2<openAt&&u.die>openAt+8)
    .sort((a,b)=>b.origin.y-a.origin.y)[0]||target;
  const primaryKind=['cannon','plasma','ion'][opener.family];
  const coverKind=['rail','ion','rail'][opener.family];
  shots.push({t:openAt,end:openAt+.98,gun,target:highTarget,kind:primaryKind,at:.22,bias:.5,side:1,featured:true},
    {t:openAt+2.35,end:openAt+6.31,gun,target,kind:'missile',at:-.14,bias:.4,side:-1});
  // The escort's covering round arrives in the reverse angle, just before
  // the carrier's torpedoes thread the same screen.
  const escort=gun.f.ships.filter(u=>u.rank<4&&u.arrive+2<openAt+2.66&&u.die>openAt+5)
    .sort((a,b)=>(a.origin.z-b.origin.z)*gun.f.sign+.48*(b.origin.y-a.origin.y))[0];
  if(escort)shots.push({t:openAt+2.66,end:openAt+3.32,gun:escort,target,kind:coverKind,at:-.28,bias:.68,side:1,cover:true});
  w.opening={gun,target,start:openAt-2.46,mid:openAt+1.92,end:openAt+6.54};
  for(const e of [...shots]){
    if(e.cover||e.gun.rank<2||e.kill||!(['plasma','cannon','rail'].includes(e.kind)||e.kind==='ion'&&e.gun.f.family===2)||(!e.featured&&r()>.72)||disrupted(e.gun,e.t))continue;
    const count=e.gun.rank>=3?3:2;
    e.mount=0;e.broadside=true;
    for(let i=1;i<count;i++){
      const delay=i*(e.featured?.255:.148);
      if(e.end+delay>=Math.min(e.gun.die,e.target.die))break;
      shots.push({...e,mount:i,t:e.t+delay,end:e.end+delay,at:clamp(e.at-i*.092,-.421,.424),bias:r.range(-1,1)});
    }
  }
  // Give losses in the fighter screen an incoming round, except for
  // collisions. Select an interceptor that has the victim in front of it.
  const destination=vec(),p=vec(),dir=vec();
  const crashes=new Set(w.collisions.flatMap(c=>[c.u,c.other]));
  for(const victim of w.fighters){
    if(!isFinite(victim.die)||crashes.has(victim)||victim.scorched)continue;
    const t=victim.die-.59;fly(victim,victim.die,destination);
    let score=-Infinity,pilot=null;
    for(const row of w.fleets[1-victim.f.side].squadrons){
      const fighter=row.members[1+(victim.id%7)];
      if(fighter.arrive+1>t||fighter.die<victim.die)continue;
      fly(fighter,t);dir.subVectors(destination,fighter.pos);
      const distance=dir.length();
      if(distance<3||distance>275)continue;
      const pursuit=row.prey===victim.row&&!disrupted(row.home,t);
      const weight=p.copy(fighter.vel).normalize().dot(dir.normalize())-distance*.0018+(pursuit?.18:0);
      if(weight>score){pilot=fighter;score=weight;}
    }
    if(pilot&&score>.06)shots.push({gun:pilot,target:victim,kind:'bolt',t,end:victim.die,at:0,bias:.1,side:1,intercept:true});
  }
  w.events=shots.sort((a,b)=>a.t-b.t);
}
// Give bombers real torpedo/strafing runs, fighters active dogfights, and
// escort screens point-defense intercepts against incoming enemy torpedoes.
function smallCraftCombat(w,r){
  const added=[],p=vec(),q=vec(),fwd=vec(),delta=vec();
  const startAt=w.firstShot, endAt=w.finale;
  // 1. Bomber torpedo & strafing runs against enemy capital ships, and active dogfights.
  for(const f of w.fleets){
    const enemy=w.fleets[1-f.side];
    for(const row of f.squadrons){
      if(row.mission==='strike'){
        for(let k=0;k<2;k++){
          const u=row.members[k];
          let t=Math.max(startAt+1.5,u.arrive+5.5)+r.range(0,4.5);
          while(t<Math.min(u.die,endAt)-2.6){
            fly(u,t,p);fwd.copy(u.vel).normalize();
            let target=row.target&&row.target.arrive+1<t&&row.target.die>t+2.6?row.target:null;
            if(!target){
              let best=240;
              for(const s of enemy.ships){
                if(s.arrive+1>=t||s.die<=t+2.6)continue;
                course(s,t,q);
                const d=p.distanceTo(q);
                if(d<best){best=d;target=s;}
              }
            }
            if(target){
              course(target,t,q);
              const dist=p.distanceTo(q);
              if(dist<250){
                const torpedo=r()<.58&&dist>42&&t+2.8<Math.min(u.die,target.die);
                const dur=torpedo?clamp(dist/68,1.45,2.75):clamp(dist/145,.42,.95);
                if(t+dur<Math.min(u.die,target.die)){
                  added.push({t,end:t+dur,gun:u,target,kind:torpedo?'missile':'bolt',
                    side:r()<.5?-1:1,at:r.range(-.34,.34),bias:r.range(-.7,.7),bomber:torpedo});
                }
              }
            }
            t+=r.range(7.5,12.5);
          }
        }
      }else{
        for(let k=0;k<2;k++){
          const u=row.members[k];
          let t=Math.max(startAt+1.2,u.arrive+6)+r.range(0,4.5);
          while(t<Math.min(u.die,endAt)-1.2){
            fly(u,t,p);fwd.copy(u.vel).normalize();
            const pool=row.prey?.members||enemy.wings;
            let best=-Infinity,prey=null,bestDist=0;
            for(const foe of pool){
              if(foe.arrive+1>t||foe.die<=t+.65)continue;
              fly(foe,t+.45,q);delta.subVectors(q,p);
              const d=delta.length();
              if(d<10||d>135)continue;
              const dot=fwd.dot(delta.divideScalar(d));
              if(dot<.42)continue;
              const score=dot-d*.005;
              if(score>best){best=score;prey=foe;bestDist=d;}
            }
            if(prey){
              const dur=clamp(bestDist/165,.28,.62);
              if(t+dur<Math.min(u.die,prey.die)){
                added.push({t,end:t+dur,gun:u,target:prey,kind:'bolt',
                  side:r()<.5?-1:1,at:0,bias:r.range(-.4,.4),intercept:true});
              }
            }
            t+=r.range(6.8,11.5);
          }
        }
      }
    }
  }
  const all=[...w.events,...added];
  // 2. Escort & hunting fighters shoot down non-scripted incoming enemy torpedoes mid-flight.
  const shotDown=[],tPos=vec();
  for(const e of all){
    if(e.kind!=='missile'||e.system||e.kill||e.featured||e.cover||e.miss||e.field||e.end-e.t<1.25)continue;
    if(r()>.34)continue;
    const frac=r.range(.32,.62),tInt=e.t+(e.end-e.t)*frac;
    if(tInt-e.t<.55||e.gun.die<=tInt||e.target.die<=tInt)continue;
    if(e.gun.rank)course(e.gun,e.t,p);else fly(e.gun,e.t,p);
    course(e.target,e.end,q);
    delta.lerpVectors(p,q,frac);
    const h=Math.sin(frac*Math.PI);
    delta.y+=h*(e.bias*47+18);delta.z+=h*(e.side*38);
    // Keep every mid-air torpedo shoot-down clearly outside ALL live ships' hulls.
    let clear=true;
    for(const s of w.ships){
      if(s.arrive>tInt||s.die<tInt-1)continue;
      course(s,Math.min(tInt,s.die),tPos);
      const pad=s===e.target?s.length*.72+18:s.length*.65+14;
      if(delta.distanceTo(tPos)<pad){clear=false;break;}
    }
    if(!clear)continue;
    let defender=null,bestD=140;
    for(const row of e.target.f.squadrons){
      if(row.mission==='strike')continue;
      for(const u of row.members){
        if(u.arrive+2>tInt-.34||u.die<=tInt)continue;
        fly(u,tInt-.34,p);
        const d=p.distanceTo(delta);
        if(d<bestD){bestD=d;defender=u;}
      }
    }
    if(defender){
      e.end=tInt;e.miss=vec();e.interceptPos=delta.clone();e.shotDown=true;
      shotDown.push({t:tInt-.34,end:tInt,gun:defender,target:e.gun,kind:'bolt',
        side:1,at:0,bias:0,miss:vec(),interceptPos:delta.clone(),intercept:true});
    }
  }
  w.events=[...all,...shotDown].sort((a,b)=>a.t-b.t);
}
// Plan the gravity weapon before fracture/flight planning so cluster/chain
// outcomes integrate cleanly with debris physics and hull instancing.
function planGravity(w){
  const gr=random(w.seed+'/gravity');
  w.breachedRanks=new Set();
  const minT=Math.max(w.firstShot+15,28), maxT=Math.min(114,w.finale-20);
  let outcome=gr.pick(['split','graze','miss','cluster','chain']);
  let shooterFleet=gr()<.55?w.fleets.find(f=>f.family):w.fleets.find(f=>!f.family)??w.fleets[1];
  let targetFleet=w.fleets[1-shooterFleet.side];
  const pickGun=(fleet,t)=>fleet.ships.find(s=>s.rank>=3&&s.arrive+4<t-3&&s.die>t+1&&(s.systems?.guns.down??Infinity)>t+1)||
    fleet.ships.find(s=>s.rank>=2&&s.arrive+4<t-3&&s.die>t+1)||fleet.ships[0];
  // Never carve away a deck zone before a scheduled system raid hits it.
  const deckClear=(u,center,cutR,split,at)=>{
    for(const e of w.raids){
      if(e.target!==u||!e.system||e.end<at)continue;
      const dx=e.deck.x-center.x,dz=e.deck.z-center.z;
      if(dx*dx+dz*dz<(cutR+.04)**2)return false;
      if(split&&e.deck.x>center.x-.03)return false;
    }
    return true;
  };
  const chooseCut=(u,at,split,makeCenter,cutR)=>{
    const tryAt=time=>{
      for(let k=0;k<16;k++){
        const cand=makeCenter();
        if(deckClear(u,cand,cutR,split,time))return cand;
      }
      const fwd=vec(.22,.015,split?0:(gr()<.5?1:-1)*.115);
      if(deckClear(u,fwd,cutR,split,time))return fwd;
      return null;
    };
    const direct=tryAt(at);
    if(direct)return {t:at,center:direct};
    // If a scheduled deck raid would land inside the cavity, delay the black hole past that raid.
    let latestRaid=at;
    for(const e of w.raids)if(e.target===u&&e.system&&e.end>latestRaid)latestRaid=e.end;
    const shifted=latestRaid+gr.range(2.2,5.0);
    if(shifted<Math.min(maxT+8,u.die-(split?8:4.5))){
      const after=tryAt(shifted)||makeCenter();
      return {t:shifted,center:after};
    }
    return {t:at,center:makeCenter()};
  };
  let target=null,t=gr.range(minT,maxT),radius=gr.range(92,150),p=null,victims=[];
  const side=gr()<.5?-1:1,bias=gr.range(-.45,.55);

  const capRadius=(u,cutR,wanted)=>Math.min(wanted,cutR*u.length*.66/.164);
  if(outcome==='chain'){
    let pool=targetFleet.ships.filter(u=>u.rank===3&&Number.isFinite(u.die)&&u.die>minT+6&&u.die<w.finale-3);
    if(!pool.length){
      [shooterFleet,targetFleet]=[targetFleet,shooterFleet];
      pool=targetFleet.ships.filter(u=>u.rank===3&&Number.isFinite(u.die)&&u.die>minT+6&&u.die<w.finale-3);
    }
    if(pool.length){
      target=gr.pick(pool);
      t=clamp(target.die-gr.range(4.8,5.8),Math.max(minT,target.arrive+14),target.die-4.6);
      const cutR=gr.range(.165,.202);
      radius=capRadius(target,cutR,gr.range(108,154));
      const picked=chooseCut(target,t,false,()=>vec(gr.range(-.14,.06),gr.range(-.015,.03),(gr()<.5?1:-1)*gr.range(.085,.125)),cutR);
      t=picked.t;const center=picked.center;
      course(target,t);
      target.breach=breach(target,t,true,{split:false,center,radius:cutR});
      target.chainFailure=true;
      p=onHull(target,center.x,center.y,center.z);
      victims=[target];
    }else outcome='graze';
  }
  if(outcome==='cluster'){
    // Search for a moment when a capital has nearby allied escorts to pull in.
    let best=null;
    const probe=vec(),other=vec();
    for(const tf of [targetFleet,shooterFleet]){
      const caps=tf.ships.filter(u=>u.rank>=3);
      const esc=tf.ships.filter(u=>u.rank<=2);
      for(let k=0;k<10;k++){
        const at=lerp(minT+2,maxT-2,(k+.5)/10);
        for(const cap of caps){
          if(cap.arrive+12>at||cap.die<at+10)continue;
          course(cap,at,probe);
          const near=[];
          for(const e of esc){
            if(e.arrive+4>at||e.die<at+2.2)continue;
            course(e,at,other);
            const d=probe.distanceTo(other);
            if(d<195)near.push({e,d});
          }
          if(!near.length)continue;
          near.sort((a,b)=>a.d-b.d);
          const score=near.length*60+(cap.rank===4?45:0)-near[0].d;
          if(!best||score>best.score)best={tf,cap,at,near,score};
        }
      }
    }
    if(best){
      targetFleet=best.tf;shooterFleet=w.fleets[1-targetFleet.side];
      target=best.cap;t=best.at;
      const canSplit=Number.isFinite(target.die)&&target.die>t+10&&gr()<.45;
      const cutR=canSplit?(target.rank===3&&!target.f.family?gr.range(.224,.242):gr.range(.195,.222)):gr.range(.176,.206);
      radius=capRadius(target,cutR,gr.range(138,168));
      const picked=chooseCut(target,t,canSplit,()=>canSplit?vec(gr.range(.16,.24),gr.range(-.008,.018),0):
        vec(gr.range(-.08,.22),gr.range(-.015,.045),(gr()<.5?1:-1)*gr.range(.088,.128)),cutR);
      t=picked.t;const center=picked.center;
      course(target,t);
      target.breach=breach(target,t,true,{split:canSplit,center,radius:cutR});
      p=onHull(target,center.x,center.y,center.z);
      victims=[target];
      for(const {e,d} of best.near.slice(0,2)){
        if(d>Math.max(145,radius*1.65)&&victims.length>1)continue;
        e.die=t+gr.range(.55,.95);
        e.depart=Infinity;
        if(!w.kills.includes(e))w.kills.push(e);
        // Drop any dodge raid scheduled after the escort's sudden loss and reassign its outbound raids.
        w.raids=w.raids.filter(r=>!(r.target===e&&r.end>e.die));
        for(const r of w.raids)if(r.gun===e&&r.end>e.die-1){
          const alt=e.f.ships.find(s=>s!==e&&s.arrive+1<r.t&&s.die>r.end+1&&(s.systems?.guns.down??Infinity)>r.end);
          if(alt)r.gun=alt;
        }
        victims.push(e);
      }
    }else outcome='graze';
  }
  if(outcome==='split'){
    let pool=targetFleet.ships.filter(u=>u.rank>=3&&Number.isFinite(u.die)&&u.die>minT+14);
    if(!pool.length){
      [shooterFleet,targetFleet]=[targetFleet,shooterFleet];
      pool=targetFleet.ships.filter(u=>u.rank>=3&&Number.isFinite(u.die)&&u.die>minT+14);
    }
    target=gr.pick(pool);
    const hi=Math.min(maxT,target.die-12),lo=Math.max(minT,target.arrive+14);
    t=gr.range(lo,Math.max(lo+2,hi));
    // Centreline split: keep center.z=0 and cutR wider than the hull's side ribs
    // so no wafer-thin outer skin survives in front of the event horizon.
    const cutR=target.rank===3&&!target.f.family?gr.range(.224,.244):gr.range(.196,.224);
    radius=capRadius(target,cutR,gr.range(98,148));
    const picked=chooseCut(target,t,true,()=>vec(gr.range(.16,.24),gr.range(-.008,.018),0),cutR);
    t=picked.t;const center=picked.center;
    course(target,t);
    const axis=vec(gr.range(.28,.82),gr.range(.45,.95)*(gr()<.5?1:-1),gr.range(-.68,.68));
    const drift=vec(gr.range(.006,.014),gr.range(.01,.023)*(gr()<.5?1:-1),gr.range(-.015,.015));
    target.breach=breach(target,t,true,{split:true,center,radius:cutR,axis,drift});
    p=onHull(target,center.x,center.y,center.z);
    victims=[target];
  }else if(outcome==='graze'){
    const pool=targetFleet.ships.filter(u=>u.rank>=3&&u.die>minT+12);
    target=gr.pick(pool.length?pool:[targetFleet.ships[0]]);
    const hi=Math.min(maxT,target.die-10),lo=Math.max(minT,target.arrive+14);
    t=gr.range(lo,Math.max(lo+2,hi));
    const cutR=gr.range(.132,.152);
    radius=capRadius(target,cutR,gr.range(86,138));
    const picked=chooseCut(target,t,false,()=>vec(gr.range(-.10,.22),gr.range(.015,.045),(gr()<.5?1:-1)*gr.range(.142,.176)),cutR);
    t=picked.t;const center=picked.center;
    course(target,t);
    target.breach=breach(target,t,true,{split:false,center,radius:cutR});
    p=onHull(target,center.x,center.y,center.z);
    victims=[target];
  }else if(outcome==='miss'){
    const pool=targetFleet.ships.filter(u=>u.rank>=3&&u.die>minT+12);
    target=gr.pick(pool.length?pool:[targetFleet.ships[0]]);
    const hi=Math.min(maxT,target.die-10),lo=Math.max(minT,target.arrive+14);
    t=gr.range(lo,Math.max(lo+2,hi));
    radius=gr.range(84,142);
    course(target,t);
    const missSide=gr()<.5?1:-1,missY=gr()<.5?1:-1;
    const localOff=vec(gr.range(-.16,.36),missY*gr.range(.22,.36),missSide*gr.range(.42,.62));
    p=onHull(target,localOff.x,localOff.y,localOff.z);
    // Keep an open-space miss clearly outside every live ship's hull.
    const tmp=vec();
    for(const s of w.ships){
      if(s.arrive>t||s.die<t-1)continue;
      course(s,t,tmp);
      const minClear=s.length*.62+22;
      const dist=p.distanceTo(tmp);
      if(dist<minClear){
        p.addScaledVector(tmp.subVectors(p,tmp).normalize(),minClear-dist+8);
      }
    }
    victims=[];
  }

  let gun=pickGun(shooterFleet,t);
  // If gun's weapons were disabled before launch, shift the other fleet or delay.
  if((gun.systems?.guns.down??Infinity)<=t+1){
    const alt=shooterFleet.ships.find(s=>s.arrive+4<t-3&&s.die>t+1&&(s.systems?.guns.down??Infinity)>t+1);
    if(alt)gun=alt;
  }
  if(target.breach)w.breachedRanks.add(target.f.side+':'+target.rank);
  w.gravityTarget=target;
  w.torpedoTime=t;
  w.gravity={outcome,gun,target,t,radius,side,bias,p,victims,miss:outcome==='miss'};
}
// A rare gravity torpedo and a collapsing drive use the same local field.
// Times, centres and capture radii are part of the seeded encounter.
export function setupFailures(w){
  const r=random(w.seed+'/reactors');
  // The game has already placed its black holes.
  if(!w.game)w.wells=[];
  for(const u of w.kills){
    u.failure=u.rank===4?'magazine':u.chainFailure?'magazine':r.pick(['drive','magazine','fuel','core']);
    makeFracture(u,random(w.seed+'/break/'+u.id));
    const rankKey=u.f.side+':'+u.rank;
    const blockedCore=u===w.gravityTarget||u.breach||w.breachedRanks.has(rankKey);
    if(u.failure==='core'&&u.rank>=3&&!blockedCore){
      w.breachedRanks.add(rankKey);
      course(u,u.die);
      u.breach=breach(u,u.die+.09,false);
      w.wells.push({t:u.die+.6,p:onHull(u,-.19,0,0),radius:u.length*1.28,source:u});
    }else if(u.failure==='core'&&u.rank>=3&&blockedCore){
      u.failure=r.pick(['drive','magazine','fuel']);
      makeFracture(u,random(w.seed+'/break/'+u.id));
    }
  }
  // Guarantee at least one core collapse when an eligible battleship kill exists (68% of battles).
  if(!w.wells.length&&r()<.68){
    const cand=w.kills.find(u=>u.rank===3&&u!==w.gravityTarget&&!u.breach&&!u.chainFailure&&!w.breachedRanks.has(u.f.side+':'+u.rank));
    if(cand){
      cand.failure='core';
      w.breachedRanks.add(cand.f.side+':'+cand.rank);
      makeFracture(cand,random(w.seed+'/break/'+cand.id));
      course(cand,cand.die);
      cand.breach=breach(cand,cand.die+.09,false);
      w.wells.push({t:cand.die+.6,p:onHull(cand,-.19,0,0),radius:cand.length*1.28,source:cand});
    }
  }
  // Only the largest ships are large enough to fail slowly.
  for(const u of w.kills)slacken(w,u);
}
function emitGravity(w){
  const g=w.gravity;
  const {gun,target,t,radius,side,bias,p,outcome,victims,miss}=g;
  w.wells.push({t,p,radius,source:target,weapon:true,outcome,victims,miss});
  // Reserve the forward mount without dropping a scripted finishing salvo.
  for(const e of w.events)if(e.kill&&e.gun===gun&&e.end>t-4&&e.t<t+1){
    e.gun=gun.f.ships.find(s=>s!==gun&&s.arrive+2<e.t&&s.die>e.end)||gun;
  }
  w.events=w.events.filter(e=>e.gun!==gun||e.end<t-4||e.t>t+1);
  w.events.push({t:t-3,end:t,gun,target,kind:'gravity',side,at:.24,bias,field:p,outcome,missedField:miss});
  w.events.sort((a,b)=>a.t-b.t);w.wells.sort((a,b)=>a.t-b.t);
}
export function onHull(u,x,y,z,out=vec()){
  return strained(u,x,y,z,out).multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos);
}
export function eventIndex(list,start){
  let a=0,b=list.length;
  while(a<b){const m=(a+b)>>1;if(list[m].t<start)a=m+1;else b=m;}
  return a;
}
