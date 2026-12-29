const CACHE = "lectia-v30";
const CORE = ["./", "index.html", "manifest.json", "icon.png", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png",
  "libs/pdf.min.js", "libs/pdf.worker.min.js", "libs/mammoth.browser.min.js", "libs/jspdf.umd.min.js", "libs/tesseract.min.js"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(res => {
      if (res && (res.ok || res.type === "opaque")) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => hit || (req.mode === "navigate" ? caches.match("index.html") : Response.error()));
    return hit || net;
  }));
});
