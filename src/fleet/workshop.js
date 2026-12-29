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
  const open=R.open(g),hand=open?[]:g.hand.map(id=>R.card(g,id)).filter(c=>!c.lent).sort(order),others=R.deck(g).filter(c=>!hand.includes(c)).sort(order);
  const flag={id:0,kind:'flagship',level:g.flag.level,hurt:g.flag.hurt,modules:g.flag.modules},laid=list=>[flag,...list].sort((a,b)=>at(a)-at(b)||!!a.id-!!b.id||order(a,b));
  const tile=c=>{
    const p=R.price(g,c.id?c:g.flag),seat=c.id?R.seatFor(g,c.id):g.flag,name=cards[c.kind].name,fix=open?R.repairPrice(g,c.id?c:g.flag):0;
    return `<div class="tile r${c.id?cards[c.kind].rarity:0} ${fix?'hurt':''}" data-id="${c.id}"><button class="card ${shape(c)}" data-id="${c.id}" aria-label="${name}, level ${c.level}${c.id&&c.id===g.pin?', pinned':''}${isNew(c)?', new':''}${c.hurt?`, ${hullLeft(c)}% hull`:''}${open?`, ${R.free(g,seat)>0?`${R.free(g,seat)} free ${R.free(g,seat)>1?'slots':'slot'}`:'no free slot'}`:''}">${face(c,R.sockets(g,seat))}</button>
      ${open?`<button class="raise ${p>g.scrap?'poor':''} ${lead&&!held&&!c.id&&p<=g.scrap?'hint':''}" data-id="${c.id}" ${p===Infinity?'disabled data-max':''} aria-label="${p===Infinity?`${name} is as good as it gets`:`Upgrade ${name} to level ${c.level+1} for ${p} scrap`}">${p===Infinity?'Max':`${icon('up')}${scrap}${p}`}</button>${fix?`<button class="mend ${fix>g.scrap?'poor':''}" data-id="${c.id}" aria-label="Repair ${name}, ${hullLeft(c)}% hull, for ${fix} scrap">${icon('wrench')}${fix}</button>`:''}`:''}</div>`;
  };
  const p=R.starPrice(g),n=R.command(g);
  const mods=R.modules(g).sort((a,b)=>cards[b.kind].rarity-cards[a.kind].rarity||a.id-b.id),tray=mods.length?`<section class="tray"><h3>Module cards<b>${mods.length}</b><small>${mods.length>R.kitSize(g)?`${R.kitSize(g)} of them are dealt each battle`:'All are dealt each battle'}</small></h3><div class="lying">${mods.map(c=>`<button class="card ${shape(c)}" data-loose="${c.id}">${face(c)}</button>`).join('')}</div></section>`:'';
  return `<header class="plan"><div><h2>${open?'Refit':'Your deck'}</h2><p class="state"><b class="purse">${scrap}<span>${g.scrap}</span></b>${open?'':`<b class="ships">${icon('loadouts')}${R.deck(g).length} ships</b>`}<b class="most">${star}${n} command</b></p></div>
      ${undo?`<button class="undo round" aria-label="Undo the last module" title="Undo the last module">${icon('undo')}</button>`:''}<button class="menu round" aria-label="Menu">${icon('menu')}</button></header>
    <div class="scroll" tabindex="-1">${open?tell?'<p class="tell">Spend your scrap on ships and modules. Then both piles are shuffled and dealt.</p>':'':`<p class="tell">${icon('lock')}Locked until the next battle is over</p>`}${open&&coming?`<button class="coming">${icon('boss')}<span><b>${coming.text}</b><small>${coming.next?'Your last refit. Power 100 is an even fight':'Power 100 is an even fight'}</small></span><em>…</em><i></i></button>`:''}${chips(g)}${tray}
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
export const kinds=type=>Object.keys(cards).filter(k=>k!=='flagship'&&(cards[k].type==='module')===(type==='module')).sort((a,b)=>cards[a].rarity-cards[b].rarity);
