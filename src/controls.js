import {clamp,timeEnd,vec,finale,smoothstep} from './world.js';
import {battleLink,linkTenths} from './links.js';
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
  close:'M6 6l12 12M6 18 18 6',
  camera:'M4 6h10q2 0 2 2v8q0 2-2 2H4q-2 0-2-2V8q0-2 2-2z M16 10l6-3v10l-6-3',
  flight:'M12 2 2 21l10-5 10 5Z M12 16V9',
  next:'M5 5v14l11-7z M19 5v14',
  link:'M10 13.8a4.8 4.8 0 0 0 6.7 0l3.5-3.5a4.6 4.6 0 0 0-6.5-6.5l-2 2 M14 10.2a4.8 4.8 0 0 0-6.7 0l-3.5 3.5a4.6 4.6 0 0 0 6.5 6.5l2-2',
  pause:'M8 5v14M16 5v14',play:'M6 4v16l13-8Z',up:'M5 15l7-7 7 7',down:'M5 9l7 7 7-7'
};
function icon(id,name,label,inside=false){
  const el=$(id);
  el.querySelector('svg')?.remove();
  el.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[name]+'"/></svg>');
  if(label){
    el.setAttribute('aria-label',label);el.title=label;
    if(inside)el.querySelector('span').textContent=label;
  }
}
const sv=navigator.language.startsWith('sv'), L=(en,se)=>sv?se:en;
export function controls({eye,scene,canvas,touch,renderer,audio,next,seek,toggle}){
  const guide=$('guide'),nextHit=$('nextHit'),shareTime=$('shareTime'),slider=$('seek'),play=$('pause');
  let free=false,paused=false,t=0,w,mute=true,last=performance.now();
  let scrub=false,before=false,timer,showEnd=false;
  let linkedHit,playedHere=false,returnFocus;
  document.documentElement.lang=sv?'sv':'en';
  const wake=()=>{last=performance.now();document.body.classList.remove('idle');};
  function hideControls(){
    // Park button focus on the player. A range still needs its native arrow
    // keys after a mouse drag, otherwise they switch to free flight.
    const active=document.activeElement;
    if(active.matches('#hud button')){
      canvas.focus({preventScroll:true});
      returnFocus=active;
    }
    document.body.classList.add('idle');
  }
  // Opening the guide or switching browser tabs temporarily blurs the
  // player. Only navigating to another control changes the return point.
  document.addEventListener('focusin',e=>{
    if(e.target===canvas||guide.contains(e.target))return;
    returnFocus=null;
    if(e.target!==play)playedHere=false;
  });
  function toast(msg,ms=2400){
    clearTimeout(timer);$('toast').textContent=msg;$('toast').classList.add('show');
    timer=setTimeout(()=>$('toast').classList.remove('show'),ms);
  }
  for(const el of document.querySelectorAll('[data-icon]'))icon(el.id,el.dataset.icon);
  icon('help','help',L('Controls and audio','Styrning och ljud'));
  icon('close','close',L('Close','Stäng'));
  icon('full','full',L('Fullscreen','Helskärm'));
  icon('share','link',L('Copy battle link','Kopiera länk till slaget'));
  icon('shareTime','link',L('Copy link to this moment','Kopiera länk hit'),true);
  icon('next','next',L('Next battle','Nästa slag'),true);
  icon('nextHit','next',L('Next hit','Nästa träff'),true);
  icon('director','camera',L('Director','Regissör'),true);
  icon('free','flight',L('Free flight','Fri flygning'),true);
  icon('up','up',L('Ascend','Stig'));icon('down','down',L('Descend','Sjunk'));
  slider.setAttribute('aria-label',L('Battle time','Tid i slaget'));
  const soundLabel=()=>{
    icon('sound',mute?'mute':'sound',mute?L('Sound off','Ljud av'):L('Sound on','Ljud på'),true);
    $('sound').setAttribute('aria-pressed',String(!mute));
  };
  soundLabel();
  async function audioToggle(){
    try {mute=!(await audio.toggle(t));soundLabel();}
    catch(e){toast(L('Audio unavailable in this browser','Ljud saknas i den här webbläsaren'));console.warn(e);}
  }
  $('sound').onclick=audioToggle;
  $('sfx').oninput=()=>audio.volume(+$('sfx').value);
  $('fxlevel').firstElementChild.textContent=L('Volume','Volym');
  $('guide').querySelector('h2').textContent=L('Controls and audio','Styrning och ljud');
  $('info').textContent=L('The director follows the battle until one carrier falls. The link by the title replays the battle from the start. Pause and use the button by the clock to copy a link to that moment.',
    'Regissören följer striden tills ett av bärarskeppen faller. Länken vid titeln visar slaget från början. Pausa och använd knappen vid klockan för att kopiera en länk till just det ögonblicket.');
  const shortcuts=touch?[
    [L('Look','Titta'),L('Drag the view','Dra på bilden')],
    [L('Fly','Flyg'),L('Left stick','Vänster spak')],
    [L('Boost','Öka farten'),L('Drag past the rim','Dra utanför ringen')],
    [L('Climb / dive','Stig / sjunk'),L('Right buttons','Högerknapparna')],
    [L('Follow a ship','Följ ett skepp'),L('Double-tap it','Dubbeltryck på det')],
    [L('Closer / further','Närmare / längre bort'),L('Pinch','Nyp med två fingrar')]
  ]:[
    [L('Look','Titta'),L('Drag, either button','Dra med valfri musknapp')],[L('Fly','Flyg'),'W A S D'],
    [L('Down / up','Sjunk / stig'),'Q / E'],[L('Boost','Öka farten'),'Shift'],
    [L('Closer / further','Närmare / längre bort'),L('Wheel','Mushjulet')],[L('Flying speed','Flyghastighet'),L('Wheel while dragging','Mushjulet medan du drar')],
    [L('Follow a ship','Följ ett skepp'),L('F or double-click','F eller dubbelklick')],[L('Director / free flight','Regissör / fri flygning'),'C'],
    [L('Return to battle','Tillbaka till slaget'),'G'],[L('Pause','Paus'),L('Space','Mellanslag')],
    [L('Sound','Ljud'),'M'],[L('Next battle','Nästa slag'),'N'],[L('Hide controls','Dölj kontroller'),'H'],
    [L('Gamepad','Handkontroll'),L('Sticks, triggers, A follows, Y switches','Spakar, avtryckare, A följer, Y växlar')]
  ];
  for(const [a,b] of shortcuts){
    const row=document.createElement('div');
    for(const [tag,text] of [['dt',a],['dd',b]]){
      const el=document.createElement(tag);el.textContent=text;row.append(el);
    }
    $('shortcuts').append(row);
  }
  function upcomingHit(){
    if(!paused||scrub||free||xr.session)return;
    return w.highlights.find(h=>h.hit&&h!==linkedHit&&h.end-1>t);
  }
  const explain=()=>{pilot.clear();nextHit.hidden=!upcomingHit();guide.showModal();};
  $('help').onclick=explain;
  $('close').onclick=()=>guide.close();
  nextHit.onclick=()=>{
    const h=upcomingHit();
    if(!h)return;
    t=h.end-1;
    seek(t);
    guide.close();
    play.focus();
  };
  guide.addEventListener('click',e=>{
    const b=guide.getBoundingClientRect();
    if(e.target===guide&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))guide.close();
  });
  guide.onclose=wake;
  $('full').hidden=!document.fullscreenEnabled;
  $('full').onclick=async()=>{
    try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}
    catch{toast(L('Fullscreen unavailable','Helskärm är inte tillgänglig'));}
  };
  document.addEventListener('fullscreenchange',()=>icon('full',document.fullscreenElement?'reduce':'full',
    document.fullscreenElement?L('Exit fullscreen','Lämna helskärm'):L('Fullscreen','Helskärm')));
  async function copyLink(time){
    const url=battleLink(location.href,w.seed,time);
    const clock=$('clock').textContent;
    const message=time==null?L('Battle link copied','Länk till slaget kopierad'):
      L('Link to '+clock+' copied','Länk till '+clock+' kopierad');
    try{await navigator.clipboard.writeText(url);toast(message);}
    catch{window.prompt(L('Copy this link','Kopiera länken'),url);}
  }
  $('share').onclick=()=>copyLink();
  shareTime.onclick=()=>copyLink(t);
  const home=$('return'),victory=$('victory'),center=vec(),bearing=vec();
  home.querySelector('span').textContent=L('Return to battle','Tillbaka till slaget')+(touch?'':'  ·  G');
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
  play.onclick=()=>toggle();
  const fill=time=>slider.style.setProperty('--elapsed',100*time/timeEnd+'%');
  slider.onpointerdown=()=>{scrub=true;before=paused;toggle(true);};
  slider.oninput=()=>{linkedHit=null;t=slider.valueAsNumber;fill(t);seek(t);};
  const endScrub=()=>{if(scrub){scrub=false;toggle(before);}};
  window.addEventListener('pointerup',endScrub);window.addEventListener('pointercancel',endScrub);
  const dir=vec();
  function change(value,explain=true){
    if(free===value)return;
    free=value;pilot.clear(!free);wake();
    $('free').setAttribute('aria-pressed',String(free));$('director').setAttribute('aria-pressed',String(!free));
    $('touch').hidden=!touch||!free;
    if(free){
      pilot.take();
      if(explain)toast(touch?L('Drag to look · Left stick to fly · Double-tap a ship to follow','Dra för att titta · Flyg med vänster spak · Dubbeltryck på ett skepp för att följa det'):
        L('Drag to look · WASD to fly · F follows a ship','Dra för att titta · Flyg med WASD · F följer ett skepp'),3400);
    }
  }
  $('director').onclick=()=>change(false);$('free').onclick=()=>change(true);
  const ranks=[0,L('Destroyer','Jagare'),L('Cruiser','Kryssare'),L('Battleship','Slagskepp'),L('Flagship','Flaggskepp')];
  const pilot=flight({eye,canvas,joystick:$('stick'),rise:[[$('up'),1],[$('down'),-1]],isFree:()=>free,release:()=>change(true,false),
    actions:{director:()=>change(false),swap:()=>change(!free),next:()=>next(),pause:()=>toggle()},
    say:(what,x)=>what==='speed'?toast(L('Speed ','Fart ')+x,900):
      toast(L('Following: ','Följer: ')+x.f.name+' · '+ranks[x.rank]+(touch?'':L(' · Drag to orbit, wheel to zoom',' · Dra för att kretsa, zooma med hjulet')),2600)});
  // Pointer activation must not leave the previous action bound to Space.
  // Keep normal button keyboard activation after explicit Tab navigation.
  document.addEventListener('click',e=>{
    const button=e.target.closest('button');
    if(e.detail>0&&button&&button===document.activeElement)button.blur();
  });
  window.addEventListener('keydown',e=>{
    if(guide.open){
      if(e.key==='Escape'||e.code==='Escape'){e.preventDefault();guide.close();}
      return;
    }
    if(e.metaKey||e.altKey||e.ctrlKey)return;
    if(e.code==='KeyH'&&!e.repeat){
      if(document.body.classList.contains('idle')){wake();returnFocus?.focus();}
      else {hideControls();last=-Infinity;}
      return;
    }
    // Resume the same tab order without activating an invisible button.
    if(e.key==='Tab')returnFocus?.focus();
    if(returnFocus===play&&(e.key==='Enter'||e.code==='Space')){
      e.preventDefault();
      if(!e.repeat){play.focus();toggle();}
      return;
    }
    if(e.code==='Space'&&document.activeElement?.matches('button:focus-visible'))return;
    if(e.code==='Space')e.preventDefault();
    if(!e.repeat){
      wake();
      if(e.code==='KeyC')change(!free);
      if(e.code==='KeyG')regroup();
      if(e.code==='KeyM')audioToggle();
      if(e.code==='Space')toggle();
      if(e.code==='KeyN')next();
      if(e.code==='Escape'){if(pilot.ship)pilot.leave();else change(false);}
      if(e.key==='?'){explain();return;}
    }
    pilot.key(e);
  });
  window.addEventListener('keyup',pilot.up);
  window.addEventListener('blur',()=>{pilot.clear();endScrub();});
  for(const name of ['pointermove','pointerdown','wheel','focusin'])window.addEventListener(name,wake,{passive:true});
  const xr=voyage({eye,scene,L,actions:{seek,pause:()=>toggle()}});
  if(navigator.xr&&isSecureContext)navigator.xr.isSessionSupported('immersive-vr')
    .then(ok=>{$('xr').hidden=!ok;}).catch(()=>{});
  $('xr').onclick=async()=>{
    let session;
    try{
      session=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor']});
      renderer.xr.enabled=true;renderer.xr.setReferenceSpaceType('local');renderer.xr.setFramebufferScaleFactor(.8);
      xr.begin(session);
      session.addEventListener('end',()=>{
        renderer.xr.enabled=false;xr.end();change(false);wake();
      },{once:true});
      await renderer.xr.setSession(session);
    }catch(error){if(session)session.end().catch(()=>{});toast(L('VR unavailable','VR är inte tillgängligt'));console.warn(error);}
  };
  function track(dt,immersive){
    if(immersive){xr.track(dt,t);return false;}
    pilot.time(t);if(!guide.open)pilot.pad(dt);
    if(!free){home.hidden=true;return true;}
    pilot.fly(dt);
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
  const zones={guns:L('Gunnery','Vapen'),shield:L('Shield generator','Sköldgenerator'),
    drive:L('Propulsion','Drivning'),command:L('Command','Ledning')};
  const outcomes={guns:L('Battery silenced','Batteri utslaget'),shield:L('Shields down','Sköld utslagen'),
    drive:L('Drifting','Driver fritt'),command:L('Fleet link lost','Flottkontakt bruten')};
  const missions={escort:L('Escort','Eskort'),hunt:L('Pursuit','Förföljande'),strike:L('Attack run','Anfall')};
  function annotate(mode,pilot){
    // Keep a single leader line clear of the controls. Explicitly hiding
    // the interface also hides annotations during a clean screening.
    if(free||xr.session||last===-Infinity||guide.open){intel.toggleAttribute('hidden',true);return;}
    let u,caption,from,to;
    if(mode==='system'){
      const e=w.highlights.find(h=>t>=h.t&&t<h.end+3.46);
      if(!e?.hit){intel.toggleAttribute('hidden',true);return;}
      u=e.target;from=e.t;to=e.end+3.46;
      const zone=u.systems[e.system],hp=integrity(zone,t);
      caption=hp?zones[zone.key]+'  ·  '+hp+'%':outcomes[zone.key];
      if(!hp&&zone.key==='shield'&&e.shield?.collapse&&t<e.end+1.1)
        caption=L('Shields collapsing','Skölden kollapsar');
      point.copy(e.hit.localB).multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos);
    }else if(mode==='retreat'){
      u=w.fleets[1-w.winner].ships[0];
      const base=Number.isFinite(u.f.blackout)?u.f.blackout+1.6:89.4;
      from=base;to=base+4.6;
      point.copy(u.pos);caption=L('Withdrawing','Drar sig undan');
    }else if(pilot){
      u=pilot;
      const win=w.escortWindows?.find(slot=>t>=slot[0]&&t<slot[1]);
      from=win?win[0]+.5:(t<34?25.5:t<80?70.5:99.5);to=from+3.4;
      const home=u.row.home;
      const linked=t<Math.min(home.die,home.link.down,u.f.blackout);
      caption=linked?missions[u.row.mission]:L('Link lost','Kontakt förlorad');
      point.copy(u.pos);
    }else{intel.toggleAttribute('hidden',true);return;}
    if(t<from||t>to){intel.toggleAttribute('hidden',true);return;}
    point.project(eye);
    const x=(point.x+1)*innerWidth/2,y=(1-point.y)*innerHeight/2;
    if(point.z>1||x<10||x>innerWidth-10||y<30||y>innerHeight-35){intel.toggleAttribute('hidden',true);return;}
    intel.toggleAttribute('hidden',false);
    intel.style.opacity=.93*smoothstep(t,from,from+.4)*(1-smoothstep(t,to-.66,to));
    intel.style.setProperty('--ink',u.f.light);
    pin.setAttribute('cx',x);pin.setAttribute('cy',y);
    const left=clamp(x-innerWidth*.235,20,innerWidth-196);
    const top=clamp(y-Math.min(155,innerHeight*.22),Math.min(88,innerHeight*.21),innerHeight-115);
    const dx=left+84-x,dy=top+26-y,len=Math.hypot(dx,dy)||1;
    $('leader').setAttribute('d',`M${x+dx*10/len} ${y+dy*10/len} L${left+84} ${top+26} h-84`);
    const title=u.f.name+'   /   '+(pilot?L('Wing ','Grupp ')+(pilot.row.index+1):
      u.rank===4?L('Flagship','Flaggskepp'):L('Battleship','Slagskepp'));
    card.setAttribute('transform',`translate(${left} ${top})`);
    if(unit.textContent!==title||action.textContent!==caption){
      unit.textContent=title;action.textContent=caption;
      back.setAttribute('width',Math.ceil(Math.max(unit.getComputedTextLength(),action.getComputedTextLength()))+14);
    }
  }
  function update(time,stopped,now,mode,pilot){
    t=time;
    annotate(mode,pilot);
    if(!stopped&&!guide.open&&now-last>6300&&!(free&&touch)&&!scrub&&!document.body.classList.contains('idle')&&
       (playedHere||!document.querySelector('#hud :focus-visible')))hideControls();
    if(!scrub){
      slider.value=String(t);fill(t);
    }
    const endAt=w.finale??finale,departAt=w.departBase??168.1;
    const won=t>endAt+3.72&&t<departAt;
    if(won!==showEnd){
      showEnd=won;
      victory.firstElementChild.textContent=won?w.name:'';
      victory.lastElementChild.textContent=won?w.fleets[w.winner].name+L(' victorious',' segrar'):'';
      victory.classList.toggle('show',won);
    }
    updateTime();
  }
  function updateTime(){
    // Keep the slider's width fixed during a temporary pause for scrubbing.
    const precise=paused&&!xr.session&&(!scrub||before);
    const tick=precise?linkTenths(t):Math.floor(t*4);
    if(stamp===tick&&shareTime.hidden===!precise)return;
    stamp=tick;
    shareTime.hidden=!precise;
    const seconds=precise?Math.floor(tick/10):Math.floor(t);
    $('clock').textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')+(precise?L('.',',')+tick%10:'');
    for(const f of w.fleets){
      const name=$(f.side?'two':'one'),alive=f.ships.reduce((n,u)=>n+Number(u.die>t),0)+f.wings.reduce((n,u)=>n+Number(u.die>t),0);
      const b=name.querySelector('b');
      if(+b.textContent!==alive||!b.textContent)b.textContent=String(alive);
    }
  }
  function battle(world,at=null){
    w=world;t=at??0;stamp=-1;wake();showEnd=false;$('toast').classList.remove('show');
    // A shared tenth can be just before the jump that produced it. Remember
    // only that destination, leaving playback and manual seeks at full precision.
    linkedHit=at===null?null:w.highlights.find(h=>h.hit&&linkTenths(h.end-1)/10===at);
    $('toast').textContent='';victory.classList.remove('show');home.hidden=true;
    $('sector').textContent=w.name;
    document.title=w.name+' · Armada';
    for(const f of w.fleets){
      const el=$(f.side?'two':'one');
      const emblem=f.family===2?'M10 0 13 9 10 20 7 9Z M4 4 6 10 4 16 2 10Z M16 4 18 10 16 16 14 10Z':f.family?'M1 1 10 6 19 1 16 11 10 18 4 11 3 7 10 12 16 7 10 9Z':'M10 1 20 16 10 11 0 16Z M6 16 10 14 14 16 10 19Z';
      el.style.setProperty('--f',f.light);
      el.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="'+emblem+'"/></svg>'+f.name+'<b></b>';
    }
    pilot.battle(world);xr.battle(world);
    if(!xr.session)change(false);
  }
  function pause(value){
    paused=value;playedHere=!paused&&document.activeElement===play;wake();updateTime();
    icon('pause',paused?'play':'pause',paused?L('Play','Spela'):L('Pause','Pausa'));
  }
  return {battle,track,pause,update,pilot,voyage:xr};
}
