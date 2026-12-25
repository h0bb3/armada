import {lay} from './yard.js';

// The worker that builds the hulls of the interface.
onmessage=({data:{id,...order}})=>{const hull=lay(order);postMessage({id,hull},[hull.position.buffer,hull.normal.buffer,hull.color.buffer,hull.nozzle.buffer,hull.zone.buffer,hull.tear.buffer,hull.edges.buffer]);};
