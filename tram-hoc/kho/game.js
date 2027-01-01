// Phòng game của Trạm học 90 phút. Chạy hoàn toàn trên máy.
// Trang chính mở cầu nối window.TRAM (dữ liệu, giọng đọc, kho bài). Dữ liệu game nằm trong S.game.
(() => {
const T = window.TRAM, A = window.TRAM_ART, { esc, shuf, pick } = T;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const plain = s => String(s).toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const BASE = window.TRAM_TU || [], DECKS = [], CARDS = [];
// gộp từ có sẵn với từ người học tự thêm; từ có sẵn bị trùng thì nhường từ của người học
function rebuild() {
  const M = g().mine, own = new Set(M.map(w => plain(w.t)));
  CARDS.length = DECKS.length = 0; const sets = [...new Set(M.map(w => w.s))];
  if (M.length) DECKS.push({ id: 'mine', name: 'Từ của tôi', n: M.length, big: 1 }); if (sets.length > 1) for (const s of sets) DECKS.push({ id: 'my:' + s, name: s, n: M.filter(w => w.s === s).length, my: 1 });
  for (const [k, l] of GROUP) { const n = BASE.filter(d => (d.g || 'o') === k).reduce((a, d) => a + d.cards.length, 0); if (n) DECKS.push({ id: 'g:' + k, name: l, n, big: 1 }) }
  CARDS.push(...M.map(w => ({ t: w.t, m: w.m, ex: w.ex || '', d: 'my:' + w.s, my: 1 })));
  for (const d of BASE) { DECKS.push({ id: d.id, name: d.name, n: d.cards.length, g: d.g || 'o' }); for (const c of d.cards) CARDS.push({ t: c[0], m: c[1], ex: c[2], d: d.id, g: 'g:' + (d.g || 'o'), dup: own.has(plain(c[0])) }) }
}
const inDeck = (c, d) => !d || d === 'all' ? !c.dup : d === 'mine' ? !!c.my : c.d === d || c.g === d;
const live = () => CARDS.filter(c => !c.dup);

/* ---------- dữ liệu ---------- */
const g = () => {
  const G = T.S.game = T.S.game || {};
  for (const k of ['best', 'plays', 'vocab', 'badges', 'n', 'cfg']) G[k] = G[k] || {};
  if (!Array.isArray(G.mine)) G.mine = [];
  if (!G.quest || G.quest.d !== T.today()) G.quest = { d: T.today(), p: {}, paid: {} };
  return G;
};
const lvl = x => Math.floor(x / 300) + 1;
function addXp(n) { const a = lvl(T.S.xp); T.S.xp += n; T.mark(); if (lvl(T.S.xp) > a) setTimeout(() => levelUp(lvl(T.S.xp)), 900) }
function levelUp(n) {
  const d = document.createElement('div'); d.className = 'lvup'; d.innerHTML = `Lên cấp<b>${n}</b>`; document.body.append(d);
  sfx('win'); confetti(160); setTimeout(() => d.remove(), 1900); d.onclick = () => d.remove();
}

/* ---------- âm thanh ---------- */
function tone(f, t, d, type = 'triangle', v = .2, to) {
  const c = T.ac(); if (!c) return; const o = c.createOscillator(), a = c.createGain(), s = c.currentTime + t;
  o.type = type; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + d);
  a.gain.setValueAtTime(0, s); a.gain.linearRampToValueAtTime(v, s + .01); a.gain.exponentialRampToValueAtTime(.001, s + d);
  o.connect(a).connect(c.destination); o.start(s); o.stop(s + d + .02);
}
function noise(t, d, v = .2) {
  const c = T.ac(); if (!c) return; const n = c.sampleRate * d, b = c.createBuffer(1, n, c.sampleRate), x = b.getChannelData(0);
  for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
  const s = c.createBufferSource(), f = c.createBiquadFilter(), a = c.createGain(); f.type = 'lowpass'; f.frequency.value = 1100; a.gain.value = v;
  s.buffer = b; s.connect(f).connect(a).connect(c.destination); s.start(c.currentTime + t);
}
const SFX = {
  ok: k => { const b = 523 * 2 ** (Math.min(k || 0, 8) / 12); [1, 1.26, 1.5].forEach((m, i) => tone(b * m, i * .07, .22)) },
  no: () => { tone(220, 0, .3, 'sawtooth', .1, 110) }, tick: () => tone(1100, 0, .04, 'square', .05), tap: () => tone(520, 0, .06, 'triangle', .12),
  boom: () => { noise(0, .5, .5); tone(120, 0, .4, 'sine', .3, 40) }, zap: () => tone(1500, 0, .16, 'sawtooth', .08, 180), hit: () => { noise(0, .18, .4); tone(180, 0, .18, 'square', .1, 70) },
  card: () => { [659, 880, 1175].forEach((f, i) => tone(f, i * .06, .16, 'sine', .18)) },
  win: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * .11, .3)), end: () => [659, 587, 523].forEach((f, i) => tone(f, i * .16, .3))
};
const sfx = (n, k) => { if (g().mute) return; try { T.ensureAC(); SFX[n](k) } catch (e) {} };

/* ---------- hiệu ứng ---------- */
let fx = null, bits = [];
function burst(x, y, n, power = 9, cols = ['#b6f03c', '#4fd0ff', '#ffb52e', '#ff5a4d', '#fff']) {
  if (calm()) return;
  if (!fx) { fx = document.createElement('canvas'); fx.id = 'fxc'; document.body.append(fx) }
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = Math.random() * power; bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - power * .5, c: pick(cols), s: 4 + Math.random() * 6, r: Math.random() * 6, l: 1 }) }
  if (bits.length === n) requestAnimationFrame(draw);
}
function draw() {
  if (!fx) return; if (fx.width !== innerWidth || fx.height !== innerHeight) { fx.width = innerWidth; fx.height = innerHeight }
  const c = fx.getContext('2d'); c.clearRect(0, 0, fx.width, fx.height);
  bits = bits.filter(b => b.l > 0 && b.y < innerHeight + 20);
  for (const b of bits) { b.x += b.vx; b.y += b.vy; b.vy += .28; b.vx *= .985; b.r += .15; b.l -= .011; c.save(); c.translate(b.x, b.y); c.rotate(b.r); c.globalAlpha = Math.min(1, b.l * 2); c.fillStyle = b.c; c.fillRect(-b.s / 2, -b.s / 3, b.s, b.s * .66); c.restore() }
  if (bits.length) requestAnimationFrame(draw); else { fx.remove(); fx = null }
}
const confetti = (n = 140) => { burst(innerWidth * .25, innerHeight * .45, n / 2, 15); burst(innerWidth * .75, innerHeight * .45, n / 2, 15) };
function fly(txt, el, col) { const r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 }; const d = document.createElement('div'); d.className = 'fly'; d.textContent = txt; if (col) d.style.color = col; d.style.left = r.left + r.width / 2 + 'px'; d.style.top = r.top + r.height / 2 + 'px'; document.body.append(d); setTimeout(() => d.remove(), 1000) }

/* ---------- nhiệm vụ, huy hiệu ---------- */
const QUESTS = [
  { k: 'play', n: 3, t: 'Chơi 3 ván trong Phòng game' }, { k: 'right', n: 20, t: 'Trả lời đúng 20 câu' }, { k: 'streak', n: 5, max: 1, t: 'Đúng liên tiếp 5 câu' },
  { k: 'lesson', n: 1, t: 'Học xong 1 bài trong các khu' }, { k: 'word', n: 5, t: 'Luyện thuộc thêm 5 từ' }, { k: 'win', n: 1, t: 'Thắng 1 trận với máy' }, { k: 'kinds', n: 3, t: 'Chơi 3 trò khác nhau' }];
const todayQ = () => { const d = new Date(), s = d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate(); return [0, 1, 2].map(i => QUESTS[(s * 3 + i * 2) % 7]) };
const BADGES = [
  ['first', '#2563d8', '1', 'Khởi động', 'Chơi ván đầu tiên', G => G.n.play >= 1], ['p25', '#0b7a70', '25', 'Khách quen', 'Chơi 25 ván', G => G.n.play >= 25],
  ['r100', '#b9540d', '100', 'Trăm câu', 'Đúng 100 câu', G => G.n.right >= 100], ['r500', '#a92a20', '500', 'Bậc thầy', 'Đúng 500 câu', G => G.n.right >= 500],
  ['s10', '#6a43d6', 'x10', 'Bất bại', 'Đúng liên tiếp 10 câu', G => (G.n.streak || 0) >= 10], ['w30', '#0b7a70', '30', 'Thợ luyện từ', 'Thuộc 30 từ', () => known() >= 30],
  ['w120', '#b9540d', 'A+', 'Kho báu từ vựng', 'Thuộc 120 từ', () => known() >= 120], ['w500', '#2b5fb8', '500', 'Từ điển sống', 'Thuộc 500 từ', () => known() >= 500], ['w1000', '#8a6100', '1K', 'Ngàn từ', 'Thuộc 1000 từ', () => known() >= 1000], ['boss3', '#a92a20', 'K.O', 'Diệt trùm', 'Hạ đủ 3 trùm', G => ['clock', 'phone', 'jelly'].every(b => G.n['ko_' + b])],
  ['arena', '#2563d8', 'TOP', 'Vô địch', 'Về nhất Đấu trường', G => G.n.arena1 >= 1], ['match', '#6a43d6', '20s', 'Tay nhanh', 'Ghép thẻ dưới 20 giây', G => G.best.match && G.best.match <= 20],
  ['all', '#0b7a70', 'ALL', 'Thử hết', 'Chơi đủ 8 trò', G => GAMES.every(x => G.plays[x.id])], ['sky', '#b9540d', '2K', 'Vệ binh', 'Đạt 2000 điểm Vệ binh hành tinh', G => (G.best.gravity || 0) >= 2000]];
const known = () => live().filter(c => (g().vocab[c.t] || 0) >= 2).length;
function event(k, n = 1) {
  const G = g(), q = G.quest, Q = todayQ();
  if (k === 'streak') { G.n.streak = Math.max(G.n.streak || 0, n); q.p.streak = Math.max(q.p.streak || 0, n) } else { G.n[k] = (G.n[k] || 0) + n; q.p[k] = (q.p[k] || 0) + n }
  for (const x of Q) if ((q.p[x.k] || 0) >= x.n && !q.paid[x.k]) { q.paid[x.k] = 1; addXp(15); T.toast(`Xong nhiệm vụ: ${x.t}. +15 XP`) }
  if (Q.every(x => q.paid[x.k]) && !q.paid.all) { q.paid.all = 1; T.S.coins = (T.S.coins || 0) + 1; T.toast('Xong cả 3 nhiệm vụ hôm nay. Thưởng 1 xu!'); confetti(100) }
  badgeCheck(); T.mark();
}
function badgeCheck() { const G = g(); for (const b of BADGES) if (!G.badges[b[0]] && b[5](G)) { G.badges[b[0]] = T.today(); setTimeout(() => { T.toast(`Huy hiệu mới: ${b[3]} (${b[4]})`); sfx('card') }, 1200) } }

/* ---------- câu hỏi ---------- */
const others = (c, f) => { const same = shuf(CARDS.filter(x => x.t !== c.t && (x.d === c.d || (c.my && x.my)))).concat(shuf(live().filter(x => x.t !== c.t && x.d !== c.d))), out = []; for (const x of same) { const v = f(x); if (v !== f(c) && !out.includes(v)) out.push(v); if (out.length === 3) break } return out };
const gap = c => /\{.+?\}/.test(c.ex), blank = (c, s = '______') => gap(c) ? cap(c.ex.replace(/\{.*?\}/, s)) : '', full = c => cap(c.ex.replace(/[{}]/g, ''));
function wordQ(c, kind = pick(['tm', 'mt', 'ex'])) {
  if (kind === 'ex' && !gap(c)) kind = 'tm'; const f = kind === 'tm' ? x => x.m : x => x.t, o = [f(c), ...others(c, f)], ix = shuf(o.map((_, i) => i));
  return { q: kind === 'tm' ? c.t : kind === 'mt' ? c.m : blank(c), sub: kind === 'tm' ? 'Nghĩa của từ này là gì?' : kind === 'mt' ? 'Từ tiếng Anh nào?' : `Điền từ có nghĩa: ${c.m}`, options: ix.map(i => o[i]), answer: ix.indexOf(0), explain: `${c.t}: ${c.m}. ${full(c)}`, word: c.t, sec: kind === 'ex' ? 16 : 12 };
}
const words = deck => { const v = g().vocab; return shuf(CARDS.filter(c => inDeck(c, deck))).sort((a, b) => (v[a.t] || 0) - (v[b.t] || 0) + (Math.random() - .5) * 2) };
const bankQ = (k, seenOnly) => T.bank(k).filter(b => !seenOnly || T.S.seen.includes(b.title)).flatMap(b => { try { return T.norm(b).items.filter(i => i.kind === 'mcq').map(i => ({ q: i.say ? `"${i.say}"` : i.q, sub: i.say ? i.q : (seenOnly ? 'Bài ' : '') + b.title, options: i.options, answer: i.answer, explain: i.explain, sec: Math.min(40, 14 + Math.round((i.q.length + i.say.length + i.options.join('').length) / 22)) })) } catch (e) { return [] } });
const tactQ = () => ['phanxa', 'ungxu', 'docvi'].flatMap(k => bankQ(k));
const seenQ = () => ['listen', 'read'].flatMap(k => bankQ(k, true));
const SRC = { voc: 'Từ vựng tiếng Anh', tact: 'Ứng xử và phản xạ', seen: 'Bài nghe, đọc đã học', mix: 'Trộn hết' };
function* endless(list) { while (true) yield* shuf(list) }
function source(c) {
  const w = (function* () { while (true) for (const x of words(c.deck).slice(0, 24)) yield wordQ(x) })(), t = endless(tactQ()), sq = seenQ(), s = sq.length ? endless(sq) : t;
  const m = (function* () { while (true) { yield w.next().value; yield t.next().value; yield w.next().value; yield s.next().value } })();
  const it = { voc: w, tact: t, seen: s, mix: m }[c.src] || w; return () => it.next().value;
}

/* ---------- khung chơi ---------- */
let R = null, box = null;
function run() { stopRun(); const r = { on: true, off: [], wrong: [], right: 0, total: 0, streak: 0, top: 0 }; R = r; return r }
function stopRun() { if (R) { R.on = false; R.off.forEach(f => f()); R = null } T.hush() }
const later = (f, ms) => { const r = R, t = setTimeout(() => r && r.on && f(), ms); r.off.push(() => clearTimeout(t)); return t };
function clock(sec, onTick, onEnd) { // đồng hồ dừng khi cửa sổ bị ẩn
  const r = R, c = { left: sec, sec, held: false, stop() { clearInterval(id) } }; let last = performance.now();
  const id = setInterval(() => { const n = performance.now(), dt = Math.min(.25, (n - last) / 1000); last = n; if (!r.on) return clearInterval(id); if (document.hidden || c.held) return; c.left -= dt * (window.TRAM_GAME ? TRAM_GAME._.speed || 1 : 1); onTick(Math.max(0, c.left)); if (c.left <= 0) { clearInterval(id); onEnd() } }, 100);
  r.off.push(() => clearInterval(id)); return c;
}
function onKey(f) { const r = R, h = e => r.on && f(e); document.addEventListener('keydown', h); const u = () => document.removeEventListener('keydown', h); r.off.push(u); return u }
function open(id) {
  const m = GAMES.find(x => x.id === id); if (!m) return; T.ensureAC();
  if (!box) { box = document.createElement('div'); box.id = 'arcade'; box.setAttribute('role', 'dialog'); document.body.append(box) }
  box.innerHTML = `<div class="abar"><b>${m.name}</b><span id="amini"></span><button data-g="mute">${g().mute ? 'Bật tiếng' : 'Tắt tiếng'}</button><button data-g="exit">Thoát</button></div><div class="abody" id="ab"></div>`;
  document.body.style.overflow = 'hidden'; if (!T.running()) T.setRun(true); setup(m);
}
function close() { stopRun(); if (box) box.remove(); box = null; document.body.style.overflow = ''; T.renderHome() }
const body = (h, mid) => { const b = $('#ab', box); b.innerHTML = `<div class="ain ${mid ? 'mid' : ''}">${h}</div>`; b.scrollTop = 0; return b.firstChild };
setInterval(() => { const m = $('#amini'); if (m) m.textContent = $('#big') ? $('#big').textContent : '' }, 1000);

function setup(m) {
  stopRun(); const G = g(), c = G.cfg[m.id] = Object.assign({ src: 'voc', deck: 'all', lv: 1 }, m.def, G.cfg[m.id]), nSeen = seenQ().length;
  if (c.src === 'seen' && nSeen < 5) c.src = 'voc'; if (c.deck !== 'all' && !DECKS.some(d => d.id === c.deck && d.n >= 4)) c.deck = 'all';
  const pl = (key, opts) => `<div class="pills">${opts.map(([v, l, dis]) => `<button class="pill ${String(c[key]) === String(v) ? 'on' : ''}" data-set="${key}" data-v="${v}" ${dis ? 'disabled' : ''}>${l}</button>`).join('')}</div>`;
  const best = G.best[m.id];
  const b = body(`<div class="cfg"><div><span class="art">${A.covers[m.id]}</span><p class="muted" style="margin-top:12px">${best != null ? 'Kỷ lục của bạn: <b>' + m.fmt(best) + '</b>. ' : ''}Đã chơi ${G.plays[m.id] || 0} ván.</p><div class="row" style="margin-top:10px"><button class="cta big" data-g="go">Bắt đầu chơi</button></div></div><div><h2>${m.name}</h2><p>${m.how}</p>
  ${m.src ? `<h3>Câu hỏi lấy từ</h3>${pl('src', Object.entries(SRC).map(([k, l]) => [k, k === 'seen' && nSeen < 5 ? l + ' (chưa có bài nào)' : l, k === 'seen' && nSeen < 5]))}` : ''}
  ${!m.src || c.src === 'voc' || c.src === 'mix' ? `<h3>Bộ từ</h3>${deckPick(c.deck, 'set')}<p class="row" style="margin-top:12px"><button class="cta2" data-book>Xem kho từ</button><button class="cta2" data-mine>Thêm từ của tôi</button></p>` : ''}
  ${m.lv ? `<h3>Độ khó</h3>${pl('lv', [[1, 'Thường'], [2, 'Khó']])}` : ''}${m.extra ? m.extra(c, pl) : ''}</div></div>`);
  b.onchange = e => { if (e.target.matches('[data-topic]') && e.target.value) { keep(b, c); c.deck = e.target.value; T.mark(); const y = $('#ab').scrollTop; setup(m); $('#ab').scrollTop = y } };
  b.onclick = e => { const p = e.target.closest('[data-set]'); if (p) { keep(b, c); c[p.dataset.set] = isNaN(+p.dataset.v) ? p.dataset.v : +p.dataset.v; T.mark(); sfx('tap'); const y = $('#ab').scrollTop; setup(m); $('#ab').scrollTop = y } else if (e.target.closest('[data-g=go]')) { keep(b, c); T.mark(); play(m) } };
}
const keep = (b, c) => { const n = $$('[data-team]', b); if (n.length) { c.names = c.names || []; n.forEach(i => c.names[+i.dataset.team] = i.value.trim().slice(0, 24)) } };
function play(m) { const c = g().cfg[m.id]; run(); m.play(c, m) }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-g]'); if (!b || !box || !box.contains(b)) return; const a = b.dataset.g;
  if (a === 'exit') close(); else if (a === 'mute') { const G = g(); G.mute = !G.mute; T.mark(); b.textContent = G.mute ? 'Bật tiếng' : 'Tắt tiếng' }
  else if (a === 'again') play(GAMES.find(x => x.id === b.dataset.id)); else if (a === 'cfg') setup(GAMES.find(x => x.id === b.dataset.id)); else if (a === 'open') open(b.dataset.id);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && box && !(e.target.closest && e.target.closest('.mybox') && e.target.value)) { e.stopPropagation(); close() } }, true);

// ghi nhận một câu trả lời
function score(ok, q) {
  R.total++; if (ok) { R.right++; R.streak++; R.top = Math.max(R.top, R.streak); event('right'); if (R.streak >= 3) event('streak', R.streak) } else { R.streak = 0; if (!R.wrong.some(x => x.explain === q.explain)) R.wrong.push(q) }
  if (q.word) learn(q.word, ok);
}
function learn(w, ok) { const v = g().vocab, a = v[w] || 0; v[w] = Math.max(0, Math.min(3, a + (ok ? 1 : -1))); if (a < 2 && v[w] >= 2) event('word'); T.mark() }

// một câu trắc nghiệm: nhiều màu, phím 1-4, có đồng hồ
function ask(el, q, { time = q.sec || 15, done, ok = 'Câu tiếp', auto = true, wait = true }) {
  let over = false, ck = null, shut = false;
  el.innerHTML = `${time ? '<div class="gtime"><i></i></div>' : ''}<p class="gsub">${esc(q.sub || '')}</p><div class="gq ${q.q.length > 110 ? 'long' : ''}">${esc(q.q)}</div><div class="tiles">${q.options.map((o, i) => `<button class="tl" data-k="${i}"><kbd>${i + 1}</kbd><span>${esc(o)}</span></button>`).join('')}</div><div class="fbz"></div>`;
  if (window.TRAM_GAME) TRAM_GAME._.q = q; const tl = $$('.tl', el), bar = $('.gtime', el), r = R;
  const answer = k => {
    if (over || !r.on) return; over = true; if (ck) ck.stop(); const good = k === q.answer, left = ck ? ck.left / time : .5;
    tl.forEach((b, i) => { b.disabled = true; b.classList.add(i === q.answer ? 'right' : i === k ? 'wrong' : 'dim') });
    score(good, q); sfx(good ? 'ok' : 'no', R.streak); if (good) { const p = tl[k].getBoundingClientRect(); burst(p.left + p.width / 2, p.top + p.height / 2, 26) }
    const extra = done(good, left, k) || ''; if (!R || R !== r) return;
    if (!wait) return;
    $('.fbz', el).innerHTML = `<div class="gfb ${good ? 'ok' : 'no'}"><div><b>${good ? 'Chính xác!' : k < 0 ? 'Hết giờ rồi.' : 'Chưa đúng.'} ${esc(extra)}</b><p>${esc(q.explain)}</p></div><button class="cta">${ok}</button></div>`;
    const go = () => { if (shut || !r.on) return; shut = true; u2(); ctl.next && ctl.next() }; const u2 = onKey(e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go() } });
    const nb = $('.gfb button', el); nb.onclick = go; nb.scrollIntoView({ block: 'nearest' }); if (good && auto) later(go, 2200);
  };
  tl.forEach((b, i) => b.onclick = () => answer(i));
  const u = onKey(e => { if (over) return u(); const k = +e.key - 1; if (k >= 0 && k < tl.length && !tl[k].disabled) answer(k) });
  if (time) { let s = 0; ck = clock(time, x => { $('i', bar).style.width = x / time * 100 + '%'; const low = x < 5; bar.classList.toggle('low', low); if (low && Math.ceil(x) !== s) { s = Math.ceil(x); sfx('tick') } }, () => answer(-1)) }
  const ctl = { next: null, answer, clock: () => ck, bar, over: () => over, fifty() { shuf(tl.filter((_, i) => i !== q.answer)).slice(0, Math.max(1, tl.length - 2)).forEach(b => { b.disabled = true; b.classList.add('dim') }) } };
  return ctl;
}
function finish(m, { value, better = 'max', big, line, html = '', win, chips = [] }) {
  const G = g(), r = R, old = G.best[m.id]; r.on = false; r.off.forEach(f => f());
  const rec = value != null && (old == null || (better === 'max' ? value > old : value < old)); if (rec) G.best[m.id] = value;
  G.plays[m.id] = (G.plays[m.id] || 0) + 1; const kinds = G.quest.kinds = G.quest.kinds || {}; const fresh = !kinds[m.id]; kinds[m.id] = 1;
  const xp = r.total ? Math.min(45, 5 + r.right * 2 + (win ? 10 : 0)) : 0; if (xp) addXp(xp); event('play'); if (fresh) event('kinds'); if (win) event('win'); T.flush();
  const good = win !== false; sfx(good ? 'win' : 'end'); if (good) confetti();
  const nx = shuf(GAMES.filter(x => x.id !== m.id))[0];
  body(`<div class="res">${rec && old != null ? '<p class="gsub"><b>Kỷ lục mới!</b></p>' : ''}<div class="sc" id="rsc">${big}</div><p style="font-size:19px">${line}</p>${html}<div class="chips"><span>Đúng ${r.right}/${r.total}</span><span>Chuỗi dài nhất ${r.top}</span><span>+${xp} XP</span>${chips.map(c => `<span>${c}</span>`).join('')}</div>
  <div class="row"><button class="cta" data-g="again" data-id="${m.id}">Chơi lại</button><button class="cta2" data-g="cfg" data-id="${m.id}">Đổi bộ câu</button><button class="cta2" data-g="open" data-id="${nx.id}">Thử ${nx.name}</button><button class="cta2" data-g="exit">Về trạm</button></div></div>
  ${r.wrong.length ? `<div class="wrongs"><h3>Xem lại câu sai</h3><ul>${r.wrong.slice(0, 12).map(q => `<li>${q.word ? '' : esc(q.q) + '<br>'}<b>${esc(q.word ? q.explain : q.options[q.answer])}</b>${q.word ? '' : `<br><span class="muted">${esc(q.explain)}</span>`}</li>`).join('')}</ul></div>` : ''}`, true);
}
const hearts = (n, max) => `<span class="hp" role="img" aria-label="Còn ${n} mạng">${Array.from({ length: max }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;

/* ---------- 1. Đấu trường ---------- */
const POW = { half: '50:50', ice: 'Đóng băng giờ', x2: 'Nhân đôi điểm', shield: 'Khiên giữ chuỗi' };
function arena(c, m) {
  const next = source(c), N = 10, hard = c.lv === 2;
  const P = [{ n: 'Bạn', me: 1, s: 0 }, { n: 'Máy Chớp', a: hard ? .72 : .5, v: .9 }, { n: 'Máy Cú Đêm', a: hard ? .85 : .66, v: .6 }, { n: 'Máy Rùa', a: hard ? .9 : .74, v: .25 }, { n: 'Máy Liều', a: hard ? .6 : .4, v: 1 }].map(p => ({ s: 0, ...p }));
  let i = 0, pw = shuf(Object.keys(POW)).slice(0, 2), on = {}, ctl = null, saved = false;
  const el = body(`<div class="ghud"><span id="qn"></span><span>Điểm <span class="num" id="pt">0</span></span><span id="sk"></span></div><div class="duel"><div><div id="qz"></div><div class="row pw" id="pw"></div></div><div><h3 style="margin:0 0 10px">Bảng xếp hạng</h3><ol class="lb" id="lb"></ol></div></div>`);
  $('#lb').innerHTML = P.map((p, k) => `<li data-p="${k}" class="${p.me ? 'me' : ''}"><span></span><span>${p.n}</span><b>0</b></li>`).join(''); $('#lb').style.height = P.length * 54 + 'px';
  const rank = () => [...P].sort((a, b) => b.s - a.s), paint = () => { const o = rank(); $$('#lb li').forEach(li => { const p = P[+li.dataset.p], k = o.indexOf(p); li.style.top = k * 54 + 'px'; li.firstChild.textContent = k + 1; $('b', li).textContent = p.s }); $('#pt').textContent = P[0].s; $('#sk').textContent = R.streak > 1 ? `Chuỗi ${R.streak}` : '' };
  const powers = () => { $('#pw').innerHTML = pw.length ? pw.map((k, j) => `<button data-j="${j}">${POW[k]}</button>`).join('') : '<span class="muted">Đúng 3 câu liền để nhận quyền trợ giúp</span>' };
  $('#pw').onclick = e => { const b = e.target.closest('[data-j]'); if (!b || !ctl || ctl.over()) return; const k = pw.splice(+b.dataset.j, 1)[0]; sfx('card'); if (k === 'half') ctl.fifty(); else if (k === 'ice') { const ck = ctl.clock(); ck.held = true; ctl.bar.classList.add('ice'); later(() => ck.held = false, 10000) } else on[k] = 1; fly(POW[k], b); powers() };
  const step = (q, last) => {
    $('#qn').textContent = last ? 'Câu cứu điểm' : `Câu ${i + 1}/${N}`; powers(); on = {}; const before = R.streak;
    ctl = ask($('#qz'), q, { time: Math.round(q.sec * (hard ? .8 : 1.15)), done: (ok, left) => {
      let pts = 0; if (ok) { pts = Math.round((600 + 400 * left) * (1 + Math.min(R.streak - 1, 5) * .1)) * (on.x2 ? 2 : 1); P[0].s += pts; fly('+' + pts, $('.tl.right')); if (R.streak % 3 === 0) { const k = pick(Object.keys(POW)); pw.push(k); later(() => fly('Nhận: ' + POW[k], $('#pw')), 500) } }
      else if (on.shield) R.streak = before;
      if (!last) for (const p of P.slice(1)) if (Math.random() < p.a) p.s += Math.round(600 + 400 * Math.min(1, p.v * (.5 + Math.random() * .6)));
      paint(); powers(); return ok ? `+${pts} điểm` : on.shield ? 'Khiên đã giữ chuỗi cho bạn.' : '' } });
    ctl.next = () => { i++; if (last || i > N) return end(); if (i < N) return step(next()); if (R.wrong.length && !saved) { saved = true; return step(R.wrong[0], true) } end() };
  };
  const end = () => { const o = rank(), k = o.indexOf(P[0]) + 1; if (k === 1) g().n.arena1 = (g().n.arena1 || 0) + 1; const pd = [o[1], o[0], o[2]];
    finish(m, { value: P[0].s, big: 'Hạng ' + k, line: `${P[0].s} điểm`, win: k === 1, html: `<div class="podium">${pd.map((p, j) => `<div class="p${[2, 1, 3][j]}">${p.n}<br><span class="muted">${p.s}</span><i>${[2, 1, 3][j]}</i></div>`).join('')}</div>` }) };
  paint(); step(next());
}

/* ---------- 2. Đánh trùm ---------- */
const BOSS = [['clock', 'Trùm Trì Hoãn', 180, 'Để mai làm cũng được mà…'], ['phone', 'Trùm Lướt Điện Thoại', 230, 'Lướt thêm năm phút thôi!'], ['jelly', 'Trùm Cả Nể', 280, 'Dạ được, dạ được hết…']];
function boss(c, m) {
  const next = source(c), G = g(), b = BOSS[c.boss || 0], hard = c.lv === 2, max = b[2] * (hard ? 1.3 : 1); let hp = max, me = 4, crit = 0;
  body(`<div class="arena">${A.arenaBg(...[['#17203a', '#2b3a5e'], ['#1d1436', '#3a2a63'], ['#0c2426', '#1a4a48']][c.boss || 0])}<div class="fighter" id="fm">${A.hero()}</div><div class="fighter" id="fb0">${A.boss(b[0])}</div><div class="mehp">Bạn<span id="mh"></span></div><div class="bosshp"><span id="bn">${b[1]}</span><s><i id="bh"></i></s></div></div><p class="gsub" id="bt">"${b[3]}"</p><div id="qz"></div>`);
  const paint = () => { $('#mh').innerHTML = hearts(me, 4); $('#bh').style.width = Math.max(0, hp / max * 100) + '%' }, act = (id, cl, ms = 500) => { const f = $(id); f.classList.remove(cl); void f.offsetWidth; f.classList.add(cl); if (ms) setTimeout(() => f.classList.remove(cl), ms) };
  const step = () => { const q = next(), mad = hp < max / 2; $('#bt').textContent = mad ? `${b[1]} nổi giận: thời gian ngắn lại!` : `"${b[3]}"`;
    const ctl = ask($('#qz'), q, { time: Math.round(q.sec * (mad ? .8 : 1.1) * (hard ? .85 : 1)), done: (ok, left) => {
      let t; if (ok) { const big = R.streak >= 3, d = Math.round((14 + 12 * left) * (big ? 1.6 : 1)); hp -= d; if (big) crit++; act('#fm', 'atk'); setTimeout(() => { if (!$('#fb0')) return; act('#fb0', 'hit'); sfx('hit'); fly((big ? 'CHÍ MẠNG -' : '-') + d, $('#fb0'), big ? '#ffd257' : '#fff') }, 220); t = `Gây ${d} sát thương` + (big ? ', đòn chí mạng!' : '.') } else { me--; act('#fb0', 'batk'); setTimeout(() => { if (!$('#fm')) return; act('#fm', 'hit'); sfx('hit'); fly('-1 mạng', $('#fm'), '#ff8a7e') }, 220); t = 'Bạn mất 1 mạng.' }
      paint(); if (hp <= 0) setTimeout(() => { if ($('#fb0')) { act('#fb0', 'ko', 0); sfx('boom') } }, 500); return t } });
    ctl.next = () => { if (hp <= 0) { G.n['ko_' + b[0]] = (G.n['ko_' + b[0]] || 0) + 1; G.bossTop = Math.max(G.bossTop || 0, Math.min(2, (c.boss || 0) + 1)); const v = Math.round(max * 10 + me * 200 + crit * 50); c.boss = Math.min(2, (c.boss || 0) + 1); T.mark(); finish(m, { value: v, big: 'Hạ gục!', line: `${b[1]} đã thua. ${v} điểm.`, win: true, chips: [`Còn ${me} mạng`, `${crit} đòn chí mạng`] }) } else if (me <= 0) finish(m, { value: null, big: 'Thua rồi', line: `${b[1]} còn ${Math.ceil(hp / max * 100)}% máu. Xem lại câu sai rồi phục thù nhé.`, win: false }); else step() } };
  paint(); step();
}

/* ---------- 3. Ô số bí ẩn (nhiều đội) ---------- */
const TC = ['#4fd0ff', '#ffb52e', '#7ee08a', '#ff8276'], ico = d => `<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${d}</svg>`;
const SPEC = {
  gift: ['Quà bất ngờ', 'Cộng ngay 20 điểm.', '#0b7a70', '<path d="M7 18h34v8H7zM10 26h28v16H10zM24 18v24M24 18c-14 0-12-13-5-12 4 1 5 7 5 12zM24 18c14 0 12-13 5-12-4 1-5 7-5 12z"/>'],
  steal: ['Đạo chích', 'Lấy 15 điểm của đội đang dẫn đầu.', '#6a43d6', '<path d="M6 20q18-10 36 0v6q-8 8-14 0h-8q-6 8-14 0zM15 23h4M29 23h4"/>'],
  swap: ['Hoán đổi', 'Đổi điểm với đội đang cao nhất trong các đội còn lại.', '#2563d8', '<path d="M8 17h28l-7-8M40 31H12l7 8"/>'],
  bomb: ['Bom nổ', 'Mất 15 điểm.', '#a92a20', '<circle cx="21" cy="29" r="13"/><path d="M30 19l6-6M36 13q4-6 8 0M40 5v3"/>'],
  dbl: ['Nhân đôi', 'Câu đúng kế tiếp của đội được nhân đôi điểm.', '#b9540d', '<path d="M9 14l12 20M21 14L9 34M28 19q1-6 7-5t4 7-11 13h12"/>'],
  rain: ['Mưa điểm', 'Mọi đội cùng được cộng 5 điểm.', '#0b7a70', '<path d="M14 28a8 8 0 0 1 0-16 11 11 0 0 1 20 0 8 8 0 0 1 0 16zM15 35l-2 6M24 35l-2 6M33 35l-2 6"/>'] };
function board(c, m) {
  const solo = c.teams === 1, n = solo ? 2 : c.teams, next = source(c), names = i => solo ? ['Bạn', 'Máy'][i] : (c.names && c.names[i]) || 'Đội ' + (i + 1);
  const Tm = Array.from({ length: n }, (_, i) => ({ n: names(i), s: 0, x2: 0, bot: solo && i === 1 })), size = c.size || 20;
  const sp = shuf(['gift', 'gift', 'steal', 'swap', 'bomb', 'dbl', 'rain', 'steal', 'bomb', 'gift']).slice(0, Math.round(size * .3));
  const cells = shuf([...sp.map(s => ({ s })), ...Array.from({ length: size - sp.length }, () => ({ p: pick([5, 10, 10, 15, 20, 25]) }))]); let t = 0, left = size;
  const add = (k, d) => { Tm[k].s = Math.max(0, Tm[k].s + d) }, lead = k => Tm.map((x, i) => i).filter(i => i !== k).sort((a, b) => Tm[b].s - Tm[a].s)[0];
  const head = () => `<div class="teams">${Tm.map((x, i) => `<div class="team ${i === t ? 'on' : ''}" style="--tc:${TC[i]}">${esc(x.n)}${x.x2 ? ' · x2' : ''}<b>${x.s}</b></div>`).join('')}</div>`;
  const grid = () => { if (!left) return end();
    const el = body(`${head()}<p class="gsub" style="margin-bottom:12px"><b>${esc(Tm[t].n)}</b>${Tm[t].bot ? ' đang chọn ô…' : ' chọn một ô số'}</p><div class="board">${cells.map((x, i) => `<button class="bt" data-i="${i}" style="background:var(--a${(i + Math.floor(i / 5)) % 4})" ${x.done || Tm[t].bot ? 'disabled' : ''} ${!x.done && Tm[t].bot ? `data-b="1"` : ''}>${x.done ? '' : i + 1}</button>`).join('')}</div>`);
    if (Tm[t].bot) { $$('[data-b]', el).forEach(b => { b.disabled = false; b.style.pointerEvents = 'none' }); later(() => openCell(pick(cells.map((x, i) => i).filter(i => !cells[i].done))), 1000) }
    el.onclick = e => { const b = e.target.closest('.bt'); if (b && !b.disabled && !Tm[t].bot) openCell(+b.dataset.i) } };
  const turn = () => { t = (t + 1) % n; grid() };
  const openCell = i => { const x = cells[i]; x.done = 1; left--; sfx('card');
    if (x.s) { const [ti, de, col, ic] = SPEC[x.s], k = lead(t);
      const f = { gift: () => add(t, 20), steal: () => { const d = Math.min(15, Tm[k].s); add(k, -d); add(t, d) }, swap: () => { [Tm[t].s, Tm[k].s] = [Tm[k].s, Tm[t].s] }, bomb: () => add(t, -15), dbl: () => Tm[t].x2 = 1, rain: () => Tm.forEach((_, j) => add(j, 5)) }; f[x.s]();
      const el = body(`${head()}<div class="pcard flipin" style="--pc:${col}">${ico(ic)}<h3>${ti}</h3><p>${de}</p></div><div class="row" style="justify-content:center"><button class="cta">Tiếp tục</button></div>`);
      if (x.s === 'bomb') { sfx('boom'); $('.pcard', el).classList.add('shk') } else burst(innerWidth / 2, innerHeight / 2, 50);
      let go = false; const nx = () => { if (!go) { go = true; turn() } }; $('.cta', el).onclick = nx; if (Tm[t].bot) later(nx, 1800); return }
    const q = next(), bot = Tm[t].bot, el = body(`${head()}<p class="gsub">Ô ${i + 1} · <b>${x.p * (Tm[t].x2 ? 2 : 1)} điểm</b> · lượt của <b>${esc(Tm[t].n)}</b></p><div id="qz" class="flipin"></div>`), z = $('#qz', el);
    const settle = ok => { const d = x.p * (Tm[t].x2 && ok ? 2 : 1); if (ok) { add(t, d); Tm[t].x2 = 0 } const h = $('.teams', el); if (h) h.outerHTML = head(); return ok ? `${Tm[t].n} được ${d} điểm.` : `${Tm[t].n} không có điểm.` };
    if (bot) { const ok = Math.random() < (c.lv === 2 ? .8 : .6), k = ok ? q.answer : pick([0, 1, 2, 3].filter(j => j < q.options.length && j !== q.answer)); const r = R, a = [r.total, r.right, r.streak, r.top], sc = g(); z.innerHTML = '';
      const o = `<p class="gsub">${esc(q.sub)}</p><div class="gq">${esc(q.q)}</div><div class="tiles">${q.options.map((v, j) => `<button class="tl" disabled><kbd>${j + 1}</kbd><span>${esc(v)}</span></button>`).join('')}</div><div class="fbz"></div>`; z.innerHTML = o;
      later(() => { $$('.tl', z).forEach((b, j) => b.classList.add(j === q.answer ? 'right' : j === k ? 'wrong' : 'dim')); sfx(ok ? 'ok' : 'no'); $('.fbz', z).innerHTML = `<div class="gfb ${ok ? 'ok' : 'no'}"><div><b>${settle(ok)}</b><p>${esc(q.explain)}</p></div><button class="cta">Tiếp</button></div>`; $('.gfb button', z).onclick = turn }, 1600) }
    else ask(z, q, { time: c.clock ? Math.round(q.sec * 1.6) : 0, auto: false, ok: 'Đội tiếp theo', done: ok => settle(ok) }).next = turn };
  const end = () => { const o = [...Tm].sort((a, b) => b.s - a.s), tie = o[1] && o[0].s === o[1].s; finish(m, { value: solo ? Tm[0].s : null, big: tie ? 'Hòa!' : esc(o[0].n), line: tie ? 'Hai đội đầu bảng bằng điểm nhau.' : `về nhất với ${o[0].s} điểm`, win: solo ? !Tm[0].bot && Tm[0].s > Tm[1].s : undefined, html: `<div class="chips">${o.map((x, i) => `<span>${i + 1}. ${esc(x.n)}: ${x.s}</span>`).join('')}</div>` }) };
  grid();
}

/* ---------- 4. Ghép thẻ siêu tốc ---------- */
function match(c, m) {
  const P = []; for (const w of words(c.deck)) { if (!P.some(p => p.m === w.m)) P.push(w); if (P.length === 6) break }
  const tiles = shuf(P.flatMap((w, i) => [{ i, x: w.t, en: 1 }, { i, x: w.m }])); let sel = null, t0 = performance.now(), pen = 0, done = 0, busy = false; const miss = {};
  const el = body(`<div class="ghud"><span class="num" id="mt">0.0</span><span>Ghép từ với nghĩa. Sai cộng thêm 1 giây.</span><span>Kỷ lục ${g().best.match ? m.fmt(g().best.match) : 'chưa có'}</span></div><div class="mgrid">${tiles.map((x, k) => `<button class="mc ${x.en ? 'en' : ''}" data-k="${k}" style="animation-delay:${k * .03}s">${esc(x.x)}</button>`).join('')}</div>`), now = () => (performance.now() - t0) / 1000 + pen;
  const id = setInterval(() => { const x = $('#mt'); if (x) x.textContent = now().toFixed(1) }, 100); R.off.push(() => clearInterval(id));
  el.onclick = e => { const b = e.target.closest('.mc'); if (!b || busy || b.classList.contains('gone')) return; sfx('tap');
    if (sel === b) { b.classList.remove('sel'); sel = null; return } if (!sel) { sel = b; b.classList.add('sel'); return }
    const a = sel, x = tiles[+a.dataset.k], y = tiles[+b.dataset.k]; sel = null; a.classList.remove('sel');
    if (x.i === y.i) { const w = P[x.i]; score(!miss[x.i], wordQ(w, 'tm')); a.classList.add('gone'); b.classList.add('gone'); sfx('ok', done); const p = b.getBoundingClientRect(); burst(p.left + p.width / 2, p.top + p.height / 2, 22); if (++done === P.length) { const v = Math.round(now() * 10) / 10; later(() => finish(m, { value: P.length === 6 ? v : null, better: 'min', big: v.toFixed(1) + 's', line: pen ? `đã tính ${pen} giây phạt` : 'không sai lần nào', win: undefined }), 500) } }
    else { pen++; miss[x.i] = miss[y.i] = 1; busy = true; [a, b].forEach(z => z.classList.add('no')); sfx('no'); fly('+1s', b, '#ff8a7e'); setTimeout(() => { [a, b].forEach(z => z.classList.remove('no')); busy = false }, 420) } };
}

/* ---------- khung vẽ cho 2 trò không gian ---------- */
function space(bottom, hud) {
  const b = $('#ab', box); b.innerHTML = `<div class="cwrap"><canvas></canvas><div class="chud">${hud}</div><div class="cmiss" hidden></div><div class="cbot">${bottom}</div></div>`;
  const cv = $('canvas', b), x = cv.getContext('2d'), s = { cv, x, w: 0, h: 0, parts: [], beams: [], stars: Array.from({ length: 90 }, () => [Math.random(), Math.random(), Math.random() * 1.6 + .4]) }, r = R;
  const fit = () => { const d = Math.min(2, devicePixelRatio || 1), q = cv.getBoundingClientRect(); s.w = q.width; s.h = q.height; cv.width = q.width * d; cv.height = q.height * d; x.setTransform(d, 0, 0, d, 0, 0) }; fit(); addEventListener('resize', fit); r.off.push(() => removeEventListener('resize', fit));
  s.miss = t => { const e = $('.cmiss', b); if (!e) return; e.textContent = t; e.hidden = false; clearTimeout(s.mt); s.mt = setTimeout(() => e.hidden = true, 2600) };
  s.boom = (px, py, col = '#ffb52e', n = 26) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = 40 + Math.random() * 190; s.parts.push({ x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, c: Math.random() < .5 ? col : '#fff', r: 2 + Math.random() * 3 }) } };
  s.loop = f => { let last = performance.now(); const go = n => { if (!r.on || !cv.isConnected) return; const dt = Math.max(0, Math.min(.05, (n - last) / 1000)) * (TRAM_GAME._.speed || 1); last = n; x.fillStyle = '#070d1a'; x.fillRect(0, 0, s.w, s.h); x.fillStyle = '#cfe0ff'; for (const [a, c, z] of s.stars) { x.globalAlpha = .25 + z * .3; x.fillRect(a * s.w, c * s.h, z, z) } x.globalAlpha = 1;
    f(document.hidden ? 0 : dt, n / 1000);
    s.beams = s.beams.filter(q => (q.l -= dt * 4) > 0); for (const q of s.beams) { x.globalAlpha = q.l; x.strokeStyle = '#b6f03c'; x.lineWidth = 5; x.beginPath(); x.moveTo(q.a, q.b); x.lineTo(q.c, q.d); x.stroke() }
    s.parts = s.parts.filter(p => (p.l -= dt * 1.6) > 0); for (const p of s.parts) { p.x += p.vx * dt; p.y += p.vy * dt; x.globalAlpha = p.l; x.fillStyle = p.c; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill() } x.globalAlpha = 1; requestAnimationFrame(go) }; requestAnimationFrame(go) };
  s.rock = (px, py, rr, rot, col, tail) => { if (tail) { const gr = x.createLinearGradient(px, py - rr * 3.4, px, py); gr.addColorStop(0, 'rgba(255,140,50,0)'); gr.addColorStop(1, 'rgba(255,150,60,.75)'); x.fillStyle = gr; x.beginPath(); x.moveTo(px - rr * .8, py); x.lineTo(px, py - rr * 3.4); x.lineTo(px + rr * .8, py); x.fill() }
    x.save(); x.translate(px, py); x.rotate(rot); x.fillStyle = col; x.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, k = rr * (.84 + (i * 37 % 10) / 32); x[i ? 'lineTo' : 'moveTo'](Math.cos(a) * k, Math.sin(a) * k) } x.fill(); x.fillStyle = 'rgba(0,0,0,.22)'; for (const [a, c, k] of [[-.3, -.2, .22], [.32, .1, .16], [-.05, .42, .14]]) { x.beginPath(); x.arc(a * rr, c * rr, k * rr, 0, 7); x.fill() } x.restore() };
  s.label = (t, px, py, bg = '#fff', fg = '#10151f', size = 17) => { if (t.length > 44) t = t.slice(0, 43) + '…'; x.font = `700 ${size}px "Chakra Petch","Be Vietnam Pro",sans-serif`; const w = x.measureText(t).width + 20, l = Math.max(4, Math.min(s.w - w - 4, px - w / 2)); x.fillStyle = bg; x.beginPath(); x.roundRect(l, py - 15, w, 30, 8); x.fill(); x.fillStyle = fg; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(t, l + 10, py + 1); return w };
  return s;
}

/* ---------- 5. Vệ binh hành tinh (gõ từ) ---------- */
function gravity(c, m) {
  const all = words(c.deck), few = all.filter(w => w.t.length <= 14), pool = few.length >= 8 ? few : all.slice().sort((a, b) => a.t.length - b.t.length).slice(0, 12), GOAL = 24; let q = pool.slice(), M = [], pts = 0, life = 4, n = 0, gone = 0, wait = .5, rot = 0, aim = 0;
  const s = space(`<input id="gi" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ từ tiếng Anh ở đây" aria-label="Gõ từ tiếng Anh"><button class="cta2" id="gs">Bỏ qua từ gần nhất</button>`, `<span id="gp"></span><span id="gl"></span><span id="gh"></span>`), inp = $('#gi'), hud = () => { $('#gp').textContent = pts + ' điểm'; $('#gl').textContent = `Từ ${Math.min(gone, GOAL)}/${GOAL}`; $('#gh').innerHTML = hearts(life, 4) };
  const lv = () => 1 + Math.floor(n / 6), low = () => M.slice().sort((a, b) => b.y - a.y)[0], ending = () => { if (life <= 0 || gone >= GOAL) { const w = life > 0; later(() => finish(m, { value: pts, big: pts, line: w ? 'Hành tinh an toàn!' : 'Lá chắn đã vỡ. Hành tinh cần bạn quay lại.', win: w, chips: [`Đợt ${lv()}`] }), 700); return true } };
  let over = false; const drop = k => { const w = k.w; M = M.filter(z => z !== k); gone++; life--; score(false, wordQ(w, 'mt')); s.miss(`${w.m} = ${w.t}`); sfx('boom'); hud(); over = !!ending() };
  inp.oninput = () => { if (over) return; const v = plain(inp.value), k = v && M.filter(z => plain(z.w.t) === v).sort((a, b) => b.y - a.y)[0]; if (!k) return; inp.value = ''; M = M.filter(z => z !== k); gone++; const d = 60 + Math.round(60 * (1 - k.y / s.h)) + Math.min(R.streak, 8) * 10; pts += d; aim = Math.atan2(k.x - s.w / 2, s.h - 50 - k.y); s.beams.push({ a: s.w / 2, b: s.h - 46, c: k.x, d: k.y, l: 1 }); s.boom(k.x, k.y); sfx('zap'); score(true, wordQ(k.w, 'mt')); sfx('ok', R.streak); hud(); over = !!ending() };
  $('#gs').onclick = () => { const k = low(); if (k && !over) drop(k); inp.focus() }; hud(); inp.focus();
  s.loop(dt => { rot += dt; wait -= dt; if (!over && wait <= 0 && n < GOAL && M.length < 5) { if (!q.length) q = shuf(pool); const w = q.shift(); n++; s.x.font = '700 17px "Chakra Petch"'; const hw = s.x.measureText(w.m).width / 2 + 20; let X = 0; for (let i = 0; i < 12; i++) { X = hw + Math.random() * Math.max(10, s.w - hw * 2); if (M.every(z => z.y > 150 || Math.abs(z.x - X) > 190)) break } M.push({ w, x: X, y: -30, v: (s.h - 90) / ((c.lv === 2 ? 11 : 17) - Math.min(5, lv() * .8)), r: Math.random() * 6 }); wait = Math.max(1.8, (c.lv === 2 ? 3.2 : 4.6) - lv() * .35) }
    const x = s.x, gy = s.h - 34; x.fillStyle = '#1f7a5a'; x.beginPath(); x.ellipse(s.w / 2, s.h + 130, s.w * .8, 175, 0, 0, 7); x.fill(); x.strokeStyle = `rgba(95,224,255,${.15 + life * .18})`; x.lineWidth = 2 + life; x.beginPath(); x.ellipse(s.w / 2, s.h + 130, s.w * .82, 200, 0, Math.PI, 0); x.stroke();
    x.save(); x.translate(s.w / 2, gy); x.rotate(aim); x.fillStyle = '#dfe9f2'; x.fillRect(-7, -38, 14, 38); x.restore(); x.fillStyle = '#33475c'; x.beginPath(); x.arc(s.w / 2, gy, 22, Math.PI, 0); x.fill();
    for (const k of M.slice()) { if (!over) k.y += k.v * dt; s.rock(k.x, k.y, 24, k.r + rot * .6, '#9a6a52', true); const hint = k.y > s.h * .5 ? `  (${k.w.t[0]}…, ${k.w.t.length} chữ)` : ''; s.label(k.w.m + hint, k.x, k.y + 42, hint ? '#ffd257' : '#fff'); if (k.y > s.h - 78 && !over) { s.boom(k.x, k.y, '#ff5a4d', 40); drop(k) } } });
}

/* ---------- 6. Bắn thiên thạch (bấm chọn) ---------- */
function blast(c, m) {
  const list = words(c.deck), hard = c.lv === 2; let qi = 0, cur = null, M = [], pts = 0, aim = 0, lock = false, rot = 0;
  const s = space(`<div class="pr" id="bp"></div>`, `<span id="gp"></span><span id="gc"></span><span id="gt"></span>`), hud = () => { $('#gp').textContent = pts + ' điểm'; $('#gc').textContent = R.streak > 1 ? 'Combo x' + R.streak : '' };
  const next = () => { cur = list[qi++ % list.length]; lock = false; const o = shuf([cur, ...shuf(CARDS.filter(x => x.t !== cur.t && x.m !== cur.m && inDeck(x, c.deck === 'all' ? 'all' : cur.my ? 'mine' : cur.d))).slice(0, hard ? 5 : 4)]), cols = 3; $('#bp').textContent = cur.m;
    M = o.map((w, i) => { const v = 26 + Math.random() * 34 + (hard ? 24 : 0), a = Math.random() * 6.283; return { w, x: s.w * ((i % cols) + .5) / cols, y: s.h * (Math.floor(i / cols) ? .52 : .24), vx: Math.cos(a) * v, vy: Math.sin(a) * v * .6, r: Math.random() * 6, c: pick(['#8a6f5c', '#6f7f94', '#9a5f4a', '#5f7a6c']) } }) };
  const ck = clock(75, t => { const e = $('#gt'); if (e) { e.textContent = Math.ceil(t) + ' giây'; e.style.color = t < 10 ? '#ff8a7e' : '' } if (t < 5.05 && t % 1 < .1) sfx('tick') }, () => { lock = true; finish(m, { value: pts, big: pts, line: 'điểm trong 75 giây', win: undefined }) });
  s.cv.onpointerdown = e => { if (lock) return; const b = s.cv.getBoundingClientRect(), px = e.clientX - b.left, py = e.clientY - b.top, k = M.map(z => [Math.hypot(z.x - px, (z.y + 16 - py) * .9), z]).sort((a, d) => a[0] - d[0])[0]; if (!k || k[0] > 78) return; const z = k[1]; aim = Math.atan2(z.x - s.w / 2, s.h - 20 - z.y); s.beams.push({ a: s.w / 2, b: s.h - 24, c: z.x, d: z.y, l: 1 }); sfx('zap');
    if (z.w === cur) { lock = true; if (!cur.missed) score(true, wordQ(cur, 'mt')); const d = 100 + Math.min(10, R.streak) * 20; pts += d; s.boom(z.x, z.y, '#ffd257', 40); sfx('ok', R.streak); fly('+' + d, { getBoundingClientRect: () => ({ left: b.left + z.x, top: b.top + z.y, width: 0, height: 0 }) }); M = M.filter(q => q !== z); hud(); later(next, 420) }
    else { score(false, wordQ(cur, 'mt')); pts = Math.max(0, pts - 50); s.boom(z.x, z.y, '#ff5a4d', 14); sfx('no'); s.miss(`${z.w.t} = ${z.w.m}`); M = M.filter(q => q !== z); hud() } };
  hud(); next();
  s.loop(dt => { rot += dt; const x = s.x; for (const k of M) { k.x += k.vx * dt; k.y += k.vy * dt; if (k.x < 80 || k.x > s.w - 80) { k.vx *= -1; k.x = Math.max(80, Math.min(s.w - 80, k.x)) } if (k.y < 80 || k.y > s.h - 130) { k.vy *= -1; k.y = Math.max(80, Math.min(s.h - 130, k.y)) } }
    for (let i = 0; i < M.length; i++) for (let j = i + 1; j < M.length; j++) { const a = M[i], b = M[j], dx = b.x - a.x || 1, dy = b.y - a.y || 1; if (Math.abs(dx) < 150 && Math.abs(dy) < 84) { a.x -= Math.sign(dx) * 46 * dt; b.x += Math.sign(dx) * 46 * dt; a.y -= Math.sign(dy) * 46 * dt; b.y += Math.sign(dy) * 46 * dt } }
    for (const k of M) { s.rock(k.x, k.y, 32, k.r + rot * .4, k.c); s.label(k.w.t, k.x, k.y + 46) }
    x.save(); x.translate(s.w / 2, s.h - 14); x.rotate(aim); x.fillStyle = '#ff5a4d'; x.beginPath(); x.moveTo(-28, 10); x.lineTo(0, -16); x.lineTo(28, 10); x.fill(); x.fillStyle = '#f7fbff'; x.beginPath(); x.moveTo(0, -44); x.quadraticCurveTo(18, -20, 14, 14); x.lineTo(-14, 14); x.quadraticCurveTo(-18, -20, 0, -44); x.fill(); x.fillStyle = '#4fd0ff'; x.beginPath(); x.arc(0, -14, 6, 0, 7); x.fill(); x.restore() });
}

/* ---------- 7. Lò luyện từ ---------- */
function forge(c, m) {
  const L = words(c.deck).slice(0, 7).map(w => ({ w, s: 0 })), t0 = Date.now(); let cur = null, turns = 0;
  const cells = () => `<div class="cells">${L.map(x => `<i style="--p:${x.s * 50}%"></i>`).join('')}</div>`;
  const next = () => { const left = L.filter(x => x.s < 2); if (!left.length) return finish(m, { value: known(), big: `${L.length}/${L.length}`, line: `Luyện xong ${L.length} từ sau ${turns} lượt. Bạn đã thuộc ${known()}/${live().length} từ.`, chips: [Math.round((Date.now() - t0) / 1000) + ' giây'] });
    const ch = left.length > 1 ? left.filter(x => x !== cur) : left; ch.sort((a, b) => a.s - b.s || Math.random() - .5); cur = Math.random() < .7 ? ch[0] : pick(ch); turns++; const w = cur.w;
    if (!cur.s) { body(cells() + '<div id="qz"></div>', true); ask($('#qz'), wordQ(w, pick(['tm', 'ex'])), { time: 0, done: ok => { cur.s = ok ? 1 : 0; T.say(w.t, 'en') } }).next = next; return }
    const el = body(`${cells()}<p class="gsub">Gõ từ tiếng Anh có nghĩa này</p><div class="gq">${esc(w.m)}</div><p class="gsub">${esc(blank(w))}</p><input class="typein" id="ty" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gõ từ tiếng Anh" placeholder="${w.t[0]}…"><div class="row" style="justify-content:center"><button class="cta" id="tk">Kiểm tra</button><button class="cta2" id="tn">Không nhớ</button></div><div class="fbz"></div>`, true), i = $('#ty', el); i.focus();
    let over = false; const chk = v => { if (over) return; over = true; i.disabled = $('#tk').disabled = $('#tn').disabled = true; const ok = plain(v) === plain(w.t); score(ok, wordQ(w, 'mt')); cur.s = ok ? 2 : 0; $('.cells', el).outerHTML = cells(); sfx(ok ? 'ok' : 'no', R.streak); if (ok) burst(innerWidth / 2, innerHeight / 2, 30); T.say(w.t, 'en');
      $('.fbz', el).innerHTML = `<div class="gfb ${ok ? 'ok' : 'no'}"><div><b>${ok ? 'Chuẩn từng chữ!' : 'Đáp án: ' + esc(w.t)}</b><p>${esc(full(w))}</p></div><button class="cta">Tiếp</button></div>`; let go = false; const nx = () => { if (!go) { go = true; u(); next() } }; $('.gfb button', el).onclick = nx; let u = () => {}; later(() => { u = onKey(e => { if (e.key === 'Enter') { e.preventDefault(); nx() } }) }, 150); if (ok) later(nx, 2000) };
    $('#tk').onclick = () => i.value.trim() && chk(i.value); $('#tn').onclick = () => chk(''); i.onkeydown = e => { if (e.key === 'Enter' && i.value.trim()) { e.preventDefault(); e.stopPropagation(); chk(i.value) } } };
  next();
}

/* ---------- 8. Thẻ lật ---------- */
function flash(c, m) {
  let Q = words(c.deck).slice(0, 12), n = Q.length, know = 0, again = [], round = 1, lock = false;
  const show = () => { if (!Q.length) { if (again.length && round < 3) { Q = again; again = []; round++; T.toast('Ôn lại các thẻ chưa nhớ') } else return finish(m, { value: know, big: `${know}/${n}`, line: 'thẻ đã nhớ' }) } lock = false;
    const w = Q[0], el = body(`<div class="ghud"><span>Còn ${Q.length} thẻ</span><span>Đã nhớ <span class="num">${know}</span>/${n}</span></div><div class="f3" id="f3"><button aria-label="Lật thẻ"><span class="fc">${esc(w.t)}<small>Bấm hoặc nhấn phím cách để lật</small></span><span class="fc bk">${esc(w.m)}<small>${esc(full(w))}</small></span></button></div><div class="row" style="justify-content:center"><button class="cta2" id="fs">Nghe đọc</button><button class="cta2" id="fn">Chưa nhớ</button><button class="cta" id="fy">Đã nhớ</button></div><p class="gsub" style="margin-top:14px">Phím mũi tên trái: chưa nhớ. Mũi tên phải: đã nhớ.</p>`, true);
    const b = $('.f3 button', el); b.onclick = () => { b.classList.toggle('fl'); sfx('tap') }; $('#fs').onclick = () => T.say(w.t, 'en'); $('#fn').onclick = () => ans(false); $('#fy').onclick = () => ans(true) };
  const ans = ok => { if (lock || !Q.length) return; lock = true; const w = Q.shift(); if (round === 1 || !ok) score(ok, wordQ(w, 'mt')); if (ok) know++; else again.push(w); sfx(ok ? 'ok' : 'no', R.streak); $('#f3').classList.add(ok ? 'outR' : 'outL'); later(show, 280) };
  onKey(e => { if (e.key === ' ' ) { const b = $('.f3 button'); if (b) { e.preventDefault(); b.classList.toggle('fl'); sfx('tap') } } else if (e.key === 'ArrowRight') ans(true); else if (e.key === 'ArrowLeft') ans(false) });
  show();
}

const pt = v => v + ' điểm';
const GAMES = [
  { id: 'arena', name: 'Đấu trường', tag: 'Đua điểm với 4 máy, có quyền trợ giúp', how: '10 câu, trả lời càng nhanh điểm càng cao. Đúng 3 câu liền được thêm một quyền trợ giúp. Bốn đối thủ là máy, xem bạn đứng hạng mấy.', src: 1, lv: 1, fmt: pt, play: arena },
  { id: 'boss', name: 'Đánh trùm', tag: 'Trả lời đúng để ra đòn, đủ chuỗi là chí mạng', how: 'Mỗi câu đúng là một đòn đánh, đúng 3 câu liền thì thành đòn chí mạng. Sai thì trùm đánh trả. Bạn có 4 mạng.', src: 1, lv: 1, fmt: pt, play: boss, extra: (c, pl) => { c.boss = Math.min(c.boss || 0, g().bossTop || 0); return `<h3>Chọn trùm</h3>${pl('boss', BOSS.map((b, i) => [i, b[1] + (i > (g().bossTop || 0) ? ' (khóa)' : ''), i > (g().bossTop || 0)]))}` } },
  { id: 'board', name: 'Ô số bí ẩn', tag: 'Chia đội chơi cả lớp, có ô quà và ô bom', how: 'Các đội lần lượt mở ô số. Có ô là câu hỏi, có ô là quà, bom, đạo chích hay hoán đổi điểm. Chơi một mình thì đấu với máy, còn lên lớp thì chia 2 đến 4 đội.', src: 1, def: { teams: 1, size: 20, clock: 0 }, lv: 0, fmt: pt, play: board, extra: (c, pl) => `<h3>Số đội</h3>${pl('teams', [[1, 'Đấu với máy'], [2, '2 đội'], [3, '3 đội'], [4, '4 đội']])}${c.teams > 1 ? `<div class="tname">${Array.from({ length: c.teams }, (_, i) => `<input data-team="${i}" maxlength="24" placeholder="Đội ${i + 1}" aria-label="Tên đội ${i + 1}" value="${esc((c.names || [])[i] || '')}">`).join('')}</div>` : ''}<h3>Số ô</h3>${pl('size', [[10, '10 ô'], [20, '20 ô'], [30, '30 ô']])}<h3>Giới hạn thời gian</h3>${pl('clock', [[0, 'Không'], [1, 'Có']])}` },
  { id: 'match', name: 'Ghép thẻ siêu tốc', tag: 'Ghép 6 cặp từ và nghĩa, phá kỷ lục giây', how: 'Bấm một từ rồi bấm nghĩa của nó để hai thẻ biến mất. Xong 6 cặp càng nhanh càng tốt.', fmt: v => v.toFixed(1) + ' giây', play: match },
  { id: 'gravity', name: 'Vệ binh hành tinh', tag: 'Gõ từ trước khi thiên thạch rơi tới đất', how: 'Thiên thạch mang nghĩa tiếng Việt rơi xuống. Gõ đúng từ tiếng Anh là bắn nổ, không cần bấm Enter. Rơi quá nửa đường thì có gợi ý chữ đầu.', lv: 1, fmt: pt, play: gravity },
  { id: 'blast', name: 'Bắn thiên thạch', tag: '75 giây ngắm bắn đúng từ, giữ combo', how: 'Đọc nghĩa ở dưới, bấm vào thiên thạch mang đúng từ tiếng Anh. Bắn đúng liên tiếp thì điểm mỗi phát tăng dần.', lv: 1, fmt: pt, play: blast },
  { id: 'learn', name: 'Lò luyện từ', tag: 'Nhận mặt rồi tự gõ, tới khi thuộc 7 từ', how: 'Mỗi ván 7 từ. Mỗi từ phải chọn đúng nghĩa rồi gõ đúng chính tả thì mới xong. Từ bạn hay sai sẽ được đưa ra trước.', fmt: v => v + ' từ đã thuộc', play: forge },
  { id: 'flash', name: 'Thẻ lật', tag: '12 thẻ, thẻ nào chưa nhớ sẽ quay lại', how: 'Nhìn từ, nhớ nghĩa trong đầu rồi lật thẻ xem đúng không. Thẻ chưa nhớ sẽ quay lại ở vòng sau.', fmt: v => v + ' thẻ', play: flash }];

/* ---------- trang chủ ---------- */
const SKINS = [['mach', 'Mạch điện', '#0d1312', '#b6f03c'], ['bien', 'Đại dương', '#0d2a4a', '#4fd0ff'], ['hophach', 'Hổ phách', '#33240b', '#ffb52e'], ['ngay', 'Ban ngày', '#f1f5f7', '#12374a'], ['cachua', 'Cà chua', '#c93a31', '#ffc83d']];
const skin = () => { document.documentElement.dataset.skin = g().skin || 'mach' };
function home() {
  const G = g(), q = G.quest, Q = todayQ();
  $('#skins').innerHTML = `<button class="ghost" data-mute>${G.mute ? 'Bật tiếng' : 'Tắt tiếng'}</button>${SKINS.map(s => `<button class="sw ${(G.skin || 'mach') === s[0] ? 'on' : ''}" data-skin-set="${s[0]}" title="Giao diện ${s[1]}" aria-label="Giao diện ${s[1]}" style="--c1:${s[2]};--c2:${s[3]}"></button>`).join('')}`;
  $('#quests').innerHTML = Q.map(x => { const v = Math.min(x.n, q.p[x.k] || 0), d = v >= x.n; return `<div class="quest ${d ? 'done' : ''}"><b>${x.t}</b><span>${d ? 'Đã xong, +15 XP' : `${v}/${x.n} · thưởng 15 XP`}</span><div class="qb"><i style="width:${v / x.n * 100}%"></i></div></div>` }).join('');
  $('#games').innerHTML = GAMES.map(m => `<button class="gtile" data-game="${m.id}"><span class="art">${A.covers[m.id]}</span><span class="tx"><strong>${m.name}</strong><small>${m.tag}</small><em>${G.best[m.id] != null ? 'Kỷ lục: ' + m.fmt(G.best[m.id]) : 'Chưa chơi'}</em></span></button>`).join('');
  $('#bkh').textContent = `${live().length} từ, collocation, phrasal verb và idiom, chia ${DECKS.filter(d => !d.big && !d.my).length} chủ đề. Xem, nghe rồi chơi theo chủ đề.`;
  $('#words').textContent = `Đã thuộc ${known()}/${live().length} từ.`; $('#myn').textContent = G.mine.length ? `Bạn đã thêm ${G.mine.length} từ. Bấm để thêm, sửa hoặc chơi riêng.` : 'Gõ từng từ hoặc dán cả danh sách, rồi chơi mọi trò với chính những từ đó.';
  $('#badges').innerHTML = BADGES.map(b => `<div class="badge ${G.badges[b[0]] ? '' : 'off'}">${A.badge(b[1], b[2])}<span><b>${b[3]}</b>${b[4]}</span></div>`).join('');
}
document.addEventListener('click', e => {
  const s = e.target.closest('[data-skin-set]'), m = e.target.closest('[data-game]');
  if (e.target.closest('[data-mine]')) openMine(); else if (e.target.closest('[data-book]')) openBook(); else if (s) { g().skin = s.dataset.skinSet; T.mark(); T.flush(); skin(); home() } else if (m) open(m.dataset.game); else if (e.target.closest('[data-mute]')) { g().mute = !g().mute; T.mark(); home() }
});
/* ---------- Kho từ: xem, nghe, đánh dấu và ôn theo chủ đề ---------- */
const GROUP = [['q', 'Từ trong Quizlet của tôi'], ['a', 'Từ vựng band 5.0 đến 6.0'], ['b', 'Từ vựng band 6.0 đến 7.0'], ['c', 'Collocation và cụm từ'], ['p', 'Phrasal verb'], ['i', 'Idiom'], ['o', 'Từ theo bài học trong app']];
const done2 = id => { const v = g().vocab, L = CARDS.filter(c => inDeck(c, id)); return [L.filter(c => (v[c.t] || 0) >= 2).length, L.length] };
// chọn bộ từ: nút cho nhóm lớn, danh sách thả xuống cho từng chủ đề
function deckPick(cur, attr) {
  const big = [['all', 'Tất cả ' + live().length + ' từ'], ...DECKS.filter(d => d.big).map(d => [d.id, d.name, d.n < 4 ? ' (cần 4 từ)' : ''])], sub = DECKS.filter(d => !d.big), on = sub.some(d => d.id === cur);
  const opt = d => { const [k, n] = done2(d.id); return `<option value="${esc(d.id)}" ${d.id === cur ? 'selected' : ''} ${d.n < 4 ? 'disabled' : ''}>${esc(d.name)} (thuộc ${k}/${n})</option>` };
  return `<div class="pills">${big.map(([v, l, x]) => `<button type="button" class="pill ${cur === v ? 'on' : ''}" data-${attr}="deck" data-v="${esc(v)}" ${x ? 'disabled' : ''}>${esc(l)}${x || ''}</button>`).join('')}</div>
  <label class="topic ${on ? 'on' : ''}">Hoặc một chủ đề<select data-topic><option value="">Chọn chủ đề</option>${sub.some(d => d.my) ? `<optgroup label="Từ của tôi">${sub.filter(d => d.my).map(opt).join('')}</optgroup>` : ''}${GROUP.map(([k, l]) => `<optgroup label="${l}">${sub.filter(d => d.g === k).map(opt).join('')}</optgroup>`).join('')}</select></label>`;
}
let bkDeck = '', bkFind = '', bkOnly = false;
function openBook() {
  T.ensureAC(); stopRun();
  if (!box) { box = document.createElement('div'); box.id = 'arcade'; box.setAttribute('role', 'dialog'); document.body.append(box) }
  box.innerHTML = `<div class="abar"><b>Kho từ</b><span id="amini"></span><button data-g="exit">Đóng</button></div><div class="abody" id="ab"></div>`; document.body.style.overflow = 'hidden'; drawBook();
}
function drawBook() {
  if (!bkDeck || (bkDeck !== 'all' && !DECKS.some(d => d.id === bkDeck))) bkDeck = 'q1';
  const [k, n] = done2(bkDeck), el = body(`<h2>Kho từ</h2><p class="muted">Bấm vào từ để nghe. Bấm "Đã thuộc" thì các trò chơi sẽ ưu tiên những từ còn lại.</p>${deckPick(bkDeck, 'bk')}
  <h3>Chơi bộ này</h3><div class="row">${GAMES.map(x => `<button class="cta2" data-play="${x.id}" ${n < 4 ? 'disabled' : ''}>${x.name}</button>`).join('')}</div>
  <div class="row" style="justify-content:space-between;margin-top:26px"><h3 id="bkn" style="margin:0"></h3><span class="row"><button class="pill ${bkOnly ? 'on' : ''}" data-only>Chỉ hiện từ chưa thuộc</button><input id="myq" placeholder="Tìm trong bộ này" aria-label="Tìm trong bộ này" value="${esc(bkFind)}"></span></div><ul class="mylist" id="mylist"></ul>`);
  listBook(); $('#myq', el).oninput = e => { bkFind = e.target.value; listBook() };
  el.onchange = e => { if (e.target.matches('[data-topic]') && e.target.value) { bkDeck = e.target.value; drawBook() } };
  el.onclick = e => { const b = e.target.closest('[data-bk],[data-play],[data-only],[data-say],[data-know]'); if (!b) return; const D = b.dataset;
    if (D.bk) { bkDeck = D.v; drawBook() } else if ('only' in D) { bkOnly = !bkOnly; b.classList.toggle('on', bkOnly); listBook() } else if (D.say) T.say(D.say, 'en');
    else if (D.know) { const v = g().vocab; v[D.know] = (v[D.know] || 0) >= 2 ? 0 : 2; T.mark(); T.flush(); sfx('tap'); const y = $('#ab').scrollTop; listBook(); $('#ab').scrollTop = y }
    else { const G = g(); G.cfg[D.play] = Object.assign({}, G.cfg[D.play], { src: 'voc', deck: bkDeck }); T.mark(); open(D.play) } };
}
function listBook() {
  const v = g().vocab, f = plain(bkFind), A = CARDS.filter(c => inDeck(c, bkDeck)), [k, n] = done2(bkDeck), L = A.filter(c => (!f || plain(c.t + ' ' + c.m).includes(f)) && (!bkOnly || (v[c.t] || 0) < 2)), M = 150;
  $('#bkn').textContent = `Đã thuộc ${k}/${n} từ`;
  $('#mylist').innerHTML = L.slice(0, M).map(c => `<li><span><button class="wsay" data-say="${esc(c.t)}" aria-label="Nghe ${esc(c.t)}">${esc(c.t)}</button> ${esc(c.m)}${c.ex ? `<br><span class="muted">${full(c).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>` : ''}</span><span class="acts"><button data-know="${esc(c.t)}" class="${(v[c.t] || 0) >= 2 ? 'ok' : ''}">${(v[c.t] || 0) >= 2 ? 'Đã thuộc' : 'Chưa thuộc'}</button></span></li>`).join('') + (L.length > M ? `<li class="muted">Còn ${L.length - M} từ nữa. Chọn một chủ đề hoặc gõ vào ô tìm để thấy.</li>` : L.length ? '' : '<li class="muted">Không có từ nào khớp.</li>');
}
/* ---------- Từ của tôi: người học tự thêm từ, lưu trong S.game.mine ---------- */
const MY = 'Từ của tôi', SEP = [/\t+/, /\s*\|\s*/, /\s+=\s+|=/, /\s+[-–—]\s+/, /\s*:\s+/];
const clean = s => String(s || '').replace(/\s+/g, ' ').trim();
// tự đánh dấu từ trong câu ví dụ để làm câu điền chỗ trống
function brace(t, ex) { ex = clean(ex); if (!ex || /\{.+?\}/.test(ex)) return ex; const i = ex.toLowerCase().indexOf(t.toLowerCase()); return i < 0 ? ex : ex.slice(0, i) + '{' + ex.slice(i, i + t.length) + '}' + ex.slice(i + t.length) }
function parseList(txt) {
  const ok = [], bad = [];
  for (const raw of String(txt).split(/\r?\n/)) { const l = raw.replace(/^\s*(\d+[.)]|[-*•])\s+/, ''); if (!l.trim()) continue; let p = null; for (const s of SEP) { const a = l.split(s).map(clean); if (a.length > 1 && a[0] && a[1]) { p = a; break } } if (p) ok.push([p[0], p[1], p.slice(2).join(' ')]); else bad.push(raw) }
  return { ok, bad };
}
function putWord(t, m, ex, set) { // trả về 'new' | 'upd' | ''
  t = clean(t).slice(0, 60); m = clean(m).slice(0, 120); ex = brace(t, String(ex || '').slice(0, 300)); set = clean(set).slice(0, 40) || MY; if (!plain(t) || !m) return '';
  const M = g().mine, o = M.find(w => plain(w.t) === plain(t)); if (o) { Object.assign(o, { t, m, s: set }); if (ex) o.ex = ex; return 'upd' } M.push({ t, m, ex, s: set }); return 'new';
}
let mySet = '', myEdit = null, myFind = '';
function openMine() {
  T.ensureAC(); stopRun();
  if (!box) { box = document.createElement('div'); box.id = 'arcade'; box.setAttribute('role', 'dialog'); document.body.append(box) }
  box.innerHTML = `<div class="abar"><b>${MY}</b><span id="amini"></span><button data-g="exit">Đóng</button></div><div class="abody" id="ab"></div>`; document.body.style.overflow = 'hidden'; drawMine();
}
function drawMine(msg = '', left = '') {
  const M = g().mine, sets = [...new Set(M.map(w => w.s))], e = myEdit && M.find(w => w.t === myEdit) || null; if (!sets.includes(mySet)) mySet = '';
  const el = body(`<h2>${MY}</h2><p class="muted">Từ bạn thêm ở đây vào được tất cả các trò trong Phòng game và được lưu trên máy này.</p>
  <div class="mycols"><form id="mf" class="mybox"><h3>${e ? 'Sửa từ' : 'Thêm từng từ'}</h3>
    <label>Từ tiếng Anh<input name="t" maxlength="60" required autocomplete="off" spellcheck="false" value="${esc(e ? e.t : '')}" placeholder="reluctant"></label>
    <label>Nghĩa<input name="m" maxlength="120" required autocomplete="off" value="${esc(e ? e.m : '')}" placeholder="miễn cưỡng, ngần ngại"></label>
    <label>Câu ví dụ (không bắt buộc)<input name="ex" maxlength="300" autocomplete="off" value="${esc(e ? e.ex.replace(/[{}]/g, '') : '')}" placeholder="She was reluctant to speak."></label>
    <label>Bộ từ<input name="s" maxlength="40" list="mysets" autocomplete="off" value="${esc(e ? e.s : mySet || MY)}"></label><datalist id="mysets">${sets.map(s => `<option value="${esc(s)}">`).join('')}</datalist>
    <div class="row"><button class="cta">${e ? 'Lưu' : 'Thêm từ'}</button>${e ? '<button type="button" class="cta2" data-my="cancel">Thôi</button>' : ''}</div></form>
  <form id="ml" class="mybox"><h3>Dán cả danh sách</h3><p class="muted">Mỗi dòng một từ, dạng <b>từ - nghĩa</b> hoặc <b>từ - nghĩa - câu ví dụ</b>. Chép thẳng từ Excel, Word hay Quizlet cũng được.</p>
    <textarea name="txt" aria-label="Danh sách từ" placeholder="reluctant - miễn cưỡng&#10;look forward to - mong chờ - I look forward to seeing you.">${esc(left)}</textarea>
    <label>Cho vào bộ<input name="s" maxlength="40" list="mysets" autocomplete="off" value="${esc(mySet || MY)}" placeholder="Unit 5 lớp 7"></label>
    <div class="row"><button class="cta">Thêm cả danh sách</button></div></form></div>
  <p id="mymsg" role="status">${esc(msg)}</p>
  ${M.length ? `<h3>Chơi ngay</h3><div class="pills">${pillsOf(sets)}</div><div class="row" style="margin-top:12px">${GAMES.map(x => `<button class="cta2" data-play="${x.id}" ${cardsIn(mySet).length < 4 ? 'disabled' : ''}>${x.name}</button>`).join('')}</div>${cardsIn(mySet).length < 4 ? '<p class="muted">Cần ít nhất 4 từ mới chơi được bộ này.</p>' : ''}
  <div class="row" style="justify-content:space-between;margin-top:28px"><h3 style="margin:0">${cardsIn(mySet).length} từ${mySet ? ' trong bộ ' + esc(mySet) : ''}</h3><input id="myq" placeholder="Tìm từ" aria-label="Tìm từ" value="${esc(myFind)}"></div><ul class="mylist" id="mylist"></ul>` : '<p class="muted">Chưa có từ nào. Thêm 4 từ là chơi được.</p>'}`);
  listMine();
  $('#mf', el).onsubmit = ev => { ev.preventDefault(); const f = new FormData(ev.target), t = clean(f.get('t')), old = e && plain(t) !== plain(e.t) ? e : null; const r = putWord(t, f.get('m'), f.get('ex'), f.get('s')); if (!r) return drawMine('Cần có cả từ và nghĩa.');
    if (e && !clean(f.get('ex'))) { const o = g().mine.find(w => plain(w.t) === plain(t)); if (o) o.ex = '' } if (old) g().mine = g().mine.filter(w => w !== old); mySet = mySet && clean(f.get('s')); myEdit = null; saveMine(); sfx('card'); drawMine(e ? `Đã sửa "${t}".` : r === 'new' ? `Đã thêm "${t}".` : `Từ "${t}" có sẵn rồi, đã cập nhật nghĩa mới.`); $('#mf [name=t]').focus() };
  $('#ml', el).onsubmit = ev => { ev.preventDefault(); const f = new FormData(ev.target), p = parseList(f.get('txt')), n = { new: 0, upd: 0 }; if (!p.ok.length) return drawMine(p.bad.length ? 'Chưa tách được dòng nào. Mỗi dòng cần có dấu gạch ngang giữa từ và nghĩa, có khoảng trắng hai bên.' : 'Ô danh sách đang trống.', f.get('txt'));
    for (const [t, m, x] of p.ok) { const r = putWord(t, m, x, f.get('s')); if (r) n[r]++ } mySet = clean(f.get('s')) || MY; myEdit = null; saveMine(); sfx('win'); drawMine(`Đã thêm ${n.new} từ${n.upd ? `, cập nhật ${n.upd} từ có sẵn` : ''}.${p.bad.length ? ` Còn ${p.bad.length} dòng chưa tách được, để lại trong ô để bạn sửa.` : ''}`, p.bad.join('\n')) };
  const q = $('#myq', el); if (q) q.oninput = () => { myFind = q.value; listMine() };
  el.onclick = ev => { const b = ev.target.closest('[data-my],[data-play],[data-myset]'); if (!b) return;
    if (b.dataset.play) { const id = b.dataset.play, G = g(); G.cfg[id] = Object.assign({}, G.cfg[id], { src: 'voc', deck: mySet && cardsIn(mySet).length < G.mine.length ? 'my:' + mySet : 'mine' }); T.mark(); open(id); return }
    if ('myset' in b.dataset) { mySet = b.dataset.myset; return drawMine() } const a = b.dataset.my, w = b.dataset.w;
    if (a === 'cancel') { myEdit = null; drawMine() } else if (a === 'say') T.say(w, 'en'); else if (a === 'edit') { myEdit = w; drawMine(); $('#mf [name=t]').focus() }
    else if (a === 'del') { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Xóa thật?'; return } g().mine = g().mine.filter(x => x.t !== w); if (myEdit === w) myEdit = null; saveMine(); const y = $('#ab').scrollTop; drawMine(`Đã xóa "${w}".`); $('#ab').scrollTop = y } };
}
const pillsOf = sets => [['', 'Tất cả từ của tôi'], ...sets.map(s => [s, s])].map(([v, l]) => `<button type="button" class="pill ${mySet === v ? 'on' : ''}" data-myset="${esc(v)}">${esc(l)} (${cardsIn(v).length})</button>`).join('');
const cardsIn = s => g().mine.filter(w => !s || w.s === s);
function listMine() { const u = $('#mylist'); if (!u) return; const f = plain(myFind), v = g().vocab, L = cardsIn(mySet).filter(w => !f || plain(w.t + ' ' + w.m).includes(f)).slice().reverse();
  u.innerHTML = L.slice(0, 200).map(w => `<li><span><b>${esc(w.t)}</b> ${esc(w.m)}${(v[w.t] || 0) >= 2 ? ' <em>đã thuộc</em>' : ''}${w.ex ? `<br><span class="muted">${esc(w.ex.replace(/[{}]/g, ''))}</span>` : ''}</span><span class="acts"><button data-my="say" data-w="${esc(w.t)}">Nghe</button><button data-my="edit" data-w="${esc(w.t)}">Sửa</button><button data-my="del" data-w="${esc(w.t)}">Xóa</button></span></li>`).join('') + (L.length > 200 ? `<li class="muted">Còn ${L.length - 200} từ nữa, gõ vào ô tìm để thấy.</li>` : '') }
function saveMine() { rebuild(); T.mark(); T.flush() }
skin(); rebuild();
window.TRAM_GAME = { event, home, open, close, sfx, burst, confetti, fly, levelUp, lvl, GAMES, BOSS, muted: () => !!g().mute, _: { ask, source, wordQ, words, bankQ, CARDS, parseList, openMine, openBook, DECKS, inDeck, get R() { return R } } };
T.renderHome();
})();
