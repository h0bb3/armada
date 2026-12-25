import {start,foe,weaken,theirs,waiting,hurt,stateOf,mending,gainLine,lossLine,flat,pays,mood,face,chanceMark,frame,told,ended,rand} from './common.js';
import {cards,strengthAt} from '../cards.js';
import {fight} from '../combat.js';
import {icon,scrap} from '../icons.js';
import {vessel} from '../vessels.js';
import * as R from '../rules.js';

// C. Sectors to hold. Seven of them, and a fleet that can be split over those
// that are yours. Every sector pays every night, more the longer it is held. The
// other commanders strike at night with a fleet of their own, and only roughly
// where is known. A real hour is a night too, so sectors pay and are challenged
// while the game is closed. The rivals are written down as saved fleets, the way
// other players would be.
export const name='Sectors',goal='Hold five of the seven sectors at dawn.';
export const wanted=5;
const spots=[[50,50],[33.5,83.500],[66.5,83.500],[83,50],[66.5,16.500],[33.5,16.500],[17,50]];
const names=['The Core','Haven','Mira','Tarn','Rook','Halo','Orin'],pay=[30,10,10,14,18,18,14];
export const rivals=[{name:'Vex',light:'#ff9b60',tint:'#ff8a45'},{name:'Sable',light:'#c58bff',tint:'#b679ff'},{name:'Orlov',light:'#ff6d5c',tint:'#ff5468'}];
export const beside=i=>i?[0,i%6+1,(i+4)%6+1]:[1,2,3,4,5,6];
const empty=()=>({flag:[],front:Array(4).fill(null),back:Array(3).fill(null),wings:Array(2).fill(null)});
const flagOf=r=>({name:rivals[r].name,light:rivals[r].light});
const guns=.62; // a garrison and a raid are led by less than a flagship
export function begin(g=start(['armour'])){
  // Command for more than one fleet.
  g.extra=6+(g.bought??0);
  if(!g.posts){
    const more=[['cruiser','front',2,'flak'],['cruiser','front',1,'armour','shield'],['destroyer','back',1,'rail']],p=empty();
    for(const [kind,row,i,...m] of more){const c=R.give(g,kind);p[row][i]={id:c.id,modules:m.map(k=>R.give(g,k).id)};}
    p.back[0]=g.back[0];g.back[0]=null;
    g.posts=Array(7).fill(null);g.posts[1]=empty();g.posts[2]=p;
  }
  g.post=1;g.flagAt=1;
  const t=g.strat={kind:'c',day:1,go:false,look:false,foe:null,news:[],flash:{},raids:[],night:null,beaten:0,
    cells:names.map((name,i)=>({name,pay:pay[i],own:i===1||i===2,held:0,rival:i===0?2:i<3?null:i<5?0:1}))};
  // How strong the others are is measured against the fleet of a first campaign,
  // split in two. A fleet that comes from an earlier one meets stronger ones.
  t.might=g.battle>4?strengthAt(g.battle)/strengthAt(4):1;
  t.cells.forEach((c,i)=>{if(!c.own)c.foe=foe(g,4,i?'fight':'elite',{power:t.might*(!i?1.8:i===4||i===5?1.65:1.42),hull:i?guns:1,...flagOf(c.rival),plain:false});});
  plan(g);
  return g;
}
// ---- detachments ----------------------------------------------------------
// The board of the game is one of them. Taking another puts the first away.
const packed=g=>({flag:[...g.flag.modules],front:g.front,back:g.back,wings:g.wings});
export function take(g,i){
  if(i===g.post)return;
  if(g.post!==null&&g.posts[g.post])g.posts[g.post]=packed(g);
  const p=g.posts[i]??=empty();g.post=i;g.flag.modules=[...p.flag];Object.assign(g,{front:p.front,back:p.back,wings:p.wings});R.settled(g);
}
const at=(g,i)=>i===g.post?packed(g):g.posts[i]??empty();
export function fleetOf(g,i){const p=at(g,i);return R.fleet({...g,...p,post:i,flag:{...g.flag,modules:p.flag}});}
const seats=p=>[...p.front,...p.back,...p.wings].filter(Boolean);
export const crew=(g,i)=>seats(at(g,i)).map(s=>R.card(g,s.id));
// The flagship goes to another sector, with what it carries.
export function lead(g,i){
  const from=g.flagAt;if(from===i)return;
  const here=g.post;take(g,from);const mods=[...g.flag.modules];g.flag.modules=[];take(g,i);g.flagAt=i;g.flag.modules=mods;take(g,here);
}
export const mine=t=>t.cells.map((_,i)=>i).filter(i=>t.cells[i].own);
export const worth=c=>Math.round(c.pay*(1+.1*Math.min(10,c.held)));
export const income=t=>mine(t).reduce((n,i)=>n+worth(t.cells[i]),0);
export const reachable=t=>t.cells.map((_,i)=>i).filter(i=>!t.cells[i].own&&beside(i).some(k=>t.cells[k].own));
// How likely it is that somebody comes to this sector tonight.
export const threat=(t,i)=>1-t.raids.reduce((p,r)=>p*(1-(r.at.find(a=>a[0]===i)?.[1]??0)),1);
export const raidsOn=(t,i)=>t.raids.flatMap(r=>r.at.filter(a=>a[0]===i).map(a=>({...r,p:a[1],name:rivals[r.rival].name}))).sort((a,b)=>b.p-a.p);
export const raidOn=(t,i)=>raidsOn(t,i)[0];

// Who will strike tonight, and where: at one of two sectors, more likely the
// one that pays best.
function plan(g){
  const t=g.strat,left=[...new Set(t.cells.filter(c=>!c.own).map(c=>c.rival))];t.raids=[];
  const n=Math.min(left.length,t.day<4?1:2);
  while(t.raids.length<n){
    const r=left.splice(Math.floor(Math.random()*left.length),1)[0];if(r===undefined)break;
    const near=mine(t).filter(i=>beside(i).some(k=>t.cells[k].rival===r&&!t.cells[k].own)),pool=(near.length?near:mine(t)).sort((a,b)=>worth(t.cells[b])*(.6+Math.random())-worth(t.cells[a])*(.6+Math.random())).slice(0,2);
    const at=pool.length>1?[[pool[0],.55],[pool[1],.45]]:[[pool[0],1]];
    const f=foe(g,4,'fight',{power:t.might*1.35*1.14**(t.day-1),hull:guns,...flagOf(r),plain:true});
    t.raids.push({rival:r,at,foe:f});
  }
}
export function choices(g,i,from){
  const t=g.strat,c=t.cells[i],out={i,gain:[],loss:[]};
  if(c.own){
    const p=threat(t,i),all=raidsOn(t,i),r=all[0];
    return {...out,kind:'own',title:c.name,foe:r?.foe,p,all,rival:r?.name,ships:crew(g,i).length};
  }
  const near=reachable(t).includes(i)?mine(t).filter(k=>crew(g,k).length):[];
  if(!near.length)return {...out,kind:'far',title:c.name,text:'Take a sector next to it first.'};
  if(!near.includes(from))from=[...near].sort((a,b)=>crew(g,b).length-crew(g,a).length||(b===g.flagAt)-(a===g.flagAt))[0];
  Object.assign(out,{kind:'attack',title:`${c.name}, held by ${rivals[c.rival].name}`,near,from,foe:c.foe});
  out.gain.push(`+${c.pay} scrap every night. ${mine(t).length+1} of ${wanted} sectors`);
  const r=raidsOn(t,from);
  if(r.length)out.loss.push(`Damage counts tonight: ${r.map(x=>x.name).join(' and ')} may come to ${t.cells[from].name}`);
  else out.loss.push('The day is over after the battle');
  return out;
}
export function choose(g,c){const t=g.strat;take(g,c.from);Object.assign(t,{pick:c.i,from:c.from,foe:c.foe,go:true,look:false});}
// The board of one sector, against the one it is about to attack (aim), or the
// one who may come there.
export function look(g,i,aim=null){const t=g.strat,r=raidOn(t,i)??t.raids[0];take(g,i);t.aim=aim;t.foe=t.cells[aim]?.foe??r?.foe??t.cells.find(c=>c.foe)?.foe??null;t.go=!!t.foe;t.look=true;}
// Night falls. Where they come is settled now, and an empty sector just falls.
export function dusk(g){
  const t=g.strat;t.news=[];t.flash={lost:[],won:[]};t.look=false;t.go=false;t.foe=null;t.night=[];
  for(const r of t.raids){
    const [a,b]=r.at,i=!b||Math.random()<a[1]?a[0]:b[0];
    if(!t.cells[i].own)continue;
    t.night.push({i,rival:r.rival,foe:r.foe});
  }
  t.raids=[];step(g);
}
function fall(g,x){
  const t=g.strat,c=t.cells[x.i];Object.assign(c,{own:false,held:0,rival:x.rival,foe:{...x.foe,plain:false}});
  // The ships that got away are in the hand. The flagship joins another sector.
  take(g,x.i);const rest=mine(t);
  if(g.flagAt===x.i&&rest.length)lead(g,rest.sort((a,b)=>crew(g,b).length-crew(g,a).length)[0]);
  if(rest.length)take(g,rest[0]);
  g.posts[x.i]=null;t.flash.lost.push(x.i);
}
// On to the next raid of the night, or to the morning.
function step(g){
  const t=g.strat;
  while(t.night?.length&&(!t.cells[t.night[0].i].own||!crew(g,t.night[0].i).length)){
    const x=t.night.shift();
    if(t.cells[x.i].own){t.news.push(['bad',`${rivals[x.rival].name} took ${t.cells[x.i].name}. Nobody was there`]);fall(g,x);}
  }
  if(!t.night?.length)dawn(g);
}
function dawn(g){
  const t=g.strat;t.night=null;
  if(!mine(t).length){t.over='lost';return;}
  const got=income(t);g.scrap+=got;t.news.push(['pay',`${scrap}+${got}`]);
  for(const i of mine(t))t.cells[i].held++;
  if(mine(t).length>=wanted)t.over='won';
  // They build, but not where they were just fought.
  for(const [i,c] of t.cells.entries())if(c.foe&&i!==t.sore)weaken(c.foe,1.14);
  delete t.sore;
  t.day++;if(!t.over)plan(g);
}
// Ready for the raid that comes now.
export function meet(g){const t=g.strat,x=t.night[0];take(g,x.i);Object.assign(t,{pick:x.i,foe:x.foe,go:true,look:false});return x;}
export function fought(g,won){
  const t=g.strat,out=[];t.go=false;t.foe=null;
  if(t.night){
    const x=t.night.shift(),c=t.cells[x.i],who=rivals[x.rival].name;
    if(won){t.beaten++;t.flash.won.push(x.i);t.news.push(['good',`${c.name} held against ${who}`]);const more=t.night.find(n=>n.i===x.i);out.push(more?flat(`${c.name} holds, but ${rivals[more.rival].name} comes there too`):gainLine(`${c.name} is still yours, and pays ${pays(worth(c))} tonight`));for(const k of t.cells)if(k.foe&&k.rival===x.rival)weaken(k.foe,.93);}
    else{const paid=worth(c);fall(g,x);t.news.push(['bad',`${who} took ${c.name}`]);out.push(lossLine(`${who} takes ${c.name}: −${paid} scrap a night`),flat('Your ships got away'));}
    step(g);
  }else{
    const c=t.cells[t.pick],who=rivals[c.rival].name;
    if(won){
      Object.assign(c,{own:true,held:0,foe:null});out.push(gainLine(`${c.name} is yours: +${c.pay} scrap a night`));
      // The ships go back to where they came from, as they are, before the night.
      g.posts[t.pick]=empty();out.push(flat(`Your ships are back at ${t.cells[t.from].name}. Send some here tomorrow`));
    }else{weaken(c.foe,.9);t.sore=t.pick;out.push(flat(`${c.name} holds, but ${who} is weaker now`));}
    t.dusk=true;
  }
  return `<div class="after">${out.join('')}</div>`;
}
// Real time: an hour away is a night, and the raids are fought without pictures.
export function auto(g){
  dusk(g);let k=0;
  while(g.strat.night&&k++<9){const x=meet(g),r=fight(R.fleet(g),R.enemy(g)),won=r.winner===0,gain=R.spoils(x.foe.n,won);g.scrap+=gain;R.wear(g,r.units,gain,won);fought(g,won);}
}
export function back(g,now){
  const t=g.strat,n=Math.min(8,Math.floor((now-(g.away||now))/3.6e6));
  if(!n||t.over||t.night||t.dusk||t.go&&!t.look)return;
  const had=g.scrap,news=[];let k=0;
  for(;k<n&&!t.over&&(mine(t).length>1||!k);k++){auto(g);news.push(...t.news.filter(x=>x[0]!=='pay'));}
  t.news=[['pay',`${k} ${k===1?'night':'nights'} while you were away: ${scrap}+${g.scrap-had}`],...news.slice(-4)];
}
export const visited=()=>{};
export const label=(g,e)=>{const t=g.strat;return t.look?t.cells[t.aim]?`From ${t.cells[g.post].name} to ${t.cells[t.aim].name}`:`${t.cells[g.post].name}: ${e.name} may come`:t.night?`Raid on ${t.cells[t.pick].name}`:t.go?`Battle for ${t.cells[t.pick].name}`:name;};
export const act=g=>g.strat.look?'Done':g.strat.night?'Defend':'Attack';
export const state=g=>`Night ${g.strat.day}`;

// ---- the map --------------------------------------------------------------
export function map(el,g,ui){
  const t=g.strat;
  let aim=null;
  if(t.look){t.look=t.go=false;t.foe=null;aim=t.aim??null;t.from=g.post;}
  if(t.dusk){delete t.dusk;dusk(g);ui.save();}
  if(t.over){
    const keep=()=>{const n={...g};delete n.strat;R.repairWhole(n);for(const i of [1,2,3,4,5,6,0])if(g.posts[i])take(n,i);
      // Everyone goes home: the flagship's detachment and one more.
      const a=g.flagAt,b=g.posts.findIndex((p,i)=>p&&i!==a&&crew(g,i).length);take(n,a);const posts=n.posts,x=packed(n);n.posts=Array(7).fill(null);n.posts[1]=x;n.posts[2]=b>=0?posts[b]:empty();n.post=1;return begin(n);};
    return ended(el,ui,{won:t.over==='won',title:t.over==='won'?'The sectors are yours':'Every sector is lost',
      text:t.over==='won'?`Five sectors held through night ${t.day-1}. You beat off ${t.beaten} ${t.beaten===1?'raid':'raids'}.`:'Your ships are scattered, but they are still yours.',next:k=>k?keep():begin()});
  }
  let sel=t.go&&!t.night?t.pick:aim,from=t.from;
  const held=new Map();
  const draw=()=>{
    const c=sel===null||t.night?null:choices(g,sel,from),open=reachable(t);if(c?.from!==undefined)from=c.from;
    const cell=(s,i)=>{
      const [x,y]=spots[i],own=s.own,come=!t.night&&own?raidsOn(t,i):[],list=own?crew(g,i).filter(k=>cards[k.kind].type==='ship'):[],n=own?crew(g,i).length:0,here=t.night?.[0]?.i===i;
      return `<button class="hex ${own?'ours':open.includes(i)?'open':'far'} ${sel===i?'on':''} ${here?'hit':''} ${t.flash.lost?.includes(i)?'fell':''} ${t.flash.won?.includes(i)?'won':''} ${i?'':'core'}" data-i="${i}" style="left:${x}%;top:${y}%;--tint:${own?'#4f9dff':rivals[s.rival].tint}" aria-label="${s.name}, ${own?`yours, ${n} in it`:`held by ${rivals[s.rival].name}`}, ${worth(s)} scrap a night${come.length?`, ${come.map(r=>r.name).join(' and ')} may come`:''}"><i class="tile"></i>
        <b>${s.name}</b><span class="yield">${scrap}${worth(s)}</span>
        ${own?`<span class="crew">${g.flagAt===i?vessel('flagship'):''}${list.slice(0,g.flagAt===i?3:4).map(k=>vessel(k.kind,{hurt:k.hurt,id:k.id})).join('')}${n?'':'<em>Empty</em>'}</span>${come.map(r=>`<span class="raid" style="--tint:${rivals[r.rival].tint}">${icon('hit')}${r.name} ${Math.round(100*r.p)}%</span>`).join('')}`:`<span class="who">${rivals[s.rival].name}</span>`}</button>`;};
    let panel,go,second='',off=false,cls='';
    if(t.night){
      const x=t.night[0],who=rivals[x.rival].name;
      panel=`<div class="ask">${face(x.foe)}<div><b>${who} attacks ${t.cells[x.i].name}</b>${chanceMark}<span>${crew(g,x.i).length} ${crew(g,x.i).length===1?'card stands':'cards stand'} against them.</span></div></div>`;
      second='<button class="quick">Just the result</button>';go='Watch the battle';cls='dark';
    }else if(!c){
      const r=t.raids[0],names=r?.at.map(a=>t.cells[a[0]].name);
      panel=`<div class="ask">${icon(r?'hit':'bed',r?'warn':'')}<div><b>${r?t.raids.length>1?`${t.raids.map(r=>rivals[r.rival].name).join(' and ')} strike tonight`:`${rivals[r.rival].name} strikes tonight`:'A quiet night'}</b><span>${t.raids.length>1?'The map says where, and how likely.':r?`At ${names.join(' or ')}. Move ships there, or attack first.`:'Nobody is near.'}</span></div></div>`;
      go=`End the day <small>${scrap}+${income(t)}</small>`;
    }else if(c.kind==='own'){
      panel=`<div class="ask">${icon(c.p?'hit':'shield',c.p?'warn':'')}<div><b>${c.title}</b>${c.p&&c.ships?chanceMark:''}<span>${c.p?c.all.length>1?`${c.all.map(r=>`${r.name} ${Math.round(100*r.p)}%`).join(' and ')} tonight. The chance is against ${c.rival}.`:`${c.rival} comes here tonight with ${Math.round(100*c.p)}% chance.`:'No raid is on its way here.'}</span></div></div>
        ${c.ships?'':c.p?lossLine('Nobody is here. It falls if they come'):flat('Nobody is here')}<p class="plus">${icon('up')}<span>Pays ${pays(worth(t.cells[sel]))} a night, more every night you hold it</span></p>`;
      second=g.flagAt===sel?'':`<button class="flag">${icon('fly')}Send the flagship</button>`;go='Arrange ships';
    }else if(c.kind==='far'){panel=`<div class="ask">${icon('hit')}<div><b>${c.title}</b><span>${c.text}</span></div></div>`;go='Out of reach';off=true;}
    else{
      panel=`<div class="ask">${face(c.foe)}<div><b>${c.title}</b>${chanceMark}<span>Attack with the ships in</span></div></div>
        <div class="from">${c.near.map(i=>`<button data-from="${i}" aria-pressed="${i===c.from}">${t.cells[i].name}${g.flagAt===i?icon('boss'):''}<small>${crew(g,i).length}</small></button>`).join('')}</div>${c.gain.map(gainLine).join('')}${c.loss.map(lossLine).join('')}`;
      second='<button class="fleet">Arrange</button>';go='Attack';
    }
    const spare=waiting(g);
    frame(el,{title:t.night?`Night ${t.day}`:`Day ${t.day}`,line:`<b>${mine(t).length} of ${wanted} sectors</b><b>${scrap}${g.scrap}</b><b class="good">+${income(t)} a night</b>${hurt(g).length?stateOf(g):''}${spare?`<em>${spare} ${spare===1?'card':'cards'} to place</em>`:''}`,cls:`sectors ${cls}`,second,
      map:`<div class="flower">${t.cells.map(cell).join('')}</div>`,news:sel===null&&!t.night?told(t.news):'',panel,go,off});
    mending(el,g,ui,()=>{held.clear();draw();});ui.forget();
    const f=t.night?.[0]?.foe??c?.foe,who=t.night?t.night[0].i:c?.kind==='attack'?c.from:sel,mark=el.querySelector('.choice .chance');
    if(f&&mark){const k=`${who}>${sel}`;if(held.has(k))mood(mark,held.get(k));else ui.chance(f,p=>{held.set(k,p);mood(mark,p);},fleetOf(g,who));}
    for(const b of el.querySelectorAll('.hex'))b.onclick=()=>{if(t.night)return;const i=+b.dataset.i;sel=sel===i?null:i;ui.sound('place');draw();};
    for(const b of el.querySelectorAll('.from button'))b.onclick=()=>{from=+b.dataset.from;draw();};
    const on=(q,h)=>{const b=el.querySelector(q);if(b)b.onclick=h;};
    const arrange=(i,to)=>{look(g,i,to);ui.save();ui.leave();};
    on('.x2',()=>{if(t.night)return ui.toast('First the raid.');arrange(c?.kind==='own'?sel:c?.from??g.post,c?.kind==='attack'?sel:null);});
    on('.fleet',()=>arrange(c.from,sel));
    on('.flag',()=>{lead(g,sel);held.clear();ui.sound('power');ui.save();draw();});
    on('.quick',()=>{meet(g);ui.save();ui.settle();});
    on('.next',()=>{
      if(t.night){meet(g);ui.save();return ui.fight();}
      // Those who come at night meet the fleet as it stands.
      if(!c&&R.over(g))return ui.toast(`${R.over(g)} command too much. Take a ship off first`);
      if(!c){dusk(g);ui.sound('power');ui.save();return map(el,g,ui);}
      if(c.kind==='own')return arrange(sel);
      choose(g,c);ui.save();ui.fight();
    });
  };
  draw();
}
