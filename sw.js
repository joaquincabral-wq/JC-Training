const C='jc-training-v1-16-0';
const A=['./','./index.html','./styles.css','./app.js?v=1.16.0','./manifest.json','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith((async()=>{try{const r=await fetch(e.request,{cache:'no-store'});const c=await caches.open(C);c.put(e.request,r.clone()).catch(()=>{});return r}catch{return (await caches.match(e.request))||(await caches.match('./index.html'))}})())});
