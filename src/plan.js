import {Vector3,Quaternion} from 'three';

// Structured clone preserves cycles and shared references, but drops Three's
// prototypes. Identify the instances in the worker, before the copy. Send the
// flight paths by ownership transfer so only one copy of each can be live.
export function pack(world){
  const vectors=[],rotations=[],seen=new Set(),buffers=new Set();
  function visit(o){
    if(!o||typeof o!=='object'||seen.has(o))return;
    seen.add(o);
    if(o instanceof Vector3)vectors.push(o);
    else if(o instanceof Quaternion)rotations.push(o);
    else if(ArrayBuffer.isView(o))buffers.add(o.buffer);
    else if(Array.isArray(o)||o instanceof Set)o.forEach(visit);
    else for(const key of Object.keys(o))visit(o[key]);
  }
  visit(world);
  return [{world,vectors,rotations},[...buffers]];
}

export function unpack({world,vectors,rotations}){
  for(const v of vectors)Object.setPrototypeOf(v,Vector3.prototype);
  for(const q of rotations)Object.setPrototypeOf(q,Quaternion.prototype);
  return world;
}

// A manual switch never waits on the worker. Use a completed plan only for
// its own seed, and fall back to the same synchronous generator on failure.
export function planAhead(seed){
  const plan={seed};
  let worker;
  try{
    worker=new Worker(new URL('./planner.js?v=PLANNER_REVISION',import.meta.url),{type:'module'});
    plan.cancel=()=>worker.terminate();
    worker.onmessage=({data})=>{
      // Pages can serve a newer file at the old tab's versioned URL.
      // Never use a simulation from a different build for a shared seed.
      if(data?.version==='PLANNER_VERSION'&&data.world?.seed===seed)plan.data=data;
      else plan.failed=true;
      worker.terminate();
    };
    worker.onerror=worker.onmessageerror=event=>{
      event.preventDefault();
      worker.terminate();
      plan.failed=true;
    };
    worker.postMessage(seed);
  }catch{
    worker?.terminate();
    plan.failed=true;
  }
  return plan;
}
