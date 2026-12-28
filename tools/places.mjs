// What it is worth to think about where the ships stand. A hand is put on the
// board by Auto, and then in many other ways. The best of them is measured
// again in other battles, against each kind of enemy at a level where Auto wins
// half of the time.
//   node tools/places.mjs [hands per enemy] [step in the war]
import * as R from '../src/fleet/rules.js';
import {cards,enemyFleet,suits} from '../src/fleet/cards.js';
import {fight,dice} from '../src/fleet/combat.js';
const many=+(process.argv[2]??10),n=+(process.argv[3]??11),pick=l=>l[Math.floor(Math.random()*l.length)],mean=l=>l.reduce((a,b)=>a+b,0)/l.length;
const value=(f,e,from,to)=>{let w=0;for(let i=from;i<to;i++)w+=fight(f,e,{rng:dice(i)}).winner===0;return w/(to-from);};
const look=(f,e)=>{let s=0;for(let i=0;i<16;i++){const r=fight(f,e,{rng:dice(i)});s+=(r.winner===0)+.4*(r.sides[0][0].hp/r.sides[0][0].max-r.sides[1][0].hp/r.sides[1][0].max);}return s/16;};
function hand(){
  const g=R.fresh();g.battle=g.best=n;g.maps=Math.floor(n/7);g.xp=600;g.extra=Math.round(n*.45);g.cards=[];g.hand=[];g.pile=[];g.rest=[];g.flag.modules=[];
  const mods=Object.keys(cards).filter(k=>cards[k].type==='module'&&k!=='brain');
  for(const k of ['battleship','cruiser','cruiser','destroyer',pick(['medic','cruiser','bombers']),pick(['fighters','bombers'])]){const c=R.give(g,k,3);for(let i=0;i<cards[k].slots;i++)R.fit(g,R.give(g,pick(mods.filter(m=>suits(m,k))),3).id,c);}
  for(let i=0;i<3;i++)R.fit(g,R.give(g,pick(mods.filter(m=>suits(m,'flagship'))),3).id,g.flag);
  g.hand=R.deck(g).map(c=>c.id);g.pile=[];g.rest=[];return g;
}
const wild=g=>{R.clearBoard(g);for(const id of g.hand.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])){const c=R.card(g,id);if(!R.affordable(g,c))continue;const free=R.rowsFor(c.kind).flatMap(row=>g[row].map((s,i)=>s?null:{row,i})).filter(Boolean);if(free.length){const s=pick(free);R.place(g,id,s.row,s.i);}}};
const all=[];
for(const [name,o] of [...[0,1,2,3,4,5].flatMap(pic=>[1,2].map(of=>[`${pic} fight ${of}`,{kind:'fight',of,pic}])),...[0,1,2,3,4,5].map(pic=>[`${pic} boss`,{kind:'boss',of:0,pic}])]){
  const out=[];
  for(let k=0;k<many;k++){
    const g=hand();R.auto(g);const f=R.fleet(g);let a=-1.5,b=3.5;const at=x=>enemyFleet(n,Math.max(.05,1+(Math.exp(x)-1)/.3),o);
    for(let i=0;i<7;i++){const x=(a+b)/2;if(value(f,at(x),0,20)>.5)a=x;else b=x;}
    const e=at((a+b)/2);let best=f,top=look(f,e);
    for(let i=0;i<60;i++){wild(g);const x=R.fleet(g),v=look(x,e);if(v>top){top=v;best=x;}}
    out.push([value(f,e,100,180),value(best,e,100,180)]);
  }
  all.push(...out);console.log(`${name.padEnd(10)} Auto ${(100*mean(out.map(x=>x[0]))).toFixed(0)}%  thought out ${(100*mean(out.map(x=>x[1]))).toFixed(0)}%`);
}
console.log(`all        Auto ${(100*mean(all.map(x=>x[0]))).toFixed(0)}%  thought out ${(100*mean(all.map(x=>x[1]))).toFixed(0)}%`);
