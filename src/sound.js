import {random,clamp,vec,eventIndex,smoothstep} from './world.js';
import {voicePool} from './voices.js';

const finite=(value,fallback=0)=>Number.isFinite(value)?value:fallback;

// Only events excite the mix. In particular, flying close to a stationary
// hull or holding formation with a fighter must not start a noise bed.
export function soundscape(){
  let ctx,master,out,noise,w,voices,recording;
  const intakes=new Map();
  let transient;
  let enabled=false,paused=false,level=.82,cut='',lastSfx=0,reset=false;
  const prev=vec(),velocity=vec(),right=vec(),rel=vec(),motion=vec(),blast=vec();
  function send(node,dest){
    if(voices)voices.route(node,dest);
    else node.connect(dest);
    return node;
  }
  const gain=(dest,v=1)=>{const a=ctx.createGain();a.gain.value=v;return send(a,dest);};
  function filter(dest,type,hz,q=.55){
    const b=ctx.createBiquadFilter();b.type=type;b.frequency.value=hz;b.Q.value=q;return send(b,dest);
  }
  function pan(dest,x){
    const p=ctx.createStereoPanner();p.pan.value=clamp(finite(x),-1,1);return send(p,dest);
  }
  function env(dest,t,amp,attack,hold,tail){
    const a=gain(dest,0),g=a.gain;
    g.setValueAtTime(0,t);g.linearRampToValueAtTime(amp,t+attack);
    g.setValueAtTime(amp,t+attack+hold);g.exponentialRampToValueAtTime(.00001,t+attack+hold+tail);
    return a;
  }
  // Noise-driven resonances of a flexing hull. The initial pressure front,
  // structural slap and long sub tail all have independent decay constants.
  // Render once into PCM so large salvos never allocate oscillators.
  const bank=[];
  function makeImpact(seed,base,seconds,tension){
    const rate=ctx.sampleRate,r=random(seed),count=Math.round(seconds*rate);
    const buffer=ctx.createBuffer(1,count,rate),data=buffer.getChannelData(0);
    let lo=0,mid=0,high=0,phase=0,peak=.1,drift=0,rumble=0;
    for(let i=0;i<count;i++){
      const t=i/rate,y=2*r()-1;
      lo+=.009*(y-lo);mid+=.061*(y-mid);high+=.27*(y-high);
      drift+=.0013*(y-drift);rumble+=.004*(lo-rumble);
      phase+=Math.PI*2*base*(.79+.76*Math.exp(-32*t)+.21*Math.exp(-4*t)+.74*drift)/rate;
      const front=Math.tanh((3.41*mid+high+y*.43)*Math.exp(-t*36));
      const punch=(Math.sin(phase)+.32*Math.sin(phase*1.83+.8)+3.6*lo)*Math.exp(-t*(4.7+tension));
      const tail=Math.tanh(12*rumble+4.5*lo+mid*.48)*Math.exp(-t*3.86/seconds);
      const steel=(high-mid)*(.19+.81*Math.sin(t*84)**8)*Math.exp(-t*3.6);
      data[i]=(front*.46+punch*.74+tail*.85+steel*tension*.24)*Math.min(1,t*640)*(1-i/count);
      peak=Math.max(peak,Math.abs(data[i]));
    }
    for(let i=0;i<count;i++)data[i]/=peak;
    return buffer;
  }
  function impact(dest,t,which,amp,speed=1){
    if(!Number.isFinite(t)||!Number.isFinite(amp))return;
    const s=voices.source(dest,bank[which],amp);
    if(!s)return;
    s.playbackRate.value=clamp(finite(speed,1),.64,1.56);s.start(t);
  }
  function wash(dest,t,duration,offset=0){
    const o=voices.source(dest,noise);
    if(!o)return;
    o.loop=true;o.start(t,finite(offset)%4,duration);
  }
  function setup(){
    ctx=new AudioContext({latencyHint:'interactive'});
    const rate=ctx.sampleRate,r=random('armada/reverb');
    noise=ctx.createBuffer(1,4*rate,rate);
    const data=noise.getChannelData(0);
    for(let i=0;i<data.length;i++) data[i]=r()*2-1;
    bank.push(makeImpact('implosion',43,4.7,.6),makeImpact('cannon',63,1.39,3.8),
      makeImpact('impact',54,2.38,1.7),makeImpact('flak',87,.68,5.1));
    const ir=ctx.createBuffer(2,Math.floor(rate*2.7),rate);
    for(let ch=0;ch<2;ch++){
      const a=ir.getChannelData(ch);
      for(let i=0;i<a.length;i++)a[i]=(2*r()-1)*(1-i/a.length)**3.6*Math.min(1,i/1040);
    }
    // The volume fader sits after dynamics so quiet settings stay quiet.
    master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
    const saturator=ctx.createWaveShaper();
    const curve=new Float32Array(4097);
    for(let i=0;i<curve.length;i++)curve[i]=.92*Math.tanh((i/2048-1)*1.71);
    saturator.curve=curve;saturator.oversample='2x';saturator.connect(master);
    const weight=filter(saturator,'lowshelf',111,.7);weight.gain.value=3.4;
    const body=filter(weight,'peaking',196,.86);body.gain.value=2.2;
    const subsonic=filter(body,'highpass',24,.66);
    const limiter=ctx.createDynamicsCompressor();
    limiter.threshold.value=-14;limiter.knee.value=10;
    limiter.ratio.value=4.2;limiter.attack.value=.008;limiter.release.value=.24;
    limiter.connect(subsonic);
    const room=ctx.createConvolver();room.buffer=ir;room.connect(gain(limiter,.29));
    const bus=gain(limiter);bus.connect(room);
    out=gain(bus);transient=gain(bus);
    voices=voicePool(ctx,96);
    ctx.addEventListener('statechange',wake);
  }
  function mix(){
    voices.fade();intakes.clear();
    cut='';lastSfx=0;
  }
  function spatial(u,eye,position=u.pos){
    rel.subVectors(position,eye.position);
    const dist=Math.max(1,rel.length());
    if(!Number.isFinite(dist))return {gain:0,pan:0,doppler:1,dist:1000};
    rel.divideScalar(dist);
    const radial=finite(motion.subVectors(u.vel,velocity).dot(rel));
    const doppler=clamp(125/Math.max(1,125+radial),.63,1.64);
    return {gain:1/(1+(dist/147)**1.64),pan:clamp(finite(rel.dot(right)),-1,1)*.94,doppler,dist};
  }
  function tone(dest,t,hz,duration){
    const osc=voices.source(dest);
    if(!osc)return;
    osc.frequency.setValueAtTime(hz,t);
    osc.start(t);osc.stop(t+duration);
    return osc.frequency;
  }
  // Follow battle time through the director's slow motion. Two resonances
  // converge on a narrowing intake, then cut out just before full aperture.
  function collapse(field,eye,old,t,now){
    const start=field.source.die,beat=field.t+.72;
    if(t<start||old>=beat)return 1;
    const s=spatial(field.source,eye,field.p),power=.36+.91*s.gain;
    if(t<beat){
      let a=intakes.get(field);
      if(!a){
        const stereo=pan(transient,s.pan),amp=gain(stereo,0),air=filter(amp,'bandpass',160,2.4);
        wash(gain(air,2.7),now,4.4,1.3);
        a={stereo,amp,air,lo:tone(gain(amp,.21),now,62,4.4),hi:tone(gain(amp,.11),now,428,4.4)};
        intakes.set(field,a);
      }
      const q=(t-start)/(beat-start),rise=q*q;
      a.stereo.pan.setTargetAtTime(s.pan*(1-.78*q),now,.04);
      a.air.frequency.setTargetAtTime(165+1650*rise,now,.024);
      a.lo?.setTargetAtTime(62+204*rise,now,.025);
      a.hi?.setTargetAtTime(428-162*rise,now,.025);
      a.amp.gain.setTargetAtTime(power*(.11+1.23*rise)*(1-smoothstep(q,.89,.966)),now,.016);
      return 1-.97*smoothstep(q,.05,.79);
    }
    intakes.get(field)?.amp.gain.setTargetAtTime(0,now,.009);
    intakes.delete(field);
    const dest=pan(transient,s.pan*.52);
    // Pressure drop, octave-rich body for small speakers and two receding
    // reflections. The stereo room impulse also receives the whole event.
    for(const [delay,hz,end,amp,tail] of [[0,168,38,1.38,2.95],[.012,311,79,.62,1.86],[.019,446,119,.34,1.21]]){
      const at=now+delay;
      const pitch=tone(env(dest,at,power*amp,.009,.061,tail),at,hz,tail+.1);
      pitch?.exponentialRampToValueAtTime(end,at+.19);
      pitch?.exponentialRampToValueAtTime(end*.79,at+tail);
    }
    impact(dest,now,0,power*1.12,.69);
    const body=filter(env(dest,now,power*3.7,.006,.02,1.7),'lowpass',880,1.45);
    body.frequency.setValueAtTime(880,now);body.frequency.exponentialRampToValueAtTime(84,now+.29);
    wash(body,now,1.8);
    for(const side of [-1,1]){
      const at=now+.46+side*.139,echo=pan(transient,side*.73);
      impact(filter(echo,'lowpass',247),at,2,power*.57,.76+side*.08);
      wash(filter(env(echo,at,power*1.59,.18,.08,3.54),'bandpass',94+side*22,1.74),at,3.9);
    }
    return .03;
  }
  // Three pressure fronts arrive at the hull. The 130–250 Hz body
  // and a short shearing transient remain audible on phone speakers.
  function shock(dest,t,power,variation){
    impact(dest,t,0,power*1.72,.79+.09*variation);
    impact(dest,t+.046,2,power*.94,1.02+.18*variation);
    const front=filter(env(dest,t,power*4.25,.004,.046,1.28),'lowpass',385,1.31);
    front.frequency.exponentialRampToValueAtTime(82,t+.66);
    wash(front,t,1.51,variation*2.7);
    wash(filter(env(dest,t+.036,power*3.1,.12,.19,2.4),'bandpass',153,.89),t+.036,2.89,2.79);
    for(const side of [-1,1]){
      const arm=pan(dest,side*.77),delay=side<0?.075:.136;
      const crush=filter(env(arm,t+delay,power*2.1,.014,.09,1.06),'bandpass',560+side*182,1.1);
      wash(crush,t+delay,1.24,2.3+side*.42);
      wash(filter(env(arm,t+delay+.083,power*4.2,.26,.28,4.24),'lowpass',83+side*13,1.14),
        t+delay+.083,4.86,1.1+side*.51);
    }
  }
  function jump(u,eye,t,pre){
    const s=spatial(u,eye),dest=pan(out,s.pan*.82);
    const major=u.rank===4;
    const power=(.28+.86*s.gain)*(major?1:u.rank===3?.48:.12);
    if(pre){
      const b=filter(env(dest,t,power*1.6,.64,0,.25),'bandpass',78,1.6);
      b.frequency.setValueAtTime(78,t);b.frequency.exponentialRampToValueAtTime(1540,t+.65);
      wash(b,t,.92,u.id*.37);
      wash(filter(env(dest,t,power*4.8,.58,.04,.32),'lowpass',118,1.5),t,.97,2.6);
    }else{
      const body=filter(env(dest,t,power*4.2,.009,.03,2.62),'lowpass',2200,1.25);
      body.frequency.setValueAtTime(2200,t);body.frequency.exponentialRampToValueAtTime(55,t+1.34);
      wash(body,t,2.78,.41*u.id);
      wash(filter(env(dest,t,power*.34,.002,0,.29),'highpass',640),t,.33);
      impact(dest,t,0,power*1.54,u.rank===4?.91:1.16);
      if(major)shock(dest,t,power*1.12,u.f.side);
      if(major)wash(filter(env(dest,t+.12,power*3.1,.19,.04,3.8),'lowpass',112),t+.12,4.14);
    }
  }
  function explosion(u,eye,now){
    const s=spatial(u,eye), power=(.17+u.rank*.21)*(.24+.88*s.gain);
    const t=now+Math.min(.22,s.dist*.00053),dest=pan(out,s.pan);
    const len=.63+u.rank*.76;
    if(u.rank>=2)shock(dest,t,power*(u.rank===4?1.86:1.04),Math.abs(Math.sin(u.id)));
    if(u.rank>=2){
      const crack=pan(out,s.pan*.84);
      // Bolt failures precede the bulk of the low-frequency pressure front.
      const stress=filter(env(crack,t,power*1.53,.002,.048,.5),'bandpass',1180,.73);
      wash(stress,t,.58,u.id*.37);
      for(const g of u.breakup.parts){
        if(!g.impulse)continue;
        impact(crack,t+g.start,3,power*.3,1+g.spin*.57);
        impact(crack,t+g.after,2,power*Math.min(.67,g.impulse*5),.67+g.spin*.46);
      }
    }
    if(u.rank===4){
      const crack=pan(transient,s.pan*.45);
      shock(crack,t+1.12,1.09,.21);
      for(let j=0;j<9;j++)impact(crack,t+1.55+j*.193,2,(1-j/10)*.8,.72+.42*Math.abs(Math.sin(j)));
    }
    const crunch=filter(env(dest,t,power*3.15,.007,.035,len),'lowpass',1700*s.doppler,1.1);
    crunch.frequency.setValueAtTime(1700*s.doppler,t);crunch.frequency.exponentialRampToValueAtTime(88,t+len*.6);
    wash(crunch,t,len+.1,u.id*.17);
    wash(filter(env(dest,t,power*4.2,.05,.06,len*1.62),'lowpass',103),t,len*1.82,.9);
    impact(dest,t,u.rank>=2?0:2,power*1.84,(1.13-u.rank*.053)*s.doppler);
    if(u.failure==='magazine')for(const [i,delay] of [.23,.47,.86,1.14].entries())impact(dest,t+delay,1,power*(1.26-i*.16),.84+i*.11);
    if(u.failure==='drive')wash(filter(env(dest,t,power*2.7,.05,.44,2.37),'lowpass',570),t,3.1,2.4);
    if(u.rank>=2){
      for(let i=0;i<u.rank*2;i++){
        const when=t+.13+i*.18+.075*Math.sin(i+u.id);
        const crack=filter(env(dest,when,power*(1.1-i*.086),.006,.032,.87),'lowpass',300+750*Math.abs(Math.sin(u.id+i)));
        wash(crack,when,1.02,i*.39);
      }
    }
  }
  function weapon(e,eye,now,hit){
    // Leave room for collapses, hull failures and the finishing salvo.
    if(!e.kill&&voices.size>=64)return;
    const s=spatial(hit?e.target:e.gun,eye);
    const dest=pan(out,s.pan),t=now+Math.min(.24,s.dist*.00044);
    const p=(.087+.91*s.gain)*(e.broadside?.89:e.kind==='bolt'?.48:.98);
    const shell=e.kind==='rail'||e.kind==='missile';
    const rolloff=filter(dest,'lowpass',Math.max(360,5800/(1+s.dist*.018)),.71);
    if(hit){
      impact(rolloff,t,shell?2:3,p*(shell?1.09:.48),s.doppler);
      if(e.kind==='flak')for(let j=1;j<=6;j++)impact(rolloff,t+j*.047,3,p*.29,.86+j*.089);
    }else if(e.kind==='missile'||e.kind==='gravity'){
      wash(filter(env(rolloff,t,p*1.39,.05,.21,1.2),'lowpass',690,1.2),t,1.53);
      impact(rolloff,t,1,p*.59,.87);
    }else if(e.kind==='lance'||e.kind==='ion'){
      const l=e.kind==='lance'?.62:.19;
      wash(filter(env(rolloff,t,p*1.27,.022,l,.54),'bandpass',291,1.26),t,l+.63);
      wash(filter(env(rolloff,t,p*2.73,.014,l,.72),'lowpass',139,1.45),t,l+.8);
      impact(rolloff,t,1,p*.84,.84);
    }else{
      const bolt=e.kind==='bolt';
      impact(rolloff,t,bolt?3:1,p*(bolt?.32:shell?1.36:.82),s.doppler);
      if(e.kind==='rail'||e.broadside){
        const kick=filter(env(rolloff,t,p*2.74,.005,.033,1.26),'lowpass',352,1.53);
        kick.frequency.exponentialRampToValueAtTime(73,t+.71);wash(kick,t,1.43,e.gun.id*.16);
        impact(rolloff,t+.033,2,p*.78,.81);
      }
      if(!bolt&&!shell)impact(rolloff,t+.083,1,p*.36,s.doppler*1.16);
    }
  }
  let resuming,retryAt=0,lastDuck;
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
      // Another suspend can leave the preceding resume pending until a
      // fresh resume is issued, even when both toggles ran in one frame.
      resuming=null;retryAt=0;
      ctx.suspend();
    }else wake();
  }
  function update(old,t,eye,dt,mode){
    if(!enabled||paused||!ctx||!Number.isFinite(old)||!Number.isFinite(t))return;
    // A suspended context has a frozen clock. Never queue a backlog on it.
    if(ctx.state!=='running'){wake();return;}
    const now=ctx.currentTime;
    if(reset){mix();reset=false;}
    const final=w.kills.at(-1).die,until=final-t;
    let duck=until>0&&until<.58?.034:1;
    if(cut!==mode||!(dt>0))velocity.setScalar(0);
    else velocity.subVectors(eye.position,prev).multiplyScalar(1/dt).clampLength(0,75);
    prev.copy(eye.position);cut=mode;
    right.set(1,0,0).applyQuaternion(eye.quaternion);
    for(const u of w.ships){
      if(u.arrive-.67>old&&u.arrive-.67<=t&&(u.rank>=3||u.id%4===0))jump(u,eye,now,true);
      if(u.arrive>old&&u.arrive<=t)jump(u,eye,now,false);
      if(u.depart-.67>old&&u.depart-.67<=t)jump(u,eye,now,true);
      if(u.depart>old&&u.depart<=t)jump(u,eye,now,false);
      if(u.die>old&&u.die<=t&&!u.breakup.core)explosion(u,eye,now);
    }
    for(const hit of w.collisions){
      if(hit.t<=old||hit.t>t)continue;
      const s=spatial(hit.u,eye),dest=pan(out,s.pan),power=.16+.96*s.gain;
      impact(dest,now,2,power,.78);
      for(let i=0;i<5;i++)impact(dest,now+.03+i*.047,3,power*(.45-i*.07),.84+i*.12);
      wash(filter(env(dest,now,power*1.28,.018,.04,1.37),'bandpass',762,.74),now,1.52,hit.u.id*.1);
    }
    for(const field of w.wells){
      const cut=field.source.breach;
      // Sample rim failures in battle time, including slow motion. Keep the
      // reactor's intake and the gravity torpedo's pressure drop clear.
      if(cut?.sites&&t>field.t+(field.weapon?3.09:.72)&&old<cut.time+8){
        for(const site of cut.sites){
          const at=cut.time+site.delay;
          if(at<=old||at>t||site.seed%3!==1)continue;
          const hull=cut.bow&&site.point.x>cut.center.x?cut.bow:field.source;
          blast.copy(site.point);
          const part=field.weapon?null:field.source.breakup.cells[site.zone];
          if(part?.dead)continue;
          if(part)blast.applyQuaternion(part.q).add(part.offset);
          blast.multiplyScalar(hull.length).applyQuaternion(hull.rot).add(hull.pos);
          const s=spatial(field.source,eye,blast);
          impact(pan(transient,s.pan),now,3,(.12+.55*s.gain)*site.size,.77+site.size*.63);
        }
      }
      if(!field.weapon){
        duck=Math.min(duck,collapse(field,eye,old,t,now));
        if(t>=field.t+.72)duck=Math.min(duck,.03+.97*smoothstep(t-field.t,.91,2.55));
      }else if(field.t>=old&&field.t<t){
        const s=spatial(field.source,eye),dest=pan(out,s.pan);
        const power=.42+s.gain;
        wash(filter(env(dest,now,power*3.5,2.83,.045,.36),'lowpass',118,1.56),now,3.43,2.1);
        shock(dest,now+3.09,power*1.04,.17);
      }
    }
    if(duck!==lastDuck){
      out.gain.setTargetAtTime(duck,now,duck<1?.06:.012);
      lastDuck=duck;
    }
    for(let i=eventIndex(w.events,old-5);i<w.events.length&&w.events[i].t<t;i++){
      const e=w.events[i];
      if(e.blocked)continue;
      if(e.t>=old&&(now>lastSfx+.071||e.kill)){
        weapon(e,eye,now,false);lastSfx=now;
      }
      if(e.end>old&&e.end<=t&&!e.kill)weapon(e,eye,now,true);
    }
    for(const fighter of w.fighters){
      if(fighter.die>old&&fighter.die<=t&&fighter.pos.distanceToSquared(eye.position)<3900)explosion(fighter,eye,now);
    }
  }
  async function toggle(){
    if(!ctx)setup();
    enabled=!enabled;
    if(enabled){
      reset=true;
      await ctx.resume();
      if(paused)await ctx.suspend();
    }
    master.gain.setTargetAtTime(enabled?level:0,ctx.currentTime,.029);
    if(!enabled)setTimeout(()=>{if(!enabled)ctx.suspend();},240);
    return enabled;
  }
  return {toggle,update,pause,seek(){reset=true;},battle(world){w=world;reset=true;},
    volume(v){level=clamp(finite(v,level),0,1);if(enabled&&master)master.gain.setTargetAtTime(level,ctx.currentTime,.04);},
    status(){return enabled?ctx.state:'off';},
    record(){
      if(!recording){recording=ctx.createMediaStreamDestination();master.connect(recording);}
      return recording.stream;
    }
  };
}
