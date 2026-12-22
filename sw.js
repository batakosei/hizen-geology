const APP='hizen-app-4',TILE='hizen-tile-1',MAX=4000;
self.addEventListener('install',e=>e.waitUntil(caches.open(APP).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','zukan.html'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hizen-')&&x!==APP&&x!==TILE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
let n=0;const trim=async c=>{if(++n%200)return;const k=await c.keys();for(const r of k.slice(0,Math.max(0,k.length-MAX)))await c.delete(r)};
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.host==='cyberjapandata.gsi.go.jp'||(u.host==='gbank.gsj.jp'&&u.pathname.includes('/tiles/')))e.respondWith(caches.open(TILE).then(async c=>{const h=await c.match(u.href);if(h)return h;const r=await fetch(u.href,{mode:'cors'});if(r.ok){c.put(u.href,r.clone());trim(c)}return r}));
 else if(u.origin===location.origin)e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(APP).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||caches.match('index.html'))))});
