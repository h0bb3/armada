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
