/* Dina — Doces & Mimos: guarda o programa no aparelho para abrir sem internet.
   Os DADOS da Dina não ficam aqui: ficam no armazenamento do navegador e nunca são apagados por este arquivo. */
const VERSAO='dina-06cb32a5d5';
const ARQUIVOS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-192.png','./icon-maskable-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(ARQUIVOS))); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSAO).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('message',e=>{ if(e.data==='atualizar') self.skipWaiting(); });
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  const url=new URL(e.request.url); if(url.origin!==location.origin) return;
  /* Primeiro o que está guardado (abre rápido e sem internet) */
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=> r || fetch(e.request).catch(()=>caches.match('./index.html'))));
});
