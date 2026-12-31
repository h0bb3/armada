// The deck is shuffled by hand: every card turns its back, they come together to
// a pack, it is riffled twice, and a hand is dealt from the top and turned up.
// Everything is known before it starts, so the sounds and the pictures keep time
// even when the page behind is slow. It moves only on screen; the rules have
// dealt already. cards: {id, html, shape, from}, from is where the card lies.
const W=88,H=122;
// How long the hand is held up to be read, in ms. A tap puts it down before that.
const READ=2100,GLANCE=1100;
// The back: a formation inside a sight, on plating.
const back=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 122"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#1c3a70"/><stop offset=".55" stop-color="#0e1d42"/><stop offset="1" stop-color="#1a2f5e"/></linearGradient><linearGradient id="o" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffe3a8"/><stop offset="1" stop-color="#d9a04a"/></linearGradient><pattern id="p" width="12" height="20.8" patternUnits="userSpaceOnUse"><path d="M6 0v3.5L0 6.9v7l6 3.5v3.4M6 3.5l6 3.4v7l-6 3.5" fill="none" stroke="#86c6f4" stroke-opacity=".17" stroke-width=".8"/></pattern></defs><rect width="88" height="122" fill="url(#g)"/><rect width="88" height="122" fill="url(#p)"/><rect x="5" y="5" width="78" height="112" rx="8" fill="none" stroke="url(#o)" stroke-width="1.4"/><rect x="8" y="8" width="72" height="106" rx="6" fill="none" stroke="#86c6f4" stroke-opacity=".45" stroke-width=".7"/><circle cx="44" cy="61" r="26" fill="#0a1531" stroke="url(#o)" stroke-width="1.6"/><circle cx="44" cy="61" r="21" fill="none" stroke="#86c6f4" stroke-opacity=".5" stroke-width=".7" stroke-dasharray="2 2.4"/><path d="M44 31v8M44 83v8M14 61h8M66 61h8" stroke="url(#o)" stroke-width="1.6"/><g fill="url(#o)"><path d="M44 45l6 17-6-3.6-6 3.6z"/><path d="M33 58l4 11-4-2.4-4 2.4z"/><path d="M55 58l4 11-4-2.4-4 2.4z"/></g><path d="M44 66l3.2 9-3.2-2-3.2 2z" fill="#86c6f4"/><path d="M38 16h12M41 19.500h6M38 106h12M41 102.500h6" stroke="#ffd27a" stroke-opacity=".8" stroke-width="1.2"/></svg>`)}")`;

// ready() puts the next page in place behind, and land(id) is where a card of
// the hand lies there. sound(ticks) plays them and gives back a way to stop.
// asked is when the button was tapped.
// quick: the pack is not riffled, and the hand is held up for a shorter time.
export function shuffle(root,{cards,hand,ready,land,sound,asked,quick=false}){
  const n=cards.length,box=root.getBoundingClientRect(),cx=box.width/2,cy=box.height*.46,P=box.width>=800&&box.height>=600?1.35:1;
  const el=document.createElement('div');el.className='shuffling';el.tabIndex=-1;el.setAttribute('role','button');el.setAttribute('aria-label','Shuffling. Skip');
  el.style.setProperty('--back',back);el.innerHTML='<i class="dim"></i><small>Tap to skip</small>';
  // The hand lies on top of the pack at the end of the last riffle.
  const low=c=>{const h=hand.indexOf(c.id);return h<0?-99:-h;},step=[7,5,11].find(k=>n%k)??13;
  const pack=[...cards].sort((a,b)=>low(a)-low(b)),of=new Map(pack.map((c,i)=>[c.id,i]));
  const each=Math.min(16,220/n),meet=230+n*each*.5,split=meet+300+n*each*.35,riffle=(at,long)=>({at,long,fall:long*.62/n});
  const rifs=quick?[]:[riffle(split,470),riffle(split+480,400)],deal=split+(quick?60:900),gap=Math.min(85,480/hand.length),out=deal+hand.length*gap+230,rest=out+(quick?GLANCE:READ),end=rest+300;
  // The hand is held up in one row, or two on a narrow screen.
  const wide=Math.min(W*1.06*P,(box.width-28)/Math.min(hand.length,box.width<560?3:8)-8),big=Math.min(wide/W,(box.height*.62)/(Math.ceil(hand.length/(box.width<560?3:8))*(H+10))),across=box.width<560?3:8;
  const held=i=>{const row=Math.floor(i/across),rows=Math.ceil(hand.length/across),many=row<rows-1?across:hand.length-row*across;return {x:cx+(i%across-(many-1)/2)*(W*big+8),y:cy+(row-(rows-1)/2)*(H*big+10)};};
  const at=(x,y,s,r,turn,lift=0)=>`translate(${x-W/2}px,${y-H/2-lift}px) rotate(${r}deg) scale(${s}) perspective(600px) rotateY(${turn}deg)`;
  const jit=(i,k)=>Math.sin(i*12.9898+k*78.233)*43758.5453%1,ticks=[],moves=[];
  const flyers=pack.map((c,i)=>{
    const f=document.createElement('div');f.className='flyer';f.innerHTML=`<span class="card ${c.shape}">${c.html}</span><span class="back"></span>`;el.append(f);
    const r=c.from,x=r.left-box.left+r.width/2,y=Math.max(-H,Math.min(box.height+H,r.top-box.top+r.height/2)),s=Math.min(r.width/W,1.5),deep=Math.min(.9,16/n);
    const turnAt=(c.i??i)*each*.5,away=meet+(n-1-i)*each*.35,px=cx+jit(i,1)*3-i*deep*.3,py=cy+jit(i,2)*2-i*deep,tilt=jit(i,3)*4;
    const key=[[0,at(x,y,s,0,0)],[turnAt,at(x,y,s,0,0),'ease-in-out'],[turnAt+210,at(x,y,s*1.04,0,180,6)],[away,at(x,y,s,0,180),'cubic-bezier(.4,0,.2,1)'],[away+270,at(px,py,.92*P,tilt,180)]];
    const z=[[0,i+1]];
    // Two halves, and a card from each in turn. The order they fall in is new
    // for the first riffle and the pack's own for the last.
    for(const [k,rif] of rifs.entries()){
      const order=k?i:(i*step+3)%n,left=order%2?1:-1,down=rif.at+rif.long*.3+order*rif.fall;
      key.push([rif.at,at(px,py,.92*P,tilt,180),'ease-out'],[rif.at+rif.long*.24,at(cx+left*W*.66*P,cy-order*deep*.6+4,.92*P,left*-9,180)],[down,at(cx+left*W*.66*P,cy-order*deep*.6+4,.92*P,left*-9,180),'ease-in'],[down+rif.long*.08,at(cx+left*W*.26*P,cy-order*deep-14*P,.92*P,left*-5,180),'ease-out'],[Math.min(rif.at+rif.long,down+rif.long*.16),at(px,py,.92*P,tilt*.6,180)]);
      z.push([rif.at+10,order+1]);
    }
    const h=hand.indexOf(c.id);
    if(h>=0){
      const t=deal+h*gap,to=held(h);key.push([t,at(px,py,.92*P,tilt*.6,180),'cubic-bezier(.2,.7,.3,1)'],[t+115,at((px+to.x)/2,(py+to.y)/2,(big+.92*P)/2*1.08,jit(i,4)*8,262,16),'ease-out'],[t+230,at(to.x,to.y,big,0,360)],[end,at(to.x,to.y,big,0,360)]);
      z.push([t,200+h]);ticks.push(['snap',t+20]);
    }else key.push([out-170,at(px,py,.92*P,tilt*.6,180),'ease-in'],[out+150,at(px,box.height+H*P,.9*P,tilt,180)],[end,at(px,box.height+H*P,.9*P,tilt,180)]);
    // A key never comes before the last one.
    let last=0;for(const k of key){k[0]=last=Math.max(last,Math.min(k[0],end));}
    moves.push(f.animate(key.map(([t,transform,easing='linear'])=>({offset:t/end,transform,easing})),{duration:end,fill:'both'}));
    moves.push(f.animate([...z,[end,z.at(-1)[1]]].map(([t,zIndex])=>({offset:Math.min(1,t/end),zIndex,easing:'step-end'})),{duration:end,fill:'both'}));
    return f;
  });
  for(let i=0;i<Math.min(n,9);i++)ticks.push(['turn',i*each*.5*n/Math.min(n,9)+90]);
  ticks.push(['slide',meet+60]);
  for(const r of rifs){for(let i=0;i<Math.max(n,16);i++)ticks.push(['tick',r.at+r.long*.36+i*r.long*.62/Math.max(n,16),i/Math.max(n,16)]);ticks.push(['pat',r.at+r.long]);}
  root.append(el);el.focus({preventScroll:true});
  const hush=sound?.(ticks),timers=[];let began=performance.now(),behind=false,over=false,down=false;
  return new Promise(done=>{
    const show=()=>{if(!behind){behind=true;ready();}};
    const finish=()=>{
      if(over)return;over=true;for(const t of timers)clearTimeout(t);removeEventListener('keydown',key,true);
      show();if(performance.now()-began<out)hush?.();
      // It takes the second tap of a double tap before it is gone.
      el.animate([{},{opacity:0}],{duration:120,fill:'forwards'});setTimeout(()=>el.remove(),300);done();
    };
    // The second tap of a double tap on the button is no wish to skip it. When
    // the finger was there counts: a slow phone hands it over late.
    const skip=e=>{if(e.timeStamp-began>out&&!down){lay();timers.push(setTimeout(finish,end-rest));}else if(e.timeStamp-asked>450)finish();},key=e=>{if(root.inert)return;if(e.repeat){e.preventDefault();e.stopPropagation();return;}if(e.key==='Tab'||['Escape','Enter',' '].includes(e.key)){e.preventDefault();e.stopPropagation();skip(e);}};
    addEventListener('keydown',key,true);el.onclick=e=>{e.stopPropagation();skip(e);};
    // From where they are held up to where they lie on the page behind.
    const lay=()=>{
      if(down)return;down=true;
      el.classList.add('lands');
      for(const id of hand){
        const f=flyers[of.get(id)],r=land(id),h=held(hand.indexOf(id)),from=at(h.x,h.y,big,0,360);
        f.animate(r?[{transform:from},{transform:at(r.left-box.left+r.width/2,r.top-box.top+r.height/2,Math.max(.3,r.width/W),0,360),opacity:1,offset:.8},{transform:at(r.left-box.left+r.width/2,r.top-box.top+r.height/2,Math.max(.3,r.width/W),0,360),opacity:0}]:[{transform:from},{transform:from,opacity:0}],{duration:290,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
      }
    };
    // The cards set off when the browser has drawn them, and so does the clock. The
    // time to read the hand counts from when it is there, also on a page that was busy.
    moves[0].ready.catch(()=>{}).then(()=>{
      if(over)return;began=performance.now()-(moves[0].currentTime??0);const left=t=>Math.max(0,began+t-performance.now());timers.push(setTimeout(show,left(deal-120)));
      timers.push(setTimeout(()=>{const t=el.querySelector('small');t.textContent='Tap to go on';el.setAttribute('aria-label','Your hand. Go on');timers.push(setTimeout(lay,rest-out),setTimeout(finish,end-out));},left(out)));
    });
  });
}
// Paper on paper, made here from noise: a card that turns, the pack that slides
// together, one card of a riffle, the pack patted straight, and a card that is dealt.
const paper={turn:[.05,2300,.9,.05],slide:[.13,1100,.6,.24],tick:[.085,3100,1.4,.017],pat:[.2,700,.7,.05],snap:[.17,2000,.9,.045]};
export function rustle(ctx,to,ticks){
  const all=ctx.createGain(),t0=ctx.currentTime+.02,noise=ctx.createBuffer(1,ctx.sampleRate/2,ctx.sampleRate),d=noise.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  all.connect(to);
  for(const [kind,ms,k=0] of ticks){
    const [level,pitch,q,long]=paper[kind],s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain(),t=t0+ms/1000,v=level*(.75+Math.random()*.5);
    s.buffer=noise;f.type='bandpass';f.Q.value=q;f.frequency.value=pitch*(.88+Math.random()*.24)*(1+k*.25);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(kind==='slide'?.07:.0015));g.gain.setTargetAtTime(0,t+(kind==='slide'?.09:.002),long/3);
    s.connect(f).connect(g).connect(all);s.start(t,Math.random()*.2);s.stop(t+long*2+.1);
  }
  return ()=>all.gain.setTargetAtTime(0,ctx.currentTime,.02);
}
