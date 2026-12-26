import {battleInfo,matchupSeed} from './world.js';
import {readSeed} from './links.js';
import {insignia} from './insignia.js';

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
  const input=$('seed'),launch=$('launch'),loading=$('launching');
  let recent=readRecent();

  function choose(seed){
    if(!loading.hidden)return;
    loading.lastElementChild.textContent='Launching '+battleInfo(seed).name+'…';
    loading.hidden=false;
    // Let Chrome paint the selection before next() builds the world.
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if(loading.hidden)return;
      loading.hidden=true;
      if(!dialog.open)return;
      dialog.close();
      next(seed);
    }));
  }
  function showRecent(){
    const list=$('recent'),focus=list.contains(document.activeElement)?document.activeElement.title:null;
    const buttons=recent.map(seed=>entry(seed,battleInfo(seed).name));
    buttons[0].setAttribute('aria-current','true');
    list.replaceChildren(...buttons);
    if(focus)(buttons[recent.indexOf(focus)]??buttons.at(-1)).focus();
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
      recent=[seed,...recent.filter(s=>s!==seed)].slice(0,3);
      // Keep the list in memory even in embedded viewers without storage.
      try{sessionStorage.setItem(recentKey,JSON.stringify(recent));}catch{}
      // The battle can end while someone is typing a seed.
      if(dialog.open)showRecent();
    },
    open(){
      loading.hidden=true;
      showRecent();
      input.value='';
      launch.disabled=true;
      dialog.showModal();
      dialog.querySelector('.battleChoices').scrollTop=0;
      $('featured').firstElementChild.focus();
    }
  };
}
