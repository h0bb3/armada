import {combos} from './combos.js';
import {paths,icon} from './icons.js';
import * as T from './tree.js';

// The tech tree as a chart of stars: Home in the middle and a constellation out
// along each of eight rays. It is bigger than any screen, and is moved with a
// finger, pinched, or zoomed with the wheel. No rules here (tree.js), and no
// buttons that change anything: game.js is told what was pressed.
//
// Everything is drawn once as one SVG in a box that is moved and scaled. What a
// star is to the player (own, dark, able, near, far) is a class on it.
const TAU=Math.PI*2,U=118,teal='#8ff0e0';
// Where a star lies on its ray: how far out, and how many degrees to the side.
const ray={G:[1.25,0],L:[2.15,-14],R:[2.15,14],B:[3.05,0],FA:[3.95,-9.5],FB:[3.95,9.5],D:[4.95,0],LA:[5.05,-15],RB:[5.05,15],M:[6.05,0],C:[7.15,0],X:[2.75,22.5],Y:[5.75,22.5]};
const out=(arm,[r,d])=>{const a=-TAU/4+TAU/16+arm*TAU/8+d*TAU/360;return [Math.cos(a)*r*U,Math.sin(a)*r*U];};
export const place=s=>s.id==='home'?[0,0]:out(s.arm,ray[s.slot]);
export const hueOf=s=>s.style?combos[s.style].hue:teal;
const size={home:26,module:17,plan:15,law:17,master:19,crown:24,fork:13,passive:10,bridge:12};
const radius=s=>size[s.kind];
const glyphOf=s=>s.kind==='home'?'<path d="M3.500 12L12 3.500 20.500 12M6 10v9.500h12V10"/>':paths({module:s.card,plan:'plan',law:'book',master:'star',crown:'crown',fork:'fork',bridge:'bridge'}[s.kind]);
const edge=1.1*U,far=7.15*U+edge+250;
// The whole chart, in its own measures.
export const box=[-far,-far,2*far,2*far];
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const rnd=(s=>()=>{s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;});
// ---- what never changes: the sky behind, the rings and the names of the constellations
const defs=`<defs>${T.order.map((k,i)=>`<radialGradient id="neb${i}"><stop offset="0" stop-color="${combos[k].hue}" stop-opacity=".3"/><stop offset=".5" stop-color="${combos[k].hue}" stop-opacity=".11"/><stop offset="1" stop-color="${combos[k].hue}" stop-opacity="0"/></radialGradient>`).join('')}
  <radialGradient id="nebh"><stop offset="0" stop-color="${teal}" stop-opacity=".3"/><stop offset="1" stop-color="${teal}" stop-opacity="0"/></radialGradient>
  <radialGradient id="halo"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".22" stop-color="currentColor" stop-opacity=".65"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs>`;
let behind=null;
function sky(){
  if(behind)return behind;
  const r=rnd(7);let s='';
  T.order.forEach((k,i)=>{const [x,y]=out(i,[4,0]);s+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="330" fill="url(#neb${i})"/>`;});
  s+='<circle r="260" fill="url(#nebh)"/>';
  for(let i=0;i<560;i++){const x=box[0]+r()*box[2],y=box[1]+r()*box[3],q=r();s+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${q<.86?.7:q<.97?1.2:1.9}" fill="${['#fff','#bcd3ff','#ffe9c8'][i%3]}" opacity="${(.18+r()*.5).toFixed(2)}"/>`;}
  const crown=7.15*U;
  s+=`${[1.25,3.05,4.95].map(x=>`<circle class="s-orbit" r="${x*U}"/>`).join('')}<circle class="s-ring" r="${crown}"/><text class="s-ringt" y="${-crown-14}">THE CROWNS · ONE IS WORN</text>`;
  return behind=s;
}
// The name of each constellation, beyond its crown. A button: it opens the page that explains that way to play.
// It stands above the crowns of the upper half and under those of the lower, at any size of letters.
// The two at the top and the two at the bottom are written away from each other, or they meet when the letters grow.
const titles=()=>T.order.map((k,i)=>{const [x,y]=out(i,[7.15,0]),up=y<0,side=Math.abs(x)>4*U?0:Math.sign(x);
  return `<g class="s-title to-style ${up?'':'under'}" data-style="${k}" tabindex="-1" role="button" aria-label="How to play ${combos[k].name}" transform="translate(${(x-side*70).toFixed(0)} ${(y+(up?-44:44)).toFixed(0)})"><text style="fill:${combos[k].hue}${side?`;text-anchor:${side>0?'start':'end'}`:''}">${combos[k].name.toUpperCase()}</text></g>`;}).join('');
// ---- what changes with every star that is forged
const lines=s=>[...s.needs??[],...s.any??[]];
function lanes(rec){
  let h='';
  for(const s of T.stars)for(const id of lines(s)){
    const a=T.star(id),st=T.stateOf(rec,s.id),[x,y]=place(a),[u,v]=place(s);
    h+=`<path class="s-lane ${T.has(rec,id)&&T.has(rec,s.id)?'is-lit':T.has(rec,id)&&(st==='able'||st==='near')?'is-ready':'is-dim'}" data-a="${id}" data-b="${s.id}" d="M${x.toFixed(1)} ${y.toFixed(1)}L${u.toFixed(1)} ${v.toFixed(1)}" style="--c:${s.kind==='bridge'?teal:hueOf(s)}"/>`;
  }
  // One of two: a broken line between them, and the word.
  for(const s of T.stars)if(s.slot==='FA'){const [x,y]=place(s),[u,v]=place(T.rivals(s.id)[0]);
    h+=`<path class="s-or" d="M${x.toFixed(1)} ${y.toFixed(1)}L${u.toFixed(1)} ${v.toFixed(1)}"/><g transform="translate(${((x+u)/2).toFixed(1)} ${((y+v)/2).toFixed(1)})"><g class="s-sized"><circle r="12" class="s-orb"/><text class="s-ort" y="4.5">or</text></g></g>`;}
  return h;
}
const words={own:'Forged.',dark:'Forged, not in use.',able:s=>`Can be forged for ${s.price} cores.`,near:s=>`Costs ${s.price} cores.`,far:(s,rec)=>`Needs ${T.lacks(rec,s.id).join(', and ')}.`};
const where=s=>s.kind==='bridge'?'':s.style?combos[s.style].name:'';
export const spoken=(rec,s)=>{const st=T.stateOf(rec,s.id),w=words[st];return `${s.name}. ${[T.kindWord[s.kind],where(s)].filter(Boolean).join(', ')}. ${s.id==='home'?'':typeof w==='string'?w:w(s,rec)}`;};
function body(rec,s){
  const [x,y]=place(s),st=T.stateOf(rec,s.id),r=size[s.kind],g=glyphOf(s),k=r*1.25/24;
  const tag=st==='able'||st==='near'?`<g class="s-cost" transform="translate(0 ${r+4})"><g class="s-sized"><rect x="-20" y="0" width="40" height="20" rx="10"/><path class="s-hex" d="M-11 5.200l4.200 2.400v4.800l-4.200 2.400-4.200-2.400v-4.800z"/><text x="4" y="14.600">${s.price}</text></g></g>`:'';
  return `<g class="s-star is-${st} k-${s.kind}" data-id="${s.id}" tabindex="-1" role="button" aria-label="${esc(spoken(rec,s))}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" style="--c:${hueOf(s)}">${st==='own'?`<circle class="s-shine" r="${r*2.7}" fill="url(#halo)"/>`:''}
    ${st==='able'?`<circle class="s-pulse" r="${r+6}"/>`:''}<circle class="s-body" r="${r}"/>${g?`<g class="s-glyph" transform="translate(${-12*k} ${-12*k}) scale(${k})">${g}</g>`:''}${s.id==='home'?'':`<text class="s-name" y="${-r-8}">${esc(s.name)}</text>`}${tag}<circle class="s-hit" r="${Math.max(24,r+8)}"/></g>`;
}
const live=rec=>lanes(rec)+T.stars.map(s=>body(rec,s)).join('');
const core='<svg class="i core" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500l8 4.700v9.600l-8 4.700-8-4.700V7.200z"/><path d="M12 7.500l4 4.500-4 4.500L8 12z"/></svg>';
// ---- the card of the star that is chosen ------------------------------------
// swap: whether one of two may be changed now (between two wars). daily: a daily
// war is what is played, and the tree is for the player's own.
export function card(rec,id,{swap=true,daily=false}={}){
  const s=id&&T.star(id);
  if(!s||id==='home')return `<div class="starcard sc-idle"><p>${daily?'This is for your own war. A daily run uses nothing from here and brings no cores.':`Cores forge the stars that pulse, and they stay with you from war to war. A battle won gives ${T.pays.fight}, an elite ${T.worth('elite',0,rec)}, a boss ${T.pays.boss}.`}</p><small>Drag to move. Pinch or scroll to zoom. Tap a star.</small></div>`;
  const st=T.stateOf(rec,id),others=T.rivals(id),inUse=s.group&&T.litOf(rec,s.group),used=inUse&&inUse!==id?T.star(inUse):null,short=s.price-T.cores(rec),mate=s.with&&T.star(s.with);
  // What it leads to: the way on along its constellation first, then the stars beside it.
  const next=T.stars.filter(x=>lines(x).includes(id)).sort((a,b)=>(a.style===s.style?0:1)-(b.style===s.style?0:1)||Math.hypot(...place(b))-Math.hypot(...place(a)));
  const need=st==='far'?(s.needs??[]).filter(x=>!T.has(rec,x)):[],either=st==='far'&&s.any&&!s.any.some(x=>T.has(rec,x))?s.any:[];
  const go=x=>`<button data-go="${x.id}" style="--c:${hueOf(x)}">${esc(x.name)}</button>`;
  const rule=s.kind==='fork'?`One of two with ${others[0].name}: one is in use, and ${T.stars.find(x=>x.with===id).name} works with this one.`:s.kind==='crown'?'One crown is worn at a time.':mate?`It works while ${mate.name} is the one in use.`:'';
  // How its way to play works is one tap away from the stars that begin it.
  const how=s.style&&['G','B','D'].includes(s.slot)?`<button class="to-style" data-style="${s.style}" style="--c:${hueOf(s)}" aria-label="How to play ${combos[s.style].name}">${icon('book')}How to play</button>`:'';
  // What is yours says so beside its kind, and has no row of its own: the room is for where it leads.
  const have=st==='own'||st==='dark'&&!mate&&!used?`<i class="sc-have">${icon('check')}${st==='own'&&s.group&&others.some(x=>T.has(rec,x.id))?'In use':'Yours'}</i>`:'';
  const act=have?''
    :st==='dark'&&mate?`<span class="sc-why">Forged. It waits for ${go(mate)}</span>`
    :st==='dark'?swap?`<button class="next light">Use this instead of ${esc(used.name)}</button>`:`<span class="sc-why">You use ${esc(used.name)}. You can change it before your next war begins.</span>`
    :st==='far'?`<span class="sc-why">Needs ${[...need.map(x=>go(T.star(x))),...either.length?[`${need.length?'either ':''}${either.map(x=>go(T.star(x))).join(' or ')}`]:[]].join(' and ')}</span>`
    :`<button class="next forge ${short>0?'poor':''}">Forge<b>${core}${s.price}</b></button>`;
  return `<div class="starcard k-${s.kind}" data-id="${id}" style="--c:${hueOf(s)}"><small>${[T.kindWord[s.kind],where(s)].filter(Boolean).join(' · ')}${have}</small><b>${esc(s.name)}</b>${how}<div class="sc-more" tabindex="-1"><p>${esc(s.text)}${rule?` <i>${esc(rule)}</i>`:''}</p></div>
    ${next.length&&st!=='far'?`<div class="sc-leads"><span>Leads to</span>${next.map(go).join('')}</div>`:''}${act?`<div class="sc-act">${act}</div>`:''}</div>`;
}
// ---- the page ---------------------------------------------------------------
export const shell=rec=>`<div class="starmap" tabindex="0" role="group" aria-label="Star chart. Arrow keys go from star to star, Enter chooses one, plus and minus zoom. Or drag to move it, and pinch or scroll to zoom."><div class="s-world"><svg class="s-chart" viewBox="${box.join(' ')}" width="${box[2]}" height="${box[3]}" style="left:${box[0]}px;top:${box[1]}px">${defs}<g class="s-sky" aria-hidden="true">${sky()}</g>${titles()}<g class="s-live">${live(rec)}</g></svg></div></div>
  <button class="s-jump" hidden></button><button class="minimap" aria-label="Show the whole chart"></button>
  <div class="zoom"><button class="z-home" aria-label="Go to Home">${icon('home')}</button><button class="z-in" aria-label="Zoom in">${icon('plus')}</button><button class="z-out" aria-label="Zoom out">${icon('minus')}</button></div>`;
// Takes the chart that shell wrote into el, and the place for the card. Says
// through chosen(id, cardElement) when another star is chosen or the card is
// written again, so that game.js can give its buttons their work.
//   at  the star to begin at (default: something that can be forged, or Home)
//   went(e)  a press in the card led to another star: the game guards the place against a second press
export function mount(el,cardEl,{rec,at,opts=()=>({}),chosen=()=>{},went=()=>{}}){
  const map=el.querySelector('.starmap'),world=el.querySelector('.s-world'),svg=el.querySelector('.s-chart'),mini=el.querySelector('.minimap'),jump=el.querySelector('.s-jump');
  let view={x:0,y:0,k:1},picked=null,rect=map.getBoundingClientRect(),turn=0;
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // All of it: the crowns, and the names beyond them to the sides.
  const fit=()=>Math.min(rect.width/2/(7.15*U*.924+400),rect.height/2/(7.15*U+170)),least=()=>Math.min(.5,fit()*.85);
  function apply(){
    // Never so far that the chart is lost.
    // The chart is round, and beyond its crowns is nothing: the ring of crowns comes no further in than a part of
    // the way from the edge of the room to its middle, so a small screen close up always has stars in sight.
    const k=view.k,cx=(rect.width/2-view.x)/k,cy=(rect.height/2-view.y)/k,lim=Math.max(0,7.15*U-.27*Math.min(rect.width,rect.height)/k),d=Math.hypot(cx,cy),f=d>lim?lim/d:1,x=cx*f,y=cy*f;
    view.x=rect.width/2-x*k;view.y=rect.height/2-y*k;
    world.style.transform=`translate(${view.x.toFixed(1)}px,${view.y.toFixed(1)}px) scale(${k.toFixed(4)})`;
    map.classList.toggle('far-out',k<.42);
    // All of it in a small room: the names of the constellations stand where the buttons were, and only the way in is left.
    map.parentElement.classList.toggle('all',k<=fit()*1.12&&Math.min(rect.width,rect.height)<520);map.classList.toggle('mid',k>=.42&&k<.62);map.classList.toggle('wide',k<.995);map.dataset.k=k.toFixed(3);map.style.setProperty('--k',k.toFixed(3));map.style.setProperty('--u',Math.max(1,1/k).toFixed(3));if(k!==named.k)named();draw();shy();clearTimeout(shy.t);shy.t=setTimeout(shy,420);
  }
  const glide=()=>{if(calm)return;world.classList.add('gliding');clearTimeout(glide.t);glide.t=setTimeout(()=>world.classList.remove('gliding'),380);};
  function centre(x,y,k=view.k,smooth=false){if(smooth)glide();view={k,x:rect.width/2-x*k,y:rect.height/2-y*k};apply();}
  function zoom(f,cx=rect.width/2,cy=rect.height/2){const k=Math.max(least(),Math.min(1.7,view.k*f));f=k/view.k;view.x=cx-(cx-view.x)*f;view.y=cy-(cy-view.y)*f;view.k=k;}
  // The small chart in the corner: every star, and the part that is on the screen.
  function draw(){
    const k=64/box[2],dot=s=>{const [a,b]=place(s),st=T.stateOf(rec,s.id);return `<circle cx="${((a-box[0])*k).toFixed(1)}" cy="${((b-box[1])*k).toFixed(1)}" r="${st==='own'||st==='dark'?1.6:st==='able'?1.4:.9}" fill="${st==='own'||st==='dark'?hueOf(s):st==='able'?'#fff':'#5b6c94'}"/>`;};
    mini.innerHTML=`<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">${T.stars.map(dot).join('')}<rect x="${((-view.x/view.k-box[0])*k).toFixed(1)}" y="${((-view.y/view.k-box[1])*k).toFixed(1)}" width="${(rect.width/view.k*k).toFixed(1)}" height="${(rect.height/view.k*k).toFixed(1)}" fill="none" stroke="#fff" stroke-width="1" rx="2"/></svg>`;
  }
  const el_=id=>svg.querySelector(`.s-star[data-id="${id}"]`);
  // Close up every star has its name. Further out the letters keep their size on the screen, so the names
  // grow over the chart: the chosen star is named first, then what can be forged, then what is forged, each
  // where no name stands yet. What is far away in the tree waits until the chart is closer.
  function named(){
    const k=named.k=view.k,u=Math.max(1,1/k),put=[],order={able:1,near:2,own:3,dark:3,far:4},rank=s=>s.id===picked?0:order[T.stateOf(rec,s.id)];
    for(const s of T.stars.filter(s=>s.id!=='home').sort((a,b)=>rank(a)-rank(b)||Math.hypot(...place(a))-Math.hypot(...place(b)))){
      const [x,y]=place(s),r=radius(s),w=s.name.length*7.6*u+10,at=[x-w/2,y-r-8-13*u,x+w/2,y-r-8+4*u];
      const out=k<.995&&(k<.42&&rank(s)||rank(s)===4&&k<.8||put.some(b=>at[0]<b[2]&&at[2]>b[0]&&at[1]<b[3]&&at[3]>b[1]));
      el_(s.id)?.classList.toggle('no-name',!!out);if(!out)put.push(at);
    }
  }
  // The way from Home to the chosen star is marked, and what it leads on to.
  function trail(){
    for(const x of svg.querySelectorAll('.is-trail,.is-onward,.is-picked'))x.classList.remove('is-trail','is-onward','is-picked');
    named();if(!picked)return;el_(picked)?.classList.add('is-picked');
    const seen=new Set(),walk=id=>{if(seen.has(id))return;seen.add(id);const s=T.star(id),any=s.any&&(s.any.find(x=>T.stateOf(rec,x)==='own')??s.any.find(x=>T.has(rec,x))??s.any[0]);for(const x of [...s.needs??[],...any?[any]:[]]){svg.querySelector(`.s-lane[data-a="${x}"][data-b="${id}"]`)?.classList.add('is-trail');walk(x);}};
    walk(picked);for(const x of svg.querySelectorAll(`.s-lane[data-a="${picked}"]`))x.classList.add('is-onward');
  }
  function ready(){const n=T.able(rec).length;jump.hidden=jump.disabled=!n;jump.innerHTML=n?`${core}<b>${n}</b> to forge${icon('more')}`:'';jump.setAttribute('aria-label',`${n} ${n===1?'star':'stars'} can be forged. Show the next one`);}
  // Only the words of the card scroll, and they fade where there are more of them: also when the card gets another size.
  const shade=()=>{const more=cardEl.querySelector('.sc-more');more?.classList.toggle('sc-over',more.scrollHeight-more.scrollTop>more.clientHeight+2);};
  // «to forge» never lies over the name of the chosen star: it steps aside for as long as it would. The zoom
  // buttons stay, as they are pressed again and again while the chart moves under them.
  function shy(){
    const star=picked&&el_(picked),name=star&&!star.classList.contains('no-name')&&star.querySelector('.s-name'),r=name?name.getBoundingClientRect():null;
    for(const c of [jump]){const q=c.getBoundingClientRect();const away=!!r&&r.width>0&&q.width>0&&Math.min(q.right,r.right)-Math.max(q.left,r.left)>0&&Math.min(q.bottom,r.bottom)-Math.max(q.top,r.top)>0;c.classList.toggle('shy',away);c.inert=away;if(away&&document.activeElement===c)map.focus({preventScroll:true});}
  }
  function write(focus){cardEl.innerHTML=card(rec,picked,opts());chosen(picked,cardEl);
    {const more=cardEl.querySelector('.sc-more');if(more)more.onscroll=shade;shade();}
    if(focus)(cardEl.querySelector('.sc-act button')??cardEl.querySelector('.sc-leads button')??cardEl.querySelector('button')??(picked?el_(picked):map))?.focus({preventScroll:true});}
  function pick(id,{focus=false,show=false}={}){
    picked=id&&id!=='home'?id:null;trail();write(focus);shy();
    if(show&&id){const [x,y]=place(T.star(id));centre(x,y,Math.max(view.k,.7),true);}
  }
  function seen(id){const [x,y]=place(T.star(id)),a=x*view.k+view.x,b=y*view.k+view.y;return a>40&&b>40&&a<rect.width-40&&b<rect.height-40;}
  // ---- hands
  const pts=new Map();let moved=0,pinch=null,dragged=false,ended=false;
  // Where the room is on the screen is asked for at each touch: the sheet may still have been on its way in when the chart was made.
  const here=()=>{const r=map.getBoundingClientRect();if(r.width)rect=r;};
  map.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button)return;here();pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===1){moved=0;dragged=false;ended=false;}world.classList.remove('gliding');
    if(pts.size===2){const [a,b]=[...pts.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,k:view.k};for(const id of pts.keys())map.setPointerCapture(id);dragged=true;}});
  map.addEventListener('pointermove',e=>{
    const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];
    if(pts.size===1){
      // A finger that only presses moves nothing, so that a press stays a press.
      if(!dragged){if(Math.hypot(dx,dy)<7)return;dragged=true;map.setPointerCapture(e.pointerId);map.classList.add('dragging');}
      pts.set(e.pointerId,[e.clientX,e.clientY]);view.x+=dx;view.y+=dy;apply();
    }else if(pinch){
      pts.set(e.pointerId,[e.clientX,e.clientY]);const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1])||1;
      zoom(pinch.k*d/pinch.d/view.k,(a[0]+b[0])/2-rect.left,(a[1]+b[1])/2-rect.top);view.x+=dx/2;view.y+=dy/2;apply();
    }});
  const up=e=>{if(!pts.delete(e.pointerId))return;if(pts.size<2)pinch=null;if(!pts.size){map.classList.remove('dragging');if(dragged){turn=e.timeStamp;ended=true;}}};
  map.addEventListener('pointerup',up);map.addEventListener('pointercancel',up);
  map.addEventListener('wheel',e=>{e.preventDefault();here();world.classList.remove('gliding');zoom(Math.exp(-(e.deltaMode?e.deltaY*30:e.deltaY)*.0016),e.clientX-rect.left,e.clientY-rect.top);apply();},{passive:false});
  // The click a mouse makes when it lets go after a drag chooses nothing. A finger makes none, and the next
  // press, however soon, is a press of its own. A press that just misses a star takes the nearest.
  map.addEventListener('click',e=>{
    if(ended&&e.detail&&e.timeStamp-turn<120){ended=false;e.stopPropagation();e.preventDefault();return;}
    ended=false;
    if(e.target.closest('.s-title'))return;here();
    let id=e.target.closest('.s-star')?.dataset.id;
    if(!id&&e.detail){const x=(e.clientX-rect.left-view.x)/view.k,y=(e.clientY-rect.top-view.y)/view.k;let best=34/view.k;for(const s of T.stars){const [a,b]=place(s),d=Math.hypot(a-x,b-y);if(d<best){best=d;id=s.id;}}}
    pick(id??null,{focus:!e.detail&&!!id});
  },true);
  // With keys: the arrows go to the nearest star that way, and the chart follows.
  function step(dx,dy){
    const from=T.star(map.querySelector('.s-star:focus')?.dataset.id??picked??'home'),[x,y]=place(from);let best=null,least=Infinity;
    for(const s of T.stars){if(s===from)continue;const [a,b]=place(s),u=a-x,v=b-y,along=u*dx+v*dy,side=Math.abs(u*dy-v*dx);if(along<=0||side>along*1.6)continue;const d=along+side*1.8;if(d<least){least=d;best=s;}}
    if(!best)return;const [a,b]=place(best);if(!seen(best.id))centre(a,b,Math.max(view.k,.62),true);
    el_(best.id).focus({preventScroll:true});pick(best.id);
  }
  map.addEventListener('keydown',e=>{
    const star=e.target.closest?.('.s-star,.s-title');
    if(star&&(e.key==='Enter'||e.key===' ')){e.preventDefault();star.dispatchEvent(new MouseEvent('click',{bubbles:true,detail:0}));return;}
    const way={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if(way){e.preventDefault();step(...way);}
    else if(e.key==='+'||e.key==='='){e.preventDefault();glide();zoom(1.3);apply();}
    else if(e.key==='-'){e.preventDefault();glide();zoom(1/1.3);apply();}
    else if(e.key==='0'){e.preventDefault();centre(0,0,fit(),true);}
    else if(e.key==='Home'){e.preventDefault();centre(0,0,Math.max(view.k,.8),true);(el_('home')).focus({preventScroll:true});pick(null);}
  });
  map.addEventListener('scroll',()=>{map.scrollTop=map.scrollLeft=0;});
  el.querySelector('.z-in').onclick=()=>{glide();zoom(1.4);apply();};el.querySelector('.z-out').onclick=()=>{glide();zoom(1/1.4);apply();};
  el.querySelector('.z-home').onclick=()=>centre(0,0,Math.max(.8,Math.min(view.k,1)),true);
  mini.onclick=()=>centre(0,0,fit(),true);
  let nth=0;jump.onclick=()=>{const l=T.able(rec);if(!l.length)return;const s=l[nth++%l.length];pick(s.id,{show:true});};
  cardEl.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){went(e);pick(b.dataset.go,{show:true,focus:!e.detail});}});
  // Escape in the card goes back to its star, and from there it closes the tree.
  cardEl.addEventListener('keydown',e=>{if(e.key==='Escape'&&picked){e.stopPropagation();e.preventDefault();el_(picked)?.focus({preventScroll:true});}});
  const sized=new ResizeObserver(shade);sized.observe(cardEl);
  const size=new ResizeObserver(()=>{const was=rect,cx=(was.width/2-view.x)/view.k,cy=(was.height/2-view.y)/view.k;rect=map.getBoundingClientRect();if(!rect.width)return;view.k=Math.max(least(),view.k);centre(cx,cy);
    // A phone that is turned keeps the chosen star in sight.
    if(picked&&(!seen(picked)||Math.abs(rect.width-was.width)>80))centre(...place(T.star(picked)));});size.observe(map);
  // Where it begins: at what was asked for, at something to forge, or at Home.
  {const s=at&&T.star(at)||T.able(rec).sort((a,b)=>Math.hypot(...place(a))-Math.hypot(...place(b)))[0]||T.star('home'),[x,y]=place(s),k=1;
    // Half the way to Home, so that it is seen where the star belongs.
    centre(at?x:x*.6,at?y:y*.6,k);}
  ready();pick(at??null);
  return {
    // Something was forged or lit: the stars are drawn again where they are.
    redraw(focus){svg.querySelector('.s-live').innerHTML=live(rec);ready();trail();draw();write(focus);shy();},
    pick,centre,get view(){return {...view};},get picked(){return picked;},stop(){size.disconnect();sized.disconnect();clearTimeout(shy.t);}
  };
}
