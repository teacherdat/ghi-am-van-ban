/* Phần dùng chung cho bản cài từ web (iPhone, Android, máy tính): cài app, chạy khi mất mạng, báo bản mới, lưu file trên iPhone. */
(() => {
  const C = window.PWA || {}, ua = navigator.userAgent;
  const iOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const inApp = /FBAN|FBAV|FB_IAB|Zalo|Instagram|Line\/|MicroMessenger|Messenger/i.test(ua);
  const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const root = document.documentElement;
  if (iOS) root.classList.add('ios');
  if (installed) root.classList.add('da-cai');
  if (!document.documentElement.requestFullscreen) root.classList.add('khong-full');
  const get = k => { try { return localStorage.getItem('pwa-' + k); } catch (e) { return null; } };
  const put = (k, v) => { try { localStorage.setItem('pwa-' + k, v); } catch (e) {} };

  /* iPhone: nút "tải file" mở bảng Chia sẻ để lưu vào Tệp, Ảnh hoặc gửi Zalo */
  if (iOS && navigator.canShare) {
    const goc = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function () {
      if (!this.download || !/^(blob|data):/.test(this.href)) return goc.call(this);
      const ten = this.download, a = this;
      fetch(this.href).then(r => r.blob()).then(b => {
        const f = new File([b], ten, { type: b.type || 'application/octet-stream' });
        if (!navigator.canShare({ files: [f] })) return goc.call(a);
        const gui = () => navigator.share({ files: [f] });
        return gui().catch(e => { if (e && e.name === 'NotAllowedError') thanh('File “' + ten + '” đã xong.', 'Lưu file', () => gui().catch(() => {})); else if (!e || e.name !== 'AbortError') goc.call(a); });
      }).catch(() => goc.call(a));
    };
  }

  const css = document.createElement('style');
  css.textContent = `
#pwa-bar{position:fixed;left:max(10px,env(safe-area-inset-left));right:max(10px,env(safe-area-inset-right));bottom:max(10px,env(safe-area-inset-bottom));z-index:2147483000;margin:auto;max-width:560px;display:flex;gap:10px;align-items:center;background:#0c1e30;color:#fff;border:1px solid #2b4a66;border-radius:16px;padding:10px 12px;font:500 15px/1.35 system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 10px 30px #0007}
#pwa-bar span{flex:1;min-width:0}#pwa-bar button,#pwa-sheet button{all:unset;box-sizing:border-box;cursor:pointer;min-height:44px;padding:0 14px;border-radius:11px;display:inline-grid;place-items:center;font-weight:700;background:#4cd6eb;color:#04222f;text-align:center}
#pwa-bar button.x{background:none;color:#a9c0d4;padding:0 6px;font-weight:500}#pwa-bar button:focus-visible,#pwa-sheet button:focus-visible{outline:3px solid #fff}
#pwa-sheet{position:fixed;inset:0;z-index:2147483001;background:#0009;display:grid;align-items:end;font:500 17px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif}
#pwa-sheet>div{background:#0c1e30;color:#fff;border-radius:22px 22px 0 0;padding:22px 20px max(20px,env(safe-area-inset-bottom));max-width:560px;width:100%;box-sizing:border-box;margin:0 auto;max-height:88vh;overflow:auto}
#pwa-sheet h2{all:unset;display:block;font-size:22px;font-weight:800;margin-bottom:8px}#pwa-sheet ol{padding-left:1.3em;margin:10px 0 16px}#pwa-sheet li{margin:9px 0}#pwa-sheet p{margin:8px 0;color:#c3d4e3;font-size:15px}
#pwa-sheet svg{width:22px;height:22px;vertical-align:-5px}#pwa-sheet button{width:100%}`;
  const ready = f => document.body ? f() : addEventListener('DOMContentLoaded', f, { once: true });
  ready(() => document.head.append(css));

  function thanh(chu, nut, lam, dong) {
    document.getElementById('pwa-bar')?.remove();
    const d = document.createElement('div'); d.id = 'pwa-bar'; d.setAttribute('role', 'status');
    const s = document.createElement('span'); s.textContent = chu; d.append(s);
    if (nut) { const b = document.createElement('button'); b.textContent = nut; b.onclick = () => { d.remove(); lam(); }; d.append(b); }
    const x = document.createElement('button'); x.className = 'x'; x.textContent = nut ? 'Để sau' : 'Đóng'; x.onclick = () => { d.remove(); dong && dong(); }; d.append(x);
    document.body.append(d); return d;
  }

  const SHARE = '<svg viewBox="0 0 24 24" fill="none" stroke="#4cd6eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="biểu tượng Chia sẻ"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>';
  function huongDan() {
    const d = document.createElement('div'); d.id = 'pwa-sheet';
    const buoc = inApp
      ? ['Bạn đang xem trong Zalo hoặc Facebook nên chưa cài được.', 'Bấm nút bên dưới để chép link, mở <b>Safari</b> rồi dán vào ô địa chỉ.']
      : ['Bấm nút Chia sẻ ' + SHARE + ' của Safari. Nếu không thấy, bấm nút ba chấm trước.', 'Kéo xuống, chọn <b>Thêm vào MH chính</b>.', 'Bật <b>Mở dưới dạng ứng dụng web</b> nếu có, rồi bấm <b>Thêm</b>.'];
    d.innerHTML = '<div role="dialog" aria-modal="true" aria-label="Cài app"><h2>Cài “' + (C.ten || document.title) + '” lên iPhone</h2><ol>' + buoc.map(b => '<li>' + b + '</li>').join('') + '</ol><p>Cài trước rồi hãy dùng: dữ liệu trong app đã cài nằm riêng, không lấy từ trang Safari này.</p><button>' + (inApp ? 'Chép link' : 'Đã hiểu') + '</button></div>';
    const dong = () => d.remove();
    d.onclick = e => { if (e.target === d) dong(); };
    d.querySelector('button').onclick = async () => { if (inApp) { try { await navigator.clipboard.writeText(location.href); } catch (e) { prompt('Chép link này:', location.href); } } dong(); };
    document.body.append(d);
  }

  let moi = null;
  const caiDuoc = () => !installed && (iOS || !!moi);
  async function cai() {
    if (moi) { const p = moi; moi = null; p.prompt(); const r = await p.userChoice.catch(() => null); if (r && r.outcome === 'accepted') put('bo-qua', '9'); return; }
    huongDan();
  }
  const moiCai = () => { if (caiDuoc() && !get('bo-qua')) ready(() => thanh(iOS ? 'Cài app này ra màn hình chính iPhone, miễn phí.' : 'Cài app này vào máy, miễn phí.', 'Cài app', cai, () => put('bo-qua', '1'))); };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); moi = e; if (/[?&]cai\b/.test(location.search)) put('bo-qua', ''); moiCai(); });
  if (iOS && !installed) { if (/[?&]cai\b/.test(location.search)) ready(huongDan); else setTimeout(moiCai, 1200); }

  if ('serviceWorker' in navigator && location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
    const coTruoc = !!navigator.serviceWorker.controller; let tai = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (coTruoc && !tai) { tai = true; location.reload(); } });
    navigator.serviceWorker.register('sw.js').then(r => {
      const bao = w => { if (w && navigator.serviceWorker.controller) ready(() => thanh('Đã có bản mới của app.', 'Dùng bản mới', () => w.postMessage('dung-ngay'))); };
      if (r.waiting) bao(r.waiting);
      r.addEventListener('updatefound', () => { const w = r.installing; w && w.addEventListener('statechange', () => { if (w.state === 'installed') bao(w); }); });
      document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); });
    }).catch(() => {});
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  }

  /* Tải sẵn phần nặng (giọng đọc) để dùng khi mất mạng */
  async function taiHet(bao) {
    const ds = C.nang || [], kho = await caches.open(C.kho || 'pwa-nang'); let n = 0;
    for (const u of ds) { if (!await kho.match(u)) { const r = await fetch(u); if (!r.ok) throw new Error(u); await kho.put(u, r); } bao && bao(++n, ds.length); }
  }
  async function daTai() { const ds = C.nang || []; if (!ds.length) return true; const kho = await caches.open(C.kho || 'pwa-nang'); for (const u of ds) if (!await kho.match(u)) return false; return true; }
  window.PWA_APP = { iOS, installed, cai, caiDuoc, taiHet, daTai, thanh };

  /* Ô "Cài đặt app" cuối trang: cài, tải giọng đọc, sao lưu. Trang nào muốn có thì đặt <div id="pwa-o"></div> */
  ready(async () => {
    const o = document.getElementById('pwa-o'); if (!o) return;
    const nut = (t, f) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.className = o.dataset.nut || ''; b.onclick = () => f(b); o.append(b); return b; };
    if (!installed) nut('Cài app vào máy này', () => caiDuoc() ? cai() : thanh('Trên máy tính: mở link bằng Edge, Chrome hoặc Cốc Cốc rồi bấm biểu tượng cài ở cuối ô địa chỉ.'));
    if ((C.nang || []).length && window.caches && location.protocol !== 'file:' && !await daTai().catch(() => true))
      nut('Tải giọng đọc để học khi mất mạng (' + (C.nangMB || '?') + ' MB)', async b => { b.disabled = true; try { await taiHet((i, n) => { b.textContent = 'Đang tải ' + i + '/' + n; }); b.textContent = 'Đã tải xong giọng đọc'; } catch (e) { b.disabled = false; b.textContent = 'Mạng chập chờn, bấm để tải tiếp'; } });
  });
})();
