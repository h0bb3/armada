// Fills the solid volumes of every hull with balls, section by section, for
// the collisions in src/debris.js: node tools/ballast.mjs > src/ballast.js
// Run again after a change to a hull.
import {makeWorld} from '../src/world.js';
import {voxels,key,grid} from './voxels.mjs';
import {zoneAt,bulkheads} from '../src/fracture.js';

const most=6,coarse=2,worlds=[makeWorld('vesper'),makeWorld('3-0004'),makeWorld('3-0005'),makeWorld('3-0007')];
const rows=[],shapes=[];
// Last come the grey carrier of Fleet, which is as large as a battleship, and the freighter of each style.
for(const [family,rank,medic] of [...[0,1,2].flatMap(k=>[1,2,3,4].map(n=>[k,n])),[0,3,'carrier'],...[0,1,2].map(k=>[k,1,'freighter'])]){
  const w=worlds.find(w=>w.fleets.some(f=>f.family===family)),f=w.fleets.find(f=>f.family===family),full=voxels(w,f,rank,medic);
  // How far every filled cell is from the outside.
  const points=[...full.values()].map(([i,j,k])=>{
    let r=1;
    out:for(;r<14;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)for(let c=-r;c<=r;c++)
      if(Math.max(Math.abs(a),Math.abs(b),Math.abs(c))===r&&a*a+b*b+c*c<=r*r&&!full.has(key(i+a,j+b,k+c)))break out;
    return {x:i*grid,y:j*grid,z:k*grid,r:(r-.4)*grid};
  });
  const layout=bulkheads(f,rank),row=[];
  for(let cell=0;cell<20;cell++){
    let left=points.filter(p=>zoneAt(layout,p)===cell);const all=left.length;
    for(let n=0;n<most&&left.length>Math.max(3,all*.06);n++){
      // The ball that covers most of what is left.
      let best=null,score=0;
      const step=Math.max(1,Math.floor(left.length/160));
      for(let i=0;i<left.length;i+=step){
        const c=left[i],r2=(c.r+grid*.8)**2;let sum=0;
        for(let j=0;j<left.length;j+=step)if((left[j].x-c.x)**2+(left[j].y-c.y)**2+(left[j].z-c.z)**2<r2)sum++;
        if(sum>score){score=sum;best=c;}
      }
      if(!best)break;
      const r=best.r+grid*.35;
      row.push([cell,best.x,best.y,best.z,r].map((x,i)=>i?Math.round(x*1000):x));
      left=left.filter(p=>(p.x-best.x)**2+(p.y-best.y)**2+(p.z-best.z)**2>(r+grid*.9)**2);
    }
  }
  rows.push(row.flat());
  // Large hulls also need their gaps and thin decks: one bit for each cell of
  // a coarser grid, 52 along the keel, 18 high and 44 across.
  if(rank>2){
    const bits=new Uint8Array(52*18*44/8),fill=new Map();
    for(const [i,j,k] of full.values()){
      const n=(Math.floor(i/coarse)+26)*792+(Math.floor(j/coarse)+9)*44+Math.floor(k/coarse)+22;
      fill.set(n,(fill.get(n)??0)+1);
    }
    for(const [n,count] of fill)if(count>1)bits[n>>3]|=1<<(n&7);
    shapes.push(Buffer.from(bits).toString('base64').replace(/A{6,}/g,m=>`*${m.length}*`));
  }
  process.stderr.write(`${family}/${rank} ${points.length} cells, ${row.length} balls\n`);
}
console.log(`import {isFlattop,rowOf} from './styles.js';
// Made by tools/ballast.mjs. Balls that fill the solid volumes of each fleet
// style and class from destroyer up: section, then x, y, z and radius in
// thousandths of a length.
const table=[
${rows.map(r=>'  ['+r.join()+']').join(',\n')}];
// The filled cells of battleships and carriers, a fiftieth of a length wide.
const cells=${JSON.stringify(shapes)};
export function ballast(u){
  const row=table[rowOf(u)],list=[];
  for(let i=0;i<row.length;i+=5)list.push({cell:row[i],x:row[i+1]/1000,y:row[i+2]/1000,z:row[i+3]/1000,r:row[i+4]/1000});
  return list;
}
export function lattice(u){
  if(u.rank<3)return ballast(u);
  const bits=atob(cells[isFlattop(u)?6:u.f.family*2+u.rank-3].replace(/\\*(\\d+)\\*/g,(_,n)=>'A'.repeat(n))),list=[];
  for(let n=0;n<52*18*44;n++)if(bits.charCodeAt(n>>3)>>(n&7)&1)
    list.push({x:(Math.floor(n/792)-26)*.02+.01,y:(Math.floor(n%792/44)-9)*.02+.01,z:(n%44-22)*.02+.01,r:.0125});
  return list;
}`);
