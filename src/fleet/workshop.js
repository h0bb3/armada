import {cards} from './cards.js';
import {icon,scrap,star} from './icons.js';
import {chips} from './builds.js';
import {plate,hullLeft} from './vessels.js';
import * as R from './rules.js';

// The deck: every ship there is and what it carries. After a battle it is open
// (Refit): modules move, scrap is spent, and then it is shuffled. From there on
// it is only looked at, beside the map and the battle. Only pictures here; rules.js has the prices and game.js the
// buttons. face(c,slots) draws a card with its places for modules.
const shape=c=>`r${cards[c.kind].rarity??2} t-${cards[c.kind].type}`;
const best=(a,b)=>cards[b.kind].cost*b.level-cards[a.kind].cost*a.level||a.kind.localeCompare(b.kind)||a.id-b.id;

// Everything there is, the flagship first and each ship before what it carries:
// those of this hand, then the others of the deck. Loose modules come last.
export function owned(g){
  const at=id=>R.card(g,id),flag={kind:'flagship',level:g.flag.level,hurt:g.flag.hurt,flag:true};
  return {fleet:[flag,...g.flag.modules.map(at),...[...g.hand,...g.pile,...g.rest].map(at).filter(c=>!c.lent).flatMap(c=>[c,...c.modules.map(at)])],hand:R.loose(g)};
}
// held is the module that is on its way to a ship. raided: they are already here.
// tell: what a refit is has not been said often enough yet. lead: the first upgrade.
// lie is the order the ships lie in already, or else it is the player's own.
// view: cards side by side, or a list with a row for each.
export function page(g,face,{held=null,undo=false,raided=false,lie=[],view='cards',tell=false,lead=false,coming=null,isNew=()=>false}={}){
  const own=R.lies(g),at=c=>{if(!lie.length)return own(c.id);const i=lie.indexOf(c.id);return i<0?lie.length:i;},order=(a,b)=>at(a)-at(b)||best(a,b);
  const open=R.open(g),loose=R.loose(g),hand=open?[]:g.hand.map(id=>R.card(g,id)).filter(c=>!c.lent).sort(order),others=R.deck(g).filter(c=>!hand.includes(c)).sort(order);
  const flag={id:0,kind:'flagship',level:g.flag.level,hurt:g.flag.hurt,modules:g.flag.modules},laid=list=>[flag,...list].sort((a,b)=>at(a)-at(b)||!!a.id-!!b.id||order(a,b));
  // What each ship carries lies under it, one place for each, to be taken and moved.
  const bay=(c,seat,name)=>`<div class="bay">${seat.modules.map(id=>R.card(g,id)).map(m=>{const no=R.idle(g,seat,m);return `<button class="slot r${cards[m.kind].rarity} ${m===held?'held':''} ${no?'dull':''}" data-mod="${m.id}" aria-pressed="${m===held}" aria-label="${cards[m.kind].name}${m.level>1?`, level ${m.level}`:''}, on the ${name.toLowerCase()}${no?`. No effect: ${no}`:''}">${icon(m.kind)}${m.level>1?`<i>${m.level}</i>`:''}</button>`;}).join('')}${'<span class="slot empty"></span>'.repeat(Math.max(0,R.free(g,seat)))}</div>`;
  const moot=seat=>{const m=seat.modules.map(id=>R.card(g,id)).find(m=>R.idle(g,seat,m));return m?`<span class="moot">${cards[m.kind].name}: no effect</span>`:'';};
  const tile=c=>{
    const p=R.price(g,c.id?c:g.flag),seat=c.id?R.seatFor(g,c.id):g.flag,name=cards[c.kind].name,fix=open?R.repairPrice(g,c.id?c:g.flag):0;
    return `<div class="tile r${c.id?cards[c.kind].rarity:0} ${fix?'hurt':''}" data-id="${c.id}"><button class="card ${shape(c)}" data-id="${c.id}" aria-label="${name}, level ${c.level}${c.id&&c.id===g.pin?', pinned':''}${isNew(c)?', new':''}${c.hurt?`, ${hullLeft(c)}% hull`:''}${open?`, ${R.free(g,seat)>0?`${R.free(g,seat)} free ${R.free(g,seat)>1?'slots':'slot'}`:'no free slot'}`:''}">${face(c,open?null:R.sockets(g,seat))}</button>
      ${open?`<div class="carries">${bay(c,seat,name)}${moot(seat)}</div><button class="raise ${p>g.scrap?'poor':''} ${lead&&!held&&!c.id&&p<=g.scrap?'hint':''}" data-id="${c.id}" ${p===Infinity?'disabled data-max':''} aria-label="${p===Infinity?`${name} is as good as it gets`:`Upgrade ${name} to level ${c.level+1} for ${p} scrap`}">${p===Infinity?'Max':`${icon('up')}${scrap}${p}`}</button>${fix?`<button class="mend ${fix>g.scrap?'poor':''}" data-id="${c.id}" aria-label="Repair ${name}, ${hullLeft(c)}% hull, for ${fix} scrap">${icon('wrench')}${fix}</button>`:''}`:''}</div>`;
  };
  const p=R.starPrice(g),n=R.command(g);
  // One glows while there is a free place for it. Where all are taken it can still be swapped in.
  const room=c=>R.homes(g,c.kind).length>0;
  const tray=open||loose.length?`<section class="tray"><h3>${open?heading(g,held):'Modules to fit after the battle'}</h3><div class="lying">${loose.map(c=>`<button class="card ${shape(c)} ${c===held?'held':''} ${open&&!held&&room(c)?'lead':''}" data-loose="${c.id}" aria-pressed="${c===held}">${face(c)}</button>`).join('')||'<p>Drag a module here to take it off its ship</p>'}</div></section>`:'';
  return `<header class="plan"><div><h2>${open?'Refit':'Your deck'}</h2><p class="state"><b class="purse">${scrap}<span>${g.scrap}</span></b>${open?'':`<b class="ships">${icon('loadouts')}${R.deck(g).length} ships</b>`}<b class="most">${star}${n} command</b></p></div>
      ${undo?`<button class="undo round" aria-label="Undo the last module" title="Undo the last module">${icon('undo')}</button>`:''}<button class="menu round" aria-label="Menu">${icon('menu')}</button></header>
    <div class="scroll" tabindex="-1">${open?tell?'<p class="tell">Move modules between your ships and spend your scrap. Then the deck is shuffled and locked.</p>':'':`<p class="tell">${icon('lock')}Locked until the next battle is over</p>`}${open&&coming?`<button class="coming">${icon('boss')}<span><b>${coming.text}</b><small>${coming.next?'Your last refit. Power 100 is an even fight':'Power 100 is an even fight'}</small></span><em>…</em><i></i></button>`:''}${chips(g)}${tray}
      ${open&&R.hurts(g).length?damage(g):''}
      ${open?`<div class="views"><p><span class="coarse">Hold a ship to move it</span><span class="fine">Drag a ship to move it</span></p><div role="group" aria-label="View">${[['cards','Cards'],['list','List']].map(([v,t])=>`<button data-view="${v}" aria-pressed="${v===view}">${t}</button>`).join('')}</div></div><div class="tiles as-${view}">${laid(others).map(tile).join('')}</div>`:`<h3>Flagship and this hand</h3><div class="tiles">${laid(hand).map(tile).join('')}</div>
      ${others.length?`<h3>Not in this hand<b>${others.length}</b></h3><div class="tiles">${others.map(tile).join('')}</div>`:''}`}
      ${open&&p<Infinity?`<div class="deals"><button class="star">${star}<span><b>One more command</b><small>${n} → ${n+1}. Play more of each hand, for good</small></span><b class="due ${p>g.scrap?'poor':''}">${scrap}${p}</b></button></div>`:''}</div>
    <footer>${open&&coming?`<button class="glance" aria-label="Look at the map">${icon('chart')}Map</button>`:''}<button class="next">${open?`${icon('loader')}Shuffle and deal`:raided?'Meet the raiders':'To the map'}</button></footer>`;
}
// What the last battles left. Whoever is not in the next one mends by itself.
function damage(g){
  const n=R.hurts(g).length,p=R.repairSum(g),flag=R.isHurt(g.flag);
  return `<div class="damage"><p><b>${n===1?flag?'Your flagship is damaged':'One ship is damaged':`${n} ships are damaged`}</b><small>${flag&&n>1?`Flagship ${hullLeft(g.flag)}%. `:''}${R.restsIn(g)?`Ships left out of a battle mend ${Math.round(100*R.restsIn(g))}%`:'Ships do not mend by themselves'}</small></p><button class="mendall ${p>g.scrap?'poor':''}" aria-label="Repair all of them for ${p} scrap">${icon('wrench')}Repair all<b>${scrap}${p}</b></button></div>`;
}
// What the store says: how many there are, or where the one that is held can go.
export function heading(g,held,drag=false){
  const n=R.loose(g).length;if(!held)return `Modules<b>${n}</b>${n?'<small>Drag one to a ship</small>':''}`;
  const name=cards[held.kind].name.toLowerCase(),on=R.holder(g,held.id);
  if(!R.homes(g,held.kind,(g,s,k)=>s.modules!==on?.modules&&R.carries(g,s,k)).length)return `You have no ${on?'other ':''}ship for the ${name}${drag?'':on?'<button class="lay">Take it off</button>':'<button class="lay about">Details</button>'}`;
  return drag?`${on?'Drop here to take it off':`Drop the ${name} on a ship`}`:`Tap a ship for the ${name}${on?'<button class="lay">Take it off</button>':'<button class="lay about">Details</button>'}`;
}
export const kinds=type=>Object.keys(cards).filter(k=>k!=='flagship'&&(cards[k].type==='module')===(type==='module')).sort((a,b)=>cards[a].rarity-cards[b].rarity);
