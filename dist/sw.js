
const CACHE="dorm-box-b9816e9b0f15",SHELL=["/index.html","/manifest.webmanifest","/icons/icon-192.png","/icons/icon-512.png","/assets/app-CA_gJRTe.js","/assets/app-eyAviAEf.css","/assets/database-schema-BNEn13ay.css","/assets/database-schema-DLALBJIA.js","/assets/diagnostics-C_J95k1z.js","/assets/vision_bundle-qHAtWFBm.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('dorm-box-')&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 const nav=e.request.mode==='navigate';
 if(nav&&!['/','/index.html'].includes(u.pathname))return;
 if(!nav&&!/^\/(assets|icons|models|wasm|data)\//.test(u.pathname)&&!['/pose-worker.js','/manifest.webmanifest'].includes(u.pathname))return;
 e.respondWith((async()=>{
   const cache=await caches.open(CACHE),key=nav?'/index.html':e.request;
   if(u.pathname.startsWith('/assets/')){const hit=await cache.match(key);if(hit)return hit;}
   try{const response=await fetch(e.request);if(response.ok){try{await cache.put(key,response.clone());}catch{}}return response;}
   catch{const hit=await cache.match(key);return hit||new Response('처음 사용할 때 인터넷에 연결해 운동 모델을 불러와 주세요.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}
 })());
});
