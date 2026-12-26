const scope=self.registration.scope
const prefix='cijian-'+new URL(scope).pathname+'-'
const name=prefix+'1798253884844'
const assets=["./","./app.webmanifest","./icon.png","./index.html","./small.png","./assets/index-CTw91jFG.css","./assets/index-Qw6PQfZC.js"]
self.oninstall=e=>e.waitUntil((async()=>{
 const cache=await caches.open(name)
 await cache.addAll(assets.map(file=>new Request(new URL(file,scope),{cache:'reload'})))
 const html=await (await cache.match(scope)).text()
 if(assets.some(file=>file.startsWith('./assets/index-')&&!html.includes(file))){
   await caches.delete(name)
   throw Error('入口与静态资源版本不一致')
 }
})())
// Wait until every tab using the old version closes.
self.onactivate=e=>e.waitUntil((async()=>{
 await self.clients.claim()
 const old=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==name&&/^\d+$/.test(k.slice(prefix.length)))
 await Promise.all(old.map(k=>caches.delete(k)))
})())
self.onfetch=e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(scope))return
 const url=e.request.url.split('?')[0]
 const target=url===scope+'index.html'?scope:url
 e.respondWith(caches.open(name).then(async cache=>(await cache.match(target))||fetch(e.request)))
}
