const version="da8a4fba1f3c5a90", files=["Montserrat-LICENSE.txt","assets/index-CuO7_vr0.js","assets/index-DR4k5-Mo.css","assets/montserrat-latin-ext-wght-normal-BsZE-iaG.woff2","assets/montserrat-latin-wght-normal-l_AIctKy.woff2","icon180.png","icon192.png","icon512.png","img/0.webp","img/1.webp","img/10.webp","img/11.webp","img/12.webp","img/13.webp","img/14.webp","img/15.webp","img/16.webp","img/17.webp","img/18.webp","img/19.webp","img/2.webp","img/20.webp","img/21.webp","img/22.webp","img/23.webp","img/24.webp","img/25.webp","img/26.webp","img/27.webp","img/28.webp","img/29.webp","img/3.webp","img/4.webp","img/5.webp","img/6.webp","img/7.webp","img/8.webp","img/9.webp","img/dersgo.webp","img/front.webp","img/walk.webp","index.html","manifest.webmanifest","maskable.png"];
const prefix = "gobi-go-" + self.registration.scope + "-";
const cacheName = prefix + version;
const absolute = (file) => new URL(file, self.registration.scope).href;
const urls = files.map(absolute);
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) =>
        cache.addAll(urls.map((url) => new Request(url, { cache: "reload" }))),
      ),
  );
});
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith(prefix) && key !== cacheName)
          await caches.delete(key);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("message", (e) => {
  if (e.data === "UPDATE") self.skipWaiting();
});
self.addEventListener("fetch", (event) => {
  const r = event.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  u.search = "";
  u.hash = "";
  const url = u.href === absolute("./") ? absolute("index.html") : u.href;
  if (!urls.includes(url)) return;
  event.respondWith(
    caches
      .open(cacheName)
      .then(async (cache) => (await cache.match(url)) || fetch(r)),
  );
});
