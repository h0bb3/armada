// Which cards the strongest fleets have in common. Many random fleets for the same
// command, with the same number of modules and the same levels, are measured by how
// strong an enemy each of them can beat. A card that is in most of the best tenth,
// and in few of the others, is the one everybody will play.
//   node tools/meta.mjs [fleets] [step in the war] [command]
import {cards,enemyFleet,suits} from '../src/fleet/cards.js';
import {odds} from '../src/fleet/combat.js';
// CARDS='{"gravity":{"n":35}}' tries other numbers.
for(const [k,v] of Object.entries(JSON.parse(process.env.CARDS??'{}')))Object.assign(cards[k],v);
const many=+(process.argv[2]??300),n=+(process.argv[3]??11),most=+(process.argv[4]??11),level=3;
const pick=l=>l[Math.floor(Math.random()*l.length)],all=k=>Object.keys(cards).filter(x=>cards[x].type==='module'&&suits(x,k)&&x!=='brain');
const load=k=>({kind:k,level,hurt:0,modules:Array.from({length:cards[k].slots??1},()=>pick(all(k))).map(kind=>({kind,level}))});
function draw(){
  const f={family:0,hull:1.1,flag:{...load('flagship')},front:[],back:[],wings:[]};let left=most;
  while(left>0){const k=pick(['destroyer','cruiser','battleship','medic','fighters','bombers'].filter(k=>cards[k].cost<=left));if(!k)break;
    const row=cards[k].type==='wing'?'wings':pick(['front','back']),full=row==='wings'?2:4;if(f[row].length>=full){if(f.front.length>=4&&f.back.length>=4)break;if(row==='wings'||Math.random()<.2)left-=1;continue;}
    f[row].push({...load(k),slot:f[row].length});left-=cards[k].cost;}
  return f;
}
const foes=[1,2,3].map(of=>x=>enemyFleet(n,x,{kind:'fight',of,pic:2})).concat(x=>enemyFleet(n,x,{kind:'elite',of:0,pic:2}));
const even=(m,f)=>{let a=-1.2,b=3.5;for(let i=0;i<7;i++){const x=(a+b)/2;if(odds(m,f(Math.max(.05,1+(Math.exp(x)-1)/.3)),10)>.5)a=x;else b=x;}return (a+b)/2;};
const list=Array.from({length:many},()=>{const f=draw();return {f,x:foes.reduce((s,e)=>s+even(f,e),0)/foes.length};}).sort((a,b)=>b.x-a.x);
const mean=l=>l.reduce((s,x)=>s+x,0)/l.length,top=list.slice(0,Math.ceil(many/10));
const has={};
for(const {f} of list){const s=new Set();for(const u of [f.flag,...f.front,...f.back,...f.wings]){if(u!==f.flag)s.add(u.kind);for(const m of u.modules)s.add(m.kind);}
  for(const m of f.flag.modules)s.add('flag '+m.kind);if(s.has('flag gravity')&&s.has('bombers'))s.add('HOLE + BOMBERS');if(s.has('flag gravity')&&f.wings.filter(w=>w.kind==='bombers').length>1)s.add('HOLE + 2 BOMBERS');f.has=s;for(const k of s)has[k]=1;}
const row=Object.keys(has).map(k=>{const w=list.filter(o=>o.f.has.has(k)),o=list.filter(o=>!o.f.has.has(k));return {k,gain:100*(Math.exp(mean(w.map(o=>o.x))-mean(o.map(o=>o.x)))-1),top:100*top.filter(o=>o.f.has.has(k)).length/top.length,all:100*w.length/many,n:w.length};}).filter(r=>r.n>=8).sort((a,b)=>b.gain-a.gain);
console.log(`step ${n}, ${most} command, ${many} fleets`);
for(const r of row)console.log(`${r.k.padEnd(18)} gain ${r.gain.toFixed(0).padStart(4)}%  in the best tenth ${r.top.toFixed(0).padStart(3)}%  in all ${r.all.toFixed(0).padStart(3)}%`);
