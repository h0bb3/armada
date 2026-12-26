import {classes} from './world.js';
import {zones} from './timeline.js';

const emblems=[
  'M10 1 20 16 10 11 0 16Z M6 16 10 14 14 16 10 19Z',
  'M1 1 10 6 19 1 16 11 10 18 4 11 3 7 10 12 16 7 10 9Z',
  'M10 0 13 9 10 20 7 9Z M4 4 6 10 4 16 2 10Z M16 4 18 10 16 16 14 10Z'
];
export function insignia(f){
  return '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="'+emblems[f.family]+'"/></svg>'+f.name;
}

// Ships have no personal names. Keep the same number within the class
// throughout a battle, including ships that have already been lost.
export function shipLabel(u){
  if(u.rank===4)return 'Flagship';
  const n=u.f.ships.filter(s=>s.rank===u.rank).indexOf(u)+1;
  return classes[u.rank]+' '+String(n).padStart(2,'0');
}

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

export function roster(dialog,follow,format){
  const clock=dialog.querySelector('time'),switcher=dialog.querySelector('.fleetSwitch'),panels=dialog.querySelector('.fleets');
  let fleets=[];
  function choose(side){
    for(const {f,tab,panel} of fleets){
      tab.setAttribute('aria-pressed',String(f.side===side));
      panel.classList.toggle('chosen',f.side===side);
    }
  }
  function fleet(f){
    const tab=document.createElement('button'),panel=document.createElement('section');
    tab.style.setProperty('--f',f.light);
    panel.style.setProperty('--f',f.light);
    panel.id='fleet'+f.side;
    panel.setAttribute('aria-label',f.name);
    tab.setAttribute('aria-controls',panel.id);
    tab.innerHTML=insignia(f);
    tab.onclick=()=>choose(f.side);
    panel.innerHTML='<h3>'+insignia(f)+'</h3><div class="summary"><span></span><span></span></div><ol></ol>';
    switcher.append(tab);panels.append(panel);
    const list=panel.querySelector('ol'),[ships,squads]=panel.querySelectorAll('.summary span');
    const rows=[...f.ships].sort((a,b)=>b.rank-a.rank).map(u=>{
      const li=document.createElement('li'),button=document.createElement('button');
      const name=shipLabel(u);
      button.innerHTML='<svg aria-hidden="true" viewBox="0 0 30 14"><path d="'+hulls[u.rank]+'"/></svg>'+
        '<span>'+name+'</span><span class="status"></span><small></small>';
      const detail=button.lastElementChild,status=button.querySelector('.status');
      button.onclick=()=>follow(u);
      li.append(button);list.append(li);
      return {u,button,name,detail,status,systems:Object.values(u.systems??{})};
    });
    return {f,tab,panel,ships,squads,rows};
  }
  // Update in place. A loss can happen while a row has keyboard focus or a
  // finger is scrolling the list, even within the same displayed tenth.
  function update(t,current){
    write(clock,format(t));
    for(const {f,ships,squads,rows} of fleets){
      let active=0,fighters=0,bombers=0;
      for(const row of f.squadrons){
        if(!row.members.some(u=>u.die>t))continue;
        if(row.mission==='strike')bombers++;
        else fighters++;
      }
      for(const {u,button,name,detail,status,systems} of rows){
        const lost=u.die<=t;
        if(!lost)active++;
        const state=lost?'Lost '+format(u.die):'Active';
        const offline=lost?[]:systems.filter(z=>z.down<=t).map(z=>zones[z.key]);
        const note=offline.length?offline.join(', ')+' offline':t<u.arrive?'Go to arrival':t>=u.depart?'Replay departure':'';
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
      write(ships,active+' / '+rows.length+' ships');
      write(squads,fighters+' fighter · '+bombers+' bomber squadrons');
    }
  }
  function open(w,t,current){
    clear();
    fleets=w.fleets.map(fleet);
    choose(current?.f.side??0);
    update(t,current);
    const row=dialog.querySelector('[aria-current]')??fleets[0].rows[0].button;
    row.autofocus=true;
    dialog.showModal();
    row.scrollIntoView({block:'center'});
  }
  function clear(){
    fleets=[];panels.replaceChildren();switcher.replaceChildren();
  }
  dialog.addEventListener('close',()=>{if(!dialog.open)clear();});
  dialog.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    const i=fleets.findIndex(g=>g.panel.contains(e.target)||g.tab===e.target);
    if(i<0)return;
    const {rows,tab}=fleets[i],index=rows.findIndex(r=>r.button===e.target);
    const other=fleets[1-i];
    let row;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      choose(1-i);
      if(e.target===tab)other.tab.focus();
      else row=other.rows[Math.min(index,other.rows.length-1)];
    }else if(e.key==='ArrowDown')row=rows[index+1];
    else if(e.key==='ArrowUp')row=rows[index-1];
    else if(e.key==='Home')row=rows[0];
    else if(e.key==='End')row=rows.at(-1);
    else return;
    e.preventDefault();
    row?.button.focus();
  });
  return {open,update};
}
