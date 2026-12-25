import {cards,damaged,wrecked,dearer} from './cards.js';
import {legs,sectorOf} from './career.js';
import * as R from './rules.js';

// The way through a sector: seven rows of places, three at most in a row, and
// from each of them two or three to go on to. What waits there is plain to see,
// so that the way can be chosen after what the fleet can take. No pictures.
//   fight  a battle, for scrap, a ship and a module
//   elite  a harder one, for better cards and more scrap
//   yard   repairs the whole fleet, or makes one card better
//   trade  buys and sells cards
//   event  a gamble
//   boss   the end of the sector
const wide=3,rand=l=>l[Math.floor(Math.random()*l.length)];
const shuffled=l=>l.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
// Two battles in every row and one place without. Nobody gets away with only
// such places: behind each of them a battle waits.
const rows=[null,['fight','fight',['event','trade']],['fight','elite',['yard','trade','event']],['fight',['fight','elite'],['yard','event']],['fight','elite',['trade','event']],['fight',['fight','elite'],['yard','yard','trade']]];
export function makeWay(i){
  const fights=shuffled([1,2,3]),elites=shuffled([0,1]),out=[],links=[];
  const next=l=>{l.push(l.shift());return l.at(-1);};
  const place=k=>{const kind=[k].flat().length>1?rand(k):k;return kind==='fight'?{kind,of:next(fights)}:kind==='elite'?{kind,of:next(elites)}:{kind};};
  for(let r=0;r<legs;r++)out.push(r===0?[null,{kind:'fight',of:0},null]:r===legs-1?[null,{kind:'boss',of:0},null]:shuffled(rows[r]).map(place));
  for(let r=0;r<legs-1;r++)links.push(out[r].map((p,c)=>!p?[]:[0,1,2].filter(k=>out[r+1][k]&&(!r||isFight(p)?r===legs-2||!r||Math.abs(k-c)<2:isFight(out[r+1][k])))));
  // A battle in the middle does not always lead everywhere.
  for(let r=1;r<legs-2;r++){
    const l=links[r][1],k=rand([0,2]);
    if(l.length>2&&Math.random()<.6&&links[r].some((x,c)=>c!==1&&x.includes(k)))l.splice(l.indexOf(k),1);
  }
  return {i,rows:out,links,taken:[],at:null,go:false};
}
export function way(g){
  if(g.strat)return g.way??={};
  const i=sectorOf(g.battle);
  if(g.way?.i!==i||g.way.taken.length!==g.battle%legs)g.way=Object.assign(makeWay(i),{taken:Array(g.battle%legs).fill(1)});
  return g.way;
}
// Where one can go from here, as columns, and where the fleet is heading.
export function open(g){
  if(g.strat)return [];
  const w=way(g),r=g.battle%legs;
  return r?w.links[r-1][w.taken[r-1]]??[0,1,2].filter(c=>w.rows[r][c]):[0,1,2].filter(c=>w.rows[0][c]);
}
export const placeAt=(g,c)=>way(g).rows[g.battle%legs][c];
// at is the place in mind, go says that it was chosen. A single way chooses
// itself.
export function heading(g){
  const l=open(g),w=g.way;
  if(!l.includes(w.at)){w.at=l.length===1?l[0]:null;w.go=l.length===1;}
  return w.at;
}
export const undecided=g=>g.strat?!g.strat.go:heading(g)===null||!g.way.go;
export const isFight=p=>p.kind==='fight'||p.kind==='elite'||p.kind==='boss';
export const node=g=>{if(g.strat)return g.strat.foe;const c=heading(g);return c===null?null:placeAt(g,c);};
export function head(g,c,go=true){const w=way(g);w.at=c;w.go=go;}
// One step on, over the place the fleet was heading for.
export function onward(g){
  if(g.strat){g.best=Math.max(g.best,++g.battle);g.tries=0;return;}
  const w=way(g);w.taken.push(w.at??1);w.at=null;w.go=false;delete w.stop;g.battle++;g.best=Math.max(g.best,g.battle);g.tries=0;}

// ---- the places without a battle ------------------------------------------
// What a new card costs, and what one brings here. The shipbreaker pays less.
const levelAt=n=>R.cardLevel(n);
export const cost=(kind,level)=>Math.round(dearer([0,18,28,40][cards[kind].rarity],1.45,level));
export const offer=c=>Math.round(cost(c.kind,c.level)*.5*(1-(c.hurt??0)));
export const better=g=>g.cards.filter(c=>R.price(g,c)<Infinity);
// What can go up two steps. That leaves out the battle brain, which the fleet
// may need to keep within its command.
const twice=g=>better(g).filter(c=>R.price(g,{...c,level:c.level+1})<Infinity);
const roll=(list,n)=>shuffled(list).slice(0,n);
const kinds=type=>Object.keys(cards).filter(k=>k!=='flagship'&&(type==='module'?cards[k].type==='module':cards[k].type!=='module'));
// What the place holds. It is settled when the fleet arrives and stays that way.
export function arrive(g){
  const w=way(g),{kind}=node(g),n=g.battle;
  if(w.stop)return w.stop;
  const s=w.stop={kind};
  if(kind==='trade')s.stock=[...roll(kinds('ship'),2),...roll(kinds('module'),3)].map(kind=>({kind,level:levelAt(n)}));
  if(kind==='event'){
    const had=g.seen.events??=[],left=events.map((_,i)=>i).filter(i=>!had.includes(i)&&(events[i].when?.(g)??true));
    if(!left.length){had.length=0;left.push(0);}
    s.event=rand(left);had.push(s.event);
  }
  return s;
}
export function buy(g,i){
  const s=g.way.stop,x=s.stock[i],p=x&&!x.sold&&cost(x.kind,x.level);
  if(!p||g.scrap<p)return null;
  g.scrap-=p;x.sold=true;return R.give(g,x.kind,x.level);
}
export function sell(g,c){g.scrap+=offer(c);g.cards.splice(g.cards.indexOf(c),1);R.settled(g);}
export const repairAll=R.repairWhole;
// It strikes one of the best ships, also one that was hidden in the hand.
const hit=(g,much=damaged)=>{
  const worth=c=>cards[c.kind].cost*(1+c.level),fit=g.cards.filter(c=>cards[c.kind].type==='ship'&&!(c.hurt>=much)).sort((a,b)=>worth(b)-worth(a)).slice(0,3),c=fit.length?rand(fit):null;
  if(c){c.hurt=much;c.fix=Math.max(c.fix??0,Math.round(R.spoils(g.battle,true)*.2));}
  return c;
};
const name=c=>cards[c.kind].name.toLowerCase();
const hurtText=(c,much)=>c?`Your ${name(c)} came back ${much===wrecked?'a wreck':'damaged'}.`:'Nothing worse than scratches.';
const find=(g,type,up=0,rare=0)=>R.give(g,rand(kinds(type).filter(k=>cards[k].rarity>=rare)),levelAt(g.battle)+up);
const pay=g=>R.spoils(g.battle,true);
// A gamble says its odds. Each choice has what it may bring (good) and what it
// may cost (bad), and says what came of it.
export const events=[
  {title:'A drifting wreck',text:'A dead cruiser turns slowly in the dark. Something on board still blinks.',options:[
    {label:'Board it',odds:.65,good:'a strong module',bad:'a ship is damaged',win:g=>({card:find(g,'module',1),say:'The blinking was worth it.'}),lose:g=>{const c=hit(g);return {say:'The reactor blew. '+hurtText(c)};}},
    {label:'Strip the hull',sure:g=>`+${Math.round(pay(g)*.7)} scrap`,win:g=>({scrap:Math.round(pay(g)*.7),say:'Plates and wires. It all counts.'})}]},
  {title:'Minefield',text:'The short way goes straight through. A freighter is stuck in the middle.',options:[
    {label:'Go in after it',odds:.6,good:'a ship and scrap',bad:'a ship becomes a wreck',win:g=>({card:find(g,'ship'),scrap:Math.round(pay(g)*.5),say:'The crew joins you.'}),lose:g=>{const c=hit(g,wrecked);return {say:'One mine was enough. '+hurtText(c,wrecked)};}},
    {label:'Go around',sure:g=>`+${Math.round(pay(g)*.4)} scrap on the way`,win:g=>({scrap:Math.round(pay(g)*.4),say:'Slow, but in one piece.'})}]},
  {title:'The gambler',text:'“Double or nothing, Admiral. Half of what is in your hold.”',when:g=>g.scrap>=20,options:[
    {label:'Play',odds:.55,good:'win as much again',bad:'lose half your scrap',win:g=>({scrap:Math.floor(g.scrap/2),say:'He pays without a smile.'}),lose:g=>({scrap:-Math.floor(g.scrap/2),say:'The house always knows.'})},
    {label:'Walk away',sure:g=>`+${Math.round(pay(g)*.2)} scrap`,win:g=>({scrap:Math.round(pay(g)*.2),say:'You find a few coins by the door.'})}]},
  {title:'Mad engineer',text:'“Give me one hour with one of your cards. It might even survive.”',when:g=>twice(g).length>2,options:[
    {label:'Let her work',odds:.7,good:'one of your cards, two levels up',bad:'one of your cards is lost',win:g=>{const c=rand(twice(g));c.level+=2;return {card:c,say:'She hums as she works.'};},
      lose:g=>{const c=rand(twice(g));R.scrapped(g,c);return {say:`Your ${name(c)} is now many small things.`};}},
    {label:'One careful level',sure:g=>`${Math.round(pay(g)*.4)} scrap, one of your cards a level up`,can:g=>g.scrap>=Math.round(pay(g)*.4),win:g=>{const c=rand(better(g));c.level++;return {scrap:-Math.round(pay(g)*.4),card:c,say:'She looks a little disappointed.'};}}]},
  {title:'Distress call',text:'A medic ship under fire. Or somebody who sounds like one.',options:[
    {label:'Answer it',odds:.6,good:'a repair ship joins',bad:'a trap: up to two ships damaged',win:g=>({card:R.give(g,'medic',levelAt(g.battle)),say:'“We owe you one.”'}),lose:g=>{const l=[hit(g),hit(g)].filter(Boolean);return {say:`Pirates. ${l.length?`Damaged on the way out: ${l.map(name).join(' and ')}.`:'You fight your way out.'}`};}},
    {label:'Record and report',sure:()=>'+40 to your rank',win:()=>({xp:40,say:'Command thanks you for the report.'})}]},
  {title:'Quiet nebula',text:'Nobody finds a fleet in here. The crews ask for a night of work, or a night of sleep.',options:[
    {label:'Work on the hulls',sure:()=>'every ship repaired',win:g=>{repairAll(g);return {say:'By morning the hulls shine.'};}},
    {label:'Drill the crews',sure:()=>'+60 to your rank',win:()=>({xp:60,say:'They are tired, and better.'})}]},
  {title:'Sealed vault',text:'Old, heavy and locked. The charge needed might crack more than the door.',options:[
    {label:'Blow it open',odds:.5,good:'a rare module',bad:'a ship is damaged',win:g=>({card:find(g,'module',0,3),say:'Untouched for a hundred years.'}),lose:g=>{const c=hit(g);return {say:'Empty, and loud. '+hurtText(c)};}},
    {label:'Sell the find',sure:g=>`+${Math.round(pay(g)*.6)} scrap`,win:g=>({scrap:Math.round(pay(g)*.6),say:'Somebody else’s problem now.'})}]},
  {title:'Deserters',text:'A lone crew wants to change sides. They bring their ship, if you pay their debts.',when:g=>g.scrap>=15,options:[
    {label:'Pay',sure:g=>`${Math.min(g.scrap,Math.round(pay(g)*.6))} scrap for a ship`,win:g=>({scrap:-Math.min(g.scrap,Math.round(pay(g)*.6)),card:find(g,'ship',1),say:'They fight like people with nothing to lose.'})},
    {label:'Take the ship',odds:.45,good:'a ship for nothing',bad:'a ship is damaged',win:g=>({card:find(g,'ship',1),say:'They saw your guns and agreed.'}),lose:g=>{const c=hit(g);return {say:'They shoot first and run. '+hurtText(c)};}}]}
];
export function choose(g,i,rng=Math.random){
  const s=g.way.stop,o=events[s.event].options[i];
  if(s.done||o.can&&!o.can(g))return s.done??null;
  const won=!o.odds||rng()<o.odds,out=(won?o.win:o.lose)(g);
  if(out.scrap)g.scrap=Math.max(0,g.scrap+out.scrap);
  if(out.xp)g.xp+=out.xp;
  return s.done={won,sure:!o.odds,say:out.say,scrap:out.scrap,xp:out.xp,card:out.card?{id:out.card.id,kind:out.card.kind,level:out.card.level}:null};
}
