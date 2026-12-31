import * as T from 'three';
import {vec,random} from '../world.js';
import {bake,bakeFrag,planetFrag,calmPlanet,skyCoord,skyLight} from '../sky.js';
import {heavens,orbit,flown,turned} from './systems.js';

// Draws what systems.js puts in the sky, alive: worlds that turn under their
// clouds, bands that stream past each other, moons that throw shadows, rings,
// gas that drifts, comets, pulsars and rocks. All of it is a function of time.
const craters=`
float pits(vec3 p){
  vec3 c=floor(p);float out_=0.;
  for(int i=0;i<8;i++){
    vec3 g=c+vec3(i&1,(i>>1)&1,(i>>2)&1);
    float a=noise3(g*7.13+3.),b=noise3(g*5.31+41.),e=noise3(g*3.77+19.);
    float r=.16+.3*a*b,l=length(p-g-(vec3(a,b,e)-.5)*.5)/r;
    if(l<1.5)out_+=r*(l<1.?1.6*(l*l-.8):.5*exp(-(l-1.)*7.));
  }
  return out_;
}
void main(){`;
// Land, clouds and detail as the film has them, and pits in the alpha channel.
const rock=planetFrag.replace('void main(){',craters).replace('high*.45+clouds*.55,1.);','high*.45+clouds*.55,clamp(.5+.55*pits(d*5.)+.4*pits(d*11.+9.)+.3*pits(d*23.+4.)+.25*(high-.5),0.,1.));');
if(!rock.includes('.55*pits'))throw Error('Planet shader has changed');

const vert=`varying vec3 ray;
void main(){ray=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);gl_Position=p.xyww;}`;
const frag=`
varying vec3 ray;
struct World{
  vec3 at,axis,air,ground,land,cloud,hot;
  mat3 tilt;
  float size,phase,turn,drift,flow,clouds,thin,ring,wide,cities,storm,aurora,corona,gas;
};
uniform sampler2D deepMap,rocky,gassy,randomMap;
uniform World near,other;
uniform vec4 moons[3];        // where, and radius, with the world at a distance of one
uniform float halo;uniform vec3 sun,starColor,comet,cometWay,pulsar,mist;
uniform float time,seed,deep,cometLight,beat,calm,veil;
uniform bool screenOutput;
`+skyCoord+`
// px is the angle that a pixel covers. The maps of the globes are read at the
// level that it gives, so that whatever lies outside a globe costs nothing: a
// slope between pixels can not be asked for inside a branch.
float px,globePx;
float level(float size,float z){return max(0.,log2(globePx*px/size)-.35*log2(max(z,.08)));}
vec2 across(vec2 d){d.x-=round(d.x);return d;}
vec3 hash33(vec3 p){
  p=fract(p*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yxz+33.33);
  return fract((p.xxy+p.yxx)*p.zyx);
}
float sq(float x){return x*x;}
float wave(vec2 p){return textureLod(randomMap,(p+.5)/256.,0.).r;}
vec3 stars(vec3 d,float k,float threshold,float scale){
  vec3 p=d*k+seed,c=floor(p),r=hash33(c);
  float f=length(fract(p)-.12-.76*r),v=smoothstep(threshold,1.,fract(98.32*r.x+65.53*r.y)),sz=scale*(.47+.5*r.z);
  return mix(vec3(.4,.72,1.3),vec3(1.,.75,.52),r.z)*v*(exp(-f*f/(sz*sz))*2.4+.064*exp(-f*f/(sz*sz*10.)));
}
// Dust in lanes, denser here and there. The clumps go round, the inner faster.
float rings(World w,vec3 v,float foot){
  float r=length(v),t=(r-1.24)*w.wide;
  if(t<0.||t>1.02)return 0.;
  float a=smoothstep(0.,.1,t)*(1.-smoothstep(.86,1.,t)),fine=1.-smoothstep(.0012,.008,foot*w.wide);
  a*=.5+.15*sin(21.*t+seed)+.09*sin(43.*t+seed)+fine*(.065*sin(109.*t+seed)+.045*sin(t*377.+sin(t*160.)*2.));
  a*=1.-.94*smoothstep(.49,.5,t)*(1.-smoothstep(.55,.559,t));
  a*=1.-.8*smoothstep(.74,.742,t)*(1.-smoothstep(.751,.754,t));
  return a*w.ring;
}
// Every ringlet keeps its own pace, or the clumps would wind up into a spiral.
float lane(vec3 m,float r,float n,float k){
  float i=floor(r*n),a=(i+.5)/n,turn=time*.09/(a*sqrt(a)),c=cos(turn),s=sin(turn);
  return wave(mat2(c,-s,s,c)*m.xz/r*k+i*17.+90.);
}
float clumps(World w,vec3 v){
  vec3 m=w.tilt*v;float r=length(m.xz);
  return .72+1.12*lane(m,r,19.,9.)*lane(m,r,43.,23.);
}
// The light of the star falls a little towards the eye, or most worlds would be
// black. Shadows use the same light.
vec3 light(vec3 at,float phase){return normalize(sun-at*phase+vec3(.04,.19,0.));}
float shaded(vec3 p,vec3 key,vec4 moon){
  vec3 v=moon.xyz-p;float a=dot(v,key);
  if(a<0.||moon.w<=0.)return 1.;
  return .08+.92*smoothstep(moon.w*.72,moon.w*1.22,length(v-key*a));
}
vec3 globe(vec3 col,vec3 d,World w,vec4 moonA,vec4 moonB){
  float q=dot(d,w.at);
  vec3 delta=d*q-w.at;float h=length(delta)/w.size,soft=px/w.size,far=100.;
  vec3 key=light(w.at,w.phase);
  if(q>0.&&h<3.){
    vec3 edge=delta/max(1e-5,h*w.size);
    float day=clamp(dot(edge,key)+.36,0.,1.),out_=max(0.,h-1.);
    col+=w.air*pow(day,.8)*(.36*exp(-abs(h-1.)*60.)+.07*exp(-out_*9.))*(1.-.8*w.thin)*(1.-w.corona);
    if(w.corona>0.){
      // Streamers of a star that lies behind.
      vec3 m=w.tilt*edge;float ang=atan(m.y,m.x);vec2 c=vec2(cos(ang),sin(ang));
      float s1=wave(c*5.+vec2(time*.03,seed)),s2=wave(c*13.-vec2(time*.05,3.)),s3=wave(c*31.+vec2(9.,time*.08));
      float reach=2.5+7.*(1.-s1*s1)+5.*s2;
      col+=w.air*(1.25*exp(-out_*34.)+(.2+.5*s2*s3+.26*s1)*exp(-out_*reach))*(.88+.12*sin(time*.21));
    }
  }
  float cover=clamp((1.-h)/soft+.5,0.,1.);
  if(q>0.&&cover>0.){
    float z=sqrt(max(0.,1.-min(1.,h*h))),lod=level(w.size,z);
    vec3 n=normalize(delta/w.size-d*z),m=w.tilt*n;
    vec2 uv=coord(m);
    far=q-z*w.size;
    float shade=dot(n,key),lit=smoothstep(-.16,.5,shade),diff=pow(max(shade,0.),.67),dark=1.-smoothstep(-.12,.14,shade);
    if(w.ring>0.){float s=-dot(n,w.axis)/dot(key,w.axis);if(s>0.)diff*=1.-.86*rings(w,n+key*s,.004);}
    vec3 p=w.at+n*w.size;
    diff*=shaded(p,key,moonA)*shaded(p,key,moonB);
    vec3 base,glow=vec3(0.);float shine=0.,cl;
    if(w.gas>.5){
      // Two copies of the bands slide with the wind at their latitude and take
      // turns, so that they stream for ever without being torn apart.
      float lat=m.y,wind=.034*sin(lat*17.+1.)+.022*sin(lat*39.)+.02*(wave(vec2(lat*60.,7.))-.5);
      float a=fract(w.flow),b=fract(w.flow+.5);
      vec2 u=uv+vec2(w.turn,0.);
      vec4 s=mix(textureLod(gassy,u+vec2(wind*(b-.5),0.),lod),textureLod(gassy,u+vec2(wind*(a-.5),0.),lod),1.-abs(2.*a-1.));
      vec3 sea=mix(w.ground,w.air,.2)*(.3+.6*s.b),pale=mix(w.ground,w.air,.55)*(.8+s.b);
      base=mix(mix(sea,pale,s.r),w.cloud,smoothstep(.1,1.,s.g)*.85);
      cl=s.g;
    }else{
      vec2 u=uv+vec2(w.turn,0.);
      vec4 s=textureLod(rocky,u,lod);
      // A step towards the light gives the slopes of the ground.
      vec3 kt=w.tilt*key;vec2 to=vec2(dot(normalize(vec3(-m.z,0.,m.x)+1e-5),kt),kt.y)*vec2(-.0016,.0021);
      float slope=(s.a-textureLod(rocky,u+to,lod).a)*(w.thin>0.?6.:2.6*s.r);
      vec2 cu=uv+vec2(w.drift,0.)+.006*vec2(sin(m.y*13.+time*.031),sin(uv.x*25.13+time*.023));
      cl=smoothstep(.12,1.,textureLod(rocky,cu,lod).g*w.clouds)*(1.-.8*w.thin);
      base=mix(w.ground*(.5+1.1*s.b),w.land*(.55+.9*s.b),w.thin>0.?.35+.65*s.r:s.r);
      base*=1.+clamp(slope,-.75,.9)*smoothstep(-.05,.2,shade)*(1.-cl);
      base=mix(base,w.cloud,cl*.94);
      shine=pow(max(0.,dot(reflect(-key,n),-d)),70.)*(.4+1.2*wave(uv*vec2(700.,350.)))*(1.-s.r)*(1.-cl)*(1.-w.thin)*(1.-step(.001,w.hot.r))*(1.-w.corona);
      if(w.hot.r>0.){
        // The glow moves slowly along the cracks.
        float swell=.55+.45*sin(time*.23+uv.x*31.4159+7.*s.b+uv.y*19.);
        glow+=w.hot*3.*smoothstep(.35,.68,s.b)*exp(-abs(s.g*.72+s.b*.55-.41)*70.)*(.35+.65*s.r)*(.35+.9*swell)*(1.-.75*cl);
      }
      if(w.cities>0.&&dark>0.){
        u.x=fract(u.x);float live=smoothstep(.45,.75,wave(u*vec2(80.,40.)+11.))*s.r;
        float dots=smoothstep(.74,.95,wave(u*vec2(900.,450.)))+.6*smoothstep(.7,.95,wave(u*vec2(430.,215.)+77.));
        glow+=vec3(1.,.66,.32)*live*dots*dark*w.cities*.55*(1.-.8*cl);
      }
    }
    if(w.storm>0.&&dark>0.){
      // Far off lightning inside the clouds of the dark side.
      vec2 g=vec2(fract(uv.x+w.turn),uv.y)*vec2(36.,18.),c=floor(g);
      float beatOf=time*.31+wave(c*3.7)*37.,tick=fract(beatOf);
      vec3 r=hash33(vec3(c,floor(beatOf)));
      vec2 off=g-c-.38-.24*r.yz;
      float flash=step(.9,r.x)*exp(-tick*13.)*(.6+.4*sin(tick*90.));
      glow+=mix(w.air,vec3(1.),.6)*flash*sq(max(0.,1.-dot(off,off)*7.))*dark*w.storm*(.5+cl)*.9;
    }
    base=mix(vec3(dot(base,vec3(.25,.6,.15))),base,.74);
    float atm=pow(1.-z,3.);
    vec3 thinAir=w.air*(1.-.85*w.thin)*(1.-w.corona);
    vec3 body=vec3(.002,.004,.011)+thinAir*.014+base*.012+base*(.66*diff+.036*lit)*calm+shine*starColor*.1*calm;
    body+=thinAir*(.05*lit*diff+atm*.62*(.04+lit))+glow+starColor*pow(1.-z,10.)*(.02+lit)*.9*(1.-w.thin)*(1.-w.corona);
    if(w.aurora>0.){
      // Curtains in an oval round each pole, where it is night.
      vec2 a=normalize(m.xz+1e-5);float wob=.05*wave(a*5.+time*.05)+.018*wave(a*21.-time*.09),up=abs(m.y)-.87-wob;
      float band=smoothstep(-.012,.004,up)*exp(-max(0.,up)*38.)*(.25+wave(a*70.+time*.12))*(.4+.8*wave(a*9.-time*.07));
      body+=mix(vec3(.16,.9,.55),vec3(.45,.35,.95),smoothstep(0.,.05,up))*band*dark*.2*w.aurora;
    }
    col=mix(col,body,cover);
  }
  if(w.ring>0.){
    float dist=dot(w.at,w.axis)/dot(d,w.axis);
    vec3 v=(d*dist-w.at)/w.size;float r=length(v);
    if(dist>0.&&dist<far&&r>1.2&&r<2.2){
      float s=dot(v,key),lightOn=s<0.?smoothstep(.94,1.06,length(v-s*key)):1.;
      vec3 c=mix(vec3(.62,.54,.46),w.air,.35)*(.045+lightOn*.36*calm*clumps(w,v));
      col=mix(col,c,rings(w,v,px/(w.size*max(.05,abs(dot(d,w.axis)))))*smoothstep(.017,.115,abs(dot(d,w.axis))));
    }
  }
  return col;
}
vec3 satellite(vec3 col,vec3 d,vec4 moon,float turn,World w,bool front){
  float dist=length(moon.xyz);vec3 at=moon.xyz/max(dist,1e-5);
  if(moon.w<=0.||(dist<1.)!=front)return col;
  float size=moon.w/dist,q=dot(d,at),soft=px/size;
  vec3 delta=d*q-at;float h=length(delta)/size;
  if(q<0.||h>1.+soft)return col;
  float z=sqrt(max(0.,1.-min(1.,h*h))),lod=level(size,z);
  vec3 n=normalize(delta/size-d*z);
  vec2 uv=coord(n)+vec2(turn,0.);
  vec4 s=textureLod(rocky,uv,lod);
  vec3 key=light(at,w.phase);
  float slope=s.a-textureLod(rocky,uv+vec2(-.003,.003)*sign(key.xy+1e-4),lod).a,shade=dot(n,key);
  // In the shadow of its world it goes dark.
  vec3 p=moon.xyz+n*moon.w-w.at;float a=dot(p,-key),inShade=a>0.?smoothstep(.93,1.05,length(p+key*a)/w.size):1.;
  vec3 body=vec3(.004,.005,.009)+vec3(.62,.57,.52)*pow(max(0.,shade),.8)*(.16+.5*s.b)*(1.+clamp(slope*5.,-.7,.9))*inShade*calm+w.air*.012*max(0.,dot(n,normalize(w.at-moon.xyz)));
  return mix(col,body,clamp((1.-h)/soft+.5,0.,1.));
}
void main(){
  vec3 d=normalize(ray);
  vec2 uv=coord(d),dx=across(dFdx(uv)),dy=across(dFdy(uv));
  px=length(fwidth(d))*.7;globePx=float(textureSize(rocky,0).x)/6.2832;
  // Nothing behind the near world has to be worked out where it stands.
  vec3 col=vec3(0.);
  float ahead=dot(d,near.at);bool open=ahead<0.||length(d*ahead-near.at)>near.size-px;
  if(open){
  // The gas is stirred and lit up slowly, here and there.
  vec2 stir=vec2(sin(d.y*7.+time*.05)+.6*sin(d.x*11.-time*.037),sin(d.x*8.+time*.043)+.6*sin(d.z*10.+time*.031))*vec2(.0022,.0034);
  vec3 bg=textureGrad(deepMap,uv+stir,dx,dy).rgb;
  bg=mix(vec3(dot(bg,vec3(.25,.45,.3))),bg,.66)*.74;
  float breath=1.+.22*sin(time*.11+d.x*5.+d.y*3.)*sin(time*.07+d.z*4.);
  col=vec3(.0012,.0023,.0054)+bg*bg*.48*deep*breath;
  col+=stars(d,156.,.74,.105)*.71+stars(d,395.,.84,.138)*.33+stars(d,78.,.87,.083)*1.24;
  float sd=length(d-sun);
  col+=starColor*starColor*(halo*(.008/(.012+sd*sd*3.)+.23*exp(-sd*12.))+3.*exp(-sd*87.));
  col+=starColor*5.8*(1.-smoothstep(.013,.015,sd));
  if(beat>0.){
    float r=length(d-pulsar);
    if(r<.4){
      // Two narrow beams sweep past. It is brightest when one points this way.
      vec3 e=normalize(cross(pulsar,vec3(.2,1.,.1))),f=cross(e,pulsar);
      float a=atan(dot(d,f),dot(d,e))-time*3.14159/beat,b=pow(abs(cos(a)),90.),pulse=pow(.5+.5*cos(time*6.28318/beat),6.);
      col+=vec3(.62,.78,1.)*((.35+1.2*pulse)*exp(-r*r*32000.)*3.+(.05+.16*pulse)*exp(-r*52.)+.055*b*exp(-r*13.)*smoothstep(.0,.02,r));
      // The shell it once threw off.
      float shell=r*9.+.5*wave(d.xy*70.+9.)+.35*wave(d.yz*160.);
      col+=mix(mist,vec3(.5,.55,1.),.4)*(.05*exp(-sq((shell-1.45)*3.2)))*(.6+.8*wave(d.zy*110.+time*.02));
    }
  }
  if(cometLight>0.){
    vec3 v=d-comet;float r=length(v);
    if(r<.75){
      vec3 away=comet-sun,dust=away-cometWay*.4;away=normalize(away-comet*dot(away,comet));dust=normalize(dust-comet*dot(dust,comet));
      float x=dot(v,away),y=length(v-away*x),x2=dot(v,dust),y2=length(v-dust*x2);
      float grain=.62+.7*wave(vec2(x*42.-time*.9,y*330.+3.))*wave(vec2(x*17.-time*.5,y*120.));
      float ion=smoothstep(-.004,.02,x)*exp(-x*7.)*exp(-sq(y/(.0025+max(0.,x)*.035)))*grain;
      float fan=smoothstep(-.004,.03,x2)*exp(-x2*9.)*exp(-sq(y2/(.004+max(0.,x2)*.13)));
      col+=cometLight*(vec3(.42,.72,1.)*ion*.3+vec3(1.,.86,.66)*fan*.13+vec3(.8,.95,1.)*(1.5*exp(-r*r*90000.)+.16*exp(-r*95.)));
    }
  }
    col=satellite(col,d,moons[2],time*.002,other,false);
  col=globe(col,d,other,moons[2],vec4(0.));
  col=satellite(col,d,moons[2],time*.002,other,true);
  col=satellite(col,d,moons[0],time*.0013,near,false);
  col=satellite(col,d,moons[1],.4+time*.001,near,false);
  }
  col=globe(col,d,near,moons[0],moons[1]);
  col=satellite(col,d,moons[1],.4+time*.001,near,true);
  col=satellite(col,d,moons[0],time*.0013,near,true);
  col*=veil;
  if(screenOutput)col=pow(col/(1.+col),vec3(.455));
  gl_FragColor=vec4(col,1.);
}`;

// Tumbling rocks in a long band. They are drawn round the eye like the sky.
const many=190;
const beltVert=`
attribute vec4 place;  // along the band, off it, distance, size
attribute vec4 roll;
uniform vec3 at,along,off;uniform float time;
varying vec3 n,world;varying float far;
void main(){
  float s=place.x+time*.0011/place.z;s=(fract(s*.5+.5)-.5)*2.;
  vec3 c=normalize(at+along*s*1.7+off*place.y)*place.z;
  float a=roll.w*time+roll.x*40.,k=cos(a),l=sin(a);vec3 u=normalize(roll.xyz-.5);
  vec3 p=position*vec3(1.,.62+.5*roll.y,.7+.4*roll.z);
  p=p*k+cross(u,p)*l+u*dot(u,p)*(1.-k);
  n=normal*k+cross(u,normal)*l+u*dot(u,normal)*(1.-k);
  far=place.z;world=c;
  float grow=smoothstep(1.,.86,abs(s));
  vec4 o=projectionMatrix*vec4(mat3(viewMatrix)*(c+p*place.w*grow),1.);
  gl_Position=o;
}`;
const beltFrag=`
varying vec3 n,world;varying float far;
uniform vec3 sun,starColor,mist;uniform float calm,veil;uniform bool screenOutput;
void main(){
  vec3 key=normalize(sun-normalize(world)*.95+vec3(0.,.2,0.)),m=normalize(n);
  vec3 c=vec3(.36,.31,.27)*starColor*max(0.,dot(m,key))*1.1*calm+vec3(.007,.008,.011)+mist*.035;
  c*=mix(1.,.45,smoothstep(1.,3.,far));
  c*=veil;
  if(screenOutput)c=pow(c/(1.+c),vec3(.455));
  gl_FragColor=vec4(c,1.);
}`;
function beltMesh(uniforms){
  const ball=new T.IcosahedronGeometry(1,1),p=ball.attributes.position,q=vec(),r=random('rocks');
  // The same corner lies in several triangles and has to move as one.
  const dent=v=>.78+.34*Math.abs(Math.sin(v.x*3.1+v.y*5.3)+Math.cos(v.z*4.7-v.x*2.2))*.7;
  for(let i=0;i<p.count;i++){q.fromBufferAttribute(p,i);q.multiplyScalar(dent(q));p.setXYZ(i,q.x,q.y,q.z);}
  ball.computeVertexNormals();
  const geo=new T.InstancedBufferGeometry();geo.setAttribute('position',p);geo.setAttribute('normal',ball.attributes.normal);geo.instanceCount=many;
  const place=new Float32Array(many*4),roll=new Float32Array(many*4),bell=()=>(r()+r()+r())/1.5-1;
  const rocks=Array.from({length:many},()=>{const far=1+2*Math.sqrt(r());return [r()*2-1,bell()*.17,far,.0022+.019*r()**4];}).sort((a,b)=>b[2]-a[2]);
  rocks.forEach((k,i)=>{place.set(k,i*4);roll.set([r(),r(),r(),(r()-.5)*.7],i*4);});
  geo.setAttribute('place',new T.InstancedBufferAttribute(place,4));geo.setAttribute('roll',new T.InstancedBufferAttribute(roll,4));
  const mesh=new T.Mesh(geo,new T.ShaderMaterial({uniforms,vertexShader:beltVert,fragmentShader:beltFrag,depthTest:false,depthWrite:false}));
  mesh.frustumCulled=false;mesh.renderOrder=-9999;return mesh;
}
const worldFields=w=>({at:w.at,axis:w.axis,air:w.air,ground:w.ground,land:w.land,cloud:w.cloud,hot:w.hot,tilt:w.tilt,size:w.size,phase:w.phase,turn:w.from,drift:0,flow:0,
  clouds:w.clouds,thin:w.thin,ring:w.ring,wide:w.wide,cities:w.cities,storm:w.storm,aurora:w.aurora,corona:w.corona,gas:w.gas});
// What the armour needs to know: the near world is the one that lights it from below.
export function lightOf(h){
  const w=h.worlds[0];
  const light=skyLight({planet:w.at,size:w.size,sun:h.sun,surface:w.ground,tint:w.air,cloud:w.cloud,mist:h.mist,dust:h.dust,haze:h.haze,starColor:h.star});
  // Less comes from one that shows its night.
  light.bounce.multiplyScalar(Math.min(1,.45+.75*w.phase));return light;
}
// The same light for ships that are drawn without the sky itself. seen turns a
// direction in the battle to one of the ship, and there is one mirror for each.
export function lightFor(renderer,randomMap,sky,wide,mirror,seen){
  const h=heavens(sky??{},wide),light=lightOf(h),near=h.worlds[0],v=value=>({value}),turn=(d,to)=>to(d.clone());
  const deep=bake(renderer,Object.fromEntries(Object.entries({randomMap,offset:h.offset,mist:h.mist,dust:h.dust,haze:h.haze,angle:h.angle,bands:0}).map(([k,x])=>[k,v(x)])),bakeFrag,512);
  const views=seen.map(to=>({planet:turn(near.at,to),around:mirror(renderer,{deepMap:v(deep.texture),sun:v(turn(h.sun,to)),starColor:v(h.star),planet:v(turn(near.at,to)),size:v(near.size),tint:v(near.air),surface:v(near.ground),cloud:v(near.cloud)})}));
  deep.dispose();
  return {...light,views,dispose(){for(const o of views)o.around.dispose();}};
}
// One sky for a renderer. What is baked belongs to the sector and is kept for as
// long as the battles are fought there.
export function firmament(renderer,randomMap,{small=false,screen=false,calm=.62,globe=2048}={}){
  let baked=null;
  const seedOf=sky=>sky?.seed??'shallows2';
  function kinds(sky){
    const h=heavens(sky??{}),given=bands=>Object.fromEntries(Object.entries({randomMap,offset:h.offset,mist:h.mist,dust:h.dust,haze:h.haze,angle:h.angle,bands}).map(([k,value])=>[k,{value}]));
    return {deep:()=>bake(renderer,given(0),bakeFrag,small?2048:4096),rocky:()=>bake(renderer,given(0),rock,globe),gassy:()=>bake(renderer,given(1),calmPlanet,globe)};
  }
  function bakeAll(sky){
    if(baked?.seed===seedOf(sky))return baked;
    free();const set={seed:seedOf(sky)};
    for(const [k,make] of Object.entries(kinds(sky)))set[k]=make();
    return baked=set;
  }
  // The same, but the page gets to answer in between.
  async function warm(sky,pause){
    if(baked?.seed===seedOf(sky))return;
    const set={seed:seedOf(sky)};
    for(const [k,make] of Object.entries(kinds(sky))){set[k]=make();await pause();}
    if(baked?.seed===set.seed){for(const k of ['deep','rocky','gassy'])set[k].dispose();return;}
    free();baked=set;
  }
  function free(){if(baked)for(const k of ['deep','rocky','gassy'])baked[k].dispose();baked=null;}
  function create(scene,sky,mirror,wide=false){
    const h=heavens(sky??{},wide),maps=bakeAll(sky),v=k=>({value:k}),[near,other]=h.worlds.map(worldFields),moons=h.moons.map(()=>new T.Vector4(0,0,0,0));
    const uniforms={deepMap:v(maps.deep.texture),rocky:v(maps.rocky.texture),gassy:v(maps.gassy.texture),randomMap:v(randomMap),near:v(near),other:v(other),moons:v(moons),
      sun:v(h.sun),starColor:v(h.star),mist:v(h.mist),comet:v(vec()),cometWay:v(h.comet?.way??vec(1,0,0)),cometLight:v(h.comet?1:0),pulsar:v(h.pulsar?.at??vec(0,1,0)),beat:v(h.pulsar?.beat??0),
      time:v(0),halo:v(h.halo),seed:v(h.seed),deep:v(h.deep),calm:v(calm),veil:v(1),screenOutput:v(screen)};
    const box=new T.Mesh(new T.BoxGeometry(2,2,2),new T.ShaderMaterial({uniforms,vertexShader:vert,fragmentShader:frag,side:T.BackSide,depthWrite:false,depthTest:false}));
    box.frustumCulled=false;box.renderOrder=-10000;scene.add(box);
    let belt=null;
    if(h.belt){
      const {at,along,off}=h.belt;
      belt=beltMesh({at:v(at),along:v(along),off:v(off),time:uniforms.time,sun:uniforms.sun,starColor:uniforms.starColor,mist:uniforms.mist,calm:uniforms.calm,veil:uniforms.veil,screenOutput:uniforms.screenOutput});
      scene.add(belt);
    }
    const w=h.worlds[0];
    const around=mirror?.(renderer,{deepMap:uniforms.deepMap,sun:uniforms.sun,starColor:uniforms.starColor,planet:v(w.at),size:v(w.size),tint:v(w.air),surface:v(w.ground),cloud:v(w.cloud)});
    const p=vec(),api={h,uniforms,around,
      // The page was turned: everything goes to its place in the other view. The
      // hulls are lit from the same vectors.
      turn(to){
        if(to===wide)return;wide=to;
        const n=heavens(sky??{},wide);
        n.worlds.forEach((w,i)=>{const o=h.worlds[i],u=i?other:near;for(const k of ['at','axis','tilt'])o[k].copy(w[k]);u.size=o.size=w.size;});
        n.moons.forEach((m,i)=>{const o=h.moons[i];if(o){o.u.copy(m.u);o.v.copy(m.v);o.far=m.far;o.radius=m.radius;}});
        for(const k of ['comet','pulsar','belt'])if(h[k])for(const [name,value] of Object.entries(n[k]))if(value.isVector3)h[k][name].copy(value);
      },
      update(t){
        uniforms.time.value=t;
        h.worlds.forEach((w,i)=>{const u=i?other:near;u.turn=turned(w,t);u.drift=turned(w,t,1.28);u.flow=t/46+i*.3;});
        h.moons.forEach((m,i)=>{if(m){orbit(m,t,p);moons[i].set(p.x,p.y,p.z,m.radius);}});
        if(h.comet){const {along,light}=flown(t);uniforms.comet.value.copy(h.comet.at).addScaledVector(h.comet.way,along).normalize();uniforms.cometLight.value=light;}
      },
      dispose(){for(const o of [box,belt])if(o){scene.remove(o);o.geometry.dispose();o.material.dispose();}around?.dispose();}};
    api.update(0);return api;
  }
  return {create,warm,free};
}
