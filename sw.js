/* Work. Play. Zen. offline support.
   Online: always loads the newest version. Offline: opens the last version this phone loaded.
   Raise VERSION when files other than index.html change. Saved user data is never touched here. */
var VERSION="wpz-2026-12-26-library";
var CORE=["./","manifest.webmanifest","apple-touch-icon.png","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(VERSION).then(function(c){return c.addAll(CORE.map(function(u){return new Request(u,{cache:"reload"})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf("wpz-")===0&&n!==VERSION}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
  var q=e.request;if(q.method!=="GET")return;var u=new URL(q.url);
  if(q.mode==="navigate"){
    if(u.origin!==location.origin)return;
    e.respondWith(fetch(q).then(function(r){if(r.ok){var c=r.clone();e.waitUntil(caches.open(VERSION).then(function(k){return k.put("./",c)}))}return r}).catch(function(){return caches.match("./")}));return}
  if(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.match(q).then(function(m){return m||fetch(q).then(function(r){if(r.ok||r.type==="opaque"){var c=r.clone();e.waitUntil(caches.open(VERSION).then(function(k){return k.put(q,c)}))}return r})}))}
});
