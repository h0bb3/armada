import {Color} from 'three';
import {design} from '../src/hulls.js';

// The solid volumes of a hull as a set of filled cells, one hundredth of a
// length wide. key(i,j,k) is in the set where the hull is solid.
export const grid=.01;
export const key=(i,j,k)=>(i+80)*40000+(j+100)*200+k+100;
export function voxels(w,fleet,rank,medic=false){
  const f={...fleet,arm:.98,ships:[]};f.color=new Color(f.light);
  const {geo,solids}=design(w,f,rank,false,false,false,medic),p=geo.attributes.position.array,z=geo.attributes.zone.array,full=new Map();
  for(const s of solids){
    const tri=[];
    for(let i=s.start;i<s.end;i+=3)if(z[i]<32)tri.push(Array.from(p.slice(i*3,i*3+9)));
    const a=s.box.min,b=s.box.max;
    for(let j=Math.floor(a.y/grid);j<=b.y/grid;j++)for(let k=Math.floor(a.z/grid);k<=b.z/grid;k++){
      // Crossings of a line along the keel. Off the grid, to miss the edges.
      const y=j*grid+.00131,q=k*grid+.00173,hits=[];
      for(const t of tri){
        const d=(t[4]-t[1])*(t[8]-t[2])-(t[5]-t[2])*(t[7]-t[1]);
        if(Math.abs(d)<1e-12)continue;
        const u=((y-t[1])*(t[8]-t[2])-(q-t[2])*(t[7]-t[1]))/d,v=((t[4]-t[1])*(q-t[2])-(t[5]-t[2])*(y-t[1]))/d;
        if(u>=0&&v>=0&&u+v<=1)hits.push(t[0]+u*(t[3]-t[0])+v*(t[6]-t[0]));
      }
      hits.sort((a,b)=>a-b);
      for(let h=0;h+1<hits.length;h+=2)for(let i=Math.ceil(hits[h]/grid);i*grid<=hits[h+1];i++)full.set(key(i,j,k),[i,j,k]);
    }
  }
  return full;
}
