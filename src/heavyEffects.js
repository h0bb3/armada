import {Color,Quaternion} from 'three';
import {vec,clamp,smoothstep} from './world.js';
import {transform,onField,fired,strikePoint} from './fireControl.js';
import {muted} from './realism.js';
import {mountPoint,chargeTime,dronePosition,droneLost,droneTime,strafing,strafes,packSize,vortexPosition,vortexRadius,
  needles,needleHit,needleBlast,needlePosition,needlePoint,needleDive,needleBorn,prismStations,prismFocus} from './arsenal.js';

const TAU=Math.PI*2;
const rand=(a,b=0)=>{const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x);};
// Every effect samples battle time. The brush draws into the shared streams.
export function heavyEffects({line,dot,flash,fragment,shards,rings,w,real=false}){
  const white=new Color(1,.95,.86),ice=new Color(.2,.6,1),violet=new Color(.42,.3,1),gold=new Color(1,.42,.08);
  const ember=new Color(1,.17,.02),smoke=new Color(.3,.31,.38),tone=new Color(),rich=new Color();
  const vivid=real?1.05:1.35;
  if(real){muted(ice,.45);muted(violet,.45);}
  const a=vec(),b=vec(),p=vec(),q0=vec(),axis=vec(),u=vec(),v=vec(),side=vec(),up=vec(),d=vec(),n=vec();
  function frame(direction){
    axis.copy(direction).normalize();
    u.set(0,1,0);if(Math.abs(axis.y)>.9)u.set(1,0,0);
    u.cross(axis).normalize();v.crossVectors(axis,u);
  }
  // Width and haze are shares of the radius.
  function ring(centre,ru,rv,c,br,width=.03,haze=.16,rough=0,seed=0,uAxis=u,vAxis=v){
    rings.disc(centre,uAxis,ru,vAxis,rv,c,br,width,haze,rough,seed);
  }
  // The fleet colour at full saturation, so lightning isn't a white line.
  function deep(c){
    const m=Math.max(c.r,c.g,c.b);
    return rich.setRGB((c.r/m)**vivid,(c.g/m)**vivid,(c.b/m)**vivid);
  }

  // Hoops run along the keel, closer together and faster towards the bow.
  function chargeDriver(e,t,low){
    const g=e.gun,L=g.length,x=1-(e.t-t)/chargeTime.driver,c=deep(g.f.color);
    side.set(0,0,1).applyQuaternion(g.rot);up.set(0,1,0).applyQuaternion(g.rot);
    const stations=low?7:11;
    for(let i=0;i<stations;i++){
      const s=i/(stations-1),pulse=(x**1.9*4.2-s*1.05)%1;
      const lit=x**1.9*4.2>s*1.05?Math.exp(-((pulse+1)%1)*4.5):0;
      const br=(.12*x+lit*(.6+2.1*x))*(1-smoothstep(x,.985,1));
      if(br<.03)continue;
      const taper=s>.55?1-(s-.55)*1.25:1;
      p.set(-.34+s*.79,.005,0);transform(g,p,p);
      ring(p,L*.225*taper,L*.135*taper,c,br*1.5,.016+.02*lit,.13*lit,0,0,side,up);
      if(lit>.4)ring(p,L*.225*taper,L*.135*taper,white,br*.9,.008,0,0,0,side,up);
    }
    transform(g,mountPoint(e,p),p);
    const heat=x*x;
    dot(p,L*(.02+.05*heat),c,2.6*heat);dot(p,L*.22,c,.9*heat*heat,6);dot(p,L*.018,white,3*heat);
    for(let i=0;i<(low?8:18);i++){
      const s=shards[(e.seed+i)%shards.length],k=(t*(1.4+x)+s.delay*2)%1;
      a.copy(p).addScaledVector(s.dir,L*.12*(1-k));b.copy(p).addScaledVector(s.dir,L*.12*(1-k)*.8);
      line(a,b,L*.0009,i%3?c:white,3*k*heat,1);
    }
    flash(p,L*L*.012*heat);
  }
  function driver(e,t,low,start,end,impact){
    const c=e.gun.f.color,age=t-e.t,L=e.gun.length,q=clamp(age/(e.end-e.t),0,1);
    d.subVectors(end,start);const D=d.length();frame(d);
    const through=!e.shield?.deflect&&e.target.rank;
    b.copy(start).addScaledVector(axis,D*q);
    if(age<.62){
      const f=(1-age/.62)**2;
      line(start,b,1.5,deep(c),5.2*f);line(start,b,.55,white,9*f);
    }
    // The slug leaves an ionised channel that breaks up as it cools.
    const cool=clamp(age/3.3,0,1),segments=low?14:34;
    p.copy(start);
    for(let i=1;i<=segments;i++){
      const s=i/segments;if(s>q)break;
      const wander=.12+1.75*age,f=rand(e.seed,i),g=rand(e.seed+7,i);
      q0.copy(start).addScaledVector(axis,D*s)
        .addScaledVector(u,(f-.5)*wander+Math.sin(s*D*.06+age*1.3)*age*.7)
        .addScaledVector(v,(g-.5)*wander+Math.cos(s*D*.05+age)*age*.7);
      const patch=clamp(1.35-cool*1.35-f*.55*smoothstep(age,.5,2.6),0,1);
      tone.copy(ice).lerp(violet,clamp(age*.7,0,1)).lerp(ember,smoothstep(age,1.4,3)*.8);
      line(p,q0,.34+age*.34,tone,patch*(3.4*Math.exp(-age*1.15)+.22));
      if(age<1.7)line(p,q0,.16,white,patch*3*Math.exp(-age*2.6));
      if(i%3===0&&age>.25)dot(q0,1.2+age*1.5,smoke,.5*patch,7,cool,g*9);
      p.copy(q0);
    }
    const hoops=low?5:10;
    for(let i=0;i<hoops;i++){
      const at=(i+.6)/hoops*D,dt=age-at/D*(e.end-e.t);
      if(dt<0||dt>.95)continue;
      p.copy(start).addScaledVector(axis,at);
      const f=dt/.95;
      const r=1.4+Math.sqrt(f)*(7.4+L*.03);
      ring(p,r,r,i%2?ice:deep(c),1.7*(1-f)**2,.05+.04*f,.22,.7,e.seed+i);
    }
    if(age<.7){
      const f=age/.7,m=(1-f)**2;
      dot(start,L*(.05+f*.06),white,4.2*m);dot(start,L*.42,c,3*m**2,6);
      dot(start,L*(.07+.16*Math.sqrt(f)),deep(c),1.5*m,1,f,e.seed);
      const r=L*(.03+.24*Math.sqrt(f));
      ring(start,r,r,white,2.2*m,.05,.3,1,e.seed);ring(start,r*.6,r*.6,c,2.4*m,.09,.2,1,e.seed+5);
      for(let i=0;i<(low?10:26);i++){
        const s=shards[(e.seed+i)%shards.length];
        n.copy(s.dir).addScaledVector(axis,1.7*s.power);
        a.copy(start).addScaledVector(n,L*.16*Math.sqrt(f)*s.power);b.copy(a).addScaledVector(n,-L*.03);
        line(a,b,L*.0013,i%3?gold:white,5*m,1);
      }
      flash(start,L*L*.075*m);
    }
    if(impact<0||impact>2)return;
    const size=Math.min(15,5+e.target.length*.07),m=Math.max(0,1-impact/.8)**2;
    dot(end,size*1.9,white,5.5*Math.exp(-impact*9));
    dot(end,size*(.8+1.9*Math.sqrt(Math.min(1,impact))),white,2.4*m,1,clamp(impact/.8,0,1),e.seed);
    dot(end,size*6,ice,2.6*m,6);
    flash(end,1500*m);
    frame(d.subVectors(end,start));
    if(impact<.8){const r=size*(.5+3.6*Math.sqrt(impact));ring(end,r,r,white,1.7*m,.045,.25,1,e.seed+2);}
    // Spall comes back up the track. A pierced hull vents behind it as well.
    for(const way of through?[-1,1]:[-1]){
      const reach=way>0?1.65:1;
      if(way>0){
        p.copy(end).addScaledVector(axis,e.target.length*.17);
        const out=Math.exp(-impact*2.2);
        dot(p,size*(.7+impact),gold,2.4*out,1,clamp(impact/2,0,1),e.seed+3);
        b.copy(p).addScaledVector(axis,Math.min(1,impact*7)*165);
        line(p,b,.6,ice,4*Math.exp(-impact*4.4),1);
      }else p.copy(end);
      for(let i=0;i<(low?12:30);i++){
        const s=shards[(e.seed*3+i)%shards.length],speed=(.35+s.power)*reach;
        n.copy(s.dir).multiplyScalar(.62).addScaledVector(axis,way*1.25);
        const far=size*3.1*speed*(1-Math.exp(-impact*2.6))+size*impact*speed;
        a.copy(p).addScaledVector(n,far);b.copy(a).addScaledVector(n,-size*.34*Math.exp(-impact*1.7)-.4);
        const f=(1-impact/2)**2;
        line(a,b,.17,i%4?gold:white,4.6*f,1);
        if(i%3===0)fragment(a,s,impact,.17+.3*s.power,true);
        if(i%5===0)dot(a,1.5+impact*3.6,smoke,.8,7,impact/2,s.spin);
      }
    }
  }

  // Three octaves at different rates: the channel sways, kinks wander along
  // it and the finest filaments restrike 26 times a second.
  // Main channels and branches never nest deeper than this pair.
  const channels=[0,1].map(()=>({u:vec(),v:vec(),along:vec(),origin:vec(),last:vec(),next:vec()}));
  const forks=Array.from({length:12},vec);
  // Linear value noise keeps the sharp corners of a real discharge.
  const kink=(x,s)=>{const k=Math.floor(x),f=x-k;return rand(s,k)*(1-f)+rand(s,k+1)*f-.5;};
  function bolt(from,to,seed,t,width,c,power,low,depth=0){
    d.subVectors(to,from);const D=d.length();frame(d);
    const steps=depth?(low?5:8):low?20:44,tick=Math.floor(t*26),slow=Math.floor(t*9);
    const spread=D*(depth?.05:.042)+(depth?.25:.9),{u:ux,v:vx,along,origin,last,next}=channels[depth];
    ux.copy(u);vx.copy(v);along.copy(axis);origin.copy(from);last.copy(from);
    let split=0;
    for(let i=1;i<=steps;i++){
      const s=i/steps,env=Math.min(1,s*7,(1-s)*7+.02);
      const x=kink(s*4,seed+slow)*1.5+kink(s*13,seed+tick*1.7)*.75+(depth?0:kink(s*37,seed+tick*2.3)*.34);
      const y=kink(s*4,seed+slow+40)*1.5+kink(s*13,seed+tick*1.7+40)*.75+(depth?0:kink(s*37,seed+tick*2.3+40)*.34);
      next.copy(origin).addScaledVector(along,D*s).addScaledVector(ux,x*spread*env*1.6).addScaledVector(vx,y*spread*env*1.6);
      line(last,next,width*4.6,c,power*.34);line(last,next,width*1.3,c,power*1.9);
      line(last,next,width*.4,white,power*2.8);
      if(!depth&&s<.9&&split<forks.length&&rand(seed+tick,i+50)<(low?.07:.085))forks[split++].copy(next);
      last.copy(next);
    }
    for(let i=0;i<split;i++){
      const far=D*(.06+.16*rand(seed+tick,i));
      next.copy(forks[i]).addScaledVector(along,far)
        .addScaledVector(ux,(rand(seed+tick,i+3)-.5)*far*1.7).addScaledVector(vx,(rand(seed+tick,i+5)-.5)*far*1.7);
      bolt(forks[i],next,seed+i*17+3,t,width*.4,c,power*.6,low,1);
    }
  }
  const node=(e,out)=>e.shield?.deflect?onField(e.target,e.shield.local,out):transform(e.target,e.hit.localB,out);
  const from=vec(),to=vec();
  function arc(e,t,low){
    const left=e.until-t;
    if(left<-.5)return;
    if(e.from)node(e.from,from);else transform(e.gun,mountPoint(e,from),from);
    node(e,to);
    const c=deep(e.gun.f.color).clone(),strike=Math.exp(-(t-e.t)*13);
    if(left<=0){
      // The path hangs in the air for a moment as fading ionised beads.
      const f=(1+left/.5)**2;
      for(let i=1;i<9;i++){a.lerpVectors(from,to,i/9);dot(a,1.5-left*3,c,.42*f,3,-left,i);}
      return;
    }
    const pulse=(.42+.58*rand(Math.floor(t*26),e.seed))*(.45+.55*smoothstep(left,0,.42))+strike*1.7;
    const width=.52-.05*e.hop;
    bolt(from,to,e.seed,t,width,c,pulse,low);
    if(!low&&rand(Math.floor(t*17),e.seed)<.6)bolt(from,to,e.seed+71,t,width*.4,c,pulse*.6,low,1);
    dot(from,4.6,c,1.6*pulse);dot(from,1.7,white,2.6*pulse);
    dot(to,7,c,2.1*pulse);dot(to,2.6,white,3.2*pulse);dot(to,24,c,1.3*pulse,6);
    flash(to,330*pulse);if(!e.hop)flash(from,180*pulse);
    // Tendrils crawl over the struck hull and look for the next conductor.
    const L=e.target.length;
    for(let j=0;j<(low?2:5);j++){
      p.copy(to);
      for(let k=1;k<=6;k++){
        const x=e.hit.localB.x+(rand(j,e.seed)-.5)*.16*k,y=.05+.05*rand(j+Math.floor(t*15),k),z=(rand(j+4,e.seed+k)-.5)*.2;
        transform(e.target,q0.set(clamp(x,-.44,.42),y,z),q0);
        q0.lerpVectors(p,q0,.42).addScaledVector(shards[(j*7+k+Math.floor(t*22))%73].dir,L*.012);
        line(p,q0,.1,k%2?c:white,pulse*2.2*(1-k/8));p.copy(q0);
      }
    }
  }
  function chargeArc(e,t,low){
    const x=1-(e.t-t)/chargeTime.arc,c=deep(e.gun.f.color).clone(),L=e.gun.length;
    transform(e.gun,mountPoint(e,from),from);
    dot(from,2+5*x*x,c,1.9*x);dot(from,1.4*x+.4,white,2.8*x);
    for(let i=0;i<(low?3:6);i++){
      const s=shards[(Math.floor(t*18)*5+i+e.seed)%shards.length];
      to.copy(from).addScaledVector(s.dir,L*.06*(.4+x));
      bolt(from,to,i+e.seed,t,.1,c,x*1.3,true,1);
    }
    flash(from,70*x);
  }

  function chargeVortex(e,t,low){
    const x=1-(e.t-t)/chargeTime.vortex,g=e.gun,L=g.length,c=deep(g.f.color).clone();
    transform(g,mountPoint(e,p),p);const centre=p.clone();
    frame(d.set(1,0,0).applyQuaternion(g.rot));
    const R=L*.028*(1.9-.9*x);
    rings.torus(centre,u,v,R,c,t*(.5+.5*x),.8*x*x,.12+.14*x);
    dot(centre,R*2.2,c,.6*x,6);
    for(let i=0;i<(low?8:20);i++){
      const s=shards[(e.seed+i)%shards.length],k=(t*1.5+s.delay*2)%1,phi=s.spin*TAU+k*3;
      const w=R*(1+2.6*(1-k));
      a.copy(centre).addScaledVector(u,Math.cos(phi)*w).addScaledVector(v,Math.sin(phi)*w);
      b.copy(centre).addScaledVector(u,Math.cos(phi+.16)*w*.9).addScaledVector(v,Math.sin(phi+.16)*w*.9);
      line(a,b,.09+L*.0005,i%3?c:white,2.4*k*x,1);
    }
    flash(centre,L*L*.006*x);
  }
  function vortex(e,t,low,start,end,impact){
    const q=clamp((t-e.t)/(e.end-e.t),0,1),c=deep(e.gun.f.color).clone(),R=vortexRadius(e,q);
    frame(d.subVectors(end,start));
    if(impact<0){
      const centre=vortexPosition(e,start,end,t,vec());
      rings.torus(centre,u,v,R,c,t,.46,.27);
      dot(centre,R*5,c,.22,6);
      // A few filaments short across the open middle.
      for(let i=0;i<(low?1:3);i++){
        const phi=rand(Math.floor(t*14)+i,e.seed)*TAU,far=phi+2+rand(i,Math.floor(t*14))*2;
        a.copy(centre).addScaledVector(u,Math.cos(phi)*R*.8).addScaledVector(v,Math.sin(phi)*R*.8);
        b.copy(centre).addScaledVector(u,Math.cos(far)*R*.8).addScaledVector(v,Math.sin(far)*R*.8);
        bolt(a,b,e.seed+i,t,.13,c,.9,true,1);
        // The bolt left its own frame behind.
        frame(d.subVectors(end,start));
      }
      flash(centre,190);
      // Shed rings widen and thin out behind it.
      for(let i=1;i<(low?5:10);i++){
        const back=t-i*.075;if(back<e.t)break;
        const f=1-i/10;vortexPosition(e,start,end,back,p);
        ring(p,R*(1+i*.05),R*(1+i*.05),i%3?c:violet,.62*f*f,.09,.05,.8,e.seed+i);
      }
      for(let i=0;i<(low?9:24);i++){
        const s=shards[(e.seed+i)%shards.length],k=(t*1.25+s.delay*2)%1;
        vortexPosition(e,start,end,Math.max(e.t,t-k*.7),p);
        const phi=s.spin*TAU+k*5,w=R*(1+.5*k*s.power);
        a.copy(p).addScaledVector(u,Math.cos(phi)*w).addScaledVector(v,Math.sin(phi)*w);
        b.copy(a).addScaledVector(axis,-1.6-k*2);
        line(a,b,.12,i%4?c:white,2.7*(1-k),1);
      }
      return;
    }
    if(impact>1.5)return;
    // It wraps the target. The ring slips aft along the hull as it widens.
    const f=impact/1.5,m=(1-f)**2,spread=R*(1+Math.sqrt(f)*2.1)+e.target.length*.1*Math.sqrt(f);
    p.copy(end).addScaledVector(axis,impact*13);const centre=p.clone();
    rings.torus(centre,u,v,spread,c,t,1.1*m,.23*R/spread*(1.3-f*.5),f);
    ring(end,spread*1.5,spread*1.5,c,1.5*m,.05,.3,1,e.seed);
    dot(end,R*(1.2+2*Math.sqrt(f)),c,2.4*m,1,f,e.seed);
    dot(end,R*2.4,white,3.4*Math.exp(-impact*8));dot(end,R*6,c,1.8*m,6);
    flash(end,900*m);
    for(let i=0;i<(low?12:30);i++){
      const s=shards[(e.seed+i*2)%shards.length],phi=s.spin*TAU,w=R+spread*1.25*Math.sqrt(f)*s.power;
      n.copy(u).multiplyScalar(Math.cos(phi)).addScaledVector(v,Math.sin(phi)).addScaledVector(axis,-.3+s.dir.x*.4);
      a.copy(end).addScaledVector(n,w);b.copy(a).addScaledVector(n,-R*.3*(1-f));
      line(a,b,.2,i%3?c:white,4*m,1);
    }
  }

  const inverse=new Quaternion();
  function swarm(e,t,low,start,end){
    // Only the sync check listens. Report the drawn position at each onset.
    if(w.onFlash)for(let k=0;k<packSize;k++){
      const [born,done]=droneTime(e,k),lost=droneLost(e,k),gone=born+(done-born)*lost;
      if(lost<1&&t>=gone&&t<gone+1)w.onFlash('drone',e.target,gone,dronePosition(e,start,end,gone,k,p));
      if(!k)for(const at of strafes(e,k))if(at<gone&&t>=at&&t<at+1)w.onFlash('strafe',e.target,at,dronePosition(e,start,end,at,k,p));
    }
    const c=e.gun.f.color,hot=deep(c),L=e.target.length;
    for(let k=0;k<packSize;k++){
      const [born,done]=droneTime(e,k),lost=droneLost(e,k);
      const gone=lost<1?born+(done-born)*lost:done;
      if(t<born)continue;
      if(t<gone){
        dronePosition(e,start,end,t,k,a);p.copy(a);
        const q=(t-born)/(done-born);
        fragment(a,shards[(e.seed+k)%shards.length],.6+t*.2,.5);
        dot(a,2.5,hot,1.9);dot(a,.95,white,3.2);
        if(q<.09)dot(a,7*(1-q/.09),white,2.4*(1-q/.09));
        const trail=low?4:8;
        for(let i=1;i<=trail;i++){
          const back=t-i*.055;if(back<born)break;
          dronePosition(e,start,end,back,k,b);
          line(a,b,.5*(1-i/trail)+.07,hot,2.6*(1-(i-1)/trail)**2);a.copy(b);
        }
        // Short, staggered bursts at the nearest stretch of armour.
        const beat=strafing(e,k,t);
        if(q>.4&&q<.86&&beat<.34){
          q0.subVectors(p,e.target.pos).applyQuaternion(inverse.copy(e.target.rot).invert());
          q0.set(clamp(q0.x,-L*.4,L*.4),clamp(q0.y,-L*.05,L*.05),clamp(q0.z,-L*.09,L*.09)).applyQuaternion(e.target.rot).add(e.target.pos);
          for(let i=0;i<3;i++){
            const f=(beat/.34*2.3+i*.33)%1;
            a.lerpVectors(p,q0,f);b.lerpVectors(p,q0,Math.min(1,f+.13));
            line(a,b,.2,i?gold:white,4.6);
          }
          dot(q0,2.2,white,3.2*rand(Math.floor(t*30),k));
        }
        continue;
      }
      const age=t-gone;if(age>1)continue;
      const f=(1-age)**2;
      if(lost<1)dronePosition(e,start,end,gone,k,p);
      else p.copy(end).addScaledVector(shards[(e.seed+k*5)%shards.length].dir,L*.02+2);
      const size=lost<1?2.4:3.6;
      dot(p,size*(.7+1.6*Math.sqrt(age)),white,2.4*f,1,age,e.seed+k);
      dot(p,size*.9,white,4*Math.exp(-age*11));dot(p,size*3.6,gold,1.5*f*f,6);
      if(lost===1)flash(p,95*f);
      for(let i=0;i<(low?4:8);i++){
        const s=shards[(e.seed+k*9+i)%shards.length];
        a.copy(p).addScaledVector(s.dir,size*3.4*Math.sqrt(age)*s.power);b.copy(a).addScaledVector(s.dir,-size*.5);
        line(a,b,.11,i%3?gold:white,4*f,1);
      }
    }
  }

  const spectrum=[[1,.1,.16],[1,.5,.06],[.75,1,.12],[.1,1,.55],[.12,.5,1],[.6,.16,1]].map(c=>new Color(...c));
  // The realistic beam stays one light in the colour of its fleet. Only a trace
  // of the spectrum parts its six strands, and the crystals are dark glass.
  const strand=spectrum.map(()=>new Color()),faint=real?.42:1,thin=real?.6:1;
  const split=(j,c)=>real?strand[j].copy(spectrum[j]).lerp(c,.84):spectrum[j];
  const posts=[0,1,2,3].map(vec),corners=Array.from({length:6},vec);
  // A cut crystal drawn as its bright edges, tumbling slowly.
  function crystal(centre,size,c,br,turn){
    for(let i=0;i<4;i++){
      const phi=turn+i*TAU/4;
      corners[i].copy(centre).addScaledVector(u,Math.cos(phi)*size*.62).addScaledVector(v,Math.sin(phi)*size*.62);
    }
    corners[4].copy(centre).addScaledVector(axis,size*1.25);corners[5].copy(centre).addScaledVector(axis,-size*1.25);
    for(let i=0;i<4;i++){
      line(corners[i],corners[(i+1)%4],size*.045*thin,white,br*faint);
      line(corners[i],corners[4],size*.055*thin,c,br*1.3*faint);line(corners[i],corners[5],size*.055*thin,c,br*1.3*faint);
    }
    fragment(centre,shards[Math.floor(size*37)%shards.length],2+turn*.3,size*.2);
    dot(centre,size*.62,c,br*.7);dot(centre,size*2.4,c,br*.35,6);
  }
  const prismSize=e=>2.6+e.gun.length*.024;
  function chargePrism(e,t,low){
    const x=1-(e.t-t)/chargeTime.prism,g=e.gun,c=deep(g.f.color).clone(),size=prismSize(e);
    transform(g,mountPoint(e,from),from);
    prismStations(e,from,strikePoint(e,to),t,posts);
    frame(d.subVectors(to,posts[0]));
    for(let i=0;i<4;i++){
      const born=clamp(x*1.6-i*.12,0,1);if(!born)continue;
      crystal(posts[i],size*(i?.8:1.15)*born,c,.35+1.3*x*x,t*(2.6-1.5*x)+i);
      // A thin guide beam finds the crystals before the power comes on.
      if(x>.45)line(i?posts[0]:from,posts[i],.06,c,1.4*(x-.45)*(rand(Math.floor(t*30),i)<.75?1:.2));
    }
    dot(from,g.length*(.012+.03*x*x),c,2.2*x);dot(from,g.length*.012,white,2.6*x*x);
    flash(from,g.length*g.length*.007*x*x);
  }
  function prism(e,t,low,start){
    const age=t-e.t,past=t-e.end,c=deep(e.gun.f.color).clone(),size=prismSize(e),q=clamp(age/(e.end-e.t),0,1);
    strikePoint(e,to,t);prismStations(e,start,to,Math.min(t,e.end+.16),posts);
    frame(d.subVectors(to,posts[0]));
    const on=(1-smoothstep(past,.1,.3))*smoothstep(age,0,.05);
    const power=(real?.62:1)*(.55+.75*q*q+1.5*Math.exp(-Math.abs(past)*14))*(.9+.1*rand(Math.floor(t*40),e.seed));
    if(on>0){
      transform(e.gun,mountPoint(e,from),from);
      line(from,posts[0],1.5,c,1.5*power*on);line(from,posts[0],.5,white,5*power*on);
      dot(from,2.6,white,2.4*power*on);dot(from,9,c,1.2*power*on,6);
      for(let i=1;i<4;i++){
        line(posts[0],posts[i],.62,c,1.3*power*on);line(posts[0],posts[i],.2,white,3.4*power*on);
        for(let k=0;k<2;k++){
          const j=(i-1)*2+k,tint=split(j,c);
          prismFocus(e,to,t,j,p);
          line(posts[i],p,1.05*thin,tint,1.35*power*on);line(posts[i],p,.3,tint,4.4*power*on);
          line(posts[i],p,.1,white,2*power*on);
          dot(p,2.1+2*q,tint,2.6*power*on);dot(p,.9,white,3*power*on);
          if(!low)dot(p,9,tint,.75*power*on,6);
          // Sparks run off the armour behind each moving spot.
          for(let n=0;n<(low?1:3);n++){
            const s=shards[(e.seed+j*7+n)%shards.length],f=(t*3.1+s.delay*3)%1;
            a.copy(p).addScaledVector(s.dir,f*(3+e.target.length*.05));b.copy(a).addScaledVector(s.dir,-1.4*(1-f));
            line(a,b,.1,n?tint:white,3*(1-f)*on,1);
          }
        }
      }
      flash(to,240*power*on);
    }
    // The crystals crack under the load and drift off as glowing dust.
    for(let i=0;i<4;i++){
      const k=size*(i?.8:1.15);
      if(past<.16){crystal(posts[i],k,c,1.4+2*power,t*1.1+i);continue;}
      const f=clamp((past-.16)/1.1,0,1),m=(1-f)**2;if(f>=1)continue;
      dot(posts[i],k*(1+2.4*f),c,1.9*m,1,f,e.seed+i);
      for(let n=0;n<(low?5:11);n++){
        const s=shards[(e.seed+i*13+n)%shards.length];
        a.copy(posts[i]).addScaledVector(s.dir,k*(.5+4.2*Math.sqrt(f)*s.power));b.copy(a).addScaledVector(s.dir,-k*.5*m);
        line(a,b,.12,n%3?c:white,3.4*m,1);if(n%4===0)fragment(a,s,1+past*3,k*.11,true);
      }
    }
    if(past<0||past>1.5)return;
    // All colours in one point: white, then a halo that breaks apart again.
    const f=past/1.5,m=(1-f)**2,L=e.target.length,R=4.5+L*.05;
    dot(to,R*1.7,white,5.5*Math.exp(-past*7));dot(to,R*5,c,2.4*m,6);
    dot(to,R*(.8+1.5*Math.sqrt(f)),c,2.2*m,1,f,e.seed);flash(to,1000*m*m);
    n.copy(e.hit.normal).applyQuaternion(e.target.rot);frame(n);
    for(let i=0;i<(real?2:6);i++){
      const r=R*(.4+(2.1+i*.23)*Math.sqrt(f));
      ring(to,r,r,split(i,c),(real?.7:1.25)*m,.035,.1,.4,e.seed+i);
    }
    for(let i=0;i<(low?12:30);i++){
      const s=shards[(e.seed+i*2)%shards.length];
      n.copy(s.dir).addScaledVector(axis,1.1);
      a.copy(to).addScaledVector(n,R*(.4+2.2*Math.sqrt(f)*s.power));b.copy(a).addScaledVector(n,-R*.34*(1-f));
      line(a,b,.2,real?i%3?white:gold:spectrum[i%6],(real?3:4.4)*m,1);
    }
  }
  const spike=vec(),still=vec();
  function shard(e,t,low,start){
    const c=deep(e.gun.f.color).clone(),L=e.target.length,size=3.4+L*.026;
    if(w.onFlash)for(let k=0;k<needles;k++){
      const hit=needleHit(e,k),blast=needleBlast(e,k);
      if(t>=hit&&t<hit+1)w.onFlash('embed',e.target,hit,needlePoint(e,k,p));
      if(k&&t>=blast&&t<blast+1)w.onFlash('splinter',e.target,blast,needlePoint(e,k,p));
    }
    for(let k=0;k<needles;k++){
      const born=needleBorn(e,k),hit=needleHit(e,k),blast=needleBlast(e,k),s=shards[(e.seed+k*3)%shards.length];
      if(t<born)continue;
      if(t<blast){
        needlePosition(e,start,t,k,a);needlePoint(e,k,still);
        // Nose along the path at first. It turns on the target while waiting.
        needlePosition(e,start,Math.min(t,hit-.02)-.05,k,b);
        const aimed=smoothstep(t,e.end-2.1,needleDive(e,k)-.12);
        spike.copy(still).sub(b);if(spike.lengthSq()<1e-6)spike.set(0,-1,0);spike.normalize();
        d.subVectors(a,b);if(t<hit&&d.lengthSq()>1e-8)spike.lerp(d.normalize(),1-aimed).normalize();
        b.copy(a).addScaledVector(spike,-size);
        const embedded=t>=hit,flight=t<needleDive(e,k)?0:clamp((t-needleDive(e,k))/.3,0,1);
        const beat=embedded?.55+.45*Math.sin((t-hit)*(16+30*(t-hit)/(blast-hit))):.4;
        q0.lerpVectors(a,b,.3);
        line(q0,a,size*.15,c,1.1+1.6*beat,1);line(q0,b,size*.15,c,1.1+1.6*beat,1);
        line(b,a,size*.05,white,1.8+2.6*beat);
        fragment(q0,s,1.3,size*.11,true);
        dot(q0,size*.9,c,.35+.5*beat,6);
        if(t-born<.3)dot(a,size*1.4,white,2.6*(1-(t-born)/.3)**2);
        if(!embedded){
          const far=flight?size*(2+5*flight):size*1.6;
          p.copy(b).addScaledVector(spike,-far);
          line(b,p,size*.07,c,flight?3.2*flight:.8*(1-aimed),1);
        }else if(t-hit<.35){
          const f=(t-hit)/.35;
          dot(a,size*(.5+f),white,3*(1-f)**2);frame(spike);
          ring(a,size*(.3+1.6*f),size*(.3+1.6*f),c,1.7*(1-f)**2,.07,.2,.6,e.seed+k);
        }
        continue;
      }
      // Crystal shoots out along the plating, stands for a moment, then falls.
      const age=t-blast;if(age>1.5)continue;
      const f=age/1.5,m=(1-f)**2,grow=1-Math.exp(-age*22),R=(k?.8:1.35)*(3.2+L*.042);
      needlePoint(e,k,p);spike.copy(p).sub(e.target.pos).normalize();
      dot(p,R*1.2,white,4.6*Math.exp(-age*10));dot(p,R*(.6+1.4*Math.sqrt(f)),c,2*m,1,f,e.seed+k);
      dot(p,R*3.4,c,1.5*m*m,6);flash(p,(k?300:800)*m*m);
      if(age<.6){frame(spike);const r=R*(.4+2.6*Math.sqrt(age/.6));ring(p,r,r,k%3?c:white,1.5*(1-age/.6)**2,.045,.2,1,e.seed+k);}
      for(let i=0;i<(low?6:13);i++){
        const h=shards[(e.seed+k*11+i)%shards.length];
        n.copy(h.dir);if(n.dot(spike)<0)n.addScaledVector(spike,-1.7*n.dot(spike));
        const reach=R*(.7+1.5*h.power)*grow,loose=Math.max(0,age-.32);
        a.copy(p).addScaledVector(n,reach+loose*R*1.5*h.power);b.copy(p).addScaledVector(n,loose*R*(2.4+h.power));
        line(b,a,R*.05,i%3?c:white,(loose?2.2:3.6)*m,1);
        if(i%4===0)fragment(a,h,age,.16+R*.05,true);
      }
    }
  }

  const after={driver:3.4,swarm:1.4,vortex:1.6,arc:1.3,prism:1.6,shard:2.4};
  return {
    lasts:e=>e.end+after[e.kind],
    charge(e,t,low){
      const lead=chargeTime[e.kind];
      if(!lead||e.hop||t<e.t-lead||t>=e.t||!fired(e)||e.gun.die<t)return;
      ({driver:chargeDriver,arc:chargeArc,vortex:chargeVortex,prism:chargePrism})[e.kind](e,t,low);
    },
    fire(e,t,low,start,end){
      ({driver,arc,vortex,swarm,prism,shard})[e.kind](e,t,low,start,end,t-e.end);
    }
  };
}
