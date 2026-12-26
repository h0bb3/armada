import {cards,amount,done,suits,upgradeCost,enemyFleet,wrecked,damaged,usual} from './cards.js';
import {rankOf,slotsAt,sizeAt,hullAt,earned,legs} from './career.js';
import {cost} from './way.js';
import {placed,target,realm,guardOf,income,holds} from './realm.js';

// What the player owns and what may be done with it. No pictures here, so the
// balance test can play the whole campaign in Node.
export const seats={front:4,back:3,wings:2};
export const loadoutCount=3;
export const me={family:0,light:'#86c6f4',name:'Your fleet'};
export function fresh(){
  const g={v:1,battle:0,best:0,xp:0,records:{},scrap:0,uid:0,cards:[],tries:0,seen:{},away:0,sound:true,music:true,steps:legs,
    flag:{level:1,modules:[]},front:[null,null,null,null],back:[null,null,null],wings:[null,null],loadouts:Array(loadoutCount).fill(null)};
  give(g,'destroyer');
  return g;
}
export function give(g,kind,level=1){const c={id:++g.uid,kind,level};g.cards.push(c);return c;}
export const card=(g,id)=>g.cards.find(c=>c.id===id);
// Two steps of three let you command one more, until every place is filled.
// Every fleet after the first brings a little of its own.
export const perFleet=4;
export const command=g=>4+Math.min(Math.ceil(g.best*2/3),14)+(g.extra??0)+perFleet*((g.posts?.length??1)-1);
// Larger maps have more than one fleet (realm.js). The board is one of them,
// g.post, and what the others hold is neither in the hand nor free.
export const posted=g=>g.posts?g.posts.flatMap((p,i)=>p&&i!==g.post?[...p.front,...p.back,...p.wings].filter(Boolean):[]):[];
export const postedFlag=g=>g.posts?g.posts.flatMap((p,i)=>p&&i!==g.post?p.flag:[]):[];
export const station=g=>!!g.posts&&g.post!==g.flagAt; // led by a smaller ship, not by the flagship
export const all=g=>[...g.front,...g.back,...g.wings].filter(Boolean);
// What a ship or a wing takes of it. A battle brain on board makes that less.
export const fullCost=(g,seat)=>cards[card(g,seat.id).kind].cost;
export const costOf=(g,seat)=>Math.max(0,fullCost(g,seat)-seat.modules.map(id=>card(g,id)).reduce((n,c)=>n+(c.kind==='brain'?amount('brain',c.level):0),0));
export const used=g=>[...all(g),...posted(g)].reduce((n,s)=>n+costOf(g,s),0);
export const saved=g=>all(g).reduce((n,s)=>n+fullCost(g,s)-costOf(g,s),0);
// While it is put together a fleet may take more command than there is. It
// just cannot fight like that.
export const over=g=>Math.max(0,used(g)-command(g));
// One module for another, in the same slot.
export const swapped=(seat,out,id)=>seat.modules.map(m=>m===out?id:m);
export function swap(g,seat,out,id){seat.modules=swapped(seat,out,id);}
export function hand(g){
  const out=new Set([...g.flag.modules,...postedFlag(g),...[...all(g),...posted(g)].flatMap(s=>[s.id,...s.modules])]);
  return g.cards.filter(c=>!out.has(c.id));
}
export const rank=g=>rankOf(g.xp);
// A ship that leads another fleet has the slots of a flagship, but none of
// those that come with rank.
const flagshipSlots=g=>cards.flagship.slots+slotsAt(rank(g));
const slotsIn=(g,f)=>!g.posts||f===g.flagAt?flagshipSlots(g):cards.flagship.slots;
export const flagSlots=g=>slotsIn(g,g.post);
const kindOf=(g,seat)=>seat===g.flag?'flagship':card(g,seat.id).kind;
export const sockets=(g,seat)=>seat===g.flag?flagSlots(g):cards[kindOf(g,seat)].slots??0;
export const free=(g,seat)=>sockets(g,seat)-seat.modules.length;
// Not every module goes everywhere, and some are only for wings.
export const carries=(g,seat,kind)=>sockets(g,seat)>0&&suits(kind,kindOf(g,seat));
export const room=(g,seat,kind)=>carries(g,seat,kind)&&free(g,seat)>0;
// Whether there is anything at all to put it on.
export const useful=(g,kind)=>kind==='hangar'?useful(g,'decoys'):cards[kind].type!=='module'||!cards[kind].on||cards[kind].on==='any'||!!g.cards?.some(c=>suits(kind,c.kind));
export function rowsFor(kind){return cards[kind].type==='wing'?['wings']:['front','back'];}
// The row it stood in comes first, when it comes from another fleet.
export function firstSeat(g,kind,from){
  for(const row of rowsFor(kind).sort((a,b)=>(b===from)-(a===from))){
    // The middle of a row is where ships look and work best.
    const order=row==='front'?[1,2,0,3]:row==='back'?[1,0,2]:[0,1];
    const i=order.find(i=>!g[row][i]);
    if(i!==undefined)return {row,i};
  }
  return null;
}
export const affordable=(g,kind)=>used(g)+cards[kind].cost<=command(g);
export function place(g,id,row,i){g[row][i]={id,modules:[]};}
export function fit(g,id,seat){seat.modules.push(id);}
export function lift(g,row,i,f){of(g,f)[row][i]=null;}
// A place in any of the fleets is {f,row,i}, and without f it is on the board.
const of=(g,f)=>!g.posts||f===undefined||f===g.post?g:g.posts[f];
export const seatOf=(g,{f,row,i})=>of(g,f)[row][i];
// What stands in two places changes places, with every module on board. The
// places may be in two fleets. All fleets share the command, so it stays the same.
export function exchange(g,a,b){const x=seatOf(g,a);of(g,a.f)[a.row][a.i]=seatOf(g,b);of(g,b.f)[b.row][b.i]=x;}
// One ship for another in the same place. It takes over the modules it has
// slots for, the battle brain before the rest. The others go to the hand with
// the old ship. Returns what went there.
export function trade(g,id,row,i){
  const old=g[row][i];place(g,id,row,i);
  if(!old)return [];
  const brain=m=>card(g,m).kind==='brain',list=old.modules.filter(m=>suits(card(g,m).kind,card(g,id).kind)).sort((a,b)=>brain(b)-brain(a)).slice(0,cards[card(g,id).kind].slots??0);
  g[row][i].modules=old.modules.filter(m=>list.includes(m));
  return [old.id,...old.modules.filter(m=>!list.includes(m))];
}
// A ship taken apart for good, from its place or from the hand. It always pays
// a little, and a part of what its level costs, but never as much as a new one.
// What it carried goes to the hand.
export const hulk=5;
export const worth=c=>Math.max(hulk,Math.round(Math.min(hulk+.4*Array.from({length:c.level-1},(_,i)=>upgradeCost(c.kind,i+1)).reduce((a,b)=>a+b,0),.6*cost(c.kind,c.level))));
export function dismantle(g,c){const got=worth(c);scrapped(g,c);g.scrap+=got;return got;}
export function scrapped(g,c){
  for(const row of ['front','back','wings'])g[row].forEach((s,i)=>{if(s?.id===c.id)lift(g,row,i);});
  for(const p of g.posts??[])if(p){for(const row of ['front','back','wings'])p[row]=p[row].map(s=>s?.id===c.id?null:s);p.flag=p.flag.filter(id=>id!==c.id);}
  for(const s of [g.flag,...all(g),...posted(g)])s.modules=s.modules.filter(id=>id!==c.id);
  g.cards.splice(g.cards.indexOf(c),1);settled(g);
}
// Where everything stands, without what the cards themselves have become. A
// step back therefore keeps the upgrades and repairs made in between.
function positions(p,flag){
  const copy=s=>s&&{id:s.id,modules:[...s.modules]};
  return {flag:[...flag],front:p.front.map(copy),back:p.back.map(copy),wings:p.wings.map(copy)};
}
export function layout(g){
  // With several fleets it is all of them, for a ship may have changed fleets.
  return g.posts?{fleets:g.posts.map((p,f)=>f===g.post?positions(g,g.flag.modules):positions(p,p.flag))}:positions(g,g.flag.modules);
}
function arrange(g,to){
  (to.fleets??[to]).forEach(({flag,front,back,wings},f)=>{
    if(to.fleets&&f!==g.post)g.posts[f]={flag,front,back,wings};
    else{g.flag.modules=flag;Object.assign(g,{front,back,wings});}
  });
}
export function remember(g){g.was=layout(g);delete g.redo;}
// The last change and what it replaced trade places, so that the two fleets
// can be compared. What is not in a place is in the hand.
export function undo(g){
  if(!g.was)return false;
  const was=g.was;g.was=layout(g);arrange(g,was);
  if(g.redo)delete g.redo;else g.redo=true;
  return true;
}
export function settled(g){
  delete g.was;delete g.redo;
  // Selling, scrapping and merging all end here. Drop the lost ids now.
  if(g.loadouts?.some(Boolean))mendLoadouts(g);
}

// Each slot remembers just the fleet on the board. The same card may belong
// to several plans, but only to one place within each of them.
const slot=i=>Number.isInteger(i)&&i>=0&&i<loadoutCount;
export function saveLoadout(g,i){
  if(!slot(i))return;
  const p=positions(g,g.flag.modules);
  // What the leader of another fleet carries is no order for the flagship.
  if(station(g))p.led=true;
  g.loadouts[i]=p;
}
export function clearLoadout(g,i){if(slot(i))g.loadouts[i]=null;}

// Only the cards themselves can disappear for good. A ship in another fleet,
// or a flagship module on a page without the flagship, may be used again later.
function mendLoadouts(g){
  const saved=g.loadouts;
  g.loadouts=Array.from({length:loadoutCount},(_,i)=>{
    let p=Array.isArray(saved)&&saved[i];
    // Saved before leaders had slots.
    if(p&&p.flag===null)p={...p,flag:[],led:true};
    if(!p||!Array.isArray(p.flag)||!Object.keys(seats).every(r=>Array.isArray(p[r])&&p[r].length===seats[r]))return null;
    const plan=checkedLoadout(g,p,p.led?cards.flagship.slots:flagshipSlots(g),new Set());
    if(p.led)plan.led=true;
    return plan;
  });
}
// A plan from a fleet with another leader says nothing about the flagship.
export const keepsFlag=(g,p)=>!!p.led&&!station(g);
export function loadout(g,i){
  const p=slot(i)&&g.loadouts[i];if(!p)return null;
  const busy=new Set([...postedFlag(g),...posted(g).flatMap(s=>[s.id,...s.modules])]);
  const keeps=keepsFlag(g,p),plan=checkedLoadout(g,keeps?{...p,flag:[],partial:wanted(p)}:p,flagSlots(g),busy);
  // The flagship keeps its modules unless a ship in the plan needs them.
  if(keeps)plan.flag=g.flag.modules.filter(id=>!busy.has(id));
  return plan;
}
export function loadoutSize(p){
  const ships=all(p);
  return {ships:ships.length,modules:ships.reduce((n,s)=>n+(Array.isArray(s.modules)?s.modules.length:0),p.flag.length)};
}
// The original counts, also after a sale or a merge, without any lost ids.
function wanted(p){
  const want=loadoutSize(p);
  for(const k of ['ships','modules'])if(Number.isSafeInteger(p.partial?.[k]))want[k]=Math.max(want[k],p.partial[k]);
  return want;
}
function checkedLoadout(g,p,slots,seen){
  const plan=checked(g,p,p.flag,slots,seen);
  const want=wanted(p),have=loadoutSize(plan);
  if(have.ships<want.ships||have.modules<want.modules)plan.partial=want;
  return plan;
}
export function applyLoadout(g,i){
  const p=loadout(g,i);if(!p)return null;
  arrange(g,p);return p;
}
export function price(g,c){return done(c.kind??'flagship',c.level)?Infinity:upgradeCost(c.kind,c.level);}
export function upgrade(g,c){
  const cost=price(g,c);
  if(g.scrap<cost)return false;
  g.scrap-=cost;c.level++;return true;
}
export const stationHull=.75;
export const leader=g=>station(g)?{hull:stationHull,big:.72}:{hull:hullAt(rank(g)),big:sizeAt(rank(g))};
// ---- the workshop ---------------------------------------------------------
// What scrap is for besides upgrades and repairs, wherever the fleet is.
// One more command, dearer every time. With the largest ship in every place
// there is nothing more to command. A fleet in parts has more places.
export const fullBoard=g=>((seats.front+seats.back)*cards.battleship.cost+seats.wings*cards.bombers.cost)*(g.posts?.length??1);
export const starPrice=g=>command(g)>=fullBoard(g)?Infinity:Math.round(80*1.35**(g.bought??0)/5)*5;
export function buyStar(g){
  const p=starPrice(g);if(g.scrap<p)return false;
  g.scrap-=p;g.bought=(g.bought??0)+1;g.extra=(g.extra??0)+1;return true;
}
// Two cards of a kind become one, a level above the better of them. Two of the
// same level cost nothing. A lesser one pays a part of the upgrade: half when it
// is one level below, three quarters when it is two. The ship that comes out is as
// whole as the better of them.
export const mergePrice=(g,a,b)=>{const c=a.level<b.level?b:a,p=price(g,c);return p===Infinity?p:Math.round(p*(1-.5**Math.abs(a.level-b.level)));};
// The card in the hand that is cheapest to put into this one.
export const twin=(g,c)=>c.id?hand(g).filter(x=>x!==c&&x.kind===c.kind&&mergePrice(g,c,x)<Infinity).sort((a,b)=>mergePrice(g,c,a)-mergePrice(g,c,b)||a.level-b.level)[0]:undefined;
export function merge(g,c,x=twin(g,c)){
  const p=x?mergePrice(g,c,x):Infinity;if(g.scrap<p)return false;
  if((x.hurt??0)<(c.hurt??0)){c.hurt=x.hurt??0;c.fix=x.fix;}if(!c.hurt)delete c.fix;
  g.scrap-=p;c.level=Math.max(c.level,x.level)+1;g.cards.splice(g.cards.indexOf(x),1);settled(g);return true;
}
// Every pair, the free ones first and each card once. One of them always comes
// from the hand; what is already on board keeps its place.
export function pairs(g){
  const left=new Set(hand(g)),used=new Set(),out=[],mine=g.cards.filter(c=>!left.has(c));
  for(const free of [true,false])for(const c of [...mine,...[...left].sort((a,b)=>b.level-a.level||(a.hurt??0)-(b.hurt??0))]){
    if(used.has(c))continue;
    const x=[...left].filter(x=>x!==c&&!used.has(x)&&x.kind===c.kind&&mergePrice(g,c,x)<Infinity&&(!free||x.level===c.level)).sort((a,b)=>mergePrice(g,c,a)-mergePrice(g,c,b)||a.level-b.level)[0];
    if(x){used.add(c).add(x);out.push({c,x,price:mergePrice(g,c,x)});}
  }
  return out;
}
// Any card, at the level the battles give. A trader sells for less.
export const buildLevel=g=>cardLevel(g.best);
export const buildPrice=(g,kind)=>Math.round(cost(kind,buildLevel(g))*1.4);
export function build(g,kind){
  const p=buildPrice(g,kind);if(g.scrap<p)return null;
  g.scrap-=p;return give(g,kind,buildLevel(g));
}
// Other cards to pick from after a battle. The price doubles each time.
export const redrawPrice=g=>Math.max(5,Math.round(spoils(g.gifts.at,true)*.12))*2**(g.gifts.turns??0);
export function redraw(g,rng=Math.random){
  const p=redrawPrice(g),{at,kind,won,picks}=g.gifts;if(g.scrap<p)return false;
  const ships=picks.length===2;
  g.scrap-=p;g.gifts.turns=(g.gifts.turns??0)+1;
  picks[0]=rewards(g,at,{kind,won,rng,not:picks[0]}).picks[ships?0:1];return true;
}
export function fleet(g){
  const mods=seat=>seat.modules.map(id=>card(g,id)).map(c=>({kind:c.kind,level:c.level}));
  const unit=(seat,slot)=>seat&&{kind:card(g,seat.id).kind,level:card(g,seat.id).level,hurt:card(g,seat.id).hurt??0,id:seat.id,modules:mods(seat),slot};
  return {...me,...leader(g),flag:{kind:'flagship',level:g.flag.level,modules:mods(g.flag)},
    front:g.front.map(unit),back:g.back.map(unit),wings:g.wings.map(unit)};
}
// How often a fleet may win before the enemy is made stronger (settle in
// realm.js). A fleet that has come far has more to win with, and so they let it
// get away with less.
const reach={fight:[.9,.78],elite:[.72,.62],boss:[.75,.65]};
export const reachAt=(kind,n)=>{const [a,b]=reach[kind];return a+(b-a)*Math.min(1,Math.max(0,(n-2*legs)/(3*legs)));};
// Somebody on the map, written down as {n,kind,of,level}.
export const met=f=>{const e=enemyFleet(f.n,f.level,f);return {...e,name:f.raid?'Raiders':e.name,hull:f.hull??e.hull};};
// The one the fleet is heading for, or the boss of the sector.
export function enemy(g){
  const m=realm(g),f=target(g);
  return met(f??guardOf(g,m.cells.findIndex(c=>c.kind==='boss')));
}
// What the battle left behind. Only ships that went down or were badly hurt
// keep a mark; the flagship is always made ready, and wings get new craft. The
// repairs of one battle cost a fifth to two fifths of what it paid.
// A lost battle always costs the fifth, so that trying again stays cheap.
export function wear(g,units,gain,won=true){
  const mine=units.filter(u=>!u.side&&u.spec.id&&!u.wing),medic=mine.some(u=>u.kind==='medic'&&u.hp>0);
  const out={wrecked:[],damaged:[],eased:0},fresh=[];
  if(!g.best)return out; // the first battle is for learning to place a ship
  for(const u of mine){
    const c=card(g,u.spec.id),old=c.hurt??0,left=Math.max(0,u.hp)/u.max;
    let now=!left?wrecked:left<.35?Math.max(old,damaged):left<=1-old+.05?old:left<.8?Math.min(old,damaged):0;
    if(now&&medic){now=now>.1?now/2:0;if(now<.1)now=0;out.eased++;}
    if(now>old||now&&!left)fresh.push(c);else if(now&&now<old)c.fix=Math.max(1,Math.round(c.fix*now/old));
    c.hurt=now;if(!now)delete c.fix;
    if(now)out[now>=wrecked?'wrecked':'damaged'].push(c);
  }
  const heavy=c=>cards[c.kind].cost*c.hurt/wrecked,sum=fresh.reduce((n,c)=>n+heavy(c),0);
  const all=mine.reduce((n,u)=>n+cards[u.kind].cost,0),bill=gain*(.2+(won?.2*sum/Math.max(1,all):0))*(holds(g,'yard')?.5:1);
  // Whole scrap, at least one a ship, and together still within the range.
  const rest=Math.max(0,Math.min(Math.floor(gain*.4),Math.max(Math.ceil(gain*(holds(g,'yard')?.1:.2)),Math.round(bill)))-fresh.length);
  let part=0;
  for(const c of fresh){const from=Math.round(rest*part/sum);part+=heavy(c);c.fix=1+Math.round(rest*part/sum)-from;}
  return out;
}
export const broken=g=>all(g).map(s=>card(g,s.id)).filter(c=>c.hurt).sort((a,b)=>b.hurt*cards[b.kind].cost-a.hurt*cards[a.kind].cost);
export const bill=g=>broken(g).reduce((n,c)=>n+c.fix,0);
export function repair(g,c){
  if(!c.hurt||g.scrap<c.fix)return false;
  g.scrap-=c.fix;c.hurt=0;delete c.fix;return true;
}
export function repairWhole(g){for(const c of g.cards){delete c.hurt;delete c.fix;}}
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
// What you may choose from after winning at step n (from 0). An elite leaves
// better cards behind. won is how many battles were won before this one. not is
// what lay there before, when other cards have been paid for.
// Shown for certain once, when their time comes.
export const firsts=['brain','cloak','decoys'];
export function rewards(g,at,{kind=usual(at).kind,won=at,rng=Math.random,not}={}){
  const boss=kind==='boss',elite=kind==='elite',level=cardLevel(at)+(elite?1:0),n=won;
  const ships=n===0&&!not?['cruiser','destroyer','fighters']:
    draw([['destroyer',n<4?3:1],['cruiser',4],['fighters',2.5],...(n>=2?[['battleship',n>=4?4:2]]:[]),...(n>=3||not?[['bombers',3],['medic',2.5]]:[])],3,rng,not);
  // The medic is on offer once the first ships have come home hurt.
  if(n===2&&!not)ships[2]='medic';
  const rare=n>=4;
  const wings=g.cards?.some(c=>cards[c.kind].type==='wing');
  const modules=n===0&&!not?['shield','rail','armour']:n===1&&!not?['ion','torpedo','shield']:n===2&&!not?['repair','engines',wings?'hangar':'flak']:
    boss||elite?draw([['swarm',1],['prism',1],['gravity',1],['brain',1],['cloak',1],...(elite?[['loader',1],['repair',1],['lance',1],['driver',1],['arc',1]].filter(([k])=>cards[k]):[])],3,rng,not):
    draw(Object.keys(cards).filter(k=>cards[k].type==='module'&&useful(g,k)&&(rare||cards[k].rarity<3)).map(k=>[k,[0,n<5?4:2,3,1.6][cards[k].rarity]]),3,rng,not);
  // The battle brain shows itself once there is a fleet that is short of command.
  if(n>=3&&!g.seen?.brain&&!modules.includes('brain'))modules[2]='brain';
  // The cloak comes before the first enemy that has one.
  if(n>=5&&!g.seen?.cloak&&!modules.includes('cloak'))modules[modules[1]==='brain'?0:1]='cloak';
  // And whoever has a wing gets to see that it carries modules too.
  // It takes the place of a card that is not itself shown for the first time.
  if(n>=3&&!not&&wings&&!g.seen?.decoys&&!modules.includes('decoys')){const i=modules.findIndex(k=>!firsts.includes(k)||g.seen?.[k]);if(i>=0)modules[i]='decoys';}
  return {level,at,kind,won,picks:[ships,modules]};
}
export const spoils=(n,won,kind='fight')=>Math.round(won?(12+3.6*n)*(kind==='fight'?1:1.6):8+2.4*n);
// The board, Undo and saved loadouts use the same rules. Only take an id
// once its place and fit are known, so a bad entry cannot reserve a card.
function checked(g,p,flag,slots,seen){
  const known=id=>Number.isSafeInteger(id)&&id>0&&!seen.has(id)&&card(g,id);
  function modules(list,n,on){
    const out=[];
    if(Array.isArray(list))for(const id of list){
      if(out.length>=n)break;
      const c=known(id);
      if(c&&cards[c.kind]?.type==='module'&&suits(c.kind,on)){seen.add(id);out.push(id);}
    }
    return out;
  }
  const row=r=>Array.from({length:seats[r]},(_,i)=>{
    const s=p[r][i],c=s&&known(s.id),def=c&&cards[c.kind];
    if(!def||def.type!==(r==='wings'?'wing':'ship')||c.kind==='flagship')return null;
    seen.add(c.id);return {id:c.id,modules:modules(s.modules,def.slots??0,c.kind)};
  });
  return {flag:modules(flag,slots,'flagship'),front:row('front'),back:row('back'),wings:row('wings')};
}
// A saved fleet may only hold what the rules allow. Anything else goes back
// to the hand.
export function mend(g){
  g.cards=g.cards.filter(c=>cards[c.kind]);
  for(const c of g.cards)if(c.hurt&&!(cards[c.kind].type==='ship'&&c.hurt>0&&c.hurt<=wrecked&&c.fix>0)){delete c.hurt;delete c.fix;}
  // Sectors had five battles before there were ways to choose.
  if(!g.steps){const to=n=>n?Math.floor(n/5)*legs+Math.round(n%5*1.5):0;g.battle=to(g.battle);g.best=Math.max(g.battle,to(g.best));g.steps=legs;delete g.tour;}
  // The map was a way of seven steps before there were systems to hold.
  if(g.way)delete g.tour;
  delete g.foe;delete g.way;delete g.strat;
  // What a fleet did before there were ranks counts.
  if(!(g.xp>=0))g.xp=earned(g.best);
  g.records??={};g.music??=true;if(g.map?.cells)placed(g.map);
  const seen=new Set();
  g.posts?.forEach((p,f)=>{if(p&&f!==g.post)g.posts[f]=checked(g,p,p.flag,slotsIn(g,f),seen);});
  if(g.gifts&&!(g.gifts.at>=0))Object.assign(g.gifts,{at:Math.max(0,g.battle-1),kind:'fight',won:g.records.wins??g.battle});
  arrange(g,checked(g,g,g.flag.modules,flagSlots(g),seen));
  mendLoadouts(g);
  // The step back must be a fleet that the rules allow as well.
  if(g.was||g.redo){
    let sound=false;
    try{
      const old=JSON.stringify(g.was),trial={...g,flag:{...g.flag},posts:g.posts&&[...g.posts],was:null,redo:false};
      arrange(trial,JSON.parse(old));
      sound=JSON.stringify(layout(mend(trial)))===old;
    }catch{}
    if(!sound)settled(g);
  }
  return g;
}
// The systems that are held pay by the hour while you are away.
export const rate=g=>g.best?income(g):0;
export const limit=8;
export function salvage(g,now){
  if(!g.away||!g.best)return 0;
  return Math.floor(Math.min(limit,Math.max(0,now-g.away)/3.6e6)*rate(g));
}
