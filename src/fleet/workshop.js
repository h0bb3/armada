import {cards,fill,goesOn} from './cards.js';
import {icon,scrap,star} from './icons.js';
import {chips} from './builds.js';
import {plate,hullLeft} from './vessels.js';
import * as R from './rules.js';

// The deck: every ship there is on one page, and every module card on the next.
// After a battle both are open (Refit): scrap is spent on ships and modules, and then
// both piles are shuffled. From there on they are only looked at, beside the map and
// the battle. Only pictures here; rules.js has the prices and game.js the buttons.
// face(c,slots) draws a card with its places for modules.
const shape=c=>`r${cards[c.kind].rarity??2} t-${cards[c.kind].type}`;
const best=(a,b)=>cards[b.kind].cost*b.level-cards[a.kind].cost*a.level||a.kind.localeCompare(b.kind)||a.id-b.id;

// Everything there is, the flagship first and each ship before what it carries:
// those of this hand, then the others of the deck. Loose modules come last.
export function owned(g){
  const at=id=>R.card(g,id),flag={kind:'flagship',level:g.flag.level,hurt:g.flag.hurt,flag:true};
  return {fleet:[flag,...g.flag.modules.map(at),...[...g.hand,...g.pile,...g.rest].map(at).filter(c=>!c.lent).flatMap(c=>[c,...c.modules.map(at)])],hand:R.loose(g)};
}
// raided: they are already here.
// tell: what a refit is has not been said often enough yet. lead: the first upgrade.
// lie is the order the ships lie in already, or else it is the player's own.
// view: cards side by side, or a list with a row for each. rack: the page of the modules.
export function page(g,face,{rack=false,raided=false,lie=[],view='cards',tell=false,lead=false,mended=false,coming=null,grew=0,isNew=()=>false}={}){
  const own=R.lies(g),at=c=>{if(!lie.length)return own(c.id);const i=lie.indexOf(c.id);return i<0?lie.length:i;},order=(a,b)=>at(a)-at(b)||best(a,b);
  const open=R.open(g),hand=open?[]:g.hand.map(id=>R.card(g,id)).filter(c=>!c.lent).sort(order),others=R.deck(g).filter(c=>!hand.includes(c)).sort(order);
  const flag={id:0,kind:'flagship',level:g.flag.level,hurt:g.flag.hurt,modules:g.flag.modules},laid=list=>[flag,...list].sort((a,b)=>at(a)-at(b)||!!a.id-!!b.id||order(a,b));
  const tile=c=>{
    const p=R.price(g,c.id?c:g.flag),seat=c.id?R.seatFor(g,c.id):g.flag,name=cards[c.kind].name,fix=open?R.repairPrice(g,c.id?c:g.flag):0;
    return `<div class="tile r${c.id?cards[c.kind].rarity:0} ${fix?'hurt':''}" data-id="${c.id}"><button class="card ${shape(c)}" data-id="${c.id}" aria-label="${name}, level ${c.level}${c.id&&c.id===g.pin?', pinned':''}${isNew(c)?', new':''}${c.hurt?`, ${hullLeft(c)}% hull`:''}">${face(c,R.sockets(g,seat))}</button>
      ${open?`<button class="raise ${p>g.scrap?'poor':''} ${lead&&!c.id&&p<=g.scrap?'hint':''}" data-id="${c.id}" ${p===Infinity?'disabled data-max':''} aria-label="${p===Infinity?`${name} is as good as it gets`:`Upgrade ${name} to level ${c.level+1} for ${p} scrap`}">${p===Infinity?'Max':`${icon('up')}${scrap}${p}`}</button>${fix?`<button class="mend ${fix>g.scrap?'poor':''}" data-id="${c.id}" aria-label="Repair ${name}, ${hullLeft(c)}% hull, for ${fix} scrap">${icon('wrench')}${fix}</button>`:''}`:''}</div>`;
  };
  const p=R.starPrice(g),n=R.command(g);
  const views=text=>`<div class="views"><p>${text}</p><div role="group" aria-label="View">${[['cards','Cards'],['list','List']].map(([v,t])=>`<button data-view="${v}" aria-pressed="${v===view}">${t}</button>`).join('')}</div></div>`;
  const locked=open?'':`<p class="tell">${icon('lock')}Locked until the next battle is over</p>`;
  const ships=()=>`${open?tell?`<p class="tell"><span>Tap ${icon('up')} to upgrade a ship for good. Flagship: ${tell}.</span></p>`:'':locked}${open&&coming?`<button class="coming">${icon('boss')}<span><b>${coming.text}</b><small>${coming.next?'Next turn. Your power. 100 is even':'Your power. 100 is an even fight'}</small></span><em>…</em><i></i></button>`:''}${chips(g)}
      ${!open?'':R.hurts(g).length?damage(g):mended?`<div class="damage allwell">${icon('check')}<p><b>Every ship is whole</b></p></div>`:''}
      ${open?`${views('<span class="coarse">Hold a ship to move it</span><span class="fine">Drag a ship to move it</span>')}<div class="tiles as-${view}">${laid(others).map(tile).join('')}</div>`:`<h3>Flagship and this hand</h3><div class="tiles">${laid(hand).map(tile).join('')}</div>
      ${others.length?`<h3>Not in this hand<b>${others.length}</b></h3><div class="tiles">${others.map(tile).join('')}</div>`:''}`}
      ${open&&p<Infinity?`<div class="deals"><button class="star">${star}<span><b>One more command</b><small>${n} → ${n+1}. Play more of each hand, for good</small></span><b class="due ${p>g.scrap?'poor':''}">${scrap}${p}</b></button></div>`:''}`;
  return `<header class="plan"><div><h2>${open?'Refit':rack?'Your modules':'Your deck'}</h2><p class="state"><b class="purse">${scrap}<span>${g.scrap}</span></b>${open||rack?'':`<b class="ships">${icon('loadouts')}${R.deck(g).length} ships</b>`}<b class="most">${star}${n} command${grew>0?` <i class="more">+${grew}</i>`:''}</b></p></div>
      <button class="menu round" aria-label="Menu">${icon('menu')}</button></header>
    <div class="scroll" tabindex="-1">${rack?locked+chips(g)+racks(g,face,{open,view,views,isNew}):ships()}</div>
    <footer>${open&&coming?`<button class="glance" aria-label="Look at the map">${icon('chart')}Map</button>`:''}<button class="next">${open?`${icon('loader')}Shuffle and deal`:raided?'Meet the raiders':'To the map'}</button></footer>`;
}
// What a module does, in a few words.
export const does=c=>fill(cards[c.kind].tag,c.kind,c.level).replace(/ (s|ships)$/,'\u00a0$1');
// The module cards lie as the ships do: a card or a row for each, with what the next level costs.
function racks(g,face,{open,view,views,isNew}){
  const list=R.racked(g),n=R.kitSize(g);
  const tile=c=>{
    const {name,rarity}=cards[c.kind],p=R.price(g,c),less=c.kind==='brain';
    return `<div class="tile gear r${rarity}" data-id="${c.id}"><button class="card ${shape(c)}" data-id="${c.id}" aria-label="${name}, level ${c.level}, ${does(c)}, ${less?'':`${R.modCost(c.kind)} command, `}${goesOn(c.kind).toLowerCase()}${isNew(c)?', new':''}">${face(c)}<span class="does">${does(c)}</span></button>
      ${open?`<p><b>${name}</b><span>${does(c)}</span><small>${goesOn(c.kind)}</small></p><button class="raise ${p>g.scrap?'poor':''}" data-id="${c.id}" ${p===Infinity?'disabled data-max':''} aria-label="${p===Infinity?`${name} is as good as it gets`:`Upgrade ${name} to level ${c.level+1} for ${p} scrap`}">${p===Infinity?'Max':`${icon('up')}${scrap}${p}`}</button>`:''}</div>`;
  };
  if(open)return `${views(`${list.length>n?`<b>${n} of ${list.length}</b> come with each hand`:'All of them come with each hand'}<small><span class="coarse">Hold one to move it</span><span class="fine">Drag one to move it</span></small>`)}<div class="tiles as-${view}">${list.map(tile).join('')}</div>`;
  const here=list.filter(c=>g.kit?.includes(c.id)),rest=list.filter(c=>!here.includes(c));
  return `<h3>In this hand<b>${here.length}</b></h3><div class="tiles">${here.map(tile).join('')}</div>${rest.length?`<h3>Not in this hand<b>${rest.length}</b></h3><div class="tiles">${rest.map(tile).join('')}</div>`:''}`;
}
// What the last battles left. Whoever is not in the next one mends by itself.
function damage(g){
  const n=R.hurts(g).length,p=R.repairSum(g),flag=R.isHurt(g.flag);
  return `<div class="damage"><p><b>${n===1?flag?'Your flagship is damaged':'One ship is damaged':`${n} ships are damaged`}</b><small>${flag&&n>1?`Flagship ${hullLeft(g.flag)}%. `:''}${R.restsIn(g)?`Ships left out of a battle mend ${Math.round(100*R.restsIn(g))}%`:'Ships do not mend by themselves'}</small></p><button class="mendall ${p>g.scrap?'poor':''}" aria-label="Repair all of them for ${p} scrap">${icon('wrench')}Repair all<b>${scrap}${p}</b></button></div>`;
}
export const kinds=type=>Object.keys(cards).filter(k=>k!=='flagship'&&(cards[k].type==='module')===(type==='module')).sort((a,b)=>cards[a].rarity-cards[b].rarity);
