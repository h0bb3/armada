import {Matrix4,Ray,Vector3} from 'three';
import {warpDuration} from '../world.js';

// What hull is under the pointer. The boxes sort out the candidates and the
// plating itself decides, so that a crescent is not hit through its opening.
const vec=()=>new Vector3();
export function picker(eye,w,wrecks){
  const world=new Ray(),local=new Ray(),frame=new Matrix4(),pose=new Matrix4(),at=vec(),a=vec(),b=vec(),c=vec(),scale=vec(),one=vec().set(1,1,1);
  function plating(u,ids){
    const p=u.model.geo.attributes.position.array,z=u.model.geo.attributes.zone.array;
    let best=Infinity;
    for(let i=0;i<z.length;i+=3){
      const code=z[i];
      if(code<0||code%4096>31.5)continue;
      if(ids&&!ids.has(Math.floor(code/4096)-1))continue;
      a.fromArray(p,i*3);b.fromArray(p,i*3+3);c.fromArray(p,i*3+6);
      if(local.intersectTriangle(a,b,c,false,at)){const d=at.distanceToSquared(local.origin);if(d<best)best=d;}
    }
    return Math.sqrt(best);
  }
  function cast(x,y,t,own){
    world.origin.setFromMatrixPosition(eye.matrixWorld);
    world.direction.set(x/innerWidth*2-1,1-y/innerHeight*2,.5).unproject(eye).sub(world.origin).normalize();
    let hit=null,near=Infinity,self=null,selfNear=Infinity;
    const test=(u,s,box)=>{
      frame.compose(u.pos,u.rot,scale.setScalar(u.length));
      if(s)frame.multiply(pose.compose(s.g.offset,s.g.q,one));
      local.copy(world).applyMatrix4(frame.invert());
      if(!local.intersectBox(box,at)||at.distanceTo(local.origin)*u.length>near)return;
      const d=plating(u,s?.set)*u.length;
      if(u===own){if(d<selfNear){selfNear=d;self={u,s};}}
      else if(d<near){near=d;hit={u,s};}
    };
    for(const u of w.ships){
      if(t<u.arrive||t>u.depart+warpDuration)continue;
      if(t<=u.die){
        const geo=u.model.geo;if(!geo.boundingBox)geo.computeBoundingBox();
        test(u,null,geo.boundingBox);
      }else for(const s of wrecks.get(u)??[])if(!s.g.dead)test(u,s,s.box);
    }
    // Something that touches the held ship is what one points at, not the ship.
    return self&&selfNear+own.length*.6<near?self:hit;
  }
  // A finger or a small wreck is allowed a miss.
  return (x,y,t,slack,own)=>{
    let hit=cast(x,y,t,own);
    for(let i=0;!hit&&i<8;i++)hit=cast(x+Math.cos(i*Math.PI/4)*slack,y+Math.sin(i*Math.PI/4)*slack,t,own);
    return hit;
  };
}
