import test from 'node:test';
import assert from 'node:assert/strict';
import {decodeClips} from '../src/audio/clips.js';
import {battleEvents,soundPosition} from '../src/eclipse.js';
import {vec} from '../src/world.js';
import {Quaternion} from 'three';
import {effect,pools} from '../src/audio/design.js';

test('escort arrivals share headroom without changing the cinematic opening',()=>{
  const warp=(rank,neighbours)=>effect({kind:'warp',unit:{rank},neighbours});
  assert.deepEqual(warp(4,5),['warp',1.18]);
  const [name,level,length]=warp(2,1),cluster=warp(2,5);
  assert.equal(name,'escort');
  assert.ok(cluster[1]>0&&cluster[1]<level&&length<.4);
});

test('breakup voices follow individual fragments and never repeat back to back',()=>{
  const fire=vec(.2,.1,0),point=vec(-.1,.2,0);
  const part={start:.12,after:.85,impulse:.03,fire,q:new Quaternion(),offset:vec(.1,0,0),
    breaches:[{seed:3,point,delay:.2,size:1},{seed:4,point,delay:.3,size:1}]};
  const u={id:1,length:100,rank:3,die:10,arrive:1,depart:Infinity,failure:'magazine',
    pos:vec(2,3,4),rot:new Quaternion(),breakup:{parts:[part]}};
  const shards=Array.from({length:27},(_,i)=>({delay:(27-i)/50,dir:vec(0,0,.4),power:1}));
  const events=battleEvents({ships:[u],fighters:[],events:[],wells:[],collisions:[],shards});
  const breaks=events.filter(c=>c.part);
  assert.deepEqual(breaks.map(c=>[c.kind,c.t]),[['tear',10.12],['vent',10.3],['aftershock',10.85]]);
  assert.ok(soundPosition(breaks[1],vec()).distanceTo(vec(2,23,4))<1e-8);
  part.offset.x+=.2;
  assert.ok(soundPosition(breaks[2],vec()).distanceTo(vec(52,13,4))<1e-8);
  for(const [kind,count,takes] of [['fireball',27,7],['rack',4,3]]){
    const clips=events.filter(c=>c.kind===kind).map(c=>effect(c)[0]);
    assert.equal(clips.length,count);
    assert.ok(new Set(clips).size>=takes);
    assert.ok(clips.every((name,i)=>name!==clips[i-1]));
  }
  // Phones leave out the later fireballs. No repeats there either.
  const near=events.filter(c=>c.take?.startsWith('pop')&&!(c.kind==='fireball'&&c.i>=14)).map(c=>c.take);
  assert.ok(near.length>=14&&near.every((name,i)=>name!==near[i-1]));
  assert.deepEqual(battleEvents({ships:[u],fighters:[],events:[],wells:[],collisions:[],shards}).map(c=>c.take),events.map(c=>c.take));
});

test('every take is in the bank and bigger ships die louder',async()=>{
  const names=new Set();
  await decodeClips({async decodeAudioData(bytes){return bytes;}}).then(sound=>{
    for(const [pool,takes] of Object.entries(pools))for(const take of takes){
      const unit={rank:3,breakup:{}},cue=pool==='warhead'?{kind:'hit',e:{kind:'missile',gun:unit}}:pool==='ram'?{kind:'ram',e:{power:1}}:{kind:{destroyer:'blast',cruiser:'blast',battleship:'blast',chain:'tear',pop:'burst'}[pool]};
      assert.ok(sound({unit,take,...cue}).buffer?.byteLength>1000,take);names.add(take);
    }
    for(const core of [true,false])assert.ok(sound({kind:'blast',unit:{rank:4,breakup:{core}}}).buffer);
  });
  assert.equal(names.size,27);
  const levels=[1,2,3,4].map(rank=>effect({kind:'blast',unit:{rank,breakup:{}}})[1]);
  assert.ok(levels.every((v,i)=>!i||v>levels[i-1]));
});

test('each weapon has its own sound and a tracer never repeats a full broadside',async()=>{
  const sound=await decodeClips({async decodeAudioData(bytes){
    assert.ok(bytes.byteLength>1000);
    return bytes;
  }});
  const unit={rank:4};
  const shot=(kind,i=0)=>sound({kind:'shot',unit,e:{kind,featured:true,t:12,end:12.82},i});
  const weapons=['bolt','rail','cannon','lance','flak','plasma','ion','gravity','missile'];
  assert.equal(new Set(weapons.map(w=>shot(w).buffer)).size,weapons.length);
  const muzzle=shot('cannon'),tracer=shot('cannon',1);
  assert.ok(tracer.duration<muzzle.duration&&tracer.level<muzzle.level);
  const effects=[
    sound({kind:'hit',unit,e:{kind:'rail',gun:unit}}),
    sound({kind:'shield',unit,e:{gun:unit}}),
    sound({kind:'collapse',unit}),
    sound({kind:'failure',unit,system:'drive'}),
    sound({kind:'failure',unit,system:'command'}),
    sound({kind:'blast',unit:{...unit,breakup:{}}}),
    sound({kind:'well',unit,field:{weapon:true}}),
    sound({kind:'implode',unit,field:{weapon:true}}),
    sound({kind:'warp',unit}),
    sound({kind:'pass',unit}),
    sound({kind:'pass',unit,shot:{}})
  ];
  assert.equal(new Set(effects.map(s=>s.buffer)).size,effects.length);
  for(const s of effects)assert.ok(s.buffer&&s.level>0&&s.duration>0);
});

test('fighter ignition follows the exhaust and a beam tracks its moving armour contact',()=>{
  const fighter={arrive:3,die:Infinity,depart:80,pos:vec(),rot:new Quaternion(),length:10};
  const world={ships:[],events:[],fighters:[fighter,{...fighter,die:2}],collisions:[],wells:[]};
  const cues=battleEvents(world);
  assert.deepEqual(cues.map(c=>[c.t,c.kind]),[[3,'thrust']]);
  fighter.pos.set(12,1,1);
  assert.ok(soundPosition(cues[0],vec()).distanceTo(vec(7.53,1.2,1))<1e-8);
  const e={t:4,end:5,kind:'lance',target:fighter,hit:{local:vec(.1,0,0),localB:vec(.3,0,0)}};
  const contact={kind:'hit',unit:fighter,t:e.t,e};
  assert.equal(soundPosition(contact,vec(),4).x,13);
  fighter.pos.x=17;
  assert.equal(soundPosition(contact,vec(),4.5).x,19);
});

test('interceptors, cruisers, rockets and rail slugs have distinct close passes',async()=>{
  const sound=await decodeClips({async decodeAudioData(bytes){return bytes;}});
  const pass=(rank,kind)=>sound({kind:'pass',unit:{rank},shot:kind&&{e:{kind}}}).buffer;
  const passes=[pass(0),pass(3),pass(3,'missile'),pass(3,'rail'),pass(0,'bolt')];
  assert.equal(new Set(passes).size,5);
  const event=(kind,weapon)=>sound({kind,unit:{},field:{weapon}}).buffer;
  for(const kind of ['well','implode'])assert.notEqual(event(kind,true),event(kind,false));
});
