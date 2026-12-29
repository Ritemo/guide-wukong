// Changer ce numéro à chaque modification de l'appli, sinon les téléphones gardent l'ancienne version.
const CACHE = "guide-wukong-v3";
const FICHIERS = ["./", "./style.css", "./donnees.js", "./appli.js", "./manifest.json", "./icons/icon-192.png", "./icons/icon-512.png",
  "./polices/philosopher-latin-700-normal.woff2", "./polices/alegreya-sans-latin-400-normal.woff2", "./polices/alegreya-sans-latin-700-normal.woff2", "./polices/alegreya-sans-latin-800-normal.woff2"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS.map(f => new Request(f, {cache: "reload"})))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("guide-wukong-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Tout vient du cache de la version en cours : ouverture immédiate, avec ou sans connexion.
// Une nouvelle version se télécharge en entier en arrière-plan, puis l'appli propose de recharger.
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  const cle = req.mode === "navigate" ? "./" : req;
  e.respondWith(caches.open(CACHE).then(c => c.match(cle).then(hit => hit || fetch(req).then(r => {
    if (r.ok) c.put(cle, r.clone());
    return r;
  }))));
});
