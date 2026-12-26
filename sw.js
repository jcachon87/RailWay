const C='cabina-v14',A=['./','index.html','config.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-maskable-192.png','icon-maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>fetch(u,{cache:'reload'}).then(r=>r.ok&&c.put(u,r)).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const net=(r)=>fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html')));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.pathname.indexOf('/datos/')>=0)return;if(u.origin!==location.origin&&u.host!=='www.gstatic.com')return;
const p=u.pathname,vivo=e.request.mode==='navigate'||p.endsWith('/')||/\/(index\.html|config\.js|manifest\.webmanifest)$/.test(p);
if(vivo){e.respondWith(net(e.request));return}
e.respondWith(caches.match(e.request).then(r=>r||net(e.request)))});
