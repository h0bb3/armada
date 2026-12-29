import {cards} from './cards.js';
import {sector} from './career.js';
import {icon,scrap} from './icons.js';
import {vessel,plate,hullLeft} from './vessels.js';
import {threatOf,nameOf} from './threat.js';
import * as R from './rules.js';
import * as M from './realm.js';
import {chip} from './commission.js';
import {last as end} from './career.js';

// The map of a sector on the screen. What touches is next to each other, so there
// are no lines. A tap on a system tells what it would lead to, and the button does
// it. realm.js has the rules and game.js opens the map.
const turns=n=>`${n} ${n===1?'turn':'turns'}`;
// What the boss is about, in the same words everywhere.
export const comes=(m,name)=>{
  const n=M.toGo(m),what=M.stage(m);
  return !n?`${name} has caught you`:what==='gather'?`${name} sets out in ${turns(m.chief.rest)}`:what==='retake'?`${name} hunts you in ${turns(M.peace(m))}`:n===1?`${name} comes for you next`:`${name} reaches you in ${turns(n)}`;
};
export const going=m=>{
  const what=M.stage(m);
  return what==='gather'?`It gathers its fleet and sets out in ${turns(m.chief.rest)}. Then it takes back one system of yours a turn, and ${turns(M.peace(m)-m.chief.rest)} later it hunts you.`
    :what==='retake'?`It takes back one system of yours a turn. In ${turns(M.peace(m))} it hunts you.`
    :'It hunts you, and burns every system it takes.';
};
export const places={
  home:{icon:'home',name:'Home',text:'Your base. It can not be taken.'},
  fight:{icon:'hit',name:'Battle',text:'A ship for your deck.'},
  elite:{icon:'elite',name:'Elite',text:'Better cards and more scrap.'},
  yard:{icon:'wrench',name:'Shipyard',text:'Improves one card, or lets a ship retire for free.'},
  dock:{icon:'dock',name:'Repair dock',short:'Dock',text:'Repairs your whole fleet for free, or sells its place in the queue.'},
  wreck:{icon:'wreck',name:'Wreck',text:'Three rooms to search. Each has more to find, and may be a trap.'},
  trade:{icon:'trade',name:'Trader',text:'Sells ships and modules. Buys modules you do not need.'},
  event:{icon:'event',name:'Unknown',text:'Something out there. It may help, or hurt.'},
  boss:{icon:'boss',name:'Boss',text:'Take it and the act is won.'}
};
const good=t=>`<p class="plus">${icon('up')}<span>${t}</span></p>`,bad=t=>`<p class="minus">${icon('down')}<span>${t}</span></p>`,flat=t=>`<p>${icon('more')}<span>${t}</span></p>`;
export const told=list=>list.map(([ok,t])=>(ok===null?flat:ok?good:bad)(t)).join('');
const percent=p=>`${Math.round(100*p)}%`,mood=p=>p<.4?'low':p<.65?'mid':'high';
// Known chances, so that a second look at the map is not a second wait.
const known=new Map();
let last=null; // where the fleets stood when the map was last seen

// peek: it is only pulled in from the side, and what is new stays new until enter().
// look: from the refit, to plan ahead. There are no orders, and nothing is changed.
// There is no hand yet, so the chances are those of the whole deck, over some hands
// of it.
export function show(el,g,ui,peek=false,look=false){
  const m=M.realm(g),drawn=m.cells,at=i=>m.cells[i],s=sector(m.i,m.pic);
  const pending=M.pressed(m),came=M.cornered(m),seen=()=>last?.i===m.i&&last.cells===m.cells;
  const chief=()=>M.boss(m),foeAt=i=>M.guardAt(m,i),hunting=()=>M.stage(m)==='hunt';let playing=false;
  let sel=look?null:m.aim?.to??ui.eyed??null;
  let won=m.won??[],fell=m.fell??[],news=m.news;
  const enter=()=>{if(!pending)m.aim=null;delete m.won;delete m.fell;m.news=[];ui.save();};
  if(!peek)enter();
  // Half a system to the right in every second row.
  const spot=c=>[c.c+(c.r%2)/2,c.r*.75],xs=m.cells.map(c=>spot(c)[0]),x0=Math.min(...xs),across=Math.max(...xs)-x0+1,down=Math.max(...m.cells.map(c=>c.r))*.75+1;
  const place=c=>{const [x,y]=spot(c);return `--x:${x-x0};--y:${y}`;};
  const about=()=>comes(m,s.boss).replace(/^The /,'<u>The </u>');
  el.innerHTML=`<header class="plan"><div><p class="act"><b>${s.act}</b><span>${about()}</span></p><h2>${s.title}${chip(g)}</h2><button class="chief" title="Your power against ${s.boss}. 100 is an even fight">${icon('boss')}<b>Power</b><span class="bar"><i></i></span><em></em><small>/ 100</small>${icon('more')}</button><p class="state"></p></div>${look?`<button class="menu round" aria-label="Back to Refit">${icon('close')}</button>`:`<button class="menu round" aria-label="Menu">${icon('menu')}</button>`}</header>
    <div class="field"><div class="cells" style="--across:${across};--down:${down}"></div></div>
    <footer><div class="choice" aria-live="polite"></div><p class="basis"></p><div class="both"></div></footer>`;
  const field=el.querySelector('.field'),cells=el.querySelector('.cells'),choice=el.querySelector('.choice'),both=el.querySelector('.both');
  const falls=(to=null)=>m.raids.filter(r=>r.from!==to&&!(m.at===r.to&&to===null));
  // How much weaker or stronger the boss gets, of what it is now.
  const change=(more,less)=>Math.round(100*(M.might(m,more,less)/M.might(m)-1));
  const free=i=>i!==null&&M.open(m).includes(i);
  // What the boss does when your fleet ends the turn in a system: the move its arrow
  // shows, whatever you choose, and then where that leaves you.
  const hunts=(to,more=[],less=[])=>{
    const n=M.march(m,to),t=M.goal(m),by=change(more,n.took===null?less:[...less,n.took]),by_=by?`, ${Math.abs(by)}% ${by<0?'weaker':'stronger'}`:'',name=t===null?'':at(t).name;
    const says=n.met?`${s.boss} comes here next, and you meet it${by_}`:n.took!==null?`${s.boss} ${hunting()?'burns':'takes back'} ${name}${by_}`:n.cut?`Cuts ${s.boss} off from ${name}${by_}`:n.idle?`${s.boss} finds nobody at Home${by_}`:m.chief.rest?`${s.boss}${by_?`: ${by_.slice(2)}, and`:''} sets out ${n.rest?`in ${turns(n.rest)}`:'next'}`:`${s.boss} finds nothing to take back${by_}`;
    return (n.met||n.took!==null||by>0?bad:by<0||n.cut||n.idle?good:flat)(says)+(n.met||!hunting()?'':n.next===to?flat('Then it comes for you here'):good(`Then you can stay there for ${turns(n.away-1)}`));
  };
  // Whether the boss can get at your fleet in a system of yours, and what would keep it out.
  const shelter=i=>{
    const l=M.gaps(m,i),never=l.find(k=>at(k).gone||at(k).kind==='boss');
    return M.safe(m,i)?`<p class="plus">${icon('shield')}<span>Safe: ${s.boss} can not get in here</span></p>`:!l.length?bad(`Not safe: Home alone does not stop ${s.boss}`):never!==undefined?flat(`Never safe: ${at(never).gone?`${at(never).name} next to it is burned`:`it lies next to the lair`}`):l.includes(chief())?flat(`Not safe: ${s.boss} is right next to it`):flat(`Safe once you hold ${l.map(k=>at(k).name).join(', ').replace(/, ([^,]*)$/,' and $1')} too`);
  };
  // Where its arrow will not point next either, for the longest time first and then the closest.
  const way=M.steps(m,[m.at]),havens=()=>M.mine(m).filter(i=>M.safe(m,i)).sort((a,b)=>M.march(m,b).away-M.march(m,a).away||way[a]-way[b]);
  // What to do about it, now that it is this far.
  const advice=()=>{
    const what=M.stage(m),t=M.goal(m),name=t===null?'':at(t).name,free_=free(chief()),strike=free_?'strike first':'';
    if(what==='gather')return `It sets out in ${turns(m.chief.rest)} to take its systems back, and then hunts you.`;
    if(what==='retake')return `${t===null?'It finds nothing to take back.':`It takes ${name} back next, unless you are there or cut it off.`} It hunts you in ${turns(M.peace(m))}.`;
    const hide=havens(),n=hide.length&&M.march(m,hide[0]).away-1;
    return t!==m.at?`It burns ${name} next. You can stay here for ${turns(M.toGo(m)-1)}${free_?', or strike first':''}.`
      :`It comes to ${name} next, where you are. ${hide.length?`Go to ${at(hide[0]).name}, safe for ${turns(n)}`:M.mine(m).length>1||M.open(m).some(i=>i!==chief())?'Move on, and you lose only the system':'There is nowhere left to go'}${strike?`, ${strike}`:''}, or meet it.`;
  };

  function tiles(){
    // The one that is advised says its name, and glows.
    const open=M.open(m),boss=chief(),goal=pending?null:M.goal(m),hide=pending||!hunting()?[]:havens(),haven=hide.length&&!hide.includes(m.at)?hide[0]:null;
    cells.innerHTML=m.cells.map((c,i)=>{
      // Where the boss is there is nothing else to see, and its lair is empty then.
      const is=i===boss,foe=foeAt(i),t=is?places.boss:places[c.kind],near=open.includes(i),raid=c.own&&M.raidOn(m,i),special=is||c.kind!=='fight',mine=c.own&&!is;
      const prey=i===goal,safe=mine&&!pending&&M.safe(m,i);
      const state=is?`${came?'it has caught you':near?'in reach':'out of reach'}`:c.gone?'burned':c.own?`yours, ${safe?'safe, ':''}pays ${M.pay(c,g)} a turn${raid?', raiders strike here next':''}`:c.kind==='boss'?'empty':near?foe?'in reach':'in reach, nobody guards it':'out of reach';
      return `<button class="hex ${is?'boss':c.kind==='boss'?'lair':c.kind==='home'?'base':c.kind} ${mine?'ours':c.gone&&!is?'gone':near?'open':'far'} ${foe?'held':''} ${prey?'prey':''} ${safe?'safe':''} ${i===haven?'haven':''} ${won.includes(i)?'won':''} ${fell.includes(i)?'fell':''} ${raid?'raided':''}" data-i="${i}" style="${place(c)}" aria-label="${is?s.boss:c.name}, ${is?t.name:c.kind==='boss'?`the lair of ${s.boss}`:t.name}${foe?`, ${threatOf(foe).name}`:''}, ${state}${prey?`, ${s.boss} comes here next`:''}"><i class="tile"></i>${
        is?`<span class="type">${icon(threatOf(foe).icon)}</span>`:mine&&!special?'':foe&&!mine?`${special?icon(t.icon):''}<span class="type">${icon(threatOf(foe).icon)}</span>`:icon(t.icon)}${
        mine?`<span class="yield">${i===haven?c.name:scrap+M.pay(c,g)+(safe?icon('shield'):'')}</span>`:near?foe?pending?'':'<b class="chance">…</b>':`<b>${t.short??t.name}</b>`:''}</button>`;
    }).join('')+m.raids.map(r=>{
      const [a,b]=[spot(at(r.from)),spot(at(r.to))],x=(b[0]-a[0]),y=(b[1]-a[1])*1.155;
      return `<span class="arrow" style="--x:${a[0]+x*.58-x0};--y:${a[1]+(b[1]-a[1])*.58};--turn:${Math.atan2(y,x).toFixed(3)}rad"><svg viewBox="0 0 60 44" aria-hidden="true"><path d="M3 14h29V3l25 19-25 19V30H3z"/></svg></span>`;
    }).join('')+`<span class="trace"></span><span class="token chief" style="${place(at(seen()?last.chief:boss))};--side:0">${face(m.chief.guard)}</span><span class="token now" style="${place(at(seen()?last.at:m.at))};--side:0">${vessel('flagship')}</span>`;
    for(const b of cells.querySelectorAll('.hex'))b.onclick=()=>{if(pending||playing)return;const i=+b.dataset.i;sel=sel===i?null:i;ui.sound('place');
      panel();};
    fly();if(!playing)ask();
  }
  // From where they stood to where they stand: your fleet first, and then the boss
  // after it, system by system. When it has caught you they stand side by side. Its
  // next arrow shows once it is there. Gives how long that takes.
  function fly(){
    const boss=chief(),put=(q,i,side)=>{const b=cells.querySelector(q);if(!b)return;const [x,y]=spot(at(i));b.style.setProperty('--x',x-x0);b.style.setProperty('--y',y);b.style.setProperty('--side',m.at===boss&&i===boss?side:0);};
    const was=seen()&&!ui.still?last:null;last={i:m.i,cells:m.cells,at:m.at,chief:boss};let t=0;
    if(was&&was.at!==m.at){setTimeout(put,60,'.token.now',m.at,.55);t=700;}else put('.token.now',m.at,.55);
    if(was&&was.chief!==boss){const way=M.route(m,boss,was.chief);way.forEach((i,k)=>setTimeout(put,t+100+k*420,'.token.chief',i,-.55));t+=100+way.length*420+200;}else put('.token.chief',boss,-.55);
    trace(t);return t;
  }
  // The boss's next move: from where it is, the way it takes, and into the system it comes to.
  function trace(wait=0){
    const el=cells.querySelector('.trace'),goal=pending?null:M.goal(m);
    if(goal===null)return el.replaceChildren();
    const way=[chief(),...M.route(m,goal)];el.style.setProperty('--wait',wait+'ms');
    const mid=(a,b,k)=>{const p=spot(at(a)),q=spot(at(b));return `--x:${p[0]+(q[0]-p[0])*k-x0};--y:${p[1]+(q[1]-p[1])*k};--turn:${Math.atan2((q[1]-p[1])*1.155,q[0]-p[0]).toFixed(3)}rad`;};
    el.innerHTML=way.slice(1).map((b,k)=>`<i class="${k===way.length-2?'step':''}" style="${mid(way[k],b,k===way.length-2?.56:.5)}"></i>`).join('');
  }
  // The order is given. What both sides did is seen here, before anything else comes.
  // A tap goes on at once.
  function play(then){
    if(ui.still)return then();
    playing=true;ui.forget();sel=null;won=m.won??[];fell=m.fell??[];el.classList.add('playing');
    // The map keeps its size, or it would grow under the ships as they fly.
    const foot=el.querySelector('footer');foot.style.minHeight=foot.offsetHeight+'px';el.querySelector('.act span').innerHTML=about();
    choice.innerHTML=ask1(icon('fly'),'The enemy moves',m.news.join('. ')||(m.chief.rest?`${s.boss} gathers its fleet.`:''));both.replaceChildren();el.querySelector('.basis').replaceChildren();
    tiles();el.focus({preventScroll:true});watch();const began=performance.now(),go=e=>{if(e&&e.timeStamp-began<450)return;clearTimeout(timer);el.removeEventListener('click',go,true);playing=false;el.classList.remove('playing');if(!el.hidden)then();};
    const timer=setTimeout(go,(M.goal(m)===null?1500:2300));el.addEventListener('click',go,true);skip=go;
  }
  let skip=null;
  // On a low screen the map scrolls so that the boss is seen as it comes, with the
  // fleet as well if there is room for both.
  function watch(){
    const y=i=>{const b=cells.querySelector(`.hex[data-i="${i}"]`);return [b.offsetTop,b.offsetTop+b.offsetHeight];},[a,b]=y(chief()),[c,d]=y(m.at),room=field.clientHeight,top=cells.offsetTop-field.offsetTop,both=Math.max(b,d)-Math.min(a,c)<=room-16;
    const low=both?Math.min(a,c):a,high=both?Math.max(b,d):b;field.scrollTo({top:top+(low+high-room)/2,behavior:'smooth'});
  }
  // ---- chances --------------------------------------------------------------
  // For this very hand: as it stands on the board, or as Auto would play it.
  const mine=look?R.samples(g):R.fleet(R.likely(g)),mark=JSON.stringify([mine,R.over(g)]);
  const key=foe=>mark+JSON.stringify(foe);
  function chance(foe,tell){
    const k=key(foe);if(known.has(k))return tell(known.get(k));
    ui.chance(foe,p=>{if(known.size>400)known.clear();known.set(k,p);tell(p);},mine);
  }
  // The ones in reach, one after the other.
  let round=0;
  function ask(){
    const run=++round,list=[...cells.querySelectorAll('.hex.open.held')];ui.forget();
    // An old number is worse than none, as after a repair.
    for(const b of list){const c=b.querySelector('.chance');if(c&&!pending&&!known.has(key(M.guardOf(g,+b.dataset.i)))){c.textContent='…';delete c.dataset.mood;}}
    const next=()=>{
      const b=list.shift();if(!b||run!==round||el.hidden)return;
      setTimeout(()=>{if(run!==round||el.hidden||g.map.cells!==drawn)return;
        chance(M.guardOf(g,+b.dataset.i),p=>{const c=b.querySelector('.chance');if(c){c.textContent=p<0?'!':percent(p);c.dataset.mood=mood(p);}marks();next();});},0);
    };
    if(!pending)next();marks();
  }
  // What the numbers were worked out with.
  const basis=()=>look?'with a hand of this deck, set up by Auto':R.all(g).length?'with your board as it stands':'with this hand, set up by Auto';
  // The same number in the panel.
  function marks(){
    for(const b of choice.querySelectorAll('[data-chance]')){
      const foe=pending?M.target(g):at(sel).own&&sel!==chief()?M.raidOn(m,sel)?.foe:M.guardOf(g,sel),k=foe&&key(foe);
      if(!foe||b.dataset.k===k)continue;
      if(known.has(k)){const p=known.get(k);b.dataset.k=k;b.textContent=p<0?`${-p} command too much`:`${b.dataset.word??''}${percent(p)}`;b.dataset.mood=mood(p);}
      else if(!b.dataset.asked){b.dataset.asked=1;ui.chance(foe,p=>{known.set(k,p);marks();},mine);}
    }
  }
  // ---- what a tap would lead to ---------------------------------------------
  const face=f=>{const e=R.met(f);return vessel('flagship',{side:1,family:e.family,light:e.light});};
  const ask1=(pic,title,text,odds=null)=>`<div class="ask">${pic}<div><b>${title}</b>${odds===null?'':`<em class="chance" data-chance="${odds}" data-word="Win chance ">Win chance …</em>`}${text?`<span>${text}</span>`:''}</div></div>`;
  // What waits there, and what of this hand or the deck is good against it.
  const kindsIn=list=>list.flatMap(c=>[c.kind,...(c.modules??[]).map(id=>R.card(g,id).kind)]),onHand=look?[]:kindsIn([{kind:'flagship',modules:g.flag.modules},...g.hand.map(id=>R.card(g,id))]),inDeck=kindsIn([...R.deck(g),...look?[{kind:'flagship',modules:g.flag.modules},...R.loose(g)]:[]]);
  const type=f=>{const t=threatOf(f);return `<div class="threat">${icon(t.icon)}<p><b>${t.name}</b> ${t.line(f)}</p>${t.weak.length?`<p class="weakto"><span>Bring</span>${t.weak.map(k=>`<i class="${onHand.includes(k)?'got':inDeck.includes(k)?'some':''}" title="${nameOf(k)}">${icon(({fighters:'craft',bombers:'bomber',medic:'wrench'})[k]??k)}<b>${nameOf(k)}</b>${onHand.includes(k)?icon('check'):''}</i>`).join('')}</p>`:''}</div>`;};
  // Who waits there, ship by ship, so that the refit can be made for it.
  const crowd=f=>{if(!look)return '';const e=R.met(f);return `<div class="crowd" role="img" aria-label="${[e.flag,...e.front,...e.back,...e.wings].map(u=>[cards[u.kind].name,...u.modules.map(c=>cards[c.kind].name)].join(' with ')).join('. ')}">${[e.flag,...e.front,...e.back,...e.wings].map(u=>`<span class="${u.kind}">${vessel(u.kind,{side:1,family:e.family,light:e.light,level:u.level})}<em>${u.modules.map(c=>icon(c.kind)).join('')}</em></span>`).join('')}</div>`;};
  // Why a system falls: the fleet leaves it, or is not there.
  const gone=(l,to=sel)=>!l.length?'':bad(l.length>1?`${l.map(r=>at(r.to).name).join(' and ')} fall to raiders. Nobody is there`:`${at(l[0].to).name} falls to raiders${m.at===l[0].to?' when you leave it':'. Nobody is there'}`);
  // What there is to fight with next, so that a place can be chosen for it.
  const held=()=>`<div class="held" aria-label="Your flagship and your hand"><span title="Flagship" class="lead">${vessel('flagship',{level:g.flag.level,hurt:g.flag.hurt})}${plate(g.flag)}</span>${g.hand.map(id=>R.card(g,id)).map(c=>`<span title="${cards[c.kind].name}">${vessel(c.kind,{level:c.level,id:c.id,hurt:c.hurt})}${plate(c)}${c.level>1?`<u class="lv">${c.level}</u>`:''}</span>`).join('')}</div>`;
  function panel(){
    if(playing)return;
    let html,go=null,act,extra='';const order=f=>()=>{f();ui.sound('power');ui.turned();play(()=>ui.rest());},deal=()=>{M.trade(g,sel);ui.save();ui.visit();};
    for(const b of cells.querySelectorAll('.hex'))b.classList.toggle('on',+b.dataset.i===sel);
    const ready=!!R.all(g).length,mineBtn='<button class="fleet">My hand</button>';
    if(pending){
      const c=at(m.aim.to);
      html=came?ask1(face(M.target(g)),`${s.boss} has caught you`,'',0)+flat(M.escape(g)?`Meet it now, or retreat for ${ui.bill()}`:R.holds(g,'hold')?'A fleet that holds the line can not retreat':'You are down to Home, with nowhere left to retreat to')+type(M.target(g))
        :ask1(face(M.target(g)),`Raiders attack ${c.name}`,'',0)+flat(M.escape(g)?`Your fleet is there. Meet them, or retreat for ${ui.bill()}`:'Your fleet is there to meet them')+type(M.target(g));
      // A boss is worth another look at the board, and never a result by a slip.
      extra=M.escape(g)?'<button class="off">Retreat</button>':came?ready?mineBtn:'':'<button class="quick">Just the result</button>';go=ready?'Defend':'Play my hand';act=()=>ui.fight();
    }else if(look&&sel===null){
      const next=M.toGo(m)===1&&hunting();
      html=m.raids.length?ask1(icon('hit','warn'),`Raiders strike ${m.raids.map(r=>at(r.to).name).join(' and ')} next`,'After your next turn. Be there, or let it fall.')
        :ask1(icon(next?'boss':'fly',next?'warn':''),next?`${s.boss} comes for you next`:news.length?news.join('. '):'Plan ahead',`${advice()} Tap a system to see what waits there.`);
    }else if(sel===null){
      const r=m.raids[0],n=m.raids.length;
      html=r?ask1(icon('hit','warn'),n>1?`Raiders strike ${m.raids.map(r=>at(r.to).name).join(' and ')} next`:`Raiders strike ${at(r.to).name} next`,`After your next turn. Be there, or take ${n>1?'the systems they come from':`${at(r.from).name}, where they come from`}.`)
        :M.mine(m).length<3&&!news.length&&m.chief.rest?ask1(icon('fly'),m.i===end?`${s.boss} is the last one`:`Beat ${s.boss}`,advice())
        :news.length?ask1(icon('down','warn'),news.join('. '),advice())
        :ask1(icon(hunting()?'boss':'fly',hunting()?'warn':''),hunting()?`${s.boss} hunts you`:'Where to?',advice());
      html+=held();
    }else{
      const c=at(sel),is=sel===chief(),t=places[is?'boss':c.kind],pays=`+${M.pay(c,g)} scrap a turn`;
      if(!is&&c.gone)html=ask1(icon('down','warn'),`${c.name} is burned`,`${s.boss} burned it. It can not be taken back.`);
      else if(!is&&c.kind==='boss')html=ask1(icon('boss'),`The lair of ${s.boss}`,`Empty. It is out to ${hunting()?'get your fleet':'take its systems back'}.`);
      else if(!is&&c.own){
        const r=M.raidOn(m,sel),now=M.guarded(g,sel);
        const perk=c.kind==='yard'?good('Rebuilding a ship costs half while you hold it'):c.kind==='dock'?good('Repairs cost half while you hold it'):c.kind==='elite'?good(`Counts three times against ${s.boss}`):c.kind==='trade'&&c.wait>0?flat(`New goods in ${c.wait} ${c.wait===1?'turn':'turns'}`):'';
        if(r){
          // To wait for one is to let the others do as they please.
          html=ask1(face(r.foe),`Raiders strike ${c.name} next`,'',0)+(look?type(r.foe)+crowd(r.foe):'')+(now?good('Your fleet is there, and meets them'):look?bad('Nobody is there'):flat(`Fly there to meet them, or ${s.boss} grows ${change([],[sel])}% stronger`));
          if(!look)html+=gone(m.raids.filter(x=>x!==r))+hunts(sel);
          go=now?'Wait for them':'Fly there <small>one turn</small>';act=order(()=>M.wait(g,sel));
        }else{
          html=ask1(c.kind==='fight'?vessel('flagship'):icon(t.icon),`${c.name}${c.kind==='fight'||c.kind==='home'?'':`, ${t.name.toLowerCase()}`}`,'')+good(c.kind==='home'?`${pays}. It can not be taken`:pays)+perk;
          // A trader is a place to wait in as well.
          if(M.trades(c)&&!hunting()&&now){go='Trade';act=deal;}
          else{if(M.trades(c)){extra='<button class="deal">Trade</button>';html+=flat('Trade first, that takes no turn');}if(!hunting())html+=shelter(sel);if(!look)html+=gone(m.raids)+hunts(sel,[],m.raids.map(r=>r.to));go=now?'Wait here <small>new hand</small>':'Fly there <small>one turn</small>';act=order(()=>M.wait(g,sel));}
        }
      }else if(!free(sel)){
        const f=foeAt(sel);
        html=ask1(is?face(f):icon(c.kind==='fight'?'hit':t.icon),is?s.boss:`${c.name}, ${t.name.toLowerCase()}`,f?'':t.text,look&&f?0:null)+(f?type(f)+crowd(f):'')+(!is?flat('Take a system next to it first'):flat(`Take a system next to it first${hunting()?'':`. ${m.chief.rest?'Sets out':'Hunts you'} in ${turns(m.chief.rest||M.peace(m))}`}`));
      }else{
        const f=M.guardOf(g,sel),stops=M.raidFrom(m,sel),lost=falls(sel);
        html=f?ask1(face(f),is?s.boss:`${R.met(f).name} at ${c.name}`,'',0)
          :ask1(icon(t.icon),`${c.name}, ${t.name.toLowerCase()}`,`${c.used?'Yours again.':t.text} Nobody guards it.`);
        if(f)html+=type(f)+crowd(f);
        if(is)html+=good(m.i===end?'Win here and the war is won':`Win here and the act is won${M.early(m)&&M.toGo(m)?`. +${M.early(m)} scrap for striking first`:''}`);
        else html+=good(`${!f||f.plain?'':c.kind==='elite'?R.holds(g,'hunters')?'Two better ships and a module, ':'A better ship and a module, ':'A new ship, '}${pays}`)+hunts(sel,[sel],lost.map(r=>r.to));
        if(stops&&!look)html+=good(`${f?'A win stops':'Stops'} the raid on ${at(stops.to).name}`);
        if(!look)html+=gone(lost);
        go=f?ready?'Attack':'Play my hand':'Fly there <small>one turn</small>';
        act=()=>{
          if(f){M.aim(g,sel);ui.save();return ui.fight();}
          if(!M.land(g,sel))return order(()=>{})();
          ui.sound('power');ui.save();play(()=>ui.visit());
        };
      }
    }
    if(look){go=null;extra='<button class="next">Back to Refit</button>';}
    choice.innerHTML=html;both.innerHTML=look?extra:(pending||extra?extra:go==='Play my hand'?'':mineBtn)+(go?`<button class="next">${go}</button>`:'');
    const on=(q,f)=>{const b=el.querySelector(q);if(b)b.onclick=f;};
    if(go)on('.both .next',e=>{ui.guard(e);act();});on('.quick',()=>ui.settle());on('.off',e=>{ui.guard(e);ui.away(el.querySelector('.off'));});
    on('.deal',e=>{ui.guard(e);deal();});
    if(look)on('.both .next',e=>{ui.guard(e);ui.back();});
    // Off to the cards, against the one that was looked at.
    on('.fleet',()=>ui.leave());
    // Always there, so that the map keeps its size when something is tapped.
    const note=el.querySelector('.basis');note.classList.toggle('pointed',pending||sel!==null);note.hidden=!pending&&!cells.querySelector('.hex.open .chance');note.innerHTML=`${icon('hit')}<span><b>%</b> Win chance ${basis()}</span>`;
    top();marks();
    // What was tapped may be gone. The keys still belong to the map.
    if(!el.contains(document.activeElement))(cells.querySelector('.hex.on')??el).focus({preventScroll:true});
  }
  function top(){
    const bar=el.querySelector('.chief');
    ui.ready(p=>{if(!bar.isConnected)return;if(p!==null)bar.querySelector('i').style.width=percent(Math.min(1,p));bar.dataset.mood=p===null?'':p<.7?'low':p<1?'mid':'high';bar.querySelector('em').textContent=p===null?'…':Math.round(100*p);});
    el.querySelector('.state').innerHTML=`<b>${scrap}${g.scrap}</b><b class="good">+${M.income(g)} a turn</b><b class="ships">${icon('loadouts')}${R.deck(g).length} ships</b>${R.isHurt(g.flag)?`<b class="hull" data-mood="${hullLeft(g.flag)<45?'low':'mid'}" title="Flagship hull">${icon('heart')}${hullLeft(g.flag)}%</b>`:''}`;
  }
  el.tabIndex=-1;el.querySelector('.menu').onclick=e=>{if(!look)return ui.menu();ui.guard(e);ui.back();};el.querySelector('.chief').onclick=e=>ui.chief(e.currentTarget,e);{const b=el.querySelector('.peril');if(b)b.onclick=e=>ui.orders(b,e);}
  el.onkeydown=e=>{if(playing){if(['Escape','Enter',' '].includes(e.key)&&!e.repeat){e.preventDefault();skip(e);}return;}if(e.key==='Escape'&&!pending){e.preventDefault();if(sel===null)look?ui.back():ui.leave();else{sel=null;panel();}}};
  tiles();panel();
  // A large map begins where the fleet is, or where the arrow points, with the
  // boss in the picture as well when there is room for both. The place that is
  // advised goes before the boss.
  const tile=i=>cells.querySelector(`.hex[data-i="${i}"]`),eye=tile(sel??m.raids[0]?.to??m.at),haven=cells.querySelector('.haven'),room=field.clientHeight;
  if(eye&&field.scrollHeight>room+2){
    const pad=cells.offsetTop-field.offsetTop,span=l=>{const y=l.map(e=>e.offsetTop);return [Math.min(...y),Math.max(...y)+eye.offsetHeight];};
    const [high,low]=[[eye,haven,tile(chief())],[eye,haven??tile(chief())],[haven??eye]].map(l=>span(l.filter(Boolean))).find(([a,b],k)=>k===2&&haven||b-a+16<=room)??[0,Infinity];
    field.scrollTop=low<Infinity?high+pad-Math.max(12,(room-low+high)/2):eye.offsetTop+eye.offsetHeight/2-room*.55;
  }
  // Whoever goes to the cards goes against the one that is looked at.
  return {enter,get at(){return sel;},set(){if(!pending&&free(sel)&&foeAt(sel))M.aim(g,sel);},clear(){if(!pending)m.aim=null;}};
}
