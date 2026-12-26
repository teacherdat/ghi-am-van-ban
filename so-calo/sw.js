// Mỗi lần cập nhật app: tăng BUILD ở đây và APP_BUILD trong index.html (cùng một số).
const BUILD = 1;
const SHELL = 'socalo-vo-' + BUILD;
// Bộ nhận món (~78 MB) nằm ở kho riêng để bản mới của app không phải tải lại. Đổi model thì đổi tên kho (ở cả index.html).
const MODEL = 'socalo-may-1';
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'may/worker.js', 'may/mon.json', 'may/mon.bin',
  'may/ort/ort.wasm.min.mjs', 'may/ort/ort-wasm-simd-threaded.mjs'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(SHELL).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('socalo-') && k !== SHELL && k !== MODEL) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const shell = await caches.open(SHELL);
    const hit = await shell.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })
      || await caches.match(e.request, { ignoreSearch: true });
    return hit || fetch(e.request);
  })());
});
