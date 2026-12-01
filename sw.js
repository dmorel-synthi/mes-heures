// Service worker : l'appli fonctionne sans réseau (atelier, zone blanche).
// Stratégie « réseau d'abord » : les mises à jour arrivent dès qu'il y a du réseau,
// la copie en cache prend le relais hors connexion. Les heures saisies ne passent
// jamais par ici : elles restent dans le stockage local du téléphone.
// __VERSION__ est remplacé automatiquement à chaque publication (.github/workflows/publier.yml).
const CACHE = 'mes-heures-__VERSION__';
const FICHIERS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then(r => { const copie = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copie)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
