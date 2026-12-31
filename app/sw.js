// Page: network first, so updates arrive. Photos and icons: cache first, so the app works offline.
const C="barlab-web-2";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","native-runtime.js"])))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("barlab-web-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 const save=r=>{if(r.ok){const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,x)))}return r};
 const hit=()=>caches.match(e.request,{ignoreSearch:true});
 e.respondWith(/\/(photos|icons)\/|hero\.webp$/.test(u.pathname)?hit().then(r=>r||fetch(e.request).then(save)):fetch(e.request).then(save).catch(async()=>await hit()||(e.request.mode==="navigate"?caches.match("./"):Response.error())));
});
