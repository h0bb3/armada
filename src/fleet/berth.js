import {lay} from './yard.js';

// The worker that builds the hulls of the interface.
onmessage=({data})=>{const h=lay(data);postMessage(h,[h.position.buffer,h.normal.buffer,h.color.buffer,h.nozzle.buffer]);};
