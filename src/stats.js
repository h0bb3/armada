import {battleMarkers} from './timeline.js';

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
