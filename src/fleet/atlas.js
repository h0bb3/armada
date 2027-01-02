import {cards} from './cards.js';
import {sector} from './career.js';
import {icon,scrap} from './icons.js';
import {vessel,plate,hullLeft} from './vessels.js';
import {threatOf,nameOf,answers} from './threat.js';
import {groundOf,taskOf,oddsOf} from './sites.js';
import {shapes} from './charts.js';
import * as R from './rules.js';
import * as M from './realm.js';
import {pressOf} from './hand.js';
import {chip} from './commission.js';
import {last as end} from './career.js';
import {goods,priced} from './way.js';
import {lens} from './lens.js';

// The map of a sector on the screen. What touches is next to each other, so there
// are no lines. A tap on a system tells what it would lead to, and the button does
// it. realm.js has the rules and game.js opens the map.
const turns=n=>`${n} ${n===1?'turn':'turns'}`;
// What the boss is about, in the same words everywhere.
export const comes=(m,name)=>{
  const n=M.toGo(m),way=M.route(m),to=way.at(-1);
  if(!n)return `${name} has caught you`;
  if(m.chief.rest)return `${name} sets out in ${turns(m.chief.rest)}`;
  if(to===undefined||to===m.at)return n===1?`${name} comes for you next`:`${name} is ${turns(n)} away`;
  return way.length===1?`${name} ${M.stage(m)==='hunt'?'burns':'takes'} ${m.cells[to].name} next`:`${name} strikes in ${turns(Math.min(n,way.length))}`;
};
export const going=m=>{
  const what=M.stage(m),n=M.spared(m);
  return what==='hunt'?'It hunts you, one system a turn, and burns every system it takes.':`${what==='gather'?`It gathers its fleet and sets out in ${turns(m.chief.rest)}. Then it`:'It'} moves one system a turn and takes your closest ones back. After ${n}${what==='gather'?'':' more'} ${n===1?'system':'systems'} it hunts you, and burns what it takes.`;
};
export const places={
  home:{icon:'home',name:'Home',text:'Your base. It can not be taken.'},
  fight:{icon:'hit',name:'Battle',text:'A ship for your deck.'},
  elite:{icon:'elite',name:'Elite',text:'Better cards and more scrap.'},
  yard:{icon:'wrench',name:'Shipyard',text:'Improves one card, or lets a ship retire for free.'},
  dock:{icon:'dock',name:'Repair dock',text:'Repairs your whole fleet for free, or sells its place in the queue.'},
  wreck:{icon:'wreck',name:'Wreck',text:'Three rooms to search. Each has more to find, and may be a trap.'},
  trade:{icon:'trade',name:'Trader',text:'Sells ships and modules. Buys modules you do not need.'},
  event:{icon:'event',name:'Unknown',text:'Something out there. It may help, or hurt.'},
  boss:{icon:'boss',name:'Boss',text:'Take it and the act is won.'}
};
// Where a battle is fought and what it is about, in two short lines. Nothing for a
// plain one. A tap on them tells all of it (brief in game.js).
const special=f=>[taskOf(f),groundOf(f)].filter(x=>x.key);
export const site=f=>{const l=special(f);return l.length?`<button class="site" aria-label="${l.map(x=>`${x.name}. ${x.say(x)}`).join('. ')}. More about it">${l.map(x=>`<span>${icon(x.icon)}<b>${x.name}</b><small>${x.brief(x)}</small></span>`).join('')}${icon('more')}</button>`:'';};
const good=t=>`<p class="plus">${icon('up')}<span>${t}</span></p>`,bad=t=>`<p class="minus">${icon('down')}<span>${t}</span></p>`,flat=t=>`<p>${icon('more')}<span>${t}</span></p>`;
export const told=list=>list.map(([ok,t])=>(ok===null?flat:ok?good:bad)(t)).join('');
const percent=p=>`${Math.round(100*p)}%`,mood=p=>p<.4?'low':p<.65?'mid':'high';
// Known chances, so that a second look at the map is not a second wait.
const known=new Map(),tolls=new Map();
// What a victory would cost, in a few words: ships first, then what the repairs take.
// How many ships fall in eight victories of ten. The average alone said "a ship" before a
// battle that took four.
export function price(t){
  if(!t)return '';
  const least=q=>{let sum=0;return Math.max(0,t.fell.findIndex(x=>(sum+=x)>q));},a=least(.1),b=least(.9-1e-9);
  return !b?t.scrap?`${t.scrap} scrap to mend`:'hardly a scratch':a===b?b===1?'lose a ship':`lose ${b} ships`:a?`lose ${a}–${b} ships`:b===1?'may lose a ship':`lose up to ${b} ships`;
}
// From here on its way to you is a way round what it can not cross.
const detour=10;
// One of the small arrows along the way of the boss.
const pointer='<svg class="i pointer" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.500L21 12L5 20.500L9 12z"/></svg>';
let last=null; // where the fleets stood when the map was last seen

// One more with every order, also with a retreat, which is no turn of its own.
const given=m=>m.turn+(m.trail?.length??0);
// Whether the enemy has moved since the map was seen, as it does after a battle.
export const stirred=m=>!!m&&last?.cells===m.cells&&last.given!==given(m)&&(last.chief!==M.boss(m)||!!m.fell?.length);
// peek: it is only pulled in from the side, and what is new stays new until enter().
// look: from the refit, to plan ahead. There are no orders, and nothing is changed.
// There is no hand yet, so the chances are those of the whole deck, over some hands
// of it.
export function show(el,g,ui,peek=false,look=false){
  const m=M.realm(g),drawn=m.cells,at=i=>m.cells[i],s=sector(m.i,m.pic);
  const pending=M.pressed(m),came=M.cornered(m),seen=()=>last?.i===m.i&&last.cells===m.cells;
  const chief=()=>M.boss(m),foeAt=i=>M.guardAt(m,i),hunting=()=>M.stage(m)==='hunt';let playing=false;
  // With nothing left but to wait, the map opens on that: it is an order like any other
  // and it was only told on your own system, where nobody looked (Tobias, 29 December 2026).
  const here=at(m.at)?.own?m.at:M.home(m),only=!look&&!pending&&M.stranded(g);
  let sel=look?ui.eyed??null:only?here:m.aim?.to??ui.eyed??null;
  let won=m.won??[],fell=m.fell??[],news=m.news;
  const enter=()=>{if(!pending)m.aim=null;delete m.won;delete m.fell;m.news=[];ui.save();};
  if(!peek)enter();
  // Half a system to the right in every second row.
  const spot=c=>[c.c+(c.r%2)/2,c.r*.75],xs=m.cells.map(c=>spot(c)[0]),x0=Math.min(...xs),across=Math.max(...xs)-x0+1,down=Math.max(...m.cells.map(c=>c.r))*.75+1;
  const place=c=>{const [x,y]=spot(c);return `--x:${x-x0};--y:${y}`;};
  // The arrow before it tells what the arrows on the map are, whatever else the panel is about.
  const about=()=>(!pending&&M.route(m).length>1?pointer:'')+comes(m,s.boss).replace(/^The /,'<u>The </u>');
  el.innerHTML=`<header class="plan"><div><p class="act"><b>${s.act}</b><span>${about()}</span></p><h2>${s.title}${chip(g)}</h2><button class="chief" title="Your power against ${s.boss}. 100 is an even fight">${icon('boss')}<b>Your power</b><span class="bar"><i></i></span><em></em><small>/ 100</small>${icon('more')}</button><p class="state"></p></div>${look?`<button class="menu round" aria-label="Back to Refit">${icon('close')}</button>`:`<button class="menu round" aria-label="Menu">${icon('menu')}</button>`}<button class="scope round"></button></header>
    <div class="field"><i class="beyond" aria-hidden="true">${icon('up')}</i><div class="cells" style="--across:${across};--down:${down}"></div></div>
    <footer><div class="choice" aria-live="polite"></div><p class="basis"></p><div class="both"></div></footer>`;
  const field=el.querySelector('.field'),cells=el.querySelector('.cells'),choice=el.querySelector('.choice'),both=el.querySelector('.both');
  // ---- closer, and away again -------------------------------------------------
  const scope=el.querySelector('.scope'),middle=i=>{const [x,y]=spot(at(i));return [(x-x0+.5)/across,(y+.5)/down];};
  // A map that goes on above says so, until somebody comes closer. One button:
  // it shows all of the map when some of it is out of sight, and else comes closer.
  const told=()=>{
    const all=view.whole();field.classList.toggle('more',view.z<=1.001&&field.scrollTop>14);field.classList.toggle('loose',!all);
    const what=all?'zoomin':'fit';if(scope.dataset.what!==what){scope.dataset.what=what;scope.innerHTML=icon(what);scope.setAttribute('aria-label',scope.title=all?'Zoom in':'Show the whole map');}
  };
  const chosen=()=>cells.querySelector('.hex.on');
  const view=lens(field,cells,{across,down,busy:()=>playing,told,chosen});field.onscroll=told;
  // It does what it shows, also while the map glides, or when the panel below has grown over its last row.
  // Two presses in a row are one, or the second would undo the first.
  let pressed=-1e3;
  scope.onclick=e=>{if(playing||e.timeStamp-pressed<400)return;pressed=e.timeStamp;if(scope.dataset.what==='fit')view.go(view.least,[.5,.5]);else view.go(view.z<.97?1:Math.min(view.most,1.8),middle(sel??m.at));};
  const falls=(to=null)=>m.raids.filter(r=>r.from!==to&&!(m.at===r.to&&to===null));
  // How much weaker or stronger the boss gets, of what it is now.
  const change=(more,less)=>Math.round(100*(M.might(m,more,less)/M.might(m)-1));
  const free=i=>i!==null&&M.open(m).includes(i);
  // What the boss does when your fleet ends the turn in a system: the move its arrow
  // shows, whatever you choose, and then where that leaves you.
  const hunts=(to,more=[],less=[])=>{
    const n=M.march(m,to),t=M.goal(m),by=change(more,n.took===null?less:[...less,n.took]),by_=by?`, ${Math.abs(by)}% ${by<0?'weaker':'stronger'}`:'',name=t===null?'':at(t).name;
    const says=n.met?`${s.boss} comes here next, and you meet it${by_}`:n.took!==null?`${s.boss} ${hunting()?'burns':'takes back'} ${name}${by_}`:n.idle?`${s.boss} finds nobody at Home${by_}`:m.chief.rest?`${s.boss}${by_?`: ${by_.slice(2)}, and`:''} sets out ${n.rest?`in ${turns(n.rest)}`:'next'}`:t===null?`${s.boss} stays where it is${by_}`:`${s.boss} moves to ${name}${by_}`;
    return (n.met||n.took!==null||by>0?bad:by<0||n.idle?good:flat)(says)+(n.met||n.rest||m.chief.rest?'':n.next===to?flat('Then it comes for you here'):flat(n.away<detour?`Then it is ${turns(n.away)} away from you`:`Then it has to go round: ${turns(n.away)} to you`));
  };
  // When it comes for your fleet: where it is not the round after either, for the
  // longest time first and then the closest.
  const way=M.steps(m,[m.at]),havens=()=>M.goal(m)!==m.at?[]:M.mine(m).filter(i=>M.safe(m,i)).sort((a,b)=>M.march(m,b).away-M.march(m,a).away||way[a]-way[b]);
  // The small arrows, in words and with the arrow itself: when it comes through a system on its way.
  // Only the next move is certain. It turns when raiders take what it was after, or your fleet moves.
  const passes=(i,then)=>{const l=M.route(m),k=l.indexOf(i);return k<0||pending?flat(then):`<p class="minus passing">${pointer}<span>${s.boss} ${k?`is due here in ${turns(k+1)}`:'comes here next'}<em>${then}</em></span></p>`;};
  // What it did last, for whoever was not looking.
  const did=()=>{const d=m.chief.did,name=d&&at(d.i).name;return !d?'':{took:`${s.boss} took ${name} back`,burned:`${s.boss} burned ${name}`,moved:`${s.boss} moved to ${name}`,idle:`${s.boss} found nobody at Home`}[d.what]??'';};
  // What to do about it, now that it is this far.
  const advice=()=>{
    const l=M.route(m),t=l[0],to=l.at(-1),strike=free(chief())?', strike first':'',burn=hunting(),later=burn?'':` When it has taken ${M.spared(m)} back it hunts you.`;
    if(m.chief.rest)return `It sets out in ${turns(m.chief.rest)}, and then comes for your systems, one step a turn.`;
    if(t===undefined)return 'It stays where it is.';
    if(t!==m.at)return l.length===1?`It ${burn?`burns ${at(t).name}`:`takes ${at(t).name} back`} next${M.toGo(m)===2?', and then comes for you':''}.${later}`:`It moves to ${at(t).name} next, along the arrows to ${to===m.at?'you':at(to).name}.${later}`;
    const hide=havens();
    return `It comes to ${at(t).name} next, where you are. ${hide.length?`Go to ${at(hide[0]).name}`:M.mine(m).length>1||M.open(m).some(i=>i!==chief())?t===M.home(m)?'Move on, and it finds nobody':'Move on, and you lose only the system':'There is nowhere left to go'}${strike}, or meet it.`;
  };

  function tiles(){
    // The one that is advised says its name, and glows.
    const open=M.open(m),boss=chief(),goal=pending?null:M.goal(m),hide=pending?[]:havens(),haven=hide.length&&!hide.includes(m.at)?hide[0]:null;
    cells.innerHTML=m.cells.map((c,i)=>{
      // Where the boss is there is nothing else to see, and its lair is empty then.
      const is=i===boss,foe=foeAt(i),t=is?places.boss:places[c.kind],near=open.includes(i),raid=c.own&&M.raidOn(m,i),special=is||c.kind!=='fight',mine=c.own&&!is;
      const prey=i===goal,safe=hide.includes(i),land=c.ground&&!is&&!c.gone?groundOf(c):null,task=foe&&!is&&!mine&&foe.task?taskOf(foe):null,perk=c.perk&&!is&&!c.gone?M.perks[c.perk]:null,gate=c.gate!==undefined&&!c.gone;
      // The ground stands on top, where there is room for one, and what the system gives beside what waits there.
      const signs=land&&!mine?`<span class="signs">${icon(land.icon)}</span>`:'',gives=perk?`<span class="perk">${icon(perk.icon)}</span>`:'',leads=gate?`<span class="gate">${icon('gate')}</span>`:'';
      const state=is?`${came?'it has caught you':near?'in reach':'out of reach'}`:c.gone?'burned':c.own?`yours, ${safe?'safe, ':''}pays ${M.pay(c,g)} a turn${raid?', raiders strike here next':''}`:c.kind==='boss'?'empty':near?foe?'in reach':'in reach, nobody guards it':'out of reach';
      return `<button class="hex ${is?'boss':c.kind==='boss'?'lair':c.kind==='home'?'base':c.kind} ${mine?'ours':c.gone&&!is?'gone':near?'open':'far'} ${foe?'held':''} ${land?'on-'+land.key:''} ${prey?'prey':''} ${safe?'safe':''} ${i===haven?'haven':''} ${won.includes(i)?'won':''} ${fell.includes(i)?'fell':''} ${raid?'raided':''}" data-i="${i}" style="${place(c)}" aria-label="${is?s.boss:c.name}, ${is?t.name:c.kind==='boss'?`the lair of ${s.boss}`:t.name}${foe?`, ${threatOf(foe).name}`:''}${task?`, ${task.name}`:''}${land?`, ${land.name}`:''}${perk?`, ${perk.name}`:''}${gate?', jump gate':''}, ${state}${prey?`, ${s.boss} comes here next`:''}"><i class="tile"></i>${
        signs}${gives}${is?`<span class="type">${icon(threatOf(foe).icon)}</span>`:mine&&!special?'':foe&&!mine?`${special?icon(t.icon):''}<span class="type ${task?'task':''}">${icon(task?.icon??threatOf(foe).icon)}</span>`:icon(t.icon)}${leads}${
        mine?`<span class="yield">${scrap+M.pay(c,g)+(safe?icon('shield'):'')}</span>`:near&&foe&&!pending?'<b class="chance">…</b>':''}${is?'':`<span class="name">${c.name}</span>`}</button>`;
    }).join('')+m.raids.map(r=>{
      const [a,b]=[spot(at(r.from)),spot(at(r.to))],x=(b[0]-a[0]),y=(b[1]-a[1])*1.155;
      return `<span class="arrow" style="--x:${a[0]+x*.58-x0};--y:${a[1]+(b[1]-a[1])*.58};--turn:${Math.atan2(y,x).toFixed(3)}rad"><svg viewBox="0 0 60 44" aria-hidden="true"><path d="M3 14h29V3l25 19-25 19V30H3z"/></svg></span>`;
    }).join('')+`<span class="trace"></span><span class="token chief" style="${place(at(seen()?last.chief:boss))};--side:0">${face(m.chief.guard)}</span><span class="token now" style="${place(at(seen()?last.at:m.at))};--side:0">${vessel('flagship')}</span>`;
    for(const b of cells.querySelectorAll('.hex'))b.onclick=()=>{if(pending||playing)return;const i=+b.dataset.i;sel=sel===i?null:i;ui.sound('place');
      panel(look&&view.z===1&&view.whole());};
    fly();if(!playing)ask();
  }
  // From where they stood to where they stand: your fleet first, and then the boss
  // after it. When it has caught you they stand side by side. Its
  // next arrow shows once it is there. Gives how long that takes.
  function fly(){
    const boss=chief(),put=(q,i,side)=>{const b=cells.querySelector(q);if(!b)return;const [x,y]=spot(at(i));b.style.setProperty('--x',x-x0);b.style.setProperty('--y',y);b.style.setProperty('--side',m.at===boss&&i===boss?side:0);};
    const was=seen()&&!ui.still?last:null;last={i:m.i,cells:m.cells,given:given(m),at:m.at,chief:boss};let t=lead;
    if(was&&was.at!==m.at){setTimeout(put,t+60,'.token.now',m.at,.55);t+=700;}else put('.token.now',m.at,.55);
    if(was&&was.chief!==boss){setTimeout(put,t+100,'.token.chief',boss,-.55);t+=900;}else put('.token.chief',boss,-.55);
    trace(t);took=t;
  }
  // Where the boss has been, and where it goes: dashes behind it, then the arrow into the
  // system it comes to next, clear of the odds at its foot, and a small one for every turn after
  // that. They were dots, and nobody could tell what those were (Tobias, 31 December 2026).
  function trace(wait=0){
    const el=cells.querySelector('.trace'),way=pending?[]:[chief(),...M.route(m)],past=[...m.chief.path??[],chief()];el.style.setProperty('--wait',wait+'ms');
    // How far on the way from one system to the next. Through a jump gate they do not touch, and
    // it stands where the way comes in, not over whatever lies between. What goes almost
    // straight across is moved clear of the names, which reach from edge to edge.
    const mid=(a,b,k,low=0)=>{
      const p=spot(at(a)),q=spot(at(b)),x=q[0]-p[0],y=(q[1]-p[1])*1.155,on=(1-k)/Math.max(1,Math.hypot(x,y)),down=(p[1]-q[1])*on;
      return `--x:${(q[0]-x*on-x0).toFixed(3)};--y:${(q[1]+(low&&Math.abs(down)<low?low*(down<0?-1:1):down)).toFixed(3)};--turn:${Math.atan2(y,x).toFixed(3)}rad`;
    };
    el.innerHTML=past.slice(1).map((b,k)=>M.near(m,past[k]).includes(b)?`<s style="${mid(past[k],b,.5)};--old:${past.length-2-k}"></s>`:'').join('')+way.slice(1).map((b,k)=>`<i class="${k?'':'step'}" style="${mid(way[k],b,k?.5:free(way[0])&&at(b).r>at(way[0]).r?.72:.56,.22)}">${k?pointer:''}</i>`).join('');
  }
  // The order is given. What both sides did is seen here, before anything else comes.
  // A tap goes on at once.
  function play(then){
    if(ui.still)return then();
    playing=true;ui.forget();sel=null;won=m.won??[];fell=m.fell??[];el.classList.add('playing');
    // The map keeps its size, or it would grow under the ships as they fly. Whoever looked
    // closer sees all of it first.
    const foot=el.querySelector('footer');foot.style.minHeight=foot.offsetHeight+'px';el.querySelector('.act span').innerHTML=about();
    choice.innerHTML=ask1(icon('fly'),'The enemy moves',m.news.join('. ')||(m.chief.rest?`${s.boss} gathers its fleet.`:''));both.replaceChildren();el.querySelector('.basis').replaceChildren();
    lead=view.z>1.001?440:0;tiles();lead=0;el.focus({preventScroll:true});watch();const began=performance.now(),go=e=>{if(e&&e.timeStamp-began<450)return;if(e?.detail)ui.guard(e);clearTimeout(timer);el.removeEventListener('click',go,true);playing=false;el.classList.remove('playing');if(!el.hidden)then();};
    const timer=setTimeout(go,Math.max(1500,took+(M.goal(m)===null?600:1100)));el.addEventListener('click',go,true);skip=go;
  }
  let skip=null,took=0,lead=0;
  // On a low screen the map scrolls so that the boss is seen as it comes, with the
  // fleet as well if there is room for both.
  function watch(){
    const k=Math.min(1,view.z),h=cells.querySelector('.hex').offsetHeight/view.z*k,a=spot(at(chief()))[1],b=spot(at(m.at))[1],both=(Math.abs(a-b)+1)*h<=field.clientHeight-16;
    view.go(k,[.5,((both?(a+b)/2:a)+.5)/down]);
  }
  // ---- chances --------------------------------------------------------------
  // For this very hand: as it stands on the board, or as Auto would play it.
  // In a convoy the crew lines up in front of the freighter.
  const plain=look?R.samples(g):R.fleet(R.lined(g,false)),wards=()=>wards.of??=R.fleet(R.lined(g,true)),mineFor=foe=>!look&&foe?.task==='escort'&&!R.all(g).length?wards():plain,marks0=new Map(),mark=foe=>{const a=mineFor(foe);if(!marks0.has(a))marks0.set(a,JSON.stringify([a,R.over(g),R.rates(g)]));return marks0.get(a);};
  const key=foe=>mark(foe)+JSON.stringify(foe);
  const learn=(k,p,cost)=>{if(known.size>400){known.clear();tolls.clear();}known.set(k,p);tolls.set(k,cost);};
  function chance(foe,tell){
    const k=key(foe);if(known.has(k))return tell(known.get(k));
    ui.chance(foe,(p,cost)=>{learn(k,p,cost);tell(p);},mineFor(foe));
  }
  // The ones in reach, one after the other.
  let round=0;
  function ask(){
    const run=++round,list=[...cells.querySelectorAll('.hex.open.held')];ui.forget();
    // An old number is worse than none, as after a repair.
    for(const b of list){const c=b.querySelector('.chance');if(c&&!pending&&!known.has(key(M.guardOf(g,+b.dataset.i)))){c.textContent='…';delete c.dataset.mood;}}
    const next=()=>{
      const b=list.shift();if(!b||run!==round||el.hidden)return;
      setTimeout(()=>{if(run!==round||el.hidden||!b.isConnected||g.map.cells!==drawn)return;
        chance(M.guardOf(g,+b.dataset.i),p=>{const c=b.querySelector('.chance');if(c){c.textContent=p<0?'!':percent(p);c.dataset.mood=mood(p);}marks();next();});},0);
    };
    if(!pending)next();marks();
  }
  // What the numbers were worked out with.
  const basis=()=>R.all(g).length?'with your board as it stands':R.kit(g).length?'if Auto sets it up, before modules':'with this hand, if Auto sets it up';
  // Every number in reach is known and as good as lost, and there is time to wait for another
  // hand. A player with 1% on the only system in reach did not see that this was a choice.
  let weak=false;
  const hopeless=()=>{
    if(look||pending||m.raids.length||M.goal(m)===m.at)return false;const l=M.open(m).map(i=>M.guardOf(g,i));
    return l.length>0&&l.every(f=>{const p=f&&known.get(key(f));return p>=0&&p<.1;});
  };
  // The same number in the panel.
  function marks(){
    // The answer can come when another map has been drawn, with fewer systems.
    if(g.map?.cells!==drawn)return;
    if(weak!==hopeless()){weak=!weak;if(sel===null)return panel();}
    for(const b of choice.querySelectorAll('[data-chance]')){
      const foe=pending?M.target(g):at(sel).own&&sel!==chief()?M.raidOn(m,sel)?.foe:M.guardOf(g,sel),k=foe&&key(foe);
      if(!foe||b.dataset.k===k)continue;
      if(known.has(k)){const p=known.get(k);b.dataset.k=k;b.textContent=p<0?`${-p} command too much`:`${b.dataset.word??''}${percent(p)}`;b.dataset.mood=mood(p);const t=b.nextElementSibling;if(t?.matches('.toll'))t.textContent=price(tolls.get(k));}
      else if(!b.dataset.asked){b.dataset.asked=1;ui.chance(foe,(p,cost)=>{learn(k,p,cost);marks();},mineFor(foe));}
    }
  }
  // ---- what a tap would lead to ---------------------------------------------
  const face=f=>{const e=R.met(f);return vessel('flagship',{side:1,family:e.family,light:e.light});};
  const ask1=(pic,title,text,odds=null,f=null)=>`<div class="ask">${pic}<div><b>${title}</b>${odds===null?'':`<em class="chance" data-chance="${odds}" data-word="${oddsOf(f)} ">${oddsOf(f)} …</em><small class="toll"></small>`}${text?`<span>${text}</span>`:''}</div></div>`;
  // What waits there, and what of this hand or the deck is good against it.
  const kindsIn=list=>list.flatMap(c=>[c.kind,...(c.modules??[]).map(id=>R.card(g,id).kind)]),onHand=look?[]:kindsIn([{kind:'flagship',modules:g.flag.modules},...g.hand.map(id=>R.card(g,id))]),inDeck=kindsIn([...R.deck(g),...look?[{kind:'flagship',modules:g.flag.modules},...R.loose(g)]:[]]);
  const type=f=>{const t=threatOf(f),l=special(f),bring=answers(f,g.records).bring;return `${site(f)}<div class="threat ${l.length?'short':''}">${icon(t.icon)}<p><b>${t.name}</b>${l.length?'':` ${t.line(f)}`}</p>${bring.length?`<p class="weakto"><span>Bring</span>${bring.map(k=>`<i class="${onHand.includes(k)?'got':inDeck.includes(k)?'some':''}" title="${nameOf(k)}">${icon(({fighters:'craft',bombers:'bomber',medic:'wrench'})[k]??k)}<b>${nameOf(k)}</b>${onHand.includes(k)?icon('check'):''}</i>`).join('')}</p>`:''}</div>`;};
  // Who waits there, ship by ship, so that the refit can be made for it.
  const crowd=f=>{if(!look)return '';const e=R.met(f);return `<div class="crowd" role="img" aria-label="${[e.flag,...e.front,...e.back,...e.wings].map(u=>[cards[u.kind].name,...u.modules.map(c=>cards[c.kind].name)].join(' with ')).join('. ')}">${[e.flag,...e.front,...e.back,...e.wings].map(u=>`<span class="${u.kind}">${vessel(u.kind,{side:1,family:e.family,light:e.light,level:u.level})}<em>${u.modules.map(c=>icon(c.kind)).join('')}</em></span>`).join('')}</div>`;};
  // Why a system falls: the fleet leaves it, or is not there.
  const gone=(l,to=sel)=>!l.length?'':bad(l.length>1?`${l.map(r=>at(r.to).name).join(' and ')} fall to raiders. Nobody is there`:`${at(l[0].to).name} falls to raiders${m.at===l[0].to?' when you leave it':'. Nobody is there'}`);
  // What there is to fight with next, so that a place can be chosen for it.
  const held=()=>`<div class="held" aria-label="Your flagship and your hand"><span title="Flagship" class="lead">${vessel('flagship',{level:g.flag.level,hurt:g.flag.hurt})}${plate(g.flag)}</span>${g.hand.map(id=>R.card(g,id)).map(c=>`<span title="${cards[c.kind].name}">${vessel(c.kind,{level:c.level,id:c.id,hurt:c.hurt})}${plate(c)}${c.level>1?`<u class="lv">${c.level}</u>`:''}</span>`).join('')}</div>${g.kit?.length?`<div class="bits" aria-label="Your modules">${g.kit.map(id=>R.card(g,id)).map(c=>`<s class="r${cards[c.kind].rarity}" data-gear="${c.id}" title="${cards[c.kind].name}">${icon(c.kind)}${c.level>1?`<u>${c.level}</u>`:''}</s>`).join('')}</div>`:''}`;
  // What a trader sells and for how much, so that nobody flies there in vain.
  // Dim is what you can not pay for: after a flight you have what that turn pays as well.
  const sells=(i,flown=false)=>{const l=goods(g,i),h=l&&flown?structuredClone(g):g;if(h!==g)M.land(h,i);return l?`<p class="goods" aria-label="On sale: ${l.map(x=>`${cards[x.kind].name} for ${priced(x)}`).join(', ')} scrap">${l.map(x=>`<span class="${priced(x)>h.scrap?'poor':''}" title="${[cards[x.kind].name,...(x.mods??[]).map(nameOf)].join(', ')}">${cards[x.kind].type==='module'?icon(x.kind):vessel(x.kind,{level:x.level})}<b>${priced(x)}</b></span>`).join('')}</p>`:'';};
  function panel(overview=false){
    if(playing)return;
    let html,go=null,act,extra='';const order=f=>()=>{f();ui.sound('power');ui.turned();play(()=>ui.rest());},deal=()=>{M.trade(g,sel);ui.save();ui.visit();};
    for(const b of cells.querySelectorAll('.hex'))b.classList.toggle('on',+b.dataset.i===sel);
    const ready=!!R.all(g).length,mineBtn='<button class="fleet">My hand</button>';
    if(pending){
      const c=at(m.aim.to);
      html=came?ask1(face(M.target(g)),`${s.boss} has caught you`,'',0,M.target(g))+flat(M.escape(g)?`Meet it now, or retreat for ${ui.bill()}`:R.holds(g,'hold')?'A fleet that holds the line can not retreat':'You are down to Home, with nowhere left to retreat to')+type(M.target(g))
        :ask1(face(M.target(g)),`Raiders attack ${c.name}`,'',0,M.target(g))+flat(M.escape(g)?`Your fleet is there. Meet them, or retreat for ${ui.bill()}`:'Your fleet is there to meet them')+type(M.target(g));
      // A boss is worth another look at the board, and never a result by a slip.
      extra=M.escape(g)?'<button class="off">Retreat</button>':came?ready?mineBtn:'':'<button class="quick">Just the result</button>';go=ready?'Defend':'Play my hand';act=()=>ui.fight();
    }else if(look&&sel===null){
      const next=M.toGo(m)===1;
      html=m.raids.length?ask1(icon('hit','warn'),`Raiders strike ${m.raids.map(r=>at(r.to).name).join(' and ')} next`,'After your next turn. Be there, or let it fall.')
        :ask1(icon(next?'boss':'fly',next?'warn':''),next?`${s.boss} comes for you next`:news.length?news.join('. '):did()||'Plan ahead',`${advice()} Tap a system to see what waits there.`);
    }else if(sel===null){
      const r=m.raids[0],n=m.raids.length;
      html=r?ask1(icon('hit','warn'),n>1?`Raiders strike ${m.raids.map(r=>at(r.to).name).join(' and ')} next`:`Raiders strike ${at(r.to).name} next`,`After your next turn. Be there, or take ${n>1?'the systems they come from':`${at(r.from).name}, where they come from`}.`)
        :weak?ask1(icon('hit','warn'),'Too strong for this hand','Every system in reach. Wait a turn: that brings scrap and a new hand.')
        :M.mine(m).length<3&&!news.length&&m.chief.rest?ask1(m.plan&&!m.turn?face(m.chief.guard):icon('fly'),m.plan&&!m.turn?shapes[m.plan.shape]?.name??s.boss:m.i===end?`${s.boss} is the last one`:`Beat ${s.boss}`,m.plan&&!m.turn?`${shapes[m.plan.shape]?.say??''}. ${advice()}`:advice())
        :news.length?ask1(icon('down','warn'),news.join('. '),advice())
        :ask1(icon(did()?'boss':'fly',M.goal(m)===m.at?'warn':''),did()||(M.goal(m)===m.at?`${s.boss} comes for you`:'Where to?'),advice());
      html+=held();
    }else{
      const c=at(sel),is=sel===chief(),t=places[is?'boss':c.kind],pays=`+${M.pay(c,g)} scrap a turn`;
      if(!is&&c.gone)html=ask1(icon('down','warn'),`${c.name} is burned`,`${s.boss} burned it. It can not be taken back.`);
      else if(!is&&c.kind==='boss')html=ask1(icon('boss'),`The lair of ${s.boss}`,`Empty. It is out to get your systems.`);
      else if(!is&&c.own){
        const r=M.raidOn(m,sel),now=M.guarded(g,sel);
        const own=c.perk?good(`${M.perks[c.perk].name}. ${M.perks[c.perk].text}`):'',perk=own+(c.gate!==undefined?flat(`Jump gate to ${at(c.gate).name}`):'')+(c.kind==='yard'?good('Rebuilding a ship costs half while you hold it'):c.kind==='dock'?good('Repairs cost half while you hold it'):c.kind==='elite'?good(`Counts three times against ${s.boss}`):c.kind==='trade'&&c.wait>0?flat(`New goods in ${c.wait} ${c.wait===1?'turn':'turns'}`):'');
        if(r){
          // To wait for one is to let the others do as they please.
          // They are met with the next hand, so there is no chance to tell for this one.
          html=ask1(face(r.foe),`Raiders strike ${c.name} next`,look?'':'You meet them with your next hand.',look?0:null,r.foe)+(look?type(r.foe)+crowd(r.foe):'')+(now?good('Your fleet is there, and meets them'):look?bad('Nobody is there'):flat(`Fly there to meet them, or ${s.boss} grows ${change([],[sel])}% stronger`));
          if(!look)html+=gone(m.raids.filter(x=>x!==r))+hunts(sel);
          go=now?'Wait for them':'Fly there <small>one turn</small>';act=order(()=>M.wait(g,sel));
        }else{
          html=ask1(c.kind==='fight'?vessel('flagship'):icon(t.icon),`${c.name}${c.kind==='fight'||c.kind==='home'?'':`, ${t.name.toLowerCase()}`}`,'')+good(c.kind==='home'?`${pays}. It can not be taken`:pays)+perk;
          // A trader is a place to wait in as well.
          if(M.trades(c)&&m.chief.rest&&now){go='Trade';act=deal;html+=sells(sel);}
          else{if(M.trades(c)){extra='<button class="deal">Trade</button>';html+=sells(sel)+flat('Trade first, that takes no turn');}if(!look)html+=gone(m.raids)+hunts(sel,[],m.raids.map(r=>r.to));go=now?'Wait here <small>new hand</small>':'Fly there <small>one turn</small>';act=order(()=>M.wait(g,sel));}
        }
      }else if(!free(sel)){
        const f=foeAt(sel);
        html=ask1(is?face(f):icon(c.kind==='fight'?'hit':t.icon),is?s.boss:`${c.name}, ${t.name.toLowerCase()}`,f?'':t.text,look&&f?0:null,f)+(f?type(f)+crowd(f):'')+(!M.within(m,sel)?flat(is?`The way there is burned. It is ${turns(M.toGo(m))} from you`:'There is no way there now'):passes(sel,`Take a system next to it first${is&&m.chief.rest?`. Sets out in ${turns(m.chief.rest)}`:''}`));
      }else{
        const f=M.guardOf(g,sel),stops=M.raidFrom(m,sel),lost=falls(sel);
        html=f?ask1(face(f),is?s.boss:`${R.met(f).name} at ${c.name}`,'',0,f)
          :ask1(icon(t.icon),`${c.name}, ${t.name.toLowerCase()}`,c.used?'Yours again. Nobody guards it.':c.kind==='trade'?'Sells these for scrap, and buys modules.':`${t.text} Nobody guards it.`)+sells(sel,true);
        if(f)html+=type(f)+crowd(f);
        if(is)html+=good(m.i===end?'Wins the war':`Wins the act${M.early(m)&&M.toGo(m)?`. +${M.early(m)} scrap for striking first`:''}`);
        else html+=good(`${!f||f.plain?'':c.kind==='elite'?R.holds(g,'hunters')?'Two better ships and a module, ':'A better ship and a module, ':'A new ship, '}${pays}${c.perk?`, ${M.perks[c.perk].brief}`:''}${c.gate!==undefined?`, jump gate to ${at(c.gate).name}`:''}`)+hunts(sel,[sel],lost.map(r=>r.to));
        if(stops&&!look)html+=good(`${f?'A win stops':'Stops'} the raid on ${at(stops.to).name}`);
        if(!look&&!is)html+=gone(lost);
        go=f?ready?'Attack':'Play my hand':'Fly there <small>one turn</small>';
        act=()=>{
          if(f){M.aim(g,sel);ui.save();return ui.fight();}
          if(!M.land(g,sel))return order(()=>{})();
          ui.sound('power');ui.save();play(()=>ui.visit());
        };
      }
    }
    // Nothing to do about what was tapped. There is always an order to give all the same:
    // the button for it when it is the only one, and else the way to where it is told.
    let rest=false;
    if(!look&&!pending&&!go&&!extra){
      if(only){if(sel!==null&&!foeAt(sel))html+=hunts(here);go='Wait here <small>new hand</small>';act=order(()=>M.wait(g,here));}
      else if(sel!==null||!m.chief.rest||!M.open(m).length||weak){rest=true;extra=mineBtn+'<button class="stay">Wait a turn</button>';}
    }
    // From the refit the next target can be chosen already. It is only a wish: the map opens on
    // it when the hand is dealt.
    const next=look&&!pending&&sel!==null&&sel!==m.at&&M.orders(g).some(o=>o.to===sel);
    if(look){go=null;extra=`<button class="next">${next?`${foeAt(sel)?'Attack this':'Go here'} next <small>back to Refit</small>`:'Back to Refit'}</button>`;}
    choice.innerHTML=html;choice.classList.toggle('dense',!!(sel!==null&&!at(sel).own&&at(sel).perk&&at(sel).gate!==undefined));both.innerHTML=look?extra:(pending||extra?extra:go==='Play my hand'?'':mineBtn)+(go?`<button class="next">${go}</button>`:'');
    const on=(q,f)=>{const b=el.querySelector(q);if(b)b.onclick=f;};
    // One tap too many must not end a war: the button lay where "Wait a turn" had been.
    // Yes is a tap that began well after the question stood there, wherever on the button it is.
    let sure=0,waits=false,keyed=0;
    // The space bar clicks when it is let go, so what counts is when it went down.
    if(go)el.querySelector('.both .next').onkeydown=e=>{if(!e.repeat)keyed=e.timeStamp;};
    if(go)on('.both .next',e=>{
      if(waits||sure&&(e.detail?pressOf(e).t:keyed)<sure)return;ui.guard(e);if(go!=='Attack'||sure)return act();
      const b=e.currentTarget,k=key(M.guardOf(g,sel)),since=performance.now();
      const ask=word=>{sure=performance.now()+600;b.innerHTML=`Attack ${word}?`;};
      // The chance may still be on its way. The tap waits for it, but not for long, and not when
      // something else is done meanwhile.
      const calls=['pointerdown','click','keydown'],drop=e=>{if(e.type==='keydown'||!b.contains(e.target))waits=false;};
      const decide=()=>{
        const off=!waits||!b.isConnected||el.hidden,p=known.get(k);if(!off&&p===undefined&&performance.now()-since<3000)return setTimeout(decide,50);
        waits=false;b.removeAttribute('aria-busy');for(const c of calls)removeEventListener(c,drop,true);
        if(off)return;if(p===undefined)return ask('now');if(p>=0&&p<.1)return ask(`at ${percent(p)}`);act();
      };
      waits=true;b.setAttribute('aria-busy','true');for(const c of calls)addEventListener(c,drop,true);decide();
    });on('.quick',()=>ui.settle());on('.off',e=>{ui.guard(e);ui.away(el.querySelector('.off'));});
    on('.deal',e=>{ui.guard(e);deal();});on('.site',e=>{ui.guard(e);const f=pending?M.target(g):at(sel).own&&sel!==chief()?M.raidOn(m,sel)?.foe:M.guardOf(g,sel);if(f)ui.brief(f,e.currentTarget);});
    // What it would lead to is told before it is done.
    if(rest)on('.stay',e=>{ui.guard(e);sel=here;ui.sound('place');panel();tile(here).scrollIntoView({block:'nearest',behavior:'smooth'});});
    if(look)on('.both .next',e=>{ui.guard(e);if(next)ui.plan(sel);ui.back();});
    // Off to the cards, against the one that was looked at.
    on('.fleet',()=>ui.leave());
    // Always there, so that the map keeps its size when something is tapped.
    const note=el.querySelector('.basis');note.classList.toggle('pointed',pending||sel!==null);note.hidden=!pending&&!cells.querySelector('.hex.open .chance');note.innerHTML=`${icon('hit')}<span><b>%</b> ${look?'is an average. The hand you get changes it':`Chance ${basis()}`}</span>`;
    top();marks();
    // Keep an overview whole while comparing targets in Refit. Up close, only move
    // as far as needed to clear the information that has appeared under the finger.
    if(overview)view.fix(sel!==null);
    if(sel!==null&&(look||view.z>1&&chosen()?.getBoundingClientRect().bottom>field.getBoundingClientRect().bottom))
      chosen()?.scrollIntoView({block:'nearest',inline:'nearest'});
    // What was tapped may be gone. The keys still belong to the map.
    if(!el.contains(document.activeElement))(chosen()??el).focus({preventScroll:true});
  }
  function top(){
    const bar=el.querySelector('.chief');
    ui.ready(p=>{if(!bar.isConnected)return;if(p!==null)bar.querySelector('i').style.width=percent(Math.min(1,p));bar.dataset.mood=p===null?'':p<.7?'low':p<1?'mid':'high';bar.querySelector('em').textContent=p===null?'…':Math.round(100*p);});
    el.querySelector('.state').innerHTML=`<b>${scrap}${g.scrap}</b><b class="good">+${M.income(g)} a turn</b><b class="ships">${icon('loadouts')}${R.deck(g).length} ships</b>${R.isHurt(g.flag)?`<b class="hull" data-mood="${hullLeft(g.flag)<45?'low':'mid'}" title="Flagship hull">${icon('heart')}${hullLeft(g.flag)}%</b>`:''}`;
  }
  el.tabIndex=-1;el.querySelector('.menu').onclick=e=>{if(!look)return ui.menu();ui.guard(e);ui.back();};el.querySelector('.chief').onclick=e=>ui.chief(e.currentTarget,e);{const b=el.querySelector('.peril');if(b)b.onclick=e=>ui.orders(b,e);}
  // The arrows move a map that goes on that way. Sideways they else turn the page (game.js).
  const keys={'+':()=>view.zoom(1.3),'=':()=>view.zoom(1.3),'-':()=>view.zoom(1/1.3),'0':()=>view.go(view.least,[.5,.5]),ArrowUp:()=>view.pan(0,-70),ArrowDown:()=>view.pan(0,70),ArrowLeft:()=>view.pan(-70,0),ArrowRight:()=>view.pan(70,0)};
  const steer=e=>{if(playing||!keys[e.key]||e.altKey||e.ctrlKey||e.metaKey||keys[e.key]()===false)return false;e.preventDefault();e.stopPropagation();return true;};
  el.onkeydown=e=>{if(playing){if(['Escape','Enter',' '].includes(e.key)&&!e.repeat){e.preventDefault();skip(e);}return;}
    if(steer(e))return;
    if(e.key==='Escape'&&(look||!pending)){e.preventDefault();if(sel===null||look&&sel===ui.eyed)look?ui.back():ui.leave();else{sel=null;panel();}}};
  // The battle before it was the order: what both sides did is seen first.
  if(ui.stirred){panel();view.fix();play(ui.stirred);}else{tiles();panel();view.fix();}
  // A large map begins where the fleet is, or where the arrow points, with the
  // boss in the picture as well when there is room for both. The place that is
  // advised goes before the boss, and the boss with its arrow before all else.
  const tile=i=>cells.querySelector(`.hex[data-i="${i}"]`),next=M.goal(m),eye=tile(sel??m.raids[0]?.to??m.at),haven=cells.querySelector('.haven'),room=field.clientHeight;
  if(!playing&&eye&&field.scrollHeight>room+2){
    const pad=cells.offsetTop+cells.clientTop,span=l=>{const y=l.map(e=>e.offsetTop);return [Math.min(...y),Math.max(...y)+eye.offsetHeight];};
    const [high,low]=[[eye,haven,tile(chief()),tile(next??chief())],haven||next===null?[eye,haven??tile(chief())]:[tile(chief()),tile(next)],[haven??eye]].map(l=>span(l.filter(Boolean))).find(([a,b],k)=>k===2&&haven||b-a+16<=room)??[0,Infinity];
    field.scrollLeft=eye.offsetLeft+eye.offsetWidth/2-field.clientWidth/2;field.scrollTop=low<Infinity?high+pad-Math.max(12,(room-low+high)/2):eye.offsetTop+eye.offsetHeight/2-room*.55;
  }
  // This is what a phone that is turned keeps, also before anybody has moved the map.
  told();view.note();
  // Whoever goes to the cards goes against the one that is looked at.
  return {enter,steer,get playing(){return playing;},skip(){skip?.({timeStamp:performance.now()});},get at(){return sel;},set(){if(!pending&&free(sel)&&foeAt(sel))M.aim(g,sel);},clear(){if(!pending)m.aim=null;}};
}
