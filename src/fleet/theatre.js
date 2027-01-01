import * as T from 'three';
import {vec,stepWorld,smoothstep,clamp} from '../world.js';
import {noiseMap} from '../sky.js';
import {firmament,lightOf} from './heavens.js';
import {metalAtlas} from '../armour.js';
import {plating,mirror} from '../realism.js';
import {viewBounds} from '../instances.js';
import {armada} from '../ships.js';
import {effects} from '../effects.js';
import {cinema,director} from '../cinema.js';
import {soundscape} from '../sound.js';
import {fieldDuration} from '../gravity.js';
import {prepareFire} from '../fireControl.js';
import {flight} from '../flight.js';
import {stage,firstTear,openAt} from './stage.js';
import {demo} from './demo.js';
import {terrain} from './terrain.js';
import {nerves} from './nerves.js';
import {handSounds} from './sounds.js';

// Plays a fought battle on a canvas with Armada's renderer. The stick and the
// two buttons fly the camera on a touch screen.
export function theatre(canvas,{stick,up,down}){
  const small=matchMedia('(pointer:coarse)').matches||innerWidth<700;
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});
  if(!gl)throw Error('This game needs WebGL 2.');
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:false});
  renderer.info.autoReset=false;
  const scene=new T.Scene(),eye=new T.PerspectiveCamera(49,1,.16,9000);
  const post=cinema(renderer,true),noise=noiseMap(),atlas=metalAtlas(),plates={...plating(renderer,noise,small),small},bounds=viewBounds(),dome=firmament(renderer,noise,{small});
  const audio=soundscape();
  let w,sky,ships,fx,dir,net,shown=null,loads=0,t=0,prev=0,scale=1,fullHeight=2,rate=1,running=false,paused=false,free=false,timing=0,frames=0,slow=0,fast=0,warm=4;
  function fly(on){
    if(free===on)return;
    free=on;pilot.clear(!on);
    if(on)pilot.take();else pilot.leave();
    api.onfly?.(on);
  }
  function hold(on){
    if(paused===on||!running)return;
    paused=on;audio.pause(on||document.hidden);api.onpause?.(on);
  }
  // Dragging the picture is enough to take the camera, also while it stands still.
  const pilot=flight({eye,canvas,joystick:stick,rise:[[up,1],[down,-1]],isFree:()=>free,release:()=>fly(true),
    actions:{director:()=>fly(false),swap:()=>fly(!free),next(){},
      // A tap on a ship follows it, a tap beside it gives the camera back.
      tap(u){if(shown||!running)return;if(!u){if(pilot.ship)fly(false);}else if(u!==pilot.ship)pilot.focus(u);},pause:()=>hold(!paused)},say:(what,x)=>api.onsay?.(what,x)});
  function resize(){
    const width=canvas.clientWidth||innerWidth,height=canvas.clientHeight||innerHeight;
    const base=Math.min(devicePixelRatio,small?1.5:1.55,Math.sqrt((small?1.22e6:3.74e6)/(width*height)));
    eye.aspect=width/height;eye.updateProjectionMatrix();
    fullHeight=Math.max(2,Math.round(height*base*scale));
    post.resize(Math.max(2,Math.round(width*base*scale)),fullHeight,!small&&scale>.9);
  }
  function adapt(dt){
    if(document.hidden||dt<=0)return;
    if(warm>0){warm--;return;}
    timing+=Math.min(.55,dt);frames++;
    if(timing<1.2)return;
    const average=frames/timing;frames=timing=0;
    slow=average<50?slow+1:0;fast=average>56?fast+1:0;
    let next=scale;
    if(slow>=2||average<24)next=Math.max(.45,scale*(average<35?.73:.88));
    if(fast>=7)next=Math.min(1,scale+.06);
    if(next!==scale){scale=next;slow=fast=0;resize();}
  }
  const pause=()=>new Promise(done=>setTimeout(done,0));
  function clear(){loads++;shown=null;sky?.dispose();ships?.dispose();fx?.dispose();net?.dispose();w?.terrain?.dispose();sky=ships=fx=net=w=null;}
  // Between the steps the page gets to draw its own animation.
  // Another load, or a stop, ends the one that is under way: it gives nothing.
  async function load(record,step=()=>{},seed,single){
    running=false;clear();const mine=loads;
    const world=stage(record,seed);if(single?.record)lively(world,single);step(.15);await pause();if(mine!==loads)return;
    await dome.warm(world.sky,pause);if(mine!==loads)return;
    sky=dome.create(scene,world.sky,mirror,innerWidth>innerHeight);world.sun=sky.h.sun;world.light={...lightOf(sky.h),around:sky.around.texture};step(.3);await pause();if(mine!==loads)return;
    ships=armada(scene,world,renderer,noise,atlas,bounds,plates);step(.7);await pause();if(mine!==loads)return;
    fx=effects(scene,world,noise,small,bounds,true);
    prepareFire(world,0);step(.85);await pause();if(mine!==loads)return;
    if(!single){dir=director(world);audio.battle(world);world.terrain=terrain(scene,world,small,noise,dir);}
    w=world;t=0;warm=4;paused=false;pilot.battle(world);fly(false);timing=frames=0;resize();
    if(single)(single.record?perform:present)(single);
    draw(0,0);step(1);
    return world;
  }
  // How far away the camera is depends on the shape of the picture, which
  // changes when the phone is turned.
  function fitTo(reach){shown.reach=reach;return shown.far=reach();}
  function refit(){if(!shown?.reach)return;const was=shown.far;pilot.reframe(fitTo(shown.reach)/was);}
  // One ship, or the first craft of a wing, on its own. Drag turns it, pinch
  // and the wheel bring it closer.
  function present(u){
    const craft=u.wing?u.squad.members[0]:u.ship;
    shown={craft,own:new Set(u.wing?u.squad.members:[craft]),still:true};
    t=(u.wing?craft.arrive:craft.arrive)+5;pilot.time(t);
    const reach=()=>craft.length*(u.wing?3.4:1.25*(1+(craft.rend?.longer??0)))/(.35+.65*Math.min(1,eye.aspect))+(u.wing?2:6);
    pilot.room={left:0,right:0,top:0,bottom:0};
    pilot.orbit(craft,fitTo(reach),u.wing?.7:u.side?-2.2:.95,.42);
  }
  // A module at work, over and over. Everything that takes part fits in the
  // picture, seen from behind the ship that has it.
  function lively(world,d){for(const [u,end,side] of d.dodges)u.ship.maneuver.dodges.push({end:end+openAt,side,evasion:vec(0,side*15,side*9)});}
  function perform(d){
    const from=openAt+d.from,until=from+d.length,on=(d.on??d.units.filter(u=>!u.wing)).map(u=>u.ship),focus={pos:vec(),rot:eye.quaternion.clone(),f:w.fleets[0],arrive:0,die:Infinity};
    // Bow and stern of every one of them, as the camera sees them on its way
    // from side to side.
    const turn=new T.Quaternion().setFromEuler(new T.Euler(-d.pitch,d.yaw,0,'YXZ')),back=turn.clone().invert(),ends=[],box=new T.Box3(),sway=d.turn?Math.PI/2:.09*d.length/(2*Math.PI);
    for(const at of [from,(from+until)/2]){stepWorld(w,at);for(const u of on)for(const x of [-.52,.52])ends.push(vec(x*u.length,0,0).applyQuaternion(u.rot).add(u.pos).applyQuaternion(back));}
    box.setFromPoints(ends).getCenter(focus.pos);
    const tan=Math.tan(eye.fov*Math.PI/360),p=vec(),aside=new T.Quaternion(),middle=focus.pos.clone();
    const reach=()=>{let far=0;
    for(const a of [-sway,0,sway]){
      aside.setFromEuler(new T.Euler(-d.pitch,d.yaw+a,0,'YXZ')).invert().multiply(turn);
      for(const e of ends){p.copy(e).sub(middle).applyQuaternion(aside);far=Math.max(far,p.z+Math.max(Math.abs(p.x)/(tan*eye.aspect*.93),(Math.abs(p.y)+9)/(tan*.7)));}
    }
    far*=d.far;focus.length=far*.35;return far;};
    focus.pos.applyQuaternion(turn);
    shown={craft:focus,own:new Set([...w.ships,...w.fighters]),still:true,d,from,until};
    if(d.net)net=nerves(scene,on[0]);
    t=from;pilot.time(t);pilot.room={left:0,right:0,top:.1,bottom:0};
    pilot.orbit(focus,fitTo(reach),d.yaw,d.pitch);
  }
  const nowhere=vec(0,-9e4,0);
  function draw(old,dt){
    stepWorld(w,t);prepareFire(w,t);
    if(shown){
      for(const u of [...w.ships,...w.fighters])if(!shown.own.has(u))u.pos.copy(nowhere);
      if(pilot.dragging)shown.still=false;
      if(shown.still)pilot.angles.y+=dt*(shown.d&&!shown.d.turn?.09*Math.cos((t-shown.from)/(shown.until-shown.from)*2*Math.PI):.16);
    }
    pilot.time(t);
    let mode='free';
    if(api.pin){api.pin(eye,t,w);mode='pin';}
    else{if(!shown)pilot.pad(dt);if(free)pilot.fly(dt);else mode=dir.update(eye,t);}
    eye.updateWorldMatrix(true,false);
    bounds.update(eye,fullHeight);
    const low=scale<.83||small;
    renderer.info.reset();
    sky.update(t);
    const flashes=fx.update(t,eye,fullHeight,low,false);
    ships.update(t,false,flashes,eye,fullHeight,low);net?.update(t,fullHeight);w.terrain?.draw(t,flashes,eye,fullHeight,bounds);
    if(dt&&!paused&&!shown)audio.update(old,t,eye,dt,mode,low);
    post.render(scene,eye,w.sun,shown?.d?smoothstep(t,shown.from,shown.from+.35)*smoothstep(shown.until-t,0,.35):smoothstep(t,0,.35),
      w.wells.filter(field=>t>=field.t&&t<field.t+fieldDuration),flashes,t,fx.shockwave,ships.cloaks,w.fleets.map(f=>f.color));
    api.mode=mode;
  }
  function frame(now){
    if(!running)return;
    requestAnimationFrame(frame);
    const elapsed=prev?Math.max(0,(now-prev)/1000):0;prev=now;
    adapt(elapsed);
    const old=t,dt=Math.min(.25,elapsed);
    // Twice the speed is for the fight. A flagship falls at its own pace.
    if(shown?.d){t+=dt;if(t>=shown.until)t=shown.from;}
    else if(shown){t+=dt;if(t>90)t=shown.craft.arrive+5;}
    else if(!paused)t=Math.min(w.end+30,t+dt*(t<w.finale-.4?rate:1)*dir.speed(t));
    draw(old,dt);
    api.onframe?.(t,w,eye);
  }
  addEventListener('resize',()=>{if(w){sky.turn(innerWidth>innerHeight);resize();refit();if(paused)draw(t,0);}});
  document.addEventListener('visibilitychange',()=>{prev=0;audio.pause(document.hidden||!running||paused||!!shown);});
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();running=false;api.onlost?.();});
  // A ship to look at, from the units of a fleet that has not fought.
  async function exhibit(u,units,fleets){
    const flags=units.filter(v=>v.row==='flag'&&!v.wing);
    const record={units:u.wing?[...flags,u]:[u],fleets,events:[],marks:[],welds:[],winner:0,t:140,shown:u};
    if(!await load(record,undefined,'5-dock',u))return false;
    running=true;prev=0;requestAnimationFrame(frame);return true;
  }
  // A module that shows what it does. Gives the scene it plays.
  async function explain(kind,level){
    const d=demo(kind,level);
    if(!await load(d.record,undefined,'5-dock',d))return null;
    running=true;prev=0;requestAnimationFrame(frame);return d;
  }
  const api={load,exhibit,explain,audio,sounds:handSounds(),eye,renderer,scene,pilot,fly,hold,mode:'',
    play(){running=true;paused=false;prev=0;audio.pause(false);requestAnimationFrame(frame);},
    stop(){running=paused=false;pilot.clear();audio.pause(true);clear();},
    seek(at){t=clamp(at,0,w.end);audio.seek(t);},
    show(at){t=at;draw(at,0);},
    rate(v){rate=v;},
    get t(){return t;},get paused(){return paused;},get free(){return free;},get world(){return w;},get tear(){return firstTear(w);},get director(){return dir;},get scale(){return scale;}};
  return api;
}
