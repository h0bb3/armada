import{Eb as ne,F as H,Fb as le,Gb as ce,Hb as ie,Ib as D,Jb as de,Q as J,S as K,Z as ae,_ as se,a as ee,ca as Q,eb as u,ga as re,kb as q,x as te,y as oe}from"./chunk-IH2UID3D.js";var R={shallows2:{gas:[1194090,3812446,8357572],star:[.9,.91,1],worlds:[{gas:1,air:9159149,ground:3495567,cloud:13229808,ring:.9,storm:.25},{air:5810408,ground:1327214,land:7170642,cloud:14017774,cities:1}],extras:["comet","moons","belt"]},ember1:{gas:[6498595,5515829,15898964],star:[1.1,.87,.7],worlds:[{air:14639141,ground:2298898,land:3809304,cloud:5520178,hot:16734742,clouds:.45},{gas:1,air:15048806,ground:8143144,cloud:15781794,ring:.75,storm:.2}],extras:["belt","moons","comet"]},jade:{gas:[1459795,2385262,9025694],star:[1.02,.9,.82],worlds:[{gas:1,air:5427149,ground:1201505,cloud:13691342,ring:.32,storm:1},{air:7330224,ground:870988,land:4614202,cloud:14478300,cities:.7}],extras:["comet","moons","belt"]},violet3:{gas:[3354734,4990056,10979040],star:[.93,.9,1],deep:1.5,worlds:[{gas:1,air:10521584,ground:4601212,cloud:14272756,ring:.8,storm:.5},{air:9403088,ground:4867156,land:9274516,cloud:10326708,clouds:.25,thin:1}],extras:["pulsar","moons","comet"]},pale3:{gas:[3951203,6044229,13213836],star:[.97,.95,.92],worlds:[{air:8177636,ground:1854056,land:9146250,cloud:15003634,clouds:1.25,aurora:1},{gas:1,air:13623532,ground:8161948,cloud:15921126,ring:.5,storm:.15}],extras:["comet","belt","moons"]},blacksun:{gas:[3351055,1905680,13212250],star:[1.08,.93,.74],worlds:[{air:16758629,ground:131586,land:131586,cloud:131586,clouds:0,corona:1},{air:13204037,ground:1511695,land:3351837,cloud:4864560,hot:16747050,clouds:.35,storm:.3}],extras:["belt","pulsar","comet"]}},xe=Object.keys(R),ge={beside:{down:51,aside:19,size:.26},below:{down:80,aside:15,size:.5},distant:{down:49,aside:8,size:.115},above:{down:28,aside:18,size:.2}},we={beside:{down:26,aside:25,size:.25},below:{down:59,aside:12,size:.52},distant:{down:21,aside:17,size:.115},above:{down:8,aside:31,size:.18}},be=["beside","distant","below","above"],N=Math.PI/180,W=e=>new H(e);function X(e,n=!1){let i=R[e.seed]?e.seed:"shallows2",h=R[i],m=e.spot??6,C=e.lap??0,v=xe.indexOf(i),t=q([i,m,C].join("/")+"/heavens"),k=m+C*3,V=m===6?0:(k+(k>>2))%2,O=m===6?"beside":be[(k+v)%4],z=(n?we:ge)[O],d=h.extras[m===6?0:k%3],l=t()<.5?-1:1,x=(z.down+t.range(-3,3))*N,w=l*(z.aside+t.range(-2,2))*N,y=u(Math.cos(x)*Math.cos(w),-Math.sin(x),Math.cos(x)*Math.sin(w)),r=u(t.range(-.16,.3),t.range(.1,.3),-1).normalize(),M=[V,1-V].map((p,c)=>{let o=h.worlds[p],s=c?r:y,b=c?t.range(.15,.3):z.size*t.range(.92,1.1),f=!c&&O==="below",B=c?b<.2:O==="distant",E=t.range(-.5,.5),he=u(0,1,0).addScaledVector(s,-s.y).normalize(),$=(t()<.5?-1:1)*t.range(.28,.5),F=he.applyAxisAngle(s,E).multiplyScalar(Math.cos($)).addScaledVector(s,Math.sin($)),G=u().crossVectors(s,F).normalize(),Z=G.clone().cross(F),pe=(o.gas?t.range(210,280):t.range(300,390))*(f?1.7:B?.6:1);return{i:p,gas:o.gas??0,at:s,size:b,vast:f,small:B,phase:f?t.range(-.4,-.18):c?.74:t.range(.3,.72),axis:F,tilt:new te().set(G.x,G.y,G.z,F.x,F.y,F.z,Z.x,Z.y,Z.z),from:t(),day:pe*(t()<.12?-1:1),air:W(o.air),ground:W(o.ground),land:W(o.land??o.ground),cloud:W(o.cloud),hot:W(o.hot??0).multiplyScalar(f?.45:1),clouds:o.clouds??.85,thin:o.thin??0,ring:o.ring&&!f?o.ring:0,wide:t.range(1.2,1.7),cities:o.cities??0,storm:o.storm??0,aurora:o.aurora??0,corona:o.corona??0}}),a=(p,c,o)=>{let s=u().crossVectors(p.at,p.axis).normalize(),b=s.clone().cross(p.axis).normalize(),f=Math.min(c*p.size,p.vast?.72:.55);return{of:p,far:f,radius:o*Math.min(p.size,.3),u:s,v:b,from:t()*2*Math.PI,pace:Math.max(220,(p.vast?1900:1100)*f)}},[S,_]=M,j=S.small,g=[a(S,t.range(2.1,2.3),t.range(.1,.14)*(j?1.3:.65)),d==="moons"||m===6?a(S,j?t.range(2.9,3.4):1.6,t.range(.15,.19)):null,a(_,t.range(2.2,2.6),t.range(.12,.17))],L=u(t.range(.79,.88),t.range(.05,.19),t.range(-.59,-.45)).normalize(),[P,A,I]=h.gas.map(W),T=(p,c)=>{let o=(p-(n?25:0))*N,s=-l*c*(n?1.9:1)*N;return u(Math.cos(o)*Math.cos(s),-Math.sin(o),Math.cos(o)*Math.sin(s))};return{where:O,extra:d,side:l,worlds:M,moons:g,sun:L,mist:P,dust:A,haze:I,deep:h.deep??1,star:new H(...h.star),angle:q(i+"/band")()*.7+1.2,offset:u(...[91,73,63].map(p=>q(i+"/gas"+p)()*p)),seed:q(i+"/stars")()*49,comet:d==="comet"?{at:T(41+t.range(-3,3),9),way:u(t.range(-.3,.1),t.range(-.6,-.3),l).normalize()}:null,pulsar:d==="pulsar"?{at:T(38+t.range(-4,4),8),beat:t.range(5,7)}:null,belt:d==="belt"?ye(T(47,2),l*t.range(.25,.6)):null}}function ye(e,n){let i=u().crossVectors(e,u(0,1,0)).normalize(),h=u().crossVectors(i,e),m=i.multiplyScalar(Math.cos(n)).addScaledVector(h,Math.sin(n));return{at:e,along:m,off:u().crossVectors(e,m)}}function me(e,n,i){let h=e.from+n/e.pace*2*Math.PI;return i.copy(e.of.at).addScaledVector(e.u,Math.cos(h)*e.far).addScaledVector(e.v,Math.sin(h)*e.far)}function fe(e){let n=(e+30)%240;return{along:(n-60)*.0011,light:Math.min(1,n/12,(240-n)/12)}}var U=(e,n,i=1)=>((e.from*i-n*i/e.day)%1+1)%1;var ze=`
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
void main(){`,ue=le.replace("void main(){",ze).replace("high*.45+clouds*.55,1.);","high*.45+clouds*.55,clamp(.5+.55*pits(d*5.)+.4*pits(d*11.+9.)+.3*pits(d*23.+4.)+.25*(high-.5),0.,1.));");if(!ue.includes(".55*pits"))throw Error("Planet shader has changed");var ke=`varying vec3 ray;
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
uniform vec3 sun,starColor,comet,cometWay,pulsar,mist;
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
}`,Ce=`
varying vec3 n,world;varying float far;
uniform vec3 sun,starColor,mist;uniform float calm,veil;uniform bool screenOutput;
void main(){
  vec3 key=normalize(sun-normalize(world)*.95+vec3(0.,.2,0.)),m=normalize(n);
  vec3 c=vec3(.36,.31,.27)*starColor*max(0.,dot(m,key))*1.1*calm+vec3(.007,.008,.011)+mist*.035;
  c*=mix(1.,.45,smoothstep(1.,3.,far));
  c*=veil;
  if(screenOutput)c=pow(c/(1.+c),vec3(.455));
  gl_FragColor=vec4(c,1.);
}`;function Oe(e){let n=new se(1,1),i=n.attributes.position,h=u(),m=q("rocks"),C=d=>.78+.34*Math.abs(Math.sin(d.x*3.1+d.y*5.3)+Math.cos(d.z*4.7-d.x*2.2))*.7;for(let d=0;d<i.count;d++)h.fromBufferAttribute(i,d),h.multiplyScalar(C(h)),i.setXYZ(d,h.x,h.y,h.z);n.computeVertexNormals();let v=new re;v.setAttribute("position",i),v.setAttribute("normal",n.attributes.normal),v.instanceCount=Y;let t=new Float32Array(Y*4),k=new Float32Array(Y*4),V=()=>(m()+m()+m())/1.5-1;Array.from({length:Y},()=>{let d=1+2*Math.sqrt(m());return[m()*2-1,V()*.17,d,.0022+.019*m()**4]}).sort((d,l)=>l[2]-d[2]).forEach((d,l)=>{t.set(d,l*4),k.set([m(),m(),m(),(m()-.5)*.7],l*4)}),v.setAttribute("place",new K(t,4)),v.setAttribute("roll",new K(k,4));let z=new J(v,new Q({uniforms:e,vertexShader:Te,fragmentShader:Ce,depthTest:!1,depthWrite:!1}));return z.frustumCulled=!1,z.renderOrder=-9999,z}var Se=e=>({at:e.at,axis:e.axis,air:e.air,ground:e.ground,land:e.land,cloud:e.cloud,hot:e.hot,tilt:e.tilt,size:e.size,phase:e.phase,turn:e.from,drift:0,flow:0,clouds:e.clouds,thin:e.thin,ring:e.ring,wide:e.wide,cities:e.cities,storm:e.storm,aurora:e.aurora,corona:e.corona,gas:e.gas});function We(e){let n=e.worlds[0],i=de({planet:n.at,size:n.size,sun:e.sun,surface:n.ground,tint:n.air,cloud:n.cloud,mist:e.mist,dust:e.dust,haze:e.haze,starColor:e.star});return i.bounce.multiplyScalar(Math.min(1,.45+.75*n.phase)),i}function _e(e,n,{small:i=!1,screen:h=!1,calm:m=.62,globe:C=2048}={}){let v=null,t=l=>l?.seed??"shallows2";function k(l){let x=X(l??{}),w=y=>Object.fromEntries(Object.entries({randomMap:n,offset:x.offset,mist:x.mist,dust:x.dust,haze:x.haze,angle:x.angle,bands:y}).map(([r,M])=>[r,{value:M}]));return{deep:()=>D(e,w(0),ne,i?2048:4096),rocky:()=>D(e,w(0),ue,C),gassy:()=>D(e,w(1),ce,C)}}function V(l){if(v?.seed===t(l))return v;z();let x={seed:t(l)};for(let[w,y]of Object.entries(k(l)))x[w]=y();return v=x}async function O(l,x){if(v?.seed===t(l))return;let w={seed:t(l)};for(let[y,r]of Object.entries(k(l)))w[y]=r(),await x();if(v?.seed===w.seed){for(let y of["deep","rocky","gassy"])w[y].dispose();return}z(),v=w}function z(){if(v)for(let l of["deep","rocky","gassy"])v[l].dispose();v=null}function d(l,x,w,y=!1){let r=X(x??{},y),M=V(x),a=c=>({value:c}),[S,_]=r.worlds.map(Se),j=r.moons.map(()=>new oe(0,0,0,0)),g={deepMap:a(M.deep.texture),rocky:a(M.rocky.texture),gassy:a(M.gassy.texture),randomMap:a(n),near:a(S),other:a(_),moons:a(j),sun:a(r.sun),starColor:a(r.star),mist:a(r.mist),comet:a(u()),cometWay:a(r.comet?.way??u(1,0,0)),cometLight:a(r.comet?1:0),pulsar:a(r.pulsar?.at??u(0,1,0)),beat:a(r.pulsar?.beat??0),time:a(0),seed:a(r.seed),deep:a(r.deep),calm:a(m),veil:a(1),screenOutput:a(h)},L=new J(new ae(2,2,2),new Q({uniforms:g,vertexShader:ke,fragmentShader:Me,side:ee,depthWrite:!1,depthTest:!1}));L.frustumCulled=!1,L.renderOrder=-1e4,l.add(L);let P=null;if(r.belt){let{at:c,along:o,off:s}=r.belt;P=Oe({at:a(c),along:a(o),off:a(s),time:g.time,sun:g.sun,starColor:g.starColor,mist:g.mist,calm:g.calm,veil:g.veil,screenOutput:g.screenOutput}),l.add(P)}let A=r.worlds[0],I=w?.(e,{deepMap:g.deepMap,sun:g.sun,starColor:g.starColor,planet:a(A.at),size:a(A.size),tint:a(A.air),surface:a(A.ground),cloud:a(A.cloud)}),T=u(),p={h:r,uniforms:g,around:I,turn(c){if(c===y)return;y=c;let o=X(x??{},y);o.worlds.forEach((s,b)=>{let f=r.worlds[b],B=b?_:S;for(let E of["at","axis","tilt"])f[E].copy(s[E]);B.size=f.size=s.size}),o.moons.forEach((s,b)=>{let f=r.moons[b];f&&(f.u.copy(s.u),f.v.copy(s.v),f.far=s.far,f.radius=s.radius)});for(let s of["comet","pulsar","belt"])if(r[s])for(let[b,f]of Object.entries(o[s]))f.isVector3&&r[s][b].copy(f)},update(c){if(g.time.value=c,r.worlds.forEach((o,s)=>{let b=s?_:S;b.turn=U(o,c),b.drift=U(o,c,1.28),b.flow=c/46+s*.3}),r.moons.forEach((o,s)=>{o&&(me(o,c,T),j[s].set(T.x,T.y,T.z,o.radius))}),r.comet){let{along:o,light:s}=fe(c);g.comet.value.copy(r.comet.at).addScaledVector(r.comet.way,o).normalize(),g.cometLight.value=s}},dispose(){for(let c of[L,P])c&&(l.remove(c),c.geometry.dispose(),c.material.dispose());I?.dispose()}};return p.update(0),p}return{create:d,warm:O,free:z}}export{We as a,_e as b};
