import {MathUtils,Vector3} from 'three';
const {smoothstep,clamp}=MathUtils;
const v=(x,y,z)=>new Vector3(x,y,z);
const systems=['guns','shield','drive','command'];
// Each zone has its own damage history. A penetrator approaches from above
// and strikes a deck coordinate, not the first armour on the near flank.
function modules(u){
  const alien=u.f.family,flag=u.rank===4;
  const z=alien?(flag?.303:.266)*.73*u.f.arm:flag?.135:.128;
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
  for(const f of w.fleets){
    f.blackout=Infinity;
    for(const [i,u] of f.ships.entries()){
      if(u.rank>=3)u.systems=modules(u);
      const wing=i%3,leader=f.ships[1+wing];
      u.maneuver={wing,flank:Math.sign(leader.origin.z)||1,start:25+wing*4,
        turn:r.range(0,4),retreat:Infinity,dodges:[]};
    }
    for(const u of f.ships)u.link=u.rank>=3?u.systems.command:f.ships[1+u.maneuver.wing].systems.command;
    // Seven three-ship wedges per side. Sort by lane so destroyers
    // converge on their cruisers without crossing the entire fleet.
    const byLane=(a,b)=>a.origin.z-b.origin.z;
    const cruisers=f.ships.filter(u=>u.rank===2).sort(byLane);
    const escorts=f.ships.filter(u=>u.rank===1).sort(byLane);
    for(const [i,lead] of cruisers.entries()){
      lead.maneuver.flank=Math.sign(lead.origin.z)*f.sign||1;
      for(let j=0;j<2;j++){
        const u=escorts[2*i+j],m=u.maneuver;
        u.link=lead.link;
        m.lead=lead;m.flank=lead.maneuver.flank;m.start=lead.maneuver.start;
        m.slot=v(lead.origin.x-u.origin.x-f.sign*49,0,lead.origin.z-u.origin.z+(j?32:-32));
      }
    }
  }
  const loser=w.fleets[1-w.winner],winner=w.fleets[w.winner];
  // Assign runs before any paths are sampled. Their impact times drive
  // steering, collision avoidance, fire control and the director together.
  function raid(u,key,end,featured=false){
    const enemy=w.fleets[1-u.f.side],zone=u.systems[key];
    const gunners=enemy.ships.filter(g=>g.rank<3&&g.die>end+1);
    const gun=gunners.length?r.pick(gunners):enemy.ships[0];
    const first=end-r.range(4.9,7.3);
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
  }
  raid(loser.ships[1],'shield',38.6,true);
  raid(winner.ships[2],'guns',46.1,true);
  raid(loser.ships[2],'drive',65.4,true);
  raid(loser.ships[0],'command',84.3,true);
  raid(winner.ships[3],'command',r.range(68,77));
  raid(loser.ships[3],'guns',r.range(94,103));
  raid(loser.ships[1],'drive',r.range(108,114));
  raid(winner.ships[1],'shield',r.range(91,100));
  for(const f of w.fleets){
    const enemy=w.fleets[1-f.side];
    for(const [i,u] of f.ships.entries()){
      if(u.rank===4||u.die<38)continue;
      // The first wave aims at the predicted position. A successful dodge
      // leaves it bursting in empty space. Later guided runs can reacquire.
      if(i%3===0||i===1){
        const end=i===1?32.8+f.side*.5:r.range(29,Math.min(83,u.die-2));
        if(end>=u.systems?.drive.down)continue;
        const side=r()<.5?-1:1;
        const evasion=v(0,side*(7+u.length*.134),side*(19+u.length*.31));
        u.maneuver.dodges.push({end,side,evasion});
        w.raids.push({gun:enemy.ships[0],target:u,kind:'missile',t:end-4.1,end,side,
          bias:r.range(-.5,.5),at:0,miss:evasion});
      }
    }
    for(const row of f.squadrons){
      row.mission=row.index%3===1?'escort':row.index%3===2?'hunt':'strike';
      if(row.mission==='hunt')row.prey=enemy.squadrons[row.index-1];
      if(f===loser&&row.index>=23){
        // Surviving rear guard loses its carrier before the final retreat.
        for(const u of row.members)u.die=r.range(160.1,163.7);
      }
    }
  }
  w.raids.sort((a,b)=>a.t-b.t);
}

// Extra displacement in fleet coordinates, evaluated independently at any
// time. A disabled drive continues along its tangent while the hull yaws.
function maneuver(u,t,p){
  const m=u.maneuver,s=u.f.sign;
  const wing=m.flank,small=u.rank<3;
  const flank=smoothstep(t,m.start,m.start+26);
  const close=smoothstep(t,m.start+28,m.start+59);
  const loss=smoothstep(t,Math.min(u.link.down,u.f.blackout),Math.min(u.link.down,u.f.blackout)+12);
  const withdraw=smoothstep(t,m.retreat,m.retreat+22);
  const broad=smoothstep(t,25+m.turn,43+m.turn)*(1-smoothstep(t,77,108));
  const lane=small?1:u.rank===3?.58:.15;
  if(m.slot){
    const gather=smoothstep(t,19,44)*(1-smoothstep(t,m.lead.die,m.lead.die+10))*(1-loss);
    p.addScaledVector(m.slot,gather);
    p.x-=s*.21*t*gather;
    p.z+=s*t*(1.03*Math.sin(u.yaw)-.82*Math.sin(m.lead.yaw))*gather;
  }
  p.x+=s*(lane*(68*flank+21*close)-withdraw*(u.rank===4?33:81));
  p.z+=s*wing*lane*(91*flank-134*close);
  p.z+=loss*lane*39*Math.sin(u.phase);
  p.x+=loss*lane*29*Math.cos(u.phase);
  let bank=0;
  for(const {end,side,evasion} of m.dodges){
    const dt=t-end;
    if(dt< -3.8||dt>6)continue;
    const dodge=smoothstep(dt,-3.8,0)*(1-smoothstep(dt,0,6));
    p.addScaledVector(evasion,dodge);bank+=side*.31*dodge;
  }
  const yaw=small?wing*(.59*close-.38*flank)+loss*.54*Math.sin(u.phase):
    broad*(u.rank===4?.78:1.04)+loss*.32*Math.sin(u.phase);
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
  for(const f of w.fleets){
    const enemy=w.fleets[1-f.side];
    const pressure=new Map(),threat=new Map();
    const outgoing=w.events.filter(e=>e.gun.f===enemy&&e.gun.rank);
    let next=0,target,index=0;
    for(const e of w.events){
      if(e.gun.f!==f||e.t<25||e.kill||e.kind==='gravity'||e.kind==='flak')continue;
      while(index<outgoing.length&&outgoing[index].t<=e.t){
        const shot=outgoing[index++];
        threat.set(shot.gun,shot.t);
      }
      if(e.t>=next||!target||target.die<=e.end){
        next=e.t+r.range(5,9);
        let best=-Infinity;
        for(const u of enemy.ships){
          if(u.die<=e.end)continue;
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
