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
  again_(g);stand(g,b,'front',1);stand(g,c,'back',0);R.move(g,one,on(g,c));assert.deepEqual(new Map(R.asBefore(g)),new Map([[three.id,b.id],[two.id,c.id]]));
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
  for(const l of [[0,1,2],[1,0,2],[2,1,0],[1,2,0]]){const h=structuredClone(t.g);h.kit=l.map(i=>dealt[i]);const m=new Map(R.asBefore(h));for(const [id,to] of m)assert.ok(R.move(h,R.card(h,id),on(h,{id:to})),'there is a place for it');assert.ok(m.size===3&&[x.id,y.id].includes(m.get(gun2.id))&&(m.get(plate2.id)===z.id&&m.get(shield2.id)===y.id||m.get(shield2.id)===z.id&&m.get(plate2.id)===x.id),`dealt ${l}: ${JSON.stringify([...m])}`);}
});

test('with command for one module only, the one that gets its row back is the one that is fitted',()=>{
  const {g,s:[a,b,c,...big],m:[gun,shield]}=table(['destroyer','destroyer','destroyer','battleship','battleship'],['ion','shield']);
  stand(g,a,'back',0);stand(g,b,'back',1);R.move(g,gun,on(g,a));R.move(g,shield,on(g,b));R.noted(g);again_(g);
  stand(g,a,'front',0);stand(g,b,'front',1);stand(g,c,'back',0);stand(g,big[0],'front',2);stand(g,big[1],'front',3);while(R.command(g)-R.used(g)>1)g.extra--;
  const l=R.asBefore(g);assert.equal(l.length,1);assert.equal(l[0][1],c.id);
});
// Four hands where the ships were chosen one after the other, and something was left (Codex, 31 December 2026).
test('nothing is left in the row that has a place and can be paid for, whatever has to give way',()=>{
  const ten=g=>{g.extra=0;while(R.command(g)<10)g.extra++;while(R.command(g)>10)g.extra--;},line=(g,row,...l)=>l.forEach((c,i)=>stand(g,c,row,i));
  const both=(make,want)=>{for(const turned of [false,true]){const [g,m]=make(turned);assert.deepEqual(new Set(R.asBefore(g).map(([id])=>id)),new Set(want(m)),turned?'columns the other way':'');again(g);assert.equal(R.over(g),0);assert.deepEqual(R.asBefore(g),[]);}};
  // The command a brain saves goes to the ship that is in its own place, and not to a stand-in in another row.
  {const {g,s:[a,b,c,big,d],m:[shield,brain,cloak,plate]}=table(['cruiser','cruiser','cruiser','battleship','cruiser'],['shield','brain','cloak','armour']);
    ten(g);stand(g,a,'front',0);stand(g,b,'back',0);for(const [m,x] of [[shield,a],[plate,a],[brain,b],[cloak,b]])R.move(g,m,on(g,x));R.noted(g);again_(g);line(g,'front',a,c,big,d);
    assert.equal(R.used(g),10);const m=new Map(R.asBefore(g));assert.equal(m.get(shield.id),a.id);assert.equal(m.get(plate.id),a.id);assert.ok(m.has(brain.id)&&!m.has(cloak.id));}
  // What a brain pays for is known before anybody is chosen, whichever column they stand in.
  both(turned=>{const {g,s:[a,b,c,d,big],m}=table(['cruiser','cruiser','cruiser','cruiser','battleship'],['armour','shield','brain','rail']);
    ten(g);stand(g,a,'back',0);stand(g,b,'back',1);R.move(g,m[0],on(g,a));R.move(g,m[1],on(g,a));R.move(g,m[2],on(g,b));R.noted(g);again_(g);stand(g,big,'front',0);line(g,'back',...(turned?[d,c]:[c,d]));R.move(g,m[3],on(g,c));return [g,m];},m=>m.slice(0,3).map(c=>c.id));
  // What one ship had in two rows counts each place once.
  both(turned=>{const {g,s:[a,b,c],m}=table(['cruiser','cruiser','cruiser'],['ion','armour','shield','rail','repair','loader']);
    ten(g);const deal=(...l)=>{again_(g);g.kit=l.map(i=>m[i].id);};deal(0,3,4,5);stand(g,a,'front',0);R.move(g,m[0],on(g,a));R.noted(g);deal(1,2,4,5);stand(g,a,'back',0);R.move(g,m[1],on(g,a));R.move(g,m[2],on(g,a));R.noted(g);
    deal(0,1,2,3);line(g,'front',...(turned?[c,b]:[b,c]));R.move(g,m[3],on(g,c));return [g,m];},m=>m.slice(0,3).map(c=>c.id));
  // The last command is for the one that gets its row back, not for the mate of one that was moved by hand.
  {const {g,s:[a,b,c,d,big],m:[gun,shield,plate]}=table(['cruiser','cruiser','cruiser','cruiser','battleship'],['ion','shield','armour']);
    ten(g);stand(g,a,'back',0);stand(g,b,'back',1);R.move(g,gun,on(g,a));R.move(g,shield,on(g,a));R.move(g,plate,on(g,b));R.noted(g);again_(g);line(g,'front',c,big);stand(g,d,'back',0);R.move(g,gun,on(g,c));
    assert.equal(R.command(g)-R.used(g),1);assert.deepEqual(R.asBefore(g),[[plate.id,d.id]]);}
});
test('the whole of it is worked out in a moment, also with eight modules and a full board',()=>{
  const kinds=['armour','shield','ion','engines','repair','loader','cloak','torpedo'];let slow=0;
  for(const [ship,extra] of [['destroyer',30],['cruiser',30],['cruiser',0],['destroyer',-2],['battleship',30]])for(let n=0;n<4;n++){
    const {g,s,m}=table(Array(7).fill(ship).concat(Array(7).fill(ship)),kinds);g.kit=m.map(c=>c.id);
    // Each was on another ship, and none of those is there again.
    s.slice(0,7).forEach((c,i)=>stand(g,c,i<4?'front':'back',i%4));m.forEach((c,i)=>{const at=on(g,s[(i+n)%7]);if(R.room(g,at,c.kind))R.move(g,c,at);});R.noted(g);again_(g);g.kit=m.map(c=>c.id);
    s.slice(7).forEach((c,i)=>stand(g,c,i<4?'front':'back',i%4));g.extra=0;g.extra=R.used(g)-R.command(g)+(extra===30?30:3+n);
    const from=performance.now(),l=R.asBefore(g);slow=Math.max(slow,performance.now()-from);assert.ok(l.length);
  }
  console.log('slowest',slow.toFixed(1),'ms');assert.ok(slow<150,`${slow} ms`);
});
// Three more hands of Codex, a day of the same review later.
import * as M from '../src/fleet/realm.js';
import {dice} from '../src/fleet/combat.js';
const berth=(g,maps,map,to)=>{g.extra=0;g.best=g.battle;g.route=[0,2,4,5];g.maps=maps;g.map=M.makeMap(...map);if(to!==undefined)M.aim(g,to);};
test('a fleet that is over its command gets the brain that lets it fight',()=>{
  const {g,s:[a,b,big,big2,c,d],m:[weak,strong]}=table(['carrier','carrier','battleship','battleship','cruiser','cruiser'],['brain','brain']);
  g.battle=8;g.records.felled={leviathan:1};strong.level=2;berth(g,1,[1,2,dice(0)],20);stand(g,a,'back',0);stand(g,b,'back',1);R.move(g,weak,on(g,a));R.move(g,strong,on(g,b));R.noted(g);again_(g);
  [a,big2,c,big].forEach((x,i)=>stand(g,x,'front',i));stand(g,d,'back',0);while(R.over(g)>3)g.extra++;while(R.over(g)<3)g.extra--;
  assert.deepEqual(R.asBefore(g),[[strong.id,a.id]]);again(g);assert.equal(R.over(g),0);
});
test('one that does nothing alone is weighed with the one that makes it do something',()=>{
  const {g,s:[a,b,big,wing],m:[jets,link,plate]}=table(['destroyer','cruiser','battleship','fighters'],['engines','packlink','armour']);
  g.records.tree={v:2,own:{'pack.G':1},lit:{},cores:0};berth(g,0,[0,0,dice(1)],13);
  stand(g,a,'front',0);stand(g,b,'back',0);R.move(g,jets,g.flag);R.move(g,link,on(g,a));R.move(g,plate,on(g,b));R.noted(g);again_(g);
  g.map.cells[13].ground='well';stand(g,a,'front',0);stand(g,b,'front',1);stand(g,big,'front',2);stand(g,wing,'wings',0);while(R.command(g)-R.used(g)>2)g.extra--;while(R.command(g)-R.used(g)<2)g.extra++;
  assert.ok(R.idle(g,g.flag,jets,true),'alone it does nothing here');assert.deepEqual(new Map(R.asBefore(g)),new Map([[link.id,a.id],[jets.id,0]]));
});
test('seven modules of six ships that all changed rows are worked out in a moment',()=>{
  const {g,s,m}=table(Array(8).fill('cruiser'),['armour','shield','ion','engines','repair','loader','rail','ion','rail','shield','engines']);
  g.battle=19;g.doctrines=['full'];berth(g,2,[2,4,dice(0)]);const deal=l=>{again_(g);g.kit=l.map(i=>m[i].id);};
  deal([0,1,2,3,7,8,9]);for(let i=0;i<4;i++){stand(g,s[i],'front',i);R.move(g,m[i],on(g,s[i]));}R.noted(g);
  deal([4,5,6,7,8,9,10]);for(let i=0;i<3;i++){stand(g,s[4+i],'back',i);R.move(g,m[4+i],on(g,s[4+i]));}R.noted(g);
  deal([0,1,2,3,4,5,6]);for(let i=0;i<4;i++)stand(g,s[4+i],'front',i);for(let i=0;i<3;i++)stand(g,s[i],'back',i);
  let slow=0;for(const free of [2,4,6,9]){while(R.command(g)-R.used(g)>free)g.extra--;while(R.command(g)-R.used(g)<free)g.extra++;const x=JSON.parse(JSON.stringify(g)),from=performance.now(),l=R.asBefore(x);slow=Math.max(slow,performance.now()-from);console.log('free',free,(performance.now()-from).toFixed(1),'ms');assert.ok(l.length);}
  assert.ok(slow<150,`${slow} ms`);
});
test('two that only help before a third is there are put before it',()=>{
  const {g,s:[a,b,c],m:[link,jets,jets2]}=table(['destroyer','destroyer','cruiser'],['packlink','engines','engines']);g.records.tree={v:2,own:{'pack.G':1},lit:{},cores:0};
  const line=()=>{stand(g,a,'front',0);stand(g,b,'front',1);stand(g,c,'back',0);};line();R.move(g,link,on(g,a));R.move(g,jets,g.flag);R.move(g,jets2,on(g,c));R.noted(g);again_(g);line();
  berth(g,0,[0,0,dice(1)],13);g.map.cells[13].ground='well';while(R.command(g)-R.used(g)<5)g.extra++;
  assert.deepEqual(new Map(R.asBefore(g)),new Map([[link.id,a.id],[jets.id,0],[jets2.id,c.id]]));again(g);assert.equal(R.fielded(g).pack,5);
});
test('a hand that can not be helped does not hold up the page',()=>{
  const slow=[];
  for(const [ship,kinds,level,mod,doctrines,extra] of [['cruiser',['armour','shield','ion','engines','repair','hangar','hangar','ion','rail','shield','engines'],1,1,['full'],3],['battleship',['brain','brain','brain','brain','brain','loader','rail','ion','rail','shield','engines'],3,2,['full','light'],0]]){
    const {g,s,m}=table(Array(8).fill(ship),kinds),wing=R.give(g,'fighters',1);for(const c of s)c.level=level;for(const c of m)c.level=mod;
    g.battle=19;g.doctrines=doctrines;berth(g,2,[2,4,dice(0)]);g.extra=30;const deal=l=>{again_(g);g.kit=l.map(i=>m[i].id);};
    deal([0,1,2,3,7,8,9]);if(level===1)stand(g,wing,'wings',0);for(let i=0;i<4;i++){stand(g,s[3-i],'front',i);R.move(g,m[i],on(g,s[3-i]));}R.noted(g);
    deal([4,5,6,7,8,9,10]);if(level===1)stand(g,wing,'wings',0);for(let i=0;i<3;i++){stand(g,s[6-i],'back',i);R.move(g,m[4+i],on(g,s[6-i]));}R.noted(g);
    deal([0,1,2,3,4,5,6]);for(let i=0;i<4;i++)stand(g,s[4+i],'front',i);for(let i=0;i<3;i++)stand(g,s[i],'back',i);g.extra=extra;
    // The best of up to twelve: it is the search that is timed, not what else the computer does.
    let best=Infinity;for(let k=0;k<12&&(k<3||best>=120);k++){const x=JSON.parse(JSON.stringify(g)),from=performance.now(),l=R.asBefore(x);best=Math.min(best,performance.now()-from);assert.ok(l.length>=5,`${l.length}`);}slow.push(best);
  }
  console.log('hopeless',slow.map(x=>x.toFixed(0)).join(' '),'ms');assert.ok(slow.every(x=>x<120),slow.join());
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
