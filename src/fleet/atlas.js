import {cards} from './cards.js';
import {sector} from './career.js';
import {icon,scrap} from './icons.js';
import {vessel} from './vessels.js';
import * as R from './rules.js';
import * as M from './realm.js';

// The map of a sector on the screen. What touches is next to each other, so there
// are no lines. A tap on a system tells what it would lead to, and the button does
// it. realm.js has the rules and game.js opens the map.
export const places={
  home:{icon:'home',name:'Home',text:'Your base. It can not be taken.'},
  fight:{icon:'hit',name:'Battle',text:'A ship and a module.'},
  elite:{icon:'elite',name:'Elite',text:'Better cards and more scrap.'},
  yard:{icon:'wrench',name:'Shipyard',text:'Repairs every ship, or improves one card.'},
  trade:{icon:'trade',name:'Trader',text:'Buys and sells cards for scrap.'},
  event:{icon:'event',name:'Unknown',text:'Something out there. It may help, or hurt.'},
  boss:{icon:'boss',name:'Boss',text:'Take it and the sector is won.'}
};
const good=t=>`<p class="plus">${icon('up')}<span>${t}</span></p>`,bad=t=>`<p class="minus">${icon('down')}<span>${t}</span></p>`,flat=t=>`<p>${icon('more')}<span>${t}</span></p>`;
export const told=list=>list.map(([ok,t])=>(ok===null?flat:ok?good:bad)(t)).join('');
const percent=p=>`${Math.round(100*p)}%`,mood=p=>p<.4?'low':p<.65?'mid':'high';
const hurt=g=>[...R.all(g),...R.posted(g)].map(s=>R.card(g,s.id)).filter(c=>c.hurt).sort((a,b)=>b.hurt*cards[b.kind].cost-a.hurt*cards[a.kind].cost);
// Cards in the hand that could be put to use in the fleet on the board.
export const waiting=g=>R.hand(g).filter(c=>cards[c.kind].type==='module'?[g.flag,...R.all(g)].some(s=>R.room(g,s,c.kind)):R.affordable(g,c.kind)&&R.firstSeat(g,c.kind)).length;
// Known chances, so that a second look at the map is not a second wait.
const known=new Map();
let last=null; // where the fleets stood when the map was last seen

// peek: it is only pulled in from the side. Nothing has happened before enter().
export function show(el,g,ui,peek=false){
  const m=M.realm(g),at=i=>m.cells[i],s=sector(m.i),many=M.fleets(g)>1,lead=M.boss(m);
  // The enemy's turn comes when the map is back, so that it is seen.
  if(!peek&&!m.stop&&M.enemyTurn(g))ui.save();
  const pending=!!m.aim?.raid;
  let sel=m.aim?.to??null;
  const won=m.won??[],fell=m.fell??[],news=m.news;
  const enter=()=>{if(!pending)m.aim=null;delete m.won;delete m.fell;m.news=[];ui.save();};
  if(!peek)enter();
  // Half a system to the right in every second row.
  const spot=c=>[c.c+(c.r%2)/2,c.r*.75],xs=m.cells.map(c=>spot(c)[0]),x0=Math.min(...xs),across=Math.max(...xs)-x0+1,down=Math.max(...m.cells.map(c=>c.r))*.75+1;
  const place=c=>{const [x,y]=spot(c);return `--x:${x-x0};--y:${y}`;};
  el.innerHTML=`<header class="plan"><div><h2>${s.title}</h2><p class="chief">${icon('boss')}<b>${s.boss}</b><span class="bar"><i></i></span><em></em></p><p class="state"></p></div><button class="menu round" aria-label="Menu">${icon('menu')}</button></header>
    <div class="field"><div class="cells" style="--across:${across};--down:${down}"></div></div>
    <footer><div class="choice ${many?'many':''}" aria-live="polite"></div><div class="both"></div></footer>`;
  const field=el.querySelector('.field'),cells=el.querySelector('.cells'),choice=el.querySelector('.choice'),both=el.querySelector('.both');
  const falls=(to=null)=>m.raids.filter(r=>r.from!==to&&!M.numbers(g).some(f=>m.at[f]===r.to&&(to===null||f!==M.now(g))));
  const strength=(more,less)=>percent(M.might(m,more,less));
  const free=i=>i!==null&&!at(i).own&&M.open(m).includes(i);

  function tiles(){
    const open=M.open(m);
    cells.innerHTML=m.cells.map((c,i)=>{
      const t=places[c.kind],near=open.includes(i),raid=c.own&&M.raidOn(m,i),guarded=!!c.guard,special=c.kind!=='fight';
      const state=c.own?`yours, pays ${M.pay(c)} a battle${raid?', raiders strike here next':''}`:near?guarded?'in reach':'in reach, nobody guards it':'out of reach';
      return `<button class="hex ${c.kind==='home'?'base':c.kind} ${c.own?'ours':near?'open':'far'} ${guarded?'held':''} ${won.includes(i)?'won':''} ${fell.includes(i)?'fell':''} ${raid?'raided':''}" data-i="${i}" style="${place(c)}" aria-label="${c.name}, ${t.name}, ${state}"><i class="tile"></i>${
        c.kind==='boss'?vessel('flagship',{side:1,family:R.met(c.guard).family,light:R.met(c.guard).light}):c.own&&!special?'':icon(c.kind==='fight'?'hit':t.icon)}${
        c.own?`<span class="yield">${scrap}${M.pay(c)}</span>`:near?guarded?'<b class="chance">…</b>':`<b>${t.name}</b>`:''}</button>`;
    }).join('')+m.raids.map(r=>{
      const [a,b]=[spot(at(r.from)),spot(at(r.to))],x=(b[0]-a[0]),y=(b[1]-a[1])*1.155;
      return `<span class="arrow" style="--x:${a[0]+x*.58-x0};--y:${a[1]+(b[1]-a[1])*.58};--turn:${Math.atan2(y,x).toFixed(3)}rad"><svg viewBox="0 0 60 44" aria-hidden="true"><path d="M3 14h29V3l25 19-25 19V30H3z"/></svg></span>`;
    }).join('')+M.numbers(g).map(f=>{
      // Two in one place stand side by side.
      const c=at((last?.i===m.i&&last.at[f]!==undefined?last.at:m.at)[f]),twins=M.numbers(g).filter(k=>m.at[k]===m.at[f]),k=twins.indexOf(f)-(twins.length-1)/2;
      return `<span class="token ${f===M.now(g)?'now':''}" data-f="${f}" style="${place(c)};--side:${k}">${vessel('flagship')}${many?`<u>${f+1}</u>`:''}</span>`;
    }).join('');
    for(const b of cells.querySelectorAll('.hex'))b.onclick=()=>{if(pending)return;const i=+b.dataset.i;sel=sel===i?null:i;ui.sound('place');
      // A tap on one of your fleets is a tap on that fleet.
      const here=M.guards(g,i);if(sel!==null&&here.length&&!here.includes(M.now(g))){M.take(g,here[0]);ui.save();tiles();}
      panel();};
    fly();ask();
  }
  // From where they stood to where they stand.
  function fly(){
    const go=()=>{for(const b of cells.querySelectorAll('.token')){const [x,y]=spot(at(m.at[+b.dataset.f]));b.style.setProperty('--x',x-x0);b.style.setProperty('--y',y);}last={i:m.i,at:[...m.at]};};
    if(last?.i===m.i&&!ui.still)setTimeout(go,60);else go();
  }
  // ---- chances --------------------------------------------------------------
  // Too much command is shared, so a change in another fleet counts as well.
  const key=(f,foe)=>JSON.stringify([M.fleetOf(g,f),foe,R.over(g)]);
  function chance(f,foe,tell){
    const k=key(f,foe);if(known.has(k))return tell(known.get(k));
    ui.chance(foe,p=>{if(known.size>400)known.clear();known.set(k,p);tell(p);},M.fleetOf(g,f));
  }
  // The ones in reach, one after the other, for the fleet that is chosen.
  let round=0;
  function ask(){
    const run=++round,list=[...cells.querySelectorAll('.hex.open.held')];ui.forget();
    // An old number is worse than none, as after a repair.
    for(const b of list){const c=b.querySelector('.chance');if(c&&!pending&&!known.has(key(M.now(g),M.guardOf(g,+b.dataset.i)))){c.textContent='…';delete c.dataset.mood;}}
    const next=()=>{
      const b=list.shift();if(!b||run!==round||el.hidden)return;
      const f=M.now(g);
      setTimeout(()=>{if(run!==round||el.hidden||g.map!==m)return;
        chance(f,M.guardOf(g,+b.dataset.i),p=>{const c=b.querySelector('.chance');if(c){c.textContent=p<0?'!':percent(p);c.dataset.mood=mood(p);}marks();next();});},0);
    };
    if(!pending)next();marks();
  }
  // The same numbers in the panel, for each fleet that could go.
  function marks(){
    for(const b of choice.querySelectorAll('[data-chance]')){
      const f=+b.dataset.chance,foe=pending?M.target(g):at(sel).own?M.raidOn(m,sel)?.foe:M.guardOf(g,sel),k=foe&&key(f,foe);
      if(!foe||b.dataset.k===k)continue;
      if(known.has(k)){const p=known.get(k);b.dataset.k=k;b.textContent=p<0?`${-p} command too much`:`${b.dataset.word??''}${percent(p)}`;b.dataset.mood=mood(p);}
      else if(!b.dataset.asked){b.dataset.asked=1;ui.chance(foe,p=>{known.set(k,p);marks();},M.fleetOf(g,f));}
    }
  }
  // ---- what a tap would lead to ---------------------------------------------
  const face=f=>{const e=R.met(f);return vessel('flagship',{side:1,family:e.family,light:e.light});};
  const ask1=(pic,title,text,odds=null)=>`<div class="ask">${pic}<div><b>${title}</b>${odds===null?'':`<em class="chance" data-chance="${odds}" data-word="Win chance ">Win chance …</em>`}${text?`<span>${text}</span>`:''}</div></div>`;
  const chips=()=>many?`<div class="from">${M.numbers(g).map(f=>`<button data-f="${f}" aria-pressed="${f===M.now(g)}">${vessel('flagship')}Fleet ${f+1}<small data-chance="${f}">…</small></button>`).join('')}</div>`:'';
  // Why a system falls: this fleet leaves it, or nobody was there.
  const gone=l=>!l.length?'':bad(l.length>1?`${l.map(r=>at(r.to).name).join(' and ')} fall. Nobody stays there`:`${at(l[0].to).name} falls${M.guards(g,l[0].to).includes(M.now(g))?' when you leave it':'. Nobody is there'}`);
  function panel(){
    let html,go=null,act,extra='';
    for(const b of cells.querySelectorAll('.hex'))b.classList.toggle('on',+b.dataset.i===sel);
    const spare=waiting(g),mineBtn=`<button class="fleet">${many?`Fleet ${M.now(g)+1}`:'My fleet'}${spare?`<u aria-label="${spare} cards to place">${spare}</u>`:''}</button>`;
    if(pending){
      const c=at(m.aim.to);
      html=ask1(face(M.target(g)),`Raiders attack ${c.name}`,'',M.now(g))+flat(`${many?`Fleet ${M.now(g)+1}`:'Your fleet'} is there to meet them`);
      extra='<button class="quick">Just the result</button>';go='Defend';act=()=>ui.fight();
    }else if(m.joined&&sel===null){
      html=ask1(vessel('flagship'),`Fleet ${m.joined} joins you`,M.crew(g,m.joined-1).length?'One can guard while another attacks. It took ships from your hand, and brings 4 command.':'One can guard while another attacks. It brings a flagship and 4 command.');
      extra=`<button class="other">See fleet ${m.joined}</button>`;go='OK';act=()=>{delete m.joined;ui.save();panel();};
    }else if(sel===null){
      const r=m.raids[0],n=m.raids.length;
      html=r?ask1(icon('hit','warn'),n>1?`Raiders strike ${m.raids.map(r=>at(r.to).name).join(' and ')} next`:`Raiders strike ${at(r.to).name} next`,`After your next turn. Be there, or take ${n>1?'the systems they come from':`${at(r.from).name}, where they come from`}.`)
        :M.mine(m).length<3&&!news.length?ask1(icon('fly'),`Take ${s.boss}`,`Each system you hold makes the boss weaker. ${spare?`First, place your ${spare===1?'new card':`${spare} new cards`}.`:'Tap one next to yours.'}`)
        :spare?ask1(icon('cardgift'),`${spare} ${spare===1?'card':'cards'} to place`,'Your chances grow when they are in the fleet.')
        :news.length?ask1(icon('down','warn'),news.join('. '),'Tap it to take it back.')
        :ask1(icon('fly'),'Where to?','Tap a system next to yours.');
    }else{
      const c=at(sel),t=places[c.kind],pays=`+${M.pay(c)} scrap a battle`;
      if(c.own){
        const r=M.raidOn(m,sel),here=M.guards(g,sel),now=here.includes(M.now(g));
        const perk=c.kind==='yard'?good('Repairs cost half while you hold it'):c.kind==='elite'?good(`Counts three times against ${s.boss}`):c.kind==='trade'&&c.wait>0?flat(`New goods in ${c.wait} ${c.wait===1?'battle':'battles'}`):'';
        if(r){
          html=ask1(face(r.foe),`Raiders strike ${c.name} next`,'',M.now(g))+chips()+(here.length?good(`${many?`Fleet ${here[0]+1}`:'Your fleet'} is there`):bad(`Nobody is there. ${s.boss} would grow to ${strength([],[sel])}`));
          // To wait for one is to let the others do as they please.
          if(now)html+=gone(m.raids.filter(x=>x!==r&&!M.guards(g,x.to).length));
          if(now){go='Wait for them';act=()=>{M.wait(g);ui.save();ui.again();};}
          else{go='Fly here <small>free</small>';act=()=>{M.move(g,sel);ui.sound('power');ui.save();tiles();panel();};}
        }else{
          html=ask1(c.kind==='fight'?vessel('flagship'):icon(t.icon),`${c.name}${c.kind==='fight'||c.kind==='home'?'':`, ${t.name.toLowerCase()}`}`,c.kind==='home'?t.text:'')+good(pays)+perk;
          if(M.trades(c)){go='Trade';act=()=>{M.trade(g,sel);ui.save();ui.visit();};}
          else if((many||m.raids.length)&&!now){go='Fly here <small>free</small>';act=()=>{M.move(g,sel);ui.sound('power');ui.save();tiles();panel();};}
        }
      }else if(!free(sel)){
        html=ask1(c.kind==='boss'?face(c.guard):icon(c.kind==='fight'?'hit':t.icon),c.kind==='boss'?s.boss:`${c.name}, ${t.name.toLowerCase()}`,c.kind==='boss'?`${t.text} Every system you hold makes it weaker.`:t.text)+flat('Take a system next to it first');
      }else{
        const f=M.guardOf(g,sel),stops=M.raidFrom(m,sel),lost=falls(sel),after=c.kind==='boss'?null:strength([sel],lost.map(r=>r.to));
        html=f?ask1(face(f),c.kind==='boss'?s.boss:`${R.met(f).name} at ${c.name}`,'',M.now(g))+chips()
          :ask1(icon(t.icon),`${c.name}, ${t.name.toLowerCase()}`,`${c.used?'Yours again.':t.text} Nobody guards it.`);
        if(c.kind==='boss')html+=good('Win here and the sector is yours');
        else html+=good(`${!f||f.plain?'':c.kind==='elite'?'Better cards, ':'New cards, '}${pays}`)+(after===strength()?'':(M.might(m,[sel],lost.map(r=>r.to))<M.might(m)?good:bad)(`${s.boss} ${strength()} → ${after}`));
        if(stops)html+=good(`${f?'A win stops':'Stops'} the raid on ${at(stops.to).name}`);
        html+=gone(lost);
        go=f?'Attack':'Fly there <small>one turn</small>';
        act=()=>{
          if(f){M.aim(g,sel);ui.save();return ui.fight();}
          if(M.land(g,sel)){ui.save();return ui.visit();}
          ui.sound('power');ui.save();ui.again();
        };
      }
    }
    choice.innerHTML=html;both.innerHTML=(pending?extra:extra||(spare&&sel===null&&!m.raids.length?mineBtn.replace('"fleet"','"fleet next"'):mineBtn))+(go?`<button class="next">${go}</button>`:'');
    const on=(q,f)=>{const b=el.querySelector(q);if(b)b.onclick=f;};
    if(go)on('.both .next',act);on('.quick',()=>ui.settle());
    on('.other',()=>{M.take(g,m.joined-1);delete m.joined;ui.leave();});
    // Off to the cards, against the one that was looked at.
    on('.fleet',()=>ui.leave());
    for(const b of choice.querySelectorAll('.from button'))b.onclick=()=>{M.take(g,+b.dataset.f);ui.save();tiles();panel();};
    top();marks();
    // What was tapped may be gone. The keys still belong to the map.
    if(!el.contains(document.activeElement))(cells.querySelector('.hex.on')??el).focus({preventScroll:true});
  }
  function top(){
    const p=M.might(m),list=hurt(g),sum=list.reduce((n,c)=>n+c.fix,0),bar=el.querySelector('.chief');
    bar.querySelector('i').style.width=percent(p);bar.querySelector('em').textContent=percent(p);
    el.querySelector('.state').innerHTML=`<b>${scrap}${g.scrap}</b><b class="good">+${M.income(g)} a battle</b>${list.length?`<button class="mendnow">${icon('wrench')}Repair ${list.length} ${scrap}${sum}</button>`:''}`;
    const b=el.querySelector('.mendnow');
    if(b)b.onclick=()=>{const n=list.filter(c=>R.repair(g,c)).length;if(!n)return ui.toast('Not enough scrap yet.');if(n<list.length)ui.toast(`Repaired ${n}. Not enough scrap for the rest.`);ui.sound('power');ui.save();ask();panel();};
  }
  el.tabIndex=-1;el.querySelector('.menu').onclick=()=>ui.menu();
  el.onkeydown=e=>{if(e.key==='Escape'&&!pending){e.preventDefault();if(sel===null)ui.leave();else{sel=null;panel();}}};
  tiles();panel();
  // A large map begins where the fleet is, or where the arrow points.
  const eye=cells.querySelector(`.hex[data-i="${sel??m.raids[0]?.to??m.at[M.now(g)]}"]`);
  if(eye&&field.scrollHeight>field.clientHeight+2)field.scrollTop=eye.offsetTop+eye.offsetHeight/2-field.clientHeight*.55;
  // Whoever goes to the cards goes against the one that is looked at.
  return {enter,set(){if(free(sel)&&at(sel).guard)M.aim(g,sel);},clear(){if(!pending)m.aim=null;}};
}
