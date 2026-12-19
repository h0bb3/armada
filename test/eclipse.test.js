import test from 'node:test';
import assert from 'node:assert/strict';
import {eclipseScore} from '../src/eclipse.js';
import {makeWorld,firstShot} from '../src/world.js';

test('one jump per battle, separate well releases, silence before the final blast',()=>{
  const w=makeWorld('arcturus');
  const score=eclipseScore(w);
  assert.equal(score[0].kind,'jump');
  assert.equal(score[0].t,0);
  assert.equal(score.filter(c=>c.kind==='jump').length,1);
  assert.equal(score.filter(c=>c.kind==='wake').length,1);
  assert.equal(score.filter(c=>c.kind==='exit').length,1);
  for(const field of w.wells){
    const hits=score.filter(c=>c.field===field&&c.kind!=='rim');
    if(field.weapon){
      assert.deepEqual(hits.map(c=>c.kind),['pull','release']);
      assert.equal(hits[1].t,field.t+3.09);
    }else{
      assert.deepEqual(hits.map(c=>c.kind),['core']);
      assert.equal(hits[0].t,field.t+.72);
    }
  }
  const last=w.kills.at(-1).die;
  const finale=score.filter(c=>c.t>=last-1.15&&c.t<last+3.1);
  assert.deepEqual(finale.map(c=>[c.t,c.kind]),[[last-.76,'final']]);
  assert.ok(score.some(c=>c.kind==='drift'));
});

test('resolved shot selection is sparse, stable and excludes blocked barrels and misses',()=>{
  const gun={id:1,rank:3},target={id:2,rank:2};
  const shot={gun,target,kind:'rail',broadside:true,t:firstShot,end:firstShot+1,featured:true};
  const events=[shot,{...shot,mount:1,t:13},{...shot,blocked:true,t:22,end:23},
    {...shot,miss:true,t:29,end:33}];
  for(let i=0;i<800;i++){
    const t=40+i/20;
    events.push({t,end:t+.3,gun,target,kind:'bolt'});
  }
  const w={seed:'firing',events,ships:[],fighters:[],collisions:[],wells:[]};
  const score=eclipseScore(w);
  const describe=cues=>cues.map(c=>[c.t,c.kind]);
  assert.deepEqual(describe(eclipseScore(w)),describe(score));
  assert.deepEqual(describe(score.filter(c=>c.t<40&&c.kind!=='drift')),
    [[firstShot,'shot'],[29,'shot']]);
  assert.ok(score.length>5&&score.length<40);
});
