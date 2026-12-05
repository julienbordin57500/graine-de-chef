/* Graine de Chef : fonctionne sans réseau. Fichier écrit par outils/v9/build.py (ne pas modifier sw.js à la main). */
const V='gdc-__VERSION__',MUS='gdc-musique',POL='gdc-polices';
const CORE=['./','index.html','manifest.webmanifest','apple-touch-icon.png','icone-192.png','icone-512.png'__SONS__];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('gdc-')&&k!==V&&k!==MUS&&k!==POL).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
const late=(p,ms)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(new Error('lent')),ms))]);
async function page(req){const c=await caches.open(V);
  try{const r=await late(fetch(req),6000);if(r&&r.ok)c.put('index.html',r.clone());return r;}
  catch(e){return (await c.match('index.html'))||(await c.match('./'))||Response.error();}}
async function first(req,name){const c=await caches.open(name),hit=await c.match(req,{ignoreSearch:true});if(hit)return hit;
  const r=await fetch(req);if(r&&(r.ok||r.type==='opaque'))c.put(req,r.clone());return r;}
async function media(req){const c=await caches.open(MUS);let r=await c.match(req.url);
  if(!r){r=await fetch(req.url);if(!r.ok)return r;await c.put(req.url,r.clone());}
  const rg=req.headers.get('range');if(!rg)return r;
  const b=await r.arrayBuffer(),m=/bytes=(\d*)-(\d*)/.exec(rg)||[],L=b.byteLength,s=+m[1]||0,end=Math.min(m[2]?+m[2]:L-1,L-1);
  return new Response(b.slice(s,end+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type')||'audio/mp4','Content-Range':`bytes ${s}-${end}/${L}`,'Content-Length':String(end-s+1),'Accept-Ranges':'bytes'}});}
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const u=new URL(req.url);
  if(req.mode==='navigate'){e.respondWith(page(req));return;}
  if(u.origin===location.origin){e.respondWith(u.pathname.includes('/musique/')?media(req):first(req,V));return;}
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(first(req,POL));});
