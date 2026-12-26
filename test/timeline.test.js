import test from 'node:test';
import assert from 'node:assert/strict';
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
  const marks=[0,0,1,1,60,61,62,69,100,100,100,100,100].map((time,i)=>({time,below:i%2===0}));
  for(const width of [164.96,202.14,1011.76]){
    const places=placeMarkers(marks,100,width);
    for(const [i,p] of places.entries()){
      assert.equal(p.at,4+(width-8)*marks[i].time/100);
      assert.ok(p.left>=0&&p.left+p.size<=width&&p.size>=23);
      if(i>=2)assert.ok(p.left>=places[i-2].left+places[i-2].size);
    }
  }
  const [single]=placeMarkers([{time:42}],120,500);
  assert.equal(single.left+single.size/2,single.at);
});
