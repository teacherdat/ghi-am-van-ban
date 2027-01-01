/* Giữ app trong máy để mở được khi mất mạng. File này do dung_ban_iphone.ps1 tạo, đừng sửa tay. */
const BAN = 'd22ee19808', VO = 'tram-hoc-vo-' + BAN, NANG = 'tram-hoc-nang', NGOAI = 'tram-hoc-ngoai';
const FILES = ["./","icon-180.png","icon-192.png","icon-512.png","img/p18262968.jpg","img/p18395403.jpg","img/p19050693.jpg","img/p27274440.jpg","img/p30868432.jpg","img/p31001974.jpg","img/p3171200.jpg","img/p374912.jpg","img/p4261999.jpg","img/p6829514.jpg","img/p7251520.jpg","img/p7651715.jpg","img/p8507673.jpg","img/p8617970.jpg","img/p984533.jpg","kho/art.js","kho/game.css","kho/game.js","kho/kho.js","kho/sach.js","kho/tu.js","kho/tu2.js","kho/voa.js","manifest.webmanifest","pwa.js"];
const HEAVY = ["kho/lv_bennett01.mp3","kho/lv_bennett07.mp3","kho/voa_2688277.mp3","kho/voa_4656574.mp3","kho/voa_7816325.mp3","kho/voa_7835956.mp3","kho/voa_7886988.mp3","kho/voa_7963076.mp3","kho/voa_7963085.mp3","kho/voa_7979682.mp3","kho/voa_7979814.mp3","kho/voa_7980848.mp3","kho/voa_8003108.mp3"];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(VO);
  await c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })));
  if (!self.registration.active) await self.skipWaiting();
})()));
self.addEventListener('message', e => { if (e.data === 'dung-ngay') self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('tram-hoc-vo-') && k !== VO) await caches.delete(k);
  await self.clients.claim();
})()));

/* Safari xin âm thanh theo từng khúc (Range), phải trả đúng 206 thì mới phát */
async function khuc(res, range) {
  const m = /bytes=(\d*)-(\d*)/.exec(range); if (!m) return res;
  const b = await res.arrayBuffer(), n = b.byteLength;
  let a = m[1] === '' ? Math.max(0, n - Number(m[2])) : Number(m[1]), z = m[1] === '' || m[2] === '' ? n - 1 : Math.min(Number(m[2]), n - 1);
  if (a > z || a >= n) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + n } });
  return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg', 'Content-Length': String(z - a + 1), 'Content-Range': `bytes ${a}-${z}/${n}`, 'Accept-Ranges': 'bytes' } });
}
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith((async () => { const c = await caches.open(NGOAI), h = await c.match(r.url); if (h) return h; const x = await fetch(r); if (x.ok || x.type === 'opaque') c.put(r.url, x.clone()); return x; })());
    return;
  }
  const goc = new URL('./', self.location).href;
  if (!u.href.startsWith(goc)) return;
  const ten = decodeURIComponent(u.href.slice(goc.length).split(/[?#]/)[0]);
  e.respondWith((async () => {
    const vo = await caches.open(VO), nang = await caches.open(NANG), range = r.headers.get('range');
    let hit = r.mode === 'navigate' && (ten === '' || ten === 'index.html') ? await vo.match('./') : await vo.match(u.origin + u.pathname) || await nang.match(u.origin + u.pathname);
    if (!hit && HEAVY.includes(ten)) {
      const x = await fetch(u.origin + u.pathname);
      if (x.ok) { await nang.put(u.origin + u.pathname, x.clone()); hit = x; } else return x;
    }
    if (!hit) return fetch(r);
    return range ? khuc(hit, range) : hit;
  })());
});
