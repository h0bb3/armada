import {Vector3, Quaternion, Euler, MathUtils} from 'three';
export const vec = (x,y,z)=>new Vector3(x,y,z);
export const {clamp,lerp, smoothstep} = MathUtils;
export const TAU = Math.PI*2;
export const lengths = [4.6,32,63,118,194];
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
const regions = ['Reach','Rift','Prime','Gate','Expanse','Drift','Minor','Strait','Pass','Veil','Belt','IX','Rise','IV','Deep','Terminus'];
const houses = ['Valkyr','Aquila','Solis','Lyrian','Orion','Argent','Cygnus','Axiom','Corvus','Altair','Pavo','Atlas','Nadir','Oryn','Hydra','Hyperion','Vega','Nova','Arcturus','Vesta'];
const cold=['#49dfff','#6cafff','#4affde','#40ccff','#65ccff'];
const hot=['#ff7134','#ff5342','#ffa539','#ff516a','#ff823e'];
export function nextSeed(){
  return Array.from(crypto.getRandomValues(new Uint8Array(4)),x=>x.toString(16).padStart(2,'0')).join('');
}
export const timeEnd = 172;
export const finale = 157;
export function makeWorld(seed) {
  const r = random(seed), formation=random(seed+'/layout');
  const name = r.pick(sectors)+' '+r.pick(regions);
  const first = r.pick(houses);
  const winner = r()<.5?0:1, family = r()<.5?1:0;
  const fleets = [0,1].map(side=>({
    side, sign:1-side*2, name:side?r.pick(houses.filter(h=>h!==first)):first,
    light:r.pick(side?hot:cold), family:family^side, sweep:r.range(.65,1.3),
    arm:r.range(.82,1.14), fin:r.range(.85,1.35), ships:[], wings:[], squadrons:[]
  }));
  const world = {seed,name,fleets,winner,ships:[],fighters:[],kills:[],r:random(seed+'/sky')};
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
    const carrier=add(4,-144,f.side?22:-6,100,won?Infinity:finale);
    carrier.yaw=.43; carrier.length=194;
    add(3,-206,48,-83,won?Infinity:137);
    add(3,-100,-48,-32,won?118:107);
    add(3,-280,formation.range(-48,0),172,won?Infinity:144);
    for(let i=0;i<7;i++){
      const a=i/7*TAU+.6*f.side;
      add(2,-formation.range(93,260),Math.sin(a)*87+formation.range(-12,12),Math.cos(a)*225,
          won&&i%3===0?Infinity:27+14*i+formation.range(0,12));
    }
    for(let i=0;i<14;i++){
      const lane = i%2;
      add(1,-formation.range(55,330),formation.range(-106,103),-250+Math.floor(i/2)*83+lane*45,
          won&&i%5===0?Infinity:formation.range(7,146));
    }
    for(let j=0;j<25;j++) {
      const row = {f, index:j, phase:formation()*TAU, speed:formation.range(.107,.231),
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
  separateFormations(world.ships);
  world.kills.sort((a,b)=>a.die-b.die);
  world.events=salvos(world);
  return world;
}
const orientation = new Euler(0,0,0,'YXZ');
export function course(ship,t,p=ship.pos) {
  const {f,phase,origin,rank,yaw}=ship, s=f.sign;
  const rate = [0,1.03,.82,.58,.47][rank];
  const a = phase + t*.038;
  p.copy(origin);
  p.x += s*(t*rate+Math.sin(a)*5);
  p.z -= s*(t*rate*Math.sin(yaw)+8*Math.cos(a));
  p.y += Math.sin(a*1.14)*6;
  if(p===ship.pos){
    ship.rot.setFromEuler(orientation.set(.035*Math.cos(a),yaw+(s<0?Math.PI:0)+.1*Math.sin(a),.045*Math.sin(a*1.14)));
    ship.vel.set(s*(rate+.19*Math.cos(a)),.26*Math.cos(a*1.14),s*(.304*Math.sin(a)-rate*Math.sin(yaw)));
  }
  return p;
}
// Reserve altitude corridors in descending order of hull size. Test all
// four horizontal separating axes, accounting for both ships' changing yaw.
// The offset is constant for the entire encounter, even when seeking.
function separateFormations(ships){
  const fleet=[...ships].sort((a,b)=>b.length-a.length);
  const keel=vec(),clearance=[];
  const tracks=fleet.map(u=>{
    const path=[];
    for(let i=0;i<=Math.ceil(Math.min(timeEnd,u.die)/3);i++){
      course(u,Math.min(i*3,u.die));keel.set(1,0,0).applyQuaternion(u.rot);
      path.push({x:u.pos.x,z:u.pos.z,y:u.pos.y,c:keel.x,s:keel.z});
    }
    return path;
  });
  for(let i=0;i<fleet.length;i++){
    const a=fleet[i],ax=.55*a.length,az=.21*a.length;
    clearance.length=0;
    for(let j=0;j<i;j++){
      const b=fleet[j],bx=.55*b.length,bz=.21*b.length;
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
export function fly(u,t,p=u.pos) {
  const {f,phase,row:r,wing}=u, s=f.sign;
  const a = r.phase + t*r.speed - Math.abs(wing)*.055;
  const b = a*1.59+r.bank;
  const wave = phase+t*.46;
  p.set((r.x+Math.sin(a)*r.range+Math.sin(wave)*2.6)*s,
    r.y+Math.cos(b)*r.high+wing*1.85+1.6*Math.cos(wave),
    (r.z+r.cross*Math.sin(a*2+r.bank)+wing*6.2+Math.cos(wave)*4)*s);
  if(p===u.pos){
    const v=u.vel.set(s*(Math.cos(a)*r.range*r.speed+1.196*Math.cos(wave)),
      -Math.sin(b)*r.high*r.speed*1.59-.736*Math.sin(wave),
      s*(r.cross*Math.cos(a*2+r.bank)*2*r.speed-1.84*Math.sin(wave)));
    u.rot.setFromEuler(orientation.set(.68*Math.sin(b)+.19*Math.sin(wave),
      Math.atan2(-v.z,v.x),Math.atan2(v.y, Math.hypot(v.x,v.z))));
  }
  return p;
}
export function stepWorld(w,t){
  for(const ship of w.ships) course(ship,Math.min(t,ship.die));
  for(const u of w.fighters) if(t<u.die+2) fly(u,Math.min(t,u.die));
}
// Events are a time-indexed score. No random draws during rendering or on frame skips.
function salvos(w) {
  const r=random(w.seed+'/guns'), events=[];
  for(const f of w.fleets){
    const opponents=w.fleets[1-f.side];
    for(const gun of [...f.ships,...f.wings.filter(u=>u.k<3)]){
      const large = gun.rank>0;
      let t = -r()*4;
      while(t<Math.min(gun.die,finale)){
        const target = r.pick(opponents.ships);
        const kind = !large?'bolt':r()<.21?'missile':r()<.30?'ray':'cannon';
        const dur=kind==='ray'?.68:kind==='missile'?r.range(2.9,5.8):r.range(.71,1.69);
        if(t+dur<target.die && (large || (t>0 && r()<.65))){
          events.push({t,end:t+dur,gun,target,kind,side:r()<.5?-1:1,at:r.range(-.39,.38),bias:r.range(-1,1)});
        }
        t+=large?r.range(1.7,5.5)/(1+.18*gun.rank):r.range(1.3,4.7);
      }
    }
  }
  for(const target of w.kills){
    const gun = w.fleets[1-target.f.side].ships.find(u=>u.die>target.die);
    if(gun) events.push({t:target.die-1.55,end:target.die,gun,target,kind:'ray',side:1,at:0,bias:.1,kill:true});
  }
  return events.sort((a,b)=>a.t-b.t);
}
export function onHull(u,x,y,z,out=vec()){
  return out.set(x,y,z).multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos);
}
export function eventIndex(list,start){
  let a=0,b=list.length;
  while(a<b){const m=(a+b)>>1;if(list[m].t<start)a=m+1;else b=m;}
  return a;
}
