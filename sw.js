const V="niramoy-v30",A=["./","index.html","manifest.json","icon.svg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
if(u.origin!==location.origin&&u.hostname!=="fonts.googleapis.com"&&u.hostname!=="fonts.gstatic.com")return;
const keep=n=>{if(n&&(n.ok||n.type==="opaque")){const c=n.clone();caches.open(V).then(x=>x.put(r,c))}return n};
e.respondWith(r.mode==="navigate"?fetch(r).then(keep).catch(()=>caches.match("index.html")):caches.match(r).then(h=>h||fetch(r).then(keep)))});
