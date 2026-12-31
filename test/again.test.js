import test from 'node:test';
import assert from 'node:assert/strict';
import {cards} from '../src/fleet/cards.js';
import * as R from '../src/fleet/rules.js';

// A deck as it is before battle n, with the next hand on the board as Auto puts it.
function player(n){
  const g=R.fresh();
  for(let i=0;i<n;i++){const w=R.rewards(g,i);for(const l of w.picks){const x=l[Math.floor(Math.random()*l.length)];if(x.kind)R.give(g,x.kind,x.level,x.mods);else R.give(g,x,w.level);}g.battle=g.best=i+1;}
  next(g);return g;
}
const next=g=>{R.deal(g);R.auto(g,false);};
const seatOf=(g,to)=>to?R.all(g).find(s=>s.id===to):g.flag;
// What the button does: each of them is moved as if it had been dragged.
const again=g=>{const l=R.asBefore(g);for(const [id,to] of l)R.move(g,R.card(g,id),seatOf(g,to));return l;};
const aboard=g=>R.berthsOf(g).reduce((n,[,s])=>n+s.modules.length,0);

// A deck of these ships and modules, all of it in the hand, and the ships on the board.
function table(ships,mods){
  const g=R.fresh();Object.assign(g,{battle:4,best:4,extra:30,cards:[],hand:[],pile:[],rest:[],fresh:[],gifts:null});g.flag.modules=[];
  const s=ships.map(k=>R.give(g,k,1)),m=mods.map(k=>R.give(g,k,1));again_(g);return {g,s,m};
}
const again_=g=>{R.regroup(g);R.deal(g);g.kit=g.cards.filter(c=>!c.modules).map(c=>c.id);};
const stand=(g,c,row,i)=>R.place(g,c.id,row,i),on=(g,c)=>R.all(g).find(s=>s.id===c.id);

test('every module goes back to the ship it was on, and only when it fought there',()=>{
  const {g,s:[a,b,big],m:[one,two,other]}=table(['cruiser','cruiser','battleship'],['armour','armour','shield']);
  const line=()=>{stand(g,a,'front',0);stand(g,b,'front',1);stand(g,big,'front',2);};
  line();assert.deepEqual(R.asBefore(g),[],'nothing was ever put anywhere');
  R.move(g,one,on(g,a));R.move(g,two,on(g,b));again_(g);line();assert.deepEqual(R.asBefore(g),[],'putting it there is not enough, it has to fight');
  R.move(g,one,on(g,a));R.move(g,two,on(g,b));R.noted(g);again_(g);line();
  // Each on its own, and the one that was left in its row stays there.
  assert.deepEqual(again(g),[[one.id,a.id],[two.id,b.id]]);assert.deepEqual(R.kit(g).map(c=>c.id),[other.id]);assert.deepEqual(R.asBefore(g),[]);
  // With one cruiser there is one of them to put back: the one that was on it.
  again_(g);stand(g,b,'back',0);stand(g,big,'front',0);assert.deepEqual(R.asBefore(g),[[two.id,b.id]]);
});

test('one that was put on one ship goes on one ship, however many there are',()=>{
  const {g,s:[a,b,c],m:[one]}=table(['cruiser','cruiser','cruiser'],['armour','armour']);
  stand(g,a,'front',0);R.move(g,one,on(g,a));R.noted(g);again_(g);
  // Another ship of its kind stands in for it: on the same row if there is one.
  stand(g,b,'back',0);stand(g,c,'front',1);assert.deepEqual(R.asBefore(g),[[one.id,c.id]]);
  again_(g);stand(g,b,'back',0);assert.deepEqual(R.asBefore(g),[[one.id,b.id]]);
});

test('a ship that can not take the module does not stand in for the one that had it',()=>{
  const {g,s:[a,b,c],m:[one,two]}=table(['destroyer','destroyer','destroyer'],['armour','shield']);
  stand(g,a,'front',0);R.move(g,one,on(g,a));R.noted(g);again_(g);
  // The first of them is full, and then it is a reserve.
  stand(g,b,'front',0);stand(g,c,'front',1);R.move(g,two,on(g,b));assert.deepEqual(R.asBefore(g),[[one.id,c.id]]);
  again_(g);stand(g,b,'front',0);stand(g,c,'front',1);R.card(g,b.id).lent=true;assert.deepEqual(R.asBefore(g),[[one.id,c.id]]);
  // The very ship is there, but full: then it is the player who wanted that.
  delete R.card(g,b.id).lent;again_(g);stand(g,a,'front',0);stand(g,c,'front',1);R.move(g,two,on(g,a));assert.deepEqual(R.asBefore(g),[]);
});

test('a module that is moved by hand moves no other, and one that is there itself never stands in',()=>{
  const {g,s:[a,b,c],m:[one,two,three]}=table(['cruiser','cruiser','cruiser'],['armour','shield','repair']);
  stand(g,a,'front',0);stand(g,b,'front',1);R.move(g,one,on(g,a));R.move(g,two,on(g,a));R.move(g,three,on(g,b));R.noted(g);again_(g);
  stand(g,a,'front',0);stand(g,b,'front',1);R.move(g,one,on(g,b));assert.deepEqual(R.asBefore(g),[[two.id,a.id],[three.id,b.id]]);
  // Its own ship is away, and one of them was put on another: the other follows it there.
  again_(g);stand(g,b,'front',1);stand(g,c,'back',0);R.move(g,one,on(g,c));assert.deepEqual(R.asBefore(g),[[three.id,b.id],[two.id,c.id]]);
});

test('of those that can stand in the one that takes most does, and one that can not be paid for keeps nobody',()=>{
  const {g,s:[a,b,c],m:[one,two,gun]}=table(['cruiser','cruiser','cruiser'],['armour','shield','repair']);
  stand(g,a,'front',0);R.move(g,one,on(g,a));R.move(g,two,on(g,a));R.noted(g);again_(g);
  stand(g,b,'front',0);stand(g,c,'front',1);R.move(g,gun,on(g,b));assert.deepEqual(R.asBefore(g),[[one.id,c.id],[two.id,c.id]]);
  const t=table(['destroyer','destroyer','destroyer','battleship'],['cloak','armour']);
  stand(t.g,t.s[0],'front',0);stand(t.g,t.s[1],'front',1);R.move(t.g,t.m[0],on(t.g,t.s[0]));R.move(t.g,t.m[1],on(t.g,t.s[1]));R.noted(t.g);again_(t.g);
  stand(t.g,t.s[2],'front',0);stand(t.g,t.s[3],'front',1);while(R.command(t.g)-R.used(t.g)>1)t.g.extra--;
  assert.equal(R.modCost('cloak'),2);assert.deepEqual(R.asBefore(t.g),[[t.m[1].id,t.s[2].id]]);
});

test('the place counts before the ship: a gun that was behind cover stays behind it',()=>{
  const {g,s:[a,b],m:[gun,plate]}=table(['destroyer','destroyer'],['ion','armour']);
  stand(g,a,'back',0);stand(g,b,'front',0);R.move(g,gun,on(g,a));R.move(g,plate,on(g,b));R.noted(g);again_(g);
  // They have changed places. What was in front is in front, and the gun is in the back.
  stand(g,a,'front',0);stand(g,b,'back',0);assert.deepEqual(new Map(again(g)),new Map([[gun.id,b.id],[plate.id,a.id]]));
  // Nobody is in the back: then it is the ship itself, also when it is not the first.
  again_(g);stand(g,b,'front',0);stand(g,a,'front',1);assert.deepEqual(new Map(again(g)),new Map([[gun.id,a.id],[plate.id,b.id]]));
});

test('one tap is enough: no ship takes the place of two, and a brain that makes room changes nobody\'s place',()=>{
  // The brain was on A in front, the plates on B behind. Now A and C are behind, and B is away.
  const {g,s:[a,b,c,big,small],m:[brain,plate,shield]}=table(['cruiser','cruiser','cruiser','battleship','destroyer'],['brain','armour','shield']);
  stand(g,a,'front',0);stand(g,b,'back',0);R.move(g,brain,on(g,a));R.move(g,plate,on(g,b));R.move(g,shield,on(g,b));R.noted(g);again_(g);
  stand(g,big,'front',0);stand(g,small,'front',1);stand(g,a,'back',0);stand(g,c,'back',1);while(R.command(g)-R.used(g)>1)g.extra--;
  assert.deepEqual(new Map(again(g)),new Map([[brain.id,a.id],[plate.id,c.id],[shield.id,c.id]]));assert.deepEqual(R.asBefore(g),[]);
  // The gun can only be paid for when the brain is there, and still goes to the row it had.
  const t=table(['cruiser','cruiser','destroyer','battleship','destroyer'],['brain','ion']),[x,y,d,big2,d2]=t.s;
  stand(t.g,d,'back',0);stand(t.g,x,'back',1);R.move(t.g,t.m[0],on(t.g,d));R.move(t.g,t.m[1],on(t.g,x));R.noted(t.g);again_(t.g);
  stand(t.g,x,'front',0);stand(t.g,d,'front',1);stand(t.g,big2,'front',2);stand(t.g,d2,'front',3);stand(t.g,y,'back',0);while(R.command(t.g)-R.used(t.g)>0)t.g.extra--;
  assert.equal(new Map(again(t.g)).get(t.m[1].id),y.id);
});

test('a ship whose place is filled again is free for others, and is taken before one with less room',()=>{
  const {g,s:[a,b,c,d],m:[gun,plate,shield,rail]}=table(['cruiser','cruiser','cruiser','cruiser'],['ion','armour','shield','rail']);
  stand(g,a,'back',0);stand(g,b,'front',0);R.move(g,gun,on(g,a));R.move(g,plate,on(g,b));R.move(g,shield,on(g,b));R.noted(g);again_(g);
  stand(g,a,'front',0);stand(g,c,'front',1);stand(g,d,'back',0);R.move(g,rail,on(g,c));
  const kit=g.kit;for(const l of [[0,1,2,3],[1,2,0,3],[2,0,1,3]]){const h=structuredClone(g);h.kit=l.map(i=>kit[i]);assert.deepEqual(new Map(R.asBefore(h)),new Map([[gun.id,d.id],[plate.id,a.id],[shield.id,a.id]]),`dealt ${l}`);}
  // Three have changed rows. One of the two that were in front gets the place there, and the other keeps its own.
  const t=table(['destroyer','destroyer','destroyer'],['armour','ion','shield']),[x,y,z]=t.s,[plate2,gun2,shield2]=t.m;
  stand(t.g,x,'front',0);stand(t.g,y,'front',1);stand(t.g,z,'back',0);R.move(t.g,plate2,on(t.g,x));R.move(t.g,shield2,on(t.g,y));R.move(t.g,gun2,on(t.g,z));R.noted(t.g);again_(t.g);
  stand(t.g,z,'front',0);stand(t.g,y,'back',0);stand(t.g,x,'back',1);const dealt=t.g.kit;
  for(const l of [[0,1,2],[1,0,2],[2,1,0],[1,2,0]]){const h=structuredClone(t.g);h.kit=l.map(i=>dealt[i]);const m=new Map(R.asBefore(h));assert.ok(m.size===3&&[x.id,y.id].includes(m.get(gun2.id))&&(m.get(plate2.id)===z.id&&m.get(shield2.id)===y.id||m.get(shield2.id)===z.id&&m.get(plate2.id)===x.id),`dealt ${l}: ${JSON.stringify([...m])}`);}
});

test('with command for one module only, the one that gets its row back is the one that is fitted',()=>{
  const {g,s:[a,b,c,...big],m:[gun,shield]}=table(['destroyer','destroyer','destroyer','battleship','battleship'],['ion','shield']);
  stand(g,a,'back',0);stand(g,b,'back',1);R.move(g,gun,on(g,a));R.move(g,shield,on(g,b));R.noted(g);again_(g);
  stand(g,a,'front',0);stand(g,b,'front',1);stand(g,c,'back',0);stand(g,big[0],'front',2);stand(g,big[1],'front',3);while(R.command(g)-R.used(g)>1)g.extra--;
  const l=R.asBefore(g);assert.equal(l.length,1);assert.equal(l[0][1],c.id);
});
test('the last battle counts: what was moved or left out is not put back where it once was',()=>{
  const {g,s:[a,d],m:[one]}=table(['cruiser','destroyer'],['armour']);
  stand(g,a,'front',0);R.move(g,one,g.flag);R.noted(g);assert.deepEqual(g.habits[one.id],[0,'flagship flag']);
  again_(g);stand(g,a,'front',0);R.move(g,one,on(g,a));R.noted(g);again_(g);
  stand(g,d,'front',0);assert.deepEqual(R.asBefore(g),[],'no cruiser, and it is not for the flagship any more');
  again_(g);stand(g,a,'front',0);R.noted(g);assert.equal(g.habits,undefined,'it was dealt, and left in its row');
  // One that was not dealt keeps its place.
  R.move(g,one,on(g,a));R.noted(g);again_(g);g.kit=[];stand(g,a,'front',0);R.noted(g);assert.deepEqual(g.habits,{[one.id]:[a.id,'cruiser front']});
});

test('what goes back is paid for, has a place and does something, whatever the hand is',()=>{
  let moved=0;
  for(let n=0;n<60;n++){
    const g=player(3+n%12);
    for(let i=0;i<4;i++){
      for(const c of R.kit(g)){const l=[g.flag,...R.all(g)].filter(s=>R.room(g,s,c.kind)&&R.pays(g,c,s));if(l.length&&Math.random()<.8)R.move(g,c,l[Math.floor(Math.random()*l.length)]);}
      R.noted(g);assert.ok(Object.keys(g.habits??{}).every(id=>R.card(g,+id)));R.regroup(g);next(g);
      const text=JSON.stringify(g),plan=R.asBefore(g);assert.equal(JSON.stringify(g),text,'to ask changes nothing');
      assert.equal(new Set(plan.map(x=>x[0])).size,plan.length);
      for(const [id,to] of plan){
        const c=R.card(g,id),s=seatOf(g,to);assert.ok(s&&R.room(g,s,c.kind)&&R.pays(g,c,s)&&!R.idle(g,s,c,true),`${c.kind} on ${to}`);
        const had=aboard(g);R.move(g,c,s);moved++;
        assert.ok(s.modules.includes(id));assert.equal(aboard(g),had+1,'nothing had to leave');
      }
      assert.equal(R.over(g),0);assert.deepEqual(R.asBefore(g),[]);
      const saved=JSON.parse(JSON.stringify(g)),back=R.mend(structuredClone(saved));assert.deepEqual(back.habits,saved.habits,'it is there after a reload');
    }
  }
  assert.ok(moved>150,`${moved} were moved`);
});

test('a broken note of the modules never takes the game with it, and a new war has none',()=>{
  const {g,s:[a],m:[one]}=table(['cruiser','destroyer','destroyer','battleship','cruiser'],['armour','shield']),id=one.id,ship=a.id;stand(g,a,'front',0);
  const broken=[null,false,0,'',7,'x',[],[[1,'cruiser front']],...[null,'cruiser front',[],[1],[1,2],[null,'cruiser front'],[ship,'cruiser nowhere'],[ship,'nobody front'],[ship,'constructor front'],[ship,'__proto__ back'],[ship,'flagship front'],[ship,'flagship flag'],[0,'cruiser front'],[-1,'cruiser front'],[1.5,'cruiser front'],[ship,'cruiser front back'],[ship,'fighters front'],[ship,'shield front'],[ship,`${R.card(g,ship).kind==='cruiser'?'destroyer':'cruiser'} front`],{}].map(x=>({[id]:x})),{99999:[ship,'cruiser front']},{[ship]:[ship,'cruiser front']},{constructor:[0,'flagship flag']}];
  for(const h of broken){
    const x=JSON.parse(JSON.stringify(g));x.habits=h;const m=R.mend(x);
    assert.ok(!('habits' in m),JSON.stringify(h));assert.equal(m.cards.length,g.cards.length);assert.deepEqual(R.asBefore(m),[]);
    R.move(m,R.card(m,id),m.flag);R.noted(m);assert.deepEqual(m.habits[id],[0,'flagship flag']);
  }
  R.move(g,R.card(g,id),g.flag);R.noted(g);const kept=R.mend(JSON.parse(JSON.stringify(g)));assert.deepEqual(kept.habits,JSON.parse(JSON.stringify(g.habits)));
  assert.equal(R.anew({...g,over:{n:3}}).habits,undefined);
  // A module that is gone takes its note with it, and a save from before has none.
  const less=JSON.parse(JSON.stringify(g));less.flag.modules=[];less.cards=less.cards.filter(c=>c.id!==id);assert.ok(!(id in (R.mend(less).habits??{})));
  const old=JSON.parse(JSON.stringify(g));delete old.habits;assert.ok(!('habits' in R.mend(old)));
});
