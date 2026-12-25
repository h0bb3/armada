// All text in the inquest. Armada speaks English in every browser. The text
// stands in one place and asks for one thing at a time.
export const away=d=>(d/100).toFixed(1)+' km';
const Tap=touch=>touch?'Tap':'Click';
export const ui={
  title:'The Wreckage Remembers',
  why:v=>'Watch the '+v+' die, then turn back time to find out what killed it.',
  begin:'Play',bestSound:'Best with sound',on:'Sound on',off:'Sound off',full:'Fullscreen',
  piece:v=>'Piece of the '+v,back:'Hold to turn back time',keep:'Hold it down.',nothing:'Not there. Watch once more.',elsewhere:'Not there. Turn the view, or play on.',
  stop:'Pause',run:'Play on',look:'Time stands still. Drag to look around.',wait:'Just watch for now.',
  here:touch=>'Look at the ring. '+Tap(touch)+' what is in it.',
  skip:'Skip',again:'Play again',share:'Share',dare:v=>'I found out what killed the '+v+'. Can you?',copied:'Link copied',whole:'Watch the whole battle',
  noSound:'Audio unavailable in this browser',
  after:v=>'after the '+v+' was lost',before:v=>'before the '+v+' was lost'
};
export const loss={
  alive:v=>'This is the '+v+'.',
  gone:'Something killed it.',
  wreck:'Now only wreckage is left.'
};
// goal: what the player wants to know. back: why to hold the button.
// near: when that is done. The last bit back runs by itself. watch: what to look for.
export const questions={
  broke:{
    goal:n=>'What killed the '+n.victim+'?',
    back:n=>'Turn back time until the '+n.victim+' is whole again.',
    near:n=>'The '+n.victim+' is whole again.',
    watch:(n,touch)=>'Something big hits the '+n.victim+'. '+Tap(touch)+' what hits it.',
    found:n=>['A piece of a wreck.','It broke off the '+n.ram+', a cruiser in the same fleet. So what broke the '+n.ram+'?'],
    next:'Follow the piece back'
  },
  tore:{
    goal:n=>'What broke the '+n.ram+'?',
    back:n=>'Turn back time until the '+n.ram+' is whole again.',
    near:n=>'The '+n.ram+' is whole again.',
    watch:(n,touch)=>'The '+n.ram+' runs into something. '+Tap(touch)+' what it hits.',
    found:n=>['An enemy ship, the '+n.wall+'.','The '+n.ram+' flew straight into it. Why did it not turn away?'],
    next:'Go further back'
  },
  helm:{
    goal:n=>'Why did the '+n.ram+' not turn away?',
    back:()=>'Turn back time to when it lost control.',
    watch:(n,touch)=>'One shot destroys the steering. '+Tap(touch)+' the shot.',
    found:n=>['The '+n.gun+', the enemy flagship.','One shot destroyed the steering, and the '+n.ram+' could no longer turn.'],
    next:'See how it all happened'
  }
};
export const wrong={
  own:v=>'That is the '+v+' itself.',
  held:(a,v)=>'No. The '+a+' did hit the '+v+', but the hull held together.',
  shield:(a,v)=>'No. The '+a+' hit the '+v+' a little earlier, and the steering still worked.',
  late:(a,v)=>'No. The '+a+' fired on the '+v+' later. The steering was already gone.',
  piece:(a,d)=>'Close. This is another piece of the '+a+', '+d+' away.',
  far:(a,v,d)=>'No. That is the '+a+', '+d+' from the '+v+'.'
};
export const captions={
  shot:n=>'One shot from the '+n.gun+' takes out the steering of the '+n.ram+'.',
  crash:n=>'The '+n.ram+' runs into the '+n.wall+' and breaks apart.',
  drift:n=>'A piece of the '+n.ram+' drifts on through the battle.',
  end:n=>'Then it hits the '+n.victim+'.'
};
export const verdict={
  head:'Case solved',
  score:misses=>'You made '+(misses||'no')+' wrong '+(misses===1?'guess.':'guesses.'),
  body:n=>'The shot that killed the '+n.victim+' was aimed at another ship, twenty-seven seconds earlier.'
};
