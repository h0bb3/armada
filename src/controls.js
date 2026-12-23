import * as T from 'three';
import {clamp,timeEnd,vec,finale,smoothstep} from './world.js';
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
export function controls({eye,canvas,touch,renderer,audio,next,seek,toggle}){
  const keys=new Set(),guide=$('guide'),joystick=$('stick'),angles=new T.Euler(0,0,0,'YXZ');
  let free=false,paused=false,t=0,w,mute=true,last=performance.now(),drag=-1;
  let px,py,joy=-1,jx=0,jy=0,rise=0,boost=false,scrub=false,before=false,timer,showEnd=false;
  document.documentElement.lang=sv?'sv':'en';
  const wake=()=>{last=performance.now();document.body.classList.remove('idle');};
  function toast(msg,ms=2400){
    clearTimeout(timer);$('toast').textContent=msg;$('toast').classList.add('show');
    timer=setTimeout(()=>$('toast').classList.remove('show'),ms);
  }
  for(const el of document.querySelectorAll('[data-icon]'))icon(el.id,el.dataset.icon);
  icon('help','help',L('Controls and audio','Styrning och ljud'));
  icon('close','close',L('Close','Stäng'));
  icon('full','full',L('Fullscreen','Helskärm'));
  icon('share','link',L('Copy battle link','Kopiera länk till slaget'));
  icon('next','next',L('Next battle','Nästa slag'),true);
  icon('director','camera',L('Director','Regissör'),true);
  icon('free','flight',L('Free flight','Fri flygning'),true);
  icon('up','up',L('Ascend','Stig'));icon('down','down',L('Descend','Sjunk'));
  $('seek').setAttribute('aria-label',L('Battle time','Tid i slaget'));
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
  $('info').textContent=L('The director follows the battle until one carrier falls. Use the link beside the title to share the same battle from the beginning.',
    'Regissören följer striden tills ett av bärarskeppen faller. Länken vid titeln delar samma slag från början.');
  const shortcuts=touch?[
    [L('Look','Titta'),L('Drag the view','Dra på bilden')],
    [L('Fly','Flyg'),L('Left stick','Vänster spak')],
    [L('Boost','Öka farten'),L('Drag past the rim','Dra utanför ringen')],
    [L('Climb / dive','Stig / sjunk'),L('Right buttons','Högerknapparna')]
  ]:[
    [L('Fly','Flyg'),'W A S D'],[L('Look','Titta'),L('Drag the view','Dra med musen')],
    [L('Ascend / descend','Stig / sjunk'),'Q / E'],[L('Boost','Öka farten'),'Shift'],
    [L('Change camera','Byt kamera'),'F'],[L('Return to battle','Tillbaka till slaget'),'G'],[L('Pause','Paus'),L('Space','Mellanslag')],
    [L('Sound','Ljud'),'M'],[L('Next battle','Nästa slag'),'N'],[L('Hide controls','Dölj kontroller'),'H']
  ];
  for(const [a,b] of shortcuts){
    const row=document.createElement('div');
    for(const [tag,text] of [['dt',a],['dd',b]]){
      const el=document.createElement(tag);el.textContent=text;row.append(el);
    }
    $('shortcuts').append(row);
  }
  $('help').onclick=()=>guide.showModal();
  $('close').onclick=()=>guide.close();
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
  $('share').onclick=async()=>{
    const url=new URL(location.href);url.search='';url.hash='';url.searchParams.set('seed',w.seed);
    try{await navigator.clipboard.writeText(url.href);toast(L('Battle link copied','Länk till slaget kopierad'));}
    catch{window.prompt(L('Copy this link','Kopiera länken'),url.href);}
  };
  const home=$('return'),victory=$('victory'),center=vec(),bearing=vec();
  home.querySelector('span').textContent=L('Return to battle','Tillbaka till slaget')+(touch?'':'  ·  G');
  function regroup(){
    if(!free)return;
    clear();wake();
    const ship=w.fleets[w.winner].ships[0];
    eye.position.copy(ship.pos).multiplyScalar(1.25).add(dir.set(-46,74,158));
    eye.lookAt(center);angles.setFromQuaternion(eye.quaternion,'YXZ');
    home.hidden=true;
  }
  home.onclick=regroup;
  $('next').onclick=()=>next();
  $('pause').onclick=()=>toggle();
  $('seek').onpointerdown=()=>{scrub=true;before=paused;toggle(true);};
  $('seek').oninput=e=>seek(+e.target.value);
  const endScrub=()=>{if(scrub){scrub=false;toggle(before);}};
  window.addEventListener('pointerup',endScrub);window.addEventListener('pointercancel',endScrub);
  const vel=vec(),intent=vec(),dir=vec();
  function clear(){
    drag=joy=-1;jx=jy=rise=0;boost=false;keys.clear();vel.setScalar(0);joystick.firstChild.style.transform='';
  }
  function change(value,explain=true){
    if(free===value)return;
    free=value;clear();wake();
    $('free').setAttribute('aria-pressed',String(free));$('director').setAttribute('aria-pressed',String(!free));
    $('touch').hidden=!touch||!free;
    if(free){
      angles.setFromQuaternion(eye.quaternion,'YXZ');angles.z=0;
      if(explain)toast(touch?L('Drag to look · Left stick to fly','Dra för att titta · Flyg med vänster spak'):
        L('Drag to look · WASD to fly · Shift to boost','Dra för att titta · Flyg med WASD · Shift ökar farten'),3100);
    }
  }
  $('director').onclick=()=>change(false);$('free').onclick=()=>change(true);
  canvas.addEventListener('pointerdown',e=>{
    if(drag!==-1||e.button!==0)return;
    drag=e.pointerId;canvas.setPointerCapture(drag);px=e.clientX;py=e.clientY;
  });
  canvas.addEventListener('pointermove',e=>{
    if(e.pointerId!==drag)return;
    const dx=e.clientX-px,dy=e.clientY-py;
    if(!free&&Math.hypot(dx,dy)<4)return;
    if(!free){change(true,false);drag=e.pointerId;}
    const factor=e.pointerType==='touch'?.0048:.0034;
    angles.y-=dx*factor;angles.x=clamp(angles.x-dy*factor,-1.555,1.555);px=e.clientX;py=e.clientY;
  });
  canvas.onlostpointercapture=()=>{drag=-1;};
  canvas.addEventListener('wheel',e=>{
    e.preventDefault();change(true,false);vel.addScaledVector(eye.getWorldDirection(dir),-Math.sign(e.deltaY)*55);
  },{passive:false});
  joystick.onpointerdown=e=>{
    joy=e.pointerId;joystick.setPointerCapture(joy);stick(e);
  };
  function stick(e){
    if(e.pointerId!==joy)return;
    const box=joystick.getBoundingClientRect(),R=box.width*.34;
    const dx=e.clientX-box.x-box.width*.5,dy=e.clientY-box.y-box.height*.5,len=Math.hypot(dx,dy);
    jx=dx/Math.max(R,len);jy=dy/Math.max(R,len);boost=len>R*1.52;
    joystick.firstChild.style.transform='translate('+jx*36+'px,'+jy*36+'px)';
  }
  joystick.onpointermove=stick;
  joystick.onlostpointercapture=()=>{joy=-1;jx=jy=0;boost=false;joystick.firstChild.style.transform='';};
  for(const [id,val] of [['up',1],['down',-1]]){
    $(id).onpointerdown=e=>{$(id).setPointerCapture(e.pointerId);rise=val;};
    $(id).onlostpointercapture=()=>{rise=0;};
  }
  const motion=['KeyW','KeyS','KeyA','KeyD','KeyQ','KeyE'];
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
    if(e.code==='Space'&&document.activeElement?.matches('button:focus-visible'))return;
    if(e.code==='Space')e.preventDefault();
    if(!e.repeat){
      if(e.code==='KeyH'&&!document.body.classList.contains('idle')){
        document.body.classList.add('idle');last=-Infinity;return;
      }
      wake();
      if(e.code==='KeyF')change(!free);
      if(e.code==='KeyG')regroup();
      if(e.code==='KeyM')audioToggle();
      if(e.code==='Space')toggle();
      if(e.code==='KeyN')next();
      if(e.code==='Escape')change(false);
      if(e.key==='?')guide.showModal();
      if(motion.includes(e.code))change(true,false);
    }
    keys.add(e.code);
  });
  window.addEventListener('keyup',e=>keys.delete(e.code));
  window.addEventListener('blur',()=>{clear();endScrub();});
  for(const name of ['pointermove','pointerdown','wheel','focusin'])window.addEventListener(name,wake,{passive:true});
  const held=code=>keys.has(code)?1:0;
  // In an immersive session only the user moves the rig. The director never
  // steers the viewer's head or cuts between perspectives in stereo.
  const rig=new T.Group();rig.add(eye);
  let session;
  if(navigator.xr&&isSecureContext)navigator.xr.isSessionSupported('immersive-vr')
    .then(ok=>{$('xr').hidden=!ok;}).catch(()=>{});
  $('xr').onclick=async()=>{
    try{
      session=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor']});
      renderer.xr.enabled=true;renderer.xr.setReferenceSpaceType('local');renderer.xr.setFramebufferScaleFactor(.8);
      rig.position.copy(eye.position);rig.rotation.y=angles.setFromQuaternion(eye.quaternion,'YXZ').y;
      eye.position.setScalar(0);eye.quaternion.identity();rig.updateMatrixWorld(true);
      session.addEventListener('end',()=>{
        session=null;renderer.xr.enabled=false;
        rig.position.setScalar(0);rig.rotation.set(0,0,0);rig.updateMatrixWorld(true);change(false);wake();
      },{once:true});
      await renderer.xr.setSession(session);
    }catch(error){if(session)session.end().catch(()=>{});toast(L('VR unavailable','VR är inte tillgängligt'));console.warn(error);}
  };
  function track(dt,xr){
    if(xr){
      const sources=session?.inputSources||[];
      for(const src of sources){
        const axes=src.gamepad?.axes;if(!axes?.length)continue;
        const x=axes.at(-2),y=axes.at(-1),s=dt*39;
        if(src.handedness==='left'){
          intent.set(x,0,y);if(intent.length()>.12)rig.position.addScaledVector(intent.applyQuaternion(eye.quaternion).applyQuaternion(rig.quaternion),s);
        }else if(Math.abs(y)>.11)rig.position.y-=y*s;
      }
      rig.updateMatrixWorld(true);return false;
    }
    if(!free){home.hidden=true;return true;}
    eye.quaternion.setFromEuler(angles);
    intent.set(held('KeyD')-held('KeyA')+jx,0,held('KeyS')-held('KeyW')+jy);
    intent.applyQuaternion(eye.quaternion);
    intent.y+=held('KeyQ')-held('KeyE')+rise;
    intent.clampLength(0,1).multiplyScalar(boost||held('ShiftLeft')||held('ShiftRight')?204:49);
    vel.lerp(intent,1-Math.exp(-7*dt));
    eye.position.addScaledVector(vel,dt).clampLength(0,1650);
    bearing.copy(center).sub(eye.position).applyQuaternion(homeRotation.copy(eye.quaternion).invert());
    home.hidden=eye.position.length()<405&&(eye.position.length()<155||bearing.z<-.21*bearing.length());
    if(!home.hidden)home.firstElementChild.style.transform='rotate('+Math.atan2(bearing.x,bearing.y)+'rad)';
    return false;
  }
  const homeRotation=new T.Quaternion();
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
    if(free||session||last===-Infinity||guide.open){intel.toggleAttribute('hidden',true);return;}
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
       !document.querySelector('#hud :focus-visible'))document.body.classList.add('idle');
    if(!scrub){
      $('seek').value=String(t);$('seek').style.setProperty('--elapsed',100*t/timeEnd+'%');
    }
    const endAt=w.finale??finale,departAt=w.departBase??168.1;
    const won=t>endAt+3.72&&t<departAt;
    if(won!==showEnd){
      showEnd=won;
      victory.firstElementChild.textContent=won?w.name:'';
      victory.lastElementChild.textContent=won?w.fleets[w.winner].name+L(' victorious',' segrar'):'';
      victory.classList.toggle('show',won);
    }
    if(stamp===Math.floor(t*4))return;
    stamp=Math.floor(t*4);
    $('clock').textContent=Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
    for(const f of w.fleets){
      const name=$(f.side?'two':'one'),alive=f.ships.reduce((n,u)=>n+Number(u.die>t),0)+f.wings.reduce((n,u)=>n+Number(u.die>t),0);
      const b=name.querySelector('b');
      if(+b.textContent!==alive||!b.textContent)b.textContent=String(alive);
    }
  }
  function battle(world){
    w=world;t=0;stamp=-1;wake();showEnd=false;$('toast').classList.remove('show');
    $('toast').textContent='';victory.classList.remove('show');home.hidden=true;
    $('sector').textContent=w.name;
    document.title=w.name+' · Armada';
    for(const f of w.fleets){
      const el=$(f.side?'two':'one');
      const emblem=f.family===2?'M10 0 13 9 10 20 7 9Z M4 4 6 10 4 16 2 10Z M16 4 18 10 16 16 14 10Z':f.family?'M1 1 10 6 19 1 16 11 10 18 4 11 3 7 10 12 16 7 10 9Z':'M10 1 20 16 10 11 0 16Z M6 16 10 14 14 16 10 19Z';
      el.style.setProperty('--f',f.light);
      el.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="'+emblem+'"/></svg>'+f.name+'<b></b>';
    }
    if(!session)change(false);
  }
  function pause(value){
    paused=value;wake();
    icon('pause',paused?'play':'pause',paused?L('Play','Spela'):L('Pause','Pausa'));
  }
  return {battle,track,pause,update};
}
