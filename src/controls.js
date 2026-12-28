import {clamp,vec,finale,smoothstep} from './world.js';
import {battleLink,linkTenths,shotName} from './links.js';
import {clampLoop,normalizeLoop,quantizeLoop,suggestLoop,DEFAULT_LOOP_SPAN,MIN_LOOP_SPAN} from './loop.js';
import {battleMarkers,placeMarkers,zones} from './timeline.js';
import {insignia} from './insignia.js';
import {roster,shipLabel,followCard} from './roster.js';
import {battleRecords,shipTimeline} from './stats.js';
import {radar} from './radar.js';
import {combatLog} from './log.js';
import {battlePicker} from './battles.js';
import {flight} from './flight.js';
import {voyage} from './voyage.js';
import {integrity} from './tactics.js';
const $=id=>document.getElementById(id);
const paths={
  mute:'M11 4 5 9H2v6h3l6 5z M16 9l6 6m0-6-6 6',
  sound:'M11 4 5 9H2v6h3l6 5z M15 8q4 4 0 8 M18 5q7 7 0 14',
  full:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',
  reduce:'M4 9h5V4m11 5h-5V4M9 20v-5H4m11 5v-5h5',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 0 1 6 0c0 2-3 2.4-3 4.5 M12 17v.1',
  ships:'M12 2 8 11l4-2 4 2z M5 11 1 21l4-2 4 2z M19 11l-4 10 4-2 4 2z',
  radar:'M22 12a10 10 0 1 1-10-10 M18 12a6 6 0 1 1-6-6 M12 12l8-8 M8 16h.1',
  log:'M4 6h.01M9 6h11M4 12h.01M9 12h11M4 18h.01M9 18h11',
  battles:'M3 3l4 1 12 12-3 3L4 7z M14 20l6-6m-2 4 3 3 M14 8l3-4 4-1-1 4-4 3 M8 14l-3 3m5-1-3 3m-3-5 6 6m-4-2-3 3',
  close:'M6 6l12 12M6 18 18 6',
  camera:'M4 6h10q2 0 2 2v8q0 2-2 2H4q-2 0-2-2V8q0-2 2-2z M16 10l6-3v10l-6-3',
  flight:'M12 2 2 21l10-5 10 5Z M12 16V9',
  next:'M5 5v14l11-7z M19 5v14',previous:'M19 5v14L8 12z M5 5v14',
  prevShip:'M15 5l-7 7 7 7',nextShip:'M9 5l7 7-7 7',
  hit:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M12 2v5m0 10v5M2 12h5m10 0h5M12 12h.01',
  link:'M10 13.8a4.8 4.8 0 0 0 6.7 0l3.5-3.5a4.6 4.6 0 0 0-6.5-6.5l-2 2 M14 10.2a4.8 4.8 0 0 0-6.7 0l-3.5 3.5a4.6 4.6 0 0 0 6.5 6.5l2-2',
  photo:'M4 7h3l2-2h6l2 2h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z M12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  loop:'M17 2l4 4-4 4 M3 11v-1a4 4 0 0 1 4-4h14 M7 22l-4-4 4-4 M21 13v1a4 4 0 0 1-4 4H3',
  pause:'M8 5v14M16 5v14',play:'M6 4v16l13-8Z',up:'M5 15l7-7 7 7',down:'M5 9l7 7 7-7'
};
function icon(id,name,label){
  const el=$(id),span=el.querySelector('span');
  el.querySelector('svg')?.remove();
  el.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[name]+'"/></svg>');
  // Narrow screens hide the text of some buttons. Keep their full names.
  if(label&&span)span.textContent=label;
  label??=span?.textContent??el.getAttribute('aria-label');
  el.setAttribute('aria-label',label);el.title=label;
}
const minutes=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const clockText=tenths=>minutes(Math.floor(tenths/10))+'.'+tenths%10;
const loopClock=sec=>{const tenths=Math.round(sec*10);return tenths%10?clockText(tenths):minutes(tenths/10);};
export function controls({eye,scene,canvas,touch,renderer,audio,next,back:goBack,seek,toggle,capture}){
  const guide=$('guide'),nextHit=$('nextHit'),hitHint=$('hitHint'),hits=$('hits'),shareTime=$('shareTime'),savePng=$('savePng'),slider=$('seek'),play=$('pause');
  const loopBar=$('loopBar'),loopBtn=$('loop'),loopRangeEl=loopBtn.querySelector('.loopRange'),loopEdit=$('loopEdit'),loopReadout=loopEdit.querySelector('.loopReadout'),loopABtn=$('loopA'),loopBBtn=$('loopB'),loopClearBtn=$('loopClear');
  const loopTrack=$('loopTrack'),loopSpan=loopTrack.querySelector('.loopSpan'),markA=loopTrack.querySelector('.markA'),markB=loopTrack.querySelector('.markB');
  const ships=$('roster'),formatTime=time=>clockText(linkTenths(time,w.end));
  let records;
  const getRecords=()=>records??=battleRecords(w);
  const list=roster(ships,follow,formatTime,{pick,step,getRecords,link:()=>battleLink(location.href,w.seed)});
  const map=radar($('tactical'),u=>{if(!scrub&&!xr.session)follow(u);});
  const feed=combatLog($('combatLog'),{
    jump:(m,keep)=>jumpTo(m,keep),
    follow:(u,fromKey)=>{
      if(scrub||xr.session)return;
      follow(u,false);
      feed.update(t,selected,free?pilot.ship:null);
      if(fromKey&&(!document.activeElement||document.activeElement===document.body||document.activeElement.closest('[hidden]'))){
        (cardEl.hidden?play:$('followDirector')).focus();
      }
    },
    format:formatTime
  });
  const cardEl=$('followCard');
  const shipCard=followCard(cardEl,{
    step:u=>follow(u,false),
    timeline:u=>shipTimeline(w,u,getRecords()),
    jump:(u,entry)=>{
      if(scrub||xr.session||pilot.ship!==u)return;
      selected={follow:u,entry};
      seekFollow(entry.time);
      $('toast').classList.remove('show');
      syncFollow();
    },
    director:fromKey=>{change(false);if(fromKey)$('director').focus();},
    format:formatTime
  });
  const battles=$('battles'),picker=battlePicker(battles,seed=>{play.focus();next(seed);});
  const dialogs=[guide,ships,battles],inDialog=()=>dialogs.find(d=>d.open);
  let free=false,paused=false,t=0,w,last=performance.now();
  let scrub=false,before=false,timer,showEnd=false;
  let marks=[],selected,startedFrom,returnFocus;
  let radarOn=false,logOn=false;
  let loopA=null,loopB=null;
  const activeLoop=()=>loopA!==null&&loopB!==null?{a:loopA,b:loopB}:null;
  function syncLoop(){
    const hasA=loopA!==null,hasB=loopB!==null,active=hasA&&hasB;
    loopBar.classList.toggle('active',active);
    loopBar.classList.toggle('pending',hasA&&!hasB);
    loopEdit.hidden=!hasA&&!hasB;
    const text=active?loopClock(loopA)+'–'+loopClock(loopB):hasA?'A '+loopClock(loopA)+'…':'';
    const label=active?`Loop ${formatTime(loopA)} to ${formatTime(loopB)} (click or Shift+L to clear)`:
      hasA?`Loop start ${formatTime(loopA)}, set B to finish`:'Loop highlight (Shift+L)';
    loopRangeEl.textContent=text;
    loopReadout.textContent=text;
    loopBtn.setAttribute('aria-pressed',String(active));
    loopBtn.setAttribute('aria-label',label);
    loopBtn.title=label;
    loopABtn.setAttribute('aria-pressed',String(hasA&&!hasB));
    const aLabel='Set loop start A'+(hasA?' ('+formatTime(loopA)+')':'');
    const bLabel='Set loop end B'+(hasB?' ('+formatTime(loopB)+')':'');
    loopABtn.setAttribute('aria-label',aLabel);loopABtn.title=aLabel;
    loopBBtn.setAttribute('aria-label',bLabel);loopBBtn.title=bLabel;
    loopTrack.hidden=!w||(!hasA&&!hasB);
    if(!loopTrack.hidden){
      const aPct=100*loopA/w.end;
      markA.hidden=false;markA.style.left=aPct+'%';
      markA.classList.toggle('flip',aPct<5);
      if(hasB){
        const bPct=100*loopB/w.end;
        markB.hidden=false;markB.style.left=bPct+'%';
        markB.classList.toggle('flip',bPct>95);
        loopSpan.hidden=false;loopSpan.style.left=aPct+'%';loopSpan.style.width=(bPct-aPct)+'%';
      }else{
        markB.hidden=true;loopSpan.hidden=true;
      }
    }
  }
  function clearLoop(announce=false,fromKey=false){
    if(loopA===null&&loopB===null)return false;
    const hadFocus=loopEdit.contains(document.activeElement);
    loopA=loopB=null;
    syncLoop();
    if(fromKey&&hadFocus)loopBtn.focus();
    else if(hadFocus)document.activeElement.blur();
    if(announce)toast('Loop off',1400);
    return true;
  }
  function setLoopRange(range,announce=false){
    const valid=range?clampLoop(range,w.end):null;
    if(!valid){clearLoop(false);return;}
    loopA=valid.a;loopB=valid.b;
    syncLoop();
    if(announce)toast('Loop '+loopClock(loopA)+'–'+loopClock(loopB),1800);
  }
  function markLoopA(announce=true){
    if(!w||xr.session)return;
    wake();
    const q=quantizeLoop(t,w.end);
    if(loopB!==null&&q<=loopB-MIN_LOOP_SPAN+1e-9){
      setLoopRange(normalizeLoop(q,loopB,w.end),announce);
    }else{
      loopA=q;loopB=null;
      syncLoop();
      if(announce)toast('Loop start A · '+formatTime(loopA)+(touch?' · Tap B for end':' · Press B for end'),2200);
    }
  }
  function markLoopB(announce=true){
    if(!w||xr.session)return;
    wake();
    if(loopA!==null){
      const q=quantizeLoop(t,w.end);
      if(loopB===null&&Math.abs(q-loopA)<MIN_LOOP_SPAN-1e-9){
        setLoopRange(normalizeLoop(loopA,Math.min(w.end,loopA+DEFAULT_LOOP_SPAN),w.end),announce);
      }else{
        setLoopRange(normalizeLoop(loopA,t,w.end),announce);
      }
    }else{
      const b=quantizeLoop(t,w.end);
      const range=b>=MIN_LOOP_SPAN?normalizeLoop(Math.max(0,b-DEFAULT_LOOP_SPAN),b,w.end):suggestLoop(t,w.end,DEFAULT_LOOP_SPAN);
      setLoopRange(range,announce);
    }
  }
  function toggleLoop(announce=true,fromKey=false){
    if(!w||xr.session)return;
    wake();
    if(loopA!==null&&loopB!==null)clearLoop(announce,fromKey);
    else if(loopA!==null)markLoopB(announce);
    else setLoopRange(suggestLoop(t,w.end,DEFAULT_LOOP_SPAN),announce);
  }
  loopBtn.onclick=e=>toggleLoop(true,!e.detail);
  loopABtn.onclick=()=>markLoopA(true);
  loopBBtn.onclick=()=>markLoopB(true);
  loopClearBtn.onclick=e=>clearLoop(true,!e.detail);
  function syncFollow(){
    const visible=!xr.session&&last!==-Infinity;
    shipCard.update(pilot.ship,t,free&&visible,selected?.entry);
    map.show(radarOn&&visible);
    feed.show(logOn&&visible);
  }
  const wake=()=>{last=performance.now();document.body.classList.remove('idle');if(w)syncFollow();};
  function hideControls(){
    // Park button focus on the player. A range still needs its native arrow
    // keys after a mouse drag, otherwise they switch to free flight.
    const active=document.activeElement;
    if(active.matches('#hud button,#followCard button,#combatLog button')){
      canvas.focus({preventScroll:true});
      returnFocus=active;
    }
    document.body.classList.add('idle');
  }
  // Opening the guide or switching browser tabs temporarily blurs the
  // player. Only navigating to another control changes the return point.
  document.addEventListener('focusin',e=>{
    if(e.target===canvas||e.target.closest('dialog'))return;
    returnFocus=null;
    if(e.target!==startedFrom)startedFrom=null;
  });
  function toast(msg,ms=2400,following=false){
    $('toast').classList.toggle('following',following);
    clearTimeout(timer);$('toast').textContent=msg;$('toast').classList.add('show');
    timer=setTimeout(()=>$('toast').classList.remove('show'),ms);
  }
  for(const el of document.querySelectorAll('[data-icon]'))icon(el.id,el.dataset.icon);
  for(const [id,label] of [['followPrev','Previous ship'],['followNext','Next ship'],['followDirector','Return to Director']]){
    $(id).setAttribute('aria-label',label);$(id).title=label;
  }
  async function audioToggle(){
    try {
      const on=await audio.toggle(t);
      icon('sound',on?'sound':'mute',on?'Sound on':'Sound off');
      $('sound').setAttribute('aria-pressed',String(on));
    }catch(e){toast('Audio unavailable in this browser');console.warn(e);}
  }
  $('sound').onclick=audioToggle;
  $('sfx').oninput=()=>audio.volume(+$('sfx').value);
  const shortcuts=touch?[
    ['Look','Drag the view'],
    ['Fly','Left stick'],
    ['Boost','Drag past the rim'],
    ['Climb / dive','Right buttons'],
    ['Follow a ship','Double-tap it'],
    ['Closer / further','Pinch'],['Radar (R)','Tap a ship to follow'],['Combat log (L)','Tap an event to jump or follow'],['A–B loop','Loop · Tap A / B to set range']
  ]:[
    ['Look','Drag, either button'],['Fly','W A S D'],
    ['Down / up','Q / E'],['Boost','Shift'],
    ['Closer / further','Wheel'],['Flying speed','Wheel while dragging'],
    ['Follow a ship','F or double-click'],['Director / free flight','C'],
    ['Return to battle','G'],['Pause','Space'],
    ['Sound','M'],['Radar','R · Click a ship to follow'],['Combat log','L · Jump to event or follow'],['A–B loop','A / B · Shift+L to toggle'],['Next battle','N'],['Previous battle','P'],['Hide controls','H'],
    ['Gamepad','Sticks, triggers, A follows, Y switches']
  ];
  for(const [a,b] of shortcuts){
    const row=document.createElement('div');
    for(const [tag,text] of [['dt',a],['dd',b]]){
      const el=document.createElement(tag);el.textContent=text;row.append(el);
    }
    $('shortcuts').append(row);
  }
  function upcomingHit(){
    if(scrub||free||xr.session)return;
    return marks.find(m=>m.hit&&m!==selected&&m.time>t);
  }
  // Every marked hit of the battle, also those already seen. Unlike the
  // button for the next one, a row can be chosen again.
  function listHits(){
    const list=paused&&!scrub&&!free&&!xr.session?marks.filter(m=>m.hit):[];
    hits.hidden=!list.length;
    hits.querySelector('ol').replaceChildren(...list.map(m=>{
      const row=document.createElement('li'),button=document.createElement('button'),h=m.hit,u=h.target;
      for(const [name,text] of [['when',clockText(linkTenths(m.time,w.end))],['who',u.f.name+' / '+ranks[u.rank]],['what',zones[h.system]]]){
        const el=document.createElement('span');el.className=name;el.textContent=text;button.append(el,' ');
      }
      button.style.setProperty('--f',u.f.light);
      if(m===selected&&t<=hitEnd(h))button.setAttribute('aria-current','true');
      button.onclick=()=>jumpTo(m);
      row.append(button);return row;
    }));
  }
  function jumpTo(mark,keepFocus=false){
    if(scrub||xr.session)return;
    change(false);
    if(loopA!==null&&loopB!==null&&(mark.time<loopA||mark.time>=loopB))clearLoop(false);
    selected=mark;t=mark.time;
    seek(t);
    $('toast').classList.remove('show');
    if(guide.open)guide.close();
    if(!keepFocus)play.focus();
  }
  function showHitOption(){
    const h=upcomingHit(),hideButton=!paused||!h,hideHint=paused||!h;
    if(nextHit.hidden!==hideButton)nextHit.hidden=hideButton;
    if(hitHint.hidden!==hideHint)hitHint.hidden=hideHint;
  }
  function explain(){
    pilot.clear();
    const info=$('pausedInfo');
    info.hidden=!paused||scrub||!!xr.session;
    if(!info.hidden)updateFleets($('remaining').rows);
    showHitOption();listHits();
    guide.showModal();
  }
  $('help').onclick=explain;
  function toggleRadar(){
    // R restores the map if H hid it, even when it was already enabled.
    radarOn=!radarOn||last===-Infinity;
    $('radar').setAttribute('aria-pressed',String(radarOn));
    wake();
  }
  $('radar').onclick=toggleRadar;
  function toggleLog(){
    // L restores the combat log if H hid it, even when it was already enabled.
    logOn=!logOn||last===-Infinity;
    $('log').setAttribute('aria-pressed',String(logOn));
    wake();
  }
  $('log').onclick=toggleLog;
  $('close').onclick=()=>guide.close();
  $('openBattles').onclick=()=>{
    if(scrub||xr.session)return;
    pilot.clear();
    picker.open();
  };
  $('ships').onclick=()=>{
    if(scrub||xr.session)return;
    pilot.clear();
    list.open(w,t,free?pilot.ship:null,marks);
  };
  $('closeShips').onclick=()=>ships.close();
  function follow(u,focusPlay=true){
    if(ships.open)ships.close();
    selected=null;
    // Survivors are also listed during the opening and the final jump.
    // Land where the chosen hull is visible and preserve pause/play.
    watch(u,u.die<=t?Math.max(0,u.die-3):t<u.arrive?u.arrive:t>=u.depart?u.depart-3:t,focusPlay);
  }
  // History uses the same seek as a ship selection, keeping the current
  // orbit, zoom and keyboard focus instead of starting a new camera cut.
  function seekFollow(at){
    if(at!==t){
      if(loopA!==null&&loopB!==null&&(at<loopA||at>=loopB))clearLoop(false);
      t=at;seek(t,true);
    }
  }
  function watch(u,at,focusPlay=true){
    seekFollow(at);
    pilot.focus(u,true);
    if(focusPlay)play.focus();
    syncFollow();
  }
  // Battle stats. The arrow keys move through the curve with it open. A
  // click shows the moment, or takes the timeline's own jump to an event.
  function step(time){selected=null;t=time;seek(t);list.update(t,free?pilot.ship:null);}
  // The director may be elsewhere at a moment without a marker. Then `ship`
  // is the one to follow through it.
  function pick(time,mark,ship){
    ships.close();
    if(mark){jumpTo(mark);return;}
    if(ship){selected=null;watch(ship,time);return;}
    if(time!==t){
      if(loopA!==null&&loopB!==null&&(time<loopA||time>=loopB))clearLoop(false);
      selected=null;t=time;seek(t);
    }
    play.focus();
  }
  nextHit.onclick=()=>{
    const m=upcomingHit();
    if(paused&&m)jumpTo(m);
  };
  for(const dialog of dialogs){
    dialog.addEventListener('click',e=>{
      const b=dialog.getBoundingClientRect();
      if(e.target===dialog&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))dialog.close();
    });
    dialog.onclose=wake;
  }
  $('full').hidden=!document.fullscreenEnabled;
  $('full').onclick=async()=>{
    try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}
    catch{toast('Fullscreen unavailable');}
  };
  document.addEventListener('fullscreenchange',()=>icon('full',document.fullscreenElement?'reduce':'full',
    document.fullscreenElement?'Exit fullscreen':'Fullscreen'));
  async function copyLink(time){
    const range=time==null?null:activeLoop();
    const url=battleLink(location.href,w.seed,time,w.end,range);
    const clock=$('clock').textContent;
    const message=time==null?'Battle link copied':
      range?`Link to ${clock} (loop ${loopClock(range.a)}–${loopClock(range.b)}) copied`:'Link to '+clock+' copied';
    try{await navigator.clipboard.writeText(url);toast(message);}
    catch{window.prompt('Copy this link',url);}
  }
  $('share').onclick=()=>copyLink();
  shareTime.onclick=()=>copyLink(t);
  let saving=false;
  savePng.onclick=async()=>{
    if(saving||!paused||scrub||xr.session||!capture)return;
    saving=true;
    const name=shotName(w.seed,t,w.end);
    try{
      const blob=await capture();
      if(!blob)throw Error('PNG unavailable');
      const url=URL.createObjectURL(blob);
      const link=document.createElement('a');
      link.href=url;link.download=name;
      document.body.append(link);link.click();link.remove();
      setTimeout(()=>URL.revokeObjectURL(url),4000);
      toast('Saved PNG');
    }catch(e){toast('Unable to save PNG');console.warn(e);}
    finally{saving=false;}
  };
  const home=$('return'),victory=$('victory'),center=vec(),bearing=vec();
  if(!touch)home.querySelector('span').textContent+='  ·  G';
  function regroup(){
    if(!free)return;
    pilot.clear();wake();
    const ship=w.fleets[w.winner].ships[0];
    eye.position.copy(ship.pos).multiplyScalar(1.25).add(dir.set(-46,74,158));
    eye.lookAt(center);pilot.take();
    home.hidden=true;
  }
  home.onclick=regroup;
  $('next').onclick=()=>next();
  const previous=$('previous');
  previous.onclick=goBack;
  play.onclick=()=>toggle();
  const speedButton=$('speed');
  let speed=1;
  speedButton.title=speedButton.getAttribute('aria-label');
  speedButton.onclick=()=>{
    speed=speed===2 ? 0.5 : speed*2;
    speedButton.textContent=speed+'×';
    speedButton.title='Playback speed '+speedButton.textContent;
    speedButton.setAttribute('aria-label',speedButton.title);
    audio.seek();
  };
  const fill=time=>slider.style.setProperty('--elapsed',100*time/w.end+'%');
  function startScrub(){labelMarker(null);scrub=true;before=paused;toggle(true);}
  slider.onpointerdown=startScrub;
  slider.oninput=()=>{
    labelMarker(null);t=slider.valueAsNumber;
    // Fine steps within an arrival replay must not release the ship.
    const entry=selected?.entry;
    if(entry?.kind!=='arrival'||t<entry.time||t>=entry.at)selected=null;
    fill(t);seek(t);
  };
  const endScrub=()=>{
    if(!scrub)return;
    scrub=false;
    if(!before&&loopA!==null&&loopB!==null&&(t<loopA||t>=loopB))clearLoop(true,false);
    toggle(before);
  };
  window.addEventListener('pointerup',endScrub);window.addEventListener('pointercancel',endScrub);
  const markers=$('markers'),label=$('eventLabel');
  const playsFrom=button=>button===play||markers.contains(button);
  let labelTimer;
  function labelMarker(button){
    clearTimeout(labelTimer);
    label.hidden=!button;
    if(!button)return;
    label.textContent=button.getAttribute('aria-label');
    const rail=slider.getBoundingClientRect(),width=label.offsetWidth;
    const title=$('location').getBoundingClientRect(),modes=$('modes').getBoundingClientRect(),loopBox=loopBar.getBoundingClientRect();
    const editBox=!loopEdit.hidden?loopEdit.getBoundingClientRect():null;
    const sameRow=loopBox.width&&Math.abs(loopBox.bottom-modes.bottom)<24;
    const floatingEdit=editBox&&editBox.width&&editBox.bottom<modes.top+2;
    const rightEdge=sameRow?Math.min(modes.left,loopBox.left):modes.left;
    const topEdge=Math.min(title.top,loopBox.width?loopBox.top:title.top,floatingEdit?editBox.top:title.top);
    const x=rail.left+button.offsetLeft+button.offsetWidth/2-width/2;
    // Fit between the two panels, or above them on a narrow screen.
    const room=!floatingEdit&&rightEdge-title.right>=width+24;
    label.style.left=(room?clamp(x,title.right+12,rightEdge-width-12):clamp(x,12,innerWidth-width-12))-rail.left+'px';
    label.style.bottom=room?'':rail.bottom-topEdge+10+'px';
  }
  function layoutMarkers(){
    const places=placeMarkers(marks,w.end,markers.getBoundingClientRect().width);
    for(const [i,{at,x,left,size}] of places.entries()){
      const b=markers.children[i];
      b.style.left=left+'px';b.style.width=size+'px';
      b.style.setProperty('--shift',x-left-size/2+'px');
      b.style.setProperty('--tilt',Math.atan((at-x)/10)*(marks[i].loss?-1:1)+'rad');
    }
    if(w)syncLoop();
    if(!label.hidden)labelMarker(markers.querySelector(':focus-visible,:hover'));
  }
  new ResizeObserver(layoutMarkers).observe(markers);
  function listMarkers(){
    if(markers.contains(returnFocus))returnFocus=slider;
    marks=battleMarkers(w);
    label.hidden=true;
    markers.replaceChildren(...marks.map(m=>{
      const b=document.createElement('button');
      b.className=m.kind+(m.loss?' below':'');
      b.setAttribute('aria-label',clockText(linkTenths(m.time,w.end))+' · '+m.label);
      b.append(document.createElement('i'));
      b.onfocus=()=>labelMarker(b);
      b.onblur=()=>labelMarker(null);
      b.onpointerenter=e=>{if(e.pointerType==='mouse'&&!scrub)labelMarker(b);};
      b.onpointerleave=e=>{if(e.pointerType==='mouse')labelMarker(markers.querySelector(':focus-visible'));};
      // The centre of the rail is always the native range. A drag that
      // starts on a marker's wider touch target can still scrub across it.
      let start,dragged;
      b.onpointerdown=e=>{
        start=e.clientX;dragged=false;b.setPointerCapture(e.pointerId);
      };
      b.onpointermove=e=>{
        if(!b.hasPointerCapture(e.pointerId))return;
        if(!dragged){
          if(Math.abs(e.clientX-start)<5)return;
          dragged=true;startScrub();slider.focus();
        }
        const box=slider.getBoundingClientRect();
        slider.valueAsNumber=w.end*clamp((e.clientX-box.left-4)/(box.width-8),0,1);
        slider.oninput();
      };
      b.onclick=e=>{
        if(dragged&&e.detail)return;
        jumpTo(m,!e.detail&&document.activeElement===b);
        labelMarker(b);
        if(e.pointerType==='touch')labelTimer=setTimeout(()=>labelMarker(null),2400);
      };
      return b;
    }));
    layoutMarkers();
  }
  const dir=vec();
  function change(value,explain=true){
    if(free===value)return;
    free=value;pilot.clear(!free);wake();
    $('free').setAttribute('aria-pressed',String(free));$('director').setAttribute('aria-pressed',String(!free));
    $('touch').hidden=!touch||!free;
    if(free){
      pilot.take();
      if(explain)toast(touch?'Drag to look · Left stick to fly · Double-tap a ship to follow':
        'Drag to look · WASD to fly · F follows a ship',3400);
    }else{
      pilot.leave();
      $('toast').classList.remove('show');
    }
    if(w)syncFollow();
  }
  $('director').onclick=()=>change(false);$('free').onclick=()=>change(true);
  const ranks=[0,'Destroyer','Cruiser','Battleship','Flagship'];
  const pilot=flight({eye,canvas,joystick:$('stick'),rise:[[$('up'),1],[$('down'),-1]],isFree:()=>free,release:()=>change(true,false),
    actions:{director:()=>change(false),swap:()=>change(!free),next:()=>next(),pause:()=>toggle()},
    say(what,x){
      if(what==='speed')return toast('Speed '+x,900);
      if(what==='released'){
        syncFollow();
        if(scrub||inDialog()||last===-Infinity)return;
        wake();
        return toast('Free flight · Choose Director to return',2600,true);
      }
      syncFollow();
      toast('Following '+x.f.name+' · '+shipLabel(x)+(touch?'':' · Drag to orbit, wheel to zoom'),2600,true);
    }});
  // Pointer activation must not leave the previous action bound to Space.
  // Keep normal button keyboard activation after explicit Tab navigation.
  document.addEventListener('click',e=>{
    const button=e.target.closest('button');
    if(e.detail>0&&button&&button===document.activeElement)button.blur();
  });
  window.addEventListener('keydown',e=>{
    const dialog=inDialog();
    if(dialog){
      if(e.key==='Escape'||e.code==='Escape'){e.preventDefault();dialog.close();}
      return;
    }
    if(e.metaKey||e.altKey||e.ctrlKey)return;
    if(e.code==='KeyH'&&!e.repeat){
      if(last===-Infinity||(!radarOn&&!logOn&&document.body.classList.contains('idle'))){wake();returnFocus?.focus();}
      else {hideControls();last=-Infinity;syncFollow();}
      return;
    }
    // Resume the same tab order without activating an invisible button.
    if(e.key==='Tab')returnFocus?.focus();
    const active=document.activeElement;
    if(markers.contains(active)){
      if(e.code==='Space'){e.preventDefault();if(!e.repeat)toggle();return;}
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault();
        (e.key==='ArrowLeft'?active.previousElementSibling:active.nextElementSibling)?.focus();
        return;
      }
    }
    if(playsFrom(returnFocus)&&(e.key==='Enter'||e.code==='Space')){
      e.preventDefault();
      if(!e.repeat){returnFocus.focus();toggle();}
      return;
    }
    if(e.code==='Space'&&document.activeElement?.matches('button:focus-visible'))return;
    if(e.code==='Space')e.preventDefault();
    if(!e.repeat){
      if(e.code==='KeyR'){toggleRadar();return;}
      if(e.code==='KeyL'){
        if(e.shiftKey)toggleLoop(true,true);
        else toggleLog();
        return;
      }
      if(e.code==='KeyA'&&(!free||pilot.ship)&&!e.shiftKey){markLoopA(true);return;}
      if(e.code==='KeyB'&&!e.shiftKey){markLoopB(true);return;}
      wake();
      if(e.code==='KeyC')change(!free);
      if(e.code==='KeyG')regroup();
      if(e.code==='KeyM')audioToggle();
      if(e.code==='Space')toggle();
      if(e.code==='KeyN')next();
      if(e.code==='KeyP')goBack();
      if(e.code==='Escape'){if(pilot.ship){pilot.leave();syncFollow();}else change(false);}
      if(e.key==='?'){explain();return;}
    }
    if(e.code==='KeyA'&&(!free||pilot.ship)&&!e.shiftKey)return;
    pilot.key(e);
  });
  window.addEventListener('keyup',pilot.up);
  window.addEventListener('blur',()=>{pilot.clear();endScrub();});
  // A tap on the view reveals the controls on pointerdown. Chrome can
  // then send a synthetic click to a button that was hidden at touch-down.
  // Flight and double-tap already use pointer events on the canvas.
  canvas.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
  for(const name of ['pointermove','pointerdown','wheel','focusin'])window.addEventListener(name,wake,{passive:true});
  const xr=voyage({eye,scene,actions:{seek,pause:()=>toggle()}});
  if(navigator.xr&&isSecureContext)navigator.xr.isSessionSupported('immersive-vr')
    .then(ok=>{$('xr').hidden=!ok;}).catch(()=>{});
  $('xr').onclick=async()=>{
    let session;
    try{
      session=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor']});
      renderer.xr.enabled=true;renderer.xr.setReferenceSpaceType('local');renderer.xr.setFramebufferScaleFactor(.8);
      xr.begin(session);syncFollow();
      session.addEventListener('end',()=>{
        renderer.xr.enabled=false;xr.end();change(false);wake();
      },{once:true});
      await renderer.xr.setSession(session);
    }catch(error){if(session)session.end().catch(()=>{});toast('VR unavailable');console.warn(error);}
  };
  function track(dt,immersive,time){
    t=time;
    if(immersive){xr.track(dt,t);return false;}
    pilot.time(t);if(!inDialog())pilot.pad(dt);
    if(!free){home.hidden=true;return true;}
    if(battles.open)return false;
    // The lead-in to arrival precedes the hull. A kill can also be
    // credited after the firing ship's wreck would normally be released.
    const replay=pilot.ship&&selected?.follow===pilot.ship&&t>=selected.entry.time&&t<selected.entry.at+1;
    const holdFollow=scrub||replay||(loopA!==null&&loopB!==null&&pilot.ship&&t>=loopA&&t<pilot.ship.arrive&&pilot.ship.arrive<loopB);
    pilot.fly(dt,holdFollow);
    if(pilot.ship){home.hidden=true;return false;}
    bearing.copy(center).sub(eye.position).applyQuaternion(homeRotation.copy(eye.quaternion).invert());
    home.hidden=eye.position.length()<405&&(eye.position.length()<155||bearing.z<-.21*bearing.length());
    if(!home.hidden)home.firstElementChild.style.transform='rotate('+Math.atan2(bearing.x,bearing.y)+'rad)';
    return false;
  }
  const homeRotation=eye.quaternion.clone();
  let stamp=-1;
  const intel=$('intel'),pin=intel.querySelector('circle'),point=vec(),unit=$('unit'),action=$('action');
  const card=$('callout'),back=card.querySelector('rect');
  const outcomes={guns:'Battery silenced',shield:'Shields down',
    drive:'Drifting',command:'Fleet link lost'};
  const missions={escort:'Escort',hunt:'Pursuit',strike:'Attack run'};
  const hitEnd=h=>h.end+3.46;
  const activeHit=h=>t>=h.t&&t<hitEnd(h);
  function annotate(mode,pilot){
    // Keep a single leader line clear of the controls. Explicitly hiding
    // the interface also hides annotations during a clean screening.
    if(free||xr.session||last===-Infinity||inDialog()){intel.toggleAttribute('hidden',true);return;}
    let u,caption,from,to;
    // Only a jump or its shared link can displace another shot's label.
    // Once the result has been visible for 1.5s, let a new escort shot take over.
    const selectedHit=selected?.hit;
    const chosen=selectedHit&&activeHit(selectedHit)&&(!pilot||t<selectedHit.end+1.5);
    if(mode==='system'||chosen){
      const e=chosen?selectedHit:w.highlights.find(activeHit);
      if(!e?.hit){intel.toggleAttribute('hidden',true);return;}
      u=e.target;from=e.t;to=hitEnd(e);
      const zone=u.systems[e.system],hp=integrity(zone,t);
      caption=hp?zones[zone.key]+'  ·  '+hp+'% left':outcomes[zone.key];
      if(!hp&&zone.key==='shield'&&e.shield?.collapse&&t<e.end+1.1)
        caption='Shields collapsing';
      point.copy(e.hit.localB).multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos);
    }else if(mode==='retreat'){
      u=w.fleets[1-w.winner].ships[0];
      const base=Number.isFinite(u.f.blackout)?u.f.blackout+1.6:89.4;
      from=base;to=base+4.6;
      point.copy(u.pos);caption='Withdrawing';
    }else if(pilot){
      u=pilot;
      const win=w.escortWindows?.find(slot=>t>=slot[0]&&t<slot[1]);
      from=win?win[0]+.5:(t<34?25.5:t<80?70.5:99.5);to=from+3.4;
      const home=u.row.home;
      const linked=t<Math.min(home.die,home.link.down,u.f.blackout);
      caption=linked?missions[u.row.mission]:'Link lost';
      point.copy(u.pos);
    }else{intel.toggleAttribute('hidden',true);return;}
    if(t<from||t>to){intel.toggleAttribute('hidden',true);return;}
    point.project(eye);
    const x=(point.x+1)*innerWidth/2,y=(1-point.y)*innerHeight/2;
    const panel=map.frame&&$('tactical').getBoundingClientRect();
    const logEl=$('combatLog'),logBox=!logEl.hidden&&logEl.getBoundingClientRect();
    const inside=(box,px,py)=>!!(box&&box.width&&box.height&&px>=box.left&&px<=box.right&&py>=box.top&&py<=box.bottom);
    const covered=inside(panel,x,y)||inside(logBox,x,y);
    const outside=Math.abs(point.z)>1||x<10||x>innerWidth-10||y<30||y>innerHeight-35;
    if((outside||covered)&&!chosen){intel.toggleAttribute('hidden',true);return;}
    const aside=!!chosen&&(mode!=='system'||outside||covered);
    intel.classList.toggle('aside',aside);
    intel.toggleAttribute('hidden',false);
    intel.style.opacity=.93*smoothstep(t,from,from+.4)*(1-smoothstep(t,to-.66,to));
    intel.style.setProperty('--ink',u.f.light);
    const title=(aside?'Meanwhile  ·  ':'')+u.f.name+'   /   '+(u===pilot?'Wing '+(u.row.index+1):ranks[u.rank]);
    if(unit.textContent!==title||action.textContent!==caption){
      unit.textContent=title;action.textContent=caption;
      back.setAttribute('width',Math.ceil(Math.max(unit.getComputedTextLength(),action.getComputedTextLength()))+14);
    }
    const boxWidth=back.width.baseVal.value;
    card.style.transform='';
    if(aside){
      if(logBox&&logBox.width&&logBox.height){
        const r=back.getBoundingClientRect();
        if(r.width&&r.left<logBox.right+8&&r.right>logBox.left-8&&r.top<logBox.bottom+8&&r.bottom>logBox.top-8){
          const rightOf=logBox.right+15,topAt=Math.max(66,logBox.top+14);
          const limit=panel&&panel.width?panel.left-boxWidth+1:innerWidth-boxWidth-5;
          if(rightOf<=limit)card.style.transform=`translate(${rightOf}px,${topAt}px)`;
          else if(logBox.right<innerWidth*.6&&panel&&panel.width){
            const left=clamp(rightOf,12,innerWidth-boxWidth-5);
            card.style.transform=`translate(${left}px,${Math.min(innerHeight-42,panel.bottom+18)}px)`;
          }else{
            const above=Math.max(panel&&panel.width?panel.bottom+18:66,logBox.top-30);
            const left=clamp(logBox.left+7,12,innerWidth-boxWidth-5);
            card.style.transform=`translate(${left}px,${above}px)`;
          }
        }
      }
    }else{
      pin.setAttribute('cx',x);pin.setAttribute('cy',y);
      let left=clamp(x-innerWidth*.235,20,innerWidth-196);
      let top=clamp(y-Math.min(155,innerHeight*.22),Math.min(88,innerHeight*.21),innerHeight-115);
      if(panel){
        // The label's background starts at (-7, -14). Keep an 8px gap
        // from the map, moving just the label and its end of the leader.
        const beside=panel.left-boxWidth-1,below=panel.bottom+22;
        if(left>beside&&top<below){
          if(beside<9||below+50<y)top=below;
          else left=beside;
        }
      }
      if(logBox&&logBox.width&&logBox.height){
        const hitLog=left-7<logBox.right+8&&left-7+boxWidth>logBox.left-8&&top-14<logBox.bottom+8&&top+24>logBox.top-8;
        if(hitLog){
          const above=logBox.top-32,rightOf=logBox.right+15;
          if(above>=Math.min(88,innerHeight*.21)&&(!panel||left<=panel.left-boxWidth-1||above>=panel.bottom+22))top=above;
          else if(rightOf+boxWidth-7<=innerWidth-12&&(!panel||rightOf<=panel.left-boxWidth-1||top>=panel.bottom+22))left=rightOf;
          else top=Math.max(Math.min(88,innerHeight*.21),above);
        }
      }
      const dx=left+84-x,dy=top+26-y,len=Math.hypot(dx,dy)||1;
      $('leader').setAttribute('d',`M${x+dx*10/len} ${y+dy*10/len} L${left+84} ${top+26} h-84`);
      card.setAttribute('transform',`translate(${left} ${top})`);
    }
  }
  function update(time,stopped,now,mode,escort,fields){
    t=time;
    if(guide.open)showHitOption();
    if(ships.open)list.update(t,free?pilot.ship:null);
    syncFollow();
    map.update(w,t,fields,eye,pilot.ship);
    feed.update(t,selected,free?pilot.ship:null);
    annotate(mode,escort);
    if(!stopped&&!inDialog()&&now-last>6300&&!(free&&touch)&&!scrub&&!document.body.classList.contains('idle')&&
       (startedFrom||!document.querySelector('#hud :focus-visible,#followCard :focus-visible,#combatLog :focus-visible')))hideControls();
    if(!scrub){
      slider.value=String(t);fill(t);
    }
    const endAt=w.finale??finale,departAt=w.departBase??168.1;
    const won=t>endAt+3.72&&t<departAt;
    if(won!==showEnd){
      showEnd=won;
      victory.firstElementChild.textContent=won?w.name:'';
      victory.lastElementChild.textContent=won?w.fleets[w.winner].name+' victorious':'';
      victory.classList.toggle('show',won);
    }
    updateTime();
  }
  function updateTime(){
    // Keep the slider's width fixed during a temporary pause for scrubbing.
    const precise=paused&&!xr.session&&(!scrub||before);
    const tick=precise?linkTenths(t,w.end):Math.floor(t*4);
    if(stamp===tick&&shareTime.hidden===!precise&&savePng.hidden===!precise)return;
    stamp=tick;
    shareTime.hidden=savePng.hidden=!precise;
    $('clock').textContent=precise?clockText(tick):minutes(Math.floor(t));
    updateFleets();
  }
  function updateFleets(rows){
    const count=(n,u)=>n+Number(u.die>t);
    for(const f of w.fleets){
      const ships=f.ships.reduce(count,0),fighters=f.wings.reduce(count,0);
      const b=$(f.side?'two':'one').querySelector('b'),total=String(ships+fighters);
      if(b.textContent!==total)b.textContent=total;
      if(rows){
        const [name,hulls,craft]=rows[f.side].cells;
        name.style.color=f.light;
        name.textContent=f.name;
        hulls.textContent=ships+(ships===1?' ship':' ships');
        craft.textContent=fighters+(fighters===1?' fighter':' fighters');
      }
    }
  }
  function battle(world,at=null,past=false,initialLoop=null){
    if(!past&&document.activeElement===previous)$('next').focus();
    previous.hidden=!past;
    // What it says about a paused battle is about the one that is gone.
    if(!$('pausedInfo').hidden)guide.close();
    if(ships.open)ships.close();
    list.reset();
    picker.visit(world.seed);
    w=world;records=null;
    const validLoop=initialLoop?clampLoop(initialLoop,w.end):null;
    loopA=validLoop?validLoop.a:null;loopB=validLoop?validLoop.b:null;
    t=at??(validLoop?validLoop.a:0);slider.max=w.end;stamp=-1;wake();showEnd=false;$('toast').classList.remove('show');
    $('duration').textContent=minutes(Math.floor(w.end));
    listMarkers();syncLoop();
    // A shared tenth can be just before the jump that produced it. Remember
    // only that destination, leaving playback and manual seeks at full precision.
    const sameMoment=m=>linkTenths(m.time,w.end)/10===at;
    selected=at===null?null:marks.find(m=>m.hit&&sameMoment(m))??marks.find(sameMoment);
    feed.battle(w,marks,t);
    $('toast').textContent='';victory.classList.remove('show');home.hidden=true;
    $('sector').textContent=w.name;
    document.title=w.name+' · Armada';
    for(const f of w.fleets){
      const el=$(f.side?'two':'one');
      el.style.setProperty('--f',f.light);
      el.innerHTML=insignia(f)+'<b></b>';
    }
    pilot.battle(world);xr.battle(world);
    if(!xr.session)change(false);
    syncFollow();
  }
  function pause(value){
    paused=value;
    const active=document.activeElement;
    startedFrom=!paused&&playsFrom(active)?active:null;
    wake();updateTime();
    icon('pause',paused?'play':'pause',paused?'Play':'Pause');
  }
  return {battle,track,pause,update,pilot,voyage:xr,get radar(){return map.frame;},get log(){return feed.state;},get loop(){return {a:loopA,b:loopB,active:loopA!==null&&loopB!==null};},get scrubbing(){return scrub;},get speed(){return speed;},get loss(){return selected?.loss;}};
}
