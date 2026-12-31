import {aboard,count,names,tier} from './combos.js';

// Where the admiral is going and how far they have come: the sectors with their
// bosses, the ranks with the flagship that grows, and the records. No pictures
// here either.

// A game is a war with an end: three acts of seven steps, each with a boss at the
// end, and then the last boss of all. An act is fought in one of the sectors that
// belong to it (g.route), so that two games are not the same. Whoever beats the
// last one has won.
//   sky  which system of systems.js it lies in
//   big  how much larger than a flagship the boss is
//   grounds, tasks (sites.js) and shapes (charts.js) that are common there, and
//   lair: the ground the boss waits on
export const legs=7;
export const sectors=[
  {name:'The Shallows',hue:'#8fb8ff',big:1.28,fights:['Pirate patrol','Corsairs','Shield wall','Carrier group','Scavengers','Drone runners'],elites:['Red Talon','Night raiders','The Press Gang'],boss:'The Hammer',
    sky:{seed:'shallows2'},grounds:['belt','dust'],tasks:['chase','waves'],shapes:['open','shoals']},
  {name:'Ember Gate',hue:'#ff9a5c',big:1.32,fights:['Storm coven','Glass choir','Hornets','Iron line','Fire eaters','Ash runners'],elites:['Cinder court','Ash widow','The Furnace'],boss:'The Eclipse',
    sky:{seed:'ember1'},grounds:['heat','storm'],tasks:['waves','fort'],shapes:['ring','coil'],lair:'heat'},
  {name:'Jade Reach',hue:'#6fe0c4',big:1.34,fights:['Frost scouts','Wolf pack','Mirror guard','Sky hunters','Quiet monks','Needle swarm'],elites:['Jade blades','The Gardener','Green mirror'],boss:'The Warden',
    sky:{seed:'jade'},grounds:['nebula','dust'],tasks:['escort','hunt'],shapes:['delta','crescent'],lair:'dust'},
  {name:'Violet Deep',hue:'#c79bff',big:1.36,fights:['Thunder kin','Crystal court','Locusts','The Bastion','Deep guns','No lights'],elites:['Violet twins','The Deep One','The Hush'],boss:'The Leviathan',
    sky:{seed:'violet3'},grounds:['storm','well'],tasks:['hold','hunt'],shapes:['coil','siege'],lair:'storm'},
  {name:'Pale Shore',hue:'#d6e6f5',big:1.38,fights:['Grave riders','Night pack','White glass','Black wings','The Undying','Splinter court'],elites:['Bone choir','Pale riders','Tomb guard'],boss:'The Executioner',
    sky:{seed:'pale3'},grounds:['narrow','mines'],tasks:['chase','hold'],shapes:['roads','waist'],lair:'narrow'},
  {name:'The Black Sun',hue:'#ff6a5e',big:1.42,fights:['Last storm','Silent choir','The Plague','Final wall','Eclipse choir','Comet riders'],elites:['Solar guard','The Hollow','The Maw'],boss:'The Devourer',
    sky:{seed:'blacksun'},grounds:['well','heat'],tasks:['fort','waves'],shapes:['siege','funnel'],lair:'well'},
  // These came with the campaign (docs/fleet-campaign.md).
  {name:'Amber Drift',hue:'#ffd27a',big:1.3,fights:['Toll keepers','Smugglers','Wreckers','Mine layers','Barge train','Quick hands'],elites:['The Collector','Gilded sons','Old salvage'],boss:'The Harvester',
    sky:{seed:'amber7'},grounds:['mines','belt'],tasks:['escort','chase'],shapes:['waist','roads'],lair:'belt'},
  {name:'Rose Veil',hue:'#ff9ac6',big:1.35,fights:['Petal guard','Thorn riders','Soft knives','Pollen','Dancing lights','The Gallery'],elites:['Rose knights','The Masque','Night garden'],boss:'The Mirage',
    sky:{seed:'rose8'},grounds:['nebula','dust'],tasks:['waves','chase'],shapes:['ring','gates'],lair:'nebula'},
  {name:'Iron Graves',hue:'#c3cf9c',big:1.38,fights:['Rust brothers','Chain gang','Grave robbers','Bell ringers','Carrion wings','Last convoy'],elites:['The Foundry','Iron widows','Nine graves'],boss:'The Regent',
    sky:{seed:'iron9'},grounds:['belt','mines'],tasks:['fort','escort'],shapes:['march','coil'],lair:'mines'},
  {name:'The White Throne',hue:'#ffe9ae',big:1.42,fights:['Palace guard','Heralds','Crown jewels','The Oath','White wings','Silent court'],elites:['The Swords','The Crowned','Last light'],boss:'The Sovereign',
    sky:{seed:'throne10'},grounds:['storm','narrow'],tasks:['hold','fort'],shapes:['delta','waist'],lair:'storm'}
];
export const sectorOf=n=>Math.floor(n/legs);
// Which sectors an act can be fought in.
export const acts=[[0,1,6],[2,3,7],[4,8],[5,9]],last=acts.length-1;
export const actOf=n=>Math.min(last,sectorOf(n));
export const plain=[0,2,4,5];
export const draft=(rng=Math.random)=>acts.map(l=>l[Math.floor(rng()*l.length)]);
// The sector of an act, in this game or as it is without one.
export const picAt=(g,act)=>g?.route?.[act]??plain[Math.min(last,act)];
export const sector=(i,pic=plain[Math.min(last,i)])=>({...sectors[pic],i,from:i*legs,title:sectors[pic].name,act:i<last?`Act ${i+1} of ${last}`:'The last battle',pic});
export const sectorIn=(g,n)=>sector(actOf(n),picAt(g,actOf(n)));
export const isBoss=n=>n%legs===legs-1;
export const farthest=n=>actOf(n)===last?'The last battle':`Act ${actOf(n)+1}, step ${n%legs+1} of ${legs}`;

// Every battle makes a name, a lost one too. A rank makes the flagship larger
// and tougher, and two of them give it another place for a module.
export const ranks=[
  {name:'Ensign',at:0},{name:'Lieutenant',at:200},{name:'Commander',at:450,pin:true},{name:'Captain',at:850,slot:true},{name:'Commodore',at:1400},
  {name:'Rear Admiral',at:2100},{name:'Vice Admiral',at:2900,slot:true},{name:'Admiral',at:3900},{name:'Fleet Admiral',at:5100},{name:'Grand Admiral',at:6500}
];
export const tougher=5; // percent of hull for every rank
export const rankOf=xp=>ranks.findLastIndex(r=>xp>=r.at);
export const slotsAt=rank=>ranks.slice(1,rank+1).filter(r=>r.slot).length;
// From this rank on one ship of the deck can be in every hand.
export const pinAt=rank=>ranks.slice(0,rank+1).some(r=>r.pin);
export const sizeAt=rank=>.84+.045*rank;
export const hullAt=rank=>1+tougher*rank/100;
export const progress=xp=>{const r=rankOf(xp),next=ranks[r+1];return next?(xp-ranks[r].at)/(next.at-ranks[r].at):1;};
// What a battle is worth: left is what is left of their flagship.
export const fame=(n,won,{whole=false,left=0,elite=false}={})=>won?100+(isBoss(n)?150:elite?75:0)+(whole?25:0):Math.round(20+40*(1-left));
// For a fleet that fought before there were ranks.
export const earned=steps=>Math.round(70*steps)+200*Math.floor(steps/legs);

// The records, and what went on in this sector. Gives what was beaten.
export function log(g,n,r){
  const won=r.winner===0,mine=r.units.filter(u=>!u.side&&u.row!=='flag'&&!u.guest),foes=r.units.filter(u=>u.side&&!u.wing&&u.hp<=0).length;
  const hit=Math.max(0,...r.marks.filter(m=>m.u.side&&m.dmg&&!m.site).map(m=>m.dmg)),fallen=mine.filter(u=>u.hp<=0).length,old={...g.records},rec=g.records;
  rec.streak=won?(old.streak??0)+1:0;rec.kills=(old.kills??0)+foes;rec.fights=(old.fights??0)+1;rec.wins=(old.wins??0)+won;
  const run=g.run??={fights:0,wins:0,kills:0};run.fights++;run.wins+=won;run.kills+=foes;
  // Count a synergy once per battle, before casualties change the board.
  if(r.fleets?.[0]){
    const active=count(aboard(r.fleets[0])),styles=run.styles??={};
    for(const k of names)if(tier(k,active[k]))styles[k]=(styles[k]??0)+1;
  }
  const beaten=[],best=(key,v,better)=>{if(old[key]===undefined||better(v,old[key])){rec[key]=v;if(old[key]!==undefined&&n>1)beaten.push({key,v,was:old[key]});}};
  if(won)best('fast',Math.round(r.t*10)/10,(a,b)=>a<b);
  if(hit)best('hit',hit,(a,b)=>a>b);
  if(won)best('run',rec.streak,(a,b)=>a>b&&a>2);
  const s=g.tour?.i===sectorOf(n)?g.tour:g.tour={i:sectorOf(n),from:n,fights:0,kills:0,fallen:0,score:{}};
  s.fights++;s.kills+=foes;s.fallen+=fallen;
  for(const [k,v] of Object.entries(r.score[0])){s.score[k]=Math.round((s.score[k]??0)+v);(run.score??={})[k]=Math.round((run.score[k]??0)+v);}
  // The very first battle costs nothing, so nobody was lost in it.
  return {beaten,whole:won&&mine.length>0&&(!fallen||!g.battle)};
}

// Each save keeps its own last twelve. Only Records reads both.
export const warLimit=12;
export const recentWars=(own,daily)=>[...(own?.history??[]),...(daily?.history??[])].sort((a,b)=>b.at-a.at).slice(0,warLimit);
const top=(scores,known)=>Object.keys(scores??{}).filter(k=>known(k)&&scores[k]>0).sort((a,b)=>scores[b]-scores[a])[0];
export function finishWar(g,n,won,admiral,cards){
  // Prefer a regular synergy to a one-off. As in Daily, look for a card
  // other than the flagship, which is in every battle.
  const run=g.run??{},synergy=top(run.styles,k=>names.includes(k)&&run.styles[k]*3>=run.fights);
  const card=top(run.score,k=>k!=='flagship'&&Object.hasOwn(cards,k))??(run.score?.flagship>0?'flagship':null);
  const style=g.blueprint?{kind:'blueprint',key:g.blueprint}:synergy?{kind:'synergy',key:synergy}:card?{kind:'card',key:card}:null;
  const row={at:Date.now(),won,admiral,...(g.daily?{daily:g.daily}:{danger:g.danger??0}),reached:Math.max(n,g.best),
    fights:run.fights??0,wins:run.wins??0,kills:run.kills??0,bosses:g.maps??0,rank:rankOf(g.xp),style};
  g.records.history=[row,...(g.records.history??[])].slice(0,warLimit);
}

// Read-only career snapshot for the Records sheet. Never mutates g.
export function summary(g){
  const xp=Math.max(0,Math.floor(g.xp??0)),rank=rankOf(xp),rec=g.records??{};
  const fights=rec.fights??0,wins=rec.wins??0,kills=rec.kills??0,streak=rec.streak??0;
  const bestStreak=Math.max(rec.run??0,streak);
  const sectorsCleared=Object.keys(rec.won??{}).length?acts.length:Math.max(g.maps??0,sectorOf(Math.max(rec.far??0,g.best??g.battle??0)));
  const at=sectorIn(g,g.battle??0);
  const trip=g.tour?.i===at.i?g.tour:null;
  const scores=trip?Object.entries(trip.score??{}).filter(([,v])=>v>=1).map(([k,v])=>[k,Math.round(v)]).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])):[];
  return {
    xp,rank,next:ranks[rank+1]??null,hullBonus:tougher*rank,extraSlots:slotsAt(rank),
    ladder:ranks.map((r,i)=>({...r,i,hull:tougher*i,reached:i<=rank,current:i===rank})),
    fights,wins,winRate:fights?Math.round(100*wins/fights):null,
    kills,streak,bestStreak,
    fastest:Number.isFinite(rec.fast)?rec.fast:null,
    hardest:rec.hit>0?Math.round(rec.hit):null,
    sectorsCleared,games:rec.games??0,
    sector:{i:at.i,title:at.title,hue:at.hue,fights:trip?.fights??0,kills:trip?.kills??0,fallen:trip?.fallen??0,scores}
  };
}
