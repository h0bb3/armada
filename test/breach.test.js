import test from 'node:test';
import assert from 'node:assert/strict';
import {Color} from 'three';
import {makeWorld,random,stepWorld,vec} from '../src/world.js';
import {design} from '../src/hulls.js';
import {bindRim,cutRadius,removed} from '../src/breach.js';
import {transform} from '../src/fireControl.js';

test('torpedo and core cuts have inward-facing walls, permanent rims and repeatable vents',()=>{
  for(const seed of ['arcturus','vesper']){
    const w=makeWorld(seed);
    for(const field of w.wells.slice(0,2)){
      const u=field.source,cut=u.breach;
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
      assert.ok(count>1200);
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

test('a centreline hit frees the bow and removes its guns, a side hit leaves the keel',()=>{
  for(const seed of ['arcturus','vesper']){
    const w=makeWorld(seed),f=w.wells.find(field=>field.weapon),u=f.source;
    const {bow,center,radius}=u.breach;
    assert.equal(!!bow,seed==='arcturus');
    const keel=vec(center.x,0,-.09);
    assert.equal(keel.distanceTo(center)<radius,!!bow);
    if(!bow)continue;
    const base=vec(.283,.081,0);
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
