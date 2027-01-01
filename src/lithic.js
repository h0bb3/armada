import * as T from 'three';
import {TAU} from './world.js';

// How they cut: the stones, the light that shows between two of them, and a drive.
export function mason(yard,f,r){
  const loft=yard.loft.bind(yard);
  const slate=r.pick([0x353446,0x2c3644,0x33304a]),pale=r.pick([0x5d5a78,0x506678,0x5a5c74]);
  const deep=0x16151d,vein=r.pick([0x9a94b8,0x86a6aa]);
  const light=f.color.clone().multiplyScalar(1.9),dim=f.color.clone().lerp(new T.Color(.02,.02,.05),.55);
  // An irregular facetted blade. Its edge catches the light, and a thin seam
  // of the core shows where two stones meet.
  function stone(x0,x1,y,z,h,w,{belly=.38,lift=0,sweep=0,bank=0,mat=slate,sides=6,tip=.05}={}){
    const L=x1-x0,at=(u,k,j=0)=>[x0+L*u,y+lift*u+j*h*.06,z+sweep*u,h*k,w*k*(1+.1*j),bank];
    const wobble=r.range(-1,1);
    loft([at(0,tip),at(belly*.42,.72,wobble),at(belly,1,-wobble*.6),at(belly+(1-belly)*.55,.7,wobble*.5),at(1,tip*.6)],mat,.55,sides);
    // Inlaid facet plates and a pale spine.
    const inlay=(a,b,k)=>loft([at(a,k*.86),at((a+b)/2,k),at(b,k*.84)],r()<.5?pale:slate,.5,sides);
    if(L>.12){
      inlay(belly-.17,belly-.03,1.045);inlay(belly+.02,belly+.2,.965);
      loft([[x0+L*(belly-.2),y+lift*belly,z+sweep*belly,h*1.03,w*.1,bank],[x0+L*(belly+.3),y+lift*(belly+.3),z+sweep*(belly+.3),h*.86,w*.07,bank]],vein,.5,4);
    }
  }
  const seam=(x0,x1,y,z,h,w,c=light)=>loft([[x0,y,z,h*.2,w*.2],[x0+(x1-x0)*.35,y,z,h,w],[x1,y,z,h*.15,w*.15]],c,.5,6);
  // The drive has no bell: a lens of light in a broken collar.
  function drive(x,y,z,size){
    for(let i=0;i<5;i++){
      const a=(i+.5)*TAU/5;
      loft([[x-size*.7,y+Math.cos(a)*size*.72,z+Math.sin(a)*size*.72,size*.2,size*.2],
        [x+size*.3,y+Math.cos(a)*size*.66,z+Math.sin(a)*size*.66,size*.42,size*.42],
        [x+size*1.7,y+Math.cos(a)*size*.4,z+Math.sin(a)*size*.4,size*.16,size*.16]],i%2?slate:deep,.5,5);
    }
    yard.engine(x+size*.3,y,z,size*.8,f.color,true);
  }
  return {slate,pale,deep,vein,light,dim,stone,seam,drive};
}
// The third fleet grows its ships out of slate and light. Loose blades hang
// around a burning core. Nothing but the light between them holds them.
//   destroyer  a single splinter, cloven lengthwise
//   cruiser    two tall tines of unequal length
//   battleship three blades around a crown
//   carrier    a keel blade through a wide halo of standing stones
export function lithic(yard,f,rank,r){
  const loft=yard.loft.bind(yard),box=yard.box.bind(yard),both=fn=>{fn(-1);fn(1);};
  const {slate,pale,deep,light,dim,stone,seam,drive}=mason(yard,f,r);
  if(rank===1){
    // Upper and lower half slide past each other over a lit cleft.
    stone(-.47,.5,.034,0,.075,.082,{belly:.34,lift:-.02});
    stone(-.4,.53,-.036,0,.066,.07,{belly:.42,lift:.022,mat:pale});
    seam(-.4,.47,0,0,.02,.05);
    both(s=>{
      stone(-.36,.12,0,s*.105,.05,.034,{belly:.45,mat:deep,sweep:-s*.03});
      stone(-.5,-.2,s*.02,s*.062,.036,.028,{belly:.5});
      seam(-.3,.02,0,s*.076,.008,.026,dim);
    });
    drive(-.45,0,0,.05);
  }else if(rank===2){
    both(s=>{
      const k=s>0?1:.86;
      stone(-.46,.52*k,.012,s*.086,.17,.064,{belly:.36,sweep:-s*.028,lift:-.01,mat:s>0?slate:pale});
      stone(-.3,.34*k,-.074,s*.066,.052,.04,{belly:.4,mat:deep,sweep:-s*.014});
      stone(-.42,.02,.092,s*.07,.05,.03,{belly:.5,lift:.012,mat:pale});
      seam(-.34,.4*k,.012,s*.05,.05,.01);
      drive(-.44,.01,s*.086,.042);
    });
    // Three stones span the gap and hold the core.
    for(let i=0;i<3;i++){
      const x=-.24+i*.13;
      loft([[x-.04,0,0,.03,.09],[x,.004,0,.062,.13],[x+.045,0,0,.024,.08]],i===1?slate:deep,.5,6);
    }
    seam(-.36,.3,.002,0,.034,.034);
  }else if(rank===3){
    stone(-.45,.36,.098,0,.092,.062,{belly:.35,lift:-.032,mat:pale});
    both(s=>{
      stone(-.48,.525,-.026,s*.118,.074,.086,{belly:.36,sweep:-s*.055,lift:.026,bank:s*.35});
      stone(-.28,.36,-.066,s*.062,.036,.05,{belly:.42,mat:deep,sweep:-s*.02});
      seam(-.4,.43,-.01,s*.076,.014,.02);
      drive(-.46,-.024,s*.114,.052);
    });
    seam(-.42,.33,.012,0,.03,.034);
    // Dark ribs cage the core, so it shows as slits of light.
    for(let i=0;i<8;i++){const x=-.35+i*.085,k=1-.075*Math.abs(i-2.5);loft([[x-.016,.012,0,.03*k,.036*k],[x,.014,0,.062*k,.07*k],[x+.022,.012,0,.026*k,.03*k]],i%3?deep:slate,.5,6);}
    // The crown: nine standing splinters turn the blades into one ship.
    for(let i=0;i<9;i++){
      const a=(i+.5)*TAU/9,y=.014+Math.cos(a)*.128,z=Math.sin(a)*.178;
      if(Math.abs(a-Math.PI)<.5)continue;
      const l=.15+.07*Math.cos(a*2+f.arm*9);
      stone(-.25-l*.5,-.25+l*.7,y,z,.042,.026,{belly:.42,mat:i%3?slate:pale,bank:-a});
      loft([[-.262,y*.84,z*.84,.008,.008],[-.236,y*.84,z*.84,.008,.008]],light,.5,5);
    }
    drive(-.43,.09,0,.044);
  }else{
    stone(-.47,.53,0,0,.108,.082,{belly:.32,mat:pale});
    stone(-.38,.2,.088,0,.07,.034,{belly:.36,lift:-.018});
    stone(-.33,.26,-.082,0,.062,.034,{belly:.4,lift:.016,mat:deep});
    both(s=>{
      stone(-.45,.42,0,s*.098,.054,.052,{belly:.38,sweep:-s*.03});
      seam(-.4,.44,0,s*.06,.022,.016);
      drive(-.44,0,s*.096,.05);
      // Launch gates: two uprights and a curtain of light between them.
      for(let i=0;i<4;i++)box(-.13+i*.045,0,s*.252,.03,.052,.004,i%2?dim:light,.5);
    });
    for(let i=0;i<14;i++){
      const a=(i+.5)*TAU/14,y=Math.cos(a)*.158,z=Math.sin(a)*.262;
      if(Math.abs(y)<.024)continue;
      const l=.23+.09*Math.sin(i*2.4+f.arm*7);
      stone(-.07-l*.55,-.07+l*.6,y,z,.05,.03,{belly:.4,mat:[slate,pale,slate,deep][i%4],bank:-a});
      if(i%2)seam(-.07-l*.3,-.07+l*.34,y*.87,z*.87,.007,.007);
    }
    // Spokes lie flat, so the halo reads as open from ahead.
    both(s=>{for(const x of [-.17,-.02])loft([[x-.02,0,s*.12,.012,.04],[x,0,s*.18,.016,.07],[x+.02,0,s*.236,.01,.03]],deep,.5,6);});
    drive(-.45,.012,0,.054);
  }
  // Gun stones stand clear of the blades on both sides of the keel.
  const mz=[0,.118,.128,.19,.14][rank],mh=[0,.096,.13,.13,.15][rank];
  for(const up of [1,-1]){
    both(s=>{
      loft([[-.09,up*mh*.3,s*mz*.9,.02,.02],[-.02,up*mh*.52,s*mz,mh*.62,.05],[.05,up*mh*.52,s*mz,mh*.6,.048],[.12,up*mh*.32,s*mz*.92,.016,.016]],slate,.5,6);
      loft([[-.026,up*(mh-.03),s*mz,.03,.05],[.06,up*(mh-.03),s*mz,.03,.05]],pale,.55);
      box(.018,up*(mh-.047),s*mz,.07,.004,.052,dim,.5);
      yard.mounts.push([.019,up*mh,s*mz]);
    });
    const fy=[0,.066,.094,.112,.1][rank];
    loft([[.2,up*(fy-.045),0,.02,.03],[.25,up*(fy-.032),0,.042,.06],[.31,up*(fy-.032),0,.04,.056],[.37,up*(fy-.05),0,.014,.02]],pale,.5,6);
    if(rank===2)loft([[.18,up*.01,0,.05,.1],[.27,up*.04,0,.09,.05],[.36,up*.01,0,.04,.08]],deep,.5,6);
    yard.mounts.push([.275,up*fy,0]);
  }
  const rz=[0,.1,.13,.15,.13][rank],ry=[0,.03,.05,.03,.03][rank];
  yard.ramp=[.2,ry+.008,rz];
  both(s=>{
    loft([[.1,ry,s*rz,.014,.014],[.15,ry+.006,s*rz,.032,.034],[.2,ry+.006,s*rz,.014,.018]],deep,.5,6);
    box(.196,ry+.007,s*rz,.008,.008,.012,light,.5);
  });
}
