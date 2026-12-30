import {cards,amount} from './cards.js';
import {muster,flight} from './combat.js';

const every=(from,step,until,go)=>{for(let t=from,i=0;t<until;t+=step,i++)go(t,i);};
// One module at work: a few seconds of battle around it, in a loop. It is a
// record like the one a real battle leaves (combat.js), with the same damage,
// but written here so that nothing else is going on.
const loadouts={mine:{family:0,name:'',light:'#86c6f4'},foe:{family:1,name:'',light:'#ff9b60'}};

export function demo(kind,level=1){
  const n=amount(kind,level),mod=k=>[{kind:k,level:k===kind?level:1}];
  const units=[],hits=[],events=[],marks=[],labels=[],dodges=[];
  // Ships of one side, each as [kind, modules, x, z, share of its hull]. x and
  // z are places in the scene, the fleet on the left and the enemy on the right.
  function side(s,ships,wings=[]){
    const of=s?loadouts.foe:loadouts.mine;
    const list=muster({...of,flag:{kind:'flagship',level:1,modules:[]},front:ships.map(([kind,modules=[]])=>({kind,level:1,modules})),back:[],wings:wings.map(w=>[w].flat()).map(([kind,modules=[]])=>({kind,level:1,modules}))},s).filter(u=>u.row!=='flag');
    for(const u of list)if(!u.wing){const [,,x,z=0,hull=1]=ships[u.n];u.x=s?-x:x;u.z=s?-z:z;u.index=9;u.hp=u.hp0=Math.round(u.max*hull);}
    units.push(...list);return list;
  }
  const far=(u,v)=>Math.hypot(u.x+v.x,u.z+v.z);
  function shot(u,to,kind,t,dmg,extra={}){
    const e={u,to,kind,t,arm:kind==='cannon'||kind==='plasma'?u.arms[0]:{},end:t+(extra.flight??flight[kind]?.(far(u,to))??3),miss:!!extra.miss,...extra.e};
    events.push(e);hits.push({e,dmg});return e;
  }
  const view={from:0,length:8,yaw:-1.12,pitch:.5,far:1,...scenes[kind]({kind,n,mod,side,shot,labels,dodges})};
  // What lands, in order.
  for(const u of units)u.shieldMax=u.shield;
  const now=new Map(units.map(u=>[u,{hp:u.hp0,shield:u.shield}]));
  for(const m of view.mends??[])hits.push(m);
  for(const h of hits.sort((a,b)=>(a.e?.end??a.t)-(b.e?.end??b.t))){
    if(!h.e){const s=now.get(h.u);const got=Math.min(h.n,h.u.max-s.hp);if(got<=0)continue;s.hp+=got;marks.push({t:h.t,u:h.u,...s,mend:Math.round(got)});continue;}
    const {e}=h,{to}=e,s=now.get(to),t=e.end;let dmg=e.kind==='gravity'?s.hp*n/100:h.dmg;
    if(e.miss||e.decoy){marks.push({t,u:to,...s,miss:true,decoy:e.decoy});continue;}
    if(to.wing){
      s.hp=Math.max(0,s.hp-dmg);const left=Math.ceil(s.hp/to.each-1e-6);
      e.downs=to.craft-left;to.craft=left;e.dealt=dmg;marks.push({t,u:to,...s,dmg:Math.round(dmg)});continue;
    }
    if(e.kind==='gravity')s.shield=0;
    else if(s.shield>0&&e.kind!=='missile'){
      const k=e.kind==='ion'?4:e.kind==='prism'?2:1,before=s.shield,soak=Math.min(before,dmg*k);
      s.shield-=soak;dmg-=soak/k;
      e.field={before:before/to.shieldMax,after:s.shield/to.shieldMax,broke:!s.shield};
      marks.push({t,u:to,...s,soak:Math.round(soak),broke:!s.shield});
      if(dmg<.5)continue;
    }
    // Only what is there to be finished off goes down in here.
    s.hp=Math.max(view.kills?0:to.max*.06,s.hp-dmg);e.dealt=dmg;
    if(!s.hp){to.die=t;e.kill=true;}
    marks.push({t,u:to,...s,dmg:Math.round(dmg),dead:!s.hp,kind:e.kind});
  }
  return {...view,kind,labels,dodges,units,
    record:{units,events:events.sort((a,b)=>a.t-b.t),marks:marks.sort((a,b)=>a.t-b.t),welds:[],winner:0,t:60,fleets:[loadouts.mine,loadouts.foe],approach:0}};
}

// ---- the scenes -----------------------------------------------------------
// One ship that fires at another, with what the module really does.
function duel({kind,n,mod,side,shot},weapon,times,{shooter='cruiser',target='cruiser',shield=false,gap=80,...view}={}){
  const [a]=side(0,[[shooter,mod(kind),-gap]]),[b]=side(1,[[target,shield?mod('shield'):[],gap]]);
  for(const t of times)shot(a,b,weapon,t,n);
  return view;
}
// Two of the same ship, one with the module and one without.
function pair({kind,mod,side,labels},ship,foe,x=-62){
  const [a,b]=side(0,[[ship,mod(kind),x,-46],[ship,[],x,46]]),[c]=side(1,[[foe,[],75]]);
  labels.push([a,cards[kind].name,'with'],[b,'Without','']);
  return [a,b,c];
}
const scenes={
  rail:k=>duel(k,'rail',[.9,3.6,6.3],{length:8.1}),
  ion:k=>duel(k,'ion',[.8,2.8,4.8,6.8],{shield:true,length:9}),
  torpedo:k=>duel(k,'missile',[.6,5.6],{shield:true,length:10}),
  driver:k=>duel(k,'driver',[2.6],{shooter:'battleship',gap:95,length:8.5}),
  prism:k=>duel(k,'prism',[2],{shield:true,length:7}),
  // Half of it to the one beside the target.
  vortex({n,mod,side,shot}){
    const [a]=side(0,[['battleship',mod('vortex'),-105]]),[b,c]=side(1,[['cruiser',[],75,-26],['cruiser',[],95,54]]);
    shot(a,b,'vortex',1.6,n);shot(a,c,'vortex',1.6,n/2,{e:{late:true}});
    return {length:8.5};
  },
  // The second time the hull is open, and they do more.
  shard({n,mod,side,shot}){
    const [a]=side(0,[['battleship',mod('shard'),-105]]),[b]=side(1,[['cruiser',[],90,0,.85]]);
    shot(a,b,'shard',.8,n*1.15);shot(a,b,'shard',7,n*1.45);
    return {length:14};
  },
  plating({mod,side,shot,labels,n}){
    const [a,b,c]=pair({kind:'plating',mod,side,labels},'cruiser','battleship');
    every(.6,.7,8,(t,i)=>{for(const u of [a,b])shot(c,u,'plasma',t+(u===b?.3:0),18-(u===a?Math.min(12,n):0));});
    return {length:10,on:[a,b,c]};
  },
  lance({n,mod,side,shot}){
    const [a]=side(0,[['cruiser',mod('lance'),-80]]),[,b]=side(1,[['cruiser',[],85,-48],['destroyer',[],70,42,.2]]);
    shot(a,b,'lance',1.6,n);
    return {length:8,kills:true};
  },
  arc({n,mod,side,shot}){
    const [a]=side(0,[['cruiser',mod('arc'),-85]]),list=side(1,[['destroyer',[],40,-40],['destroyer',[],75,34],['destroyer',[],125,-30],['destroyer',[],105,74]]);
    for(const t of [1.4,7.4]){let from=null;list.forEach((v,hop)=>{from=shot(a,v,'arc',t+hop*.105,n,{flight:.05,e:{hop,from,until:t+.72}});});}
    return {length:12};
  },
  swarm({n,mod,side,shot}){
    const [a]=side(0,[['battleship',mod('swarm'),-105]]),[,,b]=side(1,[['cruiser',[],45,-46],['cruiser',[],45,46],['cruiser',[],125,0]]);
    let lead=null;
    for(let i=0;i<6;i++){const e=shot(a,b,'swarm',1+i*.13,n/6,{flight:4.8+230/220+i*.1,e:{pack:i,lead}});lead??=e;}
    return {length:10.5};
  },
  gravity({mod,side,shot}){
    const [a]=side(0,[['battleship',mod('gravity'),-120]]),[b]=side(1,[['flagship',[],120]]);
    shot(a,b,'gravity',1.2,0,{flight:3});
    return {length:12};
  },
  flak({n,mod,side,shot,labels}){
    const [a]=side(0,[['cruiser',mod('flak'),-60,-20]]),list=side(1,[['destroyer',[],150,30]],['bombers']),wing=list.find(u=>u.wing);
    every(1.2,1.1,10,t=>shot(a,wing,'flak',t,n,{flight:.45}));
    labels.push([wing,'Bombers','them']);
    return {length:10.5,far:1.12};
  },
  hangar({mod,side,shot,n,labels}){
    const list=side(0,[['cruiser',mod('hangar'),-68]],['fighters']),wing=list.find(u=>u.wing),[b]=side(1,[['cruiser',[],68]]);
    labels.push([wing,'Fighters','with']);
    every(2.6,.5,9,t=>shot(wing,b,'bolt',t,3.2*(1+n/100)));
    return {from:-1.6,length:11};
  },
  shield({mod,side,shot}){
    const [a,b]=side(0,[['cruiser',mod('shield'),-70,-24],['destroyer',[],-62,40]]),[c]=side(1,[['battleship',[],85]]);
    [.8,2.9,5,7.1].forEach((t,i)=>shot(c,i===2?b:a,'plasma',t,40));
    return {length:9.2,on:[a,b,c]};
  },
  armour(k){
    const [a,b,c]=pair(k,'cruiser','battleship');
    every(.6,1.05,8,(t,i)=>{for(const u of [a,b])k.shot(c,u,'plasma',t+(u===b?.3:0),40);});
    return {length:10,on:[a,b,c]};
  },
  engines({n,mod,side,shot,dodges}){
    const [a]=side(0,[['cruiser',mod('engines'),-70]]),[c]=side(1,[['battleship',[],90]]);
    // As many go wide as the numbers say.
    let miss=.5;
    every(.8,1.1,9,(t,i)=>{miss+=n/100;const out=miss>=1;if(out)miss--;const e=shot(c,a,'plasma',t,18,{miss:out});if(out)dodges.push([a,e.end,i%2?1:-1]);});
    return {length:10.4,on:[a,c]};
  },
  // The same guns at two ships that are hurt alike.
  scope(k){
    const [a,b]=k.side(0,[['cruiser',k.mod('scope'),-62,-46],['cruiser',[],-62,46]]),[c,d]=k.side(1,[['cruiser',[],75,-46,.7],['cruiser',[],75,46,.7]]);
    k.labels.push([a,cards.scope.name,'with'],[b,'Without','']);
    every(.6,1.7,9,t=>{k.shot(a,c,'cannon',t,Math.round(18*(1+k.n/100)));k.shot(b,d,'cannon',t+.2,18);});
    return {length:10,on:[a,b,c,d]};
  },
  gundeck(k){
    const [a,b,c]=pair(k,'cruiser','battleship');
    every(.6,1.7,9,t=>{k.shot(a,c,'cannon',t,Math.round(18*(1+k.n/100)));k.shot(b,c,'cannon',t+.3,18);});
    return {length:10,on:[a,b,c]};
  },
  loader(k){
    const [a,b,c]=pair(k,'cruiser','battleship');
    every(.6,1.7/(1+k.n/100),9,t=>k.shot(a,c,'cannon',t,18));
    every(.6,1.7,9,t=>k.shot(b,c,'cannon',t,18));
    return {length:10,on:[a,b,c]};
  },
  repair({n,mod,side}){
    const [a,b]=side(0,[['cruiser',mod('repair'),0,-26,.18],['destroyer',[],6,38,.18]]),mends=[];
    for(let t=1;t<10.5;t++)mends.push({t,u:a,n},{t,u:b,n:Math.round(n*.5)});
    return {length:11.5,mends,yaw:-.6};
  },
  cloak({n,mod,side,shot}){
    const [a]=side(0,[['cruiser',[...mod('cloak'),...mod('driver')],-80]]),[b]=side(1,[['cruiser',[],80]]);
    a.cloaks=[{from:.3,until:5.2},{from:8.2,until:60}];
    shot(a,b,'driver',5.2,amount('driver')*(1+n/100));
    return {length:10.5};
  },
  decoys({n,mod,side,shot,labels}){
    const list=side(0,[['cruiser',[],-78,20]],[['fighters',mod('decoys')]]),wing=list.find(u=>u.wing),[b]=side(1,[['cruiser',[{kind:'flak',level:1}],78]]);
    labels.push([wing,'Fighters','with']);
    // As many are fooled as the number says, and then it hurts.
    every(1.6,.62,9.4,(t,i)=>shot(b,wing,'flak',t,20,{flight:.5,e:{decoy:i<n}}));
    every(2.8,.5,9,t=>shot(wing,b,'bolt',t,5));
    return {from:-1.6,length:11.8};
  },
  seekers({n,mod,side,shot,labels}){
    const list=side(0,[['cruiser',[],-78,20]],[['fighters',mod('seekers')]]),wing=list.find(u=>u.wing),[b]=side(1,[['cruiser',[{kind:'shield',level:1}],78]]);
    labels.push([wing,'Fighters','with']);
    every(2.6,.5,9,t=>shot(wing,b,'bolt',t,5));
    for(const t of [2.9,7.9])shot(wing,b,'missile',t,n,{flight:1.7});
    return {from:-1.6,length:11.8};
  },
  busters({n,mod,side,shot,labels}){
    const list=side(0,[['cruiser',[],-85,24]],[['bombers',mod('busters')]]),wing=list.find(u=>u.wing),[b]=side(1,[['battleship',[],85]]);
    labels.push([wing,'Bombers','with']);
    let hp=b.hp;
    every(2.4,1.7,8,t=>{const dmg=28+(hp-28)*n/100;hp-=dmg;shot(wing,b,'missile',t,dmg,{flight:1.8});});
    return {from:-1.6,length:12};
  },
  // The more of them there are, the harder the one with the link hits.
  packlink({n,mod,side,shot,labels}){
    const [a,b,c]=side(0,[['destroyer',mod('packlink'),-55,0],['destroyer',[],-75,-46],['destroyer',[],-75,46]]),[d]=side(1,[['cruiser',[],70]]);
    labels.push([a,'Target link','with']);
    every(.6,1.45,8.6,t=>shot(a,d,'cannon',t,9*(1+3*n/100)));
    every(1.1,1.45,8.6,t=>{shot(b,d,'cannon',t,9);shot(c,d,'cannon',t+.3,9);});
    return {length:10,on:[a,b,c,d]};
  },
  pathfinder({n,mod,side,shot,labels}){
    const list=side(0,[['cruiser',[],-85,24]],[['fighters',mod('pathfinder')],['bombers']]),[f,b]=list.filter(u=>u.wing),[d]=side(1,[['battleship',[],85]]);
    labels.push([f,'Pathfinders','with'],[b,'Bombers','me']);
    every(2.6,.5,9,t=>shot(f,d,'bolt',t,5));
    every(2.6,1.7,8,t=>shot(b,d,'missile',t,28*(1+n/100),{flight:1.8}));
    return {from:-1.6,length:12};
  },
  // The target fires until the beam comes, and then it is quiet for a while.
  stasis({n,mod,side,shot}){
    const [a]=side(0,[['cruiser',mod('stasis'),-80]]),[b]=side(1,[['battleship',[],80]]);
    for(const t of [2,7])shot(a,b,'ion',t,n);
    for(const t of [.4,1.2,2,4.9,5.7,6.5,7.1,9.8])shot(b,a,'plasma',t,16);
    return {length:11.4};
  },
  reflector({mod,side,shot,labels}){
    const [a]=side(0,[['cruiser',mod('reflector'),-75]]),[b]=side(1,[['battleship',[],85]]);
    labels.push([a,'Mirror shield','with']);
    for(const t of [.8,3.4,6]){const e=shot(b,a,'plasma',t,40);shot(a,b,'lance',e.end+.05,40);}
    return {length:9};
  },
  // Past the shields and past the front, at the big one behind it.
  longshot({n,mod,side,shot}){
    const [a]=side(0,[['cruiser',mod('longshot'),-95]]),list=side(1,[['cruiser',mod('shield'),35,-34],['cruiser',mod('shield'),35,38],['battleship',[],125]]);
    shot(a,list[2],'missile',.6,n);
    return {length:cards.longshot.every,far:1.05};
  },
  // It falls below half, and the crew brings a part of it back.
  control({n,mod,side,shot,labels}){
    const [a]=side(0,[['cruiser',mod('control'),-70,0,.8]]),[b]=side(1,[['battleship',[],85]]);
    labels.push([a,'Rescue crew','with']);let last;
    for(const t of [.8,2.4,4])last=shot(b,a,'plasma',t,a.max*.14);
    return {length:9,mends:[{t:last.end+.5,u:a,n:a.max*n/100}]};
  },
  brain({mod,side}){
    side(0,[['battleship',mod('brain'),0]]);
    return {length:14,turn:true,net:true,yaw:-.7};
  }
};
