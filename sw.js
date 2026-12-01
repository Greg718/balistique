// Fonctionnement hors ligne : réseau d'abord (pour recevoir les mises à jour), cache sinon.
const CACHE="balistique-v2";
const FILES=["./","index.html","manifest.webmanifest","icon-coyote-192.png","icon-coyote-512.png","icon-coyote-maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const req=e.request;
  if(req.method!=="GET"||new URL(req.url).origin!==self.location.origin)return;
  e.respondWith(
    fetch(req).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(req,cp))}return r})
      .catch(()=>caches.match(req).then(r=>r||caches.match("index.html")))
  );
});
