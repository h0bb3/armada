// Keeps the whole game, so that it opens and plays without a connection. The
// build fills in the files and a version of them. The fleet itself is in the
// page's own storage and is never touched here. armada-fleet- is what this
// address kept before the ships became a deck.
const cache='armada-deck-3e029a91ae',files=['./','art/m-arc.webp','art/m-armour.webp','art/m-brain.webp','art/m-busters.webp','art/m-cloak.webp','art/m-decoys.webp','art/m-driver.webp','art/m-engines.webp','art/m-flak.webp','art/m-gravity.webp','art/m-hangar.webp','art/m-ion.webp','art/m-lance.webp','art/m-loader.webp','art/m-plating.webp','art/m-prism.webp','art/m-rail.webp','art/m-repair.webp','art/m-seekers.webp','art/m-shard.webp','art/m-shield.webp','art/m-swarm.webp','art/m-torpedo.webp','art/m-vortex.webp','art/sky1.webp','art/sky2.webp','art/sky3.webp','art/sky4.webp','art/sky5.webp','art/sky6.webp','backdrop-7DLEQG5S.js','berth-CO73LWF3.js','chunk-BWWXA2ZE.js','chunk-F6AIYCMV.js','chunk-M4KMB7CK.js','chunk-NBS3VAYQ.js','chunk-UJOGO23M.js','chunk-WCJOJ7EG.js','chunk-WOT6VMZA.js','chunk-Z64X5DXL.js','dock-WM4VFQEX.js','fleet.js?v=fcb879ebb4','icon-180.png','icon-192.png','icon-512.png','manifest.webmanifest','music/battle1.ogg','music/battle2.ogg','music/battle3.ogg','music/boss1.ogg','music/boss2.ogg','music/boss3.ogg','music/lose.ogg','music/win.ogg','music/yard.ogg','odds-5ZJG2DN3.js','theatre-G7SVG6DL.js','yard-2SKFUVZC.js'];
addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'no-cache'}))))));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(all=>Promise.all(all.filter(k=>/^armada-(deck|fleet)-/.test(k)&&k!==cache).map(k=>caches.delete(k))))));
addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(registration.scope))return;
  // The first version of the game keeps itself.
  if(e.request.url.startsWith(registration.scope+'v1/'))return;
  const kept=()=>caches.open(cache);
  // The newest page when there is a connection. All it names carries a version.
  if(e.request.mode==='navigate')e.respondWith(fetch(e.request,{signal:AbortSignal.timeout(4000)}).then(r=>r.ok?r:Promise.reject(r)).catch(async()=>await (await kept()).match('./')??Response.error()));
  else e.respondWith(kept().then(c=>c.match(e.request)).then(r=>r??fetch(e.request)));
});
