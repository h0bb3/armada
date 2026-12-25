import {Vector3,Quaternion} from 'three';
import {clamp,smoothstep,lerp,driftShip,warpDuration} from '../world.js';
import {fired,muzzle,aimAt} from '../fireControl.js';
import {movePart} from '../fracture.js';
import {cases,christen} from './cases.js';
import {sections,carried,apart} from './sections.js';
import {ghost} from './ghost.js';
import {noises} from './noises.js';
import {picker} from './pick.js';
import {ui,loss,questions,wrong,captions,verdict,away} from './words.js';
import css from './inquest.css';

// The Wreckage Remembers. The player sees a ship die, turns back time until it is
// whole again, and points at what did it. Every answer is the thread to
// the next question, so the whole case is one way back.
//
// intro: the ship while it still flies. loss: it dies. after: time runs on until
// only wreckage is left. rewind: the player holds a button, and time runs back.
// watch: the last seconds in slow motion, over and over, until the player stops
// time to look around. found: the answer.
// film: the chain in the order in which it happened. end.
export const caseFile=id=>cases[id];
const paths={
  mute:'M11 4 5 9H2v6h3l6 5z M16 9l6 6m0-6-6 6',sound:'M11 4 5 9H2v6h3l6 5z M15 8q4 4 0 8 M18 5q7 7 0 14',
  full:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',back:'M11 5 3 12l8 7Z M21 5l-8 7 8 7Z',stop:'M7 5h4v14H7Z M14 5h4v14h-4Z',go:'M7 4l13 8-13 8Z',
  share:'M12 15V3M8 7l4-4 4 4M5 11v9h14v-9'
};
const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[name]+'"/></svg>';
const page=v=>`
<header><div class="tools"><button class="sound" aria-pressed="false">${icon('mute')}</button><button class="full" aria-label="${ui.full}" title="${ui.full}">${icon('full')}</button></div></header>
<div class="marks"></div>
<h1 class="goal" hidden></h1>
<footer hidden>
  <p class="line" role="status"></p>
  <button class="back">${icon('back')}<span>${ui.back}</span></button>
  <button class="stop"></button>
  <p class="when"><strong></strong> <span></span></p>
</footer>
<div class="card intro"><h1>${ui.title}</h1><p>${ui.why(v)}</p><div><button class="go">${ui.begin}</button><small>${ui.bestSound}</small></div></div>
<div class="card found" hidden role="status"><h2></h2><p></p><div><button class="go"></button></div></div>
<div class="caption" hidden><time></time><p></p><button>${ui.skip}</button></div>
<div class="card end" hidden><h1>${verdict.head}</h1><p class="score"></p><p class="body"></p><ol></ol><div><button class="go again">${ui.again}</button><button class="go share">${icon('share')}<span>${ui.share}</span></button><a class="whole">${ui.whole}</a></div></div>
<i class="ripple"></i><div class="note" role="status"></div><div class="veil"></div>`;

const vec=(x=0,y=0,z=0)=>new Vector3(x,y,z);
export function inquest({eye,scene,canvas,touch,audio,post,file}){
  const still=file.still,steps=file.steps;
  const root=document.createElement('div'),style=document.createElement('style');
  root.id='inquest';style.textContent=css;
  document.head.append(style);document.body.append(root);document.body.classList.add('inquest');
  document.title=ui.title;
  document.querySelector('#splash span').textContent=ui.title;
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,$=s=>root.querySelector(s);
  let w,ships,names,wrecks,choose,by,noise,n;
  let state='intro',step=0,held=null,t=file.loss.from,clock=0;
  let key=0,pace=0,pressed=0,laps=0,watched=0,missed=0,misses=0,hinted=false,film=null,halted=false,picked=false;
  let suspect=null,flash=0,hover=null,said='',saidUntil=0,told='';
  let speed=0,last=t,lastTick=0;
  const mark=ghost(scene),other=ghost(scene),trace=ghost(scene,true);
  // Camera: a point to look at, and a place on a sphere around it.
  const focus=vec(),want=vec(),spot=vec(),spare=vec(),field=vec(),dir=vec(),side=vec(),up=vec(0,1,0);
  let yaw=0,pitch=0,far=200,wide=250,room=1,zoom=1,raise=.07,spinYaw=0,spinPitch=0,snap=true,lead=null;

  const name=u=>names.get(u),quest=()=>steps[Math.min(step,steps.length-1)],subject=()=>by.get(quest().subject),victim=()=>by.get(file.victim);
  const piece=(u,part)=>wrecks.get(u).find(s=>s.g.id===part);
  let noteTimer;
  function note(text,ms=4200){
    clearTimeout(noteTimer);$('.note').textContent=text;$('.note').classList.add('show');
    noteTimer=setTimeout(()=>$('.note').classList.remove('show'),ms);
  }
  // A line that takes the place of the instruction for a while.
  function say(text,seconds){said=text;saidUntil=clock+seconds;guide();}
  function veil(strength=.6){
    const v=$('.veil');v.style.transition='none';v.style.opacity=calm?strength*.3:strength;v.offsetWidth;
    v.style.transition='opacity .55s ease-out';v.style.opacity=0;
  }

  function begin(world,fleet){
    w=world;ships=fleet;by=new Map(w.ships.map(u=>[u.id,u]));names=christen(w,file.names);
    wrecks=new Map();
    for(const u of w.kills)if(u.rank&&u.breakup.host)wrecks.set(u,sections(u).map(s=>Object.assign(s,{set:new Set(s.ids)})));
    n={victim:name(victim()),ram:name(by.get(steps[2].subject)),wall:name(by.get(steps[1].answer)),gun:name(by.get(steps[2].answer))};
    choose=picker(eye,w,wrecks);noise=noises(audio);
    // The card says it from now on.
    document.querySelector('#splash span').textContent='';
    root.innerHTML=page(n.victim);bind();reset('intro');
  }
  function reset(to){
    step=misses=0;film=null;t=to==='intro'?file.loss.from-3:file.loss.from;zoom=file.loss.zoom;
    [yaw,pitch]=file.loss.view;spinYaw=spinPitch=0;lead=null;snap=true;
    held=piece(victim(),steps[0].part);enter(to);
  }
  function enter(to){
    state=to;said='';told='';key=pace=0;suspect=hover=null;halted=picked=false;
    if(to==='after'||to==='rewind')steer(quest(),false);
    if(to==='loss')audio.seek(t);
    if(to==='watch'){laps=watched=missed=0;hinted=false;t=quest().from;audio.seek(t);steer(quest());}
    if(to==='found'){audio.seek(t);$('.found .go').textContent=questions[quest().key].next;}
    refresh();
    if(to==='found')$('.found .go').focus({preventScroll:true});
    if(to==='rewind')$('.back').focus({preventScroll:true});
    if(to==='watch')$('.stop').focus({preventScroll:true});
  }
  const near=y=>{const turn=(y-yaw)%(2*Math.PI);return yaw+(turn>Math.PI?turn-2*Math.PI:turn<-Math.PI?turn+2*Math.PI:turn);};
  // Turn towards the side that the moment can be seen from, the short way.
  const narrow=()=>eye.aspect<.8;
  function steer({view:[y,p],zoom:z=1},close=true){lead={yaw:near(y),pitch:p};zoom=close&&narrow()?z:1;}

  // What the player points at in the slow motion is the answer.
  function answer(c){
    if(state!=='watch'||!c)return;
    picked=false;
    const q=quest(),v=subject(),u=c.u;
    if(u.id===q.answer&&(q.shard==null||!c.s||c.s.g.id===q.shard)){
      noise.right();enter('found');
      suspect={u,s:q.shard==null?null:piece(u,q.shard)};
      const [head,text]=questions[q.key].found(n);
      $('.found h2').textContent=head;$('.found p').textContent=text;
      // The gun may be far away. Look along the shot until it stands behind the hull.
      if(q.key==='helm'){const e=w.events.find(e=>e.kill&&e.target===v);t=q.show;driftShip(v,t);driftShip(u,t);along(ends(e));}
      return;
    }
    noise.wrong();suspect=c;flash=clock+2.6;
    if(u!==v){misses++;if(++missed>1)hint();}
    say(alibi(u,v,q,c.s),4.6);
  }
  // The ring is no help outside the picture. Turn back to where it can be seen.
  function hint(){hinted=true;steer(quest());}
  function solve(){const q=quest(),u=by.get(q.answer);answer({u,s:q.shard==null?null:piece(u,q.shard)});}
  // Why it was not that one, from the battle's own record.
  function alibi(u,v,q,s){
    if(u===v)return wrong.own(name(v));
    if(u.id===q.answer&&s)return wrong.piece(name(u),away(apart(s,v,q.at,t)));
    const hits=w.events.filter(e=>e.gun===u&&e.target===v&&e.hit&&!e.blocked&&e.end>v.die-20&&e.end<=v.die);
    if(q.key==='helm'){
      if(hits.some(e=>e.end>q.at+.05))return wrong.late(name(u),name(v));
      if(hits.length)return wrong.shield(name(u),name(v));
    }else if(hits.length)return wrong.held(name(u),name(v));
    driftShip(u,q.at);driftShip(v,q.at);
    const d=away(u.pos.distanceTo(v.pos));
    driftShip(u,t);driftShip(v,t);
    return wrong.far(name(u),name(v),d);
  }
  function onward(){
    if(state!=='found')return;
    if(++step>=steps.length){roll();return;}
    const q=quest();held=piece(by.get(q.subject),q.part);enter('rewind');
  }

  // The chain once more, in the order in which it happened.
  function roll(){step=steps.length;held=null;film={shot:-1};state='film';suspect=hover=null;cut();refresh();}
  function cut(){
    film.shot++;
    const s=file.film[film.shot];
    if(!s){finish();return;}
    t=s.from;film.on=0;snap=true;audio.seek(t);veil(film.shot?.8:.9);
    $('.caption p').textContent=captions[s.key](n);
  }
  function finish(){
    held=film=null;step=steps.length;t=still;audio.seek(still);[yaw,pitch]=file.open;spinYaw=spinPitch=0;lead=null;zoom=1;snap=true;veil(.8);overlook();
    $('.end .score').textContent=verdict.score(misses);$('.end .body').textContent=verdict.body(n);
    $('.end ol').replaceChildren(...[...steps].reverse().map((q,i)=>{
      const li=document.createElement('li'),time=document.createElement('time');
      time.textContent=moment(q.at)[0]+' before';li.append(time,captions[['shot','crash','end'][i]](n).replace(/^Then it/,'A piece of the '+n.ram));return li;
    }));
    $('.end .whole').href=new URL('./?seed='+file.seed,import.meta.url);
    enter('end');
  }
  // What is left of the victim, from where its larger parts can be told apart.
  function overlook(){
    const u=victim();driftShip(u,still);
    const parts=wrecks.get(u).filter(s=>s.witness).map(s=>{movePart(s.g,still-u.die);return carried(s,s.mid,vec());});
    let best=Infinity;
    for(const p of parts){
      const d=parts.map(q=>q.distanceTo(p)).sort((a,b)=>a-b)[Math.min(parts.length-1,Math.ceil(parts.length*.55))];
      if(d<best){best=d;field.copy(p);}
    }
    wide=clamp(best*1.35,110,420);
  }
  function filmCamera(dt){
    const s=file.film[film.shot],age=film.on,ram=by.get(steps[2].subject),gun=by.get(steps[2].answer),wall=by.get(steps[1].answer),v=victim();
    const tall=Math.max(1,1.15/eye.aspect);
    if(s.key==='shot'){
      dir.subVectors(ram.pos,gun.pos).normalize();side.crossVectors(dir,up).normalize();
      eye.position.copy(ram.pos).addScaledVector(dir,(82-3*age)*tall).addScaledVector(side,34).addScaledVector(up,20);
      want.lerpVectors(ram.pos,gun.pos,.12);
    }else if(s.key==='drift'){
      const g=piece(ram,file.shard);
      carried(g,g.mid,want);
      dir.subVectors(v.pos,want).normalize();side.crossVectors(dir,up).normalize();
      const d=34*Math.min(tall,1.6);
      eye.position.copy(want).addScaledVector(dir,-d*.7).addScaledVector(side,d*.5).addScaledVector(up,d*.6);
    }else{
      // From the side that the player knows it from.
      const last=s.key==='end',[y,p]=steps[last?0:1].view,a=y-.12+age*.045;
      if(last)want.copy(v.pos);else want.lerpVectors(ram.pos,wall.pos,.4);
      eye.position.set(Math.sin(a)*Math.cos(p),Math.sin(p),Math.cos(a)*Math.cos(p)).multiplyScalar(last?v.length*1.9*(narrow()?1.4:1):112*Math.min(tall,1.7)).add(want);
    }
    if(snap||s.key==='drift'){focus.copy(want);snap=false;}else focus.lerp(want,1-Math.exp(-dt*7));
    eye.lookAt(focus);
  }

  // Time is told from the loss of the ship that the case is about.
  function moment(at){
    const d=at-victim().die,a=Math.abs(d);
    return [(a<9.95?a.toFixed(1):Math.round(a))+' s',d>=0?ui.after(n.victim):ui.before(n.victim)];
  }
  function refresh(){
    if(!w)return;
    root.dataset.state=state;
    for(const [s,on] of [['.intro',state==='intro'],['.found',state==='found'],['.caption',state==='film'],['.end',state==='end'],
      ['footer',state==='loss'||state==='after'||state==='rewind'||state==='watch'],['.goal',state==='rewind'||state==='watch'||state==='found'],
      ['.back',state==='rewind'],['.stop',state==='watch'],['.when',state==='after'||state==='rewind'||state==='watch']])$(s).hidden=!on;
    $('.goal').textContent=questions[quest().key].goal(n);
    told='';halt();guide();
  }
  // Stop time in the slow motion, or let it run on from the same moment.
  function halt(on=halted){
    if(on!==halted){
      halted=on;
      // A name chosen with the keys belongs to the moment it was chosen in.
      if(picked&&!on){suspect=null;picked=false;said='';}
      else if(said===ui.look)said='';
      if(on&&!(said&&clock<saidUntil))say(ui.look,3.5);
    }
    const b=$('.stop');b.innerHTML=icon(halted?'go':'stop')+'<span>'+(halted?ui.run:ui.stop)+'</span>';
  }
  // One line of text, for what is on the screen right now.
  function guide(){
    const q=questions[quest().key],die=victim().die;
    const text=clock<saidUntil&&said?said:state==='loss'?(t<die-.15?loss.alive(n.victim):t>die+.7?loss.gone:''):
      state==='after'?loss.wreck:state==='rewind'?(t<held.die-.4&&q.near?q.near(n):q.back(n)):state==='watch'?hinted?ui.here(touch):q.watch(n,touch):'';
    if(text===told)return;
    told=text;$('.line').textContent=text;
  }

  // Pointers on the picture: one turns the view, two change the distance.
  const pointers=new Map();
  let pinch=0,moved=0,down=0,aimed=0,mouse=null;
  function target(x,y,slack){
    const v=subject(),hit=choose(x,y,t,slack,v),ray=(!hit||hit.u===v)&&shot(x,y,slack+8);
    return ray?{u:ray.e.gun===v?ray.e.target:ray.e.gun,s:null}:hit;
  }
  // Every tap leaves a mark, and the picture points out the next step.
  function tap(x,y,slack){
    ripple(x,y);
    if(state==='watch'){
      // The ring is a promise: anything inside it counts. Where a beam lands is as
      // good an answer as the beam, also in the moment after it went out. And the first
      // target of all moves, so it need not be hit exactly.
      const q=quest(),r=(hinted||q.key==='helm'||q.lit)&&ring().project(eye);
      if(r&&r.z<1&&Math.hypot((r.x*.5+.5)*innerWidth-x,(.5-r.y*.5)*innerHeight-y)<44){solve();return;}
      const c=target(x,y,slack);
      if(c)answer(c);else {noise.tick(true);say(halted?ui.elsewhere:ui.nothing,2.6);nudge('.line');}
    }
    else if(state==='loss'||state==='after'){say(ui.wait,1.6);nudge('.line');}
    else nudge({intro:'.intro .go',rewind:'.back',found:'.found .go',film:'.caption button',end:'.again'}[state]);
  }
  function nudge(s='.back'){const b=$(s);if(!b)return;b.classList.remove('nudge');b.offsetWidth;b.classList.add('nudge');}
  // Shows that a tap was felt, and where.
  function ripple(x,y){
    const r=$('.ripple');r.style.left=x+'px';r.style.top=y+'px';r.classList.remove('on');r.offsetWidth;r.classList.add('on');
  }
  function press(on){
    if(on){if(state!=='rewind'||key)return;key=1;pressed=clock;noise.take();$('.back').classList.add('on');return;}
    if(!key)return;
    key=0;$('.back').classList.remove('on');
    if(state==='rewind'&&clock-pressed<.4){say(ui.keep,2.4);nudge();}
  }
  function bind(){
    const go=(s,f)=>{$(s).onclick=f;};
    go('.intro .go',async()=>{
      enter('loss');canvas.focus({preventScroll:true});
      if(audio.status()==='off')await sound();
    });
    // The finger that turned back time is lifted where this button has just appeared.
    // Only a press that began here counts, or one without a pointer.
    let armed=false;
    $('.stop').addEventListener('pointerdown',()=>{armed=true;});
    go('.stop',e=>{if(armed||!e.detail)halt(!halted);armed=false;});
    go('.found .go',onward);go('.caption button',finish);go('.again',()=>{veil(.8);reset('loss');});
    go('.share',async()=>{
      const url=new URL('./',import.meta.url).href,text=ui.dare(n.victim);
      if(touch&&navigator.share)try{await navigator.share({title:ui.title,text,url});return;}catch(e){if(e.name==='AbortError')return;}
      try{await navigator.clipboard.writeText(url);note(ui.copied);}catch{note(url,9000);}
    });
    go('.sound',sound);go('.full',()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{}));
    if(!document.documentElement.requestFullscreen)$('.full').hidden=true;
    const b=$('.back');
    b.addEventListener('pointerdown',e=>{if(e.button)return;b.setPointerCapture(e.pointerId);press(true);});
    for(const type of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(type,()=>press(false));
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
    if(e.type==='pointerup'&&moved<=6&&performance.now()-down<600)tap(e.clientX,e.clientY,e.pointerType==='mouse'?9:22);
    pinch=0;
  };
  canvas.addEventListener('pointerup',lift);canvas.addEventListener('pointercancel',lift);
  canvas.addEventListener('pointerleave',()=>{mouse=null;hover=null;});
  canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(clamp(e.deltaY*(e.deltaMode?18:1),-160,160)*.0011),.3,6);},{passive:false});
  document.addEventListener('contextmenu',e=>e.preventDefault());
  const other_button=e=>e.target.matches?.('button:not(.back,.stop),a');
  addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    if(state==='rewind'&&(e.key===' '||e.key==='ArrowLeft'||e.key==='Enter')&&!other_button(e)){e.preventDefault();if(!e.repeat)press(true);}
    // A key may still be down from turning back time. That is no new press.
    else if(state==='watch'&&e.key.startsWith('Arrow')){e.preventDefault();if(!e.repeat)cycle(e.key==='ArrowRight'||e.key==='ArrowUp'?1:-1);}
    else if(state==='watch'&&(e.key==='Enter'||e.key===' ')&&!other_button(e)){
      e.preventDefault();if(e.repeat)return;
      if(e.key==='Enter'&&picked)answer(suspect);else if(e.key===' '||e.target===$('.stop'))halt(!halted);
    }
  });
  addEventListener('keyup',e=>{if(e.key===' '||e.key==='ArrowLeft'||e.key==='Enter')press(false);});
  addEventListener('blur',()=>press(false));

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
  // Put the gun of a shot behind the ship in the middle of the picture.
  function along(hit){
    dir.subVectors(hit.from,focus).normalize();
    lead={yaw:near(Math.atan2(-dir.x,-dir.z)),pitch:clamp(Math.asin(-dir.y)+.2,-1.2,1.2),rate:2.2};zoom=narrow()?1.6:1.15;
  }
  // Step through suspects without a pointer: what is in the picture, nearest
  // first, and then whoever fires at the ship from outside it.
  function cycle(way){
    const v=subject(),seen=new Map();
    for(const h of hulls().sort((a,b)=>a.p.distanceTo(focus)-b.p.distanceTo(focus))){
      spare.copy(h.p).project(eye);
      if(h.u!==v&&!seen.has(h.u)&&spare.z<1&&Math.abs(spare.x)<.95&&Math.abs(spare.y)<.9)seen.set(h.u,h);
    }
    const list=[...seen.values()].slice(0,10);
    for(const e of flying())if(e.target===v&&!list.some(h=>h.u===e.gun))list.push({u:e.gun,s:null});
    if(!list.length)return;
    const i=list.findIndex(h=>h.u===suspect?.u),h=list[i<0?(way>0?0:list.length-1):(i+way+list.length)%list.length];
    // Time stops, so that the name is still true when the answer is given.
    suspect={u:h.u,s:h.s};picked=true;flash=Infinity;halt(true);$('.stop').focus({preventScroll:true});noise.tick(true);say('The '+name(h.u)+'? Press Enter.',Infinity);
  }

  // Signs in the picture. A name hangs under its ship, a ring says where to look.
  const tags=[];
  function tag(i,p,text,kind){
    let el=tags[i];
    if(!el||!el.isConnected){el=tags[i]=document.createElement('div');el.append(document.createElement('i'),document.createElement('span'));$('.marks').append(el);}
    spare.copy(p).project(eye);
    const x=(spare.x*.5+.5)*innerWidth,row=kind!=='ring'&&!$('footer').hidden&&$('.line').getBoundingClientRect();
    let y=(.5-spare.y*.5)*innerHeight;
    // A name stays clear of the line of text, or gives way to it.
    const low=row&&row.width&&Math.abs(x-innerWidth/2)<row.width/2+70?y-(row.top-28):0;
    if(low>0)y-=low;
    el.hidden=!(spare.z<1&&x>8&&x<innerWidth-8&&y>8&&y<innerHeight-8&&low<56);if(el.hidden)return;
    el.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)';
    if(el.className!==kind)el.className=kind;
    if(el.lastChild.textContent!==text)el.lastChild.textContent=text;
  }
  // A flagship is flat for its length.
  const below=u=>u.length*(u.rank===4?.2:.36);
  const under=(pos,size)=>want.set(0,-size,0).applyQuaternion(eye.quaternion).add(pos);
  // Where the answer is right now.
  function ring(){
    const q=quest(),a=by.get(q.answer);
    if(q.key==='helm'){return ends(w.events.find(e=>e.kill&&e.target===subject())).to;}
    if(q.shard==null)return a.pos.clone();
    const s=piece(a,q.shard);return carried(s,s.mid,vec());
  }
  function overlay(){
    let i=0;
    if(state==='film'){
      // The same names as in the text below.
      const g=piece(by.get(steps[2].subject),file.shard);
      for(const id of file.film[film.shot].names){const u=by.get(id);if(t<=u.die)tag(i++,under(u.pos,u===victim()?-below(u):below(u)),name(u),'ship');}
      if(file.film[film.shot].key!=='crash'&&t>g.die)tag(i++,under(carried(g,g.mid,vec()),g.reach*.95),ui.piece(name(g.u)),'ship');
    }else if(state==='found'){
      if(suspect&&!suspect.s)tag(i++,under(suspect.u.pos,below(suspect.u)),name(suspect.u),'ship on');
    }else if(held){
      const v=held.u,side=state==='intro'||state==='loss'||quest().over&&state==='watch'?-1:1;
      if(t<=v.die)tag(i++,under(v.pos,v.length*.36*side*Math.min(1,zoom)),name(v),'ship');
      else if(state==='rewind')tag(i++,under(spot,held.reach*1.2),ui.piece(name(v)),'ship');
    }
    const r=state==='watch'&&hinted&&ring();
    if(r){
      // Turned or zoomed away since: bring it back as soon as the player lets go.
      if(!pointers.size){spare.copy(r).project(eye);if(spare.z>1||Math.abs(spare.x)>.9||Math.abs(spare.y)>.85)steer(quest());}
      tag(i++,r,'','ring');
    }
    const show=state==='watch'?suspect&&clock<flash?suspect:hover:null;
    if(show&&show.u!==subject()){
      const p=show.s?carried(show.s,show.s.mid,vec()):show.u.pos;
      tag(i++,under(p,show.s?show.s.reach*.9:show.u.length*.36),name(show.u),'ship'+(show===suspect?' on':''));
    }
    for(;i<tags.length;i++)tags[i].hidden=true;
  }

  return {
    // The parts of the ordinary controls that the film asks for.
    pause(){},track(){return false;},
    battle(){},begin,
    get state(){return {state,step,misses,t,laps,hinted,halted,room,held:held&&[held.u.id,held.g.id],suspect:suspect&&suspect.u.id,line:told};},
    // For tests that play the case without a pointer.
    view(y,p,z=zoom){lead=null;yaw=y;pitch=p;zoom=z;snap=true;},onward,roll,answer:(u,g=null)=>answer({u:by.get(u),s:g==null?null:piece(by.get(u),g)}),solve,
    at(time){t=time;},target(x,y,slack=9){const c=target(x,y,slack);return c&&[c.u.id,c.s?.g.id??null];},
    screen(u,g){const s=g!=null&&piece(by.get(u),g),p=s?carried(s,s.mid,vec()):by.get(u).pos.clone();p.project(eye);return [(p.x*.5+.5)*innerWidth,(.5-p.y*.5)*innerHeight,p.z];},
    time(dt){
      clock+=dt;
      const q=quest(),was=t;
      if(state==='film'){
        const s=file.film[film.shot];
        film.on+=dt;t=Math.min(s.to,t+dt*s.speed);
        if(t>=s.to)cut();
      }else if(state==='intro')t=Math.min(file.loss.from,t+dt*.12);
      else if(state==='loss'){t+=dt;if(t>=file.loss.to){enter('after');pace=1;}}
      else if(state==='after'){
        // Seconds become a rush, and then everything has come to rest.
        pace=lerp(pace,Math.max(1.5,(still-t)*1.7),1-Math.exp(-dt*3));t=Math.min(still,t+pace*dt);
        if(t>=still-.02){t=still;enter('rewind');}
      }else if(state==='rewind'){
        // Fast through the long drift, slow where the pieces come together.
        // When the ship is whole again the button has done its work, and the rest runs by itself.
        const run=key||questions[q.key].near&&t<=held.die-.4,goal=run?clamp((t-q.from)*.55,1.2,9):0;
        pace=lerp(pace,goal,1-Math.exp(-dt*(run?5:9)));if(!run&&pace<.02)pace=0;
        t-=pace*dt;
        if(was>held.die&&t<=held.die){veil(.5);noise.wake();}
        if(t<=q.from){press(false);enter('watch');}
      }else if(state==='watch'&&!halted){
        // Slowest at the very moment that settles it.
        t+=dt*q.speed*(1-.62*Math.exp(-(((t-q.at)/.11)**2)));watched+=dt;if(!hinted&&watched>16)hint();
        if(t>=q.to){t=q.from;laps++;snap=true;veil(.3);audio.seek(t);}
      }else if(state==='found')t+=(q.show-t)*(1-Math.exp(-dt*7));
      return t;
    },
    // After the battle has taken its places.
    pose(dt){
      if(!held)return;
      carried(held,held.mid,spot);
      if(t<=held.die)spot.copy(held.mid).multiplyScalar(held.u.length).applyQuaternion(held.u.rot).add(held.u.pos);
      const back=state==='rewind';speed=lerp(speed,dt?(t-last)/dt:0,.3);last=t;
      noise.drag(back?speed:0,1-smoothstep(t,held.die,held.die+20));
      const tick=Math.floor(t*2);
      if(tick!==lastTick&&back){lastTick=tick;noise.tick(tick%20===0);}
      guide();
    },
    camera(dt){
      if(state==='film'){filmCamera(dt);eye.updateMatrixWorld();return 'free';}
      const idle=state==='intro'||state==='end';
      if(!pointers.size){
        yaw+=spinYaw*dt;pitch=clamp(pitch+spinPitch*dt,-1.35,1.35);spinYaw*=Math.exp(-dt*4);spinPitch*=Math.exp(-dt*4);
        if(idle)yaw+=dt*.012;
        if(lead){const k=1-Math.exp(-dt*(lead.rate??(state==='watch'||state==='found'?1.5:.9)));yaw=lerp(yaw,lead.yaw,k);pitch=lerp(pitch,lead.pitch,k);}
      }
      const tall=Math.max(1,1.05/eye.aspect),cutTo=snap,q=quest();
      let close=wide;
      if(held){
        close=lerp(held.reach*8,held.u.length*2.1,1-smoothstep(t,held.die,held.die+9));
        want.copy(spot);
        // The whole meeting, and not only the ship.
        if(t<held.die||state==='watch'||state==='found')want.copy(held.u.pos).lerp(by.get(q.answer).pos,q.lean??0);
      }else want.copy(field);
      const target=close*tall*zoom;
      if(snap){focus.copy(want);far=target;snap=false;}
      else{
        // A piece in a rush of time is quick to leave the picture.
        focus.lerp(want,1-Math.exp(-dt*(held&&t>held.die?30:7)));
        far=Math.exp(lerp(Math.log(far),Math.log(target),1-Math.exp(-dt*(held?4:2.6))));
      }
      dir.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch));
      const free=clearance(dir,far);
      room=cutTo?free:lerp(room,free,1-Math.exp(-dt*(free<room?26:3)));
      // On its way in or out it may have a hull to cross. Then it jumps.
      if(clearance(dir,far*room)<1)room=free;
      eye.position.copy(focus).addScaledVector(dir,far*room);
      eye.lookAt(focus);
      // The text covers the lower part of the picture.
      // On a phone, upright or on its side, the answer comes from below, and would start behind the pause button.
      raise=lerp(raise,state==='watch'||state==='found'?.13:.07,cutTo?1:1-Math.exp(-dt*3));
      eye.setViewOffset(innerWidth,innerHeight,0,innerHeight*(idle?0:eye.aspect<.8||innerHeight<520?raise:.05),innerWidth,innerHeight);
      return 'free';
    },
    shade(dt){
      // The colours leave the field with the battle, and come back with it.
      post.awake(1-smoothstep(t,victim().die+4,victim().die+30));
      if(state==='watch'&&mouse&&!pointers.size){if(clock-aimed>.07){aimed=clock;hover=target(mouse.x,mouse.y,9);}}else hover=null;
      canvas.style.cursor=hover?'pointer':pointers.size?'grabbing':'grab';
      const q=quest(),pulse=.8+.2*Math.sin(clock*4),part=s=>s&&{q:s.g.q,offset:s.g.offset,ids:s.ids},whole=c=>(t<=c.u.die)===!c.s;
      mark.hide();other.hide();trace.hide();
      // The piece that is followed back to its ship, also behind other hulls.
      if(state==='rewind'&&t>held.die)trace.show(held.u,{color:'#cfe8ff',power:.34,fill:.02,part:part(held)});
      // A dark piece in front of a dark cloud. The first question should not be hard to see.
      if(q.lit&&state==='watch'&&!hover)trace.show(by.get(q.answer),{color:'#cfe8ff',power:.3,fill:.03,part:part(piece(by.get(q.answer),q.shard))});
      if(suspect&&whole(suspect)&&(state==='found'||state==='watch'&&clock<flash))mark.show(suspect.u,{color:state==='found'?'#ffb45e':'#d8ecff',power:.85*pulse,fill:.05,part:part(suspect.s)});
      if(hover&&hover.u!==subject()&&hover.u!==suspect?.u&&whole(hover))other.show(hover.u,{color:'#d8ecff',power:.5,fill:.04,part:part(hover.s)});
    },
    sound(old,viewer,dt,low){
      noise.field(t>victim().die+12);
      const s=film&&file.film[film.shot];
      // The slow motion is heard once. After that it would only be noise.
      if(state==='loss'||state==='watch'&&!laps||s&&s.speed<2)audio.update(old<t&&t-old<1?old:t,t,viewer,dt,'free',low);
    },
    update(){
      overlay();
      if(state==='film'){const text=moment(t)[0]+' '+(t<victim().die?'before':'after');if($('.caption time').textContent!==text)$('.caption time').textContent=text;return;}
      const [a,b]=moment(t);
      if($('.when strong').textContent!==a)$('.when strong').textContent=a;
      if($('.when span').textContent!==b)$('.when span').textContent=b;
    }
  };
}
