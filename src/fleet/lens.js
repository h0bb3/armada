// The map under the fingers. A drag moves it, two fingers or the wheel come closer, and
// it always starts whole. The field stays an ordinary box that scrolls, so that whatever
// brings a system into sight (the focus, scrollIntoView) goes on working. Coming closer
// only makes the systems wider (--z in fleet.css), and the words are as sharp as before.
const reach=touch=>touch?10:5; // as in hand.js: less than that is a press
const small=40;                // narrower systems have no room for a name
// across, down: the map in systems. busy(): the ships are flying, and nobody steers.
// told(): how much is in sight may have changed.
export function lens(field,cells,{across,down,busy,told}){
  let z=1,gliding=0,calm=0;
  const calmly=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
  // The systems themselves, without the air around them, on the screen.
  const box=()=>{const r=cells.getBoundingClientRect(),x=cells.clientLeft,y=cells.clientTop;return {left:r.left+x,top:r.top+y,width:r.width-2*x,height:r.height-2*y};};
  // As it is laid out, also while a picture of it glides: that is not how large it is.
  const frame=()=>(parseFloat(getComputedStyle(cells).width)-2*cells.clientLeft)/across/z;
  const fit=()=>Math.min((field.clientWidth-12)/across,(field.clientHeight-14)/down/1.155);
  // With all of it in sight. A map that is whole from the start comes no smaller.
  const least=()=>Math.min(1,fit()/frame());
  // As large as it is now, also when the panel below it grows by a line: the systems must not
  // change under the finger that chose one. Only another screen makes them another size.
  let screen='';const fix=()=>{if(field.clientHeight<20)return;screen=innerWidth+'x'+innerHeight;cells.style.setProperty('--fit',Math.min(128,fit()).toFixed(3)+'px');};
  // A system and what lies next to it stay in the picture.
  const most=()=>Math.max(1.25,Math.min(2.4,150/frame(),field.clientHeight*.52/frame()));
  const middle=()=>{const r=field.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];};
  // Which part of the map lies there, from 0 to 1 in both directions.
  const part=([x,y])=>{const b=box();return [(x-b.left)/b.width,(y-b.top)/b.height];};
  // There are 7 px of air above it and below it, which may well be outside.
  const whole=()=>field.scrollHeight<=field.clientHeight+14&&field.scrollWidth<=field.clientWidth+2;
  const names=()=>cells.classList.toggle('tiny',box().width/across<small);
  // This large, with that part of the map at that place on the screen.
  function put(k,[fx,fy],[x,y]){
    if(!field.isConnected)return;
    if(base){base=null;cells.style.transform='';pin.remove();}
    if(k!==z){
      // The ships glide to where they fly, and must not lag behind the map here.
      z=k;field.classList.add('zooming');clearTimeout(calm);calm=setTimeout(()=>field.classList.remove('zooming'),140);
      cells.style.setProperty('--z',z.toFixed(4));names();
    }
    const b=box();field.scrollLeft+=b.left+fx*b.width-x;field.scrollTop+=b.top+fy*b.height-y;note();told();
  }
  // The same as a picture of it, for as long as it changes. To lay out every system anew took a
  // slow phone two or three frames each time. put() comes last, and moves nothing then: the
  // sums are those of .cells in fleet.css.
  let base=null;const pin=document.createElement('i');pin.className='pin';
  function draw(k,[fx,fy],[x,y]){
    if(!field.isConnected)return;
    if(!base){
      const r=cells.getBoundingClientRect(),f=field.getBoundingClientRect(),air=cells.clientLeft;base={r,f,air,w:frame()};
      // A smaller picture would leave less to scroll, and pull the map along.
      pin.style.left=field.scrollWidth-1+'px';pin.style.top=field.scrollHeight-1+'px';field.append(pin);
    }
    const {r,f,air,w}=base,wide=across*w*k,tall=down*1.155*w*k,s=wide/(r.width-2*air);
    const side=(want,size,pad,from,room)=>size+2*pad<=room?from+(room-size)/2:Math.max(from+room-size-pad,Math.min(from+pad,want));
    const left=side(x-fx*wide,wide,Math.max(6,Math.min(30,(Math.max(1,k)-1)*60+6)),f.left,f.width),top=side(y-fy*tall,tall,7,f.top,f.height);
    cells.style.transform=`translate(${(left-r.left-s*air).toFixed(2)}px,${(top-r.top-s*cells.clientTop).toFixed(2)}px) scale(${s.toFixed(5)})`;
  }
  // Wherever a glide or two fingers had got to, it is laid out there.
  let shown=null;const live=(...to)=>{shown=to;draw(...to);},settle=()=>{if(base)put(...shown);shown=null;};
  const stop=()=>{cancelAnimationFrame(gliding);gliding=0;settle();};
  const held=k=>Math.max(least(),Math.min(most(),k));
  const zoom=(by,at=middle())=>{stop();put(held(z*by),part(at),at);};
  // Glides there. Gives how long that takes.
  function go(k,to,ms=280){
    stop();const from=z,was=part(middle());to=[to[0]??was[0],to[1]??was[1]];
    if(calmly())ms=0;if(!ms){put(k,to,middle());return 0;}
    const began=performance.now(),step=()=>{
      const t=Math.min(1,(performance.now()-began)/ms),e=1-(1-t)**3;gliding=t<1?requestAnimationFrame(step):0;
      if(field.isConnected)(t<1&&k!==from?live:put)(t<1?from*(k/from)**e:k,[was[0]+(to[0]-was[0])*e,was[1]+(to[1]-was[1])*e],middle());
    };
    gliding=requestAnimationFrame(step);return ms;
  }
  // A phone that is turned keeps the same part of the map in the middle, or all of it if all
  // of it was seen. A panel that only grows below it moves nothing.
  let seen=null,full=false;const same=()=>screen===innerWidth+'x'+innerHeight,note=()=>{if(same()){seen=part(middle());full=whole();}};
  field.addEventListener('scroll',note);
  new ResizeObserver(()=>{if(!screen||same()||!field.clientWidth)return;const to=seen,all=full;stop();fix();names();if(to)put(all?least():held(z),to,middle());told();}).observe(field);
  // Two fingers tell of themselves one by one, and one picture for both is enough.
  let due=0,job=null;const soon=f=>{job=f;due||=requestAnimationFrame(()=>{due=0;const f=job;job=null;f?.();});},now=()=>{const f=job;job=null;f?.();};
  // ---- fingers ----------------------------------------------------------------
  const pts=new Map();let drag=false,pinch=null,ended=false;
  // Every finger that is down holds on to the part of the map that it lies on.
  const grasp=()=>{const l=[...pts.values()],[a,b]=l;pinch=l.length<2?null:{least:least(),most:most(),d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,z,at:part([(a[0]+b[0])/2,(a[1]+b[1])/2])};};
  const take=()=>{drag=true;field.classList.add('dragging');for(const id of pts.keys())try{field.setPointerCapture(id);}catch{}};
  field.addEventListener('pointerdown',e=>{
    // The first finger of a hand is alone. One that let go outside the map was never told of.
    if(e.isPrimary){pts.clear();pinch=null;drag=ended=false;}
    if(busy()||e.pointerType==='mouse'&&e.button||pts.size>1)return;
    now();stop();pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){take();grasp();}
  });
  field.addEventListener('pointermove',e=>{
    // A mouse that left before it was a drag, and let go out there, was never told of either.
    const p=pts.get(e.pointerId);if(!p)return;if(busy()||e.pointerType==='mouse'&&!(e.buttons&1))return up(e);
    const dx=e.clientX-p[0],dy=e.clientY-p[1];
    if(!drag){
      // Where nothing lies outside there is nothing to move, and a finger that slips still presses.
      if(Math.hypot(dx,dy)<reach(e.pointerType!=='mouse')||whole())return;take();
    }
    pts.set(e.pointerId,[e.clientX,e.clientY]);
    if(pinch){const [a,b]=[...pts.values()],{z:from,d,at,least,most}=pinch;soon(()=>live(Math.max(least,Math.min(most,from*Math.hypot(a[0]-b[0],a[1]-b[1])/d)),at,[(a[0]+b[0])/2,(a[1]+b[1])/2]));}
    else{field.scrollLeft-=dx;field.scrollTop-=dy;}
  });
  function up(e){if(!pts.has(e.pointerId))return;now();settle();pts.delete(e.pointerId);grasp();if(!pts.size){field.classList.remove('dragging');ended=drag;drag=false;}}
  field.addEventListener('pointerup',up);field.addEventListener('pointercancel',up);
  // The click that ends a drag chooses nothing. The next press is one of its own, however soon.
  field.addEventListener('click',e=>{if(ended&&e.detail){e.stopPropagation();e.preventDefault();}ended=false;},true);
  // Two fingers on a pad come as a wheel with ctrl, in small steps.
  field.addEventListener('wheel',e=>{e.preventDefault();if(!busy())zoom(Math.exp(-(e.deltaMode?e.deltaY*30:e.deltaY)*(e.ctrlKey?.01:.0016)),[e.clientX,e.clientY]);},{passive:false});
  return {go,zoom,whole,stop,fix,note,get z(){return z;},get least(){return least();},get most(){return most();},
    // Moves what is in sight, as an arrow key does. Says whether the map goes on that way at
    // all, so that the last press at its edge does not turn the page.
    pan(dx,dy){stop();field.scrollLeft+=dx;field.scrollTop+=dy;return dx?field.scrollWidth>field.clientWidth+2:field.scrollHeight>field.clientHeight+2;}};
}
