import {Vector3,Quaternion} from 'three';
import {clamp,smoothstep,lerp,driftShip,warpDuration} from '../world.js';
import {fired,muzzle,aimAt} from '../fireControl.js';
import {cases,christen} from './cases.js';
import {sections,recall,carried,flight,knocks,ledger,wake,depth,apart} from './recall.js';
import {ghost,trail} from './ghost.js';
import {tape as strip,stamp} from './tape.js';
import {noises} from './noises.js';
import {picker} from './pick.js';
import {ui,coach,questions,wrong,captions,verdict,away} from './words.js';
import css from './inquest.css';

// The Wreckage Remembers. The battle stands still long after its end, and the
// player pulls one section of a wreck back in time until it joins its ship.
export const caseFile=id=>cases[id];
const paths={
  mute:'M11 4 5 9H2v6h3l6 5z M16 9l6 6m0-6-6 6',sound:'M11 4 5 9H2v6h3l6 5z M15 8q4 4 0 8 M18 5q7 7 0 14',
  full:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',play:'M6 4v16l13-8Z',stop:'M7 6h10v12H7z',release:'M9 5 4 10l5 5 M4 10h10a6 6 0 0 1 0 12h-3',
  aim:'M12 2v5m0 10v5M2 12h5m10 0h5 M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',link:'M10 13.8a4.8 4.8 0 0 0 6.7 0l3.5-3.5a4.6 4.6 0 0 0-6.5-6.5l-2 2 M14 10.2a4.8 4.8 0 0 0-6.7 0l-3.5 3.5a4.6 4.6 0 0 0 6.5 6.5l2-2'
};
const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[name]+'"/></svg>';
const page=place=>`
<header>
  <div class="reel" hidden><span>${ui.left}</span><strong></strong><i><b></b></i></div>
  <div class="tools"><button class="sound" aria-pressed="false">${icon('mute')}</button><button class="full" aria-label="${ui.full}" title="${ui.full}">${icon('full')}</button></div>
</header>
<div class="marks"></div>
<section class="ask" hidden aria-live="polite"><small></small><h1></h1><p></p><button class="hint">${ui.hint}</button></section>
<footer hidden>
  <div class="deck">
    <div class="who"><strong></strong><span></span></div>
    <div class="acts"><button class="release">${icon('release')}<span>${ui.release}</span></button><button class="play">${icon('play')}<span>${ui.play}</span></button><button class="accuse">${icon('aim')}<span>${ui.accuse}</span></button></div>
  </div>
  <div class="strip"><time></time><canvas tabindex="0" role="slider" aria-label="${ui.tape}"></canvas></div>
</footer>
<div class="card intro"><h1>${ui.title}</h1><p>${ui.lead(place)}</p><p>${ui.how}</p><p>${ui.price}</p><div><button class="go">${ui.begin}</button><small>${ui.bestSound}</small></div></div>
<div class="card found" hidden role="status"><p></p><div><button class="go">${ui.next}</button></div></div>
<div class="caption" hidden><time></time><p></p><button>${ui.skip}</button></div>
<div class="card end" hidden><h1>${verdict.head}</h1><p class="body"></p><ol></ol><p class="score"></p><div><button class="go copy">${icon('link')}<span>${ui.copy}</span></button><button class="again">${ui.again}</button><a class="whole">${ui.whole}</a></div></div>
<div class="note" role="status"></div><div class="veil"></div>`;

const vec=(x=0,y=0,z=0)=>new Vector3(x,y,z);
export function inquest({eye,scene,canvas,touch,audio,post,file,id}){
  const still=file.still,steps=file.steps;
  const root=document.createElement('div'),style=document.createElement('style');
  root.id='inquest';style.textContent=css;
  document.head.append(style);document.body.append(root);document.body.classList.add('inquest');
  document.title=ui.title+' · Armada';
  document.querySelector('#splash span').textContent=ui.title;
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let w,ships,names,wrecks,choose,by,book;
  let state='intro',step=0,misses=0,missed=0,hinted=false;
  let held=null,tau=still,goal=still,memory=false,playing=false,suspect=null,hover=null,warned=false,told='';
  let t=still,clock=0,film=null,awake=0,key=0,passed=0,lastTick=0,lastTau=still,speed=0,torn=true;
  let $=s=>root.querySelector(s),strap,noise;
  const holo=ghost(scene),mark=ghost(scene),other=ghost(scene),line=trail(scene);
  // Camera: a point to look at, and a place on a sphere around it.
  const focus=vec(),want=vec(),spot=vec(),spare=vec(),field=vec();
  let yaw=file.open[0],pitch=file.open[1],far=330,wide=330,room=1,zoom=1,spinYaw=0,spinPitch=0,snap=true,lead=null;

  const name=u=>names.get(u),fleet=u=>u.f.name;
  const subject=()=>by.get(steps[step].subject);
  // The tape names only the ships that the player has worked out already.
  const settled=u=>steps.some((q,i)=>q.subject===u.id&&i<=step||q.answer===u.id&&i<step);
  const height=()=>innerHeight;
  let noteTimer;
  function note(text,ms=4200){
    clearTimeout(noteTimer);$('.note').textContent=text;$('.note').classList.add('show');
    noteTimer=setTimeout(()=>$('.note').classList.remove('show'),ms);
  }
  function veil(strength=.6){
    const v=$('.veil');v.style.transition='none';v.style.opacity=calm?strength*.3:strength;v.offsetWidth;
    v.style.transition='opacity .55s ease-out';v.style.opacity=0;
  }
  const open=()=>state==='field'||state==='hold';

  function begin(world,fleetShips){
    w=world;ships=fleetShips;by=new Map(w.ships.map(u=>[u.id,u]));names=christen(w,file.names);
    wrecks=new Map();
    for(const u of w.kills)if(u.rank&&u.breakup.host)wrecks.set(u,sections(u).map(s=>Object.assign(s,{set:new Set(s.ids),from:Math.max(w.firstShot,u.die-depth),still})));
    choose=picker(eye,w,wrecks);
    root.innerHTML=page(w.name);
    noise=noises(audio);
    strap=strip($('.strip canvas'),{onpull:pull,ongrab(){stop();canvas.blur();}});
    bind();reset();
  }
  function reset(){
    let_go(true);
    step=misses=missed=0;hinted=warned=false;told='';book=ledger(file.limit);film=null;t=still;
    for(const list of wrecks.values())for(const s of list)s.known=Infinity;
    aim(subject(),true);
  }
  // Look at the wreck of a ship from where its larger parts can be told apart.
  function aim(u,cut=false,part=null){
    driftShip(u,still);field.set(0,0,0);lead={yaw:near(file.open[0]),pitch:file.open[1]};
    const one=part!=null&&wrecks.get(u).find(s=>s.g.id===part);
    if(one){recall(one,still,still);carried(one,one.mid,field);wide=250;zoom=1;snap=snap||cut;return;}
    const parts=wrecks.get(u).filter(s=>s.witness).map(s=>{recall(s,still,still);return carried(s,s.mid,vec());});
    // A few parts fly far. Stay with the ones that lie close together.
    let best=Infinity;
    for(const p of parts){
      const d=parts.map(q=>q.distanceTo(p)).sort((a,b)=>a-b)[Math.min(parts.length-1,Math.ceil(parts.length*.55))];
      if(d<best){best=d;field.copy(p);}
    }
    const close=parts.filter(q=>q.distanceTo(field)<=best+1e-6);
    field.set(0,0,0);for(const q of close)field.addScaledVector(q,1/close.length);
    wide=clamp(best*1.35,110,420);zoom=1;snap=snap||cut;
  }

  function hold(s){
    if(held===s)return;
    if(held)let_go(true);
    held=s;suspect=null;hover=null;
    s.path??=flight(s,still);s.knocks??=knocks(w,s,still);
    driftShip(s.u,s.die);s.home??={pos:s.u.pos.clone(),rot:s.u.rot.clone()};driftShip(s.u,still);
    tau=goal=lastTau=still;state='hold';memory=false;zoom=1;passed=s.knocks.length;
    steer();strap.load(s);strap.fit();noise.take();refresh();
    requestAnimationFrame(()=>strap.fit());
  }
  const near=y=>{const turn=(y-yaw)%(2*Math.PI);return yaw+(turn>Math.PI?turn-2*Math.PI:turn<-Math.PI?turn+2*Math.PI:turn);};
  // Turn towards the side that the moment can be seen from, the short way.
  function steer(){
    const [y,p]=steps[Math.min(step,steps.length-1)].view;
    lead={yaw:near(y),pitch:p};
  }
  function let_go(quiet=false){
    if(!held){if(state!=='intro')state='field';return;}
    const was=memory;
    for(const g of held.bodies)g.held=false;
    stop();held=null;suspect=hover=null;memory=false;tau=goal=still;strap.load(null);noise.drag(0,0);
    if(state!=='intro')state='field';
    if(was&&!quiet){veil(.45);noise.sleep();}
    zoom=1;
    if(!quiet)refresh();
  }
  function pull(to){
    if(!held)return;
    stop();
    const got=book.pull(held,to,still);
    if(got>to+.001){
      strap.stop();
      if(!warned&&book.left<.01){warned=true;note(ui.empty,6500);}
    }
    goal=got;strap.set(goal);
  }
  function play(){
    if(!held||!memory)return;
    if(goal>held.die+wake-.4)pull(Math.max(book.remembered(held),held.die-4));
    playing=true;strap.stop();audio.seek(goal);refresh();
  }
  function stop(){
    if(!playing)return;
    playing=false;audio.seek(goal);refresh();
  }
  function wakeUp(on){
    memory=on;suspect=hover=null;strap.stop();
    if(on){veil(.85);noise.wake();}
    else {stop();veil(.4);noise.sleep();}
    refresh();
  }

  // An answer rests on what the player has seen. When the tape is gone there
  // is no more to see, and a guess is as good as it gets. Gone is when the
  // counter shows nothing, although a fraction of a second may remain.
  const gone=()=>book.left+1e-6<1;
  const witnessed=()=>held?.u===subject()&&book.remembered(held)<=steps[step].at+.35;
  const accused=()=>state!=='hold'?null:memory?(held.u===subject()||gone()?suspect?.u:null):gone()&&held.u!==subject()?held.u:null;
  function accuse(){
    const u=accused();
    if(!u)return;
    const q=steps[step],v=subject();
    if(u!==v&&!witnessed()&&!gone()){note(ui.unseen);return;}
    // One piece of the wreck did it. The others were nowhere near. Without tape
    // the right moment may be out of reach, so then the ship is enough.
    if(!gone()&&u.id===q.answer&&q.shard!=null&&suspect?.s&&suspect.s.g.id!==q.shard){
      const d=away(apart(suspect.s,v,q.at,t));
      suspect=null;noise.tick();note(wrong.piece(name(u),d),7000);refresh();return;
    }
    if(u.id===q.answer){
      stop();noise.right();state='found';$('.note').classList.remove('show');
      const at={u,name:name(u)};
      suspect=memory?suspect:null;
      if(suspect&&q.shard!=null)suspect={u,s:wrecks.get(u).find(s=>s.g.id===q.shard)};
      $('.found p').textContent=questions[q.key].found({u:v,name:name(v)},at);
      refresh();$('.found .go').focus({preventScroll:true});
      return;
    }
    misses++;missed++;noise.wrong();suspect=null;
    // Say what the counter shows, which counts whole seconds.
    const why=alibi(u,v,q),shown=Math.floor(book.left+1e-6);
    if(u!==v)book.fine(file.fine);
    const taken=shown-Math.floor(book.left+1e-6);
    note(why+(taken?' '+wrong.cost(taken):''),7000);
    if(missed>1)hinted=true;
    refresh();
  }
  // Why it was not that one, from the battle's own record.
  function alibi(u,v,q){
    if(u===v)return wrong.own(name(v));
    const hits=w.events.filter(e=>e.gun===u&&e.target===v&&e.hit&&!e.blocked&&e.end>v.die-20&&e.end<=v.die);
    if(q.key==='helm'){
      if(hits.some(e=>e.end>q.at+.05))return wrong.late(name(u),name(v));
      if(hits.length)return wrong.shield(name(u),name(v));
    }else if(hits.length)return wrong.held(name(u),name(v));
    driftShip(u,q.at);driftShip(v,q.at);
    const d=away(u.pos.distanceTo(v.pos));
    driftShip(u,t);driftShip(v,t);
    return (u.die<q.at?wrong.wreck:wrong.far)(name(u),name(v),d);
  }
  function onward(){
    step++;missed=0;hinted=false;suspect=hover=null;
    if(step>=steps.length){roll();return;}
    $('.note').classList.remove('show');
    if(held?.u===subject()){state='hold';steer();}
    else {let_go();aim(subject(),false,steps[step].part);}
    refresh();
  }

  // The verdict: the chain once more, in the order in which it happened.
  function roll(){
    $('.note').classList.remove('show');let_go(true);state='film';film={shot:-1};cut();refresh();
  }
  function cut(){
    film.shot++;
    const s=file.film[film.shot];
    if(!s){finish();return;}
    film.t=t=s.from;film.on=0;snap=true;audio.seek(t);veil(film.shot?.8:.9);
    const n={gun:name(by.get(steps[2].answer)),ram:name(by.get(steps[2].subject)),wall:name(by.get(steps[1].answer)),victim:name(by.get(file.victim))};
    $('.caption p').textContent=captions[s.key](n);
  }
  function finish(){
    film=null;audio.seek(still);t=still;state='end';[yaw,pitch]=file.open;spinYaw=spinPitch=0;aim(by.get(file.victim),true);veil(.8);
    const n={gun:name(by.get(steps[2].answer)),victim:name(by.get(file.victim))};
    n.ram=name(by.get(steps[2].subject));n.wall=name(by.get(steps[1].answer));
    $('.end .body').textContent=verdict.body(n);
    $('.end ol').replaceChildren(...verdict.chain(n).map((text,i)=>{
      const li=document.createElement('li'),time=document.createElement('time');time.textContent=stamp(steps[2-i].at);li.append(time,text);return li;
    }));
    $('.end .score').textContent=verdict.score(stamp(book.left),misses);
    $('.end .whole').href='?seed='+file.seed;
    refresh();
  }
  const dir=vec(),side=vec(),up=vec(0,1,0),gunAt=vec();
  function filmCamera(dt){
    const s=file.film[film.shot],age=film.on,ram=by.get(steps[2].subject),gun=by.get(steps[2].answer),wall=by.get(steps[1].answer),victim=by.get(file.victim);
    const tall=Math.max(1,1.15/eye.aspect);
    if(s.key==='shot'){
      dir.subVectors(ram.pos,gun.pos).normalize();side.crossVectors(dir,up).normalize();
      eye.position.copy(ram.pos).addScaledVector(dir,(82-3*age)*tall).addScaledVector(side,34).addScaledVector(up,20);
      want.lerpVectors(ram.pos,gun.pos,.12);
    }else if(s.key==='crash'){
      const [y,p]=steps[1].view,a=y-.12+age*.045;
      want.lerpVectors(ram.pos,wall.pos,.4);
      eye.position.set(Math.sin(a)*Math.cos(p),Math.sin(p),Math.cos(a)*Math.cos(p)).multiplyScalar(112*Math.min(tall,1.7)).add(want);
    }else{
      const g=wrecks.get(ram).find(x=>x.g.id===file.shard),struck=s.key==='end';
      carried(g,g.mid,want);
      if(struck){
        const f=1-smoothstep(t,s.from,121.67);
        want.lerp(victim.pos,.5+.35*(1-f));
      }
      dir.subVectors(victim.pos,want);if(dir.lengthSq()<.01)dir.set(1,0,0);dir.normalize();
      if(!struck||!film.dir){film.dir=film.dir??dir.clone();}
      side.crossVectors(film.dir,up).normalize();
      const d=struck?66*tall:34*Math.min(tall,1.6);
      eye.position.copy(want).addScaledVector(film.dir,-d*(struck?.35:.7)).addScaledVector(side,d*(struck?.95:.5)).addScaledVector(up,d*(struck?.32:.6));
    }
    if(snap||s.key==='drift'){focus.copy(want);snap=false;}else focus.lerp(want,1-Math.exp(-dt*7));
    eye.lookAt(focus);
  }

  function refresh(){
    if(!w)return;
    const q=steps[Math.min(step,steps.length-1)],v=by.get(q.subject),active=open()||state==='hold';
    root.dataset.state=state;root.classList.toggle('memory',memory);
    $('.intro').hidden=state!=='intro';$('.found').hidden=state!=='found';$('.caption').hidden=state!=='film';$('.end').hidden=state!=='end';
    $('.reel').hidden=state==='intro'||state==='film'||state==='end';
    $('.ask').hidden=!active;$('footer').hidden=!(held&&state==='hold');
    $('.ask small').textContent=ui.of(step+1,steps.length);
    $('.ask h1').textContent=questions[q.key].ask({u:v,name:name(v)});
    $('.ask .hint').hidden=hinted;
    told='';guide();
    const p=$('.play');p.innerHTML=icon(playing?'stop':'play')+'<span>'+(playing?ui.stop:ui.play)+'</span>';
    p.disabled=!memory;
    const u=suspect?.u??held?.u;
    if(u){
      const lost=u.die<still&&(!memory||t>u.die);
      $('.who strong').textContent=name(u);$('.who span').textContent=[ui.kind(u,lost),fleet(u)].join(' · ');
      $('.who').style.setProperty('--ink',u.f.light);
    }
    $('.accuse').disabled=!accused();
    $('.accuse').classList.toggle('ready',!!accused());
  }
  // One line of help, for the step that the player is at.
  function guide(){
    if(state!=='field'&&state!=='hold')return;
    const q=steps[step],v=by.get(q.subject);
    const at=stamp(q.at),seen=held&&book.remembered(held);
    const text=held&&held.u!==v&&!gone()?coach.astray(name(held.u),name(v)):hinted?questions[q.key].hint({u:v,name:name(v)},at):
      !held?coach.field(name(v)):!memory?(still-goal<4?coach.pull:coach.more(stamp(held.die))):suspect?coach.sure(name(suspect.u)):
      q.at<held.die-1?(seen>q.at-.1?coach.before(stamp(held.die)):coach.trace):coach.look(touch);
    if(text===told)return;
    told=text;$('.ask p').textContent=text;
  }

  // Pointers on the picture: one turns the view, two change the distance.
  const pointers=new Map();
  let pinch=0,moved=0,down=0,aimed=0,mouse=null;
  function tap(x,y,slack){
    if(state!=='field'&&state!=='hold')return;
    const hit=choose(x,y,t,slack,memory?held.u:null);
    if(memory){
      const ray=(!hit||hit.u===held.u)&&shot(x,y,slack+6);
      if(ray){along(ray);return;}
      suspect=hit;if(hit)noise.tick(true);refresh();return;
    }
    if(!hit)return;
    if(hit.s&&!hit.s.witness){note(ui.tiny);return;}
    if(hit.s)hold(hit.s);
  }
  function bind(){
    const go=(s,f)=>{$(s).onclick=f;};
    go('.intro .go',async()=>{
      state='field';snap=false;refresh();canvas.focus({preventScroll:true});
      if(audio.status()==='off')await sound();
    });
    go('.found .go',onward);go('.release',()=>let_go());go('.play',()=>playing?stop():play());go('.accuse',accuse);
    go('.hint',()=>{hinted=true;refresh();});go('.caption button',finish);
    go('.again',()=>{state='field';reset();state='field';refresh();});
    go('.copy',async()=>{
      const url=new URL(location.href);url.search='?case='+id;url.hash='';
      try{await navigator.clipboard.writeText(url.href);note(ui.copied);}catch{note(url.href,9000);}
    });
    go('.sound',sound);go('.full',()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{}));
    if(!document.documentElement.requestFullscreen)$('.full').hidden=true;
    $('.strip').addEventListener('wheel',e=>{e.preventDefault();strap.roll(-(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*(e.deltaMode?18:.6));},{passive:false});
    label();
  }
  function label(){
    const on=audio.status()!=='off',b=$('.sound');
    b.innerHTML=icon(on?'sound':'mute');b.title=on?ui.on:ui.off;b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(on));
  }
  async function sound(){
    try{await audio.toggle();}catch(e){note(ui.noSound);console.warn(e);}
    label();
  }
  canvas.addEventListener('pointerdown',e=>{
    if(e.button)return;
    canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pointers.size===1){moved=0;down=performance.now();spinYaw=spinPitch=0;}else {moved=99;pinch=0;}
  });
  canvas.addEventListener('pointermove',e=>{
    if(e.pointerType==='mouse')mouse={x:e.clientX,y:e.clientY};
    const p=pointers.get(e.pointerId);if(!p)return;
    const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
    if(pointers.size===1){
      moved+=Math.hypot(dx,dy);
      if(moved>6&&state!=='film'){lead=null;yaw-=dx*.0056;pitch=clamp(pitch+dy*.0046,-1.35,1.35);spinYaw=lerp(spinYaw,-dx*.0056*60,.35);spinPitch=lerp(spinPitch,dy*.0046*60,.35);}
    }else if(pointers.size===2){
      const [a,b]=[...pointers.values()],d=Math.hypot(a.x-b.x,a.y-b.y);
      if(pinch)zoom=clamp(zoom*pinch/Math.max(1,d),.3,6);
      pinch=d;
    }
  });
  const lift=e=>{
    if(!pointers.delete(e.pointerId))return;
    if(e.type==='pointerup'&&moved<=6&&performance.now()-down<600)tap(e.clientX,e.clientY,e.pointerType==='mouse'?9:20);
    pinch=0;
  };
  canvas.addEventListener('pointerup',lift);canvas.addEventListener('pointercancel',lift);
  canvas.addEventListener('pointerleave',()=>{mouse=null;hover=null;});
  canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(clamp(e.deltaY*(e.deltaMode?18:1),-160,160)*.0011),.3,6);},{passive:false});
  document.addEventListener('contextmenu',e=>e.preventDefault());
  addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){key=e.key==='ArrowLeft'?1:-1;if(held)e.preventDefault();}
    else if(e.key==='Escape'&&state==='hold')let_go();
    else if(e.key===' '&&state==='hold'&&!e.target.matches?.('button,a')){e.preventDefault();if(!e.repeat)playing?stop():play();}
    else if(e.key==='Enter'&&state==='hold'&&!e.target.matches?.('button,a')){e.preventDefault();if(!e.repeat)accuse();}
    else if((e.key==='ArrowUp'||e.key==='ArrowDown')&&memory&&state==='hold'){e.preventDefault();cycle(e.key==='ArrowUp'?1:-1);}
  });
  addEventListener('keyup',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')key=0;});
  addEventListener('blur',()=>{key=0;});

  // Hulls and wrecks at this moment: what there is to run into or to point at.
  function hulls(){
    const list=[];
    for(const u of w.ships){
      if(t<u.arrive||t>u.depart+warpDuration)continue;
      if(t<=u.die){
        const geo=u.model.geo;if(!geo.boundingBox)geo.computeBoundingBox();
        list.push({u,s:null,box:geo.boundingBox,p:u.pos,r:u.length*.8});
      }else for(const s of wrecks.get(u)??[])if(!s.g.dead)list.push({u,s,box:s.box,p:carried(s,s.mid,vec()),r:s.reach*1.15});
    }
    return list;
  }
  // How much of the distance to the camera is free, so that it never ends up
  // inside a ship that passes by.
  const turn=new Quaternion(),probe=vec(),inner=vec();
  function clearance(d,length){
    const list=hulls().filter(h=>{
      const reach=clamp(spare.subVectors(h.p,focus).dot(d),0,length);
      return h.u!==held?.u&&spare.distanceTo(probe.copy(d).multiplyScalar(reach))<h.r+2;
    });
    const inside=at=>list.some(({u,s,box})=>{
      inner.subVectors(at,u.pos).applyQuaternion(turn.copy(u.rot).invert()).divideScalar(u.length);
      if(s)inner.sub(s.g.offset).applyQuaternion(turn.copy(s.g.q).invert());
      return box.distanceToPoint(inner)*u.length<1.5;
    });
    if(list.length)for(let k=1;k>.24;k-=.04)if(!inside(probe.copy(focus).addScaledVector(d,length*k)))return k;
    return 1;
  }
  // The shot under the pointer, with its two ends.
  const from=vec(),to=vec();
  const flying=()=>w.events.filter(e=>e.t<=t&&e.end>=t&&e.gun.rank&&fired(e));
  function ends(e){
    // As the picture draws it: only a beam follows its gun.
    if(e.kind==='lance')muzzle(e,t,from,e.side);else from.copy(e.hit.launch).addScaledVector(e.hit.twin,e.side);
    aimAt(e,t,to);
    return {e,from:from.clone(),to:to.clone()};
  }
  function shot(x,y,slack){
    let best=slack,found=null;
    for(const e of flying()){
      const line=ends(e);
      // Only the stretch in front of the camera has a place on the screen.
      const a=from.clone().applyMatrix4(eye.matrixWorldInverse),b=to.clone().applyMatrix4(eye.matrixWorldInverse),edge=-.5;
      if(a.z>edge&&b.z>edge)continue;
      if(a.z>edge)a.lerp(b,(a.z-edge)/(a.z-b.z));else if(b.z>edge)b.lerp(a,(b.z-edge)/(b.z-a.z));
      a.applyMatrix4(eye.projectionMatrix);b.applyMatrix4(eye.projectionMatrix);
      const ax=(a.x*.5+.5)*innerWidth,ay=(.5-a.y*.5)*innerHeight,bx=(b.x*.5+.5)*innerWidth-ax,by=(.5-b.y*.5)*innerHeight-ay;
      const f=clamp(((x-ax)*bx+(y-ay)*by)/(bx*bx+by*by||1),0,1),d=Math.hypot(ax+bx*f-x,ay+by*f-y);
      if(d<best){best=d;found=line;}
    }
    return found;
  }
  // Put the far end of a shot behind the ship in the middle of the picture.
  function along(hit,who=null){
    dir.subVectors(hit.e.gun===held.u?hit.to:hit.from,focus).normalize();
    lead={yaw:near(Math.atan2(-dir.x,-dir.z)),pitch:clamp(Math.asin(-dir.y)+.2,-1.2,1.2),rate:2.6};
    zoom=Math.max(zoom,1);suspect=who;noise.tick(true);refresh();
  }
  // Step through suspects without a pointer: what is in the picture, nearest
  // first, and then whoever fires at the ship from outside it.
  function cycle(way){
    const seen=new Map();
    for(const h of hulls().sort((a,b)=>a.p.distanceTo(spot)-b.p.distanceTo(spot))){
      spare.copy(h.p).project(eye);
      if(h.u!==held.u&&!seen.has(h.u)&&spare.z<1&&Math.abs(spare.x)<.95&&Math.abs(spare.y)<.9)seen.set(h.u,h);
    }
    const list=[...seen.values()].slice(0,14);
    for(const e of flying())if(e.target===held.u&&!list.some(h=>h.u===e.gun))list.push({u:e.gun,s:null,line:ends(e)});
    const i=list.findIndex(h=>h.u===suspect?.u);
    if(!list.length)return;
    const h=list[i<0?(way>0?0:list.length-1):(i+way+list.length)%list.length];
    if(h.line){along(h.line,{u:h.u,s:null});return;}
    suspect={u:h.u,s:h.s};noise.tick(true);refresh();
  }

  // On which side of a point its name can stand without lying on another ship:
  // 1 right, -1 left, 0 nowhere, or when something stands in front of the point.
  // A look at one spot is cheap but fifteen are not, so a round takes a few frames.
  const spots=[[0,0],...[1,-1].flatMap(s=>[0,1,2,3,4,5,6].map(k=>[s,k/6]))];
  let flank=1,round=0,about=null,taken=new Set();
  function berth(p,u,text){
    spare.copy(p).project(eye);
    if(spare.z>1)return 0;
    const x=(spare.x*.5+.5)*innerWidth,y=(.5-spare.y*.5)*innerHeight,long=text.length*8+14;
    const look=()=>{
      const [s,k]=spots[round],hit=!taken.has(s)&&choose(x+s*(22+long*k),y,t,0,null);
      if(hit&&hit.u!==u&&hit.u!==held?.u)taken.add(s);
      if(++round<spots.length)return;
      flank=taken.has(0)?0:x<innerWidth-170&&!taken.has(1)?1:x>170&&!taken.has(-1)?-1:0;
      round=0;taken.clear();
    };
    if(about!==suspect){about=suspect;round=0;taken.clear();for(const _ of spots)look();}
    else{look();look();}
    return flank;
  }
  const tags=[];
  function tag(i,p,text,kind,press,turn=0){
    let el=tags[i];
    if(!el||!el.isConnected){
      el=tags[i]=document.createElement('button');el.append(document.createElement('i'),document.createElement('span'));$('.marks').append(el);
    }
    spare.copy(p).project(eye);
    const x=(spare.x*.5+.5)*innerWidth,y=(.5-spare.y*.5)*innerHeight,seen=spare.z<1&&x>8&&x<innerWidth-8&&y>8&&y<innerHeight-8;
    el.hidden=!seen;if(!seen)return;
    el.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)';
    if(el.className!==kind)el.className=kind;
    if(el.lastChild.textContent!==text)el.lastChild.textContent=text;
    el.classList.toggle('left',turn?turn<0:x>innerWidth-170);
    el.onclick=press??null;el.tabIndex=press?0:-1;
  }
  function overlay(){
    let n=0;
    if(state==='field')for(const s of wrecks.get(subject())){
      if(!s.witness)continue;
      carried(s,s.mid,want);tag(n++,want,name(s.u),'piece'+(hover?.s===s?' on':''),()=>hold(s));
    }
    if(state==='hold'&&!memory)tag(n++,held.home.pos,name(held.u)+' '+stamp(held.die),'home');
    const show=memory&&suspect?suspect:hover;
    if(show&&(state==='field'||state==='hold')&&!(state==='field'&&show.u===subject())){
      if(show.s)carried(show.s,show.s.mid,want);else want.copy(show.u.pos);
      const where=show===suspect?berth(want,show.u,name(show.u)):1;
      if(where)tag(n++,want,name(show.u),'name'+(show===suspect?' on':''),null,show===suspect?where:0);
    }
    for(;n<tags.length;n++)tags[n].hidden=true;
  }

  return {
    // The parts of the ordinary controls that the film asks for.
    pause(){},track(){return false;},
    battle(){},begin,
    get state(){return {state,step,misses,memory,playing,tau,goal,left:book?.left,room,held:held&&[held.u.id,held.g.id],suspect:suspect&&suspect.u.id,zoom};},
    // For tests that play the case without a pointer.
    look(y,p,z=zoom){lead=null;yaw=y;pitch=p;zoom=z;snap=true;},shot(x,y){const s=shot(x,y,15);return s&&[s.e.gun.id,s.e.target.id];},
    hold:(u,g)=>hold(wrecks.get(by.get(u)).find(s=>s.g.id===g)),pull,roll,accuse(u,part){if(memory)suspect={u:by.get(u),s:part==null?null:wrecks.get(by.get(u)).find(s=>s.g.id===part)};accuse();},onward,choose:(x,y,slack=9)=>choose(x,y,t,slack),
    screen(u,g){const s=g!=null&&wrecks.get(by.get(u))?.find(s=>s.g.id===g);const p=s?carried(s,s.mid,vec()):by.get(u).pos.clone();p.project(eye);return [(p.x*.5+.5)*innerWidth,(.5-p.y*.5)*innerHeight,p.z];},
    time(dt){
      clock+=dt;
      if(state==='film'){
        const s=file.film[film.shot];
        film.on+=dt;film.t=Math.min(s.to,film.t+dt*s.speed);t=film.t;
        if(t>=s.to)cut();
        return t;
      }
      if(!held)return t=still;
      strap.step(dt);
      if(key&&state==='hold')pull(clamp(goal-key*dt*(goal>held.die+wake+4?9:goal>held.die+wake?4:1.6),held.from,still));
      if(playing){
        const end=held.die+wake-.06;
        tau=goal=Math.min(end,goal+dt*.85);strap.set(goal);
        if(goal>=end)stop();
      }else{
        tau+=(goal-tau)*(1-Math.exp(-dt*17));
        if(Math.abs(goal-tau)<.003)tau=goal;
      }
      if(memory?tau>held.die+wake+.12:tau<held.die+wake)wakeUp(!memory);
      return t=memory?tau:still;
    },
    // After the battle has taken its places: give the held section its own.
    pose(dt){
      if(!held){ships.recall(0);return;}
      for(const g of held.bodies)g.held=!memory;
      if(!memory){recall(held,tau,still);ships.recall(tau-held.die);}
      if(memory&&tau<=held.die)spot.copy(held.mid).multiplyScalar(held.u.length).applyQuaternion(held.u.rot).add(held.u.pos);
      else carried(held,held.mid,spot);
      const rate=dt?(tau-lastTau)/dt:0;speed=lerp(speed,rate,.3);lastTau=tau;
      noise.drag(playing?0:speed,1-smoothstep(tau,held.die,held.die+20));
      const beat=memory?4:1,n=Math.floor(tau*beat);
      if(n!==lastTick&&!playing){lastTick=n;noise.tick(!memory&&n%10===0);}
      const now=held.knocks.filter(k=>k.t>tau).length,all=held.knocks.length;
      if(now!==all-passed){if(now>all-passed)noise.knock();passed=all-now;}
      if(memory&&t>held.die!==torn){torn=t>held.die;refresh();}
      if($('.accuse').disabled===!!accused())refresh();
      guide();
    },
    camera(dt){
      if(state==='film'){filmCamera(dt);eye.updateMatrixWorld();return 'free';}
      const idle=state==='intro'||state==='end';
      if(!pointers.size){
        yaw+=spinYaw*dt;pitch=clamp(pitch+spinPitch*dt,-1.35,1.35);spinYaw*=Math.exp(-dt*4);spinPitch*=Math.exp(-dt*4);
        if(idle)yaw+=dt*.012;
        if(lead&&!idle){const k=1-Math.exp(-dt*(lead.rate??(memory?1.5:.9)));yaw=lerp(yaw,lead.yaw,k);pitch=lerp(pitch,lead.pitch,k);}
      }
      const tall=Math.max(1,1.05/eye.aspect),cutTo=snap;
      let close=0;
      if(held){
        const near=1-smoothstep(tau,held.die,held.die+9);
        want.copy(spot);
        close=lerp(held.reach*6.4,held.u.length*2.1,near);
      }else want.copy(field);
      const target=(held?close:wide)*tall*zoom;
      if(snap){focus.copy(want);far=target;snap=false;}
      else{
        const k=held&&memory?1-Math.exp(-dt*14):1-Math.exp(-dt*(held?6:2.6));
        focus.lerp(want,k);far=Math.exp(lerp(Math.log(far),Math.log(target),1-Math.exp(-dt*(held?4:2.6))));
      }
      dir.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch));
      const free=clearance(dir,far);
      room=cutTo?free:lerp(room,free,1-Math.exp(-dt*(free<room?26:3)));
      // On its way in or out it may have a hull to cross. Then it jumps.
      if(clearance(dir,far*room)<1)room=free;
      eye.position.copy(focus).addScaledVector(dir,far*room);
      eye.lookAt(focus);
      // The deck covers the lower part of the picture.
      const shift=idle?0:eye.aspect<.8?.08:.05;
      eye.setViewOffset(innerWidth,innerHeight,0,innerHeight*shift,innerWidth,innerHeight);
      return 'free';
    },
    shade(dt){
      const goalAwake=memory||state==='film'?1:0;
      awake+=(goalAwake-awake)*(1-Math.exp(-dt*7));post.awake(awake);
      if(mouse&&!pointers.size&&(state==='field'||state==='hold')&&!strap.moving&&clock-aimed>.07){aimed=clock;hover=choose(mouse.x,mouse.y,t,9,memory?held.u:null);}
      else if(!mouse)hover=null;
      canvas.style.cursor=hover?'pointer':pointers.size?'grabbing':'grab';
      const pulse=.8+.2*Math.sin(clock*4);
      holo.hide();mark.hide();other.hide();line.hide();
      const part=s=>s&&{q:s.g.q,offset:s.g.offset,ids:s.ids};
      if(held&&!memory){
        const near=1-smoothstep(tau,held.die+wake,held.die+26);
        holo.show(held.u,held.home,{color:held.u.f.light,power:.2+.5*near,fill:.03,scan:.55,time:clock});
        mark.show(held.u,held.u,{color:'#cfe8ff',power:.32+.1*pulse,fill:.02,part:part(held)});
        line.show(held.path,tau,'#a9d4ff',height(),1);
        const k=held.knocks.find(k=>Math.abs(k.t-tau)<1.1);
        if(k&&k.u.model)other.show(k.u,{pos:k.pos,rot:k.rot},{color:'#ffc27a',power:.75*(1-Math.abs(k.t-tau)/1.1),fill:.04,scan:.3,time:clock,part:k.whole?null:k.q?{q:k.q,offset:k.offset,ids:k.ids??=k.u.breakup.host.flatMap((h,i)=>h===k.part?[i]:[])}:null});
      }
      const seen=memory?suspect:null;
      if(seen&&(t<=seen.u.die)===!seen.s)mark.show(seen.u,seen.u,{color:'#ffb45e',power:.85*pulse,fill:.05,part:part(seen.s)});
      if(hover&&hover.u!==seen?.u&&hover.s!==held&&(t<=hover.u.die)===!hover.s)other.show(hover.u,hover.u,{color:'#d8ecff',power:.4,fill:.03,part:part(hover.s)});
    },
    sound(old,viewer,dt,low){
      noise.field(!memory&&state!=='film'&&state!=='intro');
      const s=film&&file.film[film.shot];
      if(playing||s&&s.speed<2)audio.update(old<t&&t-old<1?old:t,t,viewer,dt,'free',low);
    },
    update(){
      if(state==='intro')return overlay();
      overlay();
      const left=book.left;
      if(state==='film'){$('.caption time').textContent=stamp(t);return;}
      const reel=$('.reel strong'),text=stamp(left);
      if(reel.textContent!==text){reel.textContent=text;$('.reel b').style.transform='scaleX('+(left/file.limit).toFixed(4)+')';$('.reel').classList.toggle('low',left<30);}
      if(!held)return;
      const fine=memory,label=stamp(tau,fine);
      if($('.strip time').textContent!==label)$('.strip time').textContent=label;
      const c=$('.strip canvas');c.setAttribute('aria-valuemin',held.from.toFixed(0));c.setAttribute('aria-valuemax',still);c.setAttribute('aria-valuenow',tau.toFixed(1));c.setAttribute('aria-valuetext',label);
      const known=book.remembered(held);
      strap.draw(tau,{known,limit:book.reach(held,still,held.from),marks:held.knocks.filter(k=>k.t>=known).map(k=>({t:k.t,text:settled(k.u)?name(k.u):''})),
        labels:{loss:ui.loss,now:ui.now}});
    }
  };
}
