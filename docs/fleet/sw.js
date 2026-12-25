// Keeps the whole game, so that it opens and plays without a connection. The
// build fills in the files and a version of them. The fleet itself is in the
// page's own storage and is never touched here.
const cache='armada-fleet-f70b033d76',files=['./','art/e01-front.webp','art/e02-front.webp','art/e03-front.webp','art/e04-front.webp','art/e11-front.webp','art/e12-front.webp','art/e13-front.webp','art/e14-front.webp','art/e21-front.webp','art/e22-front.webp','art/e23-front.webp','art/e24-front.webp','art/m-arc.webp','art/m-armour.webp','art/m-bombers.webp','art/m-brain.webp','art/m-cloak.webp','art/m-driver.webp','art/m-engines.webp','art/m-fighters.webp','art/m-flak.webp','art/m-gravity.webp','art/m-hangar.webp','art/m-ion.webp','art/m-lance.webp','art/m-loader.webp','art/m-prism.webp','art/m-rail.webp','art/m-repair.webp','art/m-shield.webp','art/m-swarm.webp','art/m-torpedo.webp','art/p1-back.webp','art/p1-card.webp','art/p1-hurt-back.webp','art/p1-hurt-card.webp','art/p1-wreck-back.webp','art/p1-wreck-card.webp','art/p2-back.webp','art/p2-card.webp','art/p2-hurt-back.webp','art/p2-hurt-card.webp','art/p2-wreck-back.webp','art/p2-wreck-card.webp','art/p3-back.webp','art/p3-card.webp','art/p3-hurt-back.webp','art/p3-hurt-card.webp','art/p3-wreck-back.webp','art/p3-wreck-card.webp','art/p4-back.webp','art/p4-card.webp','art/pm-back.webp','art/pm-card.webp','art/pm-hurt-back.webp','art/pm-hurt-card.webp','art/pm-wreck-back.webp','art/pm-wreck-card.webp','art/sky1.webp','art/sky2.webp','art/sky3.webp','art/sky4.webp','art/sky5.webp','art/sky6.webp','chunk-PEVYJHYS.js','fleet.js?v=3fb536f2ed','icon-180.png','icon-192.png','icon-512.png','manifest.webmanifest','theatre-YNJHWRQN.js'];
addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'no-cache'}))))));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(all=>Promise.all(all.filter(k=>k.startsWith('armada-fleet-')&&k!==cache).map(k=>caches.delete(k))))));
addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(registration.scope))return;
  const kept=()=>caches.open(cache);
  // The newest page when there is a connection. All it names carries a version.
  if(e.request.mode==='navigate')e.respondWith(fetch(e.request,{signal:AbortSignal.timeout(4000)}).then(r=>r.ok?r:Promise.reject(r)).catch(async()=>await (await kept()).match('./')??Response.error()));
  else e.respondWith(kept().then(c=>c.match(e.request)).then(r=>r??fetch(e.request)));
});
