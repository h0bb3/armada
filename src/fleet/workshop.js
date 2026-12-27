import {cards} from './cards.js';
import {icon,scrap,star} from './icons.js';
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
  const at=id=>R.card(g,id),flag={kind:'flagship',level:g.flag.level,flag:true};
  return {fleet:[flag,...g.flag.modules.map(at),...[...g.hand,...g.pile,...g.rest].map(at).filter(c=>!c.lent).flatMap(c=>[c,...c.modules.map(at)])],hand:R.loose(g)};
}
// held is the module that is on its way to a ship. raided: they are already here.
// tell: what a refit is has not been said often enough yet. lead: the first upgrade.
// lie is the order the ships lie in already.
export function page(g,face,{held=null,undo=false,raided=false,lie=[],tell=false,lead=false}={}){
  const at=c=>{const i=lie.indexOf(c.id);return i<0?lie.length:i;},order=(a,b)=>at(a)-at(b)||best(a,b);
  const open=R.open(g),loose=R.loose(g),hand=open?[]:g.hand.map(id=>R.card(g,id)).filter(c=>!c.lent).sort(order),others=R.deck(g).filter(c=>!hand.includes(c)).sort(order);
  const flag={id:0,kind:'flagship',level:g.flag.level,modules:g.flag.modules};
  const tile=c=>{
    const p=R.price(g,c.id?c:g.flag),seat=c.id?R.seatFor(g,c.id):g.flag,name=cards[c.kind].name;
    const can=held&&R.carries(g,seat,held.kind),full=can&&R.free(g,seat)<=0;
    return `<div class="tile ${held?can?'can':'not':''}"><button class="card ${shape(c)}" data-id="${c.id}" aria-label="${name}, level ${c.level}${c.id&&c.id===g.pin?', pinned':''}${can?full?'. Swap a module here':'. Fit it here':''}">${face(c,R.sockets(g,seat))}${full?'<span class="full">Swap</span>':''}</button>
      ${open?`<button class="raise ${p>g.scrap?'poor':''} ${lead&&!held&&!c.id&&p<=g.scrap?'hint':''}" data-id="${c.id}" ${p===Infinity||held?'disabled':''} aria-label="${p===Infinity?`${name} is as good as it gets`:`Upgrade ${name} to level ${c.level+1} for ${p} scrap`}">${p===Infinity?'Max':`${icon('up')}${scrap}${p}`}</button>`:''}</div>`;
  };
  const p=R.starPrice(g),n=R.command(g);
  // One glows while there is a free place for it. Where all are taken it can still be swapped in.
  const room=c=>R.homes(g,c.kind).length>0,goes=c=>R.homes(g,c.kind,R.carries).length>0,fits=loose.some(goes);
  const tray=loose.length?`<section class="tray"><h3>${held?goes(held)?`Tap a ship for the ${cards[held.kind].name.toLowerCase()}`:`You have no ship for the ${cards[held.kind].name.toLowerCase()}`:!open?'Modules to fit after the battle':fits?'Tap a module, then a ship':'Modules without a ship'}</h3><div class="lying">${loose.map(c=>`<button class="card ${shape(c)} ${c===held?'held':''} ${open&&!held&&room(c)?'lead':''}" data-loose="${c.id}" aria-pressed="${c===held}">${face(c)}</button>`).join('')}</div></section>`:'';
  return `<header class="plan"><div><h2>${open?'Refit':'Your deck'}</h2><p class="state"><b class="purse">${scrap}<span>${g.scrap}</span></b>${open?'':`<b class="ships">${icon('loadouts')}${R.deck(g).length} ships</b>`}<b class="most">${star}${n} command</b></p></div>
      ${undo?`<button class="undo round" aria-label="Undo the last module" title="Undo the last module">${icon('undo')}</button>`:''}<button class="menu round" aria-label="Menu">${icon('menu')}</button></header>
    <div class="scroll" tabindex="-1">${open?tell?'<p class="tell">Move modules between your ships and spend your scrap. Then the deck is shuffled and locked.</p>':'':`<p class="tell">${icon('lock')}Locked until the next battle is over</p>`}${tray}
      ${open?`<div class="tiles">${[flag,...others].map(tile).join('')}</div>`:`<h3>Flagship and this hand</h3><div class="tiles">${[flag,...hand].map(tile).join('')}</div>
      ${others.length?`<h3>Not in this hand<b>${others.length}</b></h3><div class="tiles">${others.map(tile).join('')}</div>`:''}`}
      ${open&&p<Infinity?`<div class="deals"><button class="star">${star}<span><b>One more command</b><small>${n} → ${n+1}. Play more of each hand, for good</small></span><b class="due ${p>g.scrap?'poor':''}">${scrap}${p}</b></button></div>`:''}</div>
    <footer><button class="next">${open?`${icon('loader')}Shuffle and deal`:raided?'Meet the raiders':'To the map'}</button></footer>`;
}
export const kinds=type=>Object.keys(cards).filter(k=>k!=='flagship'&&(cards[k].type==='module')===(type==='module')).sort((a,b)=>cards[a].rarity-cards[b].rarity);
