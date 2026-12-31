import {ranks,rankOf,progress,sizeAt,tougher,summary,acts,farthest,actOf,last,legs,recentWars,sectors} from './career.js';
import {icon,star} from './icons.js';
import {vessel} from './vessels.js';
import {admirals} from './admirals.js';
import {combos} from './combos.js';
import {honours,dailies,levelName} from './commission.js';

// How the journey looks: the rank, the records and what a sector was like. Only
// pictures here; game.js says when they show. The map is in atlas.js.

// Stripes for an officer, stars for an admiral.
export function badge(rank){
  const stars=rank-3,grand=rank===ranks.length-1;
  const one=(x,y,s)=>`<path d="M${[0,1,2,3,4,5,6,7,8,9].map(i=>{const a=i*Math.PI/5-Math.PI/2,r=s*(i%2?.42:1);return (x+Math.cos(a)*r).toFixed(1)+' '+(y+Math.sin(a)*r).toFixed(1);}).join('L')}z"/>`;
  const at=[[],[[20,20]],[[12,20],[28,20]],[[20,13],[12,27],[28,27]],[[12,13],[28,13],[12,27],[28,27]],[[20,20],[10,11],[30,11],[10,29],[30,29]],[[20,20],[10,11],[30,11],[10,29],[30,29]]];
  const inside=stars>0?at[Math.min(stars,6)].map(([x,y])=>one(x,y,stars===1?11:stars<4?7.5:6.3)).join(''):
    Array.from({length:rank+1},(_,i)=>`<rect x="9" y="${18.2-rank*3.5+i*7}" width="22" height="3.6" rx="1"/>`).join('');
  return `<svg class="badge ${grand?'grand':''}" viewBox="0 0 40 40" aria-hidden="true"><path class="plate" d="M20 1.500L36 7v17c0 7-8 12-16 14.500C12 36 4 31 4 24V7z"/>${inside}</svg>`;
}
export const gives=rank=>[`+${tougher}% flagship hull`,'Larger flagship',...(ranks[rank].slot?['+1 flagship module slot']:[]),...(ranks[rank].pin?['Pin a ship: it is in every hand']:[])];
// The rank with what is missing to the next one. from is where the bar begins. What the
// next one gives is said until the second is reached, but not in the menu or where the page is full.
export function rankLine(xp,from=xp,full=false){
  // A battle that brings a new rank fills the bar of the old one.
  const r=rankOf(from),at=ranks[r].at,next=ranks[r+1];
  return `<div class="rank" style="--p:${progress(from)}">${badge(r)}<div><p><b>${ranks[r].name}</b><span>${next?`${Math.min(xp,next.at)-at} / ${next.at-at}`:xp}</span></p><div class="bar"><i></i></div>${next&&r<2&&!full?`<small class="tonext">${ranks[r+1].name}: ${gives(r+1)[0]}</small>`:''}</div>${xp>from?`<em>+${xp-from}</em>`:''}</div>`;
}
// The moment of a promotion. The flagship grows before your eyes.
export function promotion(from,to){
  return `<div class="panel"><small>Promoted</small>${badge(to)}<h1>${ranks[to].name}</h1><div class="grown" style="--a:${sizeAt(from)/sizeAt(to)}">${vessel('flagship',{view:'card'})}</div>
    <ul>${gives(to).map((t,i)=>`<li>${icon(t.startsWith('Pin')?'pin':['heart','up','link'][i])}${t}</li>`).join('')}</ul><button class="next">Continue</button></div>`;
}
const say={fast:v=>['Fastest win',`${v.toFixed(1)} s`],hit:v=>['Hardest hit',v],run:v=>['Wins in a row',v]};
export const records=(beaten,whole)=>{
  const list=[...beaten.map(b=>[...say[b.key](b.v),'New record']),...(whole?[['No ship lost','','']]:[])].slice(0,2);
  return list.length?`<div class="feats">${list.map(([t,v,s])=>`<span>${star}<b>${t}${v!==''?` ${v}`:''}</b>${s?`<small>${s}</small>`:''}</span>`).join('')}</div>`:'';
};
export const tour=(t,cards)=>{
  const best=Object.entries(t.score).sort((a,b)=>b[1]-a[1])[0];
  return `<div class="tour">${[[t.fights,t.fights>1?'battles':'battle'],[t.kills,t.kills===1?'ship destroyed':'ships destroyed'],[t.fallen,t.fallen===1?'ship lost':'ships lost']].map(([n,s])=>`<span><b>${n}</b>${s}</span>`).join('')}</div>${best?`<p>Best weapon: ${cards[best[0]].name}${cards[best[0]].type==='ship'?' guns':''}</p>`:''}`;
};

// How far a game came, and whether none came further.
export const reached=(o,today=false)=>`<div class="tour">${[[o.wins,o.wins===1?'battle won':'battles won'],[o.kills,o.kills===1?'ship destroyed':'ships destroyed'],[`${o.maps} of ${acts.length}`,'bosses beaten']].map(([n,s])=>`<span><b>${n}</b>${s}</span>`).join('')}</div>
  ${o.won?'':o.record?`<div class="feats"><span>${star}<b>${today?'Your best try today':'Your best game yet'}</b><small>New record</small></span></div>`:!today&&o.was>o.best?`<p class="so-far">Your best game reached ${farthest(o.was)}.</p>`:''}`;

// Daily attempts live with the diary. Only this view puts the two logs together.
function wars(g,book,cards){
  const rows=recentWars(g.records,book?.game?.records);
  const heading='<h3>Recent wars</h3>';
  if(!rows.length)return heading+'<p class="no-wars">No finished wars yet</p>';
  const format={day:'numeric',month:'short',year:'numeric'},date=new Intl.DateTimeFormat('en-GB',format),utc=new Intl.DateTimeFormat('en-GB',{...format,timeZone:'UTC'});
  const more=rows.length>3?`<button class="more-wars" aria-controls="recent-wars" aria-expanded="false">Show all ${rows.length}</button>`:'';
  return `<div class="war-heading">${heading}${more}</div><ol id="recent-wars" class="recent-wars">${rows.map(w=>{
    const {won,style,reached}=w,act=actOf(reached);
    const final=sectors[acts[last][0]].boss;
    const where=act<last?`Act ${act+1} · Step ${reached%legs+1}`:won?final:reached%legs===legs-1?`Fell to ${final}`:'The last battle';
    const combo=style&&style.kind!=='card'?combos[style.key]:null,card=style?.kind==='card'?cards[style.key]:null;
    const name=combo?combo.name+(style.kind==='blueprint'?' blueprint':''):card?card.name+(card.type==='ship'?' guns':''):'';
    return `<li class="${won?'war-win':'war-loss'}">
      <div class="war-who"><strong>${icon(won?'trophy':'hit')}${won?'Victory':'Defeat'}</strong><b>${admirals[w.admiral].name}</b>
        <span>${w.daily?'Daily':levelName(w.danger)}</span><time>${w.daily?utc.format(Date.parse(w.daily)):date.format(w.at)}</time></div>
      <div class="war-how"><b>${where}</b>${name?`<span style="color:${combo?.hue??'#9ddaff'}">${icon(combo?.icon??'gun')}${name}</span>`:''}</div>
      <div class="war-tally"><span>${w.wins}/${w.fights} battles won</span><span>${w.kills} ${w.kills===1?'kill':'kills'}</span><span>${w.bosses} ${w.bosses===1?'boss':'bosses'}</span><span>${ranks[w.rank].name}</span></div>
    </li>`;
  }).join('')}</ol>`;
}

// Everything that is kept, as a file or as text, and the way back from one
// (backup.js). game.js does what the buttons say. former: a restore was made here,
// and what it replaced can be had back.
// held: why no backup is read now, in words. It is said to the one who presses, and told to a screen reader before that.
export const backup=(former=false,held='')=>`<section class="rec-block backup">
  <h3>Save backup</h3>
  <p class="backup-say">Your game is kept in this browser only. A backup brings it to another device.</p>
  <div class="backup-acts">
    <button class="save-out">${icon('install')}<span>Export save</span></button>
    <button class="save-copy">${icon('copy')}<span>Copy save</span></button>
    <button class="save-in" aria-expanded="false" aria-controls="backup-in"${held?' aria-disabled="true" aria-describedby="backup-held"':''}>${icon('upload')}<span>Import save</span></button>
  </div>
  <div class="backup-in" id="backup-in" hidden>
    <button class="save-file">Choose a backup file</button>
    <label for="backup-text">Or paste the text of a backup</label>
    <textarea id="backup-text" class="by-hand save-text" rows="3" spellcheck="false" autocomplete="off" autocapitalize="off"></textarea>
    <button class="save-read" disabled>Read the pasted text</button>
  </div>
  ${former?`<button class="save-undo">${icon('undo')}<span>Undo the last restore</span></button>`:''}
  ${held?`<p class="sr" id="backup-held">${held}</p>`:''}<p class="backup-no" role="alert" hidden></p>
</section>`;
// What a backup holds beside what is here now, before the one takes the place of
// the other. A number that is lower in the backup is marked: that much would be lost.
// open: a daily run that is not over, which is in no result yet. undo: it is what the last restore replaced.
// A saved game in the words of describe (backup.js): the name, what is said, and the number behind it.
const of=(a,b)=>`${a} of ${b}`,facts=[
  ['Games',x=>x.games,x=>x.games],['Battles won',x=>of(x.wins,x.fights),x=>x.wins],['Rank',x=>x.rank,x=>x.rankAt],
  ['Codex',x=>of(x.found,x.finds),x=>x.found],['Tech tree',x=>of(x.steps,x.whole),x=>x.steps],['Cores',x=>x.cores,x=>x.cores],
  ['Daily runs',x=>`${x.days}${x.run?', 1 open':''}`,x=>x.days+(x.run?.5:0)],['War',x=>x.war]];
// Reset all, in two steps: what goes, and then whether it really shall. s is what describe says of it,
// former that a restore replaced a game that can still be had back. In the second step the two buttons
// have changed places: however fast or often one taps the same spot, it is a yes and then a no.
export const eraseAsk=(s,former=false)=>`<div class="panel menu"><button class="x round" aria-label="Close">${icon('close')}</button><h2>Reset all?</h2>
  <div class="backup-ask losing"><table><tbody>${facts.map(([name,say])=>`<tr><th scope="row">${name}</th><td>${say(s)}</td></tr>`).join('')}</tbody></table>
    <p>All of this is deleted from this browser, with your deck, your settings${former?', the tips you have read and the game your last restore replaced':' and the tips you have read'}. You start over as if the game was just installed.</p>
    <p class="soft">Want to keep a copy? Records has Export save.</p>
    <div class="acts"><button class="keep">Cancel</button><button class="over">Reset all</button></div></div></div>`;
export const eraseSure=()=>`<div class="panel menu"><button class="x round" aria-label="Close">${icon('close')}</button><h2>Delete everything?</h2>
  <p>This can not be undone.</p>
  <p class="erase-no" role="alert" hidden></p>
  <div class="acts"><button class="over">Delete everything</button><button class="keep">Keep my game</button></div></div>`;

export function backupAsk({summary:s,at},now,undo=false){
  const when=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}).format(at);
  return `<div class="backup-ask" role="group" aria-labelledby="backup-ask">
    <h4 id="backup-ask">${undo?'Undo the last restore?':'Restore this backup?'}</h4>
    <p class="backup-when">${undo?'Replaced':'Saved'} ${when}</p>
    <table><thead><tr><td></td><th scope="col">${undo?'Before':'Backup'}</th><th scope="col">Here now</th></tr></thead>
      <tbody>${facts.map(([name,say,n])=>`<tr><th scope="row">${name}</th><td${n&&n(s)<n(now)?' class="fewer"':''}>${say(s)}</td><td>${say(now)}</td></tr>`).join('')}</tbody></table>
    <p class="backup-warn">${icon('hit')}It replaces the game in this browser.</p>
    <div class="backup-acts two"><button class="save-no">Cancel</button><button class="save-yes">${undo?'Bring it back':'Restore this backup'}</button></div>
  </div>`;
}

export function recordsSheet(g,cards,book){
  const s=summary(g),dash='—',slots=cards.flagship.slots+s.extraSlots,any=s.fights>0;
  const stats=[
    ['Games',any||s.games?s.games+1:dash,s.games?`Best: ${farthest(Math.max(g.records.far??0,g.best??0))}`:''],
    ['Battles',any?s.fights:dash,''],
    ['Victories',any?s.wins:dash,s.winRate!==null?`${s.winRate}% win rate`:''],
    ['Ships destroyed',any?s.kills:dash,''],
    ['Bosses beaten',any||s.sectorsCleared?s.sectorsCleared:dash,''],
    ['Win streak',any?s.streak:dash,''],
    ['Best streak',any?s.bestStreak:dash,''],
    ['Fastest win',s.fastest!==null?`${s.fastest.toFixed(1)} s`:dash,''],
    ['Hardest hit',s.hardest!==null?s.hardest:dash,'']
  ];
  const dmg=s.sector.scores.filter(([k])=>cards[k]);
  const total=dmg.reduce((n,[,v])=>n+v,0),peak=dmg[0]?.[1]??1;
  const label=k=>cards[k].type==='ship'?`${cards[k].name} guns`:cards[k].name;
  const pic=k=>icon(cards[k].type==='module'?k:k==='fighters'?'craft':k==='bombers'?'bomber':'gun');
  const secAny=s.sector.fights>0;
  return `<div class="panel" role="dialog" aria-modal="true" aria-labelledby="records-title">
    <div class="top">
      <button class="back round" aria-label="Back to menu">${icon('back')}</button>
      <h2 id="records-title">Records</h2>
      <span class="xp-total">${s.xp} XP</span>
      <button class="x round" aria-label="Close">${icon('close')}</button>
    </div>
    <div class="pages" tabindex="0" role="region" aria-label="Career records">
      <section class="rec-block">
        <h3>Rank &amp; progression</h3>
        ${rankLine(s.xp)}
        <p class="rec-perk"><span>${icon('heart')}Flagship hull <b>+${s.hullBonus}%</b></span><span>${icon('gem')}Flagship slots <b>${slots}</b></span></p>
        <ol class="ladder">${s.ladder.map(r=>`<li class="${r.current?'now':r.reached?'had':'locked'}${r.slot?' slot-rank':''}"${r.current?' aria-current="step"':''}>
          ${badge(r.i)}<div><b>${r.name}</b><span class="meta"><small>${r.at} XP${r.i?`<span class="hull-step"> · +${r.hull}%</span>`:''}</small>${r.slot?`<em class="slot-tag">${icon('gem')}+1 slot</em>`:r.pin?`<em class="slot-tag">${icon('pin')}Pin</em>`:''}</span></div>
        </li>`).join('')}</ol>
      </section>
      <section class="rec-block">
        <h3>Lifetime records</h3>
        <dl class="stat-grid">${stats.map(([k,v,sub])=>`<div data-stat="${k.toLowerCase().replace(/\s+/g,'-')}"><dt>${k}</dt><dd><b${v===dash?' class="dash"':''}>${v}</b>${sub?`<small>${sub}</small>`:''}</dd></div>`).join('')}</dl>
      </section>
      <section class="rec-block">
        ${wars(g,book,cards)}
      </section>
      <section class="rec-block">
        <h3>Wars won</h3>
        ${honours(g.records)}
      </section>
      ${dailies(book)}
      <section class="rec-block" style="--hue:${s.sector.hue}">
        <div class="sec-head"><h3>Current act</h3><span class="sec-name">${s.sector.title}</span></div>
        <div class="sec-stats">${[
          [secAny?s.sector.fights:dash,s.sector.fights===1?'battle':'battles'],
          [secAny?s.sector.kills:dash,s.sector.kills===1?'ship destroyed':'ships destroyed'],
          [secAny?s.sector.fallen:dash,s.sector.fallen===1?'ship lost':'ships lost']
        ].map(([n,t])=>`<span><b${n===dash?' class="dash"':''}>${n}</b>${t}</span>`).join('')}</div>
        ${dmg.length?`<h4>Damage dealt</h4><ol class="dmg-list">${dmg.map(([k,v],i)=>`<li data-kind="${k}" class="${i===0?'top-dmg':''}">
          <div class="dmg-row"><span class="dmg-who">${pic(k)}<b>${label(k)}</b></span><span class="dmg-val"><b>${v}</b><small>${Math.round(100*v/total)}%</small></span></div>
          <div class="dmg-bar"><i style="width:${(100*v/peak).toFixed(1)}%"></i></div>
        </li>`).join('')}</ol>`:`<p class="rec-empty">${secAny?'No damage recorded in this sector yet.':'No battles fought in this sector yet.'}</p>`}
      </section>
      ${backup()}
    </div>
  </div>`;
}
