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
// When the boss is here, in the same words everywhere.
export const comes=(m,name)=>{const n=M.toGo(m);return n?`${name} comes in ${n} ${n===1?'turn':'turns'}`:`${name} comes next`;};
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
// The raids and the turns that are left when the refit is over.
const ahead=m=>({...m,raids:m.raids.filter(r=>!m.cells[r.from].own&&m.cells[r.to].own),left:M.toGo(m),due:false,aim:null});
const good=t=>`<p class="plus">${icon('up')}<span>${t}</span></p>`,bad=t=>`<p class="minus">${icon('down')}<span>${t}</span></p>`,flat=t=>`<p>${icon('more')}<span>${t}</span></p>`;
export const told=list=>list.map(([ok,t])=>(ok===null?flat:ok?good:bad)(t)).join('');
const percent=p=>`${Math.round(100*p)}%`,mood=p=>p<.4?'low':p<.65?'mid':'high';
// Known chances, so that a second look at the map is not a second wait.
const known=new Map();
let last=null; // where the fleets stood when the map was last seen

// peek: it is only pulled in from the side. Nothing has happened before enter().
// look: from the refit, to plan ahead. It is the map as it will be after it, there
// are no orders, and nothing is changed. There is no hand yet, so the chances are
// those of the whole deck, over some hands of it.
export function show(el,g,ui,peek=false,look=false){
  const m=look?ahead(M.realm(g)):M.realm(g),at=i=>m.cells[i],s=sector(m.i,m.pic);
  // The enemy's turn comes when the map is back, so that it is seen.
  if(!peek&&!m.stop&&M.enemyTurn(g))ui.save();
  const pending=M.pressed(m),came=M.cornered(m);
  let sel=look?M.toGo(m)?null:M.boss(m):m.aim?.to??ui.eyed??null;
  const won=look?[]:m.won??[],fell=look?[]:m.fell??[],news=look?[]:m.news;
  const enter=()=>{if(!pending)m.aim=null;delete m.won;delete m.fell;m.news=[];ui.save();};
  if(!peek)enter();
  // Half a system to the right in every second row.
  const spot=c=>[c.c+(c.r%2)/2,c.r*.75],xs=m.cells.map(c=>spot(c)[0]),x0=Math.min(...xs),across=Math.max(...xs)-x0+1,down=Math.max(...m.cells.map(c=>c.r))*.75+1;
  const place=c=>{const [x,y]=spot(c);return `--x:${x-x0};--y:${y}`;};
  el.innerHTML=`<header class="plan"><div><p class="act"><b>${s.act}</b><span>${came?`${s.boss} is here`:comes(m,s.boss)}</span></p><h2>${s.title}${chip(g)}</h2><button class="chief" title="Your power against ${s.boss}. 100 is an even fight">${icon('boss')}<b>Power</b><span class="bar"><i></i></span><em></em><small>/ 100</small>${icon('more')}</button><p class="state"></p></div>${look?`<button class="menu round" aria-label="Back to Refit">${icon('close')}</button>`:`<button class="menu round" aria-label="Menu">${icon('menu')}</button>`}</header>
    <div class="field"><div class="cells" style="--across:${across};--down:${down}"></div></div>
    <footer><div class="choice" aria-live="polite"></div><p class="basis"></p><div class="both"></div></footer>`;
  const field=el.querySelector('.field'),cells=el.querySelector('.cells'),choice=el.querySelector('.choice'),both=el.querySelector('.both');
  const falls=(to=null)=>m.raids.filter(r=>r.from!==to&&!(m.at===r.to&&to===null));
  // How much weaker or stronger the boss gets, of what it is now.
  const change=(more,less)=>Math.round(100*(M.might(m,more,less)/M.might(m)-1));
  const free=i=>i!==null&&!at(i).own&&M.open(m).includes(i);

  function tiles(){
    const open=M.open(m);
    cells.innerHTML=m.cells.map((c,i)=>{
      const t=places[c.kind],near=open.includes(i),raid=c.own&&M.raidOn(m,i),guarded=!!c.guard,special=c.kind!=='fight';
      const state=c.gone?'burned':c.own?`yours, pays ${M.pay(c,g)} a battle${raid?', raiders strike here next':''}`:near?guarded?'in reach':'in reach, nobody guards it':'out of reach';
      return `<button class="hex ${c.kind==='home'?'base':c.kind} ${c.own?'ours':c.gone?'gone':near?'open':'far'} ${guarded?'held':''} ${won.includes(i)?'won':''} ${fell.includes(i)?'fell':''} ${raid?'raided':''}" data-i="${i}" style="${place(c)}" aria-label="${c.name}, ${t.name}${guarded?`, ${threatOf(c.guard).name}`:''}, ${state}"><i class="tile"></i>${
        c.kind==='boss'?vessel('flagship',{side:1,family:R.met(c.guard).family,light:R.met(c.guard).light})+(c.own?'':`<span class="type">${icon(threatOf(c.guard).icon)}</span>`):c.own&&!special?'':guarded&&!c.own?`${special?icon(t.icon):''}<span class="type">${icon(threatOf(c.guard).icon)}</span>`:icon(t.icon)}${
        c.own?`<span class="yield">${scrap}${M.pay(c,g)}</span>`:near?guarded?pending?'':'<b class="chance">…</b>':`<b>${t.short??t.name}</b>`:''}</button>`;
    }).join('')+m.raids.map(r=>{
      const [a,b]=[spot(at(r.from)),spot(at(r.to))],x=(b[0]-a[0]),y=(b[1]-a[1])*1.155;
      return `<span class="arrow" style="--x:${a[0]+x*.58-x0};--y:${a[1]+(b[1]-a[1])*.58};--turn:${Math.atan2(y,x).toFixed(3)}rad"><svg viewBox="0 0 60 44" aria-hidden="true"><path d="M3 14h29V3l25 19-25 19V30H3z"/></svg></span>`;
    }).join('')+`<span class="token now" style="${place(at(last?.i===m.i&&!look?last.at:m.at))};--side:0">${vessel('flagship')}</span>`;
    for(const b of cells.querySelectorAll('.hex'))b.onclick=()=>{if(pending)return;const i=+b.dataset.i;sel=sel===i?null:i;ui.sound('place');
      panel();};
    if(!look)fly();ask();
  }
  // From where they stood to where they stand.
  function fly(){
    const go=()=>{const b=cells.querySelector('.token'),[x,y]=spot(at(m.at));b.style.setProperty('--x',x-x0);b.style.setProperty('--y',y);last={i:m.i,at:m.at};};
    if(last?.i===m.i&&!ui.still)setTimeout(go,60);else go();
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
      setTimeout(()=>{if(run!==round||el.hidden||g.map.cells!==m.cells)return;
        chance(M.guardOf(g,+b.dataset.i),p=>{const c=b.querySelector('.chance');if(c){c.textContent=p<0?'!':percent(p);c.dataset.mood=mood(p);}marks();next();});},0);
    };
    if(!pending)next();marks();
  }
  // What the numbers were worked out with.
  const basis=()=>look?'with a hand of this deck, set up by Auto':R.all(g).length?'with your board as it stands':'with this hand, set up by Auto';
  // The same number in the panel.
  function marks(){
    for(const b of choice.querySelectorAll('[data-chance]')){
      const foe=pending?M.target(g):at(sel).own?M.raidOn(m,sel)?.foe:M.guardOf(g,sel),k=foe&&key(foe);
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
  const strikes=l=>{const alone=l.filter(r=>m.at!==r.to).map(r=>at(r.to).name);return `They come right after this refit. ${!alone.length?'Your fleet is there to meet them.':l.length===1?'Nobody is there, so it will fall.':`Nobody is at ${alone.join(' or ')}, so ${alone.length>1?'they':'it'} will fall.`}`;};
  // Who waits there, ship by ship, so that the refit can be made for it.
  const crowd=f=>{if(!look)return '';const e=R.met(f);return `<div class="crowd" role="img" aria-label="${[e.flag,...e.front,...e.back,...e.wings].map(u=>[cards[u.kind].name,...u.modules.map(c=>cards[c.kind].name)].join(' with ')).join('. ')}">${[e.flag,...e.front,...e.back,...e.wings].map(u=>`<span class="${u.kind}">${vessel(u.kind,{side:1,family:e.family,light:e.light,level:u.level})}<em>${u.modules.map(c=>icon(c.kind)).join('')}</em></span>`).join('')}</div>`;};
  // Why a system falls: the fleet leaves it, or was not there.
  const gone=l=>!l.length?'':bad(l.length>1?`${l.map(r=>at(r.to).name).join(' and ')} fall. Nobody stays there`:`${at(l[0].to).name} falls${m.at===l[0].to?' when you leave it':'. Nobody is there'}`);
  // What there is to fight with next, so that a place can be chosen for it.
  const held=()=>`<div class="held" aria-label="Your flagship and your hand"><span title="Flagship" class="lead">${vessel('flagship',{level:g.flag.level,hurt:g.flag.hurt})}${plate(g.flag)}</span>${g.hand.map(id=>R.card(g,id)).map(c=>`<span title="${cards[c.kind].name}">${vessel(c.kind,{level:c.level,id:c.id,hurt:c.hurt})}${plate(c)}${c.level>1?`<u class="lv">${c.level}</u>`:''}</span>`).join('')}</div>`;
  function panel(){
    let html,go=null,act,extra='';
    for(const b of cells.querySelectorAll('.hex'))b.classList.toggle('on',+b.dataset.i===sel);
    const ready=!!R.all(g).length,mineBtn='<button class="fleet">My hand</button>';
    if(pending){
      const c=at(m.aim.to);
      html=came?ask1(face(M.target(g)),`${s.boss} is here`,'',0)+flat(M.escape(g)?`Your turns are over. Meet it now, or retreat for ${ui.bill()}`:R.holds(g,'hold')?'Your turns are over. A fleet that holds the line can not retreat':'You are down to Home, with nowhere left to retreat to')+type(M.target(g))
        :ask1(face(M.target(g)),`Raiders attack ${c.name}`,'',0)+flat(M.escape(g)?`Your fleet is there. Meet them, or retreat for ${ui.bill()}`:'Your fleet is there to meet them')+type(M.target(g));
      // A boss is worth another look at the board, and never a result by a slip.
      extra=M.escape(g)?'<button class="off">Retreat</button>':came?ready?mineBtn:'':'<button class="quick">Just the result</button>';go=ready?'Defend':'Play my hand';act=()=>ui.fight();
    }else if(look&&sel===null){
      const r=m.raids[0],n=M.toGo(m);
      html=r?ask1(icon('hit','warn'),`Raiders strike ${m.raids.map(r=>at(r.to).name).join(' and ')} next`,strikes(m.raids))
        :ask1(icon(n?'fly':'boss',n?'':'warn'),n?'Plan ahead':`${s.boss} comes next`,n?`After this refit you have ${n} ${n===1?'turn':'turns'} before ${s.boss}. Tap a system to see what waits there.`:'There are no turns left. Get the deck ready for it.');
    }else if(sel===null){
      const r=m.raids[0],n=m.raids.length;
      html=r?ask1(icon('hit','warn'),n>1?`Raiders strike ${m.raids.map(r=>at(r.to).name).join(' and ')} next`:`Raiders strike ${at(r.to).name} next`,`After your next turn. Be there, or take ${n>1?'the systems they come from':`${at(r.from).name}, where they come from`}.`)
        :M.mine(m).length<3&&!news.length?ask1(icon('fly'),m.i===end?`${s.boss} is the last one`:`Beat ${s.boss}`,`It comes in ${m.left} turns. Good picks, upgrades and systems raise your power. At 100 it is an even fight.`)
        :news.length?ask1(icon('down','warn'),news.join('. '),'Tap it to take it back.')
        :ask1(icon('fly'),'Where to?',m.left===1?`This is your last turn. Then ${s.boss} comes.`:`You have ${m.left} turns before ${s.boss}. At power 100 it is an even fight.`);
      html+=held();
    }else{
      const c=at(sel),t=places[c.kind],pays=`+${M.pay(c,g)} scrap a battle`;
      if(c.gone)html=ask1(icon('down','warn'),`${c.name} is burned`,`${s.boss} took it when you retreated.`);
      else if(c.own){
        const r=M.raidOn(m,sel),now=M.guarded(g,sel);
        const perk=c.kind==='yard'?good('Rebuilding a ship costs half while you hold it'):c.kind==='dock'?good('Repairs cost half while you hold it'):c.kind==='elite'?good(`Counts three times against ${s.boss}`):c.kind==='trade'&&c.wait>0?flat(`New goods in ${c.wait} ${c.wait===1?'battle':'battles'}`):'';
        if(r){
          html=ask1(face(r.foe),`Raiders strike ${c.name} next`,look?strikes([r]):'',0)+(look?type(r.foe)+crowd(r.foe):now?good('Your fleet is there'):bad(`Nobody is there. ${s.boss} would grow ${change([],[sel])}% stronger`));
          // To wait for one is to let the others do as they please.
          if(now&&!look)html+=gone(m.raids.filter(x=>x!==r&&!M.guarded(g,x.to)));
          if(now){go='Wait for them';act=()=>{M.wait(g);ui.save();ui.again();};}
          else{go='Fly here <small>free</small>';act=()=>{M.move(g,sel);ui.sound('power');ui.save();tiles();panel();};}
        }else{
          html=ask1(c.kind==='fight'?vessel('flagship'):icon(t.icon),`${c.name}${c.kind==='fight'||c.kind==='home'?'':`, ${t.name.toLowerCase()}`}`,c.kind==='home'?t.text:'')+good(pays)+perk;
          if(M.trades(c)){go='Trade';act=()=>{M.trade(g,sel);ui.save();ui.visit();};}
          else if(m.raids.length&&!now){go='Fly here <small>free</small>';act=()=>{M.move(g,sel);ui.sound('power');ui.save();tiles();panel();};}
        }
      }else if(!free(sel)){
        html=ask1(c.kind==='boss'?face(c.guard):icon(c.kind==='fight'?'hit':t.icon),c.kind==='boss'?s.boss:`${c.name}, ${t.name.toLowerCase()}`,c.guard?'':t.text,look&&c.guard?0:null)+(c.guard?type(c.guard)+crowd(c.guard):'')+(look&&c.kind==='boss'&&!M.toGo(m)?'':flat('Take a system next to it first'));
      }else{
        const f=M.guardOf(g,sel),stops=M.raidFrom(m,sel),lost=falls(sel),after=c.kind==='boss'?0:change([sel],lost.map(r=>r.to));
        html=f?ask1(face(f),c.kind==='boss'?s.boss:`${R.met(f).name} at ${c.name}`,'',0)
          :ask1(icon(t.icon),`${c.name}, ${t.name.toLowerCase()}`,`${c.used?'Yours again.':t.text} Nobody guards it.`);
        if(f)html+=type(f)+crowd(f);
        if(c.kind==='boss')html+=good(m.i===end?'Win here and the war is won':`Win here and the act is won${M.early(m)?`. +${M.early(m)} scrap for ${m.left-1} spare ${m.left===2?'turn':'turns'}`:''}`);
        else html+=good(`${!f||f.plain?'':c.kind==='elite'?R.holds(g,'hunters')?'Two better ships and a module, ':'A better ship and a module, ':'A new ship, '}${pays}`)+(!after?'':(after<0?good:bad)(`${s.boss} gets ${Math.abs(after)}% ${after<0?'weaker':'stronger'}`));
        if(stops)html+=good(`${f?'A win stops':'Stops'} the raid on ${at(stops.to).name}`);
        if(!look)html+=gone(lost);
        go=f?ready?'Attack':'Play my hand':'Fly there <small>one turn</small>';
        act=()=>{
          if(f){M.aim(g,sel);ui.save();return ui.fight();}
          if(M.land(g,sel)){ui.save();return ui.visit();}
          ui.sound('power');ui.save();ui.again();
        };
      }
    }
    if(look){go=null;if(sel!==null&&at(sel).kind==='boss'&&!M.toGo(m))html+=bad('It comes right after this refit');extra='<button class="next">Back to Refit</button>';}
    choice.innerHTML=html;both.innerHTML=look?extra:(pending?extra:go==='Play my hand'?'':mineBtn)+(go?`<button class="next">${go}</button>`:'');
    const on=(q,f)=>{const b=el.querySelector(q);if(b)b.onclick=f;};
    if(go)on('.both .next',e=>{ui.guard(e);act();});on('.quick',()=>ui.settle());on('.off',e=>{ui.guard(e);ui.away(el.querySelector('.off'));});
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
    el.querySelector('.state').innerHTML=`<b>${scrap}${g.scrap}</b><b class="good">+${M.income(g)} a battle</b><b class="ships">${icon('loadouts')}${R.deck(g).length} ships</b>${R.isHurt(g.flag)?`<b class="hull" data-mood="${hullLeft(g.flag)<45?'low':'mid'}" title="Flagship hull">${icon('heart')}${hullLeft(g.flag)}%</b>`:''}`;
  }
  el.tabIndex=-1;el.querySelector('.menu').onclick=e=>{if(!look)return ui.menu();ui.guard(e);ui.back();};el.querySelector('.chief').onclick=e=>ui.chief(e.currentTarget,e);{const b=el.querySelector('.peril');if(b)b.onclick=e=>ui.orders(b,e);}
  el.onkeydown=e=>{if(e.key==='Escape'&&!pending){e.preventDefault();if(sel===null)look?ui.back():ui.leave();else{sel=null;panel();}}};
  tiles();panel();
  // A large map begins where the fleet is, or where the arrow points.
  const eye=cells.querySelector(`.hex[data-i="${sel??m.raids[0]?.to??m.at}"]`);
  if(eye&&field.scrollHeight>field.clientHeight+2)field.scrollTop=eye.offsetTop+eye.offsetHeight/2-field.clientHeight*.55;
  // Whoever goes to the cards goes against the one that is looked at.
  return {enter,get at(){return sel;},set(){if(!pending&&free(sel)&&at(sel).guard)M.aim(g,sel);},clear(){if(!pending)m.aim=null;}};
}
