import {combos,tier,stepsOf,givesOf,lab} from './combos.js';
import {cards,fill} from './cards.js';
import {icon} from './icons.js';
import {vessel} from './vessels.js';
import * as R from './rules.js';
import * as T from './tree.js';
import {found} from './finds.js';
import {shell} from './starmap.js';

// The tech tree on the screen, and the pages that explain each way to play. No
// rules here (tree.js). game.js has the buttons.
export const core='<svg class="i core" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.800l7 7.400-7 13-7-13z"/><path d="M5 9.200h14M9 9.200l3 13 3-13"/></svg>';
const purse=rec=>`<div class="cores" aria-label="${T.cores(rec)} cores">${core}<b>${T.cores(rec)}</b></div>`;
// A button that leads to the page of one way to play, from any text about it.
export const how=k=>`<button class="to-style" data-style="${k}" style="--c:${combos[k].hue}">${icon('branch')}How to play ${combos[k].name}${icon('more')}</button>`;
const art=()=>new URL('./art/',import.meta.url).href;
// ---- the chart ---------------------------------------------------------------
// rec: what the player's own war remembers. In a daily run that is not g.records.
// The chart itself is starmap.js: this is the sheet around it.
export function overview(g,rec){
  return `<div class="panel" role="dialog" aria-modal="true" aria-labelledby="tree-title"><div class="top"><h2 id="tree-title">Tech tree</h2><span class="taken">${T.taken(rec)} of ${T.whole}</span>${purse(rec)}<button class="x round" aria-label="Close">${icon('close')}</button></div>
    <div class="skyroom">${shell(rec)}</div><div class="s-below" aria-live="polite"></div></div>`;
}
// The cards of the example are counted out, ship and modules, one after the other.
function example(k){
  const c=combos[k],e=T.branches[k].example;let n=0;
  const mark=kind=>combos[k].of.includes(kind)?`<b class="nr">${++n}</b>`:'';
  const ship=x=>{const [kind,...mods]=x.split('+');return `<span class="one">${vessel(kind)}${mark(kind)}<small>${cards[kind].name.replace(' wing','s')}</small>${mods.map(m=>`<em>${icon(m)}${cards[m].name}${mark(m)}</em>`).join('')}</span>`;};
  const rows=[['Wings',e.wings],['Front',e.front],['Back',e.back],['',[['flagship',...e.flag].join('+')]]].filter(([,l])=>l?.length).map(([name,l])=>`<div class="line-up"><u>${name}</u>${l.map(ship).join('')}</div>`).join('');
  return `<div class="example">${rows}</div><p class="sum">${icon(c.icon)}<span><b>${n} cards:</b> ${c.say(c.gives[combos[k].at.filter(a=>n>=a).length-1])}.</span></p>`;
}
export const counted=k=>{const e=T.branches[k].example;return [...e.front,...e.back,...e.wings??[],['flagship',...e.flag].join('+')].flatMap(x=>x.split('+')).filter(x=>combos[k].of.includes(x)).length;};
const stateWord={own:'Yours',dark:'Forged',able:'Can be forged',near:'',far:''};
export function page(g,rec,k){
  const c=combos[k],b=T.branches[k],deck=R.built(g)[k],open=R.open(g),here=open?0:R.fielded(g)[k],shut=c.sealed&&!T.has(rec,`${k}.G`);
  const mine=T.stars.filter(s=>s.style===k),got=mine.filter(s=>T.has(rec,s.id)).length,steps=stepsOf(k),gives=givesOf(k),third=steps.length===c.at.length;
  const row=s=>{const st=T.stateOf(rec,s.id);return `<li class="${st}"><button data-star="${s.id}"><s ${s.card?`style="background-image:url(${art()}m-${s.card}.webp)"`:''}>${s.card?'':icon({plan:'plan',law:'book',master:'star',crown:'crown',fork:'fork',passive:'plus'}[s.kind])}</s><span><small>${T.kindWord[s.kind]}</small><b>${s.name}</b></span><em>${st==='own'||st==='dark'?icon('check'):`${core}${s.price}`}</em></button></li>`;};
  return `<div class="panel" role="dialog" aria-modal="true" aria-labelledby="tree-title" style="--c:${c.hue}"><div class="top"><button class="x back" aria-label="Back">${icon('back')}</button><h2 id="tree-title">${icon(c.icon)}${c.name}</h2>${purse(rec)}</div>
    <div class="pages" tabindex="0"><div class="learn"><p class="lead">${b.pitch}</p>${shut?`<p class="note sealed">${icon('lock')}<span>A way to play that the tech tree opens. Forge <b>${cards[b.module].name}</b> and its cards begin to count.</span></p>`:''}
      <ul class="tiers">${steps.map((a,i)=>`<li class="${tier(k,here)===i+1?'on':''}"><b>${a}<small>cards</small></b><span>${c.say(gives[i])}</span></li>`).join('')}${third?`<li class="later"><b>${c.more[0]}<small>cards</small></b><span>${c.say(c.more[1])}${icon('lock')}</span></li>`:''}</ul>
      <p class="note">Only cards in the battle count: ships, and the modules on them. ${open?`<b>${deck} in your deck.</b>`:`<b>${here} on the board now</b>, ${deck} in your whole deck.`}</p>
      <h3>These count</h3><p class="parts">${[...c.of,...lab().also?.[k]??[]].map(x=>`<i class="${found(rec,x)?'':'shut'}">${cards[x].type==='module'?icon(x):icon(x==='bombers'?'bomber':x==='fighters'?'craft':x==='medic'?'wrench':'fly')}${cards[x].name}${found(rec,x)?'':icon('lock')}</i>`).join('')}</p>
      <h3>An example</h3>${example(k)}
      <h3>How to build it</h3><ol class="how">${b.build.map(x=>`<li>${x}</li>`).join('')}</ol><p class="beware">${icon('hit')}<span>${b.beware}</span></p></div>
    <div class="grow"><h3>Its stars${g.daily?', for your own war':''}<small>${got} of ${mine.length}</small></h3><ol class="path">${mine.map(row).join('')}</ol></div></div>
    <div class="go"><button class="next to-chart" data-star="${T.able(rec).find(s=>s.style===k)?.id??mine.find(s=>!T.has(rec,s.id))?.id??`${k}.G`}">${icon('branch')}Show in the star chart</button></div></div>`;
}
// ---- after a battle --------------------------------------------------------
// Only what is worth a look: a way to play that was found, and the big rewards.
export const learnt=t=>!t?.styles.length?'':`<div class="learnts">${t.styles.map(k=>`<button class="learnt to-style" data-style="${k}" style="--c:${combos[k].hue}"><s style="background-image:url(${art()}m-${T.branches[k].module}.webp)"></s><span><b>${combos[k].name} worked</b><small>You found ${cards[T.branches[k].module].name}, a new module. ${t.given.includes(k)?`Fit it on a ${cards[T.branches[k].module].on==='fighters'?'fighter wing':'ship'}.`:'It turns up among your prizes.'}</small></span>${icon('more')}</button>`).join('')}</div>`;
// corner: after a boss the page is full, so only the number stands, at the top.
export const paid=(t,corner)=>t?.cores?`<span class="mint ${corner?'corner':''}" ${corner?`role="img" aria-label="${t.cores} ${t.cores>1?'cores':'core'} for the tech tree"`:''}>${core}+${t.cores}${corner?'':t.cores>1?' cores':' core'}</span>`:'';
// When the war is over: what it brought home, and that there is something to do with it.
export function harvest(g){
  const rec=g.records,n=g.run?.cores??0;if(g.daily)return '';
  return `<button class="harvest ${T.affords(rec)?'ready':''}">${core}<span><b>${n?`+${n} cores from this war`:'Tech tree'}</b><small>${T.affords(rec)?`You have ${T.cores(rec)}. Forge a star for the next war`:`You have ${T.cores(rec)}. They stay with you`}</small></span>${icon('more')}</button>`;
}
// The first time there is something to do with the cores, and nothing has been done yet.
export const calls=g=>!g.daily&&T.affords(g.records)&&!g.seen.cores;
export const first=g=>`<button class="harvest ready">${core}<span><b>${T.cores(g.records)} cores for the tech tree</b><small>Forge a star. It is yours in every war</small></span>${icon('more')}</button>`;
// Under New game: which way to play to begin with. Only when there is one to choose.
export function plans(rec,chosen){
  const l=T.blueprints(rec);
  return `<div class="plans">${l.length?`<div role="group" aria-label="Blueprint"><span>Blueprint</span><button data-plan="" aria-pressed="${!chosen}">None</button>${l.map(k=>`<button data-plan="${k}" aria-pressed="${k===chosen}" style="--c:${combos[k].hue}">${icon(combos[k].icon)}${combos[k].name}</button>`).join('')}</div>
    <p>${chosen?`A ${cards[T.branches[chosen].module].name} in your deck, and cards for ${combos[chosen].name} turn up more often. Your first prize brings no module.`:'No lean. Any way to play may turn up.'}</p>`:''}<button class="to-tree">${icon('branch')}<span><b>Tech tree</b><small>${T.affords(rec)?'You can forge a star':`${T.taken(rec)} of ${T.whole} stars`}</small></span><em>${core}${T.cores(rec)}</em></button></div>`;
}
