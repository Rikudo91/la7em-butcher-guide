const CACHE_NAME = 'la7em-butcher-v2';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './data.js',
  './cow-svg.js',
  './app.js',
  './manifest.json',
  './icon.svg',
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
  './images/cut_brisket.svg',
  './images/cut_bavette.svg',
  './images/cut_oxtail.svg',
  './images/cut_tbone.svg',
  './images/cut_rumsteak.svg',
  './images/cut_picanha.svg',
  './images/cut_onglet.svg',
  './images/cut_joues.svg',
  './images/cut_basses_cotes.svg',
  './images/cut_marrow.svg',
  './images/cut_lamb_gigot.svg',
  './images/cut_lamb_rack.svg',
  './images/cut_lamb_souris.svg',
  './images/cut_lamb_shoulder.svg',
  './images/cut_lamb_neck.svg',
  './images/cut_lamb_breast.svg',
  './images/cut_lamb_saddle.svg',
  './images/cut_awarma.svg',
  './images/cut_liyyeh.svg',
  './images/cut_sawda.svg',
  './images/cut_lisan.svg',
  './images/cut_nakhaat.svg',
  './images/cut_qulub.svg',
  './images/cut_kalawi.svg',
  './images/cut_maqadem.svg',
  './images/cut_kersheh.svg'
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
