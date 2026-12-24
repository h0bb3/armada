// A source can be started only once. Reuse its level control and slot, and
// count scheduled starts against the same budget as sounds already playing.
export function voicePool(ctx,limit){
  const idle=[],active=new Set(),paths=new WeakMap();
  // Effects form trees pointing towards the two permanent mix buses. A
  // shared filter or panner stays connected until its last input ends.
  function route(node,dest){
    if(dest)paths.set(node,{dest,inputs:0});
    else paths.delete(node);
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
  function source(dest,buffer,level=1,priority=0,release){
    if(active.size>=limit){
      let weakest;
      for(const slot of active){
        if(slot.priority<(weakest?.priority??priority))weakest=slot;
      }
      if(!weakest)return;
      // Disconnect synchronously, before attaching the new source. Its
      // eventual ended event must not release the recycled slot again.
      weakest.stolen=true;
      weakest.src.stop(ctx.currentTime);
      weakest.src.onended();
    }
    // Build the spatial path only once a voice has been admitted.
    if(typeof dest==='function')dest=dest();
    const slot=idle.pop()??{fader:ctx.createGain()};
    const src=buffer?ctx.createBufferSource():ctx.createOscillator();
    if(buffer)src.buffer=buffer;
    const {fader}=slot;
    fader.gain.cancelScheduledValues(0);
    fader.gain.value=level;
    src.connect(fader);fader.connect(dest);attach(dest);
    slot.src=src;slot.priority=priority;slot.fading=slot.stolen=false;active.add(slot);
    src.onended=()=>{
      src.onended=null;
      src.disconnect();fader.disconnect();detach(dest);
      slot.src=null;active.delete(slot);idle.push(slot);
      release?.(slot.stolen);
    };
    return src;
  }
  function fade(duration=.08){
    const now=ctx.currentTime;
    for(const slot of active){
      // A suspended clock cannot run a fade. Release the path now so a
      // paused seek does not leak the previous scene on resume.
      if(duration===0){
        slot.src.stop(now);
        slot.src.onended();
        continue;
      }
      if(slot.fading)continue;
      slot.fading=true;
      slot.fader.gain.setTargetAtTime(0,now,duration*.15);
      slot.src.stop(now+duration);
    }
  }
  return {route,source,fade,get size(){return active.size;}};
}
