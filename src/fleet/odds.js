// Fights the battles behind the win chance beside the page, so that the page
// keeps moving. Battle i is the same wherever it is fought. The other question
// is how ready the deck is for the boss (ready.js).
import {wins} from './combat.js';
import {readiness} from './ready.js';
onmessage=({data:{a,b,from,to,hands,foes}})=>{if(hands)return postMessage(readiness(hands,foes));const fates={};postMessage({won:wins(a,b,from,to,fates),fates});};
