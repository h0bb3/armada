import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {Vector3} from 'three';
import {makeWorld,stepWorld} from '../src/world.js';
import {movePart} from '../src/fracture.js';
import {bends,carried,deform,refine} from '../src/bend.js';
import {dress} from '../tools/wrecks.mjs';
import {equip,scraps} from '../tools/cuts.mjs';

const worlds=['5-0011','5-0005'].map(makeWorld);
const flagship=w=>w.kills.find(u=>u.rank===4);
test('only the newest links bend a ship, and only the flagship that falls',()=>{
  assert.ok(bends('5-0011')&&!bends('4-0011')&&!bends('arcturus'));
  for(const w of worlds)for(const u of w.kills){
    assert.equal(!!u.breakup.bent,u.rank===4);
    assert.ok(u.breakup.parts.every(g=>!!g.tau===(u.rank===4)));
  }
  assert.ok(makeWorld('4-0011').kills.every(u=>!u.breakup.bent));
});
test('battles marked 6- bend the ships of the line too, twice as fast and never into a black hole',()=>{
  const kills=['6-0003','6-0004'].flatMap(seed=>makeWorld(seed).kills),line=kills.filter(u=>u.rank===3&&u.breakup.bent),p=new Vector3(),q=new Vector3();
  assert.ok(line.length>1&&kills.some(u=>u.rank===3&&!u.breakup.bent));
  for(const u of kills)assert.equal(!!u.breakup.bent,u.rank===4||u.rank===3&&!u.breach&&!u.breakup.core);
  for(const u of line){
    const b=u.breakup,first=Math.min(...b.parts.map(g=>g.start));
    assert.ok(b.bent.pace>1.6&&b.bent.pace<=2);
    assert.ok(first<.75&&b.parts.every(g=>g.start<1.5));
    // Until the first section lets go they all agree on where the steel is.
    for(const at of [new Vector3(.1,.03,.02),new Vector3(-.3,-.02,.05)]){
      deform(b,b.parts[0],at,first-.01,p);
      for(const g of b.parts)assert.ok(deform(b,g,at,first-.01,q).distanceTo(p)<1e-9);
    }
  }
});
test('battles marked 4- play as they did before the flagship could bend',()=>{
  const w=makeWorld('4-0001'),h=createHash('sha256');
  for(const t of [31,77,120,160]){
    stepWorld(w,t);
    for(const u of w.ships)h.update(u.pos.toArray().map(x=>x.toFixed(3)).join()+u.die.toFixed(3));
    for(const u of w.kills)for(const g of u.breakup.parts)if(t>u.die)h.update([...g.offset.toArray(),...g.q.toArray()].map(x=>x.toFixed(4)).join());
  }
  assert.equal(h.digest('hex').slice(0,16),'e5518cc060142f73');
});
test('sections let go outwards from the blast, lean before they drift and never jump',()=>{
  for(const w of worlds){
    const u=flagship(w),b=u.breakup,parts=[...b.parts].sort((a,c)=>a.center.distanceTo(b.source)-c.center.distanceTo(b.source));
    assert.ok(parts[0].start<parts.at(-1).start&&parts.every(g=>g.start>.4&&g.start<2.6));
    const from=new Vector3(),last=new Vector3();
    for(const g of parts){
      const hits=g.hits;g.hits=undefined;
      from.copy(movePart(g,g.start));
      // A tenth of a second after the old bolts broke, a piece had moved
      // more than a hundred metres. Lengths are ship lengths, 2 km each.
      assert.ok(movePart(g,g.start+.1).distanceTo(from)*u.length*10<4);
      assert.ok(movePart(g,g.start+6).distanceTo(from)*u.length*10>90);
      last.copy(from);
      for(let t=g.start;t<g.start+8;t+=.05){const p=movePart(g,t);assert.ok(p.distanceTo(last)*u.length*10<30);last.copy(p);}
      g.hits=hits;
    }
  }
});
test('the hull stays in one piece until a section lets go, and a seek gives the same shape',()=>{
  for(const w of worlds){
    dress(w);const u=flagship(w),b=u.breakup,a=new Vector3(),c=new Vector3(),bodies=[...new Set(b.host)],first=Math.min(...bodies.map(g=>g.start));
    let swell=0;
    for(let i=0;i<200;i++){
      const p=new Vector3(Math.sin(i*7.1)*.45,Math.sin(i*3.3)*.08,Math.sin(i*5.7)*.12),g=bodies[i%bodies.length],k=bodies[(i*5+1)%bodies.length];
      for(const body of [g,k])movePart(body,first*.95);
      carried(u,g,p,first*.95,a);carried(u,k,p,first*.95,c);
      assert.ok(a.distanceTo(c)<1e-9);swell=Math.max(swell,a.distanceTo(p));
      p.sub(new Vector3(p.x-g.center.x,0,0)).add(new Vector3(Math.sin(i)*g.half,0,0));
      const late=deform(b,g,p,9,new Vector3());deform(b,g,p,2,a);
      assert.ok(deform(b,g,p,9,a).equals(late)&&late.distanceTo(p)<.35&&Number.isFinite(late.x+late.y+late.z));
    }
    assert.ok(swell*u.length*10>20,'the skin has not moved');
  }
});
test('the finer hull covers the same surface, without gaps and with whole marks',()=>{
  const {model}=dress(makeWorld('5-0005')).find(m=>m.rank===4),fine=refine(model.geo,.042);
  const A=new Vector3(),B=new Vector3(),C=new Vector3();
  const area=geo=>{const p=geo.attributes.position;let sum=0,edge=0;
    for(let i=0;i<p.count;i+=3){A.fromBufferAttribute(p,i);B.fromBufferAttribute(p,i+1);C.fromBufferAttribute(p,i+2);
      edge=Math.max(edge,A.distanceTo(B),B.distanceTo(C),C.distanceTo(A));sum+=B.clone().sub(A).cross(C.clone().sub(A)).length()/2;}
    return {sum,edge};};
  const old=area(model.geo),now=area(fine);
  assert.ok(Math.abs(now.sum/old.sum-1)<1e-4&&now.edge<=.0421&&old.edge>.1);
  const marks=new Set(model.geo.attributes.zone.array);
  assert.ok(fine.attributes.zone.array.every(z=>marks.has(z)));
  const tear=fine.attributes.tear.array;
  for(let i=3;i<tear.length;i+=4)assert.ok(tear[i]>=0&&tear[i]<128);
});
test('the camera never flashes past a shot when large ships fall close together',()=>{
  // Two ships fall .26 s apart in 6-0006, and in 6-0014 an attack ends .13 s
  // before a cut.
  for(const seed of ['6-0006','6-0014']){
    const w=equip(seed);
    for(const aspect of [1.78,.46])assert.deepEqual(scraps(w,aspect),[],seed);
  }
});
