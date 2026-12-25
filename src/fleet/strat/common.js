import {cards,enemyFleet,strengthAt} from '../cards.js';
import {odds} from '../combat.js';
import {earned} from '../career.js';
import * as R from '../rules.js';
import {icon,scrap} from '../icons.js';
import {vessel} from '../vessels.js';
import css from './style.js';

// What the three prototypes of a strategic layer share. Each has rules that run
// without a page (tools/strat.mjs plays them) and a map that is drawn as HTML.
export const rand=l=>l[Math.floor(Math.random()*l.length)];
export const shuffled=l=>l.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
if(globalThis.document){const s=document.createElement('style');s.textContent=css;document.head.append(s);}

// A prototype begins in the middle of things, with a small fleet that is ready.
export function start(more=[]){
  const g=R.fresh();g.battle=g.best=4;g.xp=earned(4);g.scrap=40;g.cards=[];
  const put=(kind,row,i,...mods)=>{const c=R.give(g,kind);if(row){R.place(g,c.id,row,i);for(const m of mods)R.fit(g,R.give(g,m).id,g[row][i]);}};
  put('cruiser','front',1,'armour','rail');put('cruiser','front',2,'shield');put('destroyer','back',1,'torpedo');put('destroyer','back',0);put('fighters','wings',0);
  for(const k of ['ion','loader',...more])R.give(g,k);
  g.seen={install:true,hold:true,upgrade:true,repair:true};
  return g;
}
// The step an enemy is taken from. Only a boss may stand on the step of a boss.
const step=(n,kind)=>kind==='boss'?n:n%7===6?n+1:n;
const whole=f=>{const w=u=>u&&{...u,hurt:0};return {...f,front:f.front.map(w),back:f.back.map(w),wings:f.wings.map(w)};};
// Somebody to fight, written down so that it stays the same until it is fought.
// It is made stronger when the fleet would win more than cap, and weaker when it
// would win less than floor.
export function foe(g,n,kind='fight',{cap=.88,floor=.3,...rest}={}){
  n=step(n,kind);
  const f={n,kind,of:kind==='boss'?0:Math.floor(Math.random()*(kind==='elite'?2:4)),...rest};
  // Or as strong as it is told to be, whoever it meets.
  if(rest.power){delete f.power;const usual=enemyFleet(n,undefined,f).flag.level;return {...f,level:Math.max(.05,Math.round(100*(1+((1+.3*(usual-1))*rest.power/strengthAt(n)-1)/.3))/100)};}
  const mine=whole(R.fleet(g));
  const at=level=>odds(mine,R.met({...f,level}),24);
  let level=enemyFleet(n,undefined,f).flag.level;
  const p=at(level);
  // Late fleets are many ships, too much for a small one however weak they are.
  if(p<floor&&kind!=='boss'&&n>3&&at(level*.12)<floor)return foe(g,n===7?5:n-1,kind,{cap,floor,...rest});
  if(p>cap||p<floor){
    const want=p>cap?cap:floor;let a=p>cap?level:level*.12,b=p>cap?level*8:level;
    for(let i=0;i<6;i++){const m=Math.sqrt(a*b);if(at(m)>want)a=m;else b=m;}
    level=Math.sqrt(a*b);
  }
  return {...f,level:Math.round(level*100)/100};
}
export const weaken=(f,k)=>{f.level=Math.max(.05,Math.round(f.level*k*100)/100);};
export const theirs=f=>R.met(f).name;
// A card found on the way: what a battle at this step would offer, one of it.
export function find(g,rare=0){
  const kinds=Object.keys(cards).filter(k=>k!=='flagship'&&(rare?cards[k].type==='module'&&cards[k].rarity>=rare:cards[k].rarity<3));
  const c=R.give(g,rand(kinds),R.cardLevel(g.battle)+(rare?1:0));return c;
}

// ---- pictures -------------------------------------------------------------
export const ships=g=>R.all(g).map(s=>R.card(g,s.id)).filter(c=>cards[c.kind].type==='ship');
export const gainLine=t=>`<p class="plus">${icon('up')}<span>${t}</span></p>`,lossLine=t=>`<p class="minus">${icon('down')}<span>${t}</span></p>`,flat=t=>`<p>${icon('more')}<span>${t}</span></p>`;
export const pays=n=>`${scrap}${n}`;
export const chanceMark='<em class="chance">…</em>';
// Less than nothing is the command there is too much of.
export function mood(el,p){if(!el)return;if(p<0){el.textContent=`${-p} command too much`;el.dataset.mood='low';return;}el.textContent=`Win chance ${Math.round(100*p)}%`;el.dataset.mood=p<.4?'low':p<.65?'mid':'high';}
export const face=f=>{const e=R.met(f);return vessel('flagship',{side:1,family:e.family,light:e.light});};
// Damaged ships, wherever they stand, and the button that mends them from the map.
export const hurt=g=>[...R.all(g),...R.posted(g)].map(s=>R.card(g,s.id)).filter(c=>c.hurt).sort((a,b)=>b.hurt*cards[b.kind].cost-a.hurt*cards[a.kind].cost);
export const stateOf=g=>{const bad=hurt(g),n=bad.reduce((n,c)=>n+c.fix,0);return bad.length?`<button class="mendnow">${icon('wrench')}Repair ${bad.length} ${bad.length===1?'ship':'ships'} ${scrap}${n}</button>`:R.over(g)?`${R.over(g)} command too much`:`${ships(g).length} ships, none hurt`;};
export function mending(el,g,ui,then){
  const b=el.querySelector('.mendnow');if(!b)return;
  b.onclick=()=>{const l=hurt(g),fixed=l.filter(c=>R.repair(g,c)).length;
    if(!fixed)return ui.toast('Not enough scrap. Rest or win some.');
    if(fixed<l.length)ui.toast(`Repaired ${fixed}. Not enough scrap for the rest.`);ui.sound('power');ui.save();then();};
}
// How many cards in the hand could be put to use.
export const waiting=g=>R.hand(g).filter(c=>cards[c.kind].type==='module'?[g.flag,...R.all(g)].some(s=>R.free(g,s)>0):R.affordable(g,c.kind)&&R.firstSeat(g,c.kind)).length;
export const fleetButton=(g,text='My fleet')=>{const n=waiting(g);return `<button class="fleet">${text}${n?`<u aria-label="${n} cards to place">${n}</u>`:''}</button>`;};
// The frame around a map: what counts at the top, the map, and what a tap would
// lead to at the bottom.
export function frame(el,{title,line,map,news='',panel,go,off=false,second='',cls=''}){
  el.innerHTML=`<header class="plan"><div><h2>${title}</h2><p>${line}</p></div><button class="menu x2 round" aria-label="My fleet and the menu">${icon('close')}</button></header>
    <div class="field ${cls}">${map}</div>
    <footer><div class="choice" aria-live="polite">${panel}${news?`<div class="news" role="status">${news}</div>`:''}</div><div class="both">${second}<button class="next" ${off?'disabled':''}>${go}</button></div></footer>`;
}
export const told=list=>list.map(([kind,text])=>`<span class="${kind}">${text}</span>`).join('');
// The end of a campaign, either way. The cards go on to the next one.
export function ended(el,ui,{won,title,text,next}){
  el.innerHTML=`<div class="over ${won?'won':'lost'}"><h1>${title}</h1><p>${text}</p><button class="next">Play again with this fleet</button><button class="fresh">Start from the beginning</button></div>`;
  el.querySelector('.next').onclick=()=>ui.again(next(true));el.querySelector('.fresh').onclick=()=>ui.again(next(false));
}
// The same fleet, somewhere else.
export function carried(g,begin){
  const n=begin(),keep=['battle','best','xp','records','scrap','uid','cards','seen','sound','music','flag','front','back','wings','tour'];
  for(const k of keep)n[k]=g[k];
  // The command that was paid for, on top of what the new campaign gives.
  if(g.bought){n.bought=g.bought;n.extra=(n.extra??0)+g.bought;}
  R.repairWhole(n);return n;
}
