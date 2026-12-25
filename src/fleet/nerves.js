import * as T from 'three';
import {random} from '../world.js';

// The battle brain, drawn as a net of nerves over the hull it runs. Thoughts
// travel along the threads and light up what they reach.
export function nerves(scene,ship){
  const r=random('nerves'),from=ship.model.geo.attributes.position,nodes=[],V=()=>new T.Vector3();
  // Points on the plating, none too close to another.
  for(let i=0;i<9000&&nodes.length<64;i++){
    const p=V().fromBufferAttribute(from,Math.floor(r()*from.count));
    if(Math.abs(p.x)<.5&&nodes.every(q=>q.distanceTo(p)>.062))nodes.push(p.multiplyScalar(1.03));
  }
  const pairs=new Map();
  nodes.forEach((p,i)=>{
    const near=nodes.map((q,j)=>[p.distanceTo(q),j]).filter(([d,j])=>j!==i&&d<.26).sort((a,b)=>a[0]-b[0]).slice(0,3);
    for(const [,j] of near)pairs.set(Math.min(i,j)*999+Math.max(i,j),[i,j]);
  });
  const pos=[],along=[],seed=[],group=new T.Group(),uniforms={time:{value:0},height:{value:800}};
  for(const [i,j] of pairs.values()){const s=r();pos.push(...nodes[i],...nodes[j]);along.push(0,1);seed.push(s,s);}
  const make=(data)=>{const g=new T.BufferGeometry();for(const [k,[a,n]] of Object.entries(data))g.setAttribute(k,new T.Float32BufferAttribute(a,n));return g;};
  const paint=(vertexShader,fragmentShader)=>new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,transparent:true,depthTest:false,depthWrite:false,blending:T.AdditiveBlending});
  const threads=new T.LineSegments(make({position:[pos,3],along:[along,1],seed:[seed,1]}),paint(`
attribute float along,seed;varying float a,s;
void main(){a=along;s=seed;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,`
uniform float time;varying float a,s;
void main(){
  float at=fract(time*(.32+.3*s)+s*7.)*2.2-.4,d=(a-at)*4.2;
  gl_FragColor=vec4(vec3(.1,.62,.42)*.5+vec3(.45,1.7,1.1)*2.4*exp(-d*d*3.),1.);
}`));
  const knots=new T.Points(make({position:[nodes.flatMap(p=>[...p]),3],seed:[nodes.map(()=>r()),1]}),paint(`
attribute float seed;uniform float time,height;varying float glow;
void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;
  glow=pow(max(0.,sin(time*(1.1+seed*1.4)+seed*40.)),6.);
  gl_PointSize=max(4.,length(modelMatrix[0].xyz)*(.022+.026*glow)*height*projectionMatrix[1][1]*.5/-p.z);
}`,`
varying float glow;
void main(){
  float d=length(gl_PointCoord*2.-1.);if(d>1.)discard;
  gl_FragColor=vec4(vec3(.35,1.5,1.)*(exp(-d*d*9.)*(.9+2.*glow)+.16*(1.-d)),1.);
}`));
  group.add(threads,knots);group.matrixAutoUpdate=false;
  for(const o of group.children){o.frustumCulled=false;o.renderOrder=12;}
  scene.add(group);
  const size=V();
  return {
    update(t,height){uniforms.time.value=t;uniforms.height.value=height;group.matrix.compose(ship.pos,ship.rot,size.setScalar(ship.length));group.matrixWorldNeedsUpdate=true;},
    dispose(){scene.remove(group);for(const o of group.children){o.geometry.dispose();o.material.dispose();}}
  };
}
