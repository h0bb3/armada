import * as T from 'three';
import {styleOf,isFlattop} from './styles.js';
import {filmed} from './realism.js';
import {fieldStrength} from './gravity.js';
import {quadVert} from './sky.js';
import {clamp,onHull,vec,random,hash,fly,course,driftShip,smoothstep,battleSpeed} from './world.js';
import {mountPoint,vortexPosition,crosses,prismStations} from './arsenal.js';
import {movePart} from './fracture.js';
import {fired,transform,strikePoint,hides} from './fireControl.js';

const blur=`
varying vec2 vUv;
uniform sampler2D source;
uniform vec2 pixel;
uniform bool first;
vec3 tap(vec2 p){
  vec3 c=texture2D(source,vUv+pixel*p).rgb;
  if(first)c*=smoothstep(.41,1.56,max(c.r,max(c.g,c.b)));
  return c;
}
void main(){
  vec3 c=tap(vec2(0.))*.20;
  c+=.12*(tap(vec2(1.,1.))+tap(vec2(-1.,1.))+tap(vec2(1.,-1.))+tap(vec2(-1.,-1.)));
  c+=.08*(tap(vec2(2.,0.))+tap(vec2(0.,2.))+tap(vec2(-2.,0.))+tap(vec2(0.,-2.)));
  gl_FragColor=vec4(c,1.);
}`;
const finish=`
uniform sampler2D frame,halo0,halo1,halo2,halo3,halo4;
uniform sampler2D veil;
uniform bool veils;
uniform vec3 veilA,veilB;
uniform vec2 sunUv;
uniform float aspect,strength,fade;
uniform sampler2D sceneDepth;
uniform vec4 wells[3],flashA,flashB,pressure;
uniform float spin,fronts[3];
varying vec2 vUv;
vec3 film(vec3 x){
  x=max(x,vec3(0.));
  return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);
}
vec3 lens(vec4 source){
  if(source.w<.001||any(lessThan(source.xy,vec2(0.)))||any(greaterThan(source.xy,vec2(1.))))return vec3(0.);
  vec3 sampleLight=texture2D(halo1,source.xy).rgb;
  float occlusion=texture2D(sceneDepth,source.xy).r+.000006<source.z?.03:1.;
  float radiance=dot(sampleLight,vec3(.29,.57,.14));
  float power=source.w*occlusion*smoothstep(.22,2.4,radiance);
  vec3 hue=mix(vec3(.56,.73,1.),vec3(1.,.64,.36),smoothstep(.0,.8,sampleLight.r-sampleLight.b));
  vec2 d=(vUv-source.xy)*vec2(aspect,1.);
  float streak=.46*exp(-abs(d.y)*486.-abs(d.x)*3.9)+.09*exp(-abs(d.y)*54.-abs(d.x)*7.);
  vec2 a=(source.xy-.5)*vec2(aspect,1.),b=(vUv-.5)*vec2(aspect,1.);
  float l=length(b+.56*a),h=length(b+1.23*a);
  float ring=exp(-abs(l-.081)*151.)*.019+.034*exp(-l*l*270.);
  vec3 ghosts=vec3(.29,.51,.84)*ring+vec3(1.,.51,.21)*.049*exp(-h*h*1200.);
  ghosts+=vec3(.16,.42,.71)*.066*exp(-94.*length(b-.37*a));
  return power*(hue*streak+ghosts);
}
void main(){
  vec2 p=vUv-.5,uv=vUv;
  if(pressure.w > .0001){
    vec2 d=(uv-pressure.xy)*vec2(aspect,1.);
    float r=length(d),delta=r-pressure.z;
    float wave=exp(-abs(delta)*64.)*sin(delta*125.);
    uv+=d/max(.002,r)/vec2(aspect,1.)*wave*pressure.w;
  }
  float horizon=0.;
  vec3 disk=vec3(0.);
  // Two ships can be torn by a black hole each at the same time.
  for(int i=0;i<3;i++){
    vec4 well=wells[i];float frontDepth=fronts[i];vec2 from=uv;
    if(well.z<=.0001)continue;
    vec2 delta=(uv-well.xy)*vec2(aspect,1.);
    float r=length(delta)/well.z;
    float front=well.w-frontDepth*sqrt(max(0.,1.16-r*r));
    if(r<6.&&texture2D(sceneDepth,uv).r>=front-.000012){
      vec2 n=delta/max(.000001,length(delta));
      float bend=(1.-smoothstep(3.2,6.,r))*1.56/(.075+r);
      uv-=bend*well.z*n/vec2(aspect,1.);
      // Do not lens the foreground a second time around the event horizon.
      if(texture2D(sceneDepth,uv).r<well.w+.4*frontDepth)uv=from;
      float dark=1.-smoothstep(.91,1.02,r);horizon=max(horizon,dark);
      vec2 plane=mat2(.965,-.26,.26,.965)*delta/well.z;
      float discR=length(plane*vec2(1.,5.8));
      float phi=atan(plane.y*5.8,plane.x);
      float dust=.7+.22*sin(42.*discR+phi*2.+spin*9.)+.08*sin(157.*discR-phi*7.-spin*16.);
      float stripe=exp(-abs(discR-1.86)*1.8)*smoothstep(1.,1.36,discR)*(1.-smoothstep(2.4,4.,discR));
      float lensRing=.26*exp(-abs(r-1.14)*6.)+1.11*exp(-abs(r-1.051)*71.);
      disk*=1.-dark;
      disk+=vec3(1.,.55,.24)*(stripe*dust*(.97-.48*n.x)+lensRing*(1.-n.x*.34));
      disk+=vec3(.42,.64,1.)*.16*exp(-abs(r-1.22)*18.);
    }
  }
  // Cloaked ships bend what is behind them.
  vec4 cloak=vec4(0.);
  if(veils){cloak=texture2D(veil,uv);uv+=cloak.xy;}
  vec3 base=texture2D(frame,uv).rgb;
  vec3 bloom=texture2D(halo0,uv).rgb*.24+texture2D(halo1,uv).rgb*.25+
     texture2D(halo2,uv).rgb*.29+texture2D(halo3,uv).rgb*.34+texture2D(halo4,uv).rgb*.39;
  vec3 c=(base+bloom*.79+disk)*(1.-horizon);
  c+=(cloak.z*veilA+cloak.w*veilB)*(1.-horizon);
  c+=lens(vec4(sunUv,.999999,strength))+lens(flashA)+lens(flashB);
  c*=1.-.93*dot(p,p);
  float lum=dot(c,vec3(.2126,.7152,.0722));
  c=mix(c,vec3(lum),.12);
  c=pow(film(c*1.05),vec3(.456));
  c+=vec3(.002,.003,.012);
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  c+=(grain-.5)/192.;
  gl_FragColor=vec4(c*fade,1.);
}`;
// Less glow and flare, and colours closer to what a film stock would hold.
const plainFinish=finish.replace('bloom*.79','bloom*.5').replace('lens(vec4(sunUv,.999999,strength))+lens(flashA)+lens(flashB)','.55*(lens(vec4(sunUv,.999999,strength))+lens(flashA)+lens(flashB))')
  // The curve and the colours come from realism.js.
  .replace(/  float lum=[^]*?vec3\(\.002,\.003,\.012\);/,'  c=filmed(c);').replace('void main(){',filmed+'void main(){');
if(!plainFinish.includes('c=filmed(c)'))throw Error('Finish has changed');
export function cinema(renderer,real=false){
  const hdr=renderer.extensions.has('EXT_color_buffer_float')||renderer.extensions.has('EXT_color_buffer_half_float');
  const target=depthBuffer=>new T.WebGLRenderTarget(1,1,{depthBuffer,type:hdr?T.HalfFloatType:T.UnsignedByteType});
  const beauty=target(true),veil=target(true),levels=Array.from({length:5},()=>target(false));
  beauty.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType);
  const camera=new T.Camera();
  const bu={source:{value:null},pixel:{value:new T.Vector2()},first:{value:false}};
  const fu={frame:{value:beauty.texture},sunUv:{value:new T.Vector2()},aspect:{value:1},strength:{value:0},fade:{value:1}};
  fu.sceneDepth={value:beauty.depthTexture};fu.spin={value:0};fu.fronts={value:[0,0,0]};fu.wells={value:[0,1,2].map(()=>new T.Vector4())};
  Object.assign(fu,{veil:{value:veil.texture},veils:{value:false},veilA:{value:new T.Color()},veilB:{value:new T.Color()}});
  for(const name of ['flashA','flashB','pressure'])fu[name]={value:new T.Vector4(0,0,0,0)};
  for(const [i,l] of levels.entries())fu['halo'+i]={value:l.texture};
  function pass(fragmentShader,uniforms){
    const q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({vertexShader:quadVert,fragmentShader,uniforms,depthTest:false,depthWrite:false}));
    q.frustumCulled=false;return q;
  }
  const down=pass(blur,bu),grade=pass(real?plainFinish:finish,fu);
  const sunP=vec(),clear=new T.Color();
  return {hdr,
    resize(w,h,aa=false){
      beauty.samples=aa?Math.min(renderer.capabilities.maxSamples,4):0;
      renderer.setSize(w,h,false);beauty.setSize(w,h);veil.setSize(w,h);
      fu.aspect.value=w/h;
      for(const level of levels)level.setSize(w=Math.max(2,w>>1),h=Math.max(2,h>>1));
    },
    render(scene,eye,sun,fade,fields,flashes,t,shock,cloaks,lights){
      renderer.setRenderTarget(beauty);renderer.render(scene,eye);
      fu.veils.value=!!cloaks?.any;
      if(cloaks?.any){
        cloaks.shared.size.value.set(veil.width,veil.height);cloaks.shared.sceneDepth.value=beauty.depthTexture;
        for(const [i,name] of ['veilA','veilB'].entries()){const c=fu[name].value.copy(lights[i]);c.multiplyScalar(.42/Math.max(.2,.21*c.r+.72*c.g+.07*c.b));}
        renderer.getClearColor(clear);const alpha=renderer.getClearAlpha();
        renderer.setClearColor(0,0);renderer.setRenderTarget(veil);renderer.render(cloaks.scene,eye);renderer.setClearColor(clear,alpha);
      }
      let src=beauty;
      for(const target of levels){
        bu.source.value=src.texture;bu.pixel.value.set(1/src.width,1/src.height);
        bu.first.value=src===beauty;
        renderer.setRenderTarget(target);renderer.render(down,camera);
        src=target;
      }
      sunP.copy(sun).multiplyScalar(2000).add(eye.position).project(eye);
      fu.fade.value=fade;fu.sunUv.value.set(sunP.x*.5+.5,sunP.y*.5+.5);
      fu.strength.value=sunP.z>1?0:1-smoothstep(Math.max(Math.abs(sunP.x),Math.abs(sunP.y)),.96,1.15);
      function project(point,v){
        sunP.copy(point).project(eye);v.set(sunP.x*.5+.5,sunP.y*.5+.5,.5+.5*sunP.z,0);
        return sunP.z<1&&sunP.z>-.99;
      }
      for(const [i,name] of ['flashA','flashB'].entries()){
        const f=flashes[i],v=fu[name].value;
        if(project(f.p,v))v.w=clamp(2.3*Math.sqrt(f.power)/eye.position.distanceTo(f.p),0,1.27);
      }
      const ripple=fu.pressure.value;ripple.w=0;
      if(shock.radius>0&&project(shock.p,ripple)){
        const q=smoothstep(shock.age,.059,1.37),distance=eye.position.distanceTo(shock.p);
        const size=shock.radius*eye.projectionMatrix.elements[5]/(2*distance);
        ripple.z=size*(.032+Math.sqrt(q)*1.9);
        ripple.w=Math.min(.034,size*.066)*(1-q)**2*smoothstep(shock.age,.052,.095);
      }
      fu.spin.value=t;
      for(const [i,v] of fu.wells.value.entries()){
        const field=fields[i];v.z=0;
        if(!field||!project(field.p,v)){v.z=0;continue;}
        const age=t-field.t;
        const ramp=fieldStrength(age);
        const size=.164*field.radius*eye.projectionMatrix.elements[5]/(2*eye.position.distanceTo(field.p));
        v.w=v.z;v.z=Math.min(.132,size)*ramp;
        const z=field.p.distanceTo(eye.position),radius=.164*field.radius*ramp;
        fu.fronts.value[i]=(1-v.w)*radius/Math.max(1,z-radius);
      }
      renderer.setRenderTarget(null);renderer.render(grade,camera);
    }
  };
}

// Fit a moving camera to just over two seconds of the actual flight.
// The filtered position and slope depend on battle time alone, including
// when the pilot dodges a hull or the viewer seeks backwards into a turn.
const sample=vec();
function followPath(lead,t,center,heading){
  center.setScalar(0);heading.setScalar(0);
  let total=0;
  for(let i=-8;i<=8;i++){
    const weight=(1-i*i/81)**2;
    fly(lead,t+i*.16,sample);
    center.addScaledVector(sample,weight);
    heading.addScaledVector(sample,weight*i);
    total+=weight;
  }
  center.divideScalar(total);heading.y*=.77;heading.normalize();
}

// Prefer a smooth attack run with the battle ahead. Test both the fighter
// and its chase camera against the length of every capital ship.
function chooseEscort(w,side,start,end){
  const prev=vec(),vel=vec(),axis=vec(),d=vec(),eye=vec();
  let best=-Infinity,lead;
  const activeShots=new Map();
  for(const e of w.events){
    if(e.gun.rank||e.gun.f.side!==side||e.end<start||e.t>end)continue;
    activeShots.set(e.gun,(activeShots.get(e.gun)||0)+(e.kind==='missile'?2:1));
  }
  for(const row of w.fleets[side].squadrons){
    for(const u of row.members){
      if(u.die<=end+.92||u.arrive>start-7)continue;
      let score=Math.min(45,(activeShots.get(u)||0)*14);prev.setScalar(0);
      for(let t=start;t<end;t+=.31){
        fly(u,t);followPath(u,t,eye,vel);
        score-=Math.max(0,eye.distanceTo(u.pos)-1)*2.1;
        score-=Math.max(0,Math.abs(vel.y)-.67)*42;
        eye.addScaledVector(vel,-17);eye.y+=4;
        if(t>start){
          const cosine=vel.dot(prev);
          score-=Math.max(0,.998-cosine)*310;
          if(cosine<.91)score-=10000;
        }
        prev.copy(vel);
        score-=u.pos.dot(vel)*.007;
        score-=Math.max(0,12-u.vel.length())*.35;
        let near=Infinity;
        for(const ship of w.ships){
          if(t>ship.die+5)continue;
          course(ship,t);axis.set(1,0,0).applyQuaternion(ship.rot);
          for(const p of [eye,u.pos]){
            d.subVectors(p,ship.pos);
            const x=clamp(d.dot(axis),-ship.length*.43,ship.length*.43);
            d.addScaledVector(axis,-x);
            const clearance=d.length()-ship.length*.203;
            near=Math.min(near,clearance);
            if(clearance<8)score-=45;
          }
        }
        score+=Math.max(0,1.3-Math.abs(near-22)/42);
      }
      if(score>best){lead=u;best=score;}
    }
  }
  return lead;
}

// The game's battles are short, and the player has to see who is winning. The
// view from behind the player's own line is home. Losses and heavy weapons
// get a cut of their own.
function gameTimeline(w,rand){
  const begin=w.firstShot+.6,endStart=Math.max(begin+1,w.finale-2.6);
  // A boss makes an entrance before the view of the whole field, and so does the
  // freighter that a battle is about.
  const lead=w.boss?{shot:'boss',side:1}:w.cargo?{shot:'cargo',side:w.cargo.f.side,ship:w.cargo}:null;
  const segments=lead?[{start:0,end:2.2,to:begin,shot:'jump',side:0},{start:2.2,end:5.9,...lead},{start:5.9,end:begin,from:0,to:begin,shot:'jump',side:0}]:[{start:0,end:begin,to:begin,shot:'jump',side:0}],cuts=[];
  for(const well of w.wells)if(well.weapon)cuts.push({start:well.t-2.2,end:well.t+4.4,shot:'gravity',side:well.source.f.side});
  for(const u of w.kills)if(u.rank<3&&u.rank>0)cuts.push({start:u.die-1.7,end:u.die+2.2,shot:'loss',side:u.f.side,ship:u});
  // Your repair ship at work, close up, once or twice in a battle.
  for(const e of w.welds??[])if(!e.to.f.side&&e.to.die>e.t+4.4&&e.from.die>e.t+4.4)cuts.push({start:e.t-.5,end:e.t+3.3,shot:'weld',side:0,weld:e,first:!cuts.some(c=>c.weld)});
  // Your wings leave their carrier, once, as the ships close in.
  // It makes way for a large ship that falls, and is left out when that comes
  // before they can be seen.
  const wing=w.fleets[0].squadrons.find(s=>isFlattop(s.home)&&s.launch<w.firstShot);let open=begin;
  const over=wing?Math.min(wing.launch+3.2,endStart,wing.home.die,...w.kills.filter(u=>u.rank>=3).map(u=>u.die-2.75)):0;
  if(wing&&over>wing.launch+1.7){
    const start=lead?5.9:wing.launch-.35;open=over;
    if(lead)segments.pop();else segments[0].end=start;
    segments.push({start,end:open,shot:'launch',side:0,ship:wing.home});
  }
  const first=c=>c.shot==='gravity'?9:c.shot==='weld'?c.first?2.5:.5:c.ship?.rank??0;
  cuts.sort((a,b)=>first(b)-first(a));
  const busy=w.kills.filter(u=>u.rank>=3).map(u=>[u.die-2.75,u.die+3.5]),placed=[];
  for(const c of cuts){
    if(c.start<open||c.end>endStart)continue;
    if(placed.some(p=>c.start<p.end+3&&c.end>p.start-3)||c.shot!=='gravity'&&busy.some(([a,b])=>c.start<b&&c.end>a))continue;
    if(c.shot==='weld'&&placed.filter(p=>p.shot==='weld').length>1)continue;
    placed.push(c);
  }
  placed.sort((a,b)=>a.start-b.start);
  let cursor=open,n=0;
  const fillUp=to=>{
    while(to-cursor>.01){
      const left=to-cursor,long=rand.range(5.5,7.5),end=left<long*1.5?to:cursor+long;
      segments.push({start:cursor,end,shot:n%3===2?'pass':'line',side:0,turn:n++});cursor=end;
    }
  };
  for(const c of placed){fillUp(c.start);segments.push(c);cursor=c.end;}
  fillUp(w.leaves?w.finale-1:endStart);
  segments.push(w.leaves?{start:w.finale-1,end:w.end,shot:'leave',side:w.leaves.f.side,ship:w.leaves}:{start:endStart,end:w.end,shot:'end',side:1-w.winner});
  return {segments,departStart:Infinity};
}
// Build an event-driven cut list from what actually happens in this battle.
function buildTimeline(w,rand){
  if(w.game)return gameTimeline(w,rand);
  const endT=w.finale??157;
  const departStart=Math.max(endT+6.8,(w.departBase??168.1)-4.3);
  const endStart=Math.max(endT-rand.range(5.2,7.2),110);
  const firstSide=w.fleets[0].ships[0].arrive<=w.fleets[1].ships[0].arrive?0:1;
  const anchors=[];
  if(w.opening&&w.opening.start>=6.5&&w.opening.end<endStart-12){
    anchors.push({start:w.opening.start,end:w.opening.end,shot:'opening',side:w.opening.gun.f.side});
  }
  for(const h of w.highlights||[]){
    const s=Math.max(6,h.end-rand.range(4.8,6.2));
    const e=Math.min(endStart-2,h.end+rand.range(3.6,4.5));
    if(e-s>=5)anchors.push({start:s,end:e,shot:'system',side:h.target.f.side,raid:h});
  }
  const loser=w.fleets[1-w.winner];
  if(Number.isFinite(loser.blackout)&&loser.blackout+13<endStart){
    anchors.push({start:loser.blackout+4.5,end:loser.blackout+12.8,shot:'retreat',side:loser.side});
  }
  const well=w.wells.find(f=>f.weapon);
  if(well){
    anchors.push({start:Math.max(6,well.t-2.2),end:Math.min(endStart-1,well.t+7.25),
      shot:'gravity',side:well.source.f.side,priority:2});
  }
  for(const m of w.rams??[]){
    anchors.push({start:Math.max(6,m.to-5.4),end:Math.min(endStart-1,m.to+4.6),shot:'ram',side:m.b.f.side,priority:1.5,ram:m});
  }
  // The heaviest pieces of wreckage that run into a ship.
  const blows=w.crashes?w.impacts.filter(e=>e.debris&&e.t>w.firstShot+8&&e.t<endStart-5&&e.t<e.target.die-2.5&&e.t-e.gun.die>4&&e.target.rank>1)
    .map(e=>({e,worth:e.power*Math.sqrt(e.size)*e.target.rank**.5})).sort((a,b)=>b.worth-a.worth).slice(0,3):[];
  for(const {e} of blows)anchors.push({start:Math.max(6,e.t-3.7),end:Math.min(endStart-1,e.t+3.9),shot:'wreck',side:e.target.f.side,priority:1.2,blow:e});
  anchors.sort((a,b)=>(b.priority||1)-(a.priority||1)||a.start-b.start);
  const placed=[];
  for(const a of anchors){
    if(placed.some(p=>a.start<p.end+1.2&&a.end>p.start-1.2))continue;
    placed.push(a);
  }
  placed.sort((a,b)=>a.start-b.start);

  const segments=[];
  let cursor=0,prevFiller='dawn';
  const fillerPool=['escort','pass','duel','wide','dawn'];
  const pushFiller=(from,to)=>{
    let cur=from;
    while(cur<to-.5){
      const rem=to-cur;
      let dur=rem<=13.5?rem:rand.range(7.8,12.8);
      if(rem-dur<5.5&&rem>13.5)dur=rem*.5;
      const next=Math.min(to,cur+dur);
      let shot;
      if(cur===0)shot='dawn';
      else{
        const hasKill=w.kills.some(k=>k.rank>=2&&k.die>cur+1.8&&k.die<next-1);
        const candidates=fillerPool.filter(k=>k!==prevFiller&&(k!=='escort'||cur>14));
        if(hasKill&&prevFiller!=='duel'&&rand()<.65)shot='duel';
        else shot=rand.pick(candidates);
      }
      segments.push({start:cur,end:next,shot,side:cur===0?firstSide:(rand()<.5?0:1)});
      prevFiller=shot;
      cur=next;
    }
  };
  for(const a of placed){
    if(a.start>cursor+.5)pushFiller(cursor,a.start);
    else if(segments.length)segments.at(-1).end=a.start;
    segments.push(a);
    prevFiller=a.shot;
    cursor=a.end;
  }
  if(endStart>cursor+.5)pushFiller(cursor,endStart);
  else if(segments.length)segments.at(-1).end=endStart;
  segments.push({start:endStart,end:departStart,shot:'end',side:1-w.winner});
  segments.push({start:departStart,end:w.end,shot:'departure',side:w.winner});
  return {segments,departStart};
}

// Give the heavy weapons a shot of their own inside the ordinary passages.
// Runs after every draw from the camera stream: the shots around it keep the
// movement they have always had, including where one is split in two.
// How long the camera stays with a ship that falls. One that bends takes
// longer to come apart.
const watched=u=>u.failure==='core'?4.97:u.rank===3&&u.breakup?.bent?4.7:3.45;
const showTime={driver:[2.2,3.3],arc:[1.15,2.5],vortex:[1.5,2.3],swarm:[-9,2.2],prism:[1.5,2.2],shard:[-9,2.3]};
function showcase(w,segments,choices,view){
  const plain=new Set(['pass','duel','wide','dawn','line']),used=new Map();
  const deaths=w.kills.filter(k=>k.rank>=3).map(k=>[k.die-2.9,k.die+(k.failure==='core'?5.1:watched(k)+.15)]);
  const raids=(w.highlights??[]).map(h=>[h.t-.2,h.end+3.6]);
  const well=w.wells.find(f=>f.weapon);
  if(well)raids.push([well.t-2.4,well.t+7.4]);
  const taken=[...deaths,...raids],picked=[];
  const options=(w.heavy??[]).filter(e=>e.hit&&fired(e)&&e.target.rank>(w.game?0:1)).map(e=>{
    const [before,after]=showTime[e.kind];
    const start=e.kind==='swarm'?Math.max(e.t+.6,e.end-4.3):e.kind==='shard'?Math.max(e.t+.4,e.end-3):e.t-before;
    const hops=e.kind==='arc'?w.events.filter(o=>o.kind==='arc'&&o.gun===e.gun&&o.until===e.until&&fired(o)).length:0;
    const value=e.target.rank+(e.shield?.collapse?1.4:0)+(e.shield&&!e.shield.collapse?.5:0)+hops*.8+e.gun.rank*.3;
    return {e,start,end:e.end+after,value};
  });
  // No scraps shorter than a proper shot on either side, and never at the
  // cost of a death or a raid next to it. Half a second of smoke may go.
  function bounds(o,old){
    let first=Math.max(old.start,o.start-3),last=Math.min(old.end,o.end+3);
    for(const [a,b] of taken){if(b<=o.start)first=Math.max(first,b-.5);if(a>=o.end)last=Math.min(last,a);}
    const start=o.start-old.start<3?first:o.start,end=old.end-o.end<3?last:o.end;
    const scrap=x=>x>0&&x<(w.game?1.6:2.2);
    return scrap(start-old.start)||scrap(old.end-end)?null:{start,end};
  }
  while(picked.length<6&&options.length){
    let best=null,score=-Infinity;
    for(const o of options){
      const i=segments.findIndex(s=>s.start<=o.start&&s.end>=o.end);
      if(i<0||!plain.has(segments[i].shot)||o.start<(w.game?w.firstShot+.6:9)||!bounds(o,segments[i]))continue;
      if(taken.some(([a,b])=>o.start<b&&o.end>a)||picked.some(p=>o.start<p.end+7&&o.end>p.start-7))continue;
      const value=o.value-3*(used.get(o.e.kind)??0);
      if(value>score){score=value;best=o;}
    }
    if(!best)break;
    // Test the staging from either flank. Drop shots with no clear view.
    options.splice(options.indexOf(best),1);
    const clear=view({...best,...bounds(best,segments.find(s=>s.start<=best.start&&s.end>=best.end))});
    if(!clear)continue;
    best.flank=clear;
    used.set(best.e.kind,(used.get(best.e.kind)??0)+1);picked.push(best);
  }
  for(const o of picked){
    const i=segments.findIndex(s=>s.start<=o.start&&s.end>=o.end),old=segments[i],choice=choices[i];
    const from=old.from??old.start,to=old.to??old.end;
    const cut=bounds(o,old);if(!cut)continue;
    const {start,end}=cut;
    const parts=[],kept=[];
    if(start>old.start){parts.push({...old,from,to,end:start});kept.push(choice);}
    parts.push({start,end,shot:'heavy',side:o.e.gun.f.side});
    kept.push({...choice,raid:null,lead:null,heavy:o.e,flank:o.flank,end});
    if(end<old.end){parts.push({...old,from,to,start:end});kept.push(choice);}
    segments.splice(i,1,...parts);choices.splice(i,1,...kept);
  }
}
// Pure time-based camera tracks make a shared link reproducible.
export function director(w) {
  const rand=random(w.seed+'/camera');
  const {segments,departStart}=buildTimeline(w,rand);
  const choices=segments.map(s=>({
    u:rand(),side:s.side,bank:rand.range(-.085,.085),
    raid:s.raid||w.highlights?.find(e=>e.end>=s.start&&e.end<s.end)||null,
    lead:null,end:s.end
  }));
  const escortWindows=[];
  for(const [i,s] of segments.entries()){
    if(s.shot==='escort'){
      choices[i].lead=chooseEscort(w,choices[i].side,s.start,s.end);
      escortWindows.push([s.start,s.end]);
    }
  }
  w.escortWindows=escortWindows;
  const openStyles=['deck','port','bow','broadside','ventral','targetSide'];
  const openStyle=openStyles[hash(w.seed+'/opening-v2')%openStyles.length];
  const openShift=rand.range(-.07,.07),openZoom=rand.range(.90,1.14),openFlip=rand()<.5?1:-1;
  const dawnFlip=rand()<.5?1:-1;
  const up=vec(0,1,0),lerp=T.MathUtils.lerp;
  const look=vec(),p=vec(),ahead=vec(),other=vec(),temp=vec();
  const axis=vec(),flank=vec(),ring=vec(),stations=[0,1,2,3].map(vec);
  // One staging per weapon, all from the geometry of the actual shot.
  function weapon(e,t,narrow,s){
    const {gun,target}=e,wide=1+.55*narrow,L=target.length;
    if(e.kind==='driver'){
      if(t<e.end+.42){
        // Over the shooter's quarter: hoops along the hull, target ahead.
        const x=clamp((t-e.t)/2.2+1,0,1.2);
        onHull(gun,(-.74+.1*x)*wide,(.36-.05*x)*wide,s*(.56-.1*x)*wide,p);
        onHull(gun,.3,.02,0,look);
        look.lerp(target.pos,.1);
        return {mode:'heavy-gun',fov:55+13*narrow,roll:-.05*s*x};
      }
      // Then the wound, looking back up the glowing track.
      const x=clamp((t-e.end-.42)/2.9,0,1);
      axis.subVectors(gun.pos,target.pos).normalize();
      flank.crossVectors(axis,up).normalize();
      p.copy(target.pos).addScaledVector(axis,L*(.46-.12*x)*wide).addScaledVector(flank,s*L*(1.02+.1*x)*wide).addScaledVector(up,L*.3*wide);
      strikePoint(e,look).lerp(target.pos,.5).addScaledVector(axis,L*.12);
      return {mode:'heavy-hit',fov:49+13*narrow,roll:.05*s*(1-x)};
    }
    axis.subVectors(target.pos,gun.pos);
    const D=axis.length();axis.divideScalar(D);flank.crossVectors(axis,up).normalize();
    if(e.kind==='arc'){
      const x=clamp((t-e.t+1.15)/3.6,0,1);
      look.copy(gun.pos).lerp(target.pos,.77);
      p.copy(look).addScaledVector(flank,s*(D*.52+L*.46)*wide*(1-.12*x)).addScaledVector(axis,-D*.14).addScaledVector(up,(D*.2+L*.12)*wide);
      return {mode:'heavy-arc',fov:50+13*narrow,roll:.045*s*(x*2-1)};
    }
    if(e.kind==='prism'){
      // Beside the crystals while they line up, then along with the light.
      const x=clamp((t-e.t+1.5)/4.8,0,1),late=smoothstep(t,e.t-.15,e.end-.1);
      if(t<e.t)transform(gun,mountPoint(e,ring),ring);else ring.copy(e.hit.launch);
      strikePoint(e,temp);prismStations(e,ring,temp,Math.min(t,e.end),stations);
      const near=20+gun.length*.16,far=L*.62+22+D*.08;
      axis.subVectors(temp,stations[0]).normalize();flank.crossVectors(axis,up).normalize();
      p.copy(stations[0]).addScaledVector(axis,-near*1.15*wide).addScaledVector(flank,s*near*.8).addScaledVector(up,near*.42);
      ring.copy(temp).addScaledVector(axis,-far*wide).addScaledVector(flank,s*far*(.72+.12*x)).addScaledVector(up,far*(.4+.1*x));
      p.lerp(ring,late);
      look.copy(stations[0]).addScaledVector(axis,D*.1).lerp(ring.copy(temp).lerp(target.pos,.35),late);
      return {mode:'heavy-prism',fov:52+13*narrow,roll:.045*s*(1-2*x)};
    }
    if(e.kind==='shard'){
      // Under the hanging needles, looking down the length of the deck.
      const x=clamp((t-e.end+3)/5.3,0,1),a=.62+x*.5;
      p.set(Math.cos(a)*1.02,.42+.12*x,s*Math.sin(a)*1.05).multiplyScalar(L*wide).applyQuaternion(target.rot).add(target.pos);
      onHull(target,.02,.16-.12*smoothstep(t,e.end-1,e.end),0,look);
      return {mode:'heavy-shard',fov:52+13*narrow,roll:.05*s*(2*x-1)};
    }
    if(e.kind==='vortex'){
      // Roll out with the ring and let the target grow behind it.
      const q=clamp((t-e.t)/(e.end-e.t),0,1),late=smoothstep(t,e.end,e.end+2.2);
      if(t<e.t)transform(gun,mountPoint(e,ring),ring);
      else vortexPosition(e,e.hit.launch,strikePoint(e,temp),Math.min(t,e.end),ring);
      const near=lerp(gun.length*.42+16,L*.72+26,q);
      p.copy(ring).addScaledVector(flank,s*near*wide*(1+.22*late)).addScaledVector(axis,-near*(.5-.34*q)*wide).addScaledVector(up,near*(.3+.12*late)*wide);
      look.copy(ring).lerp(target.pos,.12+.2*q+.2*late);
      return {mode:'heavy-ring',fov:52+13*narrow,roll:-.05*s*(1-q)};
    }
    const x=clamp((t-e.end+4.3)/6.5,0,1),a=.75+x*.85;
    p.set(-Math.cos(a)*.98,.34+.1*x,s*Math.sin(a)*.98).multiplyScalar(L*wide).applyQuaternion(target.rot).add(target.pos);
    onHull(target,.08*x,.02,0,look);
    return {mode:'heavy-swarm',fov:49+13*narrow,roll:.05*s*(1-2*x)};
  }
  function clearView({e,start,end}){
    let best=0,least=1.5;
    const times=[.08,.3,.5,.7,.92].map(f=>start+(end-start)*f).concat(e.t-.2,e.end+.05,e.end+.6);
    for(const s of [e.side,-e.side]){
      let cost=0;
      for(const t of times){
        for(const u of w.ships)driftShip(u,t);
        for(const narrow of [0,.85]){
          weapon(e,t,narrow,s);
          const struck=t>=e.end;
          if(struck&&e.kind!=='arc'){
            // The contact must face the lens.
            ring.copy(e.hit.normal).applyQuaternion(e.target.rot);
            if(ring.dot(axis.subVectors(p,strikePoint(e,temp)).normalize())<-.12)cost+=.5;
          }
          for(const u of w.ships){
            if(t<u.arrive||t>u.depart)continue;
            // Sections of a large wreck drift apart slowly.
            if(t>u.die+1.5){
              if(u.rank>2&&t<u.die+60&&p.distanceTo(u.pos)<u.length*.62)cost+=2;
              continue;
            }
            if(p.distanceTo(u.pos)<u.length*.72&&crosses(u,p,ring.copy(p).addScaledVector(up,.01)))cost+=2;
            else if(u.rank>1&&u!==e.gun&&u!==e.target&&crosses(u,p,look))cost+=.35;
          }
        }
      }
      if(cost<least){least=cost;best=s;}
    }
    return best;
  }
  showcase(w,segments,choices,clearView);
  // The blow should land on the side that faces the lens. Around that side,
  // look for a place that no other hull stands in the way of.
  function clearRam(seg){
    const {a,b,to}=seg.ram,blow=w.impacts.find(e=>e.gun===a&&e.target===b&&e.kind==='ram'),lens={aspect:1.78,up};
    if(!blow?.hit)return;
    driftShip(b,to);
    const run=a.ram.delta.clone().normalize(),out=blow.hit.normal.clone().applyQuaternion(b.rot);
    const face=out.clone().addScaledVector(run,-out.dot(run));
    if(face.length()<.3)face.crossVectors(run,up);
    face.normalize();
    const aside=vec().crossVectors(run,face);
    let least=Infinity,best=null;
    for(const turn of [.35,-.35,.8,-.8,0,1.2,-1.2,1.6,-1.6,2.1,-2.1,2.6,-2.6,3.1]){
      const dir=face.clone().multiplyScalar(Math.cos(turn)).addScaledVector(aside,Math.sin(turn)).addScaledVector(out,.3).normalize();
      seg.ram.view={at:blow.hit.local,run,dir};
      let cost=Math.abs(turn)*.35+Math.max(0,-dir.y)*.3;
      for(const at of [-4.6,-3,-1.4,-.3,.6,2,4]){
        const t=to+at;
        for(const u of w.ships)driftShip(u,t);
        compose(lens,t);
        // The runaway before the blow, the wound after it.
        if(at>-3.5&&(hides(b,p,at<0?a.pos:axis.copy(other).addScaledVector(out,b.length*.02))))cost+=1.4;
        for(const u of w.ships){
          if(t<u.arrive||t>u.depart||t>u.die+(u.rank>2?20:2))continue;
          if(p.distanceTo(u.pos)<u.length*.6)cost+=crosses(u,p,ring.copy(p).addScaledVector(up,.01))||p.distanceTo(u.pos)<u.length*.3?3:.5;
          else if(t<u.die&&u!==a&&crosses(u,p,look))cost+=u===b?0:1.2;
        }
      }
      if(cost<least){least=cost;best=seg.ram.view;}
    }
    seg.ram.view=best;
  }
  // The section comes in from the side, with the plating it hits in view.
  function sectionAt({gun:u,section:g},t,out){
    return out.copy(movePart(g,t-u.die)).multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos);
  }
  function clearWreck(seg){
    const {blow}=seg,target=blow.target;
    if(!w.impacts.includes(blow)||!blow.hit)return;
    const t=blow.t;
    for(const u of [target,blow.gun])driftShip(u,t-3);
    const from=sectionAt(blow,t-3,vec()).sub(target.pos);
    for(const u of [target,blow.gun])driftShip(u,t);
    const run=blow.hit.end.clone().sub(target.pos).sub(from).normalize();
    const out=blow.hit.normal.clone().applyQuaternion(target.rot),face=out.clone().addScaledVector(run,-out.dot(run));
    if(face.length()<.3)face.crossVectors(run,Math.abs(run.y)>.9?vec(1,0,0):up);
    face.normalize();
    const aside=vec().crossVectors(run,face);
    let least=Infinity,best=null;
    for(let i=0;i<16;i++){
      const turn=(i%2?-1:1)*Math.ceil(i/2)*.39;
      const dir=face.clone().multiplyScalar(Math.cos(turn)).addScaledVector(aside,Math.sin(turn)).addScaledVector(out,.35).normalize();
      seg.view={run,dir};
      let cost=Math.abs(turn)*.25+Math.max(0,-dir.y)*.3;
      for(const at of [-3.4,-2,-.6,.4,1.8,3.6])for(const lens of views){
        if(lens===views[0])for(const u of w.ships)driftShip(u,t+at);
        compose(lens,t+at);
        for(const u of w.ships){
          if(t+at<u.arrive||t+at>u.depart||t+at>u.die+16)continue;
          const d=p.distanceTo(u.pos);
          if(d<u.length*.3)cost+=2;
          if(u!==blow.gun&&t+at<u.die&&d<u.length*.9+span&&crosses(u,p,look))cost+=u===target?.8:1.4;
        }
        // Other wreckage drifts through the view as well.
        for(const u of w.kills)if(t+at>u.die&&u.breakup&&!u.breakup.core)for(const g of u.breakup.parts){
          if(g===blow.section)continue;
          const r=g.radius*u.length;if(r<3)continue;
          sectionAt({gun:u,section:g},t+at,axis);
          const near=p.distanceTo(axis);
          if(near<r+6)cost+=1.2;
          else if(near<r+span){
            const along=clamp(axis.sub(p).dot(other.subVectors(look,p))/other.lengthSq(),0,1);
            if(axis.addScaledVector(other,-along).length()<r*.8&&along<.85)cost+=.7;
          }
        }
        if(Math.abs(at)<1&&hides(target,p,axis.copy(blow.hit.end).addScaledVector(out,target.length*.02+1)))cost+=1.6;
      }
      if(cost<least){least=cost;best=seg.view;}
    }
    seg.view=best;
  }
  // The last two shots pass slow wreckage and ships that jump away. Pick the
  // side, height and distance that keep both out of the lens.
  // A phone camera stands farther away and meets other things, so wide and
  // upright screens each have their own view.
  const swayOf=(seg,narrow)=>seg.sway?.[narrow>.45?1:0];
  const turned=new T.Quaternion();
  // Go round a ship that falls until no large hull stands in front of it.
  function clearFall(f){
    const ship=f.ship,core=!!ship.breakup?.core,base=f.turn;
    const make=()=>core?[[1,1],[-1,1],[1,1.9],[-1,1.9],[1,-1],[-1,-1]].map(([side,lift],i)=>({side,lift,turn:0,cost:i*.3})):
      [0,.75,-.6,1.5,-1.35,2.3,-2.2,3.1].map((turn,i)=>({side:1,lift:1,turn,cost:turn===base?0:.4+i*.1}));
    const sets=views.map(make);
    for(let t=f.from+.01;t<f.to;t+=.3){
      for(const u of w.ships)driftShip(u,t);
      const near=w.ships.filter(u=>u!==ship&&u.rank>=2&&t<u.die+2&&t<u.depart);
      const rocks=[];
      for(const u of w.kills)if(t>u.die&&u.breakup)for(const g of u.breakup.parts){
        const r=g.radius*u.length;
        if(r>1.5&&!g.dead)rocks.push([sectionAt({gun:u,section:g},t,vec()),r]);
      }
      for(const [k,lens] of views.entries())for(const o of sets[k]){
        f.view=[o,o];
        if(compose(lens,t).mode!=='fall')continue;
        // A torn section may drift past but not into the lens.
        for(const [at,r] of rocks)if(at.distanceToSquared(p)<(r+3)**2)o.cost+=40;
        for(const u of near){
          const l=u.length;
          turned.copy(u.rot).invert();
          for(const s of [0,.15,.3,.45,.6,.75]){
            ring.lerpVectors(p,look,s).sub(u.pos).applyQuaternion(turned);
            // Close to the lens a hull covers more than its own width.
            const room=(1-s)*ship.length*.12;
            if(Math.abs(ring.x)<l*.54+room&&Math.abs(ring.z)<l*.22+room&&Math.abs(ring.y)<l*.13+room){o.cost+=s?1:4;break;}
          }
        }
      }
    }
    f.view=sets.map(set=>set.reduce((a,b)=>b.cost<a.cost?b:a));
  }
  function clearEnding(seg){
    const last=seg.shot==='departure',winner=w.fleets[w.winner].ships[0],fallen=w.last??w.fleets[1-w.winner].ships[0];
    // First one height for the whole shot: from the side unless something hits
    // the lens there. Then the way to the winner.
    const heights=last?[0,0]:clearest(()=>[0,.4,-.4,.75].map(raise=>({sway:[1,1,1,raise],cost:Math.abs(raise)*30})),
      seg,Math.max(seg.start,fallen.die-2.5),fallen).map(sway=>sway[3]);
    seg.sway=clearest(k=>[1,1.3].flatMap(reach=>[1,2.1,-1].flatMap(lift=>[1,-1].map(side=>
      ({sway:[side,lift,reach,heights[k]],cost:(side<0)*.2+(lift!==1)*.3+(reach!==1)*.3})))),
      seg,last?seg.start:Math.max(seg.start,fallen.die+6.3),last?winner:null);
  }
  // The subject may fill the picture but never the lens.
  function clearest(make,seg,from,subject){
    const options=views.map((_,k)=>make(k));
    // A hull in the lens is worse than any number of things that pass in front.
    const hit=40;
    // Place everything once per moment, then try each view on it.
    function rate(t,judge){
      for(const [k,lens] of views.entries())for(const o of options[k]){
        seg.sway=[o.sway,o.sway];compose(lens,t);
        o.cost+=judge();
      }
    }
    const winner=w.fleets[w.winner].ships[0];
    for(let t=from;t<seg.end;t+=.23){
      for(const u of w.ships)driftShip(u,t);
      const rocks=[];
      for(const u of w.kills)if(t>u.die&&u.breakup)for(const g of u.breakup.parts){
        const r=g.radius*u.length;
        if(r<1.5)continue;
        const at=sectionAt({gun:u,section:g},t,vec());
        if(!g.dead)rocks.push({at,r,own:u===subject});
      }
      const near=w.ships.filter(u=>t<u.die&&t<u.depart&&u!==subject);
      rate(t,()=>{
        let cost=0;
        const deep=other.subVectors(look,p).length();
        const covers=(at,r)=>{
          const along=axis.subVectors(at,p).dot(other)/deep;
          return along>0&&along<deep*.85&&axis.lengthSq()-along*along<(r+along*.12)**2?Math.min(1,r/along*1.4):0;
        };
        for(const {at,r,own} of rocks){
          // The lens moves up to 8 units between two moments.
          if(at.distanceToSquared(p)<(own?r:r+6)**2)cost+=hit;
          else if(!own)cost+=covers(at,r);
        }
        for(const u of near){
          if(p.distanceTo(u.pos)<u.length*.55+4)cost+=hit;
          else if(u.rank&&u!==winner)cost+=covers(u.pos,u.length*.25);
        }
        return cost;
      });
    }
    for(const u of w.ships)if(u!==subject&&u.die>u.depart&&u.depart>from-.72&&u.depart<seg.end)for(const at of [.1,.4,.7]){
      for(const ship of w.ships)driftShip(ship,u.depart+at);
      ring.set(1,0,0).applyQuaternion(u.rot);
      rate(Math.min(seg.end-.01,u.depart+at),()=>{
        other.subVectors(p,u.pos);
        return other.addScaledVector(ring,-Math.max(0,other.dot(ring))).length()<u.length*.3+12?hit:0;
      });
    }
    return options.map(set=>set.reduce((a,b)=>b.cost<a.cost?b:a).sway);
  }
  // Wide and upright screens.
  const views=[1.78,.46].map(aspect=>({aspect,up}));
  let span=0;
  const cuts=segments.map(s=>s.start);
  const shots=segments.map(s=>s.shot);
  // Which falling ship the camera is with. Every such shot is
  // planned: two that fall together share one, and no scrap of a shot is left
  // before or after.
  const falls=w.kills.filter(m=>m.rank>=3).map(ship=>({ship,from:ship.die-2.75,to:ship.die+watched(ship),turn:0}));
  falls.sort((a,b)=>a.ship.die-b.ship.die);
  for(let i=1;i<falls.length;i++){
    const last=falls[i-1],next=falls[i],die=next.ship.die;
    if(last.ship.breakup?.bent)last.to=Math.min(last.to,Math.max(last.ship.die+3.45,die-.8));
    if(next.ship.rank<4&&last.to>die+.6)falls.splice(i--,1);
    else next.from=Math.max(next.from,last.to);
  }
  // The view of an attack reaches to the cuts around it if they are close.
  function beforeRaid(raid){return cuts.find(c=>c<raid.t&&c>raid.t-1)??raid.t;}
  function afterRaid(raid){
    const end=raid.end+3.5;
    return cuts.find(c=>c>end&&c<end+1)??end;
  }
  // An attack has a view of its own inside a shot, and some shots go first.
  const first=new Set(['ram','wreck','heavy','gravity','opening']);
  const edges=[...cuts,...choices.flatMap(c=>c.raid?[beforeRaid(c.raid),afterRaid(c.raid)]:[])].sort((a,b)=>a-b);
  falls.forEach((f,i)=>{
    if(f.ship.rank===4)return;
    const next=falls[i+1]?.from??Infinity;
    for(const c of edges)if(c>f.to&&c<f.to+1.2)f.to=c;
    if(next<f.to+1.2)f.to=next;
    // Nor a scrap left over when a shot that goes first ends just before this one.
    const late=cuts.findLastIndex(c=>c<f.to);
    if(late>0&&first.has(shots[late-1])&&cuts[late]>f.ship.die&&f.to-cuts[late]<1)f.to=cuts[late];
    const before=edges.findLast(c=>c<f.from),over=cuts.findIndex(c=>c>f.from&&c<f.from+1);
    if(over>=0&&first.has(shots[over]))f.from=cuts[over];
    else if(f.from-before<1&&!(falls[i-1]?.to>before))f.from=before;
    // If this one had to wait for a cut, the one before stays until then.
    const prev=falls[i-1];
    if(prev&&f.from>prev.to&&f.from<prev.to+1.2)prev.to=f.from;
    // The same planet behind every death is dull.
    f.turn=[0,.75,-.6][i%3];
  });
  // A collision that comes up may not cut a death short. It waits until just
  // before its own blow.
  for(const f of falls)if(f.ship.rank<4){
    const {die}=f.ship,k=cuts.findIndex((c,i)=>(shots[i]==='wreck'||shots[i]==='ram')&&c>f.from&&c>die-.3&&c<die+2.4);
    if(k<0)continue;
    const seg=segments[k],until=Math.min(die+watched(f.ship),seg.ram?seg.ram.to-2:seg.blow.t-1.2);
    if(until>cuts[k]+.2){f.to=until;f.hold=true;}
  }
  const fall=t=>falls.find(f=>t>=f.from&&t<f.to);
  for(const f of falls)if(f.ship.rank<4)clearFall(f);
  for(const seg of segments){
    if(seg.shot==='ram')clearRam(seg);
    if(seg.shot==='wreck')clearWreck(seg);
  }
  if(!w.leaves)for(const seg of segments.slice(w.game?-1:-2))clearEnding(seg);
  function compose(camera,t){
    const i=Math.max(0,cuts.findLastIndex(start=>t>=start));
    const seg=segments[i],shot=fall(t)?.hold?'fall':shots[i];
    const from=seg.from??seg.start,u=clamp((t-from)/Math.max(.001,(seg.to??seg.end)-from),0,1);
    const opts=choices[i],viewSide=opts.side;
    const fleet=w.fleets[viewSide], enemy=w.fleets[1-viewSide];
    const flagship=fleet.ships[0],foe=enemy.ships[0];
    const narrow=clamp((1.32-camera.aspect)*1.02,0,1);
    let roll=opts.bank,fov=48;
    const falling=fall(t),kill=falling?.ship;
    const anomaly=w.wells.find(field=>field.weapon&&t>field.t-2.2&&t<field.t+7.25);
    let mode=shot;
    if(t>=departStart){
      const ship=w.fleets[w.winner].ships[0],x=(t-departStart)/Math.max(1,w.end-departStart);
      const [side,lift,reach]=swayOf(seg,narrow)??[1,1,1];
      onHull(ship,-.68+x*.43,(.21+x*.11)*lift,(.87+narrow*.74)*side*reach,p);
      onHull(ship,.04+x*.21,.014,0,look);
      fov=49+narrow*16;roll=.05-.12*x;mode='departure';
    }else if((shot==='jump'||shot==='line')&&!kill&&!anomaly){
      // Your ships below, theirs above, as on the fleet screen.
      const s=fleet.sign,x=shot==='jump'?smoothstep(t,.4,seg.to??seg.end):u,turn=seg.turn??0;
      const side=turn%2?-1:1;
      // Your freighter stands outside the back row, where a narrow screen would end:
      // from further back and a little to its side it is seen beside the others.
      // Their transports stand at both ends of theirs, and only need the distance.
      const room=w.cargo?narrow:0,own=w.cargo&&!w.cargo.f.side,aside=()=>{
        p.x-=(own?230:160)*room*s;p.y+=(own?140:100)*room;if(own){p.z+=56*room*s;look.z+=56*room*s;}
      };
      if(shot==='jump'){
        // From low behind the flagship up to the view of the whole field.
        p.set((-960+170*x+175*narrow*x)*s,95+155*x+(190+180*x)*narrow,(150-100*x)*(1-.9*narrow));
        look.set((-60-130*x)*s,-30,0);aside();
        fov=46+16*narrow;roll=.03*(1-x);
      }else{
        const lead=w.fleets[0].ships.filter(m=>m.rank<4&&m.die>seg.end+.5).sort((a,b)=>b.origin.x-a.origin.x);
        const near=turn%4===2&&lead[0];
        if(near){
          // Over the shoulder of a ship in the front line.
          onHull(near,-1.5-.62*narrow+.2*x,.62+.22*narrow,(.62-.3*x)*side,p);
          look.copy(near.pos).lerp(foe.pos,.4);look.y-=8;
          fov=50+11*narrow;roll=.04*side*(x-.5);
        }else{
          p.set((-790+175*narrow+50*x)*s,250+370*narrow-20*x,(50+50*x)*(1-.9*narrow)*side);
          look.set((-190+30*x)*s,-30,-6*side*x);aside();
          fov=46+16*narrow;roll=.028*side*(.5-x);
        }
      }
      mode='line';
    }else if(shot==='boss'&&!kill&&!anomaly){
      // From below its bow, with the whole of it above the ships in front.
      onHull(flagship,1.05-.2*u+.5*narrow,-.3+.12*u,.62+.55*narrow-.1*u,p);
      onHull(flagship,.02,.01,0,look);
      fov=47+15*narrow;roll=-.05+.05*u;mode='boss';
    }else if(shot==='cargo'&&!kill&&!anomaly){
      // From ahead and over its outer side, where no other ship stands, so that the
      // whole load is seen.
      const k=(1+.62*narrow)*(1+.22*u*narrow);
      onHull(seg.ship,(.86-.34*u)*k,(.56-.04*u)*k,(.82+.16*u)*k,p);
      onHull(seg.ship,.03,.02-.12*narrow,0,look);
      fov=46+14*narrow;roll=.04*(.5-u);mode='cargo';
    }else if(shot==='launch'&&!kill&&!anomaly){
      // Over the stern, so that the slip points at the enemy as on the board.
      onHull(seg.ship,-.98-.44*narrow+.14*u,.74+.32*narrow-.05*u,-.2-.06*u,p);
      onHull(seg.ship,.34+.16*u,-.02,0,look);
      fov=46+13*narrow;roll=.03*(1-u);mode='launch';
    }else if(shot==='weld'&&!kill&&!anomaly){
      // Over the medic's shoulder, so that the beams lead to the ship they mend.
      const {from,to,t:lit}=seg.weld,x=clamp((t-lit+.5)/3.8,0,1),away=other.copy(from.pos).sub(to.pos),gap=away.length();
      away.y=0;away.normalize();
      // From the side where no other hull is in the way.
      const free=s=>{temp.set(away.x+away.z*.34*s,.4,away.z-away.x*.34*s).normalize();
        return Math.min(...w.ships.map(m=>{if(m===from||m===to||m.die<t-3)return 1e3;const y=sight.subVectors(m.pos,to.pos),d=Math.max(0,y.dot(temp));return y.addScaledVector(temp,-d).length()-m.length*.4;}));};
      seg.across??=free(1)>=free(-1)?1:-1;
      fov=50+8*narrow;roll=.03;mode='weld';
      look.copy(to.pos).lerp(from.pos,.5);
      temp.set(away.x+away.z*(.42-.2*narrow)*(1-.45*x)*seg.across,.42+.22*narrow,away.z-away.x*(.42-.2*narrow)*(1-.45*x)*seg.across).normalize();
      // Just far enough for both of them, clear of the bars and the buttons.
      const tall=Math.tan(fov*Math.PI/360),flat=sight.set(-temp.z,0,temp.x).normalize(),aspect=camera.aspect;
      const need=(ship,room)=>{
        const y=p.subVectors(ship.pos,look),depth=y.dot(temp),side=Math.abs(y.dot(flat)),lift=Math.sqrt(Math.max(0,y.lengthSq()-depth*depth-side*side));
        return depth+Math.max((side+ship.length*room)/(tall*aspect*.94),(lift+ship.length*room*.6)/(tall*.6));
      };
      const reach=Math.max(need(from,.4),need(to,.36));
      p.copy(look).addScaledVector(temp,reach);
    }else if(shot==='loss'&&!kill&&!anomaly){
      const ship=seg.ship,a=t-ship.die,L=ship.length*(1+.5*narrow),turn=.5+.11*(a+2);
      p.set(-Math.cos(turn)*ship.f.sign*1.75,.62,Math.sin(turn)*1.75).multiplyScalar(L).add(ship.pos);
      look.copy(ship.pos);
      fov=44+clamp(a,0,3)*4;roll=.04;mode='loss';
    }else if(shot==='opening'&&w.opening){
      const {gun:ship,target,start,mid,end}=w.opening;
      if(t<mid){
        const x=clamp((t-start)/Math.max(.1,mid-start),0,1);
        if(openStyle==='port'){
          onHull(ship,-.18+openShift+.13*x,(.185+narrow*.082)*openZoom,(-.23-.08*narrow+.04*x)*openZoom,p);
          onHull(ship,.06+.14*x,.075,-.08,look);
          look.lerp(target.pos,.045*smoothstep(x,.18,.76));
          fov=56+narrow*16;roll=.04-.08*x;
        }else if(openStyle==='bow'){
          onHull(ship,.62+openShift-.22*x,(.22+narrow*.09)*openZoom,openFlip*(.38+.14*narrow-.06*x)*openZoom,p);
          onHull(ship,-.06+.10*x,.03,0,look);
          look.lerp(target.pos,.08*smoothstep(x,.3,.9));
          fov=52+narrow*15;roll=(-.05+.07*x)*openFlip;
        }else if(openStyle==='broadside'){
          onHull(ship,-.48+openShift+.36*x,(.52+narrow*.18)*openZoom,openFlip*(.98+.28*narrow-.14*x)*openZoom,p);
          onHull(ship,.08+.12*x,.02,0,look);
          look.lerp(target.pos,.24*smoothstep(x,.1,.85));
          fov=50+narrow*14;roll=(.03-.06*x)*openFlip;
        }else if(openStyle==='ventral'){
          onHull(ship,-.34+openShift+.26*x,(-.28-narrow*.10)*openZoom,openFlip*(.46+.16*narrow-.08*x)*openZoom,p);
          onHull(ship,.12+.14*x,.04,0,look);
          look.lerp(target.pos,.16*smoothstep(x,.15,.85));
          fov=54+narrow*14;roll=(-.04+.07*x)*openFlip;
        }else if(openStyle==='targetSide'){
          onHull(target,.52+openShift-.34*x,(.32+narrow*.14)*openZoom,openFlip*(.82+.22*narrow-.12*x)*openZoom,p);
          onHull(target,.02,.04,0,look);
          look.lerp(ship.pos,.32+.18*x);
          fov=51+narrow*14;roll=(.04-.07*x)*openFlip;
        }else{
          onHull(ship,-.155+openShift+.113*x,(.177+narrow*.082)*openZoom,(.22+.08*narrow-.043*x)*openZoom,p);
          onHull(ship,.072+.138*x,.084,.085,look);
          look.lerp(target.pos,.037*smoothstep(x,.19,.76));
          fov=58+narrow*16;roll=-.04+.08*x;
        }
        mode='guns';
      }else{
        const x=clamp((t-mid)/Math.max(.1,end-mid),0,1);
        const sgn=openStyle==='port'||openStyle==='targetSide'?-1:1;
        onHull(target,.46-x*.52,.24+x*.1,sgn*(.77+narrow*.2),p);
        onHull(target,-.062,.01,sgn*.165,look);
        look.lerp(ship.pos,.119*(1-x));fov=62+narrow*11;roll=.054*sgn;
        mode='incoming';
      }
    }else if(anomaly){
      const d=t-anomaly.t,ship=anomaly.source;
      const reveal=smoothstep(d,1.8,6.9);
      if(anomaly.miss||!ship.breach){
        // Open-space near-miss: view perpendicularly so the spared hull and
        // lensing singularity read clearly side-by-side rather than stacked.
        look.copy(anomaly.p).lerp(ship.pos,.36-.08*reveal);
        temp.subVectors(anomaly.p,ship.pos).normalize();
        ahead.set(1,0,0).applyQuaternion(ship.rot);
        other.crossVectors(temp,camera.up);
        if(other.lengthSq()<.04)other.copy(ahead);
        else other.normalize();
        const dist=Math.max(165,ship.length*1.12)*(1+.38*narrow);
        p.copy(look)
          .addScaledVector(other,dist*(.95-.12*reveal))
          .addScaledVector(temp,dist*(.34-.06*d))
          .addScaledVector(camera.up,dist*(.26+.14*reveal));
        fov=48+narrow*13;roll=.05-d*.012;mode='gravity';
      }else{
        const c=ship.breach.center;
        const sideSign=c.z<-.02?-1:1;
        const drift=ship.breach.bow?narrow*.14*smoothstep(d,3.,6.5):0;
        onHull(ship,c.x-.074*reveal+drift,c.y+.014,c.z*.55+sideSign*.03,look);
        if(anomaly.outcome==='graze'){
          // High dorsal three-quarter view over the grazed flank so the intact
          // centerline spine and opposite deck remain clearly visible next to the bite.
          p.set(.48-.09*d,.84+.20*reveal,sideSign*(.68-.10*reveal))
            .multiplyScalar(1+.36*narrow)
            .multiplyScalar(ship.length).applyQuaternion(ship.rot).add(look);
          fov=48+narrow*13;roll=(.05-d*.012)*sideSign;
        }else if(anomaly.outcome==='cluster'){
          p.set(.44-.08*d,.52+.20*reveal,sideSign*(1.22-.16*reveal))
            .multiplyScalar(1+.36*narrow)
            .multiplyScalar(ship.length).applyQuaternion(ship.rot).add(look);
          fov=52+narrow*13;roll=(.07-d*.016)*sideSign;
        }else if(anomaly.outcome==='chain'){
          // Clear mid-aft broadside angle so the engine block never occludes the black disk.
          p.set(-.18+.08*d,.44+.20*reveal,sideSign*(1.08-.14*reveal))
            .multiplyScalar(1+.36*narrow)
            .multiplyScalar(ship.length).applyQuaternion(ship.rot).add(look);
          fov=47+narrow*13;roll=(-.05+d*.012)*sideSign;
        }else{
          p.set(.48-.099*d,.29+.23*reveal,sideSign*(1.01-.18*reveal))
            .multiplyScalar(1+.36*narrow)
            .multiplyScalar(ship.length).applyQuaternion(ship.rot).add(look);
          fov=46+narrow*13;roll=(.08-d*.018)*sideSign;
        }
        mode='gravity';
      }
    }else if(shot==='ram'&&seg.ram.view){
      // Ride beside the runaway, then hold on the hull it strikes.
      const {a:ship,b:target,to}=seg.ram,{at,run,dir}=seg.ram.view,q=smoothstep(t,seg.start,to),after=Math.max(0,t-to);
      transform(target,at,other);
      const gap=t<to?ship.pos.distanceTo(other):ship.length*.5;
      const span=(gap*.72+ship.length*.62+target.length*.07+8)*(1+.55*narrow);
      look.copy(ship.pos).lerp(other,.42+.5*smoothstep(t,to-2,to+.6));
      p.copy(look).addScaledVector(dir,span*(1+.035*after)).addScaledVector(run,-span*(.5-.3*q));
      fov=50+10*narrow;roll=.05-.1*q;mode='ram';
    }else if(shot==='wreck'&&seg.view){
      const e=seg.blow,{run,dir}=seg.view,x=(t-seg.start)/(seg.end-seg.start),near=smoothstep(t,e.t-2.2,e.t+.5);
      transform(e.target,e.hit.local,other);
      sectionAt(e,t,look);
      const gap=Math.min(look.distanceTo(other),e.target.length*.6+e.size*3);
      look.lerp(other,.45+.4*near);
      span=(gap*.8+e.size*2.6+e.target.length*.16+6)*(1+.5*narrow);
      p.copy(look).addScaledVector(dir,span*(1.05-.12*x)).addScaledVector(run,span*(.34-.4*x));
      fov=48+11*narrow;roll=.05-.1*x;mode='wreck';
    }else if(shot==='heavy'){
      ({mode,fov,roll}=weapon(opts.heavy,t,narrow,opts.flank));
    }else if(kill || shot==='end'){
      const ship=kill||w.last||w.fleets[1-w.winner].ships[0];
      const a=t-ship.die;
      const len=ship.length*(1+.72*narrow);
      const angle=falling?.view?.[narrow>.5?1:0];
      const yaw=(.28+a*.085+(angle?.turn??0))*(ship.f.sign);
      // A flagship that tears slowly stays together. Move in instead of back.
      const slow=!!ship.breakup?.bent,near=slow?1-.2*(1-narrow)*smoothstep(a,.7,3.6):1;
      p.set(Math.sin(yaw)*len*1.24,len*(.24+.09*Math.sin(a*.5)),Math.cos(yaw)*len*1.43).multiplyScalar(near).add(ship.pos);
      if(slow&&seg.sway)p.y+=len*swayOf(seg,narrow)[3];
      look.copy(ship.pos);
      fov=43+clamp(a,0,8)*(slow?1.5:2.7);
      roll=.057;mode='fall';
      if(ship.breakup?.core){
        // The reactor is embedded in the aft keel. View it broadside,
        // keeping the event horizon between the torn bow and engine bank.
        onHull(ship,-.39+a*.068,(.36+.085*Math.cos(a*.81))*(angle?.lift??1),ship.f.sign*1.7*(angle?.side??1),p);
        p.sub(ship.pos).multiplyScalar(1+narrow*.87).add(ship.pos);
        onHull(ship,-.066-.1*smoothstep(a,-.42,2),0,0,look);
        fov=44+smoothstep(a,.12,3.8)*7;
      }else if(a>(slow?6.2:3.45)){
        const winner=w.fleets[w.winner].ships[0];
        const pan=smoothstep(a,slow?6.2:3.45,12);
        look.lerp(winner.pos,pan*.88);
        const [side,lift,reach]=swayOf(seg,narrow)??[1,1,1];
        p.addScaledVector(temp.set(-.39*side*reach,.24*lift,.46*reach),len*pan);
      }
    }else if(opts.raid&&(shot==='system'||(t>=beforeRaid(opts.raid)&&t<afterRaid(opts.raid)))){
      const {target:ship,system}=opts.raid;
      const zone=ship.systems[system];
      const aft=system==='drive',guns=system==='guns',bridge=system==='command';
      const growth=1+.64*narrow;
      // Move from the incoming track to the exposed module. For propulsion
      // keep the camera trailing the rolling engine bank.
      p.set(aft?-.94+.31*u:guns?.52-.87*u:bridge?-.51+.57*u:.8-.51*u,
        aft?.31+.24*u:guns?.34:bridge?.72:.50,
        aft?.45+.37*u:guns?.64:bridge?-.59:.88);
      p.multiplyScalar(growth*ship.length).applyQuaternion(ship.rot).add(ship.pos);
      onHull(ship,zone.x*.83,bridge?.08:.048,zone.z*.72,look);
      fov=(guns?51:48)+narrow*14;roll=(u-.5)*.11;mode='system';
    }else if(shot==='leave'){
      // It gets away. The camera stays where it was, and then looks at who is left.
      const {ship}=seg,a=t-ship.depart,s=ship.f.sign,len=Math.max(46,ship.length)*(1+.75*narrow),home=w.fleets[0].ships[0],pan=smoothstep(a,1.5,5.5);
      p.set(-.95*s*len,len*.62,1.25*s*len).add(ship.pos);
      look.copy(ship.pos);look.x+=s*len*.25;look.lerp(home.pos,pan*.9);
      p.addScaledVector(temp.set(.1,.55,.3),len*pan);
      fov=46+6*narrow;roll=.03;mode='leave';
    }else if(shot==='retreat'){
      // The flagship has lost the network. Hold the line of battle in
      // frame as the carrier withdraws and its escorts scatter.
      const ship=w.fleets[1-w.winner].ships[0];
      p.copy(ship.pos).addScaledVector(temp.set(-.84+u*.88,.55,.98).applyQuaternion(ship.rot),
        ship.length*(1+.58*narrow));
      look.copy(ship.pos).lerp(w.fleets[w.winner].ships[0].pos,.19-.12*narrow);
      fov=56+8*narrow;mode='retreat';
    }else if(shot==='dawn'){
      const s=fleet.sign;
      const reveal=smoothstep(t,3.6,10.6);
      p.set((-99+u*111-38*narrow)*s,40+29*u+30*narrow,(211-55*u+91*narrow)*s*dawnFlip).add(flagship.pos);
      look.copy(flagship.pos).lerp(foe.pos,(.153+.206*reveal)*(1-.46*narrow));
      look.y+=12;
      fov=46+narrow*16-u*3;roll=(-.032+.053*u)*dawnFlip;
    }else if(shot==='escort'){
      const lead=opts.lead||flagship;
      if(lead.rank) {other.copy(lead.pos);ahead.copy(lead.vel).normalize();}
      else followPath(lead,t,other,ahead);
      const side=temp.crossVectors(ahead,camera.up).normalize();
      look.copy(other).lerp(lead.pos,.24).addScaledVector(ahead,10);look.y+=2.2;
      p.copy(other).addScaledVector(ahead,-(14+7*narrow+u*3)).addScaledVector(side,3-5*u);p.y+=5.4;
      fov=59+9*narrow;roll=.08*Math.sin(u*3.1);
    }else if(shot==='pass'){
      const ship=fleet.ships.filter(m=>m.rank>=3&&m.die>seg.end)[0]||flagship;
      onHull(ship,-.75+u*.88,.183+.09*Math.sin(3*u),.32+.25*narrow,p);
      onHull(ship,-.19+.78*u,.037,.008,look);
      look.lerp(foe.pos,.088);
      fov=58+7*narrow;roll=-.09+.13*u;
    }else if(shot==='duel'){
      const featured=w.kills.find(s=>s.die>seg.start+1.5 && s.die<seg.end+2 && s.rank>=2) || flagship;
      other.copy(w.fleets[1-featured.f.side].ships[0].pos);
      p.copy(featured.pos).addScaledVector(ahead.subVectors(featured.pos,other).normalize(),featured.length*.86);
      p.y+=37+u*16+narrow*40;p.z+=95-64*u;
      look.copy(featured.pos).lerp(other,.37);
      fov=53+12*narrow;
    }else {
      const a=opts.u*2.7+u*.61;
      p.set(389*Math.cos(a),172-90*u,389*Math.sin(a)).multiplyScalar(1+narrow*.47);
      look.copy(flagship.pos).lerp(foe.pos,.5);
      fov=56;roll+=.053*u;
    }
    return {mode,roll,fov};
  }
  // Sample the dolly before the shot begins. Use a single vertical offset
  // for the whole shot to avoid a last-moment swerve when passing a hull.
  const corrections=new Map(),local=vec(),sight=vec(),inv=new T.Quaternion();
  function plan(camera,t,mode){
    if(mode==='ram'||mode==='wreck'||mode==='weld')return 0; // these have already found a free place
    const i=Math.max(0,cuts.findLastIndex(start=>t>=start));
    const seg=segments[i];
    // The last two shots are already placed clear of hulls.
    if(seg.sway)return 0;
    const m=mode==='fall'?fall(t)?.ship:null,held=m&&falls.find(f=>f.ship===m);
    const well=mode==='gravity'?w.wells.find(field=>field.weapon):null;
    const final=mode==='fall'&&seg.shot==='end';
    const key=well?'gravity':final?'end':m?'fall'+m.id:mode+i;
    const aspect=clamp((1.32-camera.aspect)*1.02,0,1);
    const old=corrections.get(key);
    if(old&&old.aspect===aspect)return old.dy;
    const a=well?well.t-2.199:final?seg.start:m?held.from+.001:seg.start;
    const b=well?well.t+7.25:final?seg.end:m?held.to:seg.end;
    const barriers=[];
    for(let s=a;s<b;s+=.16){
      for(const u of w.ships)driftShip(u,s);
      if(choices[i].lead)fly(choices[i].lead,s);
      if(compose(camera,s).mode!==mode)continue;
      for(const ship of w.ships){
        if(s>ship.die+8)continue;
        const l=ship.length;
        inv.copy(ship.rot).invert();
        // Keep a foreground carrier from masking the reactor or the
        // torpedo. A fixed adjustment for the shot avoids camera bobbing.
        if((m||well||choices[i].heavy||mode==='system')&&ship!==m&&ship!==choices[i].heavy?.gun&&ship!==choices[i].heavy?.target&&ship!==well?.source&&ship!==choices[i].raid?.target&&ship.rank>=2&&s<ship.die+2){
          for(let f=.12;f<=.82;f+=.077){
            sight.lerpVectors(p,look,f).sub(ship.pos).applyQuaternion(inv);
            if(Math.abs(sight.x)>l*.54+2||Math.abs(sight.z)>l*(ship.f.family||isFlattop(ship)?styleOf(ship).bay+.009:.192)+3)continue;
            const margin=l*.135+4;
            if(Math.abs(sight.y)>margin+(1-f)*120)continue;
            barriers.push([(-margin-sight.y)/(1-f),(margin-sight.y)/(1-f)]);
          }
        }
        local.subVectors(p,ship.pos).applyQuaternion(inv);
        if(Math.abs(local.x)>l*.57+4||Math.abs(local.z)>l*.255+4)continue;
        const h=l*(mode==='guns'?.115:.223)+4;
        barriers.push([-local.y-h,-local.y+h]);
      }
    }
    let rise=0,dive=0;
    barriers.sort((a,b)=>a[0]-b[0]);
    for(const [lo,hi] of barriers)if(rise>lo&&rise<hi)rise=hi;
    barriers.sort((a,b)=>b[1]-a[1]);
    for(const [lo,hi] of barriers)if(dive>lo&&dive<hi)dive=lo;
    const dy=rise<-dive?rise:dive;
    corrections.set(key,{dy,aspect});
    for(const u of w.ships)driftShip(u,t);
    if(choices[i].lead)fly(choices[i].lead,t);
    compose(camera,t);
    return dy;
  }
  function update(camera,t){
    const {mode,roll,fov}=compose(camera,t);
    const offset=plan(camera,t,mode);
    camera.position.copy(p);camera.position.y+=offset;
    if(mode==='fall'){
      for(const m of w.kills){
        const age=t-m.die;
        if(age<0||age>1.8||m.rank<3)continue;
        const force=Math.exp(-Math.max(0,age-.13)*5.4)*smoothstep(age,.045,.147)*m.length*.022;
        camera.position.x+=Math.cos(age*46)*force;
        camera.position.y+=Math.sin(age*58)*force;
      }
    }
    camera.lookAt(look);camera.rotateZ(roll);
    if(Math.abs(camera.fov-fov)>.0001){camera.fov=fov;camera.updateProjectionMatrix();}
    return mode;
  }
  function subject(t){
    const i=Math.max(0,cuts.findLastIndex(start=>t>=start));
    return choices[i].lead;
  }
  return {update,segments,speed:t=>battleSpeed(w,t),subject,cuts,shots,heavy:choices.map(c=>c.heavy??null)};
}
