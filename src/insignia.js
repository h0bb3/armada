const emblems=[
  'M10 1 20 16 10 11 0 16Z M6 16 10 14 14 16 10 19Z',
  'M1 1 10 6 19 1 16 11 10 18 4 11 3 7 10 12 16 7 10 9Z',
  'M10 0 13 9 10 20 7 9Z M4 4 6 10 4 16 2 10Z M16 4 18 10 16 16 14 10Z'
];
export function emblem(f,attributes=''){
  return '<svg viewBox="0 0 20 20" aria-hidden="true"'+attributes+'><path d="'+emblems[f.family]+'"/></svg>';
}
export function insignia(f){return emblem(f)+f.name;}
