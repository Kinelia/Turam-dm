const CACHE='turam-dm-v050-herramientas';
const FILES=["./", "./index.html", "./manifest.webmanifest", "./icon.png", "./campaign.json", "./assets/ref1-bdc4a13b06.jpg", "./assets/ref2-04b6315982.jpg", "./assets/ref3-9121b84ad4.jpg", "./assets/ref4-e56cd11fa6.jpg", "./assets/ref5-615466d478.jpg", "./assets/ref6-ea66b8ee16.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&(k.startsWith('turam-dm-')||k.startsWith('turam-shell-'))).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url),scope=new URL(self.registration.scope);
 if(e.request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 e.respondWith(fetch(e.request).catch(()=>caches.open(CACHE).then(c=>c.match(e.request).then(r=>r||(e.request.mode==='navigate'?c.match('./index.html'):Response.error())))));
});

