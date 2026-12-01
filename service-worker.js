'use strict';
const PREFIX='calorielab-v1-';const CACHE=PREFIX+'20261201-01';
const FILES=['./','./index.html','./style.css','./app.js','./food-database.js','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;event.respondWith((async()=>{const c=await caches.open(CACHE);if(r.mode==='navigate'){try{let res=await fetch(r);if(res.ok)return res;return await c.match('./index.html')||res}catch{return await c.match('./index.html')||Response.error()}}let hit=await c.match(r);if(hit)return hit;try{return await fetch(r)}catch{return Response.error()}})())});
