// Measure how far the plating of each class reaches from the keel, for the
// planning in src/aftermath.js. Run after a change to a hull:
//   node tools/girth.mjs
import {writeFileSync} from 'node:fs';
import {Color} from 'three';
import {makeWorld} from '../src/world.js';
import {design} from '../src/hulls.js';
const seen=new Map();
for(const seed of ['vesper','2-0002','2-0003','2-0011']){
  const w=makeWorld(seed);
  for(const f of w.fleets)for(const rank of [2,3,4]){
    const key=f.family*3+rank-2;
    if(seen.has(key))continue;
    f.color=new Color(f.light);
    const p=design(w,f,rank).geo.attributes.position.array,m=new Float32Array(35);
    for(let i=0;i<p.length;i+=9)for(let u=0;u<=4;u++)for(let v=0;v<=4-u;v++){
      const [x,y,z]=[0,1,2].map(k=>p[i+k]+(p[i+3+k]-p[i+k])*u/4+(p[i+6+k]-p[i+k])*v/4);
      const s=Math.round((x+.45)/.15),a=Math.round(Math.atan2(Math.abs(z),y)/(Math.PI/4));
      if(s>=0&&s<7)m[s*5+a]=Math.max(m[s*5+a],Math.hypot(y,z));
    }
    seen.set(key,[...m].map(r=>Math.round(r*1000)));
  }
}
writeFileSync(new URL('../src/girth.js',import.meta.url),`// Made by tools/girth.mjs. Thousandths of a length from the keel to the outer
// plating, for each fleet style and class from cruiser up: seven stations from
// stern to bow, five directions each from the deck round to the keel.
const table=[
${[...seen].sort((a,b)=>a[0]-b[0]).map(([,m])=>'  ['+m.join()+']').join(',\n')}
];
export function girth(u,x,up,side){
  const s=Math.max(0,Math.min(6,Math.round((x+.45)/.15)))*5,row=table[u.f.family*3+u.rank-2];
  const a=Math.atan2(Math.abs(side),up)/(Math.PI/4),i=Math.min(3,Math.floor(a));
  return (row[s+i]+(row[s+i+1]-row[s+i])*(a-i))/1000*u.length;
}
`);
