// Keeps the whole game on the device, so that it starts and plays without a connection.
// Every file the game needs is listed here. When one of these files changes (not index.html), raise VERSION.
const VERSION=1,CACHE='base-defense-'+VERSION,PAGE='./',FILES=[PAGE,'manifest.webmanifest','lib/three.min.js','fonts/barlow-semi-condensed-500.woff2','fonts/barlow-semi-condensed-600.woff2','fonts/barlow-semi-condensed-700.woff2','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})));await skipWaiting()})()));
addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('base-defense-')&&k!==CACHE)await caches.delete(k);await clients.claim()})()));
// the page itself: the newest version when there is a connection, the stored one when there is none or it is too slow
async function page(e){const c=await caches.open(CACHE),old=await c.match(PAGE),fresh=(async()=>{const r=await fetch(e.request.url,{cache:'no-cache'});if(r.ok&&!r.redirected&&(r.headers.get('content-type')||'').includes('text/html'))await c.put(PAGE,r.clone());return r})();
 if(!old)return fresh;e.waitUntil(fresh.catch(()=>{}));const late=new Promise(f=>setTimeout(f,4000));const r=await Promise.race([fresh.catch(()=>null),late]);return r&&r.ok?r:old}
addEventListener('fetch',e=>{const u=new URL(e.request.url),home=new URL(registration.scope);if(e.request.method!=='GET'||u.origin!==home.origin||!u.pathname.startsWith(home.pathname))return;
 if(u.pathname===home.pathname||u.pathname===home.pathname+'index.html')return e.respondWith(page(e));
 // everything else never changes within a version: straight from the device
 e.respondWith((async()=>(await (await caches.open(CACHE)).match(e.request,{ignoreSearch:true}))||fetch(e.request))())});
