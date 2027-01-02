const CACHE='turam-dm-v130-navegacion';
const core=['./','./index.html','./manifest.webmanifest','./icon.png','./campaign.json'];
const assets=['./assets/ref1-bdc4a13b06.jpg','./assets/ref2-04b6315982.jpg','./assets/ref3-9121b84ad4.jpg','./assets/ref4-e56cd11fa6.jpg','./assets/ref5-615466d478.jpg','./assets/ref6-ea66b8ee16.jpg'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(core.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith('turam-dm-')&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();const c=await caches.open(CACHE);
 for(const url of assets)try{await c.add(url)}catch{}
})()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope)||u.href.startsWith(self.registration.scope+'beta/'))return;
 e.respondWith((async()=>{
 const c=await caches.open(CACHE);
 if(u.pathname.includes('/assets/')){const hit=await c.match(r);if(hit)return hit}
 try{const x=await fetch(r,r.mode==='navigate'?{cache:'no-cache'}:{});if(x.ok&&(r.mode==='navigate'||u.pathname.endsWith('/campaign.json')||u.pathname.includes('/assets/')))await c.put(r.mode==='navigate'?'./index.html':r,x.clone()).catch(()=>{});return x}
 catch{return await c.match(r.mode==='navigate'?'./index.html':r)||Response.error()}
 })())
});
