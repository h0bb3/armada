import test from 'node:test';
import assert from 'node:assert/strict';
import {makeWorld,stepWorld,driftShip,vec} from '../src/world.js';
import {cases,christen} from '../src/inquest/cases.js';
import {carried,apart} from '../src/inquest/sections.js';

// The case is told in words. The battle has to bear every one of them out.
const file=cases[1],w=makeWorld(file.seed),by=id=>w.ships.find(u=>u.id===id);
const [lark,halberd,briar,matriarch]=[22,9,186,177].map(by);
const near=(a,b,by=.02)=>assert.ok(Math.abs(a-b)<=by,a+' is not '+b);

test('the first question has one answer: a piece of the Halberd',()=>{
  const [q]=file.steps,blow=w.impacts.filter(e=>e.target===lark&&e.breaks);
  assert.equal(blow.length,1);
  assert.equal(blow[0].gun.id,q.answer);assert.ok(blow[0].debris);
  assert.equal(blow[0].section.id,file.shard);near(blow[0].t,q.at);
  assert.equal(halberd.f,lark.f);
  assert.ok(halberd.die<q.at&&lark.die>q.at&&lark.die-q.at<.6);
  assert.ok(!w.events.some(e=>e.kill&&e.target===lark));
  near(q.at-halberd.die,17,.5);
});
test('only the piece that did it was near the Lark',()=>{
  const {at,shard}=file.steps[0];
  stepWorld(w,at-13);
  const list=halberd.breakup.parts.map(g=>{
    const before=vec().copy(g.offset),s={u:halberd,g,mid:vec()},d=apart(s,lark,at,at-13);
    near(g.offset.distanceTo(before),0,1e-9);return [d,g.id];
  }).sort((a,b)=>a[0]-b[0]);
  assert.equal(list[0][1],shard);
  assert.ok(list[0][0]<lark.length&&list[1][0]>lark.length*2.5,list.slice(0,2).join(' | '));
});
test('the second question has one answer: the Briar',()=>{
  const q=file.steps[1];
  assert.equal(halberd.felled,'ram');assert.equal(halberd.ram.target.id,q.answer);
  near(halberd.die,q.at);near(halberd.ram.to,q.at);
  assert.ok(briar.die>q.at&&briar.f!==halberd.f);
  stepWorld(w,q.at-.05);
  assert.ok(briar.pos.distanceTo(halberd.pos)<briar.length);
});
test('the third question has one answer: the enemy flagship',()=>{
  const q=file.steps[2],shot=w.events.filter(e=>e.kill&&e.target===halberd);
  assert.equal(shot.length,1);assert.equal(shot[0].gun.id,q.answer);near(shot[0].end,q.at);
  assert.equal(matriarch.rank,4);assert.notEqual(matriarch.f,halberd.f);
  near(halberd.die-shot[0].end,9.5);near(halberd.ram.from,shot[0].end);
  // From the hit on the Halberd to the hit on the Lark.
  near(file.steps[0].at-shot[0].end,27,.5);
});
test('everyone in the case is a wreck in the field, and the living have left',()=>{
  for(const u of [lark,halberd,briar,matriarch])assert.ok(u.die<file.still-5&&u.breakup);
  for(const u of w.ships)assert.ok(u.die<file.still||u.depart+1<file.still,u.id+' is still there');
});
test('names are unique and the same every time',()=>{
  const a=christen(w,file.names),b=christen(w,file.names);
  assert.equal(new Set(a.values()).size,w.ships.length);
  assert.deepEqual([...a.values()],[...b.values()]);
  assert.equal(a.get(lark),'Lark');
});

test('every question is shown from before its answer until after it',()=>{
  for(const q of file.steps){
    assert.ok(q.from<q.at-.7&&q.show>q.from&&q.show<q.at&&q.at<q.to-.15,q.key);
    // Between two laps there is time to look and to point.
    assert.ok((q.to-q.from)/q.speed>4&&(q.to-q.from)/q.speed<7,q.key);
    // Nothing else hits the ship in the meantime.
    const hits=w.events.filter(e=>e.target===by(q.subject)&&e.gun.rank&&e.end>q.from&&e.end<=q.at+.01&&e.gun.id!==q.answer);
    assert.ok(hits.every(e=>e.kind==='bolt'),q.key+' '+hits.map(e=>e.kind));
    const u=by(q.subject);assert.ok(u.breakup.parts.some(g=>g.id===q.part));
    if(q.shard!=null)assert.ok(by(q.answer).breakup.parts.some(g=>g.id===q.shard));
  }
  // Time only ever runs back from one question to the next.
  const [a,b,c]=file.steps;
  assert.ok(file.still>a.from&&a.show>b.from&&b.show>c.from);
});
test('the Lark is whole when the case opens, and is lost a few seconds later',()=>{
  const {from,to}=file.loss;
  assert.ok(lark.die-from>3&&lark.die-from<6&&to>lark.die+2);
  // It is whole again where the slow motion starts, and so is the Halberd.
  assert.ok(file.steps[0].from<lark.die-1&&file.steps[1].from<halberd.die-1);
});
// Up and to the right on the screen, for a camera on this side of the ship.
const screenUp=([yaw,pitch])=>vec(-Math.sin(yaw)*Math.sin(pitch),Math.cos(pitch),-Math.cos(yaw)*Math.sin(pitch));
test('the hints say where to look: below, ahead, along the beam',()=>{
  const [a,b,c]=file.steps,up=screenUp(a.view),g=halberd.breakup.parts.find(g=>g.id===a.shard);
  for(const t of [a.from,a.from+.2,a.at-.3]){
    stepWorld(w,t);
    assert.ok(carried({u:halberd,g},g.center,vec()).sub(lark.pos).dot(up)<-lark.length*.1,'not below at '+t);
  }
  for(const t of [b.from,b.at-.3]){
    stepWorld(w,t);
    const bow=vec(1,0,0).applyQuaternion(halberd.rot),way=briar.pos.clone().sub(halberd.pos).normalize();
    assert.ok(way.dot(bow)>.707,'not ahead at '+t+': '+way.dot(bow));
  }
  const shot=w.events.find(e=>e.kill&&e.target===halberd);
  assert.equal(shot.kind,'lance');assert.ok(shot.t<=c.from+.1&&shot.end>=c.show,shot.t+' '+shot.end);
});
