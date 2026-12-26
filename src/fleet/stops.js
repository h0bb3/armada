import {cards} from './cards.js';
import {icon,scrap} from './icons.js';
import {events,priced,offer} from './way.js';

// The places without a battle: the shipyard, the trader and what happens out
// there. Only pictures here; way.js has the rules and game.js the buttons.
// face(kind,level,options) draws a card, held is the scrap there is.
export const yard=({cards:n,retire})=>`<div class="panel"><h1>Shipyard</h1><p>One job before you fly on.</p>
  <div class="deals"><button class="improve" ${n?'':'disabled'}>${icon('up')}<span><b>Improve one card</b><small>${n?'One level up, for free':'No card to improve'}</small></span></button>
  <button class="retire" ${retire?'':'disabled'}>${icon('scrapping')}<span><b>Retire one ship</b><small>${retire?'It leaves your deck, for free':'Your deck is too small to spare one'}</small></span></button></div>${n||retire?'':'<button class="next">Fly on</button>'}</div>`;
export const pickOne=(title,list,face,note='')=>`<div class="panel"><h1>${title}</h1>${note?`<p>${note}</p>`:''}<div class="shelf">${list.map((c,i)=>`<button class="card r${cards[c.kind].rarity??2} t-${cards[c.kind].type}" data-i="${i}">${face(c)}</button>`).join('')}</div><div class="pay"><button class="next quiet">Back</button></div></div>`;
export const trader=(stock,spare,held,face)=>`<div class="panel"><h1>Trader</h1><p class="gain">${scrap}<b>${held}</b> scrap</p>
  <div class="shelf stock">${stock.map((x,i)=>{const p=priced(x);return `<button class="buy ${x.sold?'sold':p>held?'poor':''}" data-i="${i}" ${x.sold?'disabled':''} aria-label="Buy ${cards[x.kind].name} for ${p} scrap"><span class="card r${cards[x.kind].rarity} t-${cards[x.kind].type}">${face(x.kind,x.level,{mods:(x.mods??[]).map(kind=>({kind,level:x.level}))})}</span><b>${x.sold?'Yours':scrap+p}</b></button>`;}).join('')}</div>
  <p class="hold">Hold a card to read about it.</p>
  ${spare.length?`<h2>He buys loose modules</h2><div class="shelf spare">${spare.map((c,i)=>`<button class="sell" data-i="${i}" aria-label="Sell ${cards[c.kind].name} for ${offer(c)} scrap"><span class="card r${cards[c.kind].rarity} t-${cards[c.kind].type}">${face(c.kind,c.level,{id:c.id})}</span><b>+${offer(c)}</b></button>`).join('')}</div>`:''}
  <div class="pay"><button class="next">Fly on</button></div></div>`;
export function happening(i,g){
  const e=events[i];
  return `<div class="panel">${icon('event','big')}<h1>${e.title}</h1><p>${e.text}</p><div class="deals">${e.options.map((o,k)=>`<button data-i="${k}" ${o.can&&!o.can(g)?'disabled':''}><span><b>${o.label}</b>${o.odds?`<small class="good"><em>${Math.round(100*o.odds)}%</em>${o.good}</small><small class="bad"><em>${Math.round(100-100*o.odds)}%</em>${o.bad}</small>`:`<small>${o.sure(g)}</small>`}</span></button>`).join('')}</div></div>`;
}
export const outcome=(title,{won,sure,say,scrap:got,xp,card},face)=>`<div class="panel ${sure?'':won?'luck':'bust'}"><h1>${sure?title:won?'It worked':'It went wrong'}</h1><p>${say}</p>${got||xp?`<p class="gain">${got?`${scrap}<b>${got>0?'+':'−'}${Math.abs(got)}</b> scrap`:''}${xp?` <b>+${xp}</b> to your rank`:''}</p>`:''}
  ${card?`<div class="three"><span class="card big r${cards[card.kind].rarity??2} t-${cards[card.kind].type}">${face(card.kind,card.level,{big:true})}</span></div>`:''}<div class="pay"><button class="next">Fly on</button></div></div>`;
