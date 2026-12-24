import * as T from 'three';
import {makeWorld,stepWorld,nextSeed,timeEnd,smoothstep,clamp} from './world.js';
import {createSky,noiseMap} from './sky.js';
import {readSeed,readTime} from './links.js';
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
import {caseFile,inquest} from './inquest/inquest.js';

const $=id=>document.getElementById(id);
const query=new URLSearchParams(location.search);
const touch=matchMedia('(pointer:coarse)').matches;
const small=touch||innerWidth<700;
// The first, more colourful look remains for comparison.
const real=query.get('look')!=='classic';
// ?case=1 opens a wreck field to investigate instead of the film. So does the
// page of the game itself, docs/wreckage/.
const file=real&&caseFile(query.get('case')??document.documentElement.dataset.case);
const canvas=$('space');
function fail(message) {
  $('splash').hidden=true;$('hud').hidden=true;
  $('error').hidden=false;$('error').textContent=message;
}
async function start(){
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});
  if(!gl){fail((file?'This game':'Armada')+' needs WebGL 2. Enable hardware acceleration or try a different browser.');return;}
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:false});
  renderer.info.autoReset=false;
  renderer.debug.onShaderError=(gl,program,vs,fs)=>{
    const info=[gl.getProgramInfoLog(program),gl.getShaderInfoLog(vs),gl.getShaderInfoLog(fs)].join(' ');
    console.error(info);fail('Unable to render the scene. '+info);
  };
  const scene=new T.Scene(),eye=new T.PerspectiveCamera(49,innerWidth/innerHeight,.16,9000);
  const post=cinema(renderer,real,!!file),noise=noiseMap(),atlas=metalAtlas(),plates=real?{...plating(renderer,noise,small),small}:null,bounds=viewBounds();
  const audio=soundscape(), desk=file?inquest({eye,scene,canvas,touch,audio,post,file}):null;
  const ui=desk??controls({eye,scene,canvas,touch,renderer,audio,next,seek,toggle});
  let w,sky,ships,fx,dir,prev=0,scale=1,t=0,paused=false,first=true,mode,frames=0;
  let timing=0,average=0,slow=0,fast=0,fullHeight,warmup=4;
  const manual=query.has('test'),bench=query.has('bench');
  let resumeUntil=0,pin=null,plan,load;
  const stats={};
  function resize(){
    const base=Math.min(devicePixelRatio,small?1.5:1.55,Math.sqrt((small?1.22e6:3.74e6)/(innerWidth*innerHeight)));
    eye.aspect=innerWidth/innerHeight;eye.updateProjectionMatrix();
    fullHeight=Math.max(2,Math.round(innerHeight*base*scale));
    if(!renderer.xr.isPresenting)post.resize(Math.max(2,Math.round(innerWidth*base*scale)),fullHeight,!small&&scale>.9);
  }
  function toggle(value=!paused){
    // Chrome can take a frame to wake the audio clock. Keep the landing
    // frame until then, but never block the battle on a failed device.
    resumeUntil=paused&&!value&&audio.status()!=='off'?performance.now()+500:0;
    paused=value;ui.pause(paused);audio.pause(paused);prev=0;
  }
  function seek(value){t=clamp(value,0,timeEnd-.01);audio.seek(t);}
  function prepare(seed){
    plan?.cancel?.();
    plan=planAhead(seed);
  }
  function next(seed=plan?.seed??nextSeed(real),at=null){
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
    if(!desk){
      const url=new URL(location.href);url.searchParams.set('seed',seed);
      if(at===null)url.searchParams.delete('t');
      history.replaceState(null,'',url);
    }
    sky?.dispose();ships?.dispose();fx?.dispose();
    mark?.('dispose');
    w=data?unpack(data):makeWorld(seed);mark?.('world');
    sky=createSky(scene,renderer,w,noise,small,real?mirror:null);mark?.('sky');
    ships=armada(scene,w,renderer,noise,atlas,bounds,plates);mark?.('ships');
    fx=effects(scene,w,noise,small,bounds,real);mark?.('effects');
    // Resolve every shot first. The director only cuts to guns that fire.
    prepareFire(w,0);mark?.('fire');
    dir=director(w);t=0;mark?.('director');
    audio.battle(w);mark?.('audio');
    ui.battle(w,at);
    desk?.begin(w,ships);
    if(at!==null)seek(at);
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
    const xr=renderer.xr.isPresenting;
    const elapsed=prev?Math.max(0,(now-prev)/1000):0;prev=now;
    const dt=Math.min(.25,elapsed);
    adapt(elapsed);
    const old=t;
    if(desk)t=desk.time(dt);
    else if(!paused){
      if(resumeUntil>now&&audio.status()==='suspended')prev=0;
      else {resumeUntil=0;t+=dt*dir.speed(t);}
    }
    if(t>=timeEnd)next();
    // Let the finale play out while a worker plans the next encounter.
    // Don't start speculative work on a paused link or a jump to the end.
    if(!manual&&!paused&&!plan&&t>=timeEnd-12&&t<timeEnd-4)prepare(nextSeed(real));
    stepWorld(w,t);
    prepareFire(w,t);
    desk?.pose(dt);
    mode=pin&&!xr?(pin(eye,t,w),'pin'):desk?desk.camera(dt):ui.track(dt,xr)?dir.update(eye,t):xr?'xr':'free';
    if(!xr)eye.updateWorldMatrix(true,false);
    desk?.shade(dt);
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
    if(desk)desk.sound(old,viewer,dt,low);
    else if(!paused)audio.update(old,t,viewer,dt,mode,low);
    if(timer&&pending.length<20){
      const q=gl.createQuery();gl.beginQuery(timer.TIME_ELAPSED_EXT,q);pending.push(q);
    }
    if(xr)renderer.render(scene,eye);
    else post.render(scene,eye,w.sun,desk?1:1-smoothstep(t,timeEnd-2.2,timeEnd),
      w.wells.find(field=>t>=field.t&&t<field.t+fieldDuration),flashes,t,fx.shockwave);
    if(timer){
      if(gl.getQuery(timer.TIME_ELAPSED_EXT,gl.CURRENT_QUERY))gl.endQuery(timer.TIME_ELAPSED_EXT);
      while(pending.length&&gl.getQueryParameter(pending[0],gl.QUERY_RESULT_AVAILABLE)){
        const q=pending.shift();
        if(!gl.getParameter(timer.GPU_DISJOINT_EXT)&&gpu.length<36000)gpu.push(gl.getQueryParameter(q,gl.QUERY_RESULT)/1e6);
        gl.deleteQuery(q);
      }
    }
    ui.update(t,paused,now,mode,mode==='escort'?dir.subject(t):null);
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
  document.addEventListener('visibilitychange',()=>{prev=0;audio.pause(document.hidden||paused);});
  canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();fail('Graphics context lost. Reconnecting…');});
  canvas.addEventListener('webglcontextrestored',()=>location.reload());
  renderer.xr.addEventListener('sessionend',resize);
  resize();next(file?file.seed:readSeed(query)||nextSeed(real),file?null:readTime(query));
  if(manual||bench){
    window.armada={stats,metrics,gpu,
      frame(time){if(!manual||desk)return;seek(time);prev=0;draw(performance.now());},
      next,prepare,get load(){return load;},get preparation(){return plan&&(plan.failed?'failed':plan.data?'ready':'running');},
      desk,get world(){return w;},get director(){return dir;},eye,renderer,audio,ui,
      // Test only: a scripted camera for close inspection of one event.
      pin(f){pin=f;}};
  }
  if(manual&&!desk){draw(0);$('splash').hidden=true;}
  else renderer.setAnimationLoop(draw);
}
start().catch(e=>{console.error(e);fail(String(e));});
