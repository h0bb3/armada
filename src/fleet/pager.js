// Pages side by side, turned with a finger as on the home screen of a phone.
// What the pages are is up to the game: leaf(dir,to) puts the neighbour in place
// and returns {parts,width,dir,commit,end,back}, or nothing where there is none.
// parts are [element, its place in widths from the page that is left].
const slop=12;
export function pager(root,{still,leaf,may,busy}){
  let on=null; // the turn under way
  const show=(s,x)=>{s.x=x;for(const [el,at] of s.parts)el.style.transform=`translate3d(${x+at*s.width}px,0,0)`;};
  const clear=s=>{for(const [el] of s.parts)el.style.transform='';};
  function start(dir,to){
    finish();const s=leaf(dir,to);
    if(!s)return null;
    root.classList.add('sliding');on=s;show(s,0);return s;
  }
  // The rest of the way by itself, to the next page or back.
  function settle(s,go){
    const from=s.x;
    // What is on the page counts from here, also while it is still on its way.
    if(go)s.parts=s.commit()??s.parts;
    const to=go?-s.dir*s.width:0,ms=still?0:Math.max(120,Math.min(280,Math.abs(to-from)/s.width*420));
    show(s,to);
    s.run=s.parts.map(([el,at])=>el.animate([{transform:`translate3d(${from+at*s.width}px,0,0)`},{transform:`translate3d(${to+at*s.width}px,0,0)`}],{duration:ms,easing:'cubic-bezier(.22,.8,.3,1)'}));
    s.over=()=>{
      if(on!==s)return;on=null;
      for(const a of s.run)a.cancel();
      clear(s);(go?s.end:s.back)();
      // The yard has a transition of its own, which must not see this.
      void root.offsetWidth;root.classList.remove('sliding');s.then?.();
    };
    if(!ms)return s.over();
    s.run[0].onfinish=s.over;
  }
  // Whatever moves is there at once.
  function finish(){if(!on)return;if(on.over)on.over();else{const s=on;settle(s,false);s.over?.();}}
  function go(to,then){const s=start(0,to);if(!s)return false;s.then=then;settle(s,true);return true;}

  root.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse'||e.button||!e.isPrimary||!may(e.target))return;
    const id=e.pointerId,x0=e.clientX,y0=e.clientY;let s=null,wall=null,origin=0,last=x0,t=e.timeStamp,v=0;
    const move=e=>{
      if(e.pointerId!==id)return;
      // A page that was busy gets a whole stroke in one, with the points it went through.
      const all=e.getCoalescedEvents?.()??[],points=all.length?all:[e];
      if(!s&&!wall){
        if(Math.hypot(e.clientX-x0,e.clientY-y0)<slop)return;
        const off=points.find(p=>Math.hypot(p.clientX-x0,p.clientY-y0)>=slop)??e,dx=off.clientX-x0,dy=off.clientY-y0;
        // A ship on its way to another place, or a scroll.
        if(busy()||Math.abs(dx)<Math.abs(dy)*1.2)return stop();
        const dir=dx<0?1:-1;origin=off.clientX;
        s=start(dir);
        // Nothing there: the page gives a little and comes back.
        if(!s){wall=leaf(0,'wall');if(!wall)return stop();wall.dir=dir;root.classList.add('sliding');on=wall;}
        try{root.setPointerCapture(id);}catch{}
      }
      // Something else took over, such as a key.
      if(on!==(s??wall))return stop();
      for(const p of points){const dt=p.timeStamp-t;if(dt>=12){v=.6*v+.4*(p.clientX-last)/dt;last=p.clientX;t=p.timeStamp;}}
      const d=e.clientX-origin;
      if(wall)return show(wall,60*Math.tanh(d/260));
      show(s,s.dir>0?Math.max(-s.width,Math.min(0,d)):Math.min(s.width,Math.max(0,d)));
    };
    const stop=e=>{
      if(e&&e.pointerId!==id)return;
      removeEventListener('pointermove',move);removeEventListener('pointerup',stop);removeEventListener('pointercancel',stop);
      const q=s??wall;if(!q||on!==q)return;
      // Far enough, or fast enough. A finger that rested has no speed left.
      const speed=e?.type==='pointerup'&&e.timeStamp-t<80?-v*q.dir:0,far=-q.x*q.dir/Math.min(q.width,470);
      settle(q,!wall&&e?.type==='pointerup'&&(speed>.3||far>.32&&speed>-.15));
    };
    addEventListener('pointermove',move);addEventListener('pointerup',stop);addEventListener('pointercancel',stop);
  });
  // The browser must not take the stroke for a throw of its own. Chrome then
  // swallowed the next tap, about every third time.
  root.addEventListener('touchmove',e=>{if(on&&e.cancelable)e.preventDefault();},{passive:false});
  return {go,finish,get turning(){return !!on;}};
}
