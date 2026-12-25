import test from 'node:test';
import assert from 'node:assert/strict';
import * as R from '../src/fleet/rules.js';
import * as W from '../src/fleet/way.js';
import * as A from '../src/fleet/strat/front.js';
import * as B from '../src/fleet/strat/chase.js';
import * as C from '../src/fleet/strat/hold.js';
import {carried} from '../src/fleet/strat/common.js';
import {owned} from '../src/fleet/workshop.js';

const cross=(a,b,c,d)=>{const s=(p,q,r)=>Math.sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]));return s(a,b,c)!==s(a,b,d)&&s(c,d,a)!==s(c,d,b);};
const everyCard=g=>{const ids=[...g.flag.modules,...R.all(g).flatMap(s=>[s.id,...s.modules]),...(g.posts??[]).flatMap((p,i)=>p&&i!==g.post?[...p.flag,...[...p.front,...p.back,...p.wings].filter(Boolean).flatMap(s=>[s.id,...s.modules])]:[]),...R.hand(g).map(c=>c.id)];
  assert.equal(new Set(ids).size,ids.length,'no card is in two places');assert.equal(ids.length,g.cards.length,'and none is lost');};

test('the front: no lanes cross, a raid takes what nobody defends, and one that gathers can be stopped',()=>{
  const at=[[50,90],[21,76],[79,76],[50,63],[17,49],[83,49],[50,37],[21,24],[79,24],[50,10]];
  for(const a of A.lanes)for(const b of A.lanes)if(!a.some(x=>b.includes(x)))assert.ok(!cross(at[a[0]],at[a[1]],at[b[0]],at[b[1]]));
  for(let k=0;k<8;k++){
    const g=A.begin(),t=g.strat,r=t.raids[0];
    assert.equal(r.in,2);
    if(k%2){A.choose(g,A.choices(g,r.from));t.foe&&A.fought(g,true);assert.ok(t.sys[r.to].own&&t.sys[r.from].own&&!t.raids.includes(r),'stopped before it left');continue;}
    const calm=[0,1,2].find(i=>i!==r.to);
    A.rest(g,calm);assert.equal(A.falling(t).length>0,true);
    const c=A.choices(g,calm);assert.ok(c.loss.some(x=>x.includes(t.sys[r.to].name)),'what is lost is said before');
    A.rest(g,calm);assert.ok(!t.sys[r.to].own);everyCard(g);
  }
});
test('the pursuit: what is said about the lead is what happens',()=>{
  for(let k=0;k<30;k++){
    const g=B.begin(),t=g.strat;let n=0;
    while(!t.over&&!t.caught&&n++<40){
      const to=[...B.ahead(t).map(x=>x.to),'rest'][Math.floor(Math.random()*3)]??'trunk',c=B.choices(g,to),won=Math.random()<.7;
      if(c.foe){B.choose(g,c);W.undecided(g);B.fought(g,won);assert.equal(B.lead(t),won?c.after:c.fail);}
      else{B.jump(g,to);assert.equal(B.lead(t),c.after);g.strat.foe=null;}
    }
    if(t.caught){const had=g.cards.length;B.leave(g);assert.equal(B.lead(t),2);assert.ok(g.cards.length===had-1);}
    everyCard(g);
  }
});
test('sectors: the fleet can be split, and no card is ever in two places',()=>{
  for(let k=0;k<20;k++){
    const g=C.begin(),t=g.strat;let n=0;
    assert.ok(R.used(g)<=R.command(g));
    while(!t.over&&n++<20){
      const open=C.reachable(t),c=C.choices(g,open[n%open.length]);
      if(c.foe&&Math.random()<.6){C.choose(g,c);C.fought(g,Math.random()<.6);delete t.dusk;everyCard(g);}
      if(Math.random()<.5)C.lead(g,C.mine(t)[0]);
      C.dusk(g);let m=0;
      while(t.night&&m++<5){C.meet(g);C.fought(g,Math.random()<.6);everyCard(g);}
      if(t.over)break;
      assert.ok(t.cells[g.flagAt].own,'the flagship stands in a sector of ours');
      const copy=JSON.stringify(g.posts.map((p,i)=>i===g.post?null:p)),again=R.mend(structuredClone(g));
      assert.equal(JSON.stringify(again.posts.map((p,i)=>i===again.post?null:p)),copy,'it survives being saved');everyCard(again);
    }
  }
});
test('hours away are nights, and never more than eight',()=>{
  const g=C.begin();g.away=1e12;C.back(g,1e12+100*3.6e6);assert.ok(g.strat.day>1&&g.strat.day<=9);everyCard(g);
});
test('what is said to be weaker is weaker, and a new fort stands at once',()=>{
  const g=A.begin(),t=g.strat,i=A.reachable(t).find(i=>i!==3),was=t.sys[i].foe.level;
  A.choose(g,A.choices(g,i));A.fought(g,false);assert.ok(t.sys[i].foe.level<was);
  const h=A.begin(),r=h.strat.raids[0];A.rest(h,0);
  const before=h.strat.sys.map(s=>s.foe?.level);A.choose(h,A.choices(h,r.to));A.fought(h,true);
  h.strat.sys.forEach((s,k)=>{if(before[k])assert.ok(s.foe.level<before[k]);});
  const f=A.begin();A.choose(f,A.choices(f,3));A.fought(f,true);assert.equal(f.strat.sys[3].guard,f.strat.sys[3].gift==='fort');
  const c=C.begin(),x=C.reachable(c.strat)[0],p=c.strat.cells[x].foe.level;
  C.choose(c,C.choices(c,x));C.fought(c,false);for(let n=0;n<3;n++){delete c.strat.dusk;if(c.strat.day===1&&!c.strat.night)C.dusk(c);while(c.strat.night?.length){C.meet(c);C.fought(c,true);}}
  assert.ok(c.strat.cells[x].foe.level<p);
});
test('sectors: the board shows the one who is about to be attacked, from the sector that was picked',()=>{
  const g=C.begin(),t=g.strat,to=C.reachable(t)[0];C.look(g,2,to);assert.equal(t.foe,t.cells[to].foe);assert.equal(g.post,2);
});
test('what the workshop sold comes along to the next campaign, and it sees every part of the fleet',()=>{
  for(const {begin} of [A,B,C]){
    const g=begin(),had=g.extra??0;g.scrap=1e4;for(let i=0;i<3;i++)assert.ok(R.buyStar(g));
    const price=R.starPrice(g),n=carried(g,begin);
    assert.equal(n.extra,had+3);assert.equal(R.starPrice(n),price);
    // Sectors goes on with the fleet as it stands.
    if(begin===C.begin)assert.equal(begin({...structuredClone(g),strat:undefined}).extra,had+3);
    const again=carried(n,begin);assert.equal(again.extra,had+3,'and only once');
  }
  const g=C.begin();g.scrap=1e12;
  const prism=R.give(g,'prism',3);g.posts[g.flagAt===g.post?g.posts.findIndex((p,i)=>p&&i!==g.post):g.flagAt].flag.push(prism.id);
  assert.ok(owned(g).fleet.includes(prism));assert.equal(owned(g).fleet.length+owned(g).hand.length,g.cards.length+1);
  const parts=g.posts.filter(Boolean).length;while(R.buyStar(g));assert.equal(R.command(g),32*parts);
});
