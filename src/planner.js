import {makeWorld} from './world.js';
import {pack} from './plan.js';

self.onmessage=({data:seed})=>{
  const start=performance.now();
  const world=makeWorld(seed);
  const ms=performance.now()-start;
  const [data,buffers]=pack(world);
  self.postMessage({...data,ms,version:'PLANNER_VERSION'},buffers);
};
