import {random,clamp,vec,eventIndex,smoothstep,battleSpeed,fireballCount} from './world.js';
import {Quaternion} from 'three';
import {flybys} from './flyby.js';
import {voicePool} from './voices.js';
import {decodeClips} from './audio/clips.js';
import {battleEvents,soundPosition} from './eclipse.js';
import {fieldDecay} from './gravity.js';
import {heavy} from './arsenal.js';

const finite=(value,fallback=0)=>Number.isFinite(value)?value:fallback;
const MAX_VOICES=96;
const SOFT_VOICES=88;
const LOOKAHEAD=.004;
// Sounds that last exactly as long as what they follow on screen.
const sustained=cue=>cue.kind==='charge'||cue.kind==='shot'&&['lance','swarm','vortex','prism'].includes(cue.e.kind);
const sustainEnd=cue=>cue.kind==='charge'?cue.e.t:cue.e.end;
const krate=param=>{try{param.automationRate='k-rate';}catch{}};
// Integrate only sustained effects. A time jump and an uninterrupted
// run must agree on which part of the recording is audible.
function playbackSeconds(world,start,end){
  let seconds=0;
  for(let a=start;a<end;a+=.02){
    const dt=Math.min(.02,end-a);
    seconds+=dt/battleSpeed(world,a+dt/2);
  }
  return seconds;
}

// Both groups use the same wideband output. Leave the start of a gunshot
// untouched, with a soft ceiling for overlapping explosions.
function mixBus(ctx){
  const master=ctx.createGain(),battle=ctx.createGain(),solo=ctx.createGain();
  master.gain.value=0;
  const limit=ctx.createWaveShaper();
  limit.curve=Float32Array.from({length:4097},(_,k)=>{
    const x=k/2048-1;
    return Math.abs(x)<.56?x:Math.sign(x)*(.56+.34*Math.tanh((Math.abs(x)-.56)/.34));
  });
  limit.oversample='2x';
  battle.connect(limit);solo.connect(limit);
  limit.connect(master).connect(ctx.destination);
  return {master,battle,solo};
}

export function soundscape(){
  let ctx,bus,voices,clips,loading,recording,world,events;
  let enabled=false,paused=false,level=.82,reset=true,resuming,retryAt=0,lastDuck;
  let watchTimer=null,lastClock=0,lastClockWall=0,clockRatio=1,lagCount=0,stalled=false,bouncing=false;
  const live=new Set(),levels=[],passes=flybys(),view=new Quaternion(),rel=vec(),point=vec();

  function setup(){
    ctx=new AudioContext({latencyHint:'playback'});
    bus=mixBus(ctx);
    voices=voicePool(ctx,MAX_VOICES);
    ctx.addEventListener('statechange',wake);
  }

  function resetClock(){
    lastClock=ctx?ctx.currentTime:0;
    lastClockWall=performance.now();
    clockRatio=1;lagCount=0;
    stalled=false;
  }

  function syncWatch(){
    if(enabled&&!paused&&ctx){
      resetClock();
      if(!watchTimer)watchTimer=setInterval(watchdog,1000);
    }else if(watchTimer){
      clearInterval(watchTimer);
      watchTimer=null;
      stalled=false;
    }
  }

  function sampleClock(ct){
    const wall=performance.now(),dtWall=(wall-lastClockWall)/1000,dtAudio=ct-lastClock;
    if(dtAudio>1e-4){
      if(dtWall>=1.5){
        clockRatio=clamp(dtAudio/dtWall,0,2);
        lagCount=clockRatio<.78?lagCount+1:0;
        lastClock=ct;lastClockWall=wall;
      }
      stalled=false;
      return true;
    }
    return false;
  }

  function watchdog(){
    if(!enabled||paused||!ctx||ctx.state==='closed')return;
    if(typeof document!=='undefined'&&document.hidden){resetClock();return;}
    if(ctx.state!=='running'){wake();return;}
    const ct=ctx.currentTime;
    if(sampleClock(ct))return;
    const wall=performance.now();
    if((wall-lastClockWall)/1000>2.2){
      stalled=true;
      lastClockWall=wall;
      if(!bouncing&&!resuming){
        bouncing=true;
        ctx.suspend().catch(()=>{}).finally(()=>{
          bouncing=false;
          if(enabled&&!paused)wake();
        });
      }
    }
  }

  // Move the scene into listener space, including XR head rotation.
  // Equal-power panning with rolloffFactor=0 is mathematically identical to
  // StereoPannerNode at pan = atan2(x, |z|) * 2 / PI, without Blink's
  // per-sample PannerNode automation overhead.
  function position(v,eye,t,now,first=false,dt=0){
    const {cue,pan,solo,large,chain}=v;
    rel.subVectors(soundPosition(cue,point,t),eye.position).applyQuaternion(view);
    if(!Number.isFinite(rel.lengthSq()))rel.set(0,0,-1);
    const dist=Math.max(1,rel.length());
    const near=1/(1+(dist/(large?335:chain?265:128))**1.8);
    const half=finite(eye.fov,60)*Math.PI/360;
    const edge=Math.cos(Math.atan(Math.tan(half)*Math.max(1,finite(eye.aspect,1))));
    const focus=smoothstep(-rel.z/dist,edge-.16,edge+.04);
    // Keep an on-screen effect present even in a wide establishing shot.
    // Nearby off-screen flybys can still travel from ear to ear.
    let amp=solo?Math.sqrt(near)*(.56+.44*focus):near*(.15+.85*focus+.21*near*(1-focus));
    // A pressure wave spans the frame. Preserve its stereo width at
    // close range instead of landing the whole wave in one ear.
    const panZ=large?Math.sign(rel.z||-1)*(Math.abs(rel.z)+85):rel.z;
    const panVal=clamp(Math.atan2(rel.x,Math.abs(panZ))*(2/Math.PI),-1,1);
    const far=smoothstep(dist,82,560);
    const freq=Math.min(ctx.sampleRate*.46,18800-13600*far);
    let detuneVal=v.detuneVal;
    if(v.detail){
      // Use listener-relative motion, including rotating wreckage. Never
      // interpret a camera cut or a seek as supersonic debris.
      const speed=dt>0&&dt<=.25?(dist-v.distance)/dt:0;
      detuneVal=Math.abs(speed)<230?-100*Math.tanh(speed/95):0;
      v.distance=dist;
    }
    if(cue.kind==='thrust'){
      amp*=t<Math.min(cue.unit.die,cue.unit.depart)?1/(1+(dist/92)**2):0;
    }
    if(cue.track){
      detuneVal=finite(cue.track.cents);
      amp=cue.track.t===t?1/(1+(dist/45)**2):0;
    }else if(v.impulse){
      // A cut to a nearby deck must not turn a distant gun or fighter
      // launch into a second, apparently late attack.
      if(first)v.initialGain=amp;
      amp=Math.min(amp,v.initialGain*1.35);
    }
    if(!first&&now<=v.lastNow)return;
    v.lastNow=now;
    function set(param,value,key,eps){
      if(first){
        param.value=value;v[key]=value;
        return;
      }
      if(Math.abs(value-v[key])<=eps)return;
      v[key]=value;
      param.setTargetAtTime(value,now,.012);
    }
    set(pan.pan,panVal,'panVal',.004);
    set(v.filter.frequency,freq,'freqVal',35);
    if(v.detail||cue.track)set(v.detune,detuneVal,'detuneVal',.5);
    set(v.gain,amp,'gainVal',.002);
    if(first&&api.onstart)v.pos={x:rel.x,y:rel.y,z:panZ};
  }

  function perform(cue,eye,t,speed,elapsed=0){
    const {kind,unit:u,e,i}=cue;
    if(cue.part?.dead)return;
    const large=kind==='well'||kind==='implode'||kind==='blast'&&u.rank>=3||kind==='warp'&&u.rank===4;
    const detail=kind==='warp'&&u.rank!==4||cue.radius>0&&kind!=='blast'&&kind!=='ram';
    // Chained breakup explosions stay above battle ducking and keep wider
    // distance reach so every visible part detonation lands with real body.
    const chain=kind==='shock'||kind==='ram'||kind==='rack'||kind==='aftershock'||kind==='tear'||kind==='front';
    const followup=u===world.kills.at(-1)&&(chain||kind==='vent');
    const beam=sustained(cue),big=heavy.has(e?.kind)&&(kind==='charge'||kind==='shot'||kind==='hit'&&e.kind!=='swarm');
    const solo=detail||kind==='intake'||kind==='crossing'||kind==='well'||kind==='implode'||
      kind==='failure'||kind==='collapse'&&u.rank===4||kind==='blast'||kind==='ram'||u.rank===4&&kind==='warp'||
      big||(!beam&&(e?.featured||e?.system||e?.cover))||e?.kill||e?.kind==='gravity';
    const softCap=lagCount>=2?Math.min(32,SOFT_VOICES):SOFT_VOICES;
    // At 2× a launch can share a frame with a whole salvo. Let it use a
    // reserved slot without boosting its level or bypassing clock recovery.
    if(!solo&&voices.size>=softCap&&(kind!=='thrust'||lagCount>=2)){
      api.onlimit?.(cue,voices.size,softCap===SOFT_VOICES?'reserve':'clock');
      return;
    }
    const {buffer,level,duration}=clips(cue);
    const r=random(world.seed+'/sound/'+kind+'/'+u.id+'/'+cue.t+'/'+(i??0));
    let seconds=beam?playbackSeconds(world,cue.t,sustainEnd(cue)):duration;
    // A collapsing core swallows its own debris: silence, then the implosion.
    const field=cue.radius>0&&world.wells.find(f=>!f.weapon&&f.source===u);
    if(field&&cue.t<field.t+.72)seconds=Math.min(seconds,Math.max(.05,Math.min(.2,playbackSeconds(world,cue.t,field.t+.7)),playbackSeconds(world,cue.t,field.t+.55)));
    const pitch=big||kind==='reboot'||kind==='intake'||kind==='well'?1:detail?r.range(.83,1.23):
      kind==='blast'&&u.rank<3?r.range(.88,1.12):r.range(.93,1.08);
    const rate=beam?pitch*duration/seconds:pitch;
    // The first plate clicks 20 ms into the reboot (arsenal.py). Keep
    // that lead-in within 20 ms of real time even at half speed.
    const trim=kind==='reboot' ? .02*Math.max(0,1-speed) : 0;
    const offset=(elapsed+trim)*rate;
    // Both the seek offset and start()'s duration are in buffer time.
    // Only the envelope runs on the real audio clock.
    const remaining=Math.min(seconds,buffer.duration/rate)-elapsed-trim;
    if(!(remaining>.01))return;
    const length=remaining/speed;

    const now=ctx.currentTime;
    const startAt=now+LOOKAHEAD;
    const dist=soundPosition(cue,point,t).distanceTo(eye.position);
    const priority=large?5:big?3:chain?2+(cue.radius??u.length*.2)/(30+dist):
      cue.radius?1+cue.radius/(30+dist):solo?1:1/(1+dist/128);
    // The filter has a tail. Reuse only the two stateless gain stages,
    // with their previous automation removed, and keep a panner per voice.
    let pair,pan,filter,v;
    function path(){
      pair=levels.pop()??{gain:ctx.createGain(),env:ctx.createGain()};
      const {gain,env}=pair;
      gain.gain.cancelScheduledValues(0);env.gain.cancelScheduledValues(0);
      // Match a fresh GainNode right up to the scheduled attack, including
      // the sample on the boundary of the first render quantum.
      env.gain.value=1;
      pan=ctx.createStereoPanner();krate(pan.pan);
      filter=ctx.createBiquadFilter();filter.Q.value=-3;krate(filter.frequency);
      voices.route(pan,large||chain||followup||kind==='blast'?bus.solo:bus.battle);
      voices.route(gain,pan);voices.route(filter,gain);voices.route(env,filter);
      return env;
    }
    // A stolen voice must leave the live set before its gains are reused,
    // even if its native ended event is still waiting in the task queue.
    const src=voices.source(path,buffer,1,priority,stolen=>{
      if(stolen)api.onlimit?.(cue,voices.size+1,'replaced');
      live.delete(v);
      // Idle gains must not keep the filter or panner alive through paths.
      voices.route(pair.env,null);voices.route(pair.gain,null);
      levels.push(pair);
    });
    if(!src){api.onlimit?.(cue,voices.size,'capacity');return;}
    const impulse=kind==='shot'&&(!beam||e.kind==='lance')||kind==='hit'||kind==='shield'||kind==='thrust'||remaining<.85;
    const {gain,env}=pair;
    v={cue,solo,large,chain:chain||big||kind==='blast',detail,impulse,pan,filter,detune:src.detune,gain:gain.gain,
      panVal:0,freqVal:0,gainVal:0,detuneVal:0,lastNow:now};
    position(v,eye,t,now,true);
    live.add(v);
    const amp=level*(detail?r.range(.78,1.16):r.range(.93,1.04));
    const release=Math.min(remaining*.36,.16)/speed;
    env.gain.setValueAtTime(0,startAt);
    env.gain.linearRampToValueAtTime(amp,startAt+Math.min(elapsed?.012:.001,length*.25));
    env.gain.setValueAtTime(amp,startAt+length-release);
    env.gain.linearRampToValueAtTime(0,startAt+length);
    src.playbackRate.value=rate*speed;
    api.onpath?.(v);
    src.start(startAt,offset,remaining*rate);
    api.onstart?.(cue,src,pan,v.pos);
  }

  function wake(){
    if(!enabled||paused||ctx.state==='running'||ctx.state==='closed'||resuming||performance.now()<retryAt)return;
    const request=resuming=ctx.resume();
    request.catch(()=>{if(resuming===request)retryAt=performance.now()+1000;})
      .finally(()=>{if(resuming===request){resuming=null;resetClock();}});
  }
  function pause(mute){
    paused=mute;
    if(!enabled)return;
    if(mute){
      resuming=null;retryAt=0;
      syncWatch();
      ctx.suspend();
    }else{
      syncWatch();
      wake();
    }
  }
  function seek(){
    reset=true;lastDuck=undefined;passes.clear();
    voices?.fade(paused||ctx.state!=='running'?0:.016);live.clear();
  }
  function update(old,t,eye,dt=t-old,mode,low=false,speed=1){
    if(!enabled||paused||!clips||!world||!events||!Number.isFinite(old)||!Number.isFinite(t))return;
    if(ctx.state!=='running'){wake();return;}
    const now=ctx.currentTime;
    if(!sampleClock(now)&&stalled)return;
    if(t<old){seek();old=t;}
    view.copy(eye.quaternion).invert();
    passes.update(world,events,eye,t,dt,mode,cue=>perform(cue,eye,t,speed));
    for(const v of live)position(v,eye,t,now,false,dt);
    let duck=1;
    for(const f of world.wells){
      const start=f.weapon?f.t:f.source.die;
      const beat=f.t+(f.weapon?fieldDecay:.72);
      if(t>=start&&t<beat+1.6){
        const depth=f.weapon?1:smoothstep(t,start,beat-.2);
        const vacuum=smoothstep(t,beat-(f.weapon?.72:.3),beat);
        duck=Math.min(duck,1-(.71+.25*vacuum)*depth*(1-smoothstep(t,beat,beat+1.6)));
      }
    }
    const final=world.kills.at(-1)?.die;
    if(t>=final&&t<final+2.7)duck=Math.min(duck,.22+.78*smoothstep(t-final,1.3,2.7));
    // Every ship that goes down clears a moment of room for itself, by its
    // size, how near it is and whether the camera sees it. Guns and fighters come back under the debris.
    for(const u of world.kills){
      const age=t-u.die;
      if(age<0||age>=1.7)continue;
      rel.subVectors(u.pos,eye.position).applyQuaternion(view);
      const dist=Math.max(1,rel.length()),near=(.35+.65*smoothstep(-rel.z/dist,.1,.75))/(1+(dist/(90+55*u.rank))**2);
      duck=Math.min(duck,1-(.34+.1*u.rank)*near*(1-smoothstep(age,.35,1.7)));
    }
    if(Math.abs(duck-(lastDuck??9))>.004){
      if(reset){bus.battle.gain.cancelScheduledValues(now);bus.battle.gain.setValueAtTime(duck,now);}
      else bus.battle.gain.setTargetAtTime(duck,now,.018);
      lastDuck=duck;
    }
    // Normal frames consume (old,t]. Seek includes the landing instant
    // once, never the skipped interval. Resume only sustained effects,
    // integrating the director's speed to find their real sample offset.
    for(let i=eventIndex(events,reset?old-9:old);i<events.length&&events[i].t<=t;i++){
      const cue=events[i];
      if(cue.kind==='fireball'&&cue.i>=fireballCount(low))continue;
      if(cue.t>old||reset&&cue.t===old)perform(cue,eye,t,speed);
      else if(reset&&(['intake','crossing','warp','blast','ram','well','implode','failure'].includes(cue.kind)||
        sustained(cue)&&old<sustainEnd(cue)||cue.kind==='shot'&&cue.e.kind==='driver'&&old<cue.e.t+2.4)){
        perform(cue,eye,t,speed,playbackSeconds(world,cue.t,old));
      }
    }
    reset=false;
  }
  async function toggle(){
    if(!ctx)setup();
    enabled=!enabled;
    if(enabled){
      if(world)events??=battleEvents(world);
      seek();
      if(!loading){
        loading=decodeClips(ctx).then(bank=>{clips=bank;});
      }
      try{await Promise.all([ctx.resume(),loading]);}
      catch(error){enabled=false;loading=null;throw error;}
      if(paused)await ctx.suspend();
    }
    syncWatch();
    bus.master.gain.setTargetAtTime(enabled?level:0,ctx.currentTime,.029);
    if(!enabled)seek();
    if(!enabled)setTimeout(()=>{if(!enabled)ctx.suspend();},240);
    return enabled;
  }
  const api={toggle,update,pause,seek,
    get activeVoices(){return voices?.size??0;},
    // prepareFire has already resolved turret clearance and shield contacts.
    // Index here: in the first audible frame it would delay the first sound.
    battle(w){world=w;events=enabled?battleEvents(w):null;seek();},
    volume(v){level=clamp(finite(v,level),0,1);if(enabled&&bus)bus.master.gain.setTargetAtTime(level,ctx.currentTime,.04);},
    status(){return enabled?(clips?ctx.state:'loading'):'off';},
    record(){
      if(!recording){recording=ctx.createMediaStreamDestination();bus.master.connect(recording);}
      return recording.stream;
    }
  };
  return api;
}
