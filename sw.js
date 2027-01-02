// network first, cache only as offline fallback, so updates are never stale
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open('lk3').then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request).then(r=>r||Response.error())))});
