import {random,clamp,vec,eventIndex,smoothstep} from './world.js';
import {voicePool} from './voices.js';
import {decodeClips} from './audio/clips.js';
import {eclipseScore} from './eclipse.js';

const finite=(value,fallback=0)=>Number.isFinite(value)?value:fallback;
const pulses=['pulse0','pulse1','pulse2'],breaches=['breach0','breach1'];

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
  let ctx,bus,voices,clips,loading,recording,world,score;
  let enabled=false,paused=false,level=.82,reset=false,firstListen=false;
  let resuming,retryAt=0,lastDuck,openingUntil=0;
  const intakes=new Map(),right=vec(),rel=vec(),blast=vec();

  function setup(){
    ctx=new AudioContext({latencyHint:'interactive'});
    bus=mixBus(ctx);
    voices=voicePool(ctx,96,16);
    ctx.addEventListener('statechange',wake);
  }

  function spatial(position,eye){
    rel.subVectors(position,eye.position);
    const dist=Math.max(1,rel.length());
    if(!Number.isFinite(dist))return {near:0,pan:0};
    const pan=clamp(finite(rel.dot(right)/dist),-1,1)*.68;
    return {near:1/(1+(dist/147)**1.64),pan};
  }

  // A cut occupies one voice, including its whole tail. Playback rate is
  // constant for the entire cut, regardless of camera or simulation speed.
  function play(name,amp,{pan=0,to=pan,speed=1,offset=0,solo=false}={}){
    const buffer=clips[name];
    if(!buffer||!Number.isFinite(amp)||amp<=0||!Number.isFinite(offset)||offset>=buffer.duration)return;
    const bright=pulses.includes(name)||name==='transit';
    if(!solo&&voices.size>=80)return;
    const now=ctx.currentTime,rate=clamp(finite(speed,1),.6,1.35);
    const stereo=ctx.createStereoPanner(),gain=ctx.createGain();
    voices.route(stereo,solo?bus.solo:bus.battle);voices.route(gain,stereo);
    const src=voices.source(gain,buffer,Math.SQRT2,bright);
    if(!src)return;
    stereo.pan.setValueAtTime(clamp(finite(pan),-1,1),now);
    stereo.pan.linearRampToValueAtTime(clamp(finite(to),-1,1),now+(buffer.duration-offset)/rate);
    if(offset>0){
      gain.gain.setValueAtTime(0,now);
      gain.gain.linearRampToValueAtTime(amp,now+.025);
    }else gain.gain.value=amp;
    src.playbackRate.value=rate;
    src.start(now,Math.max(0,offset));
    return gain.gain;
  }

  function perform(cue,eye,offset=0){
    const {t,kind,field,site,unit:u,event:e}=cue;
    const r=random(world.seed+'/sound/'+kind+'/'+u.id+'/'+t);
    if(kind==='jump')return play('aperture',1,{solo:true,offset});
    if(kind==='final')return play('collapse',1,{solo:true,offset});
    if(kind==='drift')return play('drift',r.range(.04,.067),{speed:r.range(.8,1.13)});
    let pos=field?.p??u.pos;
    if(site){
      const cut=u.breach,hull=cut.bow&&site.point.x>cut.center.x?cut.bow:u;
      const part=field.weapon?null:u.breakup.cells[site.zone];
      if(part?.dead)return;
      blast.copy(site.point);
      if(part)blast.applyQuaternion(part.q).add(part.offset);
      pos=blast.multiplyScalar(hull.length).applyQuaternion(hull.rot).add(hull.pos);
    }
    const {near,pan}=spatial(pos,eye),power=.42+.58*near;
    const across=pan<0?1:-1;
    const pass={pan,to:across*r.range(.24,.61),speed:r.range(.72,1.15)};
    switch(kind){
      case 'crossing':
        return play('transit',.49,{pan:-.49,to:.53,speed:.76,offset});
      case 'wake':
        return play('breach1',.67,{pan:pan*.16,speed:.74,solo:true});
      case 'exit':
        return play('transit',.52,{pan:pan*.2,to:pan,speed:.66});
      case 'pull':
        return play('well',.51*power,{pan:pan*.14,speed:.87,solo:true});
      case 'release':
        return play('breach0',.73*power,{pan:pan*.1,speed:.69,solo:true});
      case 'core':
        return play('collapse',.7+.3*near,{offset:.7,solo:true});
      case 'rim':
        return play(r.pick(breaches),power*.22,{pan:pan*.49,speed:.79});
      case 'break': {
        const size=u.rank;
        const clip=u.failure==='drive'?'breach0':r.pick(breaches);
        const speed=r.range(.91,1.22)-size*.077;
        return play(clip,(.23+.18*size)*power,{pan:pan*.5,speed,solo:size>=3});
      }
      case 'collision':
      case 'fighter':
        return play(r.pick(breaches),.36*near,{pan,speed:r.range(1.11,1.34)});
      case 'hit':
        if(e.shield&&!e.shield.collapse)return play('pulse2',.29*power,pass);
        if(e.shield)return play('transit',.38*power,{pan,to:0,speed:r.range(.93,1.25)});
        if(e.system==='drive')return play('breach0',.44*power,{pan:pan*.45,speed:.83});
        return play(r.pick(breaches),power*(e.system ? .48 : .31),{pan,speed:r.range(.92,1.29)});
      case 'shot': {
        const strength=(e.featured||e.kill ? .64 : .52)*power;
        if(e.kind==='gravity'||e.kind==='missile'){
          return play('transit',strength,{...pass,speed:e.kind==='gravity' ? .62 : pass.speed});
        }
        if(e.kind==='lance')return play('pulse0',strength,{...pass,speed:r.range(.68,.92)});
        const light=e.kind==='bolt'||e.kind==='flak';
        const clip=e.kind==='ion'?'pulse2':e.kind==='rail'?'pulse1':r.pick(pulses);
        return play(clip,strength*(light ? .53 : 1),{...pass,speed:light?r.range(1.05,1.32):pass.speed});
      }
    }
  }

  // Follow slow motion by changing the level of a recorded intake. The
  // returning pressure is a separate cue, timed to the simulated aperture.
  function reactor(f,t,eye){
    const start=f.source.die,beat=f.t+.72;
    if(t<start||t>=beat){
      const amp=intakes.get(f);
      if(amp){amp.setTargetAtTime(0,ctx.currentTime,.009);intakes.delete(f);}
      return t<start?1:.03+.97*smoothstep(t-beat,.17,1.83);
    }
    const q=(t-start)/(beat-start),s=spatial(f.p,eye);
    let amp=intakes.get(f);
    if(!amp&&q<.93){
      amp=play('well',.001,{solo:true,pan:s.pan*.24,speed:.78,offset:q*1.72});
      if(amp){
        amp.cancelScheduledValues(ctx.currentTime);
        intakes.set(f,amp);
      }
    }
    const level=(.25+.41*s.near)*(.23+.77*q)*(1-smoothstep(q,.87,.96));
    amp?.setTargetAtTime(level,ctx.currentTime,.032);
    return 1-.97*smoothstep(q,.05,.79);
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
  function update(old,t,eye){
    if(!enabled||paused||!clips||!world||!Number.isFinite(old)||!Number.isFinite(t))return;
    if(ctx.state!=='running'){wake();return;}
    // prepareFire resolves blocked guns and shields before the first update.
    score??=eclipseScore(world);
    // On automatic battle rollover the previous timestamp still belongs
    // to the old world. Include the new time-zero cue exactly once.
    if(t<old){reset=true;old=t;}
    const restart=reset;
    if(reset){
      voices.fade();intakes.clear();lastDuck=undefined;openingUntil=0;reset=false;
    }
    // Protect the jump's breath and gap on late opt-in. The picture keeps
    // running. Seeking, changing battles and unmuting skip this introduction.
    if(firstListen&&old>1.55){
      play('aperture',.86,{solo:true});
      openingUntil=ctx.currentTime+2.55;
    }
    firstListen=false;
    if(ctx.currentTime<openingUntil)return;
    right.set(1,0,0).applyQuaternion(eye.quaternion);
    let duck=1;
    for(const f of world.wells){
      if(!f.weapon)duck=Math.min(duck,reactor(f,t,eye));
      else if(t>=f.t&&t<f.t+4.4)duck=Math.min(duck,.05+.95*smoothstep(t-f.t,3.2,4.4));
    }
    const final=world.kills.at(-1)?.die;
    if(t>=final-1.09&&t<final+3.1)duck=Math.min(duck,.02+.98*smoothstep(t-final,1.9,3.1));
    if(duck!==lastDuck){
      bus.battle.gain.setTargetAtTime(duck,ctx.currentTime,duck<1 ? .04 : .018);
      lastDuck=duck;
    }
    for(let i=eventIndex(score,restart?old-1.55:old);i<score.length&&score[i].t<=t;i++){
      const cue=score[i];
      if(cue.t>old)perform(cue,eye);
      else if(restart&&(cue.kind==='jump'||cue.kind==='final'&&old<=cue.unit.die)){
        perform(cue,eye,old-cue.t);
      }
    }
  }
  async function toggle(){
    if(!ctx)setup();
    enabled=!enabled;
    if(enabled){
      reset=true;
      if(!loading){
        firstListen=true;
        loading=decodeClips(ctx).then(bank=>{clips=bank;});
      }
      try{await Promise.all([ctx.resume(),loading]);}
      catch(error){enabled=false;loading=null;throw error;}
      if(paused)await ctx.suspend();
    }
    bus.master.gain.setTargetAtTime(enabled?level:0,ctx.currentTime,.029);
    if(!enabled)setTimeout(()=>{if(!enabled)ctx.suspend();},240);
    return enabled;
  }
  return {toggle,update,pause,seek(){reset=true;firstListen=false;},
    battle(w){world=w;reset=true;score=null;firstListen=false;},
    volume(v){level=clamp(finite(v,level),0,1);if(enabled&&bus)bus.master.gain.setTargetAtTime(level,ctx.currentTime,.04);},
    status(){return enabled?(clips?ctx.state:'loading'):'off';},
    record(){
      if(!recording){recording=ctx.createMediaStreamDestination();bus.master.connect(recording);}
      return recording.stream;
    }
  };
}
