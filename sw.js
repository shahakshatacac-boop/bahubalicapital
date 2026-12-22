const V='bc-6517d599',CORE=["./", "css/main.a094965f.css", "js/app.95b7352d.js", "js/boot.4848e915.js", "favicon.svg", "manifest.webmanifest", "css/fonts.2dc39df1.css", "fonts/fraunces-latin.46072044.woff2", "fonts/inter-latin.7607354f.woff2", "fonts/noto-sans-gujarati-latin.98e22cc8.woff2", "fonts/noto-serif-gujarati-latin.4563ba45.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(h=>h.put(r,c));return x}).catch(()=>caches.match(r).then(m=>m||caches.match('./'))));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(h=>h.put(r,c))}return x})))
});
