/* Giữ app trong máy để mở được khi mất mạng. File này do dung_ban_iphone.ps1 tạo, đừng sửa tay. */
const BAN = '1b4f647f71', VO = 'ielts-vo-' + BAN, NANG = 'ielts-nang', NGOAI = 'ielts-ngoai';
const FILES = ["./","app.css","app.js","chung.js","de/de3.js","de/de4.js","de/de5.js","de/de6.js","de/de7.js","de/de8.js","de/luyen.js","de/noi.js","de/t1_doc.js","de/t1_nghe.js","de/t2_doc.js","de/t2_nghe.js","de/thang1.js","de/thang2.js","de/thang3.js","de/thang4.js","de/thang5.js","de/thang6.js","de/viet.js","hinh.js","icon-180.png","icon-192.png","icon-512.png","lam_bai.js","manifest.webmanifest","pwa.js","tu/tu.js","tu/tu2.js"];
const HEAVY = [];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(VO);
  await c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })));
  if (!self.registration.active) await self.skipWaiting();
})()));
self.addEventListener('message', e => { if (e.data === 'dung-ngay') self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('ielts-vo-') && k !== VO) await caches.delete(k);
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
