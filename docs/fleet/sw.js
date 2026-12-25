// Keeps the whole game, so that it opens and plays without a connection. The
// build fills in the files and a version of them. The fleet itself is in the
// page's own storage and is never touched here.
const cache='armada-fleet-f36b88de5c',files=['./','art/m-arc.webp','art/m-armour.webp','art/m-brain.webp','art/m-cloak.webp','art/m-driver.webp','art/m-engines.webp','art/m-flak.webp','art/m-gravity.webp','art/m-hangar.webp','art/m-ion.webp','art/m-lance.webp','art/m-loader.webp','art/m-prism.webp','art/m-rail.webp','art/m-repair.webp','art/m-shield.webp','art/m-swarm.webp','art/m-torpedo.webp','art/sky1.webp','art/sky2.webp','art/sky3.webp','art/sky4.webp','art/sky5.webp','art/sky6.webp','berth-ZAKN2TTU.js','chunk-3GXRJNVG.js','chunk-3JFAPX5L.js','chunk-IHLZN5SK.js','chunk-OSEM3PZE.js','chunk-RFYE6DUK.js','dock-RCJ5SG6L.js','fleet.js?v=eb5f35d019','icon-180.png','icon-192.png','icon-512.png','manifest.webmanifest','theatre-OPIPB4I7.js','yard-Y6QRDQAN.js'];
addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'no-cache'}))))));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(all=>Promise.all(all.filter(k=>k.startsWith('armada-fleet-')&&k!==cache).map(k=>caches.delete(k))))));
addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(registration.scope))return;
  const kept=()=>caches.open(cache);
  // The newest page when there is a connection. All it names carries a version.
  if(e.request.mode==='navigate')e.respondWith(fetch(e.request,{signal:AbortSignal.timeout(4000)}).then(r=>r.ok?r:Promise.reject(r)).catch(async()=>await (await kept()).match('./')??Response.error()));
  else e.respondWith(kept().then(c=>c.match(e.request)).then(r=>r??fetch(e.request)));
});
