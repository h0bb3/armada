import test from 'node:test';
import assert from 'node:assert/strict';
import {Quaternion} from 'three';
import {course,makeWorld,vec} from '../src/world.js';
import {contact,shields,strength} from '../src/shields.js';
import {strikePoint} from '../src/fireControl.js';

test('contacts require a distinct direction and a source outside the hull field',()=>{
  const u={pos:vec(),rot:new Quaternion(),length:10,fieldSize:vec(.6,.2,.4)};
  const local=vec(),normal=vec(),from=vec(12,0,0);
  assert.ok(contact(u,from,vec(),local,normal));
  assert.deepEqual(local.toArray(),[.6,0,0]);
  assert.deepEqual(normal.toArray(),[1,0,0]);
  assert.ok(contact(u,from,vec(),local,normal,true));
  assert.deepEqual(local.toArray(),[.6,0,0]);
  assert.ok(contact(u,vec(0,2,0),vec(1,2,0),local,normal,true)); // tangent
  assert.equal(contact(u,from,vec(14,0,0),local,normal,true),false);
  for(const [a,b] of [[from,from],[vec(6,0,0),vec(6,0,0)],[vec(),from],[from,vec(12,10,0)]]){
    assert.equal(contact(u,a,b,local,normal),false);
  }
});

test('heavy shots resolve by contact time, respect a dead field and do not postpone its restart',()=>{
  const w=makeWorld('arcturus'),u=w.fleets[0].ships[0],gun=w.fleets[1].ships[0];
  const shot=(kind,t,end,flags={})=>{
    course(u,end);
    return {kind,t,end,gun,target:u,hit:{local:vec(),end:u.pos.clone(),launch:vec(1200,0,0)},...flags};
  };
  const beam=shot('arc',19,19.05),slug=shot('driver',18.9,19.1);
  const prism=shot('prism',18.3,19.45),ring=shot('vortex',17.2,20);
  const blocked=shot('shard',15,18.8,{blocked:true});
  const during=shot('swarm',18,24),after=shot('shard',25,31);
  shields({ships:[u],events:[ring,blocked,during,prism,slug,beam,after]});
  assert.deepEqual(u.shieldLog.map(h=>[h.at,h.left]),[[19,122],[19.1,56],[19.45,13],[20,0],[31,0]]);
  assert.ok(slug.shield.deflect&&ring.shield.collapse&&ring.shield.deflect);
  assert.equal(blocked.shield,undefined);
  assert.equal(during.shield,undefined);
  assert.equal(u.reboots[0],30.25);
  assert.equal(strength(u,30.249),0);
  assert.ok(strength(u,30.25)>0);
  const stopped=shot('driver',19,19.3),punch=shot('driver',19.4,19.6);
  shields({ships:[u],events:[stopped,beam,punch]});
  assert.ok(stopped.shield.deflect&&!punch.shield.deflect&&punch.shield.collapse);
  assert.ok(strikePoint(punch,vec()).equals(punch.hit.end));
  assert.ok(!strikePoint(stopped,vec()).equals(stopped.hit.end));
});

test('a field is live at its advertised restart instant even for fractional impacts',()=>{
  for(const rank of [1,2,3,4]){
    const u={rank,shieldLog:[{at:25.9,left:0}]},restart=25.9+10.25;
    assert.equal(strength(u,restart-1e-6),0);
    assert.ok(strength(u,restart)>0);
  }
});
