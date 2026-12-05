const C="study-v2",F=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
// Network first, so updates appear; saved copy when offline
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||!(new URL(e.request.url).origin===location.origin||e.request.url.startsWith("https://www.gstatic.com/firebasejs/")))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
