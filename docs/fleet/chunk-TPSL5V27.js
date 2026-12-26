import{Eb as se,F as Y,Fb as re,Gb as le,Hb as ne,Ib as E,Jb as ce,Q as Z,S as H,Z as te,_ as oe,a as U,ca as J,eb as i,ga as ae,kb as S,x as $,y as ee}from"./chunk-LGWXN7ZB.js";var K={shallows2:{gas:[1194090,3812446,8357572],star:[.9,.91,1],worlds:[{gas:1,air:9159149,ground:3495567,cloud:13229808,ring:.9,storm:.25},{air:5810408,ground:1327214,land:7170642,cloud:14017774,cities:1}],extras:["comet","moons","belt"]},ember1:{gas:[6498595,5515829,15898964],star:[1.1,.87,.7],worlds:[{air:14639141,ground:2298898,land:3809304,cloud:5520178,hot:16734742,clouds:.45},{gas:1,air:15048806,ground:8143144,cloud:15781794,ring:.75,storm:.2}],extras:["belt","moons","comet"]},jade:{gas:[1459795,2385262,9025694],star:[1.02,.9,.82],worlds:[{gas:1,air:5427149,ground:1201505,cloud:13691342,ring:.32,storm:1},{air:7330224,ground:870988,land:4614202,cloud:14478300,cities:.7}],extras:["comet","moons","belt"]},violet3:{gas:[3354734,4990056,10979040],star:[.93,.9,1],deep:1.5,worlds:[{gas:1,air:10521584,ground:4601212,cloud:14272756,ring:.8,storm:.5},{air:9403088,ground:4867156,land:9274516,cloud:10326708,clouds:.25,thin:1}],extras:["pulsar","moons","comet"]},pale3:{gas:[3951203,6044229,13213836],star:[.97,.95,.92],worlds:[{air:8177636,ground:1854056,land:9146250,cloud:15003634,clouds:1.25,aurora:1},{gas:1,air:13623532,ground:8161948,cloud:15921126,ring:.5,storm:.15}],extras:["comet","belt","moons"]},blacksun:{gas:[3351055,1905680,13212250],star:[1.08,.93,.74],worlds:[{air:16758629,ground:131586,land:131586,cloud:131586,clouds:0,corona:1},{air:13204037,ground:1511695,land:3351837,cloud:4864560,hot:16747050,clouds:.35,storm:.3}],extras:["belt","pulsar","comet"]}},ue=Object.keys(K),he={beside:{down:51,aside:19,size:.26},below:{down:80,aside:15,size:.5},distant:{down:49,aside:8,size:.115},above:{down:28,aside:18,size:.2}},pe={beside:{down:26,aside:25,size:.25},below:{down:59,aside:12,size:.52},distant:{down:21,aside:17,size:.115},above:{down:8,aside:31,size:.18}},ve=["beside","distant","below","above"],G=Math.PI/180,F=e=>new Y(e);function Q(e,d=!1){let u=K[e.seed]?e.seed:"shallows2",p=K[u],m=e.spot??6,T=e.lap??0,h=ue.indexOf(u),t=S([u,m,T].join("/")+"/heavens"),z=m+T*3,A=m===6?0:(z+(z>>2))%2,W=m===6?"beside":ve[(z+h)%4],b=(d?pe:he)[W],n=p.extras[m===6?0:z%3],s=t()<.5?-1:1,v=(b.down+t.range(-3,3))*G,g=s*(b.aside+t.range(-2,2))*G,y=i(Math.cos(v)*Math.cos(g),-Math.sin(v),Math.cos(v)*Math.sin(g)),r=i(t.range(-.16,.3),t.range(.1,.3),-1).normalize(),k=[A,1-A].map((f,l)=>{let a=p.worlds[f],c=l?r:y,w=l?t.range(.15,.3):b.size*t.range(.92,1.1),O=t.range(-.5,.5),N=i(0,1,0).addScaledVector(c,-c.y).normalize(),R=(t()<.5?-1:1)*t.range(.28,.5),L=N.applyAxisAngle(c,O).multiplyScalar(Math.cos(R)).addScaledVector(c,Math.sin(R)),B=i().crossVectors(c,L).normalize(),X=B.clone().cross(L),me=(a.gas?t.range(210,280):t.range(300,390))*(w>.4?1.7:w<.2?.6:1);return{i:f,gas:a.gas??0,at:c,size:w,phase:w>.4?t.range(-.4,-.18):l?.74:t.range(.3,.72),axis:L,tilt:new $().set(B.x,B.y,B.z,L.x,L.y,L.z,X.x,X.y,X.z),from:t(),day:me*(t()<.12?-1:1),air:F(a.air),ground:F(a.ground),land:F(a.land??a.ground),cloud:F(a.cloud),hot:F(a.hot??0),clouds:a.clouds??.85,thin:a.thin??0,ring:a.ring&&w<.45?a.ring:0,wide:t.range(1.2,1.7),cities:a.cities??0,storm:a.storm??0,aurora:a.aurora??0,corona:a.corona??0}}),o=(f,l,a)=>{let c=i().crossVectors(f.at,f.axis).normalize(),w=c.clone().cross(f.axis).normalize(),O=Math.min(l*f.size,f.size>.4?.72:.55);return{of:f,far:O,radius:a*Math.min(f.size,.3),u:c,v:w,from:t()*2*Math.PI,pace:Math.max(220,(f.size>.4?1900:1100)*O)}},[q,j]=k,_=q.size<.2,x=[o(q,t.range(2.1,2.3),t.range(.1,.14)*(_?1.3:.65)),n==="moons"||m===6?o(q,_?t.range(2.9,3.4):1.6,t.range(.15,.19)):null,o(j,t.range(2.2,2.6),t.range(.12,.17))],V=i(t.range(.79,.88),t.range(.05,.19),t.range(-.59,-.45)).normalize(),[P,C,I]=p.gas.map(F),M=(f,l)=>{let a=(f-(d?25:0))*G,c=-s*l*(d?1.9:1)*G;return i(Math.cos(a)*Math.cos(c),-Math.sin(a),Math.cos(a)*Math.sin(c))};return{where:W,extra:n,side:s,worlds:k,moons:x,sun:V,mist:P,dust:C,haze:I,deep:p.deep??1,star:new Y(...p.star),angle:S(u+"/band")()*.7+1.2,offset:i(...[91,73,63].map(f=>S(u+"/gas"+f)()*f)),seed:S(u+"/stars")()*49,comet:n==="comet"?{at:M(41+t.range(-3,3),9),way:i(t.range(-.3,.1),t.range(-.6,-.3),s).normalize(),bright:1}:null,pulsar:n==="pulsar"?{at:M(38+t.range(-4,4),8),beat:t.range(5,7)}:null,belt:n==="belt"?{at:M(47,2),lean:s*t.range(.25,.6)}:null}}function ie(e,d,u){let p=e.from+d/e.pace*2*Math.PI;return u.copy(e.of.at).addScaledVector(e.u,Math.cos(p)*e.far).addScaledVector(e.v,Math.sin(p)*e.far)}var xe=`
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
void main(){`,de=re.replace("void main(){",xe).replace("high*.45+clouds*.55,1.);","high*.45+clouds*.55,clamp(.5+.55*pits(d*5.)+.4*pits(d*11.+9.)+.3*pits(d*23.+4.)+.25*(high-.5),0.,1.));");if(!de.includes(".55*pits"))throw Error("Planet shader has changed");var ge=`varying vec3 ray;
void main(){ray=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);gl_Position=p.xyww;}`,we=`
varying vec3 ray;
struct World{
  vec3 at,axis,air,ground,land,cloud,hot;
  mat3 tilt;
  float size,phase,turn,flow,clouds,thin,ring,wide,cities,storm,aurora,corona,gas;
};
uniform sampler2D deepMap,rocky,gassy,randomMap;
uniform World near,other;
uniform vec4 moons[3];        // where, and radius, with the world at a distance of one
uniform vec3 sun,starColor,comet,cometWay,pulsar,mist;
uniform float time,seed,deep,cometLight,beat,calm,veil;
uniform bool screenOutput;
`+ne+`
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
      vec2 cu=uv+vec2(w.turn*1.28+.31,0.)+.006*vec2(sin(m.y*13.+time*.031),sin(uv.x*25.13+time*.023));
      cl=smoothstep(.12,1.,textureLod(rocky,cu,lod).g*w.clouds)*(1.-.8*w.thin);
      base=mix(w.ground*(.5+1.1*s.b),w.land*(.55+.9*s.b),w.thin>0.?.35+.65*s.r:s.r);
      base*=1.+clamp(slope,-.75,.9)*smoothstep(-.05,.2,shade)*(1.-cl);
      base=mix(base,w.cloud,cl*.94);
      shine=pow(max(0.,dot(reflect(-key,n),-d)),70.)*(.4+1.2*wave(uv*vec2(700.,350.)))*(1.-s.r)*(1.-cl)*(1.-w.thin)*(1.-step(.001,w.hot.r))*(1.-w.corona);
      if(w.hot.r>0.){
        // The glow moves slowly along the cracks.
        float swell=.55+.45*sin(time*.23+uv.x*31.+7.*s.b+uv.y*19.);
        glow+=w.hot*3.*smoothstep(.35,.68,s.b)*exp(-abs(s.g*.72+s.b*.55-.41)*70.)*(.35+.65*s.r)*(.35+.9*swell)*(1.-.75*cl);
      }
      if(w.cities>0.&&dark>0.){
        float live=smoothstep(.45,.75,wave(u*vec2(80.,40.)+11.))*s.r;
        float dots=smoothstep(.74,.95,wave(u*vec2(900.,450.)))+.6*smoothstep(.7,.95,wave(u*vec2(430.,215.)+77.));
        glow+=vec3(1.,.66,.32)*live*dots*dark*w.cities*.55*(1.-.8*cl);
      }
    }
    if(w.storm>0.&&dark>0.){
      // Far off lightning inside the clouds of the dark side.
      vec2 g=(uv+vec2(w.turn,0.))*vec2(36.,18.),c=floor(g);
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
  col+=starColor*starColor*(.008/(.012+sd*sd*3.)+.23*exp(-sd*12.)+3.*exp(-sd*87.));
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
}`,D=190,be=`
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
}`,ye=`
varying vec3 n,world;varying float far;
uniform vec3 sun,starColor,mist;uniform float calm,veil;uniform bool screenOutput;
void main(){
  vec3 key=normalize(sun-normalize(world)*.95+vec3(0.,.2,0.)),m=normalize(n);
  vec3 c=vec3(.36,.31,.27)*starColor*max(0.,dot(m,key))*1.1*calm+vec3(.007,.008,.011)+mist*.035;
  c*=mix(1.,.45,smoothstep(1.,3.,far));
  c*=veil;
  if(screenOutput)c=pow(c/(1.+c),vec3(.455));
  gl_FragColor=vec4(c,1.);
}`;function ze(e){let d=new oe(1,1),u=d.attributes.position,p=i(),m=S("rocks"),T=n=>.78+.34*Math.abs(Math.sin(n.x*3.1+n.y*5.3)+Math.cos(n.z*4.7-n.x*2.2))*.7;for(let n=0;n<u.count;n++)p.fromBufferAttribute(u,n),p.multiplyScalar(T(p)),u.setXYZ(n,p.x,p.y,p.z);d.computeVertexNormals();let h=new ae;h.setAttribute("position",u),h.setAttribute("normal",d.attributes.normal),h.instanceCount=D;let t=new Float32Array(D*4),z=new Float32Array(D*4),A=()=>(m()+m()+m())/1.5-1;Array.from({length:D},()=>{let n=1+2*Math.sqrt(m());return[m()*2-1,A()*.17,n,.0022+.019*m()**4]}).sort((n,s)=>s[2]-n[2]).forEach((n,s)=>{t.set(n,s*4),z.set([m(),m(),m(),(m()-.5)*.7],s*4)}),h.setAttribute("place",new H(t,4)),h.setAttribute("roll",new H(z,4));let b=new Z(h,new J({uniforms:e,vertexShader:be,fragmentShader:ye,depthTest:!1,depthWrite:!1}));return b.frustumCulled=!1,b.renderOrder=-9999,b}var ke=e=>({at:e.at,axis:e.axis,air:e.air,ground:e.ground,land:e.land,cloud:e.cloud,hot:e.hot,tilt:e.tilt,size:e.size,phase:e.phase,turn:e.from,flow:0,clouds:e.clouds,thin:e.thin,ring:e.ring,wide:e.wide,cities:e.cities,storm:e.storm,aurora:e.aurora,corona:e.corona,gas:e.gas});function Ae(e){let d=e.worlds[0],u=ce({planet:d.at,size:d.size,sun:e.sun,surface:d.ground,tint:d.air,cloud:d.cloud,mist:e.mist,dust:e.dust,haze:e.haze,starColor:e.star});return u.bounce.multiplyScalar(Math.min(1,.45+.75*d.phase)),u}function qe(e,d,{small:u=!1,screen:p=!1,calm:m=.62,globe:T=2048}={}){let h=null,t=s=>s?.seed??"shallows2";function z(s){let v=Q(s??{}),g=y=>Object.fromEntries(Object.entries({randomMap:d,offset:v.offset,mist:v.mist,dust:v.dust,haze:v.haze,angle:v.angle,bands:y}).map(([r,k])=>[r,{value:k}]));return{deep:()=>E(e,g(0),se,u?2048:4096),rocky:()=>E(e,g(0),de,T),gassy:()=>E(e,g(1),le,T)}}function A(s){if(h?.seed===t(s))return h;b();let v={seed:t(s)};for(let[g,y]of Object.entries(z(s)))v[g]=y();return h=v}async function W(s,v){if(h?.seed===t(s))return;let g={seed:t(s)};for(let[y,r]of Object.entries(z(s)))g[y]=r(),await v();if(h?.seed===g.seed){for(let y of["deep","rocky","gassy"])g[y].dispose();return}b(),h=g}function b(){if(h)for(let s of["deep","rocky","gassy"])h[s].dispose();h=null}function n(s,v,g,y=!1){let r=Q(v??{},y),k=A(v),o=l=>({value:l}),[q,j]=r.worlds.map(ke),_=r.moons.map(()=>new ee(0,0,0,0)),x={deepMap:o(k.deep.texture),rocky:o(k.rocky.texture),gassy:o(k.gassy.texture),randomMap:o(d),near:o(q),other:o(j),moons:o(_),sun:o(r.sun),starColor:o(r.star),mist:o(r.mist),comet:o(i()),cometWay:o(r.comet?.way??i(1,0,0)),cometLight:o(r.comet?1:0),pulsar:o(r.pulsar?.at??i(0,1,0)),beat:o(r.pulsar?.beat??0),time:o(0),seed:o(r.seed),deep:o(r.deep),calm:o(m),veil:o(1),screenOutput:o(p)},V=new Z(new te(2,2,2),new J({uniforms:x,vertexShader:ge,fragmentShader:we,side:U,depthWrite:!1,depthTest:!1}));V.frustumCulled=!1,V.renderOrder=-1e4,s.add(V);let P=null;if(r.belt){let{at:l,lean:a}=r.belt,c=i().crossVectors(l,i(0,1,0)).normalize(),w=i().crossVectors(c,l),O=c.clone().multiplyScalar(Math.cos(a)).addScaledVector(w,Math.sin(a)),N=i().crossVectors(l,O);P=ze({at:o(l),along:o(O),off:o(N),time:x.time,sun:x.sun,starColor:x.starColor,mist:x.mist,calm:x.calm,veil:x.veil,screenOutput:x.screenOutput}),s.add(P)}let C=r.worlds[0],I=g?.(e,{deepMap:x.deepMap,sun:x.sun,starColor:x.starColor,planet:o(C.at),size:o(C.size),tint:o(C.air),surface:o(C.ground),cloud:o(C.cloud)}),M=i(),f={h:r,uniforms:x,around:I,update(l){x.time.value=l,r.worlds.forEach((a,c)=>{let w=c?j:q;w.turn=(a.from-l/a.day)%1,w.flow=l/46+c*.3}),r.moons.forEach((a,c)=>{a&&(ie(a,l,M),_[c].set(M.x,M.y,M.z,a.radius))}),r.comet&&x.comet.value.copy(r.comet.at).addScaledVector(r.comet.way,((l+30)%240-60)*.0011).normalize()},dispose(){for(let l of[V,P])l&&(s.remove(l),l.geometry.dispose(),l.material.dispose());I?.dispose()}};return f.update(0),f}return{create:n,warm:W,free:b}}export{Ae as a,qe as b};
