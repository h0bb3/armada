import {classes} from './world.js';
import {zones} from './timeline.js';
import {insignia} from './insignia.js';
import {report} from './report.js';
import {shipLabel} from './stats.js';
import {shieldState} from './shields.js';
import {integrity} from './tactics.js';

export {shipLabel};

export const fleetShips=f=>[...f.ships].sort((a,b)=>b.rank-a.rank);

export function neighborShip(u,step){
  const list=fleetShips(u.f),i=list.indexOf(u);
  if(i<0||list.length<2)return u;
  return list[(i+step+list.length)%list.length];
}

// The same readings as the systems on the follow card. Damage stays until
// the ship is lost.
export const wounds=(u,t)=>u.die<=t?[]:Object.values(u.systems??{})
  .map(z=>({key:z.key,hp:integrity(z,t)})).filter(z=>z.hp<100);

export const filters={
  all:()=>true,
  active:(u,t)=>u.die>t,
  damaged:(u,t)=>wounds(u,t).length>0,
  lost:(u,t)=>u.die<=t
};
const nothing={active:'No active ships',damaged:'No damaged ships',lost:'No lost ships yet'};

const hulls=[
  '',
  'M6 4h7l8 3-8 3H6l2-3Z',
  'M4 3h7l3 2h5l5 2-5 2h-5l-3 2H4l2-4Z',
  'M2 3h4l3-2h6l3 3 7 1 2 2-2 2-7 1-3 3H9l-3-2H2l2-4Z',
  'M1 2h9l3-2h5l7 4H11v1h16l2 2-2 2H11v1h14l-7 4h-5l-3-2H1l2-5Z'
];

function write(el,text){
  if(el.textContent!==text)el.textContent=text;
}

function shipHistory(el,{timeline,jump,format}){
  const toggle=el.querySelector('#followHistory'),list=el.querySelector('#shipHistory');
  let entries=[],rows=[],past=-1,current,anchor,width;
  function expand(open){
    toggle.setAttribute('aria-expanded',String(open));
    list.hidden=!open;
  }
  function select(ship){
    expand(false);
    entries=ship?timeline(ship):[];
    const text='History ('+entries.length+')';
    write(toggle.querySelector('span'),text);
    toggle.setAttribute('aria-label',text);
    toggle.title=text;
    toggle.disabled=!entries.length;
    past=-1;current=anchor=null;
    rows=entries.map(entry=>{
      const {kind,at,time,label,detail}=entry;
      const li=document.createElement('li'),button=document.createElement('button');
      const when=document.createElement('time'),what=document.createElement('span');
      li.dataset.kind=kind;
      when.textContent=format(at);
      what.textContent=label;
      if(detail){
        const by=document.createElement('small');
        by.textContent=detail;
        what.append(' ',by);
      }
      button.title='Jump to '+format(time);
      button.append(when,what);
      button.onclick=()=>jump(ship,entry);
      li.append(button);
      return li;
    });
    list.replaceChildren(...rows);
  }
  // Radar can halve the card's width and wrap every row. Remember what
  // was visible, including when the viewer scrolled away from the clock.
  function remember(){
    if(!width||list.clientWidth!==width)return;
    const top=list.scrollTop,bottom=top+list.clientHeight;
    const visible=row=>row&&row.offsetTop<bottom&&row.offsetTop+row.offsetHeight>top;
    anchor=[list.querySelector(':focus-visible')?.parentElement,current].find(visible)??
      rows.find(row=>row.offsetTop+row.offsetHeight>(top+bottom)/2);
  }
  function reveal(row){
    width=list.clientWidth;
    row?.scrollIntoView({block:list.clientHeight<100?'start':'center'});
    remember();
  }
  list.onscroll=remember;
  new ResizeObserver(()=>{
    if(list.clientWidth&&list.clientWidth!==width)reveal(anchor);
  }).observe(list);
  toggle.onclick=()=>{
    expand(list.hidden);
    if(!list.hidden)reveal(current??rows[0]);
  };
  list.onkeydown=e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
    e.preventDefault();e.stopPropagation();
    const i=rows.indexOf(e.target.closest('li'));
    const next=e.key==='Home'?0:e.key==='End'?rows.length-1:i+(e.key==='ArrowDown'?1:-1);
    rows[next]?.firstElementChild.focus();
  };
  function update(t,entry){
    const n=entries.findLastIndex(e=>e.at<=t)+1;
    // Mark the chosen event during the lead-in, keeping its circle open
    // until the exact instant the corresponding hit or loss happens.
    const chosen=entry&&t>=entry.time&&t<entry.at;
    const next=rows[chosen?entries.indexOf(entry):n-1];
    if(n===past&&next===current)return;
    for(const [i,row] of rows.entries()){
      if(past>=0&&(i<past)===(i<n))continue;
      row.classList.toggle('past',i<n);
      row.firstElementChild.setAttribute('aria-description',i<n?'Past':'Upcoming');
    }
    current?.firstElementChild.removeAttribute('aria-current');
    current=next;past=n;
    current?.firstElementChild.setAttribute('aria-current',chosen?'true':'time');
    if(!list.hidden)remember();
  }
  return {select,update};
}

export function followCard(el,{step,director,format,timeline,jump}){
  const history=shipHistory(el,{timeline,jump,format});
  const fleet=el.querySelector('.followFleet'),status=el.querySelector('.followStatus');
  const hull=el.querySelector('.followHull path'),name=el.querySelector('.followName');
  const kind=el.querySelector('.followClass'),bar=el.querySelector('.shieldBar');
  const fill=bar.firstElementChild,shieldVal=el.querySelector('.shieldVal');
  const sysWrap=el.querySelector('.followSystems');
  const sysItems=[...sysWrap.children].map(li=>({
    li,key:li.dataset.sys,val:li.querySelector('b'),label:li.querySelector('span').textContent
  }));
  const prev=el.querySelector('#followPrev'),next=el.querySelector('#followNext'),back=el.querySelector('#followDirector');
  let current=null,lastShield='',lastPct=-1;
  prev.onclick=()=>{if(current)step(neighborShip(current,-1));};
  next.onclick=()=>{if(current)step(neighborShip(current,1));};
  back.onclick=e=>director(!e.detail);
  function update(u,t,visible,entry){
    const show=!!(visible&&u);
    if(el.hidden!==!show)el.hidden=!show;
    // H temporarily hides the card. Preserve the list and its focused row.
    if(!show){
      if(!u&&current){current=null;history.select(null);}
      return;
    }
    if(u!==current){
      current=u;lastShield='';lastPct=-1;
      const list=fleetShips(u.f),index=list.indexOf(u)+1;
      el.style.setProperty('--f',u.f.light);
      fleet.innerHTML=insignia(u.f);
      hull.setAttribute('d',hulls[u.rank]);
      write(name,shipLabel(u));
      write(kind,(u.rank===4?classes[u.rank]+' · ':'')+index+'/'+list.length);
      sysWrap.hidden=!u.systems;
      prev.disabled=next.disabled=list.length<2;
      history.select(u);
    }
    history.update(t,entry);
    const lost=u.die<=t;
    write(status,lost?'Lost '+format(u.die):'Active');
    el.classList.toggle('lost',lost);
    const sh=shieldState(u,t);
    if(sh.state!==lastShield||sh.percent!==lastPct){
      lastShield=sh.state;lastPct=sh.percent;
      const text=sh.state==='active'?sh.percent+'%':
        sh.state==='rebooting'?'Reboot '+sh.percent+'%':
        sh.state==='offline'?'Offline':
        sh.state==='lost'?'—':'Down';
      const aria=sh.state==='active'?sh.percent+'%':
        sh.state==='rebooting'?'Rebooting '+sh.percent+'%':
        sh.state==='offline'?'Offline':
        sh.state==='lost'?'Lost':'Down';
      write(shieldVal,text);
      bar.dataset.state=sh.state;
      shieldVal.dataset.state=sh.state;
      fill.style.width=sh.percent+'%';
      bar.setAttribute('aria-valuenow',String(sh.percent));
      bar.setAttribute('aria-valuetext',aria);
    }
    if(u.systems){
      for(const {li,key,val,label} of sysItems){
        const hp=lost?0:integrity(u.systems[key],t);
        const st=lost?'lost':hp===0?'down':hp<100?'damaged':'ok';
        const txt=st==='damaged'?hp+'%':st==='down'?'Off':'';
        if(li.dataset.state!==st||val.textContent!==txt){
          li.dataset.state=st;
          write(val,txt);
          li.setAttribute('aria-label',label+' '+(st==='ok'?'online':st==='damaged'?hp+'%':st==='down'?'offline':'lost'));
        }
      }
    }
  }
  return {update};
}

export function roster(dialog,follow,format,moves){
  const tabs=[...dialog.querySelectorAll('[role=tab]')],stats=report(dialog.querySelector('#stats'),format,{...moves,follow});
  const clock=dialog.querySelector('time'),switcher=dialog.querySelector('.fleetSwitch'),panels=dialog.querySelector('.fleets');
  const choices=[...dialog.querySelectorAll('[data-filter]')].map(button=>({
    button,key:button.dataset.filter,count:button.querySelector('b')
  }));
  // Narrow screens show one fleet at a time. Count the ships in view.
  const single=matchMedia('(max-width:759px)');
  let fleets=[],filter='all',pressed=false,held=false,stale=false,release,latest;
  // The dialog takes its name from the chosen tab.
  function view(tab){
    dialog.setAttribute('aria-labelledby',tab.id);
    for(const b of tabs){
      b.setAttribute('aria-selected',String(b===tab));
      b.tabIndex=b===tab?0:-1;
      dialog.querySelector('#'+b.getAttribute('aria-controls')).hidden=b!==tab;
    }
  }
  for(const [i,b] of tabs.entries()){
    b.onclick=()=>view(b);
    b.onkeydown=e=>{
      if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
      e.preventDefault();
      view(tabs[1-i]);tabs[1-i].focus();
    };
  }
  function choose(side){
    for(const {f,tab,panel} of fleets){
      tab.setAttribute('aria-pressed',String(f.side===side));
      panel.classList.toggle('chosen',f.side===side);
    }
    count();
  }
  const chosen=()=>fleets.find(g=>g.panel.classList.contains('chosen'));
  const shown=g=>g.rows.filter(r=>!r.li.hidden);
  const filterButton=()=>choices.find(c=>c.key===filter).button;
  function count(){
    const seen=single.matches?[chosen()]:fleets;
    for(const {key,count} of choices)write(count,String(seen.reduce((n,g)=>n+(g?.totals[key]??0),0)));
  }
  // Rows keep their place and number. Only their visibility changes.
  function sift(){
    for(const g of fleets){
      const {rows,none}=g,at=rows.findIndex(r=>r.button===document.activeElement);
      for(const {li,fits} of rows)if(li.hidden===fits[filter])li.hidden=!fits[filter];
      const empty=!rows.some(r=>r.fits[filter]);
      if(none.hidden===empty)none.hidden=!empty;
      if(empty)write(none,nothing[filter]);
      // A hidden row drops its focus. Go to the next ship, or the last one.
      if(at>=0&&rows[at].li.hidden)
        (rows.slice(at).find(r=>!r.li.hidden)??shown(g).at(-1)??{button:filterButton()}).button.focus();
    }
  }
  function setFilter(key){
    filter=key;clearTimeout(release);pressed=false;
    for(const c of choices)c.button.setAttribute('aria-pressed',String(c.key===key));
    sift();
    for(const {list} of fleets)list.scrollTop=0;
  }
  for(const {button,key} of choices)button.onclick=()=>setFilter(key);
  // The whole list stands still between press and release. A row that goes, or
  // a note that wraps, would slide another ship under the finger.
  panels.addEventListener('pointerdown',()=>{clearTimeout(release);pressed=held=true;stale=false;});
  // A finger still down when the dialog closes is not a tap in the next one.
  panels.addEventListener('click',e=>{if(stale&&e.detail)e.stopPropagation();},true);
  for(const type of ['pointerup','pointercancel'])window.addEventListener(type,()=>{
    held=false;
    if(stale)setTimeout(()=>{stale=false;},400);
    if(!pressed)return;
    clearTimeout(release);
    // The click comes after pointerup, on a touch screen up to 300 ms later.
    release=setTimeout(()=>{pressed=false;refresh();},400);
  });
  // The fleet in focus is the one to keep when the screen turns narrow. The
  // tabs go when it turns wide, and Chrome has dropped their focus by then.
  let tabbed=false;
  dialog.addEventListener('focusin',e=>{tabbed=switcher.contains(e.target)&&e.target.matches(':focus-visible');});
  panels.addEventListener('focusin',e=>choose(fleets.find(g=>g.panel.contains(e.target)).f.side));
  single.addEventListener('change',()=>{
    if(!fleets.length)return;
    count();
    if(!single.matches&&tabbed)(shown(chosen())[0]?.button??filterButton()).focus();
    else if(panels.contains(document.activeElement))document.activeElement.scrollIntoView({block:'nearest'});
  });
  function fleet(f){
    const tab=document.createElement('button'),panel=document.createElement('section');
    tab.style.setProperty('--f',f.light);
    panel.style.setProperty('--f',f.light);
    panel.id='fleet'+f.side;
    panel.setAttribute('aria-label',f.name);
    tab.setAttribute('aria-controls',panel.id);
    tab.innerHTML=insignia(f);
    tab.onclick=()=>choose(f.side);
    panel.innerHTML='<h3>'+insignia(f)+'</h3><div class="summary"><span></span><span></span></div><p class="none" hidden></p><ol></ol>';
    switcher.append(tab);panels.append(panel);
    const list=panel.querySelector('ol'),none=panel.querySelector('.none'),[ships,squads]=panel.querySelectorAll('.summary span');
    const rows=fleetShips(f).map(u=>{
      const li=document.createElement('li'),button=document.createElement('button');
      const name=shipLabel(u);
      button.innerHTML='<svg aria-hidden="true" viewBox="0 0 30 14"><path d="'+hulls[u.rank]+'"/></svg>'+
        '<span>'+name+'</span><span class="status"></span><small></small>';
      const detail=button.lastElementChild,status=button.querySelector('.status');
      button.onclick=()=>follow(u);
      li.append(button);list.append(li);
      return {u,li,button,name,detail,status,fits:{}};
    });
    return {f,tab,panel,list,none,ships,squads,rows,totals:{}};
  }
  // Update in place. A loss can happen while a row has keyboard focus or a
  // finger is scrolling the list, even within the same displayed tenth.
  function update(t,current){
    write(clock,format(t));
    stats.update(t);
    latest=[t,current];
    if(!pressed)refresh();
  }
  function refresh(){
    const [t,current]=latest;
    for(const {f,ships,squads,rows,totals} of fleets){
      let fighters=0,bombers=0;
      for(const {key} of choices)totals[key]=0;
      for(const row of f.squadrons){
        if(!row.members.some(u=>u.die>t))continue;
        if(row.mission==='strike')bombers++;
        else fighters++;
      }
      for(const {u,button,name,detail,status,fits} of rows){
        const lost=u.die<=t;
        for(const {key} of choices){
          fits[key]=filters[key](u,t);
          if(fits[key])totals[key]++;
        }
        const state=lost?'Lost '+format(u.die):'Active';
        const hurt=wounds(u,t),offline=hurt.filter(z=>!z.hp).map(z=>zones[z.key]);
        const note=[offline.length&&offline.join(', ')+' offline',
          ...hurt.filter(z=>z.hp).map(z=>zones[z.key]+' '+z.hp+'%'),
          t<u.arrive?'Go to arrival':t>=u.depart&&'Replay departure'].filter(Boolean).join(' · ');
        if(status.textContent!==state||detail.textContent!==note){
          write(status,state);write(detail,note);
          button.classList.toggle('lost',lost);
          button.setAttribute('aria-label',[lost?'Replay':'Follow',f.name,name,state,note].filter(Boolean).join(' · '));
        }
        if((u===current)!==button.hasAttribute('aria-current')){
          if(u===current)button.setAttribute('aria-current','true');
          else button.removeAttribute('aria-current');
        }
      }
      write(ships,totals.active+' / '+rows.length+' ships');
      write(squads,fighters+' fighter · '+bombers+' bomber squadrons');
    }
    count();sift();
  }
  function open(w,t,current,marks){
    clear();view(tabs[0]);stats.open(w,t,marks);
    fleets=w.fleets.map(fleet);
    choose(current?.f.side??0);
    update(t,current);
    // The chosen filter stays for the battle, so any list can be empty.
    const row=(shown(chosen()).find(r=>r.u===current)??shown(chosen())[0])?.button;
    const target=row??filterButton();
    target.autofocus=true;
    dialog.showModal();
    target.autofocus=false;
    row?.scrollIntoView({block:'center'});
  }
  function clear(){
    clearTimeout(release);pressed=false;stale||=held;
    stats.clear();fleets=[];panels.replaceChildren();switcher.replaceChildren();
  }
  dialog.addEventListener('close',()=>{if(!dialog.open)clear();});
  dialog.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    const i=fleets.findIndex(g=>g.panel.contains(e.target)||g.tab===e.target);
    if(i<0)return;
    const {tab}=fleets[i],rows=shown(fleets[i]),index=rows.findIndex(r=>r.button===e.target);
    const other=fleets[1-i];
    let row;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      const across=shown(other);
      if(e.target!==tab)row=across[Math.min(index,across.length-1)];
      // Its list may be empty. Then go to its tab, if there are any.
      if(!row&&single.matches){choose(1-i);other.tab.focus();}
    }else if(e.key==='ArrowDown')row=rows[index+1];
    else if(e.key==='ArrowUp')row=rows[index-1];
    else if(e.key==='Home')row=rows[0];
    else if(e.key==='End')row=rows.at(-1);
    else return;
    e.preventDefault();
    // From the tab of the fleet that is not on show, too.
    if(row)choose(row.u.f.side);
    row?.button.focus();
  });
  return {open,update,reset:()=>setFilter('all')};
}
