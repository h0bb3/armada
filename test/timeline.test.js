import test from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera} from 'three';
import {director} from '../src/cinema.js';
import {stepWorld} from '../src/world.js';
import {equip} from '../tools/cuts.mjs';
import {battleMarkers,placeMarkers} from '../src/timeline.js';

test('only the collapse shares a marker with its ship loss',()=>{
  const ship=(rank,die)=>({rank,die,f:{name:'Nadir'}});
  const core=ship(3,51),carrier=ship(4,110),hit={hit:{},target:carrier,system:'shield',end:51.0007};
  const marks=battleMarkers({
    end:122,ships:[carrier,ship(2,32),ship(4,Infinity),ship(3,122),core],
    wells:[{t:51.6,source:core},{t:51.5,source:carrier,weapon:true}],
    highlights:[{end:24},hit]
  });
  assert.deepEqual(marks.map(m=>[m.time,m.label]),[
    [hit.end-1,'Shield generator · Nadir'],[50.5,'Gravity torpedo'],
    [50.6,'Core collapse · Battleship lost'],[109,'Carrier lost · Nadir']
  ]);
  assert.equal(marks[0].hit,hit);
});

test('close events keep individual targets and point at the true slider positions',()=>{
  const marks=[0,0,1,1,60,61,62,69,100,100,100,100,100].map((time,i)=>({time,loss:i%2===0}));
  for(const width of [164.96,202.14,1011.76]){
    const places=placeMarkers(marks,100,width);
    for(const [i,p] of places.entries()){
      assert.equal(p.at,4+(width-8)*marks[i].time/100);
      assert.ok(p.left>=0&&p.left+p.size<=width&&p.size>=14-1e-8);
      if(i>=2)assert.ok(p.left>=places[i-2].left+places[i-2].size-1e-8);
    }
  }
  const [single]=placeMarkers([{time:42}],120,500);
  assert.equal(single.left+single.size/2,single.at);
  assert.equal(single.size,24);
});

test('the first of seven losses in 5-0013 remains near its time on a phone',()=>{
  const row=[74.31,78.72,97.59,119.98,132.99,144.98,155.65].map(time=>({time,loss:true}));
  for(const p of placeMarkers(row,168.25,202.14))assert.ok(Math.abs(p.x-p.at)<5);
});

test('a selected loss stays in view even during a ram or another collapse',()=>{
  for(const seed of ['5-0001','6-0006']){
    const w=equip(seed),d=director(w);
    for(const aspect of [1440/900,390/844]){
      const camera=new PerspectiveCamera(50,aspect,.16,9000);
      for(const {loss,time} of battleMarkers(w).filter(m=>m.loss)){
        stepWorld(w,time);
        const mode=d.update(camera,time),original=camera.position.clone();
        for(const t of [time,loss.die+.1,loss.die+1.4,loss.die+3]){
          stepWorld(w,t);
          assert.equal(d.update(camera,t,loss),'fall');
          camera.updateMatrixWorld();
          const point=w.wells.find(f=>!f.weapon&&f.source===loss)?.p??loss.pos;
          const {x,y,z}=point.clone().project(camera);
          assert.ok(Math.max(Math.abs(x),Math.abs(y))<.8&&z>0&&z<1,[seed,aspect,t,x,y,z]);
        }
        stepWorld(w,time);
        assert.equal(d.update(camera,time),mode);
        assert.ok(camera.position.distanceTo(original)<1e-6);
      }
    }
  }
});
