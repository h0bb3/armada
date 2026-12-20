import * as T from 'three';
import {fieldStrength} from './gravity.js';
import {quadVert} from './sky.js';
import {clamp,onHull,vec,random,fly,course,driftShip,smoothstep,battleSpeed} from './world.js';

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
uniform vec2 sunUv;
uniform float aspect,strength,fade;
uniform sampler2D sceneDepth;
uniform vec4 well,flashA,flashB,pressure;
uniform float spin,frontDepth;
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
  if(well.z>.0001){
    vec2 delta=(uv-well.xy)*vec2(aspect,1.);
    float r=length(delta)/well.z;
    float front=well.w-frontDepth*sqrt(max(0.,1.16-r*r));
    if(r<6.&&texture2D(sceneDepth,uv).r>=front-.000012){
      vec2 n=delta/max(.000001,length(delta));
      float bend=(1.-smoothstep(3.2,6.,r))*1.56/(.075+r);
      uv-=bend*well.z*n/vec2(aspect,1.);
      // Do not lens the foreground a second time around the event horizon.
      if(texture2D(sceneDepth,uv).r<well.w+.4*frontDepth)uv=vUv;
      horizon=1.-smoothstep(.91,1.02,r);
      vec2 plane=mat2(.965,-.26,.26,.965)*delta/well.z;
      float discR=length(plane*vec2(1.,5.8));
      float phi=atan(plane.y*5.8,plane.x);
      float dust=.7+.22*sin(42.*discR+phi*2.+spin*9.)+.08*sin(157.*discR-phi*7.-spin*16.);
      float stripe=exp(-abs(discR-1.86)*1.8)*smoothstep(1.,1.36,discR)*(1.-smoothstep(2.4,4.,discR));
      float lensRing=.26*exp(-abs(r-1.14)*6.)+1.11*exp(-abs(r-1.051)*71.);
      disk=vec3(1.,.55,.24)*(stripe*dust*(.97-.48*n.x)+lensRing*(1.-n.x*.34));
      disk+=vec3(.42,.64,1.)*.16*exp(-abs(r-1.22)*18.);
    }
  }
  vec3 base=texture2D(frame,uv).rgb;
  vec3 bloom=texture2D(halo0,uv).rgb*.24+texture2D(halo1,uv).rgb*.25+
     texture2D(halo2,uv).rgb*.29+texture2D(halo3,uv).rgb*.34+texture2D(halo4,uv).rgb*.39;
  vec3 c=(base+bloom*.79+disk)*(1.-horizon);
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
export function cinema(renderer){
  const hdr=renderer.extensions.has('EXT_color_buffer_float')||renderer.extensions.has('EXT_color_buffer_half_float');
  const target=depthBuffer=>new T.WebGLRenderTarget(1,1,{depthBuffer,type:hdr?T.HalfFloatType:T.UnsignedByteType});
  const beauty=target(true),levels=Array.from({length:5},()=>target(false));
  beauty.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType);
  const camera=new T.Camera();
  const bu={source:{value:null},pixel:{value:new T.Vector2()},first:{value:false}};
  const fu={frame:{value:beauty.texture},sunUv:{value:new T.Vector2()},aspect:{value:1},strength:{value:0},fade:{value:1}};
  fu.sceneDepth={value:beauty.depthTexture};fu.spin={value:0};fu.frontDepth={value:0};
  for(const name of ['well','flashA','flashB','pressure'])fu[name]={value:new T.Vector4(0,0,0,0)};
  for(const [i,l] of levels.entries())fu['halo'+i]={value:l.texture};
  function pass(fragmentShader,uniforms){
    const q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({vertexShader:quadVert,fragmentShader,uniforms,depthTest:false,depthWrite:false}));
    q.frustumCulled=false;return q;
  }
  const down=pass(blur,bu),grade=pass(finish,fu);
  const sunP=vec();
  return {hdr,
    resize(w,h,aa=false){
      beauty.samples=aa?Math.min(renderer.capabilities.maxSamples,4):0;
      renderer.setSize(w,h,false);beauty.setSize(w,h);
      fu.aspect.value=w/h;
      for(const level of levels)level.setSize(w=Math.max(2,w>>1),h=Math.max(2,h>>1));
    },
    render(scene,eye,sun,fade,field,flashes,t,shock){
      renderer.setRenderTarget(beauty);renderer.render(scene,eye);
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
      const v=fu.well.value;v.z=0;fu.spin.value=t;
      if(field&&project(field.p,v)){
        const age=t-field.t;
        const ramp=fieldStrength(age);
        const size=.164*field.radius*eye.projectionMatrix.elements[5]/(2*eye.position.distanceTo(field.p));
        v.w=v.z;v.z=Math.min(.132,size)*ramp;
        const z=field.p.distanceTo(eye.position),radius=.164*field.radius*ramp;
        fu.frontDepth.value=(1-v.w)*radius/Math.max(1,z-radius);
      }else v.z=0;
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

// Pure time-based camera tracks make a shared link reproducible.
export function director(w) {
  const rand=random(w.seed+'/camera');
  const choices=[];
  for(let i=0;i<24;i++)choices.push({u:rand(),side:rand()<.5?0:1,bank:rand.range(-.085,.085)});
  const cuts=[0,16,25,34,43,53,62,70,80,89,99,110,121,131,141,151];
  const shots=['dawn','pass','escort','wide','duel','dawn','pass','escort','wide','duel','escort','pass','wide','dawn','duel','end'];
  for(const [i,mode] of shots.entries()){
    if(mode==='escort')choices[i].lead=chooseEscort(w,choices[i].side,cuts[i],cuts[i+1]);
    choices[i].raid=w.highlights.find(e=>e.end>=cuts[i]&&e.end<cuts[i+1]);
  }
  const look=vec(),p=vec(),ahead=vec(),other=vec(),temp=vec();
  function compose(camera,t){
    const i=cuts.findLastIndex(start=>t>=start),shot=shots[i],u=(t-cuts[i])/((cuts[i+1]||172)-cuts[i]);
    const opts=choices[i],viewSide=i?opts.side:0;
    const fleet=w.fleets[viewSide], enemy=w.fleets[1-viewSide];
    const flagship=fleet.ships[0],foe=enemy.ships[0];
    const narrow=clamp((1.32-camera.aspect)*1.02,0,1);
    let roll=opts.bank,fov=48;
    const kill=w.kills.find(m=>m.rank>=3 && t>m.die-2.75 && t<m.die+(m.failure==='core'?4.97:3.45));
    const anomaly=w.wells.find(field=>field.weapon&&t>field.t-2.2&&t<field.t+7.25);
    let mode=shot;
    if(t>=163.8){
      const ship=w.fleets[w.winner].ships[0],x=(t-163.8)/8.2;
      onHull(ship,-.68+x*.43,.21+x*.11,.87+narrow*.74,p);
      onHull(ship,.04+x*.21,.014,0,look);
      fov=49+narrow*16;roll=.05-.12*x;mode='departure';
    }else if(i===1){
      const ship=w.fleets.find(f=>!f.family).ships[0];
      const target=w.fleets[1-ship.f.side].ships[0];
      if(t<20.38){
        const x=(t-16)/4.38;
        onHull(ship,-.155+.113*x,.177+narrow*.082,.22+.08*narrow-.043*x,p);
        onHull(ship,.072+.138*x,.084,.085,look);
        look.lerp(target.pos,.037*smoothstep(x,.19,.76));
        fov=58+narrow*16;roll=-.04+.08*x;mode='guns';
      }else{
        const x=(t-20.38)/4.62;
        onHull(target,.46-x*.52,.24+x*.1,.77+narrow*.2,p);
        onHull(target,-.062,.01,.165,look);
        look.lerp(ship.pos,.119*(1-x));fov=62+narrow*11;roll=.054;
        mode='incoming';
      }
    }else if(anomaly){
      const d=t-anomaly.t,ship=anomaly.source;
      const reveal=smoothstep(d,1.8,6.9);
      const drift=ship.breach.bow?narrow*.14*smoothstep(d,3.,6.5):0;
      onHull(ship,.204-.074*reveal+drift,.017,.041,look);
      p.set(.48-.099*d,.29+.23*reveal,1.01-.18*reveal).multiplyScalar(1+.36*narrow)
        .multiplyScalar(ship.length).applyQuaternion(ship.rot).add(look);
      fov=46+narrow*13;roll=.08-d*.018;mode='gravity';
    }else if(kill || shot==='end'){
      const ship=kill||w.fleets[1-w.winner].ships[0];
      const a=t-ship.die;
      const len=ship.length*(1+.72*narrow);
      const yaw=(.28+a*.085)*(ship.f.sign);
      p.set(Math.sin(yaw)*len*1.24,len*(.24+.09*Math.sin(a*.5)),Math.cos(yaw)*len*1.43).add(ship.pos);
      look.copy(ship.pos);
      fov=43+clamp(a,0,8)*2.7;
      roll=.057;mode='fall';
      if(ship.breakup?.core){
        // The reactor is embedded in the aft keel. View it broadside,
        // keeping the event horizon between the torn bow and engine bank.
        onHull(ship,-.39+a*.068,.36+.085*Math.cos(a*.81),ship.f.sign*1.7,p);
        p.sub(ship.pos).multiplyScalar(1+narrow*.87).add(ship.pos);
        onHull(ship,-.066-.1*smoothstep(a,-.42,2),0,0,look);
        fov=44+smoothstep(a,.12,3.8)*7;
      }else if(a>3.45){
        const winner=w.fleets[w.winner].ships[0];
        const pan=smoothstep(a,3.45,12);
        look.lerp(winner.pos,pan*.88);
        p.addScaledVector(temp.set(-.39,.24,.46),len*pan);
      }
    }else if(opts.raid){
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
    }else if(shot==='dawn'){
      const s=fleet.sign;
      const reveal=smoothstep(t,3.6,10.6);
      p.set((-99+u*111-38*narrow)*s,40+29*u+30*narrow,(211-55*u+91*narrow)*s).add(flagship.pos);
      look.copy(flagship.pos).lerp(foe.pos,(.153+.206*reveal)*(1-.46*narrow));
      look.y+=12;
      fov=46+narrow*16-u*3;roll=-.032+.053*u;
    }else if(shot==='escort'){
      const lead=opts.lead||flagship;
      if(lead.rank) {other.copy(lead.pos);ahead.copy(lead.vel).normalize();}
      else followPath(lead,t,other,ahead);
      const side=temp.crossVectors(ahead,camera.up).normalize();
      look.copy(other).lerp(lead.pos,.24).addScaledVector(ahead,10);look.y+=2.2;
      p.copy(other).addScaledVector(ahead,-(14+7*narrow+u*3)).addScaledVector(side,3-5*u);p.y+=5.4;
      fov=59+9*narrow;roll=.08*Math.sin(u*3.1);
    }else if(shot==='pass'){
      const ship=fleet.ships.filter(m=>m.rank>=3&&m.die>cuts[i+1])[0]||flagship;
      onHull(ship,-.75+u*.88,.183+.09*Math.sin(3*u),.32+.25*narrow,p);
      onHull(ship,-.19+.78*u,.037,.008,look);
      look.lerp(foe.pos,.088);
      fov=58+7*narrow;roll=-.09+.13*u;
    }else if(i===9){
      // The flagship has lost the network. Hold the line of battle in
      // frame as the carrier withdraws and its escorts scatter.
      const ship=w.fleets[1-w.winner].ships[0];
      p.copy(ship.pos).addScaledVector(temp.set(-.84+u*.88,.55,.98).applyQuaternion(ship.rot),
        ship.length*(1+.58*narrow));
      look.copy(ship.pos).lerp(w.fleets[w.winner].ships[0].pos,.19-.12*narrow);
      fov=56+8*narrow;mode='retreat';
    }else if(shot==='duel'){
      const featured=w.kills.find(s=>s.die>cuts[i]+2 && s.die<cuts[i]+12 && s.rank>=2) || flagship;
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
    const i=cuts.findLastIndex(start=>t>=start);
    const m=mode==='fall'?w.kills.find(s=>s.rank>=3&&t>s.die-2.75&&t<s.die+(s.failure==='core'?4.97:3.45)):null;
    const well=mode==='gravity'?w.wells.find(field=>field.weapon):null;
    const final=mode==='fall'&&i===cuts.length-1;
    const key=well?'gravity':final?'end':m?'fall'+m.id:mode+i;
    const aspect=clamp((1.32-camera.aspect)*1.02,0,1);
    const old=corrections.get(key);
    if(old&&old.aspect===aspect)return old.dy;
    const a=well?well.t-2.199:final?cuts.at(-1):m?m.die-2.749:cuts[i];
    const b=well?well.t+7.25:final?172:m?m.die+(m.failure==='core'?4.97:3.45):cuts[i+1];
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
        if((m||well||mode==='system')&&ship!==m&&ship!==well?.source&&ship!==choices[i].raid?.target&&ship.rank>=2&&s<ship.die+2){
          for(let f=.12;f<=.82;f+=.077){
            sight.lerpVectors(p,look,f).sub(ship.pos).applyQuaternion(inv);
            if(Math.abs(sight.x)>l*.54+2||Math.abs(sight.z)>l*(ship.f.family?.283:.192)+3)continue;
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
    const i=cuts.findLastIndex(start=>t>=start);
    return choices[i].lead;
  }
  return {update,speed:t=>battleSpeed(w,t),subject};
}
