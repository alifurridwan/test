const CACHE='e-seragam-faedecd3';
const FILES=["./", "chart.umd.js", "fonts.css", "icon-192.png", "icon-512.png", "index.html", "jspdf.plugin.autotable.min.js", "jspdf.umd.min.js", "lucide.min.js", "manifest.webmanifest", "playfair-display-latin-600-normal.woff2", "playfair-display-latin-700-normal.woff2", "plus-jakarta-sans-latin-400-normal.woff2", "plus-jakarta-sans-latin-500-normal.woff2", "plus-jakarta-sans-latin-600-normal.woff2", "plus-jakarta-sans-latin-700-normal.woff2", "tailwind.css", "xlsx.full.min.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('e-seragam-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// jaringan dulu agar update langsung terpakai, cache saat offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(CACHE).then(c=>c.put(e.request,x));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
