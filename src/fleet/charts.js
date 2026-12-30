import {mixed} from './daily.js';
import {grounds,tasks} from './sites.js';

// Draws the map of an act. There used to be four maps, one for each act, and they
// were drawn by hand (Tobias, 30 December 2026: "it is terribly boring to play the
// same four or so over and over"). Now there are shapes, each with a way to be played,
// and everything else is drawn anew every time: how large it is, what is missing from
// it, where the places are and which way it is turned. No pictures here.
//
// A shape says which places of the grid there could be, across and down from 0 to 1.
// Then places are taken away, one at a time, for as long as the map keeps its
// promises (sound), until it has the size of its act. Rows are five wide at most:
// that is what a phone shows, and a map may be longer than the screen.
//   keep   whether there is anything there
//   home, boss   about where they are
//   say    what it means for whoever flies there
// Worked out with nothing that browsers round in ways of their own (hypot, **): the daily
// run is the same map for everybody.
const sq=x=>x*x,oval=(u,v,cu,cv,w,h)=>sq((u-cu)/w)+sq((v-cv)/h)<1;
export const shapes={
  open:{name:'Open reach',say:'Systems in every direction. Take the way you like',keep:()=>true,home:[.5,1],boss:[.5,0]},
  ring:{name:'The ring',say:'Nothing in the middle. Two long ways around',keep:(u,v)=>!oval(u,v,.5,.5,.34,.3),home:[.5,1],boss:[.5,0]},
  waist:{name:'The hourglass',say:'Everything passes the waist in the middle',keep:(u,v)=>Math.abs(u-.5)<.2+.95*Math.abs(v-.5),home:[.5,1],boss:[.5,0]},
  roads:{name:'Three roads',say:'Three roads and few crossings. Choose one early',keep:(u,v,{c,r,cross})=>c%2===0||cross.includes(r),home:[.5,1],boss:[.5,0]},
  coil:{name:'The coil',say:'The road winds. An elite holds the short cut',keep:(u,v,{r,c,walls})=>!walls.some(w=>w.r===r&&(w.left?c<w.to:c>4-w.to)),home:[0,1],boss:[.5,0],short:true},
  siege:{name:'The siege',say:'The boss sits in the middle of everything',keep:()=>true,home:[.5,1],boss:[.5,.4],far:3},
  crescent:{name:'The crescent',say:'You and the boss at the two ends of a bow',keep:(u,v)=>!(v>.38&&Math.abs(u-.5)<.16),home:[0,1],boss:[1,1]},
  shoals:{name:'The shoals',say:'Full of holes. Every step can be the wrong one',keep:(u,v,{r,c,odd})=>!((r+odd)%2===1&&(c+(r+odd>>1))%2===1),home:[.5,1],boss:[.5,0]},
  delta:{name:'The delta',say:'It opens up before you. The boss waits behind a broad front',keep:(u,v)=>Math.abs(u-.5)<.24+.5*(1-v),home:[.5,1],boss:[.5,0]},
  funnel:{name:'The funnel',say:'Room to grow at home, and a narrow door to the boss',keep:(u,v)=>Math.abs(u-.5)<.24+.5*v,home:[.5,1],boss:[.5,0]},
  march:{name:'The long march',say:'From one corner to the other',keep:(u,v)=>Math.abs(u-(1-v))<.52,home:[0,1],boss:[1,0]},
  gates:{name:'Twin gates',say:'Two halves that never touch. Jump gates join them',keep:(u,v,{r,split})=>r!==split,home:[.5,1],boss:[.5,0],pairs:2}
};
// How large each act is, and what there is in it. many: of what kind there are how
// many, the rest are battles. held: systems that give something for as long as they
// are yours (perks in realm.js). rest, back and raids as in realm.js.
//   far  how many steps there are at least between home and the boss
export const acts=[
  {rows:[6,7],size:[18,22],far:4,rest:[1,2],back:[1,1],raids:0,many:{elite:[2,2],yard:[1,1],dock:[1,1],trade:[1,1],wreck:[1,1],event:[2,3]},held:2},
  {rows:[8,8],size:[24,29],far:5,rest:[1,2],back:[1,1],raids:1,many:{elite:[3,4],yard:[1,1],dock:[1,1],trade:[1,2],wreck:[1,2],event:[3,4]},held:3},
  {rows:[9,9],size:[29,35],far:6,rest:[2,2],back:[1,1],raids:1,many:{elite:[4,5],yard:[1,2],dock:[1,2],trade:[2,2],wreck:[2,2],event:[3,5]},held:4},
  {rows:[5,6],size:[13,17],far:3,rest:[1,1],back:[1,1],raids:0,many:{elite:[2,3],yard:[1,1],dock:[1,1],trade:[1,1],event:[1,2]},held:2}
];
const wide=5;
// What touches what. Every second row lies half a system to the right.
const touching=l=>{
  const at=new Map(l.map((c,i)=>[c.r*9+c.c,i]));
  return l.map(({r,c,gate})=>[[r,c-1],[r,c+1],...[r-1,r+1].flatMap(q=>[[q,c],[q,c+(r%2?1:-1)]])].map(([q,d])=>d<0||d>8?undefined:at.get(q*9+d)).concat(gate??undefined).filter(k=>k!==undefined));
};
const reach=(next,from,shut=-1)=>{const d=next.map(()=>Infinity),q=[from];d[from]=0;for(const i of q)for(const k of next[i])if(k!==shut&&d[k]===Infinity){d[k]=d[i]+1;q.push(k);}return d;};
// What every map keeps, whatever is taken from it: all of it can be reached, there
// are two ways between home and the boss that share no system, and both have room
// around them. Nothing lies behind home, where the boss never flies, or behind the
// boss, where you do not.
function sound(l,home,boss,far){
  const next=touching(l),d=reach(next,home);if(d.some(x=>x===Infinity)||d[boss]<far||next[home].length<2||next[boss].length<2)return null;
  for(let i=0;i<l.length;i++)if(i!==home&&i!==boss&&reach(next,home,i)[boss]===Infinity)return null;
  for(const [i,from] of [[home,boss],[boss,home]])if(reach(next,from,i).some((x,k)=>k!==i&&x===Infinity))return null;
  return {next,d};
}
const whole=(rng,[a,b])=>a+Math.floor(rng()*(b-a+1));
// One try: the places there are, or null when the shape did not work out.
function lay(key,act,rng){
  const s=shapes[key],plan=acts[act],rows=whole(rng,plan.rows),size=whole(rng,plan.size);
  // What some shapes need: where the roads cross, the walls of a coil, the gap.
  const split=Math.floor(rows/2),cross=mixed(Array.from({length:rows-2},(_,i)=>i+1),rng).slice(0,rows>7?3:2).concat(0,rows-1),odd=rng()<.5?0:1;
  const walls=(rows>6?[2,rows-3]:[Math.floor(rows/2)]).map((r,i)=>({r,left:!!(i%2)===rng()<.5,to:3})),how={cross,walls,split,odd};
  if(walls[1])walls[1].left=!walls[0].left;
  let l=[];for(let r=0;r<rows;r++)for(let c=0;c<wide;c++){const u=(c+(r%2)/2)/(wide-.5),v=r/(rows-1);if(s.keep(u,v,{r,c,...how}))l.push({r,c,u,v});}
  // A door in the wall of a coil, for whoever dares.
  if(s.short)for(const w of walls)l.push({r:w.r,c:w.left?0:4,u:0,v:w.r/(rows-1),door:true});
  l.sort((a,b)=>a.r-b.r||a.c-b.c);
  const jitter=()=>(rng()-.5)*.5,near=([u,v],free)=>{const x=u+(u===.5?jitter():0);const off=c=>sq(c.u-x)+sq(1.7*(c.v-v));return l.filter(free).sort((a,b)=>off(a)-off(b))[0];};
  const home=near(s.home,()=>true),boss=near(s.boss,c=>c!==home);if(!home||!boss)return null;home.end=boss.end=true;
  if(s.pairs){
    // One gate on each side, twice. Those that belong together are not opposite.
    const side=k=>mixed(l.filter(c=>!c.end&&(k?c.r<split:c.r>split)&&Math.abs(c.r-split)<=(rows>6?3:2)),rng),a=side(0),b=side(1);
    const [a1]=a,a2=a.find(c=>Math.abs(c.c-a1.c)>1),[b1]=b,b2=b.find(c=>Math.abs(c.c-b1.c)>1);if(!a2||!b2)return null;
    a1.to=b1;b1.to=a1;a2.to=b2;b2.to=a2;for(const c of [a1,a2,b1,b2])c.end=true;
  }
  const check=l=>{for(const c of l)if(c.to)c.gate=l.indexOf(c.to);return sound(l,l.indexOf(home),l.indexOf(boss),Math.min(plan.far,s.far??9));};
  if(l.length<plan.size[0]-2||!check(l))return null;
  // Rather from the rim, so that the outline is another one every time.
  while(l.length>size){
    const next=touching(l),pick=mixed(l.filter(c=>!c.end&&!c.door),rng).map(c=>[next[l.indexOf(c)].length+(rng()-rng())*2.5,c]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
    let gone=false;
    for(const c of pick){const less=l.filter(x=>x!==c);if(check(less)){l=less;gone=true;break;}}
    if(!gone)break;
  }
  // On a large map a pair of gates can be a short cut.
  if(!s.pairs&&act>0&&act<3&&rng()<.35){
    const d=reach(touching(l),l.indexOf(home)),far=l.filter(c=>!c.end),a=mixed(far,rng).find(c=>d[l.indexOf(c)]===2),b=a&&mixed(far,rng).find(c=>d[l.indexOf(c)]>=4&&d[l.indexOf(c)]<d[l.indexOf(boss)]);
    if(b){a.to=b;b.to=a;if(!check(l)){delete a.to;delete b.to;delete a.gate;delete b.gate;}}
  }
  const ok=check(l);return ok&&l.length<=plan.size[1]+3?{l,home:l.indexOf(home),boss:l.indexOf(boss),...ok}:null;
}
// What is where. Places of one kind keep away from each other, and an elite stands
// where there is something to get past.
function fill({l,home,boss,next,d},act,rng){
  const plan=acts[act],kind=l.map(()=>null);kind[home]='home';kind[boss]='boss';
  const apart=i=>{const e=reach(next,i);return e;};
  const put=(k,ok,worth)=>{
    const list=kind.flatMap((x,i)=>x===null&&ok(i)?[i]:[]);if(!list.length)return null;
    const i=list.map(i=>[worth(i)+rng()*1.6,i]).sort((a,b)=>b[0]-a[0]||a[1]-b[1])[0][1];kind[i]=k;return i;
  };
  // The war begins next door, with a battle that is always won.
  let first=null;if(!act){first=put('fight',i=>d[i]===1,i=>-next[i].length*.1);}
  const door=l.findIndex(c=>c.door);if(door>=0&&kind[door]===null)kind[door]='elite';
  const same=(i,test)=>{const e=apart(i);return Math.min(4,...kind.flatMap((k,j)=>k&&test(k)?[e[j]]:[]));};
  const stop=k=>['yard','dock','trade','wreck','event'].includes(k);
  const many=Object.entries(plan.many).map(([k,range])=>[k,whole(rng,range)]);
  for(const [k,n] of many)for(let j=k==='elite'&&door>=0?1:0;j<n;j++){
    if(k==='elite')put(k,i=>d[i]>(act?1:2)&&next[i].length>1,i=>same(i,x=>x==='elite')*1.2+(next[boss].includes(i)?.8:0)+(next[i].length<4?.7:0));
    // Not everything that is free lies at the front door.
    else put(k,i=>d[i]>0&&(kind.filter((x,j)=>d[j]===1&&stop(x)).length<1||d[i]>1),i=>same(i,x=>x===k)*.9+same(i,stop)*.8-(next[boss].includes(i)?1:0));
  }
  for(let i=0;i<kind.length;i++)kind[i]??='fight';
  // At least two battles to choose between from the first round on.
  return {kind,first};
}
// The map of an act: {shape,plan,cells:[{r,c,kind,first,gate,hold}]}. not: shapes that
// were flown lately, rather: the ones the sector is known for.
export function chart(act,rng=Math.random,{not=[],rather=[],keys=Object.keys(shapes)}={}){
  // The last act is short, and these need room.
  const fits=keys.filter(k=>act<3||!['coil','gates','roads','ring'].includes(k)),fresh=fits.filter(k=>!not.includes(k));
  for(let n=0;;n++){
    const list=n<60&&fresh.length?fresh:n<120?fits:['open'],bag=list.flatMap(k=>rather.includes(k)?[k,k,k]:[k]),key=bag[Math.floor(rng()*bag.length)];
    const map=lay(key,act,rng);if(!map)continue;
    const {kind,first}=fill(map,act,rng),flip=rng()<.5,plan=acts[act],{l}=map;
    // At least two things to choose between from the first round on.
    if(map.next[map.home].filter(i=>kind[i]==='fight').length<1||kind.filter(k=>k==='elite').length<plan.many.elite[0])continue;
    // Mirrored for real: every second row lies half a system to the right, so to turn
    // the row around would change what touches what.
    const cells=l.map((c,i)=>({r:c.r,c:flip?wide-1-c.c-(c.r%2?1:0):c.c,kind:kind[i],first:i===first,...(c.gate!==undefined?{gate:c.gate}:{})}));
    // Close up to the corner. One row up, the rows that lay to the right do not.
    const top=Math.min(...cells.map(c=>c.r));for(const c of cells){if(top%2&&c.r%2)c.c++;c.r-=top;}
    const low=Math.min(...cells.map(c=>c.c));for(const c of cells)c.c-=low;
    // Sorted as they are read, which is also how the gates count.
    const order=cells.map((_,i)=>i).sort((a,b)=>cells[a].r-cells[b].r||cells[a].c-cells[b].c),to=new Map(order.map((i,k)=>[i,k]));
    const out=order.map(i=>({...cells[i],...(cells[i].gate!==undefined?{gate:to.get(cells[i].gate)}:{})}));
    return {shape:key,plan:{shape:key,rest:whole(rng,plan.rest),back:whole(rng,plan.back),raids:plan.raids},cells:out};
  }
}

// The ground of every system and what the battle there is about. Systems close to
// each other are never alike: whoever takes one and then the next has two battles
// that are won in different ways. The first map brings one thing at a time.
//   none, ground, task, both: how often a battle has it, by act
const mix=[[.14,.46,.4,0],[.08,.3,.32,.3],[.04,.24,.27,.45],[0,.25,.25,.5]];
export function strew(m,{near,far,sector:s,perks},rng){
  const {cells,i:act}=m,bag=(all,own)=>Object.keys(all).flatMap(k=>own?.includes(k)?[k,k,k,k]:[k]),G=bag(grounds,s.grounds),T=bag(tasks,s.tasks),one=l=>l[Math.floor(rng()*l.length)];
  // The battle that begins the war is a plain one, and those beside it know that.
  const has=cells.map(c=>c.first?{ground:'',task:''}:null);
  for(const i of mixed(cells.map((_,i)=>i),rng)){
    const c=cells[i];if(c.kind==='home')continue;
    if(c.kind==='boss'){if(s.lair)c.ground=s.lair;continue;}
    if(c.first)continue;
    const fights=c.kind==='fight'||c.kind==='elite',by=near(i),wide=new Set(by.flatMap(near));let best=null;
    const twin=o=>fights&&by.some(j=>j!==i&&(cells[j].kind==='fight'||cells[j].kind==='elite')&&has[j]&&has[j].ground===o.ground&&has[j].task===o.task);
    for(let k=0;k<7||k<40&&twin(best);k++){
      let x=rng(),w=0;while(w<3&&x>=mix[act][w])x-=mix[act][w++];
      // The first ones of all have a ground at most, and an elite is never plain.
      if(c.kind==='elite'&&!w)w=act?3:2;if(!act&&far[i]<2&&w>1)w=1;
      const o={ground:w===1||w===3||!fights&&rng()<.5?one(G):'',task:fights&&w>1?one(T):''};
      const like=j=>{const b=has[j];return !b||j===i?0:(b.ground===o.ground?o.ground?1.5:.8:0)+(b.task===o.task?o.task?2:.6:0)+(b.ground===o.ground&&b.task===o.task?3:0);};
      const bad=by.reduce((n,j)=>n+like(j),0)+[...wide].reduce((n,j)=>n+.35*like(j),0);
      if(!best||twin(best)&&!twin(o)||bad<best.bad&&(twin(best)||!twin(o)))best={...o,bad};
    }
    // No luck at all: the first thing that none of them has.
    if(twin(best))best=[...Object.keys(grounds).map(ground=>({ground,task:''})),...Object.keys(tasks).map(task=>({ground:'',task}))].find(o=>!twin(o));
    has[i]=best;if(best.ground)c.ground=best.ground;if(best.task)c.task=best.task;
  }
  // The systems that give something for as long as they are held, away from each other
  // and neither at the front door nor next to the boss.
  const kinds=mixed(perks,rng),got=[];
  for(let k=0;k<acts[act].held;k++){
    const list=cells.flatMap((c,i)=>c.kind==='fight'&&!c.perk&&!c.first&&far[i]>1?[i]:[]);if(!list.length)break;
    const gap=i=>Math.min(4,...got.map(j=>Math.sqrt(sq(cells[i].c+cells[i].r%2/2-cells[j].c-cells[j].r%2/2)+sq(cells[i].r-cells[j].r))));
    const i=list.map(i=>[gap(i)+rng()*1.5,i]).sort((a,b)=>b[0]-a[0]||a[1]-b[1])[0][1];cells[i].perk=kinds[k%kinds.length];got.push(i);
  }
}
