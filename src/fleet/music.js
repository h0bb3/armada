// The music: one piece for the fleet screen, one for a battle and one for a
// boss, each a loop of layers that are always in step. A battle begins with
// the first layer and the others come in as it gets worse. How it ended is a
// short piece of its own. The files are made by tools/music and are fetched
// the first time they are needed.
const lead=.25,pieces={yard:[72,24,1],battle:[126,24,3],boss:[92,16,3],win:[0,0,1],lose:[0,0,1]};
const loud={yard:.5,battle:.42,boss:.46,win:.62,lose:.6};
export function soundtrack(){
  let ctx,out,now=null,last=null,wanted=null,heat=0,ducked=false,turn=0;
  const files=new Map();
  const wake=()=>{
    ctx??=new AudioContext({latencyHint:'playback'});if(!out){out=ctx.createGain();out.connect(ctx.destination);}
    if(ctx.state!=='running'&&!document.hidden)ctx.resume().catch(()=>{});
  };
  const fetched=name=>{
    if(!files.has(name))files.set(name,Promise.all(Array.from({length:pieces[name][2]},(_,i)=>fetch(`music/${name}${pieces[name][2]>1?i+1:''}.ogg`).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer();}))).catch(e=>{files.delete(name);throw e;}));
    return files.get(name);
  };
  const decoded=async name=>(await Promise.all((await fetched(name)).map(b=>ctx.decodeAudioData(b.slice(0))))).map(b=>pieces[name][0]?joined(b,pieces[name]):b);
  // The codec leaves the two ends of a loop a little unlike each other. The
  // last hundredth of a second goes over into what comes before the start.
  function joined(buffer,[bpm,bars]){
    const rate=buffer.sampleRate,n=Math.round(rate*.01),from=Math.round(lead*rate),to=Math.round((lead+bars*240/bpm)*rate);
    for(let c=0;c<buffer.numberOfChannels;c++){const d=buffer.getChannelData(c);for(let i=1;i<=n;i++){const k=1-i/n;d[to-i]=d[to-i]*(1-k)+d[from-i]*k;}}
    return buffer;
  }
  const share=i=>i?Math.min(1,Math.max(0,(heat-(i===1?.12:.55))/.12)):1;
  function fade(piece,seconds,wait=0){
    if(!piece)return;
    const t=ctx.currentTime+wait;piece.gain.gain.cancelScheduledValues(t);piece.gain.gain.setTargetAtTime(0,t,seconds/4);
    piece.sources.forEach(s=>s.stop(t+seconds*1.6));
  }
  function begin(name,buffers,t,rise){
    const [bpm,bars]=pieces[name],gain=ctx.createGain(),layers=[];
    gain.gain.setValueAtTime(rise?0:loud[name],t);if(rise)gain.gain.linearRampToValueAtTime(loud[name],t+rise);gain.connect(out);
    const sources=buffers.map((buffer,i)=>{
      const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buffer;g.gain.value=share(i);
      if(bpm){s.loop=true;s.loopStart=lead;s.loopEnd=lead+bars*240/bpm;}
      s.connect(g).connect(gain);s.start(t,bpm?lead:0);layers.push(g);return s;
    });
    return {name,gain,layers,sources};
  }
  // After (seconds) leaves room for the end of the battle.
  async function play(name,{over=1.4,after=0}={}){
    if(wanted===name)return;
    wanted=name;wake();if(!after){turn++;fade(last,over);last=null;}
    const asked=ctx.currentTime;let buffers;
    try{buffers=await decoded(name);}catch{if(wanted===name)wanted=null;return;}
    if(wanted!==name)return;
    fade(now,over);now=begin(name,buffers,Math.max(ctx.currentTime+.06,asked+after),name==='yard'?over:.08);
  }
  async function sting(name,wait=0){
    wake();const asked=ctx.currentTime,mine=++turn;
    fade(now,.5,wait);now=wanted=null;
    try{const buffers=await decoded(name);if(mine===turn)last=begin(name,buffers,Math.max(ctx.currentTime+.06,asked+wait),0);}catch{}
  }
  document.addEventListener('visibilitychange',()=>{if(!ctx||!wanted)return;if(document.hidden)ctx.suspend().catch(()=>{});else ctx.resume().catch(()=>{});});
  return {play,sting,ready:name=>{fetched(name).catch(()=>{});},
    // How bad the battle is, from 0 to 1.
    heat(v){if(Math.abs(v-heat)<.01)return;heat=v;if(now)now.layers.forEach((g,i)=>g.gain.setTargetAtTime(share(i),ctx.currentTime,.9));},
    // While the battle stands still the music steps back.
    duck(on){if(!ctx||on===ducked)return;ducked=on;out.gain.setTargetAtTime(on?.35:1,ctx.currentTime,.25);},
    stop(over=.6){turn++;wanted=null;fade(last,over);fade(now,over);now=last=null;},
    get playing(){return wanted;},get heatNow(){return heat;},get ctx(){return ctx;},get out(){return out;},get now(){return now;},get last(){return last;}};
}
