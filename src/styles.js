// What differs between the three fleet styles outside the shipyard.
//   half    half the beam of a hull, in ship lengths, for collision boxes
//   core    the solid middle used by sight lines and heavy weapons
//   bay     where a wing leaves the hangar deck
//   ramp    launcher fallback, field: shield ellipsoid, wall: fracture beam
export const styles=[
  {half:.205,core:.2,bay:.18,ramp:.191,wide:2.05},
  {half:.35,core:.3,bay:.274,ramp:.279,wide:2.7},
  {half:.3,core:.27,bay:.25,ramp:.2,wide:3}
];
// The carrier of the grey fleet (flattop.js) is wider than its sisters. Its
// wings leave through the slip between its hangars: from where on the keel, how
// high, how far to each side of it and for how long they keep straight on.
const flattop={half:.25,core:.27,bay:.25,ramp:.2,wide:3.6};
// The freighter (hauler.js) is the same broad stack of cargo in every fleet.
const hauler={half:.18,core:.2,bay:.18,ramp:.18,wide:2.4};
export const slip={x:.04,y:-.004,z:.03,speed:27,until:1.9};
export const isFlattop=u=>u.medic==='carrier'&&!u.f.family;
export const isHauler=u=>u.medic==='freighter';
export const styleOf=u=>isFlattop(u)?flattop:isHauler(u)?hauler:styles[u.f.family];
// Which row of the measured tables (girth.js, ballast.js) a ship has.
export const rowOf=u=>isFlattop(u)?12:isHauler(u)?13:u.f.family*4+u.rank-1;
