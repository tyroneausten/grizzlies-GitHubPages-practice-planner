const CACHE='grizzlies-github-pages-20261201-v14-game-roster-link-share';
const ASSETS=['./','./index.html','./coach-guide.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./hockey-canada-u7-u9-catalog.json','./hc-follow-your-pass-layout.png'];
const staticUrls=new Set(ASSETS.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('grizzlies-github-pages-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Only cache known static application assets. Never cache Supabase/API responses.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!staticUrls.has(e.request.url))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)))}return r}).catch(()=>caches.match(e.request).then(r=>r||Response.error())))});
