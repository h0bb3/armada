// Fights the battles behind the win chance beside the page, so that the page
// keeps moving. Battle i is the same wherever it is fought.
import {wins} from './combat.js';
onmessage=({data:{a,b,from,to}})=>{const fates={};postMessage({won:wins(a,b,from,to,fates),fates});};
