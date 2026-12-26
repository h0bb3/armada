import test from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera} from 'three';
import {director} from '../src/cinema.js';
import {hides} from '../src/fireControl.js';
import {flight} from '../src/flight.js';
import {onHull,stepWorld} from '../src/world.js';
import {equip} from '../tools/cuts.mjs';

test('following Hyperion Destroyer 08 keeps it visible as a cruiser passes',()=>{
  const w=equip('5-0001'),d=director(w);
  const ship=w.fleets[0].ships.filter(u=>u.rank===1)[7];
  for(const aspect of [390/844,1440/900]){
    const eye=new PerspectiveCamera(49,aspect,.16,9000);
    const pilot=flight({eye,canvas:{addEventListener(){}},joystick:{},rise:[],release(){},say(){}});
    pilot.battle(w);
    stepWorld(w,60);
    d.update(eye,60);
    pilot.focus(ship,true);
    for(let t=60;t<=65;t+=.5){
      stepWorld(w,t);
      const poses=w.ships.map(u=>[u.pos.clone(),u.rot.clone(),u.vel.clone()]);
      pilot.time(t);
      pilot.fly(0);
      assert.deepEqual(w.ships.map(u=>[u.pos,u.rot,u.vel]),poses);
      eye.updateMatrixWorld();
      for(const x of [-.39,0,.39]){
        const p=onHull(ship,x,0,0),screen=p.clone().project(eye);
        assert.ok(Math.max(Math.abs(screen.x),Math.abs(screen.y),Math.abs(screen.z))<1);
        for(const u of w.ships){
          if(u===ship||t<u.arrive||t>=Math.min(u.die,u.depart))continue;
          assert.ok(!hides(u,eye.position,p),[aspect,t,x,u.id]);
        }
      }
    }
  }
});
