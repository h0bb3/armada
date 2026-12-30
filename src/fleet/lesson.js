import {cards,fill,weak,ionTold} from './cards.js';
import {muster,lie,strength,matchups} from './combat.js';
import {charge,clock,stand,told} from './hindsight.js';
import {icon,scrap} from './icons.js';
import {vessel,hullLeft} from './vessels.js';
import {places} from './atlas.js';
import * as R from './rules.js';
import {combosOf} from './combos.js';
import {how as toStyle} from './treeview.js';
import * as M from './realm.js';

// The page that says it is over names what would have helped (hindsight.js). Here
// each of those lines is explained, in this order: what it means, what you did,
// what you could have done, why that is better and where it is done. Pictures
// and numbers come from the game as it still stands, with the lost battle in it.
//   g      the game that is over      o      g.over
//   loss   what a retreat costs: {name, came, ship}, the system, if a boss burns it, and if a ship stays
//   tried  how the battles went that were fought again, by the key of the line
// The fleet as it lay there: some grounds take the shields or the thrusters away.
const laid=(g,f)=>lie(muster(f,0),R.enemy(g).ground);
const low=kind=>cards[kind].name.toLowerCase();
const signs={mend:'wrench',places:'swap',store:'loader',target:'hit',leave:'retreat',scrap:'gem',away:'retreat'};
const why=list=>list.length?`<h4>Why it is better</h4><ul class="why">${list.map(t=>`<li>${t}</li>`).join('')}</ul>`:'';
const how=text=>`<p class="how">${icon('more')}<span><b>Next time</b> ${text}</span></p>`;
const shipOf=(g,id)=>id?{...R.card(g,id)}:{...g.flag,id:0,kind:'flagship'};
const pic=c=>vessel(c.kind,{id:c.id,level:c.level,hurt:c.hurt});

// ---- the same ships in other places ---------------------------------------
const wide=400,high=196,seat=(row,i)=>row==='front'?[wide*(i+.5)/4,high*.25]:[wide*(i+1)/4,high*.75];
const spots={front:['far left','left','right','far right'],back:['left','middle','right']};
const where=(row,i)=>`${row}, ${spots[row][i]}`;
// The way of a ship to its new place, bent so that two that change places do
// not lie on each other, and with an end you can see over a ship.
function arrow([x,y],[u,v],n){
  const d=Math.hypot(u-x,v-y)||1,ex=(u-x)/d,ey=(v-y)/d,bow=Math.min(34,d*.24),cx=(x+u)/2-ey*bow,cy=(y+v)/2+ex*bow;
  const cut=(ax,ay,r)=>{const l=Math.hypot(cx-ax,cy-ay)||1;return [ax+(cx-ax)/l*r,ay+(cy-ay)/l*r];};
  const a=cut(x,y,Math.min(30,d*.28)),b=cut(u,v,Math.min(30,d*.28)),l=Math.hypot(b[0]-cx,b[1]-cy)||1,hx=(b[0]-cx)/l,hy=(b[1]-cy)/l,f=t=>t.map(n=>Math.round(n*10)/10).join(' ');
  const line=`M${f(a)}Q${f([cx,cy])} ${f(b)}`,head=`M${f([b[0]+hx*13,b[1]+hy*13])}L${f([b[0]-hy*8,b[1]+hx*8])}L${f([b[0]+hy*8,b[1]-hx*8])}Z`;
  return `<g data-n="${n}"><path class="under" d="${line}"/><path d="${line}"/><path class="head" d="${head}"/></g>`;
}
function board(f,title,p,mark,nr,lines=''){
  const cell=(row,s,i)=>{
    const [x,y]=seat(row,i),n=s&&nr.has(s.id);
    return `<span class="post ${s?n?'moved':'':'empty'}" style="left:${100*x/wide}%;top:${100*y/high}%">${s?pic(s):''}</span>`;
  };
  return `<figure class="stand ${mark}"><figcaption><span>${title}</span><b>${p}%</b></figcaption><div class="lineup" role="img" aria-label="${title}: ${['front','back'].map(row=>`${row} ${f[row].map(s=>s?low(s.kind):'empty').join(', ')}`).join('. ')}"><i>Front</i><i>Back</i><div class="plot">${['front','back'].map(row=>f[row].map((s,i)=>cell(row,s,i)).join('')).join('')}<svg viewBox="0 0 ${wide} ${high}" aria-hidden="true">${lines}${['front','back'].flatMap(row=>f[row].map((s,i)=>{const n=s&&nr.get(s.id),[x,y]=seat(row,i);return (s?`<text class="name" x="${x}" y="${y+40}">${cards[s.kind].name}</text>`:'')+(n?`<g class="tag"><circle cx="${x-34}" cy="${y-32}" r="12"/><text x="${x-34}" y="${y-27}">${n}</text></g>`:'');})).join('')}</svg></div></div></figure>`;
}
export function movesOf(f,x){
  const at=f=>new Map(['front','back'].flatMap(row=>f[row].flatMap((s,i)=>s?[[s.id,[row,i]]]:[]))),a=at(f),b=at(x);
  return [...a].filter(([id,[row,i]])=>b.get(id)[0]!==row||b.get(id)[1]!==i).map(([id,from])=>({id,from,to:b.get(id)}));
}
const gives={
  shield:(a,b)=>`${a} shares its shield with ${b}.`,repair:(a,b)=>`${a} mends ${b}.`,medic:(a,b)=>`${a} mends ${b}.`,
  cover:(a,b,u,n)=>`${b} stands behind ${a}, and ${u.weld?'mends':'hits'} ${n}% ${u.weld?'more':'harder'}.`
};
function others(g,x,had,tried){
  const f=R.fleet(g),y=stand(f,x.put),moves=movesOf(f,y),nr=new Map(moves.map((m,i)=>[m.id,i+1]));
  // One with a number is said with it, since there may be two of a kind.
  const twins=(id,k)=>[...f.front,...f.back].some(s=>s&&s.id!==id&&s.kind===k);
  const name=id=>{const k=shipOf(g,id).kind;return nr.has(id)?`your ${low(k)} <s class="nr">${nr.get(id)}</s>`:twins(id,k)?`the ${low(k)} that stays`:`your ${low(k)}`;},upper=t=>t[0].toUpperCase()+t.slice(1);
  const list=[],falls=[...x.falls??[]],less=falls.filter(([,a,b])=>a-b>=15).sort((a,b)=>b[1]-b[2]-a[1]+a[2]).slice(0,2),more=falls.filter(([,a,b])=>b-a>=15).sort((a,b)=>b[2]-b[1]-a[2]+a[1])[0];
  for(const [id,a,b] of less)list.push(`${upper(name(id))} falls in ${b} of 100 battles, not in ${a}.`);
  const links=f=>new Map(laid(g,f).flatMap(u=>u.in).filter(l=>gives[l.kind]&&!l.from.wing&&!l.to.wing).map(l=>[[l.kind,l.from.spec.id??0,l.to.spec.id??0].join(),l])),before=links(f),after=links(y);
  const fresh=[...after].filter(([k])=>!before.has(k)).map(([,l])=>l),told=new Set();
  for(const l of fresh.sort((a,b)=>(a.kind==='cover')-(b.kind==='cover'))){
    // Everybody in front of a ship covers it, and that adds up.
    const all=l.kind==='cover'?[...after.values()].filter(k=>k.kind==='cover'&&k.to===l.to):[l],key=l.kind+(l.to.spec.id??0);
    if(told.size>1||l.kind==='cover'&&told.has(key))continue;told.add(l.kind==='cover'?key:Symbol());
    list.push(upper(gives[l.kind](all.map(l=>name(l.from.spec.id??0)).join(' and '),name(l.to.spec.id??0),l.to,all.reduce((n,l)=>n+l.n,0))));
  }
  if(more)list.push(`The price: ${name(more[0])} falls in ${more[2]} of 100 battles, not in ${more[1]}.`);
  if(!list.length)list.push('The first shots land on other ships, so your guns last longer.');
  const t=tried?.places;
  return `<p>You had the right ships, but not in the best places. The front takes most of the hits while it stands. Bombers and some heavy weapons go past it. The arrows show who should have moved.</p>
    <div class="stands">${board(f,'How you stood',had,'was',nr,moves.map((m,i)=>arrow(seat(...m.from),seat(...m.to),i+1)).join(''))}${board(y,'Better',x.p,'better',nr)}</div>
    <ol class="moves">${moves.map(m=>`<li><s class="nr">${nr.get(m.id)}</s><span><b>${cards[shipOf(g,m.id).kind].name}</b> ${where(...m.from)} → <b>${where(...m.to)}</b></span></li>`).join('')}</ol>
    ${why(list)}
    <button class="tryout" data-key="places">${icon('play')}<span><b>${t?'Watch another battle':'Watch the battle this way'}</b><small>${t?'With other luck. It does not count':g.over?.why?.seed===undefined?'It does not count':'With the luck you had. It does not count'}</small></span></button>${t?`<p class="outcome" role="status">${t}</p>`:''}
    ${how('Tap a ship on the Battle page and then another place, and see what the win chance does. It is free.')}`;
}

// ---- another system -------------------------------------------------------
const crew=e=>[e.flag,...e.front,...e.back,...e.wings].filter(Boolean);
function target(g,x,had){
  const m=g.map,to=x.to,at=m?.aim?.to,c=m?.cells[to];if(!c)return `<p>${x.name} is a system on the map. It could be attacked in the same turn.</p>`;
  const f=R.fleet(g),here=R.enemy(g),there=R.enemy({...g,map:{...m,aim:{to}}}),from=m.cells[at],chief=at===M.boss(m);
  const count=e=>{const a=strength(e,f);return [Math.round(a.fire),Math.round(a.guard/10)*10];},a=count(here),b=count(there);
  const side=(e,name,kind,p,cls)=>`<figure class="${cls}"><figcaption><small>${cls==='was'?'You attacked':'Also open'}</small><b>${name}</b><em>${p}%</em></figcaption><div class="who">${crew(e).map(u=>vessel(u.kind,{side:1,family:e.family,light:e.light,level:u.level,cls:`k${cards[u.kind].rank??0}`})).join('')}</div><p>${e.name}<small>${kind}</small></p></figure>`;
  const kind=c=>c.kind==='fight'?'Battle':places[c.kind]?.name??'Battle',row=(name,i,text)=>`<tr><th>${name}<small>${text}</small></th><td>${a[i]}</td><td class="${b[i]<a[i]?'plus':''}">${b[i]}</td></tr>`;
  const list=[],less=(i,t)=>{if(b[i]<a[i]*.93)list.push(t(Math.round(100-100*b[i]/a[i])));};
  less(0,n=>`${there.name} at ${c.name} shoot ${n}% less at your ships.`);less(1,n=>`They have about ${n}% less protection.`);
  const bad=e=>matchups(f,e).filter(m=>!m.good).map(m=>m.text),good=e=>matchups(f,e).filter(m=>m.good).map(m=>m.text),seen=[bad(here),good(here)];
  for(const t of bad(here).filter(t=>!bad(there).includes(t)).slice(0,1))list.push(`You did not have to meet this: ${t[0].toLowerCase()+t.slice(1)}.`);
  for(const t of good(there).filter(t=>!seen[1].includes(t)).slice(0,1))list.push(`There, ${t[0].toLowerCase()+t.slice(1)}.`);
  if(!list.length)list.push('Your ships suit that enemy better.');
  return `<p><b>${c.name} is a system on the map</b>, not a ship or a card. It was open to you in the same turn. You chose ${chief?`the boss, ${here.name}`:from?`${from.name}, held by ${here.name}`:here.name}.</p>
    <div class="versus">${side(here,chief?'The boss':from?.name??here.name,chief?'Boss':from?kind(from):'Battle',had,'was')}${side(there,c.name,kind(c),x.p,'better')}</div>
    <table><thead><tr><th>Their strength</th><td>${chief?'Boss':from?.name??''}</td><td>${c.name}</td></tr></thead><tbody>${row('Firepower',0,'roughly, damage a second')}${row('Protection',1,'hull, shields, repairs and dodging')}</tbody></table>
    ${why(list)}${how('Tap each open system on the map before you attack. Your win chance stands on it.')}`;
}

// ---- what was left over ---------------------------------------------------
function spare(g,x,had){
  const list=x.bought??[],f=R.fleet(g),flag=x.on==='flag',cost=list.reduce((n,b)=>n+b[3],0);
  const better={...f,flag:{...f.flag},front:f.front.map(s=>s&&{...s}),back:f.back.map(s=>s&&{...s}),wings:f.wings.map(s=>s&&{...s})},spec=(f,id)=>id?[...f.front,...f.back,...f.wings].find(s=>s?.id===id):f.flag;
  for(const [id,,to] of list){const s=spec(better,id);if(s)s.level=to;}
  const a=laid(g,f),b=laid(g,better),unit=(l,id)=>l.find(u=>(u.spec.id??0)===id),guns=u=>u.arms.filter(w=>w.kind==='gun'||w.wing).reduce((n,w)=>n+w.dmg/w.every,0);
  const line=([id,from,to,n])=>{
    const c=shipOf(g,id),u=unit(a,id),v=unit(b,id);
    return `<li>${pic({...c,hurt:0,level:to})}<span><b>${cards[c.kind].name} level ${from} → ${to}</b>${u&&v?`<small>Hull ${Math.round(u.hp0)} → ${Math.round(v.hp0)}${guns(u)?`<br>Guns ${Math.round(guns(u))} → ${Math.round(guns(v))} a second`:u.weld?`<br>Mends ${Math.round(u.weld/u.per)} → ${Math.round(v.weld/v.per)} a second`:''}</small>`:''}</span><em>${scrap}${n}</em></li>`;
  };
  return `<p>You had ${x.n} scrap when the hand was dealt, and kept it. Scrap does nothing in a battle, and a game that is over takes it with it.</p>
    ${list.length?`<h4>What it would have bought</h4><ul class="bought">${list.map(line).join('')}</ul>${x.n>cost?`<p class="rest">${x.n-cost} scrap would still be left.</p>`:''}`:''}
    ${why([flag?'Your flagship is in every battle, and the game ends when it falls. So it is never wasted there.':'These are the ships you were dealt. You could not know that then, so spend on the flagship when you are unsure.',`With these levels you win ${x.p} of 100 such battles, not ${had}.`])}
    ${how(`Spend it in Refit, the page that opens after every battle. Tap Upgrade under a ship, the button with an arrow and a price.`)}`;
}
function mend(g,x,had){
  const list=(x.ids??[]).map(id=>[shipOf(g,id),g.could?.hurt?.[id]]).filter(([c,h])=>c.kind&&h),one=list.length===1;
  // What came after the deck was closed, like a storm, would have hit it all the same.
  const line=([c,[,cost]])=>`<li>${pic(c)}<span><b>${cards[c.kind].name}</b><small>${hullLeft(c)}% hull → ${hullLeft({hurt:Math.min(c.hurt??0,g.could.more?.[c.id]??0)})}%</small></span><em>${scrap}${cost}</em></li>`;
  const worst=Math.max(0,...list.map(([c])=>c.hurt??0));
  return `<p>${one?`Your ${low(list[0][0].kind)} was`:'Some of your ships were'} damaged when the battle began. You had the scrap to repair ${one?'it':'them'}.</p>
    <ul class="bought">${list.map(line).join('')}</ul>
    ${why([`A damaged ship begins with less hull${worst?`, and its guns are up to ${Math.round(100-100*weak(worst))}% weaker`:''}.`,...(list.some(([c])=>c.id&&!g.over?.why?.stars?.[`firm.${c.kind}`])?['Escorts that are damaged also break up more often in the battle.']:[]),`Repaired, you win ${x.p} of 100 such battles, not ${had}.`])}
    ${how(`In Refit, the page that opens after every battle, tap Repair under ${one?'that ship':'each of these ships'}, the button with a wrench and a price.`)}`;
}
// Which of two alike it is: its row, and its side when both are in that row.
export function whichOf(g,id){
  if(!id)return 'flagship';
  const kind=R.card(g,id).kind,rows=['front','back','wings'].map(row=>[row,g[row].filter(s=>s&&R.card(g,s.id)?.kind===kind).map(s=>s.id)]).filter(([,l])=>l.length),[row,l]=rows.find(([,l])=>l.includes(id))??[];
  if(!l||rows.length<2&&l.length<2)return low(kind);
  const side=[,[],['left','right'],['left','middle','right'],['far left','left','right','far right']][l.length]?.[l.indexOf(id)];
  return `${row==='wings'?'':row+' '}${low(kind)}${side?`, ${side}`:''}`;
}
function store(g,x,had){
  const list=(x.put??[]).map(([m,s])=>[R.card(g,m),shipOf(g,s)]).filter(([m,s])=>m&&s.kind),off=(x.off??[]).map(id=>R.card(g,id)).filter(Boolean),worth=(x.worth??[]).map(([id,p])=>[R.card(g,id),p]).filter(([m])=>m);
  const row=(m,to,small)=>`<li><s class="r${cards[m.kind].rarity}">${icon(m.kind)}</s><span><b>${cards[m.kind].name} → ${to}</b><small>${small}</small></span></li>`;
  // What such a module is good for is on the page of its way to play (tree.js).
  const style=list.flatMap(([m])=>combosOf(m.kind))[0],n=p=>Math.abs(p-had);
  return `<p>You were dealt these module cards, and the command for them. Other choices would have done more against this enemy.</p>
    <ul class="bought">${list.map(([m,s])=>row(m,whichOf(g,s.id),ionTold(fill(cards[m.kind].text,m.kind,m.level),4+(g.over?.why?.stars?.['ion.burn']??0)))).join('')}${off.map(m=>row(m,'left out',m.kind==='brain'?'It did not help here.':'Its command goes to the others.')).join('')}</ul>
    ${why([`Fitted like this you win ${x.p} of 100 such battles, not ${had}.`,...worth.sort((a,b)=>b[1]-a[1]).map(([m,p])=>`Without your ${low(m.kind)}: ${p}%. ${n(p)<4?'It hardly mattered here.':p<had?'It was worth its command.':'It was in the way.'}`)])}
    ${how('Put a module card on a ship on the Battle page and see what the win chance does. It is free until you attack.')}${style?toStyle(style):''}`;
}

// ---- getting away ---------------------------------------------------------
const goes=(l={})=>`It would have cost you ${[l.name&&`${l.name}, one of your systems${l.came?', which the boss burns for good':''}`,l.ship&&'one ship'].filter(Boolean).join(l.name?', and ':'')||'the turn'}. The game would have gone on.`;
function away(g,x,had,loss){
  return `<p>You met the boss with a ${had}% chance to win. You did not have to. A boss that has reached you can still be left before the first shot.</p>
    ${why([goes(loss),'You get a refit, a new hand and another turn before it reaches you again.'])}
    ${how('When a boss has come and your chance is low, tap Retreat beside Defend, or on the map.')}`;
}
function leave(g,x,had,loss){
  return `<p>You fought until your flagship fell. The Retreat button in the battle takes the fleet home, also when it goes badly.</p>
    <ol class="when"><li><b>${clock(x.t)}</b><span>Last moment to tap Retreat. Your flagship had ${x.hull}% hull.</span></li><li><b>${clock(x.t+charge)}</b><span>The fleet jumps. The flagship comes home with ${x.home}%.</span></li></ol>
    ${why([goes(loss)])}
    ${how(`The jump takes ${charge} seconds and they go on shooting, so do not wait for the last moment. The button lights up when it is time.`)}`;
}
const all={places:others,target,scrap:spare,mend,store,away:(g,x,had,{loss})=>away(g,x,had,loss),leave:(g,x,had,{loss})=>leave(g,x,had,loss)};
export function lesson(g,x,had,more={}){
  // Advice from before it was explained has only its name and its number.
  if(x.key==='places'&&!x.put)return '<p>You had the right ships, but not in the best places. The front takes most of the hits while it stands. Bombers and some heavy weapons go past it.</p>';
  return all[x.key](g,x,had,x.key==='places'?more.tried:more);
}
export function lessons(g,o,more){
  const sure=p=>Math.max(1,Math.min(99,p)),had=sure(o.chance??o.why.had);
  return `<ul class="advice">${o.why.out.map(x=>{if(x.p!==undefined)x={...x,p:sure(x.p)};const [name,text]=told(x,had);return `<li><details name="advice" data-key="${x.key}"><summary>${icon(signs[x.key])}<span><b>${name}</b><small>${text}</small></span>${icon('down','chev')}</summary><div class="lesson">${lesson(g,x,had,more)}</div></details></li>`;}).join('')}</ul>`;
}
// The turns before a boss, each with what it did. Power is how ready the fleet is.
export const turnName=x=>x.how==='left'?'Retreat':x.how==='waited'?'Waited':x.kind==='boss'?'Boss':x.how==='lost'?'Lost battle':{yard:'Shipyard',dock:'Repair dock',trade:'Trader',wreck:'Wreck',event:'Unknown',elite:'Elite'}[x.kind]??'Battle';
export function turns(p){
  const top=Math.max(8,...p.turns.map(x=>x.up??0)),n=x=>`${x.up<0?'−':'+'}${Math.abs(x.up)}`;
  const text=(x,i)=>`${turnName(x)}${x.name?` at ${x.name}`:''}. ${x.up===null?'Your power was not counted before the next turn began.':x.up?`Your power was ${Math.abs(x.up)} ${x.up>0?'higher':'lower'} when the turn was over.`:'Your power was the same when the turn was over.'}${p.least===i?' That did the least for you of all your turns.':''} Power is your fleet against the boss: cards, levels and damage count, and so do the systems each of you holds.`;
  return `<ol class="turns">${p.turns.map((x,i)=>`<li class="turn ${p.least===i?'least':''}"><details name="advice" data-key="turn-${i}"><summary><s>${i+1}</s><span>${turnName(x)}</span><i style="--w:${Math.max(0,x.up??0)/top}"></i><b>${x.up===null?'–':n(x)}</b>${icon('down','chev')}</summary><p>${text(x,i)}</p></details></li>`).join('')}</ol>`;
}
