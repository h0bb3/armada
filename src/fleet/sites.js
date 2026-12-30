// Where a battle is fought and what it is about. Every guarded system of the map has
// a ground, that does the same to both fleets, and a task, that says how the battle is
// won. They are written down with whoever waits there ({n,kind,of,ground,task}), go
// into the enemy fleet as plain numbers (enemyFleet in cards.js), and from there
// fight() in combat.js plays them. So the chances, the replay and what is said after
// a game over all know them. No pictures here.
//   say    what it does, with the numbers that it does it with
//   tip    what to do about it
//   weak   what answers it, and avoid what is worth less there. Measured: what one
//          more of a kind gives, against the same in open space (tools/sites.mjs)
//   even   how much stronger an enemy can be there and still be an even fight,
//          measured with the same tool. The enemy is made that much stronger or
//          weaker, so a ground asks for another fleet but not for a better one
const pc=n=>`${Math.round(100*n)}%`;
export const grounds={
  belt:{name:'Asteroid belt',icon:'rocks',stops:.55,
    say:d=>`Rocks stop ${pc(d.stops)} of all shells and bolts, yours and theirs`,tip:'Torpedoes, beams, arcs, drones and wings get through',weak:['swarm','bombers','longshot','fighters'],avoid:['driver','rail','ion'],even:0.97},
  nebula:{name:'Nebula',icon:'cloud',noShield:true,
    say:()=>'No shield works in here, yours or theirs',tip:'Bring hull and repairs, and leave the shields at home',weak:['swarm','arc','cloak'],avoid:['shield','reflector'],even:1.06},
  storm:{name:'Ion storm',icon:'arc',from:5,every:5,bite:.25,
    say:d=>`Every ${d.every} s lightning fills all shields, and takes ${pc(d.bite)} of a whole hull from one ship in each fleet without one`,tip:'A shield also covers the ships next to it',weak:['shield','reflector','ion'],avoid:['armour','engines'],even:0.9},
  heat:{name:'Solar fire',icon:'sun',burn:.018,
    say:d=>`Every ship burns: ${(100*d.burn).toFixed(1)}% of a whole hull each second. It never finishes one off`,tip:'Win fast, or bring repairs',weak:['repair','control','gravity'],avoid:['engines','armour'],even:0.99},
  mines:{name:'Minefield',icon:'mine',bite:.42,clears:2,
    say:d=>`Each ship in the front rows hits a mine: ${pc(d.bite)} of a whole hull. A wing clears ${d.clears} mines`,tip:'Bring wings, or few ships in front',weak:['fighters','bombers'],avoid:['busters'],even:1.05},
  narrow:{name:'The narrows',icon:'narrow',late:16,
    say:d=>`Only two ships fit side by side. Those at the ends of a front row come through after ${d.late} s`,tip:'Your best ships in the middle of the front',weak:['medic','armour','repair'],avoid:['busters'],even:1.02},
  dust:{name:'Dust cloud',icon:'dust',dodge:.35,
    say:d=>`Nobody sees well: ${pc(d.dodge)} more of all shots miss`,tip:'Arcs and drones never miss',weak:['swarm','arc','repair'],avoid:['prism','lance'],even:0.99},
  well:{name:'Heavy gravity',icon:'gravity',still:true,slow:1.6,
    say:()=>'Nobody can dodge, and wings take longer to get there',tip:'Leave the thrusters at home. Big guns always hit',weak:['shard','loader'],avoid:['engines'],even:1.02}
};
export const tasks={
  waves:{name:'Second wave',icon:'waves',at:13,
    say:d=>`Half of them wait out of sight and jump in after ${d.at} s`,tip:'Break the first half before the others come',won:'Destroy their flagship',weak:['swarm','driver','ion'],avoid:['engines'],even:1.2},
  hold:{name:'Hold out',icon:'hold',until:22,
    say:d=>`They are far too many. Keep your flagship alive for ${d.until} s and help arrives`,tip:'Shields, hull and repairs. You do not have to sink anything',won:'Survive',weak:['medic','armour','control','plating'],avoid:['lance','driver','bombers'],even:1.64},
  chase:{name:'Stop the courier',icon:'engines',until:26,
    say:d=>`Their flagship jumps away after ${d.until} s. Destroy it before that`,tip:'Everything that hits hard, and what gets past the front',won:'Destroy their flagship in time',weak:['arc','rail','ion','lance'],avoid:['medic','engines','repair','armour'],even:0.82},
  escort:{name:'Bring them through',icon:'convoy',until:30,hull:220,
    say:d=>`A freighter flies with your back row. Keep it alive for ${d.until} s, or destroy their flagship`,tip:'A strong front, and flak against bombers',won:'Keep the freighter alive',weak:['medic','arc','destroyer','flak'],avoid:['bombers','torpedo'],even:0.84},
  fort:{name:'Fortress',icon:'fort',hull:2.6,guns:1.6,
    say:d=>`Their flagship is a fortress with ${d.hull} times the hull, and heavier guns`,tip:'It takes long. Repairs decide it',won:'Destroy the fortress',weak:['repair','medic','gravity'],avoid:['bombers'],even:0.93},
  hunt:{name:'Sink the transports',icon:'hit',marks:2,until:38,
    say:d=>`Sink the ${d.marks} transports in their back row within ${d.until} s. The rest does not matter`,tip:'Drones, bombers and long torpedoes reach the back row',won:'Sink both transports in time',weak:['bombers','rail','lance'],avoid:['engines','medic','repair'],even:1.07}
};
// Open space and a flagship to destroy: what every battle was before.
export const clear={name:'Open space',icon:'star',say:()=>'Nothing in the way',tip:'',weak:[],avoid:[],even:1};
export const rout={name:'Destroy the flagship',icon:'hit',say:()=>'The battle is won when their flagship falls',tip:'',won:'Destroy their flagship',weak:[],avoid:[],even:1};
export const groundOf=f=>f?.ground&&Object.hasOwn(grounds,f.ground)?{key:f.ground,...grounds[f.ground]}:{key:'',...clear};
export const taskOf=f=>f?.task&&Object.hasOwn(tasks,f.task)?{key:f.task,...tasks[f.task]}:{key:'',...rout};
// How much stronger whoever waits there is for it to be an even fight.
export const evenAt=f=>groundOf(f).even*taskOf(f).even;
// Plain numbers: a fleet is sent to the workers that fight for the odds.
const bare=({name,icon,say,tip,won,weak,avoid,even,...d})=>d;
export const sited=f=>({...(groundOf(f).key?{ground:bare(groundOf(f))}:{}),...(taskOf(f).key?{task:bare(taskOf(f))}:{})});
// Something no ground and no task is told about twice: the words for a fleet of the
// battle (plain numbers again) or for whoever waits on the map.
export const groundIn=e=>groundOf({ground:e?.ground?.key??e?.ground}),taskIn=e=>taskOf({task:e?.task?.key??e?.task});
// A battle that is lost without losing the flagship: nobody's game ends there.
export const spares=f=>['chase','escort','hunt'].includes(f?.task?.key??f?.task);
// Which modules do nothing on a ground, whoever carries them.
export const useless={nebula:['shield','reflector'],well:['engines']};
