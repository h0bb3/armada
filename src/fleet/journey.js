import {sector,sectorOf,legs,isBoss,ranks,rankOf,progress,sizeAt,tougher} from './career.js';
import {icon,star} from './icons.js';
import {vessel} from './vessels.js';

// How the journey looks: the route of the sector, the map of all of them and
// the rank. Only pictures here; game.js says when they show.

// Stripes for an officer, stars for an admiral.
export function badge(rank){
  const stars=rank-3,grand=rank===ranks.length-1;
  const one=(x,y,s)=>`<path d="M${[0,1,2,3,4,5,6,7,8,9].map(i=>{const a=i*Math.PI/5-Math.PI/2,r=s*(i%2?.42:1);return (x+Math.cos(a)*r).toFixed(1)+' '+(y+Math.sin(a)*r).toFixed(1);}).join('L')}z"/>`;
  const at=[[],[[20,20]],[[12,20],[28,20]],[[20,13],[12,27],[28,27]],[[12,13],[28,13],[12,27],[28,27]],[[20,20],[10,11],[30,11],[10,29],[30,29]],[[20,20],[10,11],[30,11],[10,29],[30,29]]];
  const inside=stars>0?at[Math.min(stars,6)].map(([x,y])=>one(x,y,stars===1?11:stars<4?7.5:6.3)).join(''):
    Array.from({length:rank+1},(_,i)=>`<rect x="9" y="${18.2-rank*3.5+i*7}" width="22" height="3.6" rx="1"/>`).join('');
  return `<svg class="badge ${grand?'grand':''}" viewBox="0 0 40 40" aria-hidden="true"><path class="plate" d="M20 1.500L36 7v17c0 7-8 12-16 14.500C12 36 4 31 4 24V7z"/>${inside}</svg>`;
}
export const gives=rank=>[`+${tougher}% flagship hull`,'Larger flagship',...(ranks[rank].slot?['+1 flagship module slot']:[])];
// The rank with what is missing to the next one. from is where the bar begins.
export function rankLine(xp,from=xp){
  // A battle that brings a new rank fills the bar of the old one.
  const r=rankOf(from),at=ranks[r].at,next=ranks[r+1];
  return `<div class="rank" style="--p:${progress(from)}">${badge(r)}<div><p><b>${ranks[r].name}</b><span>${next?`${Math.min(xp,next.at)-at} / ${next.at-at}`:xp}</span></p><div class="bar"><i></i></div></div>${xp>from?`<em>+${xp-from}</em>`:''}</div>`;
}
// The steps of a sector in a row. n is where the fleet stands.
export function route(n,at=sectorOf(n),struck=-1){
  const s=sector(at);
  return `<div class="route" style="--hue:${s.hue}" aria-hidden="true">${Array.from({length:legs},(_,i)=>{const k=s.from+i;return `<i class="${k<n?'won':k===n?'now':''} ${k===struck?'struck':''} ${i===legs-1?'boss':''}"></i>`;}).join('')}</div>`;
}
// What can wait at a place, in the words of the map.
export const places={
  fight:{icon:'hit',name:'Battle',text:'Pays a ship, a module and scrap.'},
  elite:{icon:'elite',name:'Elite',text:'Better cards and more scrap.'},
  yard:{icon:'wrench',name:'Shipyard',text:'Repairs every ship, or improves one card. No battle, no prize.'},
  trade:{icon:'trade',name:'Trader',text:'Buys and sells cards for scrap.'},
  event:{icon:'event',name:'Unknown',text:'Something out there. It may help, or hurt.'},
  boss:{icon:'boss',name:'Boss',text:'The end of the sector.'}
};
// Rows of the map from below, and a little disorder in each.
const across=[20,50,80],up=r=>r===legs-1?84:6+r*11.4,where=(r,c,n)=>[across[c]+((r*7+c*5+n*3)%5-2)*1.7,up(r)+((r*3+c*4+n)%3-1)*1.2];
// The way of this sector: where the fleet has been, what it can reach and what
// is behind that.
function wayOf(w,n,art,foe,first){
  const row=n%legs,spot=(r,c)=>r===legs-1?[50,up(r)]:r?where(r,c,w.i):[50,up(0)],reach=[...Array(legs)].map(()=>new Set());
  for(const c of first)reach[row].add(c);
  for(let r=row;r<legs-1;r++)for(const c of reach[r])for(const k of w.links[r][c])reach[r+1].add(k);
  const line=(a,b,cls)=>`<path class="${cls}" d="M${a[0]} ${100-a[1]}L${b[0]} ${100-b[1]}"/>`,out=[];
  for(let r=0;r<legs-1;r++)w.rows[r].forEach((p,c)=>p&&w.links[r][c].forEach(k=>{
    const flown=r+1<row&&w.taken[r]===c&&w.taken[r+1]===k,open=r===row-1&&w.taken[r]===c;
    out.push([flown?2:open?1:0,line(spot(r,c),spot(r+1,k),flown?'flown':open?'open':reach[r].has(c)?'':'off')]);
  }));
  const nodes=w.rows.flatMap((l,r)=>l.map((p,c)=>{
    if(!p)return '';
    const [x,y]=spot(r,c),been=r<row&&w.taken[r]===c,open=r===row&&reach[r].has(c),off=!been&&!reach[r].has(c),t=places[p.kind];
    return `<button class="spot ${p.kind} ${been?'been':open?'open':off?'off':''}" style="left:${x}%;bottom:${y}%" data-r="${r}" data-c="${c}" ${r<row?'disabled':''} aria-label="${t.name}${been?', behind you':open?', you can go here':off?', out of reach':', further ahead'}">${p.kind==='boss'?vessel('flagship',{side:1,family:foe.family,light:foe.light}):`<i>${icon(been?'check':t.icon)}</i>`}<span>${p.kind==='boss'?sector(w.i).boss:t.name}</span></button>`;
  })).join('');
  const me=row?spot(row-1,w.taken[row-1]):null;
  return `<div class="way"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${out.sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('')}</svg>${nodes}${me?`<div class="me" style="left:${me[0]}%;bottom:${me[1]}%">${vessel('flagship')}</div>`:''}</div>`;
}
// The way up: what is behind, the sector the fleet is in and the next in the fog.
export function chart(g,way,first,art,foe){
  const now=way.i,list=[];
  for(let i=now+1;i>=Math.max(0,now-5);i--){
    const s=sector(i),is=i<now?'done':i===now?'here':'fog';
    list.push(`<section class="leg ${is}" style="--sky:url(${art('sky'+(s.pic+1))});--hue:${s.hue}">
      <header>${is==='fog'?`<h2>${icon('up')}${s.title}</h2><p>Beat ${sector(i-1).boss} to get there</p>`:`<small>Sector ${i+1}</small><h2>${s.title}</h2>${is==='done'?`<p>${icon('check')}${s.boss} is destroyed</p>`:''}`}</header>
      ${is==='here'?wayOf(way,g.battle,art,foe,first):''}</section>`);
  }
  return `<div class="legs" tabindex="-1">${list.join('')}</div><button class="x round" aria-label="My fleet">${icon('close')}</button><footer><p class="state"></p><div class="place" aria-live="polite"></div><button class="next">Go</button></footer>`;
}
// The moment of a promotion. The flagship grows before your eyes.
export function promotion(from,to){
  return `<div class="panel"><small>Promoted</small>${badge(to)}<h1>${ranks[to].name}</h1><div class="grown" style="--a:${sizeAt(from)/sizeAt(to)}">${vessel('flagship',{view:'card'})}</div>
    <ul>${gives(to).map((t,i)=>`<li>${icon(['heart','up','link'][i])}${t}</li>`).join('')}</ul><button class="next">Continue</button></div>`;
}
const say={fast:v=>['Fastest win',`${v.toFixed(1)} s`],hit:v=>['Hardest hit',v],run:v=>['Wins in a row',v]};
export const records=(beaten,whole)=>{
  const list=[...beaten.map(b=>[...say[b.key](b.v),'New record']),...(whole?[['No ship lost','','']]:[])].slice(0,2);
  return list.length?`<div class="feats">${list.map(([t,v,s])=>`<span>${star}<b>${t}${v!==''?` ${v}`:''}</b>${s?`<small>${s}</small>`:''}</span>`).join('')}</div>`:'';
};
export const tour=(t,cards)=>{
  // Only for a sector that was counted from its first battle.
  if(t.from%legs)return '';
  const best=Object.entries(t.score).sort((a,b)=>b[1]-a[1])[0];
  return `<div class="tour">${[[t.fights,t.fights>1?'battles':'battle'],[t.kills,'ships destroyed'],[t.fallen,t.fallen===1?'ship lost':'ships lost']].map(([n,s])=>`<span><b>${n}</b>${s}</span>`).join('')}</div>${best?`<p>Best weapon: ${cards[best[0]].name}${cards[best[0]].type==='ship'?' guns':''}</p>`:''}`;
};
export {isBoss};
