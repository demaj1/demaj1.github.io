const V="ces-c5d40accb4",F=['./','index.html','d0.bin', 'd1.bin', 'd2.bin','upd.bin','icon-180.png','icon-512.png','app.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(f=>fetch(new Request(f+'?v='+V,{cache:'reload'})).then(r=>{if(!r.ok)throw 0;return c.put(f,r)})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;e.respondWith(caches.match(e.request.mode=='navigate'?'./':e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
