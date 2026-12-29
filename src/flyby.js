import {vec,clamp,eventIndex} from './world.js';
import {missilePosition,transform,onField,barrelSide} from './fireControl.js';

// Distances are relative to the moving camera. Check the whole segment so
// even a rail round crossing the near field between frames gets one pass.
export function flybys(){
  const tracks=new Map(),camera=vec(),rel=vec(),delta=vec(),closest=vec();
  const start=vec(),end=vec(),point=vec();
  let last,view;
  function clear(){tracks.clear();last=undefined;}
  function update(world,events,eye,t,dt,mode,emit){
    if(last===t)return;
    if(!(dt>0)||dt>.25||mode!==view||camera.distanceTo(eye.position)>Math.max(12,dt*230))clear();
    if(!(dt>0))dt=.001;
    view=mode;camera.copy(eye.position);
    function sample(key,unit,pos,radius){
      rel.subVectors(pos,camera);
      if(!Number.isFinite(rel.lengthSq()))return;
      let track=tracks.get(key);
      if(!track){
        track={relative:rel.clone(),position:vec(),cents:0};
        tracks.set(key,track);
      }
      track.position.copy(pos);track.t=t;
      const prev=track.relative;
      delta.subVectors(rel,prev);
      const speed=delta.length()/dt;
      // Only the recorded pass is bent, by at most one semitone.
      const radial=delta.dot(rel)/(Math.max(1,rel.length())*dt);
      track.cents=-100*Math.tanh(radial/95);
      if(prev.lengthSq()>4*radius*radius)track.played=false;
      if(!track.played&&speed>12&&prev.dot(delta)<0){
        // Start shortly before closest approach, so a slow ship's whoosh
        // is still audible as it moves away.
        const q=-prev.dot(delta)/delta.lengthSq();
        closest.copy(prev).addScaledVector(delta,clamp(q,0,1));
        if((q-1)*dt<.18&&closest.lengthSq()<=radius*radius){
          track.played=true;
          emit({kind:'pass',t,unit,position:track.position,track,shot:key.e?key:null});
        }
      }
      prev.copy(rel);
    }
    for(const group of [world.ships,world.fighters])for(const u of group){
      if(t>=u.arrive&&t<u.die&&t<u.depart)sample(u,u,u.pos,20+.24*u.length);
    }
    for(let i=eventIndex(events,t-5);i<events.length&&events[i].t<=t;i++){
      const shot=events[i],e=shot.e;
      if(shot.kind!=='shot'||['lance','arc','swarm','vortex','prism','shard'].includes(e.kind))continue;
      const q=(t-shot.t)/(e.end-e.t);
      if(q>=1||e.kind!=='missile'&&t>=e.end)continue;
      start.copy(e.hit.launch).addScaledVector(e.hit.twin,barrelSide(e,shot.i));
      if(e.shield?.deflect)onField(e.target,e.shield.local,end);
      else end.copy(e.hit.end);
      if(e.kind==='missile')missilePosition(e,start,end,q,point,shot.i);
      else point.lerpVectors(start,end,q);
      sample(shot,e.gun,point,24);
    }
    for(const [key,track] of tracks)if(track.t!==t)tracks.delete(key);
    last=t;
  }
  return {update,clear};
}
