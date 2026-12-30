// How much two wars differ, over fifty wars that are drawn from fixed seeds.
//   node tools/variety.mjs [wars]          this tree
//   node tools/variety.mjs 50 ../other     another copy of the game, as it was
// It looks at the maps as they are drawn, act by act: how large they are, how many
// outlines there are (turned around counts as the same), how often an act has the map
// of the war before, and how often two systems next to each other mean the same
// battle: the same ground, the same task and the same kind of enemy.
import {resolve} from 'node:path';
const wars=+(process.argv[2]??50),root=resolve(process.argv[3]??'.'),of=f=>import(`${root}/src/fleet/${f}.js`);
const [M,R,career,threat]=await Promise.all(['realm','rules','career','threat'].map(of));
let sites={groundOf:()=>({key:''}),taskOf:()=>({key:''})};try{sites=await of('sites');}catch{}
const seeded=n=>()=>{n|=0;n=n+0x6D2B79F5|0;let t=Math.imul(n^n>>>15,1|n);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const outline=m=>[0,1].map(f=>{const l=m.cells.map(c=>[c.r,(c.c*2+c.r%2)*(f?-1:1)]),low=Math.min(...l.map(x=>x[1]));return l.map(([r,c])=>`${r}:${c-low}`).sort().join();}).sort()[0];
const per=Array.from({length:4},()=>({size:[],seen:new Map(),names:{},again:0,alike:0,pairs:0,last:null})),records={},sectors=new Set(),bosses=new Set(),fights=new Set();
for(let w=0;w<wars;w++){
  Math.random=seeded(1000+w);const g=R.fresh();g.records=records;
  for(let i=0;i<4;i++){
    delete g.map;g.battle=i*career.legs;if(!i&&w)g.battle=0;const m=M.realm(g),a=per[i],key=outline(m);
    a.size.push(m.cells.length);a.again+=a.last===key;a.last=key;a.seen.set(key,(a.seen.get(key)??0)+1);const n=m.plan?.shape??'the drawn one';a.names[n]=(a.names[n]??0)+1;
    sectors.add(m.pic??g.route?.[i]);bosses.add(career.sectors[m.pic??g.route[i]].boss);
    const what=c=>[sites.groundOf(c.guard).key,sites.taskOf(c.guard).key,threat.threatOf(c.guard).name].join('/');
    m.cells.forEach((c,k)=>{if(!c.guard||c.kind==='boss')return;fights.add(what(c));for(const j of M.near(m,k)){const d=m.cells[j];if(j>k&&d.guard&&d.kind!=='boss'){a.pairs++;a.alike+=what(c)===what(d);}}});
  }
}
const mean=l=>(l.reduce((a,b)=>a+b,0)/l.length).toFixed(1);
console.log(`${wars} wars in ${root.split('/').slice(-2).join('/')}`);
per.forEach((a,i)=>console.log(`act ${i+1}: ${mean(a.size)} systems (${Math.min(...a.size)}-${Math.max(...a.size)}), ${a.seen.size} outlines of ${wars}, the same as the war before ${a.again} times, neighbours alike ${a.pairs?Math.round(100*a.alike/a.pairs):0}%, shapes ${Object.keys(a.names).length}: ${Object.entries(a.names).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`${k} ${n}`).join(', ')}`));
const every=per.flatMap(a=>a.size);console.log(`a war: ${(every.reduce((a,b)=>a+b,0)/wars).toFixed(1)} systems on its four maps. Sectors ${sectors.size}, bosses ${bosses.size}, different battles (ground, task and enemy) ${fights.size}`);
