/* The Great Atlas, offline and fast.
   The app's own files open from this device at once. A new version is fetched whole, in the background, and takes over when it is complete.
   Photos are fetched so that an error can be told from a picture: only real pictures are kept. */
/* V must match APPV in index.html */
const V='atlas-v47-home',APP='app-'+V,PH='photos-v2',KEEP='photos-keep',API='wiki-v2';
const CORE=['./','index.html','geo.json','tags.json','in-states.json','safety.json','summits.json','check.js','index-worker.js','extras.js','memories.js','guide.json','food.json','manifest.json','apple-touch-icon.png','icon-192.png','icon-512.png','vendor/d3-geo-zoom.min.js','vendor/firebase-app-compat-10.12.2.js','vendor/firebase-auth-compat-10.12.2.js','vendor/firebase-firestore-compat-10.12.2.js','vendor/fonts/inter-latin-wght-normal.woff2','vendor/fonts/inter-latin-ext-wght-normal.woff2','vendor/fonts/instrument-serif-latin-400-normal.woff2','vendor/fonts/instrument-serif-latin-400-italic.woff2','vendor/fonts/instrument-serif-latin-ext-400-normal.woff2'];
const NEED=new Set(['./','index.html','geo.json','check.js','vendor/d3-geo-zoom.min.js']);
async function fill(name){const c=await caches.open(name);await Promise.all(CORE.map(async u=>{try{const r=await fetch(new Request(u,{cache:'no-cache'}));if(!r.ok)throw new Error(u+' '+r.status);await c.put(u,r)}catch(e){if(NEED.has(u))throw e}}));await c.put('./__filled',new Response(String(Date.now())))}
self.addEventListener('install',e=>e.waitUntil(fill(APP).then(()=>self.skipWaiting())));
/* only this app's own old copies are cleared: other apps on the same address keep theirs */
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>/^(app-)?atlas-|^(photos|wiki)-v1$/.test(k)&&k!==APP).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
/* belt and braces: if a file changed without a new version number, pick it up once a few hours have passed */
let checking=false;
async function recheck(){if(checking)return;checking=true;try{const c=await caches.open(APP),m=await c.match('./__filled'),t=m?+await m.text():0;if(Date.now()-t<6*36e5)return;
  const a=await c.match('index.html'),old=a?await a.text():'';await fill(APP);const b=await c.match('index.html');if(old&&b&&await b.text()!==old)for(const w of await self.clients.matchAll())w.postMessage({fresh:1})}catch(e){}finally{checking=false}}
self.addEventListener('message',e=>{if(e.data&&e.data.fill)e.waitUntil(fill(APP).then(async()=>{for(const w of await self.clients.matchAll())w.postMessage({fresh:1})}).catch(()=>{}))});
/* keep a cache to a sensible size, looking only now and then because listing it is slow */
const puts={};
async function trim(name,max){puts[name]=(puts[name]||0)+1;if(puts[name]%80)return;const c=await caches.open(name),ks=await c.keys();for(let i=0;i<ks.length-max;i++)await c.delete(ks[i])}
async function appFile(req,ev){const c=await caches.open(APP),nav=req.mode==='navigate',hit=await c.match(nav?'index.html':req,{ignoreSearch:true});
 if(hit){if(nav)ev.waitUntil(recheck());return hit}
 try{const r=await fetch(nav?'index.html':req);if(r.ok&&!nav)c.put(req,r.clone());return r}catch(e){return new Response('',{status:504})}}
async function picture(req){const u=req.url.split('?')[0];const k=await caches.open(KEEP),a=await k.match(u);if(a)return a;const c=await caches.open(PH),b=await c.match(u);if(b)return b;
 let r;try{r=await fetch(u,{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer'})}catch(e){return fetch(req)}
 if(r.ok&&/^image\//.test(r.headers.get('content-type')||'')){c.put(u,r.clone()).then(()=>trim(PH,2500)).catch(()=>{});return r}
 return r}
async function netFirst(req){const c=await caches.open(API);try{const r=await fetch(req);if(r.ok){c.put(req,r.clone()).then(()=>trim(API,1200)).catch(()=>{})}return r}catch(e){const h=await c.match(req);if(h)return h;throw e}}
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const u=new URL(req.url);
 if(/^(upload|thumb)\.wikimedia\.org$/.test(u.hostname))return e.respondWith(picture(req));
 if(u.hostname==='en.wikipedia.org'&&/prop=(extracts|imageinfo)|generator=images/.test(u.search))return e.respondWith(netFirst(req));
 if(u.origin===location.origin&&u.pathname.startsWith(new URL('./',location).pathname)&&!/sw\.js$/.test(u.pathname))return e.respondWith(appFile(req,e));
});
