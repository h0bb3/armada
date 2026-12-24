// Shots that last less than a second around the deaths of large ships, on
// wide and upright screens. node tools/cuts.mjs 6-0006 6-0011
import {Color,PerspectiveCamera} from 'three';
import {makeWorld,stepWorld,vec} from '../src/world.js';
import {prepareFire} from '../src/fireControl.js';
import {cannon,design} from '../src/hulls.js';
import {bindGuns} from '../src/turretDamage.js';
import {director} from '../src/cinema.js';

export function equip(seed){
  const w=makeWorld(seed);
  for(const f of w.fleets){
    f.color=new Color(f.light);
    const battery=cannon(f);
    for(let i=0;i<5;i++){
      const m=design(w,f,i);
      m.pivots=m.mounts.map(a=>vec(...a));m.barrel=battery.barrel;
      for(const u of [...f.ships,...f.wings].filter(m=>m.rank===i)){u.model=m;u.orders=[];u.strikes=[];bindGuns(u,battery);}
    }
  }
  prepareFire(w,0);
  return w;
}
export function scraps(w,aspect,least=1){
  const d=director(w),camera=new PerspectiveCamera(50,aspect,.16,9000),last=vec(),found=[];
  const step=.04,times=new Set();
  for(const u of w.kills)if(u.rank===3)for(let i=Math.floor((u.die-4)/step);i<(Math.min(u.die+7,170))/step;i++)times.add(i);
  let before=-9,cut=null;
  for(const i of [...times].sort((a,b)=>a-b)){
    const t=i*step;
    stepWorld(w,t);d.update(camera,t);
    if(i!==before+1)cut=null;
    else if(last.distanceTo(camera.position)>12){
      if(cut!==null&&t-cut<least)found.push([+cut.toFixed(2),+(t-cut).toFixed(2)]);
      cut=t;
    }
    last.copy(camera.position);before=i;
  }
  return found;
}
if(import.meta.filename===process.argv[1])for(const seed of process.argv.slice(2)){
  const w=equip(seed);
  console.log(seed,...[1.78,.46].map(a=>JSON.stringify(scraps(w,a))));
}
