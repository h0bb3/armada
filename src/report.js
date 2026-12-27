import {clamp} from './world.js';
import {placeMarkers,zones} from './timeline.js';
import {activeAt,battleRecords,battleStats,battleSummary,honours,lossCauses,shipLabel,tally} from './stats.js';
import {emblem,insignia} from './insignia.js';

const left=26,right=22,top=24,below=36;

// The Battle stats tab: how many are left through the whole battle, and the
// same numbers per class. A chosen moment goes back through `jump`.
export function report(panel,format,{pick,step,follow,link}){
  const chart=panel.querySelector('.chart'),keys=panel.querySelector('.keys'),at=panel.querySelector('.at');
  const table=panel.querySelector('#classes'),metrics=[...panel.querySelectorAll('[data-metric]')];
  let data,metric='ships',t=0,hover=null,plot,places=[],active=[],drawn='';
  const x=time=>left+4+(plot.w-8)*time/data.end;
  const y=n=>top+plot.h*(1-n/plot.max);
  const seconds=time=>clamp(Math.round(time*10)/10,0,Math.floor((data.end-2.2)*10)/10);
  // Curves are drawn from the times of their losses, so read the same points.
  const value=(fleet,time)=>fleet[metric].findLast(p=>p[0]<=time)[1];

  function draw(){
    const w=chart.clientWidth,h=chart.clientHeight;
    if(!data||!w||!h)return;
    plot={w:w-left-right,h:h-top-below,max:Math.max(...data.fleets.map(f=>f[metric][0][1]))};
    const unit=plot.max>24?10:5,parts=[];
    const text=(px,py,s,anchor)=>`<text x="${px}" y="${py}" text-anchor="${anchor}">${s}</text>`;
    for(let n=0;n<=plot.max;n+=unit)
      parts.push(`<path class="grid" d="M${left} ${y(n)}H${w-right}"/>`,text(left-7,y(n)+4,n,'end'));
    for(let s=0;s<data.end;s+=plot.w<240?60:30)parts.push(text(x(s),h-4,format(s).slice(0,-2),s?'middle':'start'));
    const shown=data.events.filter(e=>e.kind!=='hit');
    // Neighbouring glyphs are moved apart. Their stems keep the true time.
    places=placeMarkers(shown,data.end,plot.w).map((p,i)=>({event:shown[i],x:left+p.x,at:left+p.at}));
    for(const {event,x:px,at:pa} of places){
      const loss=event.kind==='loss',base=top+plot.h;
      parts.push(`<g class="${event.kind}"><path class="stem" d="${loss?`M${px} ${base+8}L${pa} ${base}V${top}`:`M${px} ${top-7}L${pa} ${top}V${base}`}"/>`+
        (loss?`<path class="glyph" d="M${px-5} ${base+6}h10l-5 9Z"/>`:`<circle class="glyph" cx="${px}" cy="${top-12}" r="4.5"/>`)+'</g>');
    }
    const ends=data.fleets.map(f=>y(f[metric].at(-1)[1]));
    // Keep the emblems at the ends of the curves apart in an even battle.
    if(Math.abs(ends[0]-ends[1])<16){
      const above=ends[0]<=ends[1]?0:1,mid=clamp((ends[0]+ends[1])/2,top+8,top+plot.h-8);
      ends[above]=mid-8;ends[1-above]=mid+8;
    }
    for(const [i,fleet] of data.fleets.entries()){
      let d='';
      for(const [time,n] of fleet[metric])d+=d?`H${x(time).toFixed(1)}V${y(n).toFixed(1)}`:`M${x(time)} ${y(n)}`;
      parts.push(`<g style="--f:${fleet.f.light}"><path class="curve" d="${d}"/>`+
        emblem(fleet.f,` x="${w-right+4}" y="${ends[i]-7}" width="14" height="14"`)+'</g>');
    }
    const cursor=name=>`<g class="${name}"><path d="M0 ${top}V${top+plot.h}"/>`+
      data.fleets.map(f=>`<circle r="4" style="--f:${f.f.light}"/>`).join('')+'</g>';
    chart.innerHTML=`<svg aria-hidden="true" width="${w}" height="${h}">${parts.join('')}${cursor('now')}${cursor('aim')}</svg>`;
    drawn='';show();
  }
  function place(name,time){
    const g=chart.querySelector(name);
    g.toggleAttribute('hidden',time===null);
    if(time===null)return;
    g.setAttribute('transform',`translate(${x(time)} 0)`);
    for(const [i,dot] of g.querySelectorAll('circle').entries())dot.setAttribute('cy',y(value(data.fleets[i],time)));
  }
  function show(){
    if(!plot)return;
    const time=hover?.time??t,state=[time,t,hover?.event?.label].join();
    if(state===drawn)return;
    drawn=state;
    place('.now',t);place('.aim',hover?time:null);
    const counts=data.fleets.map(f=>value(f,time));
    for(const [i,b] of [...keys.querySelectorAll('b')].entries())write(b,String(counts[i]));
    write(at,hover?format(time)+(hover.event?' · '+hover.event.label:''):'Now');
    chart.setAttribute('aria-valuenow',t.toFixed(1));
    chart.setAttribute('aria-valuetext',format(t)+' · '+
      data.fleets.map(f=>f.f.name+' '+value(f,t)+' '+metric).join(' · '));
  }
  function write(el,text){if(el.textContent!==text)el.textContent=text;}

  function fill(){
    keys.innerHTML=data.fleets.map(({f})=>`<span style="--f:${f.light}">${insignia(f)}<b></b></span>`).join('');
    const [head,body]=table.children,[classes,totals]=[body,table.children[2]];
    head.innerHTML='<tr><td rowspan="2"></td>'+data.fleets.map(({f})=>
      `<th scope="colgroup" colspan="2" style="--f:${f.light}">${insignia(f)}</th>`).join('')+
      '</tr><tr>'+'<th scope="col">Active</th><th scope="col">Lost by end</th>'.repeat(2)+'</tr>';
    classes.innerHTML=data.fleets[0].classes.map((row,i)=>`<tr><th scope="row">${row.name}</th>`+
      data.fleets.map(f=>`<td class="active"></td><td>${f.classes[i].lost}</td>`).join('')+'</tr>').join('');
    totals.innerHTML=[['Systems lost','systems'],['Black holes nearby','wells'],['Result','won']].map(([name,key])=>
      `<tr><th scope="row">${name}</th>`+data.fleets.map(f=>
        `<td colspan="2">${key==='won'?(f.won?'Victorious':'Defeated'):f[key]}</td>`).join('')+'</tr>').join('');
    weapons.tHead.innerHTML=head.innerHTML.replaceAll('Active','Ships').replaceAll('Lost by end','Systems');
    // The rows of the whole battle, so that none appear during playback.
    weapons.tBodies[0].innerHTML=lossCauses(records,data.fleets.map(f=>f.f)).filter(c=>c.fleets.some(f=>f.ships||f.systems))
      .map(c=>`<tr data-cause="${c.key}"><th scope="row">${c.name}</th>${'<td></td>'.repeat(4)}</tr>`).join('');
    const cells=[...classes.querySelectorAll('.active')];
    active=cells.map((cell,i)=>({cell,row:data.fleets[i%2].classes[i>>1]}));
  }
  function count(){
    for(const {cell,row} of active)write(cell,activeAt(row,t)+' / '+row.total);
  }
  // Top ships and what took the losses, up to now or in the whole battle.
  const board=panel.querySelector('.honours'),podium=board.querySelector('ol'),weapons=board.querySelector('table');
  const scopes=[...board.querySelectorAll('[data-scope]')],copy=board.querySelector('#copySummary');
  const receipt=board.querySelector('.copied'),plain=board.querySelector('textarea');
  let w,marks,records=[],scope='end',ranked='',rows=[],timer;
  const until=time=>{let n=records.findIndex(r=>r.time>time);return n<0?records.length:n;};
  const feat=r=>r.kind==='system'?zones[r.event.system].replace(' generator','s'):shipLabel(r.target);
  function podiumRow(ship){
    const li=document.createElement('li'),who=document.createElement('button'),jump=document.createElement('button');
    li.style.setProperty('--f',ship.f.light);
    who.className='who';jump.className='deed';
    who.onclick=()=>follow(ship);
    li.append(who,jump);
    return {ship,li,who,jump};
  }
  function fillRow({ship,li,who,jump},{best,...score},limit){
    const name=ship.f.name+' '+shipLabel(ship),lost=ship.die<=limit;
    const state=lost?'Lost '+format(ship.die):scope==='end'?'Survived':'Active';
    // The timeline's own jump when it marks this moment, else watch the target.
    const mark=marks.find(m=>best.kind==='loss'?m.loss===best.target:best.kind==='system'&&m.hit===best.event);
    const at=mark?.time??best.time-1;
    const deed={loss:'Sank ',system:'Knocked out ',hit:'Hit '}[best.kind]+
      (best.kind==='system'?feat(best)+' on '+shipLabel(best.target):feat(best));
    li.classList.toggle('lost',lost);
    who.innerHTML=emblem(ship.f)+'<span>'+name+'</span><small>'+tally(score)+'<span class="status">'+state+'</span></small>';
    who.dataset.label=[name,tally(score),state].join(' · ');
    jump.innerHTML='<time>'+format(at)+'</time><small>'+{loss:'Sank ',system:'',hit:'Hit '}[best.kind]+feat(best)+(best.kind==='system'?' out':'')+'</small>';
    jump.title=deed;jump.setAttribute('aria-label',format(at)+' · '+deed);
    jump.onclick=()=>pick(at,mark,best.target);
  }
  // A new hit can reorder the list between press and release. Hold it still
  // until the click, which comes a little after the finger has left.
  let pressed=false,release;
  podium.addEventListener('pointerdown',()=>{clearTimeout(release);pressed=true;});
  for(const type of ['pointerup','pointercancel'])window.addEventListener(type,()=>{
    if(!pressed)return;
    clearTimeout(release);
    release=setTimeout(()=>{pressed=false;if(data)rank();},400);
  });
  function rank(){
    if(pressed)return;
    const limit=scope==='end'?data.end:t,n=until(limit),key=scope+n;
    if(key!==ranked){
      ranked=key;
      arrange(records.slice(0,n),limit);
    }
    for(const {ship,who} of rows){
      const label=(ship.die<=t?'Replay ':'Follow ')+who.dataset.label;
      if(who.getAttribute('aria-label')!==label)who.setAttribute('aria-label',label);
    }
  }
  function arrange(seen,limit){
    const top=honours(seen).slice(0,5),before=rows,active=document.activeElement;
    rows=top.map(({ship,...row})=>{
      const line=before.find(r=>r.ship===ship)??podiumRow(ship);
      fillRow(line,row,limit);
      return line;
    });
    if(rows.length!==before.length||rows.some((r,i)=>r!==before[i])){
      // Moving a button drops its focus. Stay on the ship, or on its place.
      const at=before.findIndex(r=>r.li.contains(active)),jump=active===before[at]?.jump;
      podium.replaceChildren(...rows.map(r=>r.li));
      if(at>=0){
        const line=rows.includes(before[at])?before[at]:rows[Math.min(at,rows.length-1)];
        (jump?line?.jump:line?.who)?.focus();
      }
    }
    board.querySelector('.none').hidden=!!top.length;
    const cells=lossCauses(seen,data.fleets.map(f=>f.f));
    for(const tr of weapons.tBodies[0].rows)
      cells.find(c=>c.key===tr.dataset.cause).fleets.flatMap(f=>[f.ships,f.systems]).forEach((v,i)=>write(tr.cells[i+1],String(v)));
  }
  function setScope(name){
    scope=name;pressed=false;
    for(const b of scopes)b.setAttribute('aria-pressed',String(b.dataset.scope===name));
    rank();
  }
  for(const b of scopes)b.onclick=()=>setScope(b.dataset.scope);
  function told(text){
    clearTimeout(timer);
    write(copy.firstElementChild,text?'Copied':'Copy summary');write(receipt,text);
  }
  copy.onclick=async()=>{
    const text=battleSummary(w,records,link());
    try{
      await navigator.clipboard.writeText(text);
      plain.hidden=true;told('Battle summary copied');timer=setTimeout(()=>told(''),2000);
    }catch{plain.value=text;plain.hidden=false;plain.focus();plain.select();}
  };

  function choose(name){
    metric=name;
    for(const b of metrics)b.setAttribute('aria-pressed',String(b.dataset.metric===name));
    draw();
  }
  for(const b of metrics)b.onclick=()=>choose(b.dataset.metric);

  function aim(e){
    const box=chart.getBoundingClientRect(),px=e.clientX-box.left,py=e.clientY-box.top;
    // The glyphs outside the plot stand for an event, as on the timeline.
    const kind=py<top?'well':py>top+plot.h?'loss':null;
    const near=places.filter(p=>p.event.kind===kind&&Math.abs(p.x-px)<=12)
      .sort((a,b)=>Math.abs(a.x-px)-Math.abs(b.x-px))[0];
    hover=near?{time:near.event.time,event:near.event}:
      {time:seconds(data.end*clamp((px-left-4)/(plot.w-8),0,1))};
    show();
  }
  function forget(){hover=null;show();}
  let held=null;
  // A mouse drag would otherwise select the numbers on the axes.
  chart.onmousedown=e=>e.preventDefault();
  chart.onpointerdown=e=>{
    if(!plot||held!==null||e.button)return;
    held=e.pointerId;chart.setPointerCapture(held);aim(e);
  };
  chart.onpointermove=e=>{if(plot&&(held===e.pointerId||held===null&&e.pointerType==='mouse'))aim(e);};
  chart.onpointerup=e=>{
    if(held!==e.pointerId)return;
    aim(e);
    const {time,event}=hover;
    held=null;forget();
    pick(time,event?.mark);
  };
  // The page takes over the pointer when a finger scrolls the panel.
  chart.onpointercancel=()=>{held=null;forget();};
  chart.onpointerleave=()=>{if(held===null)forget();};
  // The dialog closes on pointerup. Without this, the tap's late click
  // lands on whatever control lies behind it.
  chart.addEventListener('touchend',e=>{if(e.cancelable)e.preventDefault();},{passive:false});
  chart.onkeydown=e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    const by={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1,PageDown:-10,PageUp:10}[e.key];
    const to=by?t+by*(e.shiftKey&&Math.abs(by)===1?10:1):e.key==='Home'?0:e.key==='End'?data.end:null;
    if(e.key==='Enter')pick(t);
    else if(to===null)return;
    else step(seconds(to));
    e.preventDefault();
  };
  new ResizeObserver(draw).observe(chart);
  return {
    open(world,time,list){
      w=world;marks=list;records=battleRecords(w);
      data=battleStats(w,marks);t=time;hover=null;held=null;
      chart.setAttribute('aria-valuemax',data.end);
      fill();count();choose('ships');
      clearTimeout(release);pressed=false;ranked='';plain.hidden=true;told('');setScope('end');
    },
    update(time){
      if(!data)return;
      t=time;count();show();rank();
    },
    clear(){data=plot=null;hover=null;held=null;active=[];chart.replaceChildren();
      w=marks=null;records=[];rows=[];podium.replaceChildren();}
  };
}
