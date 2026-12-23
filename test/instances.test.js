import test from 'node:test';
import assert from 'node:assert/strict';
import {Color,InstancedBufferAttribute,PerspectiveCamera,Quaternion,Scene} from 'three';
import {vec} from '../src/world.js';
import {instanceUpload,viewBounds} from '../src/instances.js';
import {shieldSurface} from '../src/shields.js';

test('bounds keep crossing streaks and minimum pixel sizes, and bypass the flat camera in XR',()=>{
  const eye=new PerspectiveCamera(90,1,.16,9000),bounds=viewBounds();
  eye.updateMatrixWorld();bounds.update(eye,100);
  const left=vec(-200,0,-100),right=vec(200,0,-100),edge=vec(102,0,-100);
  assert.ok(bounds.ribbon(left,right,.01));
  assert.ok(bounds.ribbon(edge,right,.01));
  assert.ok(!bounds.ribbon(right,vec(220,0,-100),1));
  assert.ok(!bounds.visible(edge,.01)&&bounds.sprite(edge,.01));
  assert.ok(bounds.visible(edge,4));
  assert.ok(!bounds.sprite(right,2));
  eye.rotateY(-Math.PI/2);eye.updateMatrixWorld();bounds.update(eye,100);
  assert.ok(bounds.visible(right,1)&&!bounds.visible(left,1));
  bounds.update(null,100);
  assert.ok(bounds.visible(left,1)&&bounds.sprite(left,1)&&bounds.ribbon(left,left,1));
});

test('empty batches warm the shader once and never submit a zero-length WebGL upload',()=>{
  const mesh={},a=new InstancedBufferAttribute(new Float32Array(100),4);
  const send=instanceUpload(mesh,[a]);
  send(0);assert.ok(mesh.visible);
  send(0);assert.ok(!mesh.visible);
  assert.equal(a.version,0);
  send(10);send(2);
  assert.equal(a.version,2);
  assert.deepEqual(a.updateRanges,[{start:0,count:8}]);
  send(0);assert.equal(a.version,2);
  send(1);assert.ok(mesh.visible);
  assert.deepEqual(a.updateRanges,[{start:0,count:4}]);
});

test('only the two selected shield skins are primed, and hidden hits keep their place in a full layer',()=>{
  for(const pair of [[2,1],[0,2],[1,0]])for(const small of [true,false]){
    const scene=new Scene(),fleets=pair.map(family=>({family,color:new Color(1,1,1)}));
    const surface=shieldSurface(scene,fleets,small,p=>p.x>=0);
    surface.reset(small);surface.upload();
    assert.equal(scene.children.length,4);
    assert.ok(scene.children.every(m=>m.visible&&m.count===1));
    surface.reset(small);
    for(const f of fleets)for(const rank of [1,4]){
      const u={f,rank,length:100,pos:vec(),rot:new Quaternion()};
      const e={kind:'prism',gun:{f}},hit={collapse:false,health:.5,seed:.3};
      surface.add(u,e,hit,vec(),vec(),.1,true);
      surface.add(u,e,{...hit,collapse:true},vec(),vec(),.2,false);
      surface.reboot(u,.3);
      u.pos.x=-1;
      for(let i=0;i<45;i++)surface.add(u,e,hit,vec(),vec(),.4,false);
      u.pos.x=1;surface.reboot(u,.5);
    }
    surface.upload();
    for(const [i,m] of scene.children.entries()){
      const {radii,wave,style}=m.geometry.attributes;
      const family=[...pair].sort()[i>>1];
      assert.ok(Math.abs(radii.getX(0)-[.625,.65,.63][family])<1e-6);
      assert.equal(m.count,3);
      assert.deepEqual([0,1,2].map(j=>wave.getY(j)),[0,1,2]);
      assert.equal(style.getX(0),1);
      assert.equal(wave.getW(0),1);
      assert.equal(m.material.uniforms.lean.value,+small);
    }
    surface.reset(false);surface.upload();
    assert.ok(scene.children.every(m=>!m.visible));
    surface.dispose();assert.equal(scene.children.length,0);
  }
});
