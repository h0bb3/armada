import test from 'node:test';
import assert from 'node:assert/strict';
import {battleLink,readSeed} from '../src/links.js';
import {stylePair} from '../src/world.js';
import {careful} from '../src/traffic.js';
import {crumbles} from '../src/debris.js';

test('a shared link keeps its path and seed alone, including reserved and non-ASCII characters',()=>{
  const base='https://h0bb3.github.io/armada/?bench&test&seed=old&seed=again#help';
  for(const seed of ['arcturus','2-0002','3-0007','3-A + Ö&?#%/🪐','0','x'.repeat(62)+'🪐']){
    const link=new URL(battleLink(base,seed));
    assert.equal(link.origin+link.pathname,'https://h0bb3.github.io/armada/');
    assert.equal(link.hash,'');
    assert.deepEqual([...link.searchParams],[['seed',seed]]);
    assert.equal(readSeed(link.searchParams),seed);
    assert.equal(battleLink(link.href,seed),link.href);
  }
  assert.equal(readSeed(new URLSearchParams()),undefined);
  assert.equal(readSeed(new URLSearchParams('seed=')),'');
  const prefix='3-'+'x'.repeat(61);
  const clipped=readSeed(new URLSearchParams({seed:prefix+'🪐abc'}));
  assert.equal(clipped,prefix);
  assert.equal(readSeed(new URL(battleLink(base,clipped)).searchParams),clipped);
  assert.equal(readSeed(new URLSearchParams({seed:'a'.repeat(70)})),'a'.repeat(64));
});

test('the classic look stays in a shared link, and wreckage collides in its battles alone',()=>{
  const link=battleLink('https://h0bb3.github.io/armada/?look=classic&test&seed=x','4-0000');
  assert.equal(link,'https://h0bb3.github.io/armada/?seed=4-0000&look=classic');
  assert.equal(battleLink('https://h0bb3.github.io/armada/?look=real','4-0000'),'https://h0bb3.github.io/armada/?seed=4-0000');
  assert.ok(crumbles('4-0000')&&careful('4-0000')&&stylePair('4-0000'));
});

test('shared battles pin both sides of the draw, the glass colour and the traffic generation',()=>{
  for(const seed of ['arcturus','foo3-0000','23-0000','3','3abc','5-0000']){
    assert.equal(stylePair(seed),null);
    assert.equal(careful(seed),false);
  }
  for(const [seed,pair,light] of [
    ['2-0002',[0,2],'#a6f279'],['2-0011',[2,0],'#7df0b4'],
    ['3-0000',[0,2],'#7df0b4'],['3-0001',[1,0]],['3-0007',[2,1],'#ef86e8'],
    ['3-0009',[2,0],'#7df0b4'],['3-0010',[1,2],'#b58cff'],['3-0013',[0,1]]
  ]){
    const drawn=stylePair(seed);
    assert.deepEqual(drawn.pair,pair,seed);
    if(light)assert.equal(drawn.light,light,seed);
    assert.equal(careful(seed),seed.startsWith('3-'));
    assert.equal(crumbles(seed),false);
  }
  const tally=new Map();
  for(let i=0;i<600;i++){
    const key=stylePair('3-test'+i).pair.join('');
    tally.set(key,(tally.get(key)??0)+1);
  }
  assert.deepEqual([...tally.keys()].sort(),['01','02','10','12','20','21']);
  for(const [key,n] of tally){
    // Each glass pairing has twice the weight, in either orientation.
    assert.ok(Math.abs(n-(key.includes(2)?120:60))<35,key+' '+n);
  }
});
