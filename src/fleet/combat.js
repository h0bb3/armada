import {cards,loads,amount,lowest,grow,shipStats,shared,share,cover,flakOf,hunt,scramble,weak,lurk,bare,volley,finders,quiet,mirrored} from './cards.js';
import {active,brood} from './bosses.js';
import {combos,most,thaw,dusk,count,power,aboard,has,silence,hullBy,gunsBy,armBy,shieldBy,mendBy,dodgeBy} from './combos.js';

// The battle itself. It knows nothing about pictures: it decides who fires at
// whom, when it lands and what it costs. The stage then flies exactly these
// shots. Without a log it runs in a fraction of a millisecond, which is what
// the odds on the fleet screen are made of.
export const rows={front:[-1.5,-.5,.5,1.5],back:[-1,0,1]};
// Where the ships stand when they fight. They come in from farther out (stage.js).
export const spot={front:{x:-130,step:100},back:{x:-258,step:124},flag:{x:-445}};
export const cap=62;
// Seconds from the muzzle to the target, by distance.
export const flight={cannon:d=>.45+d/900,plasma:d=>.5+d/830,ion:d=>.45+d/900,rail:()=>.3,lance:()=>.82,missile:d=>1.5+d/370,
  flak:d=>.35+d/1070,bolt:()=>.45,driver:d=>.1+d/2300,prism:()=>1.15,swarm:d=>4.8+d/220,arc:()=>.05,vortex:d=>Math.max(1.9,Math.min(4,d/92)),shard:d=>Math.max(4.3,Math.min(6.6,3.5+d/120))};
export const own=family=>['cannon','plasma','ion'][family];
const back=9,even=.06,longest=140; // seconds
// Guns and beams, which a mirror hull throws back (bosses.js).
const thrown=['cannon','plasma','ion','rail','lance','driver','prism'];
// The breaking point. Hundreds of shots even each other out, so the better fleet
// used to win nearly every time, and a chance was 1 % or 99 %. What is left to
// chance is therefore few and large, and seen when it happens: the first time a
// ship has lost half of the hull it came with it breaks up, or its crew brings
// that hull back, or it fights on. A ship that came damaged breaks up more often.
// Never a flagship: nobody loses a game to one throw. (tools/spread.mjs)
export const breaking={at:.5,each:1/3};
export const breakOf=(hurt=0)=>({breaks:breaking.each*(1+hurt),rallies:breaking.each*(1-hurt)});
// A weapon worth waiting for. The others fire all the time.
export const slow=w=>!!w.module&&(w.once||w.every>2.2);

// Shells and bolts: the rocks of a belt stop some of them (sites.js).
const stopped=['cannon','plasma','ion','rail','driver','flak'];
// fleet.tech: what the stars of the tech tree add up to (tech in tree.js), numbers
// under names. Only the player's fleet has any. A name that is not there is nothing.
// guest: a ship of nobody's deck that flies with the fleet, at an end of the back
// row. Whoever stands beside it looks after it as after any other.
export function muster(fleet,side,guests=[]){
  const units=[],laws=fleet.doctrines,x=fleet.tech??{},of=key=>x[key]??0;
  const add=(spec,row,index,n=0)=>{
    const c=cards[spec.kind],s=shipStats(spec.kind,spec.level),mods=spec.modules??[];
    const sum=kind=>mods.filter(m=>m.kind===kind).reduce((n,m)=>n+amount(kind,m.level),0)*(1+of(`mod.${kind}`));
    const u={side,row,index,n,kind:spec.kind,level:spec.level,spec,rank:c.rank??0,wing:c.type==='wing',
      hp:Math.round(s.hp*(1+sum('armour')/100)*(row==='flag'?fleet.hull??1:1)*hullBy(laws,spec.kind)*(spec.frail??1)*(1+of(`hull.${spec.kind}`))),
      shield:Math.round((sum('shield')+sum('reflector'))*shieldBy(laws)),dodge:Math.min(.7,sum('engines')/100+dodgeBy(laws,spec.kind)+of(`dodge.${spec.kind}`)),mend:Math.round(sum('repair')*mendBy(laws)),quick:(1+sum('loader')/100)*(row==='front'&&has(laws,'battle')?1.25:1),
      cloak:sum('cloak')/100,decoys:sum('decoys')+(c.type==='wing'?of('decoys'):0),cull:sum('scope')/100,bust:sum('busters')/100,packs:sum('packlink')/100,paths:sum('pathfinder'),throws:!!sum('reflector'),held:0,control:sum('control')/100,hid:null,ambush:-1,bare:0,
      guest:!!c.guest,guard:(row==='front'&&has(laws,'ranks')?.8:row==='flag'&&has(laws,'hold')?.75:1)*(1-of(`guard.${spec.kind}`)),plate:sum('plating')+mods.filter(m=>m.kind==='plating').length*of('plus.plating'),from:spec.from??0,ice:[],arms:[],in:[],out:[],die:Infinity,pending:0,back:Infinity};
    // A damaged ship starts with less hull, which can still be mended.
    u.max=u.hp;u.hurt=spec.hurt??0;u.hp=u.hp0=Math.round(u.max*(1-u.hurt));u.own=u.shield;
    u.weld=(c.weld??0)*grow(spec.level??1)*weak(u.hurt)*mendBy(laws)*(1+of('weld'));u.per=c.per&&c.per-of('per');u.job=null;
    u.gives={shield:mods.filter(m=>m.kind==='shield').reduce((n,m)=>n+Math.round(shared('shield',m.level)*shieldBy(laws)*(1+of('mod.shield'))*(1+of('share.shield')/share.shield)),0),
      repair:mods.filter(m=>m.kind==='repair').reduce((n,m)=>n+Math.round(shared('repair',m.level)*mendBy(laws)*(1+of('mod.repair'))),0),hangar:sum('hangar')+(c.deck?amount('hangar',spec.level):0)};
    u.x=row==='wing'?-140:spot[row].x;u.z=row==='flag'||row==='wing'?0:lane(row,index)*spot[row].step;
    if(u.wing){
      u.craft=c.craft;u.each=u.hp/c.craft;
      u.arms.push({kind:spec.kind==='bombers'?'missile':'bolt',dmg:s.dmg*(spec.fierce??1),every:c.every,wing:true});
      for(const m of mods)if(cards[m.kind].weapon)u.arms.push({kind:cards[m.kind].weapon,dmg:amount(m.kind,m.level),every:cards[m.kind].every,module:m.kind});
    }else{
      const k=weak(u.hurt);
      if(s.dmg)u.arms.push({kind:'gun',dmg:s.dmg*k*(spec.fierce??1),every:c.every});
      // Every ship throws up some flak, and a big one a lot of it. The medic has
      // no guns of its own.
      if(!c.weld&&!c.guest)u.arms.push({kind:'flak',dmg:flakOf[u.rank]*k*grow(spec.level??1),every:2.6,light:true});
      for(const m of mods)if(cards[m.kind].weapon)
        u.arms.push({kind:cards[m.kind].weapon,dmg:amount(m.kind,m.level)*k,every:cards[m.kind].every??0,once:cards[m.kind].once,module:m.kind});
    }
    const k=gunsBy(laws,spec.kind)*(row==='back'&&has(laws,'ranks')?.8:1)*(1+of(`dmg.${spec.kind}`)),deck=sum('gundeck')/100;
    // A black hole takes its share of a ship, whoever fires it.
    // own: the guns a ship is built with. sieger: what a siege is made of.
    for(const w of u.arms)if(w.kind!=='gravity'){
      w.own=w.kind==='gun';w.sieger=combos.siege.of.includes(w.module)||!!w.wing&&spec.kind==='bombers';
      w.dmg*=k*armBy(laws,spec.kind,w.module)*(w.module?1+of(`arm.${w.module}`):1)*(w.own?(1+deck)*(1+of(`gun.${spec.kind}`)):1);
      const rate=of(`rate.${w.module??(w.own?'gun':'none')}`);if(rate&&w.every)w.every/=1+rate;
    }
    units.push(u);
  };
  add(fleet.flag,'flag',0);
  fleet.front.forEach((s,i)=>s&&add(s,'front',s.slot??spread(fleet.front.length,4,i),i));
  fleet.back.forEach((s,i)=>s&&add(s,'back',s.slot??spread(fleet.back.length,3,i),i));
  fleet.wings.forEach((s,i)=>s&&add(s,'wing',i,i));
  // Drawn a little closer than their place says, or a phone would not show them.
  for(const g of guests){add(g,'back',g.end<0?-1:3,g.end<0?8:9);units.at(-1).z*=.86;}
  if(fleet.anchor)units[0].anchor=fleet.anchor;
  // The wings a brood boss has yet to launch (bosses.js).
  const young=fleet.acts?.find(d=>d.key==='brood');
  if(young)for(let i=0;young.from+i*young.every<longest;i++)brood(fleet.flag.level,i).forEach((s,k)=>{const n=fleet.wings.length+2*i+k;add({...s,from:young.from+i*young.every},'wing',n,n);});
  if(!fleet.alone)link(units);
  // Every destroyer that is there when the battle begins helps the others to aim.
  if(!fleet.alone){const n=units.filter(u=>u.kind==='destroyer').length;for(const u of units)if(u.packs)for(const w of u.arms)if(w.kind!=='gravity')w.dmg*=1+u.packs*n;}
  if(fleet.combos&&!fleet.alone)unite(units,fleet);
  for(const u of units)u.shieldMax=u.shield;
  return units;
}
// What the cards give together (combos.js). It is settled when the battle
// begins and lasts for all of it, whoever falls.
function unite(units,fleet){
  const x=fleet.tech??{},n=count(aboard(fleet),x),on=k=>power(k,n[k],x),carrier=on('carrier'),siege=on('siege'),crew=on('crew'),line=on('line');
  for(const u of units){
    u.slows=on('ion');u.regen=on('wall');u.dusk=on('ghost');
    if(line)for(const w of u.arms)if(w.own)w.dmg*=1+line;
    if(u.wing&&carrier){
      u.max=Math.round(u.max*(1+carrier));u.hp=u.hp0=Math.round(u.max*(1-u.hurt));u.each=u.max/u.craft;
      for(const w of u.arms)w.dmg*=1+carrier;
    }
    if(u.kind==='destroyer')u.quick*=1+on('pack');
    if(crew&&!u.wing)u.mend+=Math.round(u.max*crew*mendBy(fleet.doctrines)*10)/10;
    if(siege)for(const w of u.arms)if(w.sieger)w.siege=siege;
  }
}
// The ships of the back row stand in the gaps of the front row, and the
// flagship behind all three of them.
export function near(a,b){
  if(a===b||a.wing||b.wing)return false;
  if(a.row===b.row)return Math.abs(a.index-b.index)<1.1;
  const rows=[a.row,b.row];
  if(rows.includes('flag'))return rows.includes('back');
  return Math.abs(lane(a.row,a.index)-lane(b.row,b.index))<.8;
}
// Who boosts whom. A boost lasts as long as the ship that gives it.
function link(units){
  const join=(kind,from,to,n)=>{const l={kind,from,to,n};from.out.push(l);to.in.push(l);return l;};
  for(const u of units){
    // Pathfinders do for bombers what a hangar does, for as long as they fly.
    if(u.paths)for(const v of units)if(v.kind==='bombers')join('hangar',u,v,u.paths);
    if(u.wing)continue;
    for(const kind of ['shield','repair'])if(u.gives[kind])for(const v of units)if(near(u,v)){
      join(kind,u,v,u.gives[kind]);if(kind==='shield')v.shield+=u.gives.shield;
    }
    // A medic looks after the ships beside it, one at a time.
    if(u.weld)for(const v of units)if(near(u,v))join('medic',u,v,Math.round(u.weld/u.per));
    if(u.gives.hangar)for(const v of units)if(v.wing)join('hangar',u,v,u.gives.hangar);
    // Every ship in front of it covers it, for as long as that one lives. A guest has
    // no guns that this could help, and would only be said to do more damage.
    if(u.row==='back'&&!u.guest)for(const v of units)if(v.row==='front'&&near(u,v))join('cover',v,u,cover);
  }
}
export const linked=l=>l.from.hp>0&&l.from.here!==false;
const gain=(u,kind)=>{let n=0;for(const l of u.in)if(l.kind===kind&&linked(l))n+=l.n;return n;};
// Lightning jumps to any ship. Drones look behind the front line.
export const spots=(kind,u,fleet)=>!!u.cloak&&!u.wing&&(kind==='arc'||kind==='swarm'&&u.row===(fleet.some(v=>v.row==='back')?'back':'flag'));
// What the ground does to both fleets before a shot is fired (sites.js).
export function lie(units,ground){
  if(!ground)return units;
  for(const u of units){
    if(ground.noShield){u.shield=u.own=u.shieldMax=u.regen=0;u.throws=false;for(const k of ['in','out'])u[k]=u[k].filter(l=>l.kind!=='shield');}
    if(ground.still)u.dodge=0;
    if(ground.dodge)u.blur=ground.dodge;
  }
  // The two closest to the middle of each front row go in, the others wait.
  if(ground.late)for(const side of [0,1])
    units.filter(u=>u.side===side&&u.row==='front').sort((a,b)=>Math.abs(a.z)-Math.abs(b.z)||a.index-b.index).slice(2).forEach(u=>{u.from=Math.max(u.from,ground.late);});
  return units;
}
// The two places in front of the freighter.
export const guarding=u=>!u.side&&u.row==='front'&&u.index>=2;
// The ships that fly with a fleet for the task of a battle, by the enemy that sets it.
// load is how each of them is loaded (hauler.js): the same on the board and in the battle,
// and never the same for the two of one battle.
export const guestsOf=(foe,side)=>{const {key,marks,hull,later}=foe?.task??{},level=foe?.flag?.level??1,nr=(foe?.sky?.spot??0)*2+(foe?.pic??0)*7,one=(end,from)=>({...(from?{from}:{}),kind:'freighter',load:(nr+(end<0))%loads,level,end,modules:[],...(hull?{frail:hull/100}:{})});
  return key==='escort'&&!side?[one(1)]:key==='hunt'&&side?[one(1),one(-1,later)].slice(0,marks):[];};
// Both fleets of a battle as it begins, on its ground and with whoever flies with them.
export const drawn=(a,b)=>lie([...muster(a,0,guestsOf(b,0)),...muster(b,1,guestsOf(b,1))],b.ground);
// What beats what, as it stands between two fleets. The rules sit in fight():
// fighters hit bombers twice as hard, bombers go for the big ships, flak and
// big ships shoot down fighters, and some weapons are made for shields.
export function matchups(mine,theirs){
  const all=drawn(mine,theirs),a=all.filter(u=>!u.side),b=all.filter(u=>u.side),out=[];
  const look=(us,them,good)=>{
    const has=(list,kind)=>list.some(u=>u.kind===kind),arms=(list,kind)=>list.some(u=>u.arms.some(w=>w.kind===kind&&!w.light)),arm=kind=>arms(us,kind),guns=own((good?mine:theirs).family);
    const [we,they]=good?['Your','their']:['Their','your'],wings=['bombers','fighters'].filter(k=>has(them,k)).join(' and ');
    const say=(pic,text,note,weight)=>out.push({good,pic,text:`${we} ${text}`,note,weight});
    if(has(us,'fighters')&&has(them,'bombers'))say('craft',`fighters hunt ${they} bombers`,'×2 damage',5);
    if(has(us,'bombers'))say('bomber',`bombers fly past the front to ${they} flagship${has(them,'battleship')||has(them,'carrier')?' and big ships':''}`,'',4);
    if(wings&&arm('flak'))say('flak',`flak shoots down ${they} ${wings}`,'',4);
    else if(wings&&(has(us,'battleship')||has(us,'carrier')))say('flak',`${has(us,'battleship')?'battleship':'carrier'} shoots down ${they} ${wings}`,'',3);
    if(them.reduce((n,u)=>n+u.shield,0)>40){
      if(arm('ion'))say('ion',`ion cannon burns ${they} shields`,'×4 damage',4);
      else if(guns==='ion')say('ion',`guns burn ${they} shields`,'×4 damage',4);
      if(arm('missile')&&us.some(u=>u.arms.some(w=>w.module==='torpedo')))say('torpedo',`torpedoes go through ${they} shields`,'',3);
      if(arm('prism'))say('prism',`prism burns ${they} shields`,'×2 damage',3);
    }
    const found=kind=>them.some(u=>spots(kind,u,them));
    if(found('arc')&&arm('arc')||found('swarm')&&arm('swarm')){
      if(arm('arc'))say('arc',`arcs find ${they} cloaked ship`,'reveals it',4);
      if(arm('swarm')&&found('swarm'))say('swarm',`drones find ${they} cloaked ship`,'reveals it',4);
    }
    const fooled=us.filter(u=>u.decoys).sort((x,y)=>y.decoys-x.decoys);
    if(fooled.length&&(arms(them,'flak')||has(them,'battleship')||has(them,'carrier')||has(them,'fighters')))say('decoys',`decoys fool the first shots at ${good?'your':'their'} ${fooled[0].kind}`,`${fooled[0].decoys} shots`,3);
    // us[0] is the flagship, the only one a black hole goes for.
    if(us[0].dodge&&arms(them,'gravity'))say('engines',`thrusters pull ${good?'your':'their'} flagship clear of ${they} black hole`,`takes ${Math.round(us[0].dodge*100)}% less`,4);
    // A repair ship without a weapon hides well but strikes nobody.
    const sly=us.filter(u=>u.cloak&&u.arms.some(w=>!w.light)&&!finders.some(kind=>spots(kind,u,us)&&them.some(v=>v.arms.some(w=>w.kind===kind))));
    if(sly.length)say('cloak',`cloaked ${sly.every(u=>u.wing)?'wing':'ship'} strikes from hiding, and nothing finds it`,`+${Math.round(100*Math.max(...sly.map(u=>u.cloak)))}% ambush`,4);
  };
  look(a,b,true);look(b,a,false);
  return out.sort((x,y)=>y.good-x.good||y.weight-x.weight);
}
// How a fleet looks before it meets another: how much of its fire gets
// through, how much it stands, and what the ships add by helping each other.
// An ion cannon is worth a lot against shields and little without them, a wing
// is worth little to an enemy that shoots it down, and a strong front counts
// for more than what hides behind it. The weights are fitted to fought battles,
// so that the bars lean the way the chance does.
const worth={gravity:.02,arc:2,ion:.5,missile:.4,prism:.55,swarm:.14,vortex:1.8,shard:1.35},melt={ion:7,missile:1.7,prism:1},stand={front:1.5,flag:1.5,back:.65},downed=30;
export function strength(fleet,foe){
  // One of the two brings the ground, whichever is asked about.
  const ground=foe.ground??fleet.ground;
  const look=f=>{
    const units=lie(muster(f,0),ground),o={units,ion:own(f.family)==='ion',hull:0,shield:0,mend:0,weld:0,flak:0,hunters:0,wing:{fighters:0,bombers:0}};
    for(const u of units){
      for(const w of u.arms)if(w.kind==='flak')o.flak+=w.dmg*(1+gain(u,'cover')/100)*u.quick/w.every;else if(u.kind==='fighters')o.hunters+=w.dmg/w.every;
      if(u.wing){o.wing[u.kind]+=u.hp/(1-u.dodge)*(u.cloak?1.6:1)+u.decoys*6*grow(u.level);continue;}
      const k=1/(1-u.dodge)/(1-(u.blur??0))*(u.cloak?1.1:1)/u.guard/(1-Math.min(.45,u.plate/(26*grow(u.level))));
      o.hull+=(u.hp+u.max*u.control*.7)*stand[u.row]*k;o.shield+=u.shield*k*(.85+8*(u.regen??0));o.mend+=(u.mend+gain(u,'repair'))*k;
      if(u.out.some(l=>l.kind==='medic'))o.weld+=u.weld/u.per*(1+gain(u,'cover')/100);
    }
    return o;
  };
  const fire=(o,to)=>{
    const s=to.shield/(to.shield+to.hull),wings=to.wing.fighters+to.wing.bombers;let n=0;
    // What is left of a wing under their flak and their fighters.
    const lives=kind=>{const hp=o.wing[kind];return hp/(hp+downed*(to.flak+to.hunters*(kind==='bombers'?hunt:1))||1);};
    // Guns that are slowed by ion, and the big ships that a siege is for.
    const hits=to.units.reduce((n,u)=>n+(u.slows?u.arms.filter(w=>w.kind==='ion'||w.kind==='arc').reduce((n,w)=>n+u.slows*thaw*u.quick/w.every,0):0),0),slowed=1-Math.min(most,hits/4);
    for(const u of o.units)for(const w of u.arms){
      const k=(1+(w.siege??0)*.5)*(1+gain(u,u.wing?'hangar':'cover')/100),sly=1+u.cloak*(slow(w)?.8:.4),each=w.kind==='gravity'?w.dmg*(1-to.units[0].dodge)*(1-(to.units[0].anchor??0)):w.dmg*k*sly*u.quick/w.every;
      n+=each*(u.wing?(u.kind==='bombers'?1.6*(1+u.bust*22):w.module?1.3:.85)*lives(u.kind):w.kind==='flak'?w.light?0:wings?.5:.14:(worth[w.kind]??1)*(1+(w.kind==='gun'&&o.ion?3:melt[w.kind]??0)*s));
    }
    return n*slowed;
  };
  const them=look(foe);
  const sum=f=>{
    const o=look(f),plain=o.hull+o.shield;
    // Shields come back and crews mend for as long as the fleet lasts.
    const time=Math.min(45,1.5*plain/Math.max(1,fire(them,o)));
    return {fire:fire(o,them),guard:plain+o.shield*.25*time/9+(o.mend*.45+o.weld*.28)*time};
  };
  const a=sum(fleet),b=sum({...fleet,alone:true});
  return {...a,synergy:Math.max(0,Math.round(100*(a.fire*a.guard/(b.fire*b.guard)-1)))};
}
// Few ships stand in the middle.
export const spread=(n,size,i)=>(size-n)/2+i;
const lane=(row,index)=>index-(row==='front'?1.5:1);

// The same number gives the same battle, shot by shot. until: your fleet jumps
// out then, if it is not decided before (hindsight.js).
const seeded=s=>()=>{s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};
// Goes up when the same two fleets with the same seed may end otherwise than before. A
// battle that was cut off under other rules is not fought on: it would be another one.
export const rules=2;
export function fight(a,b,{log=false,seed,brittle=true,rng=seed===undefined?Math.random:seeded(seed),until=Infinity}={}){
  const {ground,task}=b,units=drawn(a,b),sides=[units.filter(u=>!u.side),units.filter(u=>u.side)];
  const laws=[a.doctrines,b.doctrines],tech=[a.tech??{},b.tech??{}];
  // How long ion stays in the wiring of a ship, by who fired it.
  const melt=[thaw+(tech[1].thaw??0),thaw+(tech[0].thaw??0)];
  const events=[],marks=[],queue=[],told=[],score=[{},{}],team=[{},{}];
  if(log)for(const u of units)u.dealt=u.mended=0;
  const helped=(u,kind,n)=>{const o=team[u.side];o[kind]=(o[kind]??0)+n;};
  const cap=u=>u.own+gain(u,'shield');
  const range=(a,b)=>a+(b-a)*rng(),turn=(l,u,w)=>l[(w.shots+u.n)%l.length];
  if(rng.turn)name(units);
  for(const u of units)u.here=!u.from;
  for(const u of units)for(const w of u.arms){
    w.shots=0;rng.turn?.(w.id,0);
    w.next=u.from+(w.once?range(6,10):w.every>4?range(1.2,3.2):range(.1,1.3))+(u.wing?scramble*(ground?.slow??1)-(tech[u.side].scramble??0):0)+(has(laws[1-u.side],'shadow')?silence:0)+(tech[1-u.side].hush??0);
  }
  // Every shot is much like the last, so that it shows who fights whom and where
  // they stand: the crews are almost as good every day, a lucky hit is worth half as
  // much again, and a gun goes round the ships it can reach instead of drawing one.
  // The risk of a battle is in the breaking points of the ships (land).
  const luck=(rng.days??[rng(),rng()]).map(x=>1+even*(2*x-1));
  let t=0,over=null;
  const alive=u=>u.hp>0&&t>=u.from-1e-6,seen=u=>alive(u)&&!u.hid;
  // Nobody can aim at a cloaked ship. What is on its way already still lands.
  function hide(u){u.hid={from:t,until:Infinity};if(log)(u.cloaks??=[]).push(u.hid);}
  function reveal(u,by){u.hid.until=t;u.hid.by=by;u.hid=null;u.bare=t+bare-(tech[u.side].bare??0);if(by)note(u,{found:by});else u.ambush=t+(u.kind==='bombers'?0:volley);}
  // Bombs are saved up as well, and only the first of them is an ambush.
  // It keeps loading while it is hidden and fires what it saved up when it shows.
  const holds=(u,w)=>{
    const since=t-u.hid.from;
    return since<lurk||!slow(w)&&u.arms.some(w=>slow(w)&&w.next<Infinity);
  };
  // Never throw a shot after a ship that is already done for.
  const open=u=>alive(u)&&u.pending<u.hp+u.shield*.9;
  const push=hit=>{let i=queue.length;while(i&&queue[i-1].at>hit.at)i--;queue.splice(i,0,hit);hit.to.pending+=hit.dmg;};
  function line(side,all){
    const foes=sides[1-side].filter(u=>!u.wing&&(all?alive(u):seen(u)));
    for(const row of ['front','back','flag']){
      const list=foes.filter(u=>u.row===row);
      if(list.length)return list;
    }
    return [];
  }
  // In a convoy every other shot of theirs is meant for the freighter. It lands on
  // whoever stands in one of the two places in front of it, for as long as they last.
  const ward=task?.key==='escort'?units.find(u=>u.guest&&!u.side):null,guards=ward?sides[0].filter(u=>guarding(u)):[];
  function prey(u,w){
    if(!ward||!u.side||(w.shots+u.n)%2||!alive(ward))return null;
    const l=guards.filter(seen);return l.length?[l[(w.shots+u.n>>1)%l.length]]:[ward];
  }
  const wings=side=>sides[1-side].filter(u=>u.wing&&seen(u));
  const ready=list=>{const l=list.filter(open);return l.length?l:list;};
  const far=(u,v)=>Math.hypot(u.x+v.x,u.z+v.z);
  function shoot(u,w){
    const side=u.side,flag=sides[1-side][0];
    const boost=w.kind==='gravity'?0:gain(u,u.wing?'hangar':'cover')/100,plus=boost/(1+boost);
    let to,kind=w.kind==='gun'?own((side?b:a).family):w.kind,reach=1;
    const flyers=wings(side);
    if(w.kind==='flak'){
      if(!flyers.length)return w.light?.6:guns();
      to=turn(ready(flyers),u,w);
    }else if(w.wing&&w.kind==='bolt')to=flyers.length?turn(ready(flyers.some(v=>v.kind==='bombers')?flyers.filter(v=>v.kind==='bombers'):flyers),u,w):turn(ready(sides[1-side].filter(v=>!v.wing&&seen(v))),u,w);
    else if(w.kind==='gravity')to=flag.hid?null:flag;
    // Fighters look for a way in anywhere, and so do their missiles.
    else if(u.wing&&w.module)to=turn(ready(sides[1-side].filter(v=>!v.wing&&seen(v))),u,w);
    // Bombers go for what is big.
    else if(w.wing)to=turn(sides[1-side].filter(v=>v.rank>=3&&seen(v)),u,w);
    else if(w.kind==='swarm'){
      const deep=sides[1-side].filter(v=>!v.wing&&alive(v));
      to=turn(ready(deep.filter(v=>v.row==='back').length?deep.filter(v=>v.row==='back'):deep.filter(v=>v.row==='flag')),u,w);
    }else{
      // A long torpedo goes past the front, at whatever is big.
      const big=w.module==='longshot'?sides[1-side].filter(v=>v.rank>=3&&seen(v)):[];
      const list=ready(big.length?big:prey(u,w)??line(side,finders.includes(w.kind)));
      if(!list.length)return .5;
      to=w.kind==='lance'?list.reduce((a,b)=>b.hp+b.shield<a.hp+a.shield?b:a):turn(list,u,w);
    }
    if(!to||!alive(to))return .5;
    if(u.hid)reveal(u);
    const T=tech[side];
    launch(kind,to,w.dmg*(1+boost)*(w.kind!=='gravity'&&t<=u.ambush?1+u.cloak:1)*(w.kind==='bolt'&&to.kind==='bombers'?hunt:1)*(w.siege&&to.rank>=3-(T['siege.rank']??0)?1+w.siege:1)
      *(w.sieger&&to.row==='flag'?1+(T['siege.flag']??0):1)*(u.dusk&&w.kind!=='gravity'&&t<=dusk+(T.dusk??0)?1+u.dusk:1)*(w.own?(w.shots?1:1+(T.volley??0))*(to.row==='front'?1+(T['gun.front']??0):1):1)*(w.module&&!w.shots?1+(T[`first.${w.module}`]??0):1));
    return w.every/u.quick*range(.97,1.03);

    function guns(){
      // Flak with nothing in the air helps against the front line.
      const foes=prey(u,w)??ready(line(side));
      if(!foes.length)return .5;
      if(u.hid)reveal(u);
      launch('cannon',turn(foes,u,w),w.dmg*.4*(1+boost)*(t<=u.ambush?1+u.cloak:1)*(u.dusk&&t<=dusk+(tech[side].dusk??0)?1+u.dusk:1));
      return w.every*2/u.quick;
    }
    function launch(kind,to,dmg){
      w.shots++;let drawn;
      const d=far(u,to),base={u,to,kind,t,arm:w};
      const one=(at,dmg,extra)=>{
        const sure=kind==='gravity'||kind==='arc'||kind==='swarm';
        let miss=!sure&&rng()<(extra?.to??to).dodge,rock=false;
        if(!sure&&!miss&&to.blur)miss=rng()<to.blur;
        // Wings are in among them, and nothing stops what they fire.
        if(!miss&&ground?.stops&&!u.wing&&stopped.includes(kind))miss=rock=rng()<ground.stops;
        const crit=!sure&&rng()<.1;
        const hit={at,by:u,to,kind,plus,dmg:miss?0:dmg*(kind==='gravity'?1:luck[side])*range(.95,1.05)*(crit?1.5:1),miss,crit,...extra};
        push(hit);
        const e={...base,end:at,hit,to:hit.to,miss,...extra?.e};
        hit.event=e;if(rock)e.rock=true;
        if(log&&!e.quiet)events.push(e);
        return e;
      };
      if(kind==='swarm'){
        let lead=null;
        for(let i=0;i<6;i++){const e=one(t+flight.swarm(d)+i*.23,dmg/6,{e:{t:t+i*.13,pack:i,lead}});lead??=e;}
      }else if(kind==='arc'){
        const chain=[to];let from=null;
        const pool=sides[1-side].filter(v=>!v.wing&&alive(v)&&v!==to).sort((a,b)=>Math.hypot(a.x-to.x,a.z-to.z)-Math.hypot(b.x-to.x,b.z-to.z));
        chain.push(...pool.slice(0,3+(tech[side]['arc.jumps']??0)));
        chain.forEach((v,hop)=>{from=one(t+hop*.105+.05,dmg,{to:v,e:{t:t+hop*.105,hop,from,until:t+.72}});});
      // It is slow and seen from afar. Thrusters never get a ship all the way out
      // of it, but as much less is swallowed as they dodge of other shots.
      }else if(kind==='gravity'){const share=dmg/100*(1-to.dodge)*(1-(to.anchor??0));one(t+3,to.hp*share,{share});}
      else drawn=one(t+flight[kind](d),dmg);
      // The ring is wide: whoever stands beside the target is in it as well.
      if(kind==='vortex')for(const v of sides[1-side])if(alive(v)&&!v.wing&&near(v,to))one(t+flight.vortex(d),dmg/2,{to:v,ring:drawn,e:{quiet:true}});
    }
  }
  // How fast a ship loads just now: slower while there is ion in its wiring, and
  // as First strike says. A load that lasts past a change goes on at the new pace.
  // u.ice is every hit of ion and how slow the ship has been since: a cloaked
  // gun has loaded for a while when it fires, at the pace of that time.
  const icy=(u,s)=>{const i=u.ice.findLastIndex(x=>x.t<=s),x=u.ice[i],last=melt[u.side];return {chill:x&&s<x.t+last?x.chill:0,until:Math.min(u.ice[i+1]?.t??Infinity,x&&s<x.t+last?x.t+last:Infinity)};};
  const pace=(u,s)=>(u.ice.length?1-icy(u,s).chill:1)*(has(laws[u.side],'strike')?s<15?1.3:.9:1);
  const turns=(u,s)=>Math.min(u.ice.length?icy(u,s).until:Infinity,s<15&&has(laws[u.side],'strike')?15:Infinity);
  // From s: how much is loaded by the time e, and when n is loaded.
  const loaded=(u,s,e)=>{let n=0;while(s<e){const to=Math.min(e,turns(u,s));n+=(to-s)*pace(u,s);s=to;}return n;};
  const loadedAt=(u,s,n)=>{if(!(n<Infinity))return Infinity;for(;;){const to=turns(u,s),k=pace(u,s);if(n<=(to-s)*k)return s+n/k;n-=(to-s)*k;s=to;}};
  const note=(u,extra)=>{if(log)marks.push({t,u,hp:Math.max(0,u.hp),shield:u.shield,...extra});};
  // Whoever has not come yet lends no shield. That is so before the first shot as well.
  for(const u of units)if(u.in.some(l=>l.kind==='shield'&&!l.from.here)){u.shield=Math.min(u.shield,cap(u));note(u,{t:-60});}
  // What did the work, for the summary: the module, or the ship's own guns.
  function count(hit,n,what){
    if(log)hit.by.dealt+=n;
    if(hit.plus&&!what)helped(hit.by,hit.by.wing?'hangar':'cover',n*hit.plus);
    const a=hit.event.arm,by=what??a.deed??a.module??hit.by.kind,o=score[hit.by.side];o[by]=(o[by]??0)+n;}
  // A mirror shield throws back a part of what it soaked up, at a ship that has
  // just fired at it. What wings have fired waits for the next ship.
  function reflect(u,n,by){
    u.held+=n*mirrored;if(by.wing||!alive(by)||u.hid||t<(u.flash??0)||u.held<1)return;
    u.flash=t+1.2;const arm=u.glass??={kind:'lance',module:'reflector',every:0,shots:0},e={u,to:by,kind:'lance',t,arm,end:t+flight.lance(),miss:false},hit={at:e.end,by:u,to:by,kind:'lance',plus:0,dmg:u.held,miss:false,crit:false,event:e};
    e.hit=hit;u.held=0;push(hit);if(log)events.push(e);
  }
  function land(hit){
    const {to,kind}=hit;
    to.pending-=hit.dmg;
    // Drones that start after some of the cover has gone do not have its help.
    if(hit.plus&&hit.event.pack){
      const l=hit.by.in.filter(l=>l.kind==='cover'),k=1+l.reduce((n,l)=>n+(hit.event.t>=l.from.die?0:l.n),0)/100;
      if(l.length&&k*(1-hit.plus)<1-1e-9){hit.dmg*=k*(1-hit.plus);hit.plus=1-1/k;}
    }
    // What was still to be launched went down with the ship.
    if(hit.by.die<hit.event.t){hit.event.late=true;return;}
    if(to.hid&&alive(to)&&finders.includes(kind))reveal(to,kind);
    if(!alive(to)||hit.miss){
      if(!alive(to)){
        // The shot that gives a cloaked ship away is always seen. It passes
        // the next ship when its target is gone.
        const next=hit.by.cloak&&sides[to.side].find(v=>!v.wing&&seen(v));
        if(next)Object.assign(hit.event,{to:next,miss:true});else hit.event.late=true;
      }
      else note(to,{miss:true});
      return;
    }
    // The ring that finds nobody at its target is seen to hit the one beside it.
    if(hit.ring?.late||hit.ring?.miss)hit.event=Object.assign(hit.ring,{to,late:false,miss:false});
    if(to.decoys>0){to.decoys--;hit.event.decoy=true;note(to,{miss:true,decoy:true});return;}
    // Late in the battle everything hits harder, so that it ends.
    // A black hole takes a share of what is left, so it never kills alone.
    let dmg=(hit.bite?to.max*hit.bite:hit.share?to.hp*hit.share:hit.dmg*(1+Math.max(0,t-32)*.06))*held(to);
    // What the stars of the two fleets say about this hit: T of who fired, G of who is hit.
    const T=tech[hit.by.side],G=tech[to.side];
    if(to.row==='flag'){
      if(G.aegis&&sides[to.side].some(v=>v.row==='front'&&alive(v)&&v.shield>0))dmg*=1-G.aegis;
      if(G.screen&&sides[to.side].some(v=>v.wing&&alive(v)))dmg*=1-G.screen;
    }
    if(hit.bite)dmg=Math.min(to.hp,dmg);
    // Ion in the wiring: it fires slower for a while, and more with every hit.
    if(hit.by.slows&&(kind==='ion'||kind==='arc')){
      const left=to.arms.map(w=>w.next>t&&w.next<Infinity?loaded(to,t,w.next):0);
      to.ice.push({t,chill:Math.min(most+(T['ion.most']??0),icy(to,t).chill+hit.by.slows)});
      to.arms.forEach((w,i)=>{if(left[i])w.next=loadedAt(to,t,left[i]);});
    }
    // A stasis beam stops the guns, but several at once do not add up.
    if(hit.event.arm.module==='stasis'||hit.still){const from=Math.max(t,to.still??0),until=t+(hit.still??quiet);if(until>from)for(const w of to.arms)if(w.next<Infinity)w.next=Math.max(w.next,from)+until-from;to.still=until;}
    if(kind==='shard')dmg*=2-to.hp/to.max;
    if(has(laws[hit.by.side],'quarter')&&!hit.bite)dmg*=to.hp<to.max/2?1.35:.9;
    if(has(laws[hit.by.side],'behead')&&!hit.bite&&!hit.share)dmg*=to.row==='flag'?1.25:.9;
    if(kind==='missile'&&to.shield>0&&G.nets&&!hit.bite)dmg*=1-G.nets;
    const e=hit.event;
    if(to.shield>0&&kind!=='missile'&&kind!=='gravity'&&!hit.bite){
      const k=kind==='ion'?4+(T['ion.burn']??0)-(G['ion.proof']??0):kind==='prism'?2:1,before=to.shield,soak=Math.min(to.shield,dmg*k),all=cap(to);
      if(all)helped(to,'shield',soak*(1-to.own/all));
      to.shield-=soak;dmg-=soak/k;
      if(to.shield<1){to.shield=0;to.back=t+back-(G.back??0);}
      count(hit,soak/k);if(to.throws)reflect(to,soak/k,hit.by);
      e.field={before:before/to.shieldMax,after:to.shield/to.shieldMax,broke:!to.shield};
      note(to,{soak:Math.round(soak),broke:!to.shield});
      if(!to.shield&&kind==='ion'&&T['ion.snap'])dmg+=T['ion.snap'];
      if(dmg<.5)return;
      if(to.shield)return;
    }else if(kind==='gravity'){to.shield=0;to.back=t+back-(G.back??0);}
    // A scope, and the stars that are like one: what reaches a hull that is hurt already does more. A shield takes what it took.
    if(!hit.bite&&!hit.share&&to.hp<to.max){const cull=(hit.by.cull??0)+(T[`cull.${hit.by.kind}`]??0)+(T[`cull.${hit.event.arm.module}`]??0);if(cull)dmg*=1+cull;}
    if(to.plate&&!hit.share&&!hit.bite){const n=Math.min(to.plate,dmg*2/3);dmg-=n;helped(to,'plating',n);}
    count(hit,Math.min(dmg,to.hp));
    // What a siege bomb tears off is a share of what the bomb left.
    if(hit.by.bust&&to.hp>dmg){const more=(to.hp-dmg)*hit.by.bust*held(to);count(hit,more,'busters');dmg+=more;}
    // What is left when a ship breaks up goes with the shot that did it.
    // Unsinkable: once, the blow that would have ended it leaves a part of the hull.
    if(to.row==='flag'&&dmg>=to.hp&&G.last&&!to.spared){
      to.spared=true;const up=Math.round(to.max*G.last);
      if(to.hp>=up)dmg=to.hp-up;else{note(to,{mend:up-Math.round(to.hp),rallies:true});to.hp=up;dmg=0;}
    }
    const shot=dmg,fate=strain(to,dmg,hit);if(fate==='breaks'){count(hit,to.hp-dmg);dmg=to.hp;}
    to.hp-=dmg;e.dealt=dmg;
    if(to.wing){
      const left=Math.max(0,Math.ceil(to.hp/to.each-1e-6));
      e.downs=to.craft-left;to.craft=left;
    }
    if(to.hp<=0){e.kill=true;fell(to,hit.event.arm.kind);}
    note(to,{dmg:Math.round(shot),crit:hit.crit,dead:to.hp<=0,kind,...(fate==='breaks'?{breaks:true}:{})});
    if(fate==='rallies'||fate==='saved')rally(to,fate==='saved');
    // What a mirror hull throws back, of the shot and not of what broke up. It never
    // kills whoever fired, but it can be what breaks the ship. By now the hull that
    // was hit has rallied: its boss must not change phase for a moment's damage.
    if(to.side&&!to.wing&&!hit.by.wing&&thrown.includes(kind)&&doing('mirror')&&alive(hit.by)){
      const n=Math.min(hit.by.hp-1,shot*deeds.find(d=>d.key==='mirror').back*hit.by.guard);
      if(n>=1){
        const u=hit.by,fate=strain(u,n),all=fate==='breaks'?u.hp:n;
        u.hp-=all;score[1].mirror=(score[1].mirror??0)+all;if(u.hp<=0)fell(u,'mirror');
        note(u,{dmg:Math.round(n),deed:'mirror',kind:'prism',dead:u.hp<=0,...(fate==='breaks'?{breaks:true}:{})});
        if(fate==='rallies'||fate==='saved')rally(u,fate==='saved');
      }
    }
  }
  // What this much damage does to a ship at its breaking point. Once for each ship.
  function strain(u,dmg,hit){
    if(u.wing||u.broke||u.hp<=dmg||u.hp-dmg>=u.hp0*breaking.at)return;
    // A rescue crew leaves nothing to chance, and does it on a flagship too.
    if(u.control)return u.broke='saved';
    if(!brittle||u.row==='flag')return;
    const mine=tech[u.side];
    // The stars: a kind that never breaks up may still rally, bulkheads make it rarer, and a siege weapon with the crown makes it likelier.
    rng.turn?.(u.id,1);const x=rng(),{breaks,rallies}=breakOf(u.hurt),crack=hit?.event.arm.sieger?tech[hit.by.side].crack??0:0;
    const risk=mine[`firm.${u.kind}`]?0:Math.min(1-rallies,breaks*(1-(mine.bulk??0))*(1+crack));
    return u.broke=x<risk?'breaks':x>1-rallies?'rallies':'holds';
  }
  function rally(u,saved){const to=saved?Math.min(u.max,u.hp+u.max*u.control):u.hp0,n=to-u.hp;u.hp=to;if(saved)helped(u,'control',n);note(u,{mend:Math.round(n),rallies:true});}
  function fell(u,by){
    u.hp=0;u.die=t;u.by=by;if(u.row==='flag')over??={winner:1-u.side,t};
    // The freighter is what it was about, and so are the transports.
    if(u.guest&&(!u.side||units.every(v=>!v.guest||v.hp<=0)))over??={winner:1-u.side,t,why:'guest'};
    // The wolf's hour: the pack fires faster for every one of it that falls.
    if(u.kind==='destroyer'&&tech[u.side].howl)for(const v of sides[u.side])if(v.kind==='destroyer'&&alive(v))v.quick*=1+tech[u.side].howl;
    if(!u.side&&!u.wing&&alive(chief)&&doing('frenzy')){const n=Math.min(chief.max-chief.hp,chief.max*deeds.find(d=>d.key==='frenzy').feast);if(n>0){chief.hp+=n;note(chief,{mend:Math.round(n),deed:'frenzy'});}}
    // The shield it lent to the others goes with it.
    for(const l of u.out)if(l.kind==='shield'&&alive(l.to)){l.to.shield=Math.min(l.to.shield,cap(l.to));note(l.to,{});}
  }
  // The medic picks whoever is worst off, welds for a second and moves on.
  const welds=[];
  function nurse(u){
    if(u.job&&t>=u.job.at){
      const {to}=u.job,n=Math.min(u.job.n,to.max-to.hp);u.job=null;
      if(alive(to)&&n>0){to.hp+=n;if(log)u.mended+=n;helped(u,'medic',n);note(to,{mend:Math.round(n),weld:true});}
    }
    if(u.next===undefined){rng.turn?.(u.id,0);u.next=range(3,4);}
    if(t<u.next-1e-6)return;
    const to=u.out.filter(l=>l.kind==='medic'&&alive(l.to)&&l.to.hp<l.to.max*.94).map(l=>l.to).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];
    if(!to){u.next=t+.4;return;}
    u.job={to,at:t+1.1,n:u.weld*(1+gain(u,'cover')/100)};u.next=t+u.per;
    if(log)welds.push({from:u,to,t,until:t+u.per-.15});
  }
  for(const u of units)if(u.cloak)hide(u);
  // A storm front: their guns begin as if ion had hit them already.
  for(const s of [0,1])if(tech[s].front)for(const u of sides[1-s]){u.ice.push({t:0,chill:tech[s].front});for(const w of u.arms)if(w.next<Infinity)w.next=loadedAt(u,0,w.next);}
  // ---- what a boss does (bosses.js) ----------------------------------------
  // It is told ahead, at the times that were told, with a weapon everybody knows.
  const chief=sides[1][0],deeds=(b.acts??[]).map(d=>({...d,next:d.from??0,arm:{kind:d.icon,module:null,every:d.every,deed:d.key,shots:0}}));
  const strike=(d,to,kind,extra)=>{
    const e={u:chief,to,kind,t,arm:d.arm,deed:d.key},at=t+(kind==='gravity'?3:flight[kind](far(chief,to))),hit={at,by:chief,to,kind,plus:0,dmg:0,miss:false,crit:false,event:e,...extra};
    push(hit);Object.assign(e,{end:at,hit,miss:false});if(log)events.push(e);
  };
  function perform(d){
    if(d.key==='brood')return true;
    if(d.key==='tide')return sides[1].some(u=>u.from>0&&Math.abs(u.from-t)<d.every/2);
    if(d.key==='flash'){const row=sides[0].filter(u=>u.row==='front'&&alive(u)&&u.here);for(const u of row)strike(d,u,'ion',{bite:d.bite,still:d.still});return row.length>0;}
    const them=sides[0].filter(u=>!u.wing&&alive(u)),low=u=>u.hp/u.max;
    if(d.key==='hammer'){const row=them.filter(u=>u.row==='front'),to=(row.length?row:them).reduce((a,b)=>b.hp>a.hp?b:a);strike(d,to,'driver',{bite:d.bite});}
    if(d.key==='core')strike(d,sides[0][0],'gravity',{bite:d.share*(1-sides[0][0].dodge)});
    if(d.key==='axe'){const prey=them.filter(u=>u.row!=='flag'&&low(u)<d.under).sort((a,b)=>low(a)-low(b))[0];if(!prey)return false;strike(d,prey,'lance',{bite:1});}
    if(d.key==='relay'){
      const from=sides[1].find(u=>u.kind==='medic');if(!from||!alive(from))return false;
      for(const u of sides[1])if(alive(u)&&u.shieldMax&&u.shield<cap(u)){u.shield=cap(u);u.back=Infinity;note(u,{up:true,deed:d.key});}
    }
    return true;
  }
  // ---- what the ground does (sites.js) --------------------------------------
  // Nobody fired it. A shield takes it up as it does a shot.
  const struck=[];
  function harm(u,n,key){
    if(has(laws[u.side],'charts'))n/=2;
    const soak=Math.min(u.shield,n);
    if(soak>0){u.shield-=soak;n-=soak;if(u.shield<1){u.shield=0;u.back=t+back-(tech[u.side].back??0);}note(u,{soak:Math.round(soak),broke:!u.shield,site:key});}
    if(n<.5)return;
    const fate=strain(u,n),all=Math.min(u.hp,fate==='breaks'?u.hp:n);u.hp-=all;if(u.hp<=0)fell(u,key);
    note(u,{dmg:Math.round(n),site:key,kind:key,dead:u.hp<=0,...(fate==='breaks'?{breaks:true}:{})});
    if(fate==='rallies'||fate==='saved')rally(u,fate==='saved');
  }
  // Fire eats at every hull, past the shields, and leaves the last of it.
  function scorch(){for(const u of units)if(!u.wing&&alive(u)){const n=Math.min(u.max*ground.burn*(has(laws[u.side],'charts')?.5:1),u.hp-u.max*.04);if(n>0){u.hp-=n;note(u,{burnt:n});}}}
  let bolt=ground?.key==='storm'?ground.from:Infinity;
  // A mine for each ship of the front rows, as it gets there. Wings have cleared
  // some of them, for the largest ships first.
  const mines=ground?.key==='mines'?[0,1].flatMap(side=>{
    const swept=sides[side].filter(u=>u.wing&&u.here).length*ground.clears;
    return sides[side].filter(u=>u.row==='front').sort((a,b)=>b.max-a.max||a.index-b.index).slice(swept).map((u,i)=>({u,at:u.from+1.2+i*.7+side*.3}));
  }).sort((a,b)=>a.at-b.at):[];
  function terrain(){
    while(mines.length&&t>=mines[0].at-1e-6){const {u}=mines.shift();if(!alive(u))continue;struck.push({t,u,key:'mines'});harm(u,u.max*ground.bite,'mines');}
    if(t>=bolt-1e-6){
      bolt+=ground.every;
      // The storm feeds every shield there is, also one that was shot down.
      for(const u of units)if(alive(u)&&u.shield<cap(u)){const down=u.shield<1;u.shield=cap(u);u.back=Infinity;note(u,down?{up:true}:{});}
      for(const side of [0,1]){
        const u=sides[side].filter(u=>!u.wing&&u.row!=='flag'&&alive(u)&&u.shield<1).sort((a,b)=>b.hp-a.hp)[0];
        if(u){struck.push({t,u,key:'storm'});harm(u,u.max*ground.bite,'storm');}
      }
    }
  }
  // How much of its fleet is left, for a boss that changes as it is worn down.
  const hulls=sides[1].filter(u=>!u.wing),whole=hulls.reduce((n,u)=>n+u.max,0);
  // What was mended does not bring back a phase that is over.
  let least=1;const left=()=>least=Math.min(least,hulls.reduce((n,u)=>n+Math.max(0,u.hp),0)/whole);
  // Behind the guards of their king the others take less.
  const held=u=>u.guard*(u.side&&u.kind!=='battleship'&&doing('aegis')&&sides[1].some(v=>v.kind==='battleship'&&alive(v))?deeds.find(d=>d.key==='aegis').takes:1);
  const doing=key=>deeds.some(d=>d.key===key&&active(d,left()));
  const on=new Map(deeds.map(d=>[d,false]));
  const step=.1;let mend=0;
  const stop=Math.min(longest,until);
  while(!over&&t<stop-1e-6){
    while(queue.length&&queue[0].at<=Math.min(t+step,stop)){
      const hit=queue.shift();const old=t;t=hit.at;land(hit);t=old;
      if(over)break;
    }
    if(over)break;
    // Out of it in the middle of a step: nothing after that moment counts.
    if(t+step>stop+1e-6){t=stop;break;}
    t+=step;
    if(task?.until&&t>=task.until-1e-6){over={winner:task.key==='hold'||task.key==='escort'?0:1,t,why:'time'};break;}
    // They come with what they have, and with what those who are there lend them. Then they lend.
    const come=units.filter(u=>!u.here&&t>=u.from-1e-6);
    if(come.length){
      for(const u of come)u.here=true;
      for(const u of come)if(u.shield!==cap(u)){u.shield=cap(u);note(u,{});}
      const lent=new Map();for(const u of come)for(const l of u.out)if(l.kind==='shield'&&alive(l.to)&&!come.includes(l.to)&&l.to.back===Infinity)lent.set(l.to,(lent.get(l.to)??0)+l.n);
      for(const [u,n] of lent){const none=u.shield<1;u.shield=Math.min(cap(u),u.shield+n);note(u,none?{up:true,lent:true}:{});}
    }
    if(ground){terrain();if(over)break;}
    for(const d of deeds){
      const now=active(d,left());
      // A phase begins its own count.
      if(now&&!on.get(d)){if(d.above!==undefined||d.below!==undefined){d.next=t+(d.from??0)+(d.every?1:0);told.push({key:d.key,t,phase:true});}on.set(d,true);if(d.quick)for(const u of sides[1])u.quick*=d.quick;}
      if(!now||!d.every||t<d.next-1e-6)continue;
      // The axe waits for somebody to fall below its mark, and counts from the
      // blow. What did not happen is not told.
      const did=perform(d);if(did)told.push({key:d.key,t});
      if(d.key!=='axe')d.next+=d.every;else if(did)d.next=t+d.every;
    }
    for(const u of units)if(u.cloak&&alive(u)&&!u.hid&&t>=u.bare)hide(u);
    for(const u of units){
      if(!alive(u))continue;
      if(t>=u.back){u.back=Infinity;u.shield=cap(u)*(.6+(tech[u.side].restart??0));if(u.shield)note(u,{up:true});}
      if(u.weld)nurse(u);
      for(const w of u.arms)if(t>=w.next-1e-6&&!(u.hid&&holds(u,w))){
        rng.turn?.(w.id,w.shots+1);
        let wait=shoot(u,w);
        // A cloaked gun has loaded since it was last ready, not since it fired.
        if(wait!==.5){const from=u.cloak?w.next:t;wait=loadedAt(u,from,wait)-from;}
        // With nothing in sight to aim at it gives up hiding, or two cloaked
        // fleets would wait for each other for ever.
        if(u.hid&&wait===.5&&t-u.hid.from>4)reveal(u);
        w.next=w.once&&wait!==.5?Infinity:u.cloak&&wait!==.5?Math.max(t+.2,w.next+wait):t+wait;
      }
    }
    if(t>=mend+1-1e-6){
      mend++;
      if(ground?.burn)scorch();
      for(const u of units)if(u.regen&&alive(u)&&u.shield>0&&u.shield<cap(u)){u.shield=Math.min(cap(u),u.shield+u.regen*cap(u));note(u,{});}
      for(const u of units)if(alive(u)&&u.hp<u.max){
        const lent=gain(u,'repair'),n=Math.min(u.mend+lent,u.max-u.hp);
        if(!n)continue;
        // All crews share the hull actually restored, even on the last tick.
        if(log){
          const share=n/(u.mend+lent);
          u.mended+=u.mend*share;
          if(lent)for(const l of u.in)if(l.kind==='repair'&&linked(l))l.from.mended+=l.n*share;
        }
        u.hp+=n;if(lent)helped(u,'repair',n*lent/(u.mend+lent));note(u,{mend:Math.round(n)});}
    }
  }
  const winner=over?.winner??(sides[0][0].hp/sides[0][0].max>=sides[1][0].hp/sides[1][0].max?0:1);
  // An enemy that was still on its way was never there.
  const end=over?.t??t,there=u=>u.from<=end;
  for(const l of [sides[1],units])if(!l.every(there))l.splice(0,l.length,...l.filter(u=>!u.side||there(u)));
  return {winner:!over&&until<longest?1:winner,...(!over&&until<longest?{fled:true}:{}),...(sides[0][0].spared?{spared:true}:{}),...(seed===undefined?{}:{seed}),t:over?.t??t,units,sides,events:events.sort((a,b)=>a.t-b.t),marks:marks.sort((a,b)=>a.t-b.t),fleets:[a,b],brittle,...(over?.why?{why:over.why}:{}),...(struck.length?{struck}:{}),score,team,welds,luck,...(deeds.length?{deeds:told}:{})};
}
// Battle i always has the same luck, so the same two fleets get the same odds.
// The luck belongs to each shot of each weapon (turn). In one long row of
// numbers a single fighter more would give every other gun other luck, and
// then a better card could cost three percent by chance alone. The days of the
// gun crews, which decide the most, are spread evenly over the battles.
const mix=(a,b)=>{let s=Math.imul(a+1,0x9e3779b1)^Math.imul(b+1,0x85ebca6b);s=Math.imul(s^s>>>15,0x2c1b3c6d);return s^s>>>13;};
export function dice(i){
  let s=mix(i,0);
  const rng=()=>{s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};
  rng.turn=(id,shot)=>{s=mix(mix(i,id),shot);};
  rng.days=[.7548776662466927,.5698402909980532].map(x=>(.5+(i+1)*x)%1);
  return rng;
}
// Who a ship and a weapon is, whatever its level, its place and what else is on
// board: the first cruiser, and the first torpedo of it.
const kindsOf=Object.keys(cards);
function name(units){
  const nth=(seen,kind)=>{const n=seen[kind]??0;seen[kind]=n+1;return kindsOf.indexOf(kind)+1+40*n;},ships=[{},{}];
  for(const u of units){
    u.id=(nth(ships[u.side],u.kind)*2+u.side)*1000;
    const arms={};for(const w of u.arms)w.id=u.id+(w.module?nth(arms,w.module):w.kind==='flak'?999:998);
  }
}
// fates keeps count of how it goes for the ships of the first fleet.
export function wins(a,b,from,to,fates,brittle){
  let won=0;
  for(let i=from;i<to;i++){
    const r=fight(a,b,{rng:dice(i),brittle}),ok=r.winner===0;won+=ok;
    // Who did not come home from a victory, battle by battle, since a repair ship saves one of them.
    if(fates&&ok){const l=r.sides[0].filter(u=>u.hp<=0&&!u.guest).map(place).join(' '),all=fates.gone??={};all[l]=(all[l]??0)+1;}
    if(fates)for(const u of r.sides[0]){
      const f=fates[place(u)]??={n:0,lived:0,fell:0,at:0,flak:0,left:0,home:0,hull:0};
      f.n++;f.left+=Math.max(0,u.hp)/u.max;f.lived+=Math.min(1,u.die/r.t);
      if(u.die<=r.t){f.fell++;f.at+=u.die;f.flak+=u.by==='flak';}
      // How much hull there is left after a victory.
      if(ok&&u.hp>0){f.home++;f.hull+=u.hp/u.max;}
    }
  }
  return won;
}
export const place=u=>u.row+u.n;
// When a wing is as good as always shot down in the first part of a battle: after how
// many, and whether it is their flak or their fighters that do it.
export const doomed=f=>f&&f.fell>.8*f.n&&f.at/f.fell<15?{after:Math.round(f.at/f.fell),flak:f.flak*2>=f.fell}:null;
// What a change that should have helped did instead, when the chance did not
// rise. was and now are {units,fates} of the two fleets, them is the enemy.
export function catches(was,now,them){
  const wings=now.units.filter(u=>u.wing).filter(u=>{const o=was.units.find(o=>place(o)===place(u));return o?.kind!==u.kind||o.level!==u.level;});
  for(const u of wings){const d=doomed(now.fates[place(u)]);if(d)return {kind:d.flak?'flak':'hunted',u,after:d.after};}
  // A lance goes for the weakest ship it can reach, which may now be another.
  const prey=units=>{const row=['front','back','flag'].map(row=>units.filter(u=>u.row===row)).find(l=>l.length);return row.reduce((a,b)=>b.hp+b.shield<a.hp+a.shield?b:a);};
  const same=u=>was.units.find(o=>place(o)===place(u)&&o.kind===u.kind),drop=u=>same(u)&&was.fates[place(u)]&&now.fates[place(u)]?was.fates[place(u)].lived/was.fates[place(u)].n-now.fates[place(u)].lived/now.fates[place(u)].n:0;
  const u=now.units.reduce((a,b)=>drop(b)>drop(a)?b:a);
  if(drop(u)<.08)return null;
  return {kind:them.some(v=>v.arms.some(w=>w.kind==='lance'))&&u===prey(now.units)&&place(prey(was.units))!==place(u)?'lance':'sooner',u};
}
// The very first battle is always won: the same two fleets again with other luck, and
// if that is not enough, against the same ships as weak as an enemy can be. record.ease
// says so: with it and the seed the battle can be fought again as it was.
export const eased=b=>{const w=u=>u&&{...u,level:lowest,modules:u.modules.map(m=>({...m,level:lowest}))};return {...b,hull:.15,flag:w(b.flag),front:b.front.map(w),back:b.back.map(w),wings:b.wings.map(w)};};
export function surely(a,b,record,seed){
  for(let i=1;record.winner&&i<240;i++){const ease=i>=40;record=fight(a,ease?eased(b):b,{log:true,seed:seed(i)});if(ease)record.ease=true;}
  return record;
}
export const odds=(a,b,runs=80)=>wins(a,b,0,runs)/runs;
