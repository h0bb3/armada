import {carried} from './bend.js';
import * as T from 'three';
import {instanceUpload} from './instances.js';
import {vec,fireballOrigin,fireballCount,fly,onHull,clamp,smoothstep,eventIndex,warpOffset,warpDuration,rackDelays} from './world.js';
import {muzzle,aimAt,transform,fired,missileCount,missileSpacing,missilePosition,
  burstCount,burstSpacing,barrelSide} from './fireControl.js';
import {fragmentDrift,fragmentPosition,fieldDuration,fieldStrength} from './gravity.js';
import {noiseCode} from './sky.js';
import {openingTime,removed,swallowed} from './breach.js';
import {rimSeat} from './pieces.js';
import {contact,shieldSurface,shieldLife,rebootTime} from './shields.js';
import {heavyEffects} from './heavyEffects.js';
import {heavy,needles,needleHit,needlePoint,prismFocus} from './arsenal.js';
import {veiled} from './veil.js';
import {holes,opening,sputter} from './wounds.js';
import {looks} from './fleet/cards.js';
import {helm,demand,burn,burns,jetPoint,severed} from './helm.js';
import {ringLayers} from './rings.js';
import {muted} from './realism.js';

const ribbonVert=`
attribute vec3 from,to,ink;
attribute vec2 props;
uniform float height;
varying vec3 vInk;
varying vec2 vShape;
varying float vTaper;
void main(){
  vec3 a=(viewMatrix*vec4(from,1.)).xyz,b=(viewMatrix*vec4(to,1.)).xyz;
  if(a.z>-.25 && b.z>-.25){gl_Position=vec4(0.,0.,2.,1.);return;}
  if(a.z>-.25) a=mix(a,b,(-.25-a.z)/(b.z-a.z));
  if(b.z>-.25) b=mix(b,a,(-.25-b.z)/(a.z-b.z));
  vec3 p=mix(a,b,uv.x);
  vec2 dir=normalize(b.xy*a.z-a.xy*b.z+vec2(.000001,0.));
  float pixel=-p.z*2./(height*projectionMatrix[1][1]);
  float w=max(props.x,pixel*1.35);
  p.xy+=vec2(-dir.y,dir.x)*(uv.y-.5)*w*2.;
  gl_Position=projectionMatrix*vec4(p,1.);
  vShape=uv;vTaper=props.y;
  vInk=ink*min(1.,.11+props.x/w);
}`;
const ribbonFrag=`
varying vec3 vInk;
varying vec2 vShape;
varying float vTaper;
void main(){
  float y=abs(2.*vShape.y-1.);
  float x=vShape.x;
  float fade=1.-vTaper*x;
  float line=exp(-y*y*18.)+.105*exp(-y*y*3.);
  gl_FragColor=vec4(vInk*line*fade,1.);
}`;
const spriteVert=`
attribute vec3 center,ink;
attribute vec4 props;
varying vec2 point;
varying vec3 vInk;
varying vec3 kind;
uniform float height;
void main(){
  vec4 p=viewMatrix*vec4(center,1.);
  float s=props.x;
  float pixel=-p.z*2./(height*projectionMatrix[1][1]);
  float sz=max(s,pixel*2.);
  point=uv*2.-1.;vInk=ink*min(1.,s/sz);
  kind=props.yzw;
  p.xy+=point*sz;
  gl_Position=projectionMatrix*p;
}`;
const spriteFrag=noiseCode+`
varying vec2 point;
varying vec3 vInk,kind;
void main(){
  float d=length(point);
  if(d>1.)discard;
  float k=kind.x,life=kind.y;
  vec3 col;
  if(k>6.5){
    float air=noise3(vec3(point*3.1,kind.z+life));
    float speck=noise3(vec3(point*10.,kind.z+life*3.));
    float mist=(.48*air+.31*speck+.21*noise3(vec3(point*22.,kind.z)))-d*.74;
    gl_FragColor=vec4(vInk,smoothstep(-.16,.63,mist)*(1.-life)*(1.-smoothstep(.59,.98,d))*.67);
    return;
  }else if(k>5.5){
    float z=abs(point.y);
    float v=.019/(.018+z*13.)*exp(-abs(point.x)*3.1);
    col=vInk*(v+exp(-d*d*42.)*.52)*(1.-smoothstep(.76,1.,d));
  }else if(k>4.5){
    float f=noise3(vec3(point*5.,life*2.7+kind.z));
    float g=noise3(vec3(point*14.,life*1.1));
    float r=abs(d-.66+f*.115);
    col=vInk*(.41*exp(-r*22.)+.088*exp(-d*d*4.))*(f*g*4.);
  }else if(k<.5){
    float flare=exp(-d*d*72.)*1.8+.35*exp(-d*d*9.);
    col=vInk*(flare+.185*exp(-abs(point.y)*49.-abs(point.x)*3.3));
  } else if(k<1.5){
    vec3 q=vec3(point*3.1,kind.z+life*3.4);
    float h=noise3(q*1.21)*.49+noise3(q*3.07)*.27+noise3(q*6.3)*.17+noise3(q*12.)*.07;
    float f=max(0.,1.-d+(h-.55)*1.6-life*.63);
    col=vInk*vec3(3.9*f,2.1*f*f,.98*f*f*f)*(1.-smoothstep(.65,1.,d));
  } else if(k<2.5){
    float ring=abs(d-.78);
    col=vInk*(exp(-ring*77.)*.34+exp(-ring*14.)*.13)*(1.-smoothstep(.86,1.,d));
  } else if(k<3.5){
    vec3 p=vec3(point*5.,kind.z);
    float a=noise3(p)*.73+noise3(p*2.7)*.27;
    col=vInk*a*(1.-smoothstep(.03,.92,d));
  } else {
    float ring=abs(d-life*.82);
    vec2 g=point*15.;
    vec2 tri=abs(fract(vec2(g.x+g.y*.57,g.y*1.15))-.5);
    float grid=smoothstep(.43,.5,max(tri.x,tri.y));
    col=vInk*(exp(-ring*28.)*.54+.07*grid+.13)*(1.-smoothstep(.26,1.,d));
  }
  gl_FragColor=vec4(col,1.);
}`;
// A plume: gas from a narrow mouth that spreads and thins out. The part of the
// taper above two is the width of the mouth as a share of the far end.
const plumeFrag=ribbonFrag.replace('  float line=',`  if(vTaper>1.5){
    // Multisampling reads a little outside the ribbon.
    float k=clamp(x,0.,1.),mouth=clamp(vTaper-2.,.01,1.),s=mouth+(1.-mouth)*pow(k,.72),q=y/s;
    float gas=(exp(-q*q*2.6)+.5*exp(-q*q*11.))*(1.-smoothstep(.72,1.,y));
    gl_FragColor=vec4(vInk*gas*(1.-k)*(1.-k)*mix(1.,mouth/s,.62)*smoothstep(0.,.02,k),1.);
    return;
  }
  float line=`);
if(plumeFrag===ribbonFrag)throw Error('Ribbon shader has changed');
// Flames cool through orange to dark at their thin edges, instead of ending in
// a flat red. Finer turbulence breaks up the outline, and no grid is drawn
// inside a blast.
const coolFrag=spriteFrag.replace('+noise3(q*12.)*.07;','+noise3(q*12.)*.07+(noise3(q*25.)-.5)*.12;')
  .replace('vec3(3.9*f,2.1*f*f,.98*f*f*f)','vec3(3.7*f*sqrt(f),2.35*f*f,1.25*f*f*f)*smoothstep(0.,.3,f)').replace('+.07*grid+','+');
if(coolFrag.length<spriteFrag.length+40)throw Error('Sprite shader has changed');
// One dynamic instance stream per shader, shared by every ship and weapon.
function stream(scene,defs,vertexShader,fragmentShader,uniforms,capacity) {
  const geo=new T.InstancedBufferGeometry();
  const quad=new T.PlaneGeometry(1,1);
  geo.index=quad.index;geo.setAttribute('position',quad.attributes.position);geo.setAttribute('uv',quad.attributes.uv);
  const fields={};
  for(const [name,n] of Object.entries(defs)){
    const a=new T.InstancedBufferAttribute(new Float32Array(capacity*n),n);
    a.setUsage(T.DynamicDrawUsage);geo.setAttribute(name,a);fields[name]=a;
  }
  const material=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms,transparent:true,
    depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,forceSinglePass:true});
  const mesh=new T.Mesh(geo,material);mesh.frustumCulled=false;mesh.renderOrder=10;scene.add(mesh);
  const send=instanceUpload(mesh,Object.values(fields));
  return {fields,n:0,total:0,capacity,mesh,upload(){geo.instanceCount=this.n;send(this.n);},
    dispose(){scene.remove(mesh);geo.dispose();material.dispose();}};
}

export function effects(scene,w,randomMap,small,bounds,real=false) {
  const field=shieldSurface(scene,w.fleets,small,bounds.visible,real);
  const uniforms={randomMap:{value:randomMap},height:{value:800}},rings=ringLayers(scene,uniforms);
  const lines=stream(scene,{from:3,to:3,ink:3,props:2},ribbonVert,real?plumeFrag:ribbonFrag,uniforms,7400),sprites=real?coolFrag:spriteFrag;
  const dots=stream(scene,{center:3,ink:3,props:4},spriteVert,sprites,uniforms,5900);
  const clouds=stream(scene,{center:3,ink:3,props:4},spriteVert,sprites,uniforms,1600);
  clouds.mesh.material.blending=T.NormalBlending;clouds.mesh.renderOrder=9;
  function line(a,b,width,c,br=1,taper=0){
    // Reserve capacity in simulation order, even for off-screen particles.
    if(lines.total++>=lines.capacity||!bounds.ribbon(a,b,width))return;
    const i=lines.n++,f=lines.fields;
    f.from.setXYZ(i,a.x,a.y,a.z);f.to.setXYZ(i,b.x,b.y,b.z);
    f.props.setXY(i,width,taper);f.ink.setXYZ(i,br*c.r,br*c.g,br*c.b);
  }
  function dot(p,r,c,br=1,kind=0,age=0,id=0){
    const batch=kind===7?clouds:dots;
    if(r<.0001||batch.total++>=batch.capacity||!bounds.sprite(p,r))return;
    const i=batch.n++,f=batch.fields;
    f.center.setXYZ(i,p.x,p.y,p.z);f.props.setXYZW(i,r,kind,age,id);
    f.ink.setXYZ(i,br*c.r,br*c.g,br*c.b);
  }
  const flareTime=.75,white=new T.Color(1,.94,.81),gold=new T.Color(1,.39,.066),red=new T.Color(.86,.12,.02);
  const ice=new T.Color(.16,.58,1),smoke=new T.Color(.32,.33,.41);
  const start=vec(),end=vec(),a=vec(),b=vec(),v=vec(),trail=vec();
  const flashes=[{power:0,p:vec()},{power:0,p:vec()}];
  function flash(p,power){
    const slot=flashes[0].power<flashes[1].power?flashes[0]:flashes[1];
    if(power>slot.power){slot.power=power;slot.p.copy(p);}
  }
  const shards=w.shards;
  const soot=new T.Color(.012,.017,.024),ember=new T.Color(1,.21,.023);
  const debris=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.ShaderMaterial({
    vertexShader:`varying vec3 n;
    void main(){n=normalize(mat3(instanceMatrix)*normal);
      gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 n;void main(){gl_FragColor=vec4(vec3(.016,.022,.031)+vec3(.18,.15,.116)*max(0.,dot(n,vec3(.51,.68,-.52))),1.);}`
  }),6600);
  debris.frustumCulled=false;scene.add(debris);
  const model=new T.Object3D(),origin=vec(),lilac=new T.Color(.53,.58,1);
  if(real){muted(ice,.45);muted(lilac,.45);muted(gold,.16);muted(red,.3);ember.setRGB(1,.36,.1);smoke.setRGB(.17,.17,.18);}
  debris.instanceMatrix.setUsage(T.DynamicDrawUsage);
  const sendDebris=instanceUpload(debris,[debris.instanceMatrix]);
  let fragments=0;
  function fragment(p,d,sec,scale,flake=false){
    const i=debris.count;
    let length=scale*(flake?3.7:2.1);
    // A splinter that flies into the lens is a grey wall. Let it go.
    const near=smoothstep(bounds.depth(p),length*3,length*9);
    scale*=near;length*=near;
    if(fragments++>=debris.instanceMatrix.count||!bounds.visible(p,length+.001))return;
    const spin=Math.log1p(sec);
    model.position.copy(p);model.rotation.set(d.power*spin,d.spin*spin,d.spin+sec*.063);
    model.scale.set(length,scale,(flake?.22:.65)*scale);model.updateMatrix();
    debris.setMatrixAt(i,model.matrix);debris.count++;
  }
  const big=heavyEffects({line,dot,flash,fragment,shards,rings,w,real});
  function rupture(u,time,R,low){
    const type=u.failure;
    if(type==='drive'&&time<4.2){
      onHull(u,-.46,0,.03,anchor);
      axis.set(-1,0,0).applyQuaternion(u.rot);
      const power=(1-time/4.2)**2;
      dot(anchor,R*1.12,ice,power*4.8);dot(anchor,R*2.48,white,power*1.28,6);
      for(let j=0;j<(low?14:28);j++){
        const d=shards[j+u.id%140],q=(time*.78+d.delay*1.8)%1;
        a.copy(anchor).addScaledVector(axis,q*R*3.2).addScaledVector(d.dir,R*(q+.12));
        b.copy(a).addScaledVector(axis,-R*(.22+d.delay*.4));
        line(a,b,R*(j%3?.028:.096),j%4?ice:white,power*(1-q)*3.3,1);
        if(j%3===0)dot(a,R*(.25+q*.5),smoke,1.03,7,q,d.spin);
      }
    }else if(type==='magazine'&&time<4){
      for(const [i,delay] of rackDelays.entries()){
        const dt=time-delay;if(dt<0||dt>2.42)continue;
        onHull(u,u.breach?.bow?-.015-i*.105:.34-i*.171,.058,i%2?.055:-.055,anchor);
        const q=dt/2.42,power=(1-q)**2,r=R*(.18+.85*Math.sqrt(q));
        dot(anchor,r,white,3*power,1,q,u.id+i);
        dot(anchor,r*2.14,gold,2.1*power,6);
        flash(anchor,R*R*3.62*power);
        w.onFlash?.('rack',u,u.die+delay,anchor);
        for(let j=0;j<12;j++){
          const d=shards[13*i+j];
          v.set(d.dir.x,.61+Math.abs(d.dir.y),d.dir.z).applyQuaternion(u.rot);
          a.copy(anchor).addScaledVector(v,R*Math.log1p(dt*4)*d.power);
          b.copy(a).addScaledVector(v,-R*.126);
          line(a,b,.19,white,2.84*power,1);dot(a,R*.084,gold,1.8*power);
        }
      }
    }else if(type==='core'&&time<2.2){
      onHull(u,-.19,0,0,anchor);
      const q=time/2.2,collapse=1-smoothstep(time,.12,1.48);
      dot(anchor,R*(.47+collapse),lilac,2.71*collapse,5,q,u.id);
      dot(anchor,R*2.8,ice,collapse*1.34,6);
      for(let j=0;j<34;j++){
        const d=shards[j+u.id%140];
        a.copy(anchor).addScaledVector(d.dir,R*(.16+collapse*2.1)*d.power);
        b.lerpVectors(a,anchor,.36);
        line(a,b,.28,lilac,(1-q)*4.2,1);
      }
    }
  }
  const source=vec(),nozzle=vec(),jet=vec(),wake=vec();
  const ventGas=new T.Color(.46,.61,.72);
  function vent(u,g,breach,age,low,breaking=false){
    const {point,n,delay,seed,size}=breach,dt=age-delay;
    if(dt<0||dt>2.42)return;
    const L=u.length*size;
    if(breaking)carried(u,g,point,age,nozzle);
    else nozzle.copy(point).applyQuaternion(g.q).add(g.offset);
    transform(u,nozzle,nozzle);
    jet.copy(n).applyQuaternion(g.q).applyQuaternion(u.rot);
    const power=(1-dt/2.42)**2;
    // Narrow, pale vapour opens into a turbulent cone. Only some vents
    // ignite, throwing a fan of short-lived sparks across the break.
    for(let i=0;i<(low?4:8);i++){
      const d=shards[seed+i],k=(dt*1.72+i*.127)%1;
      if(k>dt*1.72)continue;
      a.copy(nozzle).addScaledVector(jet,L*(.014+k*.17))
        .addScaledVector(d.dir,L*.081*k*k);
      dot(a,L*(.009+k*.032)*d.power,ventGas,power,7,k*.82,d.spin);
      if(i%2===0)dot(a,L*(.008+k*.024),ice,.52*power*(1-k),3,k,d.spin);
    }
    if(seed%3===0||dt>.97)return;
    if(breaking)w.onFlash?.('vent',u,u.die+delay,nozzle);
    const q=dt/.97,flare=Math.exp(-6*dt),r=L*(.019+.077*Math.sqrt(q));
    dot(nozzle,r,white,2.4*(1-q)**2,1,q,seed);
    dot(nozzle,r*2.9,gold,2.16*flare,6);
    flash(nozzle,L*L*.017*flare);
    for(let i=0;i<(low?5:12);i++){
      const d=shards[seed+i],s=dt-d.delay*.21;
      if(s<=0)continue;
      v.copy(jet).multiplyScalar(.18).add(d.dir);
      a.copy(nozzle).addScaledVector(v,L*.26*Math.log1p(5*s));
      b.copy(a).addScaledVector(v,-L*(.012+.036*flare));
      line(a,b,L*.00126,i%4?gold:white,5.6*(1-q)**2,1);
      if(i%3===0)dot(a,L*.004,gold,2.1*(1-q));
    }
  }
  // Flakes leave before the parent starts to rotate. Use the same analytic
  // flight and horizon crossing as the large debris, even after a seek.
  function splinters(u,age){
    for(const g of u.breakup.parts){
      const sec=age-g.start;
      if(sec<=0)continue;
      for(const {point,n,seed,size} of g.breaches){
        if(removed(u,point,u.die+g.start))continue;
        transform(u,point,origin);
        for(let i=0;i<3;i++){
          const d=shards[seed+12+i];
          v.copy(n).multiplyScalar(.24).add(d.dir).applyQuaternion(u.rot);
          if(!fragmentPosition(a,w.wells,u.die+age,u.die+g.start,origin,v,u.length*.126,1,d.spin))continue;
          fragment(a,d,sec,u.length*.00167*d.power*size,true);
          if(sec<1.46)dot(a,u.length*.006,ember,2.1*(1-sec/1.46),0);
        }
      }
    }
  }
  // The rooms behind a cut empty into space. A thin hiss through the cracks
  // before the section lets go, then a jet that dies as the pressure falls,
  // and puffs, plates and sparks that keep the way they left with.
  const breath=new T.Color(.5,.53,.57),dust=new T.Color(.3,.25,.2),gust=new T.Color(),side=vec(),there=vec();
  const outflow=2.6,lasting=3.4;
  function leak(u,s,age,low){
    const L=u.length,dt=age-s.start;
    if(dt<-.4||dt>16||s.a.dead||removed(u,s.root,u.die+Math.min(age,s.start)))return;
    if(!bounds.visible(u.pos,L*(1+.12*Math.max(0,dt))))return;
    if(dt<outflow+lasting){
      carried(u,s.a,s.root,age,nozzle);
      if(!s.c.dead)nozzle.lerp(carried(u,s.c,s.mate,age,there),.5);
      nozzle.multiplyScalar(L).applyQuaternion(u.rot).add(u.pos);
      jet.copy(s.out).addScaledVector(s.dir,.25*(s.seed%3-1)).applyQuaternion(s.a.q).applyQuaternion(u.rot).normalize();
      side.copy(s.along).applyQuaternion(s.a.q).applyQuaternion(u.rot);
      gust.copy(breath).lerp(dust,.75*s.hot);
      const press=dt<0?.35*(1+dt/.4):Math.exp(-1.25*dt),n=low?2:4;
      if(press>.03)for(let i=0;i<n;i++){
        const d=shards[(s.seed+i)%shards.length],k=(i+.5)/n*2-1,flick=.8+.2*Math.sin(age*(37+i*5)+s.seed+i*2);
        a.copy(nozzle).addScaledVector(side,k*s.reach*L*(dt<0?1:.8));
        v.copy(jet).addScaledVector(d.dir,.4);
        b.copy(a).addScaledVector(v,L*(.07+.2*s.power*press)*flick*(dt<0?.5:1));
        line(a,b,L*(dt<0?.003:.008+.024*Math.min(1,dt*2)*s.power),gust,2.6*press*flick*s.power,dt<0?2.1:2.14);
      }
      // Each puff leaves at its own moment, with the pressure of that moment.
      const puffs=low?7:15,each=outflow/puffs;
      for(let j=0;j<puffs;j++){
        const d=shards[(s.seed+j*7)%shards.length],born=(j+d.delay)*each,sec=dt-born,life=lasting*(.4+.7*d.delay);
        if(sec<=0||sec>life)continue;
        // A train down one line, slower and thinner car by car.
        const push=Math.exp(-.8*born)*s.power;
        a.copy(nozzle).addScaledVector(side,d.dir.x*.8*s.reach*L)
          .addScaledVector(jet,L*sec*(.035+.15*push)).addScaledVector(d.dir,L*sec*.026);
        dot(a,L*(.007+sec*(.008+.024*push)),gust,.7+.7*push,7,Math.min(.99,sec/life),d.spin);
      }
      if(s.hot>.25&&dt>0&&dt<2.6)for(let i=0;i<(low?4:9);i++){
        const d=shards[(s.seed+i*5+3)%shards.length],sec=dt-d.delay*1.6;
        if(sec<=0||sec>1.1)continue;
        const glow=(1-sec/1.1)**2;
        v.copy(jet).multiplyScalar(.2).add(d.dir);
        a.copy(nozzle).addScaledVector(v,L*.3*sec*d.power);b.copy(a).addScaledVector(v,-L*.014);
        line(a,b,L*.0009,i%3?gold:white,4*glow*s.hot,1);
      }
    }
    // Torn plates from inside, still tumbling long after the gas is gone.
    if(dt<=0)return;
    transform(u,s.root,origin);
    for(let i=0;i<(low?1:3);i++){
      const d=shards[(s.seed+i*11+5)%shards.length];
      v.copy(s.out).multiplyScalar(.3+.25*s.power).add(d.dir).applyQuaternion(u.rot);
      if(!fragmentPosition(a,w.wells,u.die+age,u.die+s.start,origin,v,L*.085,1,d.spin))continue;
      fragment(a,d,dt,L*.0024*d.power*(1-smoothstep(dt,12,16)),true);
    }
  }
  const shockwave={p:vec(),radius:0,age:0};
  function tearApart(u,age,low){
    const L=u.length,{parts,core,source:focus,energy}=u.breakup;
    if(u.breach?.bow)onHull(u,-.04,.018,0,source);
    else transform(u,focus,source);
    const t=Math.max(0,age-.074),front=1-Math.exp(-t*8);
    const strike=Math.exp(-Math.abs(age-.122)*14.4);
    if(u.rank>=2&&age<1.38&&L>shockwave.radius){
      shockwave.p.copy(source);shockwave.radius=L;shockwave.age=age;
    }
    if(age<1.8){
      w.onFlash?.('front',u,u.die+.122,source);
      // A near-white pressure front, then incandescent material driven
      // along the longitudinal galleries. Leave the eye of the collapse clear.
      flash(source,L*L*(strike*1.35+.068*Math.exp(-t*3)));
      dot(source,L*(.23+front*.59),white,4.35*strike);
      dot(source,L*1.54,white,3.8*strike,6);
      if(t>0&&t<.84&&u.rank!==4){
        const q=t/.84;
        dot(source,L*(.11+Math.sqrt(q)*1.23),core?ice:white,1.22*(1-q)**3,2);
      }
      const n=(low?9:17)+u.rank*4;
      for(let j=0;j<n;j++){
        const d=shards[(u.id*7+j)%shards.length];
        const sec=age-.071-d.delay*.22;if(sec<=0)continue;
        const f=clamp(sec/1.49,0,1);
        jet.copy(d.dir).normalize();
        jet.y*=1.33;jet.z*=1.19;
        jet.applyQuaternion(u.rot);
        const speed=L*energy*(.16+.42*d.power);
        const reach=speed*(1-Math.exp(-sec*4.76)+sec*.49);
        a.copy(source).addScaledVector(jet,reach);
        b.copy(a).addScaledVector(jet,-speed*(.034+.126*Math.exp(-sec*3.1)));
        line(a,b,L*(j%5?.0017:.0051),core?ice:j%3?gold:white,4.3*(1-f)**2,1);
        dot(a,L*.014*d.power,j%3?gold:ice,3.17*(1-f));
        if(j%3===0){
          wake.copy(source).lerp(a,.61);
          dot(wake,L*(.024+.11*f)*d.power,soot,1.18,7,f,d.spin);
          dot(wake,L*(.017+.046*f)*d.power,white,1.34*(1-f)**3,1,f,d.spin);
        }
      }
    }
    // A structural joint lets go under load. Vents and secondary fires
    // are attached to the tumbling section, not the ship's old centre.
    for(const g of parts){
      const seat=g.fireBody??g;
      if(age<g.start||!g.breaches.length)continue;
      // Each body passes the horizon in its own time.
      for(const breach of g.breaches){
        const body=breach.body??g;
        if(!body.dead&&!removed(u,breach.point,u.die+age)&&!swallowed(u,breach.point,u.die+breach.delay))vent(u,body,breach,age,low,true);
      }
      if(removed(u,g.fire,u.die+age))continue;
      if(seat.dead)continue;
      carried(u,seat,g.fire,age,nozzle).multiplyScalar(L).applyQuaternion(u.rot).add(u.pos);
      jet.copy(g.jet).applyQuaternion(seat.q).applyQuaternion(u.rot);
      const sec=age-g.start;
      if(sec<.87&&!swallowed(u,g.fire,u.die+g.start)){
        w.onFlash?.('tear',u,u.die+g.start,nozzle);
        const power=(1-sec/.87)**2;
        dot(nozzle,L*.116,white,1.54*power,1,sec/.87,g.id);
        for(let i=0;i<5;i++){
          const d=shards[(g.id*5+i+u.id)%shards.length];
          a.copy(nozzle).addScaledVector(d.dir,Math.sqrt(sec)*L*.59);
          b.copy(a).addScaledVector(d.dir,-L*.083);
          line(a,b,.19,gold,4.8*power,1);
        }
      }
      const after=age-g.after;
      if(!g.impulse||after<0||after>4.7||swallowed(u,g.fire,u.die+g.after))continue;
      const power=Math.exp(-after*1.58);
      const R=L*Math.min(.16,.047+g.impulse);
      if(after<1.17){
        dot(nozzle,R*1.6,white,1.87*power,1,after/1.17,g.id);
        dot(nozzle,R*2.7,gold,2.1*power,6);
        flash(nozzle,R*R*4.6*power);
        w.onFlash?.('aftershock',u,u.die+g.after,nozzle);
      }
      for(let j=0;j<(low?4:8);j++){
        const k=(after*1.32+j/8)%1,d=shards[g.id+j];
        a.copy(nozzle).addScaledVector(jet,-R*(.1+k*2.7)).addScaledVector(d.dir,R*k*.72);
        b.copy(a).addScaledVector(jet,R*.42);
        line(a,b,R*.057,j%4?gold:white,power*(1-k)*2.7,1);
        dot(a,R*(.14+k*.47),soot,.93,7,Math.min(1,k*.76+after*.12),d.spin);
        if(j%2===0)dot(a,R*(.12+k*.34),white,power*1.86,1,k,d.spin);
      }
    }
  }
  // Once the trails have gone out, an entire cloud can miss the frame.
  // Leave the per-shard test in charge if any well could bend its path
  // or swallow a shard (which frees a slot for a later fragment).
  const maxSpeed=Math.max(...shards.map(d=>d.dir.length()));
  const maxPower=Math.max(...shards.map(d=>d.power));
  function outsideCloud(u,age,radius,rate,size){
    const reach=fragmentDrift(age,radius,rate)*maxSpeed+size*maxPower*2.1+.001;
    if(bounds.visible(u.pos,reach))return false;
    for(const field of w.wells){
      if(u.die+age<field.t)break;
      if(u.die<=field.t+1.12&&u.pos.distanceToSquared(field.p)<=(field.radius+reach)**2)return false;
    }
    return true;
  }
  const counts=[8,24,52,81,138];
  function detonate(u,age,low) {
    const p=u.pos,L=u.length,large=u.rank>0;
    const rate=large?1:3.4,time=age*rate;
    const core=u.failure==='core',fuel=u.failure==='fuel',drive=u.failure==='drive';
    // Leave the swelling hull in sight behind the fire.
    const heavy=!!u.breakup?.bent;
    // A shorter ship is through it sooner, and burning fuel must not hide it.
    const brief=heavy&&u.rank===3;
    // Glass parts early, so its fire has to clear sooner.
    const veil=heavy&&u.breakup.bent.give<1?.62:brief?.8:1;
    const end=core?1.32:brief?(fuel?3.6:2.9):fuel?6.6:large?3.7:4.6;
    const f=clamp(time/end,0,1);
    const radius=L*(large?.34:2.35);
    const power=(1-f)**(2/veil);
    if(large)splinters(u,age);
    if(u.breakup?.leaks)for(const s of u.breakup.leaks)leak(u,s,age,low);
    if(large&&time<7.4)tearApart(u,time,low);
    if(large&&time<4.2)rupture(u,time,radius,low);
    if(u.rank===4&&time<3.8){
      const q=clamp((time-.37)/3.43,0,1);
      const power=Math.exp(-Math.abs(time-.53)*6/veil)*veil;
      dot(p,L*2.32,white,power*4.6,6);dot(p,L*1.75,white,power*2.31);
      dot(p,L*(.12+Math.sqrt(q)*2.1),white,(1-q)**3*1.38,2);
      flash(p,L*L*power*1.62);
      w.onFlash?.('shock',u,u.die+.53,p);
    }
    if(time<end){
      if(large)fireballOrigin(u,origin);
      else origin.copy(p);
      const surge=large?.48*(1-Math.exp(-Math.max(0,time-.056)*13))*Math.exp(-time*.9):0;
      const size=radius*(.16+surge+Math.sqrt(time)*.76)*(core?.52:drive?.81:heavy?.66*veil:1);
      dot(origin,size*2.28,core?ice:fuel?ember:gold,power*.89*(heavy?.45:1));
      dot(origin,size,core?ice:white,power*1.45*(heavy?.7:1),1,f,u.id);
      if(time<1.6){
        const shock=core?1-smoothstep(time,0,1.24):Math.sqrt(time+.01);
        if(!large)dot(origin,radius*2.73*shock,white,(1-time/1.6)**2*.67,2);
        dot(origin,radius*1.23,white,3*Math.exp(-time*4.3));
      }
      flash(origin,power*radius*radius*2.9);
      const n=large?fireballCount(low):4;
      for(let j=0;j<n;j++){
        const d=shards[(u.id+j)%shards.length];
        const sec=time-d.delay*(j?1.32:0);
        if(sec<0)continue;
        a.copy(origin).addScaledVector(d.dir,radius*(.81+sec*.73)*(core?.63:1));
        dot(a,size*.62*d.power,core?lilac:fuel?gold:white,power,1,f,d.spin*5);
        if(large)w.onFlash?.('fireball',u,u.die+d.delay*(j?1.32:0),a);
      }
    }
    const smokeLife=fuel&&!brief?15:core?2.36:9;
    if(time<smokeLife&&large){
      for(let j=0;j<(fuel&&!brief?22:12);j++){
        const d=shards[(u.id+j)%shards.length];
        a.copy(p).addScaledVector(d.dir,radius*(1.14+time*.54));
        dot(a,radius*(.16+Math.sqrt(time)*.29)*d.power,core?smoke:soot,1,7,time/smokeLife,d.spin);
      }
    }
    const n=counts[u.rank],scale=large?radius*.014+.051:.22;
    if(time>=3.3&&outsideCloud(u,age,radius,rate,scale)){fragments+=n;return;}
    for(let i=0;i<n;i++){
      const d=shards[(u.id+i)%shards.length];
      const sec=time-d.delay*.39;
      if(sec<0)continue;
      if(!fragmentPosition(a,w.wells,u.die+age,u.die+d.delay*.39/rate,p,d.dir,radius,rate,d.spin))continue;
      if(time<3.3&&power>0){
        b.copy(a).addScaledVector(d.dir,-radius*(.15+.21*power));
        line(a,b,large?.32:.12,core?ice:i%3?gold:white,6.6*power,1);
        dot(a,(large?1.7:.62)*d.power,core?ice:gold,2.6*power);
      }
      fragment(a,d,sec,scale*d.power);
    }
  }
  function burnRim(field,t,low){
    const u=field.source,cut=field.miss?null:u.breach;
    if(!cut)return;
    const age=t-cut.time;
    if(age>=0&&age<2.4)for(const gun of cut.guns){
      if(!gun)continue;
      const dt=t-(isFinite(gun.release)?gun.release:gun.hit);
      if(dt<0||dt>1.45)continue;
      const power=(1-dt/1.45)**2,size=u.length*(isFinite(gun.release)?.072:.033);
      anchor.copy(gun.origin);
      if(!isFinite(gun.release))anchor.addScaledVector(axis.set(1,0,0).applyQuaternion(gun.tube).applyQuaternion(gun.rotation),u.length*.058);
      dot(anchor,size*(.54+dt),gold,3.8*power,1,dt/1.45,gun.index);
      flash(anchor,220*power);
      for(let j=0;j<(low?9:19);j++){
        const d=shards[j+gun.index*21];
        a.copy(anchor).addScaledVector(d.dir,dt*size*4.8);
        b.copy(a).lerp(field.p,.08*dt).addScaledVector(d.dir,-size*.53);
        line(a,b,.19,gold,4.2*power,1);
      }
    }
    if(age<openingTime||age>10)return;
    for(const site of cut.sites){
      const {point,delay,seed,size}=site;
      const dt=age-delay;
      if(dt<0||dt>2.42)continue;
      const {hull,part:piece}=rimSeat(u,field,point,t);
      if(piece.dead)continue;
      vent(hull,piece,site,age,low);
      w.onFlash?.('rim',u,cut.time+delay,nozzle);
      // Molten patches wink out independently, leaving the cut face behind.
      const s=shards[seed],power=(1-dt/2.42)**2;
      const flare=.67+.33*Math.sin(13*dt+seed);
      dot(nozzle,u.length*size*(.032+dt*.019),ember,power*flare,1,dt/3.1,s.spin);
      dot(nozzle,u.length*size*.074,gold,power*1.48);
    }
  }
  // Peel material from the facing armour and carry it into the field.
  // Stereo uses a world-space dark sphere and corona instead of screen UVs.
  const ball=new T.SphereGeometry(1,32,20),black=new T.MeshBasicMaterial({color:0});
  const spheres=[0,1,2].map(()=>{const s=new T.Mesh(ball,black);s.visible=false;scene.add(s);return s;});
  function pull(field,t,xr){
    const age=t-field.t,R=field.radius;
    if(age<0||age>=fieldDuration)return;
    const strength=fieldStrength(age);
    if(xr){
      const sphere=spheres.find(s=>!s.visible);
      if(sphere){sphere.visible=true;sphere.position.copy(field.p);sphere.scale.setScalar(R*.164*strength);}
      dot(field.p,R*.34*strength,gold,1.93,5,age,field.source.id);
    }
    if(!field.weapon||field.miss||!field.source.breach){
      // Ionised edges and orbital filaments stream into the singularity.
      const count=field.weapon?96:68;
      for(let j=0;j<count;j++){
        const d=shards[j],q=(age*.53+d.delay*2.1)%1;
        const theta=d.spin+2.6*q*q,dist=R*(.17+(field.weapon?.52:.28)*(1-q*q)*d.power);
        v.set(Math.cos(theta),Math.sin(theta)*.44,d.dir.z*.81).applyQuaternion(field.source.rot);
        a.copy(field.p).addScaledVector(v,dist);
        v.set(Math.cos(theta+.112),Math.sin(theta+.112)*.44,d.dir.z*.8).applyQuaternion(field.source.rot);
        b.copy(field.p).addScaledVector(v,dist*.89);
        const col=field.weapon?(j%3===0?lilac:d.power>.9?gold:ice):(d.power>.87?gold:ice);
        line(a,b,field.weapon?.24:.19,col,strength*(field.weapon?2.5:2.2)*q,1);
        dot(a,(field.weapon?.84:.67)*d.power,j%4===0&&field.weapon?lilac:gold,strength*1.74);
      }
      return;
    }
    const u=field.source,rim=u.model.rim;
    for(let i=0;i<136&&rim.length;i++){
      const d=shards[i],birth=field.t+d.delay*1.57;
      if(t<birth)continue;
      const {point}=rim[Math.floor(i*rim.length/136)];
      origin.subVectors(point,u.breach.center).applyQuaternion(u.rot)
        .multiplyScalar(u.length*(.34+d.delay)).add(field.p);
      if(!fragmentPosition(a,w.wells,t,birth,origin,d.dir,R*.04,1,d.spin))continue;
      fragment(a,d,t-birth,.43*d.power);
      if(age<3.4){
        b.lerpVectors(a,field.p,.085);line(a,b,.142,i%2?gold:ice,1.27,1);
        dot(a,1.08,gold,1.8);
      }
    }
  }
  function crash(hit,t){
    const age=t-hit.t;
    if(age<0||age>4.4)return;
    const q=age/4.4;
    axis.copy(hit.velocity).normalize();
    a.copy(hit.pos).addScaledVector(axis,Math.sqrt(age)*3);
    dot(a,12*(.33+q),soot,1,7,q,hit.u.id);
    if(age>1.8)return;
    const power=(1-age/1.8)**2;
    dot(hit.pos,12,white,power*2.2,1,age/1.8,hit.u.id);
    flash(hit.pos,450*power);
    for(let j=0;j<38;j++){
      const d=shards[j+hit.u.id%140];
      v.copy(axis).multiplyScalar(d.power*11).addScaledVector(d.dir,28);
      a.copy(hit.pos).addScaledVector(v,age);b.copy(a).addScaledVector(v,-.094);
      line(a,b,.132,j%3?gold:white,3.8*power,1);
    }
  }
  const normal=vec(),axis=vec(),anchor=vec(),tangent=vec(),prev=vec(),scratch=vec();
  const fieldPoint=vec(),fieldNormal=vec(),bounce=vec();
  // These sink into a field or break on it. Nothing glances off.
  const soaked=new Set(['arc','vortex','swarm','prism','shard']),gaze=vec(),turnBack=new T.Quaternion();
  // Each needle that lands in a field shows the plates that stop it.
  const pin={at:0,collapse:false,power:0,health:0,seed:0,share:1},pinned={kind:'cannon',gun:null};
  function pins(e,t){
    const hit=e.shield;pinned.gun=e.gun;pin.power=hit.power;pin.health=hit.power;pin.share=.4;
    for(let k=0;k<needles;k+=2){
      const dt=t-needleHit(e,k);
      if(dt<0||dt>1.2||hit.collapse&&t>hit.at)continue;
      needlePoint(e,k,anchor);
      fieldPoint.subVectors(anchor,e.target.pos).applyQuaternion(turnBack.copy(e.target.rot).invert()).divideScalar(e.target.length);
      pin.seed=(hit.seed+k*.31)%1;field.add(e.target,pinned,pin,fieldPoint,fieldPoint,dt,false);
    }
  }
  // The colours heat the field all the way to the focus.
  const burnt={kind:'lance',gun:null};
  function sweep(e,t){
    if(t<e.t||t>e.end)return;
    const hit=e.shield;burnt.gun=e.gun;pin.power=hit.power;pin.health=hit.power;pin.share=.8;
    transform(e.target,hit.local,anchor);
    for(let i=0;i<6;i+=3){
      prismFocus(e,anchor,t,i,fieldPoint);
      fieldPoint.sub(e.target.pos).applyQuaternion(turnBack.copy(e.target.rot).invert()).divideScalar(e.target.length);
      pin.seed=(hit.seed+i*.31)%1;field.add(e.target,burnt,pin,fieldPoint,fieldPoint,.1+Math.min((t-e.t)*2,.75),false);
    }
  }
  function ricochet(e,t,low,beam){
    const u=e.target,hit=e.shield,c=u.f.color,dt=t-hit.at;
    fieldPoint.copy(hit.local);fieldNormal.copy(hit.normal);
    if(beam){
      muzzle(e,Math.min(e.end,t),start,e.side);
      contact(u,start,end,fieldPoint,fieldNormal);
    }
    // Keep the point on the moving skin even after the projectile is gone.
    transform(u,fieldPoint,anchor);
    fieldNormal.applyQuaternion(u.rot);
    if(hit.deflect)end.copy(anchor);
    if(dt<0||dt>shieldLife(hit))return;
    field.add(u,e,hit,fieldPoint,hit.local,dt,beam);
    const pulse=beam&&t<e.end?.78:Math.max(0,1-dt/.54)**2;
    if(!pulse)return;
    const size=Math.min(9,1.9+.049*u.length)*(e.kind==='bolt'?.55:1);
    dot(anchor,size*1.35,c,2.38*pulse);
    dot(anchor,size*.55,white,3.8*pulse);
    flash(anchor,153*pulse);
    if(!hit.deflect||soaked.has(e.kind))return;
    bounce.subVectors(anchor,start).normalize().reflect(fieldNormal);
    const life=beam?0:dt;
    const distance=life*247;
    a.copy(anchor).addScaledVector(bounce,Math.max(0,distance-24));
    b.copy(anchor).addScaledVector(bounce,beam?74:distance+14);
    line(a,b,beam?.35:.49,c,5.6*pulse,1);
    if(!beam){
      line(a,b,.18,white,3.3*pulse,1);
      dot(b,1.52,white,3.1*pulse);
    }
    for(let i=0;i<(low?6:13);i++){
      const d=shards[(e.target.id+i)%shards.length];
      const age=beam&&t<e.end?(dt+d.delay)%.39:dt;
      v.copy(bounce).multiplyScalar(.49+d.delay).addScaledVector(d.dir,1.9);
      if(v.dot(fieldNormal)<0)v.reflect(fieldNormal);
      a.copy(anchor).addScaledVector(v,age*size*7);
      b.copy(a).addScaledVector(v,size*.81);
      line(a,b,.116,i%3?c:white,pulse*3.1,1);
      if(i%3===0)fragment(a,d,age,size*.023*d.power,true);
    }
  }
  // One hull against another, or the blast of one beside another.
  function struck(e,t,low){
    const u=e.target,age=t-e.t,ram=e.kind==='ram',L=Math.min(u.length,(e.size??e.gun.length)*2.2);
    if(t>=u.die)return;
    if(e.shield&&age<shieldLife(e.shield))field.add(u,e,e.shield,e.shield.local,e.shield.local,age,false);
    if(e.shield?.deflect||swallowed(u,e.hit.localB,e.t)||removed(u,e.hit.localB,t))return;
    transform(u,e.hit.localB,anchor);normal.copy(e.hit.normalB).applyQuaternion(u.rot);
    if(!ram){
      // Loose plating and sparks along the side that faced the blast.
      if(age>1.5||e.power<.2)return;
      w.onFlash?.('buffet',u,e.t,anchor);
      const k=(1-age/1.5)**2*e.power;
      dot(anchor,u.length*.09,gold,1.5*k);
      for(let i=0;i<(low?8:18);i++){
        const d=shards[(u.id*7+i)%shards.length];
        v.copy(d.dir).addScaledVector(normal,1.1).multiplyScalar(9+20*d.delay);
        a.copy(anchor).addScaledVector(d.dir,u.length*.1).addScaledVector(v,age);
        line(a,b.copy(a).addScaledVector(v,-.07),.13,i%3?gold:white,3.2*k,1);
        if(i%3===0)fragment(a,d,age,u.length*.004*d.power,true);
      }
      return;
    }
    const force=e.power*(e.scrape?.62:1);
    if(age<2.6){
      w.onFlash?.('ram',u,e.t,anchor);
      const k=(1-age/2.6)**2*force;
      dot(anchor,L*.2,white,3*k*Math.exp(-age*5));dot(anchor,L*(.24+.2*age),gold,1.5*k);
      flash(anchor,900*k*Math.min(1,L/60));
      // Sparks spray along the plating, away from the line of the blow.
      for(let i=0;i<(low?26:64);i++){
        const d=shards[(u.id*5+i)%shards.length],born=e.scrape?d.delay*1.5:d.delay*.45,dt=age-born;
        if(dt<0||dt>1.3)continue;
        v.copy(d.dir).addScaledVector(normal,.35-v.dot(normal)*.4).multiplyScalar(L*(.18+.4*d.power));
        a.copy(anchor).addScaledVector(v,dt*(1-.24*dt));b.copy(a).addScaledVector(v,-.055);
        line(a,b,.1+L*.0016,i%4?gold:white,4.6*(1-dt/1.3)**2*force,1);
      }
    }
    // Torn plates tumble away, and the wound keeps burning.
    for(let i=0;i<(low?9:22);i++){
      const d=shards[(u.id*3+i)%shards.length];
      if(age>7)break;
      v.copy(d.dir).addScaledVector(normal,.8).multiplyScalar(L*(.05+.1*d.power));
      fragment(a.copy(anchor).addScaledVector(v,age),d,age,L*.011*d.power*(1-smoothstep(age,5,7)),age<2.5);
    }
    const burn=Math.exp(-age*.2)*(1-smoothstep(age,10,14))*force;
    dot(anchor,L*.085,ember,burn*(1.5+.4*Math.sin(13*age)),1,(age*.41)%1,u.id%107);
    for(let i=0;i<(low?4:9);i++){
      const d=shards[(u.id+i)%shards.length],q=(age*.37+d.delay*1.6)%1;
      a.copy(anchor).addScaledVector(normal,L*q*.2).addScaledVector(d.dir,L*(.02+.09*q));
      dot(a,L*(.04+q*.11),i%3?soot:ember,burn*(i%3?1:(1-q)*1.3),i%3?7:1,q,d.spin);
    }
  }
  // Two sections of wreckage, or a small one against a hull. Cold metal: a
  // short spray of sparks, a puff of dust and a few plates that come loose.
  function clash(c,t,low){
    const age=t-c.t,S=c.size,k=c.power;
    if(age>5)return;
    anchor.copy(c.at).addScaledVector(c.drift,age);
    w.onFlash?.('crunch',c.a,c.t,anchor);
    if(!bounds.visible(anchor,S*4))return;
    const id=Math.floor(c.t*97)%shards.length;
    if(age<.5){
      const q=(1-age/.5)**2*k;
      dot(anchor,S*.5,white,2.2*q);dot(anchor,S*1.1,gold,.9*q,6);flash(anchor,S*S*1.6*q);
    }
    for(let i=0;i<(low?8:24)&&age<1.5;i++){
      const d=shards[(id+i)%shards.length],dt=age-d.delay*.2;
      if(dt<=0)continue;
      // Along the plane where they meet.
      v.copy(d.dir).addScaledVector(c.normal,-.8*d.dir.dot(c.normal)).multiplyScalar(S*(1.1+1.5*d.power));
      a.copy(anchor).addScaledVector(v,dt*(1-.2*dt));b.copy(a).addScaledVector(v,-.05);
      line(a,b,.08+S*.008,i%3?gold:white,4*(1-age/1.5)**2*(.4+k),1);
    }
    for(let i=0;i<(low?3:7);i++){
      const d=shards[(id+i*3)%shards.length],q=age/5;
      a.copy(anchor).addScaledVector(d.dir,S*(.5+q*2.4));
      dot(a,S*(.25+q*.9)*d.power,soot,.5*(1-q)*(.4+k),7,q,d.spin);
      if(i%2)fragment(a.addScaledVector(d.dir,S*q*3),d,age,S*.05*d.power*(1-q),age<1);
    }
  }
  // Fire and sparks trail from a ship that no longer answers its helm.
  const past=vec();
  function runaway({a:u,from,to},t,low){
    const q=(t-from)/(to-from),L=u.length,n=low?8:18;
    onHull(u,-.3,.03,0,a);past.copy(u.vel).multiplyScalar(-1);
    for(let i=0;i<n;i++){
      const d=shards[(u.id+i*3)%shards.length],s=(t*.8+d.delay*2.1+i/n)%1;
      b.copy(a).addScaledVector(past,s*1.5).addScaledVector(d.dir,L*(.03+.16*s));
      dot(b,L*(.045+.13*s),i%2?soot:ember,(i%2?.9:1.5*(1-s))*Math.min(1,q*5),i%2?7:1,s,d.spin);
    }
    for(let i=0;i<5;i++){
      const d=shards[(u.id+i)%shards.length],beat=(t*1.7+d.delay*3)%1;
      if(beat>.3)continue;
      onHull(u,d.dir.x*.6,.05,d.dir.z*.2,b);
      dot(b,L*.09*(1+beat),white,2.4*(1-beat/.3),1,beat*3,d.spin);
    }
  }
  function fire(e,t,low){
    const c=e.gun.f.color,dur=e.end-e.t,age=t-e.t,q=age/dur,impact=t-e.end;
    const laser=e.kind==='lance',rocket=e.kind==='missile',bolt=e.kind==='bolt';
    const rail=e.kind==='rail',flak=e.kind==='flak',ion=e.kind==='ion',plasma=e.kind==='plasma';
    const scale=e.kill?1.64:bolt?.64:rocket?1.34:rail?1.14:1;
    const aim=e.target;
    start.copy(e.hit.launch).addScaledVector(e.hit.twin,e.side);aimAt(e,t,end);
    if(e.shield?.deflect){if(e.kind==='shard')pins(e,t);if(e.kind==='prism')sweep(e,t);}
    if(e.shield)ricochet(e,t,low,laser&&e.shield.deflect);
    if(heavy.has(e.kind)){big.fire(e,t,low,start,end);return;}
    if(rocket&&impact<1.6){
      const count=low?18:32;
      for(let j=0;j<missileCount(e);j++){
        const f=q-j*missileSpacing;
        if(f<0)break;
        missilePosition(e,start,end,Math.min(f,1),a,j);
        if(f<1){dot(a,4.27,gold,2.77);dot(a,1.53,white,4.1);}
        else if(f<1.18){
          const burst=e.shotDown?1.7:1;
          dot(end,(6+14*(f-1))*burst,white,(1.18-f)*12,1,(f-1)*6,j+aim.id);
          if(e.shotDown)dot(end,(9+18*(f-1)),gold,(1.18-f)*10,6);
        }
        for(let i=1;i<=count;i++){
          const frac=f-i*.483/count;
          if(frac<0)break;
          if(frac>1)continue;
          missilePosition(e,start,end,frac,b,j);
          const u=i/count;
          line(a,b,.72+u*1.72,smoke,(1-u)*.74);
          if(i%2===0)dot(b,1.63+3.16*u,smoke,.64,7,u,e.bias*72+i+j);
          a.copy(b);
        }
      }
    }
    // The rest of a salvo that is stopped on its way gets there too.
    if(impact<(e.paced?(burstCount(e)-1)*burstSpacing(e)*dur:0)) {
      if(laser){
        muzzle(e,t,start,e.side);
        const power=Math.min(1,age*14,-impact*14)*(.86+.14*Math.sin(age*87));
        line(start,end,.72*scale,c,power*1.25);
        line(start,end,.34*scale,c,power*4.4);
        line(start,end,.11*scale,white,power*1.65);
        dot(start,7.2*scale,c,power*1.65);dot(start,3.4*scale,white,power*1.4);
        dot(end,7*scale,white,power*2.35);
        if(!e.shield?.deflect)dot(end,18*scale,gold,power*1.55,6);
        for(let i=0;i<(e.shield?.deflect?0:8);i++){
          const phase=(age*3.1+i*.127)%1;
          a.copy(end).addScaledVector(shards[i].dir,phase*18*scale);
          b.copy(a).addScaledVector(shards[i].dir,-2.83);
          line(a,b,.12,gold,2*(1-phase),1);
        }
        flash(end,240*power);
      }else if(rocket){
        if(age<.32)dot(start,7,white,1.85*(1-age/.32),1,age*3,e.gun.id);
      }else if(e.field){
        a.lerpVectors(start,end,q);b.lerpVectors(start,end,Math.max(0,q-.073));
        line(a,b,1.08,lilac,.92,1);
        dot(a,12,lilac,2.1,5,age,aim.id);dot(a,5,ice,1.74,2);
        for(let i=0;i<15;i++){
          const d=shards[i];
          prev.lerpVectors(a,b,(age*1.6+d.delay)%1).addScaledVector(d.dir,8);
          dot(prev,1.39,lilac,1.2);
        }
      }else if(ion||plasma){
        a.lerpVectors(start,end,q);b.lerpVectors(start,end,Math.max(0,q-.049));
        line(a,b,ion?.61:.3,c,1.8,1);
        dot(a,ion?6.6:2.4,c,1.49);
        dot(a,ion?9:3.1,c,1.68,5,age,e.bias);
      }else{
        const count=burstCount(e);
        for(let i=0;i<count;i++){
          const frac=q-i*burstSpacing(e);
          if(frac<0||frac>1)continue;
          const barrel=prev.copy(e.hit.launch).addScaledVector(e.hit.twin,barrelSide(e,i));
          a.lerpVectors(barrel,end,frac);b.lerpVectors(barrel,end,Math.max(0,frac-(rail?.154:bolt?.047:.039)));
          line(a,b,(rail?.42:.31)*scale,rail?white:c,rail?5.4:4.7,1);
          dot(a,(rail?2.45:.73)*scale,white,1.96);
        }
        if(age<.19){
          dot(start,(rail?13:6)*scale,gold,2.12);
          if(e.broadside){
            const f=age/.19;
            axis.subVectors(end,start).normalize();
            b.copy(start).addScaledVector(axis,e.gun.length*(.037+f*.092));
            line(start,b,e.gun.length*.042,gold,6*(1-f),1);
            dot(start,e.gun.length*.047,white,3*(1-f),1,f,e.gun.id);
            dot(start,e.gun.length*.14,white,1.66*(1-f),6);
          }
          if(rail)dot(start,36,white,1.21,6);
          flash(start,e.broadside?460:rail?210:26);
        }
      }
    }
    if(e.shield?.deflect)return;
    if(flak&&impact>=0&&impact<1.6){
      const u=impact/1.6;
      for(let j=0;j<16;j++){
        const d=shards[j+(aim.k??0)];
        const sec=impact-d.delay;
        if(sec<0)continue;
        a.copy(end).addScaledVector(d.dir,24);
        dot(a,4+sec*4,soot,1,7,u,d.spin);
        if(sec<.29)dot(a,5,white,2.75*(1-sec/.29),1,sec*3.2,d.spin);
        b.copy(a).addScaledVector(d.dir,sec*26);line(a,b,.085,gold,1-u,1);
      }
    }else if(impact>=0&&impact<.93){
      const u=impact/.93;
      const power=(1-u)**2;
      dot(end,8*scale,ion?ice:gold,2.14*power);
      if(!ion)dot(end,(3+7*u)*scale,white,1.75*power,1,u,aim.id);
      if(rail||rocket)dot(end,21*scale,white,power,6);
      if(ion||bolt)dot(end,scale*(9+14*u),aim.f.color,power*.94,4,Math.sqrt(u));
      if(!bolt)flash(end,260*scale*power);
    }
  }
  function scorch(e,t){
    const u=e.target,age=t-e.end;
    if(t>u.die||e.kind==='flak'||e.kind==='arc')return;
    const size=e.kind==='bolt'||e.kind==='swarm'?.55:e.kind==='driver'?1.9:e.kind==='missile'?1.45:1;
    transform(u,e.hit.localB,anchor);
    normal.copy(e.hit.normalB).applyQuaternion(u.rot);
    anchor.addScaledVector(normal,.12);
    const x=e.hit.localB.x;
    if(x<-.25&&age<3.1){
      axis.set(-1,0,0).applyQuaternion(u.rot).addScaledVector(normal,.52);
      const power=1-age/3.1;
      for(let j=0;j<8;j++){
        const d=shards[j+u.id%140],q=(age*1.54+d.delay*2)%1;
        a.copy(anchor).addScaledVector(axis,q*14*size).addScaledVector(d.dir,q*4);
        b.copy(a).addScaledVector(axis,-1.7);
        line(a,b,.56,ice,power*(1-q)*3.2,1);
      }
    }else if(x>.19&&age<1.6){
      for(let j=0;j<4;j++){
        const dt=age-j*.22;if(dt<0||dt>.85)continue;
        axis.set(-1,0,0).applyQuaternion(u.rot);
        a.copy(anchor).addScaledVector(axis,j*u.length*.027).addScaledVector(normal,dt*2);
        dot(a,(1.6+dt*4)*size,white,2.5*(1-dt/.85),1,dt/.85,u.id+j);
      }
    }
    if(e.kind==='ion'||e.kind==='vortex'||(e.kind==='plasma'&&Math.abs(x)<.1)){
      for(let j=0;j<6&&age<1.46;j++){
        prev.copy(anchor);
        for(let k=1;k<=8;k++){
          a.copy(anchor).addScaledVector(shards[j].dir,k*3.8).addScaledVector(shards[(k+j+Math.floor(age*22))%73].dir,2.3);
          line(prev,a,.091,ice,(1.46-age)*2.1);prev.copy(a);
        }
      }
      return;
    }
    const heat=Math.exp(-age*.59);
    if(e.kind==='lance'){
      transform(u,e.hit.local,b);
      line(b,anchor,.59,ember,heat*2.2);
      for(let i=0;i<6;i++){
        a.lerpVectors(b,anchor,i/5);dot(a,1.4,ember,heat*1.86);
      }
    }
    dot(anchor,2.2*size,red,heat*2.5);
    for(let i=0;i<6;i++){
      const d=shards[(i+u.id)%105];
      a.copy(anchor).addScaledVector(normal,age*size*(.6+i*.29)).addScaledVector(d.dir,age*.48);
      dot(a,(1+Math.sqrt(age)*2.42)*size,soot,1,7,age/7.5,d.spin);
      if(i<3)dot(a,2*size,white,heat*.69,1,(age*.7+d.delay)%.75,d.spin);
    }
    if(age>1.92)return;
    for(let i=0;i<(e.kind==='bolt'?6:23);i++){
      const d=shards[(u.id+i)%shards.length];
      v.copy(d.dir);
      if(v.dot(normal)<0)v.reflect(normal);
      v.addScaledVector(normal,.15);
      a.copy(anchor).addScaledVector(v,age*26*d.power*size);b.copy(a).addScaledVector(v,-1.23*size);
      line(a,b,.085*size,i%3?gold:white,heat*2.7*(1-age/1.92),1);
    }
  }
  // ---- the holes in a hull that still fights (wounds.js) -------------------------
  // The newest burn the most: a short flame, smoke that drifts aft and now and then a
  // spray of sparks. Older ones only glow. A phone draws fewer.
  const fume=new T.Color(.1,.1,.108),lit=new T.Color(.42,.15,.05),puff=new T.Color(),tongue=new T.Color(1,.62,.3);
  function seat(u,site,lift=0){
    normal.copy(site.n).applyQuaternion(u.rot);
    return anchor.copy(site.p).addScaledVector(site.n,lift).multiplyScalar(u.length).applyQuaternion(u.rot).add(u.pos);
  }
  function ablaze(u,t,low){
    const list=u.model?.sites?.[(u.dent??0)%looks];
    if(!list||!bounds.visible(u.pos,u.length*.8))return;
    axis.set(-1,0,0).applyQuaternion(u.rot);
    // The worse it is, the more of them burn.
    const most=(low?2:3)+(u.wear>.45)+(u.wear>.7);let left=most;
    for(let i=holes-1;i>=0&&left;i--){
      const site=list[i],R=site.r*opening(i,u.wear)*u.length;
      if(R<u.length*.006||removed(u,site.p,t))continue;
      const seed=u.id*7+i*13,fierce=left--===most?1.15:.72,own=shards[seed%shards.length];
      seat(u,site,site.r*.1);
      const flick=.8+.2*Math.sin(t*9.1+seed)*Math.sin(t*5.3+seed*2);
      dot(anchor,R*1.5,ember,.34*flick*fierce,3,0,own.spin);
      for(let j=0;j<(low?2:3);j++){
        const d=shards[(seed+j*5)%shards.length],q=(t*(.72+.3*d.delay)+j/3+d.delay)%1;
        a.copy(anchor).addScaledVector(normal,R*(.05+1.15*q)*fierce).addScaledVector(axis,R*.7*q*q).addScaledVector(d.dir,R*.3*q);
        dot(a,R*(.5+.45*q)*fierce,tongue,.95*(1-q)*Math.min(1,q*6),1,q,d.spin);
      }
      for(let j=0;j<(low?3:5);j++){
        const d=shards[(seed+31+j*3)%shards.length],q=(t*.21+j/(low?3:5)+own.delay)%1;
        a.copy(anchor).addScaledVector(normal,R*(.6+2.2*q)).addScaledVector(axis,R*5.5*q*(.3+q)).addScaledVector(d.dir,R*.7*q);
        dot(a,R*(.5+1.9*q)*(.6+.4*fierce),puff.copy(lit).lerp(fume,Math.min(1,q*3.2)),1,7,1-(1-q)*Math.min(1,q*7),d.spin);
      }
      // A spray of sparks, every few seconds and at a time of its own.
      const beat=3.1+own.delay*2.3,since=(t+own.spin)%beat,sway=Math.floor((t+own.spin)/beat);
      if(since<.75)for(let j=0;j<(low?3:6);j++){
        const d=shards[(seed+sway*17+j)%shards.length],q=since/.75;
        v.copy(d.dir);if(v.dot(normal)<0)v.reflect(normal);v.addScaledVector(normal,.5);
        a.copy(anchor).addScaledVector(v,R*3.4*d.power*Math.sqrt(q));b.copy(a).addScaledVector(v,-R*.5*(1-q));
        line(a,b,Math.max(.05,R*.035),j%3?gold:white,2.6*(1-q)**2,1);
      }
    }
  }
  // The moment a hole is blown: a blast from inside, sparks, and the plating that was
  // there tumbles away from the ship.
  const aloft=5.5;
  function blast(u,{t:at,i},t,low){
    const site=u.model?.sites?.[(u.dent??0)%looks][i],age=t-at;
    if(!site?.r||removed(u,site.p,t))return;
    const R=site.r*u.length;seat(u,site,site.r*.3);
    if(age<1.3){
      const q=age/1.3,power=(1-q)**2;
      dot(anchor,R*(.8+1.9*Math.sqrt(q)),white,2.1*power,1,q,u.id+i);
      dot(anchor,R*3.4*(1-q*.5),gold,1.5*Math.exp(-age*7),6);
      flash(anchor,R*R*9*power);
      for(let j=0;j<(low?6:12);j++){
        const d=shards[(u.id*5+i*11+j)%shards.length];
        v.copy(d.dir);if(v.dot(normal)<0)v.reflect(normal);v.addScaledVector(normal,.45);
        a.copy(anchor).addScaledVector(v,R*5.5*d.power*Math.sqrt(q));b.copy(a).addScaledVector(v,-R*(.25+.7*power));
        line(a,b,Math.max(.06,R*.04),j%3?gold:white,4*power,1);
      }
    }
    for(let j=0;j<(low?4:7);j++){
      const d=shards[(u.id*5+i*19+j+40)%shards.length];
      v.copy(d.dir).multiplyScalar(.6).addScaledVector(normal,.9);
      a.copy(anchor).addScaledVector(v,R*(.3+2.1*d.power*age));
      fragment(a,d,age*3,R*.085*(.6+d.power)*(1-smoothstep(age,aloft*.6,aloft)),true);
      if(age<1.6)dot(a,R*.13,ember,1.8*(1-age/1.6));
    }
  }
  const kit={dot,line,fragment,flash,onHull};
  function arrival(u,t){
    const leaving=t>u.depart-1.15;
    const age=t-(leaving?u.depart:u.arrive),L=u.length,c=u.f.color;
    if(age< -1.15||age>2.8)return;
    axis.set(1,0,0).applyQuaternion(u.rot);
    onHull(u,-.28,0,0,anchor);
    const flare=Math.exp(-Math.abs(age)*4.5);
    if(age<0){
      const pre=1-smoothstep(-age,0,1.16);
      dot(anchor,L*(.039+pre*.25),c,.87*pre);
      dot(anchor,L*.72,c,pre*.65,6);
    }
    if(age>=-warpDuration&&age<1.06){
      a.copy(u.pos).addScaledVector(axis,warpOffset(u,t));
      const d=1-smoothstep(age,.1,1.06);
      for(let j=0;j<(u.rank>=3?22:6);j++){
        const s=shards[u.id%81+j];
        b.copy(a).addScaledVector(s.dir,L*.29).addScaledVector(axis,-L*(.04+s.delay*.59));
        prev.copy(b).addScaledVector(axis,-d*(176+L*2.35)*s.power);
        line(b,prev,.26+L*.0054,c,2.56*d,1);
      }
    }
    if(age>-.2){
      dot(anchor,L*.69,white,flare*4.8);dot(anchor,L*1.93,c,flare*2.25,6);
      const shock=clamp((age+.19)/2.98,0,1);
      dot(anchor,L*(.27+Math.sqrt(shock)*.72),c,.79*(1-shock)**3,5,shock,u.id);
      if(u.rank>=2&&age<1.43)dot(anchor,L*(.2+Math.sqrt(Math.max(0,age+.18))*.83),white,
        1.66*(1-shock)**4,2);
      flash(anchor,flare*L*L*.17);
      if(!leaving)w.onFlash?.('warp',u,u.arrive,anchor);
      for(let i=0;i<9;i++){
        const s=shards[i+u.id%154];a.copy(anchor).addScaledVector(s.dir,L*(.23+shock*.7));
        dot(a,L*(.09+shock*.19),c,.22,7,shock,s.spin);
      }
    }
  }
  function failures(u,t,low){
    const {guns,shield,drive,command}=u.systems,L=u.length;
    for(const zone of [guns,shield,drive,command]){
      if(!zone.hits.length||t<zone.hits[0].end)continue;
      const down=t>=zone.down,age=t-(down?zone.down:zone.hits[0].end);
      const hit=zone.hits[down?1:0].hit;
      if(!hit||removed(u,hit.localB,t))continue;
      transform(u,hit.localB,anchor);
      const heat=(down?1:.46)*Math.exp(-age*.105),seed=u.id%107;
      if(heat>.03){
        dot(anchor,L*.064,ember,heat*(1.3+.39*Math.sin(13*age)),1,(age*.39)%1,seed);
        for(let i=0;i<(low?3:6);i++){
          const d=shards[i+seed],q=(age*.53+d.delay*2)%1;
          a.copy(anchor).addScaledVector(d.dir,L*.12*q);a.y+=L*q*.121;
          dot(a,L*(.031+q*.079),soot,heat,7,q,d.spin);
        }
      }
      if(!down)continue;
      if(zone===guns&&age<3.6){
        for(const [i,pivot] of u.model.pivots.entries()){
          const dt=age-.27*i;
          if(dt<0||dt>1.59||removed(u,pivot,t))continue;
          transform(u,pivot,a);
          dot(a,L*(.054+.042*dt),gold,2.4*(1-dt/1.59)**2,1,dt/1.59,seed+i);
          b.copy(a).addScaledVector(axis.set(0,Math.sign(pivot.y),0).applyQuaternion(u.rot),L*.1*dt);
          line(a,b,.38,ember,1.8-dt,1);
        }
      }else if(zone===drive&&age<19){
        axis.set(-1,0,0).applyQuaternion(u.rot);
        for(const [i,port] of u.engines.entries()){
          const portSeed=shards[seed+i];
          const noise=.5+.5*Math.sin((9+portSeed.spin)*age+i*4.3+2*Math.sin(age*7.7));
          const decay=Math.exp(-age*.28),power=noise**4*decay;
          onHull(u,port.x,port.y,port.z,a);
          // A failing nozzle spits sideways in separate, rapidly cooling
          // jets. A long axial plume would read as powered acceleration.
          dot(a,L*port.size*.84,ember,(.37+power*1.8)*decay,1,(age*.94)%1,i);
          for(let j=0;j<(low?6:11);j++){
            const d=shards[seed+i*11+j],q=(age*(1.34+d.delay)+d.spin)%1;
            v.copy(axis).multiplyScalar(.066+d.delay*.2).addScaledVector(d.dir,.24);
            b.copy(a).addScaledVector(v,L*q).addScaledVector(portSeed.dir,L*q*q*.09);
            if(j%3===0)dot(b,L*(.023+q*.079),smoke,decay*(1-q)*1.24,7,q,d.spin);
            tangent.copy(b).addScaledVector(v,L*(.06+.21*power));
            const spark=(.38*decay+2.6*power)*(1-q);
            line(b,tangent,L*(j%3?.0018:.006),j%3?gold:ice,spark*2.4,1);
            if(j%3===0)dot(b,L*.023,ice,spark);
          }
        }
      }else if((zone===command||zone===shield)&&age<3.3){
        const c=zone===command?gold:ice;
        const fade=1-age/3.3;
        dot(anchor,L*.33,c,fade,4,Math.sqrt(1-fade));
        for(let j=0;j<5;j++){
          prev.copy(anchor);
          for(let k=1;k<=7;k++){
            const d=shards[(Math.floor(age*18)+j*13+k)%160];
            a.copy(anchor).addScaledVector(shards[j+seed].dir,L*k*.052).addScaledVector(d.dir,L*.035);
            line(prev,a,.16,c,fade*3);prev.copy(a);
          }
        }
      }
    }
  }
  const wish=demand(),gas=[0,1,2].map(()=>new T.Color()),jetWhite=new T.Color(.86,.94,1);
  for(const f of w.fleets)gas[f.family].copy(f.color).lerp(jetWhite,.55);
  // The realistic flames. Gas that meets no air spreads at once, so the plume
  // is a wide pale fan round a short hot heart. What it is made of differs:
  // rocket fuel with standing shocks, warm breath in gulps, a needle of ions.
  const plumes=[
    {reach:11,cone:.36,heart:new T.Color(1,.8,.56),body:new T.Color(.72,.82,1),wall:new T.Color(1,.3,.07)},
    {reach:9,cone:.52,heart:new T.Color(1,.68,.36),body:new T.Color(.92,.76,.56),wall:new T.Color(1,.34,.1)},
    {reach:16,cone:.066,heart:new T.Color(.93,.92,1),body:null,wall:null}];
  const pasts=[.25,.6,1.1],wishes=pasts.map(demand);
  function plume(u,jet,i,level,t,low){
    const {family}=u.f,{reach,cone,heart,body,wall}=plumes[family],k=u.length*jet.size,ions=family===2;
    // The throat stays hot for a while after the valve has closed.
    let heat=level;
    if(!low)pasts.forEach((past,j)=>{heat=Math.max(heat,burn(u,jet,i,t-past,wishes[j])*Math.exp(-past*1.9));});
    b.copy(a).addScaledVector(v,-k*(ions?.9:1));
    if(heat>.05)dot(b,k*(ions?1.9:1.5),wall??gas[2],heat*heat*(ions?1.1:1.7));
    if(level<.04)return;
    const flick=.92+.08*Math.sin(t*71+i*2.7),far=k*reach*(.4+.8*level)*flick,tint=body??gas[2];
    // From inside the mouth, so that the lips stand in front of the gas.
    b.copy(a).addScaledVector(v,-k*.6);
    const spread=far*cone+k*.7,mouth=k*(ions?.4:.8)/spread;
    line(b,origin.copy(a).addScaledVector(v,far),spread,tint,(ions?1.5:1.15)*level,2+mouth);
    line(b,origin.copy(a).addScaledVector(v,far*(ions?.8:.42)),spread*(ions?.4:.42),heart,2.6*level,2+Math.min(.95,mouth*1.5));
    dot(a,k*2.2,heart,.5*level);
    if(low)return;
    // Standing shocks in the hot gas of a rocket.
    if(family===0)for(let j=1;j<4;j++)dot(b.copy(a).addScaledVector(v,k*(.3+j*1.2)),k*(.9-.17*j),heart,level*1.3/j);
    // Loose gas, seen where it thins out.
    const puffs=[4,6,2][family],rate=family===1?2.6:4.2;
    for(let j=0;j<puffs;j++){
      const n=t*rate+i*.37,s=(j+n%1)/puffs;
      dot(b.copy(a).addScaledVector(v,far*(.12+s*1.05)),k*(.8+[4.4,5.4,1.2][family]*s),tint,level*(family===1?.7:.4)*(1-s)**2,3,0,i*3.1+Math.floor(n)-j);
    }
  }
  // Short, cold jets. Only hulls large enough on screen to show them.
  function steering(u,t,camera,low){
    const jets=u.model?.thrusters,L=u.length;
    if(!jets?.length||t>=u.systems?.drive.down||t<u.arrive+.6)return;
    // For the sync check: a sounded burn has to be lit on its own jet.
    if(w.onFlash&&u.rank>2)for(const {t:at,jet} of u.burnList??=burns(u))
      if(t>=at&&t<at+1&&burn(u,jet,jets.indexOf(jet),at,helm(u,at,wish))>.4)w.onFlash('rcs',u,at,jetPoint(u,jet,a));
    v.subVectors(u.pos,camera.position);
    if(v.lengthSq()>(L*(low?4:6)+36)**2||v.dot(gaze)<-L)return;
    helm(u,t,wish);
    if(real&&!low)pasts.forEach((past,j)=>helm(u,t-past,wishes[j]));
    const c=gas[u.f.family];
    for(const [i,jet] of jets.entries()){
      const level=burn(u,jet,i,t,wish);
      if(level<.04&&(!real||low)||severed(u,jet,t))continue;
      jetPoint(u,jet,a);v.set(jet.dx,jet.dy,jet.dz).applyQuaternion(u.rot);
      if(real){plume(u,jet,i,level,t,low);continue;}
      const k=L*jet.size,flick=.86+.14*Math.sin(t*61+i*2.7),far=k*(5.5+11*level)*flick;
      // A white core inside a cone of gas that spreads and thins out.
      line(a,b.copy(a).addScaledVector(v,far*.4),k*.72,jetWhite,2.5*level,1);
      line(a,b.copy(a).addScaledVector(v,far*.8),k*1.4,c,1.05*level,1);
      dot(a,k*1.8,jetWhite,2*level);dot(a,k*5,c,.4*level);
      const puffs=low?4:9;
      for(let j=1;j<=puffs;j++){
        const s=(j-1+(t*5+i*.37)%1)/puffs; // below one, or the power goes NaN
        dot(b.copy(a).addScaledVector(v,far*s),k*(1.1+5.2*s),c,.85*level*(1-s)**1.6);
      }
    }
  }
  // Drones from the repair ship fly to a hurt ship, crawl along its hull and
  // weld.
  const mendHot=new T.Color(.35,1,.55),from=vec(),to=vec();
  function weld(e,t){
    const u=e.to,m=e.from;
    if(t<e.t||t>e.until+.5||t>=u.die||t>=m.die)return;
    const age=t-e.t,green=mendHot;
    for(let i=0;i<6;i++){
      const go=smoothstep(age,i*.05,.55+i*.05)*(1-smoothstep(t,e.until-.15+i*.03,e.until+.4)),q=t*(.55+.07*i)+i*1.05;
      onHull(m,.28,.06,i%2?.03:-.03,a);
      onHull(u,.42*Math.sin(q*1.3+i),.085+.03*Math.sin(q*3),.13*Math.cos(q+i*2),b);
      from.lerpVectors(a,b,go);from.y+=Math.sin(go*Math.PI)*14;
      if(go<=0)continue;
      dot(from,3.2,green,1.8);dot(from,1.5,white,2.4);
      // The torch: a flicker of sparks where the drone touches the plating.
      if(go>.97){
        const spark=Math.sin(t*37+i*9)*.5+.5;
        onHull(u,.42*Math.sin(q*1.3+i),.045,.1*Math.cos(q+i*2),to);
        line(from,to,.5,green,1.6);dot(to,2.6+3*spark,white,2.6*spark);
        for(let k=0;k<3;k++){prev.set(Math.sin(t*61+k*2+i),1.2+Math.sin(t*53+k+i),Math.cos(t*47+k*3+i)).multiplyScalar(2+3*spark).add(to);line(to,prev,.35,gold,2*spark,1);}
      }
    }
  }
  function update(t,camera,height,low,xr) {
    // In XR this is a plain object, whose own direction would be +Z.
    gaze.set(0,0,-1).applyQuaternion(camera.quaternion);
    field.reset(low);rings.reset();
    lines.total=dots.total=clouds.total=fragments=0;
    lines.n=dots.n=clouds.n=debris.count=shockwave.radius=0;
    uniforms.height.value=height;
    for(const f of flashes)f.power=0;
    for(const s of spheres)s.visible=false;
    for(const field of w.wells){pull(field,t,xr);burnRim(field,t,low);}
    for(const hit of w.collisions)crash(hit,t);
    if(w.welds)for(const e of w.welds)weld(e,t);
    for(const e of w.impacts){
      if(e.t>t)break;
      if(t<e.t+14)struck(e,t,low);
    }
    if(w.crashes)for(const c of w.crashes){
      if(c.t>t)break;
      clash(c,t,low);
    }
    for(const m of w.rams)if(t>m.from&&t<m.to+.05)runaway(m,t,low);
    // What the ground of a battle looks like (src/fleet/terrain.js).
    w.terrain?.update(t,kit);
    for(const u of w.ships){
      const age=t-u.die;
      if(age>=0){detonate(u,age,low);continue;}
      if(t<u.arrive+2.8||t>=u.depart-1.15)arrival(u,t);
      if(t<u.arrive||t>=u.depart)continue;
      if(u.systems)failures(u,t,low);
      const gone=veiled(u,t);
      for(const at of u.reboots??[])if(t>=at&&t<at+rebootTime)field.reboot(u,t-at);
      const drive=u.wear>.5?sputter(u.wear,u.dent??0,t%600):1;
      if(!u.systems||t<u.systems.drive.down)for(const nozzle of u.engines){
        const {x,y,z,size}=nozzle;
        onHull(u,x,y,z,a);onHull(u,x-size*.71,y,z,b);
        const radius=u.length*size;
        if(gone<1){dot(a,radius*.6,u.f.color,.21*(1-gone)*drive);line(a,b,radius*.285,u.f.color,.45*(1-gone)*drive,1);}
      }
      // Nothing gives a cloaked ship away.
      if(gone>.5)continue;
      steering(u,t,camera,low);
      for(const e of u.strikes)scorch(e,t);
      if(u.wear>0)ablaze(u,t,low);
      for(const b of u.blown??[]){if(b.t>t)break;if(t<b.t+aloft)blast(u,b,t,low);}
      if(age> -5.3){
        const heat=1+age/5.3;
        for(let i=0;i<5;i++){
          const n=shards[(i+u.id)%shards.length];
          onHull(u,n.dir.x*.64,.059,n.dir.z*.19,a);
          dot(a,u.length*.054*heat,white,.77,1,(t*.44+n.spin)%1,n.spin);
        }
      }
    }
    for(const u of w.fighters){
      if(t<u.arrive||t>=u.depart)continue;
      const age=t-u.die;
      if(age>=0){detonate(u,age,low);continue;}
      const dist=camera.position.distanceToSquared(u.pos),gone=veiled(u,t);
      if(gone>.6)continue;
      onHull(u,-.447,.02,0,a);
      const c=u.f.color;
      dot(a,u.length*.276*(1-gone),c,1.54*(1-gone));
      if(gone>.05)continue;
      if(dist<2200){
        for(const e of u.engines){onHull(u,e.x,e.y,e.z,b);dot(b,.34,c,1.9);}
        // Fighters kick off the side they turn away from.
        // Only across the nose: the main engines do the rest.
        const whole=t>u.arrive+.15&&t<Math.min(u.die,u.depart)-.15;
        fly(u,t-.12,prev);fly(u,t+.12,tangent);
        tangent.add(prev).addScaledVector(u.pos,-2).divideScalar(.0144);
        prev.set(1,0,0).applyQuaternion(u.rot);tangent.addScaledVector(prev,-tangent.dot(prev));
        const pull=tangent.length();
        if(whole&&pull>14){
          tangent.divideScalar(-pull);
          const level=Math.min(1,(pull-14)/40)*(.6+.4*Math.sin(t*47+u.k*2));
          onHull(u,.3,0,0,prev);b.copy(prev).addScaledVector(tangent,1.1+1.3*level);
          line(prev,b,.13,jetWhite,2.2*level,1);
        }
      }
      if(dist>51000&&u.k%4!==0)continue;
      const n=low?1:3;
      trail.subVectors(a,u.pos);
      for(let i=1;i<=n;i++){
        fly(u,Math.max(u.arrive,t-i*.21/n),b).add(trail);
        line(a,b,.091,c,.55*(1-(i-1)/n),1/(n-i+1));a.copy(b);
      }
    }
    // A decoy burns bright, falls behind its craft and takes the shot.
    if(w.flares)for(const e of w.flares){
      const q=(t-e.end+flareTime)/flareTime;if(q<0||q>1.5)continue;
      fly(e.target,e.end-flareTime,a);fly(e.target,e.end,b).sub(e.miss);
      if(q<1){
        prev.lerpVectors(a,b,Math.max(0,q-.3));tangent.lerpVectors(a,b,q);
        line(prev,tangent,.34,gold,2.4,1);dot(tangent,3.1,gold,2.6);dot(tangent,1.25,white,4);
      }else dot(b,4+16*(q-1),gold,(1.5-q)*5,6);
    }
    // The last drones of a swarm strike 8.1 s after launch, and a field takes
    // another 2.35 s to come apart.
    for(let i=eventIndex(w.events,t-10.6);i<w.events.length;i++){
      const e=w.events[i];if(e.t>t)break;
      if(Math.max(e.end+(e.shield?.collapse?2.4:1.8),heavy.has(e.kind)?big.lasts(e):0)>=t&&fired(e))fire(e,t,low);
    }
    for(const e of w.heavy)if(veiled(e.gun,t)<.5)big.charge(e,t,low);
    sendDebris(debris.count);lines.upload();dots.upload();clouds.upload();
    field.upload();rings.upload();
    return flashes;
  }
  return {update,shockwave,dispose(){field.dispose();rings.dispose();lines.dispose();dots.dispose();clouds.dispose();scene.remove(debris,...spheres);ball.dispose();black.dispose();debris.dispose();debris.geometry.dispose();debris.material.dispose();}};
}
