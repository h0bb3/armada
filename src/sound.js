import {random,clamp,vec,eventIndex,smoothstep} from './world.js';
import {voicePool} from './voices.js';

const finite=(value,fallback=0)=>Number.isFinite(value)?value:fallback;

// Only events excite the mix. In particular, flying close to a stationary
// hull or holding formation with a fighter must not start a noise bed.
export function soundscape(){
  let ctx,master,out,noise,w,voices,recording;
  const intakes=new Map();
  let transient;
  let enabled=false,paused=false,level=.82,cut='',nextShot=0,reset=false;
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
  // Swept, noise-excited resonators. Cache several different bends per
  // material so a salvo needs just one pooled source per moving texture.
  const bank={};
  function texture(seed,seconds,attack,from,to,width,metal){
    const rate=ctx.sampleRate,r=random(seed),count=Math.round(seconds*rate);
    const buffer=ctx.createBuffer(1,count,rate),data=buffer.getChannelData(0);
    const ratio=r.range(1.38,1.81),bend=r.range(.12,.48),sweep=(to/from)**(1/count);
    const rolloff=1-Math.exp(-2*Math.PI*2100/rate);
    let hz=from,low=0,band=0,damped=0,vibration=0,flex=0,phase=0,edge=0,peak=.01;
    for(let i=0;i<count;i++){
      const t=i/rate,x=i/count,y=2*r()-1;
      // The hull flexes unevenly. Its two modes slide apart as it tears.
      vibration+=(y-vibration)*85/rate;
      flex+=(vibration-flex)*36/rate;
      const step=2*Math.PI*hz/rate*(1+clamp(3*flex,-.17,.17));
      hz*=sweep;
      const f=Math.min(.48,step);
      low+=f*band;
      band+=f*(y-low-width*band);
      phase+=step;
      edge+=step*(ratio+bend*x);
      const ringing=Math.sin(phase)+.47*Math.sin(edge);
      const strain=metal*(.38+Math.min(.9,Math.abs(22*vibration)))*ringing;
      const swell=smoothstep(t,0,attack)*(1-x)**2;
      // Dampen the resonator itself before normalising and pitching it.
      // A parallel broadband layer used to follow every material.
      damped+=rolloff*(band+strain-damped);
      data[i]=damped*swell;
      peak=Math.max(peak,Math.abs(data[i]));
    }
    for(let i=0;i<count;i++)data[i]/=peak;
    return buffer;
  }
  function textures(){
    bank.shield=[texture('refraction',.87,.089,570,1620,.23,.47),
      texture('ripple',.68,.072,890,1430,.31,.38),texture('deflection',.91,.094,1190,680,.27,.39)];
    bank.quench=[texture('discharge',1.68,.15,1460,265,.39,.31),
      texture('field loss',1.94,.18,1020,220,.57,.28)];
    bank.arc=[texture('filament',.55,.058,820,1710,.53,.13),
      texture('spark',.48,.064,1410,660,.69,.085),
      texture('bolt',.71,.075,1150,770,.37,.14)];
    bank.plasma=[texture('ion',1.06,.127,970,490,.53,.21),
      texture('plasma',.87,.09,710,1630,.61,.22),
      texture('lance',1.32,.16,510,1060,.74,.15)];
    bank.rail=[texture('bore',1.2,.104,385,1240,.68,.054),
      texture('rail',.79,.084,1580,370,.39,.11),
      texture('coil',.93,.112,680,284,.83,.079)];
    bank.steel=[texture('plate',1.13,.098,745,530,.41,.075),
      texture('hull',1.43,.17,465,830,.47,.057),
      texture('shear',.83,.086,1140,660,.57,.05)];
    bank.vent=[texture('gas',1.31,.102,940,285,1.12,.008),
      texture('seam',.85,.069,430,1380,.87,.014),
      texture('jet',1.74,.147,710,190,1.34,.021)];
  }
  // Key the sound to the event, independent of skipped frames and of the
  // random sequences used by the simulation and the camera.
  const variation=(id,at)=>random(w.seed+'/audio/'+id+'/'+at);
  function play(dest,t,material,amp,r,speed=1){
    if(!Number.isFinite(t)||!Number.isFinite(amp))return;
    const buffer=r.pick(bank[material]),ratio=r.range(.78,1.26);
    const s=voices.source(dest,buffer,amp,true);
    if(!s)return;
    s.playbackRate.value=clamp(finite(speed,1)*ratio,.65,1.65);
    s.start(t);
  }
  function wash(dest,t,duration,offset=0,bright=false){
    const o=voices.source(dest,noise,1,bright);
    if(!o)return;
    o.loop=true;o.start(t,finite(offset)%4,duration);
  }
  // One broad moving band, without a pitched onset. Start at a fresh noise
  // offset even when two vents open on the same frame.
  function sweep(dest,t,r,level,attack,hold,tail,from,to,q=.81){
    const b=filter(env(dest,t,level,attack,hold,tail),'bandpass',from,q);
    b.frequency.setValueAtTime(from,t);
    b.frequency.exponentialRampToValueAtTime(to,t+attack+hold+tail*.53);
    wash(b,t,attack+hold+tail,r()*4,Math.max(from,to)>=800);
  }
  function rumble(dest,t,r,power){
    sweep(dest,t,r,power*4.8,r.range(.16,.29),.23,r.range(2.4,3.8),
      r.range(141,284),r.range(39,70));
    sweep(dest,t+r.range(.06,.21),r,power*5.4,r.range(.31,.53),.18,4.1,
      r.range(61,98),r.range(34,48),1.25);
  }
  function setup(){
    ctx=new AudioContext({latencyHint:'interactive'});
    const rate=ctx.sampleRate,r=random('armada/reverb');
    noise=ctx.createBuffer(1,4*rate,rate);
    const data=noise.getChannelData(0);
    // Colour the shared excitation once. Even a low bandpass sweep leaks
    // white noise through its upper skirt when many hulls break together.
    const cutoff=1-Math.exp(-2*Math.PI*1560/rate);
    let low=0;
    for(let i=0;i<data.length;i++){
      low+=cutoff*(r()*2-1-low);
      data[i]=low;
    }
    textures();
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
    // Bound the *sum*, including room returns and saturation harmonics.
    // Web Audio lowpass Q is in dB. These two sections form a fourth-order
    // Butterworth response, with additional attenuation above the shelf.
    const ceiling=filter(filter(master,'lowpass',3900,-5.33),'lowpass',3900,2.32);
    const dark=filter(ceiling,'highshelf',3200);dark.gain.value=-10;
    saturator.curve=curve;saturator.oversample='2x';saturator.connect(dark);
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
    voices=voicePool(ctx,96,16);
    ctx.addEventListener('statechange',wake);
  }
  function mix(){
    voices.fade();intakes.clear();
    cut='';nextShot=0;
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
        const r=variation('intake',field.t),tuning=r.range(.92,1.12);
        const stereo=pan(transient,s.pan),amp=gain(stereo,0),air=filter(amp,'bandpass',160,r.range(1.9,3.2));
        wash(gain(air,2.7),now,4.4,r()*4,true);
        a={stereo,amp,air,tuning,lo:tone(gain(amp,.21),now,62,4.4),hi:tone(gain(amp,.11),now,428,4.4)};
        intakes.set(field,a);
      }
      const q=(t-start)/(beat-start),rise=q*q;
      a.stereo.pan.setTargetAtTime(s.pan*(1-.78*q),now,.04);
      a.air.frequency.setTargetAtTime((165+1650*rise)*a.tuning,now,.024);
      a.lo?.setTargetAtTime((62+204*rise)*a.tuning,now,.025);
      a.hi?.setTargetAtTime((428-162*rise)*a.tuning,now,.025);
      a.amp.gain.setTargetAtTime(power*(.11+1.23*rise)*smoothstep(q,0,.24)*(1-smoothstep(q,.89,.966)),now,.036);
      return 1-.97*smoothstep(q,.05,.79);
    }
    intakes.get(field)?.amp.gain.setTargetAtTime(0,now,.009);
    intakes.delete(field);
    const dest=pan(transient,s.pan*.52),r=variation('core',field.t);
    // Keep the moment of silence, then let a slowly drifting sub swell
    // through the escaping gas. Reflections merge into the same bloom.
    const hz=r.range(44,55);
    const pitch=tone(env(dest,now,power*.53,.34,.21,3.8),now,hz,4.36);
    pitch?.exponentialRampToValueAtTime(hz*.69,now+2.7);
    rumble(dest,now,r,power);
    play(dest,now,'vent',power*.54,r,.75);
    for(const side of [-1,1]){
      const echo=pan(transient,side*.73);
      sweep(echo,now+r.range(.16,.52),r,power*2.7,.32,.16,3.7,
        r.range(110,220),r.range(55,80),1.45);
    }
    return .03;
  }
  // One pressure wave per fleet. Keep the sub near the centre even while
  // the carrier is still far down the jump corridor. Join partway through
  // the rise if the listener enables sound during the opening shot.
  const approachTime=1.46;
  function approach(u,eye,t,left){
    const r=variation(u.id,u.arrive),dest=pan(out,spatial(u,eye).pan*.21);
    const end=r.range(46,51),start=end*.55**(left/approachTime);
    for(const [ratio,amp] of [[1,.28],[2.04,.105]]){
      const pitch=tone(env(dest,t,amp,left,.014,1.13),t,start*ratio,left+1.15);
      pitch?.exponentialRampToValueAtTime(end*ratio,t+left);
    }
    sweep(dest,t,r,3.8,left*.94,.04,1.28,79,375,1.53);
  }
  function arrive(u,eye,t){
    const s=spatial(u,eye),r=variation(u.id,u.arrive);
    if(u.rank<4){
      // The escort folds into the carrier's wake, with no second attack.
      const power=(.24+.76*s.gain)*(u.rank===3?1.86:u.rank===2?.86:.33);
      sweep(pan(out,s.pan),t,r,power,r.range(.19,.42),.07,r.range(1.7,2.9),
        r.range(157,410),r.range(56,112),1.27);
      return;
    }
    const hz=r.range(46,51),power=.83+.31*s.gain,dest=pan(out,s.pan*.28);
    // Let the hull resonance open slowly into the pressure front. The
    // stretched upper mode gives the wave weight on smaller speakers.
    const sub=tone(env(dest,t,power*.56,.31,.38,5.7),t,hz*.92,6.4);
    sub?.exponentialRampToValueAtTime(hz*.67,t+3.4);
    sweep(dest,t,r,power*5.7,.28,.26,4.7,198,49,1.36);
    // Reflections arrive from opposite walls at different times. Their
    // resonances spread as they decay into the shared stereo reverb.
    for(const side of [-1,1]){
      const echo=pan(out,side*.84),at=t+r.range(.08,.31);
      const mode=hz*(side<0?1.91:2.86);
      const tail=env(echo,at,power*(side<0?.16:.11),.47,.19,6);
      tail.gain.exponentialRampToValueAtTime(power*.012,at+3.28);
      const pitch=tone(tail,at,mode,6.68);
      pitch?.exponentialRampToValueAtTime(mode*r.range(.73,.85),at+4.9);
      sweep(echo,at,r,power*3.1,.64,.27,5.7,r.range(221,372),r.range(62,95),2);
    }
  }
  function depart(u,eye,t,pre,at){
    const s=spatial(u,eye),dest=pan(out,s.pan*.82),r=variation(u.id,at);
    const major=u.rank===4;
    const power=(.28+.86*s.gain)*(major?1:u.rank===3?.48:.12);
    if(pre){
      sweep(dest,t,r,power*1.6,.64,0,.25,r.range(72,113),r.range(670,1120),1.6);
      sweep(dest,t,r,power*4.8,.58,.04,.32,58,r.range(92,161));
    }else{
      sweep(dest,t,r,power*2.6,r.range(.15,.26),.08,2.4,r.range(420,830),72);
      play(dest,t,'vent',power*.56,r);
      if(major)rumble(dest,t,r,power*1.54);
    }
  }
  function explosion(u,eye,now){
    const s=spatial(u,eye),power=(.17+u.rank*.21)*(.24+.88*s.gain);
    const t=now+Math.min(.22,s.dist*.00053),dest=pan(out,s.pan),r=variation(u.id,u.die);
    const len=.9+u.rank*.64;
    play(dest,t,'vent',power*.88,r,s.doppler);
    sweep(dest,t,r,power*2.65,r.range(.106,.21),.09,len,
      r.range(430,970)*s.doppler,r.range(67,140));
    if(u.rank<2)return;
    rumble(dest,t,r,power*(u.rank===4?1.87:1.13));
    play(dest,t,'steel',power*.81,r,.82);
    // Each rupture comes from an actual section of hull giving way.
    // The magazine vents through the gaps instead of firing a timed volley.
    for(const g of u.breakup.parts){
      if(!g.impulse)continue;
      const amp=power*Math.min(.41,g.impulse*4);
      play(dest,t+g.after,r()<.52?'steel':'vent',amp,r,.83+g.spin);
      if(u.failure==='magazine'&&r()<.4)play(dest,t+g.start,'vent',amp*.72,r);
    }
    if(u.failure==='drive')sweep(dest,t,r,power*2.2,.24,.41,2.48,340,r.range(860,1510),1.98);
    if(u.rank===4){
      const crack=pan(transient,s.pan*.45);
      // A second narrow rumble can beat against the first and leave a
      // short pitched pulse in the otherwise quiet tail of the finale.
      sweep(crack,t+r.range(.64,1.08),r,4.6,.47,.29,3.35,162,63,.74);
      play(crack,t+r.range(.51,.89),'steel',.68,r,.7);
    }
  }
  function weapon(e,eye,now,hit){
    // Leave room for collapses, hull failures and the finishing salvo.
    if(!e.kill&&!e.shield?.collapse&&voices.size>=64)return;
    const s=spatial(hit?e.target:e.gun,eye),r=variation(e.gun.id,hit?e.end:e.t);
    const bolt=e.kind==='bolt',secondary=e.broadside&&e.mount>0;
    // Dozens of distant fighters can hit the same plate together. Thin
    // those layers by distance and salience, not at a fixed clock rate.
    const detail=bolt?.11+.76*s.gain:secondary?.23+.61*s.gain:.46+.88*s.gain;
    if(!e.kill&&!e.featured&&!e.shield?.collapse&&e.kind!=='gravity'&&r()>detail)return;
    const t=now+Math.min(.24,s.dist*.00044);
    const p=(.048+.95*s.gain)*(secondary?.54:bolt?.43:.98)*r.range(.55,1.11);
    const shell=e.kind==='rail'||e.kind==='missile',energy=e.kind==='lance'||e.kind==='ion';
    const dest=filter(pan(out,s.pan),'lowpass',r.range(2800,4300)/(1+s.dist*.009),-3);
    if(bolt&&e.t>w.kills.at(-1).die){
      // Isolated fighter shots carry across the wreckage after the fleet
      // falls silent. Give them a soft wake instead of a dry arc.
      play(dest,t,'plasma',p*.23,r,.76);
    }else if(hit&&e.shield){
      const loss=e.shield.collapse;
      play(dest,t,loss?'quench':'shield',p*(loss?1.14:.76),r,loss?.92:s.doppler);
      if(loss)sweep(dest,t,r,p*1.85,.16,.12,1.44,r.range(990,1540),265,1.47);
    }else if(hit&&e.system==='drive'){
      play(dest,t,'vent',p*.81,r,.83);
      sweep(dest,t,r,p*.93,.24,.31,1.8,890,260,1.16);
    }else if(hit){
      const material=bolt?'arc':energy||e.kind==='flak'?'vent':'steel';
      play(dest,t,material,p*(shell?.87:.42),r,s.doppler);
    }else if(e.kind==='missile'||e.kind==='gravity'){
      play(dest,t,'vent',p*.66,r);
      sweep(dest,t,r,p*1.73,.19,.28,1.34,r.range(195,330),r.range(790,1670));
    }else if(energy){
      const hold=e.kind==='lance'?.62:.19;
      sweep(dest,t,r,p*1.63,.127,hold,1.1,r.range(330,690),r.range(120,310),1.34);
      play(dest,t,'plasma',p*.67,r,s.doppler);
    }else{
      const material=bolt?'arc':e.kind==='flak'?'vent':e.kind==='plasma'?'plasma':'rail';
      play(dest,t,material,p*(bolt?.49:shell?1.03:.78),r,s.doppler);
      // A broadside has a single continuous wake under its staggered barrels.
      if(!secondary&&(e.broadside||shell))
        sweep(dest,t,r,p*3.4,r.range(.14,.26),r.range(.19,.42),r.range(1.25,2.1),
          r.range(180,386),r.range(72,145));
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
    const now=ctx.currentTime,restart=reset;
    if(reset){mix();reset=false;}
    const final=w.kills.at(-1).die,until=final-t;
    let duck=until>0&&until<.58?.034:1;
    if(cut!==mode||!(dt>0))velocity.setScalar(0);
    else velocity.subVectors(eye.position,prev).multiplyScalar(1/dt).clampLength(0,75);
    prev.copy(eye.position);cut=mode;
    right.set(1,0,0).applyQuaternion(eye.quaternion);
    for(const u of w.ships){
      const left=u.arrive-t;
      if(u.rank===4&&left>.12&&left<=approachTime&&(restart||old<u.arrive-approachTime))
        approach(u,eye,now,left);
      if(u.arrive>old&&u.arrive<=t)arrive(u,eye,now);
      if(u.depart-.67>old&&u.depart-.67<=t)depart(u,eye,now,true,u.depart-.67);
      if(u.depart>old&&u.depart<=t)depart(u,eye,now,false,u.depart);
      if(u.die>old&&u.die<=t&&!u.breakup.core)explosion(u,eye,now);
    }
    for(const hit of w.collisions){
      if(hit.t<=old||hit.t>t)continue;
      const s=spatial(hit.u,eye),dest=pan(out,s.pan),power=.16+.96*s.gain;
      const r=variation(hit.u.id,hit.t);
      play(dest,now,'steel',power,r,.79);
      sweep(dest,now,r,power*1.52,.083,.05,1.56,r.range(970,1560),224);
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
          const r=variation(site.seed,at);
          play(pan(transient,s.pan),now,r()<.72?'vent':'steel',
            (.12+.55*s.gain)*site.size,r,.81+site.size*.57);
        }
      }
      if(!field.weapon){
        duck=Math.min(duck,collapse(field,eye,old,t,now));
        if(t>=field.t+.72)duck=Math.min(duck,.03+.97*smoothstep(t-field.t,.91,2.55));
      }else if(field.t>=old&&field.t<t){
        const s=spatial(field.source,eye),dest=pan(out,s.pan);
        const power=.42+s.gain,r=variation('torpedo',field.t);
        sweep(dest,now,r,power*4.2,2.83,.045,.36,r.range(53,78),r.range(130,192),1.49);
        rumble(dest,now+3.09,r,power*1.25);
        play(dest,now+3.09,'steel',power*.68,r,.78);
      }
    }
    if(duck!==lastDuck){
      out.gain.setTargetAtTime(duck,now,duck<1?.06:.012);
      lastDuck=duck;
    }
    for(let i=eventIndex(w.events,old-5);i<w.events.length&&w.events[i].t<t;i++){
      const e=w.events[i];
      if(e.blocked)continue;
      if(e.t>=old&&(now>=nextShot||e.kill||e.featured&&e.mount===0)){
        weapon(e,eye,now,false);
        nextShot=now+variation('spacing',e.t).range(.045,.127);
      }
      const impact=e.shield?.at??e.end;
      if(!e.miss&&(impact===e.t?impact>=old:impact>old)&&impact<=t&&(!e.kill||e.shield))weapon(e,eye,now,true);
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
