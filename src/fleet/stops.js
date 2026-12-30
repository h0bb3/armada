import {cards} from './cards.js';
import {icon,scrap} from './icons.js';
import {events,priced,offer,rooms,trapped,queuePay} from './way.js';
import * as R from './rules.js';

// The places without a battle: the shipyard, the trader and what happens out
// there. Only pictures here; way.js has the rules and game.js the buttons.
// face(kind,level,options) draws a card, held is the scrap there is.
export const yard=({cards:n,retire})=>`<div class="panel"><h1>Shipyard</h1><p>One job before you fly on.</p>
  <div class="deals"><button class="improve" ${n?'':'disabled'}>${icon('up')}<span><b>Improve one card</b><small>${n?'One level up, for free':'No card to improve'}</small></span></button>
  <button class="retire" ${retire?'':'disabled'}>${icon('scrapping')}<span><b>Retire one ship</b><small>${retire?'It leaves your deck, for free':'Your deck is too small to spare one'}</small></span></button></div>${n||retire?'':'<button class="next">Fly on</button>'}</div>`;
// Every ship that is damaged, and what is offered for the place in the queue.
export const dock=(g,face)=>{const list=R.hurts(g);return `<div class="panel"><h1>Repair dock</h1><p>${list.length?'The welders have a day for you.':'The welders have a day for you, but every ship is whole.'}</p>
  ${list.length?`<div class="shelf">${list.map(c=>`<span class="card r${cards[c.kind??'flagship'].rarity??1} t-ship">${face(c)}</span>`).join('')}</div>`:''}
  <div class="deals"><button class="mendall" ${list.length?'':'disabled'}>${icon('wrench')}<span><b>Repair all your ships</b><small>${list.length?`Free. In Refit it would cost ${R.repairSum(g)} scrap`:'Nothing to repair'}</small></span></button>
  <button class="queue">${icon('trade')}<span><b>Sell your place</b><small>+${queuePay(g)} scrap from the next in the queue</small></span></button></div><p class="hold">While you hold the dock, repairs cost half.</p></div>`;};
// Room by room. What lies behind the next door, and what it may cost, is said first.
export const wreck=(s,g,face)=>{
  const r=rooms[s.room],last=s.found.at(-1),what=last&&!s.trap?`<p class="gain">${last.scrap?`${scrap}<b>+${last.scrap}</b> scrap`:''}</p>${last.card?`<div class="three"><span class="card big r${cards[last.card.kind].rarity} t-${cards[last.card.kind].type}">${face(last.card.kind,last.card.level,{big:true})}</span></div>`:''}`:'';
  const doors=`<ol class="rooms">${rooms.map((x,i)=>`<li class="${i<s.room?'open':i===s.room?s.trap?'trap':'now':''}">${icon(i<s.room?'check':i===s.room&&s.trap?'down':'lock')}<span>${x.name}</span></li>`).join('')}</ol>`;
  return `<div class="panel ${s.trap?'bust':last?'luck':''}">${last||s.trap?'':icon('wreck','big')}<h1>${s.trap?'A trap':last?'It is yours':'A wreck'}</h1><p>${s.trap?`The charge went off. −${Math.round(100*trapped)}% hull on all ships.${s.found.length?' What you found is still yours.':''}`:last?r?'There is one more door.':'That was the last door.':'A dead cruiser, and somebody was here before you. Go as deep as you dare.'}</p>${what}${doors}
    ${r&&!s.trap?`<div class="deals"><button class="search"><span><b>Open ${r.name.toLowerCase()}</b><small class="good"><em>${Math.round(100*r.odds)}%</em>${r.good(g)}</small><small class="bad"><em>${Math.round(100-100*r.odds)}%</em>a trap: −${Math.round(100*trapped)}% hull on all ships</small></span></button></div>`:''}
    <div class="pay"><button class="next ${r&&!s.trap?'quiet':''}">${r&&!s.trap&&last?'Take it and fly on':'Fly on'}</button></div></div>`;
};
export const pickOne=(title,list,face,note='')=>`<div class="panel"><h1>${title}</h1>${note?`<p>${note}</p>`:''}<div class="shelf">${list.map((c,i)=>`<button class="card r${cards[c.kind].rarity??2} t-${cards[c.kind].type}" data-i="${i}">${face(c)}</button>`).join('')}</div><div class="pay"><button class="next quiet">Back</button></div></div>`;
export const trader=(stock,spare,held,face)=>`<div class="panel"><h1>Trader</h1><p class="gain">${scrap}<b>${held}</b> scrap</p>
  <div class="shelf stock">${stock.map((x,i)=>{const p=priced(x);return `<button class="buy ${x.sold?'sold':p>held?'poor':''}" data-i="${i}" ${x.sold?'disabled':''} aria-label="Buy ${cards[x.kind].name} for ${p} scrap"><span class="card r${cards[x.kind].rarity} t-${cards[x.kind].type}">${face(x.kind,x.level,{mods:(x.mods??[]).map(kind=>({kind,level:x.level}))})}</span><b>${x.sold?'Yours':scrap+p}</b></button>`;}).join('')}</div>
  <p class="hold">Hold a card to read about it.</p>
  ${spare.length?`<h2>He buys module cards</h2><div class="shelf spare">${spare.map((c,i)=>`<button class="sell" data-i="${i}" aria-label="Sell ${cards[c.kind].name} for ${offer(c)} scrap"><span class="card r${cards[c.kind].rarity} t-${cards[c.kind].type}">${face(c.kind,c.level,{id:c.id})}</span><b>+${offer(c)}</b></button>`).join('')}</div>`:''}
  <div class="pay"><button class="next">Fly on</button></div></div>`;
export function happening(i,g){
  const e=events[i];
  return `<div class="panel">${icon('event','big')}<h1>${e.title}</h1><p>${e.text}</p><div class="deals">${e.options.map((o,k)=>`<button data-i="${k}" ${o.can&&!o.can(g)?'disabled':''}><span><b>${o.label}</b>${o.odds?`<small class="good"><em>${Math.round(100*o.odds)}%</em>${typeof o.good==="function"?o.good(g):o.good}</small><small class="bad"><em>${Math.round(100-100*o.odds)}%</em>${o.bad}</small>`:`<small>${o.sure(g)}</small>`}</span></button>`).join('')}</div></div>`;
}
export const outcome=(title,{won,sure,say,scrap:got,xp,card},face)=>`<div class="panel ${sure?'':won?'luck':'bust'}"><h1>${sure?title:won?'It worked':'It went wrong'}</h1><p>${say}</p>${got||xp?`<p class="gain">${got?`${scrap}<b>${got>0?'+':'−'}${Math.abs(got)}</b> scrap`:''}${xp?` <b>+${xp}</b> to your rank`:''}</p>`:''}
  ${card?`<div class="three"><span class="card big r${cards[card.kind].rarity??2} t-${cards[card.kind].type}">${face(card.kind,card.level,{big:true,hurt:card.hurt})}</span></div>`:''}<div class="pay"><button class="next">Fly on</button></div></div>`;
