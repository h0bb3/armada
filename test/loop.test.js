import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_LOOP_SPAN,MIN_LOOP_SPAN,
  clampLoop,formatLoopSec,maxLoopEnd,normalizeLoop,quantizeLoop,readLoop,suggestLoop,stepLoop
} from '../src/loop.js';
import {timeEnd} from '../src/world.js';

test('maxLoopEnd, quantizeLoop and formatLoopSec stay strictly before battle end',()=>{
  assert.equal(maxLoopEnd(151.12),151.1);
  assert.equal(maxLoopEnd(151.1),151);
  assert.equal(maxLoopEnd(timeEnd),timeEnd-.1);
  assert.equal(quantizeLoop(-5,150),0);
  assert.equal(quantizeLoop(36.44,150),36.4);
  assert.equal(quantizeLoop(150.5,150),149.9);
  assert.equal(formatLoopSec(36),'36');
  assert.equal(formatLoopSec(36.04),'36');
  assert.equal(formatLoopSec(36.45),'36.5');
  assert.equal(formatLoopSec(0),'0');
});

test('normalizeLoop orders endpoints and enforces the minimum span everywhere',()=>{
  assert.deepEqual(normalizeLoop(44,36,160),{a:36,b:44});
  assert.deepEqual(normalizeLoop(40,40.1,160),{a:40,b:40.5});
  assert.deepEqual(normalizeLoop(0,0,160),{a:0,b:MIN_LOOP_SPAN});
  assert.deepEqual(normalizeLoop(159.9,159.9,160),{a:159.4,b:159.9});
  assert.deepEqual(normalizeLoop(-2,500,151.12),{a:0,b:151.1});
});

test('suggestLoop centers ±4s around t and preserves full span at the edges',()=>{
  assert.deepEqual(suggestLoop(40,160),{a:36,b:44});
  assert.deepEqual(suggestLoop(40.3,160),{a:36.3,b:44.3});
  assert.deepEqual(suggestLoop(1.5,160),{a:0,b:DEFAULT_LOOP_SPAN});
  assert.deepEqual(suggestLoop(150.8,151.12),{a:143.1,b:151.1});
  assert.deepEqual(suggestLoop(2,5),{a:0,b:4.9});
});

test('readLoop and clampLoop accept valid ranges and reject malformed or out-of-battle ones',()=>{
  assert.deepEqual(readLoop(new URLSearchParams('a=36&b=44')),{a:36,b:44});
  assert.deepEqual(readLoop(new URLSearchParams('a=36.4&b=44.2')),{a:36.4,b:44.2});
  assert.deepEqual(readLoop(new URLSearchParams('a=0&b=0.5')),{a:0,b:.5});
  assert.deepEqual(readLoop(new URLSearchParams('a=148&b=160'),151.12),{a:148,b:151.1});

  for(const q of [
    '','a=36','b=44','a=44&b=36','a=36&b=36','a=36&b=36.4',
    'a=-1&b=10','a=NaN&b=10','a=0&b=Infinity','a=10s&b=20','a=10,5&b=20',
    'a=0x10&b=30','a=1e1&b=20',`a=10&b=${timeEnd}`,`a=${timeEnd}&b=${timeEnd+5}`
  ]){
    assert.equal(readLoop(new URLSearchParams(q)),null,q);
  }

  assert.deepEqual(clampLoop({a:36,b:44},151.12),{a:36,b:44});
  assert.deepEqual(clampLoop({a:148,b:160},151.12),{a:148,b:151.1});
  assert.equal(clampLoop({a:151,b:160},151.12),null);
  assert.equal(clampLoop({a:155,b:165},151.12),null);
  assert.equal(clampLoop({a:36,b:null},151.12),null);
});

test('stepLoop wraps cleanly at B and never wraps when inactive or scrubbing',()=>{
  const range={a:36,b:44};
  assert.deepEqual(stepLoop(32,range,false),{t:32,wrapped:false});
  assert.deepEqual(stepLoop(40,range,false),{t:40,wrapped:false});
  assert.deepEqual(stepLoop(43.99,range,false),{t:43.99,wrapped:false});
  assert.deepEqual(stepLoop(44,range,false),{t:36,wrapped:true});
  assert.deepEqual(stepLoop(44.25,range,false),{t:36,wrapped:true});
  assert.deepEqual(stepLoop(70,range,false),{t:36,wrapped:true});
  assert.deepEqual(stepLoop(45,range,true),{t:45,wrapped:false});
  assert.deepEqual(stepLoop(45,{a:36,b:null},false),{t:45,wrapped:false});
  assert.deepEqual(stepLoop(45,null,false),{t:45,wrapped:false});
});
