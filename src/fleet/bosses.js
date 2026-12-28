// The bosses, by the sector they hold (career.js). Each has something that no
// other fleet does, at a time that is known. It is told on the map before the
// first battle of the act, so that a fleet can be built against it. No pictures
// here: fight() in combat.js plays it with the weapons that are there already.
//   line   who they are, in one line
//   acts   what they do, one after the other for the last of them
//     from, every  seconds into the battle, and between two of them
//     below        only when so much of its hull is left (above: until then)
//   weak   what answers it, as in threat.js
const pc=n=>`${Math.round(100*n)}%`;
export const deeds={
  // The ship with the most hull in the front row, or the flagship behind an empty one.
  hammer:{name:'Hammer blow',icon:'driver',from:9,every:11,bite:.45,
    say:d=>`Every ${d.every} s it takes ${pc(d.bite)} of a whole hull from the toughest ship in your front row`,tip:'Keep your big ships in the back row, and something cheap in front'},
  // Thrusters get clear of a part of it, as of every black hole.
  core:{name:'Dark core',icon:'gravity',from:8,every:12,share:.24,
    say:d=>`Every ${d.every} s a black hole takes ${pc(d.share)} of the hull your flagship has left, and its shield`,tip:'Thrusters on your flagship, or win fast'},
  // Its ships get their shields back for as long as the one in the middle of the back row is there.
  relay:{name:'Shield relay',icon:'shield',from:8,every:8,
    say:d=>`Every ${d.every} s all its shields are full again, while its repair ship lives`,tip:'Reach the repair ship behind the front, or go past the shields with torpedoes'},
  // A new wing each time, bombers and fighters by turns.
  brood:{name:'Brood',icon:'bomber',from:12,every:13,
    say:d=>`Every ${d.every} s it launches a new wing, first bombers and then fighters`,tip:'Flak and fighters, more than you think'},
  // Whoever is badly hurt is finished off.
  axe:{name:'Execution',icon:'lance',from:7,every:7,under:.4,
    say:d=>`Every ${d.every} s it destroys a ship of yours that has less than ${pc(d.under)} hull. Never the flagship`,tip:'Come with whole ships, and with some that mend them'},
  // What guns do to it comes back.
  mirror:{name:'Mirror hull',icon:'prism',back:.3,
    say:d=>`Guns and beams that hit it take ${pc(d.back)} of the damage back`,tip:'Drones, torpedoes, arcs and wings are not thrown back'},
  // Late in the battle everything goes faster.
  frenzy:{name:'Feeding frenzy',icon:'loader',quick:1.6,feast:.06,
    say:d=>`It fires ${pc(d.quick-1)} faster, and every ship that falls gives it ${pc(d.feast)} hull`,tip:'Keep your fleet together until here, then hit it with everything'}
};
const does=(key,more={})=>({key,...deeds[key],...more});
export const bosses=[
  {key:'hammer',line:'It breaks the strongest first, and the rest give up by themselves.',acts:[does('hammer')],weak:['engines','driver']},
  {key:'eclipse',line:'Nobody has seen its face. There is only a hole where the stars were.',acts:[does('core')],weak:['engines','repair']},
  {key:'warden',line:'It has never lost a gate. It has never opened one either.',acts:[does('relay')],weak:['torpedo','arc']},
  {key:'leviathan',line:'Old, slow and full of young.',acts:[does('brood')],weak:['flak','fighters']},
  {key:'executioner',line:'It is patient. It waits until you bleed.',acts:[does('axe')],weak:['repair','armour']},
  {key:'devourer',line:'It put out six suns. Yours is the next.',acts:[does('mirror',{above:.66}),does('core',{above:.33,below:.66,from:0,every:10}),does('frenzy',{below:.33})],weak:['swarm','engines']}
];
export const bossAt=pic=>bosses[pic];
// When a deed is on, for a boss with so much of its hull left.
export const active=(d,left)=>left<=(d.below??1)&&left>(d.above??0);
export const phaseText=d=>d.above&&!d.below?`Until ${pc(d.above)} hull`:d.below&&d.above?`From ${pc(d.below)} hull`:d.below?`Below ${pc(d.below)} hull`:'';
export const brood=(level,n)=>({kind:n%2?'fighters':'bombers',level,modules:[],from:0});
