/* RT2 手機端離線快取：先用網路，沒網路時用上次存的 */
var C='rt2mobile-v1.1.1';
self.addEventListener('install',function(e){ e.waitUntil(caches.open(C).then(function(c){ return c.addAll(['./RT2Mobile.html']); })); self.skipWaiting(); });
self.addEventListener('activate',function(e){ e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k!==C && k.indexOf('rt2mobile-')===0; }).map(function(k){ return caches.delete(k); })); })); self.clients.claim(); });
self.addEventListener('fetch',function(e){
  var r=e.request; if(r.method!=='GET' || new URL(r.url).origin!==location.origin) return;
  e.respondWith(fetch(r).then(function(res){ if(res && res.ok){ var cp=res.clone(); caches.open(C).then(function(c){ c.put(r,cp); }); } return res; }).catch(function(){ return caches.match(r,{ignoreSearch:true}); }));
});
