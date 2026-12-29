// What a finger did, by its own clock. A page that was busy hears of a stroke
// late and all at once, and before its own timers have said that something was
// held. So whoever asks where a finger set off, and how long it had rested
// there, gets the answer from the points it went through.
const edges=[5,10,12];
// Without the points the last one has to do.
export const points=e=>{const l=e.getCoalescedEvents?.();return l?.length?l:[e];};
export const begin=e=>({x:e.clientX,y:e.clientY,t:e.timeStamp,off:{}});
export function follow(s,list){
  for(const p of list){
    const dx=p.clientX-s.x,dy=p.clientY-s.y,far=Math.hypot(dx,dy);
    for(const n of edges)if(far>=n)s.off[n]??={dx,dy,x:p.clientX,rest:p.timeStamp-s.t};
  }
}
const strokes=new Map();
// Where it first was that far away, or nothing yet.
export const off=(id,far)=>strokes.get(id)?.off[far];
// Before everyone else who listens.
if(typeof window!=='undefined'){
  addEventListener('pointerdown',e=>{strokes.set(e.pointerId,begin(e));},true);
  addEventListener('pointermove',e=>{const s=strokes.get(e.pointerId);if(s)follow(s,points(e));},true);
  for(const k of ['pointerup','pointercancel'])addEventListener(k,e=>strokes.delete(e.pointerId),true);
}
