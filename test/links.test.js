import test from 'node:test';
import assert from 'node:assert/strict';
import {battleLink,readSeed,readTime} from '../src/links.js';
import {stylePair,timeEnd} from '../src/world.js';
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

test('a moment link keeps just the seed and a playable tenth, even on the last frame',()=>{
  const base='https://h0bb3.github.io/armada/?test&bench&look=classic&seed=old&t=7#help';
  const seed='3-A + Ö&?#%/🪐';
  for(const [t,value] of [[0,'0.0'],[22.36,'22.4'],[59.99,'60.0'],[timeEnd-.01,String(timeEnd-.1)]]){
    const link=new URL(battleLink(base,seed,t));
    assert.equal(link.hash,'');
    assert.deepEqual([...link.searchParams],[['seed',seed],['t',value]]);
    assert.equal(readTime(link.searchParams),+value);
    assert.deepEqual([...new URL(battleLink(link.href,seed)).searchParams],[['seed',seed]]);
  }
});

test('a moment link never reaches past the end of its own battle',()=>{
  for(const end of [151.12,151.1,168.4,timeEnd])for(const back of [.01,.04,.06,.3]){
    const t=readTime(new URL(battleLink('https://h0bb3.github.io/armada/','6-0014',end-back,end)).searchParams);
    assert.ok(t<end&&end-back-t<.11,`${end} ${back} ${t}`);
  }
});

test('missing, malformed and out-of-battle times leave playback alone',()=>{
  assert.equal(readTime(new URLSearchParams()),null);
  for(const t of ['',' ','NaN','Infinity','-1','22s','22,4','0x10','1e2',timeEnd,timeEnd+1])
    assert.equal(readTime(new URLSearchParams({t})),null,String(t));
  assert.equal(readTime(new URLSearchParams('t=0')),0);
});

test('the classic look stays in a shared link, and wreckage collides in its battles alone',()=>{
  const link=battleLink('https://h0bb3.github.io/armada/?look=classic&test&seed=x','4-0000');
  assert.equal(link,'https://h0bb3.github.io/armada/?seed=4-0000&look=classic');
  assert.equal(battleLink('https://h0bb3.github.io/armada/?look=real','4-0000'),'https://h0bb3.github.io/armada/?seed=4-0000');
  assert.ok(crumbles('4-0000')&&careful('4-0000')&&stylePair('4-0000'));
  assert.ok(crumbles('5-0000')&&careful('5-0000')&&stylePair('5-0000'));
  assert.ok(crumbles('6-0000')&&careful('6-0000')&&stylePair('6-0000'));
});

test('shared battles pin both sides of the draw, the glass colour and the traffic generation',()=>{
  for(const seed of ['arcturus','foo3-0000','23-0000','3','3abc','7-0000']){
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
