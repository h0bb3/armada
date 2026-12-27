import {MathUtils,Vector3} from 'three';
const {smoothstep,clamp}=MathUtils;
const v=(x,y,z)=>new Vector3(x,y,z);
const systems=['guns','shield','drive','command'];
// Each zone has its own damage history. A penetrator approaches from above
// and strikes a deck coordinate, not the first armour on the near flank.
function modules(u){
  const alien=u.f.family,flag=u.rank===4;
  const z=alien===2?(flag?.14:.19):alien?(flag?.303:.266)*.73*u.f.arm:flag?.135:.128;
  const sites=[[alien?.019:.017,z],[.136,0],[-.374,0],[flag?-.19:-.239,flag&&!alien?-.042:0]];
  return Object.fromEntries(systems.map((key,i)=>{
    const [x,z]=sites[i];
    return [key,{key,x,z,radius:i===0?.054:.072,hits:[],down:Infinity}];
  }));
}
export function integrity(zone,t){
  let hp=100;
  for(const hit of zone.hits)if(hit.end<=t)hp-=hit.damage;
  return Math.max(0,hp);
}
export function deckZone(u,x,z){
  if(!u.systems)return;
  return Object.values(u.systems).find(area=>(x-area.x)**2+(z-area.z)**2<=area.radius**2);
}
export function disrupted(u,t){
  return t>=u.link.down||t>=u.f.blackout;
}
export function tactics(w,r){
  w.raids=[];w.highlights=[];
  const firstShot=w.firstShot??12.4,endTime=w.finale??157;
  for(const f of w.fleets){
    f.blackout=Infinity;
    const leaders=f.ships.filter(u=>u.rank===3);
    const pool=leaders.length?leaders:[f.ships[0]];
    const startBase=Math.max(12,firstShot+(f.plan==='swarm'?6:f.plan==='pincer'?8:f.plan==='spearhead'?10:14));
    for(const [i,u] of f.ships.entries()){
      if(u.rank>=3)u.systems=modules(u);
      const wing=i%pool.length,leader=pool[wing];
      u.maneuver={wing,flank:Math.sign(leader.origin.z)||(wing%2?1:-1),start:startBase+wing*3.5,
        turn:r.range(0,4.5),retreat:Infinity,dodges:[]};
    }
    for(const u of f.ships)u.link=u.rank>=3?u.systems.command:pool[u.maneuver.wing].systems.command;
    // Group destroyers cleanly into wedges around available cruisers by lane.
    const byLane=(a,b)=>a.origin.z-b.origin.z;
    const cruisers=f.ships.filter(u=>u.rank===2).sort(byLane);
    const escorts=f.ships.filter(u=>u.rank===1).sort(byLane);
    for(const lead of cruisers)lead.maneuver.flank=Math.sign(lead.origin.z)*f.sign||1;
    if(cruisers.length){
      const counts=cruisers.map(()=>0);
      for(const [j,u] of escorts.entries()){
        const ci=Math.min(cruisers.length-1,Math.floor(j*cruisers.length/Math.max(1,escorts.length)));
        const lead=cruisers[ci],slotIdx=counts[ci]++,m=u.maneuver;
        const sideSign=slotIdx%2?1:-1,depth=Math.floor(slotIdx/2);
        u.link=lead.link;
        m.lead=lead;m.flank=lead.maneuver.flank;m.start=lead.maneuver.start;
        m.slot=v(lead.origin.x-u.origin.x-f.sign*(46+depth*26),0,
          lead.origin.z-u.origin.z+sideSign*(28+depth*14));
      }
    }
  }
  const loser=w.fleets[1-w.winner],winner=w.fleets[w.winner];
  const used=new Set();
  // Assign runs before any paths are sampled. Their impact times drive
  // steering, collision avoidance, fire control and the director together.
  function raid(u,key,end,featured=false){
    if(!u?.systems?.[key])return false;
    const tag=u.id+':'+key;
    if(used.has(tag))return false;
    const enemy=w.fleets[1-u.f.side],zone=u.systems[key];
    const first=end-r.range(4.8,7.2);
    if(first-3.68<=Math.max(firstShot,u.arrive+1.5)||end>=u.die-3.5)return false;
    const light=enemy.ships.filter(g=>g.rank<3&&g.arrive+1<first-3.68&&g.die>end+1);
    const any=enemy.ships.filter(g=>g.arrive+1<first-3.68&&g.die>end+1&&(g.systems?.guns.down??Infinity)>end);
    const gun=light.length?r.pick(light):any.length?r.pick(any):null;
    if(!gun)return false;
    used.add(tag);
    const damage=Math.floor(r.range(36,59));
    for(const [when,power] of [[first,damage],[end,100-damage]]){
      const deck={x:zone.x+r.range(-.012,.012),z:zone.z+r.range(-.009,.009)};
      const struck=deckZone(u,deck.x,deck.z);
      const e={gun,target:u,t:when-3.68,end:when,kind:'missile',at:deck.x,bias:r.range(-.6,.6),
        side:r()<.5?-1:1,deck,system:struck.key,damage:power};
      w.raids.push(e);struck.hits.push(e);
      if(!integrity(struck,when))struck.down=when;
    }
    if(key==='command'&&u.rank===4)u.f.blackout=zone.down;
    if(key!=='drive')u.maneuver.retreat=Math.min(u.maneuver.retreat,zone.down+1.6);
    if(featured)w.highlights.push(zone.hits.at(-1));
    return true;
  }
  const shuffle=arr=>{
    const out=[...arr];
    for(let i=out.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[out[i],out[j]]=[out[j],out[i]];}
    return out;
  };
  const usedTimes=[];
  const farFrom=t=>usedTimes.every(x=>Math.abs(x-t)>=11.5);
  // Schedule the loser flagship's fleet-link blackout at a seed-varied mid/late beat.
  const blackoutMin=Math.max(firstShot+32,52),blackoutMax=Math.min(endTime-24,108);
  const blackoutT=r.range(blackoutMin,Math.max(blackoutMin+4,blackoutMax));
  if(raid(loser.ships[0],'command',blackoutT,true))usedTimes.push(blackoutT);
  // Select 2–4 more highlighted system raids across both fleets with varied systems & timing.
  const extraCount=2+Math.floor(r()*3);
  const sysOrder=shuffle(['shield','guns','drive','command']);
  const capitals=shuffle([...loser.ships.filter(u=>u.rank>=3),...winner.ships.filter(u=>u.rank>=3)]);
  const spanMin=Math.max(firstShot+13,24),spanMax=Math.max(spanMin+20,endTime-18);
  for(let k=0;k<sysOrder.length*3&&w.highlights.length<extraCount+1;k++){
    const key=sysOrder[k%sysOrder.length];
    const pool=capitals.filter(u=>!(u===loser.ships[0]&&key==='command')&&!used.has(u.id+':'+key));
    if(!pool.length)continue;
    const u=r.pick(pool);
    const hi=Math.min(spanMax,u.die-5);
    const lo=Math.max(spanMin,u.arrive+13);
    if(hi<=lo+2)continue;
    for(let tries=0;tries<10;tries++){
      const when=r.range(lo,hi);
      if(!farFrom(when))continue;
      if(raid(u,key,when,true)){usedTimes.push(when);break;}
    }
  }
  // Background tactical system raids keep both fleets taking varied module damage.
  const bgCount=3+Math.floor(r()*3);
  for(let k=0;k<bgCount*4&&used.size<w.highlights.length+bgCount;k++){
    const u=r.pick(capitals),key=r.pick(systems);
    if(u===loser.ships[0]&&key==='command')continue;
    const hi=Math.min(endTime-10,u.die-4.5),lo=Math.max(firstShot+14,u.arrive+13);
    if(hi<=lo+2)continue;
    raid(u,key,r.range(lo,hi),false);
  }
  w.highlights.sort((a,b)=>a.end-b.end);
  for(const f of w.fleets){
    const enemy=w.fleets[1-f.side];
    for(const [i,u] of f.ships.entries()){
      if(u.rank===4||u.die<firstShot+22)continue;
      // The first wave aims at the predicted position. A successful dodge
      // leaves it bursting in empty space. Later guided runs can reacquire.
      if(i%3===0||i===1){
        const lo=Math.max(firstShot+10,u.arrive+9,enemy.ships[0].arrive+6);
        const hi=Math.min(endTime-24,u.die-3);
        if(hi<=lo+1)continue;
        const end=r.range(lo,hi);
        if(end>=u.systems?.drive.down)continue;
        const shooter=enemy.ships.find(g=>g.rank<3&&g.arrive+1<end-4.1&&g.die>end+1)||
          enemy.ships.find(g=>g.arrive+1<end-4.1&&g.die>end+1&&(g.systems?.guns.down??Infinity)>end);
        if(!shooter)continue;
        const side=r()<.5?-1:1;
        const evasion=v(0,side*(7+u.length*.134),side*(19+u.length*.31));
        u.maneuver.dodges.push({end,side,evasion});
        w.raids.push({gun:shooter,target:u,kind:'missile',t:end-4.1,end,side,
          bias:r.range(-.5,.5),at:0,miss:evasion});
      }
    }
    const mix=f.plan==='swarm'?[.20,.55]:f.plan==='defense'?[.45,.75]:[.34,.67];
    for(const row of f.squadrons){
      if(row.index<3)row.mission=['strike','escort','hunt'][row.index];
      else{
        const roll=r();
        row.mission=roll<mix[0]?'escort':roll<mix[1]?'hunt':'strike';
      }
      if(f===loser&&row.index>=f.squadrons.length-2){
        // Surviving rear guard loses its carrier before the final retreat.
        for(const u of row.members)u.die=Math.max(u.arrive+10,r.range(endTime+2.2,Math.min(170.2,endTime+6.2)));
      }
    }
  }
  for(const f of w.fleets){
    const enemy=w.fleets[1-f.side];
    const enemyEscorts=enemy.squadrons.filter(row=>row.mission==='escort');
    const preyPool=enemyEscorts.length?enemyEscorts:enemy.squadrons;
    let hi=0;
    for(const row of f.squadrons){
      if(row.mission==='hunt')row.prey=preyPool[(hi++)%preyPool.length];
    }
  }
  w.raids.sort((a,b)=>a.t-b.t);
}

const doctrine={
  pincer:{fx:1.0,fz:1.48,cx:1.0,cz:1.38,br:1.0,weave:0},
  spearhead:{fx:1.58,fz:.42,cx:1.55,cz:.48,br:.84,weave:0},
  defense:{fx:.34,fz:.72,cx:.25,cz:.45,br:1.24,weave:0},
  game:{fx:0,fz:0,cx:0,cz:0,br:.42,weave:0},
  swarm:{fx:1.26,fz:1.08,cx:1.15,cz:1.15,br:.94,weave:26}
};
// Extra displacement in fleet coordinates, evaluated independently at any
// time. A disabled drive continues along its tangent while the hull yaws.
function maneuver(u,t,p){
  const m=u.maneuver,s=u.f.sign,d=doctrine[u.f.plan]||doctrine.pincer;
  const wing=m.flank,small=u.rank<3;
  const flank=smoothstep(t,m.start,m.start+26);
  const close=smoothstep(t,m.start+28,m.start+59);
  const loss=smoothstep(t,Math.min(u.link.down,u.f.blackout),Math.min(u.link.down,u.f.blackout)+12);
  const withdraw=smoothstep(t,m.retreat,m.retreat+22);
  const broad=smoothstep(t,m.start-2+m.turn,m.start+18+m.turn)*(1-smoothstep(t,m.start+52,m.start+84));
  const lane=small?1:u.rank===3?.58:.15;
  if(m.slot){
    const gather=smoothstep(t,Math.max(12,m.start-6),m.start+19)*(1-smoothstep(t,m.lead.die,m.lead.die+10))*(1-loss);
    p.addScaledVector(m.slot,gather);
    p.x-=s*.21*t*gather;
    p.z+=s*t*(1.03*Math.sin(u.yaw)-.82*Math.sin(m.lead.yaw))*gather;
  }
  if(m.approach)p.x-=s*m.approach*(1-smoothstep(t,1.5,10.5));
  p.x+=s*(lane*(68*d.fx*flank+21*d.cx*close)-withdraw*(u.rank===4?33:81));
  p.z+=s*wing*lane*(91*d.fz*flank-134*d.cz*close);
  if(d.weave)p.z+=lane*d.weave*Math.sin(t*.12+u.phase)*flank;
  p.z+=loss*lane*39*Math.sin(u.phase);
  p.x+=loss*lane*29*Math.cos(u.phase);
  let bank=0;
  for(const {end,side,evasion,hold=0} of m.dodges){
    const dt=t-end;
    if(dt< -3.8||dt>6+hold)continue;
    const dodge=smoothstep(dt,-3.8,0)*(1-smoothstep(dt,hold,hold+6));
    p.addScaledVector(evasion,dodge);bank+=side*.31*dodge;
  }
  const yaw=small?wing*(.59*close-.38*flank)+loss*.54*Math.sin(u.phase):
    broad*d.br*(u.rank===4?.78:1.04)+loss*.32*Math.sin(u.phase);
  return {yaw:yaw+withdraw*.54,bank:bank+.19*wing*Math.sin(flank*Math.PI)*lane};
}
const previous=v();
export function steer(u,t,p,velocity){
  const down=u.systems?.drive.down??Infinity;
  const dt=Math.max(0,t-down),at=t-dt;
  const a=maneuver(u,at,p.setScalar(0));
  maneuver(u,at-.05,previous.setScalar(0));
  previous.subVectors(p,previous).multiplyScalar(20);
  velocity.add(previous);
  if(t>down){
    p.addScaledVector(velocity,dt);
    const tumble=dt-1.6*(1-Math.exp(-dt/1.6));
    a.yaw+=.087*tumble;a.bank+=.18*Math.sin(tumble*.17);
  }
  return a;
}

// The screen carries one fire mission at a time. Sections without a link
// revert to independent targets and stop sharing coordinated salvos.
export function orders(w,r){
  const start=Math.max(15,(w.firstShot??12.4)+8);
  for(const f of w.fleets){
    const enemy=w.fleets[1-f.side];
    const pressure=new Map(),threat=new Map();
    const outgoing=w.events.filter(e=>e.gun.f===enemy&&e.gun.rank);
    let next=0,target,index=0;
    for(const e of w.events){
      if(e.gun.f!==f||e.t<start||e.kill||e.kind==='gravity'||e.kind==='flak')continue;
      while(index<outgoing.length&&outgoing[index].t<=e.t){
        const shot=outgoing[index++];
        threat.set(shot.gun,shot.t);
      }
      if(e.t>=next||!target||target.die<=e.end){
        next=e.t+r.range(5,9);
        let best=-Infinity;
        for(const u of enemy.ships){
          if(u.arrive+1>e.t||u.die<=e.end)continue;
          const wounded=Object.values(u.systems||{}).filter(z=>integrity(z,e.t)<100).length;
          const recent=clamp(1-((e.t-(pressure.get(u)??-100))/9),0,1);
          const danger=e.t-(threat.get(u)??-100)<3?1.8:0;
          const score=r()*3.6+u.rank*.35+wounded*.71+recent+danger+(u.rank===4?.62:0);
          if(score>best){best=score;target=u;}
        }
      }
      const u=e.gun.rank?e.gun:e.gun.row.home;
      if(!target||target.die<=e.end||disrupted(u,e.t)||r()>.49)continue;
      e.target=target;e.focus=true;
      pressure.set(target,e.t);
    }
  }
  w.events.push(...w.raids);
  w.events.sort((a,b)=>a.t-b.t);
}
