const C='mf-v2',A=['./','index.html','manifest.json','icon.png','https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET')return;
const net=()=>fetch(q).then(r=>{if(r.ok||r.type=='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r});
e.respondWith(new URL(q.url).origin==location.origin?net().catch(()=>caches.match(q)):caches.match(q).then(r=>r||net()))});
