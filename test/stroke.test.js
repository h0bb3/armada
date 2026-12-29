import test from 'node:test';
import assert from 'node:assert/strict';
import {begin,follow,pace,hurry,points} from '../src/fleet/stroke.js';

const at=(clientX,clientY,timeStamp)=>({clientX,clientY,timeStamp});
// Every way in which the browser can hand over the same points.
function* cuts(l){
  if(!l.length){yield [];return;}
  for(let n=1;n<=l.length;n++)for(const rest of cuts(l.slice(n)))yield [l.slice(0,n),...rest];
}
const run=(down,batches)=>{const s=begin(down),v=pace(down.clientX,down.timeStamp);for(const b of batches){follow(s,b);hurry(v,b);}return {off:s.off,v:v.v};};
const strokes={
  quick:[0,[22,0,110],[44,1,126],[66,1,142],[88,2,158],[110,2,174]],
  held:[0,[1,1,200],[2,0,460],[22,0,520],[60,0,540],[120,0,560]],
  'over the limit on its way':[0,[8,0,430],[20,0,446],[60,0,462],[100,0,478]],
  'out and back':[0,[20,0,100],[3,0,210],[4,0,400],[40,0,520]],
  curved:[0,[9,11,90],[25,15,106],[170,10,180]],
};
test('however the points are handed over, the stroke is the same',()=>{
  for(const [name,[,...l]] of Object.entries(strokes)){
    const down=at(0,0,0),list=l.map(p=>at(...p)),want=run(down,list.map(p=>[p]));
    for(const c of cuts(list))assert.deepEqual(run(down,c),want,name);
  }
});
test('how long it rested is told by the first point far away, not by the last',()=>{
  const rest=n=>{const [,...l]=strokes[n];return run(at(0,0,0),[l.map(p=>at(...p))]).off[12].rest;};
  assert.equal(rest('quick'),110);assert.equal(rest('held'),520);assert.equal(rest('over the limit on its way'),446);assert.equal(rest('out and back'),100);
});
test('the way it went is where it first was far away',()=>{
  const {off}=run(at(0,0,0),[strokes.curved.slice(1).map(p=>at(...p))]);assert.ok(Math.abs(off[12].dx)<Math.abs(off[12].dy),'up and down first');
});
test('what the finger did last counts most, at any rate of points',()=>{
  const v=l=>run(at(0,0,0),[l.map(p=>at(...p))]).v;
  assert.ok(v([[12,0,70],[36,0,86],[27,0,94]])<.3,'it turned round');
  const line=ms=>Array.from({length:Math.floor(160/ms)},(_,i)=>[.6*(i+1)*ms,0,(i+1)*ms]);
  for(const ms of [4,8,16])assert.ok(Math.abs(v(line(ms))-.6)<.02,`${ms} ms`);
});
test('without the points the last one has to do',()=>{
  const e=at(1,2,3);assert.deepEqual(points(e),[e]);assert.deepEqual(points({...e,getCoalescedEvents:()=>[]}).length,1);
});
