// Sube VERSION cada vez que publiques cambios.
const VERSION='mylib-v15',COVERS='mylib-covers';
const SHELL=['./','./index.html','./manifest.json','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mylib-v')&&n!==VERSION).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('message',e=>{if(e.data==='skip')skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
if(u.hostname==='covers.openlibrary.org'){if(r.cache==='reload')return;e.respondWith(caches.open(COVERS).then(async c=>await c.match(r)||fetch(r).then(x=>{if(x.ok||x.type==='opaque')c.put(r,x.clone());return x})));return}
if(u.origin!==location.origin)return;
e.respondWith(caches.open(VERSION).then(async c=>await c.match(r,{ignoreSearch:true})||fetch(r).catch(()=>r.mode==='navigate'?c.match('./index.html'):Response.error())))});
