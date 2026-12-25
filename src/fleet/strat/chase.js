import {start,foe,weaken,theirs,find,gainLine,lossLine,flat,mood,face,stateOf,mending,fleetButton,chanceMark,frame,told,ended,carried,shuffled} from './common.js';
import {cards} from '../cards.js';
import {icon,scrap} from '../icons.js';
import {vessel} from '../vessels.js';
import * as R from '../rules.js';

// B. The pursuit. One line of stars up to the gate, and an armada behind that
// comes one star closer with every jump. The lead is the only currency: a detour
// takes one jump more than the straight way, and so does a lost battle or a
// rest. What is left of it at the gate makes the last battle easier.
export const name='The Pursuit',goal='Reach the gate before the armada reaches you.';
export const last=7;
const quiet=[0,3,6],loops=[1,2,4,5];
export const kinds={
  fight:{icon:'hit',name:'Blockade',say:'A battle on the way. Pays cards and scrap.'},
  calm:{icon:'more',name:'Open space',say:'Nobody here. Just a jump.'},
  boss:{icon:'gate',name:'The gate',say:'The way out, and who guards it.'},
  yard:{icon:'wrench',name:'Shipyard',say:'Repairs every ship, or improves one card'},
  trade:{icon:'trade',name:'Trader',say:'Buys and sells cards for scrap'},
  event:{icon:'event',name:'Unknown',say:'It may help, or hurt'},
  vault:{icon:'cardgift',name:'Wreck field',say:'A rare module, free to take'},
  jam:{icon:'elite',name:'Their beacon',say:'Win here and the armada loses two jumps'}
};
export function begin(g=start()){
  const stops=shuffled(['yard','vault',Math.random()<.5?'trade':'event']),side=Math.random()<.5?1:-1;
  stops.splice(Math.random()<.5?1:2,0,'jam');
  const t=g.strat={kind:'b',row:0,side:false,front:-3,jumps:0,go:false,foe:null,news:[],hunters:0,
    trunk:Array.from({length:last+1},(_,i)=>({kind:i===last?'boss':quiet.includes(i)?'calm':'fight'})),
    loops:stops.map((kind,i)=>({from:loops[i],kind,dir:i%2?-side:side}))};
  scout(g);
  return g;
}
// Who waits at the next stars is settled when they come within reach.
const fights=['fight','boss','jam'];
function scout(g){
  const t=g.strat;if(t.over)return;
  for(const {to} of ahead(t)){const p=placeOf(t,to),k=p.kind;if(!fights.includes(k)||p.foe)continue;
    p.foe=k==='boss'?foe(g,13,'boss',{power:1.4}):k==='jam'?foe(g,g.battle,'elite',{cap:.62,floor:.4}):foe(g,g.battle,'fight',{cap:t.row?.75:.88,floor:.5});}
}
export const lead=t=>t.row-t.front;
const loopOf=t=>t.loops.find(l=>l.from===t.row&&!l.done);
// Where one can go: straight on, or first round by the detour.
export const ahead=t=>t.side?[{to:'trunk'}]:[{to:'trunk'},...(loopOf(t)?[{to:'side'}]:[])];
export const placeOf=(t,to)=>to==='side'?loopOf(t):t.trunk[t.row+1];
// Every jump left makes those at the gate weaker, since they had less time.
export const gateFoe=(t)=>{const f=t.trunk[last].foe;return {...f,level:Math.max(.05,Math.round(f.level*(1-.07*Math.max(0,lead(t)-1))*100)/100)};};
export function choices(g,to){
  const t=g.strat,now=lead(t),out={to,gain:[],loss:[]};
  if(to==='rest')return {...out,kind:'rest',title:'Rest here',text:'The crews work through the night.',after:now-1,gain:['Every ship is repaired'],button:'Rest'};
  const p=placeOf(t,to),k=kinds[p.kind],fight=fights.includes(p.kind);
  Object.assign(out,{kind:p.kind,title:k.name,text:k.say,after:to==='side'?now-1:now,button:fight?'Jump and fight':'Jump'});
  if(fight)out.foe=p.kind==='boss'?gateFoe(t):p.foe;
  if(to==='side')out.gain.push(p.kind==='jam'?'The armada loses two jumps, and you win better cards':k.say);
  else if(p.kind==='boss')out.gain.push(now>1?`Your lead leaves them ${7*(now-1)}% weaker`:'Beat them and you are through');
  else if(p.kind==='fight')out.gain.push('A ship, a module and scrap');
  if(p.kind==='jam')out.after+=2;
  if(fight)out.fail=now-1;
  return out;
}
function hunted(g){
  const t=g.strat;
  scout(g);if(lead(t)>0||t.over)return;
  t.caught=foe(g,g.battle+1,'elite',{cap:Math.max(.4,.6-.1*t.hunters),floor:.35,name:'The armada'});t.hunters++;
}
// A jump, or the time of one. The armada comes one star closer.
const pass=t=>{t.front++;t.jumps++;};
function arrive(t,to){if(to==='side'){const l=loopOf(t);l.done=true;t.side=l.dir;t.off=l.kind;}else{t.row++;t.side=false;}}
export function choose(g,c){const t=g.strat;t.pick=c.to;t.foe=c.foe??null;t.go=!!c.foe;}
// A jump to a place without a battle. Says what has to be opened there.
export function jump(g,to){
  const t=g.strat;t.news=[];t.go=false;t.foe=null;
  if(to==='rest'){pass(t);R.repairWhole(g);t.news.push(['good','Every ship is repaired']);hunted(g);return null;}
  const p=placeOf(t,to);pass(t);arrive(t,to);
  if(p.kind==='vault'){const c=find(g,3);t.news.push(['good',`Found: ${cards[c.kind].name}`]);t.found=c.id;}
  if(p.kind==='calm'&&to==='trunk'){const n=6+2*t.row;g.scrap+=n;t.news.push(['pay',`${scrap}+${n} drifting here`]);}
  hunted(g);
  if(['yard','trade','event'].includes(p.kind)){t.foe={kind:p.kind,n:g.battle};return p.kind;}
  return null;
}
// Somebody has to stay behind. The best ship, or nobody would believe it.
export const rearguard=g=>R.all(g).map(s=>R.card(g,s.id)).filter(c=>cards[c.kind].type==='ship').sort((a,b)=>cards[b.kind].cost*(1+b.level)-cards[a.kind].cost*(1+a.level))[0];
export function leave(g){const t=g.strat,c=rearguard(g);R.scrapped(g,c);t.caught=t.foe=null;t.go=false;t.front=t.row-2;t.news=[['bad',`The ${cards[c.kind].name.toLowerCase()} stayed behind`],['good','Two jumps ahead again']];}
export function fought(g,won){
  const t=g.strat,out=[];t.go=false;t.news=[];
  if(t.caught){
    t.caught=null;t.foe=null;
    if(won){t.front=t.row-3;out.push(gainLine('The armada falls back. You are three jumps ahead'));}else{t.over='lost';out.push(lossLine('The armada has you'));}
    return `<div class="after">${out.join('')}</div>`;
  }
  const p=placeOf(t,t.pick);t.foe=null;
  if(won){
    pass(t);arrive(t,t.pick);
    if(p.kind==='boss'){t.over='won';out.push(gainLine('The gate is open'));}
    else if(p.kind==='jam'){t.front-=2;out.push(gainLine('Their beacon is gone. The armada loses two jumps'));}
  }else{pass(t);weaken(p.foe,.9);out.push(lossLine('You fall back, and the armada comes a jump closer'),flat('Their fleet is weaker now'));}
  hunted(g);
  if(!t.over)out.push(t.caught?lossLine('The armada is here'):`<p>${icon('more')}<span>Lead: ${lead(t)} ${lead(t)===1?'jump':'jumps'}</span></p>`);
  return `<div class="after">${out.join('')}</div>`;
}
export const visited=g=>{g.strat.foe=null;};
export const label=(g,e)=>g.strat.caught?'The armada is here':e.boss?'The gate':e.kind==='elite'?'Their beacon':'Blockade';
export const act=()=>'Attack';
export const state=g=>`Lead ${Math.max(0,lead(g.strat))}`;

// ---- the map --------------------------------------------------------------
const y=r=>72-r*9.2,pips=n=>`<span class="pips">${Array.from({length:Math.max(3,n)},(_,i)=>`<i class="${i<n?'':'gone'}"></i>`).join('')}</span>`;
export function map(el,g,ui){
  const t=g.strat;
  if(t.over)return ended(el,ui,{won:t.over==='won',title:t.over==='won'?'You got away':'The armada caught you',
    text:t.over==='won'?`Through the gate after ${t.jumps} jumps.`:`${last-t.row} ${last-t.row===1?'star':'stars'} from the gate.`,next:keep=>keep?carried(g,begin):begin()});
  if(t.found){ui.fresh({id:t.found});t.found=null;}
  let sel=t.go?t.pick:null;
  const draw=()=>{
    const now=lead(t),c=t.caught?null:sel&&choices(g,sel),at=t.side?[50+t.side*31,y(t.row+.5)]:[50,y(t.row)];
    const paths=[],nodes=[];
    for(let r=0;r<last;r++)paths.push(`<path class="${r<t.row?'flown':r===t.row&&!t.side?'open':''} ${sel==='trunk'&&r===t.row&&!t.side?'on':''}" d="M50 ${y(r)}L50 ${y(r+1)}"/>`);
    for(const l of t.loops){
      const x=50+l.dir*31,m=y(l.from+.5),live=l.from===t.row&&!t.side&&!l.done,past=l.from<t.row||l.done;
      paths.push(`<path class="${live?'open':past?'off':''} ${sel==='side'&&live?'on':''}" d="M50 ${y(l.from)}Q${x} ${y(l.from)+1} ${x} ${m}"/>`,`<path class="${t.side&&l.from===t.row?'open':past?'off':''}" d="M${x} ${m}Q${x} ${y(l.from+1)-1} 50 ${y(l.from+1)}"/>`);
      nodes.push(`<button class="star2 side ${l.kind} ${live?'open':past?'past':''} ${sel==='side'&&live?'on':''}" data-to="${live?'side':''}" data-tip="${l.kind}" style="left:${x}%;top:${m}%" aria-label="Detour: ${kinds[l.kind].name}"><i>${icon(kinds[l.kind].icon)}</i><span>${kinds[l.kind].name}</span></button>`);
    }
    t.trunk.forEach((p,r)=>{if(!r&&t.row===0)return;const next=r===t.row+1;
      nodes.push(`<button class="star2 ${p.kind} ${next?'open':r<=t.row?'past':''} ${sel==='trunk'&&next?'on':''}" data-to="${next?'trunk':''}" data-tip="${p.kind}" style="left:50%;top:${y(r)}%" aria-label="${kinds[p.kind].name}${next?', the next star':''}"><i>${icon(r<=t.row&&p.kind==='fight'?'check':kinds[p.kind].icon)}</i>${p.kind==='boss'?'<span>The gate</span>':''}</button>`);});
    // What the choice does to the distance is drawn before it is made.
    const f=Math.min(t.front,t.row),then=c?t.row+(sel==='trunk'?1:0)-c.after:null,edge=v=>Math.min(95,y(v)+(v<t.row?0:4));
    const shade=`<div class="doom" style="top:${edge(f)}%"><b>${icon('elite')}The armada</b></div>${c&&then!==t.front?`<div class="doom omen ${then<t.front?'back':''}" style="top:${edge(Math.min(then,t.front))}%;height:${Math.abs(edge(then)-edge(t.front))}%"></div>`:''}`;
    const jumps=n=>`${n} ${n===1?'jump':'jumps'}`;
    let panel,go,second,off=false;
    if(t.caught){
      const s=rearguard(g);
      panel=`<div class="ask">${face(t.caught)}<div><b>The armada is here</b>${chanceMark}<span>Win, and you are three jumps ahead again. Lose, and it is over.</span></div></div>${s?flat(`Or leave the ${cards[s.kind].name.toLowerCase()} behind: gone for good, but two jumps ahead again`):''}`;
      go='Fight';second=`${fleetButton(g)}${s?`<button class="stay">Leave ship</button>`:''}`;
    }else if(!c){panel=`<div class="ask">${icon('fly')}<div><b>Where to?</b><span>${t.side?'Back to the main line.':loopOf(t)?'Straight on, or a detour that costs one jump of your lead.':'Straight on.'}</span></div></div>`;go='Tap a star';off=true;}
    else{
      const d=c.after-now;
      panel=`<div class="ask">${c.foe?face(c.foe):icon(c.kind==='rest'?'wrench':kinds[c.kind].icon)}<div><b>${c.title}</b>${c.foe?chanceMark:''}<span>${c.foe?theirs(c.foe)+(c.kind==='jam'?', elite':''):c.text}</span></div></div>
        ${c.gain.filter(x=>c.foe||c.kind==='rest').map(gainLine).join('')}
        <p class="${d<0?'minus':d>0?'plus':''}">${icon(d<0?'down':d>0?'up':'more')}<span>Lead ${now} <b>→ ${c.after}</b>${c.after<=0?': the armada catches you':d?'':', no time lost'}${c.fail!==undefined?`<small>${c.fail<=0?'if you lose, the armada catches you':`${c.fail} if you lose`}</small>`:''}</span></p>`;
      go=c.button;
    }
    frame(el,{title:'The Pursuit',line:`<b class="lead ${now<2?'bad':''}">Lead ${pips(now)}</b><b>${scrap}${g.scrap}</b>${stateOf(g)}`,cls:'chase',second:second??fleetButton(g),
      map:`<svg viewBox="0 0 100 100" preserveAspectRatio="none">${paths.join('')}</svg>${shade}${nodes.join('')}<button class="here ${sel==='rest'?'on':''} ${at[0]>70?'left':''}" data-to="rest" style="left:${at[0]}%;top:${at[1]}%" aria-label="Your fleet. Rest here">${vessel('flagship')}<span>Rest</span></button>`,
      news:sel===null?told(t.news):'',panel,go,off});
    mending(el,g,ui,draw);ui.forget();const f2=t.caught??c?.foe;if(f2)ui.chance(f2,p=>mood(el.querySelector('.choice .chance'),p));
    for(const b of el.querySelectorAll('[data-to]'))b.onclick=()=>{
      if(t.caught)return;
      if(!b.dataset.to){const k=kinds[b.dataset.tip];ui.toast(`${k.name}: ${k.say}`);return;}
      sel=b.dataset.to;ui.sound('place');draw();};
    const pick=()=>{if(t.caught){t.foe=t.caught;t.go=true;}else if(c?.foe)choose(g,c);ui.save();};
    el.querySelector('.fleet').onclick=el.querySelector('.x2').onclick=()=>{pick();ui.leave();};
    const stay=el.querySelector('.stay');if(stay)stay.onclick=()=>{leave(g);ui.save();ui.forget();map(el,g,ui);};
    el.querySelector('.next').onclick=()=>{
      if(f2){pick();ui.fight();return;}
      const open=jump(g,sel);sel=null;ui.sound('power');ui.save();
      if(open)ui.visit();else{ui.forget();map(el,g,ui);}
    };
  };
  draw();
}
