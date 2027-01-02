import * as T from 'three';

// The black hole below Heavy gravity. It has no connection to the weapons in
// w.wells. A small patch perpendicular to the sightline keeps the shadow round,
// even in free flight. Project the axis of the disc onto that patch.
const vertex=`
varying vec2 p;
varying float tilt,veil;
void main(){
  vec3 core=modelMatrix[3].xyz;
  vec3 sight=core-cameraPosition;
  float far=length(sight);
  sight=far>.001?sight/far:vec3(0.,0.,1.);
  vec3 axis=normalize(vec3(.5,.84,-.23));
  vec3 side=cross(sight,axis);
  if(dot(side,side)<.00001)side=cross(sight,vec3(0.,0.,1.));
  side=normalize(side);
  float slope=dot(sight,axis);
  tilt=sqrt(.015+.985*slope*slope);
  veil=smoothstep(115.,340.,far);
  p=position.xy;
  vec3 point=core+length(modelMatrix[0].xyz)*(side*p.x+cross(side,sight)*p.y);
  gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
}`;

// The back of the disc is bent up and over the shadow, and there is a fainter
// second image beneath. Hot lanes flow faster at the inner edge. Sample noise
// on a circle, so there is no seam where the gas completes an orbit.
const fragment=`
varying vec2 p;
varying float tilt,veil;
uniform sampler2D randomMap;
uniform float time;
float gas(vec2 v,float width){
  float r=max(length(v),.2);
  vec2 u=v/r;
  float a=time*.9,b=a*.41;
  vec2 s=mat2(cos(a),sin(a),-sin(a),cos(a))*u;
  vec2 f=mat2(cos(b),sin(b),-sin(b),cos(b))*u;
  // Where narrow lanes would flicker, keep the slower, broader currents.
  float flow=textureLod(randomMap,(f*2.1+vec2(r*4.3,25.))/256.,0.).r;
  float streak=textureLod(randomMap,(s*2.7+vec2(r*18.,0.))/256.,0.).r;
  streak=mix(streak,flow,smoothstep(.04,.13,width));
  float grit=textureLod(randomMap,(f*9.+vec2(0.,r*47.))/256.,0.).r;
  float body=smoothstep(1.13,1.58,r)*(1.-smoothstep(1.62,4.85,r));
  return body*(.16+.84*streak*streak+.51*mix(grit,.5,smoothstep(.017,.068,width)))*exp(-.88*abs(r-1.65));
}
void main(){
  float r=length(p);
  vec2 dir=p/max(.001,r);
  vec2 disc=vec2(p.x,p.y/tilt);
  vec2 warped=disc*max(0.,1.-1.08/max(.01,r*r));
  float front=gas(disc,fwidth(length(disc)));
  float back=gas(warped,fwidth(length(warped)));
  float rim=abs(r-1.);
  float shadow=1.-smoothstep(.97,1.03,r);
  float bend=smoothstep(-.075,.075,p.y);
  float stream=mix(front,back,bend)+.28*back*(1.-bend);
  // Looking down the axis there is no longer a near and a far half.
  stream=mix(stream,mix(front,back,.38),smoothstep(.35,.91,tilt));
  float shine=1.-.36*dir.x;
  vec3 colour=mix(vec3(.98,.33,.083),vec3(.27,.54,.91),smoothstep(.22,1.,-dir.x));
  float ring=exp(-rim*55.)+.18*exp(-rim*8.);
  float glow=.056*exp(-2.2*rim)+.031*exp(-abs(p.y)*2.-abs(p.x)*.46);
  vec3 light=colour*shine*(stream*.74+ring*.74+glow*(1.-shadow));
  float edge=veil*(1.-smoothstep(4.4,5.5,r));
  gl_FragColor=vec4(light,max(shadow,max(.7*exp(-rim*1.7),min(1.,stream*1.6))))*edge;
}`;
export function horizon(scene,noise){
  const uniforms={randomMap:{value:noise},time:{value:0}};
  const material=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,uniforms,
    transparent:true,premultipliedAlpha:true,depthWrite:false});
  const disc=new T.Mesh(new T.PlaneGeometry(11,11),material);
  disc.name='Heavy gravity';disc.position.set(214,-220,0);disc.scale.setScalar(54);
  disc.renderOrder=-1;scene.add(disc);
  return {
    draw(t){uniforms.time.value=t;},
    dispose(){scene.remove(disc);disc.geometry.dispose();material.dispose();}
  };
}
