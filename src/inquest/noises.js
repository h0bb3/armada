// Sounds that belong to the inquest and not to the battle. They are the
// battle's own recordings, slowed down or played backwards.
export function noises(audio){
  let desk=null,pull=null,bed=null,taken=new Map(),last=0;
  function ready(){
    const d=audio.desk;
    if(!d||d.ctx.state!=='running')return null;
    if(desk?.ctx!==d.ctx)desk=d;
    return desk;
  }
  function buffer(name,reverse){
    const key=name+reverse;
    if(taken.has(key))return taken.get(key);
    let b=desk.clips.take(name);
    if(reverse){
      const r=desk.ctx.createBuffer(b.numberOfChannels,b.length,b.sampleRate);
      for(let c=0;c<b.numberOfChannels;c++){const x=b.getChannelData(c).slice().reverse();r.copyToChannel(x,c);}
      b=r;
    }
    taken.set(key,b);
    return b;
  }
  function voice(name,{gain=1,rate=1,reverse=false,low=0,loop=false,when=0,length=0,attack=.004}={}){
    if(!ready())return null;
    const {ctx,out}=desk,src=ctx.createBufferSource(),env=ctx.createGain(),at=ctx.currentTime+when;
    src.buffer=buffer(name,reverse);src.playbackRate.value=rate;src.loop=loop;
    let end=src;
    if(low){const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=low;src.connect(f);end=f;src.filter=f;}
    end.connect(env).connect(out);
    env.gain.setValueAtTime(0,at);env.gain.linearRampToValueAtTime(gain,at+attack);
    if(length){env.gain.setValueAtTime(gain,at+length*.6);env.gain.linearRampToValueAtTime(0,at+length);}
    src.start(at);if(length)src.stop(at+length+.02);
    src.onended=()=>{src.disconnect();env.disconnect();};
    return {src,env};
  }
  return {
    // Time running backwards through one piece of metal.
    drag(speed,depth){
      if(!ready())return;
      const {ctx}=desk,now=ctx.currentTime,level=Math.min(1,Math.abs(speed)/9);
      if(!pull&&level>.02)pull=voice('cruiser0',{gain:0,rate:.5,reverse:true,low:900,loop:true});
      if(!pull)return;
      pull.env.gain.setTargetAtTime(.34*level**.6,now,.05);
      pull.src.playbackRate.setTargetAtTime(.34+.5*level+.2*depth,now,.08);
      pull.src.filter.frequency.setTargetAtTime(320+1500*level+900*depth,now,.08);
    },
    // The field: a very slow, very low copy of a flagship going down.
    field(on){
      if(!ready())return;
      const now=desk.ctx.currentTime;
      if(!bed)bed=voice('flagship',{gain:0,rate:.09,low:240,loop:true});
      bed?.env.gain.setTargetAtTime(on?.1:0,now,on?1.4:.12);
    },
    tick(strong){
      const now=performance.now();
      if(now-last<34)return;last=now;
      voice('armor',{gain:strong?.13:.05,rate:strong?1.5:2.3,length:.05});
    },
    knock(){voice('ram0',{gain:.4,rate:.8,length:1.1});},
    wake(){voice('battleship0',{gain:.5,rate:1.7,reverse:true,length:.62,attack:.4});voice('chain2',{gain:.5,rate:.7,when:.55,length:1.2});},
    sleep(){voice('collapse',{gain:.2,rate:.55,reverse:true,low:1200,length:.8,attack:.3});},
    take(){voice('embed',{gain:.4,rate:.8});},
    right(){voice('chain0',{gain:.42,rate:.6,length:1.4,low:1400});voice('reboot',{gain:.4,rate:1.12});voice('reboot',{gain:.3,rate:1.68,when:.16});},
    wrong(){voice('collision',{gain:.4,rate:.6,low:700,length:.7});}
  };
}
