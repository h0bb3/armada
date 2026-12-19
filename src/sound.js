import {random,clamp,vec,eventIndex,smoothstep,battleSpeed} from './world.js';
import {Quaternion} from 'three';
import {flybys} from './flyby.js';
import {voicePool} from './voices.js';
import {decodeClips} from './audio/clips.js';
import {battleEvents,soundPosition} from './eclipse.js';
import {fieldDecay} from './gravity.js';

const finite=(value,fallback=0)=>Number.isFinite(value)?value:fallback;
const weapons={cannon:'pulse0',plasma:'pulse0',lance:'pulse0',rail:'pulse1',bolt:'pulse1',ion:'pulse2',flak:'pulse2'};

// Förmörkelse. The two buses share a soft ceiling. Keep the pressure front
// in the centre and let the upper part of a passing shot move across it.
function mixBus(ctx){
  function gain(level=1){
    const node=ctx.createGain();node.gain.value=level;return node;
  }
  function filter(type,hz,q){
    const node=ctx.createBiquadFilter();
    node.type=type;node.frequency.value=hz;node.Q.value=q;
    return node;
  }
  const master=gain(0),battle=gain(),solo=gain(),limit=ctx.createWaveShaper();
  limit.curve=Float32Array.from({length:4097},(_,k)=>{
    const x=k/2048-1;
    return Math.abs(x)<.42?x:Math.sign(x)*(.42+.21*Math.tanh((Math.abs(x)-.42)/.21));
  });
  limit.oversample='2x';
  battle.connect(limit);solo.connect(limit);
  // Low-pass after the shaper, including every return. Web Audio Q is in dB.
  const split=ctx.createChannelSplitter(2),join=ctx.createChannelMerger(2);
  limit.connect(filter('lowpass',2050,-5.33)).connect(filter('lowpass',2050,2.32)).connect(split);
  const mid=gain(),side=filter('highpass',180,-6.02);
  for(let i=0;i<2;i++){
    const sign=i?-1:1;
    split.connect(gain(.5),i).connect(mid);
    split.connect(gain(sign*.5),i).connect(side);
    mid.connect(join,0,i);
    side.connect(gain(sign*.82)).connect(join,0,i);
  }
  join.connect(master).connect(ctx.destination);
  return {master,battle,solo};
}

export function soundscape(){
  let ctx,bus,voices,clips,loading,recording,world,events;
  let enabled=false,paused=false,level=.82,reset=true,resuming,retryAt=0,lastDuck;
  const live=new Set(),passes=flybys(),view=new Quaternion(),rel=vec(),point=vec();

  function setup(){
    ctx=new AudioContext({latencyHint:'interactive'});
    bus=mixBus(ctx);
    voices=voicePool(ctx,96,16);
    ctx.addEventListener('statechange',wake);
  }

  // Keep the Web Audio listener at the origin and transform each source
  // into camera space, including head rotation in XR.
  function position(v,eye,t,now,first=false){
    rel.subVectors(soundPosition(v.cue,point),eye.position).applyQuaternion(view);
    if(!Number.isFinite(rel.lengthSq()))rel.set(0,0,-1);
    const dist=Math.max(1,rel.length());
    const near=1/(1+(dist/125)**1.72);
    const edge=Math.cos(finite(eye.fov,60)*Math.PI/360);
    const focus=smoothstep(-rel.z/dist,edge-.16,edge);
    let amp=v.solo ? Math.sqrt(near)*(.82+.18*focus)
      : near*(.19+.81*focus+.25*near*(1-focus));
    // The intake and the return of pressure straddle the director's slow
    // motion. Follow simulation time without bending the recording's pitch.
    if(v.reactor){
      const q=clamp((t-v.cue.unit.die)/1.32,0,1);
      amp*=(.19+.81*q)*(1-smoothstep(q,.87,.96));
    }
    function set(param,value){
      if(first)param.value=value;
      else param.setTargetAtTime(value,now,.012);
    }
    const {pan,cutoff,filter,cue}=v;
    set(pan.positionX,rel.x);set(pan.positionY,rel.y);set(pan.positionZ,rel.z);
    set(filter.frequency,cutoff*(.34+.66*near));
    if(cue.track){
      set(v.detune,finite(cue.track.cents));
      amp=cue.track.t===t?1/(1+(dist/45)**2):0;
    }
    set(v.gain,amp);
  }

  function perform(cue,eye,t,elapsed=0){
    const {kind,unit:u,e,i,field}=cue;
    if(cue.part?.dead)return;
    const r=random(world.seed+'/sound/'+kind+'/'+u.id+'/'+cue.t+'/'+(i??0));
    const solo=kind==='intake'||kind==='crossing'||kind==='well'||kind==='implode'||
      kind==='failure'||kind==='collapse'||kind==='blast'||u.rank===4&&kind==='warp'||
      e?.featured||e?.system||e?.cover||e?.kill||e?.kind==='gravity';
    const reactor=kind==='blast'&&u.breakup.core||kind==='well'&&!field.weapon;

    // Each layer starts on this frame. Offsets cut past silence or a long
    // swell in the source material. Never queue a future impact on audio time.
    function layer(name,amp,speed,offset,duration,hz){
      const buffer=clips[name];
      if(!buffer||!Number.isFinite(amp)||amp<=0||!Number.isFinite(offset)||offset>=buffer.duration)return;
      if(voices.size>=(solo?96:80))return;
      const rate=clamp(finite(speed,1),.6,1.35);
      offset+=elapsed*rate;
      const length=Math.min(duration-elapsed,(buffer.duration-offset)/rate);
      if(!(length>.005))return;
      const now=ctx.currentTime;
      const pan=ctx.createPanner(),gain=ctx.createGain(),env=ctx.createGain();
      pan.panningModel='equalpower';
      pan.rolloffFactor=0; // distance gain and low-pass are updated together
      const filter=ctx.createBiquadFilter();
      // Dense salvos keep their attacks. When all 16 bright slots are in
      // use, send the next one through the muffled hull band instead.
      const detail=name.startsWith('pulse')||name==='transit';
      const bright=detail&&!voices.brightFull;
      const cutoff=detail&&!bright?290:hz*r.range(.9,1.08);
      filter.Q.value=-6;
      voices.route(pan,solo?bus.solo:bus.battle);
      voices.route(gain,pan);voices.route(filter,gain);voices.route(env,filter);
      const src=voices.source(env,buffer,Math.SQRT2,bright);
      if(!src)return;
      const v={cue,solo,reactor,pan,filter,cutoff,detune:src.detune,gain:gain.gain};
      position(v,eye,t,now,true);
      live.add(v);src.addEventListener('ended',()=>live.delete(v));
      const release=Math.min(length*.6,.22);
      env.gain.setValueAtTime(0,now);
      env.gain.linearRampToValueAtTime(amp,now+Math.min(.008,length*.25));
      env.gain.setValueAtTime(amp,now+length-release);
      env.gain.linearRampToValueAtTime(0,now+length);
      src.playbackRate.value=rate;
      src.start(now,offset,length*rate);
      api.onstart?.(cue,src,pan);
    }

    const speed=r.range(.94,1.08);
    const body=kind==='blast'||kind==='rack'||kind==='implode'?'breach1':'breach0';
    const punch=(power,duration,rate=speed)=>layer(body,power,rate,r.range(.045,.095),duration,660);
    switch(kind){
      case 'pass':
        return cue.shot?layer('transit',.32,speed*1.17,.54,.27,1320)
          :layer('transit',.48,speed*.86,.45,.58,1050);
      case 'intake':
        return layer('aperture',1.22,1,.12,1.12,1150);
      case 'crossing':
        return layer('transit',.58,.93,.29,1.15,1030);
      case 'warp':
        if(u.rank<4)return layer('transit',.12,speed,.55,r.range(.21,.41),720);
        if(u.arrive<4)return layer('aperture',1.33,1,1.61,4.22,1170);
        layer('drift',.095,.94,.46,4.6,235);
        return punch(.95,1.6,.74);
      case 'exit':
        return layer('transit',u.rank===4?.65:.14,speed,.34,u.rank===4?1.18:.31,810);
      case 'shot': {
        const heavy=e.featured||e.kill||e.kind==='gravity';
        const power=(heavy?.78:e.cover?.59:e.system?.51:u.rank?.39:.18)*(i?.51:1);
        if(e.kind==='gravity'||e.kind==='missile'){
          return layer('transit',power,speed*.87,r.range(.38,.57),heavy?1.14:.34,1230);
        }
        const light=e.kind==='bolt'||e.kind==='flak';
        const clip=weapons[e.kind];
        layer(clip,power,light?r.range(1.09,1.35):speed*.89,r.range(.023,.055),
          light?.14:e.kind==='lance'?.58:.31,light?1100:1580);
        if(heavy||e.kind==='cannon'&&u.rank>=3)punch(power*.35,.27,.87*speed);
        return;
      }
      case 'hit':
        return punch((e.system?.47:e.kill?.32:e.gun.rank?.27:.115)*(i?.55:1),e.system?.61:.24,speed*1.1);
      case 'burst':
        return layer('breach1',.14,speed,.086,.2,410);
      case 'shield':
        return layer('pulse2',e.cover?.61:.28,speed*1.12,.039,.19,1640);
      case 'collapse':
        layer('transit',.45,speed*.79,.58,.37,1150);
        return punch(.24,.43,.74);
      case 'failure':
        if(cue.system==='drive'){
          layer('drift',.34,speed,.92,1.58,230);
          return layer('breach0',.63,.76,.063,1.4,610);
        }
        layer('pulse1',.33,speed,.056,.27,970);
        return layer(cue.system==='shield'?'transit':'breach1',.53,speed,.18,.81,820);
      case 'blast':
        if(reactor)return layer('well',.9,.63,.36,2.95,830);
        if(u.rank===4)return layer('collapse',1.14,1,.81,2,1120);
        if(u.failure==='drive')layer('drift',.21,speed,.87,1.27,221);
        return punch(.48+.15*u.rank,1.38,speed-.065*u.rank);
      case 'well':
        return layer('well',field.weapon?.91:.45,field.weapon?.64:.84,field.weapon?.41:.87,2.94,790);
      case 'implode':
        if(field.weapon)return punch(1.08,1.64,.72);
        return layer('collapse',1.12,1,.81,2,1020);
      case 'collision':return punch(.52,.57);
      case 'fighter':return punch(.29,.29,speed*1.12);
      case 'rack':return punch(.27,.44);
      case 'battery':return layer('pulse0',.21,speed,.043,.19,915);
      case 'rim':return punch(.19,.28,.84*speed);
      case 'tear':return punch(.095,r.range(.12,.25),speed*1.1);
    }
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
  function update(old,t,eye,dt=t-old,mode){
    if(!enabled||paused||!clips||!world||!Number.isFinite(old)||!Number.isFinite(t))return;
    if(ctx.state!=='running'){wake();return;}
    // prepareFire has now resolved turret clearance and shield contacts.
    events??=battleEvents(world);
    if(t<old){seek();old=t;}
    view.copy(eye.quaternion).invert();
    passes.update(world,events,eye,t,dt,mode,cue=>perform(cue,eye,t));
    const now=ctx.currentTime;
    for(const v of live)position(v,eye,t,now);
    let duck=1;
    for(const f of world.wells){
      const start=f.weapon?f.t:f.source.die;
      const beat=f.t+(f.weapon?fieldDecay:.72);
      if(t>=start&&t<beat+1.6){
        const depth=f.weapon?1:smoothstep(t,start,beat-.2);
        duck=Math.min(duck,1-.86*depth*(1-smoothstep(t,beat,beat+1.6)));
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
    for(let i=eventIndex(events,reset?old-4.6:old);i<events.length&&events[i].t<=t;i++){
      const cue=events[i];
      if(cue.t>old||reset&&cue.t===old)perform(cue,eye,t);
      else if(reset&&['intake','crossing','warp','blast','well','implode','failure'].includes(cue.kind)){
        let elapsed=0;
        for(let a=cue.t;a<old;a+=.02){
          const dt=Math.min(.02,old-a);
          elapsed+=dt/battleSpeed(world,a+dt/2);
        }
        perform(cue,eye,t,elapsed);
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
