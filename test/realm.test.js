import test from 'node:test';
import assert from 'node:assert/strict';
import {cards} from '../src/fleet/cards.js';
import {legs,acts,actOf,last} from '../src/fleet/career.js';
import * as R from '../src/fleet/rules.js';
import * as W from '../src/fleet/way.js';
import * as M from '../src/fleet/realm.js';

// A fleet that has come to act i.
function player(i,extra=[]){
  const g=R.fresh();g.battle=g.best=i*legs+(i?0:1);g.maps=i;g.route=[0,2,4,5];g.scrap=500;
  for(const k of ['cruiser','destroyer','fighters','shield','rail',...extra])R.give(g,k,2);
  R.give(g,'cruiser',2,['armour']);R.give(g,'cruiser',2,['rail']);R.deal(g);R.auto(g);
  return g;
}
const saved=g=>{const text=JSON.stringify(g);assert.equal(JSON.stringify(R.mend(JSON.parse(text))),text,'what is saved is what comes back');};
// A system and everything on the way to it are the player's.
const hold=(m,...list)=>{for(const i of list){const c=m.cells[i];c.own=true;delete c.guard;c.used=c.taken=true;}};

test('every map hangs together, and there is never time for all of it',()=>{
  assert.equal(M.layouts.length,acts.length);
  acts.forEach((_,act)=>{for(let k=0;k<60;k++){
    const m=M.makeMap(act),plan=M.planOf(m),home=M.home(m),boss=M.boss(m);assert.equal(boss,M.lair(m),'the boss begins at home');const far=M.steps(m,[home]);
    assert.equal(m.cells.filter(c=>c.kind==='home').length,1);assert.equal(m.cells.filter(c=>c.kind==='boss').length,1);
    assert.ok(far.every(Number.isFinite),'everything can be reached');
    assert.ok(m.cells.every((c,i)=>M.near(m,i).every(j=>M.near(m,j).includes(i))),'both ways');
    assert.ok(new Set(m.cells.map(c=>c.r+' '+c.c)).size===m.cells.length&&new Set(m.cells.map(c=>c.name)).size===m.cells.length);
    assert.ok(m.cells.every(c=>c.kind==='boss'?c.n===act*legs+legs-1:c.n>=act*legs&&c.n<act*legs+legs-1));
    assert.equal(M.toGo(m),plan.rest+far[boss],'how far away it looks is how many rounds it takes');assert.equal(M.spared(m),plan.back);if(act<last)assert.ok(m.cells.length-2>plan.rest+far[boss],'and there is more than enough to take');
    assert.ok(M.near(m,home).every(i=>m.cells[i].kind!=='boss'),'home can be made safe');
    if(act<last){
      if(!act)assert.equal(m.cells.filter(c=>c.guard?.n===0).length,1,'one weak system to begin with');
      // No single system between the two ends, but for what lies next to them.
      for(const [i,c] of m.cells.entries())if(!['home','boss'].includes(c.kind)&&far[i]>1&&far[i]<far[boss]-1)
        assert.ok(Number.isFinite(M.steps(m,[home],j=>j!==i)[boss]),`map ${act}: everything goes through ${i}`);
    }
    assert.ok(m.cells.some(c=>c.kind==='yard'));
  }});
});
const spots=m=>[...M.mine(m)];
// What of a map shows on the screen.
const picture=m=>JSON.stringify([m.at,M.boss(m),M.goal(m),m.chief.rest,m.chief.hunted,m.raids.map(r=>[r.from,r.to]),m.cells.map(c=>[c.own,!!c.gone,!!c.guard])]);
test('the boss gathers, takes its systems back, and then burns them, one step a round and always as its arrow said',()=>{
  for(let act=0;act<4;act++)for(let k=0;k<25;k++){
    const g=player(act),m=M.realm(g),{rest,back}=M.planOf(m);m.calm=99;hold(m,...m.cells.keys().filter(i=>i!==M.lair(m)&&Math.random()<.6));
    const seen=[];let n=0;
    for(;;n++){
      assert.ok(n<=rest+back+4*m.cells.length,'nobody hides for ever');
      const told=M.goal(m),l=spots(m),way=M.route(m),to=l[Math.floor(Math.random()*l.length)],said=M.march(m,to),what=M.stage(m),had=M.mine(m),was=M.boss(m);
      if(what==='gather')assert.equal(told,null);else{assert.ok(M.near(m,was).includes(told),'one step');const by=M.steps(m,[was],i=>!m.cells[i].own&&i!==M.home(m));assert.ok(had.includes(way.at(-1)),'it goes for what is yours');const on=what==='retake'&&had.includes(m.chief.prey)&&by[m.chief.prey]<Infinity;if(on)assert.equal(way.at(-1),m.chief.prey,'it goes on to the one it set out for');else assert.equal(way.length,way.at(-1)===m.at?by[m.at]:Math.min(...had.filter(i=>i!==M.home(m)&&(what==='hunt'||i!==m.at)).map(i=>by[i])),'the closest of them');if(what==='retake'&&!on)assert.ok(told!==m.at||!had.some(i=>i!==M.home(m)&&i!==m.at&&by[i]<Infinity),'it leaves the fleet alone for now');}
      assert.equal(said.met,told!==null&&told===to,'it meets whoever is where the arrow points, and nobody else');
      if(told!==null&&(had.includes(told)||M.open(m).includes(told)))assert.ok(M.march(m,told).met,'whoever goes there meets it');
      const pays=g.scrap;M.wait(g,to);assert.equal(m.at,to);assert.equal(M.cornered(m),said.met,'what the panel says is what happens');
      assert.equal(g.scrap-pays,M.income(g),'every round pays');assert.equal(g.paid,M.income(g));
      if(said.met){assert.ok(M.pressed(m)&&M.boss(m)===to&&M.target(g).kind==='boss'&&M.toGo(m)===0&&M.goal(m)===null);assert.ok(!m.raids.length);break;}
      seen.push(what);assert.deepEqual([M.boss(m),M.goal(m),M.toGo(m)],[said.at,said.next,said.away],'also what comes after it');
      if(what==='gather')assert.deepEqual([M.boss(m),M.mine(m)],[M.lair(m),had]);
      else if(said.took===null){assert.equal(M.boss(m),told===M.home(m)?was:told);assert.deepEqual(M.mine(m),had);assert.equal(m.chief.did.what,told===M.home(m)?'idle':'moved');}
      else{
        assert.equal(said.took,told);assert.deepEqual(M.mine(m),had.filter(i=>i!==told));assert.equal(M.boss(m),told);assert.deepEqual([m.chief.did,m.chief.path.at(-1)],[{what:what==='hunt'?'burned':'took',i:told},was],'and leaves a trail');assert.ok(m.chief.path.length<=4);
        // Taken back it can be taken again. What the hunter burns is gone.
        const c=m.cells[told];if(what==='hunt')assert.ok(c.gone&&!c.guard&&m.news.some(x=>x.includes(`burned ${c.name}`)));else assert.ok(c.guard.plain&&!c.gone&&m.news.some(x=>x.includes(`took ${c.name} back`)));
      }
      assert.ok(m.cells[M.home(m)].own,'home never falls');saved(g);
    }
    assert.equal(seen.filter(x=>x==='gather').length,rest);assert.ok(m.cells.filter(c=>c.guard?.plain).length<=back);
    // A battle nobody won: it is worn and falls back, and there is a round to see where it goes next.
    const was=M.might(m);M.fought(g,false);assert.ok(M.might(m)<was&&!M.pressed(m)&&!m.cells[M.boss(m)].own);saved(g);
    m.aim={to:M.boss(m)};const had=g.scrap,pays=M.income(g),early=act===last?0:M.early(m);M.fought(g,true);assert.equal(g.scrap,had+pays+early,'paid only for being early');assert.equal(!!g.won,act===last);
  }
});
test('whoever has just taken a system stands there, sees the arrow, and can still go: it catches only who stays',()=>{
  let danced=0;
  for(let k=0;k<200;k++){
    const g=player(k%4),m=M.realm(g);m.calm=99;hold(m,...m.cells.keys().filter(i=>i!==M.lair(m)&&Math.random()<.4));m.at=M.mine(m).at(-1);m.chief.rest=0;m.chief.hunted=M.planOf(m).back;
    for(let n=0;n<30;n++){
      const l=M.open(m).filter(i=>i!==M.boss(m)),to=l[Math.floor(Math.random()*l.length)],from=m.at,told=M.goal(m);if(to===undefined||to===told)break;
      if(M.guardAt(m,to)){M.aim(g,to);M.fought(g,true);}else{M.land(g,to);delete m.stop;}
      assert.ok(!M.pressed(m),'nothing comes over whoever moved on');assert.equal(m.at,to,'the fleet is where it went');
      if(told===from&&from!==M.home(m)){assert.ok(m.cells[from].gone);assert.equal(M.boss(m),from,'and the boss where the arrow pointed');danced++;}
      // The refit, the new hand and a reload change nothing of it.
      const was=picture(m);R.regroup(g);R.deal(g);R.mend(g);assert.equal(picture(g.map),was,'the next round begins as this one ended');
    }
    // It does not go on for ever.
    for(let n=0;!M.cornered(m);n++){assert.ok(n<80);const l=M.mine(m).filter(i=>!M.march(m,i).met);M.wait(g,l[0]??m.at);}
  }
  assert.ok(danced>50);
});
test('no way of flying to and fro keeps the boss busy for ever',()=>{
  // Everything a fleet can do without taking anything, to the end. With six systems at
  // most: each one more doubles the ways there are.
  for(let k=0;k<60;k++){
    const g=player(k%4),m=M.realm(g);m.calm=99;hold(m,...m.cells.keys().toArray().filter(i=>i!==M.lair(m)&&i!==M.home(m)).sort(()=>Math.random()-.5).slice(0,2+k%5));m.at=M.mine(m).at(-1);m.chief.rest=0;m.chief.hunted=Math.floor(Math.random()*(M.planOf(m).back+1));
    const open=new Set(),done=new Set();let most=0;
    const go=(g,deep)=>{
      const m=g.map,key=JSON.stringify([m.at,m.chief.at,m.chief.prey,m.chief.was,m.chief.hunted,M.mine(m)]);assert.ok(!open.has(key),'round in a circle: '+key);if(done.has(key))return;
      open.add(key);most=Math.max(most,deep);
      for(const to of M.mine(m)){const h={...g,map:structuredClone(m)};M.wait(h,to);if(!M.pressed(h.map))go(h,deep+1);}
      open.delete(key);done.add(key);
    };
    go(g,0);assert.ok(most<4*m.cells.length,'it ends: '+most);
  }
});
test('nor does any way of winning systems and giving them up',()=>{
  const long=(k)=>{const g=player(k),m=M.realm(g);if(m.plan)m.plan.back=3;return [g,m];};
  for(let k=0;k<16;k++){
    const [g,m]=long(k%4);m.calm=99;hold(m,...m.cells.keys().filter(i=>i!==M.lair(m)&&Math.random()<.3));m.at=M.mine(m).at(-1);m.chief.rest=0;m.chief.hunted=k%5;
    const open=new Set(),done=new Set();let left=350,most=0;
    const go=(g,deep)=>{
      const m=g.map,key=JSON.stringify([m.at,m.chief.at,m.chief.prey,m.chief.was,m.chief.hunted,m.cells.map(c=>c.own?1:c.gone?2:0)]);assert.ok(!open.has(key),'round in a circle: '+key);if(done.has(key)||left--<0)return;
      open.add(key);most=Math.max(most,deep);const to=(f,...a)=>{const h=structuredClone(g);f(h,...a);if(h.map&&!M.pressed(h.map))go(h,deep+1);};
      const ways=[...M.mine(m).map(i=>()=>to(M.wait,i)),...M.open(m).filter(i=>i!==M.boss(m)).flatMap(i=>M.guardAt(m,i)?[()=>to(h=>{M.aim(h,i);M.fought(h,true);}),()=>to(h=>{M.aim(h,i);M.left(h);})]:[()=>to(h=>{M.land(h,i);delete h.map.stop;})])];
      ways.sort(()=>Math.random()-.5);for(const f of ways)f();open.delete(key);done.add(key);
    };
    go(g,0);assert.ok(most<150,'it ends: '+most);
  }
  // Codex, 29 December 2026: win one, flee from the next, and again.
  // Not every map has a guard beyond the systems around Home.
  let g,m;do{[g,m]=long(0);m.calm=99;hold(m,...M.near(m,M.home(m)));m.chief.rest=0;m.chief.hunted=1;m.at=M.near(m,M.home(m))[0];}while(!M.open(m).some(i=>i!==M.boss(m)&&M.guardAt(m,i)));
  M.aim(g,M.open(m).find(i=>i!==M.boss(m)&&M.guardAt(m,i)));const lost=M.ground(g);M.left(g);assert.ok(m.chief.hunted>=2&&!m.cells[lost].own&&!m.cells[lost].gone);
  // The move that was told is still the one it makes: what was to be taken back is not burned.
  for(let k=0;k<200;k++){
    const g=player(k%3),m=M.realm(g);m.calm=99;hold(m,...m.cells.keys().filter(i=>i!==M.lair(m)&&Math.random()<.4));m.at=M.mine(m).at(-1);m.chief.rest=0;m.chief.hunted=M.planOf(m).back-1;
    const to=M.open(m).find(i=>i!==M.boss(m)&&M.guardAt(m,i));if(to===undefined)continue;M.aim(g,to);M.left(g);assert.ok(!m.cells.some(c=>c.gone));if(m.at!==M.home(m))assert.ok(M.pressed(m)||M.stage(m)==='hunt');
    const h=player(k%3),n=M.realm(h);hold(n,...M.near(n,M.home(n)));n.at=n.chief.at=M.near(n,M.home(n))[0];n.chief.rest=0;n.chief.hunted=0;n.aim={to:n.at,last:true};M.left(h);assert.equal(n.chief.hunted,1,'also what it burns when it comes early');
  }
  m.chief.hunted=M.planOf(m).back;m.at=M.mine(m).find(i=>i!==M.home(m))??m.at;if(m.at!==M.home(m)&&!M.pressed(m)){M.aim(g,M.open(m).find(i=>i!==M.boss(m)&&M.guardAt(m,i)));const at=M.ground(g);M.left(g);assert.ok(m.cells[at].gone,'later it is burned');}
});
test('a turn the enemy had left in an old save is taken, once and without pay',()=>{
  for(const [rest,hunted] of [[2,0],[0,1],[0,9]]){
    const g=player(1),m=M.realm(g);hold(m,...m.cells.keys().filter(i=>M.near(m,M.home(m)).includes(i)));m.at=M.home(m);Object.assign(m.chief,{rest,hunted});m.due=true;
    const h=structuredClone(g),told=M.goal(m),had=g.scrap;R.mend(h);
    assert.equal(h.map.turn,m.turn+1);assert.equal(h.scrap,had);assert.ok(!('due' in h.map));if(rest)assert.equal(h.map.chief.rest,rest-1);else assert.equal(M.boss(h.map),told);saved(h);
  }
});
test('a fleet that gives way at Home sends the boss back to where it came from, and never further',()=>{
  let n=0;
  for(let k=0;k<300;k++){
    const g=player(k%4),m=M.realm(g);m.calm=99;hold(m,...m.cells.keys().filter(i=>i!==M.lair(m)&&Math.random()<.4));m.at=M.home(m);m.chief.rest=0;m.chief.hunted=9;
    for(let i=0;i<30&&!M.cornered(m);i++)M.wait(g,M.home(m));
    if(M.boss(m)!==M.home(m)||M.ground(g)===null)continue;
    const lost=M.ground(g),from=m.chief.from,would=M.refuge(g);M.left(g);n++;
    assert.ok(m.cells[lost].gone);assert.equal(M.boss(m),from);assert.ok(M.near(m,M.home(m)).includes(M.boss(m)),'one step');assert.deepEqual([m.at,M.toGo(m)],[would.to,would.away]);
    const past=[...m.chief.path,M.boss(m)];assert.ok(past.slice(1).every((b,i)=>M.near(m,past[i]).includes(b)),'its trail hangs together');saved(g);
  }
  assert.ok(n>5,'it happens: '+n);
  // A save from before it was told where it had come from.
  const g=player(1),m=M.realm(g);hold(m,M.near(m,M.home(m))[0]);m.at=m.chief.at=M.home(m);m.chief.rest=0;m.aim={to:m.at,last:true};R.mend(g);assert.ok(M.near(g.map,M.home(g.map)).includes(g.map.chief.from));M.left(g);assert.ok(M.near(g.map,M.home(g.map)).includes(M.boss(g.map)),'one step');
});
test('home left empty is nobody to meet',()=>{
  const g=player(1),m=M.realm(g),h=M.home(m);m.calm=99;m.chief.rest=0;m.chief.hunted=9;m.chief.at=M.near(m,h).find(i=>m.cells[i].kind!=='event');assert.equal(M.goal(m),h);const to=M.open(m).find(i=>i!==M.boss(m)),was=M.boss(m);
  assert.ok(M.march(m,to).idle);if(M.guardAt(m,to)){M.aim(g,to);M.fought(g,true);}else{M.land(g,to);delete m.stop;}
  assert.ok(m.cells[h].own&&!M.pressed(m));assert.equal(M.boss(m),was);
});
test('it is upon a fleet that stays in as many rounds as it is systems away, and nobody gets away for ever',()=>{
  const g=player(1),m=M.realm(g),h=M.home(m);m.calm=99;m.at=h;m.chief.rest=0;m.chief.hunted=9;const far=M.steps(m,[h])[M.boss(m)];
  assert.equal(M.toGo(m),far,'nothing in between');assert.equal(M.route(m).length,far);hold(m,...m.cells.keys().filter(i=>i!==M.lair(m)));const n=M.toGo(m);assert.equal(n,far,'and it burns its way through what you hold');
  for(let k=n;k>1;k--){assert.equal(M.toGo(m),k);assert.ok(!M.march(m).met);M.wait(g);}assert.equal(M.goal(m),h,'and then the arrow points at the fleet');M.wait(g);assert.ok(M.cornered(m));
  // Nobody gets away for ever, not even whoever only flies to and fro where nothing burns.
  for(let k=0;k<24;k++){
    const g=player(k%4),m=M.realm(g);m.calm=99;hold(m,...m.cells.keys().filter(i=>i!==M.lair(m)&&Math.random()<.6));m.chief.rest=0;m.chief.hunted=9;
    for(let n=0;!M.cornered(m);n++){assert.ok(n<80);const l=M.mine(m).map(i=>[i,M.march(m,i)]).filter(x=>!x[1].met).sort((a,b)=>(a[1].took!==null)-(b[1].took!==null)||(k%2?b[1].away-a[1].away:Math.random()-.5));M.wait(g,l[0]?.[0]??m.at);}
  }
});
test('a system that was taken back can be taken again, without new cards',()=>{
  const g=player(1),m=M.realm(g);m.calm=99;const d=M.steps(m,[M.lair(m)]);hold(m,...m.cells.keys().filter(i=>i!==M.lair(m)&&i!==M.home(m)).toArray().sort((a,b)=>d[a]-d[b]).slice(0,7));m.at=M.home(m);m.chief.rest=0;const full=M.might(m);
  M.wait(g);const a=M.boss(m);assert.ok(M.might(m)>full,'it is stronger for it');M.wait(g);assert.notEqual(M.boss(m),a);const by=M.near(m,a).find(i=>i!==M.boss(m)&&i!==M.lair(m));hold(m,by);m.at=by;
  assert.ok(M.open(m).includes(a));const n=g.battle;M.aim(g,a);assert.ok(M.target(g).plain);M.fought(g,true);assert.ok(m.cells[a].own);assert.equal(g.battle,n);saved(g);
});
test('a turn that was waited is told, and costs some of the reward for striking first',()=>{
  const g=player(1),m=M.realm(g),was=M.early(m);m.calm=99;M.wait(g);assert.equal(m.trail.at(-1).how,'waited');assert.ok(M.early(m)<was);assert.equal(m.turn,1);
});
test('an old map with a battle under way goes on with the same battle',()=>{
  for(let act=0;act<3;act++)for(const left of [0,1,2,4])for(const how of ['boss','last',0,1,2]){
    const g=player(act),m=M.realm(g),lair=M.lair(m);
    // The first battle has been won. Home alone in act one would keep the first target.
    // Holding the stops leaves at least three guards in reach on either side of the mirror.
    hold(m,...m.cells.keys().filter(i=>m.cells[i].guard?.n===0||M.isStop(m.cells[i])));m.at=M.mine(m).at(-1);
    const open=M.open(m).filter(i=>i!==lair&&m.cells[i].guard),to=how==='boss'||how==='last'?lair:open[how];
    assert.notEqual(to,undefined,`act ${act+1}, target ${how}`);
    const guard=structuredClone(to===lair?m.chief.guard:M.settle(g,to)),held=M.mine(m);m.cells[lair].guard=m.chief.guard;delete m.chief;delete m.turn;m.left=left;m.aim={to,...(how==='last'?{last:true}:{})};
    if(how!=='last'){const only=structuredClone(g);delete only.fight;R.mend(only);assert.equal(only.map.aim,null,'it was only chosen');assert.ok(M.toGo(only.map)>=Math.max(1,left));}
    g.fight={seed:1};R.mend(g);assert.equal(M.target(g).kind,guard.kind);assert.equal(M.target(g).n,guard.n);assert.equal(!!m.aim.last,how==='last');
    assert.deepEqual(M.mine(m),held,'nothing is lost for it');saved(g);
  }
});
test('an old game before its first battle still has it to fight',()=>{
  const g=R.fresh(),m=M.realm(g),to=m.aim.to;m.cells[M.lair(m)].guard=m.chief.guard;delete m.chief;delete m.turn;m.left=6;R.mend(g);assert.equal(m.aim.to,to);assert.equal(M.target(g).kind,'fight');assert.ok(M.toGo(m)>=6&&M.toGo(m)<=Math.max(6,M.steps(m,[M.home(m)])[M.boss(m)]+1));saved(g);
});
test('a raid and what is told of it: gone after the next order, for whoever is not there',()=>{
  let met=0;for(let k=0;k<60;k++){
    const g=player(2),m=M.realm(g);m.calm=99;hold(m,...m.cells.keys().filter(i=>i!==M.lair(m)&&Math.random()<.6));m.at=M.home(m);
    const w=M.mine(m).filter(i=>i!==m.at).flatMap(to=>M.near(m,to).filter(f=>m.cells[f].guard&&!m.cells[f].own).map(from=>({from,to})))[0];if(!w)continue;
    m.raids=[{...w,foe:{n:9,kind:'fight',of:1,level:1,hull:.8,plain:true,raid:true}}];m.chief.rest=1+k%3;const might=M.might(m,[],[w.to]),said=M.march(m);M.wait(g);
    assert.equal(M.might(m),might);assert.ok(!m.cells[w.to].own);assert.deepEqual([M.goal(m),M.toGo(m)],[said.next,said.away]);met++;
  }
  assert.ok(met>20);
});
test('a retreat goes to the nearest one, also when the way there is cut',()=>{
  const g=player(2),m=M.realm(g);m.chief.free=true;const d=M.steps(m,[M.home(m)]),far=m.cells.map((c,i)=>i).filter(i=>i!==M.lair(m)).sort((a,b)=>d[b]-d[a])[0],by=M.steps(m,[far]),two=m.cells.map((c,i)=>i).filter(i=>i!==M.lair(m)&&i!==M.home(m)&&by[i]===2)[0],three=m.cells.map((c,i)=>i).filter(i=>i!==M.lair(m)&&i!==M.home(m)&&by[i]===3)[0];
  hold(m,far,two,three);m.at=m.chief.at=far;m.chief.rest=0;m.aim={to:far,last:true};M.left(g);assert.equal(m.at,two);
});
test('a raid does not change what was told of the boss, and never comes together with a loss to it',()=>{
  let met=0;
  for(let k=0;k<200;k++){
    const g=player(1+k%2),m=M.realm(g);m.chief.rest=0;m.chief.hunted=k%6;hold(m,...m.cells.keys().filter(i=>i!==M.lair(m)&&Math.random()<.6));
    const ways=M.mine(m).filter(i=>i!==M.home(m)).flatMap(to=>M.near(m,to).filter(f=>m.cells[f].guard&&!m.cells[f].own).map(from=>({from,to})));if(!ways.length)continue;
    const to=M.home(m),r=ways[Math.floor(Math.random()*ways.length)];m.raids=[{...r,foe:{n:9,kind:'fight',of:1,level:1,place:24,hull:.8,plain:true,raid:true}}];
    const said=M.march(m,to);M.wait(g,to);assert.equal(M.cornered(m),said.met);assert.equal(M.boss(m),said.at);assert.ok(!m.cells[r.to].own);assert.notEqual(said.took,r.to);if(said.took!==null){met++;assert.ok(!m.cells[said.took].own);}saved(g);
  }
  assert.ok(met>20);
  // Also with the boss on its way, but only in a round in which it takes nothing.
  let late=0;
  for(let k=0;k<120;k++){
    const g=player(2),m=M.realm(g);hold(m,...m.cells.keys().filter(i=>i!==M.lair(m)&&Math.random()<.4));
    for(let n=0;!M.pressed(m)&&n<9;n++){
      const own=M.mine(m).length,raids=m.raids.length;
      if(raids&&!m.chief.rest){late++;assert.notEqual(M.stage(m),'hunt');assert.ok(M.goal(m)!==null&&!m.cells[M.goal(m)].own);assert.ok(m.raids.every(r=>r.to!==m.chief.prey&&r.from!==m.chief.at));}
      M.wait(g,M.home(m));assert.ok(own-M.mine(m).length<=1,'one loss a round');
    }
  }
  assert.ok(late>10,'raids on the way: '+late);
});
test('the boss is met where it is, and its lair is empty then',()=>{
  let g,m,h;do{g=player(1);m=M.realm(g);h=M.home(m);}while(M.near(m,h).some(i=>M.near(m,M.lair(m)).includes(i)));const lair=M.lair(m),[a]=M.near(m,h);m.calm=99;m.chief.rest=0;m.cells[a].kind='fight';m.cells[a].guard??={n:8,kind:'fight',of:1,pic:m.pic};hold(m,a);
  for(let n=0;M.boss(m)!==a;n++){assert.ok(n<20);M.wait(g,h);}
  assert.ok(M.open(m).includes(M.boss(m)));const at=M.boss(m),was=m.cells[at].guard;assert.notEqual(at,lair);
  assert.equal(M.guardOf(g,at).kind,'boss');hold(m,...M.near(m,lair));assert.ok(!M.open(m).includes(lair),'there is nothing to take in the lair');
  M.aim(g,at);assert.equal(R.enemy(g).boss,true);assert.equal(m.cells[at].guard,was,'whoever held the system is still there');saved(g);
  const n=g.battle;M.fought(g,true);assert.equal(g.battle,2*legs);assert.ok(n<g.battle);
});
test('whoever goes to the boss early is paid for it, and behind the last one there is nothing',()=>{
  const g=player(1),m=M.realm(g),pay=M.early(m)+M.income(g),had=g.scrap;assert.ok(M.early(m)>0);M.aim(g,M.boss(m));M.fought(g,true);assert.equal(g.scrap,had+pay);
  const e=player(last);M.aim(e,M.boss(M.realm(e)));M.fought(e,true);assert.equal(e.won,true);assert.equal(e.battle,last*legs);
  // The page can be opened again after it.
  R.end(e,last*legs+6,'x',0,true);saved(e);assert.ok(R.enemy(e).name);assert.equal(e.over.won,true);
});
test('every system that is held weakens the boss, and one that is lost makes it stronger',()=>{
  const g=player(1),m=M.realm(g),boss=M.boss(m);
  assert.equal(M.might(m),1);
  const full=M.guardOf(g,boss).level,i=M.open(m).find(i=>m.cells[i].kind!=='elite');
  const said=M.might(m,[i]);hold(m,i);assert.equal(M.might(m),said,'what the panel says is what happens');assert.ok(M.guardOf(g,boss).level<full);
  assert.equal(M.might(m,[],[i]),1);
  const e=m.cells.findIndex(c=>c.kind==='elite');assert.ok(1-M.might(m,[e],[i])>2.9*(1-M.might(m)),'an elite counts for three');
  hold(m,...m.cells.keys());assert.ok(Math.abs(M.might(m)-.6)<1e-9);
});
test('a raid strikes what its arrow points at, unless somebody is there or its home is taken',()=>{
  const setup=()=>{let g,m,a;do{g=player(1);m=M.realm(g);a=M.open(m).find(i=>m.cells[i].guard&&M.near(m,i).some(k=>m.cells[k].guard));}while(a===undefined);hold(m,a);const from=M.near(m,a).find(i=>m.cells[i].guard);m.calm=9;m.raids=[{from,to:a,foe:{n:8,kind:'fight',of:1,level:1,place:24,hull:.8,plain:true,raid:true}}];return {g,m,a,from};};
  { // Nobody there: it is lost, and can be taken back without new cards.
    const {g,m,a}=setup();M.wait(g);assert.ok(!M.pressed(m));assert.equal(m.cells[a].own,false);assert.ok(m.cells[a].guard.plain);assert.deepEqual(m.fell,[a]);assert.ok(M.open(m).includes(a));saved(g);
    const n=g.battle;M.aim(g,a);M.fought(g,true);assert.ok(m.cells[a].own);assert.equal(g.battle,n,'taken twice counts once');
  }
  { // Somebody there: a battle, and then it is safe.
    const {g,m,a,from}=setup();M.settle(g,from);const was=m.cells[from].guard.level;M.wait(g,a);assert.equal(m.turn,1,'to fly there takes the round');assert.ok(M.pressed(m)&&!M.cornered(m));assert.equal(R.enemy(g).name,'Raiders');saved(g);
    const out=M.fought(g,true);assert.ok(out.some(([ok,t])=>ok&&/safe/.test(t)));assert.ok(m.cells[a].own&&m.cells[from].guard.level<was);assert.ok(!M.pressed(m)&&m.turn===1,'the enemy does not go twice');assert.equal(m.raids.length,0);
  }
  { // Beaten there: the system is lost and the fleet is somewhere that is held.
    const {g,m,a}=setup();M.wait(g,a);M.fought(g,false);assert.ok(!m.cells[a].own&&m.cells[m.at].own);saved(g);
  }
  { // The system it comes from is taken first.
    const {g,m,a,from}=setup();M.aim(g,from);const out=M.fought(g,true);assert.ok(out.some(([,t])=>/No raid on/.test(t)));assert.ok(!M.pressed(m));assert.ok(m.cells[a].own);assert.equal(m.raids.length,0);
  }
});
test('home is never raided, and raids come only from next door',()=>{
  for(let k=0;k<60;k++){
    const g=player(2),m=M.realm(g);for(let n=0;n<4||!M.mine(m).some(i=>i!==M.home(m)&&M.near(m,i).some(k=>m.cells[k].guard&&!m.cells[k].own));n++)hold(m,M.open(m).filter(i=>m.cells[i].kind!=='boss')[0]);
    m.calm=0;m.chief.rest=5;M.wait(g);assert.equal(m.raids.length,1);
    for(const r of m.raids){assert.notEqual(r.to,M.home(m));assert.ok(m.cells[r.to].own&&!m.cells[r.from].own&&M.near(m,r.to).includes(r.from));}
    assert.equal(new Set(m.raids.map(r=>r.to)).size,m.raids.length);
  }
});
test('the flagship alone guards a system',()=>{
  const g=player(2),m=M.realm(g),a=m.cells.findIndex((c,i)=>c.guard&&c.kind!=='boss'&&M.near(m,i).some(k=>m.cells[k].guard));R.clearBoard(g);hold(m,a);const from=M.near(m,a).find(i=>m.cells[i].guard);m.calm=9;m.at=a;
  m.raids=[{from,to:a,foe:{n:15,kind:'fight',of:1,level:1,place:24,hull:.8,plain:true,raid:true}}];
  M.wait(g);assert.ok(M.pressed(m));assert.ok(m.cells[a].own);assert.ok(M.guarded(g,a));saved(g);
});
test('a place nobody guards is taken by flying there, and what is there happens once',()=>{
  for(const kind of ['yard','trade','event']){
    const g=player(1),m=M.realm(g),i=M.open(m)[0];Object.assign(m.cells[i],{kind});delete m.cells[i].guard;
    const n=g.battle;assert.ok(M.land(g,i));assert.equal(g.battle,n+1);assert.equal(m.at,i);
    const s=W.arrive(g);assert.equal(W.arrive(g),s,'what is there stays');saved(g);
    if(kind==='trade'){const x=s.stock.findIndex(x=>W.priced(x)<=g.scrap),had=g.scrap;assert.ok(W.buy(g,x));assert.ok(g.scrap<had);assert.equal(W.buy(g,x),null,'only once');const c=R.loose(g)[0];W.sell(g,c);assert.ok(!g.cards.includes(c));}
    delete m.stop;assert.equal(M.trades(m.cells[i]),kind==='trade');
    if(kind==='trade'){M.trade(g,i);assert.ok(m.stop.free,'that takes no round');delete m.stop;assert.ok(!M.trades(m.cells[i]));for(let k=0;k<M.restock;k++)M.wait(g);assert.ok(M.trades(m.cells[i]),'new goods after some rounds');}
    if(kind==='yard')assert.equal(M.holds(g,'yard'),1);
  }
});
test('what a trader is said to sell is what is there, at that price',()=>{
  let seen=0,again=0,kinds=new Set();
  const same=(g,said,why)=>{const s=W.arrive(g);assert.deepEqual(s.stock,said,why);assert.deepEqual(s.stock.map(W.priced),said.map(W.priced));assert.equal(said.length,5);said.forEach(x=>kinds.add(x.kind));};
  for(let k=0;k<90;k++){
    const g=player(k%3,[k%2?'fighters':'bombers','destroyer']);if(k%4===0)g.records.tree={v:2,cores:0,own:{x3:1},lit:{}};if(k%5===0){g.daily=`2026-12-${10+k%20}`;g.records.all=true;}
    const m=M.realm(g),i=M.open(m).find(i=>i!==M.boss(m));Object.assign(m.cells[i],{kind:'trade'});delete m.cells[i].guard;m.calm=99;m.chief.rest=9;
    const was=JSON.stringify(g),said=W.goods(g,i);assert.equal(JSON.stringify(g),was,'to look changes nothing');assert.deepEqual(W.goods(g,i),said,'and it stays');assert.deepEqual(W.goods(R.mend(JSON.parse(was)),i),said,'after a reload too');if(k%4===0&&!g.daily)assert.ok(said.every(x=>x.off===.1),'with the star he is cheaper on the map too');
    // On the way there a battle is counted, and what he has goes by that.
    M.land(g,i);same(g,said,'the first time');delete m.stop;seen++;
    // The next goods, of the same trader.
    const next=W.goods(g,i);assert.ok(next);M.trade(g,i);same(g,next,'the second time');delete m.stop;assert.equal(W.goods(g,i),null,'nothing new yet');
    for(let n=0;n<M.restock;n++)M.wait(g);const third=W.goods(g,i);assert.ok(third);M.trade(g,i);same(g,third,'the third time');again+=JSON.stringify(third)!==JSON.stringify(said);
    // Where the system is burned there is nobody to sell anything.
    delete m.stop;m.cells[i].gone=true;assert.equal(W.goods(g,i),null);
  }
  assert.equal(seen,90);assert.ok(again>80,'new goods');assert.ok(kinds.size>12,[...kinds].join());
  const g=player(1),m=M.realm(g),i=m.cells.findIndex(c=>c.kind==='fight');assert.equal(W.goods(g,i),null,'only traders sell');
});
test('whoever takes the boss goes on to the next sector, and what is held pays',()=>{
  const g=player(0),m=M.realm(g);hold(m,...m.cells.keys().filter(i=>i!==M.boss(m)));
  assert.equal(M.income(g),M.mine(m).reduce((n,i)=>n+M.pay(m.cells[i]),0));assert.equal(R.rate(g),M.income(g));
  g.away=1;assert.equal(R.salvage(g,1+3.6e6*20),R.rate(g)*R.limit);
  M.aim(g,M.boss(m));M.fought(g,true);assert.equal(g.battle,legs);assert.equal(g.maps,1);
  const next=M.realm(g);assert.equal(next.i,1);assert.equal(M.mine(next).length,1);assert.ok(M.undecided(g));saved(g);
});
test('a game from before the war had an end goes on in the act it had come to',()=>{
  for(const [old,battle,act] of [[0,3,0],[1,10,1],[2,16,2],[4,30,2],[6,45,2],[13,96,2]]){
    const g=player(0,['battleship','lance']);delete g.route;delete g.records.beat;g.battle=g.best=battle;g.maps=old;g.records.far=battle;g.map={i:old,plan:3,cells:[]};
    const had=g.cards.map(c=>c.id);R.mend(g);const m=M.realm(g);
    assert.equal(m.i,act,`battle ${battle}`);assert.equal(actOf(g.battle),act);assert.ok(g.route.every((p,i)=>acts[i].includes(p)));assert.equal(m.chief.rest,M.planOf(m).rest);
    assert.deepEqual(g.cards.map(c=>c.id),had);assert.equal(g.scrap,500);assert.ok(cards[R.enemy(g).front.find(Boolean)?.kind??'cruiser']);saved(g);
    assert.equal(g.records.open,old?1:undefined,`${JSON.stringify([old,g.records])} `+'what a boss had opened stays open');
  }
});
test('a game from the old second sector is in the second act, with what it had opened',()=>{
  for(const [n,act] of [[7,1],[10,1],[14,2],[23,2],[70,2]]){
    const g=R.fresh();delete g.route;delete g.records.beat;g.battle=g.best=n;g.spent=true;g.gifts={level:2,at:n-1,kind:'boss',won:n,picks:[['rail','ion']]};
    R.mend(g);saved(g);assert.equal(g.battle,act*legs,`from ${n}`);assert.equal(g.best,g.battle);assert.equal(g.records.open,1);assert.equal(g.records.beat.home,0);assert.ok(g.spent&&g.gifts,'the prize and the refit are still there');
    assert.ok(!('won' in g.records));
  }
});
test('who beat you is weaker the next time, the boss as well',()=>{
  let g,m,i;do{g=player(1);m=M.realm(g);i=M.open(m).find(i=>m.cells[i].guard);}while(i===undefined);const was=M.settle(g,i).level;
  M.aim(g,i);let out=M.fought(g,false);assert.ok(out.some(([ok,t])=>ok&&/weaker/.test(t))&&m.cells[i].guard.level<was);
  const boss=M.boss(m),full=M.might(m),level=M.guardOf(g,boss).level;M.aim(g,boss);out=M.fought(g,false);
  assert.ok(out.some(([ok,t])=>ok&&/weaker/.test(t))&&M.might(m)<full&&M.guardOf(g,M.boss(m)).level<level);saved(g);
});
test('a retreat costs the ground and one ship, also from a boss that has come',()=>{
  const g=R.fresh();g.battle=g.best=5;g.xp=300;for(const k of ['cruiser','bombers','medic'])R.give(g,k,2,['shield']);const m=M.realm(g),b=M.boss(m);
  const mine=m.cells.map((c,i)=>i).filter(i=>!['home','boss','elite'].includes(m.cells[i].kind)).slice(0,3);for(const i of mine){m.cells[i].own=true;delete m.cells[i].guard;}
  // Now and then all the systems around the middle one are yours as well.
  m.at=[mine[1],...mine].find(i=>M.near(m,i).some(k=>!m.cells[k].own));m.calm=99;m.chief.rest=0;m.chief.hunted=9;m.chief.at=M.near(m,m.at).find(i=>!m.cells[i].own);R.deal(g);assert.equal(M.toGo(m),1);assert.equal(M.goal(m),m.at,'the arrow says so');M.wait(g);assert.ok(M.cornered(m));
  for(let n=0;M.escape(g);n++){
    assert.ok(n<40,'it ends');const i=M.ground(g),told=M.refuge(g),ships=R.deck(g).length,mods=g.cards.filter(c=>!c.modules).length;assert.ok(m.cells[i].own&&m.cells[i].kind!=='home');
    R.regroup(g);const gone=R.rearguard(g,()=>.5),said=M.left(g);
    assert.equal(R.deck(g).length,ships-1);assert.equal(g.cards.filter(c=>!c.modules).length,mods,'its modules stay');assert.ok(gone.kind&&R.open(g));
    assert.ok(m.cells[i].gone&&!m.cells[i].own&&M.boss(m)===i,'the boss stands where it burned');assert.ok(said.some(([,x])=>/is burned/.test(x))&&said.some(([,x])=>/comes for you at|can not reach you yet/.test(x)));
    assert.deepEqual([m.at,M.toGo(m),M.goal(m)!==m.at],[told.to,told.away,told.safe],'as it was told');assert.ok(!m.aim&&M.toGo(m)>0&&m.cells[m.at].own,'there is always another turn');
    while(!M.cornered(m)){assert.ok(m.turn<60);M.wait(g);}
    if(R.deck(g).length<3)break;
  }
  const home=R.fresh();home.battle=5;const h=M.realm(home);h.chief.at=h.at;h.aim={to:h.at,last:true};assert.ok(!M.escape(home),'home is the last stand');
});
test('a map where the boss flew over yours goes on by the new rules',()=>{
  for(const rest of [0,2])for(const hunted of [0,2,5,9]){
    const g=player(1),m=M.realm(g),h=M.home(m);hold(m,...M.near(m,h));delete m.chief.free;Object.assign(m.chief,{rest,hunted,at:h});R.mend(g);
    assert.equal(M.boss(m),M.lair(m),'not over your home');assert.ok(!M.march(m).met,'there is a turn to see it');saved(g);
  }
});
test('a map from before the boss could move goes on with as many turns',()=>{
  for(const [left,last] of [[6],[3],[1],[0,true]]){
    const g=player(1),m=M.realm(g),lair=M.lair(m);hold(m,M.open(m)[0]);m.at=M.mine(m).at(-1);m.cells[lair].guard={...m.chief.guard,level:9};delete m.chief;delete m.turn;m.left=left;if(last)m.aim={to:lair,last:true};
    R.mend(g);assert.equal(m.left,undefined);assert.equal(m.cells[lair].guard,undefined);assert.equal(m.chief.guard.level,9);assert.equal(m.turn,Math.max(0,M.planOf(m).rest+M.planOf(m).back-1-left));
    if(last){assert.equal(M.boss(m),m.at);assert.equal(m.aim.to,m.at);assert.ok(M.cornered(m)&&M.target(g).kind==='boss');}
    else{
      // While it takes back it leaves the fleet alone, so what else you hold comes first, also when that lies beyond Home.
      const far=M.steps(m,[M.boss(m)]),from=M.steps(m,[m.at]),way=Math.max(...M.mine(m).map(i=>far[i]+from[i]));
      assert.ok(M.toGo(m)>=Math.max(2,left),'as many as it had');assert.ok(M.toGo(m)<=Math.max(2,left,m.chief.rest+way)+1,`${M.toGo(m)} turns, ${way} to fly`);
    }
    saved(g);
  }
  for(const bad of [null,'x',{},{at:99,rest:'x'},{at:-1,guard:{kind:'fight'}}]){const g=player(0),m=M.realm(g);m.chief=bad;R.mend(g);assert.ok(m.cells[M.boss(m)]&&M.guardOf(g,M.boss(m)).kind==='boss'&&Number.isFinite(M.toGo(m)));saved(g);}
});
test('the deck is more ready the stronger it is',async()=>{
  const {readiness,scale}=await import('../src/fleet/ready.js'),{course}=await import('../src/fleet/hindsight.js');
  const g=R.fresh();g.battle=g.best=5;M.realm(g);const ask=()=>readiness(R.samples(g),M.trials(g,scale)),weak=ask();
  for(const c of [g.flag,...R.deck(g)])c.level+=5;const strong=ask();assert.ok(weak>0&&strong>weak+.2,`${weak} ${strong}`);assert.equal(ask(),strong,'the same deck, the same number');
  const t=(kind,name,r)=>({kind,name,how:'won',r}),p=course({from:.4,trail:[t('fight','A',.5),t('yard','B',.51),t('fight','C',.7)]});
  assert.equal(p.to,70);assert.equal(p.turns[p.least].name,'B');assert.equal(course({trail:[]}),null);assert.equal(course({from:.4,trail:[t('fight','A',.5),t('fight','B',.6)]}).least,undefined,'nothing is blamed when all did the same');
  // A turn nobody counted is not blamed, and the one after it is not praised.
  const q=course({from:.4,trail:[t('fight','A',.5),t('fight','B'),t('yard','C',.6),t('fight','D',.8)]});assert.deepEqual(q.turns.map(x=>x.up),[10,null,null,20]);assert.equal(q.least,undefined);assert.equal(course({from:.42,trail:[t('fight','A',.41),t('fight','B',.4),t('fight','C',.39)]}).least,undefined,'the same every time');assert.equal(course({trail:[t('fight','A',.5),t('fight','B',.6)]}).turns[0].up,null);
});
test('what fell in the battle can be the one that is lost, and what is held after it sets the prices',()=>{
  const g=R.fresh();g.battle=5;for(const c of R.deck(g).slice(1))R.scrapped(g,c);const c=R.deck(g)[0];c.down=true;assert.equal(R.rearguard(g).id,c.id);assert.equal(R.crew(g).length,0);assert.equal(R.rearguard(g),null,'nobody is left to ask');
  const m=M.realm(g);assert.ok(R.samples(g).every(f=>[...f.front,...f.back].filter(Boolean).length),'the reserves fight as well');
  // At home the system next to the enemy is no shelter for the others.
  const far=m.cells.findIndex(c=>!['home','boss'].includes(c.kind));m.cells[far].own=true;m.at=M.home(m);m.aim={to:M.open(m).find(i=>i!==far&&i!==M.boss(m))};assert.equal(M.ground(g),far);
  // A save that was written by hand.
  for(const bad of [{},[null],[{kind:1}],'x',[{kind:'fight',name:'A',how:'won',r:'x'}]]){m.trail=bad;m.from='x';M.placed(m);assert.ok(Array.isArray(m.trail)&&m.from===undefined&&m.trail.every(x=>x.r===undefined));}
});
test('scrap that was spent on the way was not there for something else',()=>{
  const g=R.fresh();g.scrap=16;R.deal(g);g.scrap=30;R.spent(g);assert.equal(g.could.scrap,16);g.scrap=19;R.spent(g);g.scrap=40;R.spent(g);assert.equal(g.could.scrap,0,'also when more came in than went out');for(const bad of [true,'x',3,null])R.spent({scrap:1,could:bad});
  const m=M.realm(g);m.trail=[{kind:'fight',name:'A',how:'won'}];M.asks(m,1,'one');M.readied(m,1,.5);M.asks(m,1,'one');assert.equal(m.trail[0].r,.5,'the same deck keeps its number');M.asks(m,1,'two');assert.equal(m.trail[0].r,undefined);
});

test('safe is where the arrow does not point the round after either',()=>{
  for(let act=0;act<M.layouts.length;act++)for(let k=0;k<20;k++){
    const g=player(act),m=M.realm(g),lair=M.lair(m);hold(m,...m.cells.keys().filter(i=>i!==lair&&Math.random()<.5));Object.assign(m.chief,{rest:0,hunted:k%2*M.planOf(m).back});
    for(const i of M.mine(m)){const x=structuredClone(g),is=M.safe(m,i);M.wait(x,i);assert.equal(is,!M.cornered(x.map)&&M.goal(x.map)!==i,'what is said is kept');}
  }
});

test('every act has a place to go when the boss first comes for the fleet, on both sides of its mirror',()=>{
  for(let act=0;act<M.layouts.length;act++)for(let k=0;k<8;k++){
    let found=false;
    // Take what is there, in some order, all battles won.
    for(let n=0;n<400&&!found;n++){
      const m=M.makeMap(act);
      for(let turn=0;turn<20&&M.goal(m)!==m.at;turn++){const l=[...M.open(m).filter(i=>i!==M.boss(m)),m.at],to=l[Math.floor(Math.random()*l.length)],x=M.march(m,to);if(x.met)break;m.cells[to].own=true;m.at=to;Object.assign(m.chief,{at:x.at,rest:x.rest,hunted:x.hunted});if(x.took!==null)m.cells[x.took].own=false;}
      found=M.goal(m)===m.at&&M.mine(m).some(i=>act<last?M.safe(m,i):!M.march(m,i).met);
    }
    assert.ok(found,`act ${act+1}`);
  }
  // No two maps are the same, and the shapes of a war are not the ones of the last two.
  const seen=m=>[...m.cells.keys()].map(i=>m.cells[i].kind+':'+M.near(m,i).map(k=>m.cells[k].kind).sort().join()).sort().join(' ');
  for(let act=0;act<M.layouts.length;act++)assert.equal(new Set(Array.from({length:40},()=>seen(M.makeMap(act)))).size,40);
  const g=R.fresh(),flown=[];for(let war=0;war<6;war++){for(let act=0;act<4;act++){delete g.map;g.battle=act*legs;const k=M.realm(g).plan.shape;assert.ok(!flown.slice(-7).includes(k),`${k} again: ${flown}`);flown.push(k);}delete g.flown;}
});

test('a broken save, or a battle against the boss over a system of yours, does not stop the game',()=>{
  for(const spoil of [m=>{m.chief.rest=1e20;},m=>{m.chief.hunted=1e20;},m=>{delete m.chief;m.left=1e20;},m=>{m.chief.guard={kind:'boss'};},m=>{m.chief.guard.n=3;},m=>{m.chief.guard.pic=99;},m=>{delete m.chief.free;delete m.cells[M.lair(m)].c;m.chief.rest=0;},m=>{m.chief.guard.level='x';},m=>{m.turn=1e20;}]){
    const g=player(1),m=M.realm(g);spoil(m);R.mend(g);assert.ok(M.toGo(m)>=1&&M.toGo(m)<99);R.enemy(g);m.aim={to:M.boss(m)};assert.equal(M.target(g).n,13);
  }
  for(const how of ['won','lost','left']){
    const g=player(2),m=M.realm(g);hold(m,m.cells.keys().find(i=>M.near(m,M.home(m)).includes(i)));delete m.chief.free;m.chief.at=M.home(m);m.chief.rest=0;m.aim={to:M.home(m)};g.fight={seed:1};R.mend(g);
    assert.equal(M.target(g).kind,'boss');if(how==='left')M.left(g);else M.fought(g,how==='won');if(how!=='won')assert.ok(!m.cells[M.boss(m)].own||M.cornered(m));
    const h=player(2),x=M.realm(h);delete x.chief.free;x.chief.at=M.home(x);x.chief.rest=0;x.aim={to:M.home(x)};R.mend(h);assert.equal(x.aim,null,'only chosen: chosen again');
  }
});
test('there is always an order to give, whatever happened before, and it does something',()=>{
  // Whole wars at random: every place a player can get to, by every order there is.
  const give=(g,o,won=Math.random()<.6)=>{
    const m=g.map;
    if(o.what==='attack'){M.aim(g,o.to);if(Math.random()<.2&&M.escape(g))M.left(g);else M.fought(g,won);}
    else if(o.what==='land'){M.land(g,o.to);delete m.stop;}
    else if(o.what==='defend')M.fought(g,won);else if(o.what==='retreat')M.left(g);else M.wait(g,o.to);
  };
  let stranded=0,states=0;
  // Keep the hundred random wars, then start six per act with Home cut off.
  const wars=100;
  for(let k=0;k<wars+6*M.layouts.length;k++){
    const g=player(k%M.layouts.length),lazy=k%5,cutOff=k>=wars;if(k%3===0)g.danger=k%7;
    // Half the random wars start late in the hunt, with much of the map burned already.
    if(k%2||cutOff){
      const m=M.realm(g),around=cutOff?M.near(m,M.home(m)):[];
      for(const [i,c] of m.cells.entries())if(!['home','boss'].includes(c.kind)&&(around.includes(i)||Math.random()<.65)){c.gone=true;delete c.guard;}
      Object.assign(m.chief,{rest:0,hunted:9});
      if(cutOff)assert.ok(M.stranded(g),'only waiting is possible at Home');
    }
    for(let n=0;n<120&&!g.won;n++){
      const m=M.realm(g),l=M.orders(g),where=JSON.stringify([m.i,m.at,m.chief,m.aim,m.cells.map(c=>[c.kind,c.own,c.gone])]);states++;
      assert.ok(l.length,'no order: '+where);assert.ok(m.cells[m.at].own,'the fleet is somewhere of its own: '+where);
      assert.ok(M.pressed(m)||l.some(o=>o.what==='wait'&&o.to===m.at),'to wait is always one: '+where);
      const back=R.mend(JSON.parse(JSON.stringify(g)));assert.deepEqual(M.orders(back),l,'the same when it is opened again: '+where);
      for(const o of l){const h=structuredClone(g),was=JSON.stringify([h.map,h.scrap]);give(h,o);assert.notEqual(JSON.stringify([h.map,h.scrap]),was,o.what+' does something: '+where);}
      if(M.stranded(g)&&!M.pressed(m)){
        stranded++;assert.deepEqual(l,[{what:'wait',to:m.at}]);
        // It is not for ever: the boss comes, and is met.
        const h=structuredClone(g);let r=0;while(M.stranded(h)&&!M.pressed(h.map)){M.wait(h);assert.ok(++r<12,where);}
      }
      const calm=l.filter(o=>['wait','fly'].includes(o.what));give(g,lazy&&calm.length&&Math.random()<lazy/6?calm[Math.floor(Math.random()*calm.length)]:l[Math.floor(Math.random()*l.length)],Math.random()<.75);
    }
  }
  assert.ok(stranded>20,'it has been there: '+stranded+' of '+states);
});
test('Home with every system next to it burned is not the end (Tobias, 29 December 2026)',()=>{
  let g,m,home,by,yard;const past=(m,home)=>M.near(m,home).filter(i=>M.near(m,i).some(k=>k!==home&&!M.near(m,home).includes(k)&&k!==yard));
  do{g=player(0);m=M.realm(g);home=M.home(m);by=M.steps(m,[home]);yard=m.cells.findIndex((c,i)=>by[i]===2&&c.kind!=='boss');}while(!past(m,home).length||!Number.isFinite(M.steps(m,[past(m,home)[0]],i=>i!==yard&&!M.near(m,home).includes(i))[M.lair(m)]));
  for(const i of [yard,...M.near(m,home)]){Object.assign(m.cells[i],{own:false,gone:true});delete m.cells[i].guard;}
  m.at=home;m.aim=null;Object.assign(m.chief,{at:yard,rest:0,hunted:3});
  assert.ok(M.toGo(m)>1);assert.deepEqual(M.orders(g),[{what:'wait',to:home}]);assert.ok(M.stranded(g)&&!M.within(m,yard));
  const x=structuredClone(m),far=M.lair(m),door=past(m,home)[0];x.cells[door].gone=false;assert.ok(M.within(x,far));x.chief.at=door;assert.ok(!M.within(x,far)&&M.within(x,door),'and not past the boss');
  const h=R.mend(JSON.parse(JSON.stringify(g)));M.wait(h);assert.deepEqual(M.orders(h).map(o=>o.what),['attack','wait'],'the war that was saved goes on, and the boss can be struck first');
  M.wait(h);assert.ok(M.cornered(h.map));assert.deepEqual(M.orders(h).map(o=>o.what),['defend']);
});
test('while it takes back it does not turn round for a fleet in its way',()=>{
  // Two blind players, 30 December 2026: whoever took the system in front of it sent it
  // back the way it came, and on a ring it went to and fro for as long as one liked.
  let some=0;
  for(let k=0;k<400;k++){
    const g=player(k%4),m=M.realm(g),h=M.home(m),any=l=>l[Math.floor(Math.random()*l.length)],at=any(m.cells.keys().toArray().filter(i=>i!==h&&M.near(m,i).length>2)),was=any(M.near(m,at)),front=any(M.near(m,at).filter(i=>i!==was));
    if([was,front].includes(h))continue;
    // Yours: where the fleet stands, and one that is behind the boss.
    const far=any(M.near(m,was).filter(i=>i!==at&&i!==h&&!M.near(m,at).includes(i)));if(far===undefined)continue;
    for(const c of m.cells)c.own=false;for(const i of [h,front,far]){m.cells[i].own=true;delete m.cells[i].guard;}
    Object.assign(m.chief,{at,rest:0,hunted:0,was:undefined,prey:undefined});m.at=front;m.raids=[];m.aim=null;if(M.stage(m)!=='retake')continue;
    const leaves=M.route(m);if(leaves[0]!==was)continue;some++;
    assert.equal(leaves.at(-1),far,'it leaves the fleet alone while there is something else');
    m.chief.was=was;assert.equal(M.goal(m),front,'but not when it has just come from there');assert.equal(M.toGo(m),1);
    m.chief.prey=far;assert.equal(M.goal(m),front,'nor for what it set out for, when that lies behind it now');
    M.wait(g,front);assert.ok(M.pressed(m),'and what the arrow says is what it does');
  }
  assert.ok(some>20,some+' such places');
});
test('a map from before the campaign keeps the strengths it was drawn with',()=>{
  // Else a war in the middle got harder over night, and two in the same daily run met
  // different enemies when one had looked at a system and the other had not.
  for(let i=0;i<4;i++){
    const g=player(i),m=M.realm(g),n=m.cells.findIndex(c=>c.kind==='fight'&&c.guard);if(n<0)continue;const f=m.cells[n].guard,step=[2,9,16,23][i];Object.assign(f,{n:step,kind:'fight'});for(const o of [f,m.cells[n]]){delete o.ground;delete o.task;}delete f.level;
    const h=structuredClone(g);delete h.map.plan;const now=M.settle(g,n).level,then=M.settle(h,n).level;assert.ok(then<now,`${then} and ${now}`);
    const again=structuredClone(h);assert.equal(M.settle(again,n).level,then);
  }
  // As the game published before it had them, to the last figure.
  for(const [n,kind,of,pic,level] of [[12,'fight',3,0,.31],[25,'fight',0,1,1.07],[10,'elite',0,1,-.56],[23,'fight',1,2,1.4],[21,'fight',2,3,.6],[6,'fight',0,4,.52]])assert.equal(M.settle({map:{cells:[]},danger:0},0,{n,kind,of,pic}).level,level);
});
