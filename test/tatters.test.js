import test from 'node:test';
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {makeWorld,random} from '../src/world.js';
import {movePart} from '../src/fracture.js';
import {carried} from '../src/bend.js';
import {tatter,held,hearth,burnt,glow} from '../src/tatters.js';
import {dress} from '../tools/wrecks.mjs';

const w=makeWorld('5-0011');dress(w);
for(const u of w.kills)tatter(u,random(w.seed+'/bands/'+u.id),false);
const large=w.kills.filter(u=>u.rank>=3);
test('bands of plating span the cuts, let go at one end and stay on the other',()=>{
  const p=new Vector3(),q=new Vector3();
  for(const u of large){
    const {bands,leaks,host}=u.breakup;
    assert.ok(bands.length>5&&leaks.length>5,`${u.id}: ${bands.length} ${leaks.length}`);
    for(const s of bands){
      assert.ok(s.a!==s.c&&host.includes(s.a)&&host.includes(s.c));
      assert.ok(s.root.distanceTo(s.mate)<.013&&Math.abs(s.dir.dot(s.out))<1e-6);
      const at=age=>{movePart(s.a,age);movePart(s.c,age);return carried(u,s.a,s.root,age,p).distanceTo(carried(u,s.c,s.mate,age,q));};
      assert.ok(at(s.start-.01)<.02,'the ends are apart before the cut opens');
      // Before it snaps it is never pulled out beyond its length, however hard the blast.
      const gap=age=>{movePart(s.a,age);movePart(s.c,age);return held(u,s.a,s.root,s.hold,age,p).distanceTo(held(u,s.c,s.mate,s.grab,age,q));};
      if(s.snap<Infinity&&s.snap>s.start+.01)assert.ok(gap(s.snap-.002)<=s.len*1.25,`${gap(s.snap-.002)} of ${s.len}`);
      assert.ok(held(u,s.a,s.root,s.hold,s.start+2,p).distanceTo(carried(u,s.a,s.root,s.start+2,q))<.045,'the root follows the frayed edge');
      if(s.snap<Infinity&&!s.a.dead)assert.ok(s.rest.length()<=s.len+1e-9&&s.snap>s.start);
    }
    assert.ok(bands.some(s=>s.snap<Infinity));
  }
});
test('a cut glows only where it burned, and is dark after about three seconds',()=>{
  assert.ok(glow(0)>1&&glow(3)<.1&&glow(3)>.02&&glow(4.5)<.01&&glow(-1)===glow(0));
  for(const u of large){
    const b=u.breakup,heats=b.bands.map(s=>s.hot);
    assert.ok(heats.every(h=>h>=0&&h<=1));
    assert.ok(burnt(b.source,b.source,hearth(u,b.parts[0]))===1);
  }
  const all=large.flatMap(u=>u.breakup.bands.map(s=>s.hot));
  assert.ok(all.some(h=>h<.1)&&all.some(h=>h>.7));
});
