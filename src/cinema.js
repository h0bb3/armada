import * as T from 'three';
import {quadVert} from './sky.js';
import {clamp,onHull,vec,random,fly,course,smoothstep} from './world.js';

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
varying vec2 vUv;
vec3 film(vec3 x){
  x=max(x,vec3(0.));
  return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);
}
void main(){
  vec2 p=vUv-.5;
  vec3 base=texture2D(frame,vUv).rgb;
  vec3 bloom=texture2D(halo0,vUv).rgb*.25+texture2D(halo1,vUv).rgb*.28+
     texture2D(halo2,vUv).rgb*.32+texture2D(halo3,vUv).rgb*.38+texture2D(halo4,vUv).rgb*.42;
  vec3 c=base+bloom*.84;
  vec2 d=(vUv-sunUv)*vec2(aspect,1.);
  float flare=.15*exp(-abs(d.y)*290.-abs(d.x)*2.5)+.07*exp(-abs(d.y)*61.-abs(d.x)*5.);
  c+=vec3(1.,.55,.29)*flare*strength;
  c*=1.-.91*dot(p,p);
  c=pow(film(c*1.03),vec3(.4545));
  c+=vec3(.002,.003,.012);
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  c+=(grain-.5)/192.;
  gl_FragColor=vec4(c*fade,1.);
}`;
export function cinema(renderer){
  const hdr=renderer.extensions.has('EXT_color_buffer_float')||renderer.extensions.has('EXT_color_buffer_half_float');
  const target=depthBuffer=>new T.WebGLRenderTarget(1,1,{depthBuffer,type:hdr?T.HalfFloatType:T.UnsignedByteType});
  const beauty=target(true),levels=Array.from({length:5},()=>target(false));
  const camera=new T.Camera();
  const bu={source:{value:null},pixel:{value:new T.Vector2()},first:{value:false}};
  const fu={frame:{value:beauty.texture},sunUv:{value:new T.Vector2()},aspect:{value:1},strength:{value:0},fade:{value:1}};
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
    render(scene,eye,sun,fade){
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
      renderer.setRenderTarget(null);renderer.render(grade,camera);
    }
  };
}

// Prefer a smooth attack run with the battle ahead. Test both the fighter
// and its chase camera against the length of every capital ship.
function chooseEscort(w,side,start,end){
  const prev=vec(),vel=vec(),axis=vec(),d=vec(),eye=vec();
  let best=-Infinity,lead;
  for(const row of w.fleets[side].squadrons){
    const u=row.members.find(m=>m.die>end);
    if(!u)continue;
    let score=0;prev.setScalar(0);
    for(let t=start;t<end;t+=.42){
      fly(u,t);vel.copy(u.vel).normalize();
      eye.copy(u.pos).addScaledVector(vel,-17);eye.y+=4;
      if(t>start)score-=Math.max(0,.99-vel.dot(prev))*130;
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
  return lead;
}

// Pure time-based camera tracks make a shared link reproducible.
export function director(w) {
  const rand=random(w.seed+'/camera');
  const choices=[];
  for(let i=0;i<24;i++)choices.push({u:rand(),side:rand()<.5?0:1,bank:rand.range(-.085,.085)});
  const cuts=[0,12,20,30,40,49,60,69,79,90,100,110,121,131,141,151];
  const shots=['dawn','escort','pass','wide','duel','dawn','pass','escort','wide','duel','escort','pass','wide','dawn','duel','end'];
  for(const [i,mode] of shots.entries()){
    if(mode==='escort')choices[i].lead=chooseEscort(w,choices[i].side,cuts[i],cuts[i+1]);
  }
  const look=vec(),p=vec(),ahead=vec(),other=vec(),temp=vec();
  function compose(camera,t){
    const i=cuts.findLastIndex(start=>t>=start),shot=shots[i],u=(t-cuts[i])/((cuts[i+1]||172)-cuts[i]);
    const opts=choices[i],viewSide=i?opts.side:0;
    const fleet=w.fleets[viewSide], enemy=w.fleets[1-viewSide];
    const flagship=fleet.ships[0],foe=enemy.ships[0];
    const narrow=clamp((1.32-camera.aspect)*1.02,0,1);
    let roll=opts.bank,fov=48;
    const kill=w.kills.find(m=>m.rank>=3 && t>m.die-2.75 && t<m.die+3.45);
    let mode=shot;
    if(kill || shot==='end'){
      const ship=kill||w.fleets[1-w.winner].ships[0];
      const a=t-ship.die;
      const len=ship.length*(1+.72*narrow);
      const yaw=(.28+a*.085)*(ship.f.sign);
      p.set(Math.sin(yaw)*len*1.24,len*(.24+.09*Math.sin(a*.5)),Math.cos(yaw)*len*1.43).add(ship.pos);
      look.copy(ship.pos);
      fov=43+clamp(a,0,8)*2.7;
      roll=.057;mode='fall';
      if(a>3.45){
        const winner=w.fleets[w.winner].ships[0];
        const pan=smoothstep(a,3.45,12);
        look.lerp(winner.pos,pan*.88);
        p.addScaledVector(temp.set(-.39,.24,.46),len*pan);
      }
    }else if(shot==='dawn'){
      const s=fleet.sign;
      p.set((-36+u*115-38*narrow)*s,54+23*u+30*narrow,(159-47*u+80*narrow)*s).add(flagship.pos);
      look.copy(flagship.pos).lerp(foe.pos,.33-.157*narrow+.103*u);
      look.y+=18;
      fov=47+narrow*16-u*2;roll=-.044+.053*u;
    }else if(shot==='escort'){
      const lead=opts.lead||flagship;
      ahead.copy(lead.vel).normalize();
      const side=temp.crossVectors(ahead,camera.up).normalize();
      look.copy(lead.pos).addScaledVector(ahead,10);look.y+=2.2;
      p.copy(lead.pos).addScaledVector(ahead,-(14+7*narrow+u*3)).addScaledVector(side,3-5*u);p.y+=5.4;
      fov=59+9*narrow;roll=.08*Math.sin(u*3.1);
    }else if(shot==='pass'){
      const ship=fleet.ships.filter(m=>m.rank>=3&&m.die>cuts[i+1])[0]||flagship;
      onHull(ship,-.75+u*.88,.183+.09*Math.sin(3*u),.32+.25*narrow,p);
      onHull(ship,-.19+.78*u,.037,.008,look);
      look.lerp(foe.pos,.088);
      fov=58+7*narrow;roll=-.09+.13*u;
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
  const corrections=new Map(),local=vec(),inv=new T.Quaternion();
  function plan(camera,t,mode){
    const i=cuts.findLastIndex(start=>t>=start);
    const m=mode==='fall'?w.kills.find(s=>s.rank>=3&&t>s.die-2.75&&t<s.die+3.45):null;
    const final=mode==='fall'&&i===cuts.length-1;
    const key=final?'end':m?'fall'+m.id:i;
    const aspect=clamp((1.32-camera.aspect)*1.02,0,1);
    const old=corrections.get(key);
    if(old&&old.aspect===aspect)return old.dy;
    const a=final?cuts.at(-1):m?m.die-2.749:cuts[i],b=final?172:m?m.die+3.45:cuts[i+1];
    const barriers=[];
    for(let s=a;s<b;s+=.16){
      for(const u of w.ships)course(u,Math.min(s,u.die));
      if(choices[i].lead)fly(choices[i].lead,s);
      if(compose(camera,s).mode!==mode)continue;
      for(const ship of w.ships){
        if(s>ship.die+8)continue;
        const l=ship.length;
        local.subVectors(p,ship.pos).applyQuaternion(inv.copy(ship.rot).invert());
        if(Math.abs(local.x)>l*.57+4||Math.abs(local.z)>l*.255+4)continue;
        const h=l*.223+4;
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
    for(const u of w.ships)course(u,Math.min(t,u.die));
    if(choices[i].lead)fly(choices[i].lead,t);
    compose(camera,t);
    return dy;
  }
  function update(camera,t){
    const {mode,roll,fov}=compose(camera,t);
    const offset=plan(camera,t,mode);
    camera.position.copy(p);camera.position.y+=offset;
    camera.lookAt(look);camera.rotateZ(roll);
    if(Math.abs(camera.fov-fov)>.0001){camera.fov=fov;camera.updateProjectionMatrix();}
    return mode;
  }
  function speed(t){
    for(const m of w.kills){
      if(m.rank<3)continue;
      const dt=t-m.die;
      if(dt>-.3&&dt<1.53) return 1-.66*smoothstep(dt,-.3,.16)*(1-smoothstep(dt,.85,1.53));
    }
    return 1;
  }
  return {update,speed};
}
