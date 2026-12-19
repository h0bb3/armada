import test from 'node:test';
import assert from 'node:assert/strict';
import {Quaternion} from 'three';
import {battleEvents,soundPosition} from '../src/eclipse.js';
import {makeWorld,vec} from '../src/world.js';

const gun={id:1,rank:3,die:Infinity};
const target={id:2,rank:2,die:Infinity,length:20,rot:new Quaternion(),pos:vec(2,1,-1)};
const hit={launch:vec(12,1,3),twin:vec(0,0,.4),end:vec(-4,7,9),local:vec(.1,0,0)};
const rail={gun,target,hit,kind:'rail',t:10,end:11,side:-1};
const collect=events=>battleEvents({events,ships:[],fighters:[],collisions:[],wells:[]});

test('each live mount and every impact survives a dense exchange, including the kill shot',()=>{
  const events=Array.from({length:800},(_,i)=>({...rail,broadside:true,mount:i%3,
    t:10+i/25,end:11+i/25,kill:i===799}));
  const cues=collect(events);
  assert.equal(cues.length,1600);
  assert.deepEqual(cues.filter(c=>c.kind==='shot').map(c=>c.t),events.map(e=>e.t));
  assert.deepEqual(cues.filter(c=>c.kind==='hit').map(c=>c.t),events.map(e=>e.end));
  assert.deepEqual(soundPosition(cues[0],vec()),vec(12,1,2.6));
  assert.equal(soundPosition(cues.find(c=>c.kind==='hit'),vec()),hit.end);
  assert.deepEqual(collect([{...rail,blocked:true},{...rail,hit:null},
    {...rail,target:{...target,die:10.9}},{...rail,gun:{...gun,die:9}}]),[]);
});

test('four alternating muzzle tracers share a single terminal flash',()=>{
  for(const [kind,spacing] of [['cannon',.077],['bolt',.115]]){
    const cues=collect([{...rail,kind}]);
    assert.deepEqual(cues.map(c=>c.kind),['shot','shot','shot','shot','hit']);
    for(let i=0;i<4;i++){
      assert.equal(cues[i].t,10+i*spacing);
      assert.equal(soundPosition(cues[i],vec()).z,3+(i%2?.4:-.4));
    }
    assert.equal(cues[4].t,11);
  }
});

test('a deflection stops on the shield, an overload can reach armour, a miss never hits',()=>{
  const shield={at:11,local:vec(.4,0,0),deflect:true};
  const kinds=e=>collect([e]).map(c=>[c.t,c.kind]);
  assert.deepEqual(kinds({...rail,shield}),[[10,'shot'],[11,'shield']]);
  assert.deepEqual(soundPosition(collect([{...rail,shield}])[1],vec()),vec(10,1,-1));
  assert.deepEqual(kinds({...rail,shield:{...shield,collapse:true,deflect:false}}),
    [[10,'shot'],[11,'shield'],[11,'collapse'],[11,'hit']]);
  assert.deepEqual(kinds({...rail,kind:'lance'}),[[10,'shot'],[10,'hit']]);
  assert.deepEqual(kinds({...rail,kind:'lance',shield:{...shield,at:10}}),[[10,'shot'],[10,'shield']]);
  const salvo=collect([{...rail,kind:'missile',miss:vec(0,0,1)}]);
  assert.deepEqual(salvo.map(c=>c.kind),[...Array(5).fill('shot'),...Array(5).fill('burst')]);
  assert.equal(salvo.at(-1).t,11+4*.043);
  assert.equal(soundPosition(salvo.at(-1),vec()),hit.end);
});

test('the first hit damages a system, only the terminal hit disables it',()=>{
  for(const key of ['drive','guns','command','shield']){
    const u={...target,model:{pivots:[]}},a={...rail,target:u,system:key},b={...a,t:19,end:20};
    const hits=[a,b];
    u.systems={[key]:{key,hits,down:20}};
    const cues=battleEvents({ships:[u],events:hits,fighters:[],collisions:[],wells:[]});
    assert.deepEqual(cues.filter(c=>c.kind==='failure').map(c=>[c.t,c.system]),[[20,key]]);
  }
});

test('the battle owns the opening, both wells, secondary blasts and the final shock',()=>{
  const w=makeWorld('arcturus');
  const cues=battleEvents(w),times=kind=>cues.filter(c=>c.kind===kind).map(c=>c.t);
  assert.deepEqual(times('intake'),[0]);
  assert.deepEqual(times('warp'),w.ships.map(u=>u.arrive).sort((a,b)=>a-b));
  assert.deepEqual(times('blast'),w.kills.map(u=>u.die));
  assert.deepEqual(times('well'),w.wells.map(f=>f.t));
  assert.deepEqual(times('implode'),w.wells.map(f=>f.t+(f.weapon?3.05:.72)));
  const last=w.kills.at(-1);
  assert.deepEqual(cues.filter(c=>c.unit===last&&c.kind==='rack').map(c=>c.t),
    [.23,.47,.86,1.14].map(delay=>last.die+delay));
  assert.equal(times('fighter').length,w.fighters.filter(u=>isFinite(u.die)).length);
  assert.deepEqual(collect([]),[]);
});
