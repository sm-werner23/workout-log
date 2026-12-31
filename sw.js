// Opens from the saved copy first, so the app works with no signal. Raise V with every change to the app.
const V='workout-37',F=['./','manifest.webmanifest','moves.js','icon-180.png','icon-192.png','icon-512.png',...['b400','greek','spartan','incan','edo','aztec','viking','b500','b600','c500','c600','c700'].map(f=>`fonts/${f}.woff2`),...['gk','sp','in','jp','az','vk'].flatMap(t=>[...['head','streak'].flatMap(p=>['dark','light'].map(l=>`art/eng-${t}-${p}-${l}.webp`)),`art/mile-${t}-sm.webp`,`art/mile-${t}-lg.webp`,`art/helm-${t}-front.webp`,`art/helm-${t}-back.webp`])];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('workout-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(V).then(async c=>await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})||fetch(e.request)))});
