import test from 'node:test';
import assert from 'node:assert/strict';
import {Color} from 'three';
import {random,vec} from '../src/world.js';
import {design} from '../src/hulls.js';
import {styleOf,rowOf,isHauler} from '../src/styles.js';
import {fight,dice} from '../src/fleet/combat.js';
import {enemyFleet} from '../src/fleet/cards.js';
import {tasks,goalOf,sited} from '../src/fleet/sites.js';
import {stage,openAt} from '../src/fleet/stage.js';
import {director} from '../src/cinema.js';
import {watch} from '../src/fleet/watch.js';
import {icon} from '../src/fleet/icons.js';

// The ship that a convoy is about (hauler.js), and what is told about it. Tobias took
// it for a repair ship, and its battle for a surprise, on 31 December 2026.
const hull=(medic,family=0,seed='5-dock',rank=1)=>{
  const r=random(seed),f={side:family?1:0,sign:1,family,light:'#86c6f4',color:new Color('#86c6f4'),sweep:r.range(.8,1.2),arm:r.range(.88,1.08),fin:1,ships:[],wings:[]};
  return design({seed},f,rank,false,false,'small',medic);
};
const plate=m=>{const {position:at,zone,color}=m.geo.attributes,out=[];for(let i=0;i<m.solids.at(-1).end;i++)if(zone.getX(i)<32)out.push([vec().fromBufferAttribute(at,i),color&&[color.getX(i),color.getY(i),color.getZ(i)]]);return out;};
const seeds=['5-dock','5-a','5-b'];

test('a freighter carries a load and no guns, and looks like no ship with a green cross',()=>{
  for(const family of [0,1,2])for(const seed of seeds){
    const own=hull('freighter',family,seed),all=plate(own),medic=plate(hull(true,family,seed));
    assert.equal(own.mounts.length,0,'guns');assert.equal(own.engines.length,3);
    assert.ok(Math.max(...all.map(([p])=>Math.abs(p.z)))<=styleOf({f:{family},medic:'freighter'}).half);
    // The cross of the repair ship is a clear green. Nothing on this one is.
    const green=l=>l.filter(([,c])=>c&&c[1]>c[0]*1.25&&c[1]>c[2]*1.12&&c[1]>.12).length;
    assert.equal(green(all),0,`${family} ${seed}: green plating`);if(!family)assert.ok(green(medic)>0,'the repair ship has its cross');
    // Many colours of boxes, which no other hull has.
    const hues=new Set(all.map(([,c])=>c?.map(v=>Math.round(v*12)).join()));assert.ok(hues.size>=6,`${hues.size} colours`);
    // No jet stands on the cargo, and it can turn both ways.
    const [from,to]=[Math.min(...own.thrusters.filter(j=>j.x>0).map(j=>j.x)),Math.max(...own.thrusters.filter(j=>j.x<0).map(j=>j.x))];
    assert.ok(own.thrusters.length>=8&&own.thrusters.length%2===0,`${own.thrusters.length} jets`);assert.ok(from-to>.4,'a jet among the boxes');
    for(const s of [-1,1])for(const e of [-1,1])assert.ok(own.thrusters.some(j=>j.dz===s&&j.x*e>.1),'yaw');
  }
  assert.ok(isHauler({medic:'freighter'})&&!isHauler({medic:true})&&!isHauler({medic:'carrier'}));assert.notEqual(rowOf({f:{family:0},rank:1,medic:'freighter'}),rowOf({f:{family:0},rank:1,medic:true}));
});

const s=(kind,modules=[],level=5)=>({kind,level,modules:modules.map(kind=>({kind,level:3}))});
const mine=(k=0)=>({name:'You',light:'#86c6f4',family:0,flag:s('flagship',['repair']),front:[null,s('cruiser'),s('battleship',['armour']),k%2?s('destroyer'):null],back:[k%3?s('cruiser'):null,null,s('medic')],wings:[s('fighters'),k%2?s('bombers'):null],combos:true});
const foe=(task,level=3,of=1)=>enemyFleet(9,level,{n:9,kind:'fight',of,pic:1,task});
const battles=(task,level,n=8)=>Array.from({length:n},(_,k)=>fight(mine(k),foe(task,level,k%4),{rng:dice(k),log:true}));

test('a battle about a freighter is told in full: why, for how long, and what is lost with it',()=>{
  for(const key of ['escort','hunt']){
    const t=sited({task:key}).task,d={...tasks[key],...t,key},facts=d.facts(d);
    assert.ok(d.why(d).length>40&&d.why(d).length<150);assert.equal(facts.length,3);
    for(const [sign,head,text] of facts){assert.ok(icon(sign));assert.ok(head.length<32&&text.length<140);assert.doesNotMatch(head+text,/undefined|NaN/);}
    assert.match(facts[0][1],new RegExp(`^${d.until}\u00a0s`));assert.match(facts[0][2],/you win the battle/);assert.match(facts[2][2],/lose the battle, but not the game/);
    assert.match(d.clock(d),new RegExp(`${d.until}\u00a0s$`));assert.doesNotMatch(goalOf(d),/time/);
    // The fleet that is sent to the worker threads carries none of the words.
    for(const v of Object.values(t))assert.notEqual(typeof v,'function');
  }
  for(const [key,t] of Object.entries(tasks))if(!['escort','hunt'].includes(key))assert.equal(t.facts,undefined,key);
});
test('it waits for its jump and says so, and is helped only with what it can use',()=>{
  let up=0,lost=0,safe=0,mended=0;
  for(const r of [...battles('escort',2),...battles('escort',9),...battles('hunt',2)])for(const u of r.units.filter(u=>u.guest)){
    const see=watch(r,u),from=u.from??0,t=Math.max(from+.5,1);assert.equal(u.arms.length,0);
    const links=u.in;assert.ok(!links.some(l=>l.kind==='cover'),'guns it does not have');mended+=links.some(l=>l.kind==='medic');
    if(from>1)assert.equal(see(from-.5).doing.text,'Closing in');
    if(u.die>t&&r.t>t){const d=see(t).doing;assert.equal(d.text,'Charging its jump');assert.ok(Math.abs(d.wait-(r.fleets[1].task.until-t))<1e-9&&d.part>0&&d.part<1);up++;}
    const end=see(r.t+.2).doing.text;if(u.die<=r.t){assert.match(end,/^(Destroyed|Knocked out|Broke up)$/);lost++;}else if(r.why==='time'){assert.equal(end,u.side?'Gets away':'Jumps to safety');safe++;}
  }
  assert.ok(up&&lost&&safe&&mended,[up,lost,safe,mended].join());
});
test('the camera waits for the first freighter as it comes, and has it in sight when the battle opens',async()=>{
  const {PerspectiveCamera}=await import('three'),{stepWorld,onHull}=await import('../src/world.js');let whole=0;
  // Over the shoulder of a ship in the front it is behind the camera, or beside it.
  const near=(eye,w)=>w.fleets[0].ships.some(m=>m.rank<4&&eye.position.distanceTo(m.pos)<m.length*2.6);
  for(const task of ['escort','hunt'])for(const r of battles(task,3,3))for(const aspect of [.46,.5625,1.6,2.16]){
    const w=stage(r),d=director(w),eye=new PerspectiveCamera(50,aspect,.16,9000),u=w.cargo;assert.ok(u.unit.guest&&u.arrive>2.2&&u.arrive<3);
    const seen=(t,most)=>{for(let k=0;k<=t;k+=.25)stepWorld(w,k);stepWorld(w,t);const mode=d.update(eye,t);eye.updateMatrixWorld();eye.updateProjectionMatrix();const p=u.pos.clone().project(eye);assert.ok(p.z<1&&Math.abs(p.x)<most&&Math.abs(p.y)<.9,`${task} ${aspect} at ${t}: ${p.toArray()}`);return mode;};
    assert.equal(seen(3.4,.7),'cargo');assert.equal(seen(5.6,.8),'cargo');if(task==='escort'){seen(openAt+.6,.96);
      // All of its hull, from the bow to the drives, whenever the whole field is in view.
      if(aspect<.6)for(let t=openAt;t<Math.min(w.finale,openAt+12);t+=.25){stepWorld(w,t);const mode=d.update(eye,t);if(mode!=='line'||t>u.die)continue;eye.updateMatrixWorld();eye.updateProjectionMatrix();for(const x of [-.5,.5])for(const z of [-.18,.18]){const p=onHull(u,x,0,z).project(eye);if(near(eye,w))continue;assert.ok(p.x<1,`${aspect} at ${t}: ${p.x}`);whole++;}}}
  }
  assert.ok(whole>200,String(whole));
  // Nothing of it in any other battle.
  for(const task of ['','hold','chase'])assert.equal(stage(battles(task||undefined,3,1)[0]).cargo,undefined);
});
