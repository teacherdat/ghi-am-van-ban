'use strict';
// Các trang chính: Hôm nay, Luyện, Thi thử, Từ vựng, Kết quả, Cài đặt.
const TRANG = [['hom', 'Hôm nay'], ['luyen', 'Luyện'], ['thi', 'Thi thử'], ['tu', 'Từ vựng'], ['kq', 'Kết quả'], ['cai', 'Cài đặt']];
let trang = 'hom', muc = 'nghe';
const dauTrang = () => h('nav', { class: 'menu', 'aria-label': 'Các trang' }, h('b', { class: 'hieu' }, 'IELTS tự luyện'), TRANG.map(([k, t]) => h('button', { 'aria-current': k === trang ? 'page' : null, onclick: () => veTrang(k) }, t)));
function veTrang(t, m) { roi(); trang = t; if (m) muc = m; document.documentElement.dataset.nen = D.nen; dat(dauTrang(), h('main', { class: 'trang' }, { hom: trangHom, luyen: trangLuyen, thi: trangThi, tu: trangTu, kq: trangKq, cai: trangCai }[t]())); if (t === 'cai' || t === 'hom') window.PWA_O && window.PWA_O(); }

// ----- Lộ trình 14 ngày. [mã bài, tên, phút] -----
const LT = [
  ['Đo trình độ: Nghe và Đọc', [['mock:1:nghe', 'Đề 1, phần Nghe', 35], ['mock:1:doc', 'Đề 1, phần Đọc', 60]]],
  ['Đo trình độ: Viết và Nói', [['mock:1:viet', 'Đề 1, phần Viết', 60], ['mock:1:noi', 'Đề 1, phần Nói', 15], ['xem', 'Xem lại câu sai của đề 1', 20]]],
  ['Nghe chi tiết', [['phan:l1', 'Nghe Part 1: Renting a room', 10], ['phan:l2', 'Nghe Part 2: Museum', 12], ['chep:t1l1', 'Chép chính tả từ đề 1, Part 1', 15], ['viet:w3a', 'Viết Task 1: biểu đồ cột', 30], ['tu', 'Từ vựng', 15]]],
  ['Đọc lấy ý chính', [['phan:p1', 'Đọc: Forests that stand in the sea', 25], ['phan:p4', 'Đọc: Why cities are warmer', 25], ['noi:s3', 'Nói: một quyết định khó', 20], ['tu', 'Từ vựng', 15]]],
  ['Viết luận', [['viet:w3b', 'Viết Task 2: học phí đại học', 50], ['phan:l3', 'Nghe Part 3: Sleep study', 12], ['tu', 'Từ vựng', 15]]],
  ['Đọc ghép thông tin', [['phan:p2', 'Đọc: The pen and the keyboard', 25], ['viet:w5a', 'Viết Task 1: bảng số liệu', 30], ['noi:s4', 'Nói: một đồ vật quan trọng', 20], ['tu', 'Từ vựng', 15]]],
  ['Ngày nhẹ', [['xem', 'Xem lại các câu sai', 20], ['chep:t1l3', 'Chép chính tả từ đề 1, Part 3', 15], ['noi:s5', 'Nói: một lần giúp người khác', 20], ['tu', 'Từ vựng', 15]]],
  ['Nghe giảng bài, đọc lập luận', [['phan:l4', 'Nghe Part 4: Cycling and city design', 12], ['phan:p3', 'Đọc: Second-hand, first choice', 25], ['chep:l3', 'Chép chính tả: Sleep study', 15], ['tu', 'Từ vựng', 15]]],
  ['Viết trọn hai bài', [['viet:w4a', 'Viết Task 1: bản đồ', 30], ['viet:w4b', 'Viết Task 2: quảng cáo cho trẻ em', 50], ['tu', 'Từ vựng', 15]]],
  ['Nói nhiều', [['noi:s6', 'Nói: một kĩ năng muốn học', 20], ['noi:s7', 'Nói: một tin thú vị', 20], ['chep:l4', 'Chép chính tả: Cycling', 15], ['tu', 'Từ vựng', 15]]],
  ['Sửa chỗ yếu', [['viet:w6a', 'Viết Task 1: biểu đồ tròn', 30], ['viet:w5b', 'Viết Task 2: làm việc ở nhà', 50], ['phan:t1r3', 'Làm lại Passage 3 của đề 1', 20]]],
  ['Tổng duyệt: Nghe, Đọc, Viết liền mạch', [['mock:2:nghe+', 'Đề 2: Nghe, Đọc, Viết, ngồi liền như thi thật', 155]]],
  ['Tổng duyệt phần Nói, xem lại', [['mock:2:noi', 'Đề 2, phần Nói', 15], ['xem', 'Xem lại câu sai của đề 2', 30], ['viet:w6b', 'Viết Task 2: bảo tồn nhà cổ', 50]]],
  ['Trước ngày thi: nghỉ sớm', [['tu', 'Từ vựng, chỉ ôn từ cũ', 15], ['noi:s8', 'Nói cho quen miệng', 20]]]
];
// Ít ngày hơn 14 thì bỏ bớt ngày ở giữa, luôn giữ hai buổi đo đầu và buổi tổng duyệt
function loTrinh() {
  const bd = D.batDau, n = D.ngay ? cach(bd, D.ngay) : 14, bo = [10, 9, 6, 7, 5, 8, 3, 4, 2, 13, 12, 1]; let ds = LT.map((_, i) => i);
  for (const b of bo) { if (ds.length <= Math.max(n, 1)) break; ds = ds.filter((x) => x !== b); }
  return ds.map((i, j) => ({ ngay: cong(bd, j), ten: LT[i][0], viec: LT[i][1].map(([m, t, p]) => ({ m, t, p, k: /^(tu|xem)$/.test(m) ? m + '@' + i : m === 'phan:t1r3' ? 'lai:t1r3' : m })) }));
}
const KHOA_XONG = { 'mock:1:nghe': 'de1-nghe', 'mock:1:doc': 'de1-doc', 'mock:1:viet': 'de1-viet', 'mock:1:noi': 'de1-noi', 'mock:2:nghe+': 'de2-viet', 'mock:2:noi': 'de2-noi', 'lai:t1r3': 'phan:t1r3' };
const daXong = (v) => !!(D.xong[v.k] || D.xong[KHOA_XONG[v.k]]);
function moViec(v) {
  const [a, b, c] = v.m.split(':');
  if (a === 'tu') { D.viecTu = v.k; return veTrang('tu'); }
  if (a === 'xem') { D.xong[v.k] = ngay(); luu(); return veTrang('kq'); }
  if (a === 'mock') return c === 'nghe+' ? moThi(b, 'nghe', ['doc', 'viet']) : moThi(b, c);
  ({ phan: moPhan, chep: moChep, viet: moBaiViet, noi: (id) => moBaiNoi(id) })[a](b);
}
function moPhan(id) { const p = timPhan(id), nghe = NGHE.includes(p); moNgheDoc({ key: 'phan:' + id, ten: p.ten, loai: nghe ? 'nghe' : 'doc', ids: [id] }); }
function moBaiViet(id) { moViet({ key: 'viet:' + id, ten: VIET.find((x) => x.id === id).ten, ids: [id] }); }
function moBaiNoi(id) { moNoi({ key: 'noi:' + id, ten: 'Nói: ' + NOI.find((x) => x.id === id).ten, id }); }
function moThi(de, phan, tiep) {
  const key = `de${de}-${phan}`, cu = D.dang[key], n = +de, ten = `Đề ${de} · ` + { nghe: 'Nghe', doc: 'Đọc', viet: 'Viết', noi: 'Nói' }[phan];
  if (phan === 'noi') return moNoi({ key, ten, id: NOI.find((x) => x.de === n).id, thi: true });
  if (phan === 'viet') return moViet(cu || { key, ten, ids: VIET.filter((x) => x.de === n).map((x) => x.id), thi: true });
  const ph = cu || { key, ten, loai: phan, ids: (phan === 'nghe' ? NGHE : DOC).filter((x) => x.de === n).map((x) => x.id), thi: true }; if (tiep) ph.tiep = tiep; moNgheDoc(ph);
}

// ----- Hôm nay -----
function trangHom() {
  if (!D.batDau) return khoiDau();
  const lt = loTrinh(), hn = ngay(), con = D.ngay ? cach(hn, D.ngay) : null; let i = lt.findIndex((x) => x.ngay === hn); if (i < 0) i = hn > lt.at(-1).ngay ? lt.length - 1 : 0;
  const no = lt.slice(0, i).flatMap((x) => x.viec).filter((v) => !daXong(v) && !/^(tu|xem)@/.test(v.k)), x = lt[i], dong = (v) => h('li', { class: daXong(v) ? 'xong' : '' }, h('input', { type: 'checkbox', checked: daXong(v) || null, 'aria-label': 'Đánh dấu xong: ' + v.t, onchange: (e) => { if (e.target.checked) D.xong[v.k] = ngay(); else { delete D.xong[v.k]; delete D.xong[KHOA_XONG[v.k]]; } luu(); veTrang('hom'); } }), h('button', { class: 'viec', onclick: () => moViec(v) }, h('span', {}, v.t), h('small', {}, v.p + ' phút')));
  return [h('div', { class: 'tren' }, h('div', {}, h('h1', {}, `Ngày ${i + 1}: ${x.ten}`), h('p', { class: 'mo' }, `Khoảng ${x.viec.reduce((a, v) => a + v.p, 0)} phút. Bấm vào từng việc để mở bài, làm xong app tự đánh dấu.`)),
    con != null && h('div', { class: 'dem-nguoc' }, h('b', {}, String(Math.max(0, con))), h('span', {}, con > 0 ? `ngày nữa tới buổi thi thử ${dm(D.ngay)}` : con === 0 ? 'Hôm nay thi, bình tĩnh nhé' : 'Buổi thi thử đã qua'))),
  h('ul', { class: 'viec-ds' }, x.viec.map(dong)),
  no.length ? h('details', { class: 'the' }, h('summary', {}, `${no.length} bài của các ngày trước chưa làm`), h('ul', { class: 'viec-ds' }, no.map(dong))) : '',
  h('h2', {}, 'Cả lộ trình'), h('ol', { class: 'lt' }, lt.map((d, j) => { const xg = d.viec.filter(daXong).length; return h('li', { class: j === i ? 'nay' : '' }, h('details', {}, h('summary', {}, h('span', { class: 'n' }, dm(d.ngay)), h('b', {}, d.ten), h('span', { class: 'mo' }, `${xg}/${d.viec.length}`)), h('ul', { class: 'viec-ds' }, d.viec.map(dong)))); })),
  h('div', { id: 'o-cai', class: 'hang' })];
}
function khoiDau() {
  const c = window.CUA_TOI || {}, d = h('select', {}, [5.5, 6, 6.5, 7, 7.5, 8, 8.5].map((b) => h('option', { value: b, selected: b === (c.dich || 6.5) || null }, b.toFixed(1)))), n = h('input', { type: 'date', value: c.ngay || cong(ngay(), 14), min: cong(ngay(), 1) });
  return h('div', { class: 'the khoi' }, h('h1', {}, 'Lập lộ trình của bạn'), h('p', {}, 'Lộ trình 14 ngày, mỗi ngày khoảng 65 đến 95 phút, riêng ngày tổng duyệt khoảng 2 giờ 35. Hai ngày đầu làm đề 1 để biết mình đang ở đâu.'), h('label', {}, 'Band mục tiêu', d), h('label', {}, 'Ngày thi thử', n),
    h('button', { class: 'chinh', onclick: () => { if (!n.value || n.value <= ngay()) return bao('Chọn một ngày sau hôm nay.'); D.dich = +d.value; D.ngay = n.value; D.batDau = ngay(); luu(); veTrang('hom'); } }, 'Bắt đầu'));
}

// ----- Luyện -----
function trangLuyen() {
  const K = { nghe: 'Nghe', doc: 'Đọc', viet: 'Viết', noi: 'Nói' }, lan = (k) => { const r = D.kq.filter((x) => x.key === k).at(-1); return !r ? '' : r.tong ? `lần gần nhất ${r.dung}/${r.tong}` : 'đã làm'; };
  const o = (ten, phu, k, ...nut) => h('li', {}, h('div', {}, h('b', {}, ten), h('span', { class: 'mo' }, [phu, lan(k)].filter(Boolean).join(' · '))), h('div', { class: 'hang' }, nut));
  const nd = (ds, nghe) => { const nhom = (t, a) => [h('h2', {}, t), h('ul', { class: 'bai-ds' }, a.map((p) => o(p.ten, nghe ? `Part ${p.part}, ${p.tom}` : `kiểu Passage ${p.part}, ${cauCuaPhan(p).length} câu`, 'phan:' + p.id, nghe && h('button', { onclick: () => moChep(p.id) }, 'Chép chính tả'), h('button', { class: 'chinh', onclick: () => moPhan(p.id) }, 'Làm bài'))))]; return [nhom('Bài luyện riêng', ds.filter((p) => !p.de)), nhom('Từ đề 1', ds.filter((p) => p.de === 1)), h('p', { class: 'mo' }, 'Bài của đề 2 để dành cho buổi tổng duyệt, mở trong mục Thi thử.'), D.xong[nghe ? 'de2-nghe' : 'de2-doc'] && nhom('Từ đề 2', ds.filter((p) => p.de === 2))]; };
  const than = { nghe: () => [h('p', { class: 'mo' }, 'Giọng do máy đọc, nghe rõ nhất khi có mạng. Làm bài trước, xem lời sau, rồi chép chính tả chỗ nghe sót.'), nd(NGHE, true)], doc: () => [h('p', { class: 'mo' }, 'Mỗi bài 20 phút. Bôi đen chữ trong bài để tô vàng hoặc lưu từ.'), nd(DOC)],
    viet: () => [1, 2].map((t) => [h('h2', {}, t === 1 ? 'Task 1, 20 phút' : 'Task 2, 40 phút'), h('ul', { class: 'bai-ds' }, VIET.filter((x) => x.task === t && x.de !== 2).map((x) => o(x.ten, D.nhap[x.id] ? 'có bài viết dở' : '', 'viet:' + x.id, h('button', { class: 'chinh', onclick: () => moBaiViet(x.id) }, 'Viết'))))]),
    noi: () => [h('ul', { class: 'bai-ds' }, NOI.filter((x) => x.de !== 2).map((x) => o(x.ten, x.p2.c, 'noi:' + x.id, h('button', { onclick: () => { roi(); dat(dauTrang(), h('main', { class: 'trang' }, h('h1', {}, x.ten), h('div', { class: 'the' }, mauNoi(x)), h('button', { onclick: () => veTrang('luyen', 'noi') }, 'Quay lại'))); } }, 'Xem mẫu'), h('button', { class: 'chinh', onclick: () => moBaiNoi(x.id) }, 'Luyện nói'))))] }[muc]();
  return [h('h1', {}, 'Luyện từng kĩ năng'), h('div', { class: 'tab' }, Object.entries(K).map(([k, t]) => h('button', { 'aria-pressed': String(k === muc), onclick: () => veTrang('luyen', k) }, t))), than];
}

// ----- Thi thử -----
const kqCua = (k) => D.kq.filter((x) => x.key === k).at(-1);
const bandKq = (r) => !r ? null : r.loai === 'viet' ? bandViet(r) : r.loai === 'noi' ? bandNoi(r) : r.band;
function trangThi() {
  return [h('h1', {}, 'Thi thử'), h('p', { class: 'mo' }, 'Đúng thời gian thi thật: Nghe khoảng 30 phút, Đọc 60 phút, Viết 60 phút, Nói 11 đến 14 phút. Nghe và Đọc chấm tự động; Viết và Nói bạn tự chấm theo tiêu chí.'),
  [1, 2].map((d) => { const P = [['nghe', 'Nghe', '40 câu, khoảng 30 phút'], ['doc', 'Đọc', '3 bài, 40 câu, 60 phút'], ['viet', 'Viết', '2 bài, 60 phút'], ['noi', 'Nói', '3 phần, 11 đến 14 phút']], b = P.map(([k]) => bandKq(kqCua(`de${d}-${k}`))), du = b.every((x) => x != null);
    return h('section', { class: 'the' }, h('div', { class: 'tren' }, h('h2', {}, `Đề ${d}` + (d === 1 ? ': đo trình độ' : ': tổng duyệt')), du && h('b', { class: 'overall' }, 'Overall ước lượng ' + bandChu(lamTron(b.reduce((x, y) => x + y) / 4)))),
      h('ul', { class: 'bai-ds' }, P.map(([k, t, m], i) => { const key = `de${d}-${k}`, r = kqCua(key); return h('li', {}, h('div', {}, h('b', {}, t), h('span', { class: 'mo' }, r ? (r.tong ? `${r.dung}/${r.tong}, band ước lượng ${bandChu(b[i])}` : b[i] != null ? 'tự chấm ' + bandChu(b[i]) : 'đã làm, chưa tự chấm') : m)), h('div', { class: 'hang' }, r && h('button', { onclick: () => moKq(r) }, 'Xem bài'), h('button', { class: r ? '' : 'chinh', onclick: () => moThi(d, k) }, D.dang[key] ? 'Làm tiếp' : r ? 'Làm lại' : 'Bắt đầu'))); })),
      h('button', { onclick: () => moThi(d, 'nghe', ['doc', 'viet']) }, 'Thi liền Nghe, Đọc, Viết (khoảng 2 giờ 35)')); })];
}
const moKq = (r) => r.loai === 'viet' ? veKqViet(r) : r.loai === 'noi' ? veKqNoi(r) : veKetQua(r);

// ----- Kết quả -----
function trangKq() {
  const sum = {}; for (const r of D.kq) if (r.loaiCau) for (const [k, [d, t]] of Object.entries(r.loaiCau)) { const s = (sum[r.loai] = sum[r.loai] || {}); s[k] = s[k] || [0, 0]; s[k][0] += d; s[k][1] += t; }
  const yeu = Object.entries(sum).flatMap(([l, o]) => Object.entries(o).map(([k, v]) => [l, k, v[0] / v[1], v[1]])).filter((x) => x[3] >= 4 && x[2] < .9).sort((a, b) => a[2] - b[2])[0];
  const ganNhat = (l) => bandKq(D.kq.filter((r) => r.loai === l && bandKq(r) != null && (r.tong === 40 || !r.tong)).at(-1)), B = ['nghe', 'doc', 'viet', 'noi'].map(ganNhat), N = ['Nghe', 'Đọc', 'Viết', 'Nói'], can = D.dich ? (D.dich - .25) * 4 : null;
  return [h('h1', {}, 'Kết quả'), h('div', { class: 'diem' }, N.map((t, i) => h('div', { class: 'so' }, h('b', {}, bandChu(B[i])), h('span', {}, t + (i > 1 ? ' (tự chấm)' : '')))), h('div', { class: 'so to' }, h('b', {}, B.every((x) => x != null) ? bandChu(lamTron(B.reduce((a, b) => a + b) / 4)) : '–'), h('span', {}, 'Overall ước lượng'))),
  can && h('p', {}, `Muốn overall ${D.dich.toFixed(1)}, tổng điểm 4 kĩ năng cần từ ${String(can).replace('.', ',')} trở lên.` + (B.every((x) => x != null) ? ` Hiện là ${String(B.reduce((a, b) => a + b)).replace('.', ',')}.` : ' Làm đủ 4 phần của một đề thi thử để app tính.')),
  yeu && h('p', {}, h('b', {}, 'Nên luyện thêm: '), `${LOAI[yeu[1]]} (${yeu[0] === 'nghe' ? 'Nghe' : 'Đọc'}), mới đúng ${Math.round(yeu[2] * 100)}%.`),
  Object.keys(sum).length ? h('div', { class: 'hai' }, ['nghe', 'doc'].filter((l) => sum[l]).map((l) => h('section', { class: 'the theo-loai' }, h('h3', {}, (l === 'nghe' ? 'Nghe' : 'Đọc') + ' theo dạng câu'), thanhLoai(sum[l])))) : '',
  h('h2', {}, 'Các bài đã làm'), D.kq.length ? h('ul', { class: 'bai-ds' }, [...D.kq].reverse().map((r) => h('li', {}, h('div', {}, h('b', {}, r.ten), h('span', { class: 'mo' }, `${dm(ngay(new Date(r.luc)))} · ${{ nghe: 'Nghe', doc: 'Đọc', viet: 'Viết', noi: 'Nói' }[r.loai]}` + (r.tong ? ` · ${r.dung}/${r.tong}` : '') + (bandKq(r) != null ? ` · band ${bandChu(bandKq(r))}` : ''))), h('button', { onclick: () => moKq(r) }, 'Xem lại')))) : h('p', { class: 'mo' }, 'Chưa có bài nào. Mở mục Hôm nay để bắt đầu.')];
}

// ----- Từ vựng: ôn lại theo khoảng cách ngày -----
const CACH = [0, 1, 2, 4, 8, 16], NHOM = [['b', 'Band 6.0–7.0'], ['c', 'Collocation'], ['a', 'Band 5.0–6.0'], ['p', 'Phrasal verb'], ['i', 'Idiom']];
function khoTu() {
  const r = D.tuToi.map((x) => ({ t: x.t, m: x.m, ex: x.ex && x.ex.includes(x.t) ? x.ex.replace(x.t, '~') : '', g: 'toi' })), co = new Set(r.map((x) => x.t.toLowerCase())), tt = ['b', 'c', 'a', 'p', 'i'];
  const bo = [...window.TRAM_TU].filter((b) => b.g !== 'q').sort((a, b) => (tt.indexOf(a.g) + 1 || 9) - (tt.indexOf(b.g) + 1 || 9));
  for (const b of bo) for (const [t, m, ex] of b.cards) if (!co.has(t.toLowerCase())) { co.add(t.toLowerCase()); r.push({ t, m, ex: ex.replace(/\{[^}]*\}/, '~'), g: b.g || 'a' }); } return r;
}
function trangTu() {
  const kho = khoTu(), hn = ngay(), loc = D.nhomTu || ['b', 'c'], den = kho.filter((x) => D.tu[x.t] && D.tu[x.t][1] <= hn), moi = kho.filter((x) => !D.tu[x.t] && (x.g === 'toi' || loc.includes(x.g))), thuoc = Object.values(D.tu).filter((x) => x[0] >= 3).length;
  const cuoi = D.viecTu && D.viecTu.endsWith('@13');
  return [h('h1', {}, 'Từ vựng'), h('div', { class: 'diem' }, [[den.length, 'từ tới hạn ôn'], [moi.length, 'từ mới trong nhóm đã chọn'], [thuoc, 'từ đã nhớ lâu']].map(([n, t]) => h('div', { class: 'so' }, h('b', {}, String(n)), h('span', {}, t)))),
  h('div', { class: 'hang' }, h('button', { class: 'chinh', onclick: () => { const ds = [...den.slice(0, 25), ...(cuoi ? [] : tronMang(moi.filter((x) => x.g === 'toi')).concat(tronMang(moi.filter((x) => x.g !== 'toi').slice(0, 60))).slice(0, 15))]; ds.length ? hocTu(ds) : bao('Hôm nay không còn từ nào tới hạn.'); } }, 'Học hôm nay (ôn từ cũ + 15 từ mới)'), h('button', { onclick: () => themTu('') }, 'Thêm từ của tôi')),
  h('fieldset', { class: 'nhom-tu' }, h('legend', {}, 'Lấy từ mới từ nhóm'), NHOM.map(([k, t]) => h('label', {}, h('input', { type: 'checkbox', checked: loc.includes(k) || null, onchange: (e) => { D.nhomTu = e.target.checked ? [...loc, k] : loc.filter((x) => x !== k); luu(); veTrang('tu'); } }), t))),
  h('h2', {}, `Từ của tôi (${D.tuToi.length})`), D.tuToi.length ? h('ul', { class: 'bai-ds' }, [...D.tuToi].reverse().map((x) => h('li', {}, h('div', {}, h('b', {}, x.t), h('span', { class: 'mo' }, x.m + (x.ex ? ' · ' + x.ex : ''))), h('div', { class: 'hang' }, h('button', { onclick: () => Giong.doc(x.t) }, 'Nghe'), h('button', { onclick: async () => { if (await hoi(`Xoá “${x.t}”?`, 'Xoá')) { D.tuToi = D.tuToi.filter((y) => y !== x); delete D.tu[x.t]; luu(); veTrang('tu'); } } }, 'Xoá'))))) : h('p', { class: 'mo' }, 'Trong bài đọc, bôi đen một từ rồi bấm Lưu từ, từ sẽ nằm ở đây.')];
}
function hocTu(ds) {
  roi(); document.body.classList.add('lam'); ds = [...ds]; const tong = ds.length; let xong = 0, nho = 0; const cho = h('div', { class: 'the giua' }), lan = new Set();
  const mot = () => {
    if (!ds.length) { if (D.viecTu) { D.xong[D.viecTu] = ngay(); D.viecTu = null; } luu(); cho.replaceChildren(h('h2', {}, 'Xong phần từ vựng hôm nay'), h('p', {}, `Nhớ ngay lần đầu ${nho}/${tong} từ.`), h('button', { class: 'chinh', onclick: () => veTrang('hom') }, 'Về Hôm nay')); return; }
    const x = ds[0], o = h('input', { type: 'text', class: 'go-tu', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', 'aria-label': 'Gõ từ tiếng Anh', onkeydown: (e) => { if (e.key === 'Enter') { e.preventDefault(); nut.click(); } } }), ra = h('div'), goiY = x.t.split(' ').map((w) => w[0] + '·'.repeat(Math.max(0, w.length - 1))).join(' '); let da = false;
    const nut = h('button', { class: 'chinh', onclick: () => {
      if (da) return mot(); da = true; const ok = gon(o.value) === gon(x.t), c = D.tu[x.t] || [0, hn()]; if (!lan.has(x.t)) { lan.add(x.t); const b = ok ? Math.min(5, c[0] + 1) : 0; if (ok) nho++; D.tu[x.t] = [b, cong(ngay(), ok ? CACH[b] : 1)]; }
      ds.shift(); if (ok) xong++; else ds.splice(Math.min(4, ds.length), 0, x); luu(); o.readOnly = true;
      ra.replaceChildren(h('p', { class: ok ? 'kq-tu d' : 'kq-tu s' }, ok ? '✓ ' : '✗ ', h('b', {}, x.t)), x.ex ? h('p', {}, x.ex.replace('~', x.t)) : ''); nut.textContent = 'Tiếp'; Giong.doc(x.ex ? x.ex.replace('~', x.t) : x.t); } }, 'Kiểm tra');
    cho.replaceChildren(h('p', { class: 'mo' }, `Đã xong ${xong}/${tong}`), h('h2', {}, x.m), x.ex && h('p', { class: 'vd' }, x.ex.replace('~', '_____')), h('p', { class: 'mo goi' }, goiY), o, ra, h('div', { class: 'hang giua' }, nut)); o.focus();
  }; const hn = ngay;
  dat(h('header', { class: 'dau-thi' }, h('button', { onclick: () => veTrang('tu') }, 'Thoát'), h('b', { class: 'ten' }, 'Từ vựng hôm nay')), h('main', { class: 'trang' }, cho)); mot();
}

// ----- Cài đặt -----
function trangCai() {
  const d = h('select', { onchange: () => { D.dich = +d.value; luu(); } }, [5.5, 6, 6.5, 7, 7.5, 8, 8.5].map((b) => h('option', { value: b, selected: b === D.dich || null }, b.toFixed(1)))), n = h('input', { type: 'date', value: D.ngay || '', onchange: () => { if (n.value) { D.ngay = n.value; luu(); bao('Lộ trình đã tính lại theo ngày mới.'); } } });
  const tep = h('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: async () => { try { const x = JSON.parse(await tep.files[0].text()); if (!x || x.app !== 'ielts-tu-luyen' || !x.D || !Array.isArray(x.D.kq)) throw 0; if (!await hoi('Thay toàn bộ dữ liệu đang có bằng bản sao lưu này?', 'Thay')) return; D = { ...structuredClone(MAC_DINH), ...x.D }; luu(); veTrang('hom'); bao('Đã nạp bản sao lưu.'); } catch (e) { bao('File này không phải bản sao lưu của app.'); } } });
  const g = Giong.ds(), ten = (v) => v.slice(0, 3).map((x) => x.name.replace(/^Microsoft |\s*Online \(Natural\)| - English/g, '')).join(', ') || 'chưa có';
  return [h('h1', {}, 'Cài đặt'), h('section', { class: 'the' }, h('h3', {}, 'Mục tiêu'), h('label', {}, 'Band mục tiêu', d), h('label', {}, 'Ngày thi thử', n), D.batDau && h('button', { onclick: async () => { if (await hoi('Tính lại lộ trình, coi hôm nay là ngày 1? Kết quả cũ vẫn giữ.', 'Tính lại')) { D.batDau = ngay(); luu(); veTrang('hom'); } } }, 'Bắt đầu lại lộ trình từ hôm nay')),
  h('section', { class: 'the' }, h('h3', {}, 'Giao diện'), h('div', { class: 'tab' }, [['sang', 'Sáng'], ['giay', 'Giấy'], ['rung', 'Xanh rừng'], ['toi', 'Tối']].map(([k, t]) => h('button', { 'aria-pressed': String(D.nen === k), onclick: () => { D.nen = k; luu(); veTrang('cai'); } }, t)))),
  h('section', { class: 'the' }, h('h3', {}, 'Giọng đọc'), h('p', {}, `Giọng nữ: ${ten(g.nu)}. Giọng nam: ${ten(g.nam)}.`), h('p', { class: 'mo' }, 'App dùng giọng có sẵn trên máy, ưu tiên giọng Anh. Trên iPhone, vào Cài đặt > Trợ năng > Nội dung được đọc > Giọng nói > Tiếng Anh, tải thêm giọng nâng cao thì nghe tự nhiên hơn.'), h('div', { class: 'hang' }, h('button', { onclick: () => Giong.doc('Good morning. This is the first voice that you will hear.', 'nu1') }, 'Nghe giọng nữ'), h('button', { onclick: () => Giong.doc('And this is the second voice that you will hear.', 'nam1') }, 'Nghe giọng nam'), chonTocDo())),
  h('section', { class: 'the' }, h('h3', {}, 'Sao lưu'), h('p', { class: 'mo' }, 'Kết quả, bài viết và từ vựng chỉ nằm trên máy này. Máy tính và điện thoại không tự đồng bộ; muốn chuyển thì lưu file ở máy này rồi nạp vào máy kia.'), h('div', { class: 'hang' }, h('button', { onclick: () => { const u = URL.createObjectURL(new Blob([JSON.stringify({ app: 'ielts-tu-luyen', luc: new Date().toISOString(), D })], { type: 'application/json' })), a = h('a', { href: u, download: `ielts-sao-luu-${ngay()}.json` }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); } }, 'Lưu file sao lưu'), h('button', { onclick: () => tep.click() }, 'Nạp file sao lưu'), tep)),
  h('section', { class: 'the' }, h('h3', {}, 'Về nội dung'), h('p', {}, 'Định dạng, thời gian và tiêu chí theo ielts.org, xem ngày 1/1/2027. Bài đọc, bài nghe, đề và bài mẫu đều tự soạn, không lấy từ đề thi hay sách. Một số nhà nghiên cứu, con số trong bài là hư cấu.'), h('p', {}, 'App không thuộc và không được IELTS, British Council, IDP hay Cambridge bảo trợ. Band chỉ là ước lượng.'), h('p', {}, h('a', { href: 'https://ielts.org/take-a-test/preparation-resources', target: '_blank', rel: 'noopener' }, 'Tài liệu luyện thi chính thức trên ielts.org'))),
  h('div', { id: 'o-cai', class: 'hang' })];
}
veTrang('hom');
