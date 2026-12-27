import {classes} from './world.js';
import {battleMarkers,zones} from './timeline.js';
import {emblem} from './insignia.js';
import {shipLabel} from './roster.js';

export const logFilters=['all','loss','well','hit'];

export function matchesFilter(entry,filter='all'){
  if(filter==='all')return true;
  if(filter==='loss')return entry.kind==='loss'||entry.isLoss;
  return entry.kind===filter;
}

// Build a deterministic, time-ordered combat log from the battle's markers.
// Keep both the jump time (time, matching timeline markers) and the actual
// event instant (at: impact, loss or well opening) so entries never spoil
// events before they happen during playback or scrubbing.
export function logEntries(w,marks=battleMarkers(w)){
  return marks.map((mark,id)=>{
    const ship=mark.ship??mark.loss??mark.hit?.target??null;
    const fleet=ship?.f??null;
    const shipName=ship?shipLabel(ship):'';
    const isLoss=!!mark.loss;
    const lossClass=ship?(ship.rank===4?'Flagship':classes[ship.rank]):'Ship';
    const summary=mark.kind==='hit'?zones[mark.hit.system]+' hit':
      mark.kind==='well'?(isLoss?'Core collapse · '+lossClass+' lost':'Gravity torpedo'):
      lossClass+' lost';
    const at=mark.at??mark.time+1;
    return {id,kind:mark.kind,isLoss,time:mark.time,at,ship,fleet,shipName,summary,mark};
  });
}

// Return every event that has unfolded by battle time t under the chosen filter.
// A jumped-to selected event stays visible immediately at its jump time (at - 1).
export function visibleEntries(entries,t,filter='all',selected=null){
  const shown=[];
  for(const entry of entries){
    if((entry.at<=t+1e-4||entry.mark===selected)&&matchesFilter(entry,filter))shown.push(entry);
  }
  return shown;
}

const emptyText={
  all:'Awaiting major events…',
  loss:'No capital losses yet',
  well:'No black holes yet',
  hit:'No system hits yet'
};

const targetIcon='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3v3m0 12v3M3 12h3m12 0h3 M12 8a4 4 0 1 1 0 8 4 4 0 1 1 0-8z"/></svg>';

function write(el,text){
  if(el.textContent!==text)el.textContent=text;
}

export function combatLog(panel,{jump,follow,format}){
  const feed=panel.querySelector('.logFeed'),list=panel.querySelector('.logList'),empty=panel.querySelector('.logEmpty');
  const countEl=panel.querySelector('.logCount');
  const filterButtons=[...panel.querySelectorAll('.logFilters button')];
  let entries=[],rows=[],filter='all',lastT=0,lastSelected=null,lastFollowed=null;
  let visibleCount=0,latest=null,dirty=true;

  function setFilter(next){
    if(next===filter||!logFilters.includes(next))return;
    filter=next;
    for(const b of filterButtons)b.setAttribute('aria-pressed',String(b.dataset.filter===filter));
    dirty=true;
    sync();
  }

  for(const [i,b] of filterButtons.entries()){
    b.onclick=()=>setFilter(b.dataset.filter);
    b.onkeydown=e=>{
      if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
      e.preventDefault();e.stopPropagation();
      const target=filterButtons[(i+(e.key==='ArrowRight'?1:-1)+filterButtons.length)%filterButtons.length];
      setFilter(target.dataset.filter);
      target.focus();
    };
  }

  list.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    if(!['ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
    const shown=rows.filter(r=>!r.li.hidden);
    if(!shown.length)return;
    const isFollow=e.target.classList.contains('logFollow');
    const idx=shown.findIndex(r=>r.li.contains(e.target));
    if(idx<0)return;
    e.preventDefault();e.stopPropagation();
    const next=e.key==='Home'?0:e.key==='End'?shown.length-1:
      Math.max(0,Math.min(shown.length-1,idx+(e.key==='ArrowDown'?1:-1)));
    const row=shown[next];
    (isFollow&&row.followBtn?row.followBtn:row.jumpBtn).focus();
  });

  function battle(w,marks,t=0){
    entries=logEntries(w,marks);
    lastT=t;lastSelected=null;lastFollowed=null;
    // Display newest events first so the latest development is always at the top.
    rows=[...entries].reverse().map(entry=>{
      const li=document.createElement('li');
      li.dataset.kind=entry.kind;
      if(entry.fleet)li.style.setProperty('--f',entry.fleet.light);
      const when=format(entry.time);
      const who=entry.fleet?entry.fleet.name+' · '+entry.shipName:entry.shipName;
      const jumpBtn=document.createElement('button');
      jumpBtn.type='button';
      jumpBtn.className='logJump';
      jumpBtn.setAttribute('aria-label',when+' · '+who+' · '+entry.summary);
      jumpBtn.innerHTML='<span class="logMark" aria-hidden="true"><i class="logGlyph '+entry.kind+'"></i></span>'+
        '<time class="logTime">'+when+'</time>'+
        '<span class="logBody"><span class="logShip">'+(entry.fleet?emblem(entry.fleet):'')+
        '<b>'+(entry.fleet?entry.fleet.name:'')+'</b>'+(entry.fleet&&entry.shipName?' · ':'')+entry.shipName+
        '</span><span class="logText">'+entry.summary+'</span></span>';
      jumpBtn.onclick=e=>jump(entry.mark,!e.detail&&document.activeElement===jumpBtn);
      li.append(jumpBtn);
      let followBtn=null;
      if(entry.ship){
        followBtn=document.createElement('button');
        followBtn.type='button';
        followBtn.className='logFollow';
        followBtn.innerHTML=targetIcon;
        followBtn.title='Follow '+who;
        followBtn.setAttribute('aria-label','Follow '+who);
        followBtn.setAttribute('aria-pressed','false');
        followBtn.onclick=e=>follow(entry.ship,!e.detail&&document.activeElement===followBtn);
        li.append(followBtn);
      }
      li.hidden=true;
      return {entry,li,jumpBtn,followBtn,who};
    });
    list.replaceChildren(...rows.map(r=>r.li));
    feed.scrollTop=0;
    visibleCount=0;latest=null;dirty=true;
    if(!panel.hidden)sync();
  }

  function sync(){
    const t=lastT;
    let count=0,first=null;
    for(const r of rows){
      const show=(r.entry.at<=t+1e-4||r.entry.mark===lastSelected)&&matchesFilter(r.entry,filter);
      if(r.li.hidden!==!show)r.li.hidden=!show;
      if(show){
        count++;
        if(!first)first=r;
        const current=r.entry.mark===lastSelected;
        if(current!==r.jumpBtn.hasAttribute('aria-current')){
          if(current)r.jumpBtn.setAttribute('aria-current','true');
          else r.jumpBtn.removeAttribute('aria-current');
        }
        if(r.followBtn){
          const activeFollow=r.entry.ship===lastFollowed;
          if(r.followBtn.getAttribute('aria-pressed')!==String(activeFollow))
            r.followBtn.setAttribute('aria-pressed',String(activeFollow));
          const lost=r.entry.ship.die<=t;
          const verb=lost?'Replay ':'Follow ';
          const label=verb+r.who;
          if(r.followBtn.title!==label){
            r.followBtn.title=label;
            r.followBtn.setAttribute('aria-label',label);
          }
        }
      }
      const isLatest=r===first;
      if(r.li.classList.contains('latest')!==isLatest)r.li.classList.toggle('latest',isLatest);
    }
    const prevLatest=latest;
    latest=first?.entry??null;
    visibleCount=count;
    if(empty.hidden!==(count>0))empty.hidden=count>0;
    if(!empty.hidden)write(empty,emptyText[filter]);
    write(countEl,String(count));
    if(latest&&latest!==prevLatest&&feed.scrollTop<16)feed.scrollTop=0;
    dirty=false;
  }

  function show(visible){
    if(panel.hidden===!visible)return;
    panel.hidden=!visible;
    if(visible)sync();
  }

  function update(t,selected,followed){
    const changed=dirty||t!==lastT||selected!==lastSelected||followed!==lastFollowed;
    lastT=t;lastSelected=selected;lastFollowed=followed;
    if(!panel.hidden&&changed)sync();
  }

  return {
    battle,show,update,setFilter,
    get state(){return {open:!panel.hidden,filter,count:visibleCount,total:entries.length,latest};}
  };
}
