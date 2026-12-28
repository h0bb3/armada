import * as T from 'three';
import {clamp,lerp} from './world.js';
import {steel,armor,bright,iron,carbon,shadow,brass,enamel} from './paint.js';

// Every class has its own plan. Beam and height are shares of W and H at
// stations along the keel, read by the armour, the windows and the fittings.
const plans=[null,
  {W:.066,H:.05,nose:.5,beam:[[-.46,.8],[-.3,1],[-.02,.88],[.16,.5],[.5,.3]],
    high:[[-.46,.8],[-.2,1],[.1,.9],[.3,.66],[.5,.42]]},
  {W:.08,H:.058,nose:.515,beam:[[-.46,.85],[-.28,1.08],[-.05,.82],[.14,.6],[.24,.62],[.34,1.42],[.45,1.36],[.515,.94]],
    high:[[-.46,.84],[-.25,1.04],[.1,.8],[.24,.78],[.36,.86],[.515,.5]]},
  {W:.112,H:.08,nose:.35,beam:[[-.46,.82],[-.25,1.02],[.1,1.04],[.27,.86],[.35,.56]],
    high:[[-.46,.86],[-.2,1],[.12,.92],[.3,.66],[.35,.5]]},
  {W:.096,H:.062,nose:.5,beam:[[-.46,.96],[-.25,1.06],[.1,.92],[.36,.62],[.5,.36]],
    high:[[-.46,.9],[-.2,1],[.2,.92],[.4,.62],[.5,.4]]}];
function along(stations,x){
  let i=1;while(i<stations.length-1&&stations[i][0]<x)i++;
  const [a,p]=stations[i-1],[b,q]=stations[i];
  return lerp(p,q,clamp((x-a)/(b-a),0,1));
}
export function kinetic(yard,f,rank,r,medic=false){
  const flat=medic==='carrier';if(flat)medic=false;
  const box=yard.box.bind(yard),loft=yard.loft.bind(yard);
  const plan=plans[rank],W=plan.W*f.arm,H=plan.H;
  const lamp=f.color.clone().lerp(new T.Color(1,.92,.79),.64).multiplyScalar(2.6);
  const paint=medic?0xb4bab4:r.pick([armor,steel,0x697077,0x73736a]),mark=medic?0x1f7a4a:r.pick([enamel,brass,0x5c4235,0x3f5563]);
  const aid=new T.Color(.25,1,.5).multiplyScalar(2.4);
  const height=x=>H*along(plan.high,x),beam=x=>W*along(plan.beam,x);
  const both=fn=>{fn(-1);fn(1);};

  // Pressure hull, then segmented armour with gaps down to the frames.
  const stations=[-.458,-.3,-.05,.12,.25,.35,plan.nose].filter((x,i,a)=>!i||x>a[i-1]&&x<=plan.nose);
  loft(stations.map(x=>[x,0,0,height(x)*1.38,beam(x)*1.6]),iron,.48);
  const count=rank>2?11:9,run=(plan.nose-.004+.427)/count;
  for(let i=0;i<count;i++){
    const a=-.427+i*run,b=a+run-.006,m=(a+b)/2;
    const color=i===3?mark:r.pick([paint,paint,steel,armor]);
    const ring=(x,d)=>[x,-.002,0,height(x)*1.68*d,beam(x)*1.81*d];
    loft([ring(a,.92),ring(a+.007,1),ring(m,1.012),ring(b-.007,1),ring(b,.896)],color,.63);
    both(s=>{
      const z=beam(m)*.67*s;
      box(m,height(m)*.7,z,run*.6,.014,.015,iron);
      for(let j=0;j<4;j++)box(a+.018+j*.013,height(a)*.78,z,.007,.012,.014,j===1?steel:carbon);
    });
  }
  // Recessed window galleries inside the longitudinal seam.
  both(s=>{
    for(let i=0;i<14;i++){
      const x=-.396+i*.052;if(x>plan.nose-.05)break;
      const z=beam(x)*s;
      box(x,-.004,z*.89,.05,height(x)*.32,.017,shadow);
      box(x,.008,z*.946,.049,.003,.012,steel);
      if(i%3)box(x+.006,.0007,z*.98,.026,.0018,.003,lamp);
      if(rank>1)for(let k=0;k<4;k++)box(x-.021+k*.014,-.003,z*.99,.003,height(x)*.24,.004,k%2?steel:iron);
    }
  });
  const pod=(x,y,z,size,l,c=paint)=>{
    // An armoured nacelle: intake lip, ribbed barrel and the drive bell.
    loft([[x-l*.5,y,z,size*1.5,size*1.5],[x-l*.32,y,z,size*1.95,size*1.8],[x+l*.12,y,z,size*1.9,size*1.75],
      [x+l*.42,y,z,size*1.35,size*1.2],[x+l*.5,y,z,size*.8,size*.72]],c,.58);
    for(let j=0;j<4;j++)box(x-l*.3+j*l*.13,y,z,l*.045,size*2.05,size*1.9,j===2?mark:iron,.6);
    yard.engine(x-l*.5-size*.75,y,z,size,f.color);
  };
  if(medic)tender();else if(flat)carrier();else ({1:destroyer,2:cruiser,3:battleship,4:carrier})[rank]();

  function tender(){
    // A yard that flies: four white drums amidships, two long arms that close
    // round a hurt ship, and a rack of drones between them.
    both(s=>{
      for(const x of [-.17,-.055]){
        yard.tube(x,.004,s*.094,.098,.074,paint,14);
        for(const d of [-.036,.036])yard.tube(x+d,.004,s*.094,.008,.079,mark,14);
        yard.tube(x,.004,s*.094,.006,.0785,aid,14);
      }
      loft([[-.42,.004,s*.04,.03,.05],[-.36,.008,s*.09,.03,.07],[-.24,.006,s*.09,.024,.05]],iron,.5);
      pod(-.33,.004,s*.1,.036,.17);
      // Shoulder, elbow and the working hand with its lamps.
      loft([[.1,.004,s*.05,.05,.05],[.17,.008,s*.12,.04,.04],[.215,.01,s*.142,.036,.034]],paint,.5);
      yard.tube(.215,.01,s*.142,.03,.05,mark,12);
      loft([[.22,.01,s*.142,.03,.026],[.36,.012,s*.138,.026,.022],[.45,.01,s*.112,.022,.02]],paint,.5);
      loft([[.25,.027,s*.142,.004,.008],[.4,.027,s*.132,.004,.008]],aid,.5,4);
      yard.tube(.45,.01,s*.112,.024,.036,mark,12);
      loft([[.455,.01,s*.11,.018,.018],[.5,.006,s*.084,.014,.012],[.515,.004,s*.07,.006,.006]],steel,.5);
      box(.508,.005,s*.076,.008,.01,.012,aid);
    });
    for(let i=0;i<4;i++)for(const s of [-1,1]){
      box(.19+i*.044,.034,s*.022,.034,.006,.03,iron,.4);
      loft([[.177+i*.044,.043,s*.022,.006,.008],[.192+i*.044,.044,s*.022,.009,.02],[.207+i*.044,.043,s*.022,.004,.006]],i%2?paint:mark,.5,6);
    }
    // The green cross can be read from above and below.
    for(const h of [-1,1]){box(-.1,h*.046,0,.1,.006,.026,aid,.2);box(-.1,h*.046,0,.028,.006,.084,aid,.2);}
    yard.engine(-.5,0,0,.056,f.color);
  }
  function destroyer(){
    // A gun boat on two booms, with a tall ventral sail for the sensors.
    both(s=>{
      loft([[-.4,.008,s*.05,.03,.05],[-.33,.012,s*.1,.026,.075],[-.2,.012,s*.1,.022,.06],[-.14,.006,s*.05,.02,.04]],iron,.5);
      pod(-.29,.012,s*.122,.034,.27);
      // Two long prow blades with a slot between them.
      loft([[.12,-.002,s*.026,.055,.034],[.34,.002,s*.028,.044,.024],[.5,.006,s*.031,.03,.017],[.525,.004,s*.031,.012,.01]],steel,.46);
      box(.41,.006,s*.031,.05,.048,.026,mark,.5);
      box(.3,-.02,s*.044,.16,.008,.006,iron);
    });
    loft([[.1,0,0,.03,.022],[.44,.003,0,.014,.01]],lamp,.5,6);
    loft([[-.34,-.05,0,.05,.03],[-.29,-.1,0,.075,.018],[-.255,-.142,0,.03,.012]],paint,.5);
    loft([[-.3,-.03,0,.07,.026],[-.2,-.05,0,.05,.02],[-.1,-.03,0,.03,.018]],steel,.5);
    box(-.262,-.145,0,.075,.02,.028,iron,.6);box(-.226,-.145,0,.004,.007,.018,lamp);
    yard.engine(-.505,0,0,.052,f.color);
  }
  function cruiser(){
    // Hammerhead bow, slim gun deck, four drives on crossed pylons.
    for(const h of [-1,1])both(s=>{
      loft([[-.38,h*.012,s*.03,.03,.05],[-.3,h*.044,s*.085,.026,.06],[-.2,h*.044,s*.085,.02,.05],[-.12,h*.012,s*.04,.018,.03]],iron,.5);
      pod(-.3,h*.058,s*.106,.034,.25,h>0?paint:steel);
    });
    both(s=>{
      loft([[.3,0,s*.1,.05,.03],[.35,0,s*.12,.074,.04],[.45,0,s*.118,.07,.038],[.505,0,s*.1,.04,.026]],paint,.5);
      for(let i=0;i<3;i++)box(.355+i*.036,0,s*.122,.022,.082,.044,i===1?mark:iron,.55);
      box(.5,.014,s*.085,.014,.012,.036,lamp);box(.5,-.012,s*.085,.016,.01,.046,shadow);
      loft([[-.17,-.016,s*.07,.05,.05],[.1,-.02,s*.066,.04,.04],[.26,-.014,s*.05,.022,.02]],steel,.63);
    });
    box(.505,0,0,.022,.026,.09,carbon,.5);
    for(let i=0;i<4;i++)box(.516,0,-.03+i*.02,.006,.012,.008,i%3?lamp:brass);
    yard.engine(-.5,0,0,.056,f.color);
  }
  function battleship(){
    // Two armoured rams hold the mass driver between them.
    both(s=>{
      loft([[.17,0,s*.07,.09,.07],[.3,0,s*.076,.106,.062],[.42,.002,s*.07,.082,.05],[.51,.004,s*.06,.046,.03],[.528,.004,s*.057,.018,.014]],paint,.46);
      for(let i=0;i<4;i++)box(.255+i*.062,0,s*(.077-i*.002),.04,.115-i*.012,.07-i*.004,i===1?mark:steel,.5);
      loft([[.24,0,s*.036,.05,.006],[.49,.002,s*.036,.028,.005]],lamp,.5,4);
      // Belt armour in staggered slabs over lit coolant gaps.
      loft([[-.27,0,s*.118,.03,.05],[.24,0,s*.11,.024,.04]],shadow,.5);
      for(const h of [-1,1])for(let i=0;i<6;i++){
        const x=-.232+i*.084+(h>0?.02:0);
        loft([[x-.038,h*.031,s*.118,.05,.044],[x-.03,h*.035,s*.13,.058,.05],[x+.032,h*.035,s*.13,.058,.05],[x+.038,h*.031,s*.118,.05,.044]],
          (i+(h>0))%5===2?mark:r.pick([paint,armor,steel]),.56);
        if(i%2)box(x+.041,0,s*.142,.005,.012,.006,lamp);
      }
      pod(-.37,0,s*.108,.05,.2);
      yard.engine(-.49,-.05,s*.046,.042,f.color);
      yard.engine(-.49,.05,s*.046,.042,f.color);
    });
    // The driver's exposed barrel with its field coils.
    yard.tube(.38,0,0,.24,.024,carbon,8);
    for(let i=0;i<7;i++)yard.tube(.285+i*.034,0,0,.011,.038,i%2?iron:brass,8);
    yard.tube(.503,0,0,.008,.016,lamp,8);
  }
  function carrier(){
    // Two launch pontoons. The island stands to port, the open hangar wells
    // and the launch tubes to starboard. No runway: nothing lands on wheels here.
    both(s=>{
      const z=.148;
      for(const h of [-1,1]){
        loft([[-.33,h*.026,s*z*.94,.026,.062],[-.26,h*.034,s*z,.032,.084],[.3,h*.034,s*z*.98,.032,.08],
          [.41,h*.026,s*z*.86,.026,.056],[.46,h*.016,s*z*.8,.014,.034]],h>0?paint:steel,.77);
      }
      loft([[-.3,0,s*z*.9,.04,.044],[.38,0,s*z*.86,.036,.036]],shadow,.74);
      for(let i=0;i<15;i++){
        const x=-.27+i*.044,e=s*(z+.034-Math.max(0,x-.2)*.12);
        box(x,0,e,.007,.066,.014,i%5?steel:mark);
        box(x+.018,.014,e*.985,.014,.0018,.003,i%3?lamp:brass);
        box(x+.018,-.014,e*.985,.02,.002,.003,iron);
      }
      for(let i=0;i<5;i++)loft([[-.24+i*.13,0,s*.07,.034,.05],[-.2+i*.13,0,s*.112,.026,.05]],iron,.5);
      box(.462,0,s*z*.8,.006,.012,.026,lamp);
      pod(-.375,0,s*.142,.045,.17);
      yard.engine(-.495,-.018,s*.052,.05,f.color);
    });
    // Open wells, deep enough to keep their floors in shadow. The craft lie in
    // cradles and lift straight out between the lit walls. The whole deck
    // stays below the barrels of the guns beside it at their lowest.
    const mid=.052,floor=.0585,rim=.0755,pitch=.079;
    box(-.0025,floor-.006,mid,pitch*5+.01,.012,.088,iron);
    for(let i=0;i<=5;i++)box(-.2+i*pitch,(floor+rim)/2,mid,.011,rim-floor,.088,i%5?steel:paint,.3);
    for(let i=0;i<5;i++){
      const x=-.1605+i*pitch,shut=!i||i===4;
      both(s=>{
        const z=mid+s*.039;
        box(x,(floor+rim)/2-.001,z,pitch-.009,rim-floor-.002,.01,paint,.3);
        if(shut)box(x,rim-.004,mid+s*.0172,pitch-.014,.005,.0325,i?steel:mark);
        else box(x,floor+.011,z-s*.0056,pitch-.02,.0026,.0016,lamp);
      });
      if(shut)continue;
      both(s=>box(x+s*(pitch/2-.0062),floor+.011,mid,.0016,.0026,.05,lamp));
      box(x,floor+.0005,mid,pitch-.014,.001,.066,shadow);
      for(let k=0;k<6;k++){
        const cx=x+(k%2?.0165:-.0165),cz=mid+(Math.floor(k/2)-1)*.021;
        box(cx,floor+.002,cz,.011,.003,.004,iron);
        if((k*5+i*3)%7===3)continue; // out on patrol
        loft([[cx-.009,floor+.0055,cz,.003,.004],[cx+.001,floor+.006,cz,.0038,.0044],[cx+.011,floor+.0055,cz,.0008,.001]],k%3?bright:mark,.6,6);
        loft([[cx-.0085,floor+.0053,cz,.001,.0165],[cx+.003,floor+.0053,cz,.001,.003]],steel,.5,4);
      }
    }
    // An armoured trunk feeds two tubes that fire over the bow.
    box(.275,.047,mid,.16,.013,.06,iron,.4);
    for(let i=0;i<5;i++)box(.217+i*.027,.052,mid,.016,.008,.064,i===2?mark:i%2?steel:paint,.4);
    for(const z of [.031,.071]){
      yard.tube(.415,.038,z,.15,.028,steel,10);
      for(let i=0;i<4;i++)yard.tube(.356+i*.04,.038,z,.012,.034,i===3?mark:iron,10);
      yard.tube(.4915,.038,z,.003,.025,lamp,10);yard.tube(.4935,.038,z,.003,.019,shadow,10);
    }
    box(.42,.028,mid-.012,.12,.012,.05,iron,.5);
    box(.507,-.004,0,.012,.03,.05,shadow,.5);
  }

  // Command island. Three different works, one per class of ship.
  const bx=rank===4?-.19:-.236,bz=rank===4?-.046:0,top=height(bx)*.8;
  const tier=(x,y,z,l,h,w,c)=>box(x,y,z,l,h,w,c,.72);
  const mast=(x,z,h,y)=>{
    box(x,y+h/2,z,.0026,h,.0019,iron);box(x,y+h,z,.003,.0016,.011,steel);box(x,y+h*.7,z,.0024,.0014,.017,steel);
  };
  if(rank===3){
    // Twin towers with an open bridge between them.
    tier(bx,top+.012,0,.2,.03,.1,paint);tier(bx-.01,top+.034,0,.15,.018,.084,armor);
    both(s=>{
      loft([[bx-.062,top+.07,s*.03,.075,.024],[bx+.03,top+.064,s*.03,.062,.026],[bx+.058,top+.05,s*.03,.03,.02]],s>0?paint:steel,.6);
      for(let i=0;i<3;i++)box(bx-.004,top+.058+i*.016,s*.0435,.07-i*.012,.0026,.003,lamp);
      mast(bx-.05,s*.03,.05,top+.105);mast(bx-.03,s*.034,.03,top+.1);
    });
    box(bx+.012,top+.074,0,.036,.013,.044,bright,.6);box(bx+.031,top+.074,0,.003,.005,.038,lamp);
  }else if(rank===4){
    for(let i=0;i<5;i++){
      const y=top+.018*i;
      tier(bx-i*.007,y,bz,.17-i*.022,.022,.056-i*.006,i===3?carbon:i===4?bright:paint);
      if(i===3)tier(bx-.02,y,bz,.1,.0028,.043,lamp);
    }
    // Flight control and the traffic radar sit on the forward corner.
    loft([[bx+.02,top+.09,bz,.02,.02],[bx+.034,top+.104,bz,.024,.03],[bx+.05,top+.1,bz,.012,.024]],steel,.6);
    box(bx-.03,top+.104,bz,.006,.03,.05,iron);
    mast(bx-.05,bz,.06,top+.085);mast(bx-.02,bz+.012,.04,top+.085);
  }else{
    const tiers=rank===1?3:4;
    for(let i=0;i<tiers;i++){
      const y=top+.016*i;
      tier(bx-i*.012,y,0,.17-i*.032,.02,.076-i*.012,i===tiers-1?bright:i===tiers-2?carbon:paint);
      if(i===tiers-2)tier(bx-i*.012+.001,y,0,.1,.0026,.054,lamp);
    }
    mast(bx-.05,.012,.045,top+.03);mast(bx-.036,-.014,.03,top+.04);
    if(rank===2)both(s=>{
      // Phased array faces look out over both beams.
      loft([[bx+.03,top+.016,s*.05,.03,.012],[bx+.07,top+.014,s*.046,.03,.01]],iron,.6);
      box(bx+.05,top+.017,s*.054,.032,.02,.003,mark);
    });
  }

  const modules=rank===1?26:rank===2?58:rank===3?124:170;
  for(let i=0;i<modules;i++){
    const x=r.range(-.42,plan.nose-.12),z=r.range(-.57,.57)*beam(x);
    const y=height(x)*.79,dx=r.range(.006,.055),dz=r.range(.006,.019),dy=r.range(.006,.019);
    if(rank===4&&z>.008&&x>-.2)continue;
    box(x,y,z,dx,dy,dz,r.pick([carbon,iron,steel,paint]));
    if(i%3===0)box(x,y+dy*.5,z,dx*.79,.0035,dz*.46,i%6?armor:shadow);
    if(i%5===0)box(x,-y,z,dx,.016,dz,steel);
  }
  // Pipework and cable trays give the long decks a direction.
  for(let i=0;i<(rank>2?7:4);i++){
    const x=r.range(-.32,.1),l=r.range(.08,.22),z=r.range(-.5,.5)*beam(x+l/2);
    if(rank===4&&z>.008)continue;
    for(const h of [-1,1])box(x+l/2,h*height(x+l/2)*.86,z,l,.005,.0045,i%3?iron:brass);
  }

  // Three non-overlapping traverse circles on each side of the keel.
  // The aft pair sit out on reinforced shoulders, clear of the bow gun.
  for(const s of [1,-1]){
    const z=rank===4?.135:rank===3?.128:.103;
    const h=rank===3?.107:rank===4?.098:.085;
    both(side=>{
      const arm=z*side;
      box(.017,s*(h-.055),arm*.72,.087,.031,z*.95,iron,.6);
      box(.017,s*(h-.045),arm,.077,.055,.07,paint,.47);
      box(.017,s*(h-.023),arm,.067,.012,.063,carbon,.39);
      yard.mounts.push([.017,s*h,arm]);
    });
    const fore=height(.29)*.96+.031;
    box(.283,s*(fore-.042),0,.113,.052,.082,iron,.48);
    box(.283,s*(fore-.026),0,.079,.019,.071,paint,.55);
    yard.mounts.push([.283,s*fore,0]);
  }
  // Outboard launcher ramps, bolted flush to each class's flank.
  const cellGlow=new T.Color(0xff9f45).multiplyScalar(2.4);
  const rampZ=rank===3?.176:rank===4?.19:.092,rampY=rank===3?.061:rank===4?.052:.024;
  yard.ramp=[.194,rampY+.014,rampZ];
  both(side=>{
    const z=side*rampZ;
    box(.155,rampY,z*.62,.068,.024,Math.abs(z)*.85,iron,.5);
    box(.155,rampY+.006,z,.074,.026,.028,iron,.5);
    box(.166,rampY+.014,z,.054,.016,.024,mark,.55);
    for(let c=0;c<3;c++)box(.194,rampY+.014,z+side*(c-1)*.0065,.006,.008,.0045,cellGlow);
  });
}
