// Guarda o app para abrir mesmo sem internet. Sempre busca a versão nova no servidor primeiro (sem cache do navegador).
const CACHE='financas-v37';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  const u=new URL(e.request.url),same=u.origin===location.origin;
  e.respondWith((same?fetch(u.href,{cache:'no-cache'}):fetch(e.request)).then(r=>{const cp=r.clone();if(same&&r.ok&&!u.search)caches.open(CACHE).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
