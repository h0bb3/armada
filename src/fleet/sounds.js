import {decodeClips} from '../audio/clips.js';

// The few sounds of the fleet screen are cut from the battle's own
// recordings, muffled as if heard through the hull. Each layer is a clip, its
// level, its speed, the highest frequency let through, when it starts, how
// long it lasts and how slowly it comes in.
export const hand={
  // A ship settles into its place: a heavy hull, and the jets that stop it.
  place:[['ram0',.42,.62,620,0,.75],['rcs',.2,.7,1500,.02,.34,.03]],
  // A module locks to the plating.
  fit:[['railstrike',.36,.55,1000,0,.34],['embed',.2,.6,1300,.07,.22]],
  // A card is turned: one leaves, another lands.
  deal:[['rcs',.26,1.5,2600,0,.2,.03],['embed',.2,1.15,1700,.17,.16],['railstrike',.14,.9,1200,.17,.2]],
  // Power comes back: repairs, upgrades, collected scrap.
  power:[['reboot',.95,.7,1100,0,1.1,.06]],
  // The fleet gathers speed and is gone.
  attack:[['exit',.6,.7,1500,0,1.9,.12],['warp',.26,.6,420,.1,1.6,.1]]
};
export function lay(ctx,clips,layers,to,at){
  for(const [name,level,rate,cutoff,wait,long,rise=.004] of layers){
    const buffer=clips.take(name);if(!buffer)continue;
    const s=ctx.createBufferSource(),low=ctx.createBiquadFilter(),low2=ctx.createBiquadFilter(),gain=ctx.createGain(),t=at+wait;
    s.buffer=buffer;s.playbackRate.value=rate;
    for(const f of [low,low2]){f.type='lowpass';f.frequency.value=cutoff;f.Q.value=.5;}
    gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(level,t+rise);
    gain.gain.setTargetAtTime(0,t+long*.4,long*.17);
    s.connect(low).connect(low2).connect(gain).connect(to);s.start(t);s.stop(t+long*1.3);
  }
}
export function handSounds(){
  let ctx,clips;
  const names=[...new Set(Object.values(hand).flat().map(l=>l[0]))];
  return {async play(name){
    try{
      ctx??=new AudioContext();if(ctx.state!=='running')ctx.resume();
      clips=await (clips??=decodeClips(ctx,names));
      lay(ctx,clips,hand[name],ctx.destination,ctx.currentTime+.005);
    }catch{}
  },
  // What is made on the spot. It gives back a way to stop.
  make(how){
    try{ctx??=new AudioContext();if(ctx.state!=='running')ctx.resume();return how(ctx,ctx.destination);}catch{}
  }};
}
