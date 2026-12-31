import {dice,muster,lie} from './combat.js';
import {cards,amount,done,suits,dearer as steeper,upgradeCost,enemyFleet,usual,grow,weak,shipStats} from './cards.js';
import {rankOf,slotsAt,sizeAt,hullAt,earned,legs,pinAt,draft,acts,actOf,last,ranks,finishWar,warLimit} from './career.js';
import {cost} from './way.js';
import {power,doctrines,has,dearer,freed,hullBy,gunsBy,armBy,dodgeBy,count,combosOf,combos} from './combos.js';
import {admirals,admiralOf,dangers,faces,hard,levels,free as unlocked,openTo} from './admirals.js';
import {found,tidy} from './finds.js';
import {luck,mixed as shuffled,plan,isDay,today} from './daily.js';
import {useless,sited} from './sites.js';
import {shapes} from './charts.js';
import {branches,blueprints,tech} from './tree.js';
import {placed,owed,undraw,hunt,target,realm,guardOf,income,boss,held} from './realm.js';

// What the player owns and what may be done with it. No pictures here, so the
// balance test can play the whole campaign in Node.
//
// The ships are a deck. Every battle deals a hand from it, and what is played
// from the hand costs command. The modules are a pile of their own: some are dealt
// with the hand, and cost command on the ship they are put on. Between two battles
// the deck is open and scrap is spent. Then all of it is shuffled, a hand is dealt,
// and the deck is locked until that is fought. The flagship is no card: it is in
// every battle.
//   cards  every ship, wing and module there is. A ship has its own modules
//   hand   the ships that are dealt for the next battle, on the board or not
//   pile   what is still to be drawn, the next one first
//   rest   what was sent back from this hand
//   spent  the hand has been fought and the next is not dealt: the deck is open
export const seats={front:4,back:3,wings:2};
export const me={family:0,light:'#86c6f4',name:'Your fleet'};
export const starter=admirals.home.deck;
const isShip=c=>cards[c.kind].type!=='module';
// who leads it (admirals.js) and at which danger. Without either it is the fleet
// that everybody begins with. daily: the war of that date, which has its own of both.
// blueprint: the way to play it leans to (tree.js).
// stars: what the tech tree adds up to (lab), for what a war begins with.
export function fresh({admiral='home',danger=0,daily,blueprint,stars}={}){
  const of=daily&&plan(daily);if(of){admiral=of.admiral;danger=0;}
  const g={v:1,battle:0,best:0,xp:0,records:{beat:{}},run:{fights:0,wins:0,kills:0},scrap:0,uid:0,cards:[],tries:0,seen:{},away:0,sound:true,music:true,steps:legs,
    flag:{level:1,modules:[]},front:[null,null,null,null],back:[null,null,null],wings:[null,null],hand:[],pile:[],rest:[],doctrines:[],route:draft(luck({daily},'route')),...(of?{daily,twists:of.twists,records:{beat:{},all:true}}:{})};
  const {deck,flag,rule}=admirals[admiral];
  if(admiral!=='home')g.admiral=admiral;if(danger)g.danger=danger;
  for(const x of [...deck].reverse()){const [kind,...mods]=x.split('+');give(g,kind,1,mods);}
  for(const kind of flag)give(g,kind);if(rule)g.doctrines.push(rule);
  if(blueprint&&!of)forged(g,blueprint);
  if(stars&&!of){g.scrap+=stars['scrap.start']??0;for(let i=0;i<(stars['start.destroyer']??0);i++)give(g,'destroyer');}
  fill(g);supply(g);delete g.fresh;return g;
}
// Begins with the module of that way to play, on a ship that can use it. A deck that
// has none gets one in the place of a destroyer or a cruiser. From then on the
// prizes lean that way (lean). It is no gift: the first
// prize brings no module then, and nobody pays for this one as scrap (made).
function forged(g,k){
  g.blueprint=k;const {module}=branches[k],need=k==='carrier'?['fighters','bombers']:cards[module].on==='destroyer'?['destroyer']:[];
  for(const kind of need)if(!g.cards.some(c=>c.kind===kind)){const c=['destroyer','cruiser'].map(x=>g.cards.findLast(c=>c.kind===x&&!c.modules.length)).find(Boolean);if(c)c.kind=kind;}
  give(g,module).made=true;
}
// What the stars of the tech tree add up to for this game, numbers under names
// (tech in tree.js). Nothing in a daily war. The battle gets it with the fleet.
export const lab=g=>tech(g.records);
const star=(g,key)=>lab(g)[key]??0;
// How much more often the cards of the blueprint are among the prizes.
const lean=(g,kind)=>g.blueprint&&combosOf(kind,lab(g)).includes(g.blueprint)?1.8:1;
// The flagship is lost, and with it the game. What is kept is what was done, how
// the game is set, and which hints have been read.
export const lost=r=>r.sides[0][0].hp<=0;
// Abandoned games still count in the lifetime totals, never in Recent wars.
function countGame(g){
  const rec=g.records,was=rec.far;
  rec.games=(rec.games??0)+1;rec.far=Math.max(was??0,g.best);
  return was;
}
// won: the last boss has fallen, and that is the end as well.
export function end(g,n,by,left,won=false){
  if(g.over)return g.over;
  const was=countGame(g),run=g.run??{};
  finishWar(g,n,won,admiralOf(g),cards);
  return g.over={n,...(won?{won}:{}),by,left,best:g.best,maps:g.maps??0,wins:run.wins??0,kills:run.kills??0,deck:deck(g).length,xp:g.xp,record:was!==undefined&&g.best>was,was};
}
export function anew(g,who={admiral:admiralOf(g),danger:g.danger??0}){
  const seen={...g.seen};for(const k of firsts)delete seen[k];
  if(!g.over&&g.battle)countGame(g);
  if(who.blueprint&&!blueprints(g.records).includes(who.blueprint))who={...who,blueprint:undefined};
  return {...fresh({...who,stars:tech(g.records)}),records:{...g.records,streak:0},seen,sound:g.sound,music:g.music,...g.view?{view:g.view}:{}};
}
export const card=(g,id)=>g.cards.find(c=>c.id===id);
// A new ship is in the next hand, however the deck is shuffled. It brings the modules it was offered with.
export function give(g,kind,level=1,mods=[]){
  const c={id:++g.uid,kind,level};g.cards.push(c);
  // What it was offered with comes as cards of its own.
  if(isShip(c)){c.modules=[];for(const m of mods)give(g,m,level);g.pile.unshift(c.id);}
  (g.fresh??=[]).push(c.id);
  return c;
}
// ---- the deck --------------------------------------------------------------
// The first boss makes room for one more in the hand.
export const handSize=g=>5+Math.min(1,g.maps??0)+(holds(g,'full')?2:0)-(holds(g,'heavy')?1:0)+held(g,'camp');
export const deck=g=>g.cards.filter(c=>isShip(c)&&!c.lent&&!c.down);
// ---- module cards ---------------------------------------------------------
// They are a pile of their own. Every battle deals some of them beside the hand
// (g.kit), and they are put on the ships of the board there. They take command
// from the same as the ships, and go back to the pile when it is fought.
export const modules=g=>g.cards.filter(c=>!isShip(c));

export const kitSize=g=>4+Math.min(2,g.maps??0)+held(g,'arsenal');
export const modCost=kind=>kind==='brain'?0:cards[kind].rarity>2?2:1;
const bare=g=>{for(const s of [g.flag,...g.cards])s.modules?.splice(0);};
export function supply(g,rng=luck(g,'kit',g.deals??0)){
  const all=shuffled(modules(g).map(c=>c.id).sort((a,b)=>a-b),rng),first=id=>!!g.fresh?.includes(id);
  g.kit=[...all.filter(first),...all.filter(id=>!first(id))].slice(0,kitSize(g));
}
// Those that were dealt and are on no ship.
export const kit=g=>{const l=new Set(loose(g).map(c=>c.id));return (g.kit??[]).filter(id=>l.has(id)).map(id=>card(g,id));};
// Modules that sit nowhere yet.
export function loose(g){const on=new Set([...g.flag.modules,...g.cards.flatMap(c=>c.modules??[])]);return g.cards.filter(c=>!isShip(c)&&!on.has(c.id));}
const forget=(g,id)=>{for(const k of ['hand','pile','rest','fresh'])if(g[k])g[k]=g[k].filter(x=>x!==id);};
function next(g){
  if(!g.pile.length){g.pile=shuffled(g.rest,luck(g,'again',g.deals,g.rest.length));g.rest=[];}
  return g.pile.shift();
}
// ---- doctrines (combos.js) ------------------------------------------------
export const holds=(g,k)=>has(g.doctrines,k);
// Three to choose from after the first elite and after every boss, while there
// are any left. g.taught: the first elite has had its say, whatever was chosen.
export function teach(g,kind,rng=luck(g,'creed',g.best)){
  if(kind!=='boss'&&(kind!=='elite'||g.taught))return null;
  const l=draw(Object.keys(doctrines).filter(k=>!doctrines[k].own&&found(g.records,k)&&!holds(g,k)).map(k=>[k,g.blueprint&&branches[g.blueprint].doctrine===k?3:1]),3,rng);return l.length?l:null;
}
// k is null for none of them. It counts from now: for the elite that was just
// beaten, for a hand that is already dealt and for the bosses to come.
export function adopt(g,k){
  const at=g.gifts;if(at){delete at.doctrines;if(at.kind==='elite')g.taught=true;if(!at.picks.length)g.gifts=null;}
  if(!k)return;
  (g.doctrines??=[]).push(k);
  if(k==='hunters'){if(at?.kind==='elite'&&at.picks.length)at.picks.splice(1,0,second(g,at));if(g.map)hunt(g.map);}
  // The page may have been opened again before the choice, and drawn the next map.
  if(at?.kind==='boss'&&!g.map?.aim)undraw(g);
  if(k==='full'&&!g.spent)fill(g);
}
// How many cards of each synergy there are in the deck, and in the battle.
const kindsOn=(g,list)=>list.flatMap(c=>[c.kind,...(c.modules??[]).map(id=>card(g,id).kind)]);
// The deck counts every module card.
export const built=g=>count(g.cards.filter(c=>!c.lent&&!c.down).map(c=>c.kind),lab(g));
export const fielded=g=>count(kindsOn(g,[{kind:'flagship',modules:g.flag.modules},...all(g).map(s=>card(g,s.id))]),lab(g));
// Up to a full hand. When the whole deck is in it, reserves fill the places:
// they fight one battle and are never a part of the deck.
export function fill(g){
  const n=handSize(g);
  while(g.hand.length<n&&g.pile.length+g.rest.length)g.hand.push(next(g));
  while(g.hand.length<n){const c={id:++g.uid,kind:'destroyer',level:cardLevel(g.best),modules:[],lent:true};g.cards.push(c);g.hand.push(c.id);}
}
// All of the deck is shuffled, and nothing in it changes until the hand is fought.
export const open=g=>!!g.spent;
// What could have been done while the deck was open. A game that is lost is
// looked back on with it (hindsight.js): what came later was nobody's choice.
const could=g=>({scrap:g.scrap,levels:Object.fromEntries([[0,g.flag.level],...deck(g).map(c=>[c.id,c.level])]),hurt:Object.fromEntries(hurts(g).map(c=>[c.id??0,[c.hurt,repairPrice(g,c)]]))});
// What was bought on the way took it, and may have needed that it was all there.
export function spent(g){const c=g.could;if(!c||typeof c!=='object')return;if(g.scrap<(c.seen??c.scrap))c.scrap=0;c.seen=g.scrap;}
export function deal(g){
  g.could=could(g);
  clearBoard(g);
  for(const c of g.cards.filter(c=>c.lent)){forget(g,c.id);g.cards.splice(g.cards.indexOf(c),1);}
  g.deals=(g.deals??0)+1;
  const all=shuffled([...g.hand,...g.pile,...g.rest].sort((a,b)=>a-b),luck(g,'hand',g.deals)),first=id=>!!g.fresh?.includes(id);
  g.pile=[...all.filter(first),...all.filter(id=>!first(id))];g.hand=[];g.rest=[];supply(g);delete g.redrawn;delete g.lined;delete g.spent;delete g.docked;delete g.fresh;
  // The one that is pinned is always there.
  if(g.pin&&g.pile.includes(g.pin)){forget(g,g.pin);g.hand.push(g.pin);}
  fill(g);settled(g);
}
// The deck lies in the order the player gave it (0 is the flagship), and new
// ships after the others. It is only how it lies: the shuffle knows nothing of it.
export function lay(g,ids){
  const at=new Set(ids.filter(id=>id===0||card(g,id)&&isShip(card(g,id))));
  if(at.size)g.order=[...at];else delete g.order;
}
export const lies=g=>{const at=new Map((g.order??[]).map((id,i)=>[id,i]));return id=>at.get(id)??(id===0&&!at.size?-1:at.size);};
// The module cards have a page of their own, and lie there in the player's order as well.
export function rack(g,ids){const at=new Set(ids.filter(id=>card(g,id)&&!isShip(card(g,id))));if(at.size)g.racks=[...at];else delete g.racks;}
export function racked(g){
  const at=new Map((g.racks??[]).map((id,i)=>[id,i])),of=c=>at.get(c.id)??at.size;
  return modules(g).sort((a,b)=>of(a)-of(b)||cards[b.kind].rarity-cards[a.kind].rarity||a.id-b.id);
}
export const clearBoard=g=>{bare(g);for(const row of Object.keys(seats))g[row]=Array(seats[row]).fill(null);};
// Every ship that was dealt may go back for another, once. The other one takes
// its place, in the hand or on the board, and stays (g.redrawn). One that cannot
// stand there, a wing for a ship, comes to the hand.
export const spare=g=>g.pile.length+g.rest.length;
export const redrawable=g=>holds(g,'full')||g.redrawn===true||!spare(g)?[]:g.hand.filter(id=>id!==g.pin&&!card(g,id).lent&&!g.redrawn?.includes(id));
export function redrawHand(g,ids){
  const may=redrawable(g);ids=ids.filter(id=>may.includes(id)).slice(0,spare(g));
  if(!ids.length)return [];
  const got=ids.map(()=>next(g));
  ids.forEach((id,i)=>{
    const at=Object.keys(seats).map(row=>[row,g[row].findIndex(s=>s?.id===id)]).find(([,n])=>n>=0);
    g.hand[g.hand.indexOf(id)]=got[i];
    if(at&&rowsFor(card(g,got[i]).kind).includes(at[0]))trade(g,got[i],...at);else takeOff(g,id);
  });
  g.rest.push(...ids);g.redrawn=[...g.redrawn??[],...got];settled(g);
  return got;
}
const takeOff=(g,id)=>{for(const row of Object.keys(seats))g[row].forEach((s,i)=>{if(s?.id===id)lift(g,row,i);});};
export const canPin=g=>pinAt(rank(g));
export function pin(g,c){if(!canPin(g)||c.lent)return;if(g.pin===c.id)delete g.pin;else g.pin=c.id;}
// A ship may leave the deck for good, for a fee that rises every time. Its
// modules stay. A deck is never thinner than a hand.
// Two whole hands: with seven ships whoever redrew well had the same five in 78 %
// of the battles, with ten in 13 %.
export const smallest=g=>2*(handSize(g)-held(g,'camp'));
export const canRetire=g=>deck(g).length>smallest(g);
export const retirePrice=g=>Math.round(spoils(g.best,true)*(.8+.35*(g.retired??0)));
export function retire(g,c,free=false){
  const p=free?0:retirePrice(g);if(g.scrap<p||!canRetire(g)||c.lent)return false;
  g.scrap-=p;if(!free)g.retired=(g.retired??0)+1;scrapped(g,c);fill(g);return true;
}
// ---- what a battle leaves behind -------------------------------------------
// A ship keeps the damage it came home with: hurt is the share of its hull that
// is gone. It then has weaker guns as well (weak in cards.js). The flagship is no
// exception, but wings are, since they take new craft on board. The crews always
// get a ship to a quarter of its hull, and a ship that sits out a battle mends by
// itself, so nobody is ever stuck without scrap.
//   scratch  less than this is painted over     rests  what a battle at rest mends
export const worst=.75,scratch=.05,rests=.2;
const wounded=n=>n+1e-9<scratch?0:Math.round(100*Math.min(worst,n))/100;
const wound=(c,n)=>{n=wounded(n);if(n)c.hurt=n;else delete c.hurt;};
export const isHurt=c=>c.hurt>0;
// The flagship first, then the ships of the deck, the worst of them first.
export const hurts=g=>[g.flag,...deck(g).sort((a,b)=>(b.hurt??0)-(a.hurt??0))].filter(isHurt);
// A ship that fell comes back with half its hull (rebuilt), so that it is never
// cheaper to lose one than to mend it.
export const mending={rate:.5,flag:28},rebuilt=.5;
const wholePrice=c=>c.kind?cost(c.kind,c.level):steeper(mending.flag,1.45,c.level);
export const holdsDock=g=>!!g.map?.cells?.some(x=>x.kind==='dock'&&x.own);
export const cheaper=g=>holdsDock(g)||g.spent&&!!g.docked;
// What the doctrines put on a repair and on a ship that is built again.
const dues=g=>(holds(g,'raider')?1.5:1)*(holds(g,'charts')?1.25:1);
export const repairPrice=(g,c)=>isHurt(c)?Math.max(1,Math.round(wholePrice(c)*mending.rate*c.hurt*(cheaper(g)?.5:1)*(faces(g,'dear')?hard.dear:1)*dues(g)*(1-star(g,'repair')))):0;
export const repairSum=g=>hurts(g).reduce((n,c)=>n+repairPrice(g,c),0);
export function repair(g,c){const p=repairPrice(g,c);if(!p||g.scrap<p)return false;g.scrap-=p;delete c.hurt;return true;}
export function mendAll(g){for(const c of [g.flag,...g.cards])delete c.hurt;}
// Every ship of the deck loses this share of a whole hull, as when a storm hits.
// What came after the deck was closed is noted beside it: a ship that had been
// mended before would have that and nothing more.
export function batter(g,share,list=[g.flag,...deck(g)]){
  const more=g.could&&(g.could.more??={});
  for(const c of list)if(c===g.flag||cards[c.kind].type==='ship'){wound(c,(c.hurt??0)+share);if(more)more[c.id??0]=wounded((more[c.id??0]??0)+share);}
}
// What one battle at rest gives back.
export const restsIn=g=>faces(g,'wear')?rests/2:rests;
// How hurt a ship is that comes home from a battle.
export const brings=(g,u)=>wounded(1-u.hp/u.max+(faces(g,'wear')?hard.wear:0));
function wear(g,units){
  const out=new Set();
  for(const u of units){
    if(u.side||u.wing||u.hp<=0)continue;
    const c=u.row==='flag'?g.flag:card(g,u.spec.id);if(!c||c.lent)continue;
    out.add(c);wound(c,brings(g,u));
  }
  for(const c of deck(g))if(!out.has(c)&&isHurt(c)&&!units.some(u=>!u.side&&u.spec.id===c.id))wound(c,c.hurt-restsIn(g));
}
// ---- after a battle --------------------------------------------------------
// A ship that fell is lost, unless it is rebuilt there and then. What is not
// rebuilt leaves scrap and its modules. A repair ship that is still there saves
// one of them. Whatever came home is made ready without a cost.
const yard=g=>!!g.map?.cells?.some(x=>x.kind==='yard'&&x.own);
export function fallen(g,units){
  // The very first battle teaches, and costs nothing: all of them are as they were.
  if(!g.battle){const hit=units.some(u=>!u.side&&!u.guest&&(u.hp<=0||brings(g,u)>=scratch));g.spent=true;bare(g);return {gone:[],saved:null,free:hit};}
  // The map may be gone when the price is asked for, as after a boss.
  g.half=yard(g);g.docked=holdsDock(g);wear(g,units);
  // A carrier admiral has new craft for every wing that fell.
  const back=c=>holds(g,'deck')&&cards[c.kind].type==='wing',mine=units.filter(u=>!u.side&&u.spec.id),gone=mine.filter(u=>u.hp<=0).map(u=>card(g,u.spec.id)).filter(c=>c&&!c.lent&&!back(c));
  let saved=null;
  for(const c of gone){delete c.hurt;if(cards[c.kind].type==='ship')wound(c,rebuilt);}
  if(gone.length&&mine.some(u=>u.kind==='medic'&&u.hp>0))saved=gone.reduce((a,b)=>rebuildPrice(g,b)>rebuildPrice(g,a)?b:a);
  // With salvage crews all of them come home.
  if(holds(g,'yards')){g.spent=true;bare(g);return {gone:[],saved:null,all:gone};}
  for(const c of gone)if(c!==saved){c.down=true;forget(g,c.id);takeOff(g,c.id);}
  // The hand has fought. The next one is dealt when all is settled.
  g.spent=true;bare(g);
  return {gone:gone.filter(c=>c!==saved),saved};
}
// Somebody has to cover a retreat, and does not come back. It is any ship of the
// deck, also one that has just fallen: if it were one of those on the board, or
// the player's choice, a retreat would be a way to be rid of the bad ones.
export const crew=g=>g.cards.filter(c=>isShip(c)&&!c.lent);
export function rearguard(g,rng=luck(g,'cover',g.deals)){
  const l=crew(g);if(!l.length)return null;
  const c=l[Math.floor(rng()*l.length)],{id,kind,level}=c;scrapped(g,c);return {id,kind,level};
}
// What is held after a retreat decides the prices, not what was held before it.
export function based(g){g.half=yard(g);g.docked=holdsDock(g);}
// Away before the first shot. It costs the same, and the deck is open again.
export function regroup(g){settled(g);based(g);g.spent=true;bare(g);}
export const down=g=>g.cards.filter(c=>c.down);
// A shipyard that is held does it for half.
export const rebuildPrice=(g,c)=>cards[c.kind].type==='wing'&&star(g,'free.wing')?0:Math.max(2,Math.round(cost(c.kind,c.level)*((g.spent?g.half??yard(g):yard(g))?.15:.3)*(faces(g,'dear')?hard.dear:1)*dues(g)*(1-star(g,'rebuild'))));
export function rebuild(g,c){
  const p=rebuildPrice(g,c);if(!c.down||g.scrap<p)return false;
  g.scrap-=p;delete c.down;g.rest.push(c.id);
  // One that fell before damage was kept has none yet.
  if(cards[c.kind].type==='ship'&&!isHurt(c))wound(c,rebuilt);
  return true;
}
// Always a little, and a part of what its level cost.
export const hulk=5;
export const worth=c=>Math.round(Math.min(hulk+.5*Array.from({length:c.level-1},(_,i)=>upgradeCost(c.kind,i+1)).reduce((a,b)=>a+b,0),.6*cost(c.kind,c.level)));
export function letGo(g,c){const got=worth(c);g.scrap+=got;scrapped(g,c);return got;}
export const salvaged=g=>down(g).reduce((n,c)=>n+letGo(g,c),0);
// ---- the fleet -------------------------------------------------------------
// Two steps of four let you command one more, until a full hand can be played.
export const command=g=>5+(g.battle?3:0)+(holds(g,'heavy')?4:0)+Math.min(Math.ceil(g.best/2),15)+(g.extra??0)+2*held(g,'post')+star(g,'command');
export const all=g=>[...g.front,...g.back,...g.wings].filter(Boolean);
// What a ship or a wing takes of it. A battle brain on board makes that less.
export const costIn=(g,kind)=>freed(g.doctrines,kind)?0:cards[kind].cost+dearer(g.doctrines,kind);
export const fullCost=(g,seat)=>costIn(g,card(g,seat.id).kind);
const aboardCost=(g,l)=>l.reduce((n,id)=>n+modCost(card(g,id).kind),0);
export const costOf=(g,seat)=>Math.max(0,fullCost(g,seat)-seat.modules.map(id=>card(g,id)).reduce((n,c)=>n+(c.kind==='brain'?amount('brain',c.level):0),0))+aboardCost(g,seat.modules);
// The flagship is free, but what is put on it is not.
export const flagCost=g=>aboardCost(g,g.flag.modules);
export const priceOf=(g,c)=>costOf(g,{id:c.id,modules:c.modules??[]});
export const used=g=>all(g).reduce((n,s)=>n+costOf(g,s),0)+flagCost(g);
// Whether there is command left for it on that ship. out makes room for it.
export function pays(g,c,seat,out=null){
  const had=seat===g.flag?flagCost(g):costOf(g,seat),l=[...seat.modules.filter(id=>id!==out?.id),c.id],now=seat===g.flag?aboardCost(g,l):costOf(g,{...seat,modules:l});
  return used(g)-had+now<=command(g)||now<=had;
}
export const saved=g=>all(g).reduce((n,s)=>n+fullCost(g,s)+aboardCost(g,s.modules)-costOf(g,s),0);
// While it is put together a fleet may take more command than there is. It
// just cannot fight like that.
export const over=g=>Math.max(0,used(g)-command(g));
// The cards at the bottom of the screen: the ships that are not on the board yet.
export function hand(g){
  const out=new Set(all(g).map(s=>s.id));
  return g.hand.filter(id=>!out.has(id)).map(id=>card(g,id));
}
export const rank=g=>rankOf(g.xp);
export const flagSlots=g=>cards.flagship.slots+slotsAt(rank(g));
const kindOf=(g,seat)=>seat===g.flag?'flagship':card(g,seat.id).kind;
export const sockets=(g,seat)=>seat===g.flag?flagSlots(g):cards[kindOf(g,seat)].slots??0;
export const free=(g,seat)=>sockets(g,seat)-seat.modules.length;
// Not every module goes everywhere, and some are only for wings.
export const carries=(g,seat,kind)=>sockets(g,seat)>0&&suits(kind,kindOf(g,seat))&&!card(g,seat.id)?.lent;
export const room=(g,seat,kind)=>carries(g,seat,kind)&&free(g,seat)>0;
// The ships of the board that have a place for it, the flagship too.
export const onBoard=(g,kind,test=room)=>[g.flag,...all(g)].filter(s=>test(g,s,kind));
export const unfitted=g=>kit(g).filter(c=>onBoard(g,c.kind).some(s=>pays(g,c,s)));
// Whether there is anything at all to put it on.
// A carrier is for whoever has wings to put on it.
const winged=g=>!!g.cards?.some(c=>cards[c.kind].type==='wing');
export const useful=(g,kind)=>!found(g.records,kind)?false:kind==='carrier'?winged(g):kind==='hangar'?useful(g,'decoys'):kind==='pathfinder'?['fighters','bombers'].every(k=>g.cards?.some(c=>c.kind===k&&!c.lent&&!c.down)):cards[kind].type!=='module'||!cards[kind].on||cards[kind].on==='any'||!!g.cards?.some(c=>!c.lent&&!c.down&&suits(kind,c.kind));
export function rowsFor(kind){return cards[kind].type==='wing'?['wings']:['front','back'];}
export function firstSeat(g,kind){
  for(const row of rowsFor(kind)){
    // The middle of a row is where ships look and work best.
    const order=row==='front'?[1,2,0,3]:row==='back'?[1,0,2]:[0,1];
    const i=order.find(i=>!g[row][i]);
    if(i!==undefined)return {row,i};
  }
  return null;
}
export const affordable=(g,c)=>used(g)+priceOf(g,c)<=command(g);
// A ship on the board and the ship itself share one list of modules.
export const seatFor=(g,id)=>({id,modules:card(g,id).modules});
export function place(g,id,row,i){g[row][i]=seatFor(g,id);}
export function fit(g,id,seat){seat.modules.push(id);}
export function lift(g,row,i){g[row][i]?.modules.splice(0);g[row][i]=null;}
export function exchange(g,a,b){[g[a.row][a.i],g[b.row][b.i]]=[g[b.row][b.i],g[a.row][a.i]];}
// One ship for another in the same place. The other goes back to the hand.
export function trade(g,id,row,i){
  const old=g[row][i],mods=old?old.modules.splice(0):[];place(g,id,row,i);const seat=g[row][i];
  // It takes over what suits it. The rest is dealt cards again. A brain goes first:
  // the others may need the command it saves.
  const brain=id=>card(g,id).kind==='brain';
  for(const m of mods.sort((a,b)=>brain(b)-brain(a)))if(room(g,seat,card(g,m).kind)&&pays(g,card(g,m),seat))fit(g,m,seat);
  return old?[old.id]:[];
}
// Off a ship, and one for another.
export function unfit(g,seat,id){seat.modules.splice(seat.modules.indexOf(id),1);}
export function swap(g,seat,out,id){seat.modules.splice(seat.modules.indexOf(out),1,id);}
// The ship that carries it, if one does.
export const holder=(g,id)=>[g.flag,...deck(g).map(c=>seatFor(g,c.id))].find(s=>s.modules.includes(id))??null;
// It goes to a ship from wherever it is, or with no ship back to the row. out makes
// room for it, and lies in the row again.
export function move(g,c,seat,out=null){
  const from=holder(g,c.id);
  if(seat&&(from?.modules===seat.modules||!carries(g,seat,c.kind)||(out?!seat.modules.includes(out.id):free(g,seat)<=0)))return false;
  if(from)unfit(g,from,c.id);
  if(seat&&out)swap(g,seat,out.id,c.id);else if(seat)fit(g,c.id,seat);
  return true;
}
// Why a module does nothing on that ship, or '' when it does something. On the
// board it is about this battle, otherwise about the deck. out is the one that
// would make room for it.
// The synergy that this card takes a step further there, or ''. The card that
// makes room for it leaves the board, and no longer counts.
// One that already sits on a ship of the board is counted there, and is one card
// wherever it moves. Carriers make wings stronger: without a wing that is no help.
export function lifted(g,seat,c,board=false,out=null){
  const x=lab(g),n=board?fielded(g):built(g),on=board&&holder(g,c.id),there=board?!!on&&(on===g.flag||all(g).some(s=>s.id===on.id)):true,gone=k=>board&&out&&combosOf(out.kind,x).includes(k)?1:0;
  const kinds=[...kindsIn(g,board),c.kind];if(out){const i=kinds.indexOf(out.kind);if(i>=0)kinds.splice(i,1);}
  return combosOf(c.kind,x).find(k=>serves(k,kinds)&&power(k,n[k]+(there?0:1)-gone(k),x)>power(k,n[k]-(there?1:0)-gone(k),x))??'';
}
// A step of a synergy is a help only when somebody gets it (unite in combat.js): wings for Carriers, a
// destroyer for Wolf pack, a bomber or a torpedo for Siege line, an ion weapon for Ion storm, a shield for
// Shield wall. With a bridge
// of the star chart a card counts for a synergy that gives it nothing: three hangars are no siege.
const gets={carrier:k=>cards[k]?.type==='wing',pack:k=>k==='destroyer',siege:k=>combos.siege.of.includes(k),ion:k=>combos.ion.of.includes(k),wall:k=>k==='shield'||k==='reflector'};
// What is missing when a synergy has its cards and nobody to give to.
export const lacks={carrier:'no wings on the board',pack:'no destroyer on the board',siege:'no bombers or torpedoes on the board',ion:'no ion weapon on the board',wall:'no shield on the board'};
const kindsIn=(g,board)=>board?kindsOn(g,[{kind:'flagship',modules:g.flag.modules},...all(g).map(s=>card(g,s.id))]):g.cards.filter(c=>!c.lent&&!c.down).map(c=>c.kind);
export const serves=(k,kinds)=>!gets[k]||kinds.some(gets[k]);
export const served=(g,k,board=true)=>serves(k,kindsIn(g,board));
// alone: what it does on that ship by itself, whatever it counts for.
export function idle(g,seat,c,board=false,out=null,alone=false){
  const kind=kindOf(g,seat),i=seat.modules.indexOf(c.id),on=seat.modules.map(id=>card(g,id)).filter(m=>m!==out),before=i<0?on:on.slice(0,i);
  if(c.kind==='brain')return seat===g.flag?'The flagship takes no command':gain(g,seat,c,out).n?'':`The ${cards[kind].name.toLowerCase()} costs no command`;
  // Some grounds switch a module off for everybody (sites.js).
  // It still counts for a synergy, but in a nebula there is nothing for a Shield wall to help.
  if(board){const at=target(g)?.ground,k=useless[at]?.includes(c.kind)&&!alone?lifted(g,seat,c,board,out):'';if(useless[at]?.includes(c.kind)&&(!k||at==='nebula'&&k==='wall'))return at==='nebula'?'No shield works in the nebula':'Nobody can dodge here';}
  // A card that is the one a synergy needs for its next step does something, whatever ship it is on.
  const lifts=!alone&&!!lifted(g,seat,c,board,out);
  // A hangar makes wings stronger, as Carriers do: without a wing it helps only another synergy that it counts for.
  if(c.kind==='hangar')return lifts||(board?g.wings.some(Boolean):deck(g).some(c=>cards[c.kind].type==='wing'))?'':board?'No wings on the board':'No wings in your deck';
  // It counts for Carriers, with or without bombers.
  if(c.kind==='pathfinder')return !board||lifts||g.wings.some(s=>s&&card(g,s.id).kind==='bombers')?'':'No bombers on the board';
  if(c.kind==='gundeck')return lifts||cards[kind].dmg?'':`The ${cards[kind].name.toLowerCase()} has no guns of its own`;
  if(c.kind==='loader')return lifts||cards[kind].dmg||on.some(m=>cards[m.kind].weapon&&!cards[m.kind].once)?'':`The ${cards[kind].name.toLowerCase()} has nothing to fire`;
  if(c.kind==='scope')return lifts||cards[kind].dmg||on.some(m=>cards[m.kind].weapon&&m.kind!=='gravity')?'':`The ${cards[kind].name.toLowerCase()} has nothing to fire`;
  // Thrusters count for the Wolf pack, whatever ship they are on. How many
  // destroyers will be on the board the deck cannot tell.
  if(c.kind==='engines'){
    const n=fielded(g).pack,x=lab(g);
    if(board?all(g).some(s=>card(g,s.id).kind==='destroyer')&&power('pack',n,x)>power('pack',n-1,x):deck(g).some(c=>c.kind==='destroyer'))return '';
  }
  if(c.kind==='engines')return before.reduce((n,m)=>n+(m.kind==='engines'?amount('engines',m.level):0),0)>=70?'It cannot dodge more than it does':'';
  return '';
}
// A ship as the battle would begin with it, carrying these modules. Its doctrines,
// its row and what the others do for it count, so that nothing said here is a guess.
function begins(g,seat,mods,c){
  // The card in question is no longer on the ship it comes from.
  const less=s=>s&&{...s,modules:s.modules.filter(id=>id!==c.id)},h={...g,flag:less(g.flag)};for(const r of Object.keys(seats))h[r]=g[r].map(less);
  const f=fleet(h),id=seat===g.flag?undefined:seat.id,modules=mods.map(m=>({kind:m.kind,level:m.level}));
  let spec=id===undefined?f.flag:[...f.front,...f.back,...f.wings].find(s=>s?.id===id);
  // A ship that is not on the board joins the first row that takes it.
  if(!spec){const s=card(g,id);spec={kind:s.kind,level:s.level,hurt:s.hurt??0,id};const l=f[rowsFor(s.kind)[0]],i=Math.max(0,l.indexOf(null));spec.slot=i;l[i]=spec;}
  spec.modules=modules;const u=lie(muster(f,0),sited(target(g)).ground).find(u=>u.spec===spec);
  return {u,hits:u.arms.reduce((n,w)=>n+(w.light||w.kind==='gravity'||!w.every?0:w.dmg/w.every),0)*u.quick};
}
// What it gives there, for those that give more on one ship than on another.
export function gain(g,seat,c,out=null){
  const i=seat.modules.indexOf(c.id),on=seat.modules.map(id=>card(g,id)).filter(m=>m!==out),{weapon,once}=cards[c.kind];
  if(c.kind==='brain'){
    const left=Math.max(0,(seat===g.flag?0:costIn(g,kindOf(g,seat)))-(i<0?on:on.slice(0,i)).reduce((n,m)=>n+(m.kind==='brain'?amount('brain',m.level):0),0)),less=Math.min(amount('brain',c.level),left);
    return {n:less,text:`−${less} command`};
  }
  if(!['armour','engines','loader'].includes(c.kind)&&(!weapon||once))return {n:0,text:''};
  const bare=on.filter(m=>m!==c),was=begins(g,seat,bare,c),is=begins(g,seat,[...bare,c],c);
  if(c.kind==='armour'){const more=is.u.hp-was.u.hp;return {n:more,text:`+${more} hull`};}
  if(c.kind==='engines'){const more=Math.round(100*(is.u.dodge-was.u.dodge));return {n:more,text:more?`+${more}% dodge`:'Wolf pack'};}
  const more=Math.round(is.hits-was.hits);return {n:more,text:`+${more} dmg/s`};
}
// One that nobody needs is worth a little.
export const partsOf=c=>c.made?0:Math.round(cost(c.kind,c.level)*.3);
// A module card that is gone is not dealt any more either.
export function discard(g,c){g.cards.splice(g.cards.indexOf(c),1);for(const k of ['kit','fresh'])if(g[k])g[k]=g[k].filter(id=>id!==c.id);settled(g);}
export function breakUp(g,c){const got=partsOf(c);discard(g,c);g.scrap+=got;return got;}
// Gone for good. What it carried is loose again.
export function scrapped(g,c){
  takeOff(g,c.id);forget(g,c.id);if(g.pin===c.id)delete g.pin;
  for(const s of [g.flag,...g.cards])if(s.modules)s.modules=s.modules.filter(id=>id!==c.id);
  for(const s of all(g))s.modules=card(g,s.id).modules;
  discard(g,c);
}
// A fair way to play a hand: what the command is best spent on, the tough ones
// in front and the others behind them. The map counts its chances with it, and
// it is what Auto does. Where the ships stand can always be done better.
const strong=(g,c)=>{const mods=c.modules.map(id=>card(g,id));
  return ({destroyer:1,cruiser:2.1,battleship:4.5,carrier:3.2,medic:1.7,fighters:.9,bombers:1.8}[c.kind])*grow(c.level)*(1+.22*mods.reduce((n,m)=>n+(m.kind==='brain'?0:grow(m.level)/grow(c.level)*(cards[m.kind].rarity>1?1.2:1)),0))*(1-.7*(c.hurt??0));};
const tough=(g,c)=>c.kind==='medic'?0:cards[c.kind].hp*grow(c.level)*(1-(c.hurt??0))*c.modules.map(id=>card(g,id)).reduce((n,m)=>n*(m.kind==='armour'?1+amount('armour',m.level)/100:m.kind==='engines'?1.3:m.kind==='cloak'?.4:cards[m.kind].weapon?.85:1),1)+c.modules.map(id=>card(g,id)).reduce((n,m)=>n+(m.kind==='shield'||m.kind==='reflector'?amount(m.kind,m.level):0),0);
const convoy=g=>!!g.map?.aim&&target(g)?.task==='escort';
// ward: a convoy, where the toughest ships belong in front of the freighter.
// held: the modules that go back on the ships afterwards. They count for who is tough.
export function suggest(g,ids=g.hand,kitIds=g.kit??[],ward=convoy(g),held=null){
  const list=ids.map(id=>card(g,id)).filter(Boolean).map(c=>({...c,modules:[]})),most=command(g),wing=c=>cards[c.kind].type==='wing',flag={id:0,kind:'flagship',level:g.flag.level,hurt:g.flag.hurt,modules:[]};
  const mods=kitIds.map(id=>card(g,id)).filter(Boolean),base=c=>c.id?strong(g,c):3.6*grow(c.level)*(1-.7*(c.hurt??0)),places=c=>c.id?cards[c.kind].slots??0:flagSlots(g),shipCost=c=>costIn(g,c.kind);
  // What the rest of the command does on these ships. The best for its price first.
  const dress=(pick,left)=>{
    const on=[flag,...pick].map(c=>({c,v:base(c),free:c.lent?0:places(c),mods:[],cost:c.id?shipCost(c):0}));let v=0;
    const todo=mods.map(m=>({m,cost:modCost(m.kind)}));
    while(todo.length){
      let top=null;
      for(const t of todo)for(const o of on){
        if(!o.free||!suits(t.m.kind,o.c.kind))continue;
        const save=t.m.kind==='brain'?Math.min(o.cost,amount('brain',t.m.level)):0,n=t.cost-save;if(n>left)continue;
        if(t.m.kind==='brain'&&!save||t.m.kind==='hangar'&&!pick.some(wing)||t.m.kind==='loader'&&!cards[o.c.kind].dmg)continue;
        const w=t.m.kind==='brain'?save*.9:.22*o.v*grow(t.m.level)/grow(o.c.level)*(cards[t.m.kind].rarity>1?1.2:1),r=w/Math.max(.5,n);
        if(!top||r>top.r)top={t,o,n,w,r};
      }
      if(!top)break;
      left-=top.n;v+=top.w;top.o.free--;top.o.cost=Math.max(0,top.o.cost-(top.t.m.kind==='brain'?amount('brain',top.t.m.level):0));top.o.mods.push(top.t.m.id);todo.splice(todo.indexOf(top.t),1);
    }
    return {v,on};
  };
  const brains=mods.filter(m=>m.kind==='brain').reduce((n,m)=>n+amount('brain',m.level),0);
  let best=[],top=-1,worn=dress([],0).on;
  for(let m=1;m<1<<list.length;m++){
    const pick=list.filter((_,i)=>m>>i&1),ships=pick.filter(c=>!wing(c)).length,cost=pick.reduce((n,c)=>n+shipCost(c),0);
    if(pick.length-ships>seats.wings||ships>seats.front+seats.back||cost>most+brains)continue;
    const d=dress(pick,most-cost);if(d.on.reduce((n,o)=>n+o.cost+o.mods.reduce((k,id)=>k+modCost(card(g,id).kind),0),0)>most)continue;
    const v=(pick.reduce((n,c)=>n+strong(g,c),0)+d.v)*(ships&&pick.every(c=>c.kind==='medic'||wing(c))?.5:1)+(pick.some(c=>c.kind==='carrier')?.45*(pick.length-ships):0);
    if(v>top){top=v;best=pick;worn=d.on;}
  }
  const on=new Map(worn.map(o=>[o.c.id,o.mods]));best=best.map(c=>({...c,modules:on.get(c.id)??[]}));
  const seatFor=(_,id)=>({id,modules:on.get(id)??[]});
  const out={front:Array(seats.front).fill(null),back:Array(seats.back).fill(null),wings:Array(seats.wings).fill(null)};
  best.filter(wing).forEach((c,i)=>{out.wings[i]=seatFor(g,c.id);});
  const hard=c=>tough(g,held?{...c,modules:held.get(c.id)??[]}:c),line=best.filter(c=>!wing(c)).sort((a,b)=>hard(b)-hard(a)),guards=ward?Math.min(2,line.filter(c=>c.kind!=='medic').length):1;
  const front=Math.min(seats.front,Math.max(1,guards,line.length-seats.back,Math.ceil(line.length/2)));
  line.slice(0,front).forEach((c,i)=>{out.front[(ward?[2,3,1,0]:[1,2,0,3])[i]]=seatFor(g,c.id);});
  // In a convoy the repair ship stands beside the freighter.
  const rest=line.slice(front);if(ward)rest.sort((a,b)=>(b.kind==='medic')-(a.kind==='medic'));
  rest.forEach((c,i)=>{out.back[(ward?[2,1,0]:[1,0,2])[i]]=seatFor(g,c.id);});
  return {...out,flag:{...g.flag,modules:on.get(0)??[]}};
}
// Without the modules the crew leaves command for them: who gets which is yours.
// What you have fitted stays on the ships that are still there, as far as it is paid for.
// A brain in the row saves nothing yet, so they do not count on it. One on a ship
// goes back first, since it may be what pays for the others.
export function auto(g,dressed=true,ward=convoy(g)){
  const at=()=>JSON.stringify(Object.keys(seats).map(r=>g[r].map(s=>s&&[s.id,s.modules])));lineOut(g,dressed,ward);
  // A module that had to come off made its ship look tougher than it is now.
  if(!dressed)for(let n=0,was='';n<3&&(was=at());n++){lineOut(g,false,ward);if(at()===was)break;}
}
function lineOut(g,dressed,ward){
  const kinds=(g.kit??[]).filter(id=>card(g,id)?.kind!=='brain'),had=dressed?[]:[g.flag,...all(g)].flatMap(s=>s.modules.map(id=>[s.id,id])).sort((a,b)=>(card(g,b[1]).kind==='brain')-(card(g,a[1]).kind==='brain'));
  const x=suggest(g,g.hand,dressed?g.kit:kinds,ward,dressed?null:new Map(all(g).map(s=>[s.id,[...s.modules]])));clearBoard(g);
  for(const r of Object.keys(seats))g[r]=x[r].map(s=>s&&seatFor(g,s.id));
  if(dressed)for(const [s,to] of [[x.flag,g.flag],...Object.keys(seats).flatMap(r=>x[r].map((s,i)=>[s,g[r][i]]))])if(s)to.modules.push(...s.modules);
  for(const [on,id] of had){const s=on?all(g).find(s=>s.id===on):g.flag;if(s&&room(g,s,card(g,id).kind)&&pays(g,card(g,id),s))fit(g,id,s);}
}
// ---- the modules as before ------------------------------------------------
// Auto leaves the modules to the player, so the same ones were put on the same ships by
// hand before every battle. Each module card remembers the ship it was on in the last
// battle it was dealt for (g.habits: the number of the ship, 0 for the flagship, and its
// kind and row), and one tap puts them there again. The game never chooses anything here,
// and does none of it unasked.
export const berthsOf=g=>[['flagship flag',g.flag],...Object.keys(seats).flatMap(r=>g[r].filter(Boolean).map(s=>[`${card(g,s.id).kind} ${r}`,s]))];
const isBerth=at=>{if(at==='flagship flag')return true;if(typeof at!=='string')return false;const [k,r,...more]=at.split(' ');return !more.length&&k!=='flagship'&&Object.hasOwn(cards,k)&&cards[k].type!=='module'&&Object.hasOwn(seats,r)&&rowsFor(k).includes(r);};
function habitual(g){
  const h=g.habits,l=!h||typeof h!=='object'||Array.isArray(h)?[]:Object.entries(h).filter(([id,x])=>card(g,+id)&&!isShip(card(g,+id))&&Array.isArray(x)&&x.length===2&&Number.isInteger(x[0])&&isBerth(x[1])&&(x[0]?x[0]>0&&x[1]!=='flagship flag'&&(!card(g,x[0])||card(g,x[0]).kind===x[1].split(' ')[0]):x[1]==='flagship flag'));
  if(l.length)g.habits=Object.fromEntries(l);else delete g.habits;
}
// What was dealt and left in its row belongs nowhere any more.
export function noted(g){
  const h={...g.habits};for(const id of g.kit??[])delete h[id];
  for(const [at,s] of berthsOf(g))for(const id of s.modules)h[id]=[s===g.flag?0:s.id,at];
  g.habits=h;habitual(g);
}
// Those that are still in the row and have such a ship to go to: [module, ship], 0 for the
// flagship, in the order they are put there. Only on a free place, where it does something
// and is paid for. The brains go first, for the command they save.
// A place is a kind of ship in a row. A ship that stands in its own row again gets what is its
// own, and nothing else. For one that does not, best is another of its kind in that row (a gun
// that was behind cover is not to follow its destroyer to the front), then the ship itself, and
// last any of its kind. What was on one ship stays together, and no ship stands in for two.
// All ways to do it are weighed, so that nothing hangs on which card was dealt first.
const near={home:12,row:10,ship:6,kind:4};
// The search stops there with the best it has: the row is drawn at every change of the board.
const enough=1500;
export function asBefore(g){
  const l=kit(g).filter(c=>g.habits?.[c.id]).sort((a,b)=>(b.kind==='brain')-(a.kind==='brain')||a.id-b.id);if(!l.length||!all(g).length)return [];
  const h=structuredClone(g),on=berthsOf(h),was=id=>g.habits[id],own=n=>n?on.find(([,s])=>s!==h.flag&&s.id===n):on[0],out=[];
  const home=id=>{const [n,at]=was(id),b=own(n);return b&&(!n||b[0]===at)?b[1]:null;},dealt=(g.kit??[]).filter(was).sort((a,b)=>a-b),here=new Set(dealt.map(home));
  const places=id=>{
    const [n,at]=was(id),s=home(id),kind=at.split(' ')[0],mine=own(n)?.[1];if(s)return [[near.home,s]];
    return on.filter(([x,t])=>x.split(' ')[0]===kind&&(t===mine||!here.has(t))).map(([x,t])=>[x===at?near.row:t===mine?near.ship:near.kind,t]).sort((a,b)=>b[0]-a[0]);
  };
  // Which ship has what was on another (by its number and row), and for whom a ship stands in.
  const group=id=>was(id).join(' '),gone=new Map(),stands=new Map();
  const take=(id,s)=>{if(home(id)||gone.has(group(id)))return ()=>{};const had=stands.has(s);gone.set(group(id),s);stands.set(s,was(id)[0]);return ()=>{gone.delete(group(id));if(!had)stands.delete(s);};};
  const fits=(id,s)=>home(id)||(gone.get(group(id))??s)===s&&(stands.get(s)??was(id)[0])===was(id)[0];
  for(const id of dealt){const b=on.find(([,s])=>s.modules.includes(id));if(b&&places(id).some(([,s])=>s===b[1])&&fits(id,b[1]))take(id,b[1]);}
  // Over the command there is no battle, so what brings it down goes before all else.
  const left=()=>command(h)-used(h),score=sum=>sum-100*Math.max(0,-left());
  const best=(early=[])=>{
    // Last those that do nothing yet: they may, for a synergy, when the others are there.
    const todo=l.filter(c=>!out.some(([id])=>id===c.id)).map(c=>[c,places(c.id)]).filter(x=>x[1].length).map(([c,p])=>[c,p,c.kind==='brain'?0:early.includes(c)?1:p.every(([,s])=>idle(h,s,c,true))?3:2]).sort((a,b)=>a[2]-b[2]),plan=[];
    // The most that the rest can bring with so much command left (and what their brains save).
    const saves=todo.map((_,i)=>todo.slice(i).reduce((n,[c])=>n+(c.kind==='brain'?amount('brain',c.level):0),0)),whole=todo.reduce((n,[c])=>n+modCost(c.kind),0),rest=[Array(whole+1).fill(0)];
    for(const [c,p] of [...todo].reverse())rest.unshift(rest[0].map((n,f)=>f<modCost(c.kind)?n:Math.max(n,p[0][0]+rest[0][f-modCost(c.kind)])));
    const later=todo.map((_,i)=>new Set(todo.slice(i+1).map(([c])=>was(c.id)[0])));let most=score(0),top=[],steps=0;
    const go=(i,sum)=>{
      const now=score(sum);if(now>most){most=now;top=[...plan];}
      const free=left()+saves[i];
      if(i===todo.length||++steps>enough||sum+rest[i][Math.max(0,Math.min(whole,free))]-100*Math.max(0,-free)<=most)return;
      const [c,to]=todo[i],tried=new Set();
      for(const [v,s] of to){
        if(!fits(c.id,s)||!room(h,s,c.kind))continue;
        // Of ships that are alike, with the same on board, one is enough to try.
        const alike=JSON.stringify([v,later[i].has(s.id)?s.id:0,stands.get(s),on.find(b=>b[1]===s)[0],s.modules.map(id=>[card(h,id).kind,card(h,id).level])]);if(tried.has(alike))continue;tried.add(alike);
        if(!pays(h,c,s)||idle(h,s,c,true))continue;
        const undo=take(c.id,s);fit(h,c.id,s);plan.push([c,s]);go(i+1,sum+v);plan.pop();s.modules.pop();undo();
      }
      go(i+1,sum);
    };
    go(0,0);return {most,top,over:todo.map(([c])=>c).filter(c=>!top.some(x=>x[0]===c))};
  };
  // One can do something only when another is there, as for a synergy: once more, as long as it helps.
  // And what was left goes first in a second try, since some only do something before the others.
  const better=()=>{const a=best(),b=a.top.length&&a.over.length?best(a.over):a;return (b.most>a.most?b:a).top;};
  for(let top;(top=better()).length;)for(const [c,s] of top){take(c.id,s);fit(h,c.id,s);out.push([c.id,s===h.flag?0:s.id]);}
  return out;
}
// The fleet as it would fight: as it stands, or as it would be put when nothing
// has been played yet.
// Some hands of the whole deck, as Auto would play them. They are the same as long
// as the deck is, so that an upgrade shows and the luck of the deal does not.
export function samples(g,n=8){
  const ids=deck(g).map(c=>c.id).sort((a,b)=>a-b),mods=modules(g).map(c=>c.id).sort((a,b)=>a-b),size=handSize(g),pin=ids.includes(g.pin)?g.pin:null,none={front:Array(seats.front).fill(null),back:Array(seats.back).fill(null),wings:Array(seats.wings).fill(null)};
  return Array.from({length:n},(_,i)=>{
    const rng=dice(977+i),l=ids.filter(id=>id!==pin).map(id=>[rng(),id]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
    const h={...g,...none,cards:g.cards.filter(c=>!c.lent),uid:1e6,pile:[],rest:[],hand:[...(pin?[pin]:[]),...l].slice(0,size)};h.kit=mods.map(id=>[rng(),id]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).slice(0,kitSize(g));fill(h);return fleet({...h,...suggest(h,h.hand,h.kit,false)});
  });
}
export const likely=g=>all(g).length?g:{...g,...suggest(g)};
// The same, but as the crew really lines up: without the modules, which are yours to place.
// What a victory costs, on average: how many ships fall in one, and the scrap that makes the
// fleet whole again. It counts as fallen does. fates is kept by wins (combat.js), a is the
// fleet. Nothing when nobody wins. fell is the share of the victories in which none, one,
// two ... of your ships fall: one on average can be none or four.
export function toll(g,fates,a){
  const list=Object.entries(fates.gone??{}),won=list.reduce((n,[,k])=>n+k,0);if(!won)return null;
  const own=new Map(),half=c=>cards[c.kind].type==='ship'?repairPrice(g,{kind:c.kind,level:c.level,hurt:rebuilt}):0,fell=[0];let ships=0,sum=0;
  for(const [row,l] of [['front',a.front],['back',a.back],['wing',a.wings]])l.forEach((c,i)=>{if(c)own.set(row+i,c);});
  // A reserve that only stood in for a sample (samples) is no card of this game.
  const lent=c=>{const x=card(g,c.id);return !x||!!x.lent;},mine=c=>c&&!lent(c)&&!(holds(g,'deck')&&cards[c.kind].type==='wing');
  for(const [key,k] of list){
    const at=key?key.split(' '):[],gone=at.map(p=>own.get(p)).filter(mine).sort((x,y)=>rebuildPrice(g,y)-rebuildPrice(g,x));
    if(holds(g,'yards')){sum+=k*gone.reduce((n,c)=>n+half(c),0);continue;}
    if(gone.length&&[...own].some(([p,c])=>c.kind==='medic'&&!at.includes(p)))sum+=k*half(gone.shift());
    const n=gone.filter(c=>cards[c.kind].type==='ship').length;fell[n]=(fell[n]??0)+k/won;
    for(const c of gone){ships+=k*(cards[c.kind].type==='ship');sum+=k*(rebuildPrice(g,c)+half(c));}
  }
  for(const [p,c] of [['flag0',a.flag],...own]){
    const f=fates[p];if(!f?.home||p.startsWith('wing')||p!=='flag0'&&lent(c))continue;
    const of=p==='flag0'?{level:c.level}:{kind:c.kind,level:c.level},price=hurt=>repairPrice(g,{...of,hurt});
    sum+=f.home*Math.max(0,price(brings(g,{hp:f.hull/f.home,max:1}))-price(c.hurt??0));
  }
  return {ships:ships/won,scrap:Math.round(sum/won),fell:holds(g,'yards')?[1]:Array.from(fell,x=>x??0)};
}
// Everything beside the two fleets that this depends on.
export const rates=g=>[repairPrice(g,{kind:'battleship',level:9,hurt:.5}),rebuildPrice(g,{kind:'battleship',level:9}),rebuildPrice(g,{kind:'fighters',level:9}),brings(g,{hp:1,max:2}),holds(g,'yards'),holds(g,'deck'),g.cards.filter(c=>c.lent).map(c=>c.id)];
export function lined(g,ward){if(all(g).length)return g;const h=structuredClone(g);auto(h,false,ward);return h;}
// Some hands this deck could give.
export function hands(g,n){
  return Array.from({length:n},()=>{const all=shuffled(deck(g).map(c=>c.id)),ids=[...all.filter(id=>id===g.pin),...all.filter(id=>id!==g.pin)].slice(0,handSize(g)),h={...g,cards:[...g.cards],hand:ids,pile:[],rest:[],kit:shuffled(modules(g).map(c=>c.id)).slice(0,kitSize(g))};fill(h);return fleet({...h,...suggest(h,h.hand,h.kit,false)});});
}
// Where everything stands, without what the cards themselves have become. A
// step back therefore keeps the upgrades made in between.
export function layout(g){
  return {flag:[...g.flag.modules],...Object.fromEntries(Object.keys(seats).map(r=>[r,g[r].map(s=>s&&s.id)])),fits:Object.fromEntries(g.cards.filter(isShip).map(c=>[c.id,[...c.modules]]))};
}
export function arrange(g,to){
  const dealt=l=>l.filter(id=>g.kit?.includes(id));g.flag.modules=dealt(to.flag);
  for(const c of g.cards)if(isShip(c)&&to.fits[c.id])c.modules=dealt(to.fits[c.id]);
  for(const r of Object.keys(seats))g[r]=to[r].map(id=>id&&g.hand.includes(id)?seatFor(g,id):null);
}
export function remember(g){g.was=layout(g);delete g.redo;}
// The last change and what it replaced trade places, so that the two fleets
// can be compared.
export function undo(g){
  if(!g.was)return false;
  const was=g.was;g.was=layout(g);arrange(g,was);
  if(g.redo)delete g.redo;else g.redo=true;
  return true;
}
export function settled(g){delete g.was;delete g.redo;}
export function price(g,{kind='flagship',level}){return done(kind,level)?Infinity:Math.round(upgradeCost(kind,level)*(holds(g,'yards')?115:100)/100*(1-star(g,'upgrade')));}
export function upgrade(g,c){
  const cost=price(g,c);
  if(g.scrap<cost)return false;
  g.scrap-=cost;c.level++;return true;
}
// What the rank makes of the flagships.
export const grown=g=>({hull:hullAt(rank(g))*(faces(g,'scars')?hard.hull:1),big:sizeAt(rank(g))});
// ---- the workshop ---------------------------------------------------------
// What scrap is for besides upgrades and rebuilt ships.
// One more command, dearer every time. With the largest ship for every card in the hand
// there is nothing more to command.
export const fullBoard=g=>{
  const n=handSize(g),ships=Math.min(n,seats.front+seats.back);
  return ships*costIn(g,'battleship')+Math.min(n-ships,seats.wings)*Math.max(costIn(g,'fighters'),costIn(g,'bombers'));
};
export const starPrice=g=>command(g)>=fullBoard(g)?Infinity:Math.round(80*1.35**(g.bought??0)/5)*5;
export function buyStar(g){
  const p=starPrice(g);if(g.scrap<p)return false;
  g.scrap-=p;g.bought=(g.bought??0)+1;g.extra=(g.extra??0)+1;return true;
}
// Other cards to pick from after a battle. The price doubles each time.
export const redrawPrice=g=>Math.max(5,Math.round(spoils(g.gifts.at,true)*.12))*2**(g.gifts.turns??0);
export function redraw(g,rng){
  const p=redrawPrice(g),{at,kind,won,picks}=g.gifts;rng??=luck(g,'prize',at,won,(g.gifts.turns??0)+1);if(g.scrap<p)return false;
  g.scrap-=p;g.gifts.turns=(g.gifts.turns??0)+1;
  picks[0]=rewards(g,at,{kind,won,rng,not:picks[0]}).picks[0];return true;
}
export function fleet(g){
  const mods=seat=>seat.modules.map(id=>card(g,id)).map(c=>({kind:c.kind,level:c.level}));
  const unit=(seat,slot)=>seat&&{kind:card(g,seat.id).kind,level:card(g,seat.id).level,hurt:card(g,seat.id).hurt??0,id:seat.id,modules:mods(seat),slot};
  // Unsinkable works once in a war.
  const x=lab(g),stars=x.last&&g.run?.spared?{...x,last:0}:x;
  return {...me,...grown(g),combos:true,tech:stars,doctrines:g.doctrines??[],flag:{kind:'flagship',level:g.flag.level,hurt:g.flag.hurt??0,modules:mods(g.flag)},
    front:g.front.map(unit),back:g.back.map(unit),wings:g.wings.map(unit)};
}
// Somebody on the map, written down as {n,kind,of,level}.
export const met=f=>{const e=enemyFleet(f.n,f.level,f);return {...e,name:f.raid?'Raiders':e.name,hull:f.hull??e.hull};};
// The one the fleet is heading for, or the boss of the sector.
export function enemy(g){
  const m=realm(g),f=target(g);
  return met(f??guardOf(g,boss(m)));
}
const draw=(list,n,rng,not=[])=>{
  const out=[],last=list.filter(k=>not.includes(k[0]));list=list.filter(k=>!not.includes(k[0]));
  while(out.length<n&&(list.length||last.length)){
    if(!list.length)list=last.splice(0);
    let sum=list.reduce((s,k)=>s+k[1],0)*rng(),i=0;
    while(i<list.length-1&&(sum-=list[i][1])>0)i++;
    out.push(list.splice(i,1)[0][0]);
  }
  return out;
};
export const cardLevel=n=>1+Math.floor(n/5.5);
// What you may choose from after winning at step n (from 0): one of three ships,
// some of them with modules on board. Every third battle, an elite and a boss
// leave a module card as well. won is how many battles were won before this
// one. not is what lay there before, when other cards have been paid for.
// Shown for certain once, when their time comes.
export const firsts=['brain','cloak','decoys'];
export function offer(g,kind,n,level,rng=Math.random,lucky=0){
  const slots=cards[kind].slots??0,mods=[];
  const chance=Math.min(.9,.25+.07*n+lucky);
  while(mods.length<slots&&rng()<chance*(mods.length?.45:1)){
    const list=Object.keys(cards).filter(k=>cards[k].type==='module'&&found(g.records,k)&&suits(k,kind)&&!mods.includes(k)&&(n>=4||cards[k].rarity<3)&&(!['hangar','pathfinder'].includes(k)||useful(g,k))&&k!=='brain');
    mods.push(draw(list.map(k=>[k,[0,3,2.4,1][cards[k].rarity]*(cards[k].on&&cards[k].on!=='any'?2:1)*lean(g,k)]),1,rng)[0]);
  }
  return {kind,level,mods};
}
// Every third win brings a module to pick as well, and so do elites and bosses.
// How many wins it is until the next one that does by itself.
const extra=n=>n%3===1;
export function moduleIn(g){let k=0;while(!extra((g.run?.wins??0)+k))k++;return k+1;}
// Head hunters: the other ship an elite gives.
const second=(g,{won,level,at,picks:[l]},rng=luck(g,'second',at,won))=>draw(['destroyer','cruiser','fighters','bombers','medic','battleship',...(useful(g,'carrier')?['carrier']:[])].map(k=>[k,l.some(o=>o.kind===k)?.2:2]),faces(g,'few')?2:3,rng).map(k=>offer(g,k,won,level,rng,.2));
// One less to choose from. What is there for certain stays.
const fewer=(l,medic)=>{const i=l.findLastIndex(x=>!firsts.includes(x)&&!(medic&&x.kind==='medic'));l.splice(i<0?l.findLastIndex(x=>x!=='brain'):i,1);};
export function rewards(g,at,{kind=usual(at).kind,won=at,rng=luck(g,'prize',at,won,kind),not}={}){
  const boss=kind==='boss',elite=kind==='elite',level=cardLevel(at)+(elite?1:0),n=won;
  const kinds=n===0&&!not?['cruiser','destroyer','bombers']:
    draw([['destroyer',n<4?2:1],['cruiser',4],['fighters',2],['bombers',n>=2?2.5:1],['medic',n>=1?2.5:0],['battleship',n>=4?4:n>=1?2.5:0],['carrier',n>=2&&useful(g,'carrier')?1.5:0]].map(([k,w])=>[k,w*lean(g,k)]).filter(k=>k[1]),3,rng,not?.map(o=>o.kind));
  // The repair ship is on offer once the first ships have been lost.
  if(n===1&&!not&&!kinds.includes('medic'))kinds[2]='medic';
  // What is common comes better equipped.
  const ships=kinds.map(k=>offer(g,k,n,level,rng,(cards[k].rarity===1?.25:0)+(elite||boss?.2:0)));
  if(n===0&&!not){ships[0].mods=g.blueprint?[]:['armour'];ships[1].mods=g.blueprint?[]:['rail'];ships[2].mods=[];}
  if(faces(g,'few'))fewer(ships,n===1);
  const first=[ships],taught=teach(g,kind,rng),more=taught?{doctrines:taught}:{};
  if(elite&&holds(g,'hunters'))first.push(second(g,{won:n,level,at,picks:first},rng));
  if(!(boss||elite||extra(n)))return {level,at,kind,won,picks:first};
  const wings=g.cards?.some(c=>cards[c.kind].type==='wing'),rare=n>=4;
  const modules=n===1?['shield','ion','torpedo']:
    boss||elite?draw([['swarm',1],['prism',1],['gravity',1],['brain',1],['cloak',1],...['vortex','shard'].filter(k=>found(g.records,k)).map(k=>[k,1]),...(elite?[['loader',1],['repair',1],['lance',1],['driver',1],['arc',1]]:[])],3,rng):
    draw(Object.keys(cards).filter(k=>cards[k].type==='module'&&useful(g,k)&&(rare||cards[k].rarity<3)).map(k=>[k,[0,n<5?4:2,3,1.6][cards[k].rarity]*lean(g,k)]),3,rng);
  if(faces(g,'few'))fewer(modules);
  // Each of these shows itself once: command is short, the first enemy that has
  // one comes, and whoever has a wing gets to see that it carries modules too.
  for(const [k,from,ok] of [['brain',3,true],['cloak',4,true],['decoys',3,wings]])if(n>=from&&ok&&!g.seen?.[k]&&!modules.includes(k)){let i=modules.findIndex(m=>!firsts.includes(m)||g.seen?.[m]);if(i<0)i=modules.findLastIndex(m=>firsts.indexOf(m)>firsts.indexOf(k));if(i>=0)modules[i]=k;}
  return {level,at,kind,won,picks:[...first,modules],...more};
}
// The prize was settled before the ships that fell. A module nobody can carry any
// longer gives way to another.
export function suited(g,rng=luck(g,'suited',g.best)){
  const list=g.gifts?.picks[0];if(!list||typeof list[0]==='object')return;
  list.forEach((k,i)=>{if(useful(g,k))return;const other=draw(Object.keys(cards).filter(x=>cards[x].type==='module'&&useful(g,x)&&cards[x].rarity<=cards[k].rarity&&!list.includes(x)).map(x=>[x,1]),1,rng)[0];if(other)list[i]=other;});
}
// What a boss has just given up lies among what there is to choose from.
export function feature(g,keys){
  const at=g.gifts;if(!at)return;
  for(const k of keys){
    if(!cards[k])continue;
    if(cards[k].type!=='module')at.picks[0][Math.max(0,at.picks[0].findIndex(o=>o.kind===k))]=offer(g,k,at.won,at.level,luck(g,'feature',at.at,k),.2);
    else{const l=at.picks.findLast(l=>typeof l[0]==='string');if(l&&!l.includes(k))l[0]=k;}
  }
}
// To take none of them pays a little.
export const passPay=g=>Math.round(spoils(g.gifts.at,true,g.gifts.kind)*.4);
export function pass(g){const got=passPay(g);g.scrap+=got;return got;}
// What a battle brings home.
export const earns=(g,n,won,kind)=>Math.round(spoils(n,won,kind)*(holds(g,'raider')?1.5:1)*(holds(g,'frontier')?.85:1)*(1+star(g,'scrap.win')));
export const spoils=(n,won,kind='fight')=>Math.round(won?(12+3.6*n)*(kind==='fight'?1:1.6):8+2.4*n);
const natural=n=>Number.isSafeInteger(n)&&n>=0;
function validWar(w,daily){
  if(!w||typeof w.won!=='boolean'||typeof w.admiral!=='string'||!Object.hasOwn(admirals,w.admiral))return false;
  if(![w.at,w.reached,w.fights,w.wins,w.kills,w.bosses,w.rank].every(natural)||!Number.isFinite(new Date(w.at).getTime())||w.reached>=legs*acts.length||
    w.wins>w.fights||w.bosses>acts.length||w.rank>=ranks.length)return false;
  if(daily){
    if('danger' in w||!isDay(w.daily)||today(Date.parse(w.daily))!==w.daily)return false;
  }else if('daily' in w||!natural(w.danger)||w.danger>levels)return false;
  return true;
}
// An old card can disappear without taking its war with it.
function warStyle(s){
  if(!s||typeof s.key!=='string')return null;
  if(s.kind==='card'&&Object.hasOwn(cards,s.key))return s;
  if((s.kind==='synergy'||s.kind==='blueprint')&&Object.hasOwn(combos,s.key))return s;
  return null;
}

// A saved fleet may only hold what the rules allow. Anything else goes back
// to the deck.
export function mend(g){
  // A freighter is nobody's card.
  g.cards=g.cards.filter(c=>cards[c.kind]&&!cards[c.kind].guest);if(g.news!==undefined&&!Array.isArray(g.news))g.news=[];
  if(!(g.xp>=0))g.xp=earned(g.best);
  let before=false;const far=Math.max(g.records?.far??0,g.best??0,g.battle??0);
  // A game from before the war had an end goes on with as many bosses beaten,
  // but never closer to the end than the last act before it.
  if(!Array.isArray(g.route)||g.route.length!==acts.length||g.route.some((p,i)=>!acts[i].includes(p))){
    const old=Math.floor(g.battle/legs),act=Math.min(old,last-1);
    g.route=draft(luck(g,'route'));if(acts[act].includes(old))g.route[act]=old;
    before=true;delete g.map;if(g.battle){g.battle=g.best=act*legs+(old?0:g.battle%legs);g.maps=act;}
  }
  if(!g.records||typeof g.records!=='object'||Array.isArray(g.records))g.records={};
  // Everything is open in a daily run, and only there has a game dangers of its own.
  if(isDay(g.daily)){g.records.all=true;if(!Array.isArray(g.twists)||dangers.filter(d=>g.twists.includes(d.key)).length!==2)g.twists=plan(g.daily).twists;}else{delete g.daily;delete g.twists;delete g.records.all;}
  // Which maps were flown lately, so that the next is another (charts.js).
  for(const [at,key,n] of [[g,'flown',5],[g.records,'shapes',8]])if(at[key]!==undefined){const l=(Array.isArray(at[key])?at[key]:[]).filter(k=>typeof k==='string'&&Object.hasOwn(shapes,k)).slice(-n);if(l.length)at[key]=l;else delete at[key];}
  if('history' in g.records){
    const rows=g.records.history;
    g.records.history=Array.isArray(rows)?rows.filter(w=>validWar(w,g.daily)).slice(0,warLimit).map(w=>({...w,style:warStyle(w.style)})):[];
  }
  if(g.run?.styles!==undefined)g.run.styles=Object.fromEntries(Object.entries(g.run.styles??{}).filter(([k,n])=>Object.hasOwn(combos,k)&&natural(n)));
  // A boss that fell before there were levels counts as well.
  if(!('beat' in g.records)&&far>=legs)g.records.beat={home:0};
  for(const key of ['beat','won'])if(key in g.records)g.records[key]=Object.fromEntries(Object.entries(g.records[key]??{}).filter(([k,n])=>Object.hasOwn(admirals,k)&&Number.isInteger(n)&&n>=0&&n<=levels));
  // What any boss had opened stays open. How far a war without an end went says
  // nothing about this one.
  if(before){const n=Math.max(-1,...Object.values(g.records.beat??{}))+1;if(n)g.records.open=Math.min(levels,n);delete g.records.far;}
  if('open' in g.records&&!(Number.isInteger(g.records.open)&&g.records.open>0&&g.records.open<=levels))delete g.records.open;
  // A war goes on as it began, also when the tree has been reset since.
  if(g.daily||typeof g.blueprint!=='string'||!Object.hasOwn(branches,g.blueprint))delete g.blueprint;
  // Nobody leads a game, or fights at a danger, that is not open.
  if(admiralOf(g)==='home'||!unlocked(g.records,g.admiral))delete g.admiral;g.danger=Number.isInteger(g.danger)?Math.min(openTo(g.records),g.danger):0;if(!(g.danger>0))delete g.danger;
  if(g.twists!==undefined)g.twists=dangers.map(d=>d.key).filter(k=>Array.isArray(g.twists)&&g.twists.includes(k));
  if(g.run){const {cores,found:l}=g.run;if(!(Number.isInteger(cores)&&cores>0))delete g.run.cores;if(Array.isArray(l))g.run.found=l.filter(k=>typeof k==='string'&&Object.hasOwn(branches,k));else delete g.run.found;}
  g.run??={fights:g.records.fights??0,wins:g.records.wins??0,kills:g.records.kills??0};g.music??=true;const due=!!g.map?.cells&&placed(g.map,!!(g.fight||g.over));
  // The page that says it is over explains the battle that was lost, so its aim stands.
  if(g.over?.then?.was?.map?.cells)placed(g.over.then.was.map,true);
  // What is read back has lost that a ship on the board and its card share one list.
  {const h=g.over?.then?.was;if(h?.cards)for(const r of Object.keys(seats))h[r]=(h[r]??[]).map(s=>s&&(card(h,s.id)?.modules?seatFor(h,s.id):s));}
  for(const c of [g.flag,...g.cards])if(c.hurt!==undefined){if(c===g.flag||cards[c.kind].type==='ship')wound(c,+c.hurt||0);else delete c.hurt;}
  const seen=new Set(),known=id=>Number.isSafeInteger(id)&&!seen.has(id)&&card(g,id);
  const fits=(list,n,on)=>(Array.isArray(list)?list:[]).filter(id=>{const c=known(id);if(n<=0||!c||isShip(c)||!suits(c.kind,on))return false;seen.add(id);n--;return true;});
  tidy(g.records);
  const laws=l=>[...new Set(Array.isArray(l)?l:[])].filter(k=>typeof k==='string'&&Object.hasOwn(doctrines,k)&&(!doctrines[k].own||k===rule)&&(found(g.records,k)||g.doctrines?.includes(k))),{rule}=admirals[admiralOf(g)];
  g.doctrines=laws(rule?[rule,...(Array.isArray(g.doctrines)?g.doctrines:[])]:g.doctrines);
  for(const c of [g.flag,...g.cards])if(!(c.level>=1))c.level=1;
  if(g.gifts&&typeof g.gifts!=='object')g.gifts=null;
  if(g.taught&&g.gifts?.kind==='elite')delete g.gifts.doctrines;
  if(g.gifts?.doctrines){const l=laws(g.gifts.doctrines).filter(k=>!holds(g,k)).slice(0,3);if(l.length)g.gifts.doctrines=l;else delete g.gifts.doctrines;}
  // Nor is anything on offer that has not been found.
  const real=k=>typeof k==='string'&&Object.hasOwn(cards,k)&&k!=='flagship'&&!cards[k].guest&&found(g.records,k),loose=k=>real(k)&&cards[k].type==='module';
  const card_=o=>{
    if(!o||typeof o!=='object'||!real(o.kind))return false;
    o.level=o.level>=1?+o.level:1;if(o.mods!==undefined)o.mods=(Array.isArray(o.mods)?o.mods:[]).filter(k=>loose(k)&&suits(k,o.kind)).slice(0,cards[o.kind].slots??0);
    return true;
  };
  if(g.gifts&&(typeof g.gifts!=='object'||Array.isArray(g.gifts)))g.gifts=null;
  if(g.gifts){
    // A list is of ships or of modules, never both.
    g.gifts.picks=(Array.isArray(g.gifts.picks)?g.gifts.picks:[]).map(l=>{l=Array.isArray(l)?l:[];const ships=l.filter(o=>card_(o)&&isShip(o));return ships.length?ships:l.filter(loose);}).filter(l=>l.length);
    if(!g.gifts.picks.length&&!g.gifts.doctrines)g.gifts=null;
  }
  if(g.map?.stop?.stock!==undefined)g.map.stop.stock=(Array.isArray(g.map.stop.stock)?g.map.stop.stock:[]).filter(card_);for(const x of g.map?.stop?.stock??[])if(!(x.off>0&&x.off<=.5))delete x.off;
  g.flag.modules=fits(g.flag.modules,flagSlots(g),'flagship');
  for(const c of g.cards)if(isShip(c))c.modules=fits(c.modules,cards[c.kind].slots??0,c.kind);
  // Every ship is in one of the three, or down.
  const at=new Set();
  for(const k of ['hand','pile','rest'])g[k]=(Array.isArray(g[k])?g[k]:[]).filter(id=>{const c=card(g,id);if(!c||!isShip(c)||c.down||at.has(id))return false;at.add(id);return true;});
  for(const c of g.cards)if(isShip(c)&&!c.down&&!at.has(c.id))g.rest.push(c.id);
  if(g.pin&&!card(g,g.pin))delete g.pin;
  if('habits' in g)habitual(g);if('unplayed' in g&&g.unplayed!==1)delete g.unplayed;
  if(g.order)lay(g,Array.isArray(g.order)?g.order:[]);if(g.racks)rack(g,Array.isArray(g.racks)?g.racks:[]);if(g.view!=='list'&&g.view!=='cards')delete g.view;
  if(g.fresh)g.fresh=Array.isArray(g.fresh)?g.fresh.filter(id=>at.has(id)||card(g,id)&&!isShip(card(g,id))):undefined;
  const on=new Set();
  for(const r of Object.keys(seats))g[r]=Array.from({length:seats[r]},(_,i)=>{
    const id=g[r]?.[i]?.id;if(!g.hand.includes(id)||on.has(id)||!rowsFor(card(g,id).kind).includes(r))return null;
    on.add(id);return seatFor(g,id);});
  // Modules lie on what is on the board, and only those that were dealt. Before they
  // were cards they stayed on their ships. A battle that had begun is fought like
  // that, also when it is over the command, and otherwise all of them go to the pile.
  const out=new Set(all(g).map(s=>s.id)),dealt=Array.isArray(g.kit);for(const c of g.cards)if(isShip(c)&&!out.has(c.id))c.modules.splice(0);
  if(dealt)g.kit=g.kit.filter((id,i,l)=>l.indexOf(id)===i&&card(g,id)&&!isShip(card(g,id))).slice(0,g.fight?.old||g.over?.old?99:kitSize(g));
  // The same goes for a game that ended: its last battle can be watched again.
  else if(g.fight||g.over){(g.fight??g.over).old=1;g.kit=[g.flag,...all(g)].flatMap(s=>s.modules);settled(g);}
  else{bare(g);settled(g);if(g.spent)g.kit=[];else supply(g);}
  for(const s of [g.flag,...g.cards])if(s.modules)s.modules.splice(0,s.modules.length,...s.modules.filter(id=>g.kit.includes(id)));
  // A step back is only worth keeping when it is about the same cards.
  if(g.was&&!(g.was.fits&&g.was.flag))settled(g);
  if(due)owed(g);
  return g;
}
// The systems that are held pay by the hour while you are away.
export const rate=g=>g.best?income(g):0;
export const limit=8;
// A daily run does not wait for anybody's clock.
export function salvage(g,now){
  if(g.daily||!g.away||!g.best)return 0;
  return Math.floor(Math.min(limit,Math.max(0,now-g.away)/3.6e6)*rate(g));
}
