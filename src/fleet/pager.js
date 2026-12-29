// Pages side by side. A name, a button or a key turns them, never a stroke: Tobias
// had it taken away, for a finger on a ship must only ever mean that ship.
// What the pages are is up to the game: leaf(to) puts that page in place and
// returns {parts,width,dir,commit,end}, or nothing where there is none.
// parts are [element, its place in widths from the page that is left].
export function pager(root,{still,leaf}){
  let on=null; // the turn under way
  const show=(s,x)=>{for(const [el,at] of s.parts)el.style.transform=`translate3d(${x+at*s.width}px,0,0)`;};
  // Whatever moves is there at once.
  const finish=()=>on?.over();
  function go(to,then){
    finish();const s=leaf(to);if(!s)return false;
    root.classList.add('sliding');on=s;const was=s.parts;
    // What is on the page counts from here, also while it is still on its way.
    s.parts=s.commit()??was;
    const x=-s.dir*s.width;show(s,x);
    s.run=still?[]:s.parts.map(([el,at])=>el.animate([{transform:`translate3d(${at*s.width}px,0,0)`},{transform:`translate3d(${x+at*s.width}px,0,0)`}],{duration:280,easing:'cubic-bezier(.22,.8,.3,1)'}));
    s.over=()=>{
      if(on!==s)return;on=null;
      for(const a of s.run)a.cancel();
      for(const [el] of s.parts)el.style.transform='';
      s.end();
      // The yard has a transition of its own, which must not see this.
      void root.offsetWidth;root.classList.remove('sliding');then?.();
    };
    if(still)s.over();else s.run[0].onfinish=s.over;
    return true;
  }
  return {go,finish,get turning(){return !!on;}};
}
