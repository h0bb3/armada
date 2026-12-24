import test from 'node:test';
import assert from 'node:assert/strict';
import {voicePool} from '../src/voices.js';

test('only a higher priority can replace the weakest playing voice at the cap',()=>{
  const node=()=>({connect(){},disconnect(){this.detached=true;},stop(t){this.stopped=t;}});
  const ctx={currentTime:7,createBufferSource:node,
    createGain:()=>({...node(),gain:{cancelScheduledValues(){}}})};
  const pool=voicePool(ctx,3),bus=node();
  const start=p=>pool.source(bus,{},1,p);
  const big=start(3),far=start(1),near=start(2);
  assert.equal(start(1),undefined);
  const replacement=start(1.5);
  assert.equal(far.stopped,7);
  assert.equal(far.detached,true);
  assert.equal(far.onended,null);
  assert.equal(pool.size,3);
  assert.equal(start(1.4),undefined);
  for(const src of [big,near,replacement]){
    assert.equal(src.stopped,undefined);
    src.onended();
  }
  assert.equal(pool.size,0);
});

test('queued and fading sounds count against the pool until ended',()=>{
  const node=()=>({connect(){},disconnect(){},stop(){}});
  const ctx={currentTime:0,createBufferSource:node,
    createGain:()=>({...node(),gain:{cancelScheduledValues(){},setTargetAtTime(){}}})};
  const pool=voicePool(ctx,1),bus=node();
  const queued=pool.source(bus,{});
  assert.equal(pool.source(bus,{}),undefined);
  pool.fade();
  assert.equal(pool.source(bus,{}),undefined);
  queued.onended();
  const next=pool.source(bus,{});
  next.onended();
  assert.equal(pool.size,0);
});

test('voices share a panner, release it on the last ending and reuse their faders',()=>{
  const node=()=>({
    connect(dest){assert.equal(this.dest,undefined);this.dest=dest;},
    disconnect(){assert.ok(this.dest);delete this.dest;},
    stop(time){this.stopTime=time;}
  });
  let faders=0;
  const ctx={
    currentTime:10,
    createBufferSource:node,createOscillator:node,
    createGain(){
      faders++;
      return {...node(),gain:{cancelScheduledValues(){},setTargetAtTime(){}}};
    }
  };
  const pool=voicePool(ctx,2),bus=node(),pan=node(),filter=node();
  pool.route(pan,bus);pool.route(filter,pan);
  const first=pool.source(filter,{},.6),second=pool.source(pan);
  assert.equal(pool.source(pan),undefined);
  assert.equal(first.dest.gain.value,.6);
  assert.equal(filter.dest,pan);
  first.onended();
  assert.equal(first.dest,undefined);
  assert.equal(filter.dest,undefined);
  assert.equal(pan.dest,bus);
  const last=pool.source(filter);
  assert.equal(last.dest.gain.value,1);
  assert.equal(faders,2);
  pool.fade();
  assert.equal(second.stopTime,10.08);
  assert.equal(last.stopTime,10.08);
  second.onended();last.onended();
  assert.equal(pool.size,0);
  assert.equal(pan.dest,undefined);
  assert.equal(filter.dest,undefined);
  ctx.currentTime=20;
  const reused=pool.source(pan);
  pool.fade();
  assert.equal(reused.stopTime,20.08);
  reused.onended();
  assert.equal(faders,2);
});

test('rejected voices allocate no path and stealing releases the old controls before reuse',()=>{
  const node=()=>({connect(){},disconnect(){},stop(){}});
  const pool=voicePool({currentTime:7,createBufferSource:node,
    createGain:()=>({...node(),gain:{cancelScheduledValues(){}}})},1);
  const calls=[];
  const play=p=>pool.source(()=>{calls.push('path '+p);return node();},{},1,p,stolen=>calls.push((stolen?'steal ':'release ')+p));
  const first=play(2);
  assert.equal(play(1),undefined);
  const next=play(3);
  assert.equal(first.onended,null);
  assert.deepEqual(calls,['path 2','steal 2','path 3']);
  pool.fade(0);
  assert.equal(next.onended,null);
  assert.deepEqual(calls,['path 2','steal 2','path 3','release 3']);
});
