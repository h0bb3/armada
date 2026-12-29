import {combos,names,doctrines,tier,combosOf} from './combos.js';
import {cards,fill} from './cards.js';
import {icon} from './icons.js';
import {vessel} from './vessels.js';
import * as R from './rules.js';
import * as T from './tree.js';
import {found} from './finds.js';
import {dangerOf} from './admirals.js';

// The tech tree on the screen, and the pages that explain each way to play. No
// rules here (tree.js). game.js has the buttons.
export const core='<svg class="i core" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500l8 4.700v9.600l-8 4.700-8-4.700V7.200z"/><path d="M12 7.500l4 4.500-4 4.500L8 12z"/></svg>';
const purse=rec=>`<div class="cores" aria-label="${T.cores(rec)} cores">${core}<b>${T.cores(rec)}</b></div>`;
const glyph=(k,step)=>step===1?icon(T.branches[k].module):step===2?icon('plan'):icon('book');
const kindWord=['','Module','Blueprint','Doctrine'];
// taken, the one that is next, or what lies behind it.
const state=(rec,k,step)=>{const n=T.stepAt(rec,k);return step<=n?'t-done':step===n+1?T.prices[step-1]<=T.cores(rec)?'t-next t-able':'t-next':'t-far';};
// A button that leads to the page of one way to play, from any text about it.
export const how=k=>`<button class="to-style" data-style="${k}" style="--c:${combos[k].hue}">${icon('branch')}How to play ${combos[k].name}${icon('more')}</button>`;
const art=()=>new URL('./art/',import.meta.url).href;
// rec: what the player's own war remembers. In a daily run that is not g.records.
export function overview(g,rec){
  const deck=R.built(g);
  const row=k=>{const c=combos[k],n=T.next(rec,k);
    return `<button class="limb" data-style="${k}" style="--c:${c.hue}" aria-label="${c.name}. ${T.branches[k].pitch} ${T.stepAt(rec,k)} of ${T.steps} steps taken${n?`. Next: ${T.nameAt(k,n.step)}, ${n.price} cores`:''}">
      <span class="what">${icon(c.icon)}<span><b>${c.name}</b><small>${T.branches[k].pitch}</small></span>${icon('more')}</span>
      <span class="nodes">${[1,2,3].map(s=>`<i class="${state(rec,k,s)}"><s>${glyph(k,s)}</s><small>${s<=T.stepAt(rec,k)?icon('check'):s===n?.step?`${core}${n.price}`:kindWord[s]}</small></i>`).join('')}</span></button>`;};
  return `<div class="panel" role="dialog" aria-modal="true" aria-labelledby="tree-title"><div class="top"><h2 id="tree-title">Tech tree</h2>${purse(rec)}<button class="x round" aria-label="Close">${icon('close')}</button></div>
    <div class="pages" tabindex="0"><p class="lead">${g.daily?'This is for your own war. A daily run is the same for everybody: it uses nothing from here and brings no cores.':'Six ways to play. What you find and forge here stays with you from war to war.'}</p>
    <div class="limbs">${[...names].sort((a,b)=>(deck[b]>=combos[b].at[0])-(deck[a]>=combos[a].at[0])).map(row).join('')}</div>
    ${g.daily?'':`<p class="income">${core}<span>Every battle you win gives cores, also in a war you lose. A win ${T.pays.fight}, an elite ${T.pays.elite}, a boss ${T.worth('boss',dangerOf(g))}.</span></p>`}</div></div>`;
}
// The cards of the example are counted out, ship and modules, one after the other.
function example(k){
  const c=combos[k],e=T.branches[k].example;let n=0;
  const mark=kind=>combosOf(kind).includes(k)?`<b class="nr">${++n}</b>`:'';
  const ship=x=>{const [kind,...mods]=x.split('+');return `<span class="one">${vessel(kind)}${mark(kind)}<small>${cards[kind].name.replace(' wing','s')}</small>${mods.map(m=>`<em>${icon(m)}${cards[m].name}${mark(m)}</em>`).join('')}</span>`;};
  const rows=[['Wings',e.wings],['Front',e.front],['Back',e.back],['',[['flagship',...e.flag].join('+')]]].filter(([,l])=>l?.length).map(([name,l])=>`<div class="line-up"><u>${name}</u>${l.map(ship).join('')}</div>`).join('');
  return `<div class="example">${rows}</div><p class="sum">${icon(c.icon)}<span><b>${n} cards:</b> ${c.say(c.gives[tier(k,n)-1])}.</span></p>`;
}
export const counted=k=>{const e=T.branches[k].example;return [...e.front,...e.back,...e.wings??[],['flagship',...e.flag].join('+')].flatMap(x=>x.split('+')).filter(x=>combosOf(x).includes(k)).length;};
export function page(g,rec,k){
  const c=combos[k],b=T.branches[k],n=T.stepAt(rec,k),next=T.next(rec,k),deck=R.built(g)[k],open=R.open(g),here=open?0:R.fielded(g)[k],m=cards[b.module],d=doctrines[b.doctrine];
  const text=[null,
    `<p>${fill(m.text,b.module,1)}</p><small>${n?'It turns up among your prizes.':`Win a battle ${g.daily?'in your own war ':''}with ${c.name} at work to find one, or forge it here.`}</small>`,
    `<p>Begin a new game with a ${m.name} in your deck. Cards for ${c.name} turn up more often, and your first prize brings no module.</p><small>You choose it under New game.</small>`,
    `<p class="good">${d.good}</p><p class="bad">${d.bad}</p><small>One of the doctrines you may be offered after an elite or a boss.</small>`];
  const step=s=>`<li class="${state(rec,k,s)}"><s ${s===1?`style="background-image:url(${art()}m-${b.module}.webp)"`:''}>${s===1?'':glyph(k,s)}</s><span><small>${kindWord[s]}</small><b>${T.nameAt(k,s)}</b>${text[s]}</span><em>${s<=n?icon('check'):`${core}${T.prices[s-1]}`}</em></li>`;
  return `<div class="panel" role="dialog" aria-modal="true" aria-labelledby="tree-title" style="--c:${c.hue}"><div class="top"><button class="x back" aria-label="Back">${icon('back')}</button><h2 id="tree-title">${icon(c.icon)}${c.name}</h2>${purse(rec)}</div>
    <div class="pages" tabindex="0"><div class="learn"><p class="lead">${b.pitch}</p>
      <ul class="tiers">${c.at.map((a,i)=>`<li class="${tier(k,here)===i+1?'on':''}"><b>${a}<small>cards</small></b><span>${c.say(c.gives[i])}</span></li>`).join('')}</ul>
      <p class="note">Only cards in the battle count: ships, and the modules on them. ${open?`<b>${deck} in your deck.</b>`:`<b>${here} on the board now</b>, ${deck} in your whole deck.`}</p>
      <h3>These count</h3><p class="parts">${c.of.map(x=>`<i class="${found(rec,x)?'':'shut'}">${cards[x].type==='module'?icon(x):icon(x==='bombers'?'bomber':x==='fighters'?'craft':x==='medic'?'wrench':'fly')}${cards[x].name}${found(rec,x)?'':icon('lock')}</i>`).join('')}</p>
      <h3>An example</h3>${example(k)}
      <h3>How to build it</h3><ol class="how">${b.build.map(x=>`<li>${x}</li>`).join('')}</ol><p class="beware">${icon('hit')}<span>${b.beware}</span></p></div>
    <div class="grow"><h3>What you can unlock${g.daily?' in your own war':''}</h3><ol class="path">${[1,2,3].map(step).join('')}</ol></div></div>
    <div class="go">${next?`<button class="next forge ${next.price<=T.cores(rec)?'':'poor'}">Forge ${T.nameAt(k,next.step)}<b>${core}${next.price}</b></button>`:`<p class="all-done">${icon('check')}You have everything in this branch.</p>`}</div></div>`;
}
// ---- after a battle --------------------------------------------------------
// Only what is worth a look: a way to play that was found, and the big rewards.
export const learnt=t=>!t?.styles.length?'':`<div class="learnts">${t.styles.map(k=>`<button class="learnt to-style" data-style="${k}" style="--c:${combos[k].hue}"><s style="background-image:url(${art()}m-${T.branches[k].module}.webp)"></s><span><b>${combos[k].name} worked</b><small>You found ${cards[T.branches[k].module].name}, a new module. ${t.given.includes(k)?'It is in your store.':'It turns up among your prizes.'}</small></span>${icon('more')}</button>`).join('')}</div>`;
// corner: after a boss the page is full, so only the number stands, at the top.
export const paid=(t,corner)=>t?.cores?`<span class="mint ${corner?'corner':''}" ${corner?`role="img" aria-label="${t.cores} ${t.cores>1?'cores':'core'} for the tech tree"`:''}>${core}+${t.cores}${corner?'':t.cores>1?' cores':' core'}</span>`:'';
// When the war is over: what it brought home, and that there is something to do with it.
export function harvest(g){
  const rec=g.records,n=g.run?.cores??0;if(g.daily)return '';
  return `<button class="harvest ${T.affords(rec)?'ready':''}">${core}<span><b>${n?`+${n} cores from this war`:'Tech tree'}</b><small>${T.affords(rec)?`You have ${T.cores(rec)}. Forge something for the next war`:`You have ${T.cores(rec)}. They stay with you`}</small></span>${icon('more')}</button>`;
}
// Under New game: which way to play to begin with. Only when there is one to choose.
export function plans(rec,chosen){
  const l=T.blueprints(rec);
  return `<div class="plans">${l.length?`<div role="group" aria-label="Blueprint"><span>Blueprint</span><button data-plan="" aria-pressed="${!chosen}">None</button>${l.map(k=>`<button data-plan="${k}" aria-pressed="${k===chosen}" style="--c:${combos[k].hue}">${icon(combos[k].icon)}${combos[k].name}</button>`).join('')}</div>
    <p>${chosen?`A ${cards[T.branches[chosen].module].name} in your deck, and cards for ${combos[chosen].name} turn up more often. Your first prize brings no module.`:'No lean. Any way to play may turn up.'}</p>`:''}<button class="to-tree">${icon('branch')}<span><b>Tech tree</b><small>${T.affords(rec)?'You can forge something':`${T.taken(rec)} of ${T.whole} steps`}</small></span><em>${core}${T.cores(rec)}</em></button></div>`;
}
