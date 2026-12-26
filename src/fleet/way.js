import {cards,dearer} from './cards.js';
import * as R from './rules.js';

// The places without a battle: a shipyard, a trader and what happens out there.
// The map (realm.js) says when the fleet arrives at one. No pictures here.
//   yard   makes one card better, or lets a ship leave the deck for nothing
//   trade  buys and sells cards
//   event  a gamble
const rand=l=>l[Math.floor(Math.random()*l.length)];
const shuffled=l=>l.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
// What a new card costs, and what one brings here. The shipbreaker pays less.
const levelAt=n=>R.cardLevel(n);
export const cost=(kind,level)=>Math.round(dearer([0,18,28,40][cards[kind].rarity],1.45,level));
// He takes loose modules. Nobody buys a ship: whoever wants one gone pays for it.
export const offer=c=>Math.round(cost(c.kind,c.level)*.5);
// What a ship costs with what is on board.
export const priced=x=>cost(x.kind,x.level)+(x.mods??[]).reduce((n,k)=>n+Math.round(cost(k,x.level)*.6),0);
const known=g=>g.cards.filter(c=>!c.lent&&!c.down);
export const better=g=>known(g).filter(c=>R.price(g,c)<Infinity);
// What can go up two steps. That leaves out the battle brain, which the fleet
// may need to keep within its command.
const ships=g=>better(g).filter(c=>c.modules);
const twice=g=>better(g).filter(c=>R.price(g,{...c,level:c.level+1})<Infinity);
const roll=(list,n)=>shuffled(list).slice(0,n);
const kinds=type=>Object.keys(cards).filter(k=>k!=='flagship'&&(type==='module'?cards[k].type==='module':cards[k].type!=='module'));
// What the place holds. It is settled when the fleet arrives and stays that way.
export function arrive(g){
  const s=g.map.stop,{kind}=s,n=g.battle;
  if(s.stock||s.event!==undefined)return s;
  if(kind==='trade')s.stock=[...roll(kinds('ship'),2).map(kind=>R.offer(g,kind,n,levelAt(n),undefined,.3)),...roll(kinds('module').filter(k=>R.useful(g,k)),3).map(kind=>({kind,level:levelAt(n)}))];
  if(kind==='event'){
    const had=g.seen.events??=[],left=events.map((_,i)=>i).filter(i=>!had.includes(i)&&(events[i].when?.(g)??true));
    if(!left.length){had.length=0;left.push(0);}
    s.event=rand(left);had.push(s.event);
  }
  return s;
}
export function buy(g,i){
  const s=g.map.stop,x=s.stock[i],p=x&&!x.sold&&priced(x);
  if(!p||g.scrap<p)return null;
  g.scrap-=p;x.sold=true;return R.give(g,x.kind,x.level,x.mods);
}
export function sell(g,c){g.scrap+=offer(c);g.cards.splice(g.cards.indexOf(c),1);R.settled(g);}
// A ship that is lost out there leaves its modules, as in a battle. It is never
// the best one, and never so many that a hand could not be filled.
const lose=g=>{
  if(R.deck(g).length<=R.handSize(g))return null; // a hand of its own is never taken
  const list=R.deck(g).filter(c=>c.id!==g.pin).sort((a,b)=>b.level*cards[b.kind].cost-a.level*cards[a.kind].cost).slice(1),c=list.length?rand(list):null;
  if(c){R.scrapped(g,c);R.fill(g);}
  return c;
};
const name=c=>cards[c.kind].name.toLowerCase();
const lostText=c=>c?`You lost a ${name(c)}.${c.modules.length?' Its modules drifted free.':''}`:'Nothing worse than scratches.';
const find=(g,type,up=0,rare=0)=>R.give(g,rand(kinds(type).filter(k=>cards[k].rarity>=rare&&R.useful(g,k))),levelAt(g.battle)+up);
const pay=g=>R.spoils(g.battle,true);
// A gamble says its odds. Each choice has what it may bring (good) and what it
// may cost (bad), and says what came of it.
export const events=[
  {title:'A drifting wreck',text:'A dead cruiser turns slowly in the dark. Something on board still blinks.',options:[
    {label:'Board it',odds:.7,good:'a strong module',bad:'you lose a ship',win:g=>({card:find(g,'module',1),say:'The blinking was worth it.'}),lose:g=>{const c=lose(g);return {say:'The reactor blew. '+lostText(c)};}},
    {label:'Strip the hull',sure:g=>`+${Math.round(pay(g)*.7)} scrap`,win:g=>({scrap:Math.round(pay(g)*.7),say:'Plates and wires. It all counts.'})}]},
  {title:'Minefield',text:'The short way goes straight through. A freighter is stuck in the middle.',options:[
    {label:'Go in after it',odds:.6,good:'a ship and scrap',bad:'you lose a ship',win:g=>({card:find(g,'ship'),scrap:Math.round(pay(g)*.5),say:'The crew joins you.'}),lose:g=>{const c=lose(g);return {say:'One mine was enough. '+lostText(c)};}},
    {label:'Go around',sure:g=>`+${Math.round(pay(g)*.4)} scrap on the way`,win:g=>({scrap:Math.round(pay(g)*.4),say:'Slow, but in one piece.'})}]},
  {title:'The gambler',text:'“Double or nothing, Admiral. Half of what is in your hold.”',when:g=>g.scrap>=20,options:[
    {label:'Play',odds:.55,good:'win as much again',bad:'lose half your scrap',win:g=>({scrap:Math.floor(g.scrap/2),say:'He pays without a smile.'}),lose:g=>({scrap:-Math.floor(g.scrap/2),say:'The house always knows.'})},
    {label:'Walk away',sure:g=>`+${Math.round(pay(g)*.2)} scrap`,win:g=>({scrap:Math.round(pay(g)*.2),say:'You find a few coins by the door.'})}]},
  {title:'Mad engineer',text:'“Give me one hour with one of your cards. It might even survive.”',when:g=>twice(g).length>2,options:[
    {label:'Let her work',odds:.7,good:'one of your cards, two levels up',bad:'one of your cards is lost',win:g=>{const c=rand(twice(g));c.level+=2;return {card:c,say:'She hums as she works.'};},
      lose:g=>{const c=rand(twice(g));R.scrapped(g,c);R.fill(g);return {say:`Your ${name(c)} is now many small things.`};}},
    {label:'One careful level',sure:g=>`${Math.round(pay(g)*.4)} scrap, one of your cards a level up`,can:g=>g.scrap>=Math.round(pay(g)*.4),win:g=>{const c=rand(better(g));c.level++;return {scrap:-Math.round(pay(g)*.4),card:c,say:'She looks a little disappointed.'};}}]},
  {title:'Distress call',text:'A medic ship under fire. Or somebody who sounds like one.',options:[
    {label:'Answer it',odds:.6,good:'a repair ship joins your deck',bad:'a trap: they take scrap',win:g=>({card:R.give(g,'medic',levelAt(g.battle)),say:'“We owe you one.”'}),lose:g=>({scrap:-Math.min(g.scrap,Math.round(pay(g)*.8)),say:'Pirates. You pay to get away.'})},
    {label:'Record and report',sure:()=>'+40 to your rank',win:()=>({xp:40,say:'Command thanks you for the report.'})}]},
  {title:'Quiet nebula',text:'Nobody finds a fleet in here. The crews have a night to themselves.',options:[
    {label:'Work on the ships',sure:g=>ships(g).length?'a ship of your deck, one level up':'You have no ship of your own to work on',can:g=>ships(g).length>0,win:g=>{const c=rand(ships(g));c.level++;return {card:c,say:'By morning she is better than new.'};}},
    {label:'Drill the crews',sure:()=>'+60 to your rank',win:()=>({xp:60,say:'They are tired, and better.'})}]},
  {title:'Sealed vault',text:'Old, heavy and locked. The charge needed might crack more than the door.',options:[
    {label:'Blow it open',odds:.5,good:'a rare module',bad:'you lose a ship',win:g=>({card:find(g,'module',0,3),say:'Untouched for a hundred years.'}),lose:g=>{const c=lose(g);return {say:'Empty, and loud. '+lostText(c)};}},
    {label:'Sell the find',sure:g=>`+${Math.round(pay(g)*.6)} scrap`,win:g=>({scrap:Math.round(pay(g)*.6),say:'Somebody else’s problem now.'})}]},
  {title:'Deserters',text:'A lone crew wants to change sides. They bring their ship, if you pay their debts.',when:g=>g.scrap>=15,options:[
    {label:'Pay',sure:g=>`${Math.min(g.scrap,Math.round(pay(g)*.6))} scrap for a ship`,win:g=>({scrap:-Math.min(g.scrap,Math.round(pay(g)*.6)),card:find(g,'ship',1),say:'They fight like people with nothing to lose.'})},
    {label:'Take the ship',odds:.45,good:'a ship for nothing',bad:'you lose a ship',win:g=>({card:find(g,'ship',1),say:'They saw your guns and agreed.'}),lose:g=>{const c=lose(g);return {say:'They shoot first and run. '+lostText(c)};}}]}
];
export function choose(g,i,rng=Math.random){
  const s=g.map.stop,o=events[s.event].options[i];
  if(s.done||o.can&&!o.can(g))return s.done??null;
  const won=!o.odds||rng()<o.odds,out=(won?o.win:o.lose)(g);
  if(out.scrap)g.scrap=Math.max(0,g.scrap+out.scrap);
  if(out.xp)g.xp+=out.xp;
  return s.done={won,sure:!o.odds,say:out.say,scrap:out.scrap,xp:out.xp,card:out.card?{id:out.card.id,kind:out.card.kind,level:out.card.level}:null};
}
