const CACHE = 'facescore-saas-v2';
const CORE = [
  './','./index.html','./app.html','./privacy.html','./terms.html','./refund.html','./success.html','./404.html',
  './styles.css','./config.js','./shared.js','./landing.js','./legal.js','./app.js','./manifest.webmanifest','./icons/icon.svg',
  './vendor/face_mesh.js','./vendor/face_mesh.binarypb','./vendor/face_mesh_solution_packed_assets.data',
  './vendor/face_mesh_solution_packed_assets_loader.js','./vendor/face_mesh_solution_simd_wasm_bin.js','./vendor/face_mesh_solution_simd_wasm_bin.wasm',
  './vendor/face_mesh_solution_wasm_bin.js','./vendor/face_mesh_solution_wasm_bin.wasm'
];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;
  event.respondWith(caches.match(event.request).then(hit => hit || fetch(event.request).then(response => {
    if (response.ok) caches.open(CACHE).then(cache => cache.put(event.request, response.clone()));
    return response;
  }).catch(() => event.request.mode === 'navigate' ? caches.match('./index.html') : Response.error())));
});
