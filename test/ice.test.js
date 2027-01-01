import test from 'node:test';
import assert from 'node:assert/strict';
import {Color,Matrix4,PerspectiveCamera,Quaternion,Scene,Texture,Triangle,Vector3} from 'three';
import {fight,dice} from '../src/fleet/combat.js';
import {enemyFleet} from '../src/fleet/cards.js';
import {stage} from '../src/fleet/stage.js';
import {random,stepWorld,vec} from '../src/world.js';
import {director} from '../src/cinema.js';
import {cannon,design} from '../src/hulls.js';
import {bindGuns} from '../src/turretDamage.js';
import {prepareFire} from '../src/fireControl.js';
import {viewBounds} from '../src/instances.js';
import {field,where} from '../src/fleet/field.js';
import {quarry,stones as shapes} from '../src/fleet/rocks.js';
import {battleEvents} from '../src/eclipse.js';
import {astray,blocks,breaks,floe,floes,freeze,glitter,kinds} from '../src/fleet/ice.js';

// The ice among the stones. Tobias, 1 January 2027: «ice blocks could be pretty cool to mix
// in with the asteroids».
const s=(kind,modules=[],level=3)=>({kind,level,modules:modules.map(kind=>({kind,level}))});
const mine={name:'You',light:'#fff',family:0,flag:s('flagship',['armour'],6),front:[s('cruiser'),s('battleship'),s('battleship'),s('cruiser')],back:[s('destroyer'),s('medic'),s('destroyer')],wings:[s('fighters'),null]};
const play=(key,k)=>{
  const record=fight(mine,enemyFleet(9,3,{n:9,kind:'fight',of:k%4,pic:1,ground:key}),{rng:dice(k),log:true}),w=stage(record,'5-field'+k);
  for(const f of w.fleets){f.color=new Color(f.light);const guns=cannon(f);for(const u of f.ships){const m=u.model=design(w,f,u.rank,false,false,'small',u.medic,u.load);m.pivots=m.mounts.map(a=>vec(...a));m.barrel=guns.barrel;u.orders=[];u.strikes=[];bindGuns(u,guns);}for(const u of f.wings)u.orders=[],u.strikes=[];}
  prepareFire(w,0);const before=new Map(w.events.map(e=>[e,{end:e.end,hit:e.hit}])),heard=battleEvents(w).map(c=>[c.kind,c.t]),all=field(key,w,random(w.seed+'/ground'),k%2,director(w)),reach=all.stones.map(s=>s.reach);freeze(all,w);
  return {key,k,w,all,reach,before,heard,blows:breaks(all,w,all.lanes,k%2)};
};
const battles=[['belt',0],['belt',1],['belt',2],['belt',13],['narrow',0],['narrow',2]].map(a=>play(...a)),name=b=>`${b.key} ${b.k}`;

test('every body of ice is closed, with its faces outwards, near and far',()=>{
  for(const [kind,b] of blocks().entries())for(const [level,g] of b.levels.entries()){
    const whole=vec(),p=[vec(),vec(),vec()],n=vec(),u=vec(),v=vec();let area=0;
    assert.ok([...g.position,...g.normal,...g.rim].every(Number.isFinite));assert.equal(g.position.length%9,0);
    for(let i=0;i<g.position.length;i+=9){p.forEach((q,j)=>q.fromArray(g.position,i+j*3));n.fromArray(g.normal,i);u.subVectors(p[1],p[0]);v.subVectors(p[2],p[0]).crossVectors(u,v);area+=v.length();whole.add(v);assert.ok(v.length()<1e-6||v.dot(n)>0,`${kind}/${level}: a face looks inwards`);}
    assert.ok(whole.length()<area*.002,`${kind}/${level}: a hole of ${whole.length()} in ${area}`);assert.ok(g.reach>.8&&g.reach<1.6,`${kind}: reaches ${g.reach}`);
  }
  assert.ok(blocks().every(b=>b.levels[1].position.length<b.levels[0].position.length*.45));
});
test('ice and stone lie among each other, and no block reaches farther than the stone it stands for',()=>{
  const seen=new Set();
  for(const b of battles){
    const l=b.all.stones,ice=l.filter(s=>s.ice);assert.ok(ice.length>l.length*.08&&ice.length<l.length*.75,`${name(b)}: ${ice.length} of ${l.length}`);
    assert.ok(ice.some(s=>s.r>12),name(b));assert.ok(l.some(s=>!s.ice&&s.r>9),name(b));assert.ok(ice.some(s=>s.r<1.6)&&new Set(ice.map(s=>s.ice)).size>=3,name(b));
    // In a cluster of ice there is some stone, and the other way round somewhere.
    assert.ok(l.some(s=>s.ice&&l.some(o=>!o.ice&&o.cluster&&o.cluster===s.cluster)),name(b));
    l.forEach((s,i)=>{assert.equal(s.reach,b.reach[i]);if(!s.ice)return;seen.add(s.ice-1);assert.ok(blocks()[s.ice-1].reach*Math.max(s.size.x,s.size.y,s.size.z)<=s.reach*1.0001);for(const v of [s.dense,s.milk,...s.size.toArray()])assert.ok(Number.isFinite(v)&&v>=0);});
  }
  assert.equal(seen.size,kinds);assert.ok(battles.some(b=>b.all.stones.some(s=>s.ice===floe+1&&s.r>15)),'a large floe');
});
// How far a point is from the plating of a stone or a block, as it lies then.
const from=(s,t,point)=>{
  const g=s.ice?blocks()[s.ice-1].levels[0]:shapes()[s.shape].levels[1],m=new Matrix4().compose(where(s,t),new Quaternion().setFromAxisAngle(s.axis,s.k+t*s.spin),s.size),l=[];for(let i=0;i<g.position.length;i+=3)l.push(new Vector3().fromArray(g.position,i).applyMatrix4(m));
  const index=g.index??l.map((_,i)=>i),f=new Triangle(),p=vec();let least=Infinity;for(let i=0;i<index.length;i+=3){f.set(l[index[i]],l[index[i+1]],l[index[i+2]]);least=Math.min(least,f.closestPointToPoint(point,p).distanceTo(point));}return least;
};
test('a shell that the rules let a rock stop bursts on the face of one, and nothing else of the battle changes',()=>{
  let on=0,ice=0;
  for(const b of battles){
    const {w,all,before}=b,solid=all.stones.filter(s=>s.r>=1.6);
    for(const e of w.events){
      const was=before.get(e);if(!e.interceptPos){assert.equal(e.end,was.end);assert.equal(e.hit,was.hit);assert.equal(e.paced,undefined);continue;}
      on++;assert.ok(e.source.rock&&e.miss,name(b));assert.ok(e.end>e.t&&e.end<was.end,`${name(b)}: it gets there sooner than to the ship`);assert.equal(e.hit.mount,was.hit.mount,`${name(b)}: another gun at ${e.t}`);
      // On something that is still there.
      const at=solid.filter(s=>!(s.broke<e.end)&&where(s,e.end).distanceTo(e.hit.end)<=s.reach*1.001&&from(s,e.end,e.hit.end)<s.r*.01);assert.ok(at.length,`${name(b)}: nothing where the shell bursts at ${e.end}`);if(at.some(s=>s.ice))ice++;
    }
    if(b.key==='narrow')assert.ok(!w.events.some(e=>e.interceptPos),'only a belt stops shells');
    // Every gun is heard when it was.
    const now=battleEvents(w);assert.equal(now.length,b.heard.length);now.forEach((c,i)=>{assert.equal(c.kind,b.heard[i][0]);assert.ok(Math.abs(c.t-b.heard[i][1])<1e-9,`${name(b)}: ${c.kind} at ${c.t}, was ${b.heard[i][1]}`);});
  }
  assert.ok(on>30,`${on} on a rock`);assert.ok(ice>3,`${ice} on ice`);
});
test('ice breaks beside a blast or a hit, and no piece of it goes through a ship',()=>{
  const p=vec();let broken=0;
  for(const b of battles){
    const {w,all,blows}=b;blows.forEach((e,i)=>{assert.ok(!i||e.t>=blows[i-1].t);assert.ok(e.s.ice&&e.t>0&&e.t<w.end+2);assert.equal(!!e.all,e.s.broke===e.t);assert.ok(!(e.s.broke<e.t),`${name(b)}: hit at ${e.t}, broken at ${e.s.broke}`);});
    for(const s of all.stones)assert.equal(s.broke!==undefined,!!s.pieces,name(b));
    for(const {s,t:from} of blows.filter(e=>e.all)){
      broken++;const large=s.pieces.filter(c=>!c.gone);assert.ok(large.length>=6);assert.ok(large.reduce((v,c)=>v+c.size**3,0)<1,'no more of it than there was');
      for(let t=from;t<w.end;t+=.5){stepWorld(w,t);for(const c of s.pieces){if(c.gone<t-from)continue;astray(s,c,t-from,where(s,t,p));for(const u of w.ships)if(t>u.arrive&&t<Math.min(u.die,u.depart))assert.ok(p.distanceTo(u.pos)>u.length*.2+s.r*c.size,`${name(b)}: a piece in a ship at ${t}`);}}
    }
  }
  assert.ok(broken>=8,`${broken} broken`);
  const b=battles[0],again=play(b.key,b.k);assert.deepEqual(again.blows.map(e=>[e.t,e.s.seed,!!e.all]),b.blows.map(e=>[e.t,e.s.seed,!!e.all]));
});
test('the ice is drawn from the back, its pieces only once it has broken, and the same when the time goes back',()=>{
  const b=battles.find(b=>b.blows.some(e=>e.all)),{w,all}=b,{t,s:block}=b.blows.find(e=>e.all),scene=new Scene(),stones=quarry(scene,w,all,new Texture(),true),ice=floes(scene,all,stones.uniforms,true),eye=new PerspectiveCamera(49,.47,.16,9000),bounds=viewBounds();
  const see=at=>{ice.draw(at,eye,1300,bounds);return ice.drawn.reduce((a,b)=>a+b);};
  // Both shaders are in the first picture, also when it shows no ice, and never again for that.
  eye.position.set(0,9000,0);eye.lookAt(0,20000,1);eye.updateMatrixWorld();bounds.update(eye,1300);assert.equal(see(0),2);assert.equal(new Set(ice.list.filter(o=>o.visible).map(o=>o.material)).size,2);assert.equal(see(0),0);
  eye.position.copy(where(block,t)).add(vec(-60,70,20));eye.lookAt(where(block,t));eye.updateMatrixWorld();bounds.update(eye,1300);
  const before=see(t-.01),after=see(t+.3);assert.ok(after>=before+5,`${before}, then ${after}`);assert.equal(see(t-.01),before);
  eye.position.set(-595,610,0);eye.lookAt(-180,-30,0);eye.updateMatrixWorld();bounds.update(eye,1300);assert.ok(see(t)>20);
  let compared=0;for(const m of ice.list){const e=m.instanceMatrix.array,far=i=>bounds.depth(new Vector3(e[i*16+12],e[i*16+13],e[i*16+14]));for(let i=1;i<m.count;i++){assert.ok(far(i)<=far(i-1)+1e-3);compared++;}}assert.ok(compared>12);
  // Stones and ice are each drawn once.
  const stone=all.stones.filter(s=>!s.ice).length;stones.draw(t,[],eye,1300,bounds);assert.ok(stones.drawn.reduce((a,b)=>a+b)<=stone);
  const shown=[];glitter(b.blows,all,true)(t+.2,{dot:(p,r,c,power)=>shown.push(p.x,r,power),line:(p,q,wide,c,power)=>shown.push(p.x,q.y,wide,power)});assert.ok(shown.length>60&&shown.every(Number.isFinite));
  ice.dispose();stones.dispose();assert.equal(scene.children.length,0);
});
