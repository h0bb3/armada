import test from 'node:test';
import assert from 'node:assert/strict';
import {Color} from 'three';
import {makeWorld,random,stepWorld,vec} from '../src/world.js';
import {design} from '../src/hulls.js';
import {bindRim,cutRadius,removed} from '../src/breach.js';
import {transform} from '../src/fireControl.js';

function findOutcome(want){
  for(let i=0;i<80;i++){
    const seed='seed-'+i,w=makeWorld(seed);
    const f=w.wells.find(field=>field.weapon);
    if(f?.outcome===want)return {seed,w,f};
  }
  assert.fail('no seed found with gravity outcome '+want);
}

test('torpedo and core cuts have inward-facing walls, permanent rims and repeatable vents',()=>{
  for(const want of ['split','graze','chain']){
    const {seed,w}=findOutcome(want);
    for(const field of w.wells){
      const u=field.source,cut=u.breach;
      if(!cut)continue;
      u.f.color=new Color(u.f.light);
      const model=u.model=design(w,u.f,u.rank);
      const {position,zone,normal}=model.geo.attributes;
      assert.equal(cutRadius(cut,cut.time-.01),0);
      assert.equal(cutRadius(cut,cut.time+60),cut.radius);
      assert.ok(model.rim.length>50);
      let count=0;
      const p=vec(),n=vec();
      for(let i=0;i<position.count;i++){
        if(zone.getX(i)>=0)continue;
        count++;
        p.fromBufferAttribute(position,i).sub(cut.center);
        assert.ok(Math.abs(p.length()-cut.radius)<.00025);
        assert.ok(n.fromBufferAttribute(normal,i).dot(p)<0);
        assert.ok(i>=model.solids.at(-1).end);
      }
      assert.ok(count>1000);
      const bind=()=>bindRim(u,random(seed+'/cut-rim/'+u.id));
      bind();const sites=cut.sites;bind();
      assert.deepEqual(sites,cut.sites);
      assert.ok(sites.length>12);
      for(const s of sites){
        assert.ok(model.rim.some(e=>e.point===s.point&&e.zone===s.zone));
        assert.ok(s.delay>=.86&&Math.abs(s.n.length()-1)<1e-6);
      }
      stepWorld(w,field.t);
      assert.ok(transform(u,cut.center,p).distanceTo(field.p)<.0001);
      model.geo.dispose();
    }
  }
});

test('a centreline hit frees the bow and removes its guns, a side hit leaves the keel, a miss leaves the hull intact',()=>{
  const split=findOutcome('split');
  const graze=findOutcome('graze');
  const miss=findOutcome('miss');
  assert.equal(miss.f.source.breach,undefined);
  assert.equal(miss.f.miss,true);
  for(const {w,f} of [split,graze]){
    const u=f.source,{bow,center,radius}=u.breach;
    assert.equal(!!bow,f.outcome==='split');
    if(!bow)continue;
    const base=vec(Math.min(.44,center.x+.12),.081,0);
    assert.ok(!removed(u,base,f.t));
    assert.ok(removed(u,base,f.t+1));
    stepWorld(w,f.t+7);
    const pos=bow.pos.clone(),rot=bow.rot.clone();
    assert.ok(pos.distanceTo(u.pos)>5);
    stepWorld(w,159);stepWorld(w,f.t-.1);
    assert.ok(bow.pos.distanceTo(u.pos)<1e-5);
    stepWorld(w,f.t+7);
    assert.deepEqual(bow.pos,pos);assert.deepEqual(bow.rot,rot);
  }
});
