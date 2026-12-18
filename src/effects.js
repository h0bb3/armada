import * as T from 'three';
import {vec,random,fly,onHull,clamp,smoothstep,eventIndex} from './world.js';
import {noiseCode} from './sky.js';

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
  if(k<.5){
    float flare=exp(-d*d*72.)*1.8+.35*exp(-d*d*9.);
    col=vInk*(flare+.185*exp(-abs(point.y)*49.-abs(point.x)*3.3));
  } else if(k<1.5){
    vec3 q=vec3(point*3.1,kind.z+life*3.4);
    float h=noise3(q*1.21)*.49+noise3(q*3.07)*.27+noise3(q*6.3)*.17+noise3(q*12.)*.07;
    float f=max(0.,1.-d+(h-.55)*1.6-life*.63);
    col=vInk*vec3(3.9*f,2.1*f*f,.98*f*f*f)*(1.-smoothstep(.65,1.,d));
  } else if(k<2.5){
    float ring=abs(d-.78);
    col=vInk*(exp(-ring*38.)*.69+exp(-ring*9.)*.13);
  } else if(k<3.5){
    vec3 p=vec3(point*5.,kind.z);
    float a=noise3(p)*.73+noise3(p*2.7)*.27;
    col=vInk*a*(1.-smoothstep(.03,.92,d));
  } else {
    float ring=abs(d-life*.82);
    vec2 g=point*15.;
    vec2 tri=abs(fract(vec2(g.x+g.y*.57,g.y*1.15))-.5);
    float grid=smoothstep(.43,.5,max(tri.x,tri.y));
    col=vInk*(exp(-ring*22.)*.64+.25*grid+.17)*(1.-smoothstep(.26,1.,d));
  }
  gl_FragColor=vec4(col,1.);
}`;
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
  return {fields,n:0,capacity,upload(){geo.instanceCount=this.n;
    for(const a of Object.values(fields)){
      a.clearUpdateRanges();a.addUpdateRange(0,this.n*a.itemSize);a.needsUpdate=true;
    }
  },dispose(){scene.remove(mesh);geo.dispose();material.dispose();}};
}

export function effects(scene,w,randomMap) {
  const uniforms={randomMap:{value:randomMap},height:{value:800}};
  const lines=stream(scene,{from:3,to:3,ink:3,props:2},ribbonVert,ribbonFrag,uniforms,7400);
  const dots=stream(scene,{center:3,ink:3,props:4},spriteVert,spriteFrag,uniforms,5900);
  function line(a,b,width,c,br=1,taper=0){
    if(lines.n>=lines.capacity)return;
    const i=lines.n++,f=lines.fields;
    f.from.setXYZ(i,a.x,a.y,a.z);f.to.setXYZ(i,b.x,b.y,b.z);
    f.props.setXY(i,width,taper);f.ink.setXYZ(i,br*c.r,br*c.g,br*c.b);
  }
  function dot(p,r,c,br=1,kind=0,age=0,id=0){
    if(dots.n>=dots.capacity || r<.0001)return;
    const i=dots.n++,f=dots.fields;
    f.center.setXYZ(i,p.x,p.y,p.z);f.props.setXYZW(i,r,kind,age,id);
    f.ink.setXYZ(i,br*c.r,br*c.g,br*c.b);
  }
  const white=new T.Color(1,.94,.81),gold=new T.Color(1,.39,.066),red=new T.Color(.86,.12,.02);
  const ice=new T.Color(.16,.58,1),smoke=new T.Color(.32,.33,.41);
  const start=vec(),end=vec(),a=vec(),b=vec(),v=vec(),trail=vec();
  const flashes=[{power:0,p:vec()},{power:0,p:vec()}];
  function flash(p,power){
    const slot=flashes[0].power<flashes[1].power?flashes[0]:flashes[1];
    if(power>slot.power){slot.power=power;slot.p.copy(p);}
  }
  const rng=random(w.seed+'/fragments');
  const shards=Array.from({length:187},()=>{
    const speed=rng.range(.06,.68);
    return {dir:vec(rng()-.5,rng()-.5,rng()-.5).normalize().multiplyScalar(speed),
      spin:rng()*6,power:rng.range(.45,1.52),delay:rng.range(0,.64)};
  });
  const debris=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({color:0x394252}),1300);
  debris.frustumCulled=false;scene.add(debris);
  const model=new T.Object3D();
  function detonate(u,age,low) {
    const p=u.pos,L=u.length,large=u.rank>0;
    const time=large?age:age*3.4;
    const f=clamp(time/4.6,0,1);
    const radius=L*(large?.34:1.04);
    const power=(1-f)**2;
    if(time<4.6){
      const size=radius*(.21+Math.sqrt(time)*.78);
      dot(p,size*2.28,gold,power*.89);
      dot(p,size,white,power*1.45,1,f,u.id);
      if(time<1.6){
        dot(p,radius*2.73*Math.sqrt(time+.01),white,(1-time/1.6)**2*.67,2);
        dot(p,radius*1.23,white,3*Math.exp(-time*4.3));
      }
      flash(p,power*radius*radius*2.9);
      const n=large?(low?14:27):4;
      for(let j=0;j<n;j++){
        const d=shards[(u.id+j)%shards.length];
        const sec=time-d.delay*(j?1.32:0);
        if(sec<0)continue;
        a.copy(p).addScaledVector(d.dir,radius*(.81+sec*.73));
        dot(a,size*.62*d.power,white,power,1,f,d.spin*5);
      }
    }
    const n=large?(low?49:124):8;
    for(let i=0;i<n;i++){
      const d=shards[(u.id+i)%shards.length];
      const sec=time-d.delay*.39;
      if(sec<0)continue;
      a.copy(p).addScaledVector(d.dir,radius*(.25+2.6*Math.log(1+sec*1.3)));
      if(time<3.3){
        b.copy(a).addScaledVector(d.dir,-radius*(.15+.21*power));
        line(a,b,large?.32:.12,i%3?gold:white,6.6*power,1);
        dot(a,(large?1.7:.62)*d.power,gold,2.6*power);
      }
      if(large&&debris.count<debris.instanceMatrix.count) {
        model.position.copy(a);model.rotation.set(sec*d.power,d.spin*sec,d.spin);
        const scale=radius*.015*d.power*(1-smoothstep(time,5,8));
        model.scale.set(scale*2.1,scale,.65*scale);model.updateMatrix();
        debris.setMatrixAt(debris.count++,model.matrix);
      }
    }
  }
  function missile(e,frac,p){
    p.lerpVectors(start,end,frac);
    const h=Math.sin(frac*Math.PI);
    p.y+=h*(e.bias*53+7*Math.sin(frac*10));
    p.z+=h*(e.side*38+5*Math.sin(frac*17));return p;
  }
  function fire(e,t,low){
    const c=e.gun.f.color,dur=e.end-e.t,age=t-e.t,q=age/dur,impact=t-e.end;
    const ray=e.kind==='ray',rocket=e.kind==='missile',bolt=e.kind==='bolt';
    const scale=e.kill?2.45:bolt?.44:rocket?1.46:1;
    const aim=e.target;
    onHull(e.gun,e.gun.rank?.17:.52,.064,e.side*.026,start);
    onHull(aim,e.at,.046+e.bias*.024,e.side*.082,end);
    if(impact<0) {
      if(ray){
        const power=Math.min(1,age*10,-impact*9)*(.93+.07*Math.sin(age*82));
        line(start,end,.49*scale,c,power*4.4);
        line(start,end,.12*scale,white,power*1.47);
        dot(start,5*scale,c,power*2.01);dot(end,6*scale,c,power*2.26);
      }else if(rocket){
        missile(e,q,a);dot(a,3.8,gold,2.6);dot(a,1.6,white,3.3);
        const count=low?10:21;
        for(let i=1;i<=count;i++){
          const frac=q-i*.0105*(low?2:1);
          if(frac<0)break;
          missile(e,frac,b);
          const u=i/count;
          line(a,b,.72+u*1.26,smoke,(1-u)*.58);
          dot(b,1.1+2.3*u,smoke,.54*(1-u),3,u,e.bias*72+i);
          a.copy(b);
        }
      } else {
        for(let i=0;i<(bolt?2:3);i++){
          const frac=q-i*.052;
          if(frac<0)continue;
          a.lerpVectors(start,end,frac);b.lerpVectors(start,end,Math.max(0,frac-.031));
          line(a,b,.38*scale,c,6,1);dot(a,1.36*scale,c,1.83);
        }
        if(age<.17)dot(start,4.2*scale,c,1.3);
      }
    }
    if(impact>=0 && impact<.69){
      const u=impact/.69;
      const power=(1-u)**2;
      dot(end,10*scale,gold,1.8*power);
      dot(end,(4+7*u)*scale,white,1.8*power,1,u,aim.id);
      dot(end,scale*(10+7*u),aim.f.color,power*.96,4,Math.sqrt(u));
      if(!bolt)flash(end,140*scale*power);
      for(let j=0;j<(bolt?3:9);j++){
        v.copy(shards[(aim.id+j)%shards.length].dir);
        a.copy(end).addScaledVector(v,impact*47*scale);b.copy(a).addScaledVector(v,-3.3);
        line(a,b,.16,gold,4*power,1);
      }
    }
  }
  function update(t,camera,height,low) {
    lines.n=dots.n=debris.count=0;
    uniforms.height.value=height;
    for(const f of flashes)f.power=0;
    for(const u of w.ships){
      const age=t-u.die;
      if(age>=0){if(age<8)detonate(u,age,low);continue;}
      for(const nozzle of u.engines){
        const {x,y,z,size}=nozzle;
        onHull(u,x,y,z,a);onHull(u,x-size*.83,y,z,b);
        const radius=u.length*size;
        dot(a,radius*.98,u.f.color,1.47);line(a,b,radius*.39,u.f.color,1.1,1);
      }
      if(age> -8){
        const heat=1+age/8;
        for(let i=0;i<6;i++){
          const n=shards[(i+u.id)%shards.length];
          onHull(u,n.dir.x*.74,.064,n.dir.z*.19,a);
          dot(a,u.length*.076*heat,white,.84,1,(t*.44+n.spin)%1,n.spin);
        }
      }
    }
    for(const u of w.fighters){
      const age=t-u.die;
      if(age>=0){if(age<1.3)detonate(u,age,low);continue;}
      const dist=camera.position.distanceToSquared(u.pos);
      onHull(u,-.447,.02,0,a);
      const c=u.f.color;
      dot(a,u.length*.37,c,2.61);
      if(dist<2600){
        for(const e of u.engines){onHull(u,e.x,e.y,e.z,b);dot(b,.55,c,2.9);}
      }
      const n=low?2:dist>88000?3:6;
      trail.subVectors(a,u.pos);
      for(let i=1;i<=n;i++){
        fly(u,t-i*.5/n,b).add(trail);
        line(a,b,.185,c,.95*(1-(i-1)/n),1/(n-i+1));a.copy(b);
      }
    }
    for(let i=eventIndex(w.events,t-6.6);i<w.events.length;i++){
      const e=w.events[i];if(e.t>t)break;
      if(e.end+.7>=t)fire(e,t,low);
    }
    debris.instanceMatrix.needsUpdate=true;lines.upload();dots.upload();
    return flashes;
  }
  return {update,dispose(){lines.dispose();dots.dispose();scene.remove(debris);debris.dispose();debris.geometry.dispose();debris.material.dispose();}};
}
