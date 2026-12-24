import {Box3,Vector3} from 'three';
import {driftShip} from '../world.js';
import {movePart} from '../fracture.js';

const vec=(x,y,z)=>new Vector3(x,y,z);
const far=vec();

// The sections that are large enough to be a witness, with the splinters that
// tore off them. They need the welded pieces of the realistic look.
export function sections(u){
  const {parts,host,pieces,loose}=u.breakup;
  return parts.map(g=>{
    const box=new Box3(),ids=[];let n=0;
    host.forEach((h,i)=>{if(h===g){box.union(pieces[i].box);ids.push(i);n+=pieces[i].n;}});
    return {u,g,ids,n,box,mid:box.getCenter(vec()),reach:box.getSize(vec()).length()*.5*u.length,
      bodies:[g,...loose.filter(b=>b.section===g)],die:u.die};
  }).filter(s=>s.n>0).map(s=>Object.assign(s,{witness:s.n>=550&&s.reach>=3.4}));
}
// A point of the hull that the section carries, in the world.
export const carried=(s,p,out=vec())=>out.copy(p).applyQuaternion(s.g.q).add(s.g.offset)
  .multiplyScalar(s.u.length).applyQuaternion(s.u.rot).add(s.u.pos);

// How far a section was from another ship at the time tau. Leaves both ships
// at the time now.
export function apart(s,v,tau,now){
  const {u,g}=s;
  driftShip(u,tau);driftShip(v,tau);movePart(g,Math.max(0,tau-u.die));
  const d=carried(s,s.mid,far).distanceTo(v.pos);
  driftShip(u,now);driftShip(v,now);movePart(g,Math.max(0,now-u.die));
  return d;
}
