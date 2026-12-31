import{Eb as U,F as J,Fb as le,Gb as ce,Hb as ie,Ib as P,Jb as de,P as K,R as Q,Y as se,Z as re,a as te,ba as R,eb as x,fa as ne,kb as L,x as H,y as ae}from"./chunk-A7XSFFXW.js";var $={shallows2:{gas:[1194090,3812446,8357572],star:[.9,.91,1],worlds:[{gas:1,air:9159149,ground:3495567,cloud:13229808,ring:.9,storm:.25},{air:5810408,ground:1327214,land:7170642,cloud:14017774,cities:1}],extras:["comet","moons","belt"]},ember1:{gas:[6498595,5515829,15898964],star:[1.1,.87,.7],worlds:[{air:14639141,ground:2298898,land:3809304,cloud:5520178,hot:16734742,clouds:.45},{gas:1,air:15048806,ground:8143144,cloud:15781794,ring:.75,storm:.2}],extras:["belt","moons","comet"]},jade:{gas:[1459795,2385262,9025694],star:[1.02,.9,.82],worlds:[{gas:1,air:5427149,ground:1201505,cloud:13691342,ring:.32,storm:1},{air:7330224,ground:870988,land:4614202,cloud:14478300,cities:.7}],extras:["comet","moons","belt"]},violet3:{gas:[3354734,4990056,10979040],star:[.93,.9,1],deep:1.5,worlds:[{gas:1,air:10521584,ground:4601212,cloud:14272756,ring:.8,storm:.5},{air:9403088,ground:4867156,land:9274516,cloud:10326708,clouds:.25,thin:1}],extras:["pulsar","moons","comet"]},pale3:{gas:[3951203,6044229,13213836],star:[.97,.95,.92],worlds:[{air:8177636,ground:1854056,land:9146250,cloud:15003634,clouds:1.25,aurora:1},{gas:1,air:13623532,ground:8161948,cloud:15921126,ring:.5,storm:.15}],extras:["comet","belt","moons"]},blacksun:{gas:[3351055,1905680,13212250],star:[1.08,.93,.74],worlds:[{air:16758629,ground:131586,land:131586,cloud:131586,clouds:0,corona:1},{air:13204037,ground:1511695,land:3351837,cloud:4864560,hot:16747050,clouds:.35,storm:.3}],extras:["belt","pulsar","comet"]},amber7:{gas:[4862739,3942958,14727272],star:[1.06,.94,.76],worlds:[{gas:1,air:15779960,ground:8016934,cloud:16048048,ring:.95,storm:.1},{air:14263386,ground:3811868,land:8151608,cloud:14207140,clouds:.5}],extras:["belt","comet","moons"]},rose8:{gas:[5907784,3811934,15769796],star:[1,.9,.94],worlds:[{air:15768256,ground:4858944,land:9067120,cloud:15914210,clouds:1.15,aurora:.8},{gas:1,air:15247568,ground:6960480,cloud:16178410,ring:.6,storm:.4}],extras:["pulsar","comet","moons"]},iron9:{gas:[3095092,3814444,11055248],star:[.98,.95,.84],worlds:[{air:11056268,ground:2763816,land:6051914,cloud:9211004,clouds:.4,thin:1,cities:.25},{gas:1,air:12107936,ground:5922888,cloud:14474436,ring:1,storm:.2}],extras:["belt","moons","pulsar"]},throne10:{gas:[2898524,5917228,16049856],star:[1.1,1.04,.92],worlds:[{gas:1,air:16773320,ground:9075288,cloud:16775916,ring:1,storm:.6},{air:12375284,ground:2373196,land:11053212,cloud:16054010,clouds:.9,aurora:1,cities:.6}],extras:["moons","pulsar","comet"]}},ve=Object.keys($),ge={beside:{down:51,aside:19,size:.26},below:{down:80,aside:15,size:.5},distant:{down:49,aside:8,size:.115},above:{down:28,aside:18,size:.2}},we={beside:{down:26,aside:25,size:.25},below:{down:59,aside:12,size:.52},distant:{down:21,aside:17,size:.115},above:{down:8,aside:31,size:.18}},be=["beside","distant","below","above"],X=Math.PI/180,F=e=>new J(e);function I(e,c=!1){let d=$[e.seed]?e.seed:"shallows2",v=$[d],u=e.spot??6,O=e.lap??0,i=ve.indexOf(d),t=L([d,u,O].join("/")+"/heavens"),w=u+O*3,y=u===6?0:(w+(w>>2))%2,T=u===6?"beside":be[(w+i)%4],k=(c?we:ge)[T],f=v.extras[u===6?0:w%3],a=t()<.5?-1:1,h=(k.down+t.range(-3,3))*X,z=a*(k.aside+t.range(-2,2))*X,M=x(Math.cos(h)*Math.cos(z),-Math.sin(h),Math.cos(h)*Math.sin(z)),l=x(t.range(-.16,.3),t.range(.1,.3),-1).normalize(),S=[y,1-y].map((p,s)=>{let o=v.worlds[p],r=s?l:M,g=s?t.range(.15,.3):k.size*t.range(.92,1.1),m=!s&&T==="below",G=s?g<.2:T==="distant",D=t.range(-.5,.5),xe=x(0,1,0).addScaledVector(r,-r.y).normalize(),oe=(t()<.5?-1:1)*t.range(.28,.5),j=xe.applyAxisAngle(r,D).multiplyScalar(Math.cos(oe)).addScaledVector(r,Math.sin(oe)),N=x().crossVectors(r,j).normalize(),Z=N.clone().cross(j),he=(o.gas?t.range(210,280):t.range(300,390))*(m?1.7:G?.6:1);return{i:p,gas:o.gas??0,at:r,size:g,vast:m,small:G,phase:m?t.range(-.4,-.18):s?.74:t.range(.3,.72),axis:j,tilt:new H().set(N.x,N.y,N.z,j.x,j.y,j.z,Z.x,Z.y,Z.z),from:t(),day:he*(t()<.12?-1:1),air:F(o.air),ground:F(o.ground),land:F(o.land??o.ground),cloud:F(o.cloud),hot:F(o.hot??0).multiplyScalar(m?.45:1),clouds:o.clouds??.85,thin:o.thin??0,ring:o.ring&&!m?o.ring:0,wide:t.range(1.2,1.7),cities:o.cities??0,storm:o.storm??0,aurora:o.aurora??0,corona:o.corona??0}});e.set&&[0,1].forEach(p=>{let s=e.set[p?"other":"near"],o=S[p];if(!s)return;o.at=x(...s.at).normalize(),Object.assign(o,{size:s.size,phase:s.phase??o.phase,vast:s.size>.4,small:!1,ring:s.ring??o.ring});let r=x(0,1,0).addScaledVector(o.at,-o.at.y).normalize();o.axis=r.applyAxisAngle(o.at,s.lean??.3).multiplyScalar(Math.cos(s.nod??.4)).addScaledVector(o.at,Math.sin(s.nod??.4)).normalize();let g=x().crossVectors(o.at,o.axis).normalize(),m=g.clone().cross(o.axis);o.tilt=new H().set(g.x,g.y,g.z,o.axis.x,o.axis.y,o.axis.z,m.x,m.y,m.z)});let n=(p,s,o)=>{let r=x().crossVectors(p.at,p.axis).normalize(),g=r.clone().cross(p.axis).normalize(),m=Math.min(s*p.size,p.vast?.72:.55);return{of:p,far:m,radius:o*Math.min(p.size,.3),u:r,v:g,from:t()*2*Math.PI,pace:Math.max(220,(p.vast?1900:1100)*m)}},[A,W]=S,_=A.small,b=[n(A,t.range(2.1,2.3),t.range(.1,.14)*(_?1.3:.65)),f==="moons"||u===6?n(A,_?t.range(2.9,3.4):1.6,t.range(.15,.19)):null,n(W,t.range(2.2,2.6),t.range(.12,.17))],q=x(t.range(.79,.88),t.range(.05,.19),t.range(-.59,-.45)).normalize();e.set?.sun&&q.set(...e.set.sun).normalize();let[E,V,B]=v.gas.map(F),C=(p,s)=>{let o=(p-(c?25:0))*X,r=-a*s*(c?1.9:1)*X;return x(Math.cos(o)*Math.cos(r),-Math.sin(o),Math.cos(o)*Math.sin(r))};return{where:T,extra:f,side:a,worlds:S,moons:b,sun:q,mist:E,dust:V,haze:B,deep:v.deep??1,halo:e.set?.halo??1,star:new J(...e.set?.star??v.star),angle:L(d+"/band")()*.7+1.2,offset:x(...[91,73,63].map(p=>L(d+"/gas"+p)()*p)),seed:L(d+"/stars")()*49,comet:f==="comet"?{at:C(41+t.range(-3,3),9),way:x(t.range(-.3,.1),t.range(-.6,-.3),a).normalize()}:null,pulsar:f==="pulsar"?{at:C(38+t.range(-4,4),8),beat:t.range(5,7)}:null,belt:f==="belt"?ye(C(47,2),a*t.range(.25,.6)):null}}function ye(e,c){let d=x().crossVectors(e,x(0,1,0)).normalize(),v=x().crossVectors(d,e),u=d.multiplyScalar(Math.cos(c)).addScaledVector(v,Math.sin(c));return{at:e,along:u,off:x().crossVectors(e,u)}}function fe(e,c,d){let v=e.from+c/e.pace*2*Math.PI;return d.copy(e.of.at).addScaledVector(e.u,Math.cos(v)*e.far).addScaledVector(e.v,Math.sin(v)*e.far)}function ue(e){let c=(e+30)%240;return{along:(c-60)*.0011,light:Math.min(1,c/12,(240-c)/12)}}var ee=(e,c,d=1)=>((e.from*d-c*d/e.day)%1+1)%1;var ze=`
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
void main(){`,me=le.replace("void main(){",ze).replace("high*.45+clouds*.55,1.);","high*.45+clouds*.55,clamp(.5+.55*pits(d*5.)+.4*pits(d*11.+9.)+.3*pits(d*23.+4.)+.25*(high-.5),0.,1.));");if(!me.includes(".55*pits"))throw Error("Planet shader has changed");var ke=`varying vec3 ray;
void main(){ray=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);gl_Position=p.xyww;}`,Me=`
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
`+ie+`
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
}`,Y=190,Te=`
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
}`,Oe=`
varying vec3 n,world;varying float far;
uniform vec3 sun,starColor,mist;uniform float calm,veil;uniform bool screenOutput;
void main(){
  vec3 key=normalize(sun-normalize(world)*.95+vec3(0.,.2,0.)),m=normalize(n);
  vec3 c=vec3(.36,.31,.27)*starColor*max(0.,dot(m,key))*1.1*calm+vec3(.007,.008,.011)+mist*.035;
  c*=mix(1.,.45,smoothstep(1.,3.,far));
  c*=veil;
  if(screenOutput)c=pow(c/(1.+c),vec3(.455));
  gl_FragColor=vec4(c,1.);
}`;function Se(e){let c=new re(1,1),d=c.attributes.position,v=x(),u=L("rocks"),O=f=>.78+.34*Math.abs(Math.sin(f.x*3.1+f.y*5.3)+Math.cos(f.z*4.7-f.x*2.2))*.7;for(let f=0;f<d.count;f++)v.fromBufferAttribute(d,f),v.multiplyScalar(O(v)),d.setXYZ(f,v.x,v.y,v.z);c.computeVertexNormals();let i=new ne;i.setAttribute("position",d),i.setAttribute("normal",c.attributes.normal),i.instanceCount=Y;let t=new Float32Array(Y*4),w=new Float32Array(Y*4),y=()=>(u()+u()+u())/1.5-1;Array.from({length:Y},()=>{let f=1+2*Math.sqrt(u());return[u()*2-1,y()*.17,f,.0022+.019*u()**4]}).sort((f,a)=>a[2]-f[2]).forEach((f,a)=>{t.set(f,a*4),w.set([u(),u(),u(),(u()-.5)*.7],a*4)}),i.setAttribute("place",new Q(t,4)),i.setAttribute("roll",new Q(w,4));let k=new K(i,new R({uniforms:e,vertexShader:Te,fragmentShader:Oe,depthTest:!1,depthWrite:!1}));return k.frustumCulled=!1,k.renderOrder=-9999,k}var Ce=e=>({at:e.at,axis:e.axis,air:e.air,ground:e.ground,land:e.land,cloud:e.cloud,hot:e.hot,tilt:e.tilt,size:e.size,phase:e.phase,turn:e.from,drift:0,flow:0,clouds:e.clouds,thin:e.thin,ring:e.ring,wide:e.wide,cities:e.cities,storm:e.storm,aurora:e.aurora,corona:e.corona,gas:e.gas});function Ae(e){let c=e.worlds[0],d=de({planet:c.at,size:c.size,sun:e.sun,surface:c.ground,tint:c.air,cloud:c.cloud,mist:e.mist,dust:e.dust,haze:e.haze,starColor:e.star});return d.bounce.multiplyScalar(Math.min(1,.45+.75*c.phase)),d}function We(e,c,d,v,u,O){let i=I(d??{},v),t=Ae(i),w=i.worlds[0],y=a=>({value:a}),T=(a,h)=>h(a.clone()),k=P(e,Object.fromEntries(Object.entries({randomMap:c,offset:i.offset,mist:i.mist,dust:i.dust,haze:i.haze,angle:i.angle,bands:0}).map(([a,h])=>[a,y(h)])),U,512),f=O.map(a=>({planet:T(w.at,a),around:u(e,{deepMap:y(k.texture),sun:y(T(i.sun,a)),starColor:y(i.star),planet:y(T(w.at,a)),size:y(w.size),tint:y(w.air),surface:y(w.ground),cloud:y(w.cloud)})}));return k.dispose(),{...t,views:f,dispose(){for(let a of f)a.around.dispose()}}}function _e(e,c,{small:d=!1,screen:v=!1,calm:u=.62,globe:O=2048}={}){let i=null,t=a=>a?.seed??"shallows2";function w(a){let h=I(a??{}),z=M=>Object.fromEntries(Object.entries({randomMap:c,offset:h.offset,mist:h.mist,dust:h.dust,haze:h.haze,angle:h.angle,bands:M}).map(([l,S])=>[l,{value:S}]));return{deep:()=>P(e,z(0),U,d?2048:4096),rocky:()=>P(e,z(0),me,O),gassy:()=>P(e,z(1),ce,O)}}function y(a){if(i?.seed===t(a))return i;k();let h={seed:t(a)};for(let[z,M]of Object.entries(w(a)))h[z]=M();return i=h}async function T(a,h){if(i?.seed===t(a))return;let z={seed:t(a)};for(let[M,l]of Object.entries(w(a)))z[M]=l(),await h();if(i?.seed===z.seed){for(let M of["deep","rocky","gassy"])z[M].dispose();return}k(),i=z}function k(){if(i)for(let a of["deep","rocky","gassy"])i[a].dispose();i=null}function f(a,h,z,M=!1){let l=I(h??{},M),S=y(h),n=s=>({value:s}),[A,W]=l.worlds.map(Ce),_=l.moons.map(()=>new ae(0,0,0,0)),b={deepMap:n(S.deep.texture),rocky:n(S.rocky.texture),gassy:n(S.gassy.texture),randomMap:n(c),near:n(A),other:n(W),moons:n(_),sun:n(l.sun),starColor:n(l.star),mist:n(l.mist),comet:n(x()),cometWay:n(l.comet?.way??x(1,0,0)),cometLight:n(l.comet?1:0),pulsar:n(l.pulsar?.at??x(0,1,0)),beat:n(l.pulsar?.beat??0),time:n(0),halo:n(l.halo),seed:n(l.seed),deep:n(l.deep),calm:n(u),veil:n(1),screenOutput:n(v)},q=new K(new se(2,2,2),new R({uniforms:b,vertexShader:ke,fragmentShader:Me,side:te,depthWrite:!1,depthTest:!1}));q.frustumCulled=!1,q.renderOrder=-1e4,a.add(q);let E=null;if(l.belt){let{at:s,along:o,off:r}=l.belt;E=Se({at:n(s),along:n(o),off:n(r),time:b.time,sun:b.sun,starColor:b.starColor,mist:b.mist,calm:b.calm,veil:b.veil,screenOutput:b.screenOutput}),a.add(E)}let V=l.worlds[0],B=z?.(e,{deepMap:b.deepMap,sun:b.sun,starColor:b.starColor,planet:n(V.at),size:n(V.size),tint:n(V.air),surface:n(V.ground),cloud:n(V.cloud)}),C=x(),p={h:l,uniforms:b,around:B,turn(s){if(s===M)return;M=s;let o=I(h??{},M);o.worlds.forEach((r,g)=>{let m=l.worlds[g],G=g?W:A;for(let D of["at","axis","tilt"])m[D].copy(r[D]);G.size=m.size=r.size}),o.moons.forEach((r,g)=>{let m=l.moons[g];m&&(m.u.copy(r.u),m.v.copy(r.v),m.far=r.far,m.radius=r.radius)});for(let r of["comet","pulsar","belt"])if(l[r])for(let[g,m]of Object.entries(o[r]))m.isVector3&&l[r][g].copy(m)},update(s){if(b.time.value=s,l.worlds.forEach((o,r)=>{let g=r?W:A;g.turn=ee(o,s),g.drift=ee(o,s,1.28),g.flow=s/46+r*.3}),l.moons.forEach((o,r)=>{o&&(fe(o,s,C),_[r].set(C.x,C.y,C.z,o.radius))}),l.comet){let{along:o,light:r}=ue(s);b.comet.value.copy(l.comet.at).addScaledVector(l.comet.way,o).normalize(),b.cometLight.value=r}},dispose(){for(let s of[q,E])s&&(a.remove(s),s.geometry.dispose(),s.material.dispose());B?.dispose()}};return p.update(0),p}return{create:f,warm:T,free:k}}export{Ae as a,We as b,_e as c};
