const C='pochi-v73',F=['./','index.html','ryori.html','hoshii.html','rouhi.html','ashita.html','kansou.html','ichimasu.html','manifest.webmanifest','icon.png','dot-ja.woff2','dot-en.woff2','o.png','map.html','go.html','sns.html','zip.html','karada.html'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})))});
