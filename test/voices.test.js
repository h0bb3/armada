import test from 'node:test';
import assert from 'node:assert/strict';
import {voicePool} from '../src/voices.js';

test('queued and fading bright sounds count until ended, leaving room for bass',()=>{
  const node=()=>({connect(){},disconnect(){},stop(){}});
  const ctx={currentTime:0,createBufferSource:node,createOscillator:node,
    createGain:()=>({...node(),gain:{cancelScheduledValues(){},setTargetAtTime(){}}})};
  const pool=voicePool(ctx,3,1),bus=node();
  const detail=()=>pool.source(bus,{},1,true);
  const queued=detail();
  assert.equal(detail(),undefined);
  const bass=pool.source(bus);
  pool.fade();
  assert.equal(detail(),undefined);
  bass.onended();
  assert.equal(detail(),undefined);
  queued.onended();
  const next=detail();
  assert.equal(detail(),undefined);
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
