// What a ship of the interface does while nothing happens. It keeps its
// heading and floats a little. Now and then it corrects its course by a degree
// or two, with a puff that starts the turn and one that ends it, and its guns
// look another way. Everything follows from the time and a number of its own,
// so that no two ships move together.
const {sin,min,max,floor,PI}=Math;
const chance=(a,b)=>{const x=sin(a*127.1+b*311.7)*43758.5453;return x-floor(x);};
const ease=x=>{x=min(1,max(0,x));return x*x*(3-2*x);};
export const most={yaw:.045,roll:.03,lift:.035,guns:.55};
const puff=.24,turning=1.5;

// One change in every slot. from and to are where it was and where it goes.
function step(own,t,every,salt,reach){
  const slot=every*(1+.5*chance(own,salt)),x=t/slot+chance(own,salt+1),n=floor(x);
  const at=m=>(chance(own+m*.713,salt+2)*2-1)*reach;
  return {from:at(n-1),to:at(n),since:(x-n)*slot-slot*.3*chance(own+n*.37,salt+3)};
}
export const rest={yaw:0,roll:0,pitch:0,lift:0,glow:1,guns:0,turn:0};
export function idle(own,t,hurt=0){
  const phase=own*2*PI,lift=most.lift*(.7*sin(t*1.05+phase)+.3*sin(t*.47+phase*3));
  const roll=most.roll*(.6*sin(t*.41+phase*2)),pitch=.012*sin(t*.6+phase*5);
  // A wreck has neither guns nor thrusters, and its engines cough.
  if(hurt>1){
    const cough=chance(floor(t*7),own*9)>.72?.35:1;
    return {yaw:most.yaw*.6*sin(t*.19+phase),roll:roll*1.7,pitch,lift:lift*.7,glow:cough*(.75+.2*sin(t*2.1+phase)),guns:0,turn:0};
  }
  const course=step(own,t,22,1,most.yaw),aim=step(own,t,12,11,most.guns),by=course.to-course.from,q=course.since;
  // It coasts between the two puffs.
  const far=q<=0?0:q>=turning?1:(q-puff/2*(1-(1-min(1,q/puff))**2)-(q>turning-puff?(q-turning+puff)**2/2/puff:0))/(turning-puff);
  const flick=x=>x>0&&x<1?sin(x*PI)**.6:0,strong=min(1,.45+Math.abs(by)/most.yaw*.5);
  return {yaw:course.from+by*far,roll:roll+.25*by*sin(PI*min(1,max(0,q/turning))),pitch,lift,
    glow:1+.17*sin(t*1.7+phase*4)+.05*sin(t*9.1+phase),guns:hurt?0:aim.from+(aim.to-aim.from)*ease(aim.since/1.9),
    // Which way the thrusters push just now, and how hard.
    turn:Math.sign(by)*strong*(flick(q/puff)-flick((q-turning+puff)/puff))};
}
