// All text in the inquest. Armada speaks English in every browser.
const ranks=['fighter','destroyer','cruiser','battleship','flagship'];
const times=(n,one)=>n+' '+one+(n===1?'':'s');
export const away=d=>(d/100).toFixed(1)+' km';
export const ui={
  title:'The Wreckage Remembers',
  lead:place=>'The battle of '+place+' is over. Nobody left can say how it was lost.',
  how:'But metal remembers. Take hold of a piece of a wreck and pull it back through time until it joins its ship. Then look around, and point at what did it.',
  price:'You have three minutes of tape. Every second that a piece has not shown you yet uses it up, and a wrong answer costs fifteen.',
  begin:'Begin',bestSound:'Best with sound',on:'Sound on',off:'Sound off',full:'Fullscreen',
  left:'Tape left',of:(a,b)=>a+' / '+b,hint:'Hint',release:'Let go',play:'Let it happen',stop:'Stop',accuse:'This did it',
  loss:'Lost',now:'Now',tape:'Time. Drag to pull the piece back.',
  next:'Continue',skip:'Skip',again:'Start again',copy:'Copy link',copied:'Link copied',whole:'Watch the whole battle',
  noSound:'Audio unavailable in this browser',
  kind:(u,wreck)=>(wreck?'wreck of a ':'')+ranks[u.rank],
  tiny:'That piece is too small to remember anything.',
  empty:'The tape is used up. You can still look at what you have seen, and answer.',
  unseen:'You have not seen it happen yet. Pull a little further back.'
};
export const coach={
  field:name=>'Take hold of one of the marked pieces of the '+name+'.',
  pull:'Drag the tape to the right. Only this piece goes back in time.',
  more:at=>'Keep pulling. The ship was lost at '+at+'.',
  look:touch=>'The battle is back. Drag to look around, '+(touch?'pinch':'scroll')+' to zoom, and tap what did it.',
  trace:'Tap a shot to look along it. Then tap the ship that fired it.',
  astray:(a,v)=>'This is a piece of the '+a+'. The question is about the '+v+'.',
  before:at=>'Pull a little further, past '+at+', and see what came before.',
  sure:name=>'Was it the '+name+'?'
};
export const questions={
  broke:{
    ask:v=>'What broke the '+ranks[v.u.rank]+' '+v.name+' apart?',
    hint:(v,at)=>'Something touches the hull at '+at+'. Look at it from more than one side.',
    found:(v,a)=>'A wreck. The '+a.name+' was in the same fleet, and this piece of it had been drifting for seventeen seconds.'
  },
  tore:{
    ask:v=>'Then what tore the '+ranks[v.u.rank]+' '+v.name+' apart?',
    hint:(v,at)=>'Pull until all the pieces meet at '+at+'. What is in front of the bow?',
    found:(v,a)=>'The '+v.name+' ran straight into the '+a.name+'. Nobody was steering.'
  },
  helm:{
    ask:v=>'Who took out the steering of the '+v.name+'?',
    hint:(v,at)=>'A bright beam ends in the hull just before '+at+'. Tap it, and look along it to the gun.',
    found:(v,a)=>'The '+a.name+'. One shot from the enemy flagship, nine and a half seconds before the collision.'
  }
};
export const wrong={
  own:v=>'That is the '+v+' itself.',
  held:(a,v)=>'The '+a+' did hit the '+v+', but the hull held together.',
  shield:(a,v)=>'The '+a+' hit the '+v+' a little earlier, and the steering still worked.',
  late:(a,v)=>'The '+a+' fired on the '+v+' later. The steering was already gone.',
  wreck:(a,v,d)=>'The '+a+' was a wreck by then, '+d+' away from the '+v+'.',
  piece:(a,d)=>'Right ship, wrong piece. This part of the '+a+' was '+d+' away.',
  far:(a,v,d)=>'The '+a+' was '+d+' away from the '+v+' when it happened.',
  cost:s=>times(s,'second')+' of tape lost.'
};
export const captions={
  shot:n=>'One shot from the '+n.gun+' takes out the steering of the '+n.ram+'.',
  crash:n=>'The '+n.ram+' runs into the '+n.wall+' and breaks apart.',
  drift:n=>'A piece of the '+n.ram+' drifts on through the battle.',
  end:n=>'Seventeen seconds later it finds the '+n.victim+'.'
};
export const verdict={
  head:'One shot. Two ships.',
  body:n=>'The shot that broke the '+n.victim+' was aimed at another ship, twenty-seven seconds earlier.',
  chain:n=>['The '+n.gun+' hits the '+n.ram+'.','The '+n.ram+' hits the '+n.wall+'.','A piece of the '+n.ram+' hits the '+n.victim+'.'],
  score:(left,misses)=>'Tape left '+left+' · '+(misses?times(misses,'wrong answer'):'no wrong answers')
};
