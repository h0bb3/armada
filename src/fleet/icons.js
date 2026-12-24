// Small line drawings, one for every module.
const p={
  shield:'<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/>',
  armour:'<path d="M4 6h7v5H4zM13 6h7v5h-7zM4 13h7v5H4zM13 13h7v5h-7z"/>',
  engines:'<path d="M5 7l5 5-5 5M12 7l5 5-5 5"/>',
  loader:'<path d="M19 12a7 7 0 1 1-2.5-5.4M19 3v4.5h-4.5"/>',
  repair:'<path d="M12 5v14M5 12h14"/>',
  rail:'<path d="M3 12h11M10 8l5 4-5 4M18 7v10M21 9v6"/>',
  ion:'<circle cx="12" cy="12" r="3"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/>',
  torpedo:'<path d="M4 12c4-4 9-4 13-1l3 1-3 1c-4 3-9 3-13-1zM6 8l3 2M6 16l3-2"/>',
  flak:'<path d="M12 4v5M12 15v5M4 12h5M15 12h5M6.500 6.500l3 3M14.500 14.500l3 3M17.500 6.500l-3 3M9.500 14.500l-3 3"/>',
  lance:'<path d="M3 21L21 3M15 3h6v6"/>',
  driver:'<ellipse cx="7" cy="12" rx="2.500" ry="6"/><ellipse cx="13" cy="12" rx="2.500" ry="6"/><path d="M15.500 12H22"/>',
  arc:'<path d="M13 3L6 13h5l-1 8 8-11h-5z"/>',
  swarm:'<path d="M5 6l3 1.500L5 9zM12 4l3 1.500L12 7zM17 10l3 1.500-3 1.500zM10 11l3 1.500-3 1.500zM5 15l3 1.500L5 18zM13 17l3 1.500-3 1.500z"/>',
  prism:'<path d="M9 5l6 12H3zM12 10l9-4M13.500 12.500h8M14.500 15l7 3"/>',
  gravity:'<circle cx="12" cy="12" r="3.500"/><path d="M3 14c3 5 13 5 18-1M21 10C18 5 8 5 3 11"/>',
  heart:'<path d="M12 20C5 15 3 11 4.500 7.500 6 4.500 10 4.500 12 8c2-3.500 6-3.500 7.500-.5C21 11 19 15 12 20z"/>',
  hit:'<circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>',
  craft:'<path d="M12 3l3 9 6 5-6-1-3 4-3-4-6 1 6-5z"/>',
  bomber:'<path d="M12 6l9 9-4 1-2-1.500L12 18l-3-3.500L7 16l-4-1z"/>',
  gun:'<path d="M4 15h8v4H4zM8 15l2-5M10 10l10-4"/>',
  sound:'<path d="M4 9v6h4l5 4V5L8 9zM16 9c1.500 1.500 1.500 4.500 0 6M18.500 6.500c3 3 3 8 0 11"/>',
  mute:'<path d="M4 9v6h4l5 4V5L8 9zM16 9.500l5 5M21 9.500l-5 5"/>',
  close:'<path d="M6 6l12 12M18 6L6 18"/>',
  up:'<path d="M6 14l6-6 6 6M6 19l6-6 6 6"/>',
  wrench:'<path d="M20 6.500a5 5 0 0 1-6.600 5.700L7 18.600a2 2 0 0 1-2.900-2.900l6.400-6.400A5 5 0 0 1 16.200 2.700L13.500 5.500l1 3 3 1z"/>',
  hangar:'<path d="M3 19V9l9-5 9 5v10M7 19v-7h10v7M12 19v-4M10 16.500l2-2 2 2"/>',
  cover:'<path d="M4 6h16M4 9.500h16M12 21v-8M8.500 16l3.500-3.500 3.500 3.500"/>',
  link:'<circle cx="5.500" cy="12" r="2.500"/><circle cx="18.500" cy="12" r="2.500"/><path d="M8 12h8"/>',
  down:'<path d="M6 10l6 6 6-6M6 5l6 6 6-6"/>',
  pause:'<path d="M8.500 5v14M15.500 5v14"/>',
  play:'<path d="M7 4.500v15L19.500 12z"/>',
  fly:'<path d="M12 2.500L20 20.500l-8-4-8 4zM12 16.500V10"/>',
  camera:'<path d="M4 6.500h10q2 0 2 2v7q0 2-2 2H4q-2 0-2-2v-7q0-2 2-2zM16 10.500l6-3v9l-6-3"/>'
};
export const icon=(name,extra='')=>`<svg class="i ${extra}" viewBox="0 0 24 24" aria-hidden="true">${p[name]??''}</svg>`;
export const scrap='<svg class="i scrap" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500l8.500 5v9L12 21.500l-8.500-5v-9z"/><circle cx="12" cy="12" r="3.300"/></svg>';
export const star='<svg class="i cmd" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.700 6 6.300.700-4.700 4.300 1.300 6.300L12 17l-5.600 3.300 1.300-6.300L3 9.700 9.300 9z"/></svg>';
