// Keeps the whole game, so that it opens and plays without a connection. The
// build fills in the files and a version of them. The fleet itself is in the
// page's own storage and is never touched here.
const cache='armada-fleet-0bd7b53639',files=['./','art/m-arc.webp','art/m-armour.webp','art/m-brain.webp','art/m-cloak.webp','art/m-driver.webp','art/m-engines.webp','art/m-flak.webp','art/m-gravity.webp','art/m-hangar.webp','art/m-ion.webp','art/m-lance.webp','art/m-loader.webp','art/m-prism.webp','art/m-rail.webp','art/m-repair.webp','art/m-shield.webp','art/m-swarm.webp','art/m-torpedo.webp','art/sky1.webp','art/sky2.webp','art/sky3.webp','art/sky4.webp','art/sky5.webp','art/sky6.webp','backdrop-7EE734DQ.js','berth-2HXN72SE.js','chunk-2XMZRV5M.js','chunk-3KUDWPC4.js','chunk-KNIT4U6U.js','chunk-LGWXN7ZB.js','chunk-MMWP2CKQ.js','chunk-QF6BHT67.js','chunk-RBF7QDI5.js','chunk-WOT6VMZA.js','dock-QB5XT3JE.js','fleet.js?v=3da16729e5','icon-180.png','icon-192.png','icon-512.png','manifest.webmanifest','music/battle1.ogg','music/battle2.ogg','music/battle3.ogg','music/boss1.ogg','music/boss2.ogg','music/boss3.ogg','music/lose.ogg','music/win.ogg','music/yard.ogg','odds-DX6PEOMR.js','theatre-B45MEQWQ.js','yard-O5JU76CH.js'];
addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'no-cache'}))))));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(all=>Promise.all(all.filter(k=>k.startsWith('armada-fleet-')&&k!==cache).map(k=>caches.delete(k))))));
addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(registration.scope))return;
  const kept=()=>caches.open(cache);
  // The newest page when there is a connection. All it names carries a version.
  if(e.request.mode==='navigate')e.respondWith(fetch(e.request,{signal:AbortSignal.timeout(4000)}).then(r=>r.ok?r:Promise.reject(r)).catch(async()=>await (await kept()).match('./')??Response.error()));
  else e.respondWith(kept().then(c=>c.match(e.request)).then(r=>r??fetch(e.request)));
});
