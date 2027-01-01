import test from 'node:test';
import assert from 'node:assert/strict';
import {Color,Ray} from 'three';
import {random,vec,onHull,course} from '../src/world.js';
import {design} from '../src/hulls.js';
import {transform} from '../src/fireControl.js';
import {looks,enemyFleet,dentOf} from '../src/fleet/cards.js';
import {blown,burnt,bursts,holes,lostWith,opening,pack,spotsOf,sputter,wearAt,wearing,woundFragment} from '../src/wounds.js';
import {fouls} from '../src/nozzles.js';
import {lay} from '../src/fleet/yard.js';
import {vessel} from '../src/fleet/vessels.js';
import {stage} from '../src/fleet/stage.js';
import {dice,fight} from '../src/fleet/combat.js';
import * as R from '../src/fleet/rules.js';

// What a damaged ship looks like. Tobias on 1 January 2027, of hulls that were bent in
// proportion to the damage: "Looks more like a graphics bug tbh".
const hull=(rank,family,medic=false,load=0,seed='5-dock')=>{
  const r=random(seed),f={side:family?1:0,sign:1,family,light:'#86c6f4',color:new Color('#86c6f4'),sweep:r.range(.8,1.2),arm:r.range(.88,1.08),fin:1,ships:[],wings:[]};
  return design({seed},f,rank,false,false,'small',medic,load);
};
const kinds=[[1],[2],[3],[4],[1,true],[3,'carrier'],[1,'freighter',0],[1,'freighter',7]];
const each=f=>{for(const family of [0,1,2])for(const [rank,medic,load] of kinds)if(medic!=='carrier'||!family)f(hull(rank,family,medic,load),`${family} ${rank} ${medic??''} ${load??''}`);};

test('every hull has room for all its holes, on its plating and clear of what it needs',()=>each((m,name)=>{
  assert.equal(m.sites.length,looks);assert.equal(m.holes.length,looks*holes*4);assert.deepEqual([...m.holes],[...spotsOf(m.sites)]);
  const at=m.geo.attributes.position,whole=m.solids.at(-1).end;
  for(const [look,list] of m.sites.entries()){
    assert.equal(list.length,holes);
    for(const [i,s] of list.entries()){
      assert.ok(s.r>.015&&s.r<.06,`${name}: ${s.r}`);assert.ok(Math.abs(s.n.length()-1)<1e-6);
      for(const [x,y,z] of m.mounts)assert.ok(s.p.distanceTo(vec(x,y,z))>s.r+.02,`${name}: hole ${look}/${i} by a gun`);
      for(const e of m.engines)assert.ok(s.p.distanceTo(vec(e.x,e.y,e.z))>s.r+e.size*.4,`${name}: hole ${look}/${i} by an engine`);
      // In the plating and not in front of it.
      let near=Infinity;for(let k=0;k<whole;k+=3){
        const a=vec().fromBufferAttribute(at,k),b=vec().fromBufferAttribute(at,k+1),c=vec().fromBufferAttribute(at,k+2),n=b.clone().sub(a).cross(c.clone().sub(a));
        if(n.lengthSq()<1e-16)continue;n.normalize();const d=Math.abs(n.dot(s.p.clone().sub(a)));if(d<near&&d<1e-4&&[[a,b],[b,c],[c,a]].every(([p,q])=>n.dot(q.clone().sub(p).cross(s.p.clone().sub(p)))>-1e-9))near=d;
      }
      assert.ok(near<1e-4,`${name}: hole ${look}/${i} hangs in the air`);
      // Not one on the other, though two on a slender hull may run into each other.
      for(const o of list.slice(0,i))assert.ok(s.p.distanceTo(o.p)>.018,`${name}: holes ${look}/${i} and another lie in one place`);
    }
  }
}));

test('a whole ship shows nothing of them, and the worse it is the more there are',()=>{
  for(let i=0;i<holes;i++){
    assert.equal(opening(i,0),0);assert.equal(opening(i,.05),0,'a scratch');
    let last=0;for(let w=0;w<=1;w+=.01){const r=opening(i,w);assert.ok(r>=last-1e-9);last=r;}
    assert.ok(opening(i,bursts(i)-.06)===0&&opening(i,bursts(i)+.05)>.5);
  }
  const open=w=>Array.from({length:holes},(_,i)=>opening(i,w)>.3).filter(Boolean).length;
  assert.deepEqual([1,.8,.6,.4,.2].map(left=>open(1-left)),[0,2,4,7,9]);
  // The torn plates lie at a point until their hole opens, and after the whole skin.
  each((m,name)=>{
    const {position:at,nozzle,tear}=m.geo.attributes,from=m.solids.at(-1).end;assert.ok(m.scarred>from+600,name);assert.ok(m.scarred-from<7500,`${name}: ${m.scarred-from}`);
    for(let i=from;i<m.scarred;i++){const code=nozzle.getY(i)-8;assert.ok(nozzle.getX(i)>=4&&code>=0&&code<looks*holes);
      const s=m.sites[Math.floor(code/holes)][code%holes];assert.ok(vec().fromBufferAttribute(at,i).distanceTo(s.p)<s.r*2.3,name);assert.ok(vec().fromBufferAttribute(tear,i).length()<s.r*2.2,name);}
    // Not through a gun, however far the hole is open.
    for(let i=from;i<m.scarred;i++)assert.ok(!fouls(m.mounts,vec().fromBufferAttribute(tear,i).multiplyScalar(1.48).add(vec().fromBufferAttribute(at,i)),.0015),`${name}: a torn plate by a gun`);
    // Nor through the axis of a flame.
    const ray=new Ray(),corner=(i,open)=>vec().fromBufferAttribute(tear,i).multiplyScalar(open).add(vec().fromBufferAttribute(at,i));
    for(let i=from;i<m.scarred;i+=3)for(const open of [.8,1.1,1.48]){const t=[0,1,2].map(k=>corner(i+k,open));
      for(const c of t)assert.ok(!burnt(m,c),`${name}: a torn plate in a flame`);
      for(const j of m.thrusters){if(t[0].distanceTo(j)>.25)continue;ray.origin.copy(j);ray.direction.set(j.dx,j.dy,j.dz);const x=ray.intersectTriangle(...t,false,vec());assert.ok(!x||x.distanceTo(j)>j.size*11,`${name}: a torn plate across a flame`);}}
    for(let i=from;i<m.scarred;i+=3)for(const k of [1,2])assert.ok(vec().fromBufferAttribute(at,i).distanceTo(vec().fromBufferAttribute(at,i+k))<1e-6,name);
    // What goes with a hole is small, and never a part of the hull that others hang on.
    let lost=0;for(const x of m.solids){const y=nozzle.getY(x.start);if(nozzle.getX(x.start)>=2&&y>=5&&y<7.5){lost++;const size=x.box.max.clone().sub(x.box.min);assert.ok(Math.max(size.x,size.y,size.z)<=.111,name);}}
    assert.ok(lost<m.solids.length*.3,`${name}: ${lost} of ${m.solids.length}`);
  });
});

test('a ship that lives keeps its shape, whatever it has lost',()=>{
  const p=vec(),q=vec();let hurt=0;
  for(let n=0;n<6;n++){
    const g=R.fresh();g.best=g.battle=9;for(let i=0;i<3;i++)R.place(g,R.give(g,['battleship','cruiser','medic'][i],2).id,'front',i);
    const w=stage(fight(R.fleet(g),enemyFleet(4+n),{log:true,rng:dice(n+1)}),`5-${n}`);
    for(const u of w.ships){
      assert.ok(u.wears&&!('strains' in u));
      for(let t=u.arrive+4;t<Math.min(u.die,70);t+=3){
        course(u,t);if(u.wear>.3)hurt++;assert.ok(u.wear>=0&&u.wear<=1);
        for(const [x,y,z] of [[.48,0,0],[-.4,.05,.1],[.1,-.06,-.12]]){
          p.set(x,y,z).multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos);
          assert.ok(onHull(u,x,y,z,q).distanceTo(p)<1e-6);assert.ok(transform(u,q.set(x,y,z),vec()).distanceTo(p)<1e-6);
        }
      }
      // Each hole is blown once as it opens, before the ship is lost.
      for(const b of u.blown)assert.ok(b.t<=u.die&&b.i<holes);
    }
  }
  assert.ok(hurt>10,`${hurt}`);
});

test('the curve never opens a hole twice without a repair between',()=>{
  const list=wearing([{t:2,hp:60},{t:6,hp:20},{t:12,hp:90},{t:20,hp:10}],100,100,30),out=blown(list),last=new Map();
  for(const b of out){if(last.has(b.i))assert.ok(b.t>12&&last.get(b.i)<12);last.set(b.i,b.t);}
  assert.ok(out.length>holes);
  // Each of them once as the ship goes down, and just then.
  const down=wearing([{t:2,hp:70},{t:6,hp:4}],100,100,30),all=blown(down);
  assert.deepEqual(all.map(b=>b.i),Array.from({length:holes},(_,i)=>i));for(const b of all)assert.ok(Math.abs(wearAt(down,b.t)-bursts(b.i))<1e-9);
  assert.deepEqual(blown([[0,.6],[9,.6]]),[],'it came like that');
});

test('what the shader is told can be told apart, and the page knows a loss from damage',()=>{
  const seen=new Map();
  for(const wear of [0,.004,.3,.5,1])for(let dent=0;dent<16;dent++)for(const refit of [0,1,2,3]){
    const x=pack({wear,dent,refit}),f=Math.fround(x+7);assert.equal(f,x+7,'fits in a float');
    const k=Math.floor(f/16),back=[k%256,Math.floor(k/256)%16,Math.floor(k/4096)];
    assert.deepEqual(back,[Math.round(wear*255),wear>0?dent:0,refit]);seen.set(x,1);
  }
  assert.match(woundFragment,/vec3 wounded\(/);
  const hurt=s=>/data-hurt="([^"]*)"/.exec(s)[1];
  assert.equal(hurt(vessel('cruiser',{})),'0');assert.equal(hurt(vessel('cruiser',{hurt:.38})),'0.4');assert.equal(hurt(vessel('cruiser',{hurt:.5,lost:true})),'lost');assert.equal(hurt(vessel('fighters',{hurt:.5,lost:true})),'0');
  // Two of a kind are not torn open in the same places.
  for(const kind of ['cruiser','battleship','flagship'])assert.equal(new Set([0,1,2,3].map(id=>dentOf(kind,id)%looks)).size,looks);
});

test('the shader and the page reckon alike',()=>{
  // The sums of the shader, read as JavaScript.
  const sum=name=>{const [,args,body]=new RegExp(`float ${name}\\(([^)]*)\\)\\{([^}]*)\\}`).exec(woundFragment);
    return new Function('smoothstep','sin','clock',...args.split(',').map(x=>x.trim().split(' ')[1]),body.replace(/float\(/g,'('));};
  const smoothstep=(a,b,x)=>{const k=Math.min(1,Math.max(0,(x-a)/(b-a)));return k*k*(3-2*k);},open=sum('opened'),miss=sum('sputter');let missed=0;
  for(let wear=0;wear<=1;wear+=.037){
    for(let i=0;i<holes;i++)assert.ok(Math.abs(open(smoothstep,Math.sin,0,i,wear)-opening(i,wear))<1e-9);
    for(let clock=0;clock<9;clock+=.31)for(const kind of [0,5,15]){const x=sputter(wear,kind,clock);if(x<.9)missed++;assert.ok(Math.abs(miss(smoothstep,Math.sin,clock,wear,kind)-x)<1e-9);}
  }
  assert.ok(missed>50);
  // Which hole a fitting goes with, in each of the looks, out of one float.
  for(let n=0;n<10000;n+=7){const near=[n%10,Math.floor(n/10)%10,Math.floor(n/100)%10,Math.floor(n/1000)],x=Math.fround(lostWith(near));
    assert.ok(x>=5&&x<7.01);near.forEach((i,look)=>{let d=Math.floor((x-5)*5000+.5);for(let k=0;k<look;k++)d=Math.floor(d/10+.01);assert.equal(d%10,i);});}
});

test('the holes of a ship are in battle where the board has them',()=>{
  const g=R.fresh();g.best=g.battle=9;for(let i=0;i<3;i++)R.place(g,R.give(g,['battleship','cruiser','medic'][i],2).id,'front',i);
  // The search went another way on the finer model of this destroyer (Codex).
  R.place(g,2,'front',3);
  for(const n of [3,8]){
    const w=stage(fight(R.fleet(g),enemyFleet(n),{log:true}),`5-${n}`),f=w.fleets[0];f.color=new Color(f.light);
    for(const u of f.ships){
      const m=design(w,f,u.rank,false,false,'small',u.medic),board=lay({kind:u.unit.kind,side:0,family:0,light:f.light}),look=u.dent%looks;
      const own=x=>[...x.slice(look*holes*4,(look+1)*holes*4)];assert.equal(u.dent,dentOf(u.unit.kind,u.unit.spec.id));
      // And what is lost beside them.
      const lost=(x,nozzle,zone)=>{let n=0;for(let i=0;i<nozzle.length;i+=2)if(zone[i/2]>=0&&nozzle[i]>=2&&nozzle[i+1]>=5&&nozzle[i+1]<7.5&&Math.floor(Math.floor((nozzle[i+1]-5)*5000+.5)/10**look+1e-3)%10)n++;return n;};
      assert.ok(own(m.holes).every(Number.isFinite)&&own(m.holes)[3]>0);assert.deepEqual(own(m.holes),own(board.holes));
      // A computer draws the finer model.
      const fine=design(w,f,u.rank,false,false,'full',u.medic);assert.deepEqual(own(fine.holes),own(board.holes));assert.equal(lost(fine,fine.geo.attributes.nozzle.array,fine.geo.attributes.zone.array),lost(board,board.nozzle,board.zone));
      assert.equal(lost(m,m.geo.attributes.nozzle.array,m.geo.attributes.zone.array),lost(board,board.nozzle,board.zone));
    }
  }
  // One that a black hole has taken a part of is torn open in the same places.
  const w=stage(fight(R.fleet(g),enemyFleet(3),{log:true}),'5-3'),f=w.fleets[0],u=f.ships[0];f.color=new Color(f.light);const build=size=>design(w,f,u.rank,false,false,size,u.medic),before=build('small'),pale=x=>x.geo.attributes.zone.array.filter(z=>z<0).length;
  u.breach={time:9,center:{x:.3,y:.02,z:.1},radius:.09};
  for(const size of ['small','full']){const cut=build(size);assert.ok(pale(cut)>pale(before)+100,`${pale(cut)}`);assert.deepEqual([...cut.holes],[...before.holes]);}
});

test('two black holes at once each tear off what they took',()=>{
  let found=0;
  for(let n=1;n<200&&found<3;n++){
    const g=R.fresh();g.best=g.battle=30;g.extra=60;g.flag.level=6;for(const [i,k] of ['battleship','battleship'].entries()){const c=R.give(g,k,6);R.place(g,c.id,'front',i);R.seatFor?.(g,c.id);}
    const fleet=R.fleet(g);for(const u of fleet.front.filter(Boolean))u.modules=[{kind:'gravity',level:4}];
    const record=fight(fleet,enemyFleet(12),{log:true,rng:dice(n)}),hits=record.events.filter(e=>e.kind==='gravity'&&e.dealt&&e.to.side===1);
    const pair=hits.filter((e,i)=>hits.some((o,j)=>j!==i&&o.to===e.to&&o.end===e.end&&o.dealt!==e.dealt));if(pair.length<2)continue;found++;
    const u=stage(record).ships.find(x=>x.unit===pair[0].to),at=m=>m.t+7.5;
    const hits2=record.marks.filter(m=>m.u===u.unit).map(m=>({t:at(m),hp:m.hp,pull:m.kind==='gravity'&&m.dmg||undefined})).filter(h=>h.t<u.die-.01);
    const due=wearing(hits2,u.unit.hp0,u.unit.max,u.wears.at(-1)[0]);
    for(let t=pair[0].end+7;t<pair[0].end+12;t+=.1)assert.ok(Math.abs(wearAt(due,t)-wearAt(u.wears,t))<2e-3,`${t}`);
  }
  assert.equal(found,3);
});
