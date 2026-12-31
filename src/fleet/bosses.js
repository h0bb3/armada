// The bosses, by the sector they hold (career.js). Each has something that no
// other fleet does, at a time that is known. It is told on the map before the
// first battle of the act, so that a fleet can be built against it. No pictures
// here: fight() in combat.js plays it with the weapons that are there already.
//   line   who they are, in one line
//   acts   what they do, one after the other for the last of them
//     from, every  seconds into the battle, and between two of them
//     below        only when so much of its fleet is left (above: until then). Its
//                  flagship is reached last, when the battle is as good as decided
//   tip    what is true of it and can be used, never what to do: what is right for
//          most hands made others worse (tools/advice.mjs). It is read alone after a
//          defeat, so it says for itself what it is about
//   anchor so much of a black hole does nothing to its flagship: one on yours and
//          bombers after it used to beat everything
//   weak   what answers it, as in threat.js. Measured with tools/bosses.mjs: the
//          first guesses were wrong for most of them
const pc=n=>`${Math.round(100*n)}%`;
export const deeds={
  // The ship with the most hull in the front row, or the flagship behind an empty one.
  hammer:{name:'Hammer blow',icon:'driver',from:9,every:11,bite:.45,
    say:d=>`Every ${d.every} s it takes ${pc(d.bite)} of a whole hull from the toughest ship in your front row`,tip:'It reaches the back row only when nobody is in front. But your front may need its big ship more'},
  // Thrusters get clear of a part of it, as of every black hole.
  core:{name:'Dark core',icon:'gravity',from:8,every:10,share:.3,
    say:d=>`Every ${d.every} s a black hole takes ${pc(d.share)} of a whole hull from your flagship, and its shield`,tip:'Thrusters on your flagship make it take less, except in heavy gravity. The shield goes anyway'},
  // Its ships get their shields back for as long as the one in the middle of the back row is there.
  relay:{name:'Shield relay',icon:'shield',from:6,every:6,
    say:d=>`Every ${d.every} s all its shields are full again, while its repair ship lives`,tip:'It stops when their repair ship in the back row falls'},
  // A new wing each time, bombers and fighters by turns.
  brood:{name:'Brood',icon:'bomber',from:6,every:9,
    say:d=>`Every ${d.every} s it launches two more wings of young bombers. They hit hard and die fast`,tip:'Flak and fighters shoot the young bombers down'},
  // Whoever is badly hurt is finished off.
  axe:{name:'Execution',icon:'lance',from:6,every:6,under:.45,
    say:d=>`Every ${d.every} s it destroys a ship of yours that has less than ${pc(d.under)} hull`,tip:'It aims only at ships below 45% hull, not at your wings or your flagship'},
  // What guns do to it comes back.
  mirror:{name:'Mirror hulls',icon:'prism',back:.35,
    say:d=>`Guns and beams that hit its ships take ${pc(d.back)} of the damage back`,tip:'Torpedoes, drones, arcs and wings are not thrown back'},
  // Late in the battle everything goes faster.
  frenzy:{name:'Feeding frenzy',icon:'loader',quick:1.6,feast:.08,
    say:d=>`Its ships fire ${pc(d.quick-1)} faster, and each of yours that falls gives its flagship ${pc(d.feast)} hull`,tip:'It gets no hull for a wing that falls'},
  // One of its friends each time, for as long as there are any.
  tide:{name:'Reinforcements',icon:'waves',from:9,every:9,many:3,
    say:d=>`Every ${d.every} s another ship jumps in to help it, ${d.many} in all`,tip:'The sooner their flagship falls, the fewer of them you meet'},
  // The guns of a whole row, for a moment.
  flash:{name:'Blinding light',icon:'day',from:6,every:9,still:3,bite:.02,
    say:d=>`Every ${d.every} s it blinds your front row. Those ships can not fire for ${d.still} s`,tip:'Your back row and your wings fire on. But your front may need its guns more'},
  // All of them behind the guards.
  aegis:{name:'Royal guard',icon:'crown',takes:.6,
    say:d=>`While one of its battleships lives, all its other ships take ${pc(1-d.takes)} less damage`,tip:'The two battleships themselves take full damage'}
};
// Plain numbers and words: a fleet is sent to the workers that fight for the odds.
const does=(key,more={})=>{const {say,...d}=deeds[key];return {key,...d,...more};};
export const tell=d=>deeds[d.key].say(d);
export const bosses=[
  {key:'hammer',line:'It breaks the strongest first, and the rest give up by themselves.',acts:[does('hammer')],weak:['medic','bombers']},
  {key:'eclipse',line:'Nobody has seen its face. There is only a hole where the stars were.',acts:[does('core')],anchor:.5,weak:['engines','repair']},
  {key:'warden',line:'It has never lost a gate. It has never opened one either.',acts:[does('relay')],weak:['driver','prism']},
  {key:'leviathan',line:'Old, slow and full of young.',acts:[does('brood')],weak:['flak','fighters']},
  {key:'executioner',line:'It is patient. It waits until you bleed.',acts:[does('axe')],weak:['cloak','driver']},
  {key:'devourer',line:'It put out six suns. Yours is the next.',acts:[does('mirror',{above:.66}),does('core',{above:.33,below:.66,from:0,every:8}),does('frenzy',{below:.33})],anchor:.5,weak:['medic','loader']},
  {key:'harvester',line:'It takes what others leave behind. It is never alone for long.',acts:[does('tide')],weak:['loader','bombers']},
  {key:'mirage',line:'What you see is where it was.',acts:[does('flash')],weak:['bombers','prism']},
  {key:'regent',line:'The king is dead. It has not told anybody.',acts:[does('aegis')],weak:['loader','driver']},
  {key:'sovereign',line:'Every fleet that came here is still here.',acts:[does('flash',{above:.66}),does('hammer',{above:.33,below:.66,from:0,every:8}),does('axe',{below:.33,from:1})],anchor:.5,weak:['bombers','loader']}
];
export const bossAt=pic=>bosses[pic];
// When a deed is on, for a boss with so much of its fleet left.
export const active=(d,left)=>left<=(d.below??1)&&left>(d.above??0);
export const phaseText=d=>d.above&&!d.below?`Its fleet above ${pc(d.above)}`:d.below&&d.above?`From ${pc(d.below)} to ${pc(d.above)}`:d.below?`Below ${pc(d.below)}`:'';
export const brood=(level,n)=>['bombers','bombers'].map(kind=>({kind,level,modules:[],frail:.4,fierce:1.5}));
