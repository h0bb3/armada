import {combos} from './combos.js';
import {paths,icon} from './icons.js';
import * as T from './tree.js';

// The tech tree as a chart of stars, in levels: Home at the foot, and eight
// constellations side by side that rise from it, level by level, to the crowns
// at the top (Tobias chose B, levels, 30 December 2026). It is bigger than any
// screen, and is moved with a finger, pinched, or zoomed with the wheel. No rules
// here (tree.js), and no buttons that change anything: game.js is told what was
// pressed.
//
// Everything is drawn once as one SVG in a box that is moved and scaled. What a
// star is to the player (own, dark, able, near, far) is a class on it.
const W=190,H=122,teal='#8ff0e0';
// Where a star stands in its lane: how far to the side, in lanes, and on which level. The two of a
// pair stand a little apart in height, or their names meet those of the lane beside.
const lane={G:[0,1],L:[-.3,1.95],R:[.3,2.15],X:[.5,2.85],B:[0,3.25],FA:[-.27,4.2],FB:[.27,4.4],D:[0,5.5],Y:[.5,5.95],LA:[-.27,6.75],RB:[.27,6.95],M:[0,7.85],C:[0,8.95]};
const homeAt=[3.5*W,0],crowns=-lane.C[1]*H;
export const place=s=>s.id==='home'?homeAt:[(s.arm+lane[s.slot][0])*W,-lane[s.slot][1]*H];
const far=s=>{const [x,y]=place(s);return Math.hypot(x-homeAt[0],y);};
export const hueOf=s=>s.style?combos[s.style].hue:teal;
const size={home:26,module:17,plan:15,law:17,master:19,crown:24,fork:13,passive:10,bridge:12};
export const radius=s=>size[s.kind];
const glyphOf=s=>s.kind==='home'?'<path d="M3.500 12L12 3.500 20.500 12M6 10v9.500h12V10"/>':paths({module:s.card,plan:'plan',law:'book',master:'star',crown:'crown',fork:'fork',bridge:'bridge'}[s.kind]);
// The gates at the two edges, where the ring of lanes closes (way).
const gates=[-.62*W,7.92*W];
// Where the stars are: from the first lane to the bridge beyond the last, and from the crowns down to Home.
const land=[-.5*W,crowns-70,7.75*W,46];
// Never so far that the chart is lost: the room ends a little beyond the gates at the sides, a little above the
// crowns and a little below Home, counted on the screen. There is nothing beyond them, every star can be brought
// to the middle, and a small screen close up always has stars in sight.
// Given the place in the chart that is wanted in the middle of a room of w by h at zoom k: the place it gets.
export function held(x,y,k,w,h){
  const wide=w/2/k,tall=h/2/k,hold=(c,a,b)=>a>b?(a+b)/2:Math.max(a,Math.min(b,c));
  // As near as it goes a lane is as wide as a phone: the trunk of the outermost lane is then kept in the room.
  // As low as it goes the first level is still in sight under the names of the lanes: in a corner Home is out
  // at the side, and close up in a low room the modules were behind the names (Codex).
  const low=Math.max(30/k,Math.min(land[3]+64/k,2*tall-H-(rows(k)*17+42)/k));
  return [hold(x,Math.max(gates[0]-30/k+wide,40/k-wide),Math.min(gates[1]+30/k-wide,7*W+wide-40/k)),hold(y,land[1]-124/k+tall,low-tall)];
}
// The names of the lanes keep their size on the screen: on how many lines they stand at a zoom, how much room
// they and the words over the crowns take above the crowns, and where their first line is in a room.
export const rows=k=>W*k>=132?1:W*k>=62?2:3,over=k=>32*k+(k<.42?24:45)+rows(k)*17+6;
export const headAt=(k,viewY)=>crowns*k+viewY-over(k)+6;
// The whole chart, in its own measures.
export const box=[land[0]-W-80,land[1]-250,land[2]-land[0]+2*W+160,land[3]-land[1]+500];
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const rnd=(s=>()=>{s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;});
// ---- what never changes: the sky behind, the lines of the levels and the names of the constellations
const defs=`<defs>${T.order.map((k,i)=>`<radialGradient id="neb${i}"><stop offset="0" stop-color="${combos[k].hue}" stop-opacity=".3"/><stop offset=".5" stop-color="${combos[k].hue}" stop-opacity=".11"/><stop offset="1" stop-color="${combos[k].hue}" stop-opacity="0"/></radialGradient>`).join('')}
  <radialGradient id="nebh"><stop offset="0" stop-color="${teal}" stop-opacity=".3"/><stop offset="1" stop-color="${teal}" stop-opacity="0"/></radialGradient>
  <radialGradient id="halo"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".22" stop-color="currentColor" stop-opacity=".65"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs>`;
let behind=null;
function sky(){
  if(behind)return behind;
  const r=rnd(7);let s='';
  T.order.forEach((k,i)=>{s+=`<ellipse cx="${i*W}" cy="${(crowns/2).toFixed(0)}" rx="${(.82*W).toFixed(0)}" ry="${(-crowns*.62).toFixed(0)}" fill="url(#neb${i})"/>`;});
  s+=`<circle cx="${homeAt[0]}" r="260" fill="url(#nebh)"/>`;
  for(let i=0;i<620;i++){const x=box[0]+r()*box[2],y=box[1]+r()*box[3],q=r();s+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${q<.86?.7:q<.97?1.2:1.9}" fill="${['#fff','#bcd3ff','#ffe9c8'][i%3]}" opacity="${(.18+r()*.5).toFixed(2)}"/>`;}
  // The levels: the module, the blueprint, the doctrine and the third step of every lane stand on a line.
  const across=y=>`M${(-.5*W).toFixed(0)} ${y.toFixed(1)}H${(7.5*W).toFixed(0)}`;
  s+=`${['G','B','D','M'].map(k=>`<path class="s-orbit" d="${across(-lane[k][1]*H)}"/>`).join('')}<path class="s-ring" d="${across(crowns)}"/>${[1.5,5.5].map(x=>`<g transform="translate(${x*W} ${crowns-32})"><g class="s-sized"><text class="s-ringt" y="-24">THE CROWNS · ONE IS WORN</text></g></g>`).join('')}`;
  return behind=s;
}
// The name of each constellation stands over its lane, and stays in sight at the top of the room however
// far down the chart is (heads in mount). A button: it opens the page that explains that way to play.
const titles=()=>T.order.map(k=>`<button class="s-title to-style" data-style="${k}" tabindex="-1" style="--c:${combos[k].hue}" aria-label="How to play ${combos[k].name}">${combos[k].name.toUpperCase()}</button>`).join('');
// ---- what changes with every star that is forged
const lines=s=>[...s.needs??[],...s.any??[]];
// A line between two stars goes along the lanes and across them, never aslant: up the trunk of a lane and
// out to the star beside it, or across from a star to the trunk or to a bridge and up.
const trunk=s=>s.id==='home'||lane[s.slot][0]===0;
export function way(a,b){
  const [x,y]=place(a),[u,v]=place(b),f=n=>n.toFixed(1);
  if(Math.abs(x-u)<1)return `M${f(x)} ${f(y)}V${f(v)}`;
  if(a.id==='home'){const m=-.46*H;return `M${f(x)} ${f(y)}V${f(m)}H${f(u)}V${f(v)}`;}
  // The eight lanes are a ring: the bridge beyond the last one goes on to the first. Its line leaves at one
  // edge of the chart and comes in at the other, through a gate at each.
  if(Math.abs(x-u)>4*W)return `M${f(x)} ${f(y)}H${f(gates[0])}M${f(gates[1])} ${f(v)}H${f(u)}`;
  return b.kind==='bridge'?`M${f(x)} ${f(y)}H${f(u)}V${f(v)}`:`M${f(x)} ${f(y)}V${f(v)}H${f(u)}`;
}
// A gate is pressed to go through it: the chart glides to the star at the other end. Without words, or the room
// would have to reach far beyond the lanes for them. The card of either star names the other.
const gate=(x,y,to,hue)=>`<g class="s-gate" data-go="${to}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" style="--c:${hue}" aria-hidden="true"><g class="s-sized"><circle class="s-hit" r="22"/><circle r="9"/><path d="M-2 -4l4 4-4 4"${x<0?' transform="scale(-1 1)"':''}/></g></g>`;
// Each gate leads to the star at the other end of its line: where it stands, where it leads, its colour.
const ports=T.stars.flatMap(s=>lines(s).map(id=>[T.star(id),s])).filter(([a,b])=>Math.abs(place(a)[0]-place(b)[0])>4*W).flatMap(([a,b])=>[[gates[0],place(a)[1],b.id,teal],[gates[1],place(b)[1],a.id,hueOf(a)]]);
function lanes(rec){
  // The lines are a group of their own: the way to the chosen star is drawn last in it (trail), under the gates and the stars.
  let h='<g class="s-lines">';
  for(const s of T.stars)for(const id of lines(s)){
    const a=T.star(id),st=T.stateOf(rec,s.id);
    h+=`<path class="s-lane ${T.has(rec,id)&&T.has(rec,s.id)?'is-lit':T.has(rec,id)&&(st==='able'||st==='near')?'is-ready':'is-dim'}" data-a="${id}" data-b="${s.id}" d="${way(a,s)}" style="--c:${s.kind==='bridge'?teal:hueOf(s)}"/>`;
  }
  h+=`</g>${ports.map(g=>gate(...g)).join('')}`;
  // One of two: the word, on the trunk between them, at the height of the lower one so that it meets neither name.
  for(const s of T.stars)if(s.slot==='FA'){const [x,y]=place(s),[u,v]=place(T.rivals(s.id)[0]);
    h+=`<g class="s-or" transform="translate(${((x+u)/2).toFixed(1)} ${Math.max(y,v).toFixed(1)})"><g class="s-sized"><circle r="12" class="s-orb"/><text class="s-ort" y="4.5">or</text></g></g>`;}
  return h;
}
// With the arrow keys: the nearest star that way. What is to the side counts for a little more than what is
// ahead, so that a row is followed, but a star close by is not passed for one far along the row (Codex).
export function toward(id,dx,dy){
  const from=T.star(id),[x,y]=place(from);let best=null,least=Infinity;
  for(const s of T.stars){if(s===from)continue;const [a,b]=place(s),u=a-x,v=b-y,along=u*dx+v*dy,side=Math.abs(u*dy-v*dx);if(along<=0||side>along*1.6)continue;const d=along+side*1.3;if(d<least){least=d;best=s;}}
  // Down from a module at the side nothing is near enough: its line goes to Home, and so does the key.
  return best?.id??(dy>0&&id!=='home'?'home':null);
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
  // What it leads to: the way on along its constellation first, the lowest first, then the stars beside it.
  const next=T.stars.filter(x=>lines(x).includes(id)).sort((a,b)=>(a.style===s.style?0:1)-(b.style===s.style?0:1)||place(b)[1]-place(a)[1]);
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
export const shell=rec=>`<div class="starmap" tabindex="0" role="group" aria-label="Star chart. Arrow keys go from star to star, Enter chooses one, plus and minus zoom. Or drag to move it, and pinch or scroll to zoom."><div class="s-world"><svg class="s-chart" viewBox="${box.join(' ')}" width="${box[2]}" height="${box[3]}" style="left:${box[0]}px;top:${box[1]}px">${defs}<g class="s-sky" aria-hidden="true">${sky()}</g><g class="s-live">${live(rec)}</g></svg></div><div class="s-heads">${titles()}</div></div>
  <button class="s-jump" hidden></button><button class="minimap" aria-label="Show the whole chart"></button>
  <div class="zoom"><button class="z-home" aria-label="Go to Home">${icon('home')}</button><button class="z-in" aria-label="Zoom in">${icon('plus')}</button><button class="z-out" aria-label="Zoom out">${icon('minus')}</button></div>`;
// Takes the chart that shell wrote into el, and the place for the card. Says
// through chosen(id, cardElement) when another star is chosen or the card is
// written again, so that game.js can give its buttons their work.
//   at  the star to begin at (default: something that can be forged, or Home)
//   went(e)  a press in the card led to another star: the game guards the place against a second press
//   see  the part of the chart to begin at, as `seat` gave it: the way back from a page shows what was read
export function mount(el,cardEl,{rec,at,see,opts=()=>({}),chosen=()=>{},went=()=>{}}){
  const map=el.querySelector('.starmap'),world=el.querySelector('.s-world'),svg=el.querySelector('.s-chart'),mini=el.querySelector('.minimap'),jump=el.querySelector('.s-jump'),heads=el.querySelector('.s-heads');
  let view={x:0,y:0,k:1},picked=null,rect=map.getBoundingClientRect(),turn=0;
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // All of it: every lane with the gates at its sides, from the names over the crowns down to Home. The names
  // keep their size on the screen, so their room is counted in the screen's measures and the rest in the chart's.
  // In a big room «to forge» has the corner over the names, so the chart begins under it: it lay on the first crown (Codex).
  const whole=[gates[0]-22,crowns-24,gates[1]+22,34],small=()=>Math.min(rect.width,rect.height)<520,lead=()=>small()?0:52;
  function fit(){
    // The name of the first lane is wider than its stars, and the middle of the room is the middle between the gates.
    const a=Math.min(rect.width/(whole[2]-whole[0]),(rect.width/2-50)/((gates[0]+gates[1])/2)),tall=whole[3]-whole[1],foot=small()?52:8;let k=a;
    for(let n=0;n<4;n++)k=Math.min(a,(rect.height-over(k)-lead()-foot)/tall);
    return Math.max(.05,k);
  }
  const least=()=>Math.min(.5,fit()*.85);
  // The whole chart in the room: in the middle, but in a small room clear of the button in the corner.
  function all(smooth=true){const k=fit(),top=over(k)+lead(),left=rect.height-top-(whole[3]-whole[1])*k,up=Math.max(2,Math.min(left/2,left-(small()?52:8)));
    centre((whole[0]+whole[2])/2,whole[1]+(rect.height/2-top-up)/k,k,smooth);}
  function apply(){
    const k=view.k,[x,y]=held((rect.width/2-view.x)/k,(rect.height/2-view.y)/k,k,rect.width,rect.height);
    view.x=rect.width/2-x*k;view.y=rect.height/2-y*k;
    world.style.transform=`translate(${view.x.toFixed(1)}px,${view.y.toFixed(1)}px) scale(${k.toFixed(4)})`;
    map.classList.toggle('far-out',k<.42);
    // All of it in a small room: only the way in is left of the buttons.
    map.parentElement.classList.toggle('all',k<=fit()*1.12&&small());map.classList.toggle('mid',k>=.42&&k<.62);map.classList.toggle('wide',k<.995);map.dataset.k=k.toFixed(3);map.style.setProperty('--k',k.toFixed(3));map.style.setProperty('--u',Math.max(1,1/k).toFixed(3));if(k!==named.k)named();tuck();draw();head();shy();clearTimeout(shy.t);shy.t=setTimeout(shy,420);
  }
  // The names of the lanes: over the crowns, and held at the top of the room when the crowns are out of
  // sight, each over its lane. Where the lanes are narrow on the screen they stand on two lines, or three.
  function head(){
    const k=view.k,n=rows(k),y=headAt(k,view.y),top=Math.max(5,y);
    heads.classList.toggle('pinned',y<5);heads.dataset.rows=n;map.parentElement.style.setProperty('--band',`${n*17+12}px`);
    [...heads.children].forEach((b,i)=>{b.style.transform=`translate(${(i*W*k+view.x).toFixed(1)}px,${(top+i%n*17).toFixed(1)}px) translateX(-50%)`;});
    // «to forge» stands in the corner over the names when there is room for it there, and else under them.
    jump.style.top=`${(y>=58?10:top+n*17+9).toFixed(0)}px`;
  }
  const glide=()=>{if(calm)return;world.classList.add('gliding');heads.classList.add('gliding');clearTimeout(glide.t);glide.t=setTimeout(still,380);},still=()=>{world.classList.remove('gliding');heads.classList.remove('gliding');};
  // A press stops a glide where the chart is, as a hand stops a thing that moves: what was under the finger is what
  // is pressed. When the glide was ended at its goal instead, the star that was to come there was chosen (Codex).
  function halt(){
    if(!world.classList.contains('gliding'))return;
    const m=new DOMMatrixReadOnly(getComputedStyle(world).transform);if(m.a>0)view={k:m.a,x:m.e,y:m.f};still();apply();
  }
  function centre(x,y,k=view.k,smooth=false){if(smooth)glide();view={k,x:rect.width/2-x*k,y:rect.height/2-y*k};apply();}
  function zoom(f,cx=rect.width/2,cy=rect.height/2){const k=Math.max(least(),Math.min(1.7,view.k*f));f=k/view.k;view.x=cx-(cx-view.x)*f;view.y=cy-(cy-view.y)*f;view.k=k;}
  // The small chart in the corner: every star, and the part that is on the screen.
  function draw(){
    const k=64/box[2],h=box[3]*k,dot=s=>{const [a,b]=place(s),st=T.stateOf(rec,s.id);return `<circle cx="${((a-box[0])*k).toFixed(1)}" cy="${((b-box[1])*k).toFixed(1)}" r="${st==='own'||st==='dark'?1.6:st==='able'?1.4:.9}" fill="${st==='own'||st==='dark'?hueOf(s):st==='able'?'#fff':'#5b6c94'}"/>`;};
    mini.innerHTML=`<svg viewBox="0 0 64 ${h.toFixed(1)}" width="64" height="${h.toFixed(1)}" aria-hidden="true">${T.stars.map(dot).join('')}<rect x="${((-view.x/view.k-box[0])*k).toFixed(1)}" y="${((-view.y/view.k-box[1])*k).toFixed(1)}" width="${(rect.width/view.k*k).toFixed(1)}" height="${(rect.height/view.k*k).toFixed(1)}" fill="none" stroke="#fff" stroke-width="1" rx="2"/></svg>`;
  }
  const el_=id=>svg.querySelector(`.s-star[data-id="${id}"]`);
  // Close up every star has its name. Further out the letters keep their size on the screen, so the names
  // grow over the chart: the chosen star is named first, then what can be forged, then what is forged, each
  // where no name stands yet. What is far away in the tree waits until the chart is closer.
  function named(){
    // No name lies over another star either: it took the press on that star (Codex). Only the chosen one always has its name.
    const k=named.k=view.k,u=Math.max(1,1/k),put=T.stars.map(s=>{const [x,y]=place(s),r=radius(s);return [x-r,y-r,x+r,y+r,s.id];}),order={able:1,near:2,own:3,dark:3,far:4},rank=s=>s.id===picked?0:order[T.stateOf(rec,s.id)];
    for(const s of T.stars.filter(s=>s.id!=='home').sort((a,b)=>rank(a)-rank(b)||far(a)-far(b))){
      const [x,y]=place(s),r=radius(s),w=s.name.length*7.6*u+10,at=[x-w/2,y-r-8-13*u,x+w/2,y-r-8+4*u];
      const out=k<.995&&rank(s)&&(k<.42||rank(s)===4&&k<.8||put.some(b=>b[4]!==s.id&&at[0]<b[2]&&at[2]>b[0]&&at[1]<b[3]&&at[3]>b[1]));
      el_(s.id)?.classList.toggle('no-name',!!out);if(!out)put.push([...at,s.id]);
    }
  }
  // The way from Home to the chosen star is marked, and what it leads on to.
  function trail(){
    for(const x of svg.querySelectorAll('.is-trail,.is-onward,.is-picked'))x.classList.remove('is-trail','is-onward','is-picked');
    named();if(!picked)return;el_(picked)?.classList.add('is-picked');
    const seen=new Set(),walk=id=>{if(seen.has(id))return;seen.add(id);const s=T.star(id),any=s.any&&(s.any.find(x=>T.stateOf(rec,x)==='own')??s.any.find(x=>T.has(rec,x))??s.any[0]);for(const x of [...s.needs??[],...any?[any]:[]]){svg.querySelector(`.s-lane[data-a="${x}"][data-b="${id}"]`)?.classList.add('is-trail');walk(x);}};
    walk(picked);for(const x of svg.querySelectorAll(`.s-lane[data-a="${picked}"]`))x.classList.add('is-onward');
    // Lines share the trunk of a lane: the way is drawn last, or a line that came later lay over it (Codex).
    const group=svg.querySelector('.s-lines');for(const q of ['.is-onward','.is-trail'])for(const x of group.querySelectorAll(q))group.appendChild(x);
  }
  // The name of the chosen star is moved in from the edge of the room when it would be cut there: far out the
  // letters keep their size, and the name of a star in the first lane was wider than the room beside it (Codex).
  // The names it then lies over are left out for as long: two names were written on each other, and a press on
  // the end of the one chose the other (Codex).
  const label=(s,u,by=0)=>{const [x,y]=place(s),r=radius(s),w=s.name.length*7.6*u+10;return [x-w/2+by,y-r-8-13*u,x+w/2+by,y-r-8+4*u];};
  function tuck(){
    for(const n of svg.querySelectorAll('.s-name[x]'))n.removeAttribute('x');
    for(const n of svg.querySelectorAll('.s-star.hushed'))n.classList.remove('hushed');
    const n=picked&&!el_(picked)?.classList.contains('no-name')&&el_(picked)?.querySelector('.s-name');if(!n)return;
    const s=T.star(picked),k=view.k,a=place(s)[0]*k+view.x,w=s.name.length*3.8*Math.max(1,k)+5;
    if(a<0||a>rect.width||2*w>rect.width-8)return;
    const by=a-w<4?4-(a-w):a+w>rect.width-4?rect.width-4-(a+w):0;if(!by)return;
    n.setAttribute('x',(by/k).toFixed(1));
    const u=Math.max(1,1/k),mine=label(s,u,by/k);
    for(const o of T.stars){if(o.id===picked||o.id==='home')continue;const b=label(o,u);if(mine[0]<b[2]+4*u&&mine[2]>b[0]-4*u&&mine[1]<b[3]&&mine[3]>b[1])el_(o.id)?.classList.add('hushed');}
  }
  function ready(){const n=T.able(rec).length;jump.hidden=jump.disabled=!n;jump.innerHTML=n?`${core}<b>${n}</b> to forge${icon('more')}`:'';jump.setAttribute('aria-label',`${n} ${n===1?'star':'stars'} can be forged. Show the next one`);}
  // Only the words of the card scroll, and they fade where there are more of them: also when the card gets another size.
  const shade=()=>{const more=cardEl.querySelector('.sc-more');more?.classList.toggle('sc-over',more.scrollHeight-more.scrollTop>more.clientHeight+2);};
  // «to forge» never lies over the name of the chosen star: it steps aside for as long as it would. The zoom
  // buttons stay, as they are pressed again and again while the chart moves under them.
  function shy(){
    const star=picked&&el_(picked),name=star&&!star.classList.contains('no-name')&&star.querySelector('.s-name'),r=name?name.getBoundingClientRect():null;
    // Close up in a small room it steps aside too: there are two or three stars in the room then, and it lay over the only one (Codex).
    const tight=small()&&view.k>1.25;
    for(const c of [jump]){const q=c.getBoundingClientRect();const away=!!r&&r.width>0&&q.width>0&&Math.min(q.right,r.right)-Math.max(q.left,r.left)>0&&Math.min(q.bottom,r.bottom)-Math.max(q.top,r.top)>0;c.classList.toggle('shy',away||tight);c.inert=away||tight;if((away||tight)&&document.activeElement===c)map.focus({preventScroll:true});}
  }
  // What was pressed in the card is gone with the card that is written: the keys then go to the star it shows, and
  // do not fall to the page (Codex: after «Leads to» the arrows, Enter and Tab began from nothing).
  function write(focus){const had=cardEl.contains(document.activeElement);cardEl.innerHTML=card(rec,picked,opts());chosen(picked,cardEl);
    if(had&&!focus)(picked?el_(picked):map)?.focus({preventScroll:true});
    {const more=cardEl.querySelector('.sc-more');if(more)more.onscroll=shade;shade();}
    if(focus)(cardEl.querySelector('.sc-act button')??cardEl.querySelector('.sc-leads button')??cardEl.querySelector('button')??(picked?el_(picked):map))?.focus({preventScroll:true});}
  function pick(id,{focus=false,show=false}={}){
    picked=id&&id!=='home'?id:null;trail();tuck();write(focus);shy();
    if(show&&id){const [x,y]=place(T.star(id));centre(x,y,Math.max(view.k,.7),true);}
  }
  // The band of the lanes' names, when they are held at the top: how much of the room it takes.
  const band=()=>heads.classList.contains('pinned')?rows(view.k)*17+13:0;
  // What lies over the chart, in the room's own measures (the last is 1 for a round button): the names of the lanes when they are held at the top, and the buttons that show.
  function covers(){
    const o=map.getBoundingClientRect(),shown=c=>{const q=c.getBoundingClientRect();return q.width>0&&!c.classList.contains('shy')&&getComputedStyle(c).visibility!=='hidden'?[[q.left-o.left,q.top-o.top,q.right-o.left,q.bottom-o.top,c.closest('.zoom')?1:0]]:[];};
    return [...band()?[[0,0,rect.width,band()]]:[],...[jump,mini,...el.querySelectorAll('.zoom button')].flatMap(shown)];
  }
  // In sight: the star, its name and its price are in the room, and under no button or name of a lane. With the
  // keys a star could be chosen behind «to forge» or the small chart, or with its name cut off at the side (Codex).
  function seen(id){
    const s=T.star(id),k=view.k,u=Math.max(1,k),[x,y]=place(s),a=x*k+view.x,b=y*k+view.y,r=radius(s)*k,w=Math.max(r,s.name.length*3.8*u+5);
    if(!(a>40&&b>40&&a<rect.width-40&&b<rect.height-40))return false;
    const mine=[a-w,b-r-8*k-13*u,a+w,b+r+24*u];
    if(2*w<rect.width-8&&(mine[0]<4||mine[2]>rect.width-4))return false;
    // The price is under the star when it has one and the chart is near enough to show it (Codex: Down left it below the room).
    const st=T.stateOf(rec,id);if(!(k>=.995&&(st==='able'||st==='near')))mine[3]=b+r;
    if(mine[1]<2||mine[3]>rect.height-2)return false;
    return !covers().some(c=>mine[0]<c[2]&&mine[2]>c[0]&&mine[1]<c[3]&&mine[3]>c[1]);
  }
  // ---- hands
  const pts=new Map();let moved=0,pinch=null,dragged=false,ended=false,down=null,passed=-1e9;
  // Where the room is on the screen is asked for at each touch: the sheet may still have been on its way in when the chart was made.
  const here=()=>{const r=map.getBoundingClientRect();if(r.width)rect=r;};
  map.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button)return;here();pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===1){moved=0;dragged=false;ended=false;down={x:e.clientX,y:e.clientY,t:e.timeStamp};}
    // The second press of two on a gate is no press of its own (click), and does not stop the way through either.
    if(e.timeStamp-passed>=450)halt();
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
  // A press gives the keys to no star by itself: the browser gave them to the star under the pointer, also when
  // the press became a drag or was the second of two on a gate, and Enter then forged a star that the card did
  // not show (Codex, twice). The keys are given where a star is chosen, and nowhere else.
  // Nor to the name of a lane: a drag that began on one left the keys there, and Space opened its page (Codex).
  map.addEventListener('mousedown',e=>e.preventDefault());
  // What comes up under the finger when the chart goes through a gate is not pressed by the second of two presses:
  // the button for Home took it, and the chart left the star it had just come to (Codex). Counted from when the
  // finger came down, as on the chart itself.
  let pressed=-1e9;const sleeps=e=>pressed-passed<450&&!!e.target.closest?.('.zoom,.minimap,.s-jump');
  el.addEventListener('pointerdown',e=>{pressed=e.timeStamp;},true);
  el.addEventListener('mousedown',e=>{if(sleeps(e))e.preventDefault();},true);
  el.addEventListener('click',e=>{if(e.detail&&sleeps(e)){e.stopPropagation();e.preventDefault();}},true);
  const up=e=>{if(!pts.delete(e.pointerId))return;if(pts.size<2)pinch=null;if(!pts.size){map.classList.remove('dragging');if(dragged){turn=e.timeStamp;ended=true;}}};
  map.addEventListener('pointerup',up);map.addEventListener('pointercancel',up);
  map.addEventListener('wheel',e=>{e.preventDefault();here();halt();zoom(Math.exp(-(e.deltaMode?e.deltaY*30:e.deltaY)*.0016),e.clientX-rect.left,e.clientY-rect.top);apply();},{passive:false});
  // The click a mouse makes when it lets go after a drag chooses nothing. A finger makes none, and the next
  // press, however soon, is a press of its own. A press that just misses a star takes the nearest.
  // What was pressed is asked of where the finger came down, not of the click: Chrome gives a press to something
  // beside it, and a press in the middle of a gate chose the star next to it; and a name over another star
  // took the press on that star (Codex). The nearest star or gate within reach is the one.
  map.addEventListener('click',e=>{
    if(ended&&e.detail&&e.timeStamp-turn<120){ended=false;e.stopPropagation();e.preventDefault();return;}
    ended=false;
    if(e.target.closest('.s-title'))return;here();
    const at=e.detail&&down?down:{x:e.clientX,y:e.clientY,t:e.timeStamp};down=null;
    // Through a gate the chart glides away under the finger: its second press, of two in a row, is no press of its own.
    if(e.detail&&at.t-passed<450){e.stopPropagation();e.preventDefault();return;}
    let id=null,through=null;
    if(!e.detail)id=e.target.closest('.s-star')?.dataset.id??null;   // with the keys: the star that has them
    else{
      // In this order: the star whose body is under the finger; the gate whose ring is; the star whose name or
      // price is; and else the nearest star or gate within reach. What lies behind the names of the lanes or a
      // button is not there to be pressed, and nor is what is near but outside the room (Codex: a gate out of
      // sight took a press on the sky at the edge).
      const k=view.k,px=at.x-rect.left,py=at.y-rect.top,x=(px-view.x)/k,y=(py-view.y)/k,over=covers();
      // A round button covers its circle, not the corners of its box: a star in sight beside it did not answer (Codex).
      const under=(sx,sy)=>over.some(c=>c[4]?Math.hypot(sx-(c[0]+c[2])/2,sy-(c[1]+c[3])/2)<(c[2]-c[0])/2:sx>c[0]&&sx<c[2]&&sy>c[1]&&sy<c[3]);
      // A press on the band of the names, between two of them, is a press on nothing: what is chosen stays.
      if(py<band())return;
      // A press that reached the chart is on no button. What it lies on is in sight there and is chosen; what is only
      // near it is not chosen from behind a button or the names, or from outside the room.
      const near=(l,reach,beside)=>l.map(q=>({...q,d:Math.hypot(q.a-x,q.b-y)*k,sx:q.a*k+view.x,sy:q.b*k+view.y})).filter(q=>q.d<=reach(q)&&!(beside&&(under(q.sx,q.sy)||q.sx<0||q.sy<0||q.sx>rect.width||q.sy>rect.height))).sort((p,q)=>p.d-q.d)[0];
      const stars=T.stars.map(s=>{const [a,b]=place(s);return {a,b,id:s.id,r:radius(s)};}),doors=ports.map(([a,b,to])=>({a,b,to}));
      // The name or the price that lies where the finger came down, also under the unseen ring of the star beside it.
      // Asked of the place, not of the event: Chrome moves the target of a touch to something near, already at the press (Codex).
      const word=document.elementsFromPoint(at.x,at.y).find(n=>map.contains(n)&&n.closest('.s-name,.s-cost'))?.closest('.s-star')?.dataset.id;
      const body=near(stars,q=>q.r*k),ring=near(doors,()=>Math.max(9,9*k)+1);
      if(body)id=body.id;else if(ring)through=ring.to;else if(word)id=word;
      else{const a=near(stars,q=>Math.max(34,Math.max(24,q.r+8)*k),true),b=near(doors,()=>Math.max(22,22*k),true);if(b&&(!a||b.d<a.d))through=b.to;else id=a?.id??null;}
    }
    if(through)passed=at.t;
    pick(through??id,through?{show:true}:{focus:!e.detail&&!!id});
    // A star pressed at the top of the room has its name behind the names of the lanes: the chart comes down by that much.
    if(e.detail&&!through&&picked&&band()){const s=T.star(picked),k=view.k,top=place(s)[1]*k+view.y-radius(s)*k-8*k-13*Math.max(1,k),by=band()+4-top;
      if(by>0&&!el_(picked).classList.contains('no-name'))centre((rect.width/2-view.x)/k,(rect.height/2-view.y-by)/k,k,true);}
    // The keys go with what was chosen, however it was chosen: Enter then leads to its card (keydown).
    if(e.detail)(picked?el_(picked):map)?.focus({preventScroll:true});
  },true);
  // With keys: the arrows go to the nearest star that way, and the chart follows.
  function step(dx,dy){
    const best=toward(map.querySelector('.s-star:focus')?.dataset.id??picked??'home',dx,dy);
    if(!best)return;el_(best).focus({preventScroll:true});pick(best);
    // After the card is written, which may change «to forge» and what it covers.
    if(!seen(best))centre(...place(T.star(best)),Math.max(view.k,.62),true);
  }
  map.addEventListener('keydown',e=>{
    // The chart itself has the keys after Tab and back: Enter there is Enter on the chosen star (Codex).
    const star=e.target.closest?.('.s-star')??(e.target===map&&picked?el_(picked):null);
    if(star&&(e.key==='Enter'||e.key===' ')){e.preventDefault();star.dispatchEvent(new MouseEvent('click',{bubbles:true,detail:0}));return;}
    const way={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if(way){e.preventDefault();step(...way);}
    else if(e.key==='+'||e.key==='='){e.preventDefault();glide();zoom(1.3);apply();}
    else if(e.key==='-'){e.preventDefault();glide();zoom(1/1.3);apply();}
    else if(e.key==='0'){e.preventDefault();all();}
    else if(e.key==='Home'){e.preventDefault();centre(...homeAt,Math.max(view.k,.8),true);(el_('home')).focus({preventScroll:true});pick(null);}
  });
  map.addEventListener('scroll',()=>{map.scrollTop=map.scrollLeft=0;});
  el.querySelector('.z-in').onclick=()=>{glide();zoom(1.4);apply();};el.querySelector('.z-out').onclick=()=>{glide();zoom(1/1.4);apply();};
  el.querySelector('.z-home').onclick=()=>centre(...homeAt,Math.max(.8,Math.min(view.k,1)),true);
  mini.onclick=()=>{all();(picked?el_(picked):map)?.focus({preventScroll:true});};
  let nth=0;jump.onclick=()=>{const l=T.able(rec);if(!l.length)return;const s=l[nth++%l.length];pick(s.id,{show:true});};
  cardEl.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){went(e);pick(b.dataset.go,{show:true,focus:!e.detail});}});
  // Escape in the card goes back to its star, and from there it closes the tree.
  cardEl.addEventListener('keydown',e=>{if(e.key==='Escape'&&picked){e.stopPropagation();e.preventDefault();el_(picked)?.focus({preventScroll:true});}});
  // Where it begins: at the part that was read, at the star that was asked for, at something to forge, or at Home.
  function begin(){
    // The whole chart is the whole chart again. In a room of another shape (the phone was turned on the page between)
    // the part that was read is not the same part: the chosen star comes to the middle, as when it is turned here.
    if(see?.all)return all(false);
    if(see&&at&&(Math.abs(see.w-rect.width)>80||Math.abs(see.h-rect.height)>80))return centre(...place(T.star(at)),Math.max(least(),Math.min(1.7,see.k)));
    if(see)return centre(see.x,see.y,Math.max(least(),Math.min(1.7,see.k)));
    const s=at&&T.star(at)||T.able(rec).sort((a,b)=>far(a)-far(b))[0]||T.star('home'),[x,y]=place(s);
    // Half the way to Home, so that it is seen where the star belongs.
    centre(at?x:homeAt[0]+(x-homeAt[0])*.6,at?y:y*.6,1);
  }
  const sized=new ResizeObserver(shade);sized.observe(cardEl);
  const size=new ResizeObserver(()=>{const was=rect,cx=(was.width/2-view.x)/view.k,cy=(was.height/2-view.y)/view.k,wasAll=Math.abs(view.k-fit())<fit()*.03,had=!!picked&&seen(picked);rect=map.getBoundingClientRect();if(!rect.width)return;
    // The chart is made before its sheet is shown, in a room without a size: it begins when the room is there.
    if(!was.width){begin();return;}
    // The first word of the observer is no change: the chart stays where it was put, also when the chosen star is out of sight (see).
    if(Math.abs(rect.width-was.width)<1&&Math.abs(rect.height-was.height)<1)return;
    // The whole chart stays the whole chart in the new room: with the old zoom the crowns were behind the names (Codex).
    if(wasAll){all(false);return;}
    view.k=Math.max(least(),view.k);centre(cx,cy);
    // A phone that is turned keeps the chosen star in sight, and so does a room that the card makes smaller. A
    // star that was out of sight stays there: the chart was put where it was read (see).
    if(picked&&(had&&!seen(picked)||Math.abs(rect.width-was.width)>80))centre(...place(T.star(picked)));});size.observe(map);

  begin();ready();pick(at??null);
  return {
    // Something was forged or lit: the stars are drawn again where they are.
    redraw(focus){svg.querySelector('.s-live').innerHTML=live(rec);ready();trail();tuck();draw();write(focus);shy();},
    // seat: the part of the chart that is shown, for `see` when the chart is made again.
    pick,centre,get view(){return {...view};},get seat(){return {x:(rect.width/2-view.x)/view.k,y:(rect.height/2-view.y)/view.k,k:view.k,w:rect.width,h:rect.height,all:Math.abs(view.k-fit())<fit()*.03};},get picked(){return picked;},stop(){size.disconnect();sized.disconnect();clearTimeout(shy.t);}
  };
}
