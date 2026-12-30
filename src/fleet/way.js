import {cards,dearer} from './cards.js';
import * as R from './rules.js';
import {found} from './finds.js';
import {luck,mixed} from './daily.js';

// The places without a battle: a shipyard, a trader and what happens out there.
// The map (realm.js) says when the fleet arrives at one. No pictures here.
//   yard   makes one card better, or lets a ship leave the deck for nothing
//   dock   mends every ship for nothing, or pays for the place in the queue
//   trade  buys and sells cards
//   wreck  three rooms, each with more to find and more to lose
//   event  a gamble, or a trade where the fleet pays with its hull
// What this place holds, and what comes of it, is its own in a daily run: this
// system, the time it is called at, and the room of a wreck.
const lot=(g,what)=>{const m=g.map,s=m?.stop??{};return luck(g,what,m?.i,s.cell,m?.cells[s.cell]?.again??0,s.room??0);};
const rand=(g,l)=>l[Math.floor(lot(g,'which')()*l.length)];
// What a new card costs, and what one brings here. The shipbreaker pays less.
const levelAt=n=>R.cardLevel(n);
export const cost=(kind,level)=>Math.round(dearer([0,18,28,40][cards[kind].rarity],1.45,level));
// He takes module cards, but not the one a blueprint began with (rules.js). Nobody buys a ship: whoever wants one gone pays for it.
export const offer=c=>Math.round(cost(c.kind,c.level)*.5);
// What a ship costs with what is on board.
// off: what the stars of the tech tree take off, written down when the stock is laid out.
export const priced=x=>Math.round((cost(x.kind,x.level)+(x.mods??[]).reduce((n,k)=>n+Math.round(cost(k,x.level)*.6),0))*(1-(x.off??0)));
const known=g=>g.cards.filter(c=>!c.lent&&!c.down);
export const better=g=>known(g).filter(c=>R.price(g,c)<Infinity);
// What can go up two steps. That leaves out the battle brain, which the fleet
// may need to keep within its command.
const ships=g=>better(g).filter(c=>c.modules);
const twice=g=>better(g).filter(c=>R.price(g,{...c,level:c.level+1})<Infinity);
const roll=(list,n,rng)=>mixed(list,rng).slice(0,n);
const kinds=(type,g)=>Object.keys(cards).filter(k=>k!=='flagship'&&found(g.records,k)&&(type==='module'?cards[k].type==='module':cards[k].type!=='module'));
// What the place holds. It is settled when the fleet arrives and stays that way.
export function arrive(g){
  const s=g.map.stop,{kind}=s,n=g.battle;
  if(s.stock||s.event!==undefined||s.room!==undefined)return s;
  if(kind==='wreck'){s.room=0;s.found=[];}
  if(kind==='trade')s.stock=[...roll(kinds('ship',g).filter(k=>k!=='carrier'||R.useful(g,k)),2,lot(g,'ships')).map(kind=>R.offer(g,kind,n,levelAt(n),lot(g,'aboard '+kind),.3)),...roll(kinds('module',g).filter(k=>R.useful(g,k)),3,lot(g,'modules')).map(kind=>({kind,level:levelAt(n)}))];
  if(s.stock&&R.lab(g).trade)for(const x of s.stock)x.off=R.lab(g).trade;
  if(kind==='event'){
    const had=g.seen.events??=[],left=events.map((_,i)=>i).filter(i=>!had.includes(i)&&(events[i].when?.(g)??true));
    if(!left.length){had.length=0;left.push(0);}
    s.event=rand(g,left);had.push(s.event);
  }
  return s;
}
export function buy(g,i){
  const s=g.map.stop,x=s.stock[i],p=x&&!x.sold&&priced(x);
  if(!p||g.scrap<p)return null;
  g.scrap-=p;x.sold=true;return R.give(g,x.kind,x.level,x.mods);
}
export const wanted=g=>R.loose(g).filter(c=>!c.made);
export function sell(g,c){if(c.made)return;g.scrap+=offer(c);R.discard(g,c);}
// A ship that is lost out there leaves its modules, as in a battle. It is never
// the best one, and never so many that a hand could not be filled.
const lose=g=>{
  if(R.deck(g).length<=R.handSize(g))return null; // a hand of its own is never taken
  const list=R.deck(g).filter(c=>c.id!==g.pin).sort((a,b)=>b.level*cards[b.kind].cost-a.level*cards[a.kind].cost).slice(1),c=list.length?rand(g,list):null;
  if(c){R.scrapped(g,c);R.fill(g);}
  return c;
};
const name=c=>cards[c.kind].name.toLowerCase();
const lostText=c=>c?`You lost a ${name(c)}.${c.modules.length?' Its modules are back in your pile.':''}`:'Nothing worse than scratches.';
const hull=n=>`−${Math.round(100*n)}% hull`;
// No ship ever goes below a quarter of its hull, so a flagship that is there
// already would pay nothing. It has to have what the deal costs.
const bears=(g,n)=>(g.flag.hurt??0)+n<=R.worst+.001,tired='Your flagship is too damaged for this. Repair it first';
const rest=(g,n)=>{for(const c of R.hurts(g))R.batter(g,-n,[c]);};
const find=(g,type,up=0,rare=0)=>R.give(g,rand(g,kinds(type,g).filter(k=>cards[k].rarity>=rare&&R.useful(g,k))),levelAt(g.battle)+up);
const pay=g=>R.spoils(g.battle,true);
// ---- the repair dock ------------------------------------------------------
export const queuePay=g=>Math.round(pay(g)*.6);
export function dock(g,mend){if(mend)R.mendAll(g);else g.scrap+=queuePay(g);}
// ---- the wreck ------------------------------------------------------------
// Room by room. What was found is kept, whatever the next one holds. The odds and
// the prize are said before the door is opened. A trap costs every ship hull and
// ends the search.
export const trapped=.2;
export const rooms=[
  {name:'The cargo bay',good:g=>`${Math.round(pay(g)*.7)} scrap`,odds:.9,find:g=>({scrap:Math.round(pay(g)*.7)})},
  {name:'The armoury',good:()=>'a module',odds:.75,find:g=>({card:find(g,'module')})},
  {name:'The reactor deck',good:()=>'a rare module',odds:.55,find:g=>({card:find(g,'module',1,3)})}
];
export function search(g,rng=lot(g,'odds')){
  const s=g.map.stop,r=rooms[s.room];if(!r||s.trap)return null;
  if(rng()>=r.odds){R.batter(g,trapped);s.trap=true;return {won:false};}
  const {scrap=0,card}=r.find(g);g.scrap+=scrap;s.room++;
  const got={scrap,card:card?{id:card.id,kind:card.kind,level:card.level}:null};s.found.push(got);return {won:true,...got};
}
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
    {label:'Let her work',odds:.7,good:'one of your cards, two levels up',bad:'one of your cards is lost',win:g=>{const c=rand(g,twice(g));c.level+=2;return {card:c,say:'She hums as she works.'};},
      lose:g=>{const c=rand(g,twice(g));R.scrapped(g,c);R.fill(g);return {say:`Your ${name(c)} is now many small things.`};}},
    {label:'One careful level',sure:g=>`${Math.round(pay(g)*.4)} scrap, one of your cards a level up`,can:g=>g.scrap>=Math.round(pay(g)*.4),win:g=>{const c=rand(g,better(g));c.level++;return {scrap:-Math.round(pay(g)*.4),card:c,say:'She looks a little disappointed.'};}}]},
  {title:'Distress call',text:'A medic ship under fire. Or somebody who sounds like one.',options:[
    {label:'Answer it',odds:.6,good:'a repair ship joins your deck',bad:'a trap: they take scrap',win:g=>({card:R.give(g,'medic',levelAt(g.battle)),say:'“We owe you one.”'}),lose:g=>({scrap:-Math.min(g.scrap,Math.round(pay(g)*.8)),say:'Pirates. You pay to get away.'})},
    {label:'Record and report',sure:()=>'+40 to your rank',win:()=>({xp:40,say:'Command thanks you for the report.'})}]},
  {title:'Quiet nebula',text:'Nobody finds a fleet in here. The crews have a night to themselves.',options:[
    {label:'Work on the ships',sure:g=>ships(g).length?'a ship of your deck, one level up':'You have no ship of your own to work on',can:g=>ships(g).length>0,win:g=>{const c=rand(g,ships(g));c.level++;return {card:c,say:'By morning she is better than new.'};}},
    {label:'Drill the crews',sure:()=>'+60 to your rank',win:()=>({xp:60,say:'They are tired, and better.'})}]},
  {title:'Sealed vault',text:'Old, heavy and locked. The charge needed might crack more than the door.',options:[
    {label:'Blow it open',odds:.5,good:'a rare module',bad:'you lose a ship',win:g=>({card:find(g,'module',0,3),say:'Untouched for a hundred years.'}),lose:g=>{const c=lose(g);return {say:'Empty, and loud. '+lostText(c)};}},
    {label:'Sell the find',sure:g=>`+${Math.round(pay(g)*.6)} scrap`,win:g=>({scrap:Math.round(pay(g)*.6),say:'Somebody else’s problem now.'})}]},
  {title:'Deserters',text:'A lone crew wants to change sides. They bring their ship, if you pay their debts.',when:g=>g.scrap>=15,options:[
    {label:'Pay',sure:g=>`${Math.min(g.scrap,Math.round(pay(g)*.6))} scrap for a ship`,win:g=>({scrap:-Math.min(g.scrap,Math.round(pay(g)*.6)),card:find(g,'ship',1),say:'They fight like people with nothing to lose.'})},
    {label:'Take the ship',odds:.45,good:'a ship for nothing',bad:'you lose a ship',win:g=>({card:find(g,'ship',1),say:'They saw your guns and agreed.'}),lose:g=>{const c=lose(g);return {say:'They shoot first and run. '+lostText(c)};}}]},
  // Here the fleet pays with its hull, and nothing is left to chance.
  {title:'Pirate bargain',text:'“Our crate, your convoy. Bring it through the picket line and keep what is inside.”',options:[
    {label:'Run the line',sure:g=>bears(g,.2)?`+1 rare module, but ${hull(.2)} on all ships`:tired,can:g=>bears(g,.2),win:g=>{R.batter(g,.2);return {card:find(g,'module',0,3),say:'Every ship took a few hits. The crate did not.'};}},
    {label:'Sell the route',sure:g=>`+${Math.round(pay(g)*.5)} scrap`,win:g=>({scrap:Math.round(pay(g)*.5),say:'The patrol pays well for a name and a place.'})}]},
  {title:'Solar storm',text:'A dead convoy drifts inside the storm. Its holds are full, and so is the sky.',options:[
    {label:'Fly in',sure:g=>bears(g,.15)?`+${Math.round(pay(g)*1.5)} scrap, but ${hull(.15)} on all ships`:tired,can:g=>bears(g,.15),win:g=>{R.batter(g,.15);return {scrap:Math.round(pay(g)*1.5),say:'Paint is gone, plates are bent, and the holds are full.'};}},
    {label:'Wait behind a moon',sure:()=>'All ships mend 20% of their hull',win:g=>{rest(g,.2);return {say:'Two quiet days, and every welder is busy.'};}}]},
  {title:'Test pilots',text:'“We want your best ship and no questions. It comes back faster, or at least louder.”',when:g=>twice(g).some(c=>cards[c.kind].type==='ship'),options:[
    {label:'Hand over a ship',sure:()=>'One ship two levels up, but it comes back with half its hull',win:g=>{const c=rand(g,twice(g).filter(c=>cards[c.kind].type==='ship'));c.level+=2;delete c.hurt;R.batter(g,.5,[c]);return {card:c,say:'It works. It also smokes.'};}},
    {label:'Buy their notes',sure:()=>'+60 to your rank',win:()=>({xp:60,say:'Most of it is about what not to do.'})}]},
  {title:'Floating workshop',text:'An old barge full of tools. She takes parts, not money.',when:g=>R.loose(g).length>0&&R.hurts(g).length>0,options:[
    {label:'Trade a module card',sure:()=>'Every ship is mended, for your cheapest module card',can:g=>R.loose(g).length>0,win:g=>{const c=R.loose(g).sort((a,b)=>cost(a.kind,a.level)-cost(b.kind,b.level))[0];R.discard(g,c);R.mendAll(g);R.settled(g);return {say:`Your ${name(c)} is on her wall now, and not a plate is bent.`};}},
    {label:'Fly on',sure:g=>`+${Math.round(pay(g)*.2)} scrap`,win:g=>({scrap:Math.round(pay(g)*.2),say:'She waves with a wrench.'})}]},
  {title:'Last stand',text:'A small station holds out against raiders. They ask for one day of your guns.',options:[
    {label:'Stand with them',sure:g=>bears(g,.25)?`A ship joins you, but ${hull(.25)} on your flagship`:tired,can:g=>bears(g,.25),win:g=>{R.batter(g,.25,[g.flag]);return {card:find(g,'ship',1),say:'They fly your colours now.'};}},
    {label:'Take the families out',sure:()=>'+40 to your rank',win:()=>({xp:40,say:'The station is gone in the morning. They are not.'})}]}
];
export function choose(g,i,rng=lot(g,'odds')){
  const s=g.map.stop,o=events[s.event].options[i];
  if(s.done||o.can&&!o.can(g))return s.done??null;
  const won=!o.odds||rng()<o.odds,out=(won?o.win:o.lose)(g);
  if(out.scrap)g.scrap=Math.max(0,g.scrap+out.scrap);
  if(out.xp)g.xp+=out.xp;
  return s.done={won,sure:!o.odds,say:out.say,scrap:out.scrap,xp:out.xp,card:out.card?{id:out.card.id,kind:out.card.kind,level:out.card.level,...(out.card.hurt?{hurt:out.card.hurt}:{})}:null};
}
