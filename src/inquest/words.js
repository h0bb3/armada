// All text in the inquest. Armada speaks English in every browser. The text
// stands in one place and asks for one thing at a time.
export const away=d=>(d/100).toFixed(1)+' km';
export const ui={
  title:'The Wreckage Remembers',
  why:v=>'In a few seconds the '+v+' will be destroyed. Watch it. Then turn back time and find out what killed it.',
  begin:'Begin',bestSound:'Best with sound',on:'Sound on',off:'Sound off',full:'Fullscreen',
  piece:v=>'Piece of the '+v,back:'Hold to turn back time',keep:'Hold it down.',nothing:'Nothing there. Watch once more.',
  skip:'Skip',again:'Start again',copy:'Copy link',copied:'Link copied',whole:'Watch the whole battle',
  noSound:'Audio unavailable in this browser',
  after:v=>'after the '+v+' was lost',before:v=>'before the '+v+' was lost'
};
export const loss={
  alive:v=>'This is the '+v+'.',
  gone:'Something killed it.',
  wreck:'Now only wreckage is left.'
};
const Tap=touch=>touch?'Tap':'Click';
// goal: what the player wants to know. back: why to hold the button.
// near: when that is done, and a little remains. watch: what to look for. here: the same with a ring around it.
export const questions={
  broke:{
    goal:n=>'What killed the '+n.victim+'?',
    back:n=>'Turn back time until the '+n.victim+' is whole again.',
    near:n=>'The '+n.victim+' is whole again. A little further.',
    watch:(n,touch)=>'Something hits the '+n.victim+'. '+Tap(touch)+' what hits it.',
    here:(n,touch)=>'It comes from below. '+Tap(touch)+' it.',
    found:n=>['A piece of a wreck.','It broke off the '+n.ram+', a cruiser in the same fleet. So what broke the '+n.ram+'?'],
    next:'Follow the piece back'
  },
  tore:{
    goal:n=>'What broke the '+n.ram+'?',
    back:n=>'Turn back time until the '+n.ram+' is whole again.',
    near:n=>'The '+n.ram+' is whole again. A little further.',
    watch:(n,touch)=>'The '+n.ram+' runs into something. '+Tap(touch)+' what it hits.',
    here:(n,touch)=>'It is in front of the bow. '+Tap(touch)+' it.',
    found:n=>['An enemy ship, the '+n.wall+'.','The '+n.ram+' flew straight into it. Why did it not turn away?'],
    next:'Go further back'
  },
  helm:{
    goal:n=>'Why did the '+n.ram+' not turn away?',
    back:()=>'Turn back time to when it lost control.',
    watch:(n,touch)=>'One shot destroys the steering. '+Tap(touch)+' the shot.',
    here:(n,touch)=>'It is the bright beam. '+Tap(touch)+' it.',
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
  end:n=>'Seventeen seconds later it finds the '+n.victim+'.'
};
export const verdict={
  head:'One shot. Two ships.',
  body:n=>'The shot that killed the '+n.victim+' was aimed at another ship, twenty-seven seconds earlier.'
};
