// RS AI offline app shell. Cache local app files; AI API calls still require internet.
const C='rs-v5';
const FILES=['./','./index.html','./rs-hub.js','./rs-account.js','./premium.js','./qa.js','./offline.js','./sw.js','./manifest.webmanifest','./rs-ai-logo.jpg','./rs-vip.jpg','./chat.png','./home.png','./preview.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(async c=>{
    await Promise.all(FILES.map(async f=>{try{const r=await fetch(f,{cache:'reload'});if(r.ok)await c.put(f,r)}catch(_){}}));
    await self.skipWaiting();
  }));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==self.location.origin)return;
  e.respondWith((async()=>{
    try{
      const fresh=await fetch(r);
      if(fresh.ok){const c=await caches.open(C);c.put(r,fresh.clone());}
      return fresh;
    }catch(_){
      const cached=await caches.match(r,{ignoreSearch:true});
      if(cached)return cached;
      if(r.mode==='navigate')return (await caches.match('./index.html'))||Response.error();
      return Response.error();
    }
  })());
});
