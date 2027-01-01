// Two decks are shuffled by hand, the ships and the modules: the cards turn their
// backs and come together to a pack each, both are riffled twice, and two hands
// are dealt from the top and turned up. The modules are shorter cards with a back
// of their own. Everything is known before it starts, so the sounds and the
// pictures keep time even when the page behind is slow. It moves only on screen;
// the rules have dealt already.
// decks: [{name, short, cards:[{id, html, shape, from, off}], hand:[id]}], from is
// where the card lies, off says that it is beside the screen. Such a card comes
// with its back up, and needs no html unless it is dealt.
const W=88,H=122,SHORT=78;
// How long the hands are held up to be read, in ms. A tap puts them down before that.
const READ=2100,GLANCE=1100;
// The back: a formation inside a sight, on plating.
const sketch=svg=>`url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
const back=sketch(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 122"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#1c3a70"/><stop offset=".55" stop-color="#0e1d42"/><stop offset="1" stop-color="#1a2f5e"/></linearGradient><linearGradient id="o" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffe3a8"/><stop offset="1" stop-color="#d9a04a"/></linearGradient><pattern id="p" width="12" height="20.8" patternUnits="userSpaceOnUse"><path d="M6 0v3.5L0 6.9v7l6 3.5v3.4M6 3.5l6 3.4v7l-6 3.5" fill="none" stroke="#86c6f4" stroke-opacity=".17" stroke-width=".8"/></pattern></defs><rect width="88" height="122" fill="url(#g)"/><rect width="88" height="122" fill="url(#p)"/><rect x="5" y="5" width="78" height="112" rx="8" fill="none" stroke="url(#o)" stroke-width="1.4"/><rect x="8" y="8" width="72" height="106" rx="6" fill="none" stroke="#86c6f4" stroke-opacity=".45" stroke-width=".7"/><circle cx="44" cy="61" r="26" fill="#0a1531" stroke="url(#o)" stroke-width="1.6"/><circle cx="44" cy="61" r="21" fill="none" stroke="#86c6f4" stroke-opacity=".5" stroke-width=".7" stroke-dasharray="2 2.4"/><path d="M44 31v8M44 83v8M14 61h8M66 61h8" stroke="url(#o)" stroke-width="1.6"/><g fill="url(#o)"><path d="M44 45l6 17-6-3.6-6 3.6z"/><path d="M33 58l4 11-4-2.4-4 2.4z"/><path d="M55 58l4 11-4-2.4-4 2.4z"/></g><path d="M44 66l3.2 9-3.2-2-3.2 2z" fill="#86c6f4"/><path d="M38 16h12M41 19.500h6M38 106h12M41 102.500h6" stroke="#ffd27a" stroke-opacity=".8" stroke-width="1.2"/></svg>`);
// And a part with its pins, for what goes into a ship.
const backShort=sketch(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 78"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#14605f"/><stop offset=".55" stop-color="#07302f"/><stop offset="1" stop-color="#125150"/></linearGradient><linearGradient id="o" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffe3a8"/><stop offset="1" stop-color="#d9a04a"/></linearGradient><pattern id="p" width="11" height="11" patternUnits="userSpaceOnUse"><path d="M0 5.500h4M7 5.500h4M5.500 0v4M5.500 7v4" stroke="#8ff0dc" stroke-opacity=".2" stroke-width=".8"/><circle cx="5.500" cy="5.500" r="1.300" fill="none" stroke="#8ff0dc" stroke-opacity=".2" stroke-width=".7"/></pattern></defs><rect width="88" height="78" fill="url(#g)"/><rect width="88" height="78" fill="url(#p)"/><rect x="5" y="5" width="78" height="68" rx="8" fill="none" stroke="url(#o)" stroke-width="1.400"/><rect x="8" y="8" width="72" height="62" rx="6" fill="none" stroke="#8ff0dc" stroke-opacity=".45" stroke-width=".7"/><path d="M36 20v-6M44 20v-6M52 20v-6M36 58v6M44 58v6M52 58v6M25 31h-6M25 39h-6M25 47h-6M63 31h6M63 39h6M63 47h6" stroke="url(#o)" stroke-width="2"/><rect x="25" y="20" width="38" height="38" rx="6" fill="#062523" stroke="url(#o)" stroke-width="1.600"/><rect x="31" y="26" width="26" height="26" rx="3.500" fill="none" stroke="#8ff0dc" stroke-opacity=".55" stroke-width=".8" stroke-dasharray="2 2.200"/><path d="M46.500 28l-10 13h6.500l-1.500 9 10-13H45z" fill="url(#o)"/></svg>`);

// ready() puts the next page in place behind, and land(id) is where a card of
// a hand lies there. sound(ticks) plays them and gives back a way to stop.
// asked is when the button was tapped.
// quick: the packs are not riffled, and the hands are held up for a shorter time.
export function shuffle(root,{decks:all,ready,land,sound,asked,quick=false}){
  const decks=all.filter(d=>d.cards.length),two=decks.length>1,box=root.getBoundingClientRect(),cx=box.width/2,P=box.width>=800&&box.height>=600?1.35:1;
  const el=document.createElement('div');el.className='shuffling';el.tabIndex=-1;el.setAttribute('role','button');el.setAttribute('aria-label','Shuffling. Skip');
  el.style.setProperty('--back',back);el.style.setProperty('--back-short',backShort);el.innerHTML='<i class="dim"></i><small>Tap to skip</small>';
  root.append(el);
  // The hands are held up one over the other, and each pack is shuffled where its
  // hand will be. They share what is left above the line at the bottom, in the rows
  // that make the cards largest. One row more has to be worth it.
  const title=two?26:0,top=8,low=el.querySelector('small').offsetTop-10,room=Math.min(box.height*(two?.84:.66),low-top);
  for(const d of decks)d.h=d.short?SHORT:H;
  const tries=decks.reduce((l,d)=>l.flatMap(t=>[1,2,3].map(r=>{const n=Math.max(1,d.hand.length),across=Math.ceil(n/r);return [...t,{rows:Math.ceil(n/across),across}];})),[[]]).map(t=>{
    const big=t.map(x=>Math.min(1.06*P,((box.width-28)/x.across-8)/W)),bare=t.reduce((n,x)=>n+title+x.rows*10,0),fit=Math.min(1,(room-bare)/t.reduce((n,x,i)=>n+x.rows*decks[i].h*big[i],0));
    return {t,big:big.map(b=>b*fit),worth:t.reduce((n,x,i)=>n+big[i]*fit-.15*x.rows*P,0)};
  }),best=tries.reduce((a,b)=>b.worth>a.worth?b:a);
  const tall=(d,i)=>title+best.t[i].rows*(d.h*best.big[i]+10),high=decks.reduce((n,d,i)=>n+tall(d,i),0);
  {let y=Math.max(top,Math.min(low-high,box.height*(two?.47:.46)-high/2));for(const [i,d] of decks.entries()){Object.assign(d,best.t[i],{big:best.big[i],top:y,cy:y+title+(tall(d,i)-title)/2});d.pack=Math.min(.92*P,d.big);y+=tall(d,i);}}
  const held=(d,i)=>{const row=Math.floor(i/d.across),many=row<d.rows-1?d.across:d.hand.length-row*d.across;return {x:cx+(i%d.across-(many-1)/2)*(W*d.big+8),y:d.cy+(row-(d.rows-1)/2)*(d.h*d.big+10)};};
  const jit=(i,k)=>Math.sin(i*12.9898+k*78.233)*43758.5453%1,ticks=[],moves=[],flyers=new Map();
  // One clock for both. The second pack is riffled a beat after the first.
  for(const d of decks){const n=d.cards.length;d.each=Math.min(16,220/n);d.meet=230+n*d.each*.5;}
  const split=Math.max(...decks.map(d=>d.meet+300+d.cards.length*d.each*.35)),riffle=(at,long,n)=>({at,long,fall:long*.62/n}),whole=quick?60:900,beat=quick?0:70;
  for(const [k,d] of decks.entries()){d.rifs=quick||d.cards.length<2?[]:[riffle(split+k*beat,470,d.cards.length),riffle(split+k*beat+480,400,d.cards.length)];d.gap=Math.min(85,480/Math.max(1,d.hand.length));d.deal=split+whole+k*(beat+d.gap/2);d.out=d.deal+d.hand.length*d.gap+230;}
  const deal=split+whole,out=Math.max(...decks.map(d=>d.out)),rest=out+(quick?GLANCE:READ),end=rest+300;
  for(const [k,d] of decks.entries()){
    // The hand lies on top of the pack at the end of the last riffle.
    const n=d.cards.length,under=c=>{const h=d.hand.indexOf(c.id);return h<0?-99:-h;},step=[7,5,11].find(k=>n%k)??13,order=[...d.cards].sort((a,b)=>under(a)-under(b)),{h:tall,cy,big,each,meet,pack:S}=d,p=S/.92;
    const at=(x,y,s,r,turn,lift=0)=>`translate(${x-W/2}px,${y-tall/2-lift}px) rotate(${r}deg) scale(${s}) perspective(600px) rotateY(${turn}deg)`;
    d.at=at;
    if(two){const t=document.createElement('b');t.className='whose';t.textContent=d.name;t.style.top=d.top+'px';t.style.animationDelay=meet+'ms';el.append(t);}
    for(const [i,c] of order.entries()){
      const f=document.createElement('div'),r=c.from,x=r.left-box.left+r.width/2,s=Math.min(r.width/W,1.5),deep=Math.min(.9,16/n);
      // A card that only shows its back needs no other side.
      const over=c.html?180:0;f.className=`flyer${d.short?' short':''}${c.html?'':' blind'}`;f.dataset.flyer=c.id;f.innerHTML=`${c.html?`<span class="card ${c.shape}">${c.html}</span>`:''}<span class="back"></span>`;el.append(f);flyers.set(c.id,f);
      // It begins on the picture of its card on the page, which is taller.
      const y=Math.max(-tall,Math.min(box.height+tall,r.top-box.top+tall*s/2));
      const turnAt=(c.i??i)*each*.5,px=cx+jit(i,1)*3-i*deep*.3,py=cy+jit(i,2)*2-i*deep,tilt=jit(i,3)*4,away=c.off?60+(n-1-i)*each*.8:meet+(n-1-i)*each*.35;
      const key=c.off?[[0,at(x,y,s,jit(i,5)*14,over)],[away,at(x,y,s,jit(i,5)*14,over),'cubic-bezier(.25,.6,.3,1)'],[away+420,at(px,py,S,tilt,over)]]
        :[[0,at(x,y,s,0,0)],[turnAt,at(x,y,s,0,0),'ease-in-out'],[turnAt+210,at(x,y,s*1.04,0,180,6)],[away,at(x,y,s,0,180),'cubic-bezier(.4,0,.2,1)'],[away+270,at(px,py,S,tilt,180)]];
      const z=[[0,i+1]];
      // Two halves, and a card from each in turn. The order they fall in is new
      // for the first riffle and the pack's own for the last.
      for(const [q,rif] of d.rifs.entries()){
        const nth=q?i:(i*step+3)%n,left=nth%2?1:-1,down=rif.at+rif.long*.3+nth*rif.fall;
        key.push([rif.at,at(px,py,S,tilt,over),'ease-out'],[rif.at+rif.long*.24,at(cx+left*W*.66*p,cy-nth*deep*.6+4,S,left*-9,over)],[down,at(cx+left*W*.66*p,cy-nth*deep*.6+4,S,left*-9,over),'ease-in'],[down+rif.long*.08,at(cx+left*W*.26*p,cy-nth*deep-14*p,S,left*-5,over),'ease-out'],[Math.min(rif.at+rif.long,down+rif.long*.16),at(px,py,S,tilt*.6,over)]);
        z.push([rif.at+10,nth+1]);
      }
      const h=d.hand.indexOf(c.id);
      if(h>=0){
        const t=d.deal+h*d.gap,to=held(d,h);key.push([t,at(px,py,S,tilt*.6,180),'cubic-bezier(.2,.7,.3,1)'],[t+115,at((px+to.x)/2,(py+to.y)/2,(big+S)/2*1.08,jit(i,4)*8,262,16),'ease-out'],[t+230,at(to.x,to.y,big,0,360)],[end,at(to.x,to.y,big,0,360)]);
        z.push([t,200+100*k+h]);ticks.push(['snap',t+20]);
      }else{
        // What is left of two packs goes to the page it is from, to either side. One falls.
        const gone=two?[k?box.width+W*P:-W*P,py]:[px,box.height+tall*P];
        key.push([d.out-170,at(px,py,S,tilt*.6,over),'ease-in'],[d.out+150,at(...gone,.9*P,tilt,over)],[end,at(...gone,.9*P,tilt,over)]);
      }
      // A key never comes before the last one.
      let last=0;for(const k of key){k[0]=last=Math.max(last,Math.min(k[0],end));}
      moves.push(f.animate(key.map(([t,transform,easing='linear'])=>({offset:t/end,transform,easing})),{duration:end,fill:'both'}));
      moves.push(f.animate([...z,[end,z.at(-1)[1]]].map(([t,zIndex])=>({offset:Math.min(1,t/end),zIndex,easing:'step-end'})),{duration:end,fill:'both'}));
    }
    if(!d.cards[0].off)for(let i=0;i<Math.min(n,9);i++)ticks.push(['turn',i*each*.5*n/Math.min(n,9)+90]);
    ticks.push(['slide',d.cards[0].off?120:meet+60]);
    for(const r of d.rifs){const m=Math.max(n,k?10:16);for(let i=0;i<m;i++)ticks.push(['tick',r.at+r.long*.36+i*r.long*.62/m,i/m]);ticks.push(['pat',r.at+r.long]);}
  }
  el.focus({preventScroll:true});
  const hush=sound?.(ticks),timers=[];let began=performance.now(),behind=false,over=false,down=false;
  return new Promise(done=>{
    const show=()=>{if(!behind){behind=true;ready();}};
    const finish=()=>{
      if(over)return;over=true;for(const t of timers)clearTimeout(t);removeEventListener('keydown',key,true);removeEventListener('resize',turned);
      show();if(performance.now()-began<out)hush?.();
      // It takes the second tap of a double tap before it is gone.
      el.animate([{},{opacity:0}],{duration:120,fill:'forwards'});setTimeout(()=>el.remove(),300);done();
    };
    // The second tap of a double tap on the button is no wish to skip it. When
    // the finger was there counts: a slow phone hands it over late.
    const skip=e=>{if(e.timeStamp-began>out&&!down){lay();timers.push(setTimeout(finish,end-rest));}else if(e.timeStamp-asked>450)finish();},key=e=>{if(root.inert)return;if(e.repeat){e.preventDefault();e.stopPropagation();return;}if(e.key==='Tab'||['Escape','Enter',' '].includes(e.key)){e.preventDefault();e.stopPropagation();skip(e);}
      // No other key turns the page behind it.
      else if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/^F\d/.test(e.key)){e.preventDefault();e.stopPropagation();}};
    // Every card has its way for this screen. On one that is turned they lie on the page at once.
    const turned=()=>{if(Math.abs(root.getBoundingClientRect().width-box.width)>1)finish();};
    addEventListener('keydown',key,true);addEventListener('resize',turned);el.onclick=e=>{e.stopPropagation();skip(e);};
    // From where they are held up to where they lie on the page behind.
    const lay=()=>{
      if(down)return;down=true;
      el.classList.add('lands');
      for(const d of decks)for(const [i,id] of d.hand.entries()){
        const f=flyers.get(id),r=land(id),h=held(d,i),from=d.at(h.x,h.y,d.big,0,360);if(!f)continue;
        const to=r?.width&&d.at(r.left-box.left+r.width/2,r.top-box.top+r.height/2,Math.max(.2,Math.min(r.width/W,r.height/d.h)),0,360);
        f.animate(to?[{transform:from},{transform:to,opacity:1,offset:.8},{transform:to,opacity:0}]:[{transform:from},{transform:from,opacity:0}],{duration:290,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
      }
    };
    // The cards set off when the browser has drawn them, and so does the clock. The
    // time to read the hand counts from when it is there, also on a page that was busy.
    moves[0].ready.catch(()=>{}).then(()=>{
      if(over)return;began=performance.now()-(moves[0].currentTime??0);const left=t=>Math.max(0,began+t-performance.now());timers.push(setTimeout(show,left(deal-120)));
      timers.push(setTimeout(()=>{const t=el.querySelector('small');t.textContent='Tap to go on';el.setAttribute('aria-label',two?'Your two hands. Go on':'Your hand. Go on');timers.push(setTimeout(lay,rest-out),setTimeout(finish,end-out));},left(out)));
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
