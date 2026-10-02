// WCU Bioinformatika Klubu - PWA Service Worker (Oflayn və Keşləmə Mühərriki)
// Versiya: 1.0.0

const CACHE_VERSION = 'wcu-bioclub-v1';
const CORE_CACHE = `core-${CACHE_VERSION}`;
const RUNTIME_CACHE = `runtime-${CACHE_VERSION}`;

// Oflayn rejim üçün ilkin keşlənəcək əsas fayllar (App Shell)
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './js/app.js',
  './js/data.js',
  './js/canvas.js',
  './js/bio-tools.js',
  './js/members.js',
  './js/president.js',
  './js/doc-contents.js',
  './js/pwa.js',
  './favicon.svg',
  './assets/favicon.svg',
  './apple-touch-icon.png',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-192.png',
  './assets/icons/icon-maskable-512.png',
  './manifest.webmanifest',
  './manifest.json',
  // Sənəd və Əsasnamə PDF-ləri
  './docs/01_Muraciet_Erizesi.pdf',
  './docs/02_Esasname.pdf',
  './docs/03_Teshkilati_Struktur.pdf',
  './docs/04_Illik_Fealiyyet_Plani_ve_Sillabus.pdf',
  './docs/05_Uzvluk_Formasi.pdf',
  './docs/WCU_Bioinformatika_Klubu_Tam_Paket.pdf',
  // Əsas CDN resursları
  'https://cdn.tailwindcss.com',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css'
];

// 1. QURAŞDIRMA (INSTALL)
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CORE_CACHE).then(async (cache) => {
      // Hər bir resursu təhlükəsiz şəkildə keşə əlavə et (biri uğursuz olarsa digərlərini dayandırmasın)
      const cachePromises = PRECACHE_ASSETS.map((url) => {
        return cache.add(new Request(url, { cache: 'reload' })).catch((err) => {
          console.warn(`[PWA SW] Precache xətası (${url}):`, err.message);
        });
      });
      await Promise.all(cachePromises);
      return self.skipWaiting();
    })
  );
});

// 2. AKTİVLƏŞDİRMƏ (ACTIVATE)
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name !== CORE_CACHE && name !== RUNTIME_CACHE) {
            console.log(`[PWA SW] Köhnə keş silinir: ${name}`);
            return caches.delete(name);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// 3. ŞƏBƏKƏ VƏ KEŞ SORĞULARININ İDARƏ EDİLMƏSİ (FETCH)
self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Yalnız GET sorğularını keşlə
  if (request.method !== 'GET') {
    return;
  }

  const url = new URL(request.url);

  // Naviqasiya sorğuları (Səhifəyə birbaşa daxil olduqda)
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          // Canlı səhifəni keşdə yenilə
          const copy = networkResponse.clone();
          caches.open(CORE_CACHE).then((cache) => cache.put('./index.html', copy));
          return networkResponse;
        })
        .catch(async () => {
          // Oflayn olduqda keşdən index.html təqdim et
          const cachedIndex = await caches.match('./index.html') || await caches.match('/');
          if (cachedIndex) return cachedIndex;
          return new Response(
            `<!DOCTYPE html><html lang="az"><head><meta charset="UTF-8"><title>Oflayn Rejim</title></head><body style="background:#070e17;color:#fff;text-align:center;padding:50px;font-family:sans-serif;"><h1>📡 Oflayn Rejim</h1><p>WCU Bioinformatika Klubu portalı yüklənir...</p></body></html>`,
            { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
          );
        })
    );
    return;
  }

  // Statik və CDN resursları (Stale-While-Revalidate / Cache-First)
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      // Əgər keşdə varsa, dərhal qaytar, arxa fonda yenilə
      const fetchPromise = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseToCache = networkResponse.clone();
            caches.open(RUNTIME_CACHE).then((cache) => {
              cache.put(request, responseToCache);
            });
          }
          return networkResponse;
        })
        .catch(() => {
          // Şəbəkə yoxdursa və keşdə yoxdursa, təhlükəsiz keçid
          return null;
        });

      return cachedResponse || fetchPromise.then((res) => {
        if (res) return res;
        // Əgər heç nə tapılmadısa və şəkillər üçündürsə, fallback favicon ver
        if (request.destination === 'image') {
          return caches.match('./favicon.svg');
        }
        return new Response('Offline', { status: 503, statusText: 'Offline' });
      });
    })
  );
});

// 4. MƏLUMAT MÜBADİLƏSİ (MESSAGES)
self.addEventListener('message', (event) => {
  if (event.data && event.data.action === 'skipWaiting') {
    self.skipWaiting();
  }
});
