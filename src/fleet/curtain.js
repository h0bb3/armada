import {overture} from './overture.js';

// The worker that draws the title. Hulls and shaders are built here, seconds of
// work on a phone, while the buttons of the title answer at once (title.js).
// The engine paints one texture with a canvas of the page.
self.document??={createElement:()=>new OffscreenCanvas(1,1)};
let show=null,size=null,held=false,time=0,last=0;
const fail=e=>{show=null;console.warn('title',e);postMessage('failed');close();};
// A canvas that has got another size is empty, so it is drawn at once.
const redraw=f=>{f();show.draw(time);};
// Too much for this machine: fewer pixels, never fewer ships. Where that changes
// nothing it was something else, a phone that saves power, and it gets them back.
let frames=0,spent=0,slow=0,was=0,rest=false;
function adapt(gap){
  if(rest||time<1||gap>.5)return;
  frames++;spent+=gap;if(spent<1.5)return;
  const rate=frames/spent;frames=spent=0;slow=rate<45?slow+1:0;
  if(was&&slow&&rate<was*1.12){rest=true;return redraw(()=>show.rescale(show.scale/.82));}
  if(slow<2)return void(slow||(was=0));
  slow=0;if(show.scale<.5){rest=true;return;}
  was=rate;redraw(()=>show.rescale(show.scale*.82));
}
function tick(now){
  if(!show)return;requestAnimationFrame(tick);
  // A phone that shows 120 pictures a second gets warm for nothing.
  if(held||now-last<10)return;
  const gap=(now-last)/1000;last=now;time+=Math.min(.1,gap);
  show.draw(time);adapt(gap);
}
onmessage=async({data})=>{
  if(data.kind==='size'){size=data;if(show)redraw(()=>show.resize(data.width,data.height,data.ratio,data.menu));}
  if(data.kind==='hold')held=data.on;
  if(data.kind!=='begin')return;
  try{
    size=data;data.canvas.addEventListener('webglcontextlost',()=>fail('context lost'));
    const o=overture(data.canvas,data);await o.load(data.fleet);
    // The first picture waits for the last shaders. The clock begins after it.
    o.resize(size.width,size.height,size.ratio,size.menu);o.draw(0);show=o;
    requestAnimationFrame(()=>{show.draw(0);postMessage('ready');requestAnimationFrame(now=>{last=now-16;tick(now);});});
  }catch(e){fail(e);}
};
