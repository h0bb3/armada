import * as T from 'three';
import {steel,armor,bright,iron,carbon,shadow,brass} from './paint.js';
import {mason} from './lithic.js';

// The freighter of Fleet, that a convoy brings through and a transport of theirs
// is. What says freighter in every fleet is the same: one large piece of cargo
// after the other along the whole ship, in many colours, a small head and no guns,
// and nothing green or crossed, which is what a repair ship has. How the cargo is
// carried is each fleet's own, as its warships are built:
//   grey   containers and tanks in an open frame, with a crane over them
//   shell  an ear of grain: fat husks in pairs along a ribbed spine, held by claws
//   stone  cut blocks in tow, one behind the other, between loose needles
// No two are loaded alike: r is the ship's own luck.
const loads=[[0xd29a2c,0xd29a2c,0xb9b4a2,0x4d7390,0xa85a38],[0xa4502f,0xc49a55,0x6d4a3c,0xbba88a,0x59656e],[0x7f6fb0,0xc8b184,0x4b5078,0xb98a4a,0xa9a3bd]];
export const hauler=(yard,f,r)=>[frame,ear,tow][f.family](yard,f,r,loads[f.family]);

const rows=5,pitch=.116,first=-.222; // the rows of containers along the keel
function frame(yard,f,r,load){
  const box=yard.box.bind(yard),loft=yard.loft.bind(yard),both=fn=>{fn(-1);fn(1);};
  const lamp=f.color.clone().lerp(new T.Color(1,.92,.79),.6).multiplyScalar(2.6),work=new T.Color(1,.72,.34).multiplyScalar(2.4);
  const paint=armor,sign=load[0];
  // Each row holds containers, tanks or great globes of gas. A few places are free,
  // and the crane stands where it was last used.
  const stock=r.pick(['cccct','cctcc','ctccg','gcctc','ccgcc','tcccg','cgctc','tcctc','ccggc','gccct']),turn=Math.floor(r()*load.length),free=Math.floor(r()*11),bare=r()<.5?5:11,crane=1+Math.floor(r()*3);

  // No jet stands on the cargo.
  yard.cargo=[first-pitch*.62,first+pitch*(rows-.38)];
  // The spine, with a lit walk along it, and a cradle at each end of every row.
  box(.06,0,0,.72,.05,.034,iron);
  for(const h of [-1,1]){box(.06,h*.028,0,.7,.008,.022,steel);for(let i=0;i<14;i++)box(-.25+i*.045,h*.0335,0,.016,.003,.006,i%2?lamp:shadow);}
  for(let i=0;i<=rows;i++){
    const x=first-pitch/2+i*pitch;
    box(x,0,0,.012,.022,.3,steel);
    both(s=>{box(x,0,s*.083,.012,.116,.007,i%5?iron:sign);box(x,0,s*.15,.016,.128,.008,i%5?steel:sign);box(x,.064,s*.15,.008,.004,.008,work);box(x,-.064,s*.15,.008,.004,.008,work);});
    for(const h of [-1,1])box(x,h*.0585,0,.009,.007,.3,i%5?iron:sign);
  }
  // Two containers side by side on each side of the spine, over and under the
  // frame, or a pair of tanks in their place. A globe takes a whole side of a row.
  for(let i=0;i<rows;i++)if(stock[i]==='g')both(s=>{
    const x=first+i*pitch,z=s*.0835,c=s>0?load[2]:bright,ball=[[-1,.2],[-.9,.5],[-.66,.8],[-.3,.97],[0,1],[.3,.97],[.66,.8],[.9,.5],[1,.2]];
    loft(ball.map(([u,k])=>[x+u*.0515,0,z,.118*k,.118*k]),c,0,16);
    for(const u of [-.026,.026])yard.tube(x+u,0,z,.007,.106,sign,16);yard.tube(x,0,z,.006,.1205,steel,16);
    box(x,0,s*.1435,.02,.022,.006,brass);for(const h of [-1,1]){box(x,h*.06,z,.022,.006,.022,brass);box(x,h*.0625,z,.008,.003,.008,work);}
  });
  for(let i=0;i<rows;i++)for(const h of [-1,1])for(let k=0;k<4;k++){
    const x=first+i*pitch,z=[-.1165,-.0505,.0505,.1165][k],y=h*.0375,tank=stock[i]==='t';
    if(stock[i]==='g')continue;
    box(x,h*.0085,z,pitch-.01,.006,.05,iron);
    if(!tank&&(i*7+k*3+(h>0?0:2)+free)%bare===4)continue;
    const c=load[(i*3+k*2+(h>0?0:1)+(k>1?1:0)+turn)%load.length],l=pitch-.019;
    if(tank){
      const d=.058,e=l/2,t=k%3?bright:load[2];
      loft([[x-e,y,z,d*.5,d*.5],[x-e+.012,y,z,d*.94,d*.94],[x+e-.012,y,z,d*.94,d*.94],[x+e,y,z,d*.5,d*.5]],t,0,10);
      both(s=>yard.tube(x+s*.026,y,z,.008,d*1.03,s>0?sign:steel,10));
      box(x,y+h*.03,z,.02,.008,.014,brass);box(x,y+h*.0295,z,l*.86,.0026,.006,iron);
      continue;
    }
    box(x,y,z,l,.051,.06,c);
    // Posts and rails of its frame, ribs over the lid and the outer side, and doors.
    both(e=>{box(x+e*(l/2-.003),y,z,.007,.054,.063,e>0?c:steel);box(x,y+h*.0262,z+e*.0285,l,.003,.005,c);});
    for(let n=0;n<6;n++)box(x-l/2+.0145+n*(l-.029)/5,y+h*.0255,z,.0052,.0035,.05,c);
    if(k%3===0)for(let n=0;n<6;n++)box(x-l/2+.0145+n*(l-.029)/5,y,z+Math.sign(z)*.0302,.0052,.042,.0035,c);
    box(x+l/2+.0012,y,z,.002,.042,.003,shadow);
    if((i+k)%3===0)box(x+.018,y+h*.0276,z,.022,.0012,.03,bright);
  }

  // The bridge at the bow: a blunt cab with one wide window, on a neck.
  loft([[.36,0,0,.08,.09],[.385,0,0,.1,.16],[.445,0,0,.1,.166],[.478,-.004,0,.074,.13],[.49,-.008,0,.05,.1]],paint,.62);
  loft([[.392,.05,0,.03,.1],[.43,.054,0,.034,.104],[.452,.05,0,.02,.09]],bright,.6);
  box(.456,.0445,0,.012,.013,.088,lamp);box(.4835,.006,0,.006,.012,.09,lamp);
  both(s=>{
    box(.418,0,s*.0835,.046,.05,.006,sign);box(.418,0,s*.086,.016,.03,.004,shadow);
    box(.468,-.022,s*.036,.03,.02,.026,iron);box(.4845,-.022,s*.036,.004,.012,.018,work);
    box(.41,.077,s*.03,.0026,.03,.002,iron);
  });
  box(.41,.0915,0,.004,.003,.074,steel);box(.372,0,0,.01,.112,.15,sign);
  // A crane straddles the stacks. It runs on the outer frames.
  const at=first+pitch*(crane-.5),hook=r()<.5?.062:-.062;
  both(s=>{for(const h of [-.016,.016])box(at+h,.035,s*.1605,.009,.12,.01,sign);box(at,-.022,s*.1605,.06,.014,.013,steel);box(at,.0975,s*.1605,.05,.008,.012,sign);});
  for(const h of [-.016,.016])box(at+h,.0975,0,.009,.014,.33,sign);
  box(at,.0915,hook,.052,.018,.038,iron);box(at,.079,hook,.03,.01,.022,carbon);both(s=>box(at+.016,.106,s*.12,.009,.004,.012,work));

  // The drives stand in one broad block behind the cargo.
  loft([[-.452,0,0,.09,.2],[-.43,0,0,.116,.25],[-.32,0,0,.122,.262],[-.29,0,0,.1,.22]],paint,.62);
  for(let i=0;i<3;i++)box(-.415+i*.04,0,0,.016,.13,.272,i===1?sign:iron,.62);
  both(s=>{
    loft([[-.42,.061,s*.06,.018,.05],[-.36,.066,s*.06,.026,.054],[-.32,.06,s*.06,.012,.04]],steel,.6);
    box(-.37,.08,s*.06,.05,.004,.03,shadow);box(-.37,-.066,s*.06,.07,.014,.05,carbon);
    box(-.33,0,s*.134,.03,.03,.004,lamp);
    yard.engine(-.505,0,s*.082,.076,f.color);
  });
  yard.engine(-.505,0,0,.064,f.color);
  // Tanks and pipes in the gap between the drives and the first row.
  both(s=>{yard.tube(-.287,0,s*.05,.016,.09,brass,12);box(.06,.012,s*.022,.66,.006,.005,brass);});
  for(let i=0;i<26;i++){
    const aft=i%2,x=aft?r.range(-.43,-.31):r.range(.385,.44),z=r.range(-.1,.1)*(aft?1:.65),y=aft?.062:.05;
    if(aft&&Math.abs(Math.abs(z)-.06)<.034)continue;
    for(const h of aft?[-1,1]:[-1])box(x,h*y,z,r.range(.008,.03),r.range(.004,.009),r.range(.006,.018),r.pick([carbon,iron,steel,paint]));
  }
}

function ear(yard,f,r,load){
  const loft=yard.loft.bind(yard),box=yard.box.bind(yard),both=fn=>{fn(-1);fn(1);};
  const {sin,cos,PI,min,max,sqrt}=Math;
  const hull=r.pick([0x856850,0x665144,0x62544b,0x72594d]),ceramic=r.pick([0xaa9780,0x968679,0xa9a190]),ribs=0x342b28,black=0x19191b;
  const lamp=f.color.clone().multiplyScalar(2.79);
  // How many husks there are on a side, whether port hangs half a husk behind
  // starboard, where the ear is fattest, and a husk that has been picked.
  const n=4+Math.floor(r()*3),lag=r()<.5?.5:0,fat=r.range(.25,.75),turn=Math.floor(r()*load.length),gone=r()<.6?Math.floor(r()*n*2):-1;
  const from=-.235,to=.285,step=(to-from)/(n+lag);
  yard.cargo=[from-.03,to+.03];
  // The spine bows over the cargo, ring after ring.
  const yAt=x=>.052-.16*(x-.02)**2,body=(x,d)=>[x,yAt(x),0,.052*d,.046*d];
  loft([-.36,-.22,-.06,.1,.24,.36].map(x=>body(x,.9)),black,.5,10);
  for(let j=0;j<15;j++){const x=-.315+j*.045;loft([body(x,1.02),body(x+.012,1.3),body(x+.03,1.1)],j%4===1?brass:hull,.52,10);}

  // A husk lies along the ship and leans outwards, its point ahead.
  both(s=>{for(let i=0;i<n;i++){
    const u=(i+.5+(s>0?0:lag))/(n+lag),x=from+(to-from)*u,k=1-.5*(u-fat)**2-.06*(i%2),R=.0735*k,l=Math.max(step*1.3,R*1.72);
    const z=.027+R*.93,y=-.006+.012*cos(i*2.1+turn),c=load[(i*2+(s>0?0:1)+turn)%load.length],lean=.018;
    const at=(v,g=1)=>[x-l/2+l*v,y-.01*v,s*(z+lean*(v-.5)),2*R*g*.96,2*R*g,s*.5],grow=v=>sin(PI*min(1,.07+.93*v**.86))**.62;
    const arm=(up,mat)=>loft([[x-l*.42,yAt(x)+up*.006,s*.016,.014,.02],[x-l*.2,y+up*R*.98,s*(z-R*.3),.012,.02],[x+l*.02,y+up*R*.9,s*(z+R*.52),.011,.018],[x+l*.2,y+up*R*.42,s*(z+R*.985),.007,.01]],mat,.5,6);
    if((s>0?0:n)+i===gone){arm(1,ceramic);arm(-1,ribs);loft([[x-l*.4,y,s*.03,.03,.02],[x-l*.3,y,s*.05,.05,.05],[x-l*.22,y,s*.055,.02,.03]],ribs,.5,8);continue;}
    loft([0,.1,.24,.42,.6,.78,.92,1].map(v=>at(v,max(.06,grow(v)))),c,.5,12);
    // The cup it grew in, with a bronze lip, and the seam along its side.
    loft([-.02,.1,.24,.36].map(v=>at(v,max(.12,grow(max(0,v)))*1.07)),i%2?ceramic:hull,.5,12);
    loft([at(.35,grow(.36)*1.1),at(.39,grow(.4)*1.1)],brass,.5,12);
    for(let j=0;j<3;j++){const v=.47+j*.13,q=at(v,grow(v));loft([[q[0]-.009,q[1]+R*grow(v)*.5,q[2]+s*R*grow(v)*.84,.005,.008],[q[0]+.009,q[1]+R*grow(v+.05)*.5,q[2]+s*(.002+R*grow(v+.05)*.84),.005,.008]],j===1?lamp:black,.5,4);}
    arm(1,i%2?hull:ceramic);arm(-1,ribs);
  }});

  // Two shells in scales cradle the ear from below and run out in a point beside
  // the head, as they close round a warship.
  const reach=r.range(.74,.86),shell=(u,k=1)=>{const q=sin(PI*min(1,.1+u*.83))**.8*sqrt(1-u**9);return [-.47+reach*u,-.066-.02*sin(PI*u)+.03*u*u,.045+.13*sin(min(1,u/.5)*PI/2)-.095*max(0,(u-.5)/.5)**2,(.012+.05*q)*k,(.008+.036*q)*k];};
  both(s=>{
    const run=(a,b,k,c)=>loft(Array.from({length:5},(_,i)=>{const [x,y,z,h,w]=shell(a+(b-a)*i/4,k*(i%4?1:.94));return [x,y,s*z,h,w,-s*.5];}),c,.47,8);
    run(0,1,.8,ribs);
    for(let j=0;j<7;j++){run(j/7+.004,(j+1)/7-.008,1.06,j%3===1?hull:ceramic);if(j)run(j/7-.006,j/7+.004,1.1,j%2?brass:ribs);}
    // Swept blades stand on the engine block, as on their battleships.
    for(const [i,a] of [.5,1.02].entries()){
      const m=(u,k=1)=>{const q=.03+(.13-.024*i)*u;return [-.3-.15*u-.02*i,.03+q*sin(a+.5),s*q*cos(a)*.95,(.06-.05*u)*k,(.026-.02*u)*k,s*(.4+.3*u)];};
      loft([1,.66,.33,0].map(u=>m(u)),i?hull:ceramic,.45,8);loft([.66,.6].map(u=>m(u,1.12)),brass,.45,8);
    }
    const e=shell(.05);loft([[-.455,e[1]+.012,s*.088,.03,.03],[-.38,-.04,s*.085,.07,.066],[-.29,-.02,s*.05,.03,.04]],hull,.5,10);
    yard.engine(-.478,-.034,s*.088,.054,f.color,true);
  });
  // The block that drives it, ringed like the spine.
  loft([[-.47,.008,0,.07,.07],[-.43,.01,0,.118,.13],[-.34,.014,0,.128,.15],[-.265,.02,0,.09,.096],[-.225,.03,0,.04,.05]],hull,.5,12);
  for(let j=0;j<3;j++){const x=-.428+j*.048;loft([[x,.01,0,.128,.15],[x+.012,.01,0,.14,.164],[x+.022,.01,0,.128,.15]],j===1?brass:ribs,.5,12);}
  yard.engine(-.495,.008,0,.078,f.color,true);

  // The head: a small ribbed bulb between two horns that close ahead of it.
  loft([[.29,yAt(.29),0,.05,.045],[.325,.03,0,.096,.108],[.37,.022,0,.112,.13],[.415,.01,0,.088,.1],[.45,0,0,.03,.034]],hull,.5,12);
  for(let j=0;j<3;j++){const x=.327+j*.034,d=[.103,.117,.1][j];loft([[x-.006,.03-.008*j,0,d*.94,d*1.1],[x+.002,.03-.008*j,0,d*1.03,d*1.2],[x+.01,.029-.008*j,0,d*.94,d*1.1]],j===1?brass:ribs,.5,12);}
  loft([[.315,.082,0,.01,.012],[.35,.09,0,.022,.03],[.4,.062,0,.03,.034],[.44,.026,0,.012,.014]],ceramic,.46,8);
  both(s=>{
    loft([[.325,.006,s*.062,.03,.02],[.365,0,s*.086,.056,.03],[.42,-.006,s*.082,.05,.028],[.47,-.014,s*.056,.032,.02],[.515,-.022,s*.018,.006,.005]],ceramic,.46,10);
    loft([[.41,-.005,s*.0835,.054,.031],[.418,-.006,s*.0825,.053,.0305]],brass,.46,10);
    for(let j=0;j<3;j++)box(.384+j*.017,.046-.011*j,s*(.036-.004*j),.008,.008,.008,lamp,.5);
  });
}

function tow(yard,f,r,load){
  const loft=yard.loft.bind(yard),both=fn=>{fn(-1);fn(1);};
  const {slate,pale,deep,vein,light,dim,stone,seam,drive}=mason(yard,f,r);
  // One string of great blocks, or two of smaller ones that lie in step or not.
  // Each block is turned a little from the one before it.
  const two=r()<.4,n=two?4+Math.floor(r()*2):3+Math.floor(r()*3),twist=r.pick([0,.3,-.3,.5]),turn=Math.floor(r()*load.length),lag=two&&r()<.5?.5:0;
  const from=-.215,to=.305,gap=.024;
  yard.cargo=[from-.02,to+.02];
  // A block is quarried, not grown: a broad prism with its ends cut slantwise, a
  // vein round it, and sometimes a crust of points.
  function block(x0,x1,z,h,w,bank,c,crust){
    const l=x1-x0,at=(u,k)=>[x0+l*u,0,z,h*k,w*k,bank],cut=Math.min(.24,.032/l);
    loft([at(0,.58),at(cut,1),at(1-cut,1),at(1,.58)],c,.5,6);
    for(const u of [cut+.1,.9-cut])loft([at(u,1.025),at(u+.03,1.025)],vein,.5,6);
    // Two facets are polished, and lighter.
    loft([at(.34,1.012),at(.5,1.03),at(.66,1.012)],pale,.5,6);
    for(let i=0;i<crust;i++){
      const a=bank+r.range(-.5,.5)+(i%2?Math.PI:0),x=x0+l*r.range(.3,.7),d=r.range(.02,.034),y=Math.cos(a)*h*.46,q=z+Math.sin(a)*h*.46;
      for(let j=0;j<3;j++){const e=.012*(j-1);loft([[x+e-.012,y,q+e,.012,.012],[x+e,y+Math.cos(a)*d*.6,q+e+Math.sin(a)*d*.6,d*1.5,.018],[x+e+.014,y+Math.cos(a)*d*.4,q+e,.01,.01]],j===1?c:vein,.5,5);}
    }
  }
  const strings=two?[-1,1]:[0];
  for(const s of strings){
    const m=n,behind=s<0?lag:0,l=(to-from)/(m+lag),w=two?.148:.272,h=two?.142:.158;
    for(let i=0;i<m;i++){
      const k=two?1:1-.09*Math.abs(i-(m-1)*.45),x=from+l*(i+behind),z=s*.086;
      block(x+gap/2,x+l-gap/2,z,h*k,w*k,twist*(i-(m-1)/2)*(s||1),load[(i*2+(s>0?1:0)+turn)%load.length],r()<.45?2:0);
      // The light that pulls it shows in the gap.
      if(i<m-1||lag)seam(x+l-gap*1.3,x+l+gap*1.5,0,z,h*.5,w*.42);
    }
    seam(from-.07,from+.04,0,s*.07,.026,.04);seam(to-.03,to+.07,0,s*.06,.022,.03);
  }
  // Loose needles keep the string straight, two after each other on every side.
  const high=two?.096:.112;
  for(const [i,a] of [0,Math.PI,Math.PI/2,-Math.PI/2].entries()){
    const y=Math.cos(a)*high,z=Math.sin(a)*.169,mid=r.range(-.02,.1),c=[pale,deep,slate,pale][i],out=i<2?[Math.sign(y)*.012,0]:[0,Math.sign(z)*.012];
    stone(-.37+.03*(i%3),mid+.06,y-out[0]*.4,z-out[1]*.4,i<2?.022:.034,i<2?.034:.02,{belly:.3,mat:c,lift:out[0]*.9,sweep:out[1]*.9});
    stone(mid-.03,.4-.035*i,y+out[0]*.3,z+out[1]*.3,i<2?.02:.03,i<2?.03:.018,{belly:.36,mat:i%2?slate:c,lift:-out[0],sweep:-out[1]});
  }

  // The tug: a cloven splinter with its light between the halves.
  stone(.315,.535,.03,0,.07,.13,{belly:.3,lift:-.018});stone(.325,.5,-.032,0,.062,.11,{belly:.34,lift:.014,mat:pale});
  seam(.33,.5,0,0,.018,.1);both(s=>{stone(.31,.45,0,s*.07,.06,.034,{belly:.4,sweep:-s*.022,mat:deep});loft([[.372,.006,s*.089,.006,.004],[.4,.005,s*.085,.01,.006],[.425,.004,s*.078,.005,.004]],light,.5,5);});
  // The drives burn in a broken crown behind the last block.
  stone(-.46,-.235,0,0,.104,.15,{belly:.45,mat:slate});
  for(let i=0;i<8;i++){
    const a=(i+.5)*Math.PI/4,y=Math.cos(a)*.088,z=Math.sin(a)*.134,l=.13+.04*Math.sin(i*2.4+turn);
    stone(-.36-l*.6,-.36+l*.55,y,z,.04,.03,{belly:.42,mat:i%3?slate:pale,bank:-a});
  }
  both(s=>drive(-.43,0,s*.092,.046));drive(-.455,.0,0,.056);
}
