// Shared by test/pieces.test.js and test/shed.test.js.
import {Color,Quaternion} from 'three';
import {random,vec,course} from '../src/world.js';
import {design} from '../src/hulls.js';
import {bulkheads} from '../src/fracture.js';
import {openingTime} from '../src/breach.js';
import {weld,stamp,shed,settle} from '../src/pieces.js';

// The same steps as armada() in ships.js, without a renderer.
export function dress(w){
  const models=[];
  for(const f of w.fleets){
    f.color=new Color(f.light);
    for(let rank=1;rank<5;rank++){
      const units=f.ships.filter(u=>u.rank===rank),cut=units.find(u=>u.breach)?.breach;
      if(!units.some(u=>u.breakup||u.breach))continue;
      const model=design(w,f,rank,false,false,true),welded=weld(model,bulkheads(f,rank),cut);
      stamp(model,welded);
      for(const u of units){
        u.model=model;
        if(u.breach&&u.breach.time<u.die){
          const place={...u,vel:vec(),pos:vec(),rot:new Quaternion()};course(place,u.breach.time+openingTime);
          shed(u,welded,random(w.seed+'/shed/'+u.id),place);
        }
        if(u.breakup)settle(u,welded,random(w.seed+'/pieces/'+u.id));
      }
      models.push({f,rank,model,welded,units});
    }
  }
  return models;
}
// Joins the plating itself, point by point, without the cells of weld().
export const near=.0145;
export function islands(model,keep){
  const p=model.geo.attributes.position,z=model.geo.attributes.zone,cells=new Map(),root=[],at=[],size=[],tri=[vec(),vec(),vec()],q=vec();
  const find=a=>{while(root[a]!==a)a=root[a]=root[root[a]];return a;};
  const put=(x,y,s)=>{
    const id=root.push(root.length)-1,i=Math.floor(q.x/near),j=Math.floor(q.y/near),k=Math.floor(q.z/near);
    at.push(q.clone());size.push(s);
    for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++)for(const o of cells.get((i+a)*1e6+(j+b)*1e3+k+c)??[])
      if(find(o)!==find(id)&&at[o].distanceToSquared(q)<near*near)root[find(o)]=find(id);
    const key=i*1e6+j*1e3+k;(cells.get(key)??cells.set(key,[]).get(key)).push(id);
  };
  for(let i=0;i<model.solids.at(-1).end;i+=3){
    const code=z.getX(i),tag=Math.floor(code/4096)-1;
    if(code%4096>31||!keep(tag))continue;
    tri.forEach((v,k)=>v.fromBufferAttribute(p,i+k));
    const area=tri[1].clone().sub(tri[0]).cross(q.copy(tri[2]).sub(tri[0])).length();
    const n=Math.max(1,Math.ceil(Math.max(tri[0].distanceTo(tri[1]),tri[1].distanceTo(tri[2]),tri[2].distanceTo(tri[0]))/(near*.6)));
    for(let a=0;a<=n;a++)for(let b=0;a+b<=n;b++){
      q.copy(tri[0]).multiplyScalar(1-(a+b)/n).addScaledVector(tri[1],a/n).addScaledVector(tri[2],b/n);
      put(a,b,area/((n+1)*(n+2)));
    }
  }
  const sum=new Map();root.forEach((_,i)=>sum.set(find(i),(sum.get(find(i))??0)+size[i]));
  const list=[...sum.values()].sort((a,b)=>b-a),all=list.reduce((a,b)=>a+b,0);
  return {all,stray:all?1-list[0]/all:0};
}
