// What a finger did, by its own clock. A page that was busy hears of a stroke
// late and all at once, and before its own timers have said that a ship was
// held. So whoever asks where a finger set off, and how long it had rested
// there, gets the answer from the points it went through, and all get the same.
const edges=[5,6,10,12];
// Without the points the last one has to do.
export const points=e=>{const l=e.getCoalescedEvents?.();return l?.length?l:[e];};
export const begin=e=>({x:e.clientX,y:e.clientY,t:e.timeStamp,off:{},taken:false});
export function follow(s,list){
  for(const p of list){
    const dx=p.clientX-s.x,dy=p.clientY-s.y,far=Math.hypot(dx,dy);
    for(const n of edges)if(far>=n)s.off[n]??={dx,dy,x:p.clientX,rest:p.timeStamp-s.t};
  }
}
// How fast it goes sideways. What it did last counts most, however often it was asked.
export const pace=(x,t)=>({x,t,v:0});
export function hurry(s,list){
  for(const p of list){const dt=p.timeStamp-s.t;if(dt<=0)continue;const w=1-.6**(dt/16);s.v+=w*((p.clientX-s.x)/dt-s.v);s.x=p.clientX;s.t=p.timeStamp;}
}
const strokes=new Map();
// Where it first was that far away, or nothing yet.
export const off=(id,far)=>strokes.get(id)?.off[far];
// A ship came loose under it. It turns no page any more, whatever becomes of the ship.
export const take=id=>{const s=strokes.get(id);if(s)s.taken=true;};
export const taken=id=>!!strokes.get(id)?.taken;
// Before everyone else who listens.
if(typeof window!=='undefined'){
  addEventListener('pointerdown',e=>{strokes.set(e.pointerId,begin(e));},true);
  addEventListener('pointermove',e=>{const s=strokes.get(e.pointerId);if(s)follow(s,points(e));},true);
  for(const k of ['pointerup','pointercancel'])addEventListener(k,e=>strokes.delete(e.pointerId),true);
}
