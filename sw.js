// Service worker uji: HANYA menyimpan cangkang statis. Tidak pernah menyimpan panggilan API (alamat script.google.com dilewati).
const VERSI = "poc-1", CANGKANG = ["./", "./index.html", "./config.js", "./manifest.webmanifest", "./icon-192.png", "./offline.html"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSI).then(c => c.addAll(CANGKANG))); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSI).map(x => caches.delete(x))))); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;           // API dan lintas-asal: langsung ke jaringan
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request).then(r => r || caches.match("./offline.html"))));
});
