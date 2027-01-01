// Measure how far the plating of each class reaches from the keel, for the
// planning in src/aftermath.js. Run after a change to a hull:
//   node tools/girth.mjs
import {writeFileSync} from 'node:fs';
import {Color,Ray,Vector3} from 'three';
import {makeWorld} from '../src/world.js';
import {design} from '../src/hulls.js';
import {rowOf} from '../src/styles.js';
import {loads} from '../src/fleet/cards.js';
const stations=13,turns=9,seen=new Map(),ray=new Ray(),hit=new Vector3(),[a,b,c]=[0,1,2].map(()=>new Vector3());
// From well outside straight in towards the keel.
function reach(model,x,angle){
  const p=model.geo.attributes.position.array;
  ray.direction.set(0,-Math.cos(angle),-Math.sin(angle));ray.origin.copy(ray.direction).multiplyScalar(-1);ray.origin.x=x;
  let best=0;
  for(const {box,start,end} of model.solids){
    if(!ray.intersectsBox(box))continue;
    for(let i=start*3;i<end*3;i+=9){
      a.fromArray(p,i);b.fromArray(p,i+3);c.fromArray(p,i+6);
      if(ray.intersectTriangle(a,b,c,false,hit))best=Math.max(best,Math.max(0,1-hit.distanceTo(ray.origin)));
    }
  }
  return best;
}
for(const seed of ['vesper','2-0002','2-0003','2-0011']){
  const w=makeWorld(seed);
  // Last come the grey carrier of Fleet, which is as large as a battleship, and the
  // freighter of each style: the most that any of its loads reaches, since no two are alike.
  for(const f of w.fleets)for(const [rank,medic] of [[1],[2],[3],[4],[3,'carrier'],[1,'freighter']]){
    const key=rowOf({f,rank,medic});
    if(seen.has(key)||medic==='carrier'&&f.family)continue;
    f.color=new Color(f.light);
    const row=[];
    for(let load=0;load<(medic==='freighter'?loads:1);load++){
      const model=design(w,f,rank,false,false,false,medic,load);let at=0;
      for(let i=0;i<stations;i++)for(let j=0;j<turns;j++,at++){
        const x=-.45+i*.075,angle=j*Math.PI/(turns-1);
        row[at]=Math.max(row[at]??0,Math.round(1000*Math.max(...[[0,0],[.018,0],[-.018,0],[0,.1],[0,-.1]].map(([d,e])=>reach(model,x+d,angle+e)))));
      }
    }
    seen.set(key,row);
  }
}
writeFileSync(new URL('../src/girth.js',import.meta.url),`import {rowOf} from './styles.js';
// Made by tools/girth.mjs. Thousandths of a length from the keel to the outer
// plating, for each fleet style and class from destroyer up: thirteen stations
// from stern to bow, nine directions each from the deck round to the keel.
const table=[
${[...seen].sort((a,b)=>a[0]-b[0]).map(([,m])=>'  ['+m.join()+']').join(',\n')}
];
export function girth(u,x,up,side){
  const s=Math.max(0,Math.min(12,Math.round((x+.45)/.075)))*9,row=table[rowOf(u)];
  const a=Math.atan2(Math.abs(side),up)/(Math.PI/8),i=Math.max(0,Math.min(7,Math.floor(a)));
  return (row[s+i]+(row[s+i+1]-row[s+i])*(a-i))/1000*u.length;
}
`);
