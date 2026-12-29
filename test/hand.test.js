import test from 'node:test';
import assert from 'node:assert/strict';
import {nearest} from '../src/fleet/hand.js';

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
