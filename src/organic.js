import {iron,brass} from './paint.js';
import * as T from 'three';

// Curved shells grown around a ribbed spindle. Each class has a plan of its own:
//   destroyer  a swallow, wings swept back from the beak
//   cruiser    an axe, the blade far forward on a long tail
//   battleship an open claw with a crown of raked blades
//   carrier    an eye, two shells that meet ahead of the bow
const {sin,PI,sqrt,min,max}=Math;
// Half-beam z, thickness h and w (0 to 1), and height y along a shell. x has
// to grow with u, since the shipyard lofts from stern to bow.
const plans=[null,
  u=>({x:-.5+.88*u,z:.014+.27*(1-u)**1.2,y:-.09*(1-u)**1.2,h:.12+1.05*sin(PI*u**1.4),w:.018+.1*sin(PI*u**1.4),bank:.22}),
  u=>({x:-.05+.5*u,z:.012+.262*sqrt(1-u*u*.995),y:.03*(1-u)**2,h:.16+.82*u**.7*sqrt(1-u**9),w:.022+.088*u**.8*sqrt(1-u**9),bank:.12*(1-u)}),
  u=>{const t=min(1,u/.34),hook=max(0,u-.4)/.6;return {x:-.47+.97*u,z:.05+.21*sin(t*PI/2)-.17*hook**1.5,y:-.012+.03*u*u,
    h:(.2+1.15*sin(PI*min(1,.16+u*.8))**.9)*sqrt(1-u**10),w:(.03+.088*sin(PI*min(1,.1+u*.86)))*sqrt(1-u**12),bank:.42-.3*u};},
  u=>({x:-.48+.985*u,z:.012+.282*sin(PI*u)**.62,y:.012*sin(PI*2*u),h:.2+1.2*sin(PI*u)**.7,w:.024+.062*sin(PI*u)**.8,bank:.34*sin(PI*u)})
];
export function organic(yard,f,rank,r){
  const loft=yard.loft.bind(yard);
  const hull=r.pick([0x856850,0x665144,0x62544b,0x72594d]),ceramic=r.pick([0xaa9780,0x968679,0xa9a190]);
  const ribs=0x342b28,black=0x19191b;
  const W=[0,.15,.2,.262,.315][rank]*f.arm;
  const height=[0,.05,.058,.081,.066][rank],arch=min(1.16,f.fin);
  const lamp=f.color.clone().multiplyScalar(2.79);
  // A ribbed spindle floats between scimitar-shaped outer shells. Hull
  // stations follow independent curves so the central void survives in silhouette.
  const yAt=x=>.014-.028*Math.cos(5*x);
  const body=(x,d)=>[x,yAt(x),0,d*height*1.54,d*height*1.17];
  loft([body(-.445,.1),body(-.35,.76),body(-.21,1.09),body(-.08,1.12),body(.09,.76),body(.28,.54),body(.42,.01)],black,.49,12);
  for(let j=0;j<18;j++){
    const x=-.362+j*.038,d=1.21-.9*Math.abs(x+.118)*1.64;
    loft([body(x,d*.91),body(x+.008,d),body(x+.02,d*.95)],j%5===0?brass:hull,.52,10);
  }
  for(const s of [-1,1]){
    // Keep the widest plate inside the beam that sight lines and boxes assume.
    const curl=min(r.range(.98,1.02)*f.arm,(.337-.045*min(1.12,f.sweep))/[1,.284,.274,.26,.294][rank]);
    const wing=(u,k=1,lift=0)=>{
      const p=plans[rank](min(1,max(0,u)));
      return [p.x,p.y*arch+lift,s*p.z*curl,height*p.h*k*1.12,p.w*k*min(1.12,f.sweep),s*p.bank];
    };
    const strip=(a,b,k,n,mat,lift=0)=>{
      const stages=[];
      for(let i=0;i<=n;i++)stages.push(wing(a+(b-a)*i/n,k*(i===0||i===n?.93:1),lift));
      loft(stages,mat,.47,10);
    };
    strip(0,1,.78,24,ribs);
    // Interlocking matte shell scales separated by thin warm inner ribs.
    const count=[0,6,6,8,11][rank];
    for(let j=0;j<count;j++){
      strip(j/count+.002,(j+1)/count-.004,1.06,4,j%4===0?hull:ceramic);
      strip(j/count+.004,j/count+.012,1.09,2,j%3===1?brass:ribs);
      if(j>0&&j<count-1){
        const p=wing((j+.15)/count);
        for(let i=0;i<3;i++){
          const a=wing((j+.14+.12*i)/count,.067,p[3]*.4);
          const b=wing((j+.22+.12*i)/count,.035,p[3]*.46);
          a[2]+=.34*p[4]*s;b[2]+=.34*p[4]*s;
          loft([a,b],i===0&&j%3===0?lamp:black,.55,6);
        }
      }
    }
    // The axe carries its engines on the tail, the others on the shells.
    if(rank===2){
      yard.engine(-.47,.004,s*.062,.05,f.color,true);
      loft([[-.44,.004,s*.06,.03,.03],[-.33,.004,s*.05,.05,.05],[-.16,0,s*.03,.02,.03]],hull,.5,10);
    }else{
      const e=wing(rank===1?.07:.16);
      yard.engine(e[0]-.035,e[1]-.006,e[2]*(rank===1?1:.86),rank===1?.036:.044,f.color,true);
    }
    // Sculpted torpedo launch pod seated directly onto each scimitar wing for every rank.
    const pod=wing(.62),podGlow=f.color.clone().lerp(new T.Color(0xb884ff),.55).multiplyScalar(2.4);
    const podY=pod[1]+pod[3]*.24,podZ=pod[2];
    if(s>0)yard.ramp=[pod[0]+.042,podY+.006,Math.abs(podZ)];
    loft([[pod[0]-.042,podY-.006,podZ,.024,.032],[pod[0]+.005,podY+.006,podZ,.03,.038],
      [pod[0]+.042,podY+.005,podZ,.014,.022]],brass,.48,8);
    yard.box(pod[0],pod[1]+pod[3]*.06,podZ,.056,Math.max(.024,pod[3]*.55),.024,ribs,.5);
    yard.box(pod[0]+.036,podY+.006,podZ,.014,.009,.016,podGlow,.5);
    // Swept bridges join the spindle to the shells and frame the void.
    const bridge=(x,z,c)=>loft([[x-.2,.001,s*.025,.055,.061],[x-.16,.017,s*z*.39,.05,z*.72],
      [x-.062,.01,s*z*.7,.041,z*.75],[x,.008,s*z*.76,.016,.04]],c,.52,10);
    if(rank===1)bridge(-.07,.15,hull);
    else if(rank===2){bridge(-.02,.2,hull);bridge(.29,.19,iron);}
    else for(let i=0;i<(rank===4?3:2);i++)bridge((rank===4?-.13:-.14)+i*.12,.262*curl,i?iron:hull);
    if(rank===2){
      // Tail fins above and below the engines, and bronze along the edge.
      for(const up of [1,-1])loft([[-.5,up*.15*arch,s*.03,.006,.004],[-.42,up*.105*arch,s*.034,.075,.01],[-.33,up*.045,s*.03,.06,.02],[-.24,up*.02,s*.02,.02,.02]],up>0?ceramic:hull,.45,8);
    }
    if(rank===3){
      // A crest along each claw, and teeth inside it.
      for(let i=0;i<4;i++){
        const p=wing(.3+i*.115),q=wing(.37+i*.115),e=wing(.425+i*.115);
        loft([[p[0],p[1]+p[3]*.36,p[2],.02,.02],[q[0],q[1]+q[3]*.52,q[2]*1.015,.05-.006*i,.016],[e[0],e[1]+e[3]*.44,e[2],.014,.008]],i%2?hull:ceramic,.45,8);
      }
      for(let i=0;i<3;i++){
        const p=wing(.7+i*.085),l=.052-.008*i;
        loft([[p[0]-.03,p[1],p[2]*.93,.03,.05],[p[0],p[1],p[2]*.93-s*l*.55,.024,.045],[p[0]+.045,p[1],p[2]*.93-s*l*1.35,.004,.006]],i%2?brass:hull,.5,8);
      }
    }
    if(rank===3){
      // The upper pair rises out of the engine block and rakes aft.
      const blade=(u,k=1)=>{
        const x=-.2-.27*u,a=.62+.5*u;
        const reach=.03+.145*Math.sin(u*1.7);
        return [x,.03+reach*Math.sin(a+.35)*arch,s*reach*Math.cos(a)*1.25,(.075-.066*u)*k,(.034-.028*u)*k,s*(.5+.25*u)];
      };
      const run=(a,b,k,c)=>loft(Array.from({length:6},(_,i)=>blade(a+(b-a)*i/5,k)),c,.45,10);
      run(0,1,.8,ribs);
      for(let i=0;i<5;i++){run(i/5+.01,(i+1)/5-.015,1.07,i%3?ceramic:hull);if(i)run(i/5-.006,i/5+.004,1.1,brass);}
      loft([[-.235,.06,s*.036,.022,.02],[-.12,.05,s*.04,.034,.026],[-.02,.03,s*.03,.012,.014]],brass,.5,8);
    }
    if(rank===4){
      // Three ranks of sails stand along the spine.
      const m=.22*arch;
      for(let i=0;i<3;i++){
        const x=-.362+.071*i,h=m*(1-i*.17),z=s*(.041+.014*i);
        loft([[x-.028,h,z+.046*s,.005,.005],[x+.024,h*.77,z+.041*s,.061,.014],
          [x+.08,h*.45,z+.026*s,.09,.028],[x+.142,.019,z,.064,.051],[x+.21,.007,z,.016,.022]],i===1?ribs:ceramic,.42,8);
        loft([[x-.029,h,z+.047*s,.003,.003],[x+.022,h*.86,z+.042*s,.014,.017],
          [x+.123,.035,z,.022,.023]],hull,.43,6);
      }
      // Lit brood bays hang between the shell and the spindle.
      for(let i=0;i<5;i++){
        const p=wing(.36+i*.085),z=p[2]*.6;
        loft([[p[0]-.03,p[1]-.004,z,.014,.02],[p[0],p[1]-.006,z,.034,.046],[p[0]+.034,p[1]-.004,z,.012,.016]],i%2?hull:ribs,.5,10);
        yard.box(p[0]+.002,p[1]-.024,z,.026,.003,.02,lamp,.6);
        loft([[p[0]-.006,p[1],z,.008,.012],[p[0]+.004,p[1]+.004,p[2]*.9,.012,.018]],ribs,.5,6);
      }
    }
    if(rank>=2){
      // Long dark observation galleries, docking lights and service trunks
      // break up the curved ceramic plates without repeating the other fleet's deck plan.
      const rail=(u,lift,edge)=>{
        const pt=wing(u),angle=pt[5],a=lift*pt[3],b=edge*pt[4]*s;
        pt[1]+=a*Math.cos(angle)-b*Math.sin(angle);pt[2]+=b*Math.cos(angle)+a*Math.sin(angle);
        pt[3]=.0068;pt[4]=.0048;return pt;
      };
      for(let i=0;i<20;i++){
        const u=(rank===2?.3:.2)+i*.027;
        const a=rail(u,.23,.47),b=rail(u+.026,.23,.47);
        loft([a,b],black,.52,4);
        for(let j=0;j<3;j++){
          const p=rail(u+j*.006+.003,.23,.489),q=rail(u+j*.006+.006,.23,.489);
          p[3]=q[3]=.0016;
          loft([p,q],(i+j)%4?lamp:brass,.58,4);
        }
      }
      for(let i=0;i<13;i++){
        const u=.22+i*.035;
        const a=rail(u,.495,.14),b=rail(u+.023,.495,.14);
        a[4]=b[4]=.015;
        loft([a,b],i%4?iron:brass,.45,4);
      }
    }
  }
  if(rank===1){
    // One tall sail and a keel hook on the centreline.
    loft([[-.42,.15*arch,0,.006,.005],[-.35,.115*arch,0,.07,.012],[-.26,.066,0,.09,.022],[-.15,.02,0,.05,.03]],ceramic,.45,8);
    loft([[-.415,.152*arch,0,.004,.004],[-.33,.128*arch,0,.012,.015],[-.2,.066,0,.012,.02]],brass,.5,6);
    loft([[-.3,-.05,0,.05,.03],[-.24,-.085,0,.036,.016],[-.14,-.1,0,.008,.005]],hull,.5,8);
  }
  yard.engine(-.428,0,0,height*.88,f.color,true);
  for(const up of [1,-1]){
    for(const s of [1,-1]){
      const z=s*Math.max(.108,W*.73),h=height*1.41+.021;
      loft([[-.074,-.005,z*.84,.055,.058],[-.011,up*(h*.39),z,.101,.082],
        [.057,up*(h*.47),z,.095,.064],[.149,-.033,z*.82,.023,.039]],hull,.47,10);
      yard.box(.019,up*(h-.03),z,.071,.036,.059,iron,.49);
      yard.mounts.push([.019,up*h,z]);
    }
    loft([[.186,.002,0,.026,.13],[.274,up*.016,0,.076,.124],[.34,.005,0,.024,.092]],ribs,.41,10);
    yard.mounts.push([.268,up*.071,0]);
  }
}
