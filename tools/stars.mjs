// What the stars of the tech tree are worth in a battle: how much stronger an
// enemy the same fleet beats with a star lit, in percent (as tools/finds.mjs
// says it for a module). Each star in a deck built for its constellation and
// in a mixed one, then whole constellations and the whole chart.
//   node tools/stars.mjs [level] [names]   names: stars or constellations, with commas (sums: only the sums)
// Stars that work between the battles (scrap, prices, command) are not here:
// tools/campaign.mjs with TREE= plays whole wars with them.
import * as R from '../src/fleet/rules.js';
import * as T from '../src/fleet/tree.js';
import {fight,dice} from '../src/fleet/combat.js';
import {enemyFleet,suits} from '../src/fleet/cards.js';
const level=+(process.argv[2]??4),only=process.argv[3]?.split(','),mean=l=>l.reduce((a,b)=>a+b,0)/l.length;
const s=(kind,modules=[])=>({kind,level,modules:modules.map(kind=>({kind,level}))}),foes=[4,9,16,22];
const fleet=(o)=>({...R.me,combos:true,hull:1.1,doctrines:[],flag:s('flagship',o.flag??['armour']),front:o.front,back:o.back??[],wings:o.wings??[]});
// A deck for each way to play, with enough of its cards for the first step, and a mixed one.
const decks={
  mixed:fleet({front:[s('cruiser',['rail']),s('cruiser',['armour']),s('battleship',['rail'])],back:[s('destroyer',['ion']),s('cruiser',['torpedo'])],wings:[s('bombers'),s('fighters')]}),
  pack:fleet({front:[s('destroyer',['packlink']),s('destroyer',['rail']),s('destroyer',['engines']),s('cruiser',['armour'])],back:[s('destroyer',['ion']),s('destroyer')]}),
  carrier:fleet({front:[s('cruiser',['rail']),s('battleship',['armour'])],back:[s('carrier',['hangar'])],wings:[s('fighters',['pathfinder']),s('bombers',['busters'])]}),
  siege:fleet({flag:['armour','torpedo'],front:[s('cruiser'),s('battleship',['driver','longshot'])],back:[s('cruiser',['torpedo']),s('cruiser',['torpedo'])],wings:[s('bombers')]}),
  ghost:fleet({front:[s('cruiser'),s('battleship',['lance','scope'])],back:[s('cruiser',['cloak','lance']),s('cruiser',['cloak'])]}),
  ion:fleet({flag:['ion'],front:[s('cruiser',['ion']),s('cruiser',['stasis']),s('battleship',['rail'])],back:[s('destroyer',['ion']),s('cruiser',['arc'])]}),
  wall:fleet({flag:['shield'],front:[s('cruiser',['shield','reflector']),s('cruiser',['shield']),s('battleship',['shield'])],back:[s('cruiser',['torpedo'])]}),
  crew:fleet({flag:['repair'],front:[s('cruiser',['armour','control']),s('battleship',['repair'])],back:[s('medic',['armour']),s('cruiser',['repair'])]}),
  line:fleet({flag:['loader'],front:[s('battleship',['rail','gundeck']),s('battleship',['plating']),s('cruiser',['gundeck'])],back:[s('cruiser',['rail'])]}),
};
// Every one of them is a fleet the game lets you build: at most six module cards, each on a ship that takes it.
for(const [k,f] of Object.entries(decks)){
  const all=[f.flag,...f.front,...f.back,...f.wings],n=all.reduce((n,u)=>n+u.modules.length,0);
  if(n>6)throw Error(`${k}: ${n} modules, and a deck has six`);
  for(const u of all)for(const m of u.modules)if(!suits(m.kind,u.kind))throw Error(`${k}: ${m.kind} does not go on ${u.kind}`);
}
const even=(f,n)=>{let a=.2,b=40;for(let i=0;i<11;i++){const m=Math.sqrt(a*b);let w=0;for(let k=0;k<40;k++)w+=fight(f,enemyFleet(n,m),{rng:dice(k)}).winner===0;if(w>20)a=m;else b=m;}return 1+.3*(Math.sqrt(a*b)-1);};
// The stars of a list as they are when all of them are forged. A way to play that the tree opens is open in both fleets.
const tech=(ids,lit={})=>{const rec={tree:{v:2,cores:0,own:Object.fromEntries(ids.map(id=>[id,1])),lit}};T.tidy(rec);return T.tech(rec);};
// base: what is forged in both fleets (the star another one works with).
const gain=(deck,ids,lit,base=[])=>{const open=[...T.sealed.includes(deck)?[`${deck}.G`]:[],...base],none=foes.map(n=>even({...decks[deck],tech:tech(open,lit)},n)),f={...decks[deck],tech:tech([...open,...ids],lit)};return mean(foes.map((n,i)=>100*(even(f,n)/none[i]-1)));};
const fights=s=>s.fx&&Object.keys(s.fx).some(k=>!/^(start|scrap|cores|free|trade|upgrade|rebuild|repair|xp|command|open)\b/.test(k));
const show=(name,...n)=>console.log(name.padEnd(34),...n.map(x=>typeof x==='number'?x.toFixed(1).padStart(7):String(x).padStart(7)));
if(!only?.includes('sums')){
  show('star','own','mixed');
  for(const st of T.stars){
    if(!fights(st)||only&&!only.includes(st.id)&&!only.includes(st.style))continue;
    const home=st.style??T.order[+st.id.slice(1)]??'mixed',lit=st.group?{[st.group]:st.id}:st.with?{[T.star(st.with).group]:st.with}:{},base=st.with?[st.with]:[];
    // A third step is measured in a deck that has the cards for it, or it is nothing.
    show(`${st.id} ${st.name}`,gain(home,[st.id],lit,base),home==='mixed'?'':gain('mixed',[st.id],lit,base));
  }
}
if(!only||only.includes('sums')){
  console.log('\nwhole constellations, in their own deck and in the mixed one (first of two, own crown)');
  for(const k of T.order){const ids=T.stars.filter(s=>s.style===k).map(s=>s.id),lit={crown:`${k}.C`};show(k,gain(k,ids,lit),gain('mixed',ids,lit),'without crown',gain(k,ids.filter(id=>!id.endsWith('.C')),{}));}
  const all=T.stars.filter(s=>s.id!=='home').map(s=>s.id);
  console.log('\nthe whole chart');for(const k of Object.keys(decks))show(k,gain(k,all,T.order.includes(k)?{crown:`${k}.C`}:{}));
}
