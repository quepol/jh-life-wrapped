// Network first, so updates arrive; the saved copy when offline or after 2 seconds of waiting.
const C='lifewrapped';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png']))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const net=fetch(e.request).then(async r=>{if(r.ok){const k=r.clone();await caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{})}return r});
  e.waitUntil(net.catch(()=>{})); // a slow download still finishes and updates the saved copy
  e.respondWith(caches.match(e.request).then(hit=>{
    if(!hit)return net;
    const fresh=net.catch(()=>hit);
    if(e.request.cache==='reload')return fresh; // the Refresh button waits for the real thing
    return Promise.race([fresh,new Promise(done=>setTimeout(done,2000,hit))]);
  }))});
