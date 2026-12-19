import test from 'node:test';
import assert from 'node:assert/strict';
import {vec} from '../src/world.js';
import {flybys} from '../src/flyby.js';

function flight(){
  const engine=flybys(),eye={position:vec()},passes=[];
  const plane={id:1,length:2,pos:vec(-35,0,-5),arrive:0,die:4,depart:5};
  const world={ships:[],fighters:[plane]},shots=[];
  function frame(t,mode='free'){
    engine.update(world,shots,eye,t,.05,mode,c=>passes.push(c));
  }
  return {engine,eye,plane,shots,frame,passes};
}

test('one close pass rises on approach and falls as the fighter leaves',()=>{
  const {plane,frame,passes}=flight();
  frame(0);plane.pos.x=-17;frame(.05);
  assert.equal(passes.length,1);
  const c=passes[0];
  assert.ok(c.track.cents>0&&c.track.cents<=100);
  plane.pos.x=8;frame(.1);
  assert.ok(c.track.cents<0&&c.track.cents>=-100);
  assert.deepEqual(c.position,plane.pos);
  plane.pos.x=25;frame(.15);plane.pos.x=14;frame(.2);
  assert.equal(passes.length,1);
});

test('a fast rail crossing between frames passes once, distant fire and beams stay quiet',()=>{
  const {plane,shots,frame,passes}=flight();
  for(const [kind,z] of [['rail',1],['rail',40],['lance',2]]){
    const hit={launch:vec(-60,0,z),twin:vec(),end:vec(60,0,z)};
    shots.push({kind:'shot',t:0,i:0,e:{kind,side:1,t:0,end:.1,hit,gun:plane}});
  }
  frame(0);frame(.08);frame(.1);
  assert.deepEqual(passes.map(p=>p.shot),[shots[0]]);
});

test('cuts, seeks, distant craft and matching camera velocity cannot produce a pass',()=>{
  const {engine,eye,plane,frame,passes}=flight();
  frame(0);eye.position.x=-30;frame(.05);
  eye.position.x=0;frame(.1);plane.pos.x=-5;frame(.15,'escort');
  plane.pos.x=-36;frame(.2);engine.clear();plane.pos.x=12;frame(.25);
  for(let i=0;i<20;i++){
    plane.pos.x+=2;eye.position.x+=2;frame(.3+i*.05);
  }
  plane.pos.z=-80;frame(1.4);plane.pos.x=-10;frame(1.45);
  assert.deepEqual(passes,[]);
});
