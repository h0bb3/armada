import * as T from 'three';
import {steel,armor,bright,iron,carbon,shadow,brass} from './paint.js';

// The freighter of Fleet, that a convoy brings through and a transport of theirs
// is. It is all cargo: painted containers in rows on an open frame, with a small
// bridge at the bow, a crane over the stacks and the drives behind them. No guns,
// and nothing green or crossed, which is what a repair ship has. Every fleet style
// has the same ship with cargo of its own colours.
const loads=[[0xd29a2c,0xd29a2c,0xb9b4a2,0x4d7390,0xa85a38],[0xa04632,0xc09a62,0x6b5146,0xb3a68e,0x54626a],[0x7f6fb0,0xb7accb,0x4b5078,0xb98a4a,0x8b86a8]];
const rows=5,pitch=.116,first=-.222; // the rows of containers along the keel
export function hauler(yard,f,r){
  const box=yard.box.bind(yard),loft=yard.loft.bind(yard),both=fn=>{fn(-1);fn(1);};
  const lamp=f.color.clone().lerp(new T.Color(1,.92,.79),.6).multiplyScalar(2.6),work=new T.Color(1,.72,.34).multiplyScalar(2.4);
  const load=loads[f.family],paint=f.family===1?0x8f8577:f.family===2?0x5d5a78:armor,sign=load[0];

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
  // frame. Here and there a place is free.
  for(let i=0;i<rows;i++)for(const h of [-1,1])for(let k=0;k<4;k++){
    const x=first+i*pitch,z=[-.1165,-.0505,.0505,.1165][k],y=h*.0375;
    box(x,h*.0085,z,pitch-.01,.006,.05,iron);
    if((i*7+k*3+(h>0?0:2))%11===4)continue;
    const c=load[(i*3+k*2+(h>0?0:1)+(k>1?1:0))%load.length],l=pitch-.019;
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
  const at=first+pitch*1.5;
  both(s=>{for(const h of [-.016,.016])box(at+h,.035,s*.1605,.009,.12,.01,sign);box(at,-.022,s*.1605,.06,.014,.013,steel);box(at,.0975,s*.1605,.05,.008,.012,sign);});
  for(const h of [-.016,.016])box(at+h,.0975,0,.009,.014,.33,sign);
  box(at,.0915,.062,.052,.018,.038,iron);box(at,.079,.062,.03,.01,.022,carbon);both(s=>box(at,.106,s*.12,.012,.004,.012,work));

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
