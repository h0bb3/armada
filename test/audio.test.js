import test from 'node:test';
import assert from 'node:assert/strict';
import {decodeClips} from '../src/audio/clips.js';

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
    sound({kind:'implode',unit}),
    sound({kind:'warp',unit}),
    sound({kind:'pass',unit}),
    sound({kind:'pass',unit,shot:{}})
  ];
  assert.equal(new Set(effects.map(s=>s.buffer)).size,effects.length);
  for(const s of effects)assert.ok(s.buffer&&s.level>0&&s.duration>0);
});
