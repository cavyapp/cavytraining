// Instala o app, recebe notificações push e abre sem internet (cópia do app guardada a cada acesso).
const CK='cavy-training-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CK).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url),ok=u.origin===location.origin||u.hostname==='www.gstatic.com'||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
  if(!ok||u.pathname.endsWith('version.json'))return;
  e.respondWith(fetch(r).then(res=>{if(res&&res.ok&&res.type!=='opaque'){const cp=res.clone();caches.open(CK).then(c=>c.put(r,cp)).catch(()=>{})}return res}).catch(async()=>{
    return (await caches.match(r))||(await caches.match(r,{ignoreSearch:true}))||(r.mode==='navigate'?(await caches.match('index.html',{ignoreSearch:true}))||(await caches.match('./',{ignoreSearch:true})):null)||Response.error();
  }));
});
self.addEventListener('push',e=>{
  let p={};try{p=e.data?e.data.json():{}}catch(_){}
  const d=p.data||p.notification||p;
  e.waitUntil(self.registration.showNotification(d.title||'Cavy Training',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||'cavy',data:{url:d.url||'./'}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c)return c.focus()}return clients.openWindow((e.notification.data&&e.notification.data.url)||'./')}));
});
