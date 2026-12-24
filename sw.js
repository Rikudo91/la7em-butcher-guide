const CACHE_NAME = 'la7em-butcher-v5';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './fonts/baloo-arabic.woff2',
  './fonts/baloo-latin.woff2',
  './fonts/cairo-arabic.woff2',
  './fonts/cairo-latin.woff2',
  './data.js',
  './names.js',
  './recipes.js',
  './photo-credits.js',
  './cow-svg.js',
  './app.js',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './images/cut_filet.jpg',
  './images/cut_entrecote.jpg',
  './images/cut_faux_filet.jpg',
  './images/cut_castaletta.jpg',
  './images/cut_ras_asfour.jpg',
  './images/cut_shaaf.jpg',
  './images/cut_habra.jpg',
  './images/cut_biftek.jpg',
  './images/cut_rosto.jpg',
  './images/cut_mawzat.jpg',
  './images/cut_kitef.jpg',
  './images/cut_raqabeh.jpg',
  './images/cut_mafroumeh.jpg',
  './images/cut_brisket.jpg',
  './images/cut_bavette.jpg',
  './images/cut_oxtail.jpg',
  './images/cut_tbone.jpg',
  './images/cut_rumsteak.jpg',
  './images/cut_picanha.jpg',
  './images/cut_onglet.jpg',
  './images/cut_joues.jpg',
  './images/cut_basses_cotes.jpg',
  './images/cut_marrow.jpg',
  './images/cut_lamb_gigot.jpg',
  './images/cut_lamb_rack.jpg',
  './images/cut_lamb_souris.jpg',
  './images/cut_lamb_shoulder.jpg',
  './images/cut_lamb_neck.jpg',
  './images/cut_lamb_breast.jpg',
  './images/cut_lamb_saddle.jpg',
  './images/cut_awarma.jpg',
  './images/cut_liyyeh.jpg',
  './images/cut_sawda.jpg',
  './images/cut_lisan.jpg',
  './images/cut_nakhaat.jpg',
  './images/cut_qulub.jpg',
  './images/cut_kalawi.jpg',
  './images/cut_maqadem.jpg',
  './images/cut_kersheh.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
