'use strict';
// Hình trong đề: biểu đồ, quy trình, bản đồ. Trả về chuỗi HTML, chữ chỉ lấy từ file đề của app.
const Hinh = (() => {
  const mau = (i) => `var(--c${i + 1})`, e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const chuGiai = (ten) => `<div class="cg">${ten.map((t, i) => `<span><i style="background:${mau(i)}"></i>${e(t)}</span>`).join('')}</div>`;
  const tron = (m) => { const b = m > 40 ? 10 : m > 20 ? 5 : 2; return [Math.ceil((m + 0.1) / b) * b, b]; };
  function khung(max, b, W, H, L, B) {
    let s = ''; for (let v = 0; v <= max; v += b) { const y = H - B - v / max * (H - B - 12); s += `<line x1="${L}" x2="${W - 8}" y1="${y}" y2="${y}" class="luoi"/><text x="${L - 8}" y="${y + 4}" text-anchor="end">${v}</text>`; } return s;
  }
  function line(h) {
    const W = 640, H = 340, L = 44, B = 34, ten = Object.keys(h.ds), [max, b] = tron(Math.max(...Object.values(h.ds).flat()));
    const X = (i) => L + 14 + i * (W - L - 90) / (h.x.length - 1), Y = (v) => H - B - v / max * (H - B - 12);
    return chuGiai(ten) + `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line graph">${khung(max, b, W, H, L, B)}${h.x.map((t, i) => `<text x="${X(i)}" y="${H - 10}" text-anchor="middle">${t}</text>`).join('')}` +
      ten.map((t, k) => `<polyline points="${h.ds[t].map((v, i) => X(i) + ',' + Y(v)).join(' ')}" fill="none" stroke="${mau(k)}" stroke-width="2.5" stroke-linejoin="round"/>` + h.ds[t].map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="4.5" fill="${mau(k)}" stroke="var(--mat)" stroke-width="2"><title>${e(t)}, ${h.x[i]}: ${v}</title></circle>`).join('') + `<text x="${X(h.x.length - 1) + 12}" y="${Y(h.ds[t].at(-1)) + 4}" class="dam">${e(t)}</text>`).join('') + `</svg><p class="truc">${e(h.y)}</p>` + bangSo([''].concat(h.x), ten.map((t) => [t, ...h.ds[t]]));
  }
  function bar(h) {
    const W = 640, H = 330, L = 44, B = 34, ten = Object.keys(h.ds), [max, b] = tron(Math.max(...Object.values(h.ds).flat())), o = (W - L - 16) / h.x.length, r = Math.min(30, (o - 24) / ten.length);
    const Y = (v) => H - B - v / max * (H - B - 12);
    return chuGiai(ten) + `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart">${khung(max, b, W, H, L, B)}` + h.x.map((t, i) => { const x0 = L + 8 + o * i + (o - r * ten.length) / 2; return `<text x="${L + 8 + o * (i + .5)}" y="${H - 10}" text-anchor="middle">${e(t)}</text>` + ten.map((n, k) => { const v = h.ds[n][i]; return `<rect x="${x0 + k * r + 1}" width="${r - 2}" y="${Y(v)}" height="${H - B - Y(v)}" rx="3" fill="${mau(k)}"><title>${e(n)}, ${e(t)}: ${v}</title></rect><text x="${x0 + k * r + r / 2}" y="${Y(v) - 5}" text-anchor="middle">${v}</text>`; }).join(''); }).join('') + `</svg><p class="truc">${e(h.y)}</p>`;
  }
  function pie(h) {
    const ten = Object.keys(Object.values(h.ds)[0]);
    return chuGiai(ten) + '<div class="banh">' + Object.entries(h.ds).map(([nam, d]) => { let a = -Math.PI / 2; const P = (r, g) => `${110 + r * Math.cos(g)},${110 + r * Math.sin(g)}`;
      return `<figure><figcaption>${nam}</figcaption><svg viewBox="0 0 220 220" role="img" aria-label="Pie chart ${nam}">` + ten.map((t, k) => { const z = a + d[t] / 100 * 2 * Math.PI, g = (a + z) / 2, s = `<path d="M110,110 L${P(100, a)} A100,100 0 ${z - a > Math.PI ? 1 : 0} 1 ${P(100, z)} Z" fill="${mau(k)}" stroke="var(--mat)" stroke-width="2"><title>${e(t)}: ${d[t]}%</title></path><text x="${110 + 66 * Math.cos(g)}" y="${115 + 66 * Math.sin(g)}" text-anchor="middle" class="trong">${d[t]}%</text>`; a = z; return s; }).join('') + '</svg></figure>'; }).join('') + '</div>';
  }
  const bangSo = (dau, hang) => `<details class="so"><summary>Xem số liệu dạng bảng</summary>${bang({ dau, hang })}</details>`;
  const bang = (h) => `<div class="cuon"><table class="bs"><tr>${h.dau.map((x) => `<th>${e(x)}</th>`).join('')}</tr>${h.hang.map((r) => `<tr>${r.map((x, i) => i ? `<td>${x}</td>` : `<th>${e(x)}</th>`).join('')}</tr>`).join('')}</table></div>`;
  const quytrinh = (h) => `<ol class="qt">${h.buoc.map((b, i) => `<li><b>${i + 1}</b>${e(b)}</li>`).join('')}</ol>${h.vong ? `<p class="truc">↺ ${e(h.vong)}</p>` : ''}`;
  const o = (x, y, w, h, t, c = '') => `<g class="${c}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/><text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle">${t}</text></g>`;
  const banMot = (nam, trong) => `<figure><figcaption>Penmoor ${nam}</figcaption><svg viewBox="0 0 400 310" role="img" aria-label="Map of Penmoor ${nam}" class="bd"><rect width="400" height="310" class="dat"/><path d="M0,262 L270,262 L270,232 L400,232 L400,310 L0,310 Z" class="bien"/><path d="M190,0 V215 M0,215 H400" class="duong"/><text x="198" y="16">Main road</text><text x="60" y="296" class="dam">SEA</text><g transform="translate(374,30)"><path d="M0,14 V-10 M-5,-4 L0,-11 L5,-4" class="huong"/><text y="28" text-anchor="middle">N</text></g>${o(20, 232, 190, 28, 'Beach', 'cat')}${o(150, 130, 78, 34, 'Church', 'nha')}${trong}</svg></figure>`;
  const bando = () => '<div class="banh doi">' + banMot('1985', o(20, 24, 140, 90, 'Fields', 'dong') + o(232, 40, 110, 64, 'Houses', 'nha') + o(276, 240, 96, 34, 'Harbour', 'nuoc') + o(290, 176, 92, 32, 'Fish market', 'nha')) +
    banMot('today', o(20, 24, 82, 90, 'Hotel', 'moi') + o(106, 24, 58, 90, 'Car park', 'moi') + o(232, 40, 90, 40, 'Houses', 'nha') + o(232, 84, 110, 32, 'Railway station', 'moi') + o(276, 240, 96, 34, 'Marina', 'nuoc') + o(290, 176, 92, 32, 'Restaurants', 'moi') + '<path d="M4,226 H394" class="loi"/><text x="236" y="250" text-anchor="middle">Path</text>') + '</div>';
  const phong = (x, y, w, h, t, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="phong"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" class="${c || 'chu'}">${t}</text>`;
  const hartwell = () => `<svg viewBox="0 0 420 310" role="img" aria-label="Plan of Hartwell Sports Centre" class="bd mb"><rect x="20" y="20" width="380" height="250" class="nen"/>${phong(20, 20, 95, 110, 'D')}${phong(115, 20, 75, 110, 'E')}${phong(190, 20, 80, 110, 'F')}${phong(270, 20, 70, 110, 'Pool', 'nho')}${phong(340, 20, 60, 110, 'G')}${phong(20, 130, 34, 50, 'H')}${phong(20, 180, 90, 90, 'A')}${phong(110, 180, 80, 90, 'B')}${phong(230, 180, 80, 90, 'Reception', 'nho')}${phong(310, 180, 90, 90, 'C')}<text x="250" y="160" class="nho" text-anchor="middle">Corridor</text><path d="M210,300 V276 M204,283 L210,275 L216,283" class="huong"/><text x="222" y="300" class="nho">Entrance</text></svg>`;
  const ve = { line, bar, pie, bang, quytrinh, bando, hartwell };
  return (h) => typeof h === 'string' ? ve[h]() : ve[h.loai](h);
})();
