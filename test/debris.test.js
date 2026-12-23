import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {Quaternion,Vector3} from 'three';
import {makeWorld,stepWorld} from '../src/world.js';
import {movePart,zoneAt} from '../src/fracture.js';
import {voxels,key,grid} from '../tools/voxels.mjs';

const seeds=['4-0000','4-0001','4-0003'],worlds=new Map(seeds.map(s=>[s,makeWorld(s)]));
const sections=w=>w.kills.flatMap(u=>u.breakup.parts.map(g=>({u,g})));
const print=w=>{
  const h=createHash('sha256');
  for(const t of [31,77,120,160]){
    stepWorld(w,t);
    for(const u of w.ships)h.update(u.pos.toArray().map(x=>x.toFixed(3)).join()+u.die.toFixed(3));
    for(const {u,g} of sections(w))if(t>u.die)h.update([...g.offset.toArray(),...g.q.toArray()].map(x=>x.toFixed(4)).join());
  }
  return h.digest('hex').slice(0,16);
};
test('only the newest links let wreckage collide, and older ones play as before',()=>{
  // Measured before the wreckage had weight.
  for(const [seed,mark] of [['vesper','9db6dc2761149d93'],['2-0002','826ebd0dc2bb03fa'],['3-0010','e673e96cb987097c']]){
    const w=makeWorld(seed);
    assert.ok(!w.crashes&&w.impacts.every(e=>!e.debris)&&sections(w).every(({g})=>!g.hits));
    assert.equal(print(w),mark);
  }
});
test('the same link gives the same collisions',()=>{
  assert.equal(print(makeWorld('4-0001')),print(worlds.get('4-0001')));
});
test('sections bounce off ships instead of passing through them',()=>{
  let free=0,solid=0;const q=new Vector3();
  for(const w of worlds.values()){
    const made=new Map(),hull=u=>{
      const id=u.f.side*9+u.rank;
      if(!made.has(id)){const full=voxels(w,u.f,u.rank);made.set(id,{full,points:[...full.values()].filter((_,i)=>i%9===0).map(([i,j,k])=>new Vector3(i*grid,j*grid,k*grid))});}
      return made.get(id);
    };
    const wide=u=>u.f.family===1?u.f.arm/.98:1;
    const count=()=>{
      let n=0;
      for(let t=24;t<w.finale+6;t+=1.5){
        stepWorld(w,t);
        for(const {u:k,g} of sections(w)){
          if(t<k.die+3||k.breakup.core||k.breach)continue;
          const own=hull(k).points.filter(p=>k.breakup.cells[zoneAt(k.breakup.layout,p)]===g);
          if(own.length<3)continue;
          const middle=g.center.clone().applyQuaternion(g.q).add(g.offset).multiplyScalar(k.length).applyQuaternion(k.rot).add(k.pos);
          for(const u of w.ships){
            if(t<u.arrive||t>u.depart||t>=u.die||middle.distanceTo(u.pos)>g.radius*k.length+u.length*.6)continue;
            const inv=u.rot.clone().invert(),{full}=hull(u);let inside=0;
            for(const p of own){
              q.set(p.x,p.y,p.z*wide(k)).applyQuaternion(g.q).add(g.offset).multiplyScalar(k.length).applyQuaternion(k.rot).add(k.pos)
                .sub(u.pos).applyQuaternion(inv).divideScalar(u.length*grid);
              if(full.has(key(Math.round(q.x),Math.round(q.y),Math.round(q.z/wide(u)))))inside++;
            }
            if(inside>own.length*.2)n++;
          }
        }
      }
      return n;
    };
    solid+=count();
    const kept=sections(w).map(({g})=>g.hits);
    for(const {g} of sections(w))g.hits=undefined;
    free+=count();
    sections(w).forEach(({g},i)=>{g.hits=kept[i];});
  }
  assert.ok(free>60&&solid<free*.35,`${solid} of ${free}`);
});
test('a knock changes speed and spin, never the place, and passes on momentum',()=>{
  let knocks=0;const before=new Vector3(),turn=new Quaternion();
  for(const w of worlds.values()){
    for(const {u,g} of sections(w))for(const h of g.hits??[]){
      knocks++;
      before.copy(movePart(g,h.at-1e-4));turn.copy(g.q);
      assert.ok(movePart(g,h.at+1e-4).distanceTo(before)*u.length<.03&&g.q.angleTo(turn)<.002);
      assert.ok(h.dv.length()*u.length<60&&h.rate<4&&Number.isFinite(h.rate+h.dv.x));
    }
    assert.ok(w.crashes.length>5);
    for(const {u,g} of sections(w))if(g.hits)for(const h of g.hits){
      movePart(g,h.at+.001);turn.copy(g.q);movePart(g,h.at+.021);
      assert.ok(turn.angleTo(g.q)/.02<3.2,String(turn.angleTo(g.q)/.02));
    }
    for(const {g} of sections(w))for(let i=1;i<g.hits?.length;i++)assert.ok(g.hits[i].at>g.hits[i-1].at+.02);
    const marks=w.crashes.map(c=>c.a.id+'@'+c.t);
    assert.equal(new Set(marks).size,marks.length);
    // A blast comes from a wreck, at the time it was lost.
    for(const b of w.blasts)assert.equal(b.t,b.u.die);
    for(const e of w.impacts)if(e.kind==='blast')assert.ok(e.t>=e.gun.die&&e.t<e.gun.die+4);
    for(const c of w.crashes)assert.ok(c.t>c.a.die&&c.power>0&&c.power<=1&&Number.isFinite(c.at.x+c.normal.x+c.drift.x));
    for(let i=1;i<w.crashes.length;i++)assert.ok(w.crashes[i].t>=w.crashes[i-1].t);
  }
  assert.ok(knocks>300,String(knocks));
});
test('wreckage hurts the ships it strikes',()=>{
  let struck=0,moved=0;
  for(const w of worlds.values())for(const e of w.impacts.filter(e=>e.debris)){
    assert.ok(e.gun.die<e.t&&e.t<e.target.die&&e.t>e.target.arrive&&e.drain>0);
    struck++;if(e.target.shoves?.some(s=>s.t===e.t))moved++;
  }
  assert.ok(struck>40&&moved>15,[struck,moved].join());
});
