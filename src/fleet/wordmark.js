// The name of the game, drawn as plates of a hull. The same outlines make the
// letters on the page (svg) and the ones that stand in space (overture.js).
// Every letter is [width, outlines], 100 high, with y upwards. A second list of
// an outline is the hole in it.
const A=[92,[[[[0,0],[34,100],[58,100],[92,0],[72,0],[46,79],[20,0]]],[[[37,16],[55,16],[50,31],[42,31]]]]];
const glyphs={
  A,
  R:[78,[[[[0,0],[0,100],[60,100],[77,83],[77,55],[64,42],[78,0],[58,0],[45,40],[18,40],[18,0]],[[18,56],[54,56],[59,61],[59,78],[53,84],[18,84]]]]],
  M:[102,[[[[0,0],[0,100],[20,100],[51,44],[82,100],[102,100],[102,0],[84,0],[84,66],[58,19],[44,19],[18,66],[18,0]]]]],
  D:[82,[[[[0,0],[0,100],[56,100],[82,74],[82,26],[56,0]],[[18,16],[49,16],[64,31],[64,69],[49,84],[18,84]]]]],
  F:[66,[[[[0,0],[0,100],[66,100],[60,84],[18,84],[18,60],[52,60],[46,44],[18,44],[18,0]]]]],
  L:[64,[[[[0,0],[0,100],[18,100],[18,16],[64,16],[58,0]]]]],
  E:[66,[[[[0,0],[0,100],[66,100],[60,84],[18,84],[18,59],[54,59],[48,43],[18,43],[18,16],[66,16],[60,0]]]]],
  T:[74,[[[[0,100],[74,100],[68,84],[46,84],[46,0],[28,0],[28,84],[6,84]]]]]
};
// Every letter of a word with its place along the line.
export function lay(word,gap=16){
  let x=0;const letters=[...word].map(c=>{const [width,parts]=glyphs[c],at=x;x+=width+gap;return {c,at,width,parts};});
  return {letters,width:x-gap};
}
const line=(l,x)=>l.map(([a,b],i)=>`${i?'L':'M'}${+(a+x).toFixed(1)} ${100-b}`).join('')+'Z';
export function svg(word,gap,attrs=''){
  const {letters,width}=lay(word,gap);
  return `<svg viewBox="0 0 ${width} 100" ${attrs}>${letters.map(({at,parts})=>`<path fill-rule="evenodd" d="${parts.map(p=>p.map(l=>line(l,at)).join('')).join('')}"/>`).join('')}</svg>`;
}
