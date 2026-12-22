// Milestone Minds Robotics Lab: offline-first cache.
// Pages: network first (3 s limit), then the cached copy. Static files: cache first, refreshed in the background.
// /api/ calls are never cached.
var V="mm-robotics-v102";
var CORE=["./","index.html","three.min.js","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png","logo.webp","plans.html","esp32/mmcr_robot.ino","esp32/mmcr_wifi.ino"];
var QR="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){
 var jobs=CORE.map(function(u){return c.add(u).catch(function(){});});
 jobs.push(fetch(QR,{mode:"no-cors"}).then(function(r){return c.put(QR,r);}).catch(function(){}));
 return Promise.all(jobs);}).then(function(){return self.skipWaiting();}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
function store(r,res){if(res&&(res.ok||res.type==="opaque")){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp);}).catch(function(){});}return res;}
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;
 var u=new URL(r.url);
 if(u.origin===location.origin&&u.pathname.indexOf("/api/")===0)return;
 if(u.origin!==location.origin&&r.url!==QR)return;
 if(r.mode==="navigate"){
  e.respondWith(new Promise(function(ok){var done=false;
   var t=setTimeout(function(){caches.match("index.html").then(function(m){if(m&&!done){done=true;ok(m);}});},3000);
   fetch(r).then(function(res){clearTimeout(t);if(!done){done=true;if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put("index.html",cp);});}ok(res);}})
   .catch(function(){clearTimeout(t);if(!done){done=true;caches.match("index.html").then(function(m){ok(m||Response.error());});}});}));
  return;}
 e.respondWith(caches.match(r).then(function(m){
  var net=fetch(r).then(function(res){return store(r,res);}).catch(function(){return m;});
  return m||net;}));});
