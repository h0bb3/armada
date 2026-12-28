import * as T from 'three';
import {makeWorld,stepWorld,nextSeed,smoothstep,clamp} from './world.js';
import {createSky,noiseMap} from './sky.js';
import {readSeed,readTime,readLoop,leftAt,keepMoment,keptMoment} from './links.js';
import {clampLoop,formatLoopSec,stepLoop} from './loop.js';
import {metalAtlas} from './armour.js';
import {plating,mirror} from './realism.js';
import {viewBounds} from './instances.js';
import {armada} from './ships.js';
import {effects} from './effects.js';
import {cinema,director} from './cinema.js';
import {controls} from './controls.js';
import {soundscape} from './sound.js';
import {fieldDuration} from './gravity.js';
import {prepareFire} from './fireControl.js';
import {planAhead,unpack} from './plan.js';

const $=id=>document.getElementById(id);
const query=new URLSearchParams(location.search);
const touch=matchMedia('(pointer:coarse)').matches;
const small=touch||innerWidth<700;
// The first, more colourful look remains for comparison.
const real=query.get('look')!=='classic';
const canvas=$('space'),launching=$('launching');
function fail(message) {
  $('splash').hidden=true;$('hud').hidden=true;
  $('error').hidden=false;$('error').textContent=message;
}
async function start(){
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});
  if(!gl){fail('Armada needs WebGL 2. Enable hardware acceleration or try a different browser.');return;}
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:false});
  renderer.info.autoReset=false;
  renderer.debug.onShaderError=(gl,program,vs,fs)=>{
    const info=[gl.getProgramInfoLog(program),gl.getShaderInfoLog(vs),gl.getShaderInfoLog(fs)].join(' ');
    console.error(info);fail('Unable to render the scene. '+info);
  };
  const scene=new T.Scene(),eye=new T.PerspectiveCamera(49,innerWidth/innerHeight,.16,9000);
  const post=cinema(renderer,real),noise=noiseMap(),atlas=metalAtlas(),plates=real?{...plating(renderer,noise,small),small}:null,bounds=viewBounds();
  const audio=soundscape(), ui=controls({eye,scene,canvas,touch,renderer,audio,next,back,seek,toggle,capture});
  let w,sky,ships,fx,dir,prev=0,scale=1,t=0,paused=false,first=true,mode,frames=0,capturing=false;
  let timing=0,average=0,slow=0,fast=0,fullHeight,warmup=4;
  const manual=query.has('test'),bench=query.has('bench');
  let resumeUntil=0,pin=null,plan,load;
  const stats={};
  // Every battle has its own place in the browser's history. The address
  // of one that is left keeps the moment, so Back returns to it.
  let place=history.state?.place??0,backing=false;
  function resizeFor(s){
    const base=Math.min(devicePixelRatio,small?1.5:1.55,Math.sqrt((small?1.22e6:3.74e6)/(innerWidth*innerHeight)));
    eye.aspect=innerWidth/innerHeight;eye.updateProjectionMatrix();
    fullHeight=Math.max(2,Math.round(innerHeight*base*s));
    if(!renderer.xr.isPresenting)post.resize(Math.max(2,Math.round(innerWidth*base*s)),fullHeight,!small&&s>.9);
  }
  const resize=()=>resizeFor(scale);
  function toggle(value=!paused){
    // Chrome can take a frame to wake the audio clock. Keep the landing
    // frame until then, but never block the battle on a failed device.
    resumeUntil=paused&&!value&&audio.status()!=='off'?performance.now()+500:0;
    paused=value;ui.pause(paused);audio.pause(paused);prev=0;
  }
  function seek(value,showFirstFrame=false){
    t=clamp(value,0,w.end-.01);audio.seek(t);
    if(showFirstFrame)prev=0;
  }
  const activeWells=()=>w.wells.filter(field=>t>=field.t&&t<field.t+fieldDuration);
  function paint(low){
    stepWorld(w,t);
    prepareFire(w,t);
    eye.updateWorldMatrix(true,false);
    bounds.update(eye,fullHeight);
    sky.update(t,false);
    const flashes=fx.update(t,eye,fullHeight,low,false);
    ships.update(t,false,flashes,eye,fullHeight,low);
    post.render(scene,eye,w.sun,1-smoothstep(t,w.end-2.2,w.end),activeWells(),flashes,t,fx.shockwave);
  }
  function capture(){
    if(!w||renderer.xr.isPresenting)return Promise.resolve(null);
    // Render the paused frame synchronously at full resolution (scale=1)
    // before reading the drawing buffer (preserveDrawingBuffer is false),
    // then restore the adaptive scale once toBlob finishes.
    capturing=true;
    const scaled=scale<1;
    try{
      if(scaled)resizeFor(1);
      paint(small);
      return new Promise(resolve=>canvas.toBlob(blob=>{
        capturing=false;
        if(scaled){resizeFor(scale);if(manual)paint(scale<.83||small);}
        resolve(blob);
      },'image/png'));
    }catch(e){
      capturing=false;
      if(scaled)resizeFor(scale);
      return Promise.reject(e);
    }
  }
  function prepare(seed){
    plan?.cancel?.();
    plan=planAhead(seed);
  }
  function back(){if(place){backing=true;history.back();}}
  function next(seed=plan?.seed??nextSeed(real),at=null,returning=false,loopRange=null){
    const data=plan?.seed===seed?plan.data:null;
    plan?.cancel?.();
    plan=null;
    let mark;
    if(manual||bench){
      let prev=performance.now();
      load={prepared:!!data,workerMs:data?.ms,phases:{}};
      mark=key=>{
        const now=performance.now();
        load.phases[key]=now-prev;prev=now;
        if(performance.memory)load.peakBytes=Math.max(load.peakBytes??0,performance.memory.usedJSHeapSize);
      };
    }
    const url=new URL(location.href);
    if(w&&!returning){
      url.searchParams.set('seed',w.seed);url.searchParams.set('t',leftAt(t,w.end));
      url.searchParams.delete('a');url.searchParams.delete('b');
      history.replaceState({place},'',url);
      keepMoment(place,w.seed,leftAt(t,w.end));
    }
    url.searchParams.set('seed',seed);
    if(at===null)url.searchParams.delete('t');
    else url.searchParams.set('t',at);
    if(loopRange){
      url.searchParams.set('a',formatLoopSec(loopRange.a));
      url.searchParams.set('b',formatLoopSec(loopRange.b));
    }else{
      url.searchParams.delete('a');url.searchParams.delete('b');
    }
    if(w&&!returning)history.pushState({place:++place},'',url);
    else history.replaceState({place},'',url);
    sky?.dispose();ships?.dispose();fx?.dispose();
    mark?.('dispose');
    w=data?unpack(data):makeWorld(seed);mark?.('world');
    const activeLoop=clampLoop(loopRange,w.end);
    if(loopRange&&(!activeLoop||activeLoop.a!==loopRange.a||activeLoop.b!==loopRange.b)){
      if(activeLoop){
        url.searchParams.set('a',formatLoopSec(activeLoop.a));
        url.searchParams.set('b',formatLoopSec(activeLoop.b));
      }else{
        url.searchParams.delete('a');url.searchParams.delete('b');
      }
      history.replaceState({place},'',url);
    }
    sky=createSky(scene,renderer,w,noise,small,real?mirror:null);mark?.('sky');
    ships=armada(scene,w,renderer,noise,atlas,bounds,plates);mark?.('ships');
    fx=effects(scene,w,noise,small,bounds,real);mark?.('effects');
    // Resolve every shot first. The director only cuts to guns that fire.
    prepareFire(w,0);mark?.('fire');
    dir=director(w);t=0;mark?.('director');
    audio.battle(w);mark?.('audio');
    ui.battle(w,at,place>0,activeLoop);
    // A link past the end opens on the last view before the fade.
    if(at!==null)seek(at<w.end?at:w.end-2.2);
    else if(activeLoop)seek(activeLoop.a);
    prev=0;warmup=4;timing=frames=0;toggle(at!==null);
    mark?.('ui');
  }
  const metrics=[],gpu=[],pending=[],listener=new T.Object3D();
  const timer=bench&&gl.getExtension('EXT_disjoint_timer_query_webgl2');
  function adapt(dt){
    if(manual||document.hidden||dt<=0||renderer.xr.isPresenting)return;
    // Shader compilation and sky generation can dominate the first frames.
    if(warmup>0){warmup--;return;}
    timing+=Math.min(.55,dt);frames++;
    if(timing>=1.55){
      average=frames/timing;frames=timing=0;
      slow=average<53?slow+1:0;fast=average>55?fast+1:0;
      let nextScale=scale;
      if(slow>=2||average<22)nextScale=Math.max(.5,scale*(average<35?.73:.88));
      if(fast>=6)nextScale=Math.min(1,scale+.056);
      if(nextScale!==scale){scale=nextScale;resize();slow=fast=0;}
    }
  }
  function draw(now){
    // Hold the outgoing moment while the picker paints its loading state,
    // or while Save PNG reads back a full-resolution still from the canvas.
    // An automatic transition here would add an extra battle to history.
    if(!launching.hidden||capturing)return;
    const xr=renderer.xr.isPresenting;
    const elapsed=prev?Math.max(0,(now-prev)/1000):0;prev=now;
    const dt=Math.min(.25,elapsed);
    adapt(elapsed);
    const old=t,speed=ui.speed;
    let wrapped=false;
    if(!paused){
      if(resumeUntil>now&&audio.status()==='suspended')prev=0;
      else {
        resumeUntil=0;
        const nextT=t+dt*speed*dir.speed(t);
        if(!xr){
          const stepped=stepLoop(nextT,ui.loop,ui.scrubbing);
          t=stepped.t;wrapped=stepped.wrapped;
        }else t=nextT;
      }
    }
    if(wrapped)audio.seek(t);
    if(t>=w.end)next();
    // Let the finale play out while a worker plans the next encounter.
    // Don't start speculative work on a paused link, active loop or jump to the end.
    if(!manual&&!paused&&!plan&&!ui.loop.active&&t>=w.end-12&&t<w.end-4)prepare(nextSeed(real));
    stepWorld(w,t);
    prepareFire(w,t);
    mode=pin&&!xr?(pin(eye,t,w),'pin'):ui.track(dt,xr,t)?dir.update(eye,t,ui.loss):xr?'xr':'free';
    if(!xr)eye.updateWorldMatrix(true,false);
    bounds.update(xr?null:eye,fullHeight);
    const low=scale<.83||small||xr;
    renderer.info.reset();
    sky.update(t,xr);
    if(xr){
      eye.getWorldPosition(listener.position);eye.getWorldQuaternion(listener.quaternion);
    }
    const viewer=xr?listener:eye;
    const flashes=fx.update(t,viewer,fullHeight,low,xr);
    ships.update(t,xr,flashes,viewer,fullHeight,low);
    if(!paused)audio.update(wrapped?t:old,t,viewer,dt,mode,low,speed);
    if(timer&&pending.length<20){
      const q=gl.createQuery();gl.beginQuery(timer.TIME_ELAPSED_EXT,q);pending.push(q);
    }
    const fields=xr?[]:activeWells();
    if(xr)renderer.render(scene,eye);
    else post.render(scene,eye,w.sun,1-smoothstep(t,w.end-2.2,w.end),fields,flashes,t,fx.shockwave);
    if(timer){
      if(gl.getQuery(timer.TIME_ELAPSED_EXT,gl.CURRENT_QUERY))gl.endQuery(timer.TIME_ELAPSED_EXT);
      while(pending.length&&gl.getQueryParameter(pending[0],gl.QUERY_RESULT_AVAILABLE)){
        const q=pending.shift();
        if(!gl.getParameter(timer.GPU_DISJOINT_EXT)&&gpu.length<36000)gpu.push(gl.getQueryParameter(q,gl.QUERY_RESULT)/1e6);
        gl.deleteQuery(q);
      }
    }
    ui.update(t,paused,now,mode,mode==='escort'?dir.subject(t):null,fields);
    if(first){
      $('splash').style.opacity=0;
      setTimeout(()=>$('splash').hidden=true,550);
      first=false;
    }
    if(manual||bench)Object.assign(stats,{t,mode,paused,scale,average,seed:w.seed,draws:renderer.info.render.calls,
      triangles:renderer.info.render.triangles,hdr:post.hdr,flashes:flashes[0].power+flashes[1].power,
      audio:audio.status(),camera:viewer.position.toArray()});
    if(bench&&elapsed>0&&metrics.length<36000)metrics.push(elapsed*1000);
  }
  window.addEventListener('resize',resize);
  window.addEventListener('popstate',({state})=>{
    // A changed #fragment is an entry too, but the same battle.
    if(state?.place===undefined)return history.replaceState({place},'');
    if(state.place===place){if(backing)history.back();return;}
    backing=false;
    const params=new URLSearchParams(location.search),seed=readSeed(params);
    keepMoment(place,w.seed,leftAt(t,w.end));
    place=state.place;
    next(seed,keptMoment(place,seed)??readTime(params),true,readLoop(params));
  });
  document.addEventListener('visibilitychange',()=>{prev=0;audio.pause(document.hidden||paused);});
  canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();fail('Graphics context lost. Reconnecting…');});
  canvas.addEventListener('webglcontextrestored',()=>location.reload());
  renderer.xr.addEventListener('sessionend',resize);
  resize();next(readSeed(query)||nextSeed(real),readTime(query),false,readLoop(query));
  if(manual||bench){
    window.armada={stats,metrics,gpu,
      frame(time){if(!manual)return;seek(time);prev=0;draw(performance.now());},
      next,prepare,get load(){return load;},get preparation(){return plan&&(plan.failed?'failed':plan.data?'ready':'running');},
      get world(){return w;},get director(){return dir;},eye,renderer,audio,ui,
      // Test only: a scripted camera for close inspection of one event.
      pin(f){pin=f;},
      scale(s){scale=clamp(s,.5,1);resize();}};
  }
  if(manual){draw(0);$('splash').hidden=true;}
  else renderer.setAnimationLoop(draw);
}
start().catch(e=>{console.error(e);fail(String(e));});
