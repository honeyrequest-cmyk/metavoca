// 메타보카: 인터넷이 되면 늘 새 화면, 안 되거나 느리면 저장해 둔 화면
const C='metavoca-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('metavoca-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 const font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(font){e.respondWith(caches.open(C).then(async c=>{const h=await c.match(r);if(h)return h;const n=await fetch(r);if(n.ok||n.type==='opaque')c.put(r,n.clone());return n}));return}
 if(u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 const page=r.mode==='navigate',key=page?'./':r;
 const net=fetch(page?new Request(r.url,{cache:'no-cache'}):r).then(async n=>{if(n.ok){const k=n.clone();await(await caches.open(C)).put(key,k)}return n});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith((async()=>{const old=await(await caches.open(C)).match(key);if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(s=>setTimeout(()=>s(old),5000))])})())});
