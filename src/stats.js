import {battleMarkers} from './timeline.js';
import {classes} from './world.js';
import {fired} from './fireControl.js';

// The whole battle is known when it loads. Everything here reads that plan
// and changes nothing in it. A craft is active for as long as die > t, the
// same rule as in the fleet totals and the list of ships.
const names=['','Destroyers','Cruisers','Battleships','Flagship'];

function group(name,dies,end){
  return {name,dies,total:dies.length,lost:dies.filter(d=>d<=end).length};
}
export function activeAt({dies},t){
  let n=0;
  for(const d of dies)if(d>t)n++;
  return n;
}

// One point per moment with a loss: the time and what is left from then on.
function curve(dies,end){
  const points=[[0,dies.length]];
  let left=dies.length;
  for(const d of dies.filter(d=>d<=end).sort((a,b)=>a-b)){
    left--;
    if(points.at(-1)[0]===d)points.at(-1)[1]=left;
    else points.push([d,left]);
  }
  points.push([end,left]);
  return points;
}

export function battleStats(w,marks=battleMarkers(w)){
  const {end}=w;
  const fleets=w.fleets.map(f=>{
    const squads=strike=>f.squadrons.filter(row=>(row.mission==='strike')===strike)
      .map(row=>Math.max(...row.members.map(u=>u.die)));
    const classes=[4,3,2,1].map(rank=>group(names[rank],f.ships.filter(u=>u.rank===rank).map(u=>u.die),end));
    classes.push(group('Fighter squadrons',squads(false),end),group('Bomber squadrons',squads(true),end));
    return {f,classes,
      ships:curve(f.ships.map(u=>u.die),end),
      squadrons:curve([...squads(false),...squads(true)],end),
      // Every system put out on a ship that was still there, not only the hits
      // the director marks. The list of ships calls the same ones offline.
      systems:f.ships.reduce((n,u)=>n+Object.values(u.systems??{}).filter(z=>z.down<=end&&z.down<u.die).length,0),
      wells:w.wells.filter(field=>field.t<end&&field.source.f===f).length,
      won:w.winner===f.side
    };
  });
  // A mark lies one second ahead of its event. Keep it for the jump. When a
  // flagship's reactor collapses, its loss and the hole share one mark.
  const events=[];
  for(const mark of marks){
    if(mark.kind!=='loss')events.push({kind:mark.kind,time:mark.time+1,label:mark.label.split(' · ')[0],mark});
    if(mark.loss?.rank===4)
      events.push({kind:'loss',time:mark.loss.die,loss:mark.loss,label:'Flagship lost',mark});
  }
  return {end,fleets,events:events.sort((a,b)=>a.time-b.time)};
}

// Ships have no personal names. Keep the same number within the class
// throughout a battle, including ships that have already been lost.
export function shipLabel(u){
  if(u.rank===4)return 'Flagship';
  const n=u.f.ships.filter(s=>s.rank===u.rank).indexOf(u)+1;
  return classes[u.rank]+' '+String(n).padStart(2,'0');
}

export const causes={beam:'Beams',gun:'Guns',energy:'Plasma, ion and arc',missile:'Missiles and drones',
  gravity:'Gravity torpedo',crash:'Collisions and blasts',inside:'Internal explosions'};
const weapon={lance:'beam',prism:'beam',cannon:'gun',rail:'gun',driver:'gun',plasma:'energy',ion:'energy',
  arc:'energy',vortex:'energy',missile:'missile',swarm:'missile',shard:'missile',gravity:'gravity'};
// A wound in the armour glows for 18 s. A ship that blows up later than that
// was not brought down by the hit.
const wound=18;

// Everything the honours count, in order of time. Fire control silences some
// of the planned shots, also finishing ones, so only what was seen to reach
// the hull counts. A loss goes to the last heavy hit before it.
export function battleRecords(w){
  const hits=w.events.filter(e=>weapon[e.kind]&&e.target.rank&&!e.pack&&!e.miss&&!e.missedField&&!e.shotDown&&
    e.end<=w.end&&fired(e)&&!e.shield?.deflect);
  const records=hits.map(e=>({kind:'hit',time:e.end,target:e.target,by:e.gun,cause:weapon[e.kind],event:e}));
  const torpedo=hits.find(e=>e.kind==='gravity'),{gravity}=w;
  for(const u of w.ships){
    for(const z of Object.values(u.systems??{})){
      if(z.down>w.end||z.down>=u.die)continue;
      const e=hits.find(e=>e.target===u&&e.system===z.key&&e.end===z.down);
      records.push({kind:'system',time:z.down,target:u,by:e?.gun??null,cause:e?weapon[e.kind]:'inside',event:e});
    }
    if(u.die>w.end)continue;
    // The hole takes escorts with it, or sets off a chain of explosions.
    const pulled=torpedo&&gravity.victims.includes(u)&&(u!==gravity.target||u.chainFailure);
    let last=pulled?torpedo:null;
    if(!last&&u.felled!=='blast')for(const e of hits)
      if(e.target===u&&e.end<=u.die&&e.end>u.die-wound&&e.end>=(last?.end??0))last=e;
    records.push({kind:'loss',time:u.die,target:u,by:last?.gun??null,
      cause:u.felled?'crash':last?weapon[last.kind]:'inside',event:last});
  }
  return records.sort((a,b)=>a.time-b.time);
}

// Ships in order of ships sunk, systems put out and heavy hits. `best` is the
// heaviest thing each did. Fighters and bombers are not ranked.
const weight={loss:20,system:10,hit:0};
export function honours(records){
  const list=new Map();
  for(const r of records){
    if(!r.by?.rank)continue;
    let row=list.get(r.by);
    if(!row)list.set(r.by,row={ship:r.by,loss:0,system:0,hit:0,best:r});
    row[r.kind]++;
    if(weight[r.kind]+r.target.rank>weight[row.best.kind]+row.best.target.rank)row.best=r;
  }
  return [...list.values()].sort((a,b)=>b.loss-a.loss||b.system-a.system||b.hit-a.hit||a.ship.id-b.ship.id);
}

// Ships and systems each fleet lost, by what took them.
export function lossCauses(records,fleets){
  return Object.keys(causes).map(key=>({key,name:causes[key],fleets:fleets.map(f=>{
    const mine=records.filter(r=>r.cause===key&&r.target.f===f);
    return {ships:mine.filter(r=>r.kind==='loss').length,systems:mine.filter(r=>r.kind==='system').length};
  })}));
}

const count=(n,one,many=one+'s')=>n+' '+(n===1?one:many);
export function tally({loss,system,hit}){
  return [loss&&loss+' sunk',system&&count(system,'system')+' out',count(hit,'hit')].filter(Boolean).join(' · ');
}
export function battleSummary(w,records,link){
  const [a,b]=w.fleets,lost=f=>f.ships.filter(u=>u.die<=w.end).length;
  return ['Armada · '+w.name,a.name+' vs '+b.name+' · '+w.fleets[w.winner].name+' victorious',
    'Ships lost: '+w.fleets.map(f=>f.name+' '+lost(f)+' of '+f.ships.length).join(', '),
    'Top ships:',...honours(records).slice(0,3).map((row,i)=>`${i+1}. ${row.ship.f.name} ${shipLabel(row.ship)}: ${tally(row)}`),
    link].join('\n');
}
