import {cards,damaged,wrecked,dearer} from './cards.js';
import * as R from './rules.js';

// The places without a battle: a shipyard, a trader and what happens out there.
// The map (realm.js) says when the fleet arrives at one. No pictures here.
//   yard   repairs the whole fleet, or makes one card better
//   trade  buys and sells cards
//   event  a gamble
const rand=l=>l[Math.floor(Math.random()*l.length)];
const shuffled=l=>l.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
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
  const s=g.map.stop,{kind}=s,n=g.battle;
  if(s.stock||s.event!==undefined)return s;
  if(kind==='trade')s.stock=[...roll(kinds('ship'),2),...roll(kinds('module').filter(k=>R.useful(g,k)),3)].map(kind=>({kind,level:levelAt(n)}));
  if(kind==='event'){
    const had=g.seen.events??=[],left=events.map((_,i)=>i).filter(i=>!had.includes(i)&&(events[i].when?.(g)??true));
    if(!left.length){had.length=0;left.push(0);}
    s.event=rand(left);had.push(s.event);
  }
  return s;
}
export function buy(g,i){
  const s=g.map.stop,x=s.stock[i],p=x&&!x.sold&&cost(x.kind,x.level);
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
const find=(g,type,up=0,rare=0)=>R.give(g,rand(kinds(type).filter(k=>cards[k].rarity>=rare&&R.useful(g,k))),levelAt(g.battle)+up);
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
  const s=g.map.stop,o=events[s.event].options[i];
  if(s.done||o.can&&!o.can(g))return s.done??null;
  const won=!o.odds||rng()<o.odds,out=(won?o.win:o.lose)(g);
  if(out.scrap)g.scrap=Math.max(0,g.scrap+out.scrap);
  if(out.xp)g.xp+=out.xp;
  return s.done={won,sure:!o.odds,say:out.say,scrap:out.scrap,xp:out.xp,card:out.card?{id:out.card.id,kind:out.card.kind,level:out.card.level}:null};
}
