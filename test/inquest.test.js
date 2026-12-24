import test from 'node:test';
import assert from 'node:assert/strict';
import {makeWorld,stepWorld,driftShip,vec} from '../src/world.js';
import {cases,christen} from '../src/inquest/cases.js';
import {recall,carried,apart,gauge,ledger} from '../src/inquest/recall.js';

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
test('the tape pays for the whole chain, with room for one mistake',()=>{
  const book=ledger(file.limit),a={u:lark,die:lark.die,known:Infinity},b={u:halberd,die:halberd.die,known:Infinity};
  book.pull(a,file.steps[0].at,file.still);book.pull(b,file.steps[2].at-1.3,file.still);
  assert.ok(book.left>file.fine+30,'left '+book.left);
});
test('names are unique and the same every time',()=>{
  const a=christen(w,file.names),b=christen(w,file.names);
  assert.equal(new Set(a.values()).size,w.ships.length);
  assert.deepEqual([...a.values()],[...b.values()]);
  assert.equal(a.get(lark),'Lark');
});

test('a recalled section is exactly where it was in the battle',()=>{
  for(const u of [lark,halberd,matriarch])for(const g of u.breakup.parts){
    const s={u,g,bodies:[g],die:u.die},p=g.center;
    for(const t of [u.die+.4,u.die+2.6,Math.min(file.still,u.die+21.3),file.still]){
      stepWorld(w,t);const then=carried(s,p,vec()),turned=u.rot.clone().multiply(g.q);
      stepWorld(w,file.still);recall(s,t,file.still);
      const now=carried(s,p,vec());
      assert.ok(then.distanceTo(now)<2e-3,u.id+'/'+g.id+' at '+t+': '+then.distanceTo(now));
      assert.ok(turned.angleTo(u.rot.clone().multiply(g.q))<2e-3);
    }
  }
});
test('to recall one section leaves the rest of the field alone',()=>{
  stepWorld(w,file.still);
  const others=()=>halberd.breakup.parts.slice(1).map(g=>[...g.q.toArray(),...g.offset.toArray()]);
  const before=others(),pos=halberd.pos.clone(),g=halberd.breakup.parts[0];
  recall({u:halberd,g,bodies:[g],die:halberd.die},110,file.still);
  assert.deepEqual(others(),before);assert.ok(pos.equals(halberd.pos));
});
test('the tape runs both ways and never backwards',()=>{
  const map=gauge(122.04,108,162);
  let last=-1;
  for(let t=108;t<=162;t+=.37){const x=map.x(t);assert.ok(x>last);last=x;near(map.t(x),t,.01);}
  assert.equal(map.t(-50),108);assert.equal(map.t(1e6),162);
});
test('a second of tape is paid for once, and no more than there is',()=>{
  const book=ledger(60),u={},b={u,die:100,known:Infinity};
  let a={u,die:100,known:Infinity};
  assert.equal(book.pull(a,120,160),120);near(book.left,20,1e-6);
  book.pull(a,150,160);book.pull(a,120,160);near(book.left,20,1e-6);
  near(book.pull(a,80,160),100,1e-3);near(book.left,0,1e-3);
  near(book.pull(b,80,160),160,1e-3);
  const rich=ledger(300);
  rich.pull(a={u,die:100,known:Infinity},90,160);near(rich.left,230,1e-6);
  // The seconds before the loss are the ship's own, for all of its pieces.
  rich.pull(b,90,160);near(rich.left,170,1e-6);
  rich.fine(500);assert.equal(rich.left,0);
});
