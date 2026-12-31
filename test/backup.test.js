import test from 'node:test';
import assert from 'node:assert/strict';
import * as B from '../src/fleet/backup.js';
import * as D from '../src/fleet/daily.js';
import * as R from '../src/fleet/rules.js';
import * as M from '../src/fleet/realm.js';
import * as W from '../src/fleet/way.js';
import * as T from '../src/fleet/tree.js';
import {fell,tally} from '../src/fleet/finds.js';
import {cards} from '../src/fleet/cards.js';
import {fight} from '../src/fleet/combat.js';
import {log} from '../src/fleet/career.js';

const copy=x=>JSON.parse(JSON.stringify(x)),now=Date.parse('2026-12-29T21:15:00Z'),day='2026-12-29',v1='armada-fleet-1';
// As game.js reads the two saved games when the page loads.
const mend=x=>R.mend(x),tools={mend,read:D.read,now};
const loaded=store=>({campaign:mend(JSON.parse(store.getItem(B.keys.campaign))),daily:D.read(store.getItem(B.keys.daily),mend)});
// localStorage, and everything that was asked of it.
// room: how many characters it holds.
// first: it takes one thing more and then nothing, also not what it had.
function shelf(items={},{room=Infinity,deaf=false,first=false,takes=Infinity}={}){
  const m=new Map(Object.entries(items)),asked=[],size=()=>[...m.values()].reduce((n,v)=>n+v.length,0);let writes=0,reads=0,trip=0;
  return {asked,size,get writes(){return writes;},items:()=>Object.fromEntries(m),
    // The nth time something is read from now on, the browser fails, once.
    trip(n){trip=reads+n;},
    getItem(k){asked.push(k);if(deaf||++reads===trip)throw new Error('SecurityError');return m.has(k)?m.get(k):null;},
    // takes: so many writes go well, and none after them.
    setItem(k,v){asked.push(k);writes++;if(deaf||first&&writes>1||writes>takes||size()-(m.get(k)?.length??0)+String(v).length>room)throw new Error('QuotaExceededError');m.set(k,String(v));},
    removeItem(k){asked.push(k);if(first&&writes>1)throw new Error('SecurityError');m.delete(k);}};
}
// Some battles of a war, all won, with the prizes taken.
function fought(g,battles){
  R.deal(g);
  for(let i=0;i<battles;i++){
    R.auto(g);const m=M.realm(g),near=()=>M.open(m).find(j=>M.guardAt(m,j)&&j!==M.boss(m));
    // Past the places nobody guards, when there is nothing else next door.
    while(near()===undefined){const j=M.open(m).find(j=>!M.guardAt(m,j));if(j===undefined)break;M.land(g,j);delete m.stop;}
    const to=near();if(to===undefined)break;
    M.aim(g,to);const at=M.target(g),r=fight(R.fleet(g),R.enemy(g),{log:true});
    r.winner=0;log(g,at.n,r);g.scrap+=R.earns(g,at.n,true,at.kind);R.fallen(g,r.units);T.earn(g.records,at.kind,0);
    if(!at.plain){const w=g.gifts=R.rewards(g,at.n,{kind:at.kind,won:g.run.wins-1});R.suited(g);for(const [x] of w.picks)typeof x==='object'?R.give(g,x.kind,x.level,x.mods):R.give(g,x,w.level);g.gifts=null;}
    M.fought(g,true);for(const c of R.down(g))R.letGo(g,c);R.deal(g);
  }
  return g;
}
// A career: a war that was lost, bosses that fell, a tree with steps and cores, and
// a war that goes on. Beside it a diary with two days and today's run half played.
function career(){
  let g=fought(R.fresh(),3);
  const before=copy(g.records);fell(g.records,'hammer',before);fell(g.records,'eclipse',before);g.records.beat={home:3};g.records.won={home:3};
  // The tree as the first one saved it: the star chart reads it as the stars those steps were (tidy in tree.js).
  g.records.tree={cores:37,at:{pack:3,wall:2,ion:1}};T.tidy(g.records);g.records.light='jade';
  R.end(g,g.battle,'The Hammer',.4);g=R.anew(g,{admiral:'home',danger:1,blueprint:'pack'});
  g.records.someday={kept:[1,2,3],word:'yes'};
  fought(g,2);
  const diary=D.empty(),old=fought(R.fresh({daily:'2026-12-27'}),2);R.end(old,old.battle,'The Hammer',.2);
  diary.days['2026-12-27']={tries:2};D.score(diary,old,cards);diary.days['2026-12-28']={tries:1};
  const run=fought(R.fresh({daily:day}),2);run.try=1;diary.days[day]={tries:1};diary.game=run;diary.on=true;
  return {campaign:mend(copy(g)),diary:D.read(JSON.stringify(diary),mend)};
}

test('a backup brings the whole career to another device',()=>{
  const {campaign,diary}=career(),text=B.write(B.pack(campaign,diary,now));
  assert.equal(typeof text,'string');
  const envelope=JSON.parse(text);
  assert.deepEqual(Object.keys(envelope),['format','v','exportedAt','campaign','daily']);
  assert.equal(envelope.format,'armada-fleet-backup');assert.equal(envelope.v,1);assert.equal(envelope.exportedAt,'2026-12-29T21:15:00.000Z');
  const got=B.unpack(text,tools);
  assert.equal(got.ok,true,got.error);assert.equal(got.at,now);
  // Another device: a new game there, and a fleet of the first version beside it.
  const there=R.fresh(),store=shelf({[B.keys.campaign]:JSON.stringify(there),[v1]:'{"v":1,"old":true}','something-else':'x'});
  assert.deepEqual(B.restore(store,got,now),{ok:true});
  const back=loaded(store);
  // As if the page had been loaded again on the first device.
  assert.deepEqual(copy(back.campaign),copy(mend(copy(campaign))));
  assert.deepEqual(copy(back.daily),copy(D.read(JSON.stringify(diary),mend)));
  const rec=back.campaign.records;
  assert.deepEqual(rec.tree,{v:2,cores:campaign.records.tree.cores,own:{'pack.G':1,'pack.B':1,'pack.D':1,'wall.G':1,'wall.B':1,'ion.G':1},lit:{}});
  assert.deepEqual(rec.felled,{hammer:1,eclipse:1});assert.equal(rec.light,'jade');assert.deepEqual(rec.won,{home:3});
  assert.equal(rec.games,1);assert.equal(rec.history.length,1);assert.ok(rec.fights>=5&&rec.wins===rec.fights);
  assert.equal(back.campaign.blueprint,'pack');assert.equal(back.campaign.danger,1);assert.ok(back.campaign.battle>0&&back.campaign.map?.cells.length);
  assert.deepEqual(back.campaign.cards,campaign.cards);assert.deepEqual(back.campaign.hand,campaign.hand);
  assert.equal(back.daily.on,true);assert.equal(back.daily.game.daily,day);assert.equal(back.daily.game.battle,diary.game.battle);
  assert.deepEqual(Object.keys(back.daily.days),['2026-12-27','2026-12-28',day]);assert.deepEqual(back.daily.days['2026-12-27'],diary.days['2026-12-27']);
  // What lies beside the two saved games is not touched, nor even looked at.
  assert.equal(store.items()[v1],'{"v":1,"old":true}');assert.equal(store.items()['something-else'],'x');
  assert.deepEqual([...new Set(store.asked)].sort(),[B.keys.before,B.keys.daily,B.keys.campaign].sort());
  assert.equal(B.keys.campaign,'armada-fleet-deck-1');assert.equal(B.keys.daily,'armada-fleet-daily-1');assert.equal(B.keys.before,'armada-fleet-before-1');
  // What was there before is kept beside them, as the texts it was, and is in no backup.
  {const {to,...slot}=B.kept(store);assert.deepEqual(slot,{v:1,at:now,fresh:true,campaign:JSON.stringify(there),daily:null});assert.equal(to.length,2);}
  assert.ok(!B.write(B.pack(back.campaign,back.daily,now)).includes('armada-fleet-before'));assert.deepEqual(Object.keys(B.pack(back.campaign,back.daily,now)),['format','v','exportedAt','campaign','daily']);
});

test('the same backup can be read again and again',()=>{
  const {campaign,diary}=career(),text=B.write(B.pack(campaign,diary,now)),a=B.unpack(text,tools),b=B.unpack(text,tools);
  assert.deepEqual(a,b);
  // And one made of what was restored says the same.
  assert.deepEqual(B.unpack(B.write(B.pack(a.campaign,a.daily,now)),tools),a);
});

test('a backup is a copy: what is played afterwards is not in it',()=>{
  const {campaign,diary}=career(),was=copy(campaign),pack=B.pack(campaign,diary,now);
  pack.campaign.scrap=9999;pack.campaign.records.tree.cores=0;pack.daily.days={};
  assert.deepEqual(copy(campaign),was);assert.equal(Object.keys(diary.days).length,3);
  const got=B.unpack(B.write(B.pack(campaign,diary,now)),tools),kept=copy(got);
  campaign.scrap+=5;got.campaign.cards.pop();
  assert.notDeepEqual(got,kept);assert.equal(B.unpack(B.write(B.pack(campaign,diary,now)),tools).campaign.scrap,was.scrap+5);
});

test('what a later version keeps in the records comes along',()=>{
  const {campaign,diary}=career();
  assert.deepEqual(campaign.records.someday,{kept:[1,2,3],word:'yes'},'mend kept it');
  const got=B.unpack(B.write(B.pack(campaign,diary,now)),tools);
  assert.deepEqual(got.campaign.records.someday,{kept:[1,2,3],word:'yes'});
  const store=shelf();B.restore(store,got);
  const back=loaded(store).campaign;
  assert.deepEqual(back.records.someday,{kept:[1,2,3],word:'yes'});
  // Also into the next war, and the one after a war that is over.
  assert.deepEqual(R.anew(back).records.someday,{kept:[1,2,3],word:'yes'});
  R.end(back,back.battle,'The Hammer',.3);assert.deepEqual(mend(copy(R.anew(back))).records.someday,{kept:[1,2,3],word:'yes'});
  // Everything the records had is still there, by name.
  for(const k of Object.keys(campaign.records))assert.ok(k in got.campaign.records,k);
});

test('the summary says what the backup holds',()=>{
  const {campaign,diary}=career(),s=B.unpack(B.write(B.pack(campaign,diary,now)),tools).summary;
  assert.deepEqual(s,B.describe(campaign,diary,now));
  assert.equal(s.games,2);assert.equal(s.fights,campaign.records.fights);assert.equal(s.wins,campaign.records.wins);
  assert.deepEqual([s.found,s.finds],tally(campaign.records));assert.ok(s.found>=2);
  assert.equal(s.steps,6);assert.equal(s.whole,T.whole);assert.equal(s.cores,campaign.records.tree.cores);
  assert.equal(s.days,1);assert.equal(s.dailyWon,0);assert.match(s.war,/^Act 1, step \d of 7$/);assert.equal(typeof s.rank,'string');assert.equal(s.xp,campaign.xp);
  // A game nobody has played yet.
  const none=B.describe(R.fresh(),D.empty(),now);
  assert.deepEqual({...none,finds:0,whole:0},{games:0,fights:0,wins:0,rank:'Ensign',rankAt:0,xp:0,war:'A new war',found:0,finds:0,steps:0,whole:0,cores:0,days:0,dailyWon:0,run:false});
  // Games is the number the records show (recordsSheet): the war that is next is one of them.
  const over=R.fresh();R.deal(over);fought(over,1);assert.equal(B.describe(over,D.empty(),now).games,1);
  R.end(over,over.battle,'The Hammer',.3);assert.equal(B.describe(over,D.empty(),now).war,'War lost');assert.equal(B.describe(over,D.empty(),now).games,2);
  assert.equal(B.describe(R.anew(over),D.empty(),now).games,2);
  // Today's run is in no result before it is over, so it is told apart.
  assert.equal(s.run,true);const done=copy(diary);done.game.over={n:2};assert.equal(B.describe(campaign,done,now).run,false);
  assert.equal(B.describe(campaign,{...diary,game:null},now).run,false);assert.equal(B.describe(campaign,{...diary,game:null},now).days,s.days);
  assert.equal(s.rankAt,B.describe(campaign,diary,now).rankAt);assert.ok(Number.isInteger(s.rankAt));
});

test('a file that is damaged, or something else, is refused and nothing is written',()=>{
  const {campaign,diary}=career(),good=B.pack(campaign,diary,now),text=B.write(good),E=B.errors;
  const change=f=>{const x=copy(good);f(x);return JSON.stringify(x);};
  const cases=[
    ['',E.empty],['   \n',E.empty],[undefined,E.empty],[null,E.empty],[42,E.empty],
    [text.slice(0,text.length>>1),E.text],[text.slice(0,-1),E.text],['{"format":',E.text],['not json at all',E.text],[text+'}',E.text],
    ['null',E.other],['[]',E.other],['"armada-fleet-backup"',E.other],['7',E.other],['{}',E.other],
    [JSON.stringify(campaign),E.other],[JSON.stringify(diary),E.other],[JSON.stringify([good]),E.other],
    [change(x=>{x.format='armada-fleet';}),E.other],[change(x=>{delete x.format;}),E.other],
    [change(x=>{x.v=0;}),E.other],[change(x=>{x.v='1';}),E.other],[change(x=>{x.v=1.5;}),E.other],[change(x=>{delete x.v;}),E.other],
    [change(x=>{x.v=2;}),E.newer],[change(x=>{x.v=99;}),E.newer],
    [change(x=>{delete x.exportedAt;}),E.other],[change(x=>{x.exportedAt='yesterday';}),E.other],[change(x=>{x.exportedAt=now;}),E.other],
    [change(x=>{delete x.campaign;}),E.game],[change(x=>{x.campaign=null;}),E.game],[change(x=>{x.campaign=[];}),E.game],[change(x=>{x.campaign='{}';}),E.game],
    [change(x=>{x.campaign.v=2;}),E.game],[change(x=>{delete x.campaign.v;}),E.game],
    [change(x=>{x.campaign.cards='none';}),E.game],[change(x=>{x.campaign.cards[0]=null;}),E.game],[change(x=>{x.campaign.cards[0].id='7';}),E.game],[change(x=>{delete x.campaign.cards[1].kind;}),E.game],
    [change(x=>{delete x.campaign.flag;}),E.game],[change(x=>{x.campaign.flag=[];}),E.game],[change(x=>{x.campaign.records=null;}),E.game],[change(x=>{x.campaign.seen=7;}),E.game],
    [change(x=>{x.campaign.scrap=-5;}),E.game],[change(x=>{x.campaign.battle='3';}),E.game],[change(x=>{x.campaign.best=null;}),E.game],
    // Every card has a number of its own, and the next card is counted on from uid.
    [change(x=>{delete x.campaign.uid;}),E.game],[change(x=>{x.campaign.uid='40';}),E.game],[change(x=>{x.campaign.uid=1;}),E.game],[change(x=>{x.campaign.uid=Number.MAX_SAFE_INTEGER;}),E.game],
    // It opens, but the next battle could not be settled, or the place the fleet has come to is no place.
    [change(x=>{delete x.campaign.map.raids;}),E.game],[change(x=>{x.campaign.map.stop={};}),E.game],[change(x=>{x.campaign.map.stop={kind:'palace',cell:1};}),E.game],
    [change(x=>{x.campaign.map.stop={kind:'trade',cell:9999};}),E.game],[change(x=>{x.campaign.fight={seed:42,rule:1};delete x.campaign.map.raids;}),E.game],
    [change(x=>{x.campaign.map.stop={kind:'event',cell:1,event:99};}),E.game],
    [change(x=>{x.daily.game.map.stop={};}),E.daily],[change(x=>{delete x.daily.game.map.raids;}),E.daily],
    [change(x=>{x.campaign.cards[1].id=x.campaign.cards[0].id;}),E.game],[change(x=>{x.campaign.cards[0].id=0;}),E.game],
    // A game that passes for one but can not be opened: who is met is asked of the map.
    [change(x=>{delete x.campaign.map.cells;}),E.game],[change(x=>{x.campaign.map.cells=[];}),E.game],
    [change(x=>{x.campaign.map.cells[x.campaign.map.at]=null;}),E.game],[change(x=>{x.campaign.over={n:3,by:'The Hammer',then:{seed:4}};}),E.game],
    [change(x=>{x.campaign.over={n:3,by:'The Hammer',then:{seed:4,was:{...x.campaign,map:{...x.campaign.map,cells:undefined}}}};}),E.game],
    // The player's own war is never a daily run.
    [change(x=>{x.campaign=x.daily.game;}),E.game],[change(x=>{x.campaign.daily=day;}),E.game],
    [change(x=>{delete x.daily;}),E.daily],[change(x=>{x.daily=null;}),E.daily],[change(x=>{x.daily=[];}),E.daily],[change(x=>{x.daily.v=2;}),E.daily],
    [change(x=>{x.daily.days=[];}),E.daily],[change(x=>{x.daily.days.tomorrow={tries:1};}),E.daily],[change(x=>{x.daily.days[day]=3;}),E.daily],
    [change(x=>{x.daily.on='yes';}),E.daily],[change(x=>{x.daily.game='run';}),E.daily],
    // A run that would be dropped without a word is a damaged backup.
    [change(x=>{delete x.daily.days['2026-12-27'].best.try;}),E.daily],[change(x=>{x.daily.days['2026-12-27'].best.admiral='nobody';}),E.daily],[change(x=>{x.daily.days['2026-12-27'].tries=-1;}),E.daily],
    [change(x=>{x.daily.game=null;}),E.daily],[change(x=>{x.daily.on=false;x.daily.game=null;delete x.daily.days['2026-12-28'];x.daily.days['2026-12-28']=null;}),E.daily],
    [change(x=>{delete x.daily.game.uid;}),E.daily],[change(x=>{delete x.daily.game.map.cells;}),E.daily],[change(x=>{x.daily.game.cards[1].id=x.daily.game.cards[0].id;}),E.daily],
    [change(x=>{x.daily.game.daily='some day';}),E.daily],[change(x=>{delete x.daily.game.flag;}),E.daily],[change(x=>{x.daily.game.v=3;}),E.daily],[change(x=>{x.daily.game.admiral='nobody';}),E.daily],
    // Nothing that could become a part of the page.
    [change(x=>{x.campaign.over={by:'<img src=x onerror=alert(1)>'};}),E.unsafe],[change(x=>{x.campaign.map.cells[0].name='Ox<b>ide';}),E.unsafe],
    [change(x=>{x.campaign.records['<script>']=1;}),E.unsafe],[change(x=>{x.daily.game.seen['a>b']=true;}),E.unsafe],[change(x=>{x.note='</title>';}),E.unsafe],
    [text.replace('"records":{','"records":{"__proto__":{"all":true},'),E.unsafe],[text.replace('"records":{','"records":{"constructor":{"prototype":{}},'),E.unsafe],
    [change(x=>{let d=x.campaign.seen;for(let i=0;i<60;i++)d=d.deeper={};}),E.unsafe],
    [text.replace('{',`{"pad":"${'x'.repeat(B.limit)}",`),E.large]
  ];
  const mine=JSON.stringify(R.fresh());
  cases.forEach(([t,why],i)=>{
    const got=B.unpack(t,tools);
    assert.deepEqual(got.ok?{ok:true}:got,{ok:false,error:why},`case ${i}: ${String(t).slice(0,60)}`);
  });
  // game.js only goes on to restore after ok, so the saved game is as it was.
  const store=shelf({[B.keys.campaign]:mine,[v1]:'old'});
  for(const [t] of cases){const got=B.unpack(t,tools);if(got.ok)B.restore(store,got);}
  assert.equal(store.writes,0);assert.deepEqual(store.items(),{[B.keys.campaign]:mine,[v1]:'old'});
  // Every reason is a sentence of its own, in plain words.
  const said=Object.values(E);assert.equal(new Set(said).size,said.length);for(const s of said)assert.match(s,/^[A-Z][^<>{}]+\.$/);
  // And the good one is still good.
  assert.equal(B.unpack(text,tools).ok,true);assert.equal(B.unpack(`\n  ${text}\n`,tools).ok,true);
  assert.equal(B.unpack(change(x=>{x.someday={more:true};}),tools).ok,true,'what a later version adds beside them is passed over');
  // What the rules put right by themselves is put right here as well.
  assert.equal(B.unpack(change(x=>{delete x.campaign.map.chief;}),tools).ok,true);
  // Today's run put away is no damage, and neither is a day without a result.
  assert.equal(B.unpack(change(x=>{x.daily.on=false;}),tools).daily.on,false);assert.equal(B.unpack(change(x=>{x.daily.on=false;x.daily.game=null;}),tools).ok,true);
  assert.deepEqual(B.unpack(change(x=>{x.daily.days['2026-12-26']={};}),tools).daily.days['2026-12-26'],{tries:1});
});

test('rules that can not make sense of a game refuse it',()=>{
  const {campaign,diary}=career(),text=B.write(B.pack(campaign,diary,now));
  assert.deepEqual(B.unpack(text,{...tools,mend(){throw new Error('no');}}),{ok:false,error:B.errors.game});
  assert.deepEqual(B.unpack(text,{...tools,mend:()=>null}),{ok:false,error:B.errors.game});
  assert.deepEqual(B.unpack(text,{...tools,read(){throw new Error('no');}}),{ok:false,error:B.errors.daily});
  assert.deepEqual(B.unpack(text,{...tools,read:()=>null}),{ok:false,error:B.errors.daily});
  // What mend would have to guess at is taken as the rules leave it.
  const odd=JSON.parse(text),id=++odd.campaign.uid;odd.campaign.cards.push({id,kind:'dreadnought of tomorrow',level:3});odd.campaign.hand.push(id);odd.campaign.records.tree.own['pack.star of tomorrow']=1;odd.campaign.records.tree.lit={crown:'pack.G'};
  const got=B.unpack(JSON.stringify(odd),tools);
  assert.equal(got.ok,true,got.error);assert.ok(!got.campaign.cards.some(c=>c.id===id)&&!got.campaign.hand.includes(id));assert.deepEqual(got.campaign.records.tree,{...odd.campaign.records.tree,own:{'pack.G':1,'pack.B':1,'pack.D':1,'wall.G':1,'wall.B':1,'ion.G':1},lit:{}});assert.equal(got.campaign.uid,id);
});

test('a backup is only taken when the game in it can be opened',()=>{
  // Wars as they are saved along the way: after a battle, with prizes waiting, at the end and in the next one.
  let n=0;
  for(const of of [undefined,'2026-12-28',undefined]){
    let g=of?R.fresh({daily:of}):R.fresh();const snaps=[copy(g)];R.deal(g);snaps.push(copy(g));
    for(let i=0;i<4;i++){fought(g,1);snaps.push(copy(g));}
    // The battle a lost war is explained by is the game as it stood before it.
    const was=copy(g);R.end(g,g.battle,'The Hammer',.4);g.over.then={was,seed:7};snaps.push(copy(g));
    if(!of){g=R.anew(g);snaps.push(copy(g));fought(g,2);snaps.push(copy(g));}
    // In the middle of things: prizes that wait, a battle that was broken off, and every kind of place to come to.
    {const x=copy(snaps.at(-3));M.realm(x);const at=M.target(x);if(at){x.gifts=R.rewards(x,at.n,{kind:at.kind,won:x.run.wins});snaps.push(copy(x));}
      const y=copy(snaps.at(-3));y.fight={seed:42,rule:1};snaps.push(y);
      for(const kind of ['yard','dock','trade','wreck','event']){const z=copy(snaps.at(-3));M.realm(z);z.map.stop={cell:M.home(z.map),kind,free:true};snaps.push(z);}}
    for(const snap of snaps){
      const diary=D.empty();let campaign=R.fresh();
      if(of){diary.game=snap;diary.on=!snap.over;diary.days[of]={tries:1};if(snap.over)D.score(diary,snap,cards);}else campaign=snap;
      const text=B.write(B.pack(mend(copy(campaign)),D.read(JSON.stringify(diary),mend),now)),got=B.unpack(text,tools);
      assert.equal(got.ok,true,`${of??'own'} at ${snap.battle}${snap.over?' over':''}: ${got.error}`);n++;
      // And it is opened the same way, on a copy: nothing of the backup is changed by the trial.
      const kept=copy(got.campaign);assert.equal(B.plays(got.campaign),true);assert.deepEqual(copy(got.campaign),kept);
      if(got.daily.game)assert.equal(B.plays(got.daily.game),true);
    }
  }
  assert.ok(n>=40,n);
  const g=fought(R.fresh(),2),broken=copy(g);delete broken.map.cells;assert.throws(()=>B.plays(broken));
  const then=copy(g);then.over={n:2,by:'x',then:{seed:1}};assert.throws(()=>B.plays(then));
  assert.equal(B.plays(R.fresh()),true);
});

// Whole wars as the game plays them, with the modules the deck fits, saved at every point where a page can be closed:
// before a battle, in the middle of one, with gifts waiting, at each kind of place, won and lost, own and daily.
test('no game that was really played is refused',()=>{
  const kinds={};let n=0,fitted=0;
  function play(of,lose){
    const g=of?R.fresh({daily:of}):R.fresh(),snaps=[JSON.stringify(g)];R.deal(g);
    const refit=()=>{for(const c of R.down(g))R.letGo(g,c);R.deal(g);};let k=0;
    function battle(){
      R.auto(g);for(const c of R.kit(g)){const s=R.onBoard(g,c.kind).find(s=>R.pays(g,c,s));if(s)R.fit(g,c.id,s);}
      M.realm(g);const at=M.target(g);snaps.push(JSON.stringify({...g,fight:{seed:7,rule:1}}));
      const was=copy(g),r=fight(R.fleet(g),R.enemy(g),{log:true,seed:7});
      if(k++===lose){r.winner=1;log(g,at.n,r);R.end(g,at.n,r.fleets[1].name,40);g.over.then={was,seed:7,rule:1};snaps.push(JSON.stringify(g));return false;}
      r.winner=0;log(g,at.n,r);g.scrap+=R.earns(g,at.n,true,at.kind);R.fallen(g,r.units);
      if(!at.plain){
        const w=g.gifts=R.rewards(g,at.n,{kind:at.kind,won:g.run.wins-1});R.suited(g);snaps.push(JSON.stringify(g));
        if(w.doctrines)R.adopt(g,w.doctrines[0]);
        for(const [x] of w.picks)typeof x==='object'?R.give(g,x.kind,x.level,x.mods):R.give(g,x,w.level);g.gifts=null;
      }
      M.fought(g,true);refit();snaps.push(JSON.stringify(g));return true;
    }
    if(!battle())return snaps;
    for(let i=0;i<60&&!g.won;i++){
      const m=M.realm(g);
      if(M.pressed(m)){if(!battle())return snaps;continue;}
      const to=M.open(m)[0];if(to===undefined){M.wait(g);R.regroup(g);refit();snaps.push(JSON.stringify(g));continue;}
      if(M.guardAt(m,to)){M.aim(g,to);if(!battle())return snaps;continue;}
      if(M.land(g,to)){
        snaps.push(JSON.stringify(g));const s=W.arrive(g);snaps.push(JSON.stringify(g));
        if(s.kind==='trade')W.buy(g,0);if(s.kind==='wreck'){W.search(g);snaps.push(JSON.stringify(g));W.search(g);}if(s.kind==='event')W.choose(g,0)||W.choose(g,1);delete g.map.stop;
      }
      R.regroup(g);refit();snaps.push(JSON.stringify(g));
    }
    if(g.won){R.end(g,g.battle,'The Hammer',0,true);snaps.push(JSON.stringify(g));}
    return snaps;
  }
  for(const [d,lose] of [[null,-1],[null,6],['2026-12-29',-1],['2026-12-30',9]])for(const text of play(d,lose)){
    const snap=JSON.parse(text),diary=D.empty();let campaign=R.fresh();
    if(d){diary.game=snap;diary.on=!snap.over;diary.days[d]={tries:1};if(snap.over)D.score(diary,snap,cards);}else campaign=snap;
    // As they lie in the browser, not put right first.
    const got=B.unpack(B.write(B.pack(campaign,diary,now)),tools);n++;
    const kind=snap.over?snap.over.won?'won':'lost':snap.gifts?'gifts':snap.map?.stop?snap.map.stop.kind:snap.fight?'fight':'plain';kinds[kind]=(kinds[kind]??0)+1;
    if([snap.flag,...snap.front,...snap.back].some(s=>s?.modules?.length))fitted++;
    assert.equal(got.ok,true,`${d??'own'} battle ${snap.battle} ${kind}: ${got.error}`);
    // And it comes out as it went in.
    assert.deepEqual(copy(d?got.daily.game:got.campaign),copy(mend(copy(snap))),`${d??'own'} battle ${snap.battle} ${kind}`);
  }
  assert.ok(n>100&&fitted>10,`${n} games, ${fitted} with modules`);
  for(const k of ['plain','fight','gifts','won','lost','trade','wreck','event','yard','dock'])assert.ok(kinds[k],`${k}: ${JSON.stringify(kinds)}`);
});
test('both saved games are written, or neither',()=>{
  const {campaign,diary}=career(),got=B.unpack(B.write(B.pack(campaign,diary,now)),tools);
  const mine=JSON.stringify(R.fresh()),days=JSON.stringify(D.empty()),K=B.keys;
  // The note of a restore under way: what was here, and what lay in its place before.
  const big=JSON.stringify(got.campaign).length,note=(s,older=null)=>JSON.stringify({v:1,at:now,fresh:true,to:['3219:2111495031','3305:9199358280'],campaign:s[0],daily:s[1],older});
  assert.ok(big>mine.length+200&&JSON.stringify(got.daily).length>200);
  const before={[K.campaign]:mine,[K.daily]:days,[v1]:'old'};
  // The second one does not fit: the first is put back, and so is the place for what was.
  let store=shelf(before,{room:note([mine,days]).length+big+days.length+3+100});
  assert.deepEqual(B.restore(store,got,now),{ok:false,error:B.errors.store});
  assert.deepEqual(store.items(),before);assert.ok(store.writes>=3);
  // There was no diary yet: there is none afterwards either.
  store=shelf({[K.campaign]:mine},{room:note([mine,null]).length+big+100});
  assert.equal(B.restore(store,got,now).ok,false);assert.deepEqual(store.items(),{[K.campaign]:mine});
  // Nor a game: a page that was never played has nothing afterwards.
  store=shelf({},{room:note([null,null]).length+big+100});assert.equal(B.restore(store,got,now).ok,false);assert.deepEqual(store.items(),{});
  // Nothing fits, or the browser keeps nothing at all (a sandboxed frame).
  store=shelf(before,{room:mine.length+days.length+3});assert.equal(B.restore(store,got,now).ok,false);assert.deepEqual(store.items(),before);
  store=shelf(before,{room:0});assert.deepEqual(B.restore(store,got,now),{ok:false,error:B.errors.store});assert.deepEqual(store.items(),before);
  store=shelf({[K.campaign]:mine},{deaf:true});assert.deepEqual(B.restore(store,got,now),{ok:false,error:B.errors.store});assert.equal(store.writes,0);
  for(const s of [shelf({[v1]:'old'},{room:big+100}),shelf({[v1]:'old'})]){B.restore(s,got,now);assert.equal(s.items()[v1],'old');assert.ok(!s.asked.includes(v1));}
  // What an earlier restore replaced is there again when the next one fails.
  const older=JSON.stringify({v:1,at:1,campaign:'{"older":1}',daily:null});
  store=shelf({...before,[K.before]:older},{room:3+note([mine,days],older).length+big+days.length+50});
  assert.equal(B.restore(store,got,now).ok,false);assert.deepEqual(store.items(),{...before,[K.before]:older});
  // Only the note is written, and then the browser takes nothing more, not even a removal: both games are as they
  // were, which is what is said. The note is taken away when the browser next lets it.
  store=shelf(before,{first:true});
  assert.deepEqual(B.restore(store,got,now),{ok:false,error:B.errors.store});
  assert.deepEqual({...store.items(),[K.before]:0},{...before,[K.before]:0});assert.equal(B.kept(store),null);
  store=shelf(store.items());assert.equal(B.settle(store),true);assert.deepEqual(store.items(),before);
  // The store stops taking anything after so many writes (Codex). Whichever write it is, the game that was here and
  // what the restore before it replaced both lie somewhere, and the next page puts everything as it was.
  store=shelf({[K.campaign]:mine,[K.daily]:days});assert.deepEqual(B.restore(store,got,now),{ok:true});const full=store.items();
  const first=B.unpack(B.former(store,tools).text,tools);assert.equal(first.ok,true,first.error);
  for(const takes of [0,1,2,3]){
    const s=shelf(full,{takes}),r=B.restore(s,first,now+5);
    assert.equal(r.ok,false,`${takes} writes`);assert.equal(r.error,takes<2?B.errors.store:B.errors.torn,`${takes} writes`);
    // Undo still offers the game that was here first, with its diary.
    assert.equal(B.kept(s).campaign,mine,`${takes} writes`);assert.equal(B.kept(s).daily,days,`${takes} writes`);assert.equal(B.kept(s).at,now);
    if(!takes)assert.deepEqual(s.items(),full);
    // Left under way, it is known to be, and is no restore to take back by itself. The page saves nothing until it is settled.
    assert.equal(B.pending(s),takes>0,`${takes} writes`);assert.equal(B.untouched(s),!takes);
    const next=shelf(s.items());assert.equal(B.settle(next),true);assert.deepEqual(next.items(),full,`${takes} writes`);
    // And a browser that still takes nothing loses nothing by being asked.
    const dead=shelf(s.items(),{takes:0}),was=dead.items();B.settle(dead);B.shown(dead);B.undo(dead);assert.deepEqual(dead.items(),was,`${takes} writes`);
  }
  {const s=shelf(full,{takes:4});assert.deepEqual(B.restore(s,first,now+5),{ok:true});assert.equal(s.items()[K.campaign],JSON.stringify(first.campaign));assert.equal(B.kept(s).campaign,full[K.campaign]);}
  // A restore under way is not built upon: it is taken back first, and where that can not be done nothing is begun.
  {const s=shelf({[K.campaign]:'new',[K.daily]:days,[K.before]:note([mine,days],older)},{takes:0});assert.deepEqual(B.restore(s,got,now),{ok:false,error:B.errors.store});assert.equal(s.items()[K.before],note([mine,days],older));}
  {const s=shelf({[K.campaign]:'new',[K.daily]:days,[K.before]:note([mine,days],older)});assert.deepEqual(B.restore(s,got,now),{ok:true});assert.equal(B.kept(s).campaign,mine);}
  // settle: the page closed in the middle. The two as the note has them, and its place as it was before.
  store=shelf({[K.campaign]:'new',[K.daily]:'new too',[K.before]:note([mine,days],older),[v1]:'old'});
  assert.equal(B.kept(store).campaign,'{"older":1}');assert.equal(B.settle(store),true);assert.deepEqual(store.items(),{...before,[K.before]:older});
  store=shelf({[K.campaign]:'new',[K.before]:note([null,null])});assert.equal(B.settle(store),true);assert.deepEqual(store.items(),{});
  assert.equal(B.pending(store),false);assert.equal(B.pending(shelf({})),false);
  // A browser that keeps nothing has no restore under way: the game starts there as it always did.
  assert.equal(B.pending(null),false);assert.equal(B.pending(shelf({},{deaf:true})),false);assert.equal(B.kept(null),null);assert.equal(B.untouched(null),false);
  // Nothing under way: nothing is written.
  store=shelf({...before,[K.before]:older});assert.equal(B.settle(store),true);assert.equal(store.writes,0);assert.equal(B.settle(shelf(before)),true);
  assert.equal(B.settle(shelf({},{deaf:true})),false);assert.equal(B.settle(null),false);
  for(const t of ['','null','[]','{nope','{"v":1,"older":7,"campaign":7}'])assert.equal(typeof B.settle(shelf({...before,[K.before]:t})),'boolean',t);
  // Nothing that is there is taken away to make room: each of the old ones only fits beside the other old one.
  const fat='x'.repeat(big),thin='y';
  for(const [a,b] of [[fat,thin],[thin,fat]]){
    const pending=note([a,b]);store=shelf({[K.campaign]:b,[K.daily]:a,[K.before]:pending},{room:pending.length+big+10});
    assert.equal(B.settle(store),true);assert.deepEqual(store.items(),{[K.campaign]:a,[K.daily]:b});
  }
});
test('a restore can be taken back, by the page and by the player',()=>{
  const {campaign,diary}=career(),got=B.unpack(B.write(B.pack(campaign,diary,now)),tools),K=B.keys;
  const mine=R.fresh();R.deal(mine);fought(mine,1);const had=JSON.stringify(mend(copy(mine))),days=JSON.stringify(D.empty());
  let store=shelf({[K.campaign]:had,[K.daily]:days,[v1]:'old'});
  assert.equal(B.kept(store),null);assert.equal(B.former(store),null);assert.equal(B.undo(store),false);
  assert.deepEqual(B.restore(store,got,now),{ok:true});
  // The page that follows says it once.
  assert.equal(B.kept(store).fresh,true);B.shown(store);assert.equal(B.kept(store).fresh,undefined);B.shown(store);assert.equal(B.kept(store).campaign,had);
  // Nothing saved since: the two lie there as the restore wrote them, whatever the note has been told meanwhile.
  // One letter of either saved again, and something may have been played.
  assert.equal(B.untouched(store),true);assert.equal(B.pending(store),false);
  for(const k of [K.campaign,K.daily]){const s=shelf(store.items());s.setItem(k,s.getItem(k).replace('"scrap":','"scrap": '));assert.equal(B.untouched(s),false,k);}
  {const s=shelf(store.items());s.removeItem(K.daily);assert.equal(B.untouched(s),false);const x=JSON.parse(store.getItem(K.before));delete x.to;s.setItem(K.before,JSON.stringify(x));assert.equal(B.untouched(s),false);}
  assert.equal(B.untouched(shelf({[K.campaign]:had,[K.daily]:days})),false);assert.equal(B.untouched(null),false);assert.equal(B.untouched(shelf({},{deaf:true})),false);
  // By the player: what was replaced is a backup like any other, read and compared the same way.
  const was=B.former(store,tools);assert.equal(was.at,now);const again=B.unpack(was.text,tools);
  assert.equal(again.ok,true,again.error);assert.equal(again.at,now);assert.deepEqual(copy(again.campaign),copy(mend(JSON.parse(had))));
  assert.deepEqual(B.restore(store,again,now+5),{ok:true});assert.deepEqual(copy(loaded(store).campaign),copy(mend(JSON.parse(had))));
  // And that can be taken back in its turn: what the first restore brought.
  assert.deepEqual(copy(B.unpack(B.former(store,tools).text,tools).campaign),copy(got.campaign));assert.equal(store.items()[v1],'old');assert.ok(!store.asked.includes(v1));
  // By the page, when the restored game can not be shown: the two are as they were, and the next page is told.
  store=shelf({[K.campaign]:had,[K.daily]:days,[v1]:'old'});B.restore(store,got,now);
  assert.equal(B.undo(store),true);assert.deepEqual(store.items(),{[K.campaign]:had,[K.daily]:days,[K.before]:'{"v":1,"failed":true}',[v1]:'old'});
  assert.deepEqual(B.kept(store),{v:1,failed:true});assert.equal(B.former(store),null);assert.equal(B.undo(store),false,'not twice');
  B.forget(store);assert.equal(B.kept(store),null);assert.deepEqual(store.items(),{[K.campaign]:had,[K.daily]:days,[v1]:'old'});
  // Where nothing had been played there is nothing afterwards, and nothing for the player to ask back.
  store=shelf({[v1]:'old'});B.restore(store,got,now);assert.equal(B.former(store),null);assert.equal(B.undo(store),true);
  assert.deepEqual(store.items(),{[K.before]:'{"v":1,"failed":true}',[v1]:'old'});
  // The kept copy stays until both are seen to lie there again (Codex). The game is written and then nothing more:
  // one is back, the other not, and what was here can still be asked for.
  store=shelf({[K.campaign]:had,[K.daily]:days});B.restore(store,got,now);const full=store.items();
  const stuck=shelf(full,{takes:1});assert.equal(B.undo(stuck),false);assert.equal(B.kept(stuck).campaign,had);assert.equal(B.kept(stuck).daily,days);
  // The browser fails once while it is read back: nothing is certain, so nothing is dropped. The next try does it.
  for(const n of [1,2,3,4,5,6]){
    const s=shelf(full);s.trip(n);const went=B.undo(s);
    // Read before it is written: that is tried once more. Read back afterwards: nothing is said to be so.
    assert.equal(went,n===3||n===4,`read ${n}`);if(!went){assert.equal(B.kept(s).campaign,had,`read ${n}`);assert.equal(B.undo(s),true);}
    assert.deepEqual(s.items(),{[K.campaign]:had,[K.daily]:days,[K.before]:'{"v":1,"failed":true}'});
  }
  // What was here is put right as the game would have, before it is offered: one from before the records.
  const old=JSON.parse(had);delete old.records;delete old.run;
  store=shelf({[K.campaign]:JSON.stringify(old),[K.daily]:days});B.restore(store,got,now);
  const raw=B.former(store);assert.equal(B.unpack(raw.text,tools).ok,false);const right=B.unpack(B.former(store,tools).text,tools);assert.equal(right.ok,true,right.error);
  assert.equal(B.former(store,{mend(){throw new Error('no');},read:D.read}),null);
  // A place that holds something else is nothing. Nor is a browser without any storage at all.
  assert.equal(B.kept(null),null);assert.equal(B.undo(null),false);assert.equal(B.former(null,tools),null);B.forget(null);B.shown(null);
  assert.deepEqual(B.restore(null,got,now),{ok:false,error:B.errors.store});
  for(const t of ['','null','[]','{"v":2}','{nope','7'])assert.equal(B.kept(shelf({[K.before]:t})),null,t);
  assert.equal(B.kept(shelf({},{deaf:true})),null);assert.equal(B.undo(shelf({},{deaf:true})),false);B.forget(shelf({},{deaf:true}));B.shown(shelf({},{deaf:true}));
});

test('no backup is read in the middle of a war',()=>{
  const g=R.fresh(),run=R.fresh({daily:day}),book=(game=null)=>({...D.empty(),game});
  // Nothing fought yet, as on a new device: nothing is held.
  assert.equal(B.held(g,book()),null);assert.equal(B.held(g,book(run)),null);assert.equal(B.held(g,undefined),null);
  // From the first battle until the war is over, and that is what a new game counts as one given up.
  g.battle=1;assert.equal(B.held(g,book()),'war');
  const games=g.records.games??0,next=R.anew(g);assert.equal(next.records.games,games+1);assert.equal(B.held(next,book()),null);
  R.end(g,3,'Hammer',40);assert.ok(g.over);assert.equal(B.held(g,book()),null);
  // The daily run is a war as well, and the player's own goes first.
  run.battle=2;assert.equal(B.held(next,book(run)),'daily');assert.equal(B.held({...next,battle:4},book(run)),'war');
  run.over={n:2};assert.equal(B.held(next,book(run)),null);
  // Each of them says where the war is ended.
  for(const k of ['war','away'])assert.match(B.holds[k],/New game, in the menu\.$/);for(const k of ['daily','old'])assert.match(B.holds[k],/Daily run, in the menu\.$/);
  assert.equal(Object.keys(B.holds).length,4);
});
test('the file is named after the day it was made',()=>{
  assert.match(B.fileName(now),/^armada-fleet-backup-2026-12-(29|30)\.json$/);
  const d=new Date(2027,0,5,9,30);assert.equal(B.fileName(d.getTime()),'armada-fleet-backup-2027-01-05.json');
  assert.match(B.fileName(),/^armada-fleet-backup-\d{4}-\d\d-\d\d\.json$/);
});

test('reset all takes everything the game kept, and nothing else at the address',()=>{
  const g=fought(R.fresh(),3),others={[v1]:'{"v":1,"fleet":"of the first version"}','armada-look':'classic','armada-fleet':'x','armada-fleet-deck-10':'x','wreckage-save':'{}',theme:'dark'};
  const mine={[B.keys.campaign]:JSON.stringify(g),[B.keys.daily]:JSON.stringify(D.empty()),[B.keys.before]:'{}',[`${B.keys.campaign}-broken`]:'{',[`${B.keys.daily}-broken`]:'{'};
  const store=shelf({...others,...mine});
  assert.equal(B.erase(store),true);assert.deepEqual(store.items(),others);
  // The others were not even asked for.
  assert.ok(store.asked.every(k=>k in mine),store.asked.join());
  // Again, on a shelf with nothing of the game on it.
  assert.equal(B.erase(store),true);assert.deepEqual(store.items(),others);
});
test('reset all knows every key the game writes',async()=>{
  const {readFileSync,readdirSync}=await import('node:fs'),at=new URL('../src/fleet/',import.meta.url),used=new Set();
  for(const f of readdirSync(at).filter(f=>f.endsWith('.js')))for(const [,k] of readFileSync(new URL(f,at),'utf8').matchAll(/['"`](armada-fleet-[a-z]+-\d+)['"`]/g))used.add(k);
  assert.deepEqual([...used].sort(),Object.values(B.keys).sort());
  // And only game.js and backup.js keep anything, under those names.
  for(const f of readdirSync(at).filter(f=>f.endsWith('.js')&&!['game.js','backup.js'].includes(f)))assert.ok(!/\b(localStorage|sessionStorage|indexedDB)\b/.test(readFileSync(new URL(f,at),'utf8').replace(/\/\/.*$/gm,'')),f);
  const game=readFileSync(new URL('game.js',at),'utf8');
  for(const [,k] of game.matchAll(/localStorage\.setItem\(([^,]+),/g))assert.ok(['key','dayKey',"key+'-broken'","dayKey+'-broken'"].includes(k),k);
});
// In the installed app on Android, 100dvh is 56 px too much after a reload, and stays so: the buttons lay below the screen.
test('the game is as high as what is seen, also after a reload',async()=>{
  const {readFileSync}=await import('node:fs'),css=readFileSync(new URL('../src/fleet/fleet.css',import.meta.url),'utf8');
  assert.ok(!/\d(dvh|lvh)/.test(css));assert.match(css,/#fleet\{[^}]*height:100svh/);
  // What lies at the bottom goes by the game's own edge, and not by the browser's.
  for(const [,rule] of css.matchAll(/([^{}]*\{[^{}]*position:fixed[^{}]*)\}/g))assert.ok(!/[;{]bottom:/.test(rule),rule.slice(0,80));
});
test('a browser that will not let go says so, and an unfinished restore does not come back',()=>{
  const g=fought(R.fresh(),2),full={[B.keys.campaign]:JSON.stringify(g),[B.keys.daily]:JSON.stringify(D.empty())};
  assert.equal(B.erase(null),false);assert.equal(B.erase({...shelf(full),removeItem(){}}),false);assert.equal(B.erase({...shelf(full),removeItem(){throw new Error('SecurityError');}}),false);
  // A restore that broke off leaves a note of what lay there: with the note left it would be put back.
  const store=shelf(full,{takes:1});B.restore(store,{campaign:R.fresh(),daily:D.empty()},now);
  assert.equal(B.erase(store),true);assert.equal(B.pending(store),false);B.settle(store);assert.deepEqual(store.items(),{});
});
