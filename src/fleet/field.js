import {PerspectiveCamera,Quaternion} from 'three';
import {vec,stepWorld,TAU} from '../world.js';
import {stones} from './rocks.js';

// Where the stones of a belt and of the narrows lie, how large they are and how they
// move. They come in clusters: a few large ones, each with a crowd of smaller ones about
// it and grit round them all, and some that have lost their way. Everything is a
// function of the time. No stone goes through a ship, hides one in the view that the
// battle is seen in most, or stands in the way of the camera, and no large one stands
// on the straight line of a shot.
const up=vec(0,1,0),a=vec(),b=vec(),c=vec(),d=vec();
export function where(s,t,out=vec()){
  const g=s.cluster;if(!g)return out.copy(s.at).addScaledVector(s.way,t);
  return out.copy(s.at).applyAxisAngle(g.axis,g.turn*t).add(g.at).addScaledVector(g.way,t);
}
// How far a point is from the line between two others.
function aside(p,from,to){
  c.subVectors(to,from);const k=Math.max(0,Math.min(1,d.subVectors(p,from).dot(c)/(c.lengthSq()||1)));
  return Math.sqrt(d.addScaledVector(c,-k).lengthSq());
}
// What the battle needs to itself: every ship on its way, the lines of fire, and where
// the camera is and what it looks at, upright and lying (the phone may be turned).
export function lanes(w,dir){
  const views=[],aim=vec();
  if(dir)for(const aspect of [.47,1.78]){
    const eye=new PerspectiveCamera(49,aspect,.16,9000);
    for(let t=.5;t<w.end;t+=.5){
      stepWorld(w,t);const home=dir.update(eye,t)==='line';aim.set(0,0,-1).applyQuaternion(eye.quaternion);let best=.8,at=null;const seen=[];
      for(const u of w.ships)if(t>u.arrive&&t<Math.min(u.die+3,u.depart)){if(home)for(const k of [-.38,0,.38])seen.push({p:vec(u.length*k,0,0).applyQuaternion(u.rot).add(u.pos),room:u.length*.14});const k=a.subVectors(u.pos,eye.position).normalize().dot(aim);if(k>best){best=k;at=u.pos;}}
      views.push({t,eye:eye.position.clone(),aim:aim.clone(),at:at?.clone(),seen});
    }
  }
  const times=[],every=1.5,steer=new Quaternion();
  for(let t=0;t<w.end;t+=every){
    stepWorld(w,t);const ships=[],by=new Map();
    for(const u of w.ships)if(t>u.arrive-every&&t<Math.min(u.die+3,u.depart)){
      a.set(u.length*.5,0,0).applyQuaternion(steer.copy(u.rot));
      const s={from:u.pos.clone().sub(a),to:u.pos.clone().add(a),at:u.pos.clone(),wide:u.length*.26,length:u.length};ships.push(s);by.set(u,s.at);
    }
    times.push({t,ships,by});
  }
  stepWorld(w,0);
  const shots=(w.events??[]).filter(e=>e.gun?.rank&&e.target?.rank&&!e.hop&&!e.pack).map(e=>{const {by}=times[Math.min(times.length-1,Math.round(e.t/every))];return {t:e.t,from:by.get(e.gun),to:by.get(e.target)};}).filter(e=>e.from&&e.to);
  return {times,shots,views};
}
export function free(s,{times,shots,views},room=5){
  const p=a,reach=s.reach;if(s.r<1.6)room=1;
  for(const {t,ships} of times){
    where(s,t,p);
    for(const u of ships)if(p.distanceToSquared(u.at)<(reach+u.length+room)**2&&aside(p,u.from,u.to)<reach+u.wide+room)return false;
  }
  if(s.r>11)for(const l of shots){where(s,l.t,p);if(aside(p,l.from,l.to)<reach+2)return false;}
  if(s.r>1.6)for(const v of views){
    where(s,v.t,p);const far=b.subVectors(p,v.eye).length();
    if(far<reach+4||b.dot(v.aim)>0&&far<reach*1.7||v.at&&far<v.eye.distanceTo(v.at)&&aside(p,v.eye,v.at)<reach*.8)return false;
    for(const u of v.seen)if(aside(p,v.eye,u.p)<reach+u.room)return false;
  }
  return true;
}
// Many small ones and few large ones, as when stones break each other.
const broken=(r,least,most,steep=1.5)=>(least**-steep+(most**-steep-least**-steep)*r())**(-1/steep);
// Coal, rust, clay and ice. A cluster was one body once and has the colour of it.
const paints=[[.2,.19,.19],[.255,.2,.165],[.31,.28,.235],[.25,.275,.31],[.125,.122,.135]];

// The stones of a ground, for the battle that is fought there. small: a phone, with
// fewer of those that are only a few pixels wide.
export function field(key,w,r,small,dir){
  const hewn=stones(),way=lanes(w,dir),list=[],puffs=[],some=n=>Math.round(n*(small?.6:1)),round=(n,f)=>{for(let i=0;i<n;i++)f(i);};
  const spin=()=>vec(r.range(-1,1),r.range(-1,1),r.range(-1,1)).normalize();
  function stone(at,size,paint,cluster=null,drift=null){
    const shape=r.pick([0,0,0,1,1,1,2,3,3,4,4]),pull=vec(r.range(.8,1.3),r.range(.72,1.05),r.range(.8,1.15)),light=r.range(.66,1.32),own=r.range(-.035,.035);
    return {at,way:drift,cluster,r:size,shape,size:pull.clone().multiplyScalar(size),reach:hewn[shape].reach*size*Math.max(pull.x,pull.y,pull.z),
      // The small ones tumble, the large ones take about a minute to go round.
      axis:spin(),k:r()*TAU,spin:(r()<.5?-1:1)*r.range(.55,1.3)*Math.min(.55,.08+1.1/size),
      tint:paint.map((c,i)=>Math.max(.05,(c+own*(1-i))*light)),grain:Math.min(7,2.1+size*.055),seed:r()*60,veil:Math.min(80,18+size*2.4)};
  }
  // Where the larger ones are at five moments, so that no two are in each other.
  const moments=[0,.25,.5,.75,1].map(k=>k*w.end),taken=[];
  const clash=s=>{const at=moments.map(t=>where(s,t));return taken.some(({o,spots})=>{const gap=o.reach+s.reach;return at.some((p,i)=>p.distanceToSquared(spots[i])<gap*gap);});};
  const keep=s=>{list.push(s);if(s.r>=1.6)taken.push({o:s,spots:moments.map(t=>where(s,t))});return s;};
  // Nudged out of the way until it is in nobody's, or left out.
  function lay(s,push,most=46){
    for(let i=0;i<most;i++){if(free(s,way)&&!clash(s))return keep(s);(s.cluster??s).at.add(push);}
    return null;
  }
  function crowd(at,core,{many=12,grit=30,far=2.3,push=vec(0,-7,0),drift=.5,paint=r.pick(paints)}={}){
    const g={at,way:vec(r.range(-1,1)*drift,r.range(-.12,.12),r.range(-1,1)*drift),axis:vec(r.range(-.35,.35),1,r.range(-.35,.35)).normalize(),turn:(r()<.5?-1:1)*r.range(.006,.02)};
    const heart=lay(stone(vec(),core,paint,g),push);if(!heart)return null;
    const long=r.range(0,TAU),lie=(wide)=>{const k=r()*TAU,out=heart.reach*(1.05+Math.abs(r()+r()+r()-1.5)*wide),p=vec(Math.cos(k)*out*1.35,(r()+r()-1)*out*.55,Math.sin(k)*out*.8);return p.applyAxisAngle(up,long);};
    round(some(many),()=>{for(let i=0;i<9;i++){const s=stone(lie(far),broken(r,Math.max(1.5,core*.045),core*.5),r()<.85?paint:r.pick(paints),g);if(free(s,way)&&!clash(s)){keep(s);break;}}});
    round(some(grit),()=>{for(let i=0;i<4;i++){const s=stone(lie(far*1.25),r.range(.6,1.59),paint,g);if(free(s,way)&&!clash(s)){keep(s);break;}}});
    puffs.push({cluster:g,at:vec(r.range(-.4,.4)*core,-core*.3,r.range(-.4,.4)*core),size:heart.reach*r.range(1.7,2.3),tint:paint,k:r()*9});
    return heart;
  }
  // Far below the battle, so that the field does not end where the ships do.
  function deep(n){round(n,()=>{const q=vec(r.range(-620,520),r.range(-430,-240),r.range(-420,420));crowd(q,broken(r,16,70,1.1),{many:7,grit:10,drift:.3});});}
  function stray(n,box,least,most){round(n,()=>{for(let i=0;i<5;i++){const s=stone(vec(...box()),broken(r,least,most),r.pick(paints),null,vec(r.range(-.5,.5),r.range(-.1,.1),r.range(-.9,.9)));if(free(s,way)&&!clash(s)){keep(s);break;}}});}
  if(key==='belt'){
    // Most of it lies under the line of fire, and the small ones drift across it.
    const sizes=[r.range(36,50),r.range(24,34),r.range(20,30),...Array.from({length:5},()=>broken(r,8,24,1.1))];
    for(const core of sizes)crowd(vec(r.range(-330,330),r.range(-46,-16)-core*1.2,r.range(-230,230)),core);
    round(3,()=>crowd(vec(r.range(-160,160),r.range(34,70),(r()<.5?-1:1)*r.range(40,260)),r.range(6,13),{many:9,grit:16,push:vec(0,0,r()<.5?9:-9)}));
    stray(some(110),()=>[r.range(-120,120),r.range(-50,34),r.range(-250,250)],1.5,8);
    stray(some(150),()=>[r.range(-420,420),r.range(-90,70),r.range(-330,330)],.5,2);deep(5);
  }
  if(key==='narrow')for(const s of [-1,1]){
    // A wall on each side that leans in between the fleets, where the way is
    // narrowest. No two of its rocks are alike, and there are holes in it.
    let x=r.range(-360,-300);const wall=[];
    while(x<330){const core=r()<.42?r.range(50,76):r.range(20,42);wall.push([x+core*.6,core]);x+=core*r.range(1.1,2)+r.range(4,40);}
    for(const [x,core] of wall.sort((p,q)=>q[1]-p[1]))crowd(vec(x,r.range(-62,14)-core*.35,s*(58+core*.9+Math.abs(x)*.16+r()**2*80)),core,{many:core>45?13:7,grit:core>45?30:16,far:1.25,push:vec(0,-3.2,s*7),drift:.16});
    round(3,()=>crowd(vec(r.range(-380,380),r.range(-170,40),s*r.range(250,430)),broken(r,16,60,1),{many:7,grit:14,drift:.3,push:vec(0,-2,s*9)}));
    stray(some(26),()=>[r.range(-320,320),r.range(-60,50),s*r.range(70,260)],1.5,9);stray(some(60),()=>[r.range(-360,360),r.range(-60,50),s*r.range(20,260)],.5,1.6);
  }
  if(key==='narrow')deep(4);
  // The grit that a later stone came to lie on is under it.
  const bare=s=>{const at=moments.map(t=>where(s,t));return !taken.some(({o,spots})=>at.some((p,i)=>p.distanceToSquared(spots[i])<o.reach*o.reach));};
  return {stones:list.filter(s=>s.r>=1.6||bare(s)),puffs,lanes:way};
}
