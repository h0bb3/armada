import * as T from 'three';

// Light drawn over a hull. It takes the real plating and leaves out the pieces
// that are not meant.
const vertex=`
attribute float zone;
uniform vec4 quat;uniform vec3 shift;uniform int mask[6];uniform float worn;
varying vec3 vN,vW;
vec3 turned(vec3 p,vec4 q){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
void main(){
  float code=zone<0.?-zone-1.:zone,tag=floor(code/4096.),area=code-tag*4096.;
  int id=max(int(tag)-1,0);
  if(zone<0.||area>31.5||((mask[id/30]>>(id%30))&1)==0){gl_Position=vec4(0.,0.,2.,1.);return;}
  vec3 p=position+normal*.0011;
  p.y+=sin(10.*position.x-.65)*.012*worn;
  p=turned(p,quat)+shift;
  vec4 world=modelMatrix*vec4(p,1.);
  vN=normalize(mat3(modelMatrix)*turned(normal,quat));vW=world.xyz;
  gl_Position=projectionMatrix*viewMatrix*world;
}`;
const fragment=`
uniform vec3 ink;uniform float power,fill;
varying vec3 vN,vW;
void main(){
  vec3 v=normalize(cameraPosition-vW);
  float edge=1.-abs(dot(normalize(vN),v));
  float rim=pow(clamp(edge,0.,1.),2.6);
  gl_FragColor=vec4(ink*(fill+rim)*power,1.);
}`;
const all=Array(6).fill((1<<30)-1),none=new T.Quaternion(),zero=new T.Vector3();
export function ghost(scene,through=false){
  const uniforms={quat:{value:none.clone()},shift:{value:zero.clone()},mask:{value:[...all]},worn:{value:0},
    ink:{value:new T.Color()},power:{value:0},fill:{value:.05}};
  const mesh=new T.Mesh(new T.BufferGeometry(),new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,uniforms,
    transparent:true,depthTest:!through,depthWrite:false,blending:T.AdditiveBlending}));
  mesh.frustumCulled=false;mesh.renderOrder=8;mesh.visible=false;scene.add(mesh);
  return {
    hide(){mesh.visible=false;},
    // part: {q,offset,ids} to draw one section.
    show(u,{color,power=1,fill=.05,part=null}){
      mesh.visible=power>.004;
      if(!mesh.visible)return;
      mesh.geometry=u.model.geo;
      mesh.position.copy(u.pos);mesh.quaternion.copy(u.rot);mesh.scale.setScalar(u.length);
      uniforms.quat.value.copy(part?part.q:none);uniforms.shift.value.copy(part?part.offset:zero);
      const mask=uniforms.mask.value;
      if(part){mask.fill(0);for(const i of part.ids)mask[Math.floor(i/30)]|=1<<i%30;}
      else for(let i=0;i<6;i++)mask[i]=all[i];
      uniforms.worn.value=part?1:0;
      uniforms.ink.value.set(color);uniforms.power.value=power;uniforms.fill.value=fill;
    }
  };
}
