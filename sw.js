// Service worker : garde l'appli disponible hors connexion (magasin sans réseau).
// Pense à changer le numéro de version quand tu modifies index.html.
const CACHE = "courses-v5";
const COQUILLE = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(COQUILLE)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(cles => Promise.all(cles.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);

  // Fichiers de l'appli : réseau d'abord (pour avoir les mises à jour), cache si hors ligne.
  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(e.request, { cache: "no-cache" })
        .then(r => { const copie = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copie)); return r; })
        .catch(() => caches.match(e.request).then(r => r || caches.match("./index.html")))
    );
    return;
  }

  // Bibliothèques (scanner, Firebase) : cache d'abord.
  if (url.hostname.endsWith("jsdelivr.net") || url.hostname === "www.gstatic.com") {
    e.respondWith(
      caches.match(e.request).then(r => r || fetch(e.request).then(res => {
        const copie = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copie)); return res;
      }))
    );
  }
});

// Notifications : affichage et ouverture de l'appli au toucher.
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { texte: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.titre || "Courses", {
    body: d.texte || "La liste a été modifiée.", icon: "icon-192.png", badge: "icon-192.png", tag: "courses", renotify: true,
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(l => {
    for (const c of l) if ("focus" in c) return c.focus();
    return self.clients.openWindow("./");
  }));
});
