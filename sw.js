// يحفظ ملفات اللعبة في الجهاز أول ما تُفتح، فتشتغل بعدها بلا إنترنت. وكل فتح يجلب الجديد في الخلفية للمرة القادمة.
const C='seerah-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','game.js','models.js','manifest.webmanifest'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});const net=fetch(r).then(res=>{if(res.ok&&res.status===200)c.put(r,res.clone());return res}).catch(()=>hit);return hit||net}))});
