import {overture} from './overture.js';

// The worker that draws the title. Hulls and shaders are built here, seconds of
// work on a phone, while the buttons of the title answer at once (title.js).
// The engine paints one texture with a canvas of the page.
self.document??={createElement:()=>new OffscreenCanvas(1,1)};
let show=null,held=false,time=0,age=0,last=0,frames=0,spent=0,slow=0;
const say=kind=>postMessage(kind);
const fail=e=>{show=null;console.warn('title',e);say('failed');close();};
function tick(now){
  if(!show)return;requestAnimationFrame(tick);
  // No faster than sixty a second: a phone at 120 gets warm for nothing.
  if(held||now-last<14)return;
  const gap=(now-last)/1000,dt=Math.min(.1,gap);last=now;
  age+=dt;if(show.world)time+=dt;
  show.draw(time,age);
  // Too much for this machine: fewer pixels, never fewer ships.
  if(show.world&&time>1&&gap<.5){frames++;spent+=gap;if(spent>1.5){slow=frames/spent<45?slow+1:0;if(slow>1&&show.scale>.5){show.rescale(show.scale*.82);slow=0;}frames=spent=0;}}
}
onmessage=async({data})=>{
  if(data.kind==='size'){size=data;show?.resize(data.width,data.height,data.ratio);}
  if(data.kind==='hold')held=data.on;
  if(data.kind!=='begin')return;
  try{
    size=data;data.canvas.addEventListener('webglcontextlost',()=>fail('context lost'));
    const o=overture(data.canvas,data);await o.open();o.resize(size.width,size.height,size.ratio);o.draw(0);
    show=o;say('open');requestAnimationFrame(now=>{last=now-20;tick(now);});
    // What is on the way to the screen gets there first.
    await new Promise(r=>setTimeout(r,60));
    await o.enter(data.fleet);say('manned');
  }catch(e){fail(e);}
};
let size=null;
