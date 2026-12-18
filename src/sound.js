import {random,clamp,vec,smoothstep,eventIndex,finale} from './world.js';

// All voices, the stereo room response and the fly-by bed are synthesized on
// demand. The score clock runs independently through camera slow motion.
export function soundtrack(){
  let ctx,bus,master,limiter,music,sfx,space,ir,noise,w,score,root,beat,nextBeat,index;
  let enabled=false,paused=false,level=.8,effects=.8,cut='',lastSfx=0,fly,reset=false,firstNote=true;
  const prev=vec(),velocity=vec(),right=vec(),rel=vec(),motion=vec();
  const note=n=>440*2**((n-69)/12);
  const chords=[[0,7,12,15,22],[-4,3,7,12,19],[-9,-2,3,7,14],[-2,5,10,14,17],
    [-5,2,7,10,14],[-7,0,5,8,15],[3,10,15,19,22],[-2,5,10,12,17]];
  const gain=(dest,v=1)=>{const a=ctx.createGain();a.gain.value=v;a.connect(dest);return a;};
  function filter(dest,type,hz,q=.55){
    const b=ctx.createBiquadFilter();b.type=type;b.frequency.value=hz;b.Q.value=q;b.connect(dest);return b;
  }
  function pan(dest,x){
    const p=ctx.createStereoPanner();p.pan.value=clamp(x,-1,1);p.connect(dest);return p;
  }
  function env(dest,t,amp,attack,hold,tail){
    const a=gain(dest,0),g=a.gain;
    g.setValueAtTime(0,t);g.linearRampToValueAtTime(amp,t+attack);
    g.setValueAtTime(amp,t+attack+hold);g.exponentialRampToValueAtTime(.00001,t+attack+hold+tail);
    return a;
  }
  function tone(dest,t,hz,duration,type='sine',end=hz){
    const o=ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(hz,t);
    if(end!==hz)o.frequency.exponentialRampToValueAtTime(end,t+duration*.76);
    o.connect(dest);o.start(t);o.stop(t+duration+.01);return o;
  }
  function wash(dest,t,duration,offset=0){
    const o=ctx.createBufferSource();o.buffer=noise;o.loop=true;o.connect(dest);
    o.start(t,offset%2);if(duration)o.stop(t+duration);return o;
  }
  function setup(){
    ctx=new AudioContext({latencyHint:'interactive'});
    const rate=ctx.sampleRate,r=random('armada/reverb');
    noise=ctx.createBuffer(1,2*rate,rate);
    const data=noise.getChannelData(0);
    for(let i=0;i<data.length;i++) data[i]=r()*2-1;
    ir=ctx.createBuffer(2,Math.floor(rate*3.48),rate);
    for(let ch=0;ch<2;ch++){
      const a=ir.getChannelData(ch);
      for(let i=0;i<a.length;i++)a[i]=(2*r()-1)*(1-i/a.length)**3.6*Math.min(1,i/1040);
    }
    master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
    limiter=ctx.createDynamicsCompressor();
    Object.assign(limiter.threshold,{value:-17});limiter.knee.value=12;
    limiter.ratio.value=5;limiter.attack.value=.005;limiter.release.value=.28;
    limiter.connect(master);
    mix();
  }
  function mix(){
    if(bus){
      const old=bus;old.gain.setTargetAtTime(0,ctx.currentTime,.033);
      fly.source.stop(ctx.currentTime+.3);
      setTimeout(()=>old.disconnect(),420);
    }
    bus=gain(limiter);
    music=gain(bus,level*.89);sfx=gain(bus,effects*.91);
    const reverb=ctx.createConvolver();reverb.buffer=ir;
    reverb.connect(gain(bus,.42));space=filter(reverb,'lowpass',5500);
    music.connect(space);sfx.connect(gain(space,.41));
    const p=pan(sfx,0),a=gain(p,0),b=filter(a,'bandpass',380,1.4);
    fly={pan:p.pan,amp:a.gain,hz:b.frequency,source:wash(b,ctx.currentTime)};
    cut='';lastSfx=0;
  }
  function battle(world){
    w=world;
    const r=random(w.seed+'/music');
    root=r.pick([34,35,36,38,39,41]);
    beat=60/r.pick([84,88,92,96,98]);
    const form=r.pick([[0,1,2,3,4,1,5,7],[0,5,1,3,0,2,6,7],[0,1,4,7,6,3,5,3]]);
    const phrase=r.pick([[12,15,14,10,12,19,17,14],[19,17,15,12,10,14,12,7],[7,10,12,15,19,22,17,14]]);
    score={form,phrase};
    seek(0);
  }
  function seek(t){
    index=Math.floor(t/beat*2);
    // Coalesce all scrub events while paused into one mixer reset on resume.
    if(ctx&&enabled)reset=true;
  }
  // Detuned string and horn sections. Each attack opens the filter before
  // falling back into the sustained body of the note.
  function strings(time,pitch,length,amp,x,brass=false){
    const h=note(pitch),rise=brass?.11:.43;
    const a=env(pan(music,x),time,amp,rise,Math.max(0,length-rise),brass?1.27:2.2);
    const b=filter(a,'lowpass',h*1.13,.91);
    b.frequency.setValueAtTime(h*1.13,time);
    b.frequency.exponentialRampToValueAtTime(Math.min(5100,h*(brass?6.4:3.3)),time+rise*1.57);
    b.frequency.exponentialRampToValueAtTime(h*1.32,time+length+.4);
    for(const d of [-.004,.003]){
      const o=tone(b,time,h*(1+d),length+2.25,'sawtooth');
      if(brass){
        const vibrato=tone(gain(o.detune,5),time,4.7+d*26,length+1.55);
        vibrato.detune.value=pitch*.08;
      }
    }
    if(brass)tone(a,time,h*.5,length+1.54,'triangle');
  }
  function drum(t,hz,amp,x,tail){
    const out=pan(music,x);
    tone(env(out,t,amp,.007,0,tail),t,hz*2.7,tail*.45,'sine',hz*.94);
    tone(env(out,t,amp*.72,.012,.02,tail*1.38),t,hz,tail*1.48,'sine',hz*.81);
    wash(filter(env(out,t,amp*.95,.003,0,tail*.55),'bandpass',hz*9,.74),t,tail,.54);
    wash(filter(env(out,t,amp*.18,.002,0,.088),'highpass',2100),t,.13,.8);
  }
  function playTick(n,time,t){
    const bar=Math.floor(n/8),i=n%8;
    const end=t>=finale-.7,build=smoothstep(t,0,84),push=smoothstep(t,109,155);
    const chord=chords[end?0:score.form[bar%8]], bass=note(root+chord[0]);
    if(i===0 || firstNote){
      firstNote=false;
      const len=Math.max(.43,(8-i)*.5*beat);
      for(let j=0;j<chord.length;j++)strings(time,root+chord[j]+(j>2?12:0),len+.18,
        (.049+build*.018)*(j<2?1:.61),[-.22,.39,-.56,.68,-.72][j]);
      tone(env(music,time,.165,.21,len*.78,1.23),time,bass,len+1.54);
      if(!end&&bar%4===3){
        const swell=env(music,time,.135,len-.12,.06,1.8);
        const f=filter(swell,'bandpass',280,.72);
        f.frequency.exponentialRampToValueAtTime(3300,time+len);wash(f,time,len+2);
      }
    }
    if(end)return;
    if((i===0||i===5)&&(bar%8!==5||i===0))drum(time,i?69:49,(i?.135:.31)+push*.06,i?.32:-.16,i?.81:1.55);
    if((i===3||i===6||i===7)&&(bar%4===3||push>.18))drum(time,88+i*6,.102,.41-i*.095,.47);
    if(i%2===0||build>.3){
      const step=[1,2,3,2,1,2,4,3][(i+(bar%2)*2)%8];
      const freq=note(root+chord[step]+12);
      const out=pan(music,i%3===0?-.48:.34);
      const v=env(out,time,.053+build*.018,.028,.034,.31);
      tone(filter(v,'lowpass',freq*3.3),time,freq,.4,'sawtooth');
      if(i%4===0)tone(env(out,time,.049,.004,0,1.9),time,freq*2,2);
    }
    if((i===0||i===4)&&(bar%8<4 || build>.44)){
      const melody=score.phrase[(bar%4)*2+Number(i>0)];
      const pitch=root+melody+12;
      strings(time,pitch,beat*(i===0?1.72:1.26),.049+push*.024,.13,true);
      if(push>.25)strings(time,pitch-12,beat*1.7,.044,-.19,true);
    }
  }
  function spatial(u,eye){
    rel.subVectors(u.pos,eye.position);
    const dist=Math.max(1,rel.length());rel.divideScalar(dist);
    const doppler=clamp(125/(125+motion.subVectors(u.vel,velocity).dot(rel)),.63,1.64);
    return {gain:1/(1+(dist/147)**1.64),pan:rel.dot(right)*.94,doppler,dist};
  }
  function explosion(u,eye,now){
    const s=spatial(u,eye), power=(.17+u.rank*.19)*(.17+.85*s.gain);
    const t=now+Math.min(.22,s.dist*.00053),dest=pan(sfx,s.pan);
    const len=.61+u.rank*.64;
    const a=env(dest,t,power*2.35,.007,.035,len);
    const crunch=filter(a,'lowpass',1700*s.doppler,1.1);
    crunch.frequency.exponentialRampToValueAtTime(88,t+len*.6);
    wash(crunch,t,len+.1,u.id*.17);
    wash(filter(env(dest,t,power*2.9,.05,.06,len*1.62),'lowpass',103),t,len*1.72,.9);
    tone(env(dest,t,power*1.2,.015,.02,len),t,(109-u.rank*10)*s.doppler,len,'sine',28);
    if(u.rank>=2)drum(t+.07,46,power*.46,s.pan,1.5);
  }
  function weapon(e,eye,now){
    const s=spatial(e.gun,eye);
    if(s.gain<.048)return;
    const dest=pan(sfx,s.pan),hz=(e.gun.f.side?333:494)*s.doppler;
    const t=now+s.dist*.00023;
    if(e.kind==='missile'){
      const b=filter(env(dest,t,s.gain*.26,.08,.04,.84),'bandpass',hz*2.5);
      b.frequency.exponentialRampToValueAtTime(hz*.65,t+.73);wash(b,t,.98);
    }else if(e.kind==='ray'){
      tone(env(dest,t,.154*s.gain,.02,.15,.68),t,hz*1.8,.85,'triangle',hz*.18);
      tone(env(dest,t,.08*s.gain,.022,.1,.76),t,hz*1.83,.9,'sine',hz*.193);
      wash(filter(env(dest,t,s.gain*.29,.011,.04,.51),'bandpass',hz*1.3),t,.58);
    }else{
      const size=e.kind==='bolt'?.064:.106;
      tone(env(dest,t,s.gain*size,.003,0,.27),t,hz*2.6,.24,'triangle',hz*.29);
      wash(filter(env(dest,t,s.gain*.11,.002,0,.19),'lowpass',2300),t,.22);
    }
  }
  function update(old,t,eye,dt,mode){
    if(!enabled||paused||!ctx)return;
    const now=ctx.currentTime;
    if(reset){
      mix();nextBeat=now+.06;reset=false;firstNote=true;
    }
    if(cut!==mode||dt===0)velocity.setScalar(0);
    else velocity.subVectors(eye.position,prev).multiplyScalar(1/dt).clampLength(0,75);
    prev.copy(eye.position);cut=mode;
    right.set(1,0,0).applyQuaternion(eye.quaternion);
    if(nextBeat<now-.13)nextBeat=now+.018;
    while(nextBeat<now+.17){
      playTick(index++,nextBeat,t);nextBeat+=beat*.5;
    }
    for(const u of w.kills)if(u.die>old&&u.die<=t)explosion(u,eye,now);
    for(let i=eventIndex(w.events,old);i<w.events.length&&w.events[i].t<t;i++){
      const e=w.events[i];
      if(now>lastSfx+.091&&e.gun.pos.distanceToSquared(eye.position)<190000){
        weapon(e,eye,now);lastSfx=now;
      }
    }
    let nearest=null,d=Infinity;
    for(const fighter of w.fighters){
      if(t>=fighter.die){
        if(fighter.die>old&&fighter.pos.distanceToSquared(eye.position)<3900)explosion(fighter,eye,now);
        continue;
      }
      const dist=fighter.pos.distanceToSquared(eye.position);
      if(dist<d){nearest=fighter;d=dist;}
    }
    if(nearest){
      const s=spatial(nearest,eye);
      fly.amp.setTargetAtTime(.55/(1+d/530),now,.11);
      fly.hz.setTargetAtTime(520*s.doppler,now,.095);
      fly.pan.setTargetAtTime(s.pan,now,.09);
    }else fly.amp.setTargetAtTime(0,now,.17);
  }
  async function toggle(t){
    if(!ctx)setup();
    enabled=!enabled;
    if(enabled){
      await ctx.resume();seek(t);
      if(paused)await ctx.suspend();
    }
    master.gain.setTargetAtTime(enabled?.82:0,ctx.currentTime,.029);
    if(!enabled)setTimeout(()=>{if(!enabled)ctx.suspend();},240);
    return enabled;
  }
  return {toggle,update,seek,battle,
    pause(mute){paused=mute;if(enabled){if(mute)ctx.suspend();else ctx.resume();}},
    levels(a,b){level=a;effects=b;if(ctx){music.gain.setTargetAtTime(level*.89,ctx.currentTime,.04);sfx.gain.setTargetAtTime(effects*.91,ctx.currentTime,.04);}},
    status(){return enabled?ctx.state:'off';},
    record(){const out=ctx.createMediaStreamDestination();master.connect(out);return out.stream;}
  };
}
