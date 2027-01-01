'use strict';
// ===== Tiện ích =====
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
function h(tag, a = {}, ...con) {
  const e = document.createElement(tag);
  for (const k in a) {
    const v = a[k]; if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'html') e.innerHTML = v;            // chỉ dùng cho hình có sẵn trong app
    else if (k === 'class') e.className = v;
    else if (k === 'value') e.value = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...con.flat(9).filter((x) => x != null && x !== false)); return e;
}
const ngay = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const tuNgay = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const cong = (s, n) => { const d = tuNgay(s); d.setDate(d.getDate() + n); return ngay(d); };
const cach = (a, b) => Math.round((tuNgay(b) - tuNgay(a)) / 864e5);
const dm = (s) => { const d = tuNgay(s); return ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][d.getDay()] + ' ' + d.getDate() + '/' + (d.getMonth() + 1); };
const giayPhut = (s) => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const tronMang = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const demTu = (s) => (s.match(/[A-Za-z0-9À-ỹ%£$°.,’'-]*[A-Za-z0-9À-ỹ%]+[A-Za-z0-9À-ỹ%’'-]*/g) || []).length;
const ngu = (ms) => new Promise((r) => setTimeout(r, ms));
let baoT; function bao(t) { const b = $('#bao'); b.textContent = t; b.classList.add('hien'); clearTimeout(baoT); baoT = setTimeout(() => b.classList.remove('hien'), 4200); }

// ===== Lưu trữ (trên máy này) =====
const KHOA = 'ielts1';
let D; try { D = JSON.parse(localStorage.getItem(KHOA)); } catch (e) { }
if (!D || typeof D !== 'object') D = {};
const MAC_DINH = { dich: null, ngay: null, batDau: null, nen: 'sang', co: 17, tocDo: 1, xong: {}, kq: [], nhap: {}, tu: {}, tuToi: [], dang: {} };
for (const k in MAC_DINH) if (D[k] === undefined) D[k] = structuredClone(MAC_DINH[k]);
function luu() { try { localStorage.setItem(KHOA, JSON.stringify(D)); } catch (e) { bao('Máy hết chỗ lưu, kết quả mới chưa lưu được.'); } }

// ===== Hộp thoại =====
function hopMo(...x) { const d = $('#hop'); d.replaceChildren(...x.flat().filter(Boolean)); if (!d.open) d.showModal(); }
const hopDong = () => $('#hop').close();
const hoi = (chu, co, khong = 'Quay lại') => new Promise((ok) => {
  const d = $('#hop'); let kq = false;
  hopMo(h('p', { class: 'hoi' }, chu), h('div', { class: 'hang cuoi' }, h('button', { onclick: () => d.close() }, khong), h('button', { class: 'chinh', onclick: () => { kq = true; d.close(); } }, co)));
  d.addEventListener('close', () => ok(kq), { once: true });
});

// ===== Band =====
// Mốc 5, 6, 7, 8 theo trang “IELTS scoring in detail” của ielts.org; các mốc .5 theo bảng quy đổi của IDP. Mỗi đề thật lệch một chút.
const MOC = {
  nghe: [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4]],
  doc: [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4]]
};
const bandCua = (loai, d) => (MOC[loai].find((x) => d >= x[0]) || [0, 3.5])[1];
const bandChu = (b) => b == null ? '–' : b === 3.5 ? 'dưới 4' : b.toFixed(1);
const lamTron = (x) => Math.floor(x * 2 + .5 + 1e-9) / 2;   // .25 lên nửa band, .75 lên band tròn

// ===== Giọng đọc =====
const Giong = (() => {
  const NU = /sonia|libby|natasha|emily|molly|jenny|aria|ava|emma|michelle|clara|leah|kate|serena|martha|karen|moira|samantha|tessa|catherine|nicky|fiona|stephanie|zira|hazel|susan|ana\b|female/i;
  const NAM = /ryan|thomas|william|connor|mitchell|guy|andrew|brian|christopher|eric|roger|steffan|liam|luke|daniel|arthur|oliver|gordon|aaron|rishi|lee|david|mark|george|james|male/i;
  let luot = 0;
  const diem = (v) => (/natural|premium|enhanced|siri/i.test(v.name) ? 20 : 0) + (/en.GB/i.test(v.lang) ? 9 : /en.(AU|IE|NZ)/i.test(v.lang) ? 6 : /en.(US|CA)/i.test(v.lang) ? 3 : 0) - (/maisie|ana\b|compact|eloquence|multilingual/i.test(v.name) ? 8 : 0);
  function ds() {
    const v = speechSynthesis.getVoices().filter((x) => /^en/i.test(x.lang)).sort((a, b) => diem(b) - diem(a)), co = new Set();
    const loc = (re, khac) => v.filter((x) => re.test(x.name) && !(khac && khac.test(x.name)) && !co.has(x.name) && co.add(x.name));
    return { nu: loc(NU), nam: loc(NAM, /female/i), het: v };
  }
  function chon(vai) {
    const d = ds(), m = /^(nu|nam)(\d)$/.exec(vai) || [0, 'nu', 1], a = d[m[1]].length ? d[m[1]] : d.het, i = m[2] - 1;
    if (!a.length) return null;
    return { v: a[i % a.length], pitch: (d[m[1]].length ? 1 : m[1] === 'nam' ? .8 : 1.15) + (i >= a.length ? -.08 * Math.floor(i / a.length) : 0) };
  }
  const cat = (s) => { const r = []; for (const c of s.match(/[^.?!]+[.?!]+["”]?\s*|[^.?!]+$/g) || [s]) { if (r.length && (r.at(-1) + c).length < 190) r[r.length - 1] += c; else r.push(c); } return r; };
  function mot(text, vai, toc, t) {
    return new Promise((xong) => {
      const g = chon(vai); if (!g) { bao('Máy này chưa có giọng đọc tiếng Anh. Nối mạng rồi mở lại app.'); return xong(false); }
      const u = new SpeechSynthesisUtterance(text.trim()); u.voice = g.v; u.lang = g.v.lang; u.rate = toc; u.pitch = g.pitch;
      let het = false; const ket = () => { if (het) return; het = true; clearInterval(canh); clearTimeout(chot); xong(t === luot); };
      const chot = setTimeout(ket, 9000 + text.length * 130 / toc), canh = setInterval(() => { if (t !== luot) ket(); }, 80);
      u.onend = ket; u.onerror = ket; mot.giu = u; speechSynthesis.speak(u);
    });
  }
  async function doc(text, vai = 'nu1', toc = D.tocDo) { dung(); const t = luot; for (const c of cat(text)) if (!await mot(c, vai, toc * .96, t)) return false; return true; }
  function dung() { luot++; try { speechSynthesis.cancel(); } catch (e) { } }
  if (window.speechSynthesis) speechSynthesis.getVoices();
  // iPhone chỉ cho đọc sau khi người dùng chạm: lần chạm đầu đọc một tiếng câm để mở khoá
  if (window.speechSynthesis && /iPhone|iPad|Macintosh/.test(navigator.userAgent)) addEventListener('click', () => { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); }, { once: true, capture: true });
  return { doc, dung, chon, ds };
})();

// Kịch bản nghe → danh sách dòng { n: giây nghỉ } hoặc { v: vai, t: lời }
const kichBan = (p) => p.loi.trim().split('\n').map((l) => { const n = /^\[(\d+)\]$/.exec(l); if (n) return { n: +n[1] }; const m = /^([A-Z]): (.*)$/.exec(l); return { v: m[1], t: m[2] }; });

// ===== Câu hỏi =====
const LOAI = { gap: 'Điền từ', tfTF: 'True / False / Not Given', tfYN: 'Yes / No / Not Given', mc: 'Trắc nghiệm', multi: 'Chọn hai đáp án', td: 'Ghép tiêu đề đoạn', bd: 'Gắn nhãn sơ đồ', nc: 'Nối câu', doan: 'Tìm đoạn chứa thông tin', ds: 'Điền từ có danh sách', ghep: 'Ghép thông tin' };
function loaiCua(g) {
  if (g.t === 'tf') return 'tf' + g.k; if (g.t !== 'match') return g.t;
  return g.hinh ? 'bd' : g.b ? 'ds' : /heading/.test(g.r) ? 'td' : /ending/.test(g.r) ? 'nc' : /Which paragraph/.test(g.r) ? 'doan' : 'ghep';
}
const soCau = (g) => g.t === 'multi' ? g.n : Object.keys(g.t === 'gap' ? g.a : g.i).map(Number);
const cauCuaPhan = (p) => p.q.flatMap(soCau);
const dapAn = (g, n) => g.t === 'gap' ? g.a[n].split('|')[0] : g.t === 'multi' ? g.a[g.n.indexOf(n)] : g.t === 'mc' ? g.i[n][2] : g.i[n][1];
const gon = (s) => String(s || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[£$€]/g, '').replace(/\s+/g, ' ').replace(/^[\s.,;:'"]+|[\s.,;:'"]+$/g, '').replace(/^(the|a|an) /, '');
function dung(g, n, A) {
  const v = A[n]; if (v == null || v === '') return false;
  if (g.t === 'gap') return g.a[n].split('|').some((x) => gon(x) === gon(v));
  if (g.t === 'multi') return g.a.includes(v) && g.n.filter((m) => m < n).every((m) => A[m] !== v);
  return v === dapAn(g, n);
}

// ===== So câu chép chính tả =====
const RUT = { "won't": 'will not', "can't": 'can not', cannot: 'can not' };
const tachTu = (s) => s.replace(/[’‘`]/g, "'").split(/[\s—–]+/).map((w) => w.toLowerCase().replace(/[^a-z0-9']/g, '').replace(/^'+|'+$/g, '')).filter(Boolean);
function soSanh(mau, go) {
  const goc = mau.split(/\s+/).filter((w) => tachTu(w).length), A = goc.map((w) => tachTu(w).join('')), B = tachTu(go).map((w) => w), n = A.length, m = B.length;
  const d = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => i ? (j ? 0 : i) : j));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (A[i - 1] === B[j - 1] ? 0 : 1));
  const ra = []; let i = n, j = m;
  while (i) { if (j && d[i][j] === d[i - 1][j - 1] + (A[i - 1] === B[j - 1] ? 0 : 1)) { ra.unshift({ w: goc[i - 1], ok: A[i - 1] === B[j - 1], go: B[j - 1] }); i--; j--; } else if (d[i][j] === d[i - 1][j] + 1) { ra.unshift({ w: goc[i - 1], ok: false, go: '' }); i--; } else j--; }
  return ra;
}

// ===== Tiêu chí tự chấm, diễn giải lại từ Band Descriptors công khai trên ielts.org =====
const TC_VIET = (task) => [
  [task === 1 ? 'Task Achievement' : 'Task Response', task === 1
    ? { 6: 'Có overview nhưng chưa rõ, số liệu có chỗ thiếu hoặc thừa.', 7: 'Overview rõ, nhóm số liệu hợp lí, nêu được xu hướng chính; có thể minh hoạ kĩ hơn.', 8: 'Chọn lọc khéo, điểm chính nổi bật và có số liệu đi kèm đầy đủ.' }
    : { 6: 'Trả lời đúng đề, có lập trường, nhưng có ý chưa phát triển hoặc kết luận chưa rõ.', 7: 'Trả lời các phần chính, lập trường rõ và phát triển; đôi chỗ khái quát quá hoặc thiếu trọng tâm.', 8: 'Trả lời đầy đủ, lập trường phát triển tốt, ý được mở rộng và có dẫn chứng.' }],
  ['Coherence & Cohesion', { 6: 'Bố cục nhìn chung mạch lạc; từ nối đôi lúc máy móc, dùng thừa hoặc sai.', 7: 'Ý sắp xếp hợp lí, tiến triển rõ; từ nối và phép thay thế linh hoạt, đôi chỗ chưa chuẩn.', 8: 'Đọc trôi chảy, chia đoạn hợp lí, liên kết được xử lí tốt.' }],
  ['Lexical Resource', { 6: 'Vốn từ đủ dùng, có chỗ thiếu chính xác, sai chính tả vài chỗ.', 7: 'Đủ linh hoạt và chính xác, có từ ít gặp, biết để ý collocation; ít lỗi chính tả.', 8: 'Vốn từ rộng, diễn đạt đúng sắc thái, từ ít gặp dùng khéo, rất ít lỗi.' }],
  ['Grammar', { 6: 'Có câu đơn lẫn câu phức nhưng câu phức hay sai hơn.', 7: 'Nhiều kiểu câu phức, thường xuyên có câu không lỗi.', 8: 'Cấu trúc đa dạng, đa số câu không lỗi, dấu câu chuẩn.' }]
];
const TC_NOI = [
  ['Fluency & Coherence', { 6: 'Nói được dài nhưng đôi lúc mất mạch vì ngập ngừng, lặp, tự sửa.', 7: 'Nói dài không gắng sức rõ rệt; có ngập ngừng nhưng vẫn mạch lạc, từ nối linh hoạt.', 8: 'Trôi chảy, hiếm khi lặp; dừng chủ yếu để nghĩ ý, không phải để tìm từ.' }],
  ['Lexical Resource', { 6: 'Đủ từ để nói dài, có chỗ dùng chưa hợp nhưng vẫn rõ nghĩa.', 7: 'Linh hoạt với nhiều chủ đề, có cụm ít gặp hoặc thành ngữ, diễn đạt lại tốt.', 8: 'Vốn từ rộng, nói đúng sắc thái, dùng khéo cụm ít gặp.' }],
  ['Grammar', { 6: 'Trộn câu ngắn và câu phức, câu phức hay lỗi.', 7: 'Nhiều cấu trúc, thường xuyên có câu không lỗi, còn vài lỗi cơ bản.', 8: 'Cấu trúc rộng và linh hoạt, đa số câu không lỗi.' }],
  ['Pronunciation', { 6: 'Nhìn chung dễ hiểu; nhịp và trọng âm chưa đều, vài từ phát âm sai.', 7: 'Có mọi điểm tốt của band 6 và một phần của band 8.', 8: 'Nhịp, trọng âm, ngữ điệu giữ được trong câu dài; nghe rất dễ hiểu.' }]
];
