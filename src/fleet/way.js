import {cards,dearer} from './cards.js';
import * as R from './rules.js';
import * as M from './realm.js';
import {found} from './finds.js';
import {sector} from './career.js';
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
// By number: how the deck happens to lie is no matter of luck.
const known=g=>g.cards.filter(c=>!c.lent&&!c.down).sort((a,b)=>a.id-b.id);
export const better=g=>known(g).filter(c=>R.price(g,c)<Infinity);
// What can go up two steps. That leaves out the battle brain, which the fleet
// may need to keep within its command.
const ships=g=>better(g).filter(c=>c.modules);
const twice=g=>better(g).filter(c=>R.price(g,{...c,level:c.level+1})<Infinity);
const roll=(list,n,rng)=>mixed(list,rng).slice(0,n);
const kinds=(type,g)=>Object.keys(cards).filter(k=>k!=='flagship'&&found(g.records,k)&&(type==='module'?cards[k].type==='module':type==='hull'?cards[k].type==='ship':cards[k].type!=='module'));
// What a trader lays out for a fleet that comes at battle n. The map itself settles it, by
// the names of its systems, so that the prices can be told before anybody flies there.
function stock(g,i,n,again){
  const m=g.map,by=g.daily?g:{daily:m.cells.map(c=>c.name).join()},lot=what=>luck(by,what,m.i,i,again,0),level=levelAt(n),off=R.lab(g).trade;
  const list=[...roll(kinds('ship',g).filter(k=>k!=='carrier'||R.useful(g,k)),2,lot('ships')).map(kind=>R.offer(g,kind,n,level,lot('aboard '+kind),.3)),...roll(kinds('module',g).filter(k=>R.useful(g,k)),3,lot('modules')).map(kind=>({kind,level}))];
  if(off)for(const x of list)x.off=off;
  return list;
}
// The same goods as arrive() lays out, for a trader the next order leads to. Null when
// there is nothing to buy there.
export function goods(g,i){
  const c=g.map.cells[i];if(c.kind!=='trade'||c.gone)return null;
  return !c.used?stock(g,i,M.reached(g,c),c.again??0):M.trades(c)?stock(g,i,g.battle,(c.again??0)+1):null;
}
// What the place holds. It is settled when the fleet arrives and stays that way.
export function arrive(g){
  const s=g.map.stop,{kind}=s,n=g.battle;
  if(s.stock||s.event!==undefined||s.room!==undefined)return s;
  if(kind==='wreck'){s.room=0;s.found=[];}
  if(kind==='trade')s.stock=stock(g,s.cell,n,g.map.cells[s.cell]?.again??0);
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
// What an event can do to the war: only while the boss gathers its fleet can it be
// made to wait, and there is always a boss to wear down.
const gathers=g=>!!g.map?.chief?.rest,at=pic=>g=>g.map?.pic===pic,chief=g=>sector(g.map.i,g.map.pic).boss,worn='8%';
const wear=g=>{g.map.worn=(g.map.worn??0)+1;};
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
    {label:'Take the families out',sure:()=>'+40 to your rank',win:()=>({xp:40,say:'The station is gone in the morning. They are not.'})}]},
  // Here the war itself changes: when the boss sets out, and how strong it is.
  {title:'Listening post',text:'A relay of theirs, manned by two men and a card game. All its orders pass through here.',when:gathers,options:[
    {label:'Send false orders',sure:g=>`${chief(g)} sets out one turn later`,win:g=>{g.map.chief.rest++;return {say:'It turns back to look for a fleet that was never there.'};}},
    {label:'Copy its plans',sure:g=>`${chief(g)} is ${worn} weaker`,win:g=>{wear(g);return {say:'Now you know which plates are only paint.'};}}]},
  {title:'Refugees',text:'Forty small ships with no guns. They come from where you are going.',when:g=>!!g.map?.chief&&!g.map.aim,options:[
    {label:'Fill their holds',sure:g=>`${Math.round(pay(g)*.8)} scrap, and ${chief(g)} is ${worn} weaker`,can:g=>g.scrap>=Math.round(pay(g)*.8),win:g=>{wear(g);return {scrap:-Math.round(pay(g)*.8),say:'They tell you all they saw, down to the last gun.'};}},
    {label:'Show them the way home',sure:()=>'+50 to your rank',win:()=>({xp:50,say:'You see their lights for a long time.'})}]},
  {title:'Empty shipyard',text:'Everybody left in a hurry. One dock is still warm.',when:gathers,options:[
    {label:'Take a ship and go',sure:()=>'A ship joins your deck',win:g=>({card:find(g,'ship'),say:'The paint is still wet.'})},
    {label:'Blow up the fuel',sure:g=>`${chief(g)} sets out one turn later`,win:g=>{g.map.chief.rest++;return {say:'It was not your fuel. It was meant for something much bigger.'};}}]},
  {title:'Two freighters',text:'They leave the dock at the same time, in different directions. You can only follow one.',options:[
    {label:'The slow one',sure:g=>bears(g,.1)?`A strong ship, but ${hull(.1)} on all ships`:tired,can:g=>bears(g,.1),win:g=>{R.batter(g,.1);return {card:find(g,'ship',1),say:'Slow, because of what it had in tow. And it had guns.'};}},
    {label:'The fast one',sure:()=>'A module',win:g=>({card:find(g,'module'),say:'It dropped its cargo to get away.'})}]},
  {title:'The duel',text:'“My best wing against yours. No shields, no excuses.”',when:g=>twice(g).some(c=>cards[c.kind].type==='wing'),options:[
    {label:'Fly',odds:.65,good:'a wing of yours, two levels up',bad:'you lose that wing',win:g=>{const c=rand(g,twice(g).filter(c=>cards[c.kind].type==='wing'));c.level+=2;return {card:c,say:'They will talk about that turn for years.'};},
      lose:g=>{const c=rand(g,twice(g).filter(c=>cards[c.kind].type==='wing'));R.scrapped(g,c);R.fill(g);return {say:`Your ${name(c)} did not come back.`};}},
    {label:'Buy a round instead',sure:()=>'+50 to your rank',win:()=>({xp:50,say:'Both crews remember it differently.'})}]},
  {title:'Black market',text:'No names, no lights, and nobody asks where it comes from.',when:g=>g.scrap>=Math.round(pay(g)),options:[
    {label:'Buy the sealed box',sure:g=>`${Math.round(pay(g))} scrap for a rare module`,can:g=>g.scrap>=Math.round(pay(g)),win:g=>({scrap:-Math.round(pay(g)),card:find(g,'module',1,3),say:'It hums when you hold it.'})},
    {label:'Sell what you know',sure:g=>`+${Math.round(pay(g)*.5)} scrap`,win:g=>({scrap:Math.round(pay(g)*.5),say:'They knew half of it already.'})}]},
  // And these happen in one sector only.
  {title:'Ash rain',text:'Glass falls from a burning sky. It cuts plates, and it sells well.',when:at(1),options:[
    {label:'Hold out the nets',sure:g=>bears(g,.15)?`+${Math.round(pay(g)*1.6)} scrap, but ${hull(.15)} on all ships`:tired,can:g=>bears(g,.15),win:g=>{R.batter(g,.15);return {scrap:Math.round(pay(g)*1.6),say:'The nets are ruined. The holds are full.'};}},
    {label:'Wait for it to end',sure:()=>'All ships mend 20% of their hull',win:g=>{rest(g,.2);return {say:'It is almost beautiful, from under a roof.'};}}]},
  {title:'The deep signal',text:'Something down there answers every ping, a little too soon.',when:at(3),options:[
    {label:'Go down',odds:.55,good:'a rare module',bad:`${hull(.2)} on all ships`,win:g=>({card:find(g,'module',1,3),say:'Nobody was there. Somebody had been.'}),lose:g=>{R.batter(g,.2);return {say:'It was not a signal. It was breathing.'};}},
    {label:'Drop it a bomb',sure:g=>`+${Math.round(pay(g)*.6)} scrap`,win:g=>({scrap:Math.round(pay(g)*.6),say:'What floats up is worth something.'})}]},
  {title:'Toll gate',text:'A chain across the lane, and a small man in a large hat.',when:at(6),options:[
    {label:'Pay him',sure:g=>`${Math.round(pay(g)*.4)} scrap, and he throws in a module`,can:g=>g.scrap>=Math.round(pay(g)*.4),win:g=>({scrap:-Math.round(pay(g)*.4),card:find(g,'module'),say:'He bows. The hat falls off.'})},
    {label:'Fly through the chain',odds:.5,good:g=>`${Math.round(pay(g)*1.5)} scrap`,bad:`${hull(.15)} on all ships`,win:g=>({scrap:Math.round(pay(g)*1.5),say:'It was a very thin chain, and he had a very full safe.'}),lose:g=>{R.batter(g,.15);return {say:'It was a very thick chain.'};}}]},
  {title:'The garden',text:'Under the fog there is a moon that somebody has planted.',when:at(7),options:[
    {label:'Let the crews ashore',sure:()=>'All ships mend 40% of their hull',win:g=>{rest(g,.4);return {say:'It takes a day to get them back on board.'};}},
    {label:'Follow the gardener',odds:.6,good:'a rare module',bad:'you lose a ship',win:g=>({card:find(g,'module',0,3),say:'He has no use for it. He only grows roses.'}),lose:g=>{const c=lose(g);return {say:'There was no gardener. '+lostText(c)};}}]},
  {title:'A thousand dead ships',text:'They hang in rows, as far as the lamps reach. Some of them are only asleep.',when:at(8),options:[
    {label:'Wake one up',sure:()=>'A strong ship with half its hull',win:g=>{const c=find(g,'hull',2);R.batter(g,.5,[c]);return {card:c,say:'It starts on the third try, and never asks what year it is.'};}},
    {label:'Read their names aloud',sure:()=>'+80 to your rank',win:()=>({xp:80,say:'Nobody sleeps that night, but nobody complains.'})}]},
  {title:'The empty throne',text:'The hall is as large as a moon. The chair is just the right size.',when:at(9),options:[
    {label:'Sit down',odds:.6,good:'your flagship one level up',bad:`${hull(.25)} on your flagship`,win:g=>{g.flag.level++;return {say:'Every light in the hall comes on, and every door opens.'};},lose:g=>{R.batter(g,.25,[g.flag]);return {say:'Every gun in the hall wakes up.'};}},
    {label:'Take the candlesticks',sure:g=>`+${Math.round(pay(g))} scrap`,win:g=>({scrap:Math.round(pay(g)),say:'There are four hundred of them.'})}]}
];
export function choose(g,i,rng=lot(g,'odds')){
  const s=g.map.stop,o=events[s.event].options[i];
  if(s.done||o.can&&!o.can(g))return s.done??null;
  const won=!o.odds||rng()<o.odds,out=(won?o.win:o.lose)(g);
  if(out.scrap)g.scrap=Math.max(0,g.scrap+out.scrap);
  if(out.xp)g.xp+=out.xp;
  return s.done={won,sure:!o.odds,say:out.say,scrap:out.scrap,xp:out.xp,card:out.card?{id:out.card.id,kind:out.card.kind,level:out.card.level,...(out.card.hurt?{hurt:out.card.hurt}:{})}:null};
}
