import {goesOn,cards,finders,grow,amount,fill,ionTold,shipStats,done,weak,refit,refits} from './cards.js';
import {course,charge,deserted,hindsight,leaveAt,stand} from './hindsight.js';
import {lessons,turnName,turns} from './lesson.js';
import {fight,surely,eased,odds,wins,muster,drawn,guestsOf,strength,matchups,slow,spots,doomed,catches,rules,place as berthOf} from './combat.js';
import * as R from './rules.js';
import {watch} from './watch.js';
import {icon,scrap,star} from './icons.js';
import {vessel,plate,hullLeft,tint} from './vessels.js';
import * as chief from './chief.js';
import {deeds,bossAt} from './bosses.js';
import {groundIn,taskIn,goalOf,oddsOf,spares as spared,groundOf,taskOf} from './sites.js';
import {answers} from './threat.js';
import {finds,found,needs,needOf,tally as foundOf,lightOf} from './finds.js';
import {plain,sector,sectorIn,actOf,last as lastAct,ranks,rankOf,progress,fame,log} from './career.js';
import {promotion,rankLine,reached,records,recordsSheet,tour,backup,backupAsk,eraseAsk,eraseSure} from './journey.js';
import * as M from './realm.js';
import * as atlas from './atlas.js';
import {pager} from './pager.js';
import {stands,pressOf,hand as grip,press,carry,nearest,above,seen,settle as nestle,back,noThrow,canRoll} from './hand.js';
import * as W from './way.js';
import * as stops from './stops.js';
import * as shop from './workshop.js';
import * as guide from './codex.js';
import * as pack from './pack.js';
import * as builds from './builds.js';
import {readiness,scale} from './ready.js';
import * as T from './tree.js';
import * as tree from './treeview.js';
import * as helm from './commission.js';
import {admirals,admiralOf,dangerOf,bossFell} from './admirals.js';
import {combos,doctrines,names as combosAll,combosOf,tier,power,hullBy,ownBy,mendBy,shieldBy,study as stars} from './combos.js';
import * as starmap from './starmap.js';
import {shuffle as riffle,rustle} from './shuffle.js';
import {soundtrack} from './music.js';
import * as D from './daily.js';
import * as B from './backup.js';
import {title} from './title.js';

const base=new URL('./',import.meta.url).href,art=name=>`${base}art/${name}.webp`;
const root=document.getElementById('fleet'),poster=document.getElementById('front');
const make=(html)=>{const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild;};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// The fleet of the version before this one is under a key of its own, and that
// version still plays it (v1/).
const key=B.keys.campaign,before1='armada-fleet-1';
// The daily run lies under a key of its own (daily.js). campaign is the player's
// own war, and g is what is played now: that one or the run in the diary.
const dayKey=B.keys.daily;
// A saved game is put right when it is read, also the one of a backup.
const mended=x=>R.mend(x);
// A browser that keeps nothing has no shelf at all: even naming localStorage can throw.
const shelf=(()=>{try{return localStorage;}catch{return null;}})();
// A restore that was begun and not finished (backup.js) waits for the page that has the game: unfinished, below.
// unsettled: this page could not take it back yet, and saves nothing until it has. Otherwise what is played on
// would be taken back with it when the page next begins (Codex: 287 scrap saved, 245 after the reload).
let unsettled=false,wrote=false;
function settled(){
  if(!unsettled)return true;
  if(!B.settle(shelf)||B.pending(shelf))return false;
  unsettled=false;return true;
}
let campaign=null,diary=null,g=load();
// What the tech tree has made of the synergies, for every screen that counts them (combos.js).
stars(()=>R.lab(g));
function load(){
  campaign=loadOwn();diary=loadDaily();
  if(!diary.on)return campaign;
  lit(diary.game);return diary.game;
}
function loadDaily(){
  try{const s=localStorage.getItem(dayKey);if(s)return D.read(s,mended);}
  catch{try{localStorage.setItem(dayKey+'-broken',localStorage.getItem(dayKey));}catch{}}
  return D.empty();
}
// The lights are won and chosen in the player's own war, and shine in both.
function lit(run){const {light}=campaign.records;if(light)run.records.light=light;else delete run.records.light;}
function loadOwn(){
  try{const s=JSON.parse(localStorage.getItem(key));if(s?.v===1)return mended(s);}
  // What can not be read is put aside, not written over.
  catch{try{localStorage.setItem(key+'-broken',localStorage.getItem(key));}catch{}}
  return R.fresh();
}
// The fleet is played in one window at a time. The others stand still until
// they are asked to take over, and then begin from what was saved.
// front: the title, while it is up (title.js).
let here=true,front=null;
function save(){
  if(!here)return;
  // What the systems paid while the game was closed is counted when the player goes in (welcome), and until then from the same time.
  if(!front?.due)g.away=Date.now();g.news=[...fresh];R.spent(g);
  if(g.daily){diary.game=g;diary.on=true;return saveDaily();}
  campaign=g;saveOwn();
  if(diary.on){diary.on=false;saveDaily();}
}
const saveOwn=()=>{if(here&&settled())try{wrote=true;localStorage.setItem(key,JSON.stringify(campaign));}catch{}};
// That it can not be kept is said once, each time the daily run is taken up.
let unkept=false;
function saveDaily(){
  if(!here)return;
  try{if(!settled())throw new Error('unsettled');wrote=true;localStorage.setItem(dayKey,JSON.stringify(diary));unkept=false;}
  catch{if(diary.on&&!unkept){unkept=true;setTimeout(()=>toast('This browser can not save. Your run is lost if you close the page.'));}}
}
// A daily run that can not be shown is put aside, and the player's own war is there again.
function safely(show){
  try{show();}
  catch(e){
    if(!g.daily)throw e;
    try{localStorage.setItem(dayKey+'-broken',JSON.stringify(g));}catch{}
    diary.game=null;diary.on=false;
    try{localStorage.setItem(dayKey,JSON.stringify(diary));}catch{throw e;}
    here=false;console.warn(e);location.reload();
  }
}
const lock=(options,got=()=>{})=>navigator.locks.request(key,options,l=>{if(!l)return false;got();return new Promise(()=>{});});
function elsewhere(){
  here=false;
  if(document.getElementById('elsewhere'))return;
  if(live)live.done=true;
  stage3d?.stop();root.inert=true;
  const el=make('<div id="elsewhere"><h1>Your fleet is open in another window</h1><button>Play here</button></div>');
  el.querySelector('button').onclick=()=>lock({steal:true},()=>location.reload()).catch(()=>{});
  document.body.append(el);
}
// Without locks, as in a sandboxed frame, there is nothing to share either.
const stolen=e=>{if(e?.name==='AbortError')elsewhere();};
async function claim(){
  try{
    if(await lock({ifAvailable:true})!==false)return;
  }catch(e){return stolen(e);}
  // A window that is just closing gets a moment to let go.
  here=false;
  lock({signal:AbortSignal.timeout(500)},()=>{if(adrift)return;here=true;g=load();fresh=new Set(g.news);shown(()=>{home();welcome();});}).catch(()=>elsewhere());
}

// Only what is done to the fleet is heard, never a tap that just looks around.
// The recordings are the battle's own and arrive with its engine.
const music=soundtrack();
// Which piece belongs to the screen. No browser plays before the first touch.
let touched=false;
function tune(name=busy?null:'yard',how){if(!g.music)music.stop();else if(touched&&name)music.play(name,how);}
for(const type of ['pointerup','keydown'])addEventListener(type,()=>{if(touched)return;touched=true;tune();},{capture:true});
const sound=name=>{if(g.sound)stage3d?.sounds.play(name);};

// ---- the fleet screen -----------------------------------------------------
const rows='<div class="row front" data-row="front"></div><div class="row back" data-row="back"></div><div class="row flag" data-row="flag"></div>';
root.innerHTML=`
<div id="backdrop"><canvas></canvas></div>
<main id="yard">
  <header><button class="where"><b><span id="nr"></span></b><span id="foe"></span></button><button id="install" hidden>${icon('install')}Install</button>
    <button class="purse" id="purse">${scrap}<b>0</b></button><button id="menu" class="round" aria-label="Menu">${icon('menu')}</button></header>
  <section id="board">
    <div class="zone foe"><div class="row flag" data-row="flag"></div><div class="row back" data-row="back"></div><div class="row front" data-row="front"></div><button id="ways" hidden>${icon('fly')}<b>No target yet</b><span>Choose one on the map</span></button><div class="terms"><button id="deed" hidden></button><button id="site" hidden></button></div></div>
    <button id="line"><div class="meter"><i></i><span>Win chance <b>0%</b></span><small class="toll"></small>${icon('more')}</div><div id="why"></div></button>
    <div id="berths"><div class="zone own">${rows}</div></div>
  </section>
  <section id="deck"><div class="bar"><span id="title"></span><button id="more" hidden>Details</button>
    <button id="again" class="tool" aria-label="Modules as before" hidden>${icon('again')}<span>Modules as before</span></button>
    <button id="redraw" class="tool" aria-pressed="false" hidden>${icon('dice')}<span>Redraw</span></button>
    <button id="pack" class="tool" aria-haspopup="dialog" hidden>${icon('loadouts')}<span></span></button>
    <button id="undo" class="round" hidden></button><button id="command"><em hidden></em>${star}<b></b></button></div><div id="kit" hidden></div><div id="hand"></div><span id="told" class="unseen" role="status"></span></section>
  <footer><button id="auto" hidden>Auto</button><button id="away" hidden></button><button id="go">Attack</button></footer>
</main>
<div id="sheet" hidden></div>
<div id="build" hidden></div>
<div id="map" hidden></div>
<nav id="pages" aria-label="Pages" hidden></nav>
<div id="coach" hidden></div>
<div id="toast" role="status"></div>
<canvas id="space" hidden></canvas>
<div id="hud" hidden>
  <div class="sides"><div class="side me"><span>Your flagship</span><div class="bar"><i class="lag"></i><i class="hull"></i><i class="field"></i></div><em></em><div class="laws"></div></div>
    <div class="side foe"><span></span><div class="bar"><i class="lag"></i><i class="hull"></i><i class="field"></i></div><em></em></div></div>
  <p id="whatif" hidden></p><div id="omen" hidden></div><div id="tags"></div><div id="news"></div>
  <div id="steer" hidden><div id="stick"><i></i></div><div class="rise"><button id="up" class="round" aria-label="Fly up">${icon('up')}</button><button id="down" class="round" aria-label="Fly down">${icon('down')}</button></div></div>
  <div id="reel" hidden><div class="falls"></div><input type="range" min="0" step=".1" aria-label="Time in the battle"><output></output></div>
  <div id="focus" hidden></div>
  <button id="tear" hidden></button>
  <div class="tools"><button id="hold" class="round"></button><button id="flee" hidden></button><button id="fly"></button><button id="mute" class="round"></button><button id="fast">1×</button><button id="skip">Skip</button><button id="done" hidden>Done</button></div>
</div>
<div id="jump" hidden><canvas></canvas><div><div class="face"></div><small></small><b></b><div class="load"><i></i></div></div></div>
<div id="result" hidden></div>`;
const $=s=>root.querySelector(s);
const own=$('.zone.own'),foes=$('.zone.foe'),berths=$('#berths');
// New cards, and cards just taken off a ship, lie first in the hand.
let chosen=null,fresh=new Set(g.news),recent=new Set(),lastOdds=null,busy=false;

const seatAt=(row,i)=>row==='flag'?g.flag:g[row][i];
// Each ship is a card of its own, with what is on board. Modules lie in piles.
const stackKey=c=>c.modules?'ship'+c.id:c.kind+c.level;
const levelMark=l=>l>1?`<u class="lv">${l}</u>`:'';
function moduleDots(mods,slots){
  let out='';
  for(let i=0;i<slots;i++){const m=mods[i];out+=m?`<s class="r${cards[m.kind].rarity}">${icon(m.kind)}</s>`:'<s class="empty"></s>';}
  return `<span class="mods">${out}</span>`;
}
function hullOf(kind,level,mods,hull=1){
  const plate=mods.filter(m=>m.kind==='armour').reduce((n,m)=>n+amount('armour',m.level),0);
  return Math.round(shipStats(kind,level).hp*(1+plate/100)*hull);
}
// What a ship of mine is worth under the doctrines and the stars that are forged, as the battle counts it (muster in combat.js).
const starred=k=>R.lab(g)[k]??0,hullMine=kind=>hullBy(g.doctrines,kind)*(1+starred(`hull.${kind}`));
// Only the guns a ship is built with fire faster with Rolling fire: a wing has bolts and bombs.
const fireMine=kind=>ownBy(g.doctrines,kind)*(1+starred(`dmg.${kind}`))*(1+starred(`gun.${kind}`))*(cards[kind].type==='wing'?1:1+starred('rate.gun'));
// Ion burns shields four times as fast, unless a star says otherwise: mine on theirs, or theirs on mine.
const burnOf=(ours=true)=>4+(ours?starred('ion.burn'):-starred('ion.proof')),ionSaid=(text,ours=true)=>ionTold(text,burnOf(ours));
// Worn guns and welders do less (weak), and it is all rounded once, as the battle has it.
const mine=(kind,level,hurt=0)=>{const s=shipStats(kind,level),{every,weld,per}=cards[kind];return {...s,hp:Math.round(s.hp*hullMine(kind)),dps:every?Math.round(s.dmg/every*fireMine(kind)*weak(hurt)):0,...(s.mend?{mend:Math.round(weld*grow(level)*weak(hurt)*mendBy(g.doctrines)*(1+starred('weld'))/((per??1)-(per?starred('per'):0)))}:{})};};
const shieldOf=(mods,k=1)=>Math.round(mods.filter(m=>m.kind==='shield'||m.kind==='reflector').reduce((n,m)=>n+amount(m.kind,m.level),0)*k);
const numbers=(hp,shield,hurt=0)=>`<span class="hp" ${hurt?`data-hurt="${hurt>.55?'low':hurt>.25?'mid':'high'}" style="--p:${hullLeft({hurt})}%"`:''}>${hp}${shield?`<b>+${shield}</b>`:''}</span>`;
function shipFace(kind,level,mods,side,{family,light,hull=1,big=1,slots=0,id=0,hurt=0}={}){
  const c=cards[kind];
  return `${vessel(kind,{side,family,light,id,big,level,hurt,cls:`k${c.rank??0}`})}${numbers(Math.round(hullOf(kind,level,mods,side?hull:hull*hullMine(kind))*(1-hurt)),shieldOf(mods,side?1:shieldBy(g.doctrines)),hurt)}${c.type==='wing'&&!mods.length?`<span class="wn">${c.name.split(' ')[0]}s</span>`:''}${moduleDots(mods,side?mods.length:slots)}${side?'':levelMark(level)}`;
}
function drawFoes(){
  const e=R.enemy(g);
  const lost=M.undecided(g);$('.meter span').firstChild.data=`${lost?'Win chance':oddsOf(e)} `;foes.classList.toggle('lost',lost);$('#ways').hidden=!lost;for(const el of foes.querySelectorAll('.row'))el.inert=lost;
  {const b=$('#deed'),d=!lost&&e.acts?.[0];b.hidden=!d;if(d){b.innerHTML=`${icon(d.icon)}<b>${e.acts.length>1?'Three phases':d.name}</b>${icon('more')}`;b.setAttribute('aria-label',`${e.name}: ${e.acts.map(d=>d.name).join(', then ')}. What it does`);}}
  // Where this is and what it is about, for as long as it is anything of its own.
  {const b=$('#site'),l=lost?[]:[taskIn(e),groundIn(e)].filter(x=>x.key);b.hidden=!l.length;foes.classList.toggle('told',!!l.length||!$('#deed').hidden);foes.classList.toggle('told2',l.length+!$('#deed').hidden>1);b.innerHTML=l.map(x=>`<span>${icon(x.icon)}<b>${x.name}</b></span>`).join('')+icon('more');b.setAttribute('aria-label',`${l.map(x=>`${x.name}. ${x.say(x)}`).join('. ')}. What it means`);}
  foes.style.setProperty('--light',e.light);foes.dataset.family=e.family;foes.classList.toggle('boss',!!e.boss);
  const set=(row,list)=>{
    const el=foes.querySelector(`[data-row=${row}]`);el.innerHTML='';
    for(const u of list){
      const b=make(`<button class="ship" aria-label="Enemy ${cards[u.kind].name}">${shipFace(u.kind,u.level,u.modules,1,{family:e.family,light:e.light,...(u===e.flag?{hull:e.hull,big:e.big}:{})})}</button>`);
      b.dataset.side=1;b.dataset.seat=u.kind==='flagship'&&row==='flag'?'flag':row==='flag'?'wings':row;b.dataset.i=row==='flag'?u===e.flag?0:e.wings.indexOf(u):list.indexOf(u);
      const at={side:1,row:b.dataset.seat,i:+b.dataset.i};b.onclick=()=>pick(at);press(b,()=>look(at));
      el.append(b);
    }
  };
  const half=e.wings.slice(0,Math.ceil(e.wings.length/2)),rest=e.wings.slice(half.length),crew=lost?[]:unitsOf(1);
  set('flag',[...half,e.flag,...rest]);set('back',e.back);set('front',e.front);
  for(const b of foes.querySelectorAll('.ship')){const u=crew.find(u=>place(u)===(b.dataset.seat==='flag'?'flag':b.dataset.seat)+b.dataset.i);if(u){if(e.ground?.noShield)lend(b,u);arrives(b,u);}}
  // A courier has to go down in time: it is not one flagship among the others.
  if(e.task?.key==='chase')foes.querySelector('[data-seat=flag]')?.insertAdjacentHTML('beforeend',`<span class="sink">Sink in ${e.task.until} s</span>`);
  const back=foes.querySelector('[data-row=back]'),along=crew.filter(u=>u.guest);back.hidden=!e.back.length&&!along.length;
  along.forEach(u=>back[u.n===8?'prepend':'append'](freighter(u)));
}
// Whoever is out of sight when the battle begins says when it comes.
function arrives(b,u){b.querySelector('.later')?.remove();if(u?.from>0&&!u.wing)b.insertAdjacentHTML('beforeend',`<span class="later">${Math.round(u.from)} s</span>`);}
// A ship that is nobody's card: the one to bring through, or one of those to sink.
function freighter(u){
  const e=R.enemy(g),b=make(`<button class="ship guest" aria-label="${u.side?`Transport. Sink it${u.from?`. It comes after ${u.from} s`:''}`:`Freighter. Keep it alive for ${taskIn(e).until} s`}">${vessel('freighter',{side:u.side,family:u.side?e.family:0,light:u.side?e.light:R.me.light,load:u.spec.load})}${numbers(u.hp,u.shield)}<span class="sink ${u.side?'low':''}">${u.side?`Sink${u.from?` ·&nbsp;${u.from}&nbsp;s`:''}`:`Protect ${taskIn(e).until}&nbsp;s`}</span></button>`);
  b.dataset.side=u.side;b.onclick=e=>{if(busy)return;if(e.detail)once(e,650,true);openBrief(null,b,null,null,u.spec.load);};return b;
}
// What it takes of the command, green when a battle brain makes that less.
function price(seat){
  const n=R.costOf(g,seat);
  return `<span class="price ${n<R.fullCost(g,seat)?'less':''}">${star}${n}</span>`;
}
function drawOwn(){
  const now=unitsOf(0),at=(r,i)=>now.find(u=>place(u)===(r==='flag'?'flag0':r+i));
  own.style.setProperty('--light',R.me.light);
  own.classList.toggle('grounded',!g.cards.some(c=>cards[c.kind].type==='wing'));
  for(const row of ['front','back','flag']){
    const el=own.querySelector(`[data-row=${row}]`);el.innerHTML=row==='flag'?'':`<label>${row}</label>`;
    const cells=row==='flag'?[['wings',0],['flag',0],['wings',1]]:g[row].map((_,i)=>[row,i]);
    for(const [r,i] of cells){
      const seat=r==='flag'?g.flag:g[r][i],c=r==='flag'?{kind:'flagship',level:g.flag.level}:seat&&R.card(g,seat.id);
      const mods=seat?seat.modules.map(id=>R.card(g,id)):[];
      const b=make(c?`<button class="seat ship" aria-label="${cards[c.kind].name}${r==='flag'?'':`, ${R.costOf(g,seat)} command`}">${shipFace(c.kind,c.level,mods,0,{slots:R.sockets(g,seat),id:c.id,hurt:(r==='flag'?g.flag:c).hurt,...(r==='flag'?R.grown(g):{})})}${r==='flag'?R.flagCost(g)?`<span class="price">${star}${R.flagCost(g)}</span>`:'':price(seat)}</button>`:
        `<button class="seat empty" aria-label="Empty ${r==='wings'?'wing':r} place">${r==='wings'?`<span>${icon('craft')}</span>`:''}</button>`);
      if(c){lend(b,at(r,i));arrives(b,at(r,i));}
      b.dataset.seat=r;b.dataset.i=i;if(c?.id)b.dataset.card=c.id;
      b.onclick=e=>tapSeat(r,i,e);
      const all=()=>look({side:0,row:r,i});if(c)drag(b,{seat:{row:r,i}},r==='flag'?null:all);if(r==='flag')press(b,all);
      el.append(b);
    }
  }
  for(const u of now)if(u.guest)own.querySelector('[data-row=back]').append(freighter(u));
  own.classList.toggle('convoy',convoy());
  drawLinks(own);
  frees();mark();drawFates();
}
// ---- who helps whom -------------------------------------------------------
const place=u=>(u.wing?'wings':u.row)+u.n;
// A freighter of theirs is one of the transports.
const nameOf=u=>u.guest&&u.side?'Transport':cards[u.kind].name;
const linkKey=l=>l.kind+place(l.from)+'>'+place(l.to);
const linkIcon={guard:'convoy',after:'hold',shield:'shield',medic:'wrench',combo:'link',repair:'repair',cover:'cover',hangar:'hangar',brain:'brain',cloak:'cloak',plating:'plating',control:'control'},linkName={shield:'Shield',medic:'Repair ship',repair:'Repair',cover:'Cover',hangar:'Hangar'};
const kinds=['shield','medic','repair','cover','hangar'];
// Everything of one kind that a ship gets.
const total=(u,kind)=>u.in.filter(l=>l.kind===kind).reduce((n,l)=>n+l.n,0);
const linkGain=l=>l.kind==='cover'?`+${l.n}% ${l.to?.weld?'mending':'damage'}`:l.kind==='medic'?`mends ${l.n}/s`:l.kind==='hangar'?`+${l.n}% damage`:l.kind==='shield'?`+${l.n} shield`:`+${l.n} hull/s`;
// The shield a ship borrows shows in its numbers.
function lend(b,u){
  const el=b.querySelector('.hp');
  if(el)el.innerHTML=`${u.hp}${u.shield?`<b>+${u.shield}</b>`:''}`;
}
const linksOf=units=>units.flatMap(u=>u.in);
// Ships by name. Two of a kind are said to be two.
const listed=units=>{const n=new Map();for(const u of new Set(units))n.set(nameOf(u),(n.get(nameOf(u))??0)+1);return [...n].map(([name,k])=>k>1?`${name} ×${k}`:name).join(', ');};
// Drawn only while they answer something: what a change gave, what a place
// would give, whom the ship you look at helps. Otherwise the board is clean.
// What a ship gets is told in one number, so all of its cover is drawn with it.
const whole=(list,units)=>{const to=new Set(list.filter(l=>l.kind==='cover').map(l=>l.to));return linksOf(units).filter(l=>list.includes(l)||l.kind==='cover'&&to.has(l.to));};
// told is a place that says for itself what it gets.
function drawLinks(zone,units=[],bright=new Set(),told=null){
  zone.querySelector('.links')?.remove();zone.classList.remove('linked');
  const list=whole(linksOf(units).filter(l=>bright.has(linkKey(l))),units);
  if(!list.length)return;
  const z=zone.getBoundingClientRect(),box=make('<div class="links"><svg></svg></div>'),spots=new Map();
  if(!z.width)return;
  const mid=u=>{const r=zone.querySelector(`[data-seat=${u.wing?'wings':u.row}][data-i="${u.row==='flag'?0:u.n}"]`)?.getBoundingClientRect();
    return r&&{top:r.top-z.top,x:r.left-z.left+r.width/2,y:r.top-z.top+r.height*.42};};
  let lines='';
  for(const l of list){
    const a=mid(l.from),b=mid(l.to);
    if(!a||!b)continue;
    const d=Math.hypot(b.x-a.x,b.y-a.y)||1,q=Math.min(.3,20/d);
    // Two boosts between the same ships run side by side.
    const pair=[place(l.from),place(l.to)].sort().join(),n=spots.get(pair)??0;spots.set(pair,n+1);
    const ox=-(b.y-a.y)/d*(n*7),oy=(b.x-a.x)/d*(n*7),X=t=>a.x+(b.x-a.x)*t+ox,Y=t=>a.y+(b.y-a.y)*t+oy;
    lines+=`<path class="${l.kind}" d="M${X(q)} ${Y(q)}L${X(1-q)} ${Y(1-q)}"/>`;
  }
  // What each ship gets, on the ship that gets it, below its command and level.
  for(const u of units){
    const got=kinds.filter(k=>list.some(l=>l.to===u&&l.kind===k)),at=got.length&&place(u)!==told&&mid(u);if(!at)continue;
    box.append(make(`<span style="left:${at.x}px;top:${at.top+(zone===own?22:0)}px">${got.map(kind=>{const n=total(u,kind);return `<i class="${kind}">${icon(linkIcon[kind])}${kind==='repair'||kind==='medic'?n+'/s':linkGain({kind,to:u,n}).split(' ')[0]}</i>`;}).join('')}</span>`));
  }
  box.firstElementChild.innerHTML=lines;zone.append(box);zone.classList.add('linked');
}
// The fleet as it would be with this card, or this ship, in that place.
const suppose=(what,row,i)=>unitsOf(0,R.fleet(supposed(what,row,i)));
function copy(){
  const n={...g,cards:g.cards.map(c=>c.modules?{...c,modules:[...c.modules]}:c),flag:{...g.flag,modules:[...g.flag.modules]}};
  for(const r of Object.keys(R.seats))n[r]=g[r].map(s=>s&&R.seatFor(n,s.id));
  return n;
}
function supposed(what,row,i){
  const n=copy();
  if(what.mod){const s=row==='flag'?n.flag:n[row][i];R.move(n,R.card(n,what.mod.id),s,R.free(n,s)>0?null:R.card(n,s.modules.at(-1)));return n;}
  if(!what.card)R.exchange(n,what.seat,{row,i});
  else R.trade(n,what.card.id,row,i);
  return n;
}
// What a module does, as short as a place has room for.
const inShort=m=>{const c=cards[m.kind],t=fill(c.tag,m.kind,m.level),own={control:'Comes back',decoys:'Fools shots',gravity:'Eats hull'};return own[m.kind]??(t.length<13?t:c.gives);};
// What a place gives, in a word or two.
function offer(what,row,i){
  const units=suppose(what,row,i),u=units.find(u=>place(u)===(row==='flag'?'flag0':row+i)),out=[];
  if(!u)return out;
  if(what.mod){const s=seatAt(row,i),off=roomFor(what.mod,s);if(R.idle(g,s,what.mod,true,off)){out.push(['none','No effect']);return out;}
    // When it is the synergy that it helps, and not this ship, that is what it says.
    const k=R.lifted(g,s,what.mod,true,off),gain=R.gain(g,s,what.mod,off);
    out.push(k&&(R.idle(g,s,what.mod,true,off,true)||gain.text&&!gain.n)?['combo',combos[k].name]:[linkIcon[what.mod.kind]?what.mod.kind:'',gain.text||inShort(what.mod)]);return out;}
  for(const kind of kinds)if(total(u,kind))out.push([kind,linkGain({kind,to:u,n:total(u,kind)})]);
  for(const kind of ['medic','shield','repair']){const n=u.out.filter(l=>l.kind===kind).length;if(n)out.unshift([kind,kind==='medic'?`mends ${n}`:`helps ${n}`]);}
  if(what.card){const then=supposed(what,row,i),was=R.fielded(g),now=R.fielded(then);for(const k of combosAll)if(tier(k,now[k])>tier(k,was[k])&&R.served(then,k))out.unshift(['combo',combos[k].name]);}
  const covers=u.out.filter(l=>l.kind==='cover');
  if(covers.length)out.push(['cover',`covers ${covers.length}`]);
  if(what.card&&row==='front'&&i>=2&&convoy())out.unshift(['guard','Guards it']);
  // In the narrows whoever has no room yet.
  if(row==='front'&&u.from>0)out.unshift(['after',`After ${Math.round(u.from)} s`]);
  if(!out.length&&row==='front')out.push(['','Takes hits']);
  if(!out.length&&row==='back')out.push(['','No ship in front']);
  return out.slice(0,3);
}
// What the last change did, in a sentence.
let reason='',before=new Set(),glowing,stood={},gained=false;
function sentence(list){
  if(!list.length)return '';
  const kind=['medic','shield','repair','hangar','cover'].find(k=>list.some(l=>l.kind===k)),of=list.filter(l=>l.kind===kind);
  if(kind==='cover')return of[0].to.weld?`Cover: the repair ship mends ${total(of[0].to,'cover')}% more`:`Cover: +${total(of[0].to,'cover')}% damage for the ship behind`;
  if(kind==='medic')return of.length>1?`Repair ship: mends the worst hurt of ${of.length}`:'The repair ship looks after it';
  const to=new Set(of.map(l=>l.to)),from=new Set(of.map(l=>l.from)),one=[...to][0],sum=of.filter(l=>l.to===one).reduce((n,l)=>n+l.n,0);
  // Pathfinders do it for the bombers only, and what a hangar gives comes on top.
  const paths=kind==='hangar'?of.find(l=>l.from.wing)?.to:null;
  if(paths)return `${of.some(l=>l.to===paths&&!l.from.wing)?'Hangar and Pathfinders':'Pathfinders'}: +${of.reduce((n,l)=>n+(l.to===paths?l.n:0),0)}% damage for your bombers`;
  if(kind==='hangar')return `Hangar: +${sum}% damage for your wings`;
  const unit=kind==='shield'?'shield':'hull/s';
  if(to.size===1)return from.size>1?`+${sum} ${unit} from ${from.size} neighbours`:`+${sum} ${unit} for the ship next to it`;
  return from.size===1?`+${sum} ${unit} for ${to.size} neighbours`:`${unit==='shield'?'Shields':'Repairs'} shared between ${new Set([...to,...from]).size} ships`;
}
function newLinks(row,i){
  const units=unitsOf(0),list=linksOf(units),fresh=list.filter(l=>!before.has(linkKey(l))),u=units.find(u=>place(u)===row+i);
  before=new Set(list.map(linkKey));
  clearTimeout(glowing);previewing=false;
  reason=u?.weld&&!u.out.length?'Repair ship: needs a ship beside it':row==='front'&&i>=2&&convoy()?'It guards the freighter: their shots land here':sentence(fresh)||(u?.wing?versus(u.kind):sentence(u?.in??[]))||(row==='front'?'Front: takes the hits, so be strong here':row==='back'?'Back: no ship in front of it, so no boost':'');
  gained=fresh.length>0;
  // Of the synergies that took a step, the one that somebody gets: with a bridge a card counts for one that gives it nothing.
  {const n=R.fielded(g),k=combosAll.find(k=>tier(k,n[k])>tier(k,stood[k]??0)&&R.served(g,k));stood=n;gained||=!!k;if(k)reason=`${combos[k].name}: ${combos[k].brief(power(k,n[k]))}`;}
  if(u?.wing)aim(u.kind);
  drawLinks(own,units,new Set(fresh.map(linkKey)));
  glow();
}
// It waits while something lies over it.
function glow(){clearTimeout(glowing);glowing=setTimeout(()=>{if(docked)return glow();drawRest();if(!chosen&&!previewing){reason='';mark();if($('#sheet').hidden)plainLinks();}},3600);}
// ---- what beats what ------------------------------------------------------
// The enemies this card is good against, and those that are good against it.
function aim(kind){
  for(const x of foes.querySelectorAll('.aim'))x.remove();
  if(!kind)return;
  const units=unitsOf(1),wings=units.some(u=>u.wing),flak=u=>u.arms.some(w=>w.kind==='flak'&&!w.light);
  for(const u of units){
    const good=kind==='longshot'?u.rank>=3&&'target':kind==='stasis'?u.shield&&`×${burnOf()} shield`:kind==='fighters'?u.kind==='bombers'&&'×2':kind==='bombers'?u.rank>=3&&'target':kind==='flak'||kind==='battleship'||kind==='carrier'?u.wing&&'shoots it':
      kind==='ion'?u.shield&&`×${burnOf()} shield`:kind==='prism'?u.shield&&'×2 shield':kind==='torpedo'?u.shield&&'past shield':kind==='gravity'?u.row==='flag'&&(u.dodge?`${Math.round(u.dodge*100)}% less`:'target'):kind==='engines'?u.arms.some(w=>w.kind==='gravity')&&'black hole':kind==='busters'?u.rank>=3&&'target':kind==='decoys'?(flak(u)||u.rank===3||u.kind==='fighters')&&'fooled':finders.includes(kind)?spots(kind,u,units)&&'finds it':'';
    const bad=(kind==='bombers'||kind==='fighters')&&(flak(u)?'flak':u.rank===3?'flak':kind==='bombers'&&u.kind==='fighters'?'hunts it ×2':'');
    if(good||bad)foes.querySelector(`[data-seat=${u.wing?'wings':u.row}][data-i="${u.row==='flag'?0:u.n}"]`)?.append(make(`<span class="aim ${bad?good?'both':'bad':''}">${good&&bad?`${good}, ${bad}`:good||bad}</span>`));
  }
}
function versus(kind){
  const e=unitsOf(1);
  if(kind==='fighters')return e.some(u=>u.kind==='bombers')?'Fighters hunt their bombers: double damage':'Fighters: no bombers here, they strafe';
  return e.some(u=>u.kind==='fighters')?'Bombers hit big ships. Fighters hunt them':'Bombers fly past the front to the big ships';
}
// What the enemy has that this fleet has no answer to yet, once there is a choice.
// A convoy: the two places in front of the freighter take the hits for it.
const convoy=()=>!M.undecided(g)&&M.target(g)?.task==='escort';
function warning(){
  if(convoy()&&!g.front.slice(2).some(Boolean))return 'Nobody guards the freighter';
  if(g.battle<2)return '';
  const e=unitsOf(1),mine=unitsOf(0),arms=kind=>mine.some(u=>u.arms.some(w=>w.kind===kind&&!w.light));
  const flak=arms('flak')||mine.some(u=>u.rank===3),fighters=mine.some(u=>u.kind==='fighters');
  if(e.some(u=>u.kind==='bombers')&&!flak&&!fighters)return 'They have bombers. Bring fighters or flak';
  if(e.reduce((n,u)=>n+u.shield,0)>250&&!arms('ion')&&!arms('missile'))return 'Shields. Bring ion or torpedoes';
  return '';
}
// Who to send against it.
const nemesis={fighters:[['flak','Flak'],['gun','Battleships']],bombers:[['craft','Fighters ×2'],['flak','Flak']],battleship:[['bomber','Bombers']],flagship:[['bomber','Bombers'],['gravity','Black hole']],medic:[['swarm','Drones']]};
function weakness(u){
  const list=(nemesis[u.kind]??[]).map(([p,t])=>[p,p==='gravity'&&u.dodge?`${t} ${Math.round(u.dodge*100)}% less`:t]);if(u.arms.some(w=>w.kind==='gravity'))list.unshift(['engines','Thrusters on your flagship']);if(u.shield)list.unshift(['ion',`Ion ×${burnOf()}`],['torpedo','Torpedoes']);for(const [kind,text] of [['swarm','Drones find it'],['arc','Arc finds it']])if(spots(kind,u,unitsOf(1)))list.unshift([kind,text]);
  return list.length?`<p class="weak"><span>Good against it</span>${list.slice(0,4).map(([p,t])=>`<i>${icon(p)}${t}</i>`).join('')}</p>`:'';
}
// ---- the ship that is picked ----------------------------------------------
// The first tap on a ship shows whom it helps and who helps it, with nothing in
// the way. The second one opens everything about it.
let picked=null;
const zoneOf=at=>at.side?foes:own,sameSeat=(a,b)=>a&&b&&a.side===b.side&&a.row===b.row&&a.i===b.i;
const buttonOf=at=>zoneOf(at).querySelector(`[data-seat=${at.row}][data-i="${at.i}"]`);
// Both fleets as they stand on the ground of this battle, with whoever flies along.
const field=(f=R.fleet(g))=>M.undecided(g)?[...muster(f,0),...muster(R.enemy(g),1)]:drawn(f,R.enemy(g));
const unitsOf=(side,f)=>field(f).filter(u=>u.side===side);
const unitAt=(at,units=unitsOf(at.side))=>units.find(u=>place(u)===at.row+at.i);
function pick(at){
  if(busy)return;
  hush();
  if(sameSeat(at,picked))return openDetails(at);
  if(swapped.size){swapped.clear();frees();}
  closeSheet();if(chosen){chosen=null;change();}
  clearTimeout(glowing);drawRest();reason='';previewing=false;
  picked=at;aim();showPick();mark();coach();
}
function unpick(){if(!picked)return;picked=null;showPick();mark();}
function showPick(){
  for(const b of root.querySelectorAll('.looked,.tied'))b.classList.remove('looked','tied');
  drawLinks(own);drawLinks(foes);
  own.classList.toggle('picking',picked?.side===0);foes.classList.toggle('picking',picked?.side===1);
  if(!picked)return;
  const units=unitsOf(picked.side),u=unitAt(picked,units);if(!u){picked=null;return showPick();}
  const list=whole(linksOf(units).filter(l=>l.from===u||l.to===u),units);
  drawLinks(zoneOf(picked),units,new Set(list.map(linkKey)));
  for(const l of list)for(const v of [l.from,l.to])buttonOf({side:picked.side,row:v.wing?'wings':v.row,i:v.row==='flag'?0:v.n})?.classList.add('tied');
  buttonOf(picked).classList.add('looked');
}
function aboutPick(){
  const u=unitAt(picked),name=`${u.side?'Enemy':'Your'} ${nameOf(u).toLowerCase()}`;
  return `<b class="${u.side?'them':'you'}" style="--light:${R.enemy(g).light}">${name}</b>${u.in.length||u.out.length?'':', no boosts'}. Tap again for details`;
}
let previewing=false;
function plainLinks(){previewing=false;if(picked)showPick();else drawLinks(own);}
// While a card is held over a place, the boosts it would make light up.
function preview(b){
  // Which module would leave a full ship is not known yet.
  if(!chosen||!b?.classList.contains('can')||b.classList.contains('full')){if(chosen&&previewing)plainLinks();return;}
  previewing=true;
  const units=suppose(chosen,b.dataset.seat,+b.dataset.i);
  drawLinks(own,units,new Set(linksOf(units).map(linkKey).filter(k=>!before.has(k))),b.dataset.seat+b.dataset.i);
}
// The three things behind the win chance. All of them are a tap away. Here
// only what the last change did to them shows, for a moment.
let forces=null;
function drawWhy(){
  const a=strength(R.fleet(g),R.enemy(g)),b=strength(R.enemy(g),R.fleet(g)),el=$('#why'),old=forces;
  const rows=[['Firepower','hit',a.fire,b.fire,1],['Protection','shield',a.guard,b.guard,10],['Synergy','link',a.synergy,b.synergy,1]];
  // Another fleet or another enemy is no change to this one.
  forces={of:[g.battle,g.map?.aim?.to].join(),raw:[a.fire,a.guard],now:rows.map(r=>Math.round(r[2]/r[4])*r[4]),them:rows.map(r=>Math.round(r[3]/r[4])*r[4])};
  const show=(v,i)=>i===2?`+${v}%`:v,same=old?.of===forces.of;
  $('#line').setAttribute('aria-label','What decides the battle. '+rows.map(([name],i)=>`${name} ${show(forces.now[i],i)} against ${show(forces.them[i],i)}`).join(', ')+builds.spoken(g));
  const said=!same?'':rows.map(([name,pic],i)=>{
    const d=forces.now[i]-old.now[i];
    // One more ship makes the share that comes from synergy smaller, and nothing worse.
    if(i===2&&d<0&&forces.now[0]>=old.now[0]&&forces.now[1]>=old.now[1])return '';
    return d?`<span>${icon(pic)}${name}<em class="${d>0?'plus':'minus'}">${d>0?'+':'−'}${Math.abs(d)}${i===2?'%':''}</em></span>`:'';
  }).join('');
  if(said){el.innerHTML=said;glow();}else drawRest();
}
// While nothing has changed: the doctrines, and what the cards on the board are
// on their way to. A tap opens what it means (openWhy).
function drawRest(){$('#why').innerHTML=builds.strip(g);}
// The numbers say how much. What hits hardest, and where, is the rest of it.
function danger(){
  const guns=unitsOf(1).flatMap(u=>u.arms.filter(w=>w.kind!=='gravity').map(w=>({u,w,n:Math.round(w.dmg*(1+(total(u,'cover')+total(u,'hangar'))/100)*(1+u.cloak))}))).sort((a,b)=>b.n-a.n)[0];
  return `<p class="danger">${icon('hit')}<span>Their hardest hit: <b>${guns.w.module?cards[guns.w.module].name:nameOf(guns.u)}</b></span><em>${guns.n}</em></p>`;
}
function openWhy(){
  const el=$('#sheet'),a=strength(R.fleet(g),R.enemy(g)),b=strength(R.enemy(g),R.fleet(g)),units=unitsOf(0),e=R.enemy(g);
  const list=linksOf(units),said=new Set(),lines=[];
  for(const l of list){
    // Cover adds up on the ship behind, the others are told by who gives them.
    const add=l.kind==='cover',key=l.kind+place(add?l.to:l.from);if(said.has(key))continue;said.add(key);
    const of=list.filter(x=>x.kind===l.kind&&(add?x.to===l.to:x.from===l.from));
    lines.push(`<p class="boost ${l.kind}">${icon(linkIcon[l.kind])}<span><b>${listed(of.map(x=>x.from))}</b> → ${listed(of.map(x=>x.to))}</span><em>${linkGain(add?{...l,n:total(l.to,'cover')}:l)}</em></p>`);
  }
  // A big fleet has more links than anyone reads.
  if(new Set(lines).size>5)lines.splice(0,Infinity,...kinds.flatMap(k=>{const of=list.filter(l=>l.kind===k);return k==='cover'?[of.filter(l=>!l.to.weld),of.filter(l=>l.to.weld)]:[of];}).filter(of=>of.length).map(of=>{
    // What covers a repair ship makes it mend more, not shoot.
    const {kind,to:{weld}}=of[0],from=new Set(of.map(l=>l.from)).size,to=new Set(of.map(l=>l.to)).size;
    return `<p class="boost ${kind}">${icon(linkIcon[kind])}<span><b>${linkName[kind]}</b> from ${from} to ${to} ${kind==='hangar'?'wing':'ship'}${to>1?'s':''}</span><em>${kind==='cover'||kind==='hangar'||kind==='medic'?(all=>linkGain({kind,to:{weld},n:[...new Set([Math.min(...all),Math.max(...all)])].join('–')}))([...new Set(of.map(l=>l.to))].map(u=>total(u,kind))):`+${of.reduce((n,l)=>n+l.n,0)}${kind==='shield'?' shield':' hull/s'} in all`}</em></p>`;
  }));
  const row=(name,x,y,text)=>`<div class="force"><b>${name}</b><span class="you">${x}</span><span class="them">${y}</span><small>${text}</small></div>`;
  el.innerHTML=`<div class="panel" style="--foe:${e.light}"><button class="x round" aria-label="Close">${icon('close')}</button><h2>What decides it</h2>${[taskIn(e),groundIn(e)].filter(x=>x.key).map(x=>`<p class="point">${icon(x.icon)}<span><b>${x.name}</b> ${x.say(x)}.</span></p>`).join('')}
    <div class="force head"><b></b><span class="you">You</span><span class="them">Them</span></div>
    ${row('Firepower',Math.round(a.fire),Math.round(b.fire),'damage a second that gets through to them')}${row('Protection',Math.round(a.guard/10)*10,Math.round(b.guard/10)*10,'hull, shields and repairs. The front counts most')}${row('Synergy',`+${a.synergy}%`,`+${b.synergy}%`,'extra from cards that help each other')}
    <div class="risk">${risk()}</div><p class="point">${icon('heart')}<span><b>Breaking point</b> Once, below half of its starting hull, a ship breaks up, gets that hull back or fights on. A third each. A damaged ship breaks up more often. Flagships and wings never do.${[...new Set(unitsOf(0).map(u=>u.kind))].filter(k=>starred(`firm.${k}`)).map(k=>` Your ${cards[k].name.toLowerCase()}s never break up.`).join('')}${starred('bulk')?` Your ships break up ${Math.round(100*starred('bulk'))}% less often.`:''}</span></p><div class="mendable"></div>${danger()}<div class="rivals">${rivals()}</div><div class="costs">${costs()}</div>${builds.now(g)}<h3>Your boosts</h3>${[...new Set(lines)].join('')||'<p>None yet. Put a ship behind another, or a shield on a ship with neighbours.</p>'}</div>`;
  el.querySelector('.x').onclick=()=>{closeSheet();coach();};opened();
  // What the damage costs in this battle: the same fleet with every ship whole.
  const f=R.fleet(g),sound_=s=>s&&{...s,hurt:0},out=el.querySelector('.mendable');
  if(g.battle&&!M.undecided(g)&&!needed()&&!excess()&&[f.flag,...f.front,...f.back].some(s=>s?.hurt)){
    out.innerHTML=`<p class="danger hull">${icon('heart')}<span>${oddsOf(R.enemy(g))} <b>without the damage</b></span><em>…</em></p>`;
    chance(R.enemy(g),()=>out.isConnected&&!el.hidden,p=>{out.querySelector('em').textContent=`${Math.round(100*p)}%`;},{...f,flag:sound_(f.flag),front:f.front.map(sound_),back:f.back.map(sound_)});
  }
}
// What stands against what in this very battle.
function rivals(){
  const all=matchups(R.fleet(g),R.enemy(g)).map(m=>m.pic==='ion'?{...m,note:`×${burnOf(m.good)} damage`}:m),bad=all.filter(m=>!m.good);
  // Flak that ends your wings before they do anything comes first.
  const wings=unitsOf(0).filter(u=>u.wing),end=ends(),shot=wings.filter(u=>end(u)?.flak),flak=shot.length&&bad.find(m=>m.pic==='flak');
  if(flak){
    const at=shot.map(u=>end(u).after),lo=Math.min(...at),hi=Math.max(...at);
    flak.note=`${shot.length<wings.length&&wings[0].kind!==wings[1].kind?shot[0].kind+' ':''}in ${lo<hi?`${lo}–${hi}`:lo} s`;bad.sort((a,b)=>(b===flak)-(a===flak));}
  const list=[...all.filter(m=>m.good).slice(0,3),...bad.slice(0,3)];
  return list.length?`<h3>What beats what</h3>${list.map(m=>`<p class="rival ${m.good?'good':'bad'}">${icon(m.pic)}<span>${m.text}</span><em>${m.note}</em></p>`).join('')}`:'';
}
// The last change to the fleet can be taken back, and made again.
let marks=null;
function drawUndo(){
  const b=$('#undo'),name=`${g.redo?'Redo':'Undo'} the last placement`;
  b.hidden=!g.was;if(!g.was)return;
  b.innerHTML=icon(g.redo?'redo':'undo');b.setAttribute('aria-label',name);b.title=name;
}
function remember(){lieAt.clear();swapped.clear();R.remember(g);marks={fresh:new Set(fresh),recent:new Set(recent)};}
$('#more').onclick=()=>{if(!busy&&chosen?.card)openCard(chosen.card);};
$('#undo').onclick=()=>{
  if(busy||grip.id!==null||!g.was)return;
  const held=new Set(R.hand(g).map(c=>c.id)),now={fresh,recent};
  R.undo(g);chosen=null;closeSheet();
  // The hand lies as it did. After a reload the cards that come back lie first.
  const back=R.hand(g).filter(c=>!held.has(c.id));
  if(marks)({fresh,recent}=marks);else recent=new Set(back.map(c=>c.id));
  marks=now;change();
  const pile=stacks().find(s=>s.includes(back[0])),hand=$('#hand');
  const card=pile&&$(`#hand [data-id="${(pile.find(c=>fresh.has(c.id))??pile[0]).id}"]`);
  if(card)hand.scrollLeft=card.offsetLeft-hand.clientWidth/2+card.offsetWidth/2;
};
// ---- the deck -------------------------------------------------------------
const modsOf=c=>(c.modules??[]).map(id=>R.card(g,id));
const deckFace=c=>cardFace(c.kind,c.level,{id:c.id,mods:modsOf(c),lent:c.lent,pinned:c.id===g.pin,hurt:c.hurt,lost:c.down});
// The page beneath must not take a tap that was meant for what lies over it.
function cover(from){opened();opener=from;$('#yard').inert=$('#pages').inert=true;}
// The yard lies under the other two pages, and under what comes after a battle.
const under=()=>page()<2||!$('#result').hidden;
// What is looked at belongs to the hand and the board, not to the deck or a prize.
const onBoard=()=>page()===2&&$('#result').hidden;
function uncover(from){closeSheet();coach();if($('#sheet').hidden)from.focus({preventScroll:true});}
// from is the button that opened it: on the board, or beside the prizes.
function openPack(y=0,from=$('#pack')){
  const el=$('#sheet');closeSheet();unpick();if(chosen){chosen=null;change();}
  el.className='pack';el.innerHTML=pack.overview(g,deckFace);
  const pages=el.querySelector('.pages');
  el.querySelector('.x').onclick=()=>uncover(from);
  {const b=el.querySelector('.builds');if(b)b.onclick=e=>{if(e.detail)once(e,650,true);const y=pages.scrollTop;openCombos(from,()=>openPack(y,from));};}
  const look=b=>{const y=pages.scrollTop;openModule(R.card(g,+b.dataset.mod),{deck:true,back:()=>openPack(y,from)});};
  for(const b of el.querySelectorAll('[data-mod]')){b.onclick=e=>{if(e.detail)once(e,650,true);look(b);};press(b,()=>look(b));}
  for(const b of el.querySelectorAll('.tiles .card[data-id]'))b.onclick=e=>{if(e.detail)once(e,650,true);const y=pages.scrollTop;openShip('deck',+b.dataset.id,()=>openPack(y,from));};
  cover(from);pages.scrollTop=y;
}
// Every synergy and what it takes, and the doctrines that hold.
// Opens the page of the synergies again, where it was opened from.
let regroup=null;
function openCombos(from,back){
  const el=$('#sheet');closeSheet();unpick();if(chosen){chosen=null;change();}
  el.className='pack combos';el.innerHTML=builds.sheet(g);regroup=()=>openCombos(from,back);
  el.querySelector('.x').onclick=()=>{if(!back)return uncover(from?.isConnected?from:$('#build .builds')??$('#menu'));closeSheet();back();};
  cover(from);
}
$('#pack').onclick=e=>{if(busy||grip.id!==null||turner.turning)return;if(e.detail)once(e,650,true);openPack();};
// ---- other ships for the hand ----------------------------------------------
// While it is on (rolling), a tap on a ship sends it back and another one comes
// in its place, there and then.
let rolling=false,rolled='';
// Where the ships lie, so that the others stay where they are meanwhile.
const lieAt=new Map();
// Those that came to the board that way are marked until something else is done.
const swapped=new Set();
function roll(on){
  if(on===rolling)return;
  rolling=on;rolled='';lieAt.clear();
  if(on){closeSheet();unpick();plainLinks();chosen=null;reason='';let n=0;for(const s of stacks())for(const c of s)lieAt.set(c.id,n++);}
  drawHand();frees();mark();coach();
}
// Those on the board can go back as well, and say so where they stand.
function frees(){
  const may=new Set(R.redrawable(g));
  for(const b of own.querySelectorAll('.seat[data-card]')){
    const free=rolling&&may.has(+b.dataset.card),isNew=swapped.has(+b.dataset.card),name=b.getAttribute('aria-label').split('. ')[0].replace(/, new$/,'')+(isNew?', new':'');
    b.classList.toggle('frees',free);b.classList.toggle('stays',rolling&&!free);for(const x of b.querySelectorAll('.roll,.new'))x.remove();
    if(isNew)b.append(make('<span class="new">new</span>'));
    if(free)b.append(make(rollable(true)));
    b.setAttribute('aria-label',name+(rolling?free?'. Swap it for another, free':'. It stays':''));
  }
}
// Another finger may lie on a ship already. It lets go, and swaps nothing.
$('#redraw').onclick=e=>{if(busy||turner.turning)return;grip.stop?.();if(e.detail)once(e,450,true);roll(!rolling);};
root.addEventListener('pointerdown',e=>{if(rolling)pressOf(e).under=document.elementFromPoint(e.clientX,e.clientY);},true);
function reroll(c,b,e){
  if(busy||grip.id!==null)return;
  // It cannot be taken back, so the finger must have come down on this very ship,
  // also when the board was drawn again since.
  // A browser gives a touch to a button nearby, so what counts is what lay under it.
  if(e.detail){
    const {from,under}=pressOf(e),on=n=>n?.closest?.('.seat,.card'),idOf=n=>+(n?.dataset.card??n?.dataset.id);if(idOf(on(from))!==c.id)return;
    const it=on(under),id=idOf(it);if(!id)return;if(id!==c.id){c=R.card(g,id);b=it;if(!c||!it.isConnected)return;}
  }
  if(!R.redrawable(g).includes(c.id))return refuse(b,c.id===g.pin?'It is pinned and stays.':c.lent?'A reserve stays.':'It just came. Each ship goes back once.');
  // The second tap of a double tap is not for the ship that lies there then.
  if(e.detail)once(e,450,true);
  // One that cannot stand where the other stood comes first in the hand.
  const r=b.getBoundingClientRect(),spot=lieAt.get(c.id)??Math.min(...lieAt.values())-1,[id]=R.redrawHand(g,[c.id]),stands=R.all(g).some(s=>s.id===id);
  if(stands)swapped.add(id);
  marks=null;lieAt.set(id,spot);rolled=`<b>${cards[c.kind].name}</b> → <b>${cards[R.card(g,id).kind].name}</b>${b.dataset.seat&&!stands?', in your hand':''}`;
  const left=$('#hand').scrollLeft,last=!R.redrawable(g).length;
  if(last)rolling=false;
  change();plainLinks();$('#hand').scrollLeft=left;if(last){reason=rolled;mark();}
  sound('deal');
  // It turns over and flies off, and the other one turns up in its place.
  const now=stands?own.querySelector(`[data-card="${id}"]`):$(`#hand [data-id="${id}"]`)??$('#hand .card');flipOut(b,r,0,b.dataset.seat?own.querySelector(`[data-row=${b.dataset.seat==='wings'?'flag':b.dataset.seat}]`):root);arrive(now);reveal(now);now?.focus({preventScroll:true});
  $('#told').textContent=`${cards[c.kind].name}, level ${c.level}, swapped for ${cards[R.card(g,id).kind].name}, level ${R.card(g,id).level}`;
}
// All of a card is seen.
function reveal(b){
  const el=$('#hand');if(!b||!el.contains(b))return;
  const room=el.clientWidth-4,x=b.getBoundingClientRect().left-el.getBoundingClientRect().left;
  if(x<8)el.scrollLeft+=x-12;else if(x+b.offsetWidth>room)el.scrollLeft+=Math.min(x-12,x+b.offsetWidth-room);
}
$('#hand').addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))reveal(e.target);});
function flipOut(b,r,wait=0,home=root){
  if(still)return;
  b.className+=' leaving';b.inert=true;Object.assign(b.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});home.append(b);
  b.animate([{transform:'perspective(700px)'},{transform:'perspective(700px) translateY(-46px) rotateY(80deg) scale(.96)',opacity:.9,offset:.55},{transform:'perspective(700px) translate(40px,-120px) rotateY(150deg) scale(.6)',opacity:0}],{duration:360,delay:wait,easing:'ease-in',fill:'both'}).onfinish=()=>b.remove();
}
function arrive(b,wait=0){
  if(!b)return;
  b.classList.add('turned');b.style.setProperty('--wait',wait+200+'ms');
  if(!still)b.animate([{transform:'perspective(700px) rotateY(-95deg) scale(.92)',opacity:0},{transform:'perspective(700px) rotateY(-80deg) scale(.94)',opacity:1,offset:.12},{transform:'perspective(700px) rotateY(12deg) scale(1.03)',offset:.75},{transform:'none'}],{duration:400,delay:wait+170,easing:'ease-out',fill:'backwards'});
}
// With all ships out it lines them up once more, as the crew would for this battle.
$('#auto').onclick=e=>{
  if(e.detail)once(e,650,true);
  if(busy||grip.id!==null)return;
  // When nothing would move there is nothing to undo, and what could be undone stays.
  const stands=g=>JSON.stringify([g.flag.modules,...Object.keys(R.seats).map(r=>g[r].map(s=>s&&[s.id,s.modules]))]),then=structuredClone(g);R.auto(then,false);const same=stands(then)===stands(g);
  roll(false);unpick();chosen=null;if(!same){remember();R.auto(g,false);}sound('place');change();
  reason=before_.length?'':same?'This is how your crew lines up':R.unfitted(g).length?'Ships are out. The modules are yours to place':'Played for you. Move the ships as you like';mark();glow();
};
// The modules of this hand on the ships that carried such ones the last time, in one tap.
let before_=[];
$('#again').onclick=e=>{
  if(e.detail)once(e,650,true);
  if(busy||grip.id!==null||turner.turning)return;
  const l=R.asBefore(g);if(!l.length)return change();
  roll(false);unpick();closeSheet();chosen=null;remember();
  for(const [id,on] of l)R.move(g,R.card(g,id),on?R.all(g).find(s=>s.id===on):g.flag);
  g.seen.kit=g.seen.again=1;sound('fit');change();plainLinks();
  const left=R.unfitted(g).length;reason=`${l.length===1?`${cards[R.card(g,l[0][0]).kind].name} is`:`${l.length} modules are`} back where you had ${l.length===1?'it':'them'}${left?`. ${left} left to place`:''}`;mark();
  for(const [,on] of l){const b=own.querySelector(on?`[data-card="${on}"] .mods`:'[data-seat=flag] .mods');if(b)pop(b);}
};
// Once for every hand the ships stand on the board already. What is left to do is
// the part that matters: where they stand. Not while the first battles of the first
// war teach it.
function lineUp(){
  if(g.lined||g.battle<3&&!g.records.games||M.undecided(g)||R.all(g).length)return false;
  g.lined=true;R.auto(g,false);save();return true;
}
function board(){const on=lineUp();draw();if(on){plainLinks();reason=before_.length?'':'Your crew lined up. Where they stand is up to you';mark();glow();}}
function stacks(){
  const out=new Map();
  for(const c of R.hand(g)){const k=stackKey(c);if(!out.has(k))out.set(k,[]);out.get(k).push(c);}
  const order=c=>(fresh.has(c.id)||recent.has(c.id)?-100:0)+(cards[c.kind].type==='module'?10:0)-(cards[c.kind].rank??0);
  const idle=s=>s[0].modules&&!R.affordable(g,s[0])?200:0;
  const spot=s=>Math.min(...s.map(c=>lieAt.get(c.id)??99));
  return [...out.values()].sort((a,b)=>lieAt.size?spot(a)-spot(b):idle(a)-idle(b)||Math.min(...a.map(order))-Math.min(...b.map(order)));
}
function cardPicture(kind,level,id=0,hurt=0,lost=false){
  return cards[kind].type==='module'?`<span class="pic" style="background-image:url(${art(`m-${kind}`)})"></span>`:`<span class="pic berth">${vessel(kind,{view:'card',id,level,hurt,lost})}</span>`;
}
function cardFace(kind,level,{n=1,isNew=false,big=false,id=0,mods=[],slots=0,lent=false,pinned=false,hand=false,hurt=0,lost=false,own=false}={}){
  const c=cards[kind],s=c.type==='module'?null:mine(kind,level,hurt),whole=!s?0:own?hullOf(kind,level,mods,hullMine(kind)):s.hp,cost=c.cost===undefined?0:R.costIn(g,kind),less=mods.reduce((n,m)=>n+(m.kind==='brain'?amount('brain',m.level):0),0);
  return `${cardPicture(kind,level,id,hurt,lost)}${plate({hurt})}
    ${kind==='flagship'?'':c.cost!==undefined?`<span class="cost ${less||cost<c.cost?'less':''}">${star}${Math.max(0,cost-less)}</span>`:`<span class="glyph">${icon(kind)}</span><span class="cost mod ${kind==='brain'?'less':''}">${kind==='brain'?`−${amount(kind,level)}`:R.modCost(kind)}${star}</span>`}
    ${big?builds.gains(g,[kind,...mods.map(m=>m.kind)]):builds.marks(g,[kind,...mods.map(m=>m.kind)],hand)}${levelMark(level)}${n>1?`<span class="n">×${n}</span>`:''}${lent?'<span class="new lent">reserve</span>':isNew?'<span class="new">new</span>':''}${pinned?`<span class="pinned">${icon('pin')}</span>`:''}
    ${!big&&s&&slots!==null&&(slots||kind!=='flagship')?`<span class="aboard">${mods.map(m=>`<s class="r${cards[m.kind].rarity}">${icon(m.kind)}</s>`).join('')}${'<s class="empty"></s>'.repeat(Math.max(0,slots-mods.length))}</span>`:''}<span class="name">${c.name}</span>${big&&s?`<span class="tag">${icon('heart')}${Math.round(whole*(1-hurt))} ${s.mend?`${icon('wrench')}${s.mend}`:`${icon('hit')}${s.dps}`}/s</span>`:''}
    ${big?`<span class="text">${ionSaid(fill(c.text,kind,level))}</span>${c.type==='module'?'':`<span class="withs"><small>${mods.length?own?'Carries':'With':'No modules'}</small>${mods.map(m=>`<span class="with"><s class="r${cards[m.kind].rarity}">${icon(m.kind)}</s>${cards[m.kind].name}</span>`).join('')}</span>`}`:''}`;
}
const rollable=may=>may?`<span class="roll">${icon('dice')}Free</span>`:'';
// The card that lies on top of a pile, and the one a card is under.
const top=s=>rolling&&s.find(c=>R.redrawable(g).includes(c.id))||(s.find(c=>fresh.has(c.id))??s[0]);
const onTop=c=>top(stacks().find(s=>s.includes(c))??[c]);
// The module cards of this battle. Each keeps its place in the row, also when it
// is on a ship, and is taken off or moved from there.
const holderName=c=>{const s=R.holder(g,c.id);return s?s===g.flag?'flagship':cards[R.card(g,s.id).kind].name.toLowerCase():'';};
const afford=c=>[g.flag,...R.all(g)].some(s=>R.carries(g,s,c.kind)&&R.sockets(g,s)&&R.pays(g,c,s,roomFor(c,s)));
// Six cards lie side by side on the narrowest phone, so the row never rolls and
// any stroke takes the card along. The whole name is said when it is tapped.
const brief={engines:'Thrust',loader:'Loader',repair:'Repair',brain:'Brain',rail:'Rail',ion:'Ion',torpedo:'Torpedo',driver:'Driver',swarm:'Drones',vortex:'Plasma',gravity:'Hole',busters:'Bombs',packlink:'Link',pathfinder:'Paths',stasis:'Stasis',reflector:'Mirror',longshot:'Long',control:'Rescue',scope:'Scope',gundeck:'Guns'};
function drawKit(){
  before_=g.battle?R.asBefore(g):[];
  const el=$('#kit'),list=(g.kit??[]).map(id=>R.card(g,id)).filter(Boolean);el.hidden=!list.length;$('#deck').classList.toggle('kitted',!!list.length);el.innerHTML='';
  for(const c of list){
    const on=holderName(c),cost=R.modCost(c.kind),dear=!on&&!afford(c);
    const b=make(`<button class="chip r${cards[c.kind].rarity} ${on?'on':''} ${dear?'dear':''} ${fresh.has(c.id)?'fresh':''}" data-kit="${c.id}" aria-label="${cards[c.kind].name}, level ${c.level}, ${c.kind==='brain'?`saves ${amount('brain',c.level)}`:cost} command${on?`, on the ${on}`:''}${fresh.has(c.id)?', new':''}"><s>${icon(c.kind)}${c.level>1?`<i><u>L</u>${c.level}</i>`:''}</s><em>${c.kind==='brain'?`−${amount('brain',c.level)}`:cost}${star}</em><b>${brief[c.kind]??cards[c.kind].name}</b></button>`);
    b.onclick=()=>tapChip(c);drag(b,{mod:c},()=>openModule(c,{back:()=>{coach();}}));el.append(b);
  }
}
// The one card that is held, in the row or in the hand.
const holdOut=id=>{for(const x of root.querySelectorAll('.card,.chip'))x.classList.toggle('held',+(x.dataset.kit??x.dataset.id)===id);};
function tapChip(c){
  if(busy)return;
  closeSheet();unpick();const held=chosen?.mod===c;chosen=null;mark();
  // Once more takes it off its ship.
  if(held){if(R.holder(g,c.id))return unload(c);return change();}
  chosen={mod:c};holdOut(c.id);mark();coach();
}
function unload(c){remember();const n=cards[c.kind].name,on=holderName(c);R.move(g,c,null);chosen=null;sound('place');change();reason=`${n} is off the ${on}`;mark();}
// What makes room on a full ship: the one asked for, or the first that would do.
const roomFor=(c,seat,out)=>R.free(g,seat)>0?null:out??seat.modules.map(id=>R.card(g,id)).at(-1);
// What a module means on that ship, where it is not plain.
function meaning(c,seat){
  const on=seat===g.flag?cards.flagship:cards[R.card(g,seat.id).kind],n=amount(c.kind,c.level),name=cards[c.kind].name;
  return ({brain:`${name}: ${R.gain(g,seat,c).n} less command`,cloak:on.type==='wing'?`${name}: nobody aims at a hidden wing`:on.weld?`${name}: hidden, as it never fires`:`${name}: best with a slow, heavy gun`,
    decoys:`${name}: the first ${n} shots miss`,seekers:`${name}: ${n} damage, past shields`,busters:`${name}: ${n}% more hull per bomb`})[c.kind];
}
function outfit(c,row,i,held){
  const seat=seatAt(row,i),out=roomFor(c,seat);remember();R.move(g,c,seat,out);
  g.seen.kit=1;chosen=null;sound('fit');change(row,i);
  const no=R.idle(g,seat,c,true),name=cards[c.kind].name,off=out&&!R.holder(g,out.id);
  // What the neighbours do is only news when the module changed it.
  reason=no?root.clientWidth<375?no:`${name}: ${no[0].toLowerCase()+no.slice(1)}`:off?`${name} for ${cards[out.kind].name.toLowerCase()}`:gained&&reason||meaning(c,seat)||`${name} is on the ${holderName(c)}`;mark();
  const there=own.querySelector(`[data-seat=${row}][data-i="${i}"]`);there.classList.add('landed');if(held)there.classList.add('set');
}
function drawHand(){
  drawKit();
  const list=stacks(),el=$('#hand'),lay=el.scrollLeft,may=new Set(R.redrawable(g)),came=c=>fresh.has(c.id)||Array.isArray(g.redrawn)&&g.redrawn.includes(c.id);el.innerHTML='';
  for(const s of list){
    const c=top(s),def=cards[c.kind],dear=!!c.modules&&!R.affordable(g,c);
    const b=make(`<button class="card r${def.rarity} t-${def.type} ${dear?'dear':''}" data-id="${c.id}">${cardFace(c.kind,c.level,{n:s.length,isNew:s.some(came),id:c.id,hand:true,mods:modsOf(c),lent:c.lent,pinned:c.id===g.pin,hurt:c.hurt})}${rollable(rolling&&may.has(c.id))}</button>`);
    if(rolling||c.id===g.pin)b.setAttribute('aria-label',[cards[c.kind].name,`level ${c.level}`,...modsOf(c).map(m=>cards[m.kind??m].name),...c.id===g.pin?['pinned']:[]].join(', ')+(rolling?may.has(c.id)?'. Swap it for another, free':'. It stays':''));
    b.classList.toggle('stays',rolling&&!may.has(c.id));b.onclick=e=>rolling?reroll(c,b,e):tapCard(c,b);drag(b,{card:c},()=>openCard(c));el.append(b);
  }
  if(!list.length){const n=R.deck(g).length-g.hand.filter(id=>!R.card(g,id).lent).length;el.innerHTML=`<p>Your whole hand is on the board${n>0?`<small>${n} more ${n===1?'ship waits':'ships wait'} in the deck. A hand is ${R.handSize(g)} ships</small>`:''}</p>`;}
  el.scrollLeft=lay;
}
// What the battle is about, in the words of the map.
const label=e=>{const m=M.realm(g),c=m.cells[m.aim?.to];const s=sectorIn(g,g.battle);return m.aim?.raid?`Raid on ${c.name}`:e.boss?s.act:!g.battle||!c?s.title:`${e.kind==='elite'?'Elite battle':'Battle'} for ${c.name}`;};
// ---- the pages ------------------------------------------------------------
// Pages side by side: the deck is on two, one for its ships (0) and one for its
// modules (3), the map says where to go (1), and the hand is played on the last (2).
// Before the first battle there is nowhere else to go, and while the deck is open
// there are only its own two. Without a module there is no page of them.
const names={0:'Ships',3:'Modules',1:'Map',2:'Battle'},ofDeck=p=>p===0||p===3;
function pages(){
  const deck=R.modules(g).length?[0,3]:[0];
  if(R.open(g))return at===0&&deck.length>1&&!$('#build').hidden&&$('#map').hidden?deck:[];
  return g.battle&&!g.over?[...deck,1,2]:[];
}
// at is 0 for both pages of the deck, and rack says that its modules are shown.
let at=2,rack=false;const page=()=>at,spot=()=>at===0&&rack?3:at;
// Raiders wait for nobody, and so there is no way back to the map. Whoever a boss
// has come to may still look at all of it and set up the fleet.
const raided=()=>M.pressed(g.map);
const shutIn=(from,to)=>raided()&&!M.cornered(g.map)&&(to===1||from===1);
function drawPages(){
  const el=$('#pages'),list=pages(),on=spot();el.hidden=!list.length;root.classList.toggle('paged',!!list.length);if(!list.length)return;
  if([...el.children].map(b=>+b.dataset.p).join()!==list.join())el.replaceChildren(...list.map(p=>{const b=make(`<button data-p="${p}"><i></i><span>${names[p]}</span></button>`);b.onclick=()=>turn(p);return b;}));
  // Won, and not looked at yet.
  const won=R.open(g)&&!rack?R.modules(g).filter(c=>fresh.has(c.id)).length:0;
  for(const b of el.children){
    const p=+b.dataset.p;if(p===on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');b.classList.toggle('locked',p===1&&shutIn(2,1));
    if(p===3){b.querySelector('em')?.remove();if(won)b.append(make(`<em aria-label="${won} new">${won}</em>`));}
  }
}
function turn(to,then){
  turner.finish();
  // An order has been given: first comes what it leads to.
  if(atlasNow?.playing)return atlasNow.skip();
  if(at===2&&busy||live)return;
  // What is on its way goes back first. A finger that has done nothing yet does nothing more.
  grip.stop?.();
  if(!pages().length)return;
  if(to===spot())return then?.();
  if(shutIn(at,to))return refuse($('#pages'),'Meet the raiders first.');
  turner.go(to,then);
}
// The page is put in place beside the one that is left.
function leaf(to){
  if(atlasNow?.playing)return null;
  const from=spot(),list=pages(),view={0:$('#build'),3:$('#build'),1:$('#map'),2:$('#yard')},width=root.clientWidth,dir=Math.sign(list.indexOf(to)-list.indexOf(from));
  if(!list.includes(to)||to===from||shutIn(from,to))return null;
  hush();closeSheet();unpick();$('#coach').hidden=true;plainLinks();
  if(ofDeck(from)&&ofDeck(to))return aisle(to,dir);
  if(from===1&&to===2)atlasNow.set();
  if(ofDeck(to)){rack=to===3;drawBuild();}else if(to===1)chart(true);else{lastOdds=null;board();$('#yard').inert=false;}
  at=ofDeck(from)?0:from;
  const parts=[[view[from],0],[view[to],dir]];
  // It lies under the other two and must not be seen between them.
  if(from!==2&&to!==2)parts.push([$('#yard'),2]);
  return {parts,width,dir,
    commit(){
      // What was chosen on the map is the target, whichever way it is left.
      if(from===1&&ofDeck(to)){eyed={map:g.map,turn:g.map.turn,n:g.battle,to:atlasNow.at};atlasNow.set();}
      at=ofDeck(to)?0:to;
      if(ofDeck(from))kept();
      if(to!==2){chosen=null;busy=true;$('#yard').inert=true;}
      if(to===1)atlasNow.enter();
      save();drawPages();
    },
    end(){clearPage(ofDeck(from)?0:from);if(to===2){busy=false;$('#yard').inert=false;coach();}}};
}
// Which of the new modules the player can see. Not while the page is on its way, nor behind the map.
function lookout(){
  sight?.disconnect();if(!rack||!globalThis.IntersectionObserver)return;
  sight=new IntersectionObserver(all=>{for(const e of all)if(e.isIntersecting)sighted.add(+e.target.dataset.id);},{root:$('#build .scroll'),threshold:.6});
  for(const t of document.querySelectorAll('#build .gear:has(.new)'))sight.observe(t);
}
// From the ships of the deck to its modules, or back. What is above and below them
// is the same on both and lies still. Each is found again as it was left.
function aisle(to,dir){
  const el=$('#build'),was=el.querySelector('.scroll'),a=was.getBoundingClientRect(),b=el.getBoundingClientRect(),y=was.scrollTop;
  // What was new and came into sight is so no longer. Further down it still is.
  if(rack&&R.open(g))for(const id of sighted)fresh.delete(id);else if(rack)kept();
  depth[+rack]=y;rack=to===3;drawBuild();sight?.disconnect();const now=el.querySelector('.scroll');
  was.inert=true;was.style.cssText=`position:absolute;grid-area:auto;margin:0;left:${a.left-b.left}px;top:${a.top-b.top}px;width:${a.width}px;height:${a.height}px`;now.after(was);was.scrollTop=y;
  // On its side the title and the button stand beside them, and nothing passes over those.
  const beside=el.querySelector('.plan').getBoundingClientRect().left>=a.right-1;
  root.classList.add('within');
  return {parts:[[now,dir,beside],[was,0,beside]],width:beside?a.width:b.width,dir,commit(){save();drawPages();},end(){was.remove();root.classList.remove('within');lookout();}};
}
// The page of the deck is left. The modules that were not dealt have been seen.
function kept(){for(const c of R.loose(g))if(g.spent||!g.kit?.includes(c.id))fresh.delete(c.id);}
const clearPage=p=>{const el=[$('#build'),$('#map')][p];if(el){el.hidden=true;el.innerHTML='';}if(p===1){el.className='';$('#build').inert=false;}};
let heavens3d=null,overhead=null; // the living sky, and which one it is
function drawTop(){
  drawUndo();
  const e=R.enemy(g);
  const s=sectorIn(g,g.battle);
  const lost=M.undecided(g),what=lost?'No target yet':e.name;drawPages();
  $('#nr').textContent=lost?s.title:label(e);$('#foe').textContent=what;
  $('.where').setAttribute('aria-label',`${what}. ${s.title}. Open the map`);
  root.style.setProperty('--sky',`url(${art('sky'+(s.pic+1))})`);overhead=lost?{...e.sky,spot:6}:e.sky;heavens3d?.set(overhead);ships3d?.light(overhead);root.style.setProperty('--hue',s.hue);
  $('#purse b').textContent=g.scrap;$('#purse').setAttribute('aria-label',`${g.scrap} scrap. Open your deck`);
  {const on=g.sound||g.music;$('#mute').innerHTML=icon(on?'sound':'mute');$('#mute').setAttribute('aria-label',on?'Sound on':'Sound off');}
  drawInstall();
  const c=$('#command b'),less=$('#command em'),v=`${R.used(g)}/${R.command(g)}`,saved=R.saved(g);
  if(c.textContent!==v){c.textContent=v;pop($('#command'));}
  less.hidden=!saved||!!R.over(g);less.innerHTML=`${icon('brain')}−${saved}`;
  $('#command').classList.toggle('over',!!R.over(g));
  $('#command').setAttribute('aria-label',`Command ${v}${R.over(g)?', too much to attack':''}${saved?`, ${saved} saved by battle brains`:''}. Open your deck`);
}
// The ship to place next, and the one without which there is no battle. The
// button, the win chance, the hint and the attack itself all ask here.
const nextShip=()=>stacks().map(s=>s.find(c=>fresh.has(c.id))??s[0]).find(c=>c.modules&&R.affordable(g,c)&&R.firstSeat(g,c.kind));
const needed=()=>R.all(g).length?null:nextShip();
const excess=()=>R.over(g);
const tooMuch=n=>`${n} command too much`;
const tooMany=()=>`${tooMuch(R.over(g))}. Take one off`;
let meterRun=0;
// The chance, from 1200 battles. The map and the board ask in the same way, so
// that they never disagree. Up to four workers share the battles. Without them
// they are fought here, a little at a time, and come out the same.
const battles=1200,early=200,jobs=[];
let crew=null;
function hire(){
  if(crew)return;
  try{
    crew=Array.from({length:Math.max(1,Math.min(4,(navigator.hardwareConcurrency||2)-1))},()=>{
      const w=new Worker(new URL(ODDS,import.meta.url),{type:'module'});
      w.onmessage=({data})=>{const j=w.job;w.job=null;if(crew.includes(w)){tally(j,data);share();}};
      w.onerror=dismiss;return w;
    });
  }catch{dismiss();}
}
// No workers here, so everything that was asked begins again on the page.
function dismiss(){
  for(const w of crew??[])w.terminate();
  crew=[];for(const j of jobs.splice(0))onDeck(j);
}
// Who is free takes the next battles of whoever asked first.
function share(){
  for(const w of crew)if(!w.job){
    for(let i=jobs.length;i--;)if(!jobs[i].goes())jobs.splice(i,1);
    const j=jobs.find(j=>j.next<j.most);if(!j)return;
    w.job=j;w.postMessage({a:j.a,b:j.b,from:j.next,to:j.next+=50});
  }
}
function tally(j,{won,fates}){
  j.won+=won;j.n+=50;
  if(j.n===early&&j.soon&&j.goes())j.soon(chanceOf(j));
  for(const [k,f] of Object.entries(fates)){const t=j.fates[k]??={};for(const x in f)t[x]=(t[x]??0)+f[x];}
  if(j.n<j.most)return;
  const i=jobs.indexOf(j);if(i>=0)jobs.splice(i,1);
  if(j.goes())j.tell(chanceOf(j),j.fates);
}
const chanceOf=j=>Math.max(.01,Math.min(.99,j.won/j.n));
function onDeck(j){
  Object.assign(j,{won:0,n:0,fates:{}});
  requestAnimationFrame(()=>setTimeout(function part(){
    if(!j.goes())return;
    const t0=performance.now();
    while(j.n<j.most&&performance.now()-t0<24){const fates={};tally(j,{won:wins(j.a,j.b,j.n,j.n+50,fates),fates});}
    if(j.n<j.most)setTimeout(part,0);
  }));
}
function chance(b,goes,tell,a=R.fleet(g),soon,most=battles){
  const j={a,b,goes,tell,soon,most,next:0,n:0,won:0,fates:{}};hire();
  if(!crew.length)return onDeck(j);
  jobs.push(j);share();
}
function drawOdds(){
  const run=++meterRun;
  // One frame later, so that the tap is answered first.
  const lost=M.undecided(g),stuck=!!needed()||!lost&&!!excess(),wait=stuck||lost,go=$('#go');
  go.textContent=lost&&!needed()?'To the map':M.pressed(M.realm(g))?'Defend':'Attack';
  {const b=$('#away'),on=M.pressed(g.map)&&M.escape(g);b.hidden=!on;if(on){put(b,`${icon('retreat')}<span>Retreat</span>`);b.setAttribute('aria-label',`Retreat. It costs ${bill()}`);b.onclick=e=>{if(e.detail)once(e,450,true);openAway(b);};}}
  go.classList.toggle('wait',stuck);go.setAttribute('aria-disabled',stuck);
  if(wait){
    // No battle, no chance of winning it.
    const m=$('.meter'),el=m.querySelector('b');
    el.textContent='–';for(const d of m.querySelectorAll('em'))d.remove();m.classList.remove('counting');m.querySelector('.toll').textContent='';
    m.style.setProperty('--p',0);delete m.dataset.mood;delete go.dataset.mood;lastOdds=null;return;
  }
  // The number of another fleet or another enemy is gone at once: 99% from the
  // last one stood there while Attack led to a battle with a chance of 1%. The
  // first battles soon give a rough one, and a step back shows its own at once.
  const meter=$('.meter'),b=meter.querySelector('b');
  const mood=p=>{meter.style.setProperty('--p',p);go.dataset.mood=meter.dataset.mood=p<.35?'bad':p<.65?'even':'good';};
  const now={of:forces.of,key:asked(),raw:forces.raw,units:unitsOf(0)};
  const done=(p,fates)=>{
    const v=Math.round(p*100),was=lastOdds;meter.classList.remove('counting');mood(p);b.textContent=`${v}%`;lastOdds=v;
    if(was!==null&&Math.abs(v-was)>1){
      const d=make(`<em class="${v>was?'plus':'minus'}">${v>was?'+':'−'}${Math.abs(v-was)}</em>`);
      meter.append(d);setTimeout(()=>d.remove(),1300);pop(meter);
    }
    if(counted.size>60)counted.delete(counted.keys().next().value);
    counted.set(now.key,[p,fates]);explain({...now,fates},v);drawFates();
    meter.querySelector('.toll').textContent=g.battle?atlas.price(R.toll(g,fates,R.fleet(g))):'';
  };
  for(const d of meter.querySelectorAll('em'))d.remove();meter.querySelector('.toll').textContent='';
  if(counted.has(now.key))return done(...counted.get(now.key));
  meter.classList.add('counting');b.textContent='…';meter.style.setProperty('--p',0);delete meter.dataset.mood;delete go.dataset.mood;
  chance(R.enemy(g),()=>run===meterRun,done,undefined,p=>{b.textContent=`~${Math.round(p*100)}%`;mood(p);});
}
// A better card that does not raise the chance looks like a mistake. Say what
// became of it, from the same battles as the chance.
let known=null;
const counted=new Map();
const asked=()=>JSON.stringify([R.fleet(g),R.enemy(g)]);
// How soon your wings are shot down, from the same battles. Nothing is said
// while they are fought again for a fleet that has changed.
const ends=()=>known?.key===asked()?u=>doomed(known.fates[berthOf(u)]):()=>null;
function drawEnd(){
  const at=$('#sheet .risk');if(at)at.innerHTML=risk();
  const all=$('#sheet .rivals');if(all)all.innerHTML=rivals();
  const lost=$('#sheet .costs');if(lost)lost.innerHTML=costs();
  const el=$('#sheet .end');if(!el)return;
  const u=unitsOf(0).find(u=>berthOf(u)===el.dataset.of),d=u&&ends()(u);
  const f=u&&!u.wing&&g.battle?fateOf(u):null;
  if(u&&!u.wing){el.innerHTML=f?`<p class="rival ${f.falls>=.5?'bad':''}">${icon('heart')}<span>${f.falls<.05?'Comes home':`Falls ${often(f.falls)}`}</span><em>${Math.round(100*f.left)}% hull left</em></p>`:'';return;}
  el.innerHTML=d?`<p class="rival bad">${icon(d.flak?'flak':'craft')}<span>Their ${d.flak?'flak':'fighters'} shoot${d.flak?'s':''} them down</span><em>in ${d.after} s</em></p>`:'';
}
// How the ships of the board come out of it, on average, under the hull of each:
// what is left, and red for one that mostly falls. That tells which rows they
// go for, and what moving a ship is good for.
const fateOf=u=>{const f=known?.key===asked()&&!needed()&&!excess()&&!M.undecided(g)?known.fates[berthOf(u)]:null;return f?.n?{left:f.left/f.n,falls:f.fell/f.n}:null;};
const often=x=>x>.95?'almost always':x<.05?'almost never':`in ${Math.round(10*x)} of 10 battles`;
// What a red number means, once, and never over something else that was said.
let redly=0;
function warn(){
  if(g.seen.dire||campaign.seen.dire||redly)return;
  redly=setTimeout(()=>{redly=0;if(busy||g.fight||$('#toast').classList.contains('on')||!$('#sheet').hidden||!$('#map').hidden||!own.querySelector('.hp.dire'))return;g.seen.dire=campaign.seen.dire=1;if(g.daily)saveOwn();save();const last=own.querySelector('[data-seat=flag] .hp.dire'),kept=[...own.querySelectorAll('[data-card] .hp.dire')].every(e=>!R.card(g,+e.closest('[data-card]').dataset.card)?.lent);toast(last?'A red number: your flagship will probably fall. That ends the war.':`A red number: that ship will probably fall.${kept?' It can be rebuilt afterwards.':''}`);},900);
}
function drawFates(){
  for(const u of unitsOf(0)){
    const b=own.querySelector(`[data-seat="${u.row==='wing'?'wings':u.row}"][data-i="${u.n}"] .hp`);if(!b||u.wing)continue;
    const f=g.battle?fateOf(u):null;b.classList.toggle('fate',!!f);b.classList.toggle('dire',f?.falls>=.5);if(f?.falls>=.5)warn();if(f)b.style.setProperty('--left',f.left.toFixed(2));
  }
}
function costs(){
  const list=unitsOf(0).filter(u=>!u.wing&&u.row!=='flag').map(u=>({u,f:fateOf(u)})).filter(x=>x.f?.falls>=.5).sort((a,b)=>b.f.falls-a.f.falls);
  return list.length?`<h3>Likely to fall</h3>${list.map(({u,f})=>`<p class="rival bad">${icon('hit')}<span>${nameOf(u)}, ${u.row}</span><em>${often(f.falls)}</em></p>`).join('')}`:'';
}
// How often this ends the game. Nothing while there is no battle to fight.
function risk(){
  if(!g.battle||M.undecided(g)||needed()||excess())return '';
  return `<p class="danger">${icon('hit')}<span>Risk of <b>game over</b></span><em>${known?.key!==asked()?'…':spared(R.enemy(g))?Math.round(100*(fateOf(unitsOf(0)[0])?.falls??0))+'%':100-known.v+'%'}</em></p>`;
}
// What the chance was when a game ended, and how the breaking points fell.
// The chance may arrive after the battle, when that was only a result.
let fought=null;
function verdict(o){
  const [us,them]=o.broke??[[0,0],[0,0]],out=[];
  if(o.chance)out.push(`Your win chance was ${o.chance}%${o.chance<50||spared(M.target(g))?'':`, so ${100-o.chance} in 100 battles like this end${o.chance===99?'s':''} the game`}.`);
  const n=x=>x||'none';
  if([...us,...them].some(Boolean))out.push(`Below half hull ${n(us[0])} of your ships broke up and ${n(us[1])} rallied. Of theirs ${n(them[0])} broke up and ${n(them[1])} rallied.`);
  return out.join(' ');
}
// The act, turn by turn: what each did to make the deck ready for its boss.
function path(o){
  const p=o.path;if(!Array.isArray(p?.turns)||!Number.isFinite(p.to)||!p.turns.every(x=>typeof x?.name==='string'&&(x.up===null||Number.isFinite(x.up))))return '';
  const x=p.turns[p.least];
  return `<h3>How ready you were<small>Tap to see why</small></h3><p class="met">You met ${o.by} with power <b>${p.to}</b>. An even fight takes 100.${x?` Turn ${p.least+1}, ${turnName(x).toLowerCase()} at ${x.name}, did the least for you.`:''}</p>${turns(p)}`;
}
// What you could have done instead (hindsight.js), the one that mattered most first.
function choices(o){
  if(!o.why)return looking?'<p class="looking">Looking back at the battle…</p>':'';
  const n=o.why.out.length;
  if(!n&&!o.path)return `<p class="none">${(o.chance??o.why.had)>=50?'The odds were with you. This one was bad luck.':'Other places, modules or targets would not have changed this one much.'}</p>`;
  return `${path(o)}${n?`<h3>${o.why.out.every(x=>['away','leave'].includes(x.key))?'What you could have done':'What cost you the battle'}<small>Tap to see why</small></h3>${lessons(g,o,{tried:refought,loss:toll()})}`:''}`;
}
// Drawn again when another number arrives. What is open stays open.
let refought={};
// What was worked out under other rules can no longer be watched: the battle could end in another way than it says.
function unwatched(el){if(g.over?.why?.rule!==rules)for(const b of el.querySelectorAll('.tryout'))b.remove();}
function drawChoices(){
  const el=$('#result .hindsight');if(!el||!g.over)return;
  const open=el.querySelector('details[open]')?.dataset.key,held=el.contains(document.activeElement)&&document.activeElement,key=held&&held.closest('details')?.dataset.key,button=held&&held.matches('.tryout');
  el.innerHTML=choices(g.over);
  unwatched(el);
  const row=k=>el.querySelector(`details[data-key="${k}"]`);
  if(open&&row(open))row(open).open=true;
  if(key)row(key)?.querySelector(button?'.tryout':'summary')?.focus({preventScroll:true});
}
// One line at a time is open, and what it says comes into view.
root.addEventListener('click',e=>{
  const sum=e.target.closest?.('.advice summary,.turns summary'),run=e.target.closest?.('.tryout');
  if(run){if(e.detail)once(e,650,true);tryOut(run.dataset.key);return;}
  if(!sum)return;
  // The page grows and the lines move, so a second tap would hit something else.
  if(e.detail)once(e,450,true);
  const d=sum.parentNode;requestAnimationFrame(()=>{
    if(!d.open||!d.isConnected)return;
    const panel=d.closest('.panel'),a=d.getBoundingClientRect(),b=panel.getBoundingClientRect(),foot=panel.querySelector('.ends').getBoundingClientRect().height;
    const down=a.bottom-(b.bottom-foot),up=a.top-b.top-10;
    if(up<0||down>0)panel.scrollBy({top:up<0?up:Math.min(up,down+8),behavior:still?'auto':'smooth'});
  });
});
let looking=null;
// It is worked out beside the page, and again when that was closed too soon.
function lookBack(record,then){
  const o=g.over;if(!then)then=asWas&&{was:asWas,seed:record.seed,from:record.from,rule:record.brittle?rules:0};if(!then)return;o.then=then;
  const run=looking={},it=hindsight(then.was,record,{from:then.from});
  setTimeout(function part(){
    if(looking!==run||g.over!==o)return;const t0=performance.now();let x;
    // A battle that can not be looked back at is left unexplained.
    try{do x=it.next();while(!x.done&&performance.now()-t0<14);}catch(e){console.warn(e);looking=null;delete o.then;save();drawChoices();return;}
    if(!x.done)return setTimeout(part,0);
    looking=null;o.why=x.value;o.why.rule=rules;o.why.stars=R.fleet(then.was).tech;if(then.old)delete o.why.seed;if(then.keep&&o.why.out.length<3)o.why.out.push(then.keep);delete o.then;save();drawChoices();
  },60);
}
function explain(now,v){
  const was=known;known={...now,v};drawEnd();
  if(g.over&&g.over.asked===now.key){g.over.chance=v;delete g.over.asked;save();const el=$('#result .verdict');if(el)el.textContent=verdict(g.over);if(g.over.why)drawChoices();}
  if(was?.of!==now.of||v>was.v||v<2||v>98)return;
  // As the strength is, not as it is written: one level can be less than a point.
  const d=now.raw.map((n,i)=>n/was.raw[i]-1);
  if(Math.min(...d)<-1e-9||Math.max(...d)<1e-9)return;
  const c=catches(was,now,unitsOf(1)),name=c&&nameOf(c.u);
  if(!c&&v<was.v-1)return;
  reason=!c?'Hardly makes a difference here':c.kind==='flak'?`Flak downs your ${c.u.kind} in ${c.after} s`:c.kind==='hunted'?`Fighters down your ${c.u.kind} in ${c.after} s`:
    c.kind==='lance'?`Their lance now picks the ${name.toLowerCase()}`:`Your ${name.toLowerCase()} now falls sooner`;
  mark();glow();
}
function count(el,from,to,unit=''){
  if(still||from===to){el.textContent=to+unit;return;}
  const t0=performance.now(),id=el._run=(el._run??0)+1;
  (function f(now){if(el._run!==id)return;const x=Math.min(1,Math.max(0,(now-t0)/420));el.textContent=Math.round(from+(to-from)*x)+unit;if(x<1)requestAnimationFrame(f);})(t0);
}
function pop(el){el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');}
function draw(){picked=null;showPick();drawTop();reason='';drawHand();drawWhy();drawFoes();drawOwn();before=new Set(linksOf(unitsOf(0)).map(linkKey));stood=R.fielded(g);drawOdds();requestAnimationFrame(coach);}
function change(row,i){picked=null;showPick();hush();save();drawTop();reason='';drawOwn();newLinks(row,i);drawHand();mark();drawWhy();drawOdds();calm=performance.now()+2600;clearTimeout(later);later=setTimeout(()=>{if(!busy)coach();},2700);requestAnimationFrame(coach);}
function toast(text){const t=$('#toast');t.textContent=text;t.classList.remove('on');void t.offsetWidth;t.classList.add('on');$('#coach').hidden=true;clearTimeout(t._later);t._later=setTimeout(()=>{hush();if(!busy)coach();},2600);}
// What was said about the last tap is over with the next one.
function hush(){const t=$('#toast');clearTimeout(t._later);t.classList.remove('on');}
// The hint already says which card. Show it again rather than say it twice.
function needShip(el){
  hush();refuse(el);coach();
  const card=root.querySelector('#hand .hint');
  if(card&&!still)card.animate([{},{transform:'translateY(-9px)'},{}],{duration:320,easing:'ease-out'});
}
function refuse(el,text){if(el){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');}if(text)toast(text);}

// What the card you hold can do. The places say what they would add.
function about(c){
  const s=mine(c.kind,c.level,c.hurt);
  return `${Math.round(hullOf(c.kind,c.level,modsOf(c),hullMine(c.kind))*(1-(c.hurt??0)))} hull, ${s.mend||s.dps} ${s.mend?'mending':'damage'}/s`;
}
// Which places can take what is picked up.
function mark(){
  // What is held may be gone.
  if(chosen?.card&&!g.cards.includes(chosen.card)||chosen?.mod&&!g.cards.includes(chosen.mod))chosen=null;
  if(rolling&&(chosen||picked||busy||page()!==2||!R.redrawable(g).length))roll(false);
  if(chosen||previewing)plainLinks();
  if(chosen)aim(chosen.mod?.kind??chosen.card?.kind??R.card(g,seatAt(chosen.seat.row,chosen.seat.i).id).kind);else if(!reason)aim();
  // The card you hold says what it does.
  const c=chosen?.card;
  // A ship in the hand has its details behind a button, once the first battle is won.
  const ship=!!c&&!!g.battle&&!grip.dragged;
  $('#more').hidden=!ship;
  // Everything about the deck waits until the first battle has been won.
  const plans=!!g.battle,looks=!!chosen||!!picked,busyLine=!!reason||!!R.over(g);
  $('#deck').classList.toggle('hasTools',plans);
  $('#deck').classList.toggle('rolling',rolling);$('#pack').hidden=!plans||looks||rolling;$('#pack span').textContent=R.deck(g).length;$('#pack').setAttribute('aria-label',`Your deck, ${R.deck(g).length} ships`);
  {const b=$('#redraw');b.hidden=!plans||looks||!R.redrawable(g).length;b.setAttribute('aria-pressed',rolling);b.querySelector('span').textContent=rolling?'Done':'Redraw';b.setAttribute('aria-label',rolling?'Done with other ships':'Redraw: swap ships for others, free');}
  $('#again').hidden=!before_.length||looks||rolling;
  $('#deck').classList.toggle('says',busyLine||!!before_.length&&!!warning());
  // It stays where it is when all ships are out: Attack once came to lie under the finger that meant Auto.
  $('#auto').hidden=!plans||M.undecided(g);
  const m=chosen?.mod;$('#title').textContent=m?`${cards[m.kind].name}: ${R.holder(g,m.id)?'tap a ship to move it, or the card to take it off':fill(cards[m.kind].tag,m.kind,m.level)}`:c?g.battle?about(c):'Tap a place. The front takes the hits.':R.over(g)?tooMany():reason||(needed()||M.undecided(g)?'':warning());
  if(picked)$('#title').innerHTML=aboutPick();
  else if(rolling)$('#title').innerHTML=rolled||'Tap a ship to swap it. Free, once each';
  else if(rolled&&reason===rolled)$('#title').innerHTML=rolled;
  {const over=!!R.over(g);$('#title').classList.toggle('told',!chosen&&!over&&!!reason);$('#title').classList.toggle('warned',!chosen&&!picked&&(over||!reason&&!needed()&&!!warning()));}
  own.classList.toggle('choosing',!!chosen);own.classList.toggle('fitting',!!chosen?.mod);
  for(const b of own.querySelectorAll('.seat')){
    const can=!!chosen&&takes(chosen,b.dataset.seat,+b.dataset.i);
    b.classList.toggle('can',can);b.querySelector('.offer')?.remove();b.querySelector('.mods .outgoing')?.classList.remove('outgoing');
    if(can){
      const at=[b.dataset.seat,+b.dataset.i],off=chosen.mod&&roomFor(chosen.mod,seatAt(...at));
      // The module that would make room is crossed out.
      if(off)b.querySelectorAll('.mods s')[seatAt(...at).modules.indexOf(off.id)]?.classList.add('outgoing');
      const swaps=trades(chosen,...at);let list=swaps?[['','Swap']]:offer(chosen,...at);
      // What it would be too much by, before it is done.
      const more=R.over(supposed(chosen,...at));if(more&&(more>R.over(g)||swaps)){const x=['over',`${more} too much`];if(chosen.mod)list=[x];else list.push(x);}
      if(list.length)b.append(make(`<span class="offer">${list.map(([k,t])=>`<i class="${k}">${linkIcon[k]?icon(linkIcon[k]):''}${t}</i>`).join('')}</span>`));
    }
  }
}
// A ship or a wing from the hand for one that is out there.
const trades=(what,row,i)=>!!what.card&&!!seatAt(row,i);
function takes(what,row,i){
  if(what.mod){const s=seatAt(row,i);return !!s&&!s.modules.includes(what.mod.id)&&R.carries(g,s,what.mod.kind);}
  if(what.card)return R.rowsFor(what.card.kind).includes(row);
  if(row==='flag'||!seatAt(what.seat.row,what.seat.i))return false;
  return !isHere(what.seat,row,i)&&(what.seat.row==='wings')===(row==='wings');
}
const isHere=(s,row,i)=>s.row===row&&s.i===i;
function apply(what,row,i,from,held){
  if(what.mod){if(busy||!takes(what,row,i)){chosen=null;change();return;}return outfit(what.mod,row,i,held);}
  // A key may have put the card somewhere while the finger carried it.
  if(busy||!takes(what,row,i)||what.card&&!R.hand(g).includes(what.card)){chosen=null;change();return;}
  const target=own.querySelector(`[data-seat=${row}][data-i="${i}"]`);
  remember();
  let back=[];
  if(what.card){
    const c=what.card;fresh.delete(c.id);
    const f=from??root.querySelector(`#hand [data-id="${c.id}"]`)?.getBoundingClientRect();
    back=R.trade(g,c.id,row,i);
    if(back.length){recent=new Set(back);$('#hand').scrollLeft=0;}
    chosen=null;
    if(held)sound('place');else fly(c,f,target);
  }else{
    R.exchange(g,what.seat,{row,i});chosen=null;sound('place');
  }
  change(row,i);
  if(back.length){reason=`${cards[R.card(g,back[0]).kind].name} back in your hand`;mark();}
  const there=own.querySelector(`[data-seat=${row}][data-i="${i}"]`);there.classList.add('landed');
  // Carried there, it is there already, and only settles.
  if(held){there.classList.add('set');nestle(there.querySelector('.vessel'),held);}
}
// When a button moves or a sheet closes, the next tap can land on something else.
let tapped={until:0};
// A 3D frame may delay delivery. Compare when the taps happened.
const tapTime=(e,down)=>live||down?e.timeStamp:performance.now();
const once=(e,ms=450,down=false)=>{tapped={x:e.clientX,y:e.clientY,down,until:tapTime(e,down)+ms};};
function skipRepeat(e){
  // A press the game makes by itself is not a finger, and does not end the wait.
  if(e.type==='click'&&!e.isTrusted&&e!==grip.meant)return;
  // It counts when the finger came down, however long it stayed and however late
  // the page hears of it. A key has no finger.
  if((e.type==='click'&&e.detail?pressOf(e).t:tapTime(e,tapped.down))>=tapped.until)return;
  if(lone(e.target.closest?.('button')))return;
  // Closing what a hold opened is never by mistake, and after that nothing lies there.
  if(tapped.opened&&(e.target.closest('.x')||tapped.sheet&&!e.target.closest('#sheet')))return;
  const point=e.changedTouches?.[0]??e;
  // A different choice (including Enter on another row) ends the double tap.
  if(Math.hypot(point.clientX-tapped.x,point.clientY-tapped.y)<30){e.stopImmediatePropagation();e.preventDefault();}
  else if(live||tapped.down)tapped.until=0;
}
root.addEventListener('click',skipRepeat,true);
// Two taps at once on the same spot are for the same thing. When the first one
// brought something else there, a price under a ship or the next page under
// Continue, the second presses nothing. The finger counts when it came down, and
// before the answer to the first tap was there to be seen it is too soon. Half a
// second later it is another tap, however long the page took.
// What lay beside it and still does is another thing that was meant.
let last={until:0,x:0,y:0,on:null,key:'',beside:[]};
const forgive=()=>{last.until=0;};
for(const k of ['wheel','pointercancel','keydown'])root.addEventListener(k,forgive,{capture:true,passive:true});
const keyOf=b=>/[^,]/.test(stands(b))?stands(b):b.className+(b.getAttribute('aria-label')??b.textContent);
const buttonAt=(x,y)=>document.elementFromPoint(x,y)?.closest('button');
const around=[0,1,2,3,4,5,6,7].flatMap(i=>[9,19].map(r=>[r*Math.cos(i*Math.PI/4),r*Math.sin(i*Math.PI/4)]));
function besides(x,y){
  const l=new Map();for(const [dx,dy] of around){const b=buttonAt(x+dx,y+dy);if(b)l.set(b,b.getBoundingClientRect());}
  return [...l].map(([b,r])=>({key:keyOf(b),x:r.x,y:r.y}));
}
root.addEventListener('click',e=>{
  // In a battle nothing moves but the ships, and its buttons are tapped fast.
  if(!e.detail||live&&$('#result').hidden||!e.isTrusted&&e!==grip.meant)return;
  const on=e.target.closest('button')??e.target,key=keyOf(on),x=e.clientX,y=e.clientY;
  // One card after another is taken from the same spot of the hand, as long as
  // this only takes it: the first wing flies at one tap, and a swap is no taking.
  const hand=!!on.closest('#hand')&&!rolling,c=hand&&R.card(g,+on.dataset.id),next=c&&last.hand&&chosen?.card?.id!==c.id&&!flies(c);
  if(pressOf(e).t<last.until&&Math.hypot(x-last.x,y-last.y)<20&&on!==last.on&&key!==last.key&&!on.matches('.x')&&!next&&!lone(on)){
    const r=on.getBoundingClientRect();
    if(!last.beside.some(b=>b.key===key&&Math.hypot(b.x-r.x,b.y-r.y)<3)){e.stopImmediatePropagation();e.preventDefault();return;}
  }
  const now=last={until:pressOf(e).t+380,x,y,on,key,hand,beside:besides(x,y)},end=pressOf(e).t+480;setTimeout(()=>{if(now.until)now.until=Math.max(now.until,Math.min(end,performance.now()+100));},0);
},true);
// A key that is held down presses a button once.
root.addEventListener('keydown',e=>{if(e.repeat&&e.key==='Enter'&&e.target.closest?.('button,summary'))e.preventDefault();},true);
// The camera, replay slider and sheet backdrop act before a click is sent.
// A browser moves a touch that lands beside a button onto it. Where something is
// paid, chosen or given away the finger has to be on it. A list of the buttons
// that matter was never complete, so there it is all of them but the cross. The
// prices in the rows of Refit have their own rule, since beside them is the ship.
const dear='#result button,.visit button,#sheet button:not(.x,.frame),#build button.star,button.next,button.quick,#go';
// What has just come up takes nothing for a moment. The finger counts when it came
// down: on a busy page the button was awake again before the page heard of the tap.
const wakes=new WeakMap(),asleep=new WeakSet(),rouse=b=>{if(asleep.delete(b))b.disabled=false;};
// The only button of a page without a battle. It leads on and costs nothing. It
// sleeps, and is seen to sleep, as long as a double tap takes. After that one tap
// is enough, also on its edge or just beside it, whatever was tapped before.
const lone=b=>b?.closest?.('.visit .panel')?.querySelectorAll('button').length===1;
function doze(list,ms,then){
  const l=[...list],at=performance.now()+ms;for(const b of l){b.disabled=true;asleep.add(b);wakes.set(b,at);}
  setTimeout(()=>{l.forEach(rouse);then?.();},ms);
}
root.addEventListener('pointerdown',e=>{
  // The timer that wakes a button is late on a busy page, and the click of a mouse comes before it.
  const it=e.target.closest?.('button');if(wakes.get(it)<=e.timeStamp)rouse(it);
  const b=e.target.closest?.(dear);if(!b||lone(b))return;
  // What stands out over its edge, as a price in the tech tree, is a part of it.
  const x=e.clientX,y=e.clientY;for(let n=e.target;;n=n.parentNode){const r=n.getBoundingClientRect();if(x>=r.left-1&&x<=r.right+1&&y>=r.top-1&&y<=r.bottom+1)return;if(n===b)break;}
  pressOf(e).missed=b;
},true);
root.addEventListener('click',e=>{const press=pressOf(e);if(e.detail&&(press.missed?.contains(e.target)||press.t<wakes.get(e.target.closest?.('button')))){e.stopImmediatePropagation();e.preventDefault();}},true);
root.addEventListener('pointerdown',e=>{if(live||tapped.down)skipRepeat(e);},true);
// ---- building the deck ----------------------------------------------------
let sighted=new Set(),sight=null,lie=[],depth=[0,0],broad=0,notice=0,moved=0;
const buildFace=(c,slots=0)=>cardFace(c.kind,c.level,{id:c.id,slots,isNew:fresh.has(c.id),mods:modsOf(c),pinned:!!c.id&&c.id===g.pin,hurt:c.hurt});
const tileOf=id=>$(`#build .tile [data-id="${id}"]`);
// Something was paid while a sheet lay over the page. It is drawn again below it.
let stale=false;
function drawBuild(){
  const el=$('#build'),was=el.querySelector('.scroll');stale=false;
  if(!g.seen.shop){g.seen.shop=true;save();}
  if(el.hidden){lie=[];depth=[0,0];notice=0;}
  // The last module was scrapped.
  if(rack&&!R.modules(g).length){rack=false;drawPages();}
  const y=was&&was.dataset.rack===String(rack)?was.scrollTop:depth[+rack];
  const m=R.open(g)&&g.battle&&!g.over?M.realm(g):null;
  el.hidden=false;el.classList.toggle('open',R.open(g));el.innerHTML=shop.page(g,buildFace,{rack,coming:m&&{text:atlas.comes(m,sectorIn(g,g.battle).boss),next:M.toGo(m)<2},raided:shutIn(0,1),lie,grew:R.open(g)?R.command(g)-(g.known??R.command(g)):0,view:g.view,tell:(g.seen.refit??0)<3&&worth('flagship',g.flag.level+1,g.flag.hurt),lead:!g.seen.upgrade,mended:notice>0,isNew:c=>fresh.has(c.id)});
  // The ships keep their places while the page is open, whatever is bought.
  if(!rack)lie=[...el.querySelectorAll('.tile .card')].map(b=>+b.dataset.id);
  if(broad!==innerWidth){broad=innerWidth;notice=0;}
  // Its words get fewer as ships are mended, and at last there are none to mend, but the rows below stay where they are.
  {const d=el.querySelector('.damage');if(d){d.style.minHeight=notice+'px';notice=Math.max(notice,d.offsetHeight);}}
  {const l=el.querySelector('.scroll');l.dataset.rack=rack;l.scrollTop=y;
    sighted=new Set([...sighted].filter(id=>fresh.has(id)));}
  lookout();
  const on=(q,f)=>{for(const b of el.querySelectorAll(q))b.onclick=e=>{const it=q+(b.dataset.id??'');if(e.detail&&e.timeStamp<moved&&/raise|mend|star/.test(q))return;if(!grip.dragged&&(!tooSoon(e)||quietAt&&quietAt!==it))f(b,e,it);};};
  // Attack and the systems come to lie where these buttons were.
  on('.next',(b,e)=>{if(e.timeStamp<since+650)return;const cards=R.open(g)&&!still;if(e.detail&&!cards)once(e,700,true);if(R.open(g))shuffle(e.timeStamp);else turn(shutIn(0,1)?2:1);});
  on('.glance',(b,e)=>{if(e.detail)once(e,650,true);glance();});
  on('.menu',()=>{if(!R.open(g)){shut();draw();}openMenu();});
  on('.tile .card',(b,e)=>{
    const id=+b.dataset.id;
    if(e.detail)once(e,650,true);lookAt(id);
  });
  if(!R.open(g))for(const b of el.querySelectorAll('.gear .card'))press(b,()=>lookAt(+b.dataset.id));
  // Beside its card and its places the row is still that ship.
  if(R.open(g))for(const t of el.querySelectorAll('.tile'))t.onclick=e=>{if(!e.target.closest('button,.slot'))t.querySelector('.card').onclick(e);};
  // One more tap on the same price is one more level, but not at once.
  // A browser moves a touch that lands beside a button onto it. A price is only
  // paid by a finger that was on it. Beside it is the ship, and outside the panel
  // nothing.
  for(const b of el.querySelectorAll('.tile .raise,.tile .mend,.mendall'))b.onpointerdown=e=>{const r=b.getBoundingClientRect(),t=b.closest('.tile,.damage').getBoundingClientRect(),x=e.clientX,y=e.clientY,far=b.matches('.raise')?1:0;pressOf(e).beside=x<t.left||x>t.right||y<t.top||y>t.bottom?'out':x<r.left-1-far||x>r.right+1+6*far||y<r.top-1-5*far||y>r.bottom+1+5*far?'ship':'';};
  on('.tile .raise',(b,e,it)=>{
    const {beside}=pressOf(e);if(e.detail&&beside){if(beside==='ship')b.closest('.tile').querySelector('.card').onclick(e);return;}
    const id=+b.dataset.id,c=id?R.card(g,id):{kind:'flagship',level:g.flag.level},t=id?c:g.flag,p=R.price(g,t);
    if(g.scrap<p)return short(b,p);
    wary(it);g.scrap-=p;t.level++;g.seen.upgrade=true;sound('power');rebuilt();
    const now=$(`#build .raise[data-id="${id}"]`);(now.disabled?tileOf(id):now).focus({preventScroll:true});pop(tileOf(id));pop($('#build .purse'));
    toast(`${cards[c.kind].name} level ${t.level}: ${rack?shop.does(t):worth(c.kind,t.level,t.hurt)}.${refitted(c.kind,t.level)?' New plating and lights.':''}`);
  });
  // What was bought shows here at once.
  {const b=el.querySelector('.coming');if(b){ready(p=>{if(!b.isConnected)return;if(p===null){b.dataset.p??='';if(lastReady!==null)b.style.setProperty('--p',Math.min(1,lastReady));return;}lastReady=p;b.style.setProperty('--p',Math.min(1,p));b.dataset.mood=p<.7?'low':p<1?'mid':'high';b.querySelector('em').innerHTML=`${Math.round(100*p)}<s>/100</s>`;});b.onclick=e=>{if(e.detail)once(e,650,true);openChief(b);};}}
  on('.builds',(b,e)=>{if(e.detail)once(e,650,true);openCombos($('#build .builds'));});
  // To mend one of them, or all.
  const mended=(b,it,f,n)=>{wary(it);if(!f())return short(b,n);sound('power');rebuilt();pop($('#build .purse'));};
  // Upgrade comes to lie where Repair was, so the same place has to wait.
  const aside=(b,e)=>{if(!e.detail)return false;const {beside}=pressOf(e);if(beside){if(beside==='ship')b.closest('.tile')?.querySelector('.card').onclick(e);return true;}once(e,650,true);return false;};
  on('.mend',(b,e,it)=>{if(aside(b,e))return;const id=+b.dataset.id,c=id?R.card(g,id):g.flag;mended(b,it,()=>R.repair(g,c),R.repairPrice(g,c));tileOf(id)?.focus({preventScroll:true});});
  on('.mendall',(b,e,it)=>{if(aside(b,e))return;const list=R.hurts(g);mended(b,it,()=>R.repairSum(g)<=g.scrap&&list.every(c=>R.repair(g,c)),R.repairSum(g));$('#build .menu').focus({preventScroll:true});});
  // The pictures of the ships have a view of their own, which is another thing.
  on('.views [data-view]',b=>{if(b.dataset.view===(g.view??'cards'))return;g.view=b.dataset.view;sound('place');save();drawBuild();$(`#build .views [data-view=${g.view}]`).focus({preventScroll:true});});
  if(R.open(g))for(const t of el.querySelectorAll('.tile'))arrange(t);
  on('.star',(b,e,it)=>{const p=R.starPrice(g);if(!R.buyStar(g))return short(b,p);wary(it);sound('power');rebuilt();pop($('#build .most'));toast(`You command ${R.command(g)} now.`);$('#build .star.star')?.focus({preventScroll:true});});
}
// Everything about a ship of the deck, or a module, and back to where it lies.
function lookAt(id){
  const c=id?R.card(g,id):null,back=()=>{drawBuild();(tileOf(id)??$('#build .menu')).focus({preventScroll:true});};
  if(c&&!c.modules)openModule(c,{deck:true,back});else openShip(id?'deck':'flag',id,back);
}
const short=(b,p)=>{pop($('#build .purse'));refuse(b,`You need ${p-g.scrap} more scrap. Every battle pays some.`);};
// What a level more is worth to this very ship, worn as it is: the button only has a price on it.
function worth(kind,level,hurt=0){
  const by=l=>{const s=mine(kind,l,hurt);return [Math.round(hullOf(kind,l,[],hullMine(kind)*(kind==='flagship'?R.grown(g).hull:1))*(1-hurt)),s.mend||s.dps];},[a,b]=by(level-1),[A,B]=by(level);
  return `${a}\u00a0→\u00a0${A} hull${b!==B?`, ${b}\u00a0→\u00a0${B} ${mine(kind,level).mend?'mending':'damage'} a second`:''}`;
}
// Something was bought. The board behind this page follows when it is seen.
// Where the rows moved, the finger is on its way to another price than it saw, so
// the prices wait.
const tops=()=>new Map([...document.querySelectorAll('#build .tile')].map(t=>[t.dataset.id,t.getBoundingClientRect().top]));
function shifted(was){const now=tops();return [...was].some(([id,y])=>now.has(id)&&Math.abs(now.get(id)-y)>2);}
function rebuilt(was=tops()){save();drawPages();drawBuild();if(shifted(was))moved=performance.now()+650;}
// After a battle the deck is open, until it is shuffled.
function overhaul(){g.seen.refit=(g.seen.refit??0)+1;home();openBuild();save();}
// The cards turn over, are shuffled, and come back as two hands: the ships and the
// modules (shuffle.js). The page that comes next is in place behind before they lie on it.
// g.unplayed: the last hand was for nothing, as after a flight or a visit. Then this one comes sooner.
async function shuffle(asked){
  // The cards on the page turn over where they lie. Those of the page beside it
  // come in from there: the modules from the right, or the ships from the left.
  const el=$('#build'),wide=root.getBoundingClientRect().width,lies=new Map([...el.querySelectorAll('.tile .card')].map((b,i)=>[+b.dataset.id,{i,from:(b.closest('.as-cards')?b.closest('.tile'):b).getBoundingClientRect()}])),spots=[...lies].filter(([id])=>id).map(([,s])=>s.from);
  // With no ship left but the flagship the reserves come from the button.
  if(!spots.length)spots.push($('#build footer .next').getBoundingClientRect());
  const beside=(i,way)=>{const s=spots[i%spots.length];return {left:s.left+way*wide,top:s.top,width:s.width,height:s.height};};
  const face=c=>({id:c.id,html:deckFace(c),shape:`r${cards[c.kind].rarity} t-${cards[c.kind].type}`}),ships=R.deck(g),mods=R.modules(g);
  // Faces first: the cards turn over as they lay, before the hands are dealt.
  const shown=new Map((rack?mods:ships).map(c=>[c.id,face(c)]));
  eyed=null;for(const id of g.fresh??[])fresh.add(id);R.deal(g);g.known=R.command(g);marks=null;kept();save();
  const next=()=>{rack=false;home();begins(true);};
  if(still){sound('deal');return next();}
  const lay=(l,hand,way)=>l.map((c,i)=>{const at=lies.get(c.id);return at?{...shown.get(c.id)??face(c),...at}:{...(hand.includes(c.id)?face(c):{id:c.id}),from:beside(i,way),off:true};});
  // A reserve is no part of the deck. It comes with the hand.
  const all=lay(ships,g.hand,rack?-1:0),from=all[0]?.from??beside(0,rack?-1:0),lent=g.hand.map(id=>R.card(g,id)).filter(c=>c.lent).map(c=>({...face(c),i:0,from,off:rack}));
  el.inert=true;$('#pages').inert=true;
  await riffle(root,{decks:[{name:'Ships',cards:[...all,...lent],hand:[...g.hand]},{name:'Modules',short:true,cards:lay(mods,g.kit,rack?0:1),hand:[...g.kit]}],asked,
    quick:!!g.unplayed,ready(){el.inert=false;$('#pages').inert=false;next();},
    land(id){
      const c=R.card(g,id),map=!$('#map').hidden,i=g.hand.indexOf(id);
      const b=i<0?$(map?`#map .choice .bits [data-gear="${id}"]`:`#kit [data-kit="${id}"]`):map?$('#map').querySelectorAll('.choice .held > span:not(.lead)')[i]:onTop(c)&&$(`#hand [data-id="${onTop(c).id}"]`);
      // Where the map has something else to tell, they go to the page they lie on.
      return (b??$('#pages [data-p="2"]'))?.getBoundingClientRect();
    },
    sound:ticks=>g.sound?stage3d?.sounds.make((ctx,to)=>rustle(ctx,to,ticks)):null});
}
// Shuffle comes to lie where Continue was, and a double tap there is no answer.
let since=0;
function openBuild(){at=0;rack=false;busy=true;since=performance.now();$('#yard').inert=true;$('#coach').hidden=true;drawBuild();drawPages();const s=$('#build .scroll');s.inert=true;setTimeout(()=>{s.inert=false;},400);}
const unfit=(c,id)=>wingOnly(c.kind)?`${cards[c.kind].name}: ${goesOn(c.kind).toLowerCase()}.`:id&&cards[R.card(g,id).kind].type==='wing'?`${cards[c.kind].name} is too big for a wing.`:'No slot for modules there.';
// Which ship from the hand comes instead of this one.
function askShip(row,i){
  const seat=seatAt(row,i),old=R.card(g,seat.id),el=$('#sheet'),list=spares(row);
  closeSheet();el.className='swap ships';
  el.innerHTML=`<div class="panel" role="dialog" aria-label="Replace a ship"><button class="x round" aria-label="Close">${icon('close')}</button>
    <h2>Replace ${cards[old.kind].name.toLowerCase()}${levelMark(old.level)}</h2><p>It goes back to your hand.</p><div class="shelf"></div></div>`;
  const ready=performance.now()+400,back=()=>{if(performance.now()>ready)openShip(row,i);};
  el.onclick=e=>{if(e.target===el&&el.classList.contains('ships'))back();};
  el.querySelector('.x').onclick=back;
  for(const c of list){
    const n=supposed({card:c},row,i),more=R.over(n),def=cards[c.kind];
    const b=make(`<button class="buy"><span class="card r${def.rarity} t-${def.type}">${deckFace(c)}</span><b class="${more?'over':''}">${star}${R.used(n)}/${R.command(g)}</b></button>`);
    b.onclick=e=>{if(performance.now()<ready)return;once(e);const from=b.getBoundingClientRect();closeSheet();apply({card:c},row,i,from);};
    el.querySelector('.shelf').append(b);
  }
  opened();opener=own.querySelector(`[data-seat=${row}][data-i="${i}"]`);opener.classList.add('over');
}
// The ships in the hand that can stand in that row, the best of them first.
const spares=row=>stacks().map(top).filter(c=>R.rowsFor(c.kind).includes(row)).sort((a,b)=>b.level*cards[b.kind].cost-a.level*cards[a.kind].cost);
function fly(c,from,target){
  sound('place');
  if(!from||!target||still)return;
  const to=target.getBoundingClientRect();
  const ghost=make(`<div class="ghost">${vessel(c.kind,{id:c.id,level:c.level,hurt:c.hurt})}</div>`);
  root.append(ghost);
  const x=from.left+from.width/2,y=from.top+from.height/2,X=to.left+to.width/2,Y=to.top+to.height/2;
  ghost.animate([{transform:`translate(${x}px,${y}px) scale(.8)`,opacity:.9},{transform:`translate(${X}px,${Y}px) scale(1)`,opacity:1,offset:.85},{transform:`translate(${X}px,${Y}px) scale(1.15)`,opacity:0}],
    {duration:270,easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=()=>ghost.remove();
}
// Where the first wing flies makes no difference.
const flies=c=>cards[c.kind].type==='wing'&&!g.wings.some(Boolean)&&R.affordable(g,c);
function tapCard(c,b){
  // A busy page may hear of this tap after the one before it has placed the card.
  if(busy||!R.hand(g).includes(c))return;
  closeSheet();unpick();
  const held=chosen?.card?.id===c.id;chosen=null;mark();
  const hold=()=>{chosen={card:c};holdOut(c.id);mark();coach();};
  // Where a ship stands does, and which wing it relieves. A second tap takes the
  // place that is glowing.
  const seat=(flies(c)||held&&R.affordable(g,c))&&bestSeat({card:c});
  if(seat)return apply({card:c},seat.row,seat.i);
  if(held){change();return;}
  hold();
}
// Made for wings, and of no use to a ship.
const wingOnly=kind=>!!cards[kind].on&&cards[kind].on!=='any';
// Why a card in hand does not go there.
function wrong(c,row,i){
  const def=cards[c.kind];
  return def.type==='wing'?'Fighters and bombers go in a wing place.':'Ships go in the front or the back.';
}
function tapSeat(row,i,e={}){
  if(busy||grip.dragged)return;
  // Meanwhile a tap swaps a ship, and one on an empty place ends it.
  if(rolling&&row!=='flag'){const s=seatAt(row,i),b=own.querySelector(`[data-seat=${row}][data-i="${i}"]`);return s?reroll(R.card(g,s.id),b,e):roll(false);}
  if(!chosen&&seatAt(row,i))return pick({side:0,row,i});
  // A ship that is looked at goes to the empty place that is tapped, as a card does.
  // The second tap of a double tap does not take up what the first put down.
  const put=(what)=>{if(e.detail)once(e,450,true);apply(what,row,i);};
  if(!chosen&&picked?.side===0&&picked.row!=='flag'&&seatAt(picked.row,picked.i)){const from={seat:{row:picked.row,i:picked.i}};unpick();return takes(from,row,i)?put(from):refuse(own.querySelector(`[data-seat=${row}][data-i="${i}"]`),row==='wings'?'Fighter and bomber cards go here.':'Ship cards go here.');}
  hush();
  if(chosen){
    if(takes(chosen,row,i))return put(chosen);
    const same=chosen.seat&&isHere(chosen.seat,row,i);
    if(chosen.mod){const c=chosen.mod,s=seatAt(row,i);if(s?.modules.includes(c.id))return unload(c);if(!s){chosen=null;change();return;}return refuse(own.querySelector(`[data-seat=${row}][data-i="${i}"]`),unfit(c,s.id));}
    if(!same&&chosen.card){refuse(own.querySelector(`[data-seat=${row}][data-i="${i}"]`),wrong(chosen.card,row,i));return;}
    chosen=null;change();return;
  }
  unpick();
  {
    const ship=stacks().map(s=>s[0]).find(c=>R.rowsFor(c.kind).includes(row));
    if(!ship)return refuse(null,row==='wings'?'Fighter and bomber cards go here.':'Ship cards go here.');
    if(!R.affordable(g,ship))return refuse($('#command'),`${Math.max(0,R.command(g)-R.used(g))} command left. Tap the card you want here`);
    put({card:ship});
  }
}

// ---- dragging -------------------------------------------------------------
// Something that costs may lie under the finger that opened it. A second tap there buys nothing.
grip.root=root;grip.still=still;grip.opening=closeSheet;grip.shown=e=>{once(e,650,true);tapped.opened=true;tapped.sheet=!$('#sheet').hidden;};
// The ship may have gone elsewhere meanwhile, by a key.
grip.away=el=>busy&&!(under()&&el.closest('#result,#sheet,#build'))||docked&&!el.closest('#sheet')||!el.isConnected;
// The ships of the deck lie as the player likes. With a mouse one is dragged at
// once. A finger scrolls, so there it is held first. The others make room.
const laid=()=>[...$('#build .tiles').children].map(t=>+t.dataset.id);
function lieSo(ids){if(rack)R.rack(g,ids);else{lie=ids;R.lay(g,ids);}save();}
// These trade places, and each glides from where it was seen.
function glide(change,but){
  const all=[...$('#build .tiles').children],was=all.map(t=>t.getBoundingClientRect());change();
  if(!still)all.forEach((t,i)=>{for(const a of t.getAnimations())if(a.id==='glide')a.cancel();const r=t.getBoundingClientRect(),x=was[i].left-r.left,y=was[i].top-r.top;if(t!==but&&(x||y))t.animate([{transform:`translate(${x}px,${y}px)`},{transform:'none'}],{duration:190,easing:'cubic-bezier(.2,.7,.3,1)',id:'glide'});});
}
function arrange(el){
  const id=+el.dataset.id,open=()=>lookAt(id);
  el.addEventListener('contextmenu',e=>e.preventDefault());
  el.querySelector('.card').addEventListener('keydown',e=>{
    if(!e.altKey||!e.key.startsWith('Arrow'))return;
    e.preventDefault();e.stopPropagation();
    // A finger has hold of the order already.
    if(grip.id!==null)return;
    const all=[...el.parentElement.children],i=all.indexOf(el),far=t=>Math.abs(t.offsetLeft+t.offsetWidth/2-el.offsetLeft-el.offsetWidth/2);
    // Up and down go to the one that lies nearest in the next row.
    const row=l=>l.filter(t=>t.offsetTop===l[0]?.offsetTop).sort((a,b)=>far(a)-far(b))[0];
    const to={ArrowLeft:()=>all[i-1],ArrowRight:()=>all[i+1],ArrowUp:()=>row(all.slice(0,i).reverse().filter(t=>t.offsetTop<el.offsetTop)),ArrowDown:()=>row(all.slice(i).filter(t=>t.offsetTop>el.offsetTop))}[e.key]();
    if(!to)return;
    glide(()=>all.indexOf(to)>i?to.after(el):to.before(el));lieSo(laid());sound('place');e.target.focus();$('#told').textContent=`Place ${laid().indexOf(id)+1} of ${all.length}`;
  });
  carry(el,e=>{
    if(!$('#sheet').hidden||e.target.closest('.raise,.mend'))return null;
    const x=e.clientX,y=e.clientY,list=$('#build .scroll'),tiles=el.parentElement,before=laid();let ghost=null;
    return {
      list,
      lift(){
        if(!el.isConnected||!R.open(g)||!$('#sheet').hidden)return null;
        hush();
        const r=el.getBoundingClientRect();ghost=make(`<div class="${tiles.className} aloft"></div>`);const twin=el.cloneNode(true);twin.classList.remove('lifted');twin.style.width=r.width+'px';ghost.append(twin);
        this.dx=r.left-x;this.dy=r.top-y;$('#build').append(ghost);el.classList.add('vacant');root.classList.add('hauling');return ghost;
      },
      // The place under the finger. The others are where they will be, also while they glide.
      over(at){
        const b=tiles.getBoundingClientRect(),px=at.x-b.left,py=at.y-b.top,all=[...tiles.children];
        const to=all.find(t=>px>=t.offsetLeft-5&&px<t.offsetLeft+t.offsetWidth+5&&py>=t.offsetTop-5&&py<t.offsetTop+t.offsetHeight+5)??(py>tiles.scrollHeight||py>all.at(-1).offsetTop&&px>all.at(-1).offsetLeft?all.at(-1):null);
        if(!to||to===el)return null;
        // The flagship is as wide as two. Which half of it is meant says which side.
        const past=to.offsetWidth>el.offsetWidth*1.5?px>to.offsetLeft+to.offsetWidth/2:all.indexOf(to)>all.indexOf(el);
        if((past?to.nextElementSibling:to.previousElementSibling)!==el)glide(()=>past?to.after(el):to.before(el),el);
        return null;
      },
      roll(at){
        const r=list.getBoundingClientRect(),top=r.top,low=r.bottom-54-at.y,high=at.y-top-46;
        return low<0?Math.min(13,2-low/6):high<0?-Math.min(12,2-high/5):0;
      },
      drop(at){
        root.classList.remove('hauling');
        if(at){if(laid().join()!==before.join()){lieSo(laid());sound('place');}}
        else glide(()=>tiles.append(...before.map(i=>tiles.querySelector(`.tile[data-id="${i}"]`)).filter(Boolean)),el);
        const r=el.getBoundingClientRect(),down=()=>{ghost.remove();el.classList.remove('vacant');};
        if(still)down();else ghost.animate([{},{transform:`translate(${r.left}px,${r.top}px)`}],{duration:140,easing:'ease-out',fill:'forwards'}).onfinish=down;
      }};
  },{open,hold:320});
}
const look=at=>{if(chosen){chosen=null;change();}openDetails(at);};
const beside=edge=>berths.getBoundingClientRect().right<=edge+1;
// A mouse is exact enough to take a module by its sign on the ship. Under a finger
// the sign is too small to be meant, and the ship comes along.
function signOf(what,e){
  const s=what.seat&&e.target.closest?.('.mods s:not(.empty)');if(!s||e.pointerType!=='mouse')return null;
  return R.card(g,seatAt(what.seat.row,what.seat.i)?.modules[[...s.parentNode.children].indexOf(s)])??null;
}
function drag(el,taken,open){
  carry(el,e=>{
    if(busy)return null;
    const sign=signOf(taken,e),what=sign?{mod:sign}:taken;if(what.seat?.row==='flag')return null;
    const touch=e.pointerType!=='mouse',who=what.seat&&seatAt(what.seat.row,what.seat.i)?.id;let ghost=null,over=null,hit=null,along=null;
    return {
      // Above the mouse as well: what it would cross out lies low on the ship.
      dy:what.mod?-34:undefined,
      // Along the hand is a scroll, out of it is a card on its way.
      along(went,e){
        if(!what.card||!along&&Math.abs(went.dx)<=Math.abs(went.dy)*1.4)return null;
        const hand=$('#hand'),edge=hand.getBoundingClientRect().left;
        // While ships are swapped nothing is carried off along it, past its end either.
        if(!beside(edge))return canRoll(hand,went.dx)||rolling?'stop':null;
        // On a phone on its side the ships are beside the hand, so the card
        // leaves it sideways. The hand moves until the finger is out of it, unless
        // there was no more of it on that side to begin with.
        if(e.clientX<=edge||!along&&!rolling&&went.dx<0&&!canRoll(hand,-1))return null;
        along??={at:hand.scrollLeft+went.x-went.dx,v:0,x:e.clientX,t:e.timeStamp};
        const dt=e.timeStamp-along.t;if(dt>0){along.v=.6*along.v+.4*(along.x-e.clientX)/dt;along.x=e.clientX;along.t=e.timeStamp;}
        hand.scrollLeft=along.at-e.clientX;return true;
      },
      rest(e){if(along&&e&&e.timeStamp-along.t<60)$('#hand').scrollBy({left:along.v*220,behavior:still?'auto':'smooth'});},
      lift(){
        if(busy||(what.mod?!g.kit?.includes(what.mod.id):what.card?!R.hand(g).includes(what.card):!who||seatAt(what.seat.row,what.seat.i)?.id!==who))return null;
        closeSheet();picked=null;showPick();chosen=what;mark();$('#coach').hidden=true;root.classList.add('carrying');
        const c=what.mod??what.card??R.card(g,who);
        if(what.mod){if(sign)$(`#kit [data-kit="${c.id}"]`)?.classList.add('gone');ghost=make(`<div class="ghost haul"><b class="r${cards[c.kind].rarity}">${icon(c.kind)}</b><em></em></div>`);root.append(ghost);el.classList.add('gone');return ghost;}
        ghost=make(`<div class="ghost held">${vessel(c.kind,{id:c.id,level:c.level,hurt:c.hurt})}</div>`);root.append(ghost);el.classList.add('gone');return ghost;
      },
      // The finger itself says which place, not the picture above it.
      over(at){
        hit=document.elementFromPoint(at.x,at.y);const seat=hit?.closest('.own .seat');
        const now=seat?seat.classList.contains('can')?seat:null:hit?.closest('#deck')?null:nearest(own.querySelectorAll('.seat.can'),at,over);
        if(now!==over){over?.classList.remove('over');over=now;over?.classList.add('over');preview(over);if(what.mod)ghost.querySelector('em').innerHTML=over?.querySelector('.offer')?.innerHTML??'';}
        if(what.mod)tuck(ghost.querySelector('em'),at.x);
        return over;
      },
      drop(at){
        root.classList.remove('carrying');el.classList.remove('gone');$('#kit .gone')?.classList.remove('gone');over?.classList.remove('over');
        const w=chosen,from=seen(ghost),gone=()=>ghost.remove();chosen=null;
        if(!w||busy)return gone();
        if(at&&over){gone();return apply(w,over.dataset.seat,+over.dataset.i,null,from);}
        if(at&&w.seat&&hit?.closest('#deck')){
          gone();const {id}=seatAt(w.seat.row,w.seat.i);takeOff(w.seat);return nestle($(`#hand [data-id="${id}"]`),from);
        }
        if(w.mod){
          // Off its ship and dropped on the hand: it lies there again.
          if(at&&hit?.closest('#deck')&&R.holder(g,w.mod.id)){gone();return unload(w.mod);}
          const s=at&&hit?.closest('.own .seat');change();back(ghost,$(`#kit [data-kit="${w.mod.id}"]`));
          if(s){const on=seatAt(s.dataset.seat,+s.dataset.i),b=own.querySelector(`[data-seat=${s.dataset.seat}][data-i="${s.dataset.i}"]`);if(on&&!on.modules.includes(w.mod.id))refuse(b,unfit(w.mod,on.id));else if(!on)refuse(b,'Modules go on a ship.');}
          return;
        }
        const no=at&&w.card&&hit?.closest('.own .seat');change();
        back(ghost,w.card?$(`#hand [data-id="${w.card.id}"]`):own.querySelector(`[data-seat=${w.seat.row}][data-i="${w.seat.i}"]`));
        // Say why, as after a tap. A card that just falls back looks like a fault.
        if(no){const {seat:r,i}=no.dataset;refuse(own.querySelector(`[data-seat=${r}][data-i="${i}"]`),wrong(w.card,r,+i));}
      }};
  },{open});
}
function takeOff({row,i}){
  remember();recent=new Set([seatAt(row,i).id]);R.lift(g,row,i);$('#hand').scrollLeft=0;closeSheet();change();}

// A module on its way lies over what it would do there, so it says that itself.
// Near an edge of the screen the words move in as far as they have to.
function tuck(el,x){const half=el.offsetWidth/2+6;el.style.marginLeft=Math.min(root.clientWidth-half,Math.max(half,x))-x+'px';}

// ---- looking at a ship ----------------------------------------------------
// The keyboard goes into the sheet, and stays there until it is closed.
let opener=null;
function opened(){
  hush();
  const el=$('#sheet');if(!el.contains(document.activeElement))opener=document.activeElement;
  // On a phone the page hides the title. On a desk it is seen beside it, unless ships are shown in 3D here too.
  front?.cover(true,!!el.className&&innerWidth<700||el.matches('.module,.reference'));
  el.hidden=false;$('#coach').hidden=true;el.querySelector('.x,button.stay').focus({preventScroll:true});
}
addEventListener('keydown',e=>{
  const el=$('#sheet');if(el.hidden)return;
  if(el.classList.contains('records')&&['ArrowDown','ArrowUp','PageDown','PageUp','Home','End'].includes(e.key)){
    const p=el.querySelector('.pages');
    if(p){
      e.preventDefault();
      const step=Math.max(120,Math.round(p.clientHeight*.85));
      if(e.key==='Home')p.scrollTop=0;
      else if(e.key==='End')p.scrollTop=p.scrollHeight;
      else p.scrollTop+=({ArrowDown:64,ArrowUp:-64,PageDown:step,PageUp:-step})[e.key];
    }
    return;
  }
  if(e.key!=='Tab'&&e.key!=='Escape')return;
  if(e.key==='Escape'&&el.matches('.module,.reference,.codex,.records,.pack,.leads')){e.preventDefault();el.querySelector('.back,.x,button.stay').click();return;}
  if(e.key==='Escape'){e.preventDefault();unpick();closeSheet();coach();const back=opener;if(back?.isConnected)back.focus({preventScroll:true});return;}
  // The star chart is one stop: inside it the arrows go from star to star (starmap.js).
  // Only what is there to be seen, and the text of a backup with the buttons.
  const list=[...el.querySelectorAll('button:not([disabled]):not(.shy):not(.s-title),a[href],.pages[tabindex="0"],.backup textarea,.starmap')].filter(b=>b.getClientRects().length),i=list.indexOf(document.activeElement.closest?.('.starmap')??document.activeElement);
  e.preventDefault();list[(i+(e.shiftKey?-1:1)+list.length)%list.length]?.focus();
});
// Escape lets go of a module, in the hand or on its way. It stays where it was.
addEventListener('keydown',e=>{
  if(e.key==='Escape'&&grip.stop&&!e.defaultPrevented&&$('#sheet').hidden){e.preventDefault();return grip.stop();}
  if(e.key==='Escape'&&rolling&&!e.defaultPrevented){e.preventDefault();roll(false);$('#redraw').focus({preventScroll:true});return;}
  if(e.key!=='Escape'||e.defaultPrevented||!$('#sheet').hidden)return;
  if(chosen&&!busy&&page()===2){e.preventDefault();chosen=null;holdOut();mark();coach();}
  else if(picked&&!busy&&page()===2){e.preventDefault();unpick();coach();}
});
function closeSheet(){
  hush();undock();
  const el=$('#sheet');if(el.hidden)return;
  if(el.matches('.codex,.records,.pack'))$('#yard').inert=under();
  $('#pages').inert=false;
  el.hidden=true;el.innerHTML='';el.className='';own.querySelector('.over')?.classList.remove('over');
  if(stale&&at===0&&!$('#build').hidden){
    const id=opener?.closest?.('#build .tile')&&opener.dataset.id;drawBuild();
    if(id)opener=tileOf(id);else if(opener&&!opener.isConnected)opener=$('#build .menu');
  }
  // The keyboard goes on from somewhere, also when what opened the sheet is gone.
  if(front){front.cover(false);front.tell();if(document.activeElement===document.body)front.focus();}
  else if(at===0&&document.activeElement===document.body)$('#build .menu')?.focus({preventScroll:true});
}
// Everything about one ship fills the screen, with the ship itself to turn
// around. The picture is there at once, the ship when the engine has built it.
let docked=null;
function undock(){
  if(!docked)return;
  docked=null;root.classList.remove('docked');$('#yard').inert=under();$('#result').inert=$('#build').inert=false;
  $('#space').hidden=true;$('#space').classList.remove('dock','ready');
  if(!busy||under())stage3d?.stop();
}
function crown(kind,level,label,pay,reference){
  return `<div class="crown"><div><small>${reference?found(campaign.records,kind)?`Level ${level}`:`${needOf(kind)} to find it`:label}</small><h2>${cards[kind].name}${reference?'':levelMark(level)}</h2>${kind==='flagship'?'':`<button class="frame r${cards[kind].rarity}" aria-label="${guide.rarity(kind)}. What the frame means"><i></i>${guide.rarity(kind)}</button>`}</div>
    ${pay&&!reference?`<div class="purse">${scrap}<b>${g.scrap}</b></div>`:''}
    ${reference?`<button class="x back" aria-label="Back to Codex">${icon('back')}Codex</button>`:`<button class="x round" aria-label="Close">${icon('close')}</button>`}</div>`;
}
function details(at,u,html,units=unitsOf(at.side),reference,back){
  reopen=null;
  const leads=back,el=$('#sheet'),e=R.enemy(g),before=el.querySelector('.about')?.scrollTop,looks=[at.side,at.row,at.i,u.kind,refit(u.level??1),Math.round(100*(u.hurt??0)),g.battle].join();
  el.className=reference?'full reference':leads?'full leads':'full';el.style.setProperty('--light',at.side?e.light:R.me.light);
  el.innerHTML=`<div class="view ${docked?.looks===looks&&$('#space').classList.contains('ready')?'old':''}">${vessel(u.kind,{side:at.side,id:u.spec.id,level:u.level,hurt:u.hurt,...(at.side?{family:e.family,light:e.light}:{})})}</div>
    ${crown(u.kind,at.side?1:u.level??1,at.side?'Enemy':page()===0||at.row==='deck'?'Your deck':at.row==='hand'?'Your hand':'Your fleet',!at.side&&page()===0,reference)}
    <div class="panel about ${before===undefined?'':'stay'}">${html}</div>`;
  el.querySelector('.x').onclick=()=>{const back=opener;unpick();closeSheet();if(reference)return reference.back();if(leads)return leads();coach();if(back?.closest('#result'))back.focus({preventScroll:true});};
  el.querySelector('.about').scrollTop=before??0;
  picked=null;showPick();mark();opened();$('#yard').inert=true;
  dock(looks,th=>th.exhibit(u,units,[reference?.fleet??R.fleet(g),e]));
}
// The engine draws in the upper part of the sheet, once it has built what to show.
function dock(looks,show,ready=()=>{}){
  if(docked?.looks===looks)return;
  const mine=docked={looks};root.classList.add('docked');root.classList.toggle('gifting',!$('#result').hidden);root.classList.toggle('showing',$('#sheet').matches('.module,.reference'));$('#result').inert=$('#build').inert=true;tell();
  const c=$('#space');c.classList.remove('ready');
  theatre().then(async th=>{
    if(docked!==mine)return;
    const c=$('#space');c.classList.add('dock');c.hidden=false;
    th.onframe=th.onpause=th.onfly=th.onsay=null;th.onlost=()=>{renew();closeSheet();};
    const shown=await show(th);
    if(shown&&docked===mine){ready(th,shown);c.classList.add('ready');$('#sheet .view')?.classList.add('gone3d');}
  }).catch(e=>{console.error(e);if(docked===mine)$('#sheet .view')?.classList.add('flat');});
}
// A canvas that has lost its context is of no use to the next battle.
function renew(){stage3d=loading=null;const c=$('#space'),n=c.cloneNode();n.className='';n.hidden=true;c.replaceWith(n);}
const openDetails=at=>at.side?inspectFoe(at):openShip(at.row,at.i);
const upButton=(kind,level)=>done(kind,level)?'<button class="up" disabled>Max</button>':
  `<button class="up ${g.scrap>=R.price(g,{kind,level})?'':'poor'}">${icon('up')}<span>Upgrade</span><b>${scrap}${R.price(g,{kind,level})}</b></button>`;
// A card in the hand opens the same way, as row 'hand' with its number.
function openCard(c){
  closeSheet();chosen=null;reason='';for(const x of root.querySelectorAll('.held'))x.classList.remove('held');
  openShip('hand',c.id);
}
// It is shown as it would be alone in space, without help from the fleet.
function alone(id){
  const s=R.seatFor(g,id),wing=cards[R.card(g,id).kind].type==='wing';
  return muster(R.fleet({...g,flag:{...g.flag,modules:[]},front:[null,wing?null:s,null,null],back:[null,null,null],wings:[wing?s:null,null]}),0);
}
// row is where it stands, or hand or deck with the number of the card. back is
// where it was opened from. Only on the page of the deck can it be changed.
function openShip(row,i,back){
  const edit=page()===0&&R.open(g);
  const card=row==='hand'||row==='deck',seat=card?R.seatFor(g,i):seatAt(row,i),c=row==='flag'?null:R.card(g,seat.id),kind=c?.kind??'flagship',level=c?.level??g.flag.level,def=cards[kind],own=c??g.flag,hurt=own.hurt??0,fix=edit?R.repairPrice(g,own):0;
  const cost=c&&R.costOf(g,seat),mods=seat.modules.map(id=>R.card(g,id)),s=mine(kind,level,hurt),next=edit&&mine(kind,level+1,hurt),team=def.type==='wing'&&!card?builds.lift(g):0,hull=(row==='flag'?R.grown(g).hull:1)*hullMine(kind)*(1+team);
  const units=card?alone(i):unitsOf(0),u=card?units.find(u=>u.spec.id===i):unitAt({side:0,row,i},units),gun=u.arms.find(w=>w.kind==='gun'||w.wing),el=$('#sheet'),able=row!=='hand'||R.affordable(g,c),swaps=!card&&row!=='flag'&&spares(row).length,here=()=>openShip(row,i,back);
  // What its own guns do in this battle (muster). Without modules and a place it is what
  // the hand and the receipt of an upgrade say as well.
  if(!edit&&(!card||mods.length))s.dps=gun?Math.round(gun.dmg/gun.every*u.quick):0;
  const move=row==='hand'?'<button class="move">Place</button>':card||row==='flag'?'':`${swaps?'<button class="trade">Replace</button>':''}<button class="move">Move</button><button class="off">Take off</button>`;
  details({side:0,row,i},u,`<p>${fill(def.text,u.kind,u.level??1)}${row==='front'?' Front: takes the hits.':row==='back'?' Back: safe while the front stands.':''}</p>${c?.lent?'<p class="nogo">A reserve. It fights one battle and is not a part of your deck.</p>':''}${able?'':`<p class="nogo">Needs ${cost} command. You have ${Math.max(0,R.command(g)-R.used(g))} left, so swap it for another.</p>`}
    <p class="stats">${icon('heart')}<b>${hurt?`${Math.round((card?hullOf(kind,level,mods,hull):u.max)*(1-hurt))}<small> of ${card?hullOf(kind,level,mods,hull):u.max}</small>`:card?hullOf(kind,level,mods,hull):u.max}</b>${next?`<i>→ ${Math.round(hullOf(kind,level+1,mods,hull)*(1-hurt))}</i>`:''} ${s.mend?`${icon('wrench')}<b>${s.mend}/s</b>${next?`<i>→ ${next.mend}/s</i>`:''}`:`${icon('hit')}<b>${s.dps}/s</b>${next?`<i>→ ${next.dps}/s</i>`:''}`}${u.shield?` ${icon('shield')}<b>${u.shield}</b>`:''}${c?` <span class="takes" aria-label="Command ${cost}">${star}<b>${cost}</b>${cost<def.cost?`<s>${def.cost}</s>`:''}</span>`:''}</p>
    ${hurt?`<div class="worn"><p>${hullLeft(own)}% of its hull is left, and its guns do ${Math.round(100-100*weak(hurt))}% less.${row==='flag'?'':`${starred(`firm.${kind}`)?'':' It breaks up more often.'} ${R.restsIn(g)?`It mends ${Math.round(100*R.restsIn(g))}% in every battle it sits out.`:'It does not mend by itself.'}`}</p>${edit?`<button class="fix ${fix>g.scrap?'poor':''}">${icon('wrench')}Repair<b>${scrap}${fix}</b></button>`:''}</div>`:''}
    ${edit||move?`<div class="acts">${edit?upButton(kind,level):''}${move}</div>`:''}
    ${edit&&cards[kind].type==='ship'&&refits.some(l=>l>level&&l<=level+3)?`<p class="soon">${icon('up')}New plating and lights at level ${refits.find(l=>l>level)}</p>`:''}
    ${!card&&(u.wing||!u.side)?`<div class="end" data-of="${berthOf(u)}"></div>`:''}<div class="fitted-list"></div>`,units,undefined,back);reopen=()=>openShip(row,i,back);drawEnd();
  if(row==='hand')opener=root.querySelector(`#hand [data-id="${i}"]`);
  {const b=el.querySelector('.fix');if(b)b.onclick=e=>{if(tooSoon(e))return;if(!R.repair(g,own)){pop(purse());return refuse(b,`You need ${fix-g.scrap} more scrap. Every battle pays some.`);}wary();if(e.detail)once(e,650,true);stale=true;sound('power');save();here();};}
  const list=el.querySelector('.fitted-list');
  boosts(list,u,row==='deck'||!onBoard());
  for(const m of mods){
    const no=c?.lent?'':R.idle(g,seat,m,!card),r=make(`<div class="mod r${cards[m.kind].rarity}"><s>${icon(m.kind)}</s><div><b>${cards[m.kind].name}${levelMark(m.level)}</b><span>${ionSaid(fill(cards[m.kind].text,m.kind,m.level))}</span>${no?`<em class="nothing">No effect. ${no}.</em>`:''}</div>${onBoard()&&row!=='deck'?`<div class="does2"><button class="unfit" aria-label="Take off the ${cards[m.kind].name.toLowerCase()}">Take off</button></div>`:''}</div>`);
    press(r,()=>openModule(m,{back:here,deck:row==='deck'}));
    {const b=r.querySelector('.unfit');if(b)b.onclick=e=>{if(tooSoon(e))return;if(e.detail)once(e,650,true);closeSheet();unload(m);};}
    list.append(r);
  }
  const spare=c?.lent?0:R.free(g,seat);
  if(spare)list.append(make(`<p class="spare">${card?`Carries up to ${spare} ${spare>1?'modules':'module'} in a battle`:`${spare} free ${spare>1?'slots':'slot'} for modules`}</p>`));
  {const up=el.querySelector('.acts .up');if(up)up.onclick=e=>{if(!tooSoon(e))raise(e.currentTarget,c??g.flag,here);};}
  if(!c)return;
  if(edit){
    if(R.canPin(g)){
      const on=g.pin===c.id,b=make(`<button class="pinit ${on?'on':''}" aria-pressed="${on}">${icon('pin')}<span><b>${on?'Pinned':'Pin'}</b><small>${on?'It is in every hand':g.pin?'In every hand, instead of the one pinned now':'It will be in every hand'}</small></span></button>`);
      b.onclick=()=>{R.pin(g,c);sound('place');save();here();$('#sheet .pinit').focus({preventScroll:true});};list.append(b);
    }
    list.append(make(`<button class="wreckit">${icon('scrapping')}Retire this ${def.type}</button>`));
    el.querySelector('.wreckit').onclick=()=>askRetire(c,here);
  }
  if(row==='hand')el.querySelector('.move').onclick=()=>tapCard(onTop(c));
  if(card)return;
  if(swaps)el.querySelector('.trade').onclick=()=>askShip(row,i);
  el.querySelector('.off').onclick=()=>takeOff({row,i});
  el.querySelector('.move').onclick=()=>{closeSheet();chosen={seat:{row,i}};mark();coach();};
}
// ---- looking at a module --------------------------------------------------
// Held still, a module opens a card that says what it does and shows it doing
// it. back is where it was opened from.
let reopen=null;
function openModule(card,{foe=false,back,reference=false,deck=false}={}){
  reopen=()=>openModule(card,{foe,back,reference,deck});
  const {kind,level=1}=card,mine=!foe&&page()===0&&R.open(g)&&card.id&&g.cards.includes(card),idle=mine&&R.loose(g).includes(card);
  const c=cards[kind],el=$('#sheet'),say=text=>foe?text.replace('the enemy flagship','your flagship').replace(/\bYour\b/,'Their'):text;
  // What is saved is a plain number, and only what a player can reach has steps:
  // the enemy's strength lies between them.
  const [,lead,unit]=c.tag.match(/(\+?)\{n\}(%?)/)??[,'',''];
  let rungs='';if(!foe&&!reference&&!g.seen.hold){g.seen.hold=true;save();}
  // Some reach all they can give long before the level they have.
  let here=level;while(here>1&&done(kind,here-1))here--;
  for(let l=Math.max(1,here-2);l<=Math.max(5,here+2);l++){rungs+=`<li class="${l===here?'now':l<here?'had':''}" ${l===here?'aria-current="true"':''}><b>${lead}${amount(kind,l)}${unit}</b><small>Level ${l===here?level:l}</small></li>`;if(done(kind,l))break;}
  makeRoom();
  el.className='full module';el.style.setProperty('--light',c.rarity===3?'#ffd27a':c.rarity===2?'#b79bff':'#86c6f4');
  el.innerHTML=`<div class="view"><span style="background-image:url(${art('m-'+kind)})"></span></div><div class="over3d" aria-hidden="true"></div>
    ${crown(kind,foe?1:level,foe?'Enemy module':'Module',mine,reference)}
    <div class="panel about"><p class="does"><s class="r${c.rarity}">${icon(kind)}</s><span>${say(ionSaid(fill(c.text,kind,level),!foe))}</span></p>${foe&&!c.fact?'':`<p class="when">${c.tip}</p>`}<p class="goes">${icon(wingOnly(kind)?'craft':'fly')}${goesOn(kind)}</p>${foe?'':builds.lines(g,[kind],deck||reference||!onBoard()).join('')}
    ${foe?'':`<h3>${c.gives}</h3><ol class="rungs">${rungs}</ol>`}${mine?`<div class="acts">${upButton(kind,level)}${idle?`<button class="melt">Scrap it ${scrap}+${R.partsOf(card)}</button>`:''}</div>`:''}</div>`;
  el.querySelector('.x').onclick=()=>{closeSheet();if(back)back();else coach();};
  if(mine){
    const here=()=>openModule(card,{back}),up=el.querySelector('.acts .up'),melt=el.querySelector('.melt');
    // Gone for good, so it asks once.
    if(melt)melt.onclick=e=>{
      if(tooSoon(e))return;
      if(!melt.classList.contains('sure')){wary();melt.classList.add('sure');melt.textContent='Tap again to scrap it';return;}
      if(e.detail)once(e,650,true);const got=R.breakUp(g,card);sound('power');closeSheet();rebuilt();$('#build .menu').focus({preventScroll:true});toast(`${c.name} scrapped. +${got} scrap.`);};
    up.onclick=e=>{if(tooSoon(e))return;const p=R.price(g,card);if(g.scrap<p){pop(purse());return refuse(up,`You need ${p-g.scrap} more scrap. Every battle pays some.`);}
      wary();stale=true;R.upgrade(g,card);g.seen.upgrade=true;sound('power');save();here();pop($('#sheet h2'));};
  }
  picked=null;showPick();mark();opened();$('#yard').inert=true;
  dock('module '+kind+level,th=>th.explain(kind,level),(th,d)=>{th.onframe=caption(d,$('#sheet .over3d'));});
}
// How much of the screen the text takes, so that the scene ends there.
function tell(){const e=$('#sheet:is(.module,.reference) .about');if(e)root.style.setProperty('--told',e.offsetHeight+'px');}
// The bars, numbers and names over the ships in the scene.
function caption(d,box){
  const {marks}=d.record,tags=new Map(),names=new Map(),pops=new Map();let at=0,last=Infinity;
  for(const u of d.units){
    if(d.net)continue;
    const el=make(`<div class="tagbar ${u.side?'foe':'me'}" style="--w:${30+u.rank*9}px"><i class="field"></i><i class="hull"></i></div>`);tags.set(u,el);box.append(el);
  }
  for(const [u,text,cls] of d.labels){const el=make(`<span class="name ${cls}">${text}</span>`);names.set(u,el);box.append(el);}
  return (t,w,eye)=>{
    if(!box.isConnected)return;
    const now=t-w.firstShot;
    if(t<last){at=0;box.querySelectorAll('.dmg').forEach(x=>x.remove());for(const [u,el] of tags){el.hidden=false;bars(el,u,u.hp0,u.shieldMax);}}
    last=t;
    for(;at<marks.length&&marks[at].t<=now;at++){
      const m=marks[at],{u}=m,el=tags.get(u);if(el){bars(el,u,m.hp,m.shield);if(m.dead)el.hidden=true;}
      const text=m.decoy?'fooled':m.miss?'dodged':m.soak?`${icon('shield')}${m.soak}`:m.dmg?`−${m.dmg}`:m.mend?`+${m.mend}`:'';
      if(!text||now-m.t>.5||!project(u,eye,box))continue;
      const n=pops.get(u)??0;pops.set(u,n+1);
      const pop=make(`<span class="dmg ${m.mend||m.miss?'help':u.side?'onfoe':'onme'} ${m.soak?'soak':''} ${m.dmg>70?'big':''}">${text}</span>`);
      pop.style.left=V.x+(n%2?20:-20)+'px';pop.style.top=V.y-(names.has(u)?40:m.dmg>70?25:20)+'px';box.append(pop);setTimeout(()=>pop.remove(),950);
    }
    for(const [list,up] of [[tags,0],[names,11]])for(const [u,el] of list){
      const on=!(u.die<now)&&project(u,eye,box);el.style.opacity=on?u.ship?.veils?.some(v=>t>v.from+.5&&t<v.until)?.35:1:0;
      if(on)el.style.transform=`translate(${V.x}px,${V.y-up}px) translate(-50%,-100%)`;
    }
  };
}
// A ship that retires is gone for good, and that costs. So it asks first.
function askRetire(c,back){
  const p=R.retirePrice(g),n=c.modules.length,name=cards[c.kind].name.toLowerCase(),about=$('#sheet .about'),ok=R.canRetire(g),poor=g.scrap<p;
  about.innerHTML=`<h2>Retire the ${name}?</h2><p>${ok?`It leaves your deck for good, and the others come up more often.${n?` Its ${n>1?`${n} modules stay`:'module stays'} with you.`:''}`:`You need at least ${R.smallest(g)+1} ships in your deck to retire one. You have ${R.deck(g).length}.`}</p>
    ${ok?`<p class="gain">${scrap}<b>${p}</b> scrap <small>and more for the next one. You have ${g.scrap}.</small></p>`:''}
    <div class="acts"><button class="keep">Keep it</button>${ok?`<button class="over ${poor?'poor':''}">Retire it</button>`:''}</div>`;
  about.scrollTop=0;
  about.querySelector('.keep').onclick=back;about.querySelector('.keep').focus({preventScroll:true});
  // It comes up under the finger that asked for it.
  const over=about.querySelector('.over');if(!over)return;doze([over],650);
  over.onclick=e=>{
    if(e.detail)once(e,650,true);
    if(!R.retire(g,c))return refuse(over,`You need ${p-g.scrap} more scrap. A shipyard does it for free.`);
    marks=null;fresh.delete(c.id);sound('power');closeSheet();rebuilt();
    toast(`${cards[c.kind].name} retired. ${R.deck(g).length} ships in your deck.`);
  };
}
const purse=()=>$('#sheet .purse')??$('#build .purse')??$('#purse');
// What it gets from the others, and what it gives them.
function boosts(list,u,deck=!onBoard()){
  // The enemy has none of these.
  if(!u.side)for(const line of builds.lines(g,[u.kind,...(u.spec.modules??[]).map(m=>m.kind)],deck))list.before(make(line));
  const add=(kind,text,gain)=>list.before(make(`<p class="boost ${kind}">${icon(linkIcon[kind])}<span>${text}</span><em>${gain}</em></p>`));
  for(const kind of kinds){
    const got=u.in.filter(l=>l.kind===kind),given=u.out.filter(l=>l.kind===kind),names=(l,k)=>listed(l.map(x=>x[k]));
    if(got.length)add(kind,`${kind==='cover'?'Behind':'From'} <b>${names(got,'from')}</b>`,linkGain({kind,to:u,n:total(u,kind)}));
    // Cover is damage for one ship and mending for another.
    for(const gain of new Set(given.map(linkGain))){
      const same=given.filter(l=>linkGain(l)===gain);
      add(kind,`${kind==='cover'?'Covers':'Helps'} <b>${names(same,'to')}</b>`,gain+(same.length>1&&kind!=='medic'?' each':''));
    }
  }
}
function raise(button,c,back){
  const kind=c.kind??'flagship';
  if(done(kind,c.level))return;
  const cost=R.price(g,{kind,level:c.level});
  if(g.scrap<cost){pop(purse());return refuse(button,`You need ${cost-g.scrap} more scrap. Every battle pays some.`);}
  wary();stale=true;g.scrap-=cost;c.level++;g.seen.upgrade=true;sound('power');save();back();
  pop($('#sheet h2'));
  if(refitted(kind,c.level))toast('Refitted: new plating and lights.');
}
function inspectFoe(at){
  const e=R.enemy(g),u=unitAt(at),def=cards[u.kind],s=shipStats(u.kind,u.level);
  details(at,u,`<p>${u.row==='flag'?taskIn(e).key==='hunt'?'You win when the transports are gone.':'Destroy it to win.':def.text}</p>${u.row==='flag'&&e.boss?chief.deedList(M.realm(g).pic):''}
    <p class="stats">${icon('heart')}<b>${u.max}</b> ${s.mend?`${icon('wrench')}<b>${s.mend}/s</b>`:`${icon('hit')}<b>${s.dps}/s</b>`}${u.shield?` ${icon('shield')}<b>${u.shield}</b>`:''}</p>${weakness(u)}
    <div class="fitted-list">${(u.spec.modules??[]).map(m=>`<div class="mod r${cards[m.kind].rarity}"><s>${icon(m.kind)}</s><div><b>${cards[m.kind].name}</b><span>${ionSaid(fill(cards[m.kind].text,m.kind,m.level),false).replace('the enemy flagship','your flagship')}</span></div></div>`).join('')}</div>`);
  boosts($('#sheet .fitted-list'),u);
  $('#sheet').querySelectorAll('.mod').forEach((b,i)=>press(b,()=>openModule(u.spec.modules[i],{foe:true,back:()=>inspectFoe(at)})));
}

// The second tap of a double tap must not buy one more.
// On the page of the deck only the button that was just used waits.
let quiet=0,quietAt=null,began=0;
// It counts from when the finger came down for the first one, however long it lay
// there, and never before that one was answered.
const wary=(it=null,ms=380)=>{quiet=Math.max(performance.now()+100,began+ms);quietAt=it;};
// By when the finger came down: a slow phone hands over the second tap late, and
// it may rest there longer than the first one did.
const tooSoon=e=>(began=e.detail?pressOf(e).t:e.timeStamp)<quiet;
const refitted=(kind,level)=>cards[kind].type==='ship'&&refits.includes(level);
// ---- the codex ------------------------------------------------------------
function closeCodex(){closeSheet();coach();if($('#sheet').hidden)$('#menu').focus({preventScroll:true});}
// Keep the board inert through pointerup. Otherwise Chrome can send the
// touch's click to Attack behind the backdrop. Protect the next view too.
$('#sheet').addEventListener('click',e=>{
  if(e.target.closest('.crown .frame'))return toast('The frame tells how rare a card is: blue common, purple uncommon, gold rare.');
  const outside=e.target.matches('#sheet.codex,#sheet.records,#sheet.pack');
  if(e.detail&&e.target.matches('#sheet.swap'))once(e,650,true);
  // Two crosses after one another are meant, when they are not a double tap.
  if(e.detail&&e.target.closest('.x'))once(e,350,true);
  else if(e.detail&&(outside||e.target.closest('.keep,.cancel,.menu .chart,.menu .guide,.menu .log,.menu .helm,.menu .again,.menu .daily,.menu .own,.menu .grow,.codex .top button,.records .top button,.crown .back,.techtree .back')))once(e,650,true);
  if(outside)e.target.querySelector('.x,button.stay').click();
},true);
function openCodex(){
  const el=$('#sheet'),levels=guide.collection(g),panel=make(guide.catalogue(levels,cardPicture,campaign.records)),pages=panel.querySelector('.pages');
  // Keep the original buttons and their canvases while the theatre is in use.
  function show(entry,y){
    el.className='codex';el.replaceChildren(panel);opened();$('#yard').inert=true;
    if(entry){
      panel.classList.add('stay');pages.scrollTop=y;entry.focus({preventScroll:true});
      entry.scrollIntoView({block:'nearest'});
    }
  }
  panel.querySelector('.x').onclick=closeCodex;
  panel.querySelector('.back').onclick=()=>{closeSheet();if(front)return;openMenu();el.querySelector('.guide').focus();};
  // Tried on at once: the ships behind the page and in it take the colour.
  for(const b of panel.querySelectorAll('.lamps button'))b.onclick=e=>{
    if(e.detail)once(e,300);const f=finds.find(f=>f.key===b.dataset.hue);if(f&&!found(campaign.records,f.key))return toast(`${needs(f)} for these`);
    const y=pages.scrollTop;if(f)campaign.records.light=f.key;else delete campaign.records.light;if(g.daily){lit(g);saveOwn();}save();paint();draw();sound('power');openCodex();
    const now=$('#sheet .pages');now.parentElement.classList.add('stay');now.scrollTop=y;$(`#sheet [data-hue="${b.dataset.hue}"]`).focus({preventScroll:true});
  };
  for(const entry of panel.querySelectorAll('button[data-kind]'))entry.onclick=()=>{
    const {kind}=entry.dataset,level=levels.get(kind)??1,y=pages.scrollTop,back=()=>show(entry,y);
    if(cards[kind].type==='module')return openModule({kind,level},{back,reference:true});
    const ship=guide.specimen(g,kind,level);
    details({side:0,row:'codex'},ship.u,guide.facts(ship,weakness(ship.u)),ship.units,{fleet:ship.fleet,back});
  };
  show();
}
function openRecords(){
  const el=$('#sheet'),panel=make(recordsSheet(campaign,cards,diary));
  el.className='records';el.replaceChildren(panel);opened();$('#yard').inert=true;$('#pages').inert=true;
  panel.querySelector('.x').onclick=closeCodex;
  panel.querySelector('.back').onclick=()=>{closeSheet();if(front)return;openMenu();el.querySelector('.log').focus();};
  const more=panel.querySelector('.more-wars');
  if(more){
    const list=panel.querySelector('.recent-wars'),label=more.textContent;
    more.onclick=e=>{
      if(e.detail)once(e,450,true);
      const all=list.classList.toggle('expanded');
      more.setAttribute('aria-expanded',all);more.textContent=all?'Show fewer':label;
    };
  }
  if(formerly()||warOn())panel.querySelector('.backup').replaceWith(make(backup(!!formerly(),warOn())));
  keepsake(panel);
}
// ---- a backup of it all (backup.js) ---------------------------------------
// Why no backup is read now: a war is under way. The words say where that war is ended, from where the player is.
function warOn(){
  const k=B.held(campaign,diary);
  return k?B.holds[k==='war'?g.daily?'away':'war':diary.game.daily===D.today()?'daily':'old']:'';
}
// Both saved games as a file or as text, and the way back from one. What is read is
// put right as a saved game is when the page loads. Nothing is written before the
// player has seen what it holds beside what is here, and said yes.
// What the last restore replaced is kept (before of backup.js). restored: this page
// began with a backup that was just put in, or with the game that came back when that
// backup could not be shown. Just: the page loads again within seconds of a restore,
// so a note that says so minutes later was only never cleared (a read that failed).
const restored=(()=>{
  if(B.pending(shelf))return null;
  const x=B.kept(shelf);if(x?.failed)B.forget(shelf);else if(x?.fresh)B.shown(shelf);
  return x&&(x.failed||x.fresh&&Math.abs(Date.now()-x.at)<120000)?x:null;
})();
const formerly=()=>B.former(shelf,{mend:mended,read:D.read});
// The first screen. unpack has played on with a restored game (plays of backup.js),
// but if it can still not be shown the game that was here comes back: by itself when
// nothing has been saved since the restore (untouched: letter for letter what it
// wrote, so nothing can have been played), and otherwise when the player says so
// (rescue). Not through safely then: that would write the diary of the game that
// failed over the one that has just come back.
let adrift=false;
function shown(show){
  if(adrift)return;
  const was=here&&B.kept(shelf);
  if(!was||was.failed||!('campaign' in was))return safely(show);
  const auto=!wrote&&B.untouched(shelf);
  try{auto?show():safely(show);}
  catch(e){
    console.warn(e);adrift=true;here=false;
    if(auto&&B.undo(shelf))return location.reload();
    rescue(was);
  }
}
// A restore that was left half-way: the page closed in the middle, or the browser stopped taking anything. It is
// taken back by the page that has the game (the lock), and then the page begins again with what lies there.
// Another window that has the game may be in the middle of that very restore, and is left to finish it.
// Until it is taken back nothing of the game is shown: what lies there is half of one game and half of another,
// and played on it would be saved over the one that is put back (Codex).
function unfinished(){
  here=false;
  const mend=()=>B.settle(shelf)&&!B.pending(shelf)?location.reload():stranded();
  let asked;
  // Without locks, as in a sandboxed frame, there is nothing to share either.
  try{asked=lock({ifAvailable:true},mend);}catch{return mend();}
  asked.then(got=>{if(got===false)elsewhere();},e=>e?.name==='AbortError'?elsewhere():mend());
}
function stranded(){
  adrift=true;here=false;
  if(document.getElementById('rescue'))return;
  root.inert=true;$('#sheet').hidden=true;
  const el=make(`<div id="rescue" role="alertdialog" aria-modal="true" aria-labelledby="rescue-title" aria-describedby="rescue-say"><h1 id="rescue-title">A restore was left half-way</h1>
    <p id="rescue-say">This browser is not saving right now, so your game can not be put back yet. Nothing is lost.</p>
    <div class="ways"><button class="save-yes">Try again</button></div>
    <p class="backup-no" role="alert" hidden></p></div>`);
  const no=el.querySelector('.backup-no'),yes=el.querySelector('.save-yes');
  yes.onclick=()=>{
    if(B.settle(shelf)&&!B.pending(shelf))return location.reload();
    no.textContent='Not yet. Make room in this browser, or try again later.';no.hidden=false;
  };
  document.body.append(el);yes.focus({preventScroll:true});
}
// A restored game that can not be shown, on a later day or when the store failed in
// the middle of taking it back: Records can not be reached, so the way back is here.
// Over everything, like the word about another window: the screen that failed may be
// half drawn, with a layer of its own on top. Nothing is saved from this page any
// more (here, adrift), so what is kept stays as it is.
function rescue(was){
  adrift=true;here=false;
  if(document.getElementById('rescue'))return;
  if(live)live.done=true;
  try{stage3d?.stop();}catch{}
  root.inert=true;$('#sheet').hidden=true;
  const when=Number.isFinite(was.at)?` on ${new Date(was.at).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}`:'';
  const el=make(`<div id="rescue" role="alertdialog" aria-modal="true" aria-labelledby="rescue-title" aria-describedby="rescue-say"><h1 id="rescue-title">This game can not be shown</h1>
    <p id="rescue-say">The game that your last restore replaced${when} is still kept in this browser.</p>
    <div class="ways"><button class="save-out">Export this one</button><button class="save-yes">Bring it back</button></div>
    <p class="backup-no" role="alert" hidden></p></div>`);
  const no=el.querySelector('.backup-no'),yes=el.querySelector('.save-yes');
  el.querySelector('.save-out').onclick=()=>{try{download(B.write(B.pack(campaign,diary)));}catch{no.textContent='This one can not be exported.';no.hidden=false;}};
  yes.onclick=()=>{
    if(B.undo(shelf))return location.reload();
    no.textContent='This browser can not save here right now. Try once more.';no.hidden=false;
  };
  document.body.append(el);yes.focus({preventScroll:true});
}
function download(text){
  const name=B.fileName(),url=URL.createObjectURL(new Blob([text],{type:'application/json'})),a=document.createElement('a');
  a.href=url;a.download=name;a.hidden=true;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
  return name;
}
function keepsake(panel){
  const box=panel.querySelector('.backup'),q=k=>box.querySelector(k),no=q('.backup-no');let asking=false;
  // As it is now: what was done since the last time it was saved is in it.
  const text=()=>{save();return B.write(B.pack(campaign,diary));};
  const say=(why,plain)=>{no.textContent=why?plain?why:`${why} Your game is untouched.`:'';no.hidden=!why;if(why)no.scrollIntoView({block:'nearest'});};
  // No backup is read in the middle of a war: it says how the war is ended, and nothing opens (warOn).
  // The buttons again, as they were before anything was read.
  const again=why=>{const n=make(backup(!!formerly(),warOn()));box.replaceWith(n);keepsake(panel);n.querySelector('.save-in').focus({preventScroll:true});if(why){const no=n.querySelector('.backup-no');no.textContent=why;no.hidden=false;no.scrollIntoView({block:'nearest'});}};
  q('.save-out').onclick=e=>{
    if(tooSoon(e))return;wary();say();
    toast(`Downloading ${download(text())}`);
  };
  q('.save-copy').onclick=e=>{if(tooSoon(e))return;wary();say();copyResult(q('.save-copy'),text(),{label:'Copy save',after:q('.backup-acts'),name:'Your backup, to copy',rows:4,done:'Copied. Paste it somewhere safe.'});};
  const into=q('.backup-in'),open=q('.save-in'),area=q('.save-text'),read=q('.save-read'),file=make('<input type="file" accept=".json,application/json" hidden tabindex="-1" aria-hidden="true">');
  // The rows below come up under the finger when the page scrolls to show them.
  open.onclick=e=>{
    if(e.detail)once(e,450,true);say();
    // The words a screen reader was given follow the day as well: Records may have stood open over midnight (Codex).
    if(warOn()){const told=q('#backup-held');if(told)told.textContent=warOn();return say(warOn(),true);}
    into.hidden=!into.hidden;open.setAttribute('aria-expanded',!into.hidden);
    if(!into.hidden){q('.save-file').focus({preventScroll:true});into.scrollIntoView({block:'nearest'});}
  };
  box.append(file);
  q('.save-file').onclick=e=>{if(tooSoon(e))return;wary();say();file.value='';file.click();};
  file.onchange=async()=>{
    const f=file.files[0];if(!f)return;if(f.size>4*B.limit)return say(B.errors.large);
    let t;try{t=await f.text();}catch{return say(B.errors.text);}
    if(box.isConnected&&!asking)check(t);
  };
  area.oninput=()=>{read.disabled=!area.value.trim();};
  // A backup that is pasted whole is read at once.
  area.onpaste=()=>setTimeout(()=>{if(box.isConnected&&!asking&&area.value.trim())check(area.value);});
  read.onclick=e=>{if(tooSoon(e))return;wary();check(area.value);};
  // What the last restore replaced goes the same way as any backup: read, shown beside what is here, and asked about.
  const undo=q('.save-undo');if(undo)undo.onclick=e=>{if(tooSoon(e))return;wary();const was=formerly();if(was)check(was.text,true);else say(B.errors.game);};
  function check(t,undo=false){
    if(!undo&&warOn())return say(warOn(),true);
    let got;try{got=B.unpack(t,{mend:mended,read:D.read});}catch{got={ok:false,error:B.errors.game};}
    if(!got.ok)return say(got.error);
    asking=true;hush();const view=make(backupAsk(got,B.describe(campaign,diary),undo));box.replaceChildren(view);
    const yes=view.querySelector('.save-yes'),back=view.querySelector('.save-no');
    // It came up where the finger was: the one that can not be undone waits.
    doze([yes],650);back.focus({preventScroll:true});view.scrollIntoView({block:'nearest'});view.querySelector('.backup-acts').scrollIntoView({block:'nearest'});
    // The no as well: it lies where "Read the pasted text" was, and a second tap there is not an answer.
    const born=performance.now();
    back.onclick=e=>{if(e.detail&&e.timeStamp-born<450)return;if(e.detail)once(e,450,true);again();};
    yes.onclick=e=>{
      if(tooSoon(e))return;wary();
      // Asked once more where it is written: nothing between the question and the answer begins a war today (Codex).
      if(!undo&&warOn())return again(warOn());
      let r;try{r=B.restore(shelf,got);}catch{r={ok:false,error:B.errors.store};}
      // Half of it may lie there (torn). The game as it is here is written over it, now or the next time anything is saved.
      // What could not be taken back at once is, before this page saves anything again (settled).
      if(!r.ok){unsettled=!B.settle(shelf)||B.pending(shelf);saveOwn();saveDaily();return again(r.error);}
      // The page begins again with what was restored, and writes nothing on its way out.
      adrift=true;here=false;location.reload();
    };
  }
  box.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&asking){e.preventDefault();e.stopPropagation();return again();}
    // The arrows and the keys of the page belong to the text while it is written.
    if(e.target.matches('textarea')){if(e.key!=='Tab'&&e.key!=='Escape')e.stopPropagation();return;}
    const d={ArrowLeft:-1,ArrowRight:1}[e.key],row=d&&e.target.closest('.backup-acts');
    if(row){const l=[...row.querySelectorAll('button:not([disabled])')];e.preventDefault();l[(l.indexOf(e.target)+d+l.length)%l.length].focus();}
  });
}

// ---- the menu, the app and a new beginning --------------------------------
let installer=null;
const standalone=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installer=e;drawInstall();});
addEventListener('appinstalled',()=>{installer=null;drawInstall();navigator.storage?.persist?.().catch(()=>{});});
// Beside the scrap until it has been seen once, then in the menu.
function drawInstall(){$('#install').hidden=!installer||!!g.seen.install||standalone();}
async function install(){
  g.seen.install=true;save();drawInstall();closeSheet();
  const o=installer;installer=null;
  try{await o?.prompt();}catch{}
}
function openMenu(){
  g.seen.install=true;save();drawInstall();
  const el=$('#sheet'),apple=/iPhone|iPad/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
  const how=installer?'Its own icon, full screen, also without a connection':apple?'Tap Share, then Add to Home Screen. The app begins a fleet of its own.':'Open the browser menu and choose Install or Add to Home screen';
  const m=M.realm(g),{fights=0,wins=0}=campaign.records;
  el.className='';el.innerHTML=`<div class="panel menu"><button class="x round" aria-label="Close">${icon('close')}</button><h2>${front?'Settings':whereNow()}</h2>
    ${front?'':`${chief.war(g,m.i)}
    ${rankLine(g.xp,g.xp,true)}
    ${R.open(g)?'':`<button class="line chart">${icon('fly')}<span><b>Map</b></span><em>${M.mine(m).length} of ${m.cells.length} systems</em></button>`}
    <button class="line guide">${icon('book')}<span><b>Codex</b></span><em>${foundOf(campaign.records).join(' of ')} found</em></button>
    <button class="line combine">${icon('link')}<span><b>Synergies</b></span><em>${g.doctrines.length?`${g.doctrines.length} doctrine${g.doctrines.length>1?'s':''}`:'What goes together'}</em></button>
    <button class="line grow">${icon('branch')}<span><b>Tech tree</b></span><em>${T.affords(campaign.records)?`<i class="able">${tree.core}${T.cores(campaign.records)}</i>`:`${T.taken(campaign.records)} of ${T.whole}`}</em></button>
    <button class="line helm">${icon('boss')}<span><b>Admiral ${admirals[admiralOf(g)].name}</b></span><em>${g.daily?'What is different':helm.levelName(dangerOf(g))}</em></button>
    ${helm.dailyLine(diary)}
    <button class="line log">${icon('trophy')}<span><b>Records</b></span><em>${fights?`${wins} of ${fights} won`:'Rank &amp; stats'}</em></button>`}
    <button class="line quiet" aria-pressed="${g.sound}">${icon(g.sound?'sound':'mute')}<span><b>Sound effects</b></span><em>${g.sound?'On':'Off'}</em></button>
    <button class="line tune" aria-pressed="${g.music}">${icon('note')}<span><b>Music</b></span><em>${g.music?'On':'Off'}</em></button>
    ${standalone()?'':`<${installer?'button':'div'} class="line get">${icon('install')}<span><b>Install the game</b><small>${how}</small></span></${installer?'button':'div'}>`}
    ${front?'':g.daily?`<button class="line own">${icon('home')}<span><b>Your own war</b><small>The daily run waits here</small></span></button>`:`<button class="line again">${icon('loader')}<span><b>New game</b></span></button>`}
    ${front?'':`<button class="line to-title">${icon('star')}<span><b>Title screen</b></span></button>`}
    ${!g.daily&&(T.taken(g.records)||T.cores(g.records))?`<button class="line wipe">${icon('undo')}<span><b>Reset tech tree</b><small>Back to no stars and no cores</small></span></button>`:''}
    <a class="line old" href="./v1/">${icon('undo')}<span><b>First version</b><small>Fleets instead of a deck. It has its own saved game</small></span></a>
    <button class="line erase">${icon('hit')}<span><b>Reset all</b><small>Delete everything and start over</small></span></button></div>`;
  el.querySelector('.quiet').onclick=()=>{toggleSound();openMenu();el.querySelector('.quiet').focus();};
  el.querySelector('.tune').onclick=()=>{g.music=!g.music;save();drawTop();tune();openMenu();el.querySelector('.tune').focus();};
  const from=()=>front?.from??$('#build:not([hidden]) .menu')??$('#menu'),map=el.querySelector('.chart');if(map)map.onclick=()=>{closeSheet();openMap();};
  if(installer)el.querySelector('.get').onclick=install;
  // The title has the rest as buttons of its own.
  if(!front){
  el.querySelector('.guide').onclick=openCodex;
  el.querySelector('.log').onclick=openRecords;
  el.querySelector('.helm').onclick=()=>openOrders(from(),openMenu);
  el.querySelector('.combine').onclick=()=>openCombos(from(),openMenu);
  el.querySelector('.to-title').onclick=e=>{if(e.detail)once(e,650,true);closeSheet();toTitle();};
  const again=el.querySelector('.again');if(again)again.onclick=e=>{if(e.detail)once(e,650,true);askAgain(from());};else el.querySelector('.own').onclick=()=>switchTo(campaign);
  el.querySelector('.daily').onclick=()=>openDaily(from());
  el.querySelector('.grow').onclick=()=>openTree(from(),{back:openMenu});
  }
  el.querySelector('.erase').onclick=e=>{if(tooSoon(e))return;if(e.detail)once(e,650,true);askErase(from());};
  // Gone for good, so it asks once. What the deck has stays in it.
  const wipe=el.querySelector('.wipe');if(wipe)wipe.onclick=e=>{
    if(tooSoon(e)||midway(wipe))return;
    if(!wipe.classList.contains('sure')){wary(null,650);wipe.classList.add('sure');wipe.querySelector('b').textContent='Tap again to reset it';wipe.querySelector('small').textContent=`${T.taken(g.records)} stars and ${T.cores(g.records)} cores are gone for good`;return;}
    if(e.detail)once(e,650,true);T.wipe(g.records);delete g.run.cores;stale=true;save();sound('power');if(!busy&&$('#hud').hidden&&$('#result').hidden)change();openMenu();toast('The tech tree is empty again.');};
  el.querySelector('.x').onclick=()=>{closeSheet();coach();if(el.hidden)from().focus({preventScroll:true});};opened();opener=from();
}
// Everything that is kept, gone: the page says what that is, and asks once more. Nothing is
// deleted before the second yes, and every other way out leads back to where it was asked.
function askErase(from,back=openMenu){
  const el=$('#sheet'),step=(html,yes)=>{
    el.className='';el.innerHTML=html;opened();opener=from;
    const over=el.querySelector('.over'),keep=el.querySelector('.keep');
    // It comes up where the finger was.
    doze([over],650);keep.focus({preventScroll:true});
    keep.onclick=el.querySelector('.x').onclick=e=>{if(e.detail)once(e,650,true);back();};
    over.onclick=e=>{if(tooSoon(e))return;if(e.detail)once(e,650,true);yes();};
  };
  step(eraseAsk(B.describe(campaign,diary),!!formerly()),()=>step(eraseSure(),()=>{
    // Without a shelf nothing was kept, and the page only has to begin again. It writes nothing on its way out.
    if(shelf&&!B.erase(shelf)){save();saveOwn();saveDaily();const no=el.querySelector('.erase-no');no.textContent='This browser would not delete it. Your game is still here.';no.hidden=false;return;}
    // Whoever deletes everything here has no old fleet to be told of: the news of the first version is not for them.
    const next=R.fresh();next.seen.old=true;try{localStorage.setItem(key,JSON.stringify(next));}catch{}
    adrift=true;here=false;location.reload();
  }));
}
// A battle that waits for the player (the title, or behind a daily run) is fought with the stars it began with.
const midway=b=>{if(!campaign.fight)return false;refuse(b,'Your battle is not over. Finish it first.');return true;};
// The tech tree, or the page of one way to play in it. back is what was open before.
// star: the star of the chart to begin at.
function openTree(from,{style,back,star,see}={}){
  // The tree is the player's own, also when a daily run is what is played now.
  const el=$('#sheet'),{records:rec}=campaign,keep=()=>{if(g.daily)saveOwn();save();for(const b of root.querySelectorAll('.harvest'))b.replaceWith(make(tree.harvest(g)));};closeSheet();unpick();if(chosen){chosen=null;change();}
  // What is forged works at once, so the board and its odds are counted again.
  let map=null,dirty=false;
  // The board is drawn again at once when it is what lies under. A sheet of prices (Refit, the workshop) reads them when it comes back.
  const away=()=>{map?.stop();if(dirty){stale=true;if(!busy&&$('#hud').hidden&&$('#result').hidden)change();}if(back){closeSheet();return back();}uncover(from?.isConnected?from:$('#result:not([hidden]) .harvest')??$('#build:not([hidden]) .menu')??$('#menu'));};
  // One of two is changed between two wars: before the first battle, or when it is over.
  const swap=()=>!campaign.battle||!!campaign.over;
  const top=()=>{el.querySelector('.taken').textContent=`${T.taken(rec)} of ${T.whole}`;const c=el.querySelector('.cores');c.querySelector('b').textContent=T.cores(rec);c.setAttribute('aria-label',`${T.cores(rec)} cores`);pop(c);};
  function sky(at,see){
    // However the chart came, by a name on a page or by closing one, its card lies where the finger was. A button
    // of the card takes a press that began after `ready`, wherever on it: `wary` counts from when the finger came
    // down and `once` only near that point, and between them a part of Forge answered before the rest (Codex).
    // The clock starts when the button is there (`chosen`, after the card is written): forging, saving and
    // drawing take their time first. And the press that brought the chart is still guarded near its point
    // (`once`): the whole button waits for the later of the two. That time is kept here, as the next press
    // 32 px aside ends the guard near the point before the button is asked.
    let ready=Math.max(performance.now()+550,tapped.until),need=550;const fresh=e=>e.detail&&pressOf(e).t<ready,rest=ms=>{need=ms;ready=Math.max(ready,performance.now()+ms);};
    map?.stop();el.className='pack techtree starchart';el.innerHTML=tree.overview(g,rec);
    el.querySelector('.x').onclick=away;
    // To the page of a way to play, and back to the chart as it is by then, at the part of it that was read: nothing that was drawn before is put back.
    for(const host of [el.querySelector('.skyroom'),el.querySelector('.s-below')])host.addEventListener('click',e=>{
      const b=e.target.closest('.to-style');if(!b)return;e.stopPropagation();if(tooSoon(e))return;if(e.detail)once(e,650,true);
      const id=map.picked,seat=map.seat,was=back;back=()=>{back=was;openTree(from,{star:id,see:seat,back:was});};hush();show(b.dataset.style);el.querySelector('.x').focus({preventScroll:true});});
    // A press on a star's name in the card brings another card, and its button lies where the finger was.
    map=starmap.mount(el,el.querySelector('.s-below'),{rec,at,see,opts:()=>({swap:swap(),daily:!!g.daily}),went:e=>{if(e.detail){tooSoon(e);wary(null,450);once(e,450,true);rest(550);}},chosen(id,card){
      const forge=card.querySelector('.forge'),light=card.querySelector('.light');
      // A star pressed in the chart brings its card below the chart, away from the finger: nothing to wait for.
      ready=Math.max(ready,performance.now()+need,need?tapped.until:0);need=0;
      if(forge)forge.onclick=e=>{
        if(tooSoon(e)||fresh(e)||midway(forge))return;const s=T.star(id),short=s.price-T.cores(rec);
        if(short>0){pop(el.querySelector('.cores'));return refuse(forge,`You need ${short} more cores. Every battle you win ${g.daily?'in your own war ':''}gives some.`);}
        wary(null,550);if(e.detail){once(e,550,true);rest(650);}if(!T.forge(rec,id))return;dirty=true;keep();sound('power');top();map.redraw(!e.detail);
        toast(`${s.name}: ${T.stateOf(rec,id)==='dark'?'forged. You use the other one for now':'yours from now on'}.`);};
      if(light)light.onclick=e=>{if(tooSoon(e)||fresh(e)||!swap()||midway(light))return;wary(null,550);if(e.detail){once(e,550,true);rest(650);}T.light(rec,id);dirty=true;keep();sound('place');map.redraw(!e.detail);toast(`${T.star(id).name} is in use.`);};
    }});
  }
  const show=(k,y=0)=>{
    if(!k)return sky(star,see);
    map?.stop();map=null;el.className='pack techtree style';el.innerHTML=tree.page(g,rec,k);const pages=el.querySelector('.pages');pages.scrollTop=y;
    el.querySelector('.x').onclick=away;
    for(const b of el.querySelectorAll('[data-star]'))b.onclick=e=>{if(tooSoon(e))return;wary();if(e.detail)once(e,650,true);hush();style=null;const was=back;back=()=>{back=was;openTree(from,{style:k,back:was});};sky(b.dataset.star);el.querySelector('.x').focus({preventScroll:true});};
  };
  show(style);cover(from);
}
// From any text about a way to play to its page, and back to the text again.
root.addEventListener('click',e=>{
  const b=e.target.closest('.to-style,.harvest,.boost[data-style]');if(!b||tooSoon(e))return;
  if(e.detail)once(e,650,true);const el=$('#sheet'),{style}=b.dataset;
  if(!b.closest('#sheet'))return openTree(b,{style});
  // What lay there is put back as it was, with all its buttons.
  const cls=el.className,was=[...el.childNodes],y=el.querySelector('.pages,.about')?.scrollTop,from=opener,again=el.matches('.combos')&&regroup;
  const open=docked?reopen:again,shut=open&&(()=>{open();const p=el.querySelector('.pages,.about');if(p)p.scrollTop=y;el.querySelector(`[data-style="${style}"]`)?.focus({preventScroll:true});});
  openTree(from,{style,back:shut||(()=>{el.className=cls;el.replaceChildren(...was);el.querySelector('.gone3d')?.classList.remove('gone3d');cover(from);opener=from;el.firstElementChild?.classList.add('stay');const p=el.querySelector('.pages');if(p)p.scrollTop=y;b.focus({preventScroll:true});})});
});
// Who leads the next fleet, and at which danger. A fleet that still flies is lost
// with it, and that is said here.
function askAgain(from,was){
  const since=performance.now();
  // It is the player's own war that is given up, also when a daily run is what is played now (the title).
  const el=$('#sheet'),war=campaign,pick=was??{admiral:admiralOf(war),danger:dangerOf(war),blueprint:T.blueprints(war.records).find(k=>k===war.blueprint)},losing=!war.over;
  closeSheet();el.className='pack setup';
  const draw=(focus,y=0)=>{
    el.innerHTML=helm.choose(war.records,pick,losing,diary,!!g.daily);
    el.querySelector('.daily').onclick=e=>{if(e.detail)once(e,650,true);openDaily(from);};
    el.querySelector('.pages').scrollTop=y;
    const set=(key,v)=>()=>{const at=el.querySelector('.pages').scrollTop;pick[key]=v;sound('place');draw(document.activeElement?.matches(':focus-visible')?`[data-${key==='admiral'?'who':'level'}="${v}"]`:null,at);};
    for(const b of el.querySelectorAll('[data-who]'))b.onclick=set('admiral',b.dataset.who);
    for(const b of el.querySelectorAll('[data-plan]'))b.onclick=()=>{const at=el.querySelector('.pages').scrollTop;pick.blueprint=b.dataset.plan||undefined;sound('place');draw(document.activeElement?.matches(':focus-visible')?`[data-plan="${b.dataset.plan}"]`:null,at);};
    el.querySelector('.to-tree').onclick=e=>{if(e.detail)once(e,650,true);const y=el.querySelector('.pages').scrollTop;openTree(from,{back(){askAgain(from,pick);el.querySelector('.pages').scrollTop=y;}});};
    for(const b of el.querySelectorAll('[data-level]'))b.onclick=set('danger',+b.dataset.level);
    const back=()=>{closeSheet();if(losing||front)coach();else $('#yard').inert=true;from?.isConnected&&from.focus({preventScroll:true});};
    el.querySelector('.x').onclick=el.querySelector('.keep').onclick=back;
    el.querySelector('.over').onclick=e=>{if(e.detail)once(e,650,true);begin(pick);};
    // The page comes up under the finger that asked for it.
    const over=el.querySelector('.over'),left=650-(performance.now()-since);if(!over.disabled&&left>0)doze([over],left);
    if(focus)el.querySelector(focus)?.focus({preventScroll:true});
  };
  draw();cover(from);
}
// ---- the daily run --------------------------------------------------------
// Both games are kept. The one that is left waits as it was.
// quiet: another war is begun in its place at once.
function switchTo(to,quiet=false){
  // A run that was given up is not kept.
  if(!g.daily||g===diary.game)save();goIn();const from=g;
  // Its pages are closed before the other one is there, which has not left any.
  clearPage(0);clearPage(1);at=2;busy=false;rolling=false;rolled=reason='';lieAt.clear();swapped.clear();g=to;
  for(const k of ['sound','music','view'])if(from[k]===undefined)delete g[k];else g[k]=from[k];
  if(g.daily)lit(g);
  begun++;asWas=null;eyed=null;marks=chosen=null;recent.clear();fresh=new Set(g.news);
  // It is this one now, also if the page is closed at once.
  if(g.daily)diary.game=g;diary.on=!!g.daily;unkept=false;saveDaily();
  safely(()=>{closeSheet();home();if(!g.over)tune();if(!quiet)welcome();});
}
// The run that is given up counts as far as it came.
function startDaily(day){
  const run=diary.game;if(run&&!run.over&&run.battle)D.score(diary,run,cards);
  // Played again: today's run had ended, or there was none and the war on screen
  // had. A run of today that still flies is given up, which is not that.
  if(run?.daily===day?run.over:g.over)playedAgain();
  // One that is begun again before the first battle was won is still the same try.
  const again=run?.daily===day&&!run.over&&!run.battle,tries=Math.max(1,(diary.days[day]?.tries??0)+(again?0:1));(diary.days[day]??={}).tries=tries;
  const n=R.fresh({daily:day});n.try=tries;n.seen={...campaign.seen,install:true};for(const k of [...R.firsts,'events'])delete n.seen[k];
  if(run?.records.history)n.records.history=run.records.history;
  diary.game=n;switchTo(n);save();
}
function openDaily(from){
  const since=performance.now(),el=$('#sheet'),done=!!g.over;let sure=false;
  closeSheet();el.className='pack setup daily-sheet';
  const show=()=>{
    const day=D.today(),run=diary.game;el.innerHTML=helm.daily(diary,{here:!!g.daily,sure},day);
    const on=(q,f)=>{const b=el.querySelector(q);if(b)b.onclick=e=>{if(e.detail)once(e,650,true);f(b);};};
    const back=()=>{closeSheet();if(done)$('#yard').inert=true;else coach();from?.isConnected&&from.focus({preventScroll:true});};
    on('.x',back);on('.keep',()=>sure?(sure=false,show(),(el.querySelector('.restart')??el.querySelector('.x')).focus({preventScroll:true})):back());on('.own',()=>switchTo(campaign));
    on('.resume',()=>g===run?front?play():back():switchTo(run));// Past midnight it is another war than the one on the page.
    const over=()=>{if(day===D.today())return false;sure=false;show();toast('A new day has begun. This is its war.');el.querySelector('.x').focus({preventScroll:true});return true;};
    on('.start',()=>{if(!over())startDaily(day);});on('.restart',()=>{if(over())return;sure=true;show();el.querySelector('.keep').focus({preventScroll:true});});
    const copy=el.querySelector('.copy');if(copy)copy.onclick=()=>copyResult(copy,D.share(day,diary.days[day].best,cards));
    // The page comes up under the finger that asked for it.
    const next=el.querySelector('.acts .next'),left=650-(performance.now()-since);if(left>0)doze([next],left);
  };
  show();cover(from);
}
// Where a page may not write to the clipboard the words are shown, and marked.
// The same for a backup (keepsake), with its own words.
async function copyResult(b,text,{label='Copy result',after:at=b.closest('.daily-end,.besttoday'),name='Your result, to copy',rows=7,done='Copied. Paste it wherever you like.'}={}){
  let ok=true;try{await navigator.clipboard.writeText(text);}catch{ok=false;}
  if(!b.isConnected)return;
  if(ok){const s=b.querySelector('span');s.textContent='Copied';b.classList.add('done');pop(b);toast(done);setTimeout(()=>{s.textContent=label;b.classList.remove('done');},2200);return;}
  let t=at.nextElementSibling;
  if(!t?.matches('.by-hand')){t=make(`<textarea class="by-hand" readonly rows="${rows}" aria-label="${name}"></textarea>`);at.after(t);}
  t.value=text;t.focus();t.select();t.setSelectionRange(0,text.length);t.scrollIntoView({block:'nearest'});
  let old=false;try{old=document.execCommand('copy');}catch{}
  toast(old?done:'Copy the marked text.');
}
const dailyEnd=el=>{const b=el.querySelector('.daily-end .copy');if(b)b.onclick=()=>copyResult(b,D.share(g.daily,D.resultOf(g,cards),cards));};
// What was chosen, while the game goes on.
function openOrders(from,back){
  const el=$('#sheet');closeSheet();el.className='pack orders';el.innerHTML=helm.orders(g);
  el.querySelector('.x').onclick=()=>{if(!back)return uncover(from?.isConnected?from:$('#menu'));closeSheet();back();};
  cover(from);
}

// Who waits at the end of the act.
function openChief(from){
  const el=$('#sheet'),m=M.realm(g);closeSheet();el.className='pack orders chieftain';el.innerHTML=chief.dossier(g,m.i,M.toGo(m),!!m.aim?.last,M.escape(g),atlas.going(m),M.guardOf(g,M.boss(m)));
  el.querySelector('.x').onclick=()=>uncover(from?.isConnected?from:$('#menu'));
  cover(from);
}

// All about where a battle is fought and what it is about, with what to bring for it.
// f is who waits on the map, and nothing for the battle on the board.
// A ship that is nobody's card is an event. What it is, why it is here and what is won or
// lost with it is told once, before the first battle with one: on the board, or when
// Attack is pressed on the map (go). After that the page lies behind the task's name.
// It has been told when the player closes it, wherever it was opened, and not when
// another page took its place before it could be read.
const unmet=()=>{const t=g.battle&&!M.undecided(g)?taskIn(R.enemy(g)):null;return t?.facts&&!g.seen[t.key]&&!campaign.seen[t.key]?t:null;};
function meet(go){
  const t=unmet();if(!t||page()!==2||busy||front)return false;
  // It waits for what is in the hand, for a redraw and for what lies open to be done.
  if(go===undefined&&(!$('#sheet').hidden||!$('#result').hidden||$('#yard').hidden||rolling||chosen||picked||grip.id!==null))return false;
  unpick();if(chosen){chosen=null;change();}openBrief(null,$('#go'),null,{go});return true;
}
const told=k=>{if(!g.seen[k]||!campaign.seen[k]){g.seen[k]=campaign.seen[k]=1;if(g.daily)saveOwn();save();}};
// The ship itself, why it is here, and one thing at a time about it.
function stranger(ship,rest,enemy,load){
  const mine=ship.key==='escort',fact=([sign,head,text])=>`<li>${icon(sign)}<span><b>${head}</b><small>${text}</small></span></li>`;
  return `<div class="laden ${mine?'':'foe'}">${vessel('freighter',{side:mine?0:1,family:mine?0:enemy.family,light:mine?R.me.light:enemy.light,load:load??guestsOf(enemy,mine?0:1)[0].load,view:'card'})}<p>${ship.why(ship)}</p></div>
    <ul class="deeds">${ship.facts(ship).map(fact).join('')}${rest.map(x=>fact([x.icon,x.name,`${x.say(x)}. ${x.tip}.`])).join('')}</ul>`;
}
// load: which of two transports was asked about. Otherwise it is the one that comes first.
function openBrief(f,from,back,first,load){
  const el=$('#sheet'),e=f?null:R.enemy(g),of=f??M.target(g),l=(f?[taskOf(f),groundOf(f)]:[taskIn(e),groundIn(e)]).filter(x=>x.key),{bring,leave}=answers(of,g.records),sign=k=>`<i>${chief.sign(k)}<b>${cards[k].name}</b></i>`;
  if(!l.length)return;closeSheet();const ship=l.find(x=>x.facts),enemy=e??R.met(of);el.className=`pack orders briefing ${ship?'ferry':''}`;el.style.setProperty('--foe',enemy.light);
  el.innerHTML=`<div class="panel" role="dialog" aria-modal="true" aria-labelledby="brief-title"><div class="top"><h2 id="brief-title">${ship?goalOf(ship):l.length>1?'This battle':l[0].name}</h2><button class="x round" aria-label="Close">${icon('close')}</button></div>
    <div class="pages" tabindex="0">${ship?stranger(ship,l.filter(x=>x!==ship),enemy,load):`<ul class="deeds">${l.map(x=>`<li class="${x.won?'task':'land'}">${icon(x.icon)}<span><b>${l.length>1?x.name:x.won??'For both fleets'}</b><small>${x.say(x)}.</small><small class="answer">${x.tip}.</small></span></li>`).join('')}</ul>
    ${spared(of)?`<p class="spare">${icon('heart')}<span>If you fail but your flagship lives, you lose the battle and not the game.</span></p>`:''}`}
    ${bring.length&&!first?`<p class="weakto"><span>Bring</span>${bring.map(sign).join('')}</p>`:''}${leave.length&&!first?`<p class="weakto less"><span>Worth less here</span>${leave.map(sign).join('')}</p>`:''}</div>${first?.go?'<div class="both"><button class="mine">My hand</button><button class="next">Attack</button></div>':first?'<button class="next">Got it</button>':''}</div>`;
  const read=e=>{if(ship)told(ship.key);if(e?.detail)once(e,650,true);};
  const x=el.querySelector('.x');x.onclick=()=>{read();back?back():uncover(from?.isConnected?from:$('#go'));};cover(from);
  const on=el.querySelectorAll('.next,.mine');if(on.length){doze(on,650);for(const b of on)b.onclick=e=>{read(e);uncover($('#go'));if(first.go&&b.matches('.next'))first.go();
    // Attack lies where this was, and is as wide. It is seen to sleep as long as once() holds.
    else if(e.detail)doze([$('#go')],650);};}
}
// ---- one hint at a time ---------------------------------------------------
function advice(){
  if(!$('#sheet').hidden||busy||$('#yard').hidden)return null;
  if(chosen){
    const s=chosen.card?.modules&&R.affordable(g,chosen.card)&&bestSeat(chosen);
    return {at:s?own.querySelector(`[data-seat=${s.row}][data-i="${s.i}"]`):[...own.querySelectorAll('.can')].find(b=>!b.querySelector('.offer .over')),text:chosen.mod?'Tap a ship':'Tap a place',up:true};
  }
  const ship=nextShip();
  // The line above the hand says what to do about it.
  if(R.over(g))return null;
  if(before_.length&&!g.seen.again&&!needed())return {at:$('#again'),text:''};
  // The first module card glows until one has been put on a ship. A bubble there would
  // cover the line that says what they are.
  if(!ship&&!g.seen.kit){const m=(g.kit??[]).map(id=>R.card(g,id)).find(c=>c&&!R.holder(g,c.id)&&afford(c));if(m)return {at:$(`#kit [data-kit="${m.id}"]`),text:''};}
  if(g.battle>3&&!needed())return null;
  const list=stacks().map(s=>s.find(c=>fresh.has(c.id))??s[0]);
  const by=c=>root.querySelector(`#hand [data-id="${c.id}"]`);
  // Above the hand lie the module cards, and a bubble would hide them. The ship glows.
  if(ship)return {at:by(ship),text:!g.battle&&needed()?'Tap your first ship':g.kit?.length?'':'Tap a ship'};
  return {at:$('#go'),text:g.battle?'':'Ready. Attack!'};
}
// The free place that gives a new ship the most boosts.
function bestSeat(what){
  const kind=what.card.kind,first=R.firstSeat(g,kind);let best=first,most=0;
  if(first&&g.front.some(Boolean))for(const row of ['back','front'])g[row].forEach((s,i)=>{
    if(s||!takes(what,row,i))return;
    const u=suppose(what,row,i),n=linksOf(u).length-before.size;
    if(n>most){most=n;best={row,i};}
  });
  return best;
}
let calm=0,later;
function coach(){
  if(front)return;
  // The board is the player's now: what the battle on it is about comes before any hint.
  if(meet())return;
  const a=rolling?null:advice(),el=$('#coach');
  // One thing is said at a time. The toast calls back when it is done.
  if($('#toast').classList.contains('on')){el.hidden=true;return;}
  for(const x of root.querySelectorAll('.hint:not(.raise)'))x.classList.remove('hint');
  // While you look at another ship there is nothing else to tap.
  if(!a?.at||picked&&!a.at.classList.contains('looked')){el.hidden=true;return;}
  a.at.classList.add('hint');
  // The places say it themselves, and the last change gets to be read first.
  const quiet=!a.text||!!chosen||!!reason&&performance.now()<calm;
  el.hidden=quiet;if(quiet)return;
  const inHand=a.at.closest('#hand');
  if(inHand)inHand.scrollTo({left:Math.max(0,a.at.offsetLeft-inHand.clientWidth/2+a.at.offsetWidth/2)});
  const r=a.at.getBoundingClientRect(),w=root.clientWidth;
  el.textContent=a.text;
  const half=el.offsetWidth/2+8,mid=r.left+r.width/2;
  const x=Math.max(half,Math.min(w-half,mid));
  // Under what lies at the top of the screen, else above.
  const under=r.top<60;el.classList.toggle('under',under);
  el.style.left=x+'px';el.style.top=(under?r.bottom+10:r.top-8)+'px';
  el.style.setProperty('--nib',Math.max(-half+20,Math.min(half-20,r.left+r.width/2-x))+'px');
}

// ---- the battle -----------------------------------------------------------
let stage3d,loading,ships3d;
function theatre(){
  return loading??=import('./theatre.js').then(m=>stage3d=m.theatre($('#space'),{stick:$('#stick'),up:$('#up'),down:$('#down')})).catch(e=>{loading=null;throw e;});
}
const starfield=(()=>{
  const c=$('#jump canvas');let on=false;
  const stars=Array.from({length:130},()=>[Math.random()*6.283,.05+Math.random(),.4+Math.random()]);
  function frame(now){
    if(!on)return;requestAnimationFrame(frame);
    const w=c.width=c.clientWidth,h=c.height=c.clientHeight,x=c.getContext('2d'),R=Math.hypot(w,h)/2;
    x.lineCap='round';
    for(const s of stars){
      s[1]+=.004+s[1]*.045*s[2];if(s[1]>1.1)s[1]=.03+Math.random()*.1;
      const a=s[1]*R,b=a*(1+.16*s[2])+2;
      x.strokeStyle=`rgba(${150+60*s[2]|0},${205+20*s[2]|0},255,${Math.min(1,s[1]*2.2)})`;x.lineWidth=.6+s[1]*1.8;
      x.beginPath();x.moveTo(w/2+Math.cos(s[0])*a,h/2+Math.sin(s[0])*a);x.lineTo(w/2+Math.cos(s[0])*b,h/2+Math.sin(s[0])*b);x.stroke();
    }
  }
  return {run(v){if(v&&!on){on=true;requestAnimationFrame(frame);}on=v;}};
})();
// A battle that has begun is fought, also when the page is closed in the middle
// of it: the same shots again, from where it was.
function keepFight(){if(g.fight&&live&&!live.done&&!live.replay){g.fight.t=stage3d.t;g.fight.from=live.w.firstShot;if(live.out===undefined)delete g.fight.out;else g.fight.out=live.out;}}
addEventListener('pagehide',()=>{if(here&&g.fight){keepFight();save();}});
let begun=0; // another game was put in its place while this battle was loading
async function attack(tap,had){
  if(busy||grip.id!==null)return;
  unpick();
  // The second tap on the button of the map lands here.
  if(tap&&performance.now()<ashore)return;
  // What it is about comes first. When the fleet can not go yet it leads to the board.
  if(!had&&meet(needed()||excess()?null:()=>attack()))return;
  if(needed()){closeSheet();needShip($('#go'));return;}
  if(M.undecided(g)){turn(1);return;}
  if(excess()&&!had?.old){closeSheet();chosen=null;mark();pop($('#command'));refuse($('#go'),tooMany());return;}
  const run=++begun;busy=true;closeSheet();chosen=null;fresh.clear();recent.clear();sound('attack');$('#coach').hidden=true;
  const e=R.enemy(g),mine=R.fleet(g);
  fought=asked();
  asWas=structuredClone(g);
  let record=fight(mine,had?.ease?eased(e):e,{log:true,seed:had?.seed??seed(0),brittle:!had||!!had.rule});record.at={...M.target(g)};
  // The very first battle teaches the loop. It is always won.
  if(had?.ease)record.ease=true;if(!g.battle)record=surely(mine,e,record,seed);
  record.from=had?.from;if(!had)R.noted(g);g.known??=R.command(g);g.fight={...had,seed:record.seed,...(record.ease?{ease:true}:{}),...(record.brittle?{rule:rules}:{})};save();
  const j=$('#jump');j.querySelector('small').textContent=label(e);j.querySelector('b').textContent=e.name;
  j.querySelector('.face').innerHTML=e.boss?vessel('flagship',{side:1,family:e.family,light:e.light}):'';j.classList.toggle('boss',!!e.boss);j.style.setProperty('--light',e.light);
  music.heat(0);tune(e.boss?'boss':'battle');if(g.music)['win','lose'].forEach(music.ready);
  const bar=j.querySelector('.load i');bar.style.transform='scaleX(.04)';
  j.hidden=false;starfield.run(true);$('#yard').classList.add('leaving');
  const t0=performance.now();
  try{
    if(g.sound&&stage3d&&stage3d.audio.status()==='off')stage3d.audio.toggle().catch(()=>{});
    const th=await theatre();
    if(!here||run!==begun)return;
    await hear(th);
    $('#space').hidden=false;
    await wait(60);
    const w=await th.load(record,x=>{bar.style.transform=`scaleX(${.1+.9*x})`;});
    await wait(Math.max(0,900-(performance.now()-t0)));
    if(run!==begun)return;
    $('#yard').hidden=true;$('#yard').classList.remove('leaving');
    show(w,record,e);
    starfield.run(false);j.classList.add('out');setTimeout(()=>{j.hidden=true;j.classList.remove('out');},260);
    th.play();
    if(had?.t>1){live.jumping=true;stage3d.seek(Math.min(had.t,w.finale));}
    if(had?.out!==undefined&&live.free){live.out=had.out;live.told=0;escape();}
  }catch(error){
    console.error(error);if(run!==begun)return;
    starfield.run(false);j.hidden=true;$('#space').hidden=true;$('#yard').hidden=false;$('#yard').classList.remove('leaving');
    // Without 3D the battle still counts, and so does an order to leave it.
    if(live)leave();settle(cameTo(record,had?.out),e);
  }
}
async function hear(th){if(g.sound&&th.audio.status()==='off')th.audio.toggle().catch(()=>{});if(!g.sound&&th.audio.status()!=='off')await th.audio.toggle();}
// From the page that says it is over: a battle that was never fought, or the
// lost one when that made room for it. It is only watched, and nothing counts.
//   what  what is different, for a battle that was never fought
const gone=th=>th.renderer.getContext().isContextLost();
async function screen(record,{u,item,what,then}={}){
  const run=++begun,e=R.enemy(g),j=$('#jump'),bar=j.querySelector('.load i'),t0=performance.now();
  if(live)makeRoom();
  if(stage3d&&gone(stage3d))renew();
  j.querySelector('small').textContent=what?'What if':label(e);j.querySelector('b').textContent=what??e.name;j.querySelector('.face').innerHTML='';j.classList.remove('boss');
  bar.style.transform='scaleX(.04)';j.hidden=false;starfield.run(true);$('#result').inert=true;
  const back=()=>{starfield.run(false);j.hidden=true;$('#result').inert=false;};
  try{
    const th=await theatre();th.onlost=()=>{};if(!here||run!==begun)return back();
    await hear(th);$('#space').hidden=false;await wait(60);
    const w=await th.load(record,x=>{bar.style.transform=`scaleX(${.1+.9*x})`;});
    await wait(Math.max(0,700-(performance.now()-t0)));if(run!==begun)return back();
    // The graphics can go while it is loading. Then the next try begins with new ones.
    if(gone(th))throw new Error('graphics lost');
    $('#yard').hidden=true;show(w,record,e);live.free=false;escape();live.trial=what&&{what,then};
    starfield.run(false);$('#result').inert=false;j.classList.add('out');setTimeout(()=>{j.hidden=true;j.classList.remove('out');},260);
    th.play();replay(u,item);
  }catch(error){
    if(!stage3d||!gone(stage3d))console.error(error);if(run!==begun)return back();
    back();makeRoom();if(stage3d&&gone(stage3d))renew();$('#space').hidden=true;$('#coach').hidden=true;$('#yard').inert=true;toast('The battle can not be shown right now');
  }
}
// The lost battle with your ships in the other places: first with the luck you
// had, and then with any.
function tryOut(key){
  const o=g.over,x=o?.why?.out.find(x=>x.key===key);if(!x?.put)return;
  // Not seed(): in a daily run that is the same for everybody, and every time.
  const any=()=>Math.floor(Math.random()*2**32);
  // With the stars as they were in the battle: what is forged after it is for the next one.
  // A loss from before the star chart had none that count in a battle.
  const record=fight(stand({...R.fleet(g),tech:o.why.stars??{}},x.put),R.enemy(g),{log:true,brittle:!o.why.solid,seed:refought[key]?any():o.why.seed??any()}),[us,them]=record.sides.map(l=>Math.max(1,Math.round(100*l[0].hp/l[0].max)));
  screen(record,{what:'Your ships in other places',then(){
    refought[key]=record.winner?`That one was lost as well. They had ${them}% hull left. With ${x.p}% to win, ${100-x.p} in 100 still go wrong.`:`That one was won. Your flagship had ${us}% hull left.`;
    drawChoices();const b=$(`#result details[data-key="${key}"]`);if(b){b.open=true;b.querySelector('.tryout').focus({preventScroll:true});b.querySelector('.outcome').scrollIntoView({block:'center'});}
  }});
}
// Back from such a battle. Behind the page is the fleet, as when the game is opened.
function untry(){
  const {then}=live.trial;hush();stage3d?.hold(false);makeRoom();
  // Without a battle on it, a canvas that is lost is only a canvas.
  if(stage3d)stage3d.onlost=()=>renew();tune('yard');
  $('#coach').hidden=true;$('#yard').inert=true;$('#result').hidden=false;then();
}
let live=null,speed=1,asWas=null;
// In a daily run the same fleet in the same battle has the same luck.
const seed=(i=0)=>Math.floor(D.luck(g,'battle',g.map?.i,g.map?.turn,g.map?.aim?.to,g.run?.fights,i)()*2**32);
// What a battle came to: as far as it was fought when the fleet jumped out of it.
function cameTo(record,out){if(!(out<record.t))return record;const cut=leaveAt(record,Math.max(0,out));cut.at=record.at;cut.from=record.from;return cut;}
function show(w,record,e){
  const hud=$('#hud');{const l=$('#hud .laws'),said=builds.held(g);l.innerHTML=builds.badges(g);l.setAttribute('role','img');l.setAttribute('aria-label',said);l.hidden=!said;}hud.hidden=hud.inert=false;hud.style.setProperty('--foe',e.light);
  hud.querySelector('.foe span').textContent=e.name;
  const tags=$('#tags');tags.innerHTML='';$('#news').innerHTML='';
  record.from=w.firstShot;
  live={w,record,e,at:0,t:0,replay:false,done:false,skipped:false,tags:new Map(),pops:0,free:M.escape(g),price:bill()};
  escape();
  for(const u of record.units){
    if(u.wing||u.row==='flag')continue;
    const el=make(`<div class="tagbar ${u.side?'foe':'me'}"><i class="field"></i><i class="hull"></i></div>`);
    if(u.guest&&!u.side)el.classList.add('ward');tags.append(el);live.tags.set(u,{el,y:0});
    el.style.setProperty('--w',22+u.rank*8+'px');
  }
  live.flags=[...hud.querySelectorAll('.side')].map((el,i)=>({u:record.sides[i][0],el}));
  // What came damaged is so from the start, also for the light on Retreat.
  for(const u of record.units)u.at=u.hp0/u.max;
  for(const f of live.flags){bars(f.el,f.u,f.u.hp0,f.u.shieldMax);f.el.classList.remove('hurt');}
  for(const [u,t] of live.tags)bars(t.el,u,u.hp0,u.shieldMax);
  ships();
  $('#fast').textContent=speed+'×';stage3d.rate(speed);
  stage3d.onpause=held;stage3d.onfly=flown;stage3d.onsay=following;held(false);flown(false);
  stage3d.onframe=frame;stage3d.onlost=()=>{
    if(live?.trial){untry();renew();$('#space').hidden=true;return;}
    const on=live&&!live.done,reported=live?.done,r=live?.cut??(on&&!live.replay?cameTo(record,live.out):record);
    if(live?.fleeing){leave();renew();return;}
    leave();renew();$('#result .again')?.remove();
    if(on)settle(r,e);else if(reported)shipReport(r);
  };
}
// ---- standing still and flying --------------------------------------------
const touch=matchMedia('(pointer:coarse)').matches;
function held(on){
  const b=$('#hold');b.innerHTML=icon(on?'play':'pause');b.setAttribute('aria-label',on?'Play':'Pause');
  b.classList.toggle('on',on);$('#hud').classList.toggle('held',on);music.duck(on);
}
function flown(on){
  const b=$('#fly');b.innerHTML=icon(on?'camera':'fly')+(on?'Auto':'Fly');b.setAttribute('aria-label',on?'Back to the automatic camera':'Fly the camera yourself');
  b.classList.toggle('on',on);$('#hud').classList.toggle('free',on);if(!on)unfollow();steering();
  // Not when it was a tap on a ship that took the camera.
  if(on&&!g.seen.fly)setTimeout(()=>{if(g.seen.fly||watched||!stage3d?.free||!fighting())return;g.seen.fly=true;save();toast(touch?'Drag to look, stick to fly. Tap a ship to follow it.':'Drag to look, W A S D to fly, Q and E for down and up. Click a ship to follow it.');},60);
}
const steering=()=>{$('#steer').hidden=!stage3d?.free||!touch||!!watched;};
function following(what,x){if(what==='speed')toast(`Speed ${x}`);else follow(x);}
// ---- one ship up close ----------------------------------------------------
// The camera holds on to a ship and a small panel says what it is doing. It is
// all read from the record, so it also holds in the pause and in the replay.
let watched=null;
const pct=x=>x>0?Math.max(1,Math.round(100*x)):0;
function follow(ship){
  const u=ship.unit,el=$('#focus'),see=watch(live.record,u);
  watched?.mark.remove();
  watched={ship,u,see,due:0,mark:make(`<i class="mark ${u.side?'foe':'me'}"></i>`)};$('#tags').append(watched.mark);
  if(!g.seen.follow){g.seen.follow=true;save();}
  hush();
  const row=cls=>`<p class="act ${cls}"><span></span><em></em><i></i></p>`,meter=(cls,name)=>`<div class="${cls}">${icon(name)}<div><i></i></div><b></b></div>`;
  el.setAttribute('role','group');el.setAttribute('aria-label',`${u.side?'Enemy':'Your'} ${nameOf(u).toLowerCase()}`);
  el.className=(u.side?'foe':'me')+' away';
  el.innerHTML=`<p class="who"><b>${u.side?'Enemy':'Your'} ${nameOf(u).toLowerCase()}</b><span></span></p><div class="meters">${u.shieldMax?meter('sh','shield'):''}${meter('hu','heart')}</div>${u.cloaks?row('veil'):''}${row('main')}${see(0).care?row('care'):''}<p class="chips"></p>`;
  el.hidden=false;readout();steering();room();
}
function unfollow(){if(!watched)return;watched.mark.remove();watched=null;$('#focus').hidden=true;if(live)steering();}
// The part of the screen that the ship may fill: under the bars, and above the
// panel, or beside it on a phone on its side.
function room(){
  if(!watched)return;
  const W=root.clientWidth,H=root.clientHeight,p=$('#focus').getBoundingClientRect(),top=$('.sides').getBoundingClientRect().bottom+6;
  watched.panel={left:p.left/W,right:p.right/W,top:p.top/H,bottom:p.bottom/H};
  stage3d.pilot.room=p.right<W*.6?{left:(p.right+8)/W,right:0,top:top/H,bottom:(H-$('.tools').getBoundingClientRect().top+6)/H}:{left:0,right:0,top:top/H,bottom:(H-p.top+8)/H};
}
const put=(el,html)=>{if(el._html!==html)el.innerHTML=el._html=html;};
function chip({kind,n,gives,on}){
  const s=gives>1?'s':'',to={shield:'shields',repair:'repairs',medic:'mends',cover:'covers',hangar:'boosts'}[kind];
  const text=[n?kind==='medic'?'mended by a repair ship':linkGain({kind,to:watched.u,n}):'',gives?`${to} ${gives} ${kind==='hangar'?'wing':'ship'}${s}`:''].filter(Boolean).join(', ');
  return `<span class="${kind} ${on?'':'off'}">${icon(linkIcon[kind])}${text}</span>`;
}
function readout(){
  const el=$('#focus'),{u}=watched,now=watched.see(stage3d.t-live.w.firstShot),foe=v=>v.side!==watched.u.side;
  const meter=(cls,x)=>{const m=el.querySelector('.'+cls);if(!m)return;m.style.setProperty('--v',x);put(m.querySelector('b'),pct(x)+'%');};
  meter('sh',now.shield);meter('hu',now.hp);
  const to=now.doing.to;
  put(el.querySelector('.who span'),to?`${icon(foe(to)?'hit':'wrench')}<u class="${to.side?'foe':'me'}">${nameOf(to)}</u>`:'');
  const line=(cls,x)=>{
    const p=el.querySelector('.'+cls);if(!p)return;
    put(p.querySelector('span'),x?.text??'');put(p.querySelector('em'),x?.wait!==undefined?x.wait.toFixed(1)+' s':x?.rate?`+${x.rate}/s`:'');
    p.style.setProperty('--v',x?.part??0);p.classList.toggle('idle',!!x?.idle);
  };
  if(u.cloaks){line('veil',now.veil);el.querySelector('.veil').classList.toggle('on',!!now.veil?.on);}
  line('main',now.doing);line('care',now.care);
  put(el.querySelector('.chips'),now.boosts.map(chip).join(''));
}
// ---- the battle once more --------------------------------------------------
// From the result back into the same battle: any time, any camera.
const lasts=w=>live.left??w.finale+9;
// The craft to stay with, the one that lasted longest. A wing may not have come
// out before the fleet jumped away.
function seenOf(u){const w=live.w,o=own3d(u);return (o.ship?[o.ship]:o.squad.members).filter(m=>m.arrive+.6<lasts(w)).reduce((a,b)=>a&&a.die>=b.die?a:b,null);}
function replay(u,button){
  if(!live||!stage3d)return;
  const hud=$('#hud'),w=live.w,range=$('#reel input');
  live.replay=true;live.done=false;live.returnTo=button;
  $('#result').hidden=true;hud.classList.remove('over');hud.classList.add('replay');hud.inert=false;
  $('#skip').hidden=true;$('#done').hidden=$('#reel').hidden=false;
  range.max=lasts(w).toFixed(1);
  $('#reel .falls').innerHTML=live.record.marks.filter(m=>m.dead).map(m=>w.marks[live.record.marks.indexOf(m)]).filter(m=>m.t<=lasts(w)).map(m=>`<i class="${m.u.side?'foe':'me'} ${m.u.row==='flag'?'big':''}" style="left:${100*m.t/lasts(w)}%"></i>`).join('');
  // Where a large ship first comes apart: a mark on the timeline and a way there.
  const tear=live.tear=stage3d.tear?.t<lasts(w)?stage3d.tear:null,b=$('#tear');b.hidden=!tear;
  if(tear){
    $('#reel .falls').insertAdjacentHTML('beforeend',`<b style="left:${100*tear.t/lasts(w)}%"></b>`);
    b.innerHTML=`<i></i>First tear <span>${clock(tear.t)}</span>`;b.setAttribute('aria-label',`Jump to the first tear, at ${clock(tear.t)}`);
  }
  tune(live.e.boss?'boss':'battle');
  {const el=$('#whatif');el.hidden=!live.trial;if(live.trial)put(el,`What if: <b>${live.trial.what.toLowerCase()}</b>`);}
  stage3d.fly(false);rewind();live.t=0;
  if(u){
    // Stay with the wing as long as possible. A lost ship gets the last
    // seconds of its fight, a survivor the opening exchange.
    const ship=seenOf(u);u=own3d(u);
    const at=Number.isFinite(ship.die)?Math.min(ship.die,lasts(w))-5:0;
    stage3d.seek(Math.max(ship.arrive+.4,Math.min(lasts(w)-3,Math.max(w.firstShot-1,at))));
    const side=u.wing?ship.row.side:Math.sign(ship.origin.z);
    stage3d.pilot.focus(ship,{pitch:.55,yaw:side<0?-2.4:-.74});
  }else stage3d.seek(0);
  stage3d.hold(false);$('#hold').focus({preventScroll:true});
}
// It stops there, with the camera on the ship that breaks.
$('#tear').onclick=()=>{
  if(!live?.replay||!live.tear)return;
  // What happened on the way there is not news.
  live.jumping=true;$('#news').replaceChildren();
  scrub=null;stage3d.fly(false);stage3d.seek(live.tear.t);stage3d.hold(true);
};
const clock=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
let scrub=null;
function reel(t){
  const range=$('#reel input'),end=lasts(live.w);
  if(t>=end&&!stage3d.paused)stage3d.hold(true);
  if(scrub===null)range.value=t;
  $('#reel').style.setProperty('--at',Math.min(1,range.value/end));
  if(live.tear)$('#tear').toggleAttribute('aria-current',Math.abs(t-live.tear.t)<.05);
  const text=`${clock(+range.value)} / ${clock(end)}`;
  $('#reel output').textContent=text;range.setAttribute('aria-valuetext',text);
}
{
  const range=$('#reel input');
  const free=()=>{if(scrub===null)return;const on=scrub;scrub=null;stage3d?.hold(on);};
  // On touch Chrome can move the native slider even if pointerdown was stopped.
  range.addEventListener('touchstart',skipRepeat,{passive:false});
  range.addEventListener('pointerdown',()=>{scrub=stage3d.paused;stage3d.hold(true);});
  range.addEventListener('input',()=>{stage3d.seek(+range.value);});
  for(const kind of ['pointerup','pointercancel','change','blur'])range.addEventListener(kind,free);
}
$('#done').onclick=e=>{
  if(!live?.replay)return;
  if(e.detail)once(e,650);
  if(live.trial)return untry();
  hush();const w=live.w;
  stage3d.hold(false);stage3d.fly(false);stage3d.seek(live.left??w.finale+5);
  finish();tune('yard');$('#hud').classList.add('over');$('#hud').inert=true;$('#result').hidden=false;
  (live.returnTo??$('#result .next')).focus({preventScroll:true});
};
// The outcome stays on the bars.
function finish(){
  unfollow();
  live.done=true;live.replay=false;
  for(const f of live.flags){const u=fate(f.u);bars(f.el,u,u.hp,u.shield);}
  for(const u of live.record.units)if(fate(u).hp<=0){u.gone=true;const tag=live.tags.get(u);if(tag)tag.el.hidden=true;}
  ships();plainHud();
}
function plainHud(){$('#whatif').hidden=true;$('#hud').classList.remove('replay');$('#skip').hidden=false;$('#skip').textContent='Skip';$('#done').hidden=$('#reel').hidden=$('#tear').hidden=true;}
const fighting=()=>live&&!live.done&&!$('#hud').classList.contains('over');
addEventListener('keydown',e=>{
  if(!fighting()||e.metaKey||e.altKey||e.ctrlKey)return;
  if(e.code==='Space'){
    if(document.activeElement?.matches('button:focus-visible'))return;
    e.preventDefault();if(!e.repeat)toggleHold();
    return;
  }
  if(!e.repeat&&e.code==='KeyC')stage3d.fly(!stage3d.free);
  if(!e.repeat&&e.code==='KeyT'&&live.replay)$('#tear').click();
  if(!e.repeat&&e.code==='Escape'){stage3d.fly(false);}
  stage3d.pilot.key(e);
});
addEventListener('keyup',e=>stage3d?.pilot.up(e));
addEventListener('blur',()=>stage3d?.pilot.clear());

function bars(el,u,hp,shield){
  el.style.setProperty('--hp',Math.max(0,hp/u.max));
  el.style.setProperty('--sh',u.shieldMax?shield/u.shieldMax:0);
}
function ships(){
  live.flags.forEach((f,i)=>{
    const rest=live.record.sides[i].filter(u=>u.row!=='flag');
    f.el.querySelector('em').innerHTML=rest.map(u=>`<s class="${u.gone?'gone':''} ${u.wing?'wing':'k'+u.rank}"></s>`).join('');
  });
}
const V={x:0,y:0};
function project(u,eye,box=root,s=u.ship){
  s??=u.squad.members.find(m=>m.die>stage3d.t)??u.squad.members[0];
  const p=s.pos.clone(),wing=u.wing&&box!==root?u.squad.members.filter(m=>m.die>stage3d.t):[];
  // On a card the name is about the whole wing.
  if(wing.length){p.set(0,0,0);for(const m of wing)p.addScaledVector(m.pos,1/wing.length);}
  p.y+=(wing.length?3:s.length*.2);p.project(eye);
  const W=box.clientWidth,H=box.clientHeight;
  V.x=(p.x*.5+.5)*W;V.y=(-.5*p.y+.5)*H;
  return p.z<1&&V.x>-30&&V.x<W+30&&V.y>60&&V.y<H-40;
}
// Two when both came of the same blow: one ship breaks up, the other rallies.
// What is said about the retreat (lasting) has a line of its own at the bottom: it takes no
// news of a ship away, and no news takes it away.
const unsay=()=>$('#news .lasting')?.remove();
function say(html,cls='',both=false){
  const n=make(`<div class="${cls}">${html}</div>`),box=$('#news');if(cls==='lasting'){unsay();box.append(n);}else box.prepend(n);
  if(cls!=='lasting')for(const old of [...box.children].filter(e=>!e.matches('.lasting')).slice(1+both))old.remove();
  setTimeout(()=>n.remove(),2600);
}
// The bars are what the marks up to now have made them. Back in time they
// begin again.
function rewind(){
  live.at=0;live.jumping=true;$('#news').replaceChildren();
  for(const u of live.record.units){u.gone=false;u.popAt=-9;u.at=u.hp0/u.max;}
  for(const f of live.flags)bars(f.el,f.u,f.u.hp0,f.u.shieldMax);
  for(const [u,tag] of live.tags){tag.el.hidden=false;bars(tag.el,u,u.hp0,u.shieldMax);}
  ships();
}
function frame(t,w,eye){
  if(!live||live.done)return;
  const marks=w.marks;
  if(live.replay)reel(t);
  if(t<live.t-1e-6)rewind();
  live.t=t;let told;
  while(live.at<marks.length&&marks[live.at].t<=t){
    const m=marks[live.at++],u=m.u,quiet=live.jumping;
    const f=live.flags.find(f=>f.u===u),tag=live.tags.get(u);
    u.at=m.hp/u.max;
    if(f){bars(f.el,u,m.hp,m.shield);if(m.dmg&&!quiet){f.el.classList.remove('hurt');void f.el.offsetWidth;f.el.classList.add('hurt');}}
    if(tag){bars(tag.el,u,m.hp,m.shield);tag.hit=t;}
    if(m.dead){
      u.gone=true;ships();if(tag)tag.el.hidden=true;
      if(!quiet&&u.row!=='flag'){const name=nameOf(u).toLowerCase();say(m.breaks?`${u.side?'Enemy':'Your'} ${name} breaks up<small>It fell below half hull</small>`:u.side?`Enemy ${name} destroyed`:`Your ${name} is knocked out`,u.side?'good':'bad',told===m.t);}
    }
    if(m.rallies&&!quiet)say(`${u.side?'Enemy':'Your'} ${nameOf(u).toLowerCase()} rallies<small>Its crew brought the hull back</small>`,u.side?'bad':'good',told===m.t);
    if(m.rallies||m.dead)told=m.t;
    // Only a blow worth looking at gets a number. The bars tell the rest.
    if(quiet||live.pops>3||u.wing)continue;
    const text=m.rallies?`+${m.mend}`:m.breaks?'breaks up':m.found?'found':m.broke&&u.rank>2?'shield down':m.dmg&&(m.crit||m.dmg>=Math.max(20,u.max*.07))?m.dmg:'';
    if(!text)continue;
    if(project(u,eye)){
      const el=make(`<span class="dmg ${u.side?'onfoe':'onme'} ${m.broke?'soak':''} ${m.rallies?'help':''} ${m.dmg>70||m.crit||m.rallies||m.breaks?'big':''}">${text}</span>`);
      const row=u.pop=t-(u.popAt??-9)<.8?((u.pop??0)+1)%5:0;u.popAt=t;
      el.style.left=V.x+(row%2?17:-17)+'px';el.style.top=V.y+[0,18,-18,36,-36][row]+'px';$('#tags').append(el);live.pops++;
      setTimeout(()=>{el.remove();if(live)live.pops--;},950);
    }
  }
  live.jumping=false;
  if(!live.replay)charging(t);
  // The second layer comes with the first shots, the third when a flagship
  // is badly hurt or half of a fleet is gone.
  if(t<w.finale){
    const worn=Math.max(...live.record.sides.map(side=>Math.max(1-(side[0].at??1),side.filter(u=>u.gone).length/side.length)));
    music.heat(t<w.firstShot?0:Math.min(1,.3+.75*worn));
  }else if(!live.replay)ending(live.record,w.finale+.7-t);
  const wide=['line','pass','free'].includes(stage3d.mode);
  for(const [u,tag] of live.tags){
    if(u.gone)continue;
    const on=t>u.ship.arrive+.5&&wide&&project(u,eye);
    tag.el.style.opacity=on?u.ship.veils?.some(v=>t>v.from+.5&&t<v.until)?.35:1:0;
    if(on)tag.el.style.transform=`translate(${V.x}px,${V.y}px) translate(-50%,-100%)`;
  }
  $('#tags').classList.toggle('close',!wide);
  if(watched){
    const {ship}=watched,now=performance.now();
    // When it is gone, or not there yet, the camera goes on by itself. The
    // keys that fly let go of the ship too.
    if(t>ship.die+(ship.rank?4.5:.8)||t<=ship.arrive)stage3d.fly(false);
    else if(!stage3d.pilot.ship)unfollow();
    else if(now>watched.due){watched.due=now+90;readout();}
    // Which one it is, when others lie close.
    if(watched){const m=watched.mark,on=project(watched.u,eye,root,ship);m.style.opacity=on?1:0;m.style.transform=`translate(${V.x}px,${V.y-10}px)`;
      // The panel never lies over the ship, not on the way there and not close up.
      $('#focus').classList.toggle('away',stage3d.pilot.reaches(watched.panel));}
  }else if(!g.seen.follow&&!live.hinted&&!live.replay&&t>w.firstShot+2.5&&stage3d.mode==='line'){live.hinted=true;toast(`${touch?'Tap':'Click'} a ship to follow it`);}
  omen(t-w.firstShot);
  if(live.replay||live.done)return;
  // A jump that ends the battle is said as it happens. When a ship falls the news of that says it.
  if(t>=w.finale&&!live.sealed){live.sealed=true;if(live.record.why==='time'&&taskIn(live.record.fleets[1]).facts)say(outcome(live.record),live.record.winner===0?'good':'bad',true);}
  if(t>=w.finale)book(live.record);
  if(t>w.finale+(live.skipped?2.2:4.2)){live.done=true;settle(live.record,live.e);}
}
// What the boss does next, and how long until then. A new phase is told once.
function omen(t){
  const el=$('#omen'),r=live.record,list=r.deeds??[];el.classList.remove('ward','tale');
  // As the freighter jumps in: what has to be done with it, and what its seconds are.
  const told=taskIn(r.fleets[1]);if(told.facts&&t<0&&t>-5.4&&t<r.t){el.hidden=false;el.classList.remove('now');el.classList.add('tale');el.classList.toggle("ward",told.key==="escort");put(el,`${icon(told.icon)}<span><b>${goalOf(told)}</b><small>${told.clock(told)}</small></span>`);return;}
  if(t<-1||t>=r.t){if(t>=r.t&&!live.replay)$('#skip').textContent='Result';el.hidden=true;return;}
  const turned=list.findLast(d=>d.phase&&d.t<=t),next=list.find(d=>!d.phase&&d.t>t),left=next?next.t-t:Infinity,fresh=turned&&turned.t>.5&&t-turned.t<2.5;
  const last=list.findLast(d=>!d.phase&&d.t<=t),struck=last&&t-last.t<1.2;
  const key=fresh?turned.key:struck?last.key:left<6?next.key:null;if(!key){countdown(el,r,t);return;}el.hidden=false;
  put(el,`${icon(deeds[key].icon)}<b>${deeds[key].name}</b>${fresh||struck?'':`<em>${Math.ceil(left)} s</em>`}`);el.classList.toggle('now',!!(fresh||struck));
}
// What the battle is about, for as long as it lasts: how much time is left, and how
// the freighter does. Without a task, what the ground is about to do.
function countdown(el,r,t){
  // It begins with the first shot, so that it never says more than was promised.
  t=Math.max(0,t);
  const f=r.fleets[1],k=f.task?.key,s=x=>`<em>${Math.max(0,Math.ceil(x))} s</em>`,say=(sign,text,rest='',now=false)=>{el.hidden=false;put(el,`${icon(sign)}<b>${text}</b>${rest}`);el.classList.toggle('now',now);};
  if(k==='waves'&&t<f.task.at+1.4){const left=f.task.at-t;return left>0?say('waves','Second wave',s(left)):say('waves','They are here','',true);}
  if(k==='hold')return say('hold','Help arrives',s(f.task.until-t));
  if(k==='chase')return say('engines','It leaves',s(f.task.until-t),f.task.until-t<6);
  if(k==='escort'||k==='hunt'){
    const all=r.units.filter(u=>u.guest),hull=u=>{const m=r.marks.findLast(m=>m.u===u&&m.t<=t);return Math.max(0,m?m.hp:u.hp0)/u.max;};
    if(k==='escort'){const x=hull(all[0]);say('convoy','Freighter jumps in',`${s(f.task.until-t)}<i class="life"><u style="transform:scaleX(${x.toFixed(3)})"></u></i><small>${Math.ceil(100*x)}%</small>`,x<.35);el.classList.add('ward');return;}
    const left=f.task.marks-all.filter(u=>u.die<=t).length;return say('hit',`Sink ${left} transport${left===1?'':'s'}`,s(f.task.until-t),f.task.until-t<6);
  }
  if(f.ground?.key==='storm'){const {from,every}=f.ground,next=t<from?from:from+every*(Math.floor((t-from)/every)+1);if(next-t<3)return say('arc','Lightning',s(next-t));}
  el.hidden=true;
}
// How a battle ended that was about something else than a flagship.
function outcome(record,left){
  const k=record.fleets[1].task?.key,won=record.winner===0;
  if(!record.why)return '';
  if(k==='hold')return 'Help arrived in time. They turned back.';
  if(k==='escort')return won?'The freighter is safe.':'The freighter is lost, but your flagship got away.';
  if(k==='chase')return `Their flagship got away with ${left}% hull left. Yours is safe.`;
  const away=record.units.filter(u=>u.guest&&u.hp>0).length;
  if(k==='hunt')return won?'Both transports are gone.':`${away===1?'One transport':'The transports'} got away. Your flagship is safe.`;
  return '';
}
// ---- before the battle ----------------------------------------------------
// What a retreat costs, in words. The same for all of them.
const toll=()=>{const i=g.battle?M.ground(g):null;return {name:i===null?'':g.map.cells[i].name,came:i!==null&&M.cornered(g.map),ship:R.crew(g).length>0};};
const bill=()=>{const l=toll();return [l.name,l.ship?'one ship':''].filter(Boolean).join(' and ')||'the turn';};
// Away before the first shot, from raiders or a boss that has come.
function openAway(from){
  if(!M.escape(g))return;
  const el=$('#sheet'),m=M.realm(g),i=M.ground(g),came=M.cornered(m),name=came?sectorIn(g,g.battle).boss:'';closeSheet();el.className='pack away';
  const to=came&&M.refuge(g),n=R.crew(g).length;
  el.innerHTML=`<div class="panel" role="dialog" aria-modal="true" aria-labelledby="away-title"><h2 id="away-title">${icon('retreat')}Retreat?</h2><ul class="toll">${i===null?'':`<li class="bad">${icon('down')}<span><b>You lose ${m.cells[i].name}</b>${came?`${name} burns it. It can not be taken back`:'The raiders take it'}</span></li>`}${n?`<li class="bad">${icon('down')}<span><b>You lose one ship</b>${n===1?'The only one you have':`Any one of your ${n}`}. It covers the jump, and its modules stay</span></li>`:''}<li class="good">${icon('loader')}<span><b>You refit and get a new hand</b>${to?`You fly to ${m.cells[to.to].name}, ${to.safe?`where ${name} can not reach you yet`:`and ${name} comes for you there next`}`:'Then the war goes on'}</span></li></ul><div class="ends"><button class="stay">Stay</button><button class="next">Retreat</button></div></div>`;
  el.querySelector('.stay').onclick=e=>{if(e.detail)once(e,650,true);uncover(from?.isConnected?from:$('#go'));};
  el.querySelector('.next').onclick=e=>{if(e.detail)once(e,650,true);withdraw();};
  cover(from);
}
function withdraw(){
  const m=M.realm(g);const gone=R.rearguard(g),lines=M.left(g);g.unplayed=1;R.regroup(g);marks=null;lastOdds=null;save();
  closeSheet();shut();busy=true;sound('attack');
  const el=$('#result');$('#yard').inert=true;el.className='lost retired';
  el.innerHTML=`<div class="panel"><h1>Retreat</h1><p>You got away before the first shot.</p><div class="after">${atlas.told(lines)}</div><p class="gain">${scrap}<b>+${g.paid}</b> from your systems</p>${homecoming({gone:[],cover:gone})}<div class="ends"><button class="next">Refit</button></div></div>`;
  el.hidden=false;const b=el.querySelector('.next');doze([b],500,()=>b.focus({preventScroll:true}));b.onclick=()=>onto();
}
// How ready the deck is for the boss of the act (ready.js), counted beside the
// page. It is kept for the deck it was counted for.
let judge=null;const latest=new WeakMap(),judged=new Map(),judging=[];
function ready(tell){
  if(g.over&&!('path' in g.over))return;
  const m=M.realm(g),n=m.trail?.length??0,hands=R.samples(g),foes=M.trials(g,scale),k=JSON.stringify([hands,foes[0]]);
  const done=p=>{judged.set(k,p);if(judged.size>80)judged.delete(judged.keys().next().value);if(g.map===m&&latest.get(m)[n]===k){M.readied(m,n,p);if(g.over&&'path' in g.over)wayThere(m);save();}job.tell(p);},job={k,m,n,hands,foes,done:null,tell};job.done=done;
  if(!latest.has(m))latest.set(m,{});latest.get(m)[n]=k;
  // Only the last thing that was asked is shown, but every turn is counted.
  for(const j of judging)j.tell=()=>{};if(judge?.busy)judge.busy.tell=()=>{};
  for(let i=judging.length-1;i>=0;i--)if(judging[i].m===m&&judging[i].n===n||judging[i].m!==g.map)judging.splice(i,1);
  // The page may be closed before the answer comes. Then a changed deck has no number.
  M.asks(m,n,k);
  if(judged.has(k))return done(judged.get(k));
  tell(null);judging.push(job);
  const here=()=>setTimeout(()=>{const j=judging.pop();if(!j)return;j.done(readiness(j.hands,j.foes));if(judging.length)here();},80);
  if(judge===false)return here();
  try{
    judge??=new Worker(new URL(ODDS,import.meta.url),{type:'module'});
    // One at a time. What was asked last is what counts.
    if(judge.busy)return;
    const next=()=>{const j=judging.pop();if(!j)return;judge.busy=j;try{judge.postMessage({hands:j.hands,foes:j.foes});}catch{judge.terminate();judge=false;judging.push(j);here();}};
    judge.onmessage=({data})=>{const j=judge.busy;judge.busy=null;j.done(data);if(judge&&!judge.busy)next();};
    judge.onerror=()=>{const j=judge.busy;judge.terminate();judge=false;if(j)judging.push(j);here();};
    next();
  }catch{judge=false;here();}
}
// The way to the boss that ended it. The last number may come after the battle.
function wayThere(m){g.over.path=course(m);if(g.over.why||looking)drawChoices();}
let lastReady=null;
// ---- leaving a battle -----------------------------------------------------
// The jump takes a while, and they go on shooting. Your ships keep what they got.
// It can be done in every battle at the same price, but for the first one, which
// is only a lesson.
const outAt=()=>live.w.firstShot+live.out;
function escape(){
  const b=$('#flee'),on=live.out!==undefined;b.hidden=!live.free;b.classList.toggle('on',on);b.classList.remove('now');
  put(b,`${icon('retreat')}<span>${on?'Stay':'Retreat'}</span>`);b.setAttribute('aria-label',on?'Stay in the battle':`Retreat: the jump takes 5 seconds, and costs you ${live.price}`);
}
let fled=0; // by when the finger did it: a busy page hears of it later
$('#flee').onclick=e=>{
  if(!live||live.done||live.replay||!live.free||e.timeStamp<fled)return;
  fled=e.timeStamp+400;
  if(live.out!==undefined){delete live.out;unsay();return escape();}
  live.out=stage3d.t-live.w.firstShot+charge;live.told=0;escape();stage3d.hold(false);
};
function charging(t){
  if(!live.free)return;const b=$('#flee');
  // One picture can pass both the jump and the shot that would have come after it.
  if(live.out<live.record.t&&t>=outAt())return flee();
  if(t>=live.w.finale){live.free=false;unsay();return escape();}
  // Also while the fleets close in: the jump takes longer than a worn flagship may have.
  const [us,them]=live.flags.map(f=>f.u.at??1),was=b.classList.contains('now'),now=b.classList.toggle('now',live.out===undefined&&(us<.6&&us<them||deserted(...live.record.sides.map(l=>l.filter(u=>!u.wing&&u.row!=='flag').map(u=>u.gone?0:u.at??1)))));
  // The first time it lights up it says what it is for, and what it costs, while there is time to do it.
  if(now&&!was&&!live.skipped&&live.w.finale-t>charge&&!g.seen.flee&&!campaign.seen.flee){g.seen.flee=campaign.seen.flee=1;if(g.daily)saveOwn();save();say(`Retreat takes 5 s, under fire<small>Costs ${live.price}</small>`,'lasting');}
  if(live.out===undefined)return;
  const left=Math.ceil(outAt()-t);b.style.setProperty('--p',1-Math.max(0,outAt()-t)/charge);
  if(left>0){if(left!==live.told){live.told=left;say(`Jump in ${left} s<small>Costs ${live.price}</small>`,'lasting');}return;}
  // The flagship may break before the drive is ready.
  live.free=false;unsay();escape();
}
const own3d=u=>live.cut?live.record.units.find(x=>x.side===u.side&&berthOf(x)===berthOf(u)):u;
const fate=u=>live.cut?.units.find(x=>x.side===u.side&&berthOf(x)===berthOf(u))??u;
async function flee(){
  const was=live,{record,e}=live,cut=cameTo(record,live.out);
  live.done=live.fleeing=true;live.cut=cut;live.left=outAt();stage3d.hold(true);$('#hud').inert=true;$('#omen').hidden=true;book(cut);
  const j=$('#jump');j.querySelector('small').textContent='Retreat';j.querySelector('b').textContent='Your fleet jumps out';j.querySelector('.face').innerHTML='';j.classList.remove('boss');j.querySelector('.load i').style.transform='scaleX(1)';
  j.hidden=false;starfield.run(true);sound('attack');await wait(still?300:1100);
  starfield.run(false);j.classList.add('out');setTimeout(()=>{j.hidden=true;j.classList.remove('out');},260);
  was.fleeing=false;if(live===was||!live)settle(cut,e);
}
function skip(){
  if(!live||live.done||live.replay)return;
  if(live.out!==undefined&&live.out<live.record.t)return flee();
  stage3d.hold(false);if(watched)stage3d.fly(false);
  const w=live.w,t=stage3d.t,to=w.finale-1.6;
  if(t<to-1){live.jumping=true;live.skipped=true;stage3d.seek(to);$('#skip').textContent='Result';pop($('#skip'));}
  else{live.done=true;settle(live.record,live.e);}
}
function leave(){unfollow();stage3d?.stop();plainHud();$('#hud').hidden=true;$('#space').hidden=true;live=null;}

// ---- what it was worth ----------------------------------------------------
// Where the war ends the fleet still stands as it fought.
function tip(e,{mine=R.fleet(g),unused=R.unfitted(g).length}={}){
  const mods=[e.flag,...e.front,...e.back].flatMap(u=>u.modules.map(m=>m.kind)),has=k=>mods.includes(k);
  const options=(e.acts??[]).map(d=>`${d.name}: ${d.tip[0].toLowerCase()}${d.tip.slice(1)}.`);
  if(strength(mine,e).synergy<8&&[...mine.front,...mine.back].filter(Boolean).length>1)options.push('A ship right behind another hits 25% harder.');
  if(mine.wings.some(w=>w&&!w.modules.length))options.push('Your wings can carry a module too. Decoys fool their flak.');
  if(e.wings.some(w=>w?.kind==='bombers')&&!mine.wings.some(Boolean))options.push('Fighters or flak stop their bombers.');
  if(has('shield'))options.push('Ion cannons melt shields. Torpedoes go past them.');
  if(has('engines'))options.push('Arcs and drones never miss a dodging ship.');
  if(has('gravity')&&!groundIn(e).still&&!muster(mine,0)[0].dodge)options.push('Their black hole goes for your flagship. Thrusters there make it take less.');
  if(has('repair'))options.push('One big hit beats a repair crew.');
  if(unused)options.push('You had module cards left that you could afford.');
  options.push('Upgrade a ship with your scrap, or wait for a better hand and take an easier system first.');
  return options[Math.min(options.length-1,g.tries%options.length)];
}
// The three things that did most of the work.
function work(score){
  const top=Object.entries(score).filter(x=>x[1]>=1).sort((a,b)=>b[1]-a[1]).slice(0,3);
  return top.map(([k,n])=>`<span>${icon(deeds[k]?deeds[k].icon:cards[k].type==='module'?k:k==='fighters'?'craft':k==='bombers'?'bomber':'gun')}<b>${Math.round(n)}</b>${deeds[k]?deeds[k].name:cards[k].type==='ship'?cards[k].name+' guns':cards[k].name}</span>`).join('');
}
const report=(title,score)=>`<div class="work"><small>${title}</small><div>${work(score)}</div></div>`;
// What the ships did for each other.
function together(team){
  const text={shield:'shared shield used',medic:'hull mended by the repair ship',repair:'hull mended',cover:'damage from cover',hangar:'damage from hangars and pathfinders',plating:'damage stopped by plating',control:'hull brought back by the rescue crew'};
  const list=Object.entries(team).filter(x=>x[1]>=1);
  return list.length?`<div class="work team"><small>Your synergies added</small><div>${list.map(([k,n])=>`<span class="${k}">${icon(linkIcon[k])}<b>${Math.round(n)}</b>${text[k]}</span>`).join('')}</div></div>`:'';
}
const acts=text=>`<div class="ends">${live?`<button class="again">${icon('loader')}Replay</button>`:''}<button class="next">${text}</button></div>`;
const more=html=>`<details><summary>Battle report</summary><div class="roster"></div>${html}</details>`;
// Keep the order of the battle intact (the flagship is always first there).
// Bind to the actual unit, even when two cards have the same kind and level.
function shipReport(record){
  const el=$('#result .roster');if(!el)return;
  const value=u=>u.dealt+u.mended;
  el.innerHTML=`<h3>Your fleet${live?'<span>Follow in replay</span>':''}</h3>`;
  for(const u of record.sides[0].filter(u=>!u.guest).sort((a,b)=>value(b)-value(a))){
    const film=!!live&&!!seenOf(u),tag=film?'button':'div',row={front:'Front',back:'Back',wing:'Wing'}[u.row],seat=row?` · ${row} ${u.n+1}`:'';
    const damage=u.arms.length||u.dealt>=1?`<span><b>${Math.round(u.dealt)}</b> damage</span>`:'';
    const repairs=u.weld||u.mend?`<span class="mended"><b>${Math.round(u.mended)}</b> mended</span>`:'';
    // The replay clock includes the approach. Show the second on that clock.
    const lost=Number.isFinite(u.die),at=Math.floor((record.from??0)+u.die);
    const item=make(`<${tag} class="shipline">
      <span class="identity"><b>${nameOf(u)}</b>Level ${u.level}${seat}</span>
      <span class="contribution">${damage}${repairs}</span>
      <span class="${lost?'fell':'survived'}">${lost?`${u.broke==='breaks'?'Broke up':u.broke==='rallies'||u.broke==='saved'?'Rallied, fell':'Fell'} at ${at} s`:u.broke==='rallies'||u.broke==='saved'?'Rallied':'Survived'}</span>
      ${film?icon('play'):''}</${tag}>`);
    if(film){
      item.setAttribute('aria-description','Follow in replay');
      item.onclick=e=>{if(e.detail)once(e,650);live?replay(u,item):screen(record,{u,item});};
    }
    el.append(item);
  }
}
// Who did not come home, and who only just did.
function homecoming({gone,saved,all=[],hurt=0,one,flag=0,cover,free}){
  const most=5,pic=c=>`<span>${vessel(c.kind,{id:c.id,level:c.level,lost:true})}<b>${cards[c.kind].name}</b></span>`;
  return (cover?`<div class="home"><small>Covered the retreat, and is lost</small><div>${pic(cover)}</div></div>`:'')+(gone.length?`<div class="home"><small>Fell in battle</small><div>${gone.slice(0,most).map(pic).join('')}${gone.length>most?`<span class="more">+${gone.length-most}</span>`:''}</div></div>`:'')+
    (free?`<p class="eased">${icon('wrench')}This first time your ships are mended for free.</p>`:'')+
    (saved?`<p class="eased">${icon('wrench')}Your repair ship saved the ${cards[saved.kind].name.toLowerCase()}.</p>`:'')+
    (all.length?`<p class="eased">${icon('wrench')}Your salvage crews rebuilt ${all.length===1?`the ${cards[all[0].kind].name.toLowerCase()}`:`${all.length} ships`}.</p>`:'')+
    (hurt?`<p class="eased hull">${icon('heart')}${hurt===1?flag?'':`${one?`Your ${cards[one].name.toLowerCase()}`:'One ship'} is damaged.`:`${hurt} ships are damaged.`}${flag?` Your flagship has ${hullLeft({hurt:flag})}% hull left.`:''}</p>`:'');
}
function scored(){if(!g.daily)return;const s=D.score(diary,g,cards);g.over.record=!!s.was&&s.best;}
// What a battle that was won does for the tech tree. The board is still as it was fought.
function study(kind){
  const cores=T.earn(g.records,kind,dangerOf(g)),styles=T.discover(g.records,R.fielded(g)),had=g.run.found??=[],given=styles.filter(k=>!had.includes(k));
  // Each of them once in a war, also when the tree is reset in the middle of it.
  g.run.cores=(g.run.cores??0)+cores;had.push(...given);for(const k of given)R.give(g,T.branches[k].module,R.cardLevel(g.best));
  return {cores,styles,given};
}
// The outcome counts from the moment it shows, also if the page is closed while
// the flagship is still coming apart.
function book(record){
  delete g.unplayed;
  if(record.booked)return record.booked;
  const old=g.fight?.old;delete g.fight;
  const won=record.winner===0,at=M.target(g),{n,kind}=at,elite=kind==='elite',fled=!!record.fled,gain=fled?0:R.earns(g,n,won,kind),had=R.command(g),was=g.xp,foe=record.sides[1][0];
  const {beaten,whole}=log(g,n,record),learnt=won&&!g.daily?study(kind):null;
  // The first battle is always won. In any other one a lost flagship is the end.
  if(!won&&g.battle&&R.lost(record)){
    R.end(g,n,record.fleets[1].name,Math.max(1,Math.round(100*foe.hp/foe.max)));if(old)g.over.old=1;if(kind==='boss'){wayThere(g.map);ready(()=>{});}
    g.over.broke=record.sides.map(l=>['breaks','rallies'].map(k=>l.filter(u=>u.broke===k||k==='rallies'&&u.broke==='saved').length));if(record.brittle){if(known?.key===fought)g.over.chance=known.v;else g.over.asked=fought;}lookBack(record);
    R.settled(g);marks=null;scored();save();
    return record.booked={over:true,won,n,was,xp:was};
  }
  if(!fled)g.xp+=Math.round(fame(n,won,{whole,elite,left:foe.hp/foe.max})*(1+(R.lab(g).xp??0)));if(record.spared)g.run.spared=true;
  g.scrap+=gain;R.settled(g);marks=null;
  // The modules leave the ships now, and what is said afterwards is about the battle.
  const mine=R.fleet(g),unused=R.unfitted(g).length,worn=Object.assign(R.fallen(g,record.units),{mine,unused});
  // Whoever covers the retreat is not told of twice.
  if(fled){const c=worn.cover=R.rearguard(g);if(c){worn.gone=worn.gone.filter(x=>x.id!==c.id);worn.all=worn.all?.filter(x=>x.id!==c.id);if(worn.saved?.id===c.id)worn.saved=null;}}
  worn.hurt=R.hurts(g).length;worn.one=R.hurts(g)[0]?.kind;worn.flag=g.flag.hurt??0;
  if(won&&!at.plain){g.gifts=R.rewards(g,n,{kind,won:g.run.wins-1});}
  const boss=kind==='boss',lines=fled?M.left(g):M.fought(g,won),{paid}=g;if(fled)R.based(g);
  const opened=boss&&won?bossFell(g,!!g.won,bossAt(at.pic??plain[actOf(n)]).key):null;if(opened&&g.daily)Object.assign(opened,{level:null,admirals:[],finds:[]});if(opened)R.feature(g,opened.finds);
  // The last boss has fallen. The war is won, and with it the game.
  if(g.won){
    R.end(g,n,record.fleets[1].name,0,true);Object.assign(g.over,{opened,gain:g.xp-was});delete g.gifts;scored();save();
    return record.booked={over:true,won,n,was,xp:g.xp,learnt};
  }
  save();
  return record.booked={learnt,opened,lines,paid,boss:boss&&won,won,gain,worn,n,was,xp:g.xp,beaten,whole,tour:g.tour,promoted:Math.max(0,R.command(g)-had)};
}
// The battle's own end, once: a few bars for how it went, and then the calm.
function ending(record,wait=0){
  if(record.sung||record.fled)return;record.sung=true;
  if(!g.music||!touched)return;
  wait=Math.max(0,wait);music.sting(record.winner?'lose':'win',wait);music.play('yard',{over:3,after:wait+(record.winner?8.5:6)});
}
// The very first prizes say what they are for. A core has no use yet, and waits.
const firsts=(pay,more)=>`<ul class="firsts"><li>${scrap}<b>+${pay} scrap</b><span>Repairs and upgrades ships</span></li>${more?`<li>${star}<b>+${more} command</b><span>Room for more ships</span></li>`:''}</ul>`;
function settle(record,e){
  ending(record);
  // Whatever was skipped, the bars end where the battle ended.
  if(live){
    finish();
  }
  stage3d?.pilot.clear();
  const {over,learnt,opened,lines,paid,boss:all,won,gain,worn,promoted,n,was,xp,beaten,whole,tour:trip}=book(record),risen=rankOf(xp)>rankOf(was);
  if(over)return gameOver(record,e);
  const el=$('#result');$('#hud').classList.add('over');$('#hud').inert=true;
  const green=won&&!n&&!g.daily&&!(g.records.games>0);
  const after=lines.length&&n?`<div class="after">${atlas.told(lines)}</div>`:'',share=paid?` <span>+${paid} from your systems</span>`:'';
  if(won){
    const at=sectorIn(g,n);
    el.className=all?'won cleared':'won';el.style.setProperty('--hue',at.hue);
    el.innerHTML=`<div class="panel">${all?`<small>${at.boss} is destroyed</small><h1>${at.act.replace(/ of.*/,'')} won</h1>${chief.war(g,actOf(n)+1)}`:`<h1>Victory</h1>${outcome(record)?`<p>${outcome(record)}</p>`:''}`}${after}${green?firsts(gain+(paid||0),promoted):`<p class="gain">${scrap}<b>+${gain}</b> scrap${share} ${promoted?`<span>${star}+${promoted} command</span>`:''}${tree.paid(learnt,all)}</p>`}${helm.opened(opened)}${tree.learnt(learnt)}${all?tour(trip,cards):''}${rankLine(xp,was,!!all)}${!all&&tree.calls(g)?(g.seen.cores=1,tree.first(g)):''}${records(beaten,whole&&n>0)}${homecoming(worn)}${more(report('Your damage',record.score[0])+together(record.team[0]))}${acts('Continue')}</div>`;
    const then=onto;
    el.querySelector('.next').onclick=()=>risen?promote(rankOf(was),rankOf(xp),then):then();
  }else{
    const left=Math.max(1,Math.round(100*record.sides[1][0].hp/record.sides[1][0].max));
    el.className='lost';
    el.innerHTML=`<div class="panel"><h1>${record.fled?'Retreat':'Defeat'}</h1><p>${record.fled?`You got away in time. Their flagship has ${left}% hull left.`:outcome(record,left)||`Their flagship had ${left}% hull left. Both sides fell back.`}</p>${after}<p class="gain">${record.fled?`${scrap}<b>+${paid}</b> from your systems`:`${scrap}<b>+${gain}</b> scrap${share}`}</p>${rankLine(xp,was)}${homecoming(worn)}<p class="tip">${tip(e,worn)}</p>${more(report('What hit you most',record.score[1]))}${acts('Continue')}</div>`;
    el.querySelector('.next').onclick=()=>risen?promote(rankOf(was),rankOf(xp),onto):onto();
  }
  shipReport(record);
  if(live)el.querySelector('.again').onclick=()=>replay();
  el.hidden=false;fillRank(el,was,xp);
  // A finger on its way to another button must not take this one.
  doze(el.querySelectorAll('.ends button,.roster button'),650);
}
const dayEnd=()=>g.daily?helm.verdict(diary,g.daily):'';
// The flagship is gone. record is the battle, when it has just been fought.
function gameOver(record,e){
  if(g.over.won)return triumph(record);
  if('path' in g.over)ready(()=>{});
  if(g.over.then&&!looking){const {was,seed}=g.over.then,r=fight(R.fleet(was),R.enemy(was),{log:true,seed,brittle:!!g.over.then.rule});
    // Under newer rules it may not have been lost at all. Then there is nothing to say about it.
    if(R.lost(r))lookBack(r,g.over.then);else{delete g.over.then;save();}}
  // From before each line was explained: it is looked at once more, as it still stands.
  // The map can have moved on since. Then it would be about another enemy.
  else if(g.over.why&&!g.over.why.v&&!looking&&R.enemy(g).name===g.over.by){
    const {over,...was}=g,r=fight(R.fleet(g),R.enemy(g),{log:true,seed:seed()});
    lookBack(r,{was:structuredClone(was),seed:r.seed,rule:rules,old:1,keep:over.why.out.find(x=>x.key==='leave')});
  }
  if(record)refought={};
  const el=$('#result'),o=g.over,at=sectorIn(g,o.n);busy=true;$('#yard').inert=true;
  $('#hud').classList.add('over');$('#hud').inert=true;
  $('#coach').hidden=true;el.className='lost over';el.style.setProperty('--hue',at.hue);
  el.innerHTML=`<div class="panel"><small>${g.daily?`${at.act}, `:''}${at.title}${dangerOf(g)?`, ${helm.levelName(dangerOf(g))}`:''}</small><h1>Game over</h1><p>Your flagship is lost.${o.by?` ${o.by} had ${o.left}% hull left.`:''}</p>${dayEnd()}<p class="verdict">${verdict(o)}</p><div class="hindsight">${choices(o)}</div>${tree.harvest(g)}${reached(o,!!g.daily)}${record?`<p class="tip">${tip(e)}</p>${more(report('What hit you most',record.score[1]))}`:''}${acts(g.daily?'Continue':'New game')}</div>`;
  unwatched(el);const next=el.querySelector('.next');next.onclick=e=>{if(e.detail)once(e,650,true);g.daily?openDaily(next):askAgain(next);};dailyEnd(el);
  if(record)shipReport(record);
  if(record&&live)el.querySelector('.again').onclick=()=>live?replay():screen(record);
  el.hidden=false;
  doze(el.querySelectorAll('.ends button,.roster button'),650);
}
// The last boss is gone. The same page as for a loss, with what it opened.
function triumph(record){
  const el=$('#result'),o=g.over,at=sectorIn(g,o.n);busy=true;$('#yard').inert=true;
  $('#hud').classList.add('over');$('#hud').inert=true;$('#coach').hidden=true;
  el.className='won cleared over triumph';el.style.setProperty('--hue',at.hue);
  const xp=o.xp,was=xp-(o.gain??0);
  el.innerHTML=`<div class="panel"><small>${o.by} is destroyed${dangerOf(g)?` on ${helm.levelName(dangerOf(g))}`:''}</small><h1>The war is won</h1>${chief.war(g,lastAct,true)}${dayEnd()}${tree.harvest(g)}${reached(o,!!g.daily)}${helm.opened(o.opened)}${rankLine(xp,was)}${record?more(report('Your damage',record.score[0])+together(record.team[0])):''}${acts(g.daily?'Continue':'New game')}</div>`;
  const next=el.querySelector('.next');next.onclick=e=>{if(e.detail)once(e,650,true);g.daily?openDaily(next):askAgain(next);};dailyEnd(el);
  if(record)shipReport(record);
  if(record&&live)el.querySelector('.again').onclick=()=>replay();
  el.hidden=false;fillRank(el,was,xp);
  doze(el.querySelectorAll('.ends button,.roster button'),650);
}
// The one thing GoatCounter is told beside the visit: a new war was begun after
// one that had ended. Once for a page, and the game adds nothing to what the
// counter sends with a visit. Without the counter (no net, blocked, a browser
// that keeps nothing) the game goes on.
let toldAgain=false;
function playedAgain(){
  if(toldAgain)return;
  try{const c=window.goatcounter;if(!c?.count)return;toldAgain=true;c.count({path:'fleet-again',title:'Armada Fleet: a new war after one that ended',event:true});}catch{}
}
// A new fleet from the first battle on. The records stay.
function begin(who){
  goIn();if(g.daily)switchTo(campaign,true);
  if(g.over)playedAgain();
  g=R.anew(g,who);g.seen.install=true;
  fresh.clear();recent.clear();marks=chosen=null;save();closeSheet();home();board();
}
// The bar runs to the end when there is a new rank. The next screen shows it.
function fillRank(el,was,xp){
  const bar=el.querySelector('.rank'),up=rankOf(xp)>rankOf(was);
  setTimeout(()=>{bar.style.setProperty('--p',up?1:progress(xp));if(up)pop(bar.querySelector('.badge'));},still?0:550);
}
// A new rank gets the screen for itself, between the outcome and the cards.
function promote(from,to,then){
  // Once for each rank. In the next war the bar tells it.
  const seen=[g.seen,campaign.seen];if(to<=Math.max(...seen.map(s=>s.rank??0)))return then();
  for(const s of seen)s.rank=to;if(g.daily)saveOwn();save();
  const el=$('#result');el.className='promo';el.innerHTML=promotion(from,to);sound('power');
  const b=el.querySelector('.next');doze([b],450,()=>b.focus({preventScroll:true}));
  b.onclick=()=>then();
}
// ---- the map --------------------------------------------------------------
// Where the fleet goes next. Opens from the name of the battle, and by itself
// when there is a way to choose.
let ashore=0;
const unseen=()=>M.undecided(g)||raided();
// After a battle: the ships that fell, then the prize, then the refit, and from
// there the next hand and the map.
const onto=()=>{
  // What the enemy did in this round is seen before anything else comes.
  if(!still&&g.battle&&atlas.stirred(g.map)){home();hush();return chart(true,true);}
  if(R.down(g).length)return losses();
  if(g.gifts)return gifts();
  if(R.open(g)){if(g.battle)return overhaul();R.deal(g);marks=null;save();}
  home();begins(true);
};
function begins(arrive){
  if(unseen())openMap(arrive);else meet();
}
function openMap(arrive=false){
  if(busy)return;
  hush();unpick();if(chosen){chosen=null;change();}closeSheet();
  if(!g.battle){coach();return;} // the first battle needs no map
  chart();
  // A finger on its way to a card must not choose a system.
  if(arrive){const el=$('#map');el.inert=true;setTimeout(()=>{el.inert=false;},400);}
}
function shut(){if(at===0){kept();save();}clearPage(0);clearPage(1);at=2;busy=false;$('#yard').inert=false;drawPages();}
// The map from the refit, only to be looked at. The refit stays open below it, and
// nothing is chosen or has happened when it is closed again.
function glance(){
  const el=$('#map'),deck=$('#build');if(!R.open(g)||at!==0||!el.hidden)return;
  // The names of the pages go, and the list would be cut shorter.
  const y=deck.querySelector('.scroll').scrollTop;
  let run=0;hush();sight?.disconnect();deck.inert=true;el.hidden=false;el.className='look';drawPages();sound('place');
  atlas.show(el,g,{eyed:wished(),still:true,sound,ready,bill,save(){},forget(){run++;},
    // As many battles as for one hand, shared by some hands of the deck.
    chance(foe,tell,hands){const mine=run,b=R.met(foe);let n=0,sum=0,won=0;const all={ships:0,scrap:0,fell:[0]};for(const a of hands)chance(b,()=>mine===run&&!el.hidden,(p,fates)=>{sum+=p;const t=R.toll(g,fates,a);if(t){won+=p;all.ships+=p*t.ships;all.scrap+=p*t.scrap;t.fell.forEach((x,i)=>{all.fell[i]=(all.fell[i]??0)+p*x;});}if(++n===hands.length)tell(sum/n,won?{ships:all.ships/won,scrap:Math.round(all.scrap/won),fell:all.fell.map(x=>x/won)}:null);},a,undefined,150);},
    guard(e){if(e.detail)once(e,650,true);},
    orders(b,e){if(e.detail)once(e,650,true);openOrders(b);},
    chief(b,e){if(e.detail)once(e,650,true);openChief(b);},brief(f,b){openBrief(f,b);},
    plan(i){g.map.wish=[g.map.turn,i];eyed=null;save();toast(`Next: ${g.map.cells[i].name}. Shuffle first, for a new hand.`);},
    back(){clearPage(1);since=performance.now();drawPages();drawBuild();$('#build .scroll').scrollTop=y;$('#build .glance')?.focus({preventScroll:true});}},true,true);
}
// The map as it is now. peek: it is only pulled in, and may go back again.
// eyed is the place that was chosen when the deck was looked at in between.
let atlasNow=null,eyed=null;
// What was chosen from the refit for this very turn, if it can still be done.
const wished=()=>{const w=g.map?.wish;return Array.isArray(w)&&w[0]===g.map.turn&&M.orders(g).some(o=>o.to===w[1])?w[1]:null;};
function chart(peek=false,stirred=false){
  const el=$('#map');busy=true;$('#coach').hidden=true;$('#yard').inert=true;el.hidden=false;if(!peek)at=1;
  let run=0;
  atlasNow=atlas.show(el,g,{eyed:eyed&&eyed.map===g.map&&eyed.turn===g.map.turn&&eyed.n===g.battle?eyed.to:wished(),still,toast,sound,save,
    // What the button does next may be to send the fleet away.
    guard(e){if(e.detail)once(e,700,true);},
    // Attack comes to lie where the button was. After a stroke it answers at once.
    leave(){turn(2,()=>{ashore=performance.now()+450;if($('#sheet').hidden)$('.where').focus({preventScroll:true});});},
    menu(){shut();draw();openMenu();},ready,bill,
    away(b){openAway(b);},
    orders(b,e){if(e.detail)once(e,650,true);openOrders(b);},
    chief(b,e){if(e.detail)once(e,650,true);openChief(b);},brief(f,b){openBrief(f,b);},
    // Into the battle that was chosen, with the pictures or without them.
    fight(){shut();if(R.all(g).length){draw();return attack();}board();ashore=performance.now()+450;coach();},
    settle(){shut();if(!R.all(g).length)R.auto(g,false);draw();if(excess())return attack();busy=true;fought=asked();asWas=structuredClone(g);R.noted(g);const e=R.enemy(g),record=fight(R.fleet(g),e,{log:true,seed:seed()});record.at={...M.target(g)};settle(record,e);},
    visit(){shut();visit();},
    // The round is over: the deck is open, and then there is another hand. The map
    // shows first what both sides did.
    turned(){g.unplayed=1;R.regroup(g);marks=null;lastOdds=null;save();},
    rest(){shut();onto();},stirred:stirred&&(()=>{shut();onto();}),
    // The chance of a fleet against somebody, as long as the map is open.
    chance(foe,tell,fleet){const mine=run;if(R.over(g))return tell(-R.over(g));chance(R.met(foe),()=>mine===run&&!el.hidden,(p,fates)=>tell(p,R.toll(g,fates,fleet)),fleet);},
    forget(){run++;}},peek);
  drawPages();return atlasNow;
}
// A place without a battle. It fills the screen until the fleet flies on, also
// when the game is closed in between.
function visit(){
  const s=W.arrive(g),el=$('#result');busy=true;g.unplayed=1;save();
  $('#yard').hidden=false;$('#yard').inert=true;$('#coach').hidden=true;el.hidden=false;
  const put=(html,cls)=>{el.className=`visit ${cls}`;el.innerHTML=html;el.querySelector('.panel').scrollTop=0;
    doze(el.querySelectorAll('button:not([disabled])'),350);};
  const leave=(was,said)=>{const {free}=g.map.stop;delete g.map.stop;if(free)R.settled(g);else{R.regroup(g);marks=null;lastOdds=null;}save();const on=()=>{onto();if(said)toast(said);};if(was!==undefined&&rankOf(g.xp)>rankOf(was))promote(rankOf(was),rankOf(g.xp),on);else on();};
  const on=(q,f)=>{const b=el.querySelector(q);if(b)b.onclick=f;};
  const show={
    yard(){
      const {fleet,hand}=shop.owned(g),list=[...fleet,...hand].filter(c=>R.price(g,c)<Infinity),ships=R.deck(g);
      put(stops.yard({cards:list.length,retire:R.canRetire(g)}),'yard');
      on('.next',()=>leave());
      on('.improve',()=>{put(stops.pickOne('Improve one card',list,c=>cardFace(c.kind,c.level,{id:c.id,mods:modsOf(c),hurt:c.hurt})),'yard');on('.next',show.yard);
        for(const b of el.querySelectorAll('.shelf .card'))b.onclick=()=>{const c=list[+b.dataset.i];if(c.flag)g.flag.level++;else c.level++;sound('power');toast(`${cards[c.kind].name} is now level ${(c.flag?g.flag:c).level}.`);leave();};});
      on('.retire',()=>{put(stops.pickOne('Retire one ship',ships,deckFace,'It leaves your deck for good. Its modules stay.'),'yard');on('.next',show.yard);
        for(const b of el.querySelectorAll('.shelf .card'))b.onclick=()=>{const c=ships[+b.dataset.i];R.retire(g,c,true);sound('power');toast(`${cards[c.kind].name} retired. ${R.deck(g).length} ships in your deck.`);leave();};});
    },
    trade(){
      const spare=W.wanted(g),read=c=>()=>toast(`${cards[c.kind].name}: ${ionSaid(fill(cards[c.kind].text,c.kind,c.level))}`),y=el.querySelector('.panel')?.scrollTop??0;
      put(stops.trader(s.stock,spare,g.scrap,cardFace),'trade');el.querySelector('.panel').scrollTop=y;
      for(const b of el.querySelectorAll('.buy')){const x=s.stock[+b.dataset.i];press(b,read(x));b.onclick=()=>{
        const c=W.buy(g,+b.dataset.i);if(!c){toast(`You need ${W.priced(x)-g.scrap} more scrap.`);return;}
        fresh.add(c.id);sound('fit');save();show.trade();};}
      for(const b of el.querySelectorAll('.sell')){const c=spare[+b.dataset.i];press(b,read(c));b.onclick=()=>{W.sell(g,c);sound('power');save();show.trade();};}
      on('.next',()=>leave());
    },
    dock(){
      put(stops.dock(g,c=>cardFace(c.kind??'flagship',c.level,{id:c.id,slots:null,hurt:c.hurt})),'dock');
      const go=mend=>()=>{W.dock(g,mend);sound('power');toast(mend?'Every ship is whole again.':`+${W.queuePay(g)} scrap.`);leave();};
      on('.mendall',go(true));on('.queue',go(false));
    },
    wreck(){
      put(stops.wreck(s,g,cardFace),'wreck');
      on('.search',e=>{if(e.detail)once(e,450,true);const got=W.search(g);if(!got)return;if(got.card)fresh.add(got.card.id);sound(got.won?'power':'place');save();show.wreck();});
      on('.next',()=>leave());
    },
    event(){
      const say=()=>{const c=s.done.card&&R.card(g,s.done.card.id);put(stops.outcome(W.events[s.event].title,s.done,(kind,level,o)=>cardFace(kind,level,{...o,own:true,mods:c?modsOf(c):[]})),'event');on('.next',()=>leave(s.was));};
      if(s.done)return say();
      put(stops.happening(s.event,g),'event');
      for(const b of el.querySelectorAll('.deals button'))b.onclick=e=>{s.was=g.xp;const d=W.choose(g,+b.dataset.i);if(!d)return;if(d.card)fresh.add(d.card.id);sound(d.won?'power':'place');save();
        // What was promised needs no page of its own. A gamble and a new card do.
        if(!d.sure||d.card)return say();
        if(e.detail)once(e,650,true);leave(s.was,`${d.scrap?`${d.scrap>0?'+':'−'}${Math.abs(d.scrap)} scrap. `:d.xp?`+${d.xp} to your rank. `:''}${d.say}`);};
    }
  };
  draw();show[s.kind]();
}

// Who waits at the end of the sector, so that the pick can answer it.
function ahead(){
  const e=R.enemy(g),of=row=>(u,i)=>`<button class="k${cards[u.kind].rank??0}" data-row="${row}" data-i="${i}" aria-label="${[`Enemy ${cards[u.kind].name}`,...u.modules.map(m=>cards[m.kind].name)].join(', ')}">${vessel(u.kind,{side:1,family:e.family,light:e.light,level:u.level})}<em>${u.modules.map(m=>icon(m.kind)).join('')}</em></button>`;
  return `<div class="ahead" style="--light:${e.light}"><small>${atlas.comes(M.realm(g),e.name)}</small><div class="who">${[[e.flag].map(of('flag')),e.front.map(of('front')),e.back.map(of('back')),e.wings.map(of('wings'))].flat().join('')}</div></div>`;
}
// What is left of the battle behind the prizes makes room for what is looked at.
function makeRoom(){if(!live)return;leave();lastOdds=null;$('#yard').hidden=false;draw();}
// One of them, before a card is picked. Closing it leads back to the same pick.
function lookAhead(b){
  if($('#result .taken'))return;
  makeRoom();
  b.focus({preventScroll:true});
  inspectFoe({side:1,row:b.dataset.row,i:+b.dataset.i});
}
// Two rounds: a ship, then a module.
function losses(){
  const el=$('#result');makeRoom();busy=true;$('#yard').inert=true;el.className='losses';el.innerHTML=pack.losses(g,deckFace);el.hidden=false;
  const again=(f,c,e)=>{if(e?.detail)once(e,450,true);const p=f(g,c);if(p===false)return false;sound('power');save();if(!R.down(g).length)onto();else losses();return true;};
  doze(el.querySelectorAll('button'),450);
  for(const row of el.querySelectorAll('.fallen>div')){
    const c=R.card(g,+row.dataset.id),fix=row.querySelector('.rebuild');
    fix.onclick=e=>{if(!again(R.rebuild,c,e))refuse(fix,`You need ${R.rebuildPrice(g,c)-g.scrap} more scrap.`);};
    row.querySelector('.leave').onclick=e=>again(R.letGo,c,e);
  }
  const every=el.querySelector('.all');
  // The rest at once, when one or two of them were worth it.
  const none=el.querySelector('.none');if(none)none.onclick=e=>{if(e.detail)once(e,650,true);R.salvaged(g);sound('power');save();onto();};
  if(every)every.onclick=e=>{if(e.detail)once(e,650,true);const l=R.down(g),sum=l.reduce((n,c)=>n+R.rebuildPrice(g,c),0);if(sum>g.scrap)return refuse(every,`You need ${sum-g.scrap} more scrap. Let one go first.`);for(const c of l)R.rebuild(g,c);sound('power');save();onto();};
}
// Another rule for the rest of the game, or none.
function creed(){
  const el=$('#result'),list=g.gifts.doctrines;busy=true;el.className='gifts creed';$('#yard').inert=true;
  el.innerHTML=`<div class="panel" role="dialog" aria-modal="true" aria-labelledby="creed-title"><h1 id="creed-title" tabindex="-1">Choose a doctrine</h1><p class="cmdline">It changes a rule for the rest of this game</p><div class="creeds">${list.map(k=>builds.creed(k,true)).join('')}</div><div class="other"><button class="pass"><span>None of them</span></button></div></div>`;
  el.hidden=false;
  el.querySelector('h1').focus({preventScroll:true});
  doze(el.querySelectorAll('button'),450);
  const go=async(b,k,e)=>{
    if(el.querySelector('.taken'))return;if(e.detail)once(e,700,true);
    b.classList.add('taken');sound(k?'power':'fit');R.adopt(g,k);save();
    await wait(still?80:430);onto();
  };
  for(const b of el.querySelectorAll('.creeds button'))b.onclick=e=>go(b,b.dataset.k,e);
  const none=el.querySelector('.pass');none.onclick=e=>go(none,null,e);
}
// Not async: what goes wrong here has to reach safely().
function gifts(turned=false){
  if(g.gifts.doctrines)return creed();
  const el=$('#result'),{picks,level}=g.gifts;R.suited(g);for(const k of R.firsts)if(picks[0].includes(k))g.seen[k]=true;save();
  const list=picks[0],ships=typeof list[0]==='object',then=picks.length>1,more=then&&typeof picks[1][0]==='object',sooner=R.moduleIn(g);busy=true;
  el.className='gifts';$('#yard').inert=true;
  el.innerHTML=`<div class="panel"><h1>Pick a ${ships?'ship':'module'}</h1><div class="three"></div>${ships?`<p class="cmdline">It comes in your next hand</p><p class="later">${then?`After this you pick ${more?'one more ship':'a module'}`:`Next module pick: after an elite, the boss or ${sooner===1?'your next win':`${sooner} more wins`}`}</p>`:g.seen.hold?'':'<p class="cmdline">Hold one to see it work</p>'}${builds.legend(g,list.map(x=>ships?[x.kind,...(x.mods??[])]:[x]))}${pack.census(g)}<div class="other">${ships?`<button class="pass"><span>Take none<b>${scrap}+${R.passPay(g)}</b></span><small>${more?'Only the next picks':then?'Only the module pick':'No ship, no modules'}</small></button>`:''}${ships&&g.battle>2?`<button class="redraw ${R.redrawPrice(g)>g.scrap?'poor':''}">${icon('dice')}Other cards<b>${scrap}${R.redrawPrice(g)}</b><em>of ${g.scrap}</em></button>`:''}</div>${ahead()}</div>`;
  const next=()=>{picks.shift();if(!picks.length)g.gifts=null;save();};
  const pass=el.querySelector('.pass');
  if(pass){doze([pass],450);pass.onclick=e=>{if(el.querySelector('.taken'))return;if(e.detail)once(e,650,true);R.pass(g);sound('power');next();onto();};}
  const other=el.querySelector('.redraw');
  if(other)other.onclick=e=>{
    if(tooSoon(e))return;wary();
    const p=R.redrawPrice(g);if(el.querySelector('.taken'))return;if(!R.redraw(g))return refuse(other,`You need ${p-g.scrap} more scrap.`);
    save();sound('deal');
    // The three turn over one after another, and others come up in their places.
    [...three.children].map(b=>[b,b.getBoundingClientRect()]).forEach(([b,r],i)=>flipOut(b,r,i*70));gifts(true);el.querySelector('.redraw').focus({preventScroll:true});
  };
  const three=el.querySelector('.three'),deck=el.querySelector('.census');
  deck.onclick=e=>{if(three.classList.contains('taken'))return;if(e.detail)once(e,450,true);makeRoom();openPack(0,deck);};
  {const b=el.querySelector('.sums');if(b)b.onclick=e=>{if(three.classList.contains('taken'))return;if(e.detail)once(e,450,true);makeRoom();openCombos(b);};}
  for(const b of el.querySelectorAll('.ahead .who button')){b.onclick=()=>lookAhead(b);press(b,()=>lookAhead(b));}
  el.hidden=false;
  for(const x of list){
    const {kind,mods=[]}=ships?x:{kind:x};
    const b=make(`<button class="card big r${cards[kind].rarity} t-${cards[kind].type}">${cardFace(kind,ships?x.level:level,{big:true,mods:mods.map(kind=>({kind,level:x.level}))})}</button>`);
    b.onclick=async e=>{
      if(b.parentNode.classList.contains('taken'))return;
      // The module comes to lie where the ship was.
      if(e.detail)once(e,700,true);
      three.classList.add('taken');b.classList.add('taken');sound('fit');
      R.give(g,kind,ships?x.level:level,mods);for(const id of g.fresh)fresh.add(id);
      next();
      await wait(still?80:430);
      onto();
    };
    if(cards[kind].type==='module')press(b,()=>{if(!three.classList.contains('taken'))openModule({kind,level});});
    three.append(b);
    if(turned){b.append(make('<span class="new">new</span>'));arrive(b,(three.children.length-1)*70);}
  }
}
// The lights of the fleet, wherever it is drawn.
function paint(){const l=lightOf(g.records);R.me.light=l;tint(l);root.style.setProperty('--me',l);}
function home(){
  paint();turner.finish();
  if(!$('#hud').hidden)leave();
  $('#hud').classList.remove('over');
  $('#result').hidden=true;$('#yard').hidden=false;shut();lastOdds=null;
  $('#hand').scrollLeft=0;draw();
}
// ---- the title ------------------------------------------------------------
// The game stands ready beneath it, and what it has to say waits until the player goes in (welcome).
const whereNow=()=>{const m=M.realm(g);return g.daily?`Daily run, ${D.short(g.daily)}`:sector(m.i,m.pic).title;};
function titleWords(){
  const begun=!!(g.battle||g.fight||campaign.records.fights),danger=dangerOf(g);
  return {go:begun?'Continue':'Play',where:!begun?'':g.over?g.daily?'The daily run is over':'The war is over':whereNow()+(danger&&!g.daily?` · ${helm.levelName(danger)}`:''),
    daily:helm.statusOf(diary),able:T.affords(campaign.records)?T.cores(campaign.records):0};
}
// The player's own ships fly there, whole again: the ones on the board, and then the best of the deck.
function parade(){
  const f=structuredClone(R.fleet(campaign)),on=new Set([...f.front,...f.back,...f.wings].filter(Boolean).map(u=>u.id));
  const rest=R.deck(campaign).filter(c=>!on.has(c.id)).sort((a,b)=>(cards[b.kind].rank??0)-(cards[a.kind].rank??0)||b.level-a.level);
  const next=wing=>{const i=rest.findIndex(c=>!cards[c.kind].rank===wing);return i<0?null:rest.splice(i,1)[0];};
  for(const [row,wing] of [[f.front,false],[f.back,false],[f.wings,true]])for(let i=0;i<row.length;i++){const c=row[i]??next(wing);row[i]=c&&{kind:c.kind,level:c.level,id:c.id,modules:row[i]?.modules??[],slot:i,hurt:0};}
  f.flag.hurt=0;return f;
}
// fresh: the page has just been opened, and the game has something to say first.
function toTitle(fresh=false){
  hush();$('#coach').hidden=true;
  front=title(root,{poster,still,words:titleWords,fleet:parade,ready:awake,on:{
    play(b,e){if(e.detail)once(e,650,true);play();},
    war(b,e){if(e.detail)once(e,650,true);askAgain(b);},
    daily(b,e){if(e.detail)once(e,650,true);openDaily(b);},
    codex(b,e){if(e.detail)once(e,650,true);openCodex();},
    tree(b,e){if(e.detail)once(e,650,true);openTree(b);},
    records(b,e){if(e.detail)once(e,650,true);openRecords();},
    settings(b,e){if(e.detail)once(e,650,true);openMenu();}}});
  front.fresh=front.due=fresh;if(!fresh)front.focus();
}
// Off the title, into whatever game is there now.
function goIn(){if(!front)return;const was=front;front=null;was.leave();awake();}
// The first time on this page the game has something to say.
function enter(){shown(()=>{paint();welcome();});inherited();}
function play(){
  const {fresh,due}=front;goIn();closeSheet();
  if(fresh)enter();else if(due)welcome();else coach();
}
// Whoever played the first version hears once what became of it.
function inherited(){
  if(adrift||g.battle||g.seen.old||!(()=>{try{return !!localStorage.getItem(before1);}catch{}})())return;
  const el=$('#sheet');
  el.innerHTML=`<div class="panel menu"><button class="x round" aria-label="Close">${icon('close')}</button><h2>Your ships are a deck now</h2>
    <p>Each battle deals you a new hand of ships. This is a new game, so you begin with a new deck.</p><p>Your old fleet is safe and plays on in the first version.</p>
    <div class="acts"><a class="old" href="./v1/">First version</a><button class="next">Play</button></div></div>`;
  el.querySelector('.x').onclick=el.querySelector('.next').onclick=()=>{g.seen.old=true;save();closeSheet();coach();};
  opened();
}
// The rest of the page is built when the title has what it needs, or when the player goes in.
let waiting=[];
const after=f=>waiting?waiting.push(f):f();
function awake(){const l=waiting??[];waiting=null;for(const f of l)f();}
// ---- back again -----------------------------------------------------------
function welcome(){
  // What happened is told when the player goes in.
  if(front){front.tell();front.due=true;return;}
  if(g.over){if(!busy){$('#yard').hidden=false;draw();gameOver();}return;}
  const got=R.salvage(g,Date.now()),paid=`Your systems paid ${got} scrap while you were away.`;
  if(g.fight&&!busy){const had=g.fight;delete g.fight;
    // It began under other rules, and could end in another way. The fleet stands as it stood before it.
    if(!had.old&&had.rule!==rules){if(got>=3)g.scrap+=got;save();draw();toast('The game has been updated. The battle is still ahead of you');return;}
    if(!needed()&&!M.undecided(g)&&(had.old||!excess())){
      // It is paid before the battle goes on. The battle saves, and nobody would ask for it again.
      g.scrap+=got>=3?got:0;draw();const on=attack(null,had);
      // It closes what is open first, and the line with it.
      if(got>=3)toast(paid);
      return on;}}
  // In the middle of something the scrap just arrives.
  if(busy||g.gifts||g.spent){
    if(got>=3){g.scrap+=got;save();drawTop();if(!$('#build').hidden){if($('#sheet').hidden)drawBuild();else stale=true;}toast(paid);}
    if(!busy){busy=true;$('#yard').hidden=false;draw();onto();}
    return;
  }
  // Nor does it close what the player is reading, or take a ship out of the hand.
  if(!$('#sheet').hidden||rolling||grip.id!==null){if(got>=3){g.scrap+=got;save();drawTop();toast(paid);}return;}
  if(g.map?.stop){g.scrap+=got;visit();return;}
  draw();
  if(got<3){save();begins();return;}
  busy=true;g.scrap+=got;save();
  const el=$('#result');el.className='away';$('#yard').inert=true;
  el.innerHTML=`<div class="panel"><h1>Welcome back</h1><p>Your systems paid while you were away.</p><p class="gain">${scrap}<b>+${got}</b></p><button class="next">Collect</button></div>`;
  el.hidden=false;
  el.querySelector('.next').onclick=()=>{sound('power');home();pop($('#purse'));begins();};
}

$('#go').onclick=attack;
$('#line').onclick=()=>{if(busy)return;if(M.undecided(g))turn(1);else openWhy();};
own.addEventListener('pointerleave',()=>{if(previewing)plainLinks();});
own.addEventListener('pointerover',e=>{if(e.pointerType==='mouse'&&chosen&&grip.id===null)preview(e.target.closest('.seat'));});
$('#skip').onclick=skip;
const toggleHold=()=>{
  if(live?.replay&&stage3d.paused&&stage3d.t>=lasts(live.w)-.05)stage3d.seek(0);
  stage3d.hold(!stage3d.paused);
};
$('#hold').onclick=toggleHold;
$('#fly').onclick=()=>stage3d.fly(!stage3d.free);
// Free Space after a click in the HUD, but keep focus if Done just gave
// it back to the row that opened the replay.
$('#hud').addEventListener('click',e=>{if(e.detail&&e.currentTarget.contains(document.activeElement))document.activeElement.blur();});
$('#fast').onclick=()=>{speed=speed===1?2:1;$('#fast').textContent=speed+'×';$('#fast').classList.toggle('on',speed===2);stage3d.rate(speed);pop($('#fast'));};
function toggleSound(){
  g.sound=!g.sound;save();drawTop();
  if(stage3d&&(stage3d.audio.status()!=='off')!==g.sound)stage3d.audio.toggle().catch(()=>{});
}
// The loudspeaker at the top is everything at once.
$('#site').onclick=e=>{if(busy)return;if(e.detail)once(e,650,true);openBrief(null,$('#site'));};
$('#deed').onclick=e=>{if(busy)return;if(e.detail)once(e,650,true);openChief($('#deed'));};
$('#mute').onclick=()=>{const on=!(g.sound||g.music);g.music=on;if(g.sound!==on)toggleSound();save();drawTop();tune();};$('#menu').onclick=()=>{if(!busy)openMenu();};$('#purse').onclick=$('#command').onclick=()=>{if(busy||grip.dragged)return;if(pages().length)turn(0);else toast('Every battle you win pays scrap.');};$('.where').onclick=$('#ways').onclick=()=>turn(1);$('#install').onclick=install;
root.addEventListener('pointerdown',e=>{
  if(!$('#sheet').hidden&&!docked&&!e.target.closest('#sheet.codex,#sheet.records,#sheet.pack,.swap,.panel,.ship,#go,#line,#menu,#purse,#command,#build')){closeSheet();coach();}
  // Putting a card down can reveal the tools under this very finger.
  if((picked||chosen)&&e.target.closest('#deck.hasTools .bar')&&!e.target.closest('button'))once(e,450,true);
  // An empty place may be where the ship is to go (tapSeat).
  if(picked&&!e.target.closest('.ship,#sheet,.own .seat')){unpick();coach();}
  if(rolling&&!e.target.closest('#deck,.own .seat:not([data-seat=flag])'))roll(false);
  // A tap beside everything puts the picked card down.
  // Not one that turns the page: it goes along.
  dropped=null;if(chosen&&grip.id===null&&!e.target.closest('.seat,.card,#more,#pages')){dropped=chosen;chosen=null;change();}
});
let dropped=null;
const turner=pager(root,{still,leaf(to){const s=leaf(to);if(s&&dropped&&!chosen&&at===2){chosen=dropped;mark();}return s;}});
noThrow(root);
// While the map glides its buttons pass under the finger. The second tap of a
// double tap on "Fleet" hit Attack that way.
// Between the two pages of the deck the title and the buttons below lie still, and answer.
root.addEventListener('click',e=>{if(turner.turning&&root.matches('.within')&&e.target.closest('#build>:is(header,footer)'))return turner.finish();if(turner.turning&&!e.target.closest('#pages')){e.stopImmediatePropagation();e.preventDefault();}},true);
// The arrows do the same where nothing else wants them.
addEventListener('keydown',e=>{
  // Right after the deal nothing has the focus, and the map takes its keys all the same.
  if(document.activeElement===document.body&&!live&&!front&&!$('#map').hidden&&!$('#map').inert&&$('#sheet').hidden&&$('#result').hidden&&atlasNow?.steer(e))return;
  const dir={ArrowLeft:-1,ArrowRight:1}[e.key];
  if(!dir||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||live||front)return;
  if(atlasNow?.playing&&$('#sheet').hidden&&$('#result').hidden){e.preventDefault();return atlasNow.skip();}
  const list=pages();if(!list.length||!$('#sheet').hidden||!$('#result').hidden||at===2&&busy||e.target.closest?.('input'))return;
  e.preventDefault();turner.finish();let i=list.indexOf(spot())+dir;if(list[i]===1&&shutIn(spot(),1))i+=dir;if(i in list)turn(list[i]);
});
let wide=innerWidth;
addEventListener('resize',()=>{
  broad=innerWidth;
  // The words above the ships break in other places now.
  {const d=$('#build .damage');notice=0;if(d){d.style.removeProperty('min-height');notice=d.offsetHeight;}}
  // The screen was turned: what lay under the finger is somewhere else now.
  if(wide!==innerWidth){wide=innerWidth;grip.stop?.();}
  // A daily run that can not be shown is on its way out (safely).
  if(!here)return;
  turner.finish();tell();if(!$('#yard').hidden&&!busy){if(grip.id===null)redraw();else grip.ended=()=>{grip.ended=()=>{};if(!$('#yard').hidden&&!busy)redraw();};}coach();room();});
// Not under a ship on its way: the place it is over would be gone.
function redraw(){drawFoes();drawOwn();showPick();}
document.addEventListener('visibilitychange',()=>{if(!here)return;turner.finish();if(document.hidden){keepFight();save();}else welcome();});
// Restore lies where Attack is on the page that follows. A second tap, or a finger
// that was slow, is not an order to the game that has just come back.
if(restored?.fresh){
  const taps=['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click'],hold=e=>{e.stopImmediatePropagation();if(e.cancelable)e.preventDefault();};
  root.classList.add('settling');for(const k of taps)addEventListener(k,hold,{capture:true,passive:false});
  setTimeout(()=>{for(const k of taps)removeEventListener(k,hold,{capture:true});root.classList.remove('settling');},700);
}
if(B.pending(shelf))unfinished();
else{
  // An address with ?play goes straight in, as the checks do.
  const straight=new URLSearchParams(location.search).has('play');
  claim();if(straight)enter();else{shown(paint);if(!adrift)toTitle(true);}
}
if(!front)awake();
// The page is new, so it says what happened.
if(restored)setTimeout(()=>toast(restored.failed?'That backup can not be opened here. Your game is as it was.':'Backup restored.'),500);
// The ships of this screen first.
// A phone can be out of graphics memory for a while, so it is tried again.
let patience=500;
function moor(){
  // It can fail before the dock is here to hear of it.
  let worker=null;try{worker=new Worker(new URL(BERTH,import.meta.url),{type:'module'});worker.onerror=()=>{worker=null;};}catch{}
  import('./dock.js').then(m=>{ships3d=m.dock(root,{still,worker,sky:overhead,onlost:()=>setTimeout(moor,500)});patience=500;})
    .catch(e=>{console.error(e);worker?.terminate();setTimeout(moor,patience);patience=Math.min(20000,patience*2);});
}
after(moor);
// Then the sky behind them. Without it, and until it is there, a picture of the
// same sector is seen.
let night=1500;
function dawn(){
  let c=$('#backdrop canvas');if(c.dataset.used){const n=document.createElement('canvas');c.replaceWith(n);c=n;}c.dataset.used=1;
  import('./backdrop.js').then(m=>{heavens3d=m.backdrop(c,{still,onlost:()=>{heavens3d=null;setTimeout(dawn,night=Math.min(60000,night*2));},
    seen:()=>!$('#yard').hidden&&!$('#yard').classList.contains('leaving')&&(at<2||$('#sheet').hidden)});if(overhead)heavens3d.set(overhead);}).catch(e=>console.error(e));
}
after(()=>setTimeout(dawn,900));
// The battle engine is large. It comes while the first card is being placed.
// After that everything is kept for playing without a connection.
after(()=>setTimeout(()=>theatre().catch(()=>{}).then(()=>navigator.serviceWorker?.register(base+'sw.js')).catch(()=>{}),250));
window.fleetGame={rules,get state(){return g;},set state(v){g=v;delete g.fight;if($('#hud').hidden){begun++;starfield.run(false);$('#jump').hidden=true;$('#yard').classList.remove('leaving');}save();home();},get theatre(){return stage3d;},get dock(){return ships3d;},get backdrop(){return heavens3d;},get live(){return live;},get title(){return front;},music,attack,skip,home,
  // For the checks: the fleet is heading for a battle of this kind, or has come
  // to a place without one.
  to(kind,of=1,level){if(g.map&&kind!=='boss'&&!M.open(g.map).some(i=>i!==M.boss(g.map)))delete g.map;const m=M.realm(g),i=kind==='boss'?M.boss(m):M.open(m).find(i=>i!==M.boss(m))??M.boss(m),c=m.cells[i];delete m.stop;m.raids=[];
    if(['yard','dock','trade','wreck','event'].includes(kind)){Object.assign(c,{kind,used:false});delete c.guard;M.land(g,i);save();home();visit();return;}
    if(kind==='boss')Object.assign(m.chief.guard,{level});else{c.n=g.battle;Object.assign(c,{kind,guard:{n:c.n,kind,of,level}});}M.aim(g,i);save();home();},
  sail(){if(g.battle&&(M.undecided(g)||!g.map.aim.raid&&M.target(g).n!==g.battle))this.to(g.battle%7===6?'boss':'fight');},M,T,R:{...R,typeOf:k=>cards[k].type},map:()=>{shut();openMap();},build:()=>{shut();openBuild();},get page(){return spot();},
  odds:()=>odds(R.fleet(g),R.enemy(g),200)};
