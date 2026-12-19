// A source can be started only once. Reuse its level control and slot, and
// count scheduled starts against the same budget as sounds already playing.
export function voicePool(ctx,limit,brightLimit=limit){
  const idle=[],active=new Set(),paths=new WeakMap();
  let brightCount=0;
  // Effects form trees pointing towards the two permanent mix buses. A
  // shared filter or panner stays connected until its last input ends.
  function route(node,dest){
    paths.set(node,{dest,inputs:0});
  }
  function attach(node){
    const path=paths.get(node);
    if(path&&path.inputs++===0){
      node.connect(path.dest);
      attach(path.dest);
    }
  }
  function detach(node){
    const path=paths.get(node);
    if(path&&--path.inputs===0){
      node.disconnect();
      detach(path.dest);
    }
  }
  function source(dest,buffer,level=1,bright=false){
    if(active.size>=limit||(bright&&brightCount>=brightLimit))return;
    const slot=idle.pop()??{fader:ctx.createGain()};
    const src=buffer?ctx.createBufferSource():ctx.createOscillator();
    if(buffer)src.buffer=buffer;
    const {fader}=slot;
    fader.gain.cancelScheduledValues(0);
    fader.gain.value=level;
    src.connect(fader);fader.connect(dest);attach(dest);
    slot.src=src;slot.fading=false;active.add(slot);
    if(bright)brightCount++;
    src.onended=()=>{
      src.onended=null;
      src.disconnect();fader.disconnect();detach(dest);
      if(bright)brightCount--;
      slot.src=null;active.delete(slot);idle.push(slot);
    };
    return src;
  }
  function fade(){
    const now=ctx.currentTime;
    for(const slot of active){
      if(slot.fading)continue;
      slot.fading=true;
      slot.fader.gain.setTargetAtTime(0,now,.012);
      slot.src.stop(now+.08);
    }
  }
  return {route,source,fade,get size(){return active.size;}};
}
