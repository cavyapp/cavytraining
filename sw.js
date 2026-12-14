// Sem cache de dados: permite instalar o app e receber notificações push.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
self.addEventListener('push',e=>{
  let p={};try{p=e.data?e.data.json():{}}catch(_){}
  const d=p.data||p.notification||p;
  e.waitUntil(self.registration.showNotification(d.title||'Cavy Training',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||'cavy',data:{url:d.url||'./'}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c)return c.focus()}return clients.openWindow((e.notification.data&&e.notification.data.url)||'./')}));
});
