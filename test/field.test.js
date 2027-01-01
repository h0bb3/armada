import test from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera,Scene,Vector3,Texture} from 'three';
import {fight,dice} from '../src/fleet/combat.js';
import {enemyFleet} from '../src/fleet/cards.js';
import {stage} from '../src/fleet/stage.js';
import {random,stepWorld,vec} from '../src/world.js';
import {director} from '../src/cinema.js';
import {viewBounds} from '../src/instances.js';
import {field,where} from '../src/fleet/field.js';
import {quarry,stones,shapes} from '../src/fleet/rocks.js';

// The stones of a belt and of the narrows. Tobias, 1 January 2027: «asteroids looks
// unnatturally lined up of the same size, not rotating etc.»
const s=(kind,modules=[],level=3)=>({kind,level,modules:modules.map(kind=>({kind,level}))});
const mine={name:'You',light:'#fff',family:0,flag:s('flagship',['armour'],6),front:[s('cruiser'),s('battleship'),s('battleship'),s('cruiser')],back:[s('destroyer'),s('medic'),s('destroyer')],wings:[s('fighters'),null]};
const play=(key,k)=>{const w=stage(fight(mine,enemyFleet(9,3,{n:9,kind:'fight',of:k%4,pic:1,ground:key}),{rng:dice(k),log:true}),'5-field'+k),dir=director(w);return {w,dir,all:field(key,w,random(w.seed+'/ground'),k%2,dir)};};
const battles=['belt','narrow'].flatMap(key=>[0,1,2,3].map(k=>({key,k,...play(key,k)})));
const spread=l=>{const m=l.reduce((a,b)=>a+b,0)/l.length;return Math.sqrt(l.reduce((a,b)=>a+(b-m)**2,0)/l.length)/Math.abs(m);};

test('stones are of every size and shape, in clusters, and none of them stands still',()=>{
  for(const {key,k,w,all:{stones:l}} of battles){
    const where_=`${key} ${k}`,sizes=l.map(s=>s.r).sort((a,b)=>b-a),large=l.filter(s=>s.r>12);
    assert.ok(l.length>200&&l.length<1100,`${where_}: ${l.length}`);assert.ok(sizes[0]>30&&sizes.at(-1)<1,where_);
    assert.ok(large.length>=4&&large.length<l.length*.16,`${where_}: few are large, ${large.length} of ${l.length}`);assert.ok(spread(large.map(s=>s.r))>.3,`${where_}: the large ones are not alike`);
    assert.equal(new Set(l.map(s=>s.shape)).size,shapes);assert.ok(new Set(large.map(s=>s.shape)).size>=3,where_);
    assert.ok(l.filter(s=>s.cluster).length>l.length*.35,where_);
    for(const x of l){assert.ok(Math.abs(x.spin)>.03&&Math.abs(x.spin)<.8,`${where_}: turns ${x.spin}`);for(const v of [x.reach,x.k,x.grain,x.seed,x.veil,...x.tint,...x.at.toArray()])assert.ok(Number.isFinite(v));}
    assert.ok(l.filter(x=>where(x,0).distanceTo(where(x,w.end))>4).length>l.length*.8,`${where_}: they drift`);
    // Not in a row: on each side of the narrows neither the distance from the middle nor the step to the next is the same.
    if(key==='narrow')for(const side of [-1,1]){const wall=large.filter(x=>x.r>18&&where(x,0).z*side>0&&where(x,0).y>-200).map(x=>where(x,0)).sort((a,b)=>a.x-b.x);
      assert.ok(wall.length>=3,`${where_}: a wall of ${wall.length}`);assert.ok(spread(wall.map(p=>p.z))>.12,`${where_}: ${wall.map(p=>Math.round(p.z))}`);const ys=wall.map(p=>p.y);assert.ok(Math.max(...ys)-Math.min(...ys)>18,where_);}
  }
});
test('no stone goes through a ship or hides one, and the camera is never inside one',()=>{
  const eye=new PerspectiveCamera(49,.47,.16,9000),p=vec(),on=vec();
  for(const {key,k,w,dir,all:{stones:l}} of battles){
    const solid=l.filter(s=>s.r>1.6);
    for(let t=.25;t<w.end-1;t+=.75){
      stepWorld(w,t);const ships=w.ships.filter(u=>t>u.arrive&&t<Math.min(u.die,u.depart));
      for(const x of l){where(x,t,p);for(const u of ships)for(const end of [-.5,-.25,0,.25,.5]){on.set(u.length*end,0,0).applyQuaternion(u.rot).add(u.pos);assert.ok(on.distanceTo(p)>x.reach,`${key} ${k}: a stone of ${x.r.toFixed(1)} is in a ship at ${t}`);}}
      for(const aspect of [.47,1.78]){eye.aspect=aspect;const home=dir.update(eye,t)==='line';for(const x of solid){assert.ok(where(x,t,p).distanceTo(eye.position)>x.reach*.95,`${key} ${k}: the camera is in a stone at ${t}`);
        // In the view of the whole battle every ship is seen past the stones.
        if(home)for(const u of ships){const line=on.subVectors(u.pos,eye.position),far=line.length(),to=where(x,t,p).sub(eye.position),along=to.dot(line)/far;if(along>0&&along<far)assert.ok(Math.sqrt(Math.max(0,to.lengthSq()-along*along))>x.reach,`${key} ${k}: a stone of ${x.r.toFixed(1)} hides a ${u.cls??u.rank} at ${t}`);}}}
    }
  }
});
test('the large stones keep clear of each other, and the same battle has the same field',()=>{
  for(const {key,k,w,all} of battles){
    const l=all.stones.filter(s=>s.r>9);
    for(const t of [0,w.end/2,w.end])for(let i=0;i<l.length;i++)for(let j=0;j<i;j++)assert.ok(where(l[i],t).distanceTo(where(l[j],t))>(l[i].reach+l[j].reach)*.8,`${key} ${k}`);
  }
  for(const {key,k,all} of battles){const big=all.stones.filter(s=>s.r>=1.6);for(const g of all.stones)if(g.r<1.6)assert.ok(big.every(s=>where(s,0).distanceTo(where(g,0))>s.reach*.99),`${key} ${k}: grit in a stone`);}
  const a=play('narrow',2).all.stones,b=battles.find(b=>b.key==='narrow'&&b.k===2).all.stones;
  assert.equal(a.length,b.length);a.forEach((s,i)=>assert.ok(where(s,9).distanceTo(where(b[i],9))<1e-9));
});
test('a stone far away is drawn with fewer faces, and one outside the picture not at all',()=>{
  const {w,all}=battles[0],scene=new Scene(),q=quarry(scene,w,all,new Texture(),true),eye=new PerspectiveCamera(49,.47,.16,9000),bounds=viewBounds(),faces=()=>scene.children.reduce((n,m)=>n+m.count*m.geometry.index.count/3,0),drawn=()=>q.drawn.reduce((a,b)=>a+b,0);
  const see=(from,to)=>{eye.position.copy(from);eye.lookAt(to);eye.updateMatrixWorld();bounds.update(eye,1300);q.draw(10,[{power:3,p:vec(1,2,3)}],eye,1300,bounds);return [drawn(),faces()];};
  const [home,cost]=see(vec(-595,610,0),vec(-180,-30,0));assert.ok(home>60&&home<=all.stones.length);assert.ok(cost<100000,`${cost} triangles`);
  const big=all.stones.find(s=>s.r>8&&s.r<16),at=where(big,10),one=new Scene(),alone=quarry(one,w,{stones:[big]},new Texture(),true),cuts=[3,45,110,400].map(k=>{eye.position.copy(at).add(vec(0,big.r*k,.1));eye.lookAt(at);eye.updateMatrixWorld();bounds.update(eye,1300);alone.draw(10,[],eye,1300,bounds);return alone.drawn.indexOf(1);});
  assert.deepEqual(cuts,[0,1,2,3]);alone.dispose();
  assert.equal(see(vec(0,9000,0),vec(0,20000,1))[0],0);assert.ok(scene.children.every(m=>!m.visible));
  for(const s of stones()){assert.ok(s.reach>.9&&s.reach<1.6);for(const [i,g] of s.levels.entries()){assert.ok(!i||g.index.length<s.levels[i-1].index.length);assert.ok(g.normal.every(Number.isFinite)&&g.position.every(Number.isFinite));
    // The light comes from outside: every face looks away from the middle.
    let out=0;for(let j=0;j<g.position.length;j+=3)out+=new Vector3().fromArray(g.position,j).dot(new Vector3().fromArray(g.normal,j))>0;assert.ok(out>g.position.length/3*.97);}}
  q.dispose();assert.equal(scene.children.length,0);
});
