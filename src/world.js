import {makeFracture,moveParts} from './fracture.js';
import {breach,moveBow} from './breach.js';
import {tactics,steer,orders,disrupted} from './tactics.js';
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
export function nextSeed(){
  return Array.from(crypto.getRandomValues(new Uint8Array(4)),x=>x.toString(16).padStart(2,'0')).join('');
}
export const timeEnd = 172;
export const finale = 157;
export const firstShot=12.4;
export const warpDuration=.72;
export const rackDelays=[.23,.47,.86,1.14];
export const fireballCount=low=>low?14:27;
// The same fragments drive the visible fireballs and their spatial voices.
function fragments(seed){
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
  const r = random(seed), formation=random(seed+'/layout');
  const catalog=random(seed+'/names'),inner=r.pick(sectors);
  const name=(catalog()<.34?inner:catalog.pick(outerSectors))+' '+r.pick(regions);
  const first = r.pick(houses);
  const winner = r()<.5?0:1, family = r()<.5?1:0;
  const fleets = [0,1].map(side=>({
    side, sign:1-side*2, name:side?r.pick(houses.filter(h=>h!==first)):first,
    light:r.pick(side?hot:cold), family:family^side, sweep:r.range(.65,1.3),
    arm:r.range(.82,1.14), fin:r.range(.85,1.35), ships:[], wings:[], squadrons:[]
  }));
  const world = {seed,name,fleets,winner,ships:[],fighters:[],kills:[],r:random(seed+'/sky')};
  world.shards=fragments(seed);
  let uid=0;
  for(const f of fleets){
    const s=f.sign;
    const add=(rank,x,y,z,die)=>{
      const length=lengths[rank]*formation.range(.9,1.1);
      const ship = {id:uid++, f,rank, origin:vec(x*s,y,z*s), length,die,
        phase:formation()*TAU, yaw:formation.range(.09,.49), pos:vec(), rot:new Quaternion(),
        vel:vec(), spin:formation.range(.6,1.4)};
      f.ships.push(ship); world.ships.push(ship);
      if(die<timeEnd) world.kills.push(ship);
      return ship;
    };
    const won = winner===f.side;
    const carrier=add(4,-181,f.side?21:-12,86,won?Infinity:finale);
    carrier.yaw=.32; carrier.length=208;
    add(3,-255,57,-123,won?Infinity:137);
    add(3,-187,-59,-69,won?118:107);
    add(3,-325,formation.range(-64,-14),127,won?Infinity:144);
    for(let i=0;i<7;i++){
      const a=i/7*TAU+.6*f.side;
      add(2,-formation.range(155,345),Math.sin(a)*98+formation.range(-12,12),Math.cos(a)*241,
          won&&i%3===0?Infinity:27+14*i+formation.range(0,12));
    }
    for(let i=0;i<14;i++){
      const lane = i%2;
      add(1,-formation.range(112,357),formation.range(-105,99),-255+Math.floor(i/2)*87+lane*42,
          won&&i%5===0?Infinity:formation.range(21,146));
    }
    for(let j=0;j<25;j++) {
      const row = {f, index:j, phase:formation()*TAU, speed:formation.range(.086,.172),
        high:formation.range(24,92), range:formation.range(72,235),
        y:formation.range(-65,67), z:formation.range(-204,204), bank:formation.range(0,TAU),
        x:formation.range(-97,95), cross:formation.range(25,92), members:[]};
      for(let k=0;k<8;k++){
        const wing = (k%2?1:-1)*Math.ceil(k/2);
        const unit = {id:uid++,f,row,k,wing,rank:0,pos:vec(),rot:new Quaternion(),vel:vec(),
          phase:formation()*TAU, length:lengths[0]*formation.range(.84,1.21),
          die:won&&formation()<.48?Infinity:formation.range(12,154)};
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
    for(const [i,u] of f.ships.entries()){
      const group=i===0?0:1+Math.floor((i-1)/5);
      u.arrive=(f.side?6.75:1.55)+(group?group*.65+staging.range(-.19,.25):0);
    }
    for(const row of f.squadrons){
      row.launch=10.6+row.index*3.5+staging.range(0,1.1);
      row.home=f.ships[row.index%4];
      row.side=row.index%2?1:-1;
      for(const fighter of row.members){
        fighter.arrive=row.launch+fighter.k*.17;
        if(fighter.die!==Infinity)fighter.die=Math.max(fighter.die,fighter.arrive+staging.range(14,32));
      }
    }
  }
  const exit=random(seed+'/departure');
  for(const u of [...world.ships,...world.fighters])u.depart=u.die<timeEnd?Infinity:
    u.rank===4?168.1:u.rank?exit.range(165.1,167.9):exit.range(164.1,166.4);
  tactics(world,random(seed+'/tactics'));
  const sc=random(seed+'/smallcraft');
  for(const f of fleets){
    const heavy=fleets[1-f.side].ships.filter(u=>u.rank>=2);
    for(const row of f.squadrons){
      if(row.mission==='strike'){
        row.target=sc.pick(heavy);
        for(const u of row.members){u.bomber=true;u.length*=1.38;}
      }
    }
  }
  separateFormations(world.ships);
  world.kills.sort((a,b)=>a.die-b.die);
  setupFailures(world);
  planFlights(world);
  world.events=salvos(world);
  gravityTorpedo(world);
  orders(world,random(seed+'/orders'));
  intercepts(world);
  batteries(world);
  smallCraftCombat(world,random(seed+'/smallcraft-fire'));
  return world;
}
const orientation = new Euler(0,0,0,'YXZ');
const drift=vec();
export function course(ship,t,p=ship.pos) {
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
  if(p===ship.pos){
    ship.rot.setFromEuler(orientation.set(.035*Math.cos(a)+steering.bank,yaw+(s<0?Math.PI:0)+.1*Math.sin(a)+steering.yaw,.045*Math.sin(a*1.14)));
  }
  return p;
}
export function driftShip(ship,t){
  course(ship,Math.min(t,ship.die));
  if(t>ship.die&&!ship.breakup?.core)ship.pos.addScaledVector(ship.vel,t-ship.die);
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
    const a=fleet[i],ax=.56*a.length,az=(a.f.family?.35:.205)*a.length;
    clearance.length=0;
    for(let j=0;j<i;j++){
      const b=fleet[j],bx=.56*b.length,bz=(b.f.family?.35:.205)*b.length;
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
  const home=r.home,link=Math.min(home.link.down,f.blackout,home.die);
  const join=smoothstep(age,6,r.mission==='hunt'?18:13)*(1-smoothstep(t,link,link+7));
  if(join>0&&r.mission==='escort'){
    const turn=t*.171+r.bank+wing*.046;
    rally.set(Math.cos(turn)*(home.length*.61+37)-Math.abs(wing)*4,
      18+10*Math.sin(turn*2)+wing*2.7,r.side*(home.length*.33+28)+Math.sin(turn)*23+wing*4.4);
    p.lerp(rally.applyQuaternion(home.rot).add(home.pos),join);
  }else if(join>0&&r.mission==='hunt'){
    const prey=r.prey.members[u.k],trailTime=t-1.05-Math.abs(wing)*.19;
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
  if(age<8){
    onHull(home,-.06,.018,r.side*(home.f.family?.274:.18),hangar);
    departure.set(1,.06,r.side*.42).applyQuaternion(home.rot);
    hangar.addScaledVector(departure,Math.max(0,age)*21);
    p.lerp(hangar,1-smoothstep(age,1,8));
  }
  if(p===u.pos){
    const v=u.vel.set(s*(Math.cos(a)*r.range*r.speed+1.196*Math.cos(wave)),
      -Math.sin(b)*r.high*r.speed*1.59-.736*Math.sin(wave),
      s*(r.cross*Math.cos(a*2+r.bank)*2*r.speed-1.84*Math.sin(wave)));
    if(age<8)v.lerp(departure.multiplyScalar(21),1-smoothstep(age,1,8));
    u.rot.setFromEuler(orientation.set(.58*Math.sin(b)+.14*Math.sin(wave),
      Math.atan2(-v.z,v.x),Math.atan2(v.y, Math.hypot(v.x,v.z))));
  }
  return p;
}
const steps=6;
const pointA=vec(),pointB=vec(),slope=vec();
// Sample deterministic flight paths with anticipatory separation. The
// timelines are shared by rendering, targeting, collision and camera replay.
function planFlights(w){
  const active=[],spot=vec(),ahead=vec(),d=vec(),forward=vec(),tangent=vec();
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
    active.length=0;
    for(const u of w.fighters){
      if(k<u.first||k>Math.ceil(u.die*steps))continue;
      route(u,t,spot);
      if(k===u.first)spot.toArray(u.path,k*3);
      pointA.fromArray(u.path,Math.max(k-1,u.first)*3);
      pointB.copy(spot);pointB.y+=u.avoid;
      forward.subVectors(pointB,pointA).clampLength(0,10);
      u.avoid*=.93;u.dodge*=.75;
      let victim=null;
      for(const s of w.ships){
        const l=s.length;
        if(spot.distanceToSquared(s.pos)>(l*.84+36)**2)continue;
        if(s===u.row.home&&t-u.arrive<1.6)continue;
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
          const wide=(chunk?chunk.wide:s.f.family?.276:.18)*l+2,high=(chunk?chunk.high:.12)*l+2;
          if(Math.abs(along)>l*half+29)continue;
          ahead.addScaledVector(tangent,-clamp(along,-l*half,l*half));
          const lateral=Math.hypot(ahead.x,ahead.z);
          if(lateral>wide+24||Math.abs(ahead.y)>high+24)continue;
          const sign=Math.sign(ahead.y)||1;
          const lift=Math.max(0,high+9-Math.abs(ahead.y))*(1-smoothstep(lateral,wide,wide+24));
          // A fast intercept may approach from below the keel. Account
          // for the avoidance burn before testing the residual overlap.
          const evade=Math.min(u.row.mission==='hunt'?7:4.4,lift);
          u.avoid+=sign*evade;
          if(lateral<wide&&Math.abs(ahead.y)<high){
            const deficit=Math.max(0,high-Math.abs(ahead.y)-evade);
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
      for(const v of active){
        if(v.die<=t||v.row===u.row)continue;
        const dx=spot.x-v.pos.x,dy=spot.y-v.pos.y,dz=spot.z-v.pos.z;
        if(dx*dx+dy*dy+dz*dz>289)continue;
        const q=3*Math.max(k-1,v.first);
        d.set(pointA.x-v.path[q],pointA.y-v.path[q+1],pointA.z-v.path[q+2]);
        ahead.set(dx,dy,dz).sub(d);
        const rate=ahead.lengthSq(),f=clamp(-d.dot(ahead)/Math.max(.0001,rate),0,1);
        const near=d.addScaledVector(ahead,f).length();
        if(near<1.32&&rate>7&&t-u.arrive>1&&t-v.arrive>1){
          spot.lerp(pointA,1-f);v.die=t;v.pos.copy(spot);spot.toArray(v.path,k*3);
          victim=v;break;
        }
        if(near<5){
          const step=(dy<0?-1:1)*(5-near)*.65;
          u.avoid+=step;spot.y+=step;
        }
      }
      if(victim){
        u.die=t;u.collision=true;
        w.collisions.push({t,other:victim,u,pos:spot.clone(),velocity:forward.clone().multiplyScalar(steps)});
      }
      u.pos.copy(spot);spot.toArray(u.path,k*3);active.push(u);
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
    if(t>=ship.die)moveParts(ship,t-ship.die);
  }
  for(const u of w.fighters)fly(u,Math.min(t,u.die));
}
// Events are a time-indexed score. No random draws during rendering or on frame skips.
function salvos(w) {
  const r=random(w.seed+'/guns'), events=[];
  for(const f of w.fleets){
    const opponents=w.fleets[1-f.side];
    for(const gun of [...f.ships,...f.wings.filter(u=>u.k===0)]){
      const large = gun.rank>0;
      let t = Math.max(firstShot,gun.arrive+4)+(gun.rank===4?f.side*1.52:r()*9.7);
      while(t<Math.min(gun.die,finale)){
        const roll=r();
        const kind=!large?'bolt':t===firstShot?(f.family?'lance':'rail'):
          f.family?(roll<.22?'ion':roll<.40?'lance':roll<.49?'missile':'plasma'):
          roll<.19?'missile':roll<.38?'flak':roll<.6?'rail':'cannon';
        const dur=kind==='lance'?.82:kind==='missile'?r.range(2.9,4.7):kind==='rail'?.34:r.range(.65,1.17);
        const targets=kind==='flak'?opponents.wings.filter(m=>m.arrive+3<t&&m.die>t+dur):
          opponents.ships.filter(m=>m.die>t+dur);
        const target=r.pick(targets);
        if(target&&t+dur<gun.die && (large || r()<.51)){
          events.push({t,end:t+dur,gun,target,kind,side:r()<.5?-1:1,at:r.range(-.39,.38),bias:r.range(-1,1)});
        }
        t+=large?r.range(5.2,10)/(1+.16*gun.rank):r.range(3.2,6.3);
      }
    }
  }
  for(const target of w.kills){
    const gun = w.fleets[1-target.f.side].ships.find(u=>u.die>target.die);
    if(gun) events.push({t:target.die-(gun.f.family?1.31:.56),end:target.die,gun,target,
      kind:gun.f.family?'lance':'rail',side:1,at:0,bias:.1,kill:true});
  }
  return events.filter(e=>e.kill||!events.some(k=>k.kill&&e.gun===k.gun&&e.end+.55>k.t&&e.t<k.end+.55))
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
  const gun=w.fleets.find(f=>!f.family).ships[0],target=w.fleets[1-gun.f.side].ships[0];
  const shots=w.events.filter(e=>e.kill||e.gun!==gun||e.t<13.75||e.t>24);
  // A clear upward intercept showcases the dorsal battery on the first pass.
  const highTarget=w.fleets[1-gun.f.side].ships.filter(u=>u.rank>=2&&u.die>26)
    .sort((a,b)=>b.origin.y-a.origin.y)[0];
  shots.push({t:18.46,end:19.44,gun,target:highTarget,kind:'cannon',at:.22,bias:.5,side:1,featured:true},
    {t:20.81,end:24.77,gun,target,kind:'missile',at:-.14,bias:.4,side:-1});
  // The escort's covering round arrives in the reverse angle, just before
  // the carrier's torpedoes thread the same screen.
  const escort=gun.f.ships.filter(u=>u.rank<4&&u.die>23)
    .sort((a,b)=>(a.origin.z-b.origin.z)*gun.f.sign+.48*(b.origin.y-a.origin.y))[0];
  shots.push({t:21.12,end:21.78,gun:escort,target,kind:'rail',at:-.28,bias:.68,side:1,cover:true});
  for(const e of [...shots]){
    if(e.cover||e.gun.rank<2||e.kill||!['plasma','cannon','rail'].includes(e.kind)||(!e.featured&&r()>.72)||disrupted(e.gun,e.t))continue;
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
    if(!isFinite(victim.die)||crashes.has(victim))continue;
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
  // 1. Bomber torpedo & strafing runs against enemy capital ships, and active dogfights.
  for(const f of w.fleets){
    const enemy=w.fleets[1-f.side];
    for(const row of f.squadrons){
      if(row.mission==='strike'){
        for(let k=0;k<2;k++){
          const u=row.members[k];
          let t=Math.max(firstShot+1.5,u.arrive+5.5)+r.range(0,4.5);
          while(t<Math.min(u.die,finale)-2.6){
            fly(u,t,p);fwd.copy(u.vel).normalize();
            let target=row.target&&row.target.die>t+2.6?row.target:null;
            if(!target){
              let best=240;
              for(const s of enemy.ships){
                if(s.die<=t+2.6)continue;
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
          let t=Math.max(firstShot+1.2,u.arrive+6)+r.range(0,4.5);
          while(t<Math.min(u.die,finale)-1.2){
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
// A rare gravity torpedo and a collapsing drive use the same local field.
// Times, centres and capture radii are part of the seeded encounter.
function setupFailures(w){
  const r=random(w.seed+'/reactors');
  w.wells=[];
  for(const u of w.kills){
    u.failure=u.rank===4?'magazine':r.pick(['drive','magazine','fuel','core']);
    if(u.die===107||u.die===137)u.failure='core';
    makeFracture(u,random(w.seed+'/break/'+u.id));
    if(u.failure==='core'&&u.rank>=3){
      course(u,u.die);
      u.breach=breach(u,u.die+.09,false);
      w.wells.push({t:u.die+.6,p:onHull(u,-.19,0,0),radius:u.length*1.28,source:u});
    }
  }
  w.torpedoTime=r.range(51,56);
}
function gravityTorpedo(w){
  const f=w.fleets.find(f=>f.family),gun=f.ships[0],target=w.fleets[1-f.side].ships[0];
  const t=w.torpedoTime;
  course(target,t);
  target.breach=breach(target,t,true);
  const {x,y,z}=target.breach.center;
  const p=onHull(target,x,y,z);
  w.wells.push({t,p,radius:118,source:target,weapon:true});
  // Reserve the forward mount without dropping a scripted finishing salvo.
  for(const e of w.events)if(e.kill&&e.gun===gun&&e.end>t-4&&e.t<t+1){
    e.gun=f.ships.find(s=>s!==gun&&s.die>e.end);
  }
  w.events=w.events.filter(e=>e.gun!==gun||e.end<t-4||e.t>t+1);
  w.events.push({t:t-3,end:t,gun,target,kind:'gravity',side:1,at:.24,bias:.29,field:p});
  w.events.sort((a,b)=>a.t-b.t);w.wells.sort((a,b)=>a.t-b.t);
}
export function onHull(u,x,y,z,out=vec()){
  return out.set(x,y,z).multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos);
}
export function eventIndex(list,start){
  let a=0,b=list.length;
  while(a<b){const m=(a+b)>>1;if(list[m].t<start)a=m+1;else b=m;}
  return a;
}
