import {battleInfo,matchupSeed} from './world.js';
import {readSeed} from './links.js';
import {insignia} from './roster.js';

const featured=['arcturus','vesper','kepler','vega','rhea','4-0005'];
const styles=['Kinetic','Organic','Glass'];
const recentKey='armada.recent';

function readRecent(){
  try{
    const seeds=JSON.parse(sessionStorage.getItem(recentKey));
    if(Array.isArray(seeds))return seeds.filter(s=>typeof s==='string'&&s.length&&s.length<=64);
  }catch{}
  return [];
}

export function battlePicker(dialog,next){
  const $=id=>dialog.querySelector('#'+id);
  const input=$('seed'),launch=$('launch');
  let recent=readRecent();

  function choose(seed){
    dialog.close();
    next(seed);
  }
  function entry(seed,sector){
    const button=document.createElement('button'),name=document.createElement('span'),code=document.createElement('bdi');
    name.textContent=sector;
    code.textContent=seed;
    button.append(name,code);
    button.title=seed;
    button.onclick=()=>choose(seed);
    return button;
  }
  for(const seed of featured){
    const info=battleInfo(seed),button=entry(seed,info.name),pair=document.createElement('span');
    pair.className='pair';
    for(const family of info.pair){
      if(pair.childElementCount)pair.append(' vs ');
      const style=document.createElement('span');
      style.className='family'+family;
      style.innerHTML=insignia({family,name:styles[family]});
      pair.append(style);
    }
    button.append(pair);
    $('featured').append(button);
  }
  for(const pair of [null,[0,1],[0,2],[1,2]]){
    const button=document.createElement('button');
    button.className='pill';
    button.textContent=pair?pair.map(i=>styles[i]).join(' vs '):'Any';
    button.title='Start a random battle';
    button.onclick=()=>choose(matchupSeed(pair));
    $('matchups').append(button);
  }
  input.oninput=()=>{launch.disabled=!input.value.trim();};
  $('customBattle').onsubmit=e=>{
    e.preventDefault();
    const seed=readSeed(new URLSearchParams({seed:input.value.trim()}));
    if(seed)choose(seed);
  };
  $('closeBattles').onclick=()=>dialog.close();
  return {
    visit(seed){
      if(dialog.open)dialog.close();
      recent=[seed,...recent.filter(s=>s!==seed)].slice(0,3);
      // Keep the list in memory even in embedded viewers without storage.
      try{sessionStorage.setItem(recentKey,JSON.stringify(recent));}catch{}
    },
    open(){
      $('recent').replaceChildren(...recent.map(seed=>entry(seed,battleInfo(seed).name)));
      $('recent').firstElementChild.setAttribute('aria-current','true');
      input.value='';
      launch.disabled=true;
      dialog.showModal();
      dialog.querySelector('.battleChoices').scrollTop=0;
      $('featured').firstElementChild.focus();
    }
  };
}
