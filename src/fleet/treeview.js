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
// ---- where it grows --------------------------------------------------------
// All of it in hundredths of the room there is, so that it fits any screen. Upright
// the branches leave the trunk three to each side, one above the other. In a wide
// room they rise beside each other. No measuring: the wood is drawn stretched, and
// what lies on it has a place of its own.
//   root  where it leaves the trunk    nodes  its three steps    sign  its name
//   box   what a finger can press
const flip=([x,y])=>[100-x,y];
const limbs=(()=>{
  const tall=(y,left)=>{const l={root:[50,y],nodes:[[38,y-6.500],[23.500,y-12],[9.500,y-19]],sign:[0,y-1],box:[0,y-26,49,30]};
    return left?l:{root:l.root,nodes:l.nodes.map(flip),sign:[100,y-1],box:[51,y-26,49,30]};};
  const wide=(i,left)=>{const x=[[16.500,10.500,7],[29.300,25.500,23],[40.800,40,39.200]][i],l={root:[50,[86,78,69][i]],nodes:[[x[0],62],[x[1],41],[x[2],20]],sign:[x[2],4],box:[[0,20,35][i],0,[19.800,14.800,14.800][i],86]};
    return left?l:{root:l.root,nodes:l.nodes.map(flip),sign:flip(l.sign),box:[100-l.box[0]-l.box[2],0,l.box[2],86]};};
  // In the order Tab takes them: from the left to the right, or up on the left and down on the right.
  const l=[['pack',0,1],['wall',1,1],['crew',2,1],['siege',2,0],['ion',1,0],['carrier',0,0]];
  return Object.fromEntries(l.map(([k,i,left])=>[k,{tall:tall([88,60,32][i]-(left?0:4),left),wide:wide(i,left)}]));
})();
const put=([x,y,w,h],n)=>`--${n}l:${x}%;--${n}t:${y}%;--${n}w:${w}%;--${n}h:${h}%;`;
// Within its own button.
const at=({box:[x,y,w,h]},[a,b],n)=>`--${n}x:${((a-x)/w*100).toFixed(2)}%;--${n}y:${((b-y)/h*100).toFixed(2)}%;`;
// A branch leaves the trunk along it and bends out. Taken, it shines in its colour as
// far as it has come. The next piece is only a shoot.
function wood(rec,way){
  const wide=way==='wide';
  const bend=([a,b],[c,d],up)=>wide&&!up?`M${a} ${b}C${a+(c-a)*.55} ${b-3} ${c+(a-c)*.06} ${b-2} ${c} ${d}`:up&&wide?`M${a} ${b}C${a} ${b-8} ${c} ${d+9} ${c} ${d}`:`M${a} ${b}C${a+(c-a)*(up?.5:.1)} ${b-(up?.5:4)} ${c+(a-c)*.45} ${d+(up?1.500:.5)} ${c} ${d}`;
  const trunk=!wide?'M50 100C48.500 88 51.500 78 50 66S48.800 44 50 28':'M50 100C49.500 94 50.400 88 50 82S50 76 50 69';
  const roots=!wide?'M50 97C44 98 40 97.500 33 100M50 97C56 98 61 97.500 68 100':'M50 96C46 98 43 97 38 100M50 96C54 98 57 97 62 100';
  const all=names.flatMap(k=>{const {root,nodes}=limbs[k][way],n=T.stepAt(rec,k),l=[root,...nodes];
    return nodes.map((p,i)=>({d:bend(l[i],p,i>0),i,on:i<n,next:i===n,c:combos[k].hue}));});
  const path=(p,cls,w)=>`<path class="${cls}" d="${p.d}" style="--c:${p.c};stroke-width:${w}"/>`;
  return `<svg class="wood ${way}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <path class="bark" d="${roots}" style="stroke-width:5"/><path class="bark" d="${trunk}" style="stroke-width:${wide?20:11}"/>${wide?'':`<path class="bark" d="M50 100C48.500 88 51.500 78 50 66S49.300 58 49.300 54" style="stroke-width:16"/><path class="bark" d="M50 100C48.900 91 50.300 84 50.400 77" style="stroke-width:22"/>`}
    ${all.map(p=>path(p,'bark',[9,6,4][p.i])).join('')}
    <path class="sap" d="${trunk}" style="opacity:${(.25+.75*T.taken(rec)/T.whole).toFixed(2)};stroke-width:${wide?6:5}"/>
    ${all.filter(p=>p.on).map(p=>path(p,'halo',[16,12,10][p.i])+path(p,'live',[5,4,3][p.i])).join('')}${all.filter(p=>p.next).map(p=>path(p,'shoot',2)).join('')}</svg>`;
}
const leaf='M0 0C5-5 6-13 0-19C-6-13-5-5 0 0Z';
const leaves=`<svg class="leaves" viewBox="-40 -40 80 80" aria-hidden="true">${[[-62,1],[-24,.8],[18,1.050],[58,.85],[112,.75],[-116,.8]].map(([a,k])=>`<path d="${leaf}" transform="rotate(${a}) translate(0 -17) scale(${k})"/>`).join('')}</svg>`;
const art=()=>new URL('./art/',import.meta.url).href;
// rec: what the player's own war remembers. In a daily run that is not g.records.
export function overview(g,rec){
  const grown=T.taken(rec);
  const limb=k=>{const c=combos[k],n=T.next(rec,k),spot=limbs[k];
    return `<button class="limb ${spot.tall.sign[0]?'right':''}" data-style="${k}" style="--c:${c.hue};${put(spot.tall.box,'')}${put(spot.wide.box,'w')}" aria-label="${c.name}. ${T.branches[k].pitch} ${T.stepAt(rec,k)} of ${T.steps} steps taken${n?`. Next: ${T.nameAt(k,n.step)}, ${n.price} cores`:''}">
      <b class="sign" style="${at(spot.tall,spot.tall.sign,'')}${at(spot.wide,spot.wide.sign,'w')}">${icon(c.icon)}${c.name}</b>
      ${[1,2,3].map(s=>`<i class="node ${state(rec,k,s)}" style="${at(spot.tall,spot.tall.nodes[s-1],'')}${at(spot.wide,spot.wide.nodes[s-1],'w')}">${s<=T.stepAt(rec,k)?leaves:''}<s>${glyph(k,s)}</s>${s===n?.step?`<small>${core}${n.price}</small>`:''}</i>`).join('')}</button>`;};
  return `<div class="panel" role="dialog" aria-modal="true" aria-labelledby="tree-title"><div class="top"><h2 id="tree-title">Tech tree</h2><span class="taken">${grown} of ${T.whole}</span><button class="x round" aria-label="Close">${icon('close')}</button></div>
    <div class="pages" tabindex="0"><div class="canopy">${wood(rec,'tall')}${wood(rec,'wide')}${Object.keys(limbs).map(limb).join('')}<div class="seed">${purse(rec)}</div></div>
    <p class="income">${g.daily?'<span>This is for your own war. A daily run uses nothing from here and brings no cores.</span>':`<span>Cores forge the steps that glow, and they stay with you from war to war. A battle won gives ${T.pays.fight}, an elite ${T.pays.elite}, a boss ${T.worth('boss',dangerOf(g))}.</span>`}</p></div></div>`;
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
