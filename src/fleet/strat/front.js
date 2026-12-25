import {start,foe,weaken,theirs,find,gainLine,lossLine,flat,pays,mood,face,stateOf,mending,fleetButton,chanceMark,frame,told,ended,carried,shuffled,rand} from './common.js';
import {cards} from '../cards.js';
import {icon,scrap} from '../icons.js';
import {vessel} from '../vessels.js';
import * as R from '../rules.js';

// A. The front. Ten systems and one fleet. Every turn the fleet does one thing:
// takes a system, meets a raid, or rests. What each system gives comes every
// turn for as long as it is held, and a raid takes the one it reaches unless the
// fleet is there. Both are on the map before anything is chosen.
export const name='The Front',goal='Take the Citadel before they take Haven.';
const spots=[[50,90],[21,76],[79,76],[50,63],[17,49],[83,49],[50,37],[21,24],[79,24],[50,10]];
export const lanes=[[0,1],[0,2],[1,3],[2,3],[1,4],[2,5],[3,6],[4,7],[5,8],[6,7],[6,8],[7,9],[8,9]];
export const home=0,capital=9;
const build=1.22;
const names=['Haven','Kestrel','Mira','Orin','Halo','Tarn','Vesta','Rook','Sable','Citadel'];
export const beside=i=>lanes.filter(l=>l.includes(i)).map(l=>l[0]===i?l[1]:l[0]);
// What a system gives. pay is scrap a turn.
export const gifts={
  mine:{icon:'gem',say:s=>`+${s.pay} scrap every turn`,lose:s=>`−${s.pay} scrap every turn`},
  yard:{icon:'wrench',say:()=>'Repairs every ship, every turn',lose:()=>'no more free repairs'},
  forge:{icon:'cardgift',say:()=>'A new card every second turn',lose:()=>'no more free cards'},
  fort:{icon:'shield',say:()=>'Its fort beats off one raid alone',lose:()=>'the fort is theirs'}
};
export function begin(g=start()){
  const near=shuffled(['yard','mine']),mid=shuffled(['forge','mine']),far=shuffled(['forge','mine']);
  const give=['mine',near[0],near[1],'fort',mid[0],mid[1],'mine',far[0],far[1],'mine'],pay=[6,8,8,0,14,14,18,22,22,0],depth=[0,0,0,5,7,8,9,10,11,13];
  const t=g.strat={kind:'a',turn:1,raids:[],quiet:0,go:false,foe:null,news:[],flash:{},fleet:home,
    sys:spots.map((_,i)=>({name:names[i],gift:give[i],pay:pay[i],own:i<3,guard:give[i]==='fort',held:0}))};
  t.sys.forEach((s,i)=>{s.n=depth[i];});
  scout(g);plan(g);
  return g;
}
const own=(t,i)=>t.sys[i].own;
export const reachable=t=>t.sys.map((_,i)=>i).filter(i=>!own(t,i)&&beside(i).some(k=>own(t,k)));
// Who holds a system is settled when the fleet first comes next to it. From
// then on they stay as they are, so a stronger fleet or a better day counts.
// The two systems beside the way to the Citadel are harder and pay more.
function scout(g){
  const t=g.strat;
  for(const i of reachable(t)){const s=t.sys[i],hard=i>6&&i<9;s.foe??=i===capital?foe(g,13,'boss',{cap:.22,floor:.12}):foe(g,Math.max(s.n,g.battle),hard?'elite':'fight',{cap:hard?.4:i===3?.75:.52,floor:i===3?.6:.35});}
}
export const income=t=>t.sys.reduce((n,s)=>n+(s.own&&s.gift==='mine'?s.pay:0),0);
export const raidOn=(t,i)=>t.raids.find(r=>r.to===i);
// The enemy makes the next raid known two turns before it lands.
function plan(g){
  const t=g.strat;
  if(t.raids.length>=(t.turn>4?2:1)||t.quiet-->0)return;
  const from=reachable(t).filter(i=>i!==capital||reachable(t).length===1),all=from.flatMap(a=>beside(a).filter(b=>own(t,b)&&!raidOn(t,b)).map(b=>({from:a,to:b})));
  if(!all.length)return;
  // Mostly at what pays best. Haven only when nothing lies in between.
  const worth=r=>(t.sys[r.to].gift==='mine'?t.sys[r.to].pay:14)*(r.to===home?.2:1);
  const r=[...all].sort((a,b)=>worth(b)*Math.random()-worth(a)*Math.random())[0];
  t.raids.push({...r,in:2,foe:foe(g,g.battle,t.turn>2&&Math.random()<.25?'elite':'fight',t.turn>2?{cap:.55,floor:.4}:{cap:.75,floor:.62})});t.quiet=t.turn>4?0:1;
}
// What a choice leads to, before it is made. A raid that lands this turn takes
// its system when the fleet is somewhere else.
export function falling(t,but){return t.raids.filter(r=>r.in<=1&&r.to!==but);}
export function choices(g,i){
  const t=g.strat,s=t.sys[i],raid=raidOn(t,i),out={i,gain:[],loss:[]};
  if(!s.own){
    if(!reachable(t).includes(i))return {...out,kind:'far',title:s.name,text:`${i===capital?'Take it to win the war':gifts[s.gift].say(s)}. Take a system next to it first.`};
    Object.assign(out,{kind:'attack',title:i===capital?'The Citadel':`Take ${s.name}`,foe:s.foe,button:'Attack'});
    out.gain.push(i===capital?'Win the war':gifts[s.gift].say(s));
    // Before they have left, taking where they gather stops them.
    for(const r of t.raids)if(r.from===i&&r.in>1)out.gain.push(`Stops the raid on ${t.sys[r.to].name}`);
  }else if(raid){
    Object.assign(out,{kind:'defend',title:`Defend ${s.name}`,foe:raid.foe,button:'Defend'});
    out.gain.push(`Keep ${s.name}: ${gifts[s.gift].say(s).toLowerCase()}`,'Their losses weaken every system they hold');
  }else Object.assign(out,{kind:'rest',title:`Rest at ${s.name}`,button:'Rest a turn'}),out.gain.push('Every ship is repaired');
  for(const r of falling(t,i)){
    const x=t.sys[r.to];
    if(x.guard)out.loss.push(`The fort at ${x.name} is used up by the raid`);
    else out.loss.push(r.to===home?'Haven falls, and the war is lost':`${x.name} falls: ${gifts[x.gift].lose(x)}`);
  }
  return out;
}
export function choose(g,c){const t=g.strat;t.pick=c.i;t.foe=c.foe??null;t.go=!!c.foe;}
// The turn: what the fleet did, then the raids, then what the systems give.
function turn(g,did){
  const t=g.strat,news=t.news=[],flash=t.flash={won:null,lost:[]};t.go=false;t.foe=null;
  const sore=did(news,flash)??[];
  for(const r of [...t.raids]){
    if(--r.in>0)continue;
    t.raids.splice(t.raids.indexOf(r),1);
    const s=t.sys[r.to];
    if(!s.own)continue;
    if(s.guard){s.guard=false;s.held=0;news.push(['good',`The fort at ${s.name} beat off the raid`]);continue;}
    Object.assign(s,{own:false,foe:r.foe,held:0});weaken(s.foe,.7);flash.lost.push(r.to);news.push(['bad',`${s.name} has fallen`]);
    if(r.to===home)t.over='lost';
  }
  t.raids=t.raids.filter(r=>own(t,r.to)&&!own(t,r.from));
  if(t.over)return;
  const got=income(t);g.scrap+=got;if(got)news.push(['pay',`${scrap}+${got}`]);
  for(const s of t.sys){
    if(!s.own)continue;
    s.held++;
    if(s.gift==='yard'&&g.cards.some(c=>c.hurt)){R.repairWhole(g);news.push(['good',`${s.name} repaired your ships`]);}
    if(s.gift==='forge'&&s.held%2===0){const c=find(g);(flash.cards??=[]).push(c.id);news.push(['good',`${s.name} built: ${cards[c.kind].name}`]);}
    if(s.gift==='fort'&&!s.guard&&s.held>=3)s.guard=true;
  }
  // They build as well, so waiting is never free. Not where they were just beaten.
  for(const s of t.sys)if(s.foe&&!sore.includes(s))weaken(s.foe,build);for(const r of t.raids)weaken(r.foe,build);
  t.turn++;scout(g);plan(g);
}
export function rest(g,i){turn(g,()=>{R.repairWhole(g);g.strat.fleet=i;});}
export function fought(g,won){
  const t=g.strat,i=t.pick,s=t.sys[i],raid=raidOn(t,i),out=[];
  turn(g,(news,flash)=>{
    if(!s.own){
      if(won){Object.assign(s,{own:true,foe:null,held:0,guard:s.gift==='fort'});flash.won=i;t.fleet=i;out.push(gainLine(i===capital?'The Citadel is yours':`${s.name} is yours. ${gifts[s.gift].say(s)}`));if(i===capital)t.over='won';}
      else{weaken(s.foe,.9);out.push(flat(`${s.name} holds, but their fleet is weaker now`));return [s];}
    }else{
      t.fleet=i;
      if(won){t.raids.splice(t.raids.indexOf(raid),1);for(const x of t.sys)if(x.foe)weaken(x.foe,.96);flash.won=i;out.push(gainLine(`${s.name} is safe, and their whole front is weaker`));return t.sys;}
      else raid.in=1;
    }
  });
  for(const k of t.flash.lost)out.push(lossLine(`${t.sys[k].name} has fallen`));
  if(!t.over&&income(t))out.push(`<p>${icon('more')}<span>Your systems pay ${pays(income(t))}</span></p>`);
  return `<div class="after">${out.join('')}</div>`;
}
export const visited=()=>{};
export const label=(g,e)=>e.boss?'The Citadel':g.strat.foe&&own(g.strat,g.strat.pick)?`Raid on ${g.strat.sys[g.strat.pick].name}`:g.strat.foe?`Battle for ${g.strat.sys[g.strat.pick].name}`:name;
export const act=g=>g.strat.foe&&own(g.strat,g.strat.pick)?'Defend':'Attack';
export const state=g=>`Turn ${g.strat.turn}`;

// ---- the map --------------------------------------------------------------
export function map(el,g,ui){
  const t=g.strat;
  if(t.over)return ended(el,ui,{won:t.over==='won',title:t.over==='won'?'The war is won':'Haven has fallen',
    text:t.over==='won'?`You took the Citadel in ${t.turn} turns.`:`The front broke in turn ${t.turn}.`,next:keep=>keep?carried(g,begin):begin()});
  for(const id of t.flash.cards??[])ui.fresh({id});
  const due=falling(t)[0];let sel=t.go?t.pick:null;
  const draw=()=>{
    const open=reachable(t),c=sel===null?null:choices(g,sel);
    const line=([a,b])=>{const A=own(t,a),B=own(t,b),raid=t.raids.find(r=>[a,b].includes(r.from)&&[a,b].includes(r.to));
      const [p,q]=raid?[raid.from,raid.to]:[a,b];
      return `<path class="${raid?'raid':A&&B?'ours':A||B?'edge':'their'}" d="M${spots[p].join(' ')}L${spots[q].join(' ')}"/>`;};
    const node=(s,i)=>{const raid=raidOn(t,i),[x,y]=spots[i],n=s.gift==='mine'?`+${s.pay}`:'';
      return `<button class="sys ${s.own?'ours':open.includes(i)?'open':'far'} ${i===capital?'cap':''} ${raid?'hit':''} ${sel===i?'on':''} ${t.flash.won===i?'won':''} ${t.flash.lost?.includes(i)?'fell':''}" data-i="${i}" style="left:${x}%;top:${y}%" aria-label="${s.name}, ${s.own?'yours':'theirs'}, ${gifts[s.gift].say(s)}${raid?`, raid lands ${raid.in>1?'next turn':'this turn'}`:''}">
        <i>${i===capital?icon('boss'):s.gift==='mine'?`${scrap}<b>${n}</b>`:icon(gifts[s.gift].icon)}${s.guard&&s.own?`<u class="guard">${icon('check')}</u>`:''}</i><span>${s.name}</span>${raid?`<em>${raid.in>1?'Next turn':'This turn'}</em>`:''}</button>`;};
    const glow=t.sys.map((s,i)=>`<circle cx="${spots[i][0]}" cy="${spots[i][1]}" r="21" fill="url(#${s.own?'us':'them'})"/>`).join('');
    const [fx,fy]=spots[t.fleet];
    const best=!c?due?`<div class="ask">${icon('hit','warn')}<div><b>${t.sys[due.to].name} is under attack</b><span>Defend it, or let it go and strike somewhere else.</span></div></div>`:
      `<div class="ask">${icon('fly')}<div><b>One move a turn</b><span>${t.raids.length?`A raid reaches ${t.sys[t.raids[0].to].name} next turn. Strike first?`:'Take a system, or rest.'}</span></div></div>`:
      `<div class="ask">${c.foe?face(c.foe):icon(c.kind==='rest'?'wrench':gifts[t.sys[c.i].gift].icon)}<div><b>${c.title}</b>${c.foe?chanceMark:''}<span>${c.foe?theirs(c.foe)+(c.foe.kind==='elite'?', elite: better cards':''):c.text??''}</span></div></div>${c.gain.map(gainLine).join('')}${c.loss.map(lossLine).join('')}`;
    frame(el,{title:`Turn ${t.turn}`,line:`<b>${scrap}${g.scrap}</b><b class="good">+${income(t)} a turn</b>${stateOf(g)}`,cls:'front',second:fleetButton(g),
      map:`<svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><radialGradient id="us"><stop offset="0" stop-color="#4f9dff" stop-opacity=".5"/><stop offset="1" stop-color="#4f9dff" stop-opacity="0"/></radialGradient><radialGradient id="them"><stop offset="0" stop-color="#ff5a3c" stop-opacity=".34"/><stop offset="1" stop-color="#ff5a3c" stop-opacity="0"/></radialGradient></defs>${glow}${lanes.map(line).join('')}</svg>${t.sys.map(node).join('')}<div class="here ${raidOn(t,t.fleet)&&fx<=60||fx>75?'left':''}" style="left:${fx}%;top:${fy}%">${vessel('flagship')}</div>`,
      news:sel===null?told(t.news):'',panel:best,go:!c?'Tap a system':c.button??'Out of reach',off:!c||!c.button});
    mending(el,g,ui,draw);ui.forget();if(c?.foe)ui.chance(c.foe,p=>mood(el.querySelector('.choice .chance'),p));
    for(const b of el.querySelectorAll('.sys'))b.onclick=()=>{sel=+b.dataset.i;ui.sound('place');draw();};
    const pick=()=>{if(c?.foe){choose(g,c);ui.save();}};
    el.querySelector('.fleet').onclick=()=>{pick();ui.leave();};el.querySelector('.x2').onclick=()=>{pick();ui.leave();};
    el.querySelector('.next').onclick=()=>{if(c.foe){pick();ui.fight();}else{rest(g,c.i);sel=null;ui.save();ui.sound('power');ui.forget();map(el,g,ui);}};
  };
  draw();
}
