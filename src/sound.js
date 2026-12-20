import {random,clamp,vec,eventIndex,smoothstep,battleSpeed,fireballCount} from './world.js';
import {Quaternion} from 'three';
import {flybys} from './flyby.js';
import {voicePool} from './voices.js';
import {decodeClips} from './audio/clips.js';
import {battleEvents,soundPosition} from './eclipse.js';
import {fieldDecay} from './gravity.js';

const finite=(value,fallback=0)=>Number.isFinite(value)?value:fallback;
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
  const live=new Set(),passes=flybys(),view=new Quaternion(),rel=vec(),point=vec();

  function setup(){
    ctx=new AudioContext({latencyHint:'interactive'});
    bus=mixBus(ctx);
    voices=voicePool(ctx,96);
    ctx.addEventListener('statechange',wake);
  }

  // Move the scene into listener space, including XR head rotation.
  function position(v,eye,t,now,first=false,dt=0){
    const {cue,pan,solo,large}=v;
    rel.subVectors(soundPosition(cue,point,t),eye.position).applyQuaternion(view);
    if(!Number.isFinite(rel.lengthSq()))rel.set(0,0,-1);
    const dist=Math.max(1,rel.length());
    const near=1/(1+(dist/(large?335:128))**1.8);
    const half=finite(eye.fov,60)*Math.PI/360;
    const edge=Math.cos(Math.atan(Math.tan(half)*Math.max(1,finite(eye.aspect,1))));
    const focus=smoothstep(-rel.z/dist,edge-.16,edge+.04);
    // Keep an on-screen effect present even in a wide establishing shot.
    // Nearby off-screen flybys can still travel from ear to ear.
    let amp=solo?Math.sqrt(near)*(.56+.44*focus):near*(.15+.85*focus+.21*near*(1-focus));
    function set(param,value){
      if(first)param.value=value;
      else param.setTargetAtTime(value,now,.012);
    }
    set(pan.positionX,rel.x);set(pan.positionY,rel.y);
    // A pressure wave spans the frame. Preserve its stereo width at
    // close range instead of landing the whole wave in one ear.
    set(pan.positionZ,large?Math.sign(rel.z||-1)*(Math.abs(rel.z)+85):rel.z);
    const far=smoothstep(dist,82,560);
    set(v.filter.frequency,Math.min(ctx.sampleRate*.46,18800-13600*far));
    if(v.detail){
      // Use listener-relative motion, including rotating wreckage. Never
      // interpret a camera cut or a seek as supersonic debris.
      const speed=dt>0&&dt<=.25?(dist-v.distance)/dt:0;
      set(v.detune,Math.abs(speed)<230?-100*Math.tanh(speed/95):0);
      v.distance=dist;
    }
    if(cue.track){
      set(v.detune,finite(cue.track.cents));
      amp=cue.track.t===t?1/(1+(dist/45)**2):0;
    }else if(cue.kind==='thrust'){
      amp*=t<Math.min(cue.unit.die,cue.unit.depart)?1/(1+(dist/92)**2):0;
    }else if(v.impulse){
      // Cutting from a wide shot to a gun deck must not turn a distant
      // shot's fading tail into a second, apparently late muzzle report.
      if(first)v.initialGain=amp;
      amp=Math.min(amp,v.initialGain*1.35);
    }
    set(v.gain,amp);
  }

  function perform(cue,eye,t,elapsed=0){
    const {kind,unit:u,e,i}=cue;
    if(cue.part?.dead)return;
    const large=kind==='well'||kind==='implode'||kind==='blast'&&u.rank>=3||kind==='warp'&&u.rank===4;
    const detail=kind==='warp'&&u.rank!==4||cue.radius>0&&kind!=='blast';
    // The finale ducks the rest of the battle by 13 dB. Keep the ship's
    // own secondary detonations above that bed, below the main blast.
    const followup=u===world.kills.at(-1)&&(kind==='shock'||kind==='rack'||kind==='aftershock'||kind==='vent');
    const solo=detail||kind==='intake'||kind==='crossing'||kind==='well'||kind==='implode'||
      kind==='failure'||kind==='collapse'||kind==='blast'||u.rank===4&&kind==='warp'||
      e?.featured||e?.system||e?.cover||e?.kill||e?.kind==='gravity';
    if(!solo&&voices.size>=88)return;
    const {buffer,level,duration}=clips(cue);
    const r=random(world.seed+'/sound/'+kind+'/'+u.id+'/'+cue.t+'/'+(i??0));
    const beam=kind==='shot'&&e.kind==='lance';
    const seconds=beam?playbackSeconds(world,e.t,e.end):duration;
    const pitch=kind==='intake'||kind==='well'?1:detail?r.range(.83,1.23):r.range(.93,1.08);
    const rate=beam?pitch*duration/seconds:pitch;
    const offset=elapsed*rate;
    const length=Math.min(seconds,buffer.duration/rate)-elapsed;
    if(!(length>.01))return;

    const now=ctx.currentTime;
    const pan=ctx.createPanner(),gain=ctx.createGain(),env=ctx.createGain();
    pan.panningModel='equalpower';
    pan.rolloffFactor=0;
    const filter=ctx.createBiquadFilter();
    filter.Q.value=-3;
    voices.route(pan,large||followup?bus.solo:bus.battle);
    voices.route(gain,pan);voices.route(filter,gain);voices.route(env,filter);
    const priority=cue.radius?1+cue.radius/(30+soundPosition(cue,point,t).distanceTo(eye.position)):
      large?5:solo?1:0;
    const src=voices.source(env,buffer,1,priority);
    if(!src)return;
    const impulse=kind==='shot'||kind==='hit'||kind==='shield'||length<.85;
    const v={cue,solo,large,detail,impulse,pan,filter,detune:src.detune,gain:gain.gain};
    position(v,eye,t,now,true);
    live.add(v);src.addEventListener('ended',()=>live.delete(v));
    const amp=level*(detail?r.range(.78,1.16):r.range(.93,1.04))*(followup?.85:1);
    const release=Math.min(length*.36,.16);
    env.gain.setValueAtTime(0,now);
    env.gain.linearRampToValueAtTime(amp,now+Math.min(elapsed?.012:.001,length*.25));
    env.gain.setValueAtTime(amp,now+length-release);
    env.gain.linearRampToValueAtTime(0,now+length);
    src.playbackRate.value=rate;
    src.start(now,offset,length*rate);
    api.onstart?.(cue,src,pan);
  }

  function wake(){
    if(!enabled||paused||ctx.state==='running'||ctx.state==='closed'||resuming||performance.now()<retryAt)return;
    const request=resuming=ctx.resume();
    request.catch(()=>{if(resuming===request)retryAt=performance.now()+1000;})
      .finally(()=>{if(resuming===request)resuming=null;});
  }
  function pause(mute){
    paused=mute;
    if(!enabled)return;
    if(mute){
      resuming=null;retryAt=0;
      ctx.suspend();
    }else wake();
  }
  function seek(){
    reset=true;lastDuck=undefined;passes.clear();
    voices?.fade(paused||ctx.state!=='running'?0:.016);live.clear();
  }
  function update(old,t,eye,dt=t-old,mode,low=false){
    if(!enabled||paused||!clips||!world||!Number.isFinite(old)||!Number.isFinite(t))return;
    if(ctx.state!=='running'){wake();return;}
    // prepareFire has now resolved turret clearance and shield contacts.
    events??=battleEvents(world);
    if(t<old){seek();old=t;}
    view.copy(eye.quaternion).invert();
    passes.update(world,events,eye,t,dt,mode,cue=>perform(cue,eye,t));
    const now=ctx.currentTime;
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
    if(duck!==lastDuck){
      if(reset){bus.battle.gain.cancelScheduledValues(now);bus.battle.gain.setValueAtTime(duck,now);}
      else bus.battle.gain.setTargetAtTime(duck,now,.018);
      lastDuck=duck;
    }
    // Normal frames consume (old,t]. Seek includes the landing instant
    // once, never the skipped interval. Resume only sustained effects,
    // integrating the director's speed to find their real sample offset.
    for(let i=eventIndex(events,reset?old-5:old);i<events.length&&events[i].t<=t;i++){
      const cue=events[i];
      if(cue.kind==='fireball'&&cue.i>=fireballCount(low))continue;
      if(cue.t>old||reset&&cue.t===old)perform(cue,eye,t);
      else if(reset&&(['intake','crossing','warp','blast','well','implode','failure'].includes(cue.kind)||
        cue.kind==='shot'&&cue.e.kind==='lance'&&old<cue.e.end)){
        perform(cue,eye,t,playbackSeconds(world,cue.t,old));
      }
    }
    reset=false;
  }
  async function toggle(){
    if(!ctx)setup();
    enabled=!enabled;
    if(enabled){
      seek();
      if(!loading){
        loading=decodeClips(ctx).then(bank=>{clips=bank;});
      }
      try{await Promise.all([ctx.resume(),loading]);}
      catch(error){enabled=false;loading=null;throw error;}
      if(paused)await ctx.suspend();
    }
    bus.master.gain.setTargetAtTime(enabled?level:0,ctx.currentTime,.029);
    if(!enabled)seek();
    if(!enabled)setTimeout(()=>{if(!enabled)ctx.suspend();},240);
    return enabled;
  }
  const api={toggle,update,pause,seek,
    battle(w){world=w;events=null;seek();},
    volume(v){level=clamp(finite(v,level),0,1);if(enabled&&bus)bus.master.gain.setTargetAtTime(level,ctx.currentTime,.04);},
    status(){return enabled?(clips?ctx.state:'loading'):'off';},
    record(){
      if(!recording){recording=ctx.createMediaStreamDestination();bus.master.connect(recording);}
      return recording.stream;
    }
  };
  return api;
}
