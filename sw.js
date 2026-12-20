const C="p3t1-v39";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"])));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))));self.clients.claim().then(()=>self.clients.matchAll({type:"window"})).then(cs=>cs.forEach(c=>{try{c.navigate(c.url)}catch(e){}}))});
self.addEventListener("fetch",e=>{if(e.request.method!="GET")return;e.respondWith(fetch(e.request,{cache:"no-store"}).then(r=>{if(r&&r.ok&&e.request.url.startsWith(self.location.origin)){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
