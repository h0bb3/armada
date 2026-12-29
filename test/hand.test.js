import test from 'node:test';
import assert from 'node:assert/strict';
import {nearest,canRoll} from '../src/fleet/hand.js';

const box=(name,left,top,width=60,height=60)=>({name,getBoundingClientRect:()=>({left,top,right:left+width,bottom:top+height,width,height})});
const a=box('a',0,0),b=box('b',68,0),c=box('c',0,100),all=[a,b,c];
const at=(x,y,had)=>nearest(all,{x,y},had)?.name??null;
test('a finger between two places means the nearer one',()=>{
  assert.equal(at(30,30),'a');assert.equal(at(63,30),'a');assert.equal(at(66,30),'b');assert.equal(at(30,75),'a');assert.equal(at(30,85),'c');
});
test('far from every place it means none',()=>{
  assert.equal(at(180,30),null);assert.equal(at(30,190),null);
});
test('a finger that trembles on the border keeps the place it had',()=>{
  let had=a;for(const x of [58,64,67,69,66,70,65]){had=nearest(all,{x,y:30},had);assert.equal(had.name,'a',`${x}`);}
  assert.equal(nearest(all,{x:78,y:30},had).name,'b');
  assert.equal(nearest(all,{x:62,y:30},b).name,'b');assert.equal(nearest(all,{x:50,y:30},b).name,'a');
});
test('the place it had reaches no further than the others',()=>{
  assert.equal(nearest(all,{x:30,y:189},c),null);assert.equal(nearest(all,{x:30,y:179},c).name,'c');
});
test('a place that cannot be seen is none, and of one at the edge only the part in sight counts',()=>{
  const seen={top:0,bottom:110};assert.equal(nearest(all,{x:30,y:125},null,seen).name,'c');assert.equal(nearest(all,{x:30,y:140},null,seen),null);
  assert.equal(nearest(all,{x:30,y:105},null,{top:0,bottom:99}),null);
});
test('a row can be drawn only to where there is more of it',()=>{
  const row=x=>({scrollLeft:x,scrollWidth:300,clientWidth:200});
  assert.deepEqual([canRoll(row(0),9),canRoll(row(0),-9),canRoll(row(50),9),canRoll(row(50),-9),canRoll(row(100),9),canRoll(row(100),-9)],[false,true,true,true,true,false]);
  assert.equal(canRoll({scrollLeft:0,scrollWidth:200,clientWidth:200},-9),false);
});
