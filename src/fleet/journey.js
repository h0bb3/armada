import {ranks,rankOf,progress,sizeAt,tougher} from './career.js';
import {icon,star} from './icons.js';
import {vessel} from './vessels.js';

// How the journey looks: the rank, the records and what a sector was like. Only
// pictures here; game.js says when they show. The map is in atlas.js.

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
  const best=Object.entries(t.score).sort((a,b)=>b[1]-a[1])[0];
  return `<div class="tour">${[[t.fights,t.fights>1?'battles':'battle'],[t.kills,'ships destroyed'],[t.fallen,t.fallen===1?'ship lost':'ships lost']].map(([n,s])=>`<span><b>${n}</b>${s}</span>`).join('')}</div>${best?`<p>Best weapon: ${cards[best[0]].name}${cards[best[0]].type==='ship'?' guns':''}</p>`:''}`;
};
