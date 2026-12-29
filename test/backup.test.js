import test from 'node:test';
import assert from 'node:assert/strict';
import * as B from '../src/fleet/backup.js';
import * as D from '../src/fleet/daily.js';
import * as R from '../src/fleet/rules.js';
import * as M from '../src/fleet/realm.js';
import * as T from '../src/fleet/tree.js';
import {fell,tally} from '../src/fleet/finds.js';
import {cards} from '../src/fleet/cards.js';
import {fight} from '../src/fleet/combat.js';
import {log} from '../src/fleet/career.js';

const copy=x=>JSON.parse(JSON.stringify(x)),now=Date.parse('2026-12-29T21:15:00Z'),day='2026-12-29',v1='armada-fleet-1';
// As game.js reads the two saved games when the page loads.
const mend=x=>{const m=R.mend(x);if(m.was?.fit&&!R.open(m))R.settled(m);return m;},tools={mend,read:D.read,now};
const loaded=store=>({campaign:mend(JSON.parse(store.getItem(B.keys.campaign))),daily:D.read(store.getItem(B.keys.daily),mend)});
// localStorage, and everything that was asked of it.
// room: how many characters it holds.
function shelf(items={},{room=Infinity,deaf=false}={}){
  const m=new Map(Object.entries(items)),asked=[],size=()=>[...m.values()].reduce((n,v)=>n+v.length,0);let writes=0;
  return {asked,size,get writes(){return writes;},items:()=>Object.fromEntries(m),
    getItem(k){asked.push(k);if(deaf)throw new Error('SecurityError');return m.has(k)?m.get(k):null;},
    setItem(k,v){asked.push(k);writes++;if(deaf||size()-(m.get(k)?.length??0)+String(v).length>room)throw new Error('QuotaExceededError');m.set(k,String(v));},
    removeItem(k){asked.push(k);m.delete(k);}};
}
// Some battles of a war, all won, with the prizes taken.
function fought(g,battles){
  R.deal(g);
  for(let i=0;i<battles;i++){
    R.auto(g);M.realm(g);const to=M.open(g.map).find(j=>M.guardAt(g.map,j));if(to===undefined)break;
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
  g.records.tree={cores:37,at:{pack:3,wall:2,ion:1}};g.records.light='jade';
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
  assert.deepEqual(B.restore(store,got),{ok:true});
  const back=loaded(store);
  // As if the page had been loaded again on the first device.
  assert.deepEqual(copy(back.campaign),copy(mend(copy(campaign))));
  assert.deepEqual(copy(back.daily),copy(D.read(JSON.stringify(diary),mend)));
  const rec=back.campaign.records;
  assert.deepEqual(rec.tree,{cores:campaign.records.tree.cores,at:{pack:3,wall:2,ion:1}});
  assert.deepEqual(rec.felled,{hammer:1,eclipse:1});assert.equal(rec.light,'jade');assert.deepEqual(rec.won,{home:3});
  assert.equal(rec.games,1);assert.equal(rec.history.length,1);assert.ok(rec.fights>=5&&rec.wins===rec.fights);
  assert.equal(back.campaign.blueprint,'pack');assert.equal(back.campaign.danger,1);assert.ok(back.campaign.battle>0&&back.campaign.map?.cells.length);
  assert.deepEqual(back.campaign.cards,campaign.cards);assert.deepEqual(back.campaign.hand,campaign.hand);
  assert.equal(back.daily.on,true);assert.equal(back.daily.game.daily,day);assert.equal(back.daily.game.battle,diary.game.battle);
  assert.deepEqual(Object.keys(back.daily.days),['2026-12-27','2026-12-28',day]);assert.deepEqual(back.daily.days['2026-12-27'],diary.days['2026-12-27']);
  // What lies beside the two saved games is not touched, nor even looked at.
  assert.equal(store.items()[v1],'{"v":1,"old":true}');assert.equal(store.items()['something-else'],'x');
  assert.deepEqual([...new Set(store.asked)].sort(),[B.keys.daily,B.keys.campaign].sort());
  assert.equal(B.keys.campaign,'armada-fleet-deck-1');assert.equal(B.keys.daily,'armada-fleet-daily-1');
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
  assert.deepEqual({...none,finds:0,whole:0},{games:0,fights:0,wins:0,rank:'Ensign',xp:0,war:'A new war',found:0,finds:0,steps:0,whole:0,cores:0,days:0,dailyWon:0});
  const over=R.fresh();R.deal(over);over.battle=over.best=3;R.end(over,3,'The Hammer',.3);assert.equal(B.describe(over,D.empty(),now).war,'War lost');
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
    // The player's own war is never a daily run.
    [change(x=>{x.campaign=x.daily.game;}),E.game],[change(x=>{x.campaign.daily=day;}),E.game],
    [change(x=>{delete x.daily;}),E.daily],[change(x=>{x.daily=null;}),E.daily],[change(x=>{x.daily=[];}),E.daily],[change(x=>{x.daily.v=2;}),E.daily],
    [change(x=>{x.daily.days=[];}),E.daily],[change(x=>{x.daily.days.tomorrow={tries:1};}),E.daily],[change(x=>{x.daily.days[day]=3;}),E.daily],
    [change(x=>{x.daily.on='yes';}),E.daily],[change(x=>{x.daily.game='run';}),E.daily],
    // A run that would be dropped without a word is a damaged backup.
    [change(x=>{x.daily.game.daily='some day';}),E.daily],[change(x=>{delete x.daily.game.flag;}),E.daily],[change(x=>{x.daily.game.v=3;}),E.daily],[change(x=>{x.daily.game.admiral='nobody';}),E.daily],
    // Nothing that could become a part of the page.
    [change(x=>{x.campaign.over={by:'<img src=x onerror=alert(1)>'};}),E.unsafe],[change(x=>{x.campaign.map.cells[0].name='Ox<b>ide';}),E.unsafe],
    [change(x=>{x.campaign.records['<script>']=1;}),E.unsafe],[change(x=>{x.daily.game.seen['a>b']=true;}),E.unsafe],[change(x=>{x.note='</title>';}),E.unsafe],
    [text.replace('"records":{','"records":{"__proto__":{"all":true},'),E.unsafe],[text.replace('"records":{','"records":{"constructor":{"prototype":{}},'),E.unsafe],
    [change(x=>{let d=x.campaign.seen;for(let i=0;i<60;i++)d=d.deeper={};}),E.unsafe],
    [text.replace('{',`{"pad":"${'x'.repeat(B.limit)}",`),E.large]
  ];
  const mine=JSON.stringify(R.fresh());
  for(const [t,why] of cases){
    const got=B.unpack(t,tools),label=String(t).slice(0,70);
    assert.deepEqual(got,{ok:false,error:why},label);
  }
  // game.js only goes on to restore after ok, so the saved game is as it was.
  const store=shelf({[B.keys.campaign]:mine,[v1]:'old'});
  for(const [t] of cases){const got=B.unpack(t,tools);if(got.ok)B.restore(store,got);}
  assert.equal(store.writes,0);assert.deepEqual(store.items(),{[B.keys.campaign]:mine,[v1]:'old'});
  // Every reason is a sentence of its own, in plain words.
  const said=Object.values(E);assert.equal(new Set(said).size,said.length);for(const s of said)assert.match(s,/^[A-Z][^<>{}]+\.$/);
  // And the good one is still good.
  assert.equal(B.unpack(text,tools).ok,true);assert.equal(B.unpack(`\n  ${text}\n`,tools).ok,true);
  assert.equal(B.unpack(change(x=>{x.someday={more:true};}),tools).ok,true,'what a later version adds beside them is passed over');
});

test('rules that can not make sense of a game refuse it',()=>{
  const {campaign,diary}=career(),text=B.write(B.pack(campaign,diary,now));
  assert.deepEqual(B.unpack(text,{...tools,mend(){throw new Error('no');}}),{ok:false,error:B.errors.game});
  assert.deepEqual(B.unpack(text,{...tools,mend:()=>null}),{ok:false,error:B.errors.game});
  assert.deepEqual(B.unpack(text,{...tools,read(){throw new Error('no');}}),{ok:false,error:B.errors.daily});
  assert.deepEqual(B.unpack(text,{...tools,read:()=>null}),{ok:false,error:B.errors.daily});
  // What mend would have to guess at is taken as the rules leave it.
  const odd=JSON.parse(text);odd.campaign.cards.push({id:99999,kind:'dreadnought of tomorrow',level:3});odd.campaign.hand.push(99999);odd.campaign.records.tree.at.pack=17;
  const got=B.unpack(JSON.stringify(odd),tools);
  assert.equal(got.ok,true);assert.ok(!got.campaign.cards.some(c=>c.id===99999)&&!got.campaign.hand.includes(99999));assert.equal(got.campaign.records.tree.at.pack,T.steps);
});

test('both saved games are written, or neither',()=>{
  const {campaign,diary}=career(),got=B.unpack(B.write(B.pack(campaign,diary,now)),tools);
  const mine=JSON.stringify(R.fresh()),days=JSON.stringify(D.empty());
  const big=JSON.stringify(got.campaign).length,small=mine.length+days.length+3;
  assert.ok(big>mine.length+200&&JSON.stringify(got.daily).length>200);
  // The second one does not fit: the first is put back.
  let store=shelf({[B.keys.campaign]:mine,[B.keys.daily]:days,[v1]:'old'},{room:big+days.length+3+100});
  assert.deepEqual(B.restore(store,got),{ok:false,error:B.errors.store});
  assert.deepEqual(store.items(),{[B.keys.campaign]:mine,[B.keys.daily]:days,[v1]:'old'});assert.ok(store.writes>=3);
  // There was no diary yet: there is none afterwards either.
  store=shelf({[B.keys.campaign]:mine},{room:big+100});
  assert.equal(B.restore(store,got).ok,false);assert.deepEqual(store.items(),{[B.keys.campaign]:mine});
  // Nor a game: a page that was never played has nothing afterwards.
  store=shelf({},{room:big+100});assert.equal(B.restore(store,got).ok,false);assert.deepEqual(store.items(),{});
  // Nothing fits, or the browser keeps nothing at all (a sandboxed frame).
  store=shelf({[B.keys.campaign]:mine,[B.keys.daily]:days,[v1]:'old'},{room:small});assert.equal(B.restore(store,got).ok,false);assert.deepEqual(store.items(),{[B.keys.campaign]:mine,[B.keys.daily]:days,[v1]:'old'});
  store=shelf({[B.keys.campaign]:mine},{deaf:true});assert.deepEqual(B.restore(store,got),{ok:false,error:B.errors.store});assert.equal(store.writes,0);
  for(const s of [shelf({[v1]:'old'},{room:big+100}),shelf({[v1]:'old'})]){B.restore(s,got);assert.equal(s.items()[v1],'old');assert.ok(!s.asked.includes(v1));}
});

test('the file is named after the day it was made',()=>{
  assert.match(B.fileName(now),/^armada-fleet-backup-2026-12-(29|30)\.json$/);
  const d=new Date(2027,0,5,9,30);assert.equal(B.fileName(d.getTime()),'armada-fleet-backup-2027-01-05.json');
  assert.match(B.fileName(),/^armada-fleet-backup-\d{4}-\d\d-\d\d\.json$/);
});
