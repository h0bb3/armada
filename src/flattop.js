import * as T from 'three';
import {steel,armor,bright,iron,carbon,shadow,brass,enamel} from './paint.js';

// The carrier of the grey fleet in Fleet. It shares nothing with the flagship,
// whose plan it once had: two hangar hulls lie side by side with an open slip
// between them, so that it reads as a fork from above, at any size. The wings
// leave through the slip (slip in styles.js). No runway: nothing lands on
// wheels here.
const P=.158; // from the keel to the middle of a hangar hull
export function flattop(yard,f,r){
  const box=yard.box.bind(yard),loft=yard.loft.bind(yard),both=fn=>{fn(-1);fn(1);};
  const lamp=f.color.clone().lerp(new T.Color(1,.92,.79),.5).multiplyScalar(2.6),glow=new T.Color(1,.56,.2).multiplyScalar(2.7),warmth=new T.Color(1,.5,.17).multiplyScalar(1.15);
  const paint=r.pick([armor,steel,0x697077]),mark=r.pick([enamel,brass,0x5c4235,0x3f5563]);
  // A parked craft, nose along +x or out over the side.
  const craft=(x,y,z,c,turn=0)=>{
    if(turn){loft([[x-.0035,y,z,.0055,.007],[x+.0035,y,z,.0055,.007]],c,.6,6);box(x,y,z+turn*.009,.003,.003,.012,c);box(x,y,z-turn*.005,.019,.0016,.006,steel);return;}
    loft([[x-.011,y,z,.0045,.006],[x+.002,y+.0005,z,.0058,.0066],[x+.014,y,z,.0012,.0016]],c,.6,6);
    loft([[x-.0105,y-.0004,z,.0015,.024],[x+.004,y-.0004,z,.0015,.005]],steel,.5,4);
  };

  // The body between the hangars ends amidships, in the gate to the slip.
  loft([[-.452,0,0,.066,.13],[-.4,0,0,.088,.17],[0,0,0,.088,.17]],iron,.6);
  for(let i=0;i<8;i++){
    const a=-.437+i*.0545,b=a+.049,k=i?1:.86;
    loft([[a,0,0,.092*k,.176*k],[a+.007,0,0,.101*k,.186*k],[b-.007,0,0,.101,.186],[b,0,0,.092,.176]],i===2?mark:r.pick([paint,paint,steel,armor]),.64);
  }
  both(s=>{
    box(.012,0,s*.082,.03,.1,.022,paint,.4);box(.022,.0,s*.0685,.012,.07,.004,glow);
    box(.012,s*.047,0,.03,.014,.184,paint,.4);box(.02,s*.0385,0,.014,.0035,.132,glow);
  });
  box(.0045,0,0,.008,.078,.142,shadow);
  // The cradle deck, lit along both edges, with the next craft ready on it.
  loft([[0,-.04,0,.014,.17],[.15,-.04,0,.014,.17],[.2,-.038,0,.01,.12]],iron,.5);
  box(.09,-.0315,0,.17,.003,.15,shadow);
  both(s=>{
    for(let i=0;i<5;i++)box(.032+i*.032,-.029,s*.07,.022,.003,.005,glow);
    box(.09,-.034,s*.079,.18,.012,.008,steel);
    for(let i=0;i<3;i++){box(.045+i*.044,-.0285,s*.034,.026,.004,.007,iron);if((i+(s>0))%4)craft(.045+i*.044,-.0225,s*.034,i%2?bright:mark);}
  });

  both(s=>{
    const z=s*P;
    // Roof and floor of a hangar hull, square at the bow, open over the side.
    for(const h of [-1,1]){
      loft([[-.4,h*.029,z,.026,.11],[-.35,h*.039,z,.026,.146],[.4,h*.039,z,.026,.146],[.44,h*.034,z,.018,.136]],h>0?paint:steel,.72);
      // The deck lies in broad plates with gaps down to the frame.
      for(let i=0;i<6;i++){
        const x=-.292+i*.128;
        loft([[x-.061,h*.0535,z,.01,.128],[x-.055,h*.055,z,.015,.136],[x+.055,h*.055,z,.015,.136],[x+.061,h*.0535,z,.01,.128]],i===(s>0?5:1)?mark:r.pick([armor,steel,paint,bright]),.7);
      }
    }
    // The flight deck line: a pale lip along the whole outer edge, and its lamps.
    loft([[-.36,.049,s*.233,.011,.016],[.42,.049,s*.233,.011,.016],[.444,.045,s*.224,.008,.01]],bright,.5);
    for(let i=0;i<17;i++)box(-.335+i*.045,.0495,s*.2414,.03,.0042,.003,lamp);
    // Inside, a lit wall behind the bays. The inner side is closed.
    box(.02,0,s*.146,.8,.058,.09,shadow);
    loft([[-.36,0,s*.092,.062,.018],[.425,0,s*.092,.062,.018]],paint,.4);
    // Rails of light along the slip show the way out.
    for(let i=0;i<10;i++)box(.045+i*.04,.0505,s*.0855,.03,.006,.006,glow);
    for(let i=0;i<8;i++)box(.215+i*.026,-.012,s*.0822,.012,.02,.003,i%2?lamp:shadow);
    for(let i=0;i<8;i++){
      const x=-.29+i*.084;
      box(x+.042,0,s*.213,.011,.062,.044,i%3===1?mark:steel,.4);
      box(x,.0195,s*.1925,.062,.006,.005,glow);box(x,-.002,s*.1918,.064,.038,.002,warmth);
      box(x,-.0235,s*.213,.066,.004,.038,iron);box(x,-.0225,s*.2335,.05,.0035,.002,glow);
      box(x,-.0212,s*.212,.052,.001,.024,warmth);
      if((i*3+(s>0?1:0))%4!==2)craft(x,-.0155,s*.212,i%2?bright:mark,s);
    }
    box(-.34,0,s*.205,.03,.062,.056,paint,.4);
    // The mouth of the hangar at the bow.
    box(.4245,0,z,.02,.05,.112,shadow);box(.4352,0,z,.002,.03,.098,warmth);
    for(const h of [-1,1]){box(.438,h*.0195,z,.005,.004,.104,glow);box(.434,0,z+h*.0625,.02,.056,.013,mark,.5);}
    for(const x of s>0?[-.055,.305]:[-.2,-.055,.305]){
      // Lifts, shut, with light in the seam round them.
      box(x,.063,z,.088,.003,.092,shadow);box(x,.0645,z,.074,.004,.078,s*x>0?mark:steel,.2);
      for(const h of [-1,1]){box(x,.0647,z+h*.0425,.078,.0024,.0035,glow);box(x+h*.0405,.0647,z,.0035,.0024,.08,glow);}
      box(x,.067,z,.074,.0015,.004,iron);
    }
    // One great drive for each hull.
    loft([[-.455,0,z,.074,.078],[-.43,0,z,.1,.108],[-.33,0,z,.104,.116],[-.29,0,z,.07,.09]],paint,.58);
    for(let i=0;i<4;i++)box(-.427+i*.028,0,z,.011,.11,.12,i===2?mark:iron,.6);
    yard.engine(-.515,0,z,.084,f.color);
    // Heavy frames carry the hangars.
    for(let i=0;i<4;i++)loft([[-.34+i*.1,0,s*.07,.05,.06],[-.3+i*.1,0,s*.1,.044,.06]],iron,.5);
  });
  // The stern gate, dark but for its sill, where the drives of others would be.
  box(-.453,0,0,.012,.046,.1,shadow);box(-.459,-.0225,0,.006,.003,.09,glow);box(-.459,.0225,0,.006,.003,.09,glow);

  // The island stands to starboard, over the side.
  const bx=-.215,bz=P+.024,top=.072;
  for(let i=0;i<5;i++){
    const y=top+.019*i;
    box(bx-i*.006,y,bz,.15-i*.02,.022,.05-i*.005,i===3?carbon:i===4?bright:paint,.72);
    if(i===3)box(bx-.018,y,bz,.092,.003,.0385,lamp);
  }
  loft([[bx+.012,top+.094,bz,.02,.02],[bx+.026,top+.108,bz,.024,.034],[bx+.042,top+.104,bz,.012,.026]],steel,.6);
  for(const [x,h] of [[-.05,.021],[-.028,.013]]){box(bx+x,top+.086+h/2,bz,.0028,h,.002,iron);box(bx+x,top+.086+h*.8,bz,.0028,.0016,.016,steel);}

  // Plating, hatches and pipes on the decks, low enough for the guns to clear.
  for(let i=0;i<120;i++){
    const aft=i%3===0,x=aft?r.range(-.4,-.03):r.range(-.32,.36),z=aft?r.range(-.07,.07):(r()<.5?-1:1)*r.range(.105,.205),y=aft?.051:.0635;
    if(!aft&&(z>.13&&Math.abs(x-bx)<.1||[-.055,.305,z<0?-.2:9].some(m=>Math.abs(x-m)<.072)))continue;
    const dx=r.range(.008,.05),dz=r.range(.006,.02),dy=r.range(.004,.009);
    for(const h of i%2?[-1,1]:[1])box(x,h*y,z,dx,dy,dz,r.pick([carbon,iron,steel,paint]));
    if(i%4===0)box(x,y+dy*.5,z,dx*.7,.002,dz*.5,i%8?armor:shadow);
  }
  // Light guns: a pair on each side over the hangars and one above the gate.
  for(const s of [1,-1]){
    both(e=>{
      box(.13,s*.07,e*P,.08,.022,.078,paint,.5);box(.13,s*.081,e*P,.068,.012,.066,carbon,.4);
      yard.mounts.push([.13,s*.1,e*P]);
    });
    box(-.11,s*.063,0,.084,.034,.08,paint,.5);box(-.11,s*.081,0,.068,.012,.066,carbon,.4);
    yard.mounts.push([-.11,s*.1,0]);
  }
  // Torpedo cells on the outside of each bow, clear of the hangars.
  const cell=new T.Color(0xff9f45).multiplyScalar(2.4);
  yard.ramp=[.402,-.004,.232];
  both(s=>{
    box(.366,-.004,s*.219,.066,.04,.036,mark,.5);
    for(let c=0;c<3;c++)box(.3995,-.004+(c-1)*.0115,s*.222,.004,.007,.012,cell);
  });
  // A heavy gun fires from between the bows, the hangars are its rails.
  yard.prow=[.462,0,0];
}
