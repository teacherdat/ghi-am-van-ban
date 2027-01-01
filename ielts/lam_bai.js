'use strict';
// Màn hình làm bài: Nghe, Đọc, Viết, Nói, chép chính tả.
const S = { don: [], giu: false };   // don: việc cần dọn khi rời màn; giu: đang làm bài, rời phải hỏi
function roi() { Giong.dung(); for (const f of S.don.splice(0)) { try { f(); } catch (e) { } } S.giu = false; document.body.classList.remove('lam'); }
function dat(...x) { $('#app').replaceChildren(...x.flat().filter(Boolean)); scrollTo(0, 0); }
const nhip = (f, ms) => { const t = setInterval(f, ms); S.don.push(() => clearInterval(t)); return t; };
let khoaMan; async function giuSang() { try { khoaMan = await navigator.wakeLock.request('screen'); S.don.push(() => khoaMan && khoaMan.release().catch(() => { })); } catch (e) { } }

// ----- Vẽ một phần câu hỏi. cham = true: khoá ô, hiện đúng sai và giải thích -----
function veCau(p, A, doi, cham) {
  const o = (n) => ({ 'data-n': n, disabled: cham || null, 'aria-label': 'Câu ' + n });
  const dau = (g, n) => cham ? (dung(g, n, A) ? ' d' : ' s') : '';
  const sua = (n, v) => { A[n] = v; doi && doi(n); };
  const chonO = (g, n, gia) => h('select', { ...o(n), class: 'chon' + dau(g, n), onchange: (e) => sua(n, e.target.value) }, h('option', { value: '' }, String(n)), gia.map((v) => h('option', { value: v, selected: A[n] === v || null }, v)));
  return p.q.map((g) => {
    const khoa = Array.isArray(g.o) && g.t === 'match' ? g.o : g.t === 'match' ? Object.keys(g.o) : null, ds = soCau(g);
    const nhom = h('section', { class: 'nhom' }, h('p', { class: 'lenh' }, h('b', {}, ds.length > 1 ? `Questions ${ds[0]}–${ds.at(-1)}` : `Question ${ds[0]}`), h('br'), g.r));
    if (g.hinh) nhom.append(h('div', { class: 'hinh', html: Hinh(g.hinh) }));
    if (khoa && !Array.isArray(g.o)) nhom.append(h('ul', { class: 'hop-chu' }, khoa.map((k) => h('li', {}, h('b', {}, k), ' ', g.o[k]))));
    if (g.h) nhom.append(h('h4', {}, g.h));
    if (g.b) nhom.append(h('div', { class: 'ghi' + (g.luong ? ' luong' : '') }, g.b.split('\n').map((l) => l.startsWith('# ') ? h('h5', {}, l.slice(2)) : h('p', {}, l.split(/(\{\d+\})/).map((x) => {
      const m = /^\{(\d+)\}$/.exec(x); if (!m) return x; const n = +m[1];
      if (g.t === 'match') return chonO(g, n, khoa);
      return h('input', { ...o(n), class: 'dien' + dau(g, n), type: 'text', value: A[n] || '', placeholder: String(n), autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', oninput: (e) => sua(n, e.target.value) });
    })))));
    if (g.t === 'multi') {
      nhom.append(h('p', { class: 'goc', 'data-n': g.n[0] }, h('b', {}, g.n.join(', ') + '  '), g.s), h('div', { class: 'lc' }, g.o.map((t, i) => { const k = 'ABCDE'[i], co = g.n.some((n) => A[n] === k);
        return h('label', { class: cham ? (g.a.includes(k) ? 'd' : co ? 's' : '') : '' }, h('input', { type: 'checkbox', checked: co || null, disabled: cham || null, onchange: (e) => {
          let c = g.n.map((n) => A[n]).filter(Boolean); if (e.target.checked) { if (c.length >= g.n.length) { e.target.checked = false; return bao('Chỉ chọn ' + g.n.length + ' đáp án. Bỏ một ô trước đã.'); } c.push(k); } else c = c.filter((x) => x !== k);
          c.sort(); g.n.forEach((n, j) => { A[n] = c[j] || ''; }); doi && g.n.forEach((n) => doi(n)); } }), h('b', {}, k), h('span', {}, t)); })));
    } else if (g.t === 'mc') for (const n of ds) {
      const [cau, lc, da] = g.i[n];
      nhom.append(h('div', { class: 'cau', 'data-n': n }, h('p', { class: 'goc' }, h('b', {}, n + '  '), cau), h('div', { class: 'lc' }, lc.map((t, i) => { const k = 'ABCD'[i];
        return h('label', { class: cham ? (k === da ? 'd' : A[n] === k ? 's' : '') : '' }, h('input', { type: 'radio', name: p.id + n, checked: A[n] === k || null, disabled: cham || null, onchange: () => sua(n, k) }), h('b', {}, k), h('span', {}, t)); }))));
    } else if (g.t === 'tf') for (const n of ds) {
      const nut = g.k === 'TF' ? [['T', 'TRUE'], ['F', 'FALSE'], ['NG', 'NOT GIVEN']] : [['Y', 'YES'], ['N', 'NO'], ['NG', 'NOT GIVEN']];
      nhom.append(h('div', { class: 'cau', 'data-n': n }, h('p', { class: 'goc' }, h('b', {}, n + '  '), g.i[n][0]), h('div', { class: 'ba' }, nut.map(([k, t]) => h('label', { class: cham ? (k === g.i[n][1] ? 'd' : A[n] === k ? 's' : '') : '' }, h('input', { type: 'radio', name: p.id + n, checked: A[n] === k || null, disabled: cham || null, onchange: () => sua(n, k) }), t)))));
    } else if (g.t === 'match' && !g.b) for (const n of ds) nhom.append(h('div', { class: 'cau noi' }, h('b', {}, String(n)), h('span', {}, g.i[n][0]), chonO(g, n, khoa)));
    if (cham) nhom.append(h('details', { class: 'giai', open: ds.some((n) => !dung(g, n, A)) || null }, h('summary', {}, `Đáp án và giải thích (đúng ${ds.filter((n) => dung(g, n, A)).length}/${ds.length})`),
      ds.map((n) => { const ok = dung(g, n, A), ten = (v) => ({ T: 'TRUE', F: 'FALSE', NG: 'NOT GIVEN', Y: 'YES', N: 'NO' }[g.t === 'tf' ? v : '']) || v; return h('p', { class: ok ? 'd' : 's' }, h('b', {}, `${n}. ${g.t === 'gap' ? g.a[n].split('|').join(' / ') : ten(dapAn(g, n))} `), ok ? '✓ ' : h('span', { class: 'cua' }, A[n] ? `✗ bạn: ${ten(A[n])} ` : '✗ bỏ trống '), h('span', { class: 'mo' }, g.x[n])); })));
    return nhom;
  });
}

// ----- Bài đọc: tô vàng, lưu từ -----
function veVan(p) {
  const v = h('article', { class: 'van', style: `font-size:${D.co}px` }, h('h2', {}, p.ten), p.van.trim().split('\n').map((d) => { const m = p.chu && /^([A-G])\|/.exec(d); return h('p', {}, m && h('b', { class: 'chu' }, m[1]), m ? d.slice(2) : d); }));
  const nut = h('div', { class: 'noi-nut', hidden: true }); let vung = null;
  const an = () => { nut.hidden = true; vung = null; };
  const xem = () => setTimeout(() => { const s = getSelection(); if (!s.rangeCount || s.isCollapsed || !v.contains(s.anchorNode) || !v.contains(s.focusNode)) return an(); vung = s.getRangeAt(0).cloneRange(); const r = vung.getBoundingClientRect(); nut.hidden = false; nut.style.left = Math.min(innerWidth - nut.offsetWidth - 8, Math.max(8, r.left)) + 'px'; nut.style.top = Math.min(innerHeight - 110, r.bottom + 8) + 'px'; }, 10);
  function to() {
    if (!vung) return; const w = document.createTreeWalker(v, NodeFilter.SHOW_TEXT), ds = []; let t; while ((t = w.nextNode())) if (vung.intersectsNode(t)) ds.push(t);
    for (const t of ds) { const a = t === vung.startContainer ? vung.startOffset : 0, b = t === vung.endContainer ? vung.endOffset : t.length; if (b <= a) continue; const r = document.createRange(); r.setStart(t, a); r.setEnd(t, b); const m = h('mark', { title: 'Bấm để bỏ tô', onclick: () => { m.replaceWith(...m.childNodes); v.normalize(); } }); r.surroundContents(m); }
    getSelection().removeAllRanges(); an();
  }
  function luuTu() { if (!vung) return; const t = vung.toString().trim().replace(/\s+/g, ' '); if (!t || t.length > 60) return bao('Chọn một từ hoặc cụm ngắn thôi nhé.'); const c = (vung.startContainer.parentElement.closest('p')?.textContent || '').match(/[^.?!]+[.?!]?/g) || [], ex = (c.find((x) => x.includes(t)) || '').trim(); an(); getSelection().removeAllRanges(); themTu(t, '', ex); }
  nut.append(h('button', { onpointerdown: (e) => e.preventDefault(), onclick: to }, 'Tô vàng'), h('button', { onpointerdown: (e) => e.preventDefault(), onclick: luuTu }, 'Lưu từ'));
  document.addEventListener('selectionchange', xem); S.don.push(() => document.removeEventListener('selectionchange', xem));
  return [v, nut];
}
function themTu(t, m = '', ex = '') {
  const a = h('input', { type: 'text', value: t, maxlength: 80 }), b = h('input', { type: 'text', value: m, maxlength: 120, placeholder: 'nghĩa tiếng Việt' }), c = h('textarea', { rows: 3, maxlength: 300 }, ex);
  hopMo(h('h3', {}, 'Lưu vào “Từ của tôi”'), h('label', {}, 'Từ hoặc cụm từ', a), h('label', {}, 'Nghĩa', b), h('label', {}, 'Câu ví dụ', c),
    h('div', { class: 'hang cuoi' }, h('button', { onclick: hopDong }, 'Thôi'), h('button', { class: 'chinh', onclick: () => { const x = a.value.trim(); if (!x || !b.value.trim()) return bao('Ghi từ và nghĩa đã nhé.'); D.tuToi = D.tuToi.filter((y) => y.t.toLowerCase() !== x.toLowerCase()); D.tuToi.push({ t: x, m: b.value.trim(), ex: c.value.trim() }); luu(); hopDong(); bao('Đã lưu “' + x + '”.'); } }, 'Lưu')));
  (t ? b : a).focus();
}

// ----- Phiên làm bài Nghe hoặc Đọc -----
// ph: { key, ten, loai, ids, thi, con, A:{id:{n:v}}, i, tiep:[…] }
const timPhan = (id) => NGHE.find((x) => x.id === id) || DOC.find((x) => x.id === id);
function moNgheDoc(ph) {
  roi(); S.giu = true; document.body.classList.add('lam'); giuSang();
  ph.A = ph.A || {}; ph.i = ph.i || 0; const ps = ph.ids.map(timPhan), nghe = ph.loai === 'nghe'; for (const p of ps) ph.A[p.id] = ph.A[p.id] || {};
  if (ph.con == null) ph.con = (nghe ? 0 : ps.length === 3 ? 60 : 20 * ps.length) * 60;
  const ghi = () => { if (ph.thi) { D.dang[ph.key] = ph; luu(); } };
  const than = h('div', { class: 'than' }), dongHo = h('output', { class: 'dong-ho' }), trangThai = h('span', { class: 'tt' }), nav = h('nav', { class: 'so-cau', 'aria-label': 'Các câu hỏi' });
  const daLam = (p, n) => !!ph.A[p.id][n];
  const veNav = () => nav.replaceChildren(...ps.map((p, i) => h('div', { class: 'cum' + (i === ph.i ? ' dang' : '') }, h('button', { class: 'phan', onclick: () => den(i) }, (nghe ? 'Part ' : 'Passage ') + p.part), i === ph.i && cauCuaPhan(p).map((n) => h('button', { class: daLam(p, n) ? 'co' : '', 'data-c': n, onclick: () => { than.dataset.xem = 'cau'; const e = $(`[data-n="${n}"]`, than); if (e) { e.scrollIntoView({ block: 'center' }); (e.matches('input,select') ? e : $('input', e))?.focus({ preventScroll: true }); } } }, String(n))))));
  function den(i) { ph.i = i; ve(); ghi(); }
  function ve() {
    const p = ps[ph.i], cau = h('div', { class: 'ben-cau' }, h('h2', { class: 'an-doc' }, `${nghe ? 'Part ' + p.part + ': ' : ''}${p.ten}`), veCau(p, ph.A[p.id], (n) => { const b = $(`[data-c="${n}"]`, nav); b && b.classList.toggle('co', daLam(p, n)); ghi(); }));
    for (const f of S.vanDon || []) f(); const n0 = S.don.length;
    than.className = 'than ' + ph.loai; than.dataset.xem = than.dataset.xem || 'van';
    if (nghe) than.replaceChildren(cau); else than.replaceChildren(h('div', { class: 'doi-ben' }, h('button', { onclick: () => { than.dataset.xem = 'van'; } }, 'Bài đọc'), h('button', { onclick: () => { than.dataset.xem = 'cau'; } }, 'Câu hỏi')), h('div', { class: 'ben-van' }, veVan(p)), cau);
    S.vanDon = S.don.slice(n0); veNav();
  }
  let bd = Date.now(); const dung0 = ph.da || 0;
  const daLau = () => dung0 + Math.round((Date.now() - bd) / 1000);
  let daNop = false;
  async function nop(tuDong) {
    if (!tuDong) { const thieu = ps.reduce((t, p) => t + cauCuaPhan(p).filter((n) => !daLam(p, n)).length, 0); if (!await hoi(thieu ? `Còn ${thieu} câu chưa trả lời. Vẫn nộp bài?` : 'Nộp bài và xem kết quả?', 'Nộp bài')) return; }
    if (daNop) return; daNop = true; if (tuDong) hopDong();
    roi(); delete D.dang[ph.key]; const kq = chamNgheDoc(ph, daLau()); xongPhan(ph, kq);
  }
  const thoat = async () => { if (await hoi(ph.thi ? 'Tạm dừng? Bài đang làm được giữ lại, lần sau mở ra làm tiếp.' : 'Thoát bài này? Câu trả lời sẽ không được lưu.', ph.thi ? 'Tạm dừng' : 'Thoát')) { ph.da = daLau(); ghi(); roi(); veTrang(ph.thi ? 'thi' : 'luyen'); } };
  const dau = h('header', { class: 'dau-thi' }, h('button', { onclick: thoat }, ph.thi ? 'Tạm dừng' : 'Thoát'), h('b', { class: 'ten' }, ph.ten), trangThai, dongHo, !nghe && h('button', { class: 'co-chu', title: 'Đổi cỡ chữ', onclick: () => { D.co = D.co >= 21 ? 15 : D.co + 2; luu(); $('.van', than).style.fontSize = D.co + 'px'; } }, 'Aa'), h('button', { class: 'chinh', onclick: () => nop(false) }, 'Nộp bài'));
  dat(h('div', { class: 'man-thi' }, dau, nghe && !ph.thi && h('div', { id: 'dieu-khien', class: 'dieu-khien' }), than, nav)); ve();
  const canhGio = () => { dongHo.textContent = giayPhut(ph.con); dongHo.classList.toggle('gap', ph.con <= 300); };
  if (!nghe) { let truoc = Date.now(); canhGio(); let k = 0; nhip(() => { const gio = Date.now(), nhay = gio - truoc; truoc = gio; if (nhay > 90000) bd += nhay; else ph.con -= nhay / 1000; canhGio(); if (++k % 10 === 0) { ph.da = daLau(); ghi(); } if (ph.con <= 0) { if (ph.thi) { bao('Hết giờ.'); nop(true); } else dongHo.textContent = 'Quá giờ'; } }, 500); return; }

  // Nghe
  let chay = 0, tam = false;
  const nghi = async (s, t) => { const het = Date.now() + s * 1000 * (window.__nhanh || 1); while (Date.now() < het) { if (t !== chay) return false; dongHo.textContent = giayPhut((het - Date.now()) / 1000); await ngu(200); } dongHo.textContent = ''; return t === chay; };
  async function phat(p, tu, t, moc) {
    const ds = kichBan(p);
    for (let i = tu; i < ds.length; i++) { if (t !== chay) return false; moc && moc(i); if (ds[i].n) { trangThai.textContent = 'Đọc câu hỏi'; if (!await nghi(ds[i].n, t)) return false; } else { trangThai.textContent = 'Đang phát'; const ok = await Giong.doc(ds[i].t, p.vai[ds[i].v], ph.thi ? 1 : D.tocDo); if (t !== chay) return false; if (!ok && !Giong.chon('nu1')) { trangThai.textContent = ''; bao('Máy này chưa có giọng đọc tiếng Anh nên chưa phát được. Xem mục Cài đặt, phần Giọng đọc.'); return false; } await ngu(260); } }
    return true;
  }
  S.don.push(() => { chay++; });
  if (ph.thi) {
    than.hidden = true; const mo = h('div', { class: 'cho' }, h('h2', {}, 'Phần Nghe: 4 phần, 40 câu'), h('p', {}, 'Mỗi phần chỉ phát một lần, không dừng được. Cuối bài có 2 phút để soát lại. Đeo tai nghe và thử âm lượng trước.'), ph.i > 0 && h('p', {}, `Bạn đang dở ở Part ${ps[ph.i].part}. Phần này sẽ phát lại từ đầu.`),
      h('div', { class: 'hang' }, h('button', { onclick: () => Giong.doc('This is a sound check. You should be able to hear this voice clearly.', 'nu1') }, 'Thử âm thanh'), h('button', { class: 'chinh', onclick: batDau }, 'Bắt đầu nghe')));
    than.before(mo); nav.hidden = true;
    async function batDau() {
      mo.remove(); than.hidden = nav.hidden = false; const t = ++chay; bd = Date.now();
      for (let i = ph.i; i < ps.length; i++) { den(i); if (!await phat(ps[i], 0, t)) return; }
      trangThai.textContent = 'Soát lại bài'; if (await nghi(120, t)) { bao('Hết giờ.'); nop(true); }
    }
  } else {
    const dk = $('#dieu-khien'); let i = 0; const p = ps[0], ds = kichBan(p), thanh = h('input', { type: 'range', min: 0, max: ds.length - 1, value: 0, 'aria-label': 'Vị trí trong bài nghe', onchange: (e) => { i = +e.target.value; if (dang()) play(); } });
    const dang = () => nut.textContent === 'Dừng'; const nut = h('button', { class: 'chinh', onclick: () => dang() ? dungLai() : play() }, 'Phát');
    function dungLai() { chay++; Giong.dung(); nut.textContent = 'Phát'; trangThai.textContent = ''; dongHo.textContent = ''; }
    async function play() { const t = ++chay; Giong.dung(); nut.textContent = 'Dừng'; if (await phat(p, i, t, (k) => { i = k; thanh.value = k; })) { i = 0; thanh.value = 0; nut.textContent = 'Phát'; trangThai.textContent = ''; } else if (t === chay) dungLai(); }
    dk.append(nut, h('button', { onclick: () => { i = Math.max(0, i - 1); while (i > 0 && ds[i].n) i--; thanh.value = i; play(); } }, 'Lùi một câu'), h('button', { onclick: () => { i = Math.min(ds.length - 1, i + 1); thanh.value = i; play(); } }, 'Bỏ qua'), thanh, chonTocDo());
  }
}
const chonTocDo = () => h('label', { class: 'toc' }, 'Tốc độ ', h('select', { onchange: (e) => { D.tocDo = +e.target.value; luu(); } }, [.8, .9, 1, 1.1, 1.2].map((v) => h('option', { value: v, selected: D.tocDo === v || null }, v + '×'))));

function chamNgheDoc(ph, giay) {
  const loaiCau = {}; let d = 0, tong = 0;
  for (const id of ph.ids) { const p = timPhan(id); for (const g of p.q) for (const n of soCau(g)) { const k = loaiCua(g), ok = dung(g, n, ph.A[id]); loaiCau[k] = loaiCau[k] || [0, 0]; loaiCau[k][1]++; tong++; if (ok) { d++; loaiCau[k][0]++; } } }
  const kq = { key: ph.key, ten: ph.ten, loai: ph.loai, ids: ph.ids, dung: d, tong, band: tong === 40 ? bandCua(ph.loai, d) : null, giay, luc: new Date().toISOString(), loaiCau, A: ph.A };
  D.kq.push(kq); D.xong[ph.key] = ngay(); luu(); return kq;
}
function xongPhan(ph, kq) {
  const t = ph.tiep && ph.tiep[0];
  if (!t) return veKetQua(kq);
  const ten = { doc: 'Đọc', viet: 'Viết' }[t], de = ph.key[2];
  dat(h('div', { class: 'cho' }, h('h2', {}, 'Đã nộp phần ' + { nghe: 'Nghe', doc: 'Đọc' }[ph.loai]), h('p', {}, 'Kết quả để cuối buổi mới xem, giống thi thật.'), h('div', { class: 'hang' }, h('button', { onclick: () => veTrang('thi') }, 'Nghỉ, làm tiếp sau'), h('button', { class: 'chinh', onclick: () => moThi(de, t, ph.tiep.slice(1)) }, 'Làm tiếp phần ' + ten))));
}
function veKetQua(kq) {
  roi(); const nghe = kq.loai === 'nghe', rong = kq.ids.length > 1; let i = 0; const cho = h('div');
  const ve = () => { roi(); const p = timPhan(kq.ids[i]), cau = h('div', { class: 'ben-cau' }, veCau(p, kq.A[p.id], null, true)); let ben;
    if (nghe) { ben = h('article', { class: 'van loi' }, h('h2', {}, p.ten), h('p', { class: 'mo' }, 'Bấm vào một câu để nghe lại.'), kichBan(p).filter((x) => x.t && x.v !== 'N').map((x) => h('button', { class: 'dong', onclick: (e) => { $$('.dong.dang').forEach((b) => b.classList.remove('dang')); const b = e.currentTarget; b.classList.add('dang'); Giong.doc(x.t, p.vai[x.v]).then(() => b.classList.remove('dang')); } }, h('b', {}, x.v), x.t))); } else ben = veVan(p);
    cho.replaceChildren(rong ? h('div', { class: 'tab' }, kq.ids.map((id, j) => h('button', { 'aria-pressed': String(j === i), onclick: () => { i = j; ve(); } }, (nghe ? 'Part ' : 'Passage ') + timPhan(id).part))) : '', h('div', { class: 'than xem ' + kq.loai, 'data-xem': 'cau' }, h('div', { class: 'doi-ben' }, h('button', { onclick: (e) => { e.target.closest('.than').dataset.xem = 'van'; } }, nghe ? 'Lời bài nghe' : 'Bài đọc'), h('button', { onclick: (e) => { e.target.closest('.than').dataset.xem = 'cau'; } }, 'Câu hỏi')), h('div', { class: 'ben-van' }, ben), cau)); };
  dat(dauTrang(), h('main', { class: 'trang rong' }, h('div', { class: 'diem' }, h('div', { class: 'so' }, h('b', {}, `${kq.dung}/${kq.tong}`), h('span', {}, 'câu đúng')), h('div', { class: 'so' }, h('b', {}, kq.band ? bandChu(kq.band) : '≈ ' + bandChu(bandCua(kq.loai, Math.round(kq.dung / kq.tong * 40)))), h('span', {}, kq.band ? 'band ước lượng' : 'nếu cả bài 40 câu cũng giữ tỉ lệ này')), h('div', { class: 'so' }, h('b', {}, giayPhut(kq.giay)), h('span', {}, 'thời gian làm')),
    h('div', { class: 'theo-loai' }, thanhLoai(kq.loaiCau))), h('p', { class: 'mo' }, 'Band chỉ là ước lượng theo bảng quy đổi công khai. Mỗi đề thật có mức quy đổi hơi khác.'), h('div', { class: 'hang' }, h('button', { onclick: () => veTrang('hom') }, 'Về Hôm nay'), !rong && h('button', { onclick: () => moPhan(kq.ids[0]) }, 'Làm lại'), nghe && h('button', { onclick: () => moChep(kq.ids[0]) }, 'Chép chính tả bài này')), cho)); ve();
}
const thanhLoai = (lc) => Object.entries(lc).map(([k, [d, t]]) => h('div', { class: 'tl' }, h('span', {}, LOAI[k]), h('span', { class: 'ray' }, h('i', { style: `width:${d / t * 100}%` })), h('b', {}, `${d}/${t}`)));

// ----- Chép chính tả -----
function moChep(id) {
  roi(); document.body.classList.add('lam'); const p = timPhan(id); let ds = kichBan(p).filter((x) => x.t && x.v !== 'N').flatMap((x) => (x.t.match(/[^.?!]+[.?!]+/g) || []).map((t) => ({ v: x.v, t: t.trim() }))).filter((x) => { const n = x.t.split(/\s+/).length; return n >= 8 && n <= 20 && !/[A-Z], [A-Z],/.test(x.t); });
  ds = tronMang(ds).slice(0, 12).sort((a, b) => p.loi.indexOf(a.t) - p.loi.indexOf(b.t)); let i = 0, d = 0, tong = 0; const cho = h('div', { class: 'the' });
  const mot = () => { const c = ds[i], o = h('textarea', { rows: 3, spellcheck: 'false', autocapitalize: 'off', placeholder: 'Nghe rồi gõ lại cả câu' }), ra = h('div'), nghe = () => Giong.doc(c.t, p.vai[c.v]); let da = false;
    const nut = h('button', { class: 'chinh', onclick: () => { if (da) { if (++i < ds.length) return mot(); return het(); } da = true; const k = soSanh(c.t, o.value); d += k.filter((x) => x.ok).length; tong += k.length; o.readOnly = true; ra.replaceChildren(h('p', { class: 'chep' }, k.map((x) => [h('span', { class: x.ok ? 'd' : 's', title: x.go ? 'bạn gõ: ' + x.go : '' }, x.w), ' '])), h('p', { class: 'mo' }, k.every((x) => x.ok) ? 'Đúng cả câu.' : 'Từ gạch chân là từ bạn nghe sót hoặc gõ sai. Nghe lại và để ý chỗ đó.')); nut.textContent = i < ds.length - 1 ? 'Câu tiếp' : 'Xem kết quả'; nghe(); } }, 'So với câu gốc');
    cho.replaceChildren(h('p', { class: 'mo' }, `Câu ${i + 1}/${ds.length}`), h('div', { class: 'hang' }, h('button', { onclick: nghe }, 'Nghe'), h('button', { onclick: () => Giong.doc(c.t, p.vai[c.v], .75) }, 'Nghe chậm'), chonTocDo()), o, ra, h('div', { class: 'hang cuoi' }, nut)); o.focus(); nghe(); };
  const het = () => { D.xong['chep:' + id] = ngay(); luu(); cho.replaceChildren(h('h2', {}, `Nghe đúng ${Math.round(d / tong * 100)}% số từ`), h('p', {}, 'Từ hay sót thường là từ nối và đuôi -s, -ed. Mai chép lại bài này để xem có khá hơn không.'), h('div', { class: 'hang' }, h('button', { onclick: () => moChep(id) }, 'Làm lại với câu khác'), h('button', { class: 'chinh', onclick: () => veTrang('hom') }, 'Xong'))); };
  dat(h('header', { class: 'dau-thi' }, h('button', { onclick: () => { roi(); veTrang('luyen', 'nghe'); } }, 'Thoát'), h('b', { class: 'ten' }, 'Chép chính tả: ' + p.ten)), h('main', { class: 'trang' }, cho)); mot();
}

// ----- Viết -----
function bangCham(tieuChi, luuLai, cu) {
  const c = cu ? [...cu] : [], ra = h('output', { class: 'tu-cham' });
  const tinh = () => { ra.textContent = c.filter(Boolean).length === 4 ? 'Bạn tự chấm: ' + bandChu(Math.floor((c.reduce((a, b) => a + b) / 4) * 2) / 2) : 'Chọn đủ 4 tiêu chí'; if (c.filter(Boolean).length === 4) luuLai([...c]); };
  const t = h('div', { class: 'cham' }, tieuChi.map(([ten, mo], i) => h('fieldset', {}, h('legend', {}, ten), h('div', { class: 'muc' }, [5, 6, 7, 8, 9].map((b) => h('label', {}, h('input', { type: 'radio', name: 'tc' + Math.random().toString(36).slice(2, 4) + ten + i, checked: c[i] === b || null, onchange: (e) => { $$('input', e.target.closest('fieldset')).forEach((x) => { x.checked = x === e.target; }); c[i] = b; tinh(); } }), String(b)))), h('dl', {}, [6, 7, 8].map((b) => [h('dt', {}, String(b)), h('dd', {}, mo[b])])))), ra); tinh(); return t;
}
function soLieu(t) {
  const tu = (t.toLowerCase().match(/[a-z]+(?:['’][a-z]+)?/g) || []), cau = (t.match(/[^.?!]+[.?!]+/g) || []).length || 1, doan = t.split(/\n\s*\n|\n/).filter((x) => x.trim()).length, dem = {};
  const BO = new Set('the a an of to in and is are was were be been for on that it as with by at from this these those they their them we our i my he she his her its or but not have has had do does can could will would should may might more most than who which when while what there also such if so all some other into about between each no one'.split(' '));
  for (const w of tu) if (!BO.has(w) && w.length > 3) dem[w] = (dem[w] || 0) + 1;
  return { so: demTu(t), cau, tb: Math.round(tu.length / cau), doan, lap: Object.entries(dem).filter((x) => x[1] >= 4).sort((a, b) => b[1] - a[1]).slice(0, 6), rut: [...new Set(t.match(/\b\w+['’](?:t|re|ll|ve|m|d)\b/gi) || [])], noi: (t.match(/(^|[.\n]\s*)(Firstly|Secondly|Thirdly|Moreover|Furthermore|In addition|Besides|However|Therefore|Nowadays)\b/g) || []).length };
}
function moViet(ph) {   // ph: { key, ten, ids, thi, con, nhap }
  roi(); S.giu = true; document.body.classList.add('lam'); giuSang();
  const bs = ph.ids.map((id) => VIET.find((x) => x.id === id)); ph.i = ph.i || 0; if (ph.con == null) ph.con = ph.thi ? 3600 : bs[0].task === 1 ? 1200 : 2400; ph.nhap = ph.nhap || Object.fromEntries(ph.ids.map((id) => [id, ph.thi ? '' : D.nhap[id] || '']));
  const dh = h('output', { class: 'dong-ho' }), than = h('div', { class: 'than viet' }); let chay = ph.thi;
  const ghi = () => { if (ph.thi) D.dang[ph.key] = ph; else Object.assign(D.nhap, ph.nhap); luu(); };
  const ve = () => { const b = bs[ph.i], dem = h('b'), toi = b.task === 1 ? 150 : 250, o = h('textarea', { class: 'bai', spellcheck: 'false', placeholder: 'Viết bài ở đây', value: ph.nhap[b.id], oninput: () => { ph.nhap[b.id] = o.value; tinh(); } });
    const tinh = () => { const n = demTu(o.value); dem.textContent = `${n} từ`; dem.className = n < toi ? 'it' : ''; };
    than.replaceChildren(h('div', { class: 'ben-van' }, h('article', { class: 'van de' }, h('h2', {}, `Writing Task ${b.task}`), h('p', { class: 'mo' }, `Nên dành khoảng ${b.task === 1 ? 20 : 40} phút, viết ít nhất ${toi} từ.`), b.p.split('\n').filter(Boolean).map((x) => h('p', { class: 'dam' }, x)), b.task === 1 && h('p', {}, 'Summarise the information by selecting and reporting the main features, and make comparisons where relevant.'), b.hinh && h('div', { class: 'hinh', html: Hinh(b.hinh) }))), h('div', { class: 'ben-cau' }, bs.length > 1 && h('div', { class: 'tab' }, bs.map((x, j) => h('button', { 'aria-pressed': String(j === ph.i), onclick: () => { ph.i = j; ghi(); ve(); } }, 'Task ' + x.task))), o, h('p', { class: 'dem' }, dem))); tinh(); };
  let daNop = false; const nop = async (td) => { if (!td && !await hoi(bs.some((b) => demTu(ph.nhap[b.id]) < (b.task === 1 ? 150 : 250)) ? 'Bài còn thiếu từ tối thiểu. Vẫn nộp và xem bài mẫu?' : 'Nộp bài, xem bài mẫu rồi tự chấm?', 'Nộp bài')) return; if (daNop) return; daNop = true; if (td) hopDong(); roi(); delete D.dang[ph.key]; const kq = { key: ph.key, ten: ph.ten, loai: 'viet', ids: ph.ids, bai: ph.nhap, cham: {}, luc: new Date().toISOString() }; D.kq.push(kq); D.xong[ph.key] = ngay(); if (!ph.thi) for (const id of ph.ids) delete D.nhap[id]; luu(); veKqViet(kq); };
  const nutGio = !ph.thi && h('button', { onclick: () => { chay = !chay; nutGio.textContent = chay ? 'Dừng giờ' : 'Bấm giờ'; } }, 'Bấm giờ');
  dat(h('div', { class: 'man-thi' }, h('header', { class: 'dau-thi' }, h('button', { onclick: async () => { if (!ph.thi || await hoi('Tạm dừng? Bài đang viết được giữ lại.', 'Tạm dừng')) { ghi(); roi(); veTrang(ph.thi ? 'thi' : 'luyen', 'viet'); } } }, ph.thi ? 'Tạm dừng' : 'Thoát'), h('b', { class: 'ten' }, ph.ten), dh, nutGio, h('button', { class: 'chinh', onclick: () => nop(false) }, 'Nộp bài')), than)); ve();
  let cuoi = Date.now(), k = 0; const g = () => { const n = Date.now(); if (chay && n - cuoi < 90000) ph.con -= (n - cuoi) / 1000; cuoi = n; dh.textContent = ph.con > 0 ? giayPhut(ph.con) : 'Quá giờ'; dh.classList.toggle('gap', ph.con <= 300); if (++k % 6 === 0) ghi(); if (ph.con <= 0 && ph.thi) { bao('Hết giờ.'); nop(true); } }; g(); nhip(g, 500); S.don.push(ghi);
}
const bandViet = (kq) => { const b = (id) => { const c = kq.cham[id]; return c ? c.reduce((x, y) => x + y) / 4 : null; }, ds = kq.ids.map(b); if (ds.some((x) => x == null)) return null; return Math.floor((ds.length === 2 ? (ds[0] + 2 * ds[1]) / 3 : ds[0]) * 2 + 1e-9) / 2; };
function veKqViet(kq) {
  roi(); let i = 0; const cho = h('div'); const ve = () => { const id = kq.ids[i], b = VIET.find((x) => x.id === id), t = kq.bai[id] || '', s = soLieu(t), toi = b.task === 1 ? 150 : 250;
    cho.replaceChildren(kq.ids.length > 1 ? h('div', { class: 'tab' }, kq.ids.map((x, j) => h('button', { 'aria-pressed': String(j === i), onclick: () => { i = j; ve(); } }, 'Task ' + VIET.find((y) => y.id === x).task))) : '',
      h('details', { class: 'the' }, h('summary', {}, 'Xem lại đề'), h('p', { class: 'xuong' }, b.p), b.hinh && h('div', { class: 'hinh', html: Hinh(b.hinh) })),
      h('div', { class: 'hai' }, h('section', { class: 'the' }, h('h3', {}, 'Bài của bạn'), h('p', { class: 'xuong bai-doc' }, t || '(chưa viết gì)')), h('section', { class: 'the' }, h('h3', {}, 'Bài mẫu'), h('p', { class: 'xuong bai-doc' }, b.mau), h('p', { class: 'mo' }, 'Bài tự soạn để tham khảo, nhắm khoảng band 8. Không phải bài do giám khảo chấm.'))),
      h('div', { class: 'hai' }, h('section', { class: 'the' }, h('h3', {}, 'App đếm giúp'), h('ul', {}, h('li', { class: s.so < toi ? 's' : '' }, `${s.so} từ (tối thiểu ${toi}), ${s.doan} đoạn, ${s.cau} câu, trung bình ${s.tb} từ mỗi câu`), h('li', {}, s.lap.length ? 'Từ lặp nhiều: ' + s.lap.map(([w, n]) => `${w} (${n})`).join(', ') + '. Thử thay hoặc dùng đại từ.' : 'Không có từ nào lặp quá nhiều.'), h('li', {}, s.rut.length ? 'Dạng viết tắt nên bỏ trong văn viết: ' + s.rut.join(', ') : 'Không dùng dạng viết tắt, tốt.'), s.noi > 4 && h('li', {}, `Có ${s.noi} câu mở đầu bằng từ nối kiểu Firstly, Moreover. Dùng dày quá dễ bị xem là máy móc.`)), h('p', { class: 'mo' }, 'App chỉ đếm, không chấm và không tìm lỗi ngữ pháp.')), h('section', { class: 'the' }, h('h3', {}, 'Học từ bài mẫu'), h('ul', {}, b.goi.map((x) => h('li', {}, x))))),
      h('section', { class: 'the' }, h('h3', {}, 'Tự chấm theo 4 tiêu chí'), h('p', { class: 'mo' }, 'Mô tả dưới đây diễn giải lại thang điểm công khai. Chấm nghiêm tay: chưa đạt hết ý ở mức 7 thì để 6.'), bangCham(TC_VIET(b.task), (c) => { kq.cham[id] = c; luu(); tong(); }, kq.cham[id]))); };
  const t = h('b'), tong = () => { const b = bandViet(kq); t.textContent = b == null ? '' : 'Writing, bạn tự chấm: ' + bandChu(b); };
  dat(dauTrang(), h('main', { class: 'trang rong' }, h('h1', {}, kq.ten), h('p', {}, t), cho, h('div', { class: 'hang' }, h('button', { class: 'chinh', onclick: () => veTrang('hom') }, 'Xong')))); ve(); tong();
}

// ----- Nói -----
function moNoi(ph) {   // ph: { key, ten, id, thi }
  roi(); S.giu = true; document.body.classList.add('lam'); giuSang(); const b = NOI.find((x) => x.id === ph.id);
  const buoc = [...b.p1.flatMap(([c, q], i) => q.map((t, j) => ({ p: 1, t, dau: j ? '' : (i ? 'Let’s move on to talk about ' : 'Let’s talk about ') + c.toLowerCase().replace(/\bi\b/g, 'I') + '.', s: 30 }))), { p: 2 }, ...b.p2.f.map((t) => ({ p: 2, t, s: 30, phu: 1 })), ...b.p3.map((t, j) => ({ p: 3, t, dau: j ? '' : 'Now let’s talk about some more general questions.', s: 60 }))];
  let i = -1, luong = null, may = null, khuc = []; const ghiAm = [], cho = h('main', { class: 'trang noi' }); let phien = 0;
  const thu = () => { if (!luong) return; khuc = []; may = new MediaRecorder(luong); const m = may, k = khuc; m.ondataavailable = (e) => e.data.size && k.push(e.data); m.start(); };
  const ngungThu = (ten) => new Promise((ok) => { if (!may || may.state === 'inactive') return ok(); const m = may, k = khuc; m.onstop = () => { if (k.length) { const bl = new Blob(k, { type: m.mimeType }); ghiAm.push({ ten, url: URL.createObjectURL(bl), duoi: /mp4/.test(m.mimeType) ? 'm4a' : 'webm' }); } ok(); }; m.stop(); });
  const dongMic = () => { try { may && may.state !== 'inactive' && may.stop(); } catch (e) { } luong && luong.getTracks().forEach((t) => t.stop()); }; S.don.push(dongMic, () => { phien++; });
  const dem = (o, s, t, het) => { const c = Date.now() + s * 1000 * (window.__nhanh || 1); const v = setInterval(() => { if (t !== phien) return clearInterval(v); const r = (c - Date.now()) / 1000; o.textContent = giayPhut(r); o.classList.toggle('gap', r < 6); if (r <= 0) { clearInterval(v); het(); } }, 200); };
  async function tiep() {
    const t = ++phien; if (i >= 0 && buoc[i].t) await ngungThu(buoc[i].t); i++; if (i >= buoc.length) return xong(); const x = buoc[i];
    const dau = h('p', { class: 'mo' }, `Part ${x.p} · ${i + 1}/${buoc.length}`);
    if (x.p === 2 && !x.t) return the2(t, dau);
    const o = h('output', { class: 'dong-ho to' }), nut = h('button', { class: 'chinh', disabled: true, onclick: (e) => { e.target.disabled = true; tiep(); } }, 'Trả lời xong'), tt = h('p', { class: 'mo' }, 'Giám khảo đang hỏi…');
    cho.replaceChildren(h('div', { class: 'the giua' }, dau, x.dau && h('p', { class: 'mo' }, x.dau), h('h2', {}, x.t), tt, o, h('div', { class: 'hang giua' }, h('button', { onclick: () => Giong.doc(x.t, 'nam1', 1) }, 'Nghe lại câu hỏi'), nut)));
    await Giong.doc((x.dau ? x.dau + ' ' : '') + x.t, 'nam1', 1); if (t !== phien) return; thu(); nut.disabled = false; tt.textContent = (luong ? 'Đang thu. ' : '') + `Nói khoảng ${x.s === 30 ? '20 đến 30 giây' : '40 giây đến 1 phút'}, có lí do hoặc ví dụ.`; const bd = Date.now(); const v = setInterval(() => { if (t !== phien) return clearInterval(v); o.textContent = giayPhut((Date.now() - bd) / 1000); }, 250);
  }
  const the = () => h('div', { class: 'the-goi' }, h('b', {}, b.p2.c), h('p', {}, 'You should say:'), h('ul', {}, b.p2.g.map((x) => h('li', {}, x))), h('p', {}, b.p2.e));
  async function the2(t, dau) {
    const o = h('output', { class: 'dong-ho to' }), ghi = h('textarea', { rows: 4, placeholder: 'Ghi vài từ khoá, đừng viết cả câu' }), tt = h('p', { class: 'mo' }, 'Chuẩn bị 1 phút'), nut = h('button', { class: 'chinh', onclick: () => noi() }, 'Nói luôn'); let da = false;
    cho.replaceChildren(h('div', { class: 'the giua' }, dau, the(), ghi, tt, o, h('div', { class: 'hang giua' }, nut))); Giong.doc('Now I’m going to give you a topic. You have one minute to prepare, and then you should talk for one to two minutes.', 'nam1', 1); dem(o, 60, t, () => noi());
    async function noi() { if (da) return; da = true; Giong.dung(); const t2 = ++phien; thu(); tt.textContent = (luong ? 'Đang thu. ' : '') + 'Nói từ 1 đến 2 phút'; let roiXg = false; const xg = async () => { if (t2 !== phien || roiXg) return; roiXg = true; await ngungThu('Part 2: ' + b.p2.c); tiep(); }; nut.textContent = 'Nói xong'; const n2 = nut.cloneNode(true); nut.replaceWith(n2); n2.onclick = xg; dem(o, 120, t2, xg); }
  }
  function xong() { dongMic(); luong = null; const kq = { key: ph.key, ten: ph.ten, loai: 'noi', ids: [b.id], cham: null, luc: new Date().toISOString() }; D.kq.push(kq); D.xong[ph.key] = ngay(); luu(); veKqNoi(kq, ghiAm); }
  const batDau = async (mic) => { if (mic) { try { luong = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { bao('Không mở được micro. Bạn vẫn luyện được, chỉ là không nghe lại được.'); } } Giong.dung(); tiep(); };
  cho.append(h('div', { class: 'the giua' }, h('h2', {}, b.ten), h('p', {}, 'Ba phần như thi thật, khoảng 11 đến 14 phút. Máy đọc câu hỏi, bạn trả lời thành tiếng, xong nghe lại và tự chấm.'), h('p', { class: 'mo' }, 'Bài thu chỉ nằm trong app lúc này, rời màn kết quả là mất, trừ khi bạn bấm tải về.'), h('div', { class: 'hang giua' }, h('button', { onclick: () => batDau(false) }, 'Không thu âm'), h('button', { class: 'chinh', onclick: () => batDau(true) }, 'Bắt đầu và thu âm'))));
  dat(h('header', { class: 'dau-thi' }, h('button', { onclick: async () => { if (i < 0 || await hoi('Dừng bài nói này?', 'Dừng')) { roi(); veTrang('luyen', 'noi'); } } }, 'Thoát'), h('b', { class: 'ten' }, ph.ten)), cho);
}
const mauNoi = (b) => [h('h4', {}, 'Part 1'), ...capMau(b.m1), h('h4', {}, 'Part 2: ' + b.p2.c), h('p', { class: 'xuong bai-doc' }, b.m2), h('button', { onclick: () => Giong.doc(b.m2, 'nam1', 1) }, 'Nghe mẫu Part 2'), ' ', h('button', { onclick: Giong.dung }, 'Dừng'), h('h4', {}, 'Part 3'), ...capMau(b.m3)];
const capMau = (m) => m.split('\n').flatMap((l) => { const [q, a] = l.split('|'); return [h('p', { class: 'dam' }, q), h('p', { class: 'bai-doc' }, a)]; });
const bandNoi = (kq) => kq.cham ? Math.floor(kq.cham.reduce((x, y) => x + y) / 4 * 2) / 2 : null;
function veKqNoi(kq, ghiAm = []) {
  roi(); S.don.push(() => ghiAm.forEach((x) => URL.revokeObjectURL(x.url))); const b = NOI.find((x) => x.id === kq.ids[0]);
  dat(dauTrang(), h('main', { class: 'trang rong' }, h('h1', {}, kq.ten), h('div', { class: 'hai' }, h('section', { class: 'the' }, h('h3', {}, 'Nghe lại bài của bạn'), ghiAm.length ? ghiAm.map((x, i) => h('div', { class: 'thu' }, h('p', {}, x.ten), h('audio', { controls: true, src: x.url, preload: 'metadata' }), h('a', { href: x.url, download: `noi-${b.id}-${i + 1}.${x.duoi}` }, 'Tải về'))) : h('p', { class: 'mo' }, 'Lần này không có bài thu.')), h('section', { class: 'the' }, h('h3', {}, 'Câu trả lời mẫu'), mauNoi(b))),
    h('section', { class: 'the' }, h('h3', {}, 'Tự chấm theo 4 tiêu chí'), h('p', { class: 'mo' }, 'App không chấm nói. Nghe lại bài của mình một lượt rồi hãy chọn.'), bangCham(TC_NOI, (c) => { kq.cham = c; luu(); }, kq.cham)), h('div', { class: 'hang' }, h('button', { class: 'chinh', onclick: () => veTrang('hom') }, 'Xong'))));
}
