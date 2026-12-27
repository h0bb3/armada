// How strong the synergies of combos.js are, with fleets of the same price.
//   node tools/builds.mjs [battles a place]
// For every synergy a fleet that is built around it and a mixed one meet the
// same enemies, as they stand in cards.js. "alone" is the same fleet without
// what the cards give together. No synergy should be far ahead of the others.
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {odds} from '../src/fleet/combat.js';
import {enemyFleet,cards,suits} from '../src/fleet/cards.js';
import {combos,doctrines,names,combosOf} from '../src/fleet/combos.js';
const steps=[4,10,16,23,31,38];
const S=(kind,...m)=>[kind,...m];
// The first loose list is what the flagship carries.
export const fleets={
  mixed:[['rail','ion'],[S('cruiser','rail'),S('cruiser','armour'),S('destroyer','flak')],[S('cruiser','torpedo'),S('medic')],[S('fighters')]],
  carrier:[['hangar','torpedo'],[S('cruiser','armour'),S('cruiser','rail'),S('cruiser')],[S('destroyer','hangar')],[S('fighters','seekers'),S('bombers')]],
  ion:[['ion','rail'],[S('cruiser','ion'),S('cruiser','armour'),S('destroyer','flak')],[S('cruiser','arc'),S('medic')],[S('fighters')]],
  wall:[['shield','rail'],[S('cruiser','shield'),S('cruiser','shield'),S('destroyer','shield')],[S('cruiser','torpedo'),S('medic')],[S('fighters')]],
  siege:[['torpedo','rail'],[S('cruiser','torpedo'),S('cruiser','armour'),S('cruiser')],[S('destroyer','driver')],[S('bombers','busters'),S('fighters')]],
  pack:[['rail','torpedo'],[S('destroyer','rail'),S('destroyer','engines'),S('destroyer','armour'),S('destroyer')],[S('cruiser','torpedo'),S('destroyer','flak')],[S('bombers'),S('fighters')]],
  crew:[['repair','rail'],[S('cruiser','armour'),S('cruiser','armour'),S('destroyer','flak')],[S('cruiser','torpedo'),S('medic','repair')],[S('fighters')]]
};
const build=(k,level,laws=[],combo=true)=>{
  const [flag,front,back,wings]=fleets[k],u=(l,i)=>l&&{kind:l[0],level,modules:l.slice(1).map(kind=>({kind,level})),slot:i};
  for(const l of [...front,...back,...wings])for(const m of l.slice(1))if(!suits(m,l[0]))throw Error(`${m} on ${l[0]}`);
  return {family:0,light:'#fff',name:k,hull:1.05,combos:combo,doctrines:laws,flag:{kind:'flagship',level,modules:flag.map(kind=>({kind,level}))},front:front.map((l,i)=>u(l,[1,2,0,3][i])),back:back.map((l,i)=>u(l,[1,0,2][i])),wings:wings.map(u)};
};
const cost=k=>fleets[k].slice(1).flat().reduce((n,l)=>n+cards[l[0]].cost,0);
if(isMainThread){
  const n=+(process.argv[2]??60),jobs=[];
  for(const k in fleets){jobs.push([k,[],true],[k,[],false]);}
  for(const d in doctrines)for(const k of ['mixed','carrier','pack'])jobs.push([k,[d],true]);
  const out=new Map(),threads=+(process.env.THREADS??10);
  await Promise.all(Array.from({length:threads},(_,t)=>new Promise((ok,no)=>new Worker(new URL(import.meta.url),{workerData:{n,jobs:jobs.filter((_,i)=>i%threads===t)}}).on('message',l=>{for(const [k,v] of l)out.set(k,v);ok();}).on('error',no))));
  const p=x=>`${(100*x).toFixed(1).padStart(5)}%`,get=(...a)=>out.get(JSON.stringify(a));
  for(const k in fleets){const a=get(k,[],true),b=get(k,[],false);console.log(k.padEnd(8),`cost ${cost(k)} cards ${fleets[k].flat(2).filter(x=>combosOf(x).includes(k)).length}`,'win',p(a),' alone',p(b),' gives',p(a-b));}
  for(const d in doctrines)console.log(d.padEnd(8),['mixed','carrier','pack'].map(k=>`${k} ${p(get(k,[d],true)-get(k,[],true))}`).join('  '));
}else{
  const {n,jobs}=workerData;
  parentPort.postMessage(jobs.map(j=>{
    const [k,laws,on]=j;let sum=0,m=0;
    // Levels around the one that makes it even, so that nothing hides at 0 or 100 %.
    for(const at of steps)for(const of of [0,1,2,3])for(const f of [.75,1,1.3]){const e=enemyFleet(at,undefined,{kind:'fight',of}),level=Math.max(1,Math.round((e.flag.level+1)*f));sum+=odds(build(k,level,laws,on),e,n);m++;}
    return [JSON.stringify(j),sum/m];
  }));
}
