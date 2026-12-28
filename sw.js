// İnternetsiz açılış: önce telefondaki kopya, arkada yenisi
const A='s4-3',D=['./','index.html','zemin.jpg','manifest.webmanifest','ikon-180.png','ikon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(A).then(c=>c.addAll(D)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==A).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(caches.open(A).then(async c=>{const v=await c.match(e.request,{ignoreSearch:true}),n=fetch(e.request).then(r=>{if(r.ok&&!r.redirected)c.put(e.request,r.clone());return r});if(v){e.waitUntil(n.catch(()=>{}));return v}return n}))});
