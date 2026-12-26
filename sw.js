const C='clareira-v2';
const ARQ=['./','index.html','config.js','manifest.webmanifest','icone-192.png','icone-512.png','ast.webp','tha.webp','vul.webp','cenario.jpg','boss.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(ARQ)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!=='GET'||(u.origin!==location.origin&&!u.host.startsWith('fonts.')))return;
 e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
