/* TAVOLE: sfondo a linee sottili delle pagine generali e delle discipline (idea 1, scelta del docente, 30/12/2026).
   Disegni originali ai margini, come le tavole incise dei vecchi trattati: si tracciano in pochi secondi, poi si muovono piano.
   Pagine: iniziale, Docenti e Studenti (neutro), Matematica, Fisica, Scacchi. Gli indirizzi conservano le loro scene (js/scene.js).
   TAVOLE.html(tema) dà il contenitore, TAVOLE.avvia(radice) lo accende. Con «riduci movimento» il disegno è già finito e fermo. */
window.TAVOLE = (function () {
  const T = Math.PI * 2, { sin, cos, tan, sqrt, abs, min, max, atan2, hypot } = Math, lim = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lis = x => { x = lim(x); return x * x * (3 - 2 * x); }, mix = (a, b, p) => a + (b - a) * p;
  const serie = (a, b, n, f) => Array.from({ length: n + 1 }, (_, i) => f(a + (b - a) * i / n));
  const INCH = { neutro: "31,50,96", matematica: "31,79,163", fisica: "20,102,52", scacchi: "31,79,163" };
  let c, K, q, ordine, PESO = 1, SEME = Math.floor(Math.random() * 132);      // ogni visita comincia da un gruppo diverso                                   // tela, inchiostro, avanzamento del tracciato 0–1, tratti già contati

  /* ---------- la penna: ogni tratto si disegna un poco dopo il precedente ---------- */
  const quota = () => { const i = ordine++; return lis((q * 1.9 - min(i, 40) * 0.022) / 0.9); };
  function tratto(p, s = 1, a = .5, dash, chiusa) {
    const k = quota(); if (k <= 0 || p.length < 2) return;
    c.strokeStyle = `rgba(${K},${(a) * PESO})`; c.lineWidth = s; c.setLineDash(dash || []); c.beginPath(); c.moveTo(p[0][0], p[0][1]);
    if (k >= 1) { for (let i = 1; i < p.length; i++) c.lineTo(p[i][0], p[i][1]); if (chiusa) c.closePath(); }
    else { const n = (p.length - 1) * k, m = Math.floor(n); for (let i = 1; i <= m; i++) c.lineTo(p[i][0], p[i][1]); const A = p[m], B = p[min(m + 1, p.length - 1)]; c.lineTo(mix(A[0], B[0], n - m), mix(A[1], B[1], n - m)); }
    c.stroke(); c.setLineDash([]);
  }
  const seg = (x, y, X, Y, s, a, d) => tratto([[x, y], [X, Y]], s, a, d);
  const cerchio = (x, y, r, s, a, d, da = 0, A = T) => tratto(serie(da, A, 72, t => [x + r * cos(t), y + r * sin(t)]), s, a, d);
  function pieno(p, a) { const k = quota(); if (k <= 0) return; c.fillStyle = `rgba(${K},${(a * k) * PESO})`; c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.fill(); }
  function punto(x, y, r = 2.6, a = .8) { const k = quota(); if (k <= 0) return; c.fillStyle = `rgba(${K},${(a * k) * PESO})`; c.beginPath(); c.arc(x, y, r * k, 0, T); c.fill(); }
  function bianco(p) { if (q < .12) return; c.fillStyle = "#fff"; c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.fill(); }      // copre ciò che sta dietro
  function vuoto(x, y, r = 3) { const k = quota(); if (k <= 0) return; c.fillStyle = "#fff"; c.beginPath(); c.arc(x, y, r, 0, T); c.fill(); c.lineWidth = 1.1; c.strokeStyle = `rgba(${K},${(.75 * k) * PESO})`; c.stroke(); }
  function scritta(t, x, y, d = 14, a = .62, dritta) { const k = quota(); if (k <= 0) return; c.font = `${dritta ? "" : "italic "}400 ${d}px "STIX Two Text","STIX Two","Times New Roman",serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.lineWidth = 4; c.lineJoin = "round"; c.strokeStyle = `rgba(255,255,255,${k})`; c.strokeText(t, x, y); c.fillStyle = `rgba(${K},${(a * k) * PESO})`; c.fillText(t, x, y); }
  function freccia(x, y, X, Y, s = 1.5, a = .7) { seg(x, y, X, Y, s, a); const an = atan2(Y - y, X - x), l = 7; pieno([[X + cos(an) * 2, Y + sin(an) * 2], [X - l * cos(an - .36), Y - l * sin(an - .36)], [X - l * cos(an + .36), Y - l * sin(an + .36)]], a); }
  /* tratteggio parallelo dentro un poligono, come nelle incisioni */
  function trama(p, passo, ang, a, s = .6) {
    const k = quota(); if (k <= 0) return; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; p.forEach(([x, y]) => { x0 = min(x0, x); x1 = max(x1, x); y0 = min(y0, y); y1 = max(y1, y); });
    const X = (x0 + x1) / 2, Y = (y0 + y1) / 2, R = hypot(x1 - x0, y1 - y0) / 2 + passo; c.save(); c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.clip(); c.translate(X, Y); c.rotate(ang); c.strokeStyle = `rgba(${K},${(a) * PESO})`; c.lineWidth = s; c.beginPath();
    for (let v = -R; v < -R + 2 * R * k; v += passo) { c.moveTo(-R, v); c.lineTo(R, v); } c.stroke(); c.restore();
  }
  const angolo = (x, y, r, da, a, s = .9, o = .6) => tratto(serie(da, a, 20, t => [x + r * cos(t), y + r * sin(t)]), s, o);

  /* ---------- MATEMATICA. Ogni tavola sta in un riquadro di 360 × 250 ---------- */
  function parabola(t) {
    const ox = 168, oy = 196, u = 34, f = v => v * v / 4 * 1.25, X = v => ox + v * u, Y = v => oy - v * u, p = .8;
    for (let i = -4; i <= 5; i++) if (i) seg(X(i), oy - 2.5, X(i), oy + 2.5, .8, .4);
    freccia(12, oy, 350, oy, .9, .45); freccia(ox, 244, ox, 8, .9, .45); scritta("x", 346, oy + 14); scritta("y", ox - 12, 14);
    seg(16, Y(-p), 346, Y(-p), .8, .4, [5, 4]); scritta("d", 30, Y(-p) + 12, 13, .5);
    const area = serie(1.1, 3.1, 24, v => [X(v), Y(f(v))]); trama([[X(1.1), oy], ...area, [X(3.1), oy]], 5, -.8, .34); seg(X(1.1), oy, X(1.1), Y(f(1.1)), .8, .45); seg(X(3.1), oy, X(3.1), Y(f(3.1)), .8, .45);
    tratto(serie(-4.1, 4.1, 80, v => [X(v), Y(f(v))]), 1.7, .72);
    const v = -2.1 + .95 * sin(t * .22), m = v * .625, P = [X(v), Y(f(v))], l = 2.1; tratto([[X(v - l), Y(f(v) - l * m)], [X(v + l), Y(f(v) + l * m)]], 1.2, .62);
    seg(ox, Y(p), P[0], P[1], .8, .5); seg(P[0], P[1], P[0], Y(-p), .8, .5); vuoto(ox, Y(p)); scritta("F", ox + 13, Y(p) - 4); punto(P[0], P[1], 3); scritta("P", P[0] - 13, P[1] - 5);
  }
  function cono(t) {
    const cx = 180, cy = 126, k = .74, e = .3, H = 112, a0 = t * .05, P = (x, y, z) => [cx + x, cy - z + y * e], giro = z => serie(0, T, 72, a => P(k * z * cos(a), k * z * sin(a), z));
    seg(cx, 4, cx, 248, .8, .4, [9, 3, 2, 3]);
    for (const s of [1, -1]) { for (let i = 0; i < 20; i++) { const a = a0 + i * T / 20, d = sin(a) > 0; seg(cx, cy, ...P(k * H * s * cos(a), k * H * s * sin(a), H * s), .6, d ? .32 : .13); } for (const z of [38, 76]) tratto(giro(z * s), .6, .24); tratto(giro(H * s), 1.3, .66); }
    const L = sqrt(1 - e * e / (k * k) * k * k) , w = k * H; for (const s of [1, -1]) for (const d of [1, -1]) seg(cx, cy, cx + d * w * .995, cy - H * s + s * e * w * .09, 1.3, .62);
    /* ellisse e parabola tagliate da due piani: r = k z₀ / (1 − k m cos θ) */
    const taglia = (z0, m, fi, s) => { const p = []; for (let i = 0; i <= 160; i++) { const a = i * T / 160, D = 1 - k * m * cos(a); if (D <= .02) { p.push(null); continue; } const r = k * z0 / D, z = r / k; p.push(z > H ? null : P(r * cos(a + fi), r * sin(a + fi), z * s)); } let i0 = p.findIndex(x => !x); if (i0 < 0) return [p]; const g = p.slice(i0).concat(p.slice(1, i0 + 1)), o = []; let b = []; g.forEach(x => { if (x) b.push(x); else if (b.length) { o.push(b); b = []; } }); if (b.length) o.push(b); return o.map(p => p.concat([p[0]])); };      // la corda sul bordo chiude la parabola
    taglia(58, .62, .5 + .25 * sin(t * .13), 1).forEach(p => { trama(p, 4, .5, .3, .6); tratto(p, 1.8, .8); });
    taglia(26, 1 / k, 2.5 + .3 * sin(t * .1), -1).forEach(p => { trama(p, 4, -.5, .22, .6); tratto(p, 1.8, .8); });
    punto(cx, cy, 2.4); scritta("V", cx + 15, cy);
  }
  function goniometria(t) {
    const lungo = 0;
    const ox = 112, oy = 122, r = 68, a = .7 + t * .16, X = ox + r * cos(a), Y = oy - r * sin(a), da = 204, fine = lungo || 356, A = 40;
    freccia(26, oy, fine, oy, .9, .42); freccia(ox, 222, ox, 26, .9, .42); cerchio(ox, oy, r, 1.6, .7); for (let i = 0; i < 24; i++) { const g = i * T / 24, l = i % 6 ? 4 : 0; if (l) seg(ox + (r - l) * cos(g), oy + (r - l) * sin(g), ox + (r + l) * cos(g), oy + (r + l) * sin(g), .7, .45); }
    pieno([[ox, oy], ...serie(0, a % T, 40, g => [ox + 22 * cos(g), oy - 22 * sin(g)])], .1); angolo(ox, oy, 22, 0, -(a % T)); trama([[ox, oy], [X, oy], [X, Y]], 4.5, .7, .3);
    seg(ox, oy, X, Y, 1.5, .75); seg(X, Y, X, oy, 1.2, .65); tratto(serie(da, fine - 6, lungo ? 260 : 90, x => [x, oy - r * sin(a - (x - da) / A)]), 1.5, .66); seg(X, Y, da, Y, .8, .45, [4, 4]); punto(X, Y, 3.2); punto(da, Y, 3.2); seg(da, oy - r - 8, da, oy + r + 8, .8, .35);
    scritta("α", ox + 32 * cos((a % T) / 2), oy - 32 * sin((a % T) / 2), 14); scritta("1", ox + r + 10, oy + 13, 13, .55, 1); scritta("sen α", X + (cos(a) > 0 ? 1 : -1) * 23, (oy + Y) / 2, 12.5, .5);
  }
  function pitagora(t) {
    const m = 190, y = 128, r = 58, a = 1.95 + .42 * sin(t * .17), A = [m - r, y], B = [m + r, y], C = [m + r * cos(a), y - r * sin(a)];
    const quad = (P, Q) => { const dx = Q[0] - P[0], dy = Q[1] - P[1]; return [P, Q, [Q[0] + dy, Q[1] - dx], [P[0] + dy, P[1] - dx]]; };
    const qa = quad(A, C), qb = quad(C, B), qc = quad(B, A), D = [C[0], y], E = [C[0], y + 2 * r];
    trama(qa, 5, .6, .34); trama([A, D, E, qc[3]], 5, .6, .34); trama(qb, 5, -.6, .2); trama([D, B, qc[2], E], 5, -.6, .2);
    for (const p of [qa, qb, qc]) tratto(p.concat([p[0]]), 1.3, .62); tratto([A, B, C, A], 1.9, .8); seg(C[0], C[1], E[0], E[1], .8, .5, [5, 4]); seg(C[0], C[1], ...qc[3], .7, .38); seg(C[0], C[1], ...qc[2], .7, .38);
    cerchio(m, y, r, .7, .34, [3, 4], Math.PI, T); punto(...C, 2.6); scritta("A", A[0] - 11, A[1] + 3); scritta("B", B[0] + 11, B[1] + 3); scritta("C", C[0] - 1, C[1] - 13);
  }

  /* ---------- MATEMATICA, altre otto ---------- */
  function icosaedro(t) {
    const cx = 180, cy = 126, r = 108, g = (1 + sqrt(5)) / 2, n = hypot(1, g), V = []; for (const a of [-1, 1]) for (const b of [-g, g]) V.push([0, a, b], [a, b, 0], [b, 0, a]);
    const a = t * .16, e = .42 + .1 * sin(t * .11), R = V.map(([x, y, z]) => { const X = (x * cos(a) + z * sin(a)) / n, Z = (-x * sin(a) + z * cos(a)) / n, Y = y / n; return [X, Y * cos(e) - Z * sin(e), Y * sin(e) + Z * cos(e)]; }), P = v => [cx + r * v[0], cy - r * v[1]];
    const D = (i, j) => hypot(V[i][0] - V[j][0], V[i][1] - V[j][1], V[i][2] - V[j][2]) < 2.01, facce = []; for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) if (D(i, j)) for (let k = j + 1; k < 12; k++) if (D(i, k) && D(j, k)) facce.push([i, j, k]);
    const davanti = f => f.reduce((s, i) => s + R[i][2], 0) > 0; cerchio(cx, cy, r, 1.4, .62); for (const s of [0, 1]) tratto(serie(s * Math.PI, (s + 1) * Math.PI, 40, v => [cx + r * cos(v), cy + r * sin(e) * sin(v)]), .8, s ? .22 : .5, s ? [4, 4] : null);
    const lati = new Map(); facce.forEach(f => { const d = davanti(f); [[0, 1], [1, 2], [0, 2]].forEach(([u, v]) => { const k = f[u] + "-" + f[v]; lati.set(k, lati.get(k) || d); }); }); [...lati].sort((a, b) => a[1] - b[1]).forEach(([k, d]) => { const [i, j] = k.split("-"); seg(...P(R[i]), ...P(R[j]), d ? 1.6 : .8, d ? .78 : .26, d ? null : [4, 3]); });
    facce.filter(davanti).forEach(f => { const [A, B, C] = f.map(i => R[i]), nx = A[0] + B[0] + C[0]; if (nx > .25) trama(f.map(i => P(R[i])), 5 - nx * .9, .7, .1 + .16 * nx); }); R.forEach(v => { if (v[2] > 0) punto(...P(v), 2.4); });
  }
  function rettangoli(t) {
    const ox = 40, oy = 210, X = x => ox + x * 33, f = x => 1.5 + 1.05 * sin(x * .78 + .2) + .28 * x, Y = y => oy - y * 37, a = 1, b = 8, giro = t * .24 % 5, k = giro | 0, n = [4, 7, 14, 28, 56][k], w = (b - a) / n, sale = lis((giro % 1) * 3);
    freccia(14, oy, 350, oy, .9, .45); freccia(ox, 240, ox, 12, .9, .45); scritta("x", 344, oy + 14); scritta("y", ox - 13, 16);
    for (let i = 0; i < n; i++) { const x = a + i * w, y = f(x + w / 2) * sale, p = [[X(x), oy], [X(x), Y(y)], [X(x + w), Y(y)], [X(x + w), oy]]; if (k < 4) { trama(p, 4.4, -.8, .32); tratto(p, n > 20 ? .7 : 1.1, .56); } } if (k === 4) trama([[X(a), oy], ...serie(a, b, 60, x => [X(x), Y(f(x))]), [X(b), oy]], 3.6, -.8, .42);
    tratto(serie(.15, 9.1, 90, x => [X(x), Y(f(x))]), 1.8, .78); for (const [x, l] of [[a, "a"], [b, "b"]]) { seg(X(x), oy + 4, X(x), Y(f(x)), 1, .55); scritta(l, X(x), oy + 15); } scritta("f", X(9) - 4, Y(f(9)) - 15, 16); scritta(k < 4 ? `n = ${n}` : "∫", 92, 34, k < 4 ? 15 : 26, .75);
  }
  function gauss(t) {
    const cx = 180, oy = 204, s = 40 + 9 * sin(t * .22), A = 6100, f = x => A / s * Math.exp(-(((x - cx) / s) ** 2) / 2) * 1.02, C = (u, v, n = 40) => serie(u, v, n, x => [x, oy - f(x)]);
    for (let i = -11; i < 11; i++) { const x = cx + i * 14 + 7, h = f(x) * (1 + .09 * sin(i * 12.9)); tratto([[x - 7, oy], [x - 7, oy - h], [x + 7, oy - h], [x + 7, oy]], .7, .3); }
    trama([[cx - s, oy], ...C(cx - s, cx + s), [cx + s, oy]], 4, -.8, .4); for (const d of [-1, 1]) trama([[cx + d * s, oy], ...C(cx + d * s, cx + 2 * d * s), [cx + 2 * d * s, oy]], 5.5, .8, .24);
    freccia(12, oy, 350, oy, .9, .45); tratto(C(16, 344, 120), 1.8, .8); for (let i = -3; i <= 3; i++) { const x = cx + i * s; if (x < 14 || x > 340) continue; seg(x, oy + 4, x, i % 3 ? oy - f(x) : oy - (i ? 4 : f(x)), i ? .8 : 1, i ? .5 : .6, i ? null : [5, 4]); } scritta("μ", cx, oy + 16, 15); if (s < 52) for (const d of [-1, 1]) scritta(d < 0 ? "μ − σ" : "μ + σ", cx + d * (s + 8), oy + 16, 12.5);
    seg(cx, oy - f(cx + s), cx + s, oy - f(cx + s), .9, .6, [3, 3]); scritta("σ", cx + s / 2, oy - f(cx + s) - 9, 14);
  }
  function insiemi(t) {
    const A = [140, 130], B = [218, 130], r = 76, k = (t / 4.2 | 0) % 4, disco = (C, rr = r) => serie(0, T, 60, a => [C[0] + rr * cos(a), C[1] + rr * sin(a)]), d = (B[0] - A[0]) / 2, h = Math.acos(d / r), lente = [...serie(-h, h, 30, a => [A[0] + r * cos(a), A[1] + r * sin(a)]), ...serie(Math.PI - h, Math.PI + h, 30, a => [B[0] + r * cos(a), B[1] + r * sin(a)])];
    const luna = [...serie(h, T - h, 50, a => [A[0] + r * cos(a), A[1] + r * sin(a)]), ...serie(Math.PI + h, Math.PI - h, 30, a => [B[0] + r * cos(a), B[1] + r * sin(a)])], lunaB = luna.map(([x, y]) => [A[0] + B[0] - x, y]), entra = lis((t / 4.2 % 1) * 3) * .46;
    tratto([[22, 26], [338, 26], [338, 230], [22, 230], [22, 26]], 1.2, .55); if (k !== 2 && k !== 3) trama(lente, 4.4, -.8, entra); if (k === 1 || k === 2 || k === 3) trama(luna, 4.4, -.8, entra); if (k === 1 || k === 3) trama(lunaB, 4.4, -.8, entra);
    tratto(disco(A), 1.7, .78); tratto(disco(B), 1.7, .78); scritta("A", A[0] - 60, A[1] - 72, 18, .8); scritta("B", B[0] + 60, B[1] - 72, 18, .8); scritta("U", 324, 42, 15); scritta(["A ∩ B", "A ∪ B", "A − B", "A △ B"][k], 180, 220, 16, .8);
    [[-52, 6], [-38, -34], [-30, 40]].forEach(([x, y]) => punto(A[0] + x, A[1] + y, 2, .6)); [[50, -12], [36, 38]].forEach(([x, y]) => punto(B[0] + x, B[1] + y, 2, .6)); punto(178, 108, 2, .7); punto(182, 148, 2, .7); punto(306, 206, 2, .5);
  }
  function aurea(t) {
    const F = (1 + sqrt(5)) / 2, w = 324, h = w / F; let x = 18, y = 24, W = w, H = h; tratto([[x, y], [x + W, y], [x + W, y + H], [x, y + H], [x, y]], 1.6, .72); const sp = [];
    for (let i = 0; i < 9; i++) { const l = min(W, H), k = i % 4; let C, da; if (k === 0) { C = [x + l, y + l]; da = Math.PI; seg(x + l, y, x + l, y + l, 1, .5); trama([[x, y], [x + l, y], [x + l, y + l], [x, y + l]], 9, .8, .15); x += l; W -= l; } else if (k === 1) { C = [x, y + l]; da = -Math.PI / 2; seg(x, y + l, x + l, y + l, 1, .5); y += l; H -= l; } else if (k === 2) { C = [x + W - l, y]; da = 0; seg(x + W - l, y, x + W - l, y + l, 1, .5); W -= l; } else { C = [x + l, y + H - l]; da = Math.PI / 2; seg(x, y + H - l, x + l, y + H - l, 1, .5); H -= l; } sp.push(...serie(da, da + Math.PI / 2, 26, a => [C[0] + l * cos(a), C[1] + l * sin(a)])); }
    tratto(sp, 2, .82); const p = sp[Math.floor((.5 - .5 * cos(t * .2)) * (sp.length - 1))]; punto(p[0], p[1], 3.6, .9); const a = 18 + h; seg(18, 238, 18 + h, 238, .8, .5); seg(18 + h, 238, 342, 238, .8, .5); for (const X of [18, 18 + h, 342]) seg(X, 233, X, 243, .9, .6); scritta("a", 18 + h / 2, 238, 14); scritta("b", 18 + h + (w - h) / 2, 238, 14);
  }
  function vettori(t) {
    const g = -.62 + .28 * sin(t * .17), P = (x, y, z) => { const X = x * cos(g) + y * sin(g), Y = -x * sin(g) + y * cos(g); return [168 + X * 62, 168 - z * 62 + -Y * 24 * -1 * -1]; }, u = [2.05, .25, 0], v = [.45, 1.9, 0], O = P(0, 0, 0), S = [u[0] + v[0], u[1] + v[1], 0], n = u[0] * v[1] - u[1] * v[0], W = [0, 0, n * .56];
    for (let i = -2; i <= 3; i++) { seg(...P(i, -2, 0), ...P(i, 3, 0), .6, .22); seg(...P(-2, i, 0), ...P(3, i, 0), .6, .22); } for (const [e, l] of [[[3.1, 0, 0], "x"], [[0, 3.1, 0], "y"], [[0, 0, 2.55], "z"]]) { freccia(...O, ...P(...e), .9, .45); const p = P(...e.map(k => k * 1.06)); scritta(l, p[0] + 2, p[1] - 4); }
    const q_ = [O, P(...u), P(...S), P(...v)]; trama(q_, 4.4, .5, .34); seg(...P(...u), ...P(...S), .9, .5, [4, 3]); seg(...P(...v), ...P(...S), .9, .5, [4, 3]); freccia(...O, ...P(...u), 2, .85); freccia(...O, ...P(...v), 2, .85); freccia(...O, ...P(...S), 1.4, .6); freccia(...O, ...P(...W), 2, .85);
    const e = (a, d, dy) => { const p = P(...a); scritta(d, p[0] + 10, p[1] + dy, 16, .8); }; e(u, "u", 11); e(v, "v", -10); e(W, "u × v", -4); punto(...O, 3);
  }
  function tartaglia(t) {
    const N = 7, r = 15.4, P = (n, k) => [180 + (k - n / 2) * 38, 24 + n * 29.5], bin = (n, k) => { let v = 1; for (let i = 0; i < k; i++) v = v * (n - i) / (i + 1); return Math.round(v); }, tot = 21, s = (t * .42 | 0) % tot; let c0 = 0, qui = [2, 1]; for (let n = 2; n <= N; n++) for (let k = 1; k < n; k++) if (c0++ === s) qui = [n, k];
    const esag = (x, y, r) => serie(0, T, 6, a => [x + r * sin(a), y + r * cos(a)]); const [a, b] = qui, su = (n, k) => (n === a - 1 && (k === b - 1 || k === b)), giu = (n, k) => n === a && k === b;
    for (let n = 0; n <= N; n++) for (let k = 0; k <= n; k++) { const [x, y] = P(n, k), p = esag(x, y, r + 3.2); if (giu(n, k)) pieno(p, .24); else if (su(n, k)) trama(p, 3, .8, .5); tratto(p, giu(n, k) ? 1.8 : 1, giu(n, k) ? .85 : .5); }
    for (const k of [b - 1, b]) { const p = P(a - 1, k), z = P(a, b); freccia(mix(p[0], z[0], .36), mix(p[1], z[1], .36), mix(p[0], z[0], .62), mix(p[1], z[1], .62), 1.5, .8); } for (let n = 0; n <= N; n++) for (let k = 0; k <= n; k++) { const [x, y] = P(n, k); scritta(String(bin(n, k)), x, y + 1, 14.5, giu(n, k) ? .95 : .7, 1); }
  }
  function radici(t) {
    const cx = 180, cy = 126, r = 88, k = (t / 5 | 0) % 6, n = [3, 4, 5, 6, 8, 12][k], e = lis((t / 5 % 1) * 2.6), z = i => { const a = i * T / n * e; return [cx + r * cos(a), cy - r * sin(a)]; };
    freccia(30, cy, 336, cy, .9, .45); freccia(cx, 246, cx, 8, .9, .45); scritta("Re", 326, cy + 15, 14, .6, 1); scritta("Im", cx + 16, 16, 14, .6, 1); for (let i = -2; i <= 2; i++) if (i) { seg(cx + i * r / 2, cy - 3, cx + i * r / 2, cy + 3, .8, .45); seg(cx - 3, cy + i * r / 2, cx + 3, cy + i * r / 2, .8, .45); }
    cerchio(cx, cy, r, 1.5, .66); const p = Array.from({ length: n }, (_, i) => z(i)); trama(p, 5, .8, .24 * e); tratto(p.concat([p[0]]), 1.4, .74 * e); p.forEach(([x, y]) => { seg(cx, cy, x, y, .8, .42); punto(x, y, 3.4, .88); }); angolo(cx, cy, 24, 0, -T / n * e); const s = p[1]; scritta("z", s[0] + 13, s[1] - 9, 16, .8); scritta("1", cx + r + 11, cy - 12, 14, .7, 1);
    scritta("z", 38, 226, 18, .8); scritta(String(n), 38 + (n > 9 ? 12 : 9), 218, 12, .8, 1); scritta("= 1", 38 + (n > 9 ? 32 : 28), 226, 17, .8, 1);
  }

  /* ---------- FISICA ---------- */
  function piano(t) {
    const a = .47 + .07 * sin(t * .2), x0 = 26, y0 = 206, l = 292, X = x0 + l * cos(a), Y = y0 - l * sin(a), n = [-sin(a), -cos(a)], d = [cos(a), -sin(a)], s = .56, G = [x0 + d[0] * l * s + n[0] * 23, y0 + d[1] * l * s + n[1] * 23], Q = (u, v) => [G[0] + d[0] * u + n[0] * v, G[1] + d[1] * u + n[1] * v];
    trama([[x0, y0], [X, y0], [X, Y]], 6, -.78, .24); tratto([[x0, y0], [X, y0], [X, Y], [x0, y0]], 1.6, .68); trama([[4, y0], [352, y0], [352, y0 + 9], [4, y0 + 9]], 5, .8, .4); seg(4, y0, 352, y0, 1.1, .55);
    angolo(x0, y0, 46, 0, -a); scritta("α", x0 + 60 * cos(a / 2), y0 - 60 * sin(a / 2)); const b = [Q(-32, -22), Q(32, -22), Q(32, 22), Q(-32, 22)]; pieno(b, 0); c.fillStyle = "#fff"; if (q > .5) { c.beginPath(); b.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.fill(); } trama(b, 4, -a, .3); tratto(b.concat([b[0]]), 1.5, .72);
    const g = 78, pa = g * sin(a), pe = g * cos(a), W = [G[0], G[1] + g], A = Q(-pa, 0), B = Q(0, -pe); seg(...W, ...A, .8, .5, [4, 3]); seg(...W, ...B, .8, .5, [4, 3]); freccia(...G, ...W, 1.8, .85); freccia(...G, ...A, 1.4, .7); freccia(...G, ...B, 1.4, .7); freccia(...G, ...Q(0, pe), 1.4, .7); punto(...G, 2.8);
    scritta("P", W[0] + 13, W[1] - 2); scritta("N", ...Q(13, pe - 4)); scritta("P∥", ...Q(-pa - 13, 7), 13); scritta("P⊥", ...Q(18, -pe + 6), 13);
  }
  let LINEE = null;
  function dipolo(t) {
    const S = [[118, 126, 1], [242, 126, -1]], E = (x, y) => { let u = 0, v = 0; for (const [a, b, s] of S) { const X = x - a, Y = y - b, r = (X * X + Y * Y) ** 1.5 + 1e-6; u += s * X / r; v += s * Y / r; } const n = hypot(u, v); return [u / n, v / n]; };
    if (!LINEE) { LINEE = []; for (let i = 0; i < 18; i++) { const a = (i + .5) * T / 18; let x = 118 + 12 * cos(a), y = 126 + 12 * sin(a); const p = [[x, y]]; for (let k = 0; k < 520; k++) { const [u, v] = E(x, y), [U, V] = E(x + u, y + v); x += U * 2; y += V * 2; if (k % 2) p.push([x, y]); if (hypot(x - 242, y - 126) < 12 || x < -70 || x > 430 || y < -70 || y > 330) break; } LINEE.push(p); const s = p.map(([X, Y]) => [360 - X, Y]); if (hypot(x - 242, y - 126) > 14) LINEE.push(s.reverse()); } }
    LINEE.forEach((p, i) => { tratto(p, .95, .46); const n = p.length, k = ((t * .035 + i * .137) % 1) * (n - 2) | 0, A = p[k], B = p[k + 1], an = atan2(B[1] - A[1], B[0] - A[0]), v = lim(min(k, n - k) / 8); if (n > 20) pieno([[A[0] + 5 * cos(an), A[1] + 5 * sin(an)], [A[0] - 4 * cos(an - .6), A[1] - 4 * sin(an - .6)], [A[0] - 4 * cos(an + .6), A[1] - 4 * sin(an + .6)]], .72 * v); });
    for (const v of [26, 44]) for (const [x, y] of S) cerchio(x, y, v, .6, .3, [3, 4]);
    for (const [x, y, s] of S) { c.fillStyle = "#fff"; if (q > .1) { c.beginPath(); c.arc(x, y, 12, 0, T); c.fill(); } trama(serie(0, T, 30, a => [x + 12 * cos(a), y + 12 * sin(a)]), 3.4, s > 0 ? .8 : -.8, .3); cerchio(x, y, 12, 1.6, .78); seg(x - 5, y, x + 5, y, 1.8, .85); if (s > 0) seg(x, y - 5, x, y + 5, 1.8, .85); }
  }
  function fenditure(t) {
    const x = 118, Y = [92, 156], l = 19, f = (t * 3.2) % l; for (let v = f - l + 8; v < x - 6; v += l) if (v > 8) seg(v, 26, v, 222, 1, .42);
    for (const y of Y) for (let r = f + 3; r < 236; r += l) tratto(serie(-1.28, 1.28, 44, a => [x + r * cos(a), y + r * sin(a)]).filter(p => p[1] > 14 && p[1] < 234 && p[0] < 322), .95, .55 * (1 - r / 300));
    for (const [a, b] of [[14, 84], [100, 148], [164, 234]]) { trama([[x - 4, a], [x + 4, a], [x + 4, b], [x - 4, b]], 3, .8, .6); tratto([[x - 4, a], [x + 4, a], [x + 4, b], [x - 4, b], [x - 4, a]], 1.2, .7); }
    seg(322, 14, 322, 234, 1.4, .7); const I = y => { const r1 = hypot(204, y - 92), r2 = hypot(204, y - 156), d = (r1 - r2) / l * Math.PI; return cos(d) ** 2 * Math.exp(-(((y - 124) / 92) ** 2)); }; const p = serie(14, 234, 160, y => [324 + 32 * I(y), y]); trama([[324, 14], ...p, [324, 234]], 3, 0, .4); tratto(p, 1.4, .75);
    seg(x + 4, 124, 322, 124, .8, .4, [9, 3, 2, 3]); scritta("S₁", x - 18, 92, 13); scritta("S₂", x - 18, 156, 13);
  }
  function keplero(t) {
    const cx = 180, cy = 124, a = 150, e = .56, b = a * sqrt(1 - e * e), in_ = -.12, R = (x, y) => [cx + x * cos(in_) - y * sin(in_), cy + x * sin(in_) + y * cos(in_)], ecc = M => { let E = M; for (let i = 0; i < 7; i++) E -= (E - e * sin(E) - M) / (1 - e * cos(E)); return E; }, pos = M => { const E = ecc(M); return R(a * cos(E), b * sin(E)); }, S = R(a * e, 0);
    [0, 2.55, 4.5].forEach((M, i) => { const p = serie(M - .3, M + .3, 24, pos); trama([S, ...p], 4.6, .5 + i, .34); seg(...S, ...p[0], .8, .5); seg(...S, ...p[24], .8, .5); });
    seg(...R(-a - 22, 0), ...R(a + 22, 0), .8, .42, [9, 3, 2, 3]); seg(...R(0, -b - 10), ...R(0, b + 10), .8, .3, [9, 3, 2, 3]); tratto(serie(0, T, 120, E => R(a * cos(E), b * sin(E))), 1.7, .72);
    c.fillStyle = "#fff"; if (q > .2) { c.beginPath(); c.arc(...S, 13, 0, T); c.fill(); } cerchio(...S, 13, 1.4, .75); trama(serie(0, T, 30, v => [S[0] + 13 * cos(v), S[1] + 13 * sin(v)]), 3, .8, .4); for (let i = 0; i < 16; i++) { const v = i * T / 16 + t * .03; seg(S[0] + 17 * cos(v), S[1] + 17 * sin(v), S[0] + (i % 2 ? 22 : 27) * cos(v), S[1] + (i % 2 ? 22 : 27) * sin(v), .9, .5); }
    vuoto(...R(-a * e, 0), 2.6); const P = pos(t * .17 + 1.2), Q = pos(t * .17 + 1.23), n = hypot(Q[0] - P[0], Q[1] - P[1]) * 1.05; seg(...S, ...P, .9, .55); freccia(...P, P[0] + (Q[0] - P[0]) * 9, P[1] + (Q[1] - P[1]) * 9, 1.4, .72); c.fillStyle = "#fff"; if (q > .4) { c.beginPath(); c.arc(...P, 6, 0, T); c.fill(); } cerchio(...P, 6, 1.4, .8); trama(serie(0, T, 20, v => [P[0] + 6 * cos(v), P[1] + 6 * sin(v)]), 2.4, .8, .5); scritta("v", P[0] + (Q[0] - P[0]) * 9 + 9, P[1] + (Q[1] - P[1]) * 9 - 9);
  }

  /* ---------- FISICA, altre otto ---------- */
  function pendolo(t) {
    const ox = 180, oy = 26, L = 172, A = .62, w = 1.35, a = A * cos(w * t), P = (g, l = L) => [ox + l * sin(g), oy + l * cos(g)]; trama([[118, 14], [242, 14], [242, 24], [118, 24]], 4, .8, .5); seg(118, 24, 242, 24, 1.6, .74); seg(ox, oy, ox, oy + L + 34, .8, .45, [9, 3, 2, 3]); tratto(serie(-A, A, 40, g => P(g)), .9, .5, [4, 4]);
    for (let i = 0; i <= 8; i++) { const g = A * cos(i * Math.PI / 8), p = P(g); seg(ox, oy, ...p, .6, .22); cerchio(...p, 11, .7, .3); } angolo(ox, oy, 44, Math.PI / 2 - a, Math.PI / 2, 1, .6); scritta("θ", ...P(a / 2, 58)); const p = P(a), m = P(a, L / 2); seg(ox, oy, ...p, 1.6, .8); atomo(...p, 12, 1); punto(ox, oy, 2.8); scritta("ℓ", m[0] + 11 * cos(a) * (a > 0 ? 1 : -1), m[1] - 8, 16);
    const G = 40; freccia(...p, p[0], p[1] + G, 1.6, .8); const F = G * sin(a); if (abs(F) > 5) freccia(...p, p[0] - F * cos(a), p[1] + F * sin(a), 1.4, .7); scritta("mg", p[0] + 16, p[1] + G - 2);
  }
  function lente(t) {
    const cx = 176, cy = 122, f = 52, p = 112 + 30 * sin(t * .24), h = 44, qz = 1 / (1 / f - 1 / p), H = h * qz / p, x0 = cx - p, x1 = cx + qz, y1 = cy + H; seg(6, cy, 354, cy, .9, .5, [9, 3, 2, 3]);
    const l = [...serie(-1, 1, 24, v => [cx + 13 * (1 - v * v), cy + 94 * v]), ...serie(1, -1, 24, v => [cx - 13 * (1 - v * v), cy + 94 * v])]; trama(l, 5, 0, .3); tratto(l, 1.6, .76); for (const s of [-1, 1]) { punto(cx + s * f, cy, 2.6); scritta(s < 0 ? "F" : "F′", cx + s * f, cy + 15); }
    const raggi = [[x0, cy - h, cx, cy - h, x1, y1], [x0, cy - h, cx, cy, x1, y1], [x0, cy - h, cx, cy + H, x1, y1]]; raggi.forEach(([a, b, c0, d, e, g]) => { seg(a, b, c0, d, 1.2, .62); const k = min(1.18, (350 - c0) / (e - c0)); seg(c0, d, mix(c0, e, k), mix(d, g, k), 1.2, .62); const u = (t * .35) % 1, z = u < .5 ? [mix(a, c0, u * 2), mix(b, d, u * 2)] : [mix(c0, e, u * 2 - 1), mix(d, g, u * 2 - 1)]; punto(...z, 2.3, .8); });
    freccia(x0, cy, x0, cy - h, 2.2, .88); freccia(x1, cy, x1, y1, 2.2, .88); seg(x0, 226, cx, 226, .8, .5); seg(cx, 226, x1, 226, .8, .5); for (const x of [x0, cx, x1]) seg(x, 221, x, 231, .9, .55); scritta("p", (x0 + cx) / 2, 226, 15); scritta("q", (x1 + cx) / 2, 226, 15);
  }
  function rete(t) {                                      // due lampade in parallelo: la corrente si divide e si ricongiunge
    const L = 40, R = 320, S = 44, G = 206, m1 = 196, res = (x, y, l) => { const p = [[x, y - l / 2]]; for (let i = 0; i < 6; i++) p.push([x + (i % 2 ? -9 : 9), y - l / 2 + (i + .5) * l / 6]); p.push([x, y + l / 2]); return p; };
    seg(L, 112, L, S, 1.3, .7); seg(L, S, 96, S, 1.3, .7); seg(130, S, R, S, 1.3, .7); seg(R, S, R, 98, 1.3, .7); tratto(res(R, 125, 54), 1.6, .78); seg(R, 152, R, G, 1.3, .7); seg(R, G, L, G, 1.3, .7); seg(L, G, L, 124, 1.3, .7); seg(m1, S, m1, 104, 1.3, .7); seg(m1, 146, m1, G, 1.3, .7);
    seg(L - 20, 112, L + 20, 112, 1.6, .85); seg(L - 10, 124, L + 10, 124, 3.4, .85); scritta("+", L + 28, 104, 15, .8, 1); scritta("−", L + 24, 133, 15, .8, 1); atomo(113, S, 17); scritta("A", 113, S + 1, 16, .8, 1);
    const br = .5 + .5 * sin(t * 2.1) * .3; cerchio(m1, 125, 21, 1.6, .78); for (const s of [1, -1]) seg(m1 - 14.8, 125 - s * 14.8, m1 + 14.8, 125 + s * 14.8, 1.2, .7); for (let i = 0; i < 12; i++) { const a = i * T / 12 + .26; seg(m1 + 27 * cos(a), 125 + 27 * sin(a), m1 + (31 + 6 * br) * cos(a), 125 + (31 + 6 * br) * sin(a), 1, .5 * br + .15); }
    punto(m1, S, 3.2); punto(m1, G, 3.2); const giro = (P, n, v) => { const d = P.slice(1).map((p, i) => hypot(p[0] - P[i][0], p[1] - P[i][1])), tot = d.reduce((a, b) => a + b, 0); for (let k = 0; k < n; k++) { let s = ((k / n + t * v / tot) % 1) * tot, i = 0; while (i < d.length - 1 && s > d[i]) s -= d[i++]; const u = s / d[i]; punto(mix(P[i][0], P[i + 1][0], u), mix(P[i][1], P[i + 1][1], u), 2.1, .8); } };
    giro([[L, 112], [L, S], [m1, S]], 6, 26); giro([[m1, S], [m1, G]], 4, 13); giro([[m1, S], [R, S], [R, G], [m1, G]], 10, 13); giro([[m1, G], [L, G], [L, 124]], 6, 26); scritta("i₁", m1 + 15, 80, 15); scritta("i₂", R - 17, 74, 15); scritta("i", 68, S - 13, 15);
  }
  function livelli(t) {                                   // atomo di idrogeno: energie in scala, E = −13,6 eV / n²
    const Y = n => 28 + 196 / (n * n), x0 = 62, x1 = 330; freccia(40, 238, 40, 10, .9, .5); scritta("E", 24, 18, 16); for (let n = 1; n <= 7; n++) { seg(x0, Y(n), x1, Y(n), n < 4 ? 1.5 : .9, n < 4 ? .74 : .5); if (n < 4) scritta("n = " + n, x1 - 26, Y(n) + (n < 2 ? -9 : 11), 13, .7); } seg(x0, 28, x1, 28, .9, .6, [5, 4]); trama([[x0, 14], [x1, 14], [x1, 28], [x0, 28]], 4, .8, .24);
    [[2, 1, 78], [3, 1, 98], [4, 1, 118], [3, 2, 156], [4, 2, 176], [5, 2, 196], [4, 3, 232]].forEach(([a, b, x]) => freccia(x, Y(a), x, Y(b) - 3, 1.1, .5)); const S = [[2, 1, 78], [3, 2, 156], [3, 1, 98], [4, 2, 176], [4, 1, 118]], k = (t / 3.4 | 0) % 5, u = t / 3.4 % 1, [a, b, x] = S[k], g = lis((u - .25) * 4); punto(x, mix(Y(a), Y(b), g) - 1, 4, .92);
    if (u > .4) { const d = (u - .4) * 330, y = (Y(a) + Y(b)) / 2, fr = .28 + .55 * (1 / b ** 2 - 1 / a ** 2); tratto(serie(-24, 24, 70, s => [x + 22 + d + s, y + 9 * sin(s * fr * 1.6) * Math.exp(-s * s / 190)]).filter(p => p[0] < 356), 1.6, .8 * (1 - lis((u - .85) * 7))); }
  }
  function carnot(t) {                                    // ciclo di Carnot: isoterme e adiabatiche calcolate
    const T1 = 5.2, T2 = 2.9, Va = 1.12, Vb = 2.15, X = v => 40 + 80 * v, Y = p => 214 - p * 42, r2 = 1.58, iso = (Te, a, b) => serie(a, b, 30, v => [X(v), Y(Te / v)]), ga = Math.log(T1 / T2) / Math.log(r2) + 1, adi = (Te, a, b) => serie(a, b, 30, v => [X(v), Y(Te * a ** (ga - 1) / v ** ga)]);
    freccia(24, 214, 348, 214, .9, .5); freccia(40, 232, 40, 10, .9, .5); scritta("V", 340, 229, 15); scritta("p", 26, 18, 15); const Vc = Vb * r2, Vd = Va * r2; tratto(iso(T1, 1.08, 3.75), .8, .4, [5, 4]); tratto(iso(T2, .62, 3.75), .8, .4, [5, 4]);
    const l = [iso(T1, Va, Vb), adi(T1, Vb, Vc), iso(T2, Vc, Vd), adi(T1, Va, Vd).reverse()], c0 = l.flat(); trama(c0, 4.6, -.8, .34); l.forEach(p => tratto(p, 1.9, .8)); [["A", Va, T1, -10, -7], ["B", Vb, T1, 11, -8], ["C", Vc, T2, 10, 11], ["D", Vd, T2, -11, 10]].forEach(([n, v, Te, a, b]) => { punto(X(v), Y(Te / v), 2.8); scritta(n, X(v) + a, Y(Te / v) + b, 15); });
    const g = (t * .16 % 1) * 4, L = l[g | 0], i = (g % 1) * (L.length - 1), j = min(L.length - 2, i | 0); punto(mix(L[j][0], L[j + 1][0], i - j), mix(L[j][1], L[j + 1][1], i - j), 4.6, .95); scritta("T₁", X(3.6), Y(T1 / 3.6) - 13, 14); scritta("T₂", X(.72), Y(T2 / .72) + 16, 14); scritta("L", X(2.02), Y(1.98), 17, .85);
  }
  function urto(t) {                                      // urto elastico fra sfere uguali: dopo l'urto le direzioni formano un angolo retto
    const C = [150, 128], a = .54, b = a - Math.PI / 2, v = 62, u = (t % 6) - 2.1, r = 13, d1 = [cos(a), -sin(a)], d2 = [cos(b), -sin(b)], v1 = v * cos(a), v2 = v * sin(a), c1 = [C[0] - 2 * r * cos(b), C[1] + 2 * r * sin(b)]; seg(8, c1[1], 352, c1[1], .8, .42, [9, 3, 2, 3]);
    for (let k = -4; k <= 0; k++) { const x = c1[0] + k * 30; if (x > 10) cerchio(x, c1[1], r, .8, .3); } for (let k = 1; k <= 6; k++) { cerchio(c1[0] + d1[0] * v1 * k * .48, c1[1] + d1[1] * v1 * k * .48, r, .8, .3); if (k < 5) cerchio(C[0] + d2[0] * v2 * k * .48, C[1] + d2[1] * v2 * k * .48, r, .8, .3); }
    seg(...c1, c1[0] + d1[0] * 176, c1[1] + d1[1] * 176, .9, .5, [4, 4]); seg(...C, C[0] + d2[0] * 80, C[1] + d2[1] * 80, .9, .5, [4, 4]); const p1 = u < 0 ? [c1[0] + u * v, c1[1]] : [c1[0] + d1[0] * v1 * u, c1[1] + d1[1] * v1 * u], p2 = u < 0 ? C : [C[0] + d2[0] * v2 * u, C[1] + d2[1] * v2 * u], ok = p => p[0] > 4 && p[0] < 356 && p[1] > 4 && p[1] < 246;
    if (ok(p2)) { atomo(...p2, r, 1); if (u > 0) freccia(...p2, p2[0] + d2[0] * v2 * .9, p2[1] + d2[1] * v2 * .9, 1.8, .85); } if (ok(p1)) { atomo(...p1, r, 1); if (u < 0) freccia(...p1, p1[0] + v * .8, p1[1], 1.8, .85); else freccia(...p1, p1[0] + d1[0] * v1 * .8, p1[1] + d1[1] * v1 * .8, 1.8, .85); }
    const O = [298, 204], k = 1.0, q1 = [O[0] - 74, O[1]]; freccia(...q1, q1[0] + v * k, q1[1], 1.6, .8); freccia(...q1, q1[0] + d1[0] * v1 * k, q1[1] + d1[1] * v1 * k, 1.4, .7); freccia(q1[0] + d1[0] * v1 * k, q1[1] + d1[1] * v1 * k, q1[0] + v * k, q1[1], 1.4, .7); scritta("p", q1[0] + v / 2, q1[1] + 14, 15); scritta("p₁", q1[0] + 12, q1[1] - 24, 14); scritta("p₂", q1[0] + v + 5, q1[1] - 18, 14);
  }
  function induzione(t) {
    const w = 1.05, s = sin(w * t), v = cos(w * t), mx = 92 + 44 * s, my = 96, cx = 226, n = 7, spira = (i, m) => serie(m ? -Math.PI / 2 : Math.PI / 2, m ? Math.PI / 2 : 3 * Math.PI / 2, 26, a => [cx + i * 15 + 11 * cos(a), my + 46 * sin(a)]); for (let i = 0; i < n; i++) tratto(spira(i, 0), 1, .4);
    const M = [[mx - 66, my - 15], [mx + 66, my - 15], [mx + 66, my + 15], [mx - 66, my + 15], [mx - 66, my - 15]]; for (const k of [1, 1.7, 2.6, 3.8]) for (const y of [-1, 1]) tratto(serie(0, Math.PI, 40, a => [mx + (66 + 12 * k) * cos(a) * .98, my + y * (15 * (1 - abs(cos(a))) + 19 * k * sin(a))]).filter(p => p[0] < 356 && p[0] > 2), .7, .34);
    bianco(M); trama([[mx, my - 15], [mx + 66, my - 15], [mx + 66, my + 15], [mx, my + 15]], 3.4, .8, .46); tratto(M, 1.6, .8); seg(mx, my - 15, mx, my + 15, 1, .6); scritta("S", mx - 40, my + 1, 17, .85, 1); scritta("N", mx + 40, my + 1, 17, .9, 1); for (let i = 0; i < n; i++) tratto(spira(i, 1), 1.9, .8);
    const x1 = cx, x2 = cx + 90, gx = 271, gy = 204; tratto([[x1, my + 46], [x1, gy], [gx - 27, gy]], 1.2, .66); tratto([[x2, my + 46], [x2, gy], [gx + 27, gy]], 1.2, .66); atomo(gx, gy, 27); const z = Math.exp(-(((mx + 66 - 216) / 62) ** 2)), d = -v * z * 1.05; for (let i = -4; i <= 4; i++) { const a = i * .25; seg(gx + 21 * sin(a), gy + 8 - 23 * cos(a), gx + 24 * sin(a), gy + 8 - 27 * cos(a), .8, .5); } seg(gx, gy + 8, gx + 23 * sin(d), gy + 8 - 23 * cos(d), 2, .88); punto(gx, gy + 8, 2.8);
    if (abs(v) > .15) { freccia(mx - 20 * Math.sign(v), my - 34, mx + 34 * v, my - 34, 1.6, .78); scritta("v", mx + 34 * v + 10 * Math.sign(v), my - 42, 15); }
  }
  function conoLuce(t) {
    const cx = 170, cy = 128, H = 96, e = .27, P = (x, y, z) => [cx + x, cy - z + y * e], g = t * .07; const pr = [P(-150, -150, 0), P(150, -150, 0), P(168, 150, 0), P(-168, 150, 0)]; for (const s of [-1]) { for (let i = 0; i < 18; i++) { const a = g + i * T / 18; seg(cx, cy, ...P(H * cos(a), H * sin(a), -H), .6, .2); } }
    bianco(pr); trama(pr, 9, 0, .15); tratto(pr.concat([pr[0]]), 1.1, .52); for (let i = 0; i < 18; i++) { const a = g + i * T / 18, d = sin(a) > 0; seg(cx, cy, ...P(H * cos(a), H * sin(a), H), .6, d ? .36 : .16); } for (const s of [1, -1]) { for (const z of [H / 2, H]) tratto(serie(0, T, 60, a => P(z * cos(a), z * sin(a), s * z)), z === H ? 1.5 : .8, z === H ? .74 : .36); for (const d of [-1, 1]) seg(cx, cy, cx + d * H * .996, cy - s * H + e * 8 * s, 1.5, s > 0 ? .74 : .56); }
    freccia(cx, cy, cx, cy - H - 26, 1, .6); freccia(cx, cy, ...P(158, 40, 0), 1, .55); freccia(cx, cy, ...P(-112, 128, 0), 1, .55); scritta("ct", cx + 15, cy - H - 20, 15); scritta("x", cx + 158, cy + 24, 15); scritta("y", cx - 122, cy + 40, 15); const L = z => { const u = z / H; return P(24 * sin(u * 2.4) + 9 * u, 17 * u * u * 1.4, z); }; tratto(serie(-H, H, 60, L), 2.2, .85); punto(cx, cy, 3.6); const z = H * (((t * .14) % 1) * 2 - 1); vuoto(...L(z), 4.2); punto(...L(z), 2);
    scritta("futuro", cx - 30, cy - H - 1, 13, .7); scritta("passato", cx + 52, cy + H + 2, 13, .7);
  }

  /* ---------- SCACCHI ---------- */
  function prospettiva(t) {
    const P = (u, v) => { const z = 1 / (1 + (8 - v) * .115), w = 41 * z; return [180 + (u - 4) * w, 34 + (z - .52) * 0 + 196 * (z - .5208) / (1 - .5208)]; };
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) trama([P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], 3.4, .5, .42, .65);
    for (let i = 0; i <= 8; i++) { seg(...P(i, 0), ...P(i, 8), i % 8 ? .7 : 1.5, i % 8 ? .4 : .7); seg(...P(0, i), ...P(8, i), i % 8 ? .7 : 1.5, i % 8 ? .4 : .7); } const b = [P(0, 8), P(8, 8)]; tratto([b[0], [b[0][0], b[0][1] + 9], [b[1][0], b[1][1] + 9], b[1]], 1.2, .6);
    const C = [[1, 7], [2, 5], [4, 4], [5, 2], [3, 1], [2, 3], [4, 4], [6, 5], [5, 7], [3, 6]], O = ([x, y]) => P(x + .5, y + .5), arco = (A, B, f = 1) => serie(0, f, 24, s => { const p = [mix(A[0], B[0], s), mix(A[1], B[1], s)]; return [p[0], p[1] - 34 * 4 * s * (1 - s) * (.6 + p[1] / 500)]; });
    const g = t * .34, k = Math.floor(g) % C.length, f = lis((g % 1) * 1.7); for (let i = 5; i >= 1; i--) { const m = ((k - i) % C.length + C.length) % C.length; tratto(arco(O(C[m]), O(C[(m + 1) % C.length])), 1.2, .6 * (1 - i / 6.5), [5, 3]); punto(...O(C[m]), 2.2, .7 * (1 - i / 7)); }
    const p = arco(O(C[k]), O(C[(k + 1) % C.length]), max(f, .001)); tratto(p, 1.7, .82); punto(...O(C[k]), 2.6); const F = p[p.length - 1]; vuoto(F[0], F[1], 4.6); punto(F[0], F[1], 2);
  }
  /* pezzi torniti: un profilo (raggio, altezza) fatto ruotare attorno all'asse */
  const PEZZI = {
    pedone: [[25, 0], [25, 5], [22, 8], [21, 12], [14, 17], [10, 27], [8, 42], [9, 48], [15, 51], [15, 54], [9, 56], [12, 60], [14, 67], [13, 74], [9, 79], [0, 82]],
    torre: [[29, 0], [29, 6], [26, 9], [25, 14], [17, 20], [15, 32], [14, 56], [15, 64], [21, 68], [21, 72], [20, 74], [20, 90], [14, 90], [14, 84], [0, 84]],
    alfiere: [[27, 0], [27, 6], [24, 9], [23, 14], [14, 20], [10, 34], [8, 58], [9, 66], [17, 69], [17, 72], [10, 75], [14, 83], [15, 92], [11, 103], [4, 111], [4, 114], [0, 118]],
    donna: [[31, 0], [31, 6], [28, 10], [27, 15], [17, 22], [12, 38], [9, 70], [10, 82], [19, 86], [19, 90], [11, 93], [13, 104], [20, 122], [15, 124], [9, 128], [4, 130], [5, 134], [0, 138]],
    re: [[32, 0], [32, 6], [29, 10], [28, 15], [18, 22], [13, 40], [10, 76], [11, 90], [20, 94], [20, 98], [12, 101], [14, 112], [19, 130], [12, 135], [0, 138]] };
  function pezzo(nome, x, y, k, t) {
    const p = PEZZI[nome], e = .24, n = 16, F = (r, h, a) => [x + r * k * cos(a), y - h * k + r * k * e * sin(a)];
    tratto(serie(0, T, 48, a => [x + 44 * k * cos(a), y + 4 * k + 11 * k * sin(a)]), .6, .18); const lato = d => p.map(([r, h]) => [x + d * r * k, y - h * k]);
    const s = [...lato(1), ...lato(-1).reverse()]; c.fillStyle = "#fff"; if (q > .3) { c.beginPath(); s.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.ellipse(x, y, p[0][0] * k, p[0][0] * k * e, 0, Math.PI, 0, true); c.fill(); }
    for (let i = 0; i < n; i++) { const a = i * T / n + t * .12, v = sin(a); if (v > -.05) tratto(p.map(([r, h]) => F(r, h, a)), .65, .16 + .26 * v * (cos(a) > .0 ? 1 : .55)); }
    p.forEach(([r, h], i) => { if (r > 5 && (i % 2 === 0 || r > 18)) tratto(serie(0, Math.PI, 24, a => F(r, h, a)), .75, .4); });
    tratto(lato(1), 1.5, .72); tratto(lato(-1), 1.5, .72); tratto(serie(0, Math.PI, 30, a => F(p[0][0], 0, a)), 1.5, .72);
    if (nome === "re") { const Y = y - 138 * k; seg(x, Y, x, Y - 20 * k, 2.2, .75); seg(x - 7 * k, Y - 12 * k, x + 7 * k, Y - 12 * k, 2.2, .75); }
    if (nome === "torre") for (let i = 0; i < 5; i++) { const a = .3 + i * .64; tratto([F(20, 90, a), F(20, 82, a), F(20, 82, a + .26), F(20, 90, a + .26)], 1, .55); }
    if (nome === "donna") for (let i = 0; i < 9; i++) { const a = i * T / 9 + t * .12, [X, Y] = F(20, 125, a); if (sin(a) > -.2) cerchio(X, Y, 2.3 * k, 1, .6); }
  }
  const donna = t => { pezzo("torre", 78, 226, 1.12, t); pezzo("donna", 188, 226, 1.5, t); pezzo("pedone", 292, 226, 1.12, t); };
  const re = t => { pezzo("pedone", 70, 226, 1.12, t); pezzo("re", 176, 226, 1.36, t); pezzo("alfiere", 284, 226, 1.28, t); };
  let GIRO = null;
  function cavallo(t) {                                   // il giro del cavallo: 64 case, una volta ciascuna, e si torna da capo
    if (!GIRO) { const M = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]]; let giro = null;
      for (let s = 0; s < 400 && !giro; s++) { const v = Array(64).fill(0), p = [[s % 8, (s >> 3) % 8]]; v[p[0][0] + p[0][1] * 8] = 1; let z = s * 7 + 3; const lib = (x, y) => M.map(([a, b]) => [x + a, y + b]).filter(([a, b]) => a >= 0 && b >= 0 && a < 8 && b < 8 && !v[a + b * 8]);
        while (p.length < 64) { const l = lib(...p[p.length - 1]); if (!l.length) break; z = (z * 16807 + 11) % 2147483647; const w = l.map(m => [lib(...m).length + ((z = (z * 16807) % 2147483647) % 97) / 200, m]).sort((a, b) => a[0] - b[0])[0][1]; v[w[0] + w[1] * 8] = 1; p.push(w); }
        if (p.length === 64) { const d = [abs(p[0][0] - p[63][0]), abs(p[0][1] - p[63][1])]; if (d[0] * d[1] === 2) giro = p; } }
      GIRO = giro || []; }
    const u = 27, x = 72, y = 16, O = ([a, b]) => [x + (a + .5) * u, y + (b + .5) * u];
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) trama([[x + i * u, y + j * u], [x + i * u + u, y + j * u], [x + i * u + u, y + j * u + u], [x + i * u, y + j * u + u]], 3.6, .78, .24);
    tratto([[x, y], [x + 8 * u, y], [x + 8 * u, y + 8 * u], [x, y + 8 * u], [x, y]], 1.5, .68); tratto([[x - 5, y - 5], [x + 8 * u + 5, y - 5], [x + 8 * u + 5, y + 8 * u + 5], [x - 5, y + 8 * u + 5], [x - 5, y - 5]], .7, .4); for (let i = 0; i < 8; i++) { scritta("abcdefgh"[i], x + (i + .5) * u, y + 8 * u + 15, 12, .5); scritta(String(8 - i), x - 14, y + (i + .5) * u, 12, .5, 1); }
    if (!GIRO.length) return; const G = GIRO.map(O); tratto(G.concat([G[0]]), 1.15, .62); G.forEach(p => { if (q > .7) { c.fillStyle = `rgba(${K},${.6 * PESO})`; c.beginPath(); c.arc(p[0], p[1], 1.7, 0, T); c.fill(); } });
    const g = (t * .5) % 64, k = g | 0, f = lis((g % 1) * 1.6), A = G[k], B = G[(k + 1) % 64]; vuoto(mix(A[0], B[0], f), mix(A[1], B[1], f), 5); punto(mix(A[0], B[0], f), mix(A[1], B[1], f), 2.2);
  }

  /* ---------- SCACCHI, altre otto ---------- */
  const liscia = (p, n = 7) => { const o = []; for (let i = 0; i < p.length - 1; i++) { const a = p[max(0, i - 1)], b = p[i], d = p[i + 1], e = p[min(p.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const s = k / n, s2 = s * s, s3 = s2 * s, f = j => .5 * (2 * b[j] + (d[j] - a[j]) * s + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * s2 + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * s3); o.push([f(0), f(1)]); } } o.push(p[p.length - 1]); return o; };
  const MUSO = [[-19, 23], [-18, 32], [-11, 44], [-6, 55], [-8, 62], [-16, 63], [-23, 59], [-29, 57], [-35, 60], [-37, 67], [-33, 74], [-26, 82], [-21, 91], [-15, 99], [-9, 104]], CRIN = [[-6, 116], [-1, 107], [8, 105], [18, 97], [25, 84], [28, 68], [27, 50], [23, 35], [19, 23]], CAVALLO = [...liscia(MUSO), ...liscia(CRIN)], PIEDE = [[30, 0], [30, 6], [27, 10], [26, 15], [20, 20], [20, 23]];
  function cavalloGrande(t) {
    const k = 1.78, x = 186, y = 228, P = ([a, b]) => [x + a * k, y - b * k], F = (r, h, a) => [x + r * k * cos(a), y - h * k + r * k * .2 * sin(a)]; tratto(serie(0, T, 50, a => [x + 74 * cos(a), y + 5 + 14 * sin(a)]), .7, .22); for (let i = 1; i < 14; i++) { const a = i * Math.PI / 14; tratto(PIEDE.map(([r, h]) => F(r, h, a)), .7, .16 + .2 * (cos(a) > 0)); }
    PIEDE.forEach(([r, h]) => tratto(serie(0, Math.PI, 30, a => F(r, h, a)), .8, .46)); for (const s of [1, -1]) tratto(PIEDE.map(([r, h]) => [x + s * r * k, y - h * k]), 1.7, .78); tratto(serie(0, Math.PI, 30, a => F(30, 0, a)), 1.7, .78); const c0 = CAVALLO.map(P); bianco(c0);
    const inn = liscia([[-3, 104], [6, 96], [12, 84], [14, 70], [12, 54], [8, 40], [6, 28]], 8), est = liscia(CRIN.slice(1), 7), luce = .5 + .5 * sin(t * .5); for (let i = 0; i < 26; i++) { const u = i / 25, a = est[Math.min(est.length - 1, Math.floor(u * (est.length - 1) * .97 + .5))], b = inn[Math.min(inn.length - 1, Math.floor(min(1, u + .09) * (inn.length - 1)))]; const m = [(a[0] + b[0]) / 2 + 1.5, (a[1] + b[1]) / 2 + 3.4 + sin(t * 1.1 + i * .5) * .5]; tratto(liscia([a, m, b], 6).map(P), .95, .56); }
    tratto(inn.map(P), 1.2, .6); trama([...liscia(MUSO.slice(0, 5)), ...[[6, 60], [10, 46], [6, 28]]].map(P), 4.2, .7, .22 + .14 * luce); trama([[-8, 62], [-16, 63], [-23, 59], [-20, 70], [-10, 78], [0, 70]].map(P), 3.8, .3, .34); tratto(c0.concat([c0[0]]), 1.9, .84);
    tratto(liscia([[-36, 63], [-31, 64.5], [-26, 64]], 6).map(P), 1.3, .75); punto(...P([-32.6, 69]), 2.4, .85); tratto(liscia([[-21, 86.5], [-17.5, 89.5], [-13.5, 88], [-17, 85.4], [-21, 86.5]], 6).map(P), 1.2, .8); punto(...P([-17.3, 87.4]), 2.7, .9); tratto(liscia([[-23, 92], [-17, 94.6], [-11, 93]], 5).map(P), 1, .6); tratto(liscia([[-8, 104], [-5.4, 109], [-3.6, 105]], 5).map(P), 1, .6); tratto(liscia([[-12, 80], [-6, 74], [-6, 66], [-9, 62]], 6).map(P), 1, .5);
  }
  function orologio(t) {
    const y0 = 216, corpo = [[26, y0], [34, 72], [326, 72], [334, y0], [26, y0]]; trama([[26, y0], [334, y0], [330, 160], [30, 160]], 6, 0, .16); tratto(corpo, 1.8, .8); tratto([[20, y0], [340, y0], [340, y0 + 9], [20, y0 + 9], [20, y0]], 1.4, .72); trama([[20, y0], [340, y0], [340, y0 + 9], [20, y0 + 9]], 3, .8, .46);
    const T0 = 7, k = (t / T0 | 0), corre = k % 2, giri = [Math.ceil(k / 2) * T0 + (corre ? 0 : t % T0), Math.floor(k / 2) * T0 + (corre ? t % T0 : 0)]; [102, 258].forEach((x, i) => { const g = giri[i], att = corre === i, y = 146, giu = att ? -2 : 9, m = 2.2 + i * 1.3 + g * .02, h = m / 12 + (i ? 5.2 : 4.9), s = g * .9; cerchio(x, y, 56, 1.7, .8); cerchio(x, y, 51, .8, .42); for (let j = 0; j < 60; j++) { const a = j * T / 60, b = j % 5 ? 48 : 43; seg(x + b * sin(a), y - b * cos(a), x + 51 * sin(a), y - 51 * cos(a), j % 5 ? .6 : 1.4, j % 5 ? .4 : .74); }
      for (const n of [3, 6, 9, 12]) scritta(String(n), x + 34 * sin(n * T / 12), y - 34 * cos(n * T / 12) + 1, 15, .75, 1); seg(x, y, x + 25 * sin(h), y - 25 * cos(h), 3, .85); seg(x, y, x + 40 * sin(m), y - 40 * cos(m), 2, .85); seg(x - 9 * sin(s), y + 9 * cos(s), x + 44 * sin(s), y - 44 * cos(s), .9, .6); punto(x, y, 3.6, .9);
      const Y = 72 - 16 + giu; const p = [[x - 18, 72], [x - 18, Y], [x + 18, Y], [x + 18, 72]]; if (Y < 71) { trama(p, 3.4, 1.57, .4); tratto(p, 1.4, .76); } if (att) punto(x, 210, 2.6, .85); }); tratto([[172, 72], [172, 62], [188, 62], [188, 72]], 1, .5);
  }
  /* scacchiera piatta e sagome dei pezzi, bianche o tratteggiate */
  function scacchiera_(x, y, u, r = 8, lettere = 1) { for (let i = 0; i < 8; i++) for (let j = 0; j < r; j++) if ((i + j + (8 - r)) % 2) trama([[x + i * u, y + j * u], [x + i * u + u, y + j * u], [x + i * u + u, y + j * u + u], [x + i * u, y + j * u + u]], 3.8, .78, .26); tratto([[x, y], [x + 8 * u, y], [x + 8 * u, y + r * u], [x, y + r * u], [x, y]], 1.5, .7); if (lettere) for (let i = 0; i < 8; i++) { scritta("abcdefgh"[i], x + (i + .5) * u, y + r * u + 13, 12, .5); if (i < r) scritta(String(r - i), x - 12, y + (i + .5) * u, 12, .5, 1); } }
  const NOMI = { p: "pedone", r: "torre", b: "alfiere", q: "donna", k: "re" };
  function sagoma(tipo, x, y, h, nero, a = 1) {
    const n = tipo.toLowerCase(), alt = { p: 82, r: 90, n: 116, b: 118, q: 138, k: 158 }[n], k = h * (.62 + .38 * alt / 158) / alt, l = n === "n" ? [...PIEDE.slice(0, 4).map(([r, b]) => [r, b]), ...CAVALLO.slice().reverse(), ...PIEDE.slice(0, 4).reverse().map(([r, b]) => [-r, b])] : [...PEZZI[NOMI[n]], ...PEZZI[NOMI[n]].slice().reverse().map(([r, b]) => [-r, b])]; if (n === "k") l.splice(PEZZI.re.length, 0, [2.6, 138], [2.6, 145], [8, 145], [8, 151], [2.6, 151], [2.6, 158], [-2.6, 158], [-2.6, 151], [-8, 151], [-8, 145], [-2.6, 145], [-2.6, 138]);
    const p = l.map(([r, b]) => [x + r * k * 1.08, y - b * k]); bianco(p); if (nero) pieno(p, .5 * a); tratto(p.concat([p[0]]), nero ? 1 : 1.25, .84 * a);
  }
  function posizione(fen, x, y, u) { fen.split("/").forEach((r, j) => { let i = 0; for (const z of r) if (/\d/.test(z)) i += +z; else { sagoma(z, x + (i + .5) * u, y + (j + .9) * u, u * .84, z === z.toLowerCase()); i++; } }); }
  const CASA = (n, x, y, u) => [x + ("abcdefgh".indexOf(n[0]) + .5) * u, y + (8.5 - n[1]) * u];
  function matto(t) {                                     // Morphy a Parigi, 1858: la posizione finale, matto in d8
    const x = 72, y = 16, u = 27, C = n => CASA(n, x, y, u), b = .5 + .5 * sin(t * 1.5); scacchiera_(x, y, u); for (const n of ["e8"]) { const [a, d] = C(n); cerchio(a, d, u * (.62 + .07 * b), 1.8, .5 + .35 * b); } const [d8, g5, e8] = [C("d8"), C("g5"), C("e8")]; seg(...g5, ...d8, 1.4, .5, [4, 3]); posizione("1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5", x, y, u); const p = (t * .4) % 1; punto(mix(g5[0], d8[0], p), mix(g5[1], d8[1], p), 2.8, .85 * sin(p * Math.PI)); scritta("Td8#", 322, 34, 17, .8);
  }
  const OTTO = ["04752613", "05726314", "13572064", "15063724", "24170635", "35041726"];
  function ottoDonne(t) {                                 // otto donne che non si attaccano: sei soluzioni diverse
    const x = 72, y = 16, u = 27, k = (t / 7 | 0) % OTTO.length, m = lis((t / 7 % 1) * 5), A = OTTO[(k + OTTO.length - 1) % OTTO.length], B = OTTO[k], att = (t / .9 | 0) % 8, r = i => t < 7 ? +B[i] : mix(+A[i], +B[i], m); scacchiera_(x, y, u); const j = r(att), X = x + (att + .5) * u, Y = y + (j + .5) * u;
    if (m > .98) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { let n = 0, i = att, q_ = Math.round(j); while (i + a >= 0 && i + a < 8 && q_ + b >= 0 && q_ + b < 8) { i += a; q_ += b; n++; } if (n) seg(X, Y, X + a * n * u, Y + b * n * u, 1.3, .55); } for (let i = 0; i < 8; i++) sagoma("Q", x + (i + .5) * u, y + (r(i) + .92) * u, u * .92, i === att);
  }
  function arrocco(t) {
    const u = 41, x = 16, y = 118, lungo = (t / 6 | 0) % 2, f = lis(((t / 6 % 1) - .2) * 2.6), re_ = lungo ? 2 : 6, tDa = lungo ? 0 : 7, tA = lungo ? 3 : 5, C = i => x + (i + .5) * u, Y = y + 2 * u - 4; scacchiera_(x, y, u, 2); for (let i = 0; i < 8; i++) if (!lungo ? i < 5 || i > 4 : 1) if (i !== (lungo ? 3 : 4)) sagoma("P", C(i), y + u - 3, u * .8, 0, .8);
    const arco = (a, b, h) => serie(0, 1, 30, s => [mix(C(a), C(b), s), y - 6 - h * 4 * s * (1 - s)]); tratto(arco(4, re_, 40), 1.4, .7, [5, 4]); tratto(arco(tDa, tA, 78), 1.4, .55, [5, 4]); for (const [a, b, h] of [[4, re_, 40], [tDa, tA, 78]]) { const p = arco(a, b, h)[Math.round(f * 30)]; punto(...p, 3.2, .85); } for (const i of [re_, tA]) seg(C(i), y - 6, C(i), y - 1, 1.4, .7);
    sagoma("R", C(lungo ? 7 : 0), Y, u * .92, 0); sagoma("R", mix(C(tDa), C(tA), f), Y, u * .92, 0); sagoma("K", mix(C(4), C(re_), f), Y, u * .98, 0); scritta(lungo ? "0-0-0" : "0-0", lungo ? 310 : 50, 34, 24, .8, 1);
  }
  function forchetta(t) {
    const x = 72, y = 16, u = 27, C = n => CASA(n, x, y, u), N = C("c7"), b = .5 + .5 * sin(t * 1.7), k = (t * .5 | 0) % 2; scacchiera_(x, y, u); posizione("r3kb1r/ppN2ppp/2n5/8/8/8/PPP2PPP/R1B1K2R", x, y, u); for (const n of ["a8", "e8"]) { const p = C(n); cerchio(...p, u * (.6 + .06 * b), 1.7, .45 + .35 * b); }
    for (const [n, i] of [["a8", 0], ["e8", 1]]) { const p = C(n), via = [N, [N[0] + (p[0] - N[0]), N[1]], p]; tratto(via, 1.7, .72, [4, 3]); const s = t * .5 % 1 * 3; if (i === k) { const z = s < 2 ? [mix(N[0], p[0], s / 2), N[1]] : [p[0], mix(N[1], p[1], s - 2)]; punto(...z, 3.2, .9); } } scritta("Cc7+", 322, 38, 17, .8);
  }
  function pedoni(t) {                                    // catene di pedoni della difesa francese, con la rottura c5
    const x = 72, y = 16, u = 27, C = n => CASA(n, x, y, u); scacchiera_(x, y, u); const cat = (l, a) => tratto(l.map(C), 5, a); cat(["b2", "c3", "d4", "e5"], .2); cat(["f7", "e6", "d5"], .2); posizione("8/pp3ppp/4p3/2ppP3/3P4/2P5/PP3PPP/8", x, y, u); const g = (n, m) => { const a = C(n), b = C(m), k = .5 + .5 * sin(t * 1.3); freccia(mix(a[0], b[0], .28), mix(a[1], b[1], .28), mix(a[0], b[0], .72 + .1 * k), mix(a[1], b[1], .72 + .1 * k), 2.2, .85); }; g("c5", "d4"); g("f2", "f4");
    for (const [l, s] of [[["b2", "c3", "d4", "e5"], 0], [["f7", "e6", "d5"], .5]]) { const p = l.map(C), k = ((t * .22 + s) % 1) * (p.length - 1), i = min(p.length - 2, k | 0); punto(mix(p[i][0], p[i + 1][0], k - i), mix(p[i][1], p[i + 1][1], k - i), 3, .7); }
  }
  const PARTITA = "e4 e5 Cf3 d6 d4 Ag4 dxe5 Axf3 Dxf3 dxe5 Ac4 Cf6 Db3 De7 Cc3 c6 Ag5 b5 Cxb5 cxb5".split(" ");
  function formulario(t) {                                // la partita dell'Opera si scrive da sola sul formulario
    const x = 70, y = 12, w = 220, h = 228, n = PARTITA.length, g = (t * .7 + 7) % (n + 5), P = (i, u = 0) => [x + (i % 2 ? 148 : 72) + u, y + 48 + (i >> 1) * 18]; const f = [[x, y], [x + w - 20, y], [x + w, y + 20], [x + w, y + h], [x, y + h], [x, y]]; tratto(f.map(([a, b]) => [a + 6, b + 6]), .8, .28); bianco(f); tratto(f, 1.6, .78); tratto([[x + w - 20, y], [x + w - 20, y + 20], [x + w, y + 20]], 1, .6); trama([[x + w - 20, y], [x + w - 20, y + 20], [x + w, y + 20]], 2.6, .8, .4);
    scritta("Morphy", x + 92, y + 22, 14, .72); scritta("Parigi 1858", x + 168, y + 22, 10.5, .55); for (let i = 0; i <= 10; i++) seg(x + 12, y + 39 + i * 18, x + w - 12, y + 39 + i * 18, i ? .6 : 1.2, i ? .3 : .6); for (const X of [40, 118]) seg(x + X, y + 39, x + X, y + 219, .8, .42); for (let i = 0; i < 10; i++) scritta(i + 1 + ".", x + 26, P(i * 2)[1] + 1, 12.5, .5, 1);
    for (let i = 0; i < n; i++) { const u = lim(g - i); if (u <= 0) break; const [X, Y] = P(i); c.save(); c.beginPath(); c.rect(X - 32, Y - 12, 14 + 58 * u, 24); c.clip(); scritta(PARTITA[i], X, Y + 1, 15, .85); c.restore(); } const i = min(n - 1, g | 0), u = min(1, g - i), [X, Y] = P(i, -20 + 44 * u), a = -.95 + .06 * sin(t * 9) * (g < n), D = (d, k) => [X + d * cos(a) - k * sin(a), Y + 5 + d * sin(a) + k * cos(a)];
    const mat = [D(0, 0), D(13, -4.4), D(92, -4.4), D(92, 4.4), D(13, 4.4), D(0, 0)]; bianco(mat); tratto(mat, 1.3, .8); seg(...D(13, -4.4), ...D(13, 4.4), 1, .6); seg(...D(13, 0), ...D(92, 0), .8, .45); trama([D(82, -4.4), D(92, -4.4), D(92, 4.4), D(82, 4.4)], 2.4, .4, .6); pieno([D(0, 0), D(5, -1.7), D(5, 1.7)], .85);
  }

  /* ---------- TUTTE LE DISCIPLINE (pagine iniziale, Docenti e Studenti; richiesta del docente, 30/12/2026) ---------- */
  function libro(t) {                                     // italiano, latino, greco: la penna scrive davvero, riga dopo riga
    const P = (s, u, v) => [172 + s * u * (132 - 10 * v), 214 - v * 104 - 17 * sin(Math.PI * u ** .62) + 5 * u], bordo = (s, d) => [...serie(0, 1, 24, u => { const p = P(s, u, 0); return [p[0] + s * d * .8 * u, p[1] + d]; })];
    for (const s of [-1, 1]) { for (const d of [9, 6, 3]) tratto(bordo(s, d), .7, .36); const p = [...serie(0, 1, 24, u => P(s, u, 0)), ...serie(1, 0, 24, u => P(s, u, 1))]; bianco(p); tratto(p.concat([p[0]]), 1.5, .7); tratto(serie(0, 1, 16, v => P(s, .035, v)), .6, .25); }
    trama([...serie(0, .13, 8, u => P(1, u, 0)), ...serie(.13, 0, 8, u => P(1, u, 1))], 3.4, .4, .28); tratto(serie(0, 1, 10, v => P(1, 0, v)), 1.4, .7);
    const riga = (s, j, f, a) => { const v = .86 - j * .092; tratto(serie(.14, .14 + .74 * f, 60, u => { const p = P(s, u, v); return [p[0], p[1] - 1.5 * abs(sin(u * 71 + j * 2.3)) * (.5 + .5 * sin(u * 23 + j))]; }), .95, a); };
    for (let j = 0; j < 9; j++) riga(-1, j, j === 8 ? .5 : 1, .5); const g = (t * .16 + 3.4) % 9, n = g | 0, f = max(.02, min(1, (g % 1) * 1.12)); for (let j = 0; j < n; j++) riga(1, j, 1, .5); riga(1, n, f, .62);
    const [X, Y] = P(1, .14 + .74 * f, .86 - n * .092), an = -1.02 + .05 * sin(t * 3), L = 128, Q = (d, k) => [X + d * L * cos(an) - k * sin(an) + 9 * d * d * sin(an) * -1, Y + d * L * sin(an) + k * cos(an) - 9 * d * d * cos(an)];
    const lato = s => serie(.3, 1, 26, d => Q(d, s * (15 * sin(Math.PI * ((d - .3) / .7) ** .7) + .6))), piuma = [...lato(1), ...lato(-1).reverse()]; bianco(piuma); tratto(piuma.concat([piuma[0]]), 1.2, .68);
    for (let i = 0; i < 24; i++) { const d = .33 + i * .027, w = 15 * sin(Math.PI * min(1, (d + .05 - .3) / .7) ** .7); for (const s of [1, -1]) tratto([Q(d, 0), Q(min(1, d + .06), s * w * .93)], .6, .36); } tratto(serie(0, 1, 20, d => Q(d, 0)), 1.5, .78);
    const x = 334, y = 226, v = [[x - 17, y], [x - 19, y - 17], [x - 9, y - 25], [x - 9, y - 32], [x + 9, y - 32], [x + 9, y - 25], [x + 19, y - 17], [x + 17, y], [x - 17, y]]; bianco(v); trama([[x - 17, y], [x - 18.5, y - 14], [x + 18.5, y - 14], [x + 17, y]], 2.8, .7, .5); tratto(v, 1.4, .72); tratto(serie(0, T, 24, a => [x + 9 * cos(a), y - 32 + 2.6 * sin(a)]), 1, .6);
  }
  function tempio(t) {                                    // storia e filosofia: prospetto dorico con assi e misure
    const cx = 180, y0 = 214, b = 268; for (let i = 0; i < 3; i++) { const w = b + 36 - i * 14, y = y0 - i * 7; tratto([[cx - w / 2, y], [cx + w / 2, y], [cx + w / 2, y - 7], [cx - w / 2, y - 7], [cx - w / 2, y]], 1.1, .6); }
    const base = y0 - 21, alt = 92, cap = base - alt, luce = t * .11;
    for (let i = 0; i < 6; i++) { const x = cx - 115 + i * 46, r = h => 11.5 - 2.6 * h - .9 * h * h + .9 * sin(Math.PI * h), l = s => serie(0, 1, 12, h => [x + s * r(h), base - h * (alt - 11)]); for (let k = 1; k < 9; k++) { const a = k / 9 * Math.PI, u = -cos(a); tratto(serie(0, 1, 6, h => [x + u * r(h), base - h * (alt - 11)]), .6, .12 + .42 * max(0, cos(a - 1.57 - 1.1 * sin(luce)))); } tratto(l(1), 1.3, .68); tratto(l(-1), 1.3, .68);
      const Y = cap + 11; tratto([[x - 8.6, Y], [x - 14, Y - 6], [x + 14, Y - 6], [x + 8.6, Y], [x - 8.6, Y]], 1, .62); tratto([[x - 15.5, Y - 6], [x + 15.5, Y - 6], [x + 15.5, Y - 11], [x - 15.5, Y - 11], [x - 15.5, Y - 6]], 1.1, .66); }
    const w = 262, A = cx - w / 2, B = cx + w / 2; tratto([[A, cap], [B, cap], [B, cap - 14], [A, cap - 14], [A, cap]], 1.2, .66); tratto([[A, cap - 14], [A, cap - 31], [B, cap - 31], [B, cap - 14]], 1.2, .66);
    for (let i = 0; i < 12; i++) { const x = A + 5 + i * (w - 17) / 11 - .5; for (let k = 0; k < 4; k++) seg(x + k * 2.6, cap - 15, x + k * 2.6, cap - 30, k % 3 ? .7 : 1, .5); }
    const Y = cap - 31, F = [[A - 9, Y], [B + 9, Y], [cx, Y - 40]]; tratto([[A - 9, Y], [B + 9, Y], [B + 9, Y - 4], [A - 9, Y - 4], [A - 9, Y]], 1, .6); tratto([[A - 9, Y - 4], [cx, Y - 44], [B + 9, Y - 4]], 1.6, .74); const g = [[A + 14, Y - 7], [cx, Y - 37], [B - 14, Y - 7], [A + 14, Y - 7]]; trama(g, 4, -.5, .3); tratto(g, .9, .5);
    seg(cx, 6, cx, 240, .8, .42, [9, 3, 2, 3]); seg(A, 232, B, 232, .8, .5); for (let i = 0; i < 7; i++) { const x = i === 0 ? A : i === 6 ? B : cx - 92 + (i - 1) * 46; seg(x - 3, 235, x + 3, 229, 1, .6); } seg(12, base, 12, cap, .8, .5); seg(9, base + 3, 15, base - 3, 1, .6); seg(9, cap + 3, 15, cap - 3, 1, .6); seg(16, base, 34, base, .6, .3, [3, 3]); seg(16, cap, 40, cap, .6, .3, [3, 3]);
  }
  function prospettiva1(t) {                              // arte: portico in prospettiva centrale; si sposta l'occhio, si sposta il punto di fuga
    const vx = 180 + 46 * sin(t * .13), vy = 112, x0 = 26, x1 = 334, y0 = 14, y1 = 230, P = (X, Y, z) => { const s = 1 / (1 + z); return [vx + (X - vx) * s, vy + (Y - vy) * s]; }, Z = [0, .28, .68, 1.25, 2.1, 3.5];
    for (let i = 0; i <= 10; i++) { const X = mix(x0, x1, i / 10); seg(...P(X, y1, 0), ...P(X, y1, 3.5), .75, .42); } for (let k = 0; k <= 15; k++) { const z = 3.5 * (k / 15) ** 1.7; seg(...P(x0, y1, z), ...P(x1, y1, z), .75, .42); }
    for (let k = 0; k < 15; k++) for (let i = 0; i < 10; i++) if ((i + k) % 2 && k < 11) { const a = 3.5 * (k / 15) ** 1.7, b = 3.5 * ((k + 1) / 15) ** 1.7, u = mix(x0, x1, i / 10), v = mix(x0, x1, (i + 1) / 10); trama([P(u, y1, a), P(v, y1, a), P(v, y1, b), P(u, y1, b)], 3.6, .6, .3); }
    for (const [X, Y] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1]]) seg(...P(X, Y, 3.5), vx, vy, .7, .4, [4, 4]);
    Z.forEach((z, k) => { const a = .78 - k * .07, s = 1.7 - k * .18; for (const [u, v] of [[x0, x0 + 30], [x1 - 30, x1]]) tratto([P(u, y1, z), P(u, y0, z), P(v, y0, z), P(v, y1, z)], s, a); tratto(serie(Math.PI, T, 34, g => P(180 + 124 * cos(g), 132 + 92 * sin(g), z)), s, a); tratto([P(x0, y0, z), P(x1, y0, z)], s, a); if (k < 5) for (const X of [x0 + 30, x1 - 30]) for (const Y of [y0, y1]) seg(...P(X, Y, z), ...P(X, Y, Z[k + 1]), .9, .5); });
    seg(4, vy, 356, vy, .9, .5, [9, 3, 2, 3]); vuoto(vx, vy, 3.6); scritta("V", vx + 1, vy - 13);
  }
  function dna(t) {                                       // scienze: doppia elica e benzene
    const A = [6, 206], B = [318, 34], L = hypot(312, 172), u = [312 / L, -172 / L], n = [-u[1], u[0]], P = (s, k) => [A[0] + u[0] * s + n[0] * k, A[1] + u[1] * s + n[1] * k], R = 34, w = .058, f = s => s * w - t * .32, N = 160;
    for (let s = 6; s < L; s += 9.2) { const a = f(s), k = cos(a) * R, h = cos(a + 2.5) * R; if (abs(k - h) < 7) continue; const m = (k + h) / 2; seg(...P(s, k), ...P(s, m), 1, .5); seg(...P(s, m), ...P(s, h), 1, .28); punto(...P(s, m), 1.3, .5); }
    for (const fase of [0, 2.5]) for (const giro of [0, 1]) { let b = []; for (let i = 0; i <= N; i++) { const s = i * L / N, a = f(s) + fase, davanti = sin(a) > 0; if (davanti == giro) b.push([s, cos(a) * R]); if (davanti != giro || i === N) { if (b.length > 1) { if (giro) bianco([...b.map(([s, k]) => P(s - 3.4, k)), ...b.slice().reverse().map(([s, k]) => P(s + 3.4, k))]); for (const d of [-3.4, 3.4]) tratto(b.map(([s, k]) => P(s + d, k)), giro ? 1.5 : .9, giro ? .76 : .36); } b = []; } } }
    const cx = 286, cy = 188, r = 30, V = i => [cx + r * cos(i * T / 6 + .52), cy + r * sin(i * T / 6 + .52)]; for (let i = 0; i < 6; i++) { const a = V(i), b = V(i + 1), g = i * T / 6 + .52, H = [cx + 49 * cos(g), cy + 49 * sin(g)]; seg(...a, ...b, 1.5, .72); if (i % 2) { const q = .82; seg(cx + (a[0] - cx) * q, cy + (a[1] - cy) * q, cx + (b[0] - cx) * q, cy + (b[1] - cy) * q, 1.1, .6); } seg(...a, ...H, 1, .55); }
    for (let i = 0; i < 6; i++) { const g = i * T / 6 + .52; atomo(...V(i), 6.5, 1); atomo(cx + 51 * cos(g), cy + 51 * sin(g), 4.2); }
  }
  function atomo(x, y, r, pieno_) { const p = serie(0, T, 26, a => [x + r * cos(a), y + r * sin(a)]); bianco(p); if (pieno_) trama(p, 2.4, .8, .5); tratto(p, 1.2, .72); }
  function circuito(t) {                                  // informatica: semisommatore, con i valori che cambiano (S = A ⊕ B, R = A · B)
    const n = Math.floor(t / 3.2) % 4, a = n >> 1, b = n & 1, S = a ^ b, R = a & b, m = lis((t / 3.2 % 1) * 1.5), filo = (p, v) => { tratto(p, v ? 2 : 1, v ? .82 : .42); if (v) { let L = 0; const d = p.slice(1).map((q, i) => hypot(q[0] - p[i][0], q[1] - p[i][1])), tot = d.reduce((x, y) => x + y, 0); L = m * tot; for (let i = 0; i < d.length; i++) { if (L <= d[i]) { const k = L / d[i]; punto(mix(p[i][0], p[i + 1][0], k), mix(p[i][1], p[i + 1][1], k), 3, .9); break; } L -= d[i]; } } };
    for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) { if (q > .15) { c.fillStyle = `rgba(${K},${.2 * PESO})`; c.fillRect(21 + i * 29, 22 + j * 29, 1.4, 1.4); } }
    filo([[46, 60], [196, 60]], a); filo([[46, 104], [196, 104]], b); filo([[92, 60], [92, 164], [190, 164]], a); filo([[126, 104], [126, 208], [190, 208]], b); punto(92, 60, 3.2); punto(126, 104, 3.2); filo([[268, 82], [316, 82]], S); filo([[256, 186], [316, 186]], R);
    const xo = [...serie(-1, 1, 20, v => [186 + 14 * (1 - v * v), 82 + 36 * v]), ...serie(1, -1, 40, v => [268 - 82 * abs(v) ** 1.9 + 2 * (1 - abs(v)) * 0, 82 + 36 * v])]; bianco(xo); trama(xo, 5, .8, .24); tratto(xo.concat([xo[0]]), 1.7, .78); tratto(serie(-1, 1, 20, v => [177 + 14 * (1 - v * v), 82 + 36 * v]), 1.7, .78);
    const an = [[190, 150], [220, 150], ...serie(-Math.PI / 2, Math.PI / 2, 24, g => [220 + 36 * cos(g), 186 + 36 * sin(g)]), [190, 222], [190, 150]]; bianco(an); trama(an, 5, .8, .24); tratto(an, 1.7, .78);
    for (const [x, y, l, v, s] of [[34, 60, "A", a, -1], [34, 104, "B", b, -1], [328, 82, "S", S, 1], [328, 186, "R", R, 1]]) { const p = [[x - 12, y - 12], [x + 12, y - 12], [x + 12, y + 12], [x - 12, y + 12], [x - 12, y - 12]]; bianco(p); if (v) pieno(p, .14); tratto(p, 1.3, .7); scritta(String(v), x, y + 1, 16, .85, 1); scritta(l, x + s * 0, y - 22, 15); } scritta("⊕", 232, 83, 19, .7, 1); scritta("·", 222, 184, 30, .8, 1);
  }
  function bilancia(t) {                                  // diritto ed economia
    const cx = 180, cy = 44, a = .085 * sin(t * .55) + .03 * sin(t * 1.27), L = 118, H = 96;
    tratto([[cx - 58, 232], [cx + 58, 232], [cx + 52, 222], [cx - 52, 222], [cx - 58, 232]], 1.4, .72); trama([[cx - 58, 232], [cx + 58, 232], [cx + 52, 222], [cx - 52, 222]], 3, .7, .4); tratto([[cx - 30, 222], [cx - 24, 212], [cx + 24, 212], [cx + 30, 222]], 1.2, .66);
    const col = [[11, 212], [11, 206], [7, 200], [5, 176], [6.5, 130], [4.5, 84], [8, 80], [8, 75], [4, 71], [3.4, 52]]; for (const s of [1, -1]) tratto(col.map(([r, y]) => [cx + s * r, y]), 1.4, .72); for (const k of [-.55, 0, .55]) tratto(col.slice(2, 6).map(([r, y]) => [cx + k * r, y]), .7, .34); for (const [r, y] of [[11, 206], [7, 200], [8, 80], [8, 75]]) seg(cx - r, y, cx + r, y, .9, .55);
    const E = s => [cx + s * L * cos(a), cy + s * L * sin(a)], giogo = [...serie(-1, 1, 30, v => [cx + v * L * cos(a) + (7 * (1 - v * v) + 1.4) * sin(a), cy + v * L * sin(a) - (7 * (1 - v * v) + 1.4) * cos(a)]), ...serie(1, -1, 30, v => [cx + v * L * cos(a) - 2.4 * sin(a), cy + v * L * sin(a) + 2.4 * cos(a)])]; bianco(giogo); trama(giogo, 3.4, .8, .34); tratto(giogo.concat([giogo[0]]), 1.4, .76);
    seg(cx, cy, cx + 30 * sin(-a), cy + 30 * cos(a), 1.6, .8); angolo(cx, cy, 33, Math.PI / 2 - .32, Math.PI / 2 + .32, .8, .5); for (let i = -4; i <= 4; i++) seg(cx + 33 * sin(i * .08), cy + 33 * cos(i * .08), cx + (i ? 36 : 39) * sin(i * .08), cy + (i ? 36 : 39) * cos(i * .08), .8, .5); atomo(cx, cy, 5, 1); tratto([[cx, cy - 9], [cx - 4, cy - 18], [cx, cy - 27], [cx + 4, cy - 18], [cx, cy - 9]], 1.2, .7);
    for (const s of [-1, 1]) { const [x, y] = E(s), o = 3 * sin(t * .8 + s), X = x + o, Y = y + H, r = 42; for (const k of [-1, -.12, 1]) seg(x, y, X + k * r, Y + (abs(k) < 1 ? 7 : 0), .8, .55); atomo(x, y, 2.6);
      const cil = (x, y, r, h, tr) => { const p = [...serie(Math.PI, 0, 20, g => [x + r * cos(g), y + r * .22 * sin(g)]), ...serie(0, Math.PI, 20, g => [x + r * cos(g), y - h - r * .22 * sin(g)])]; bianco(p); if (tr) trama([...serie(Math.PI, 0, 20, g => [x + r * cos(g), y + r * .22 * sin(g)]), [x + r, y - h], [x - r, y - h]], tr, 1.57, .4); tratto(p.concat([p[0]]), 1.1, .68); tratto(serie(0, T, 30, g => [x + r * cos(g), y - h + r * .22 * sin(g)]), 1, .6); };
      const piatto = [...serie(Math.PI, T, 30, g => [X + r * cos(g), Y + 8.5 * sin(g)])]; tratto(piatto, 1, .5); if (s < 0) { for (let i = 0; i < 5; i++) cil(X - 13, Y + 3 - i * 5, 12, 5, 2.2); for (let i = 0; i < 3; i++) cil(X + 14, Y + 4 - i * 5, 12, 5, 2.2); } else { cil(X - 9, Y + 4, 15, 21, 3.4); cil(X - 9, Y - 17, 5, 5, 0); cil(X + 17, Y + 4, 9, 13, 3.4); }
      tratto(serie(0, Math.PI, 30, g => [X + r * cos(g), Y + 8.5 * sin(g)]), 1.5, .76); const fondo_ = serie(0, Math.PI, 30, g => [X + r * cos(g), Y + 17 * sin(g)]); trama([...fondo_, ...serie(Math.PI, 0, 30, g => [X + r * cos(g), Y + 8.5 * sin(g)])], 2.8, 0, .4); tratto(fondo_, 1.5, .76); }
  }
  function pista(t) {                                     // scienze motorie: pista a sei corsie, ognuno resta nella sua
    const cx = 180, cy = 122, D = 76, R0 = 42, w = 7.6, giro = r => 4 * D + T * r, S = (r, s) => { const g = giro(r); s = ((s % g) + g) % g; if (s < 2 * D) return [cx - D + s, cy + r, 0]; s -= 2 * D; if (s < Math.PI * r) { const a = Math.PI / 2 - s / r; return [cx + D + r * cos(a), cy + r * sin(a), 1]; } s -= Math.PI * r; if (s < 2 * D) return [cx + D - s, cy - r, 0]; s -= 2 * D; const a = -Math.PI / 2 - s / r; return [cx - D + r * cos(a), cy + r * sin(a), 1]; }, anello = r => serie(0, giro(r), 120, s => S(r, s));
    for (let i = 0; i <= 6; i++) tratto(anello(R0 + i * w), i % 6 ? .8 : 1.7, i % 6 ? .42 : .74);
    for (let i = 0; i < 7; i++) if (i % 2) trama([[cx - D + i * D * 2 / 7, cy - R0 + 8], [cx - D + (i + 1) * D * 2 / 7, cy - R0 + 8], [cx - D + (i + 1) * D * 2 / 7, cy + R0 - 8], [cx - D + i * D * 2 / 7, cy + R0 - 8]], 3.6, 1.57, .22);
    const x0 = cx - D, x1 = cx + D, y0 = cy - R0 + 8, y1 = cy + R0 - 8; tratto([[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]], 1.1, .6); seg(cx, y0, cx, y1, 1, .5); cerchio(cx, cy, 13, 1, .5); for (const s of [-1, 1]) { tratto([[cx + s * D, cy - 19], [cx + s * (D - 20), cy - 19], [cx + s * (D - 20), cy + 19], [cx + s * D, cy + 19]], 1, .5); tratto([[cx + s * D, cy - 9], [cx + s * (D - 8), cy - 9], [cx + s * (D - 8), cy + 9], [cx + s * D, cy + 9]], .8, .45); }
    seg(cx + D, cy + R0, cx + D, cy + R0 + 6 * w, 2.2, .8);
    for (let i = 0; i < 6; i++) { const r = R0 + (i + .5) * w, p = 2 * D + (i ? 0 : 0) + T * i * w, A = S(r - w / 2, 2 * D + T * i * w * (r - w / 2) / r), B = S(r + w / 2, 2 * D + T * i * w * (r + w / 2) / r); if (i) seg(A[0], A[1], B[0], B[1], 1.2, .6);
      const v = 17 + 1.1 * sin(i * 2.4) + .8 * sin(t * .21 + i), s = p + v * t; for (let k = 1; k < 9; k++) { const a = S(r, s - k * 3.4), b = S(r, s - (k + 1) * 3.4); seg(a[0], a[1], b[0], b[1], 1.4, .5 * (1 - k / 9)); } const Q = S(r, s); punto(Q[0], Q[1], 3, .88); }
    seg(cx - D, 222, cx + D, 222, .8, .5); for (const x of [cx - D, cx + D]) { seg(x, 217, x, 227, .9, .55); seg(x, cy + R0 + 6 * w + 3, x, 215, .6, .3, [3, 3]); }
  }
  function nave(t) {                                      // trasporti e logistica: piano di costruzione di una portacontainer
    const mare = 118, chiglia = 140, scafo = [[20, 84], [330, 78], [336, 76], [326, 104], [322, 118], [330, 124], [331, 131], [322, 138], [306, chiglia], [44, chiglia], [36, 130], [24, 122], [18, 104], [20, 84]];
    const C = 18.4, cont = (x, y, k) => { const p = [[x, y], [x + C, y], [x + C, y - 9.6], [x, y - 9.6], [x, y]]; if (k % 3 === 0) trama(p, 2.4, 1.57, .5); else if (k % 3 === 1) trama(p, 3, .7, .4); tratto(p, .95, .58); }; for (let i = 0; i < 12; i++) { const x = 82 + i * 19.6, h = [4, 5, 5, 4, 5, 5, 5, 4, 5, 4, 3, 2][i]; for (let j = 0; j < h; j++) cont(x, 82.4 - i * .16 - j * 9.9, i * 5 + j * 7 + (i * j) % 4); }
    const ponte = [[40, 83], [40, 40], [36, 40], [36, 31], [74, 31], [74, 40], [70, 40], [70, 83]]; bianco(ponte); tratto(ponte, 1.4, .72); for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) tratto([[45 + i * 6, 76 - j * 8], [48 + i * 6, 76 - j * 8], [48 + i * 6, 72.6 - j * 8], [45 + i * 6, 72.6 - j * 8], [45 + i * 6, 76 - j * 8]], .7, .45); seg(40, 35.5, 70, 35.5, 1.6, .55); seg(56, 31, 56, 14, 1.2, .66); seg(50, 19, 62, 19, 1, .6); tratto([[24, 84], [24, 60], [35, 60], [35, 83]], 1.1, .62);
    trama([[19, mare], [322, mare], [330, 124], [331, 131], [322, 138], [306, chiglia], [44, chiglia], [36, 130]], 4, 0, .3); tratto(scafo, 1.8, .8); for (let k = 1; k < 4; k++) tratto(serie(0, 1, 30, u => [mix(20 + k, 330 - k * 1.5, u), mix(84 + k * 8.5, 80 + k * 8.5, u) + 3 * sin(u * Math.PI)]), .6, .3);
    tratto(serie(0, 360, 90, x => [x, mare + 1.7 * sin(x * .075 - t * 1.1) + .8 * sin(x * .16 + t * .7)]), 1.2, .6);
    const cl = 230, b = (x, k) => { const u = lim((x - (22 + (3 - k) * 7)) / (308 - (3 - k) * 14)); return (48 - (3 - k) * 5) * (1 - (1 - min(1, u * 3.4)) ** 2.4) * (1 - max(0, (u - .62) / .38) ** (2.5 - (3 - k) * .3)); }; for (let k = 0; k < 4; k++) tratto(serie(20, 334, 90, x => [x, cl - b(x, k)]), k === 3 ? 1.7 : .8, k === 3 ? .74 : .42); seg(8, cl, 352, cl, .9, .5, [9, 3, 2, 3]);
    for (let i = 0; i <= 10; i++) { const x = 32 + i * 29.2; seg(x, 142, x, cl, .6, .3, [3, 3]); seg(x, 86, x, chiglia, .6, .24); if (i % 2 === 0) scritta(String(i), x, cl + 11, 11.5, .5, 1); }
  }

  function globo(t) {
    const cx = 180, cy = 124, r = 100, il = .41, P = (la, lo) => { const x = cos(la) * sin(lo), y0 = sin(la), z0 = cos(la) * cos(lo), y = y0 * cos(.32) - z0 * sin(.32), z = y0 * sin(.32) + z0 * cos(.32); return [cx + r * (x * cos(il) + y * sin(il)), cy - r * (y * cos(il) - x * sin(il)), z]; };
    const linea = (n, f, s, a) => { let b = []; const o = []; serie(0, 1, n, f).forEach(p => { if (p[2] > 0) b.push(p); else if (b.length) { o.push(b); b = []; } }); if (b.length) o.push(b); o.forEach(p => tratto(p, s, a)); };
    const g = t * .06; cerchio(cx, cy, r, 1.7, .72); for (let i = 0; i < 12; i++) linea(60, s => P(mix(-Math.PI / 2, Math.PI / 2, s), g + i * T / 12), .8, .4); for (let j = -2; j <= 2; j++) linea(90, s => P(j * .5236, s * T), j ? .75 : 1.3, j ? .38 : .62);
    for (const [a, b] of [[[.71, .28], [.61, 2.44]], [[.71, .28], [.71, -1.29]], [[.71, .28], [-.58, .32]], [[-.4, -.75], [.71, .28]]]) { const V = ([la, lo]) => [cos(la) * cos(lo), cos(la) * sin(lo), sin(la)], A = V(a), B = V(b), w = Math.acos(A[0] * B[0] + A[1] * B[1] + A[2] * B[2]); linea(40, s => { const h = i => (sin((1 - s) * w) * A[i] + sin(s * w) * B[i]) / sin(w), z = h(2); return P(Math.asin(lim(z, -1, 1)), atan2(h(1), h(0)) + g); }, 1.6, .75); const p = P(b[0], b[1] + g); if (p[2] > 0) punto(p[0], p[1], 2.6); }
    const R = P(.71, .28 + g); if (R[2] > 0) vuoto(R[0], R[1], 4); const ax = [sin(il), -cos(il)]; seg(cx + ax[0] * (r * .95), cy + ax[1] * (r * .95), cx + ax[0] * (r + 22), cy + ax[1] * (r + 22), 1.3, .6); seg(cx - ax[0] * r, cy - ax[1] * r, cx - ax[0] * (r + 22), cy - ax[1] * (r + 22), 1.3, .6);
    angolo(cx, cy, r + 14, -1.05, .75, .8, .4);
  }
  const PAGINE = { 
    matematica: [parabola, cono, goniometria, pitagora, icosaedro, rettangoli, tartaglia, vettori, gauss, aurea, radici, insiemi],
    fisica: [piano, dipolo, fenditure, keplero, pendolo, lente, carnot, conoLuce, rete, livelli, urto, induzione],
    scacchi: [prospettiva, donna, cavallo, matto, cavalloGrande, formulario, ottoDonne, re, orologio, forchetta, arrocco, pedoni],
    neutro: [libro, goniometria, tempio, circuito, globo, keplero, prospettiva1, bilancia, dna, nave, pista] };      // undici tavole, una per area disciplinare

  /* ---------- impaginazione: quattro tavole ai margini, il centro resta libero per i testi ---------- */
  function disegna(ctx, w, h, tema, t, avanz, testa, fondo = h) {
    c = ctx; K = INCH[tema]; const F = PAGINE[tema]; c.clearRect(0, 0, w, h); c.lineCap = "round"; c.lineJoin = "round";
    const stretto = w < 760, marg = (w - 1100) / 2, alto = h - testa;
    /* quando le tavole sono più dei posti si danno il cambio, un angolo alla volta: su cellulare due posti, su computer quattro */
    const fermo = avanz === Infinity, posti_n = stretto ? 2 : 4, gira = F.length > posti_n, GIRO = stretto ? 11 : 18, k1 = .62, k2 = min(.86, (w - 20) / 360);
    const turno = n => { if (!gira || fermo) return [0, avanz, Infinity]; const primo = GIRO + n * GIRO / posti_n; return t < primo ? [0, t, primo] : [1 + Math.floor((t - primo) / GIRO), (t - primo) % GIRO, GIRO]; };
    const quale = (n, giri) => (SEME + n + posti_n * giri) % F.length;
    const posti = stretto
      ? [[0, w - 360 * k1 + 6, testa + 6, k1], [1, (w - 360 * k2) / 2, fondo - 250 * k2 - 12, k2]]
      : (() => { const k = marg > 250 ? min((marg - 14) / 360, alto * .46 / 250, 1.45) : lim(min(w * .27 / 360, alto * .42 / 250), .6, .98), L = marg > 250 ? max(6, (marg - 360 * k) / 2) : 10; return [[0, L, testa + 14, k], [1, w - L - 360 * k, testa + 14, k], [2, L, fondo - 250 * k - 14, k], [3, w - L - 360 * k, fondo - 250 * k - 14, k]]; })();
    posti.forEach(([, x, y, k], n) => { const [giri, qui, durata] = turno(n), i = quale(n, giri); q = lim((qui - (giri ? 0 : n * .35)) / (stretto ? 3 : 4.2)); ordine = 0; c.save(); c.translate(x, y); c.scale(k, k);
      PESO = (stretto ? (n ? .7 : .4) : marg > 250 ? 1 : .8) * (durata === Infinity ? 1 : lis((durata - qui) / 1.1));
      F[i](t + i * 5); c.restore(); });
    /* sfumatura: verso il centro i segni si spengono, così titoli e sottotitoli restano puliti */
    if (!stretto) { const m = lim(390 / w, 0, .34), g = c.createLinearGradient(0, 0, w, 0), ombra = "rgba(0,0,0,.08)"; g.addColorStop(0, "#000"); g.addColorStop(.5 - m, "#000"); g.addColorStop(.5 - m + .07, ombra); g.addColorStop(.5 + m - .07, ombra); g.addColorStop(.5 + m, "#000"); g.addColorStop(1, "#000"); c.globalCompositeOperation = "destination-in"; c.fillStyle = g; c.fillRect(0, 0, w, h); c.globalCompositeOperation = "source-over"; }
  }
  /* ritmo: 30 disegni al secondo; se il dispositivo è lento si abbassa la definizione, poi i disegni al secondo, soprattutto mentre si scorre la pagina (senza mai fermarsi: richiesta del docente, 30/12/2026) */
  const RITMO=()=>{let med=0,n=0,liv=0,ult=0,sc=0,pre=0,len=0,q=0;addEventListener('scroll',()=>{sc=performance.now()},{passive:true});return{k:()=>Math.min(window.devicePixelRatio||1,[2,1.5,1.25,1][liv]),ora:o=>{const g=o-pre;pre=o;if(g<250){len=q++?len*.93+g*.07:g;if(q>30&&len>42&&liv<3){liv++;q=0}}if(o-ult<(liv&&performance.now()-sc<140?62:liv>1?48:31))return false;ult=o;return true},misura(ms){med=n++?med*.9+ms*.1:ms;if(n>12&&med>9&&liv<3){liv++;n=0}}}};
  function avvia(radice) {
    const e = radice.querySelector(".tavole"); if (!e || e.firstChild) return;
    const tl = document.createElement("canvas"), x = tl.getContext("2d"), tema = e.dataset.tavola, fermo = matchMedia("(prefers-reduced-motion: reduce)").matches, copertina = !!e.closest(".copertina"); e.appendChild(tl);
    let t = fermo ? 7 : 0, prima = 0, ultimo = 0;
    const piede = document.querySelector(".piede");
    const R = RITMO();
    const fai = () => { const w = innerWidth, h = innerHeight, k = R.k(), m = Math.round(w * k), n = Math.round(h * k); if (tl.width !== m || tl.height !== n) { tl.width = m; tl.height = n; } x.setTransform(k, 0, 0, k, 0, 0);
      disegna(x, w, h, tema, t, fermo ? Infinity : t, copertina ? 34 : document.getElementById("barra").offsetHeight, piede ? min(h, piede.getBoundingClientRect().top) : h); /* il disegno in basso resta sopra il piè di pagina */
      };
    const giro = o => { if (!tl.isConnected) return; if (!document.hidden && !window.SOSTA && R.ora(o) && (t < 6 || o - ultimo > 48)) { t += min((o - prima) / 1000, .1); prima = o; ultimo = o; const m = performance.now(); fai(); R.misura(performance.now() - m); } requestAnimationFrame(giro); };
    (document.fonts ? Promise.all(['italic 14px "STIX Two Text"', '14px "STIX Two Text"'].map(f => document.fonts.load(f))).catch(() => {}) : Promise.resolve()).then(() => { if (!tl.isConnected) return; if (fermo) { fai(); const r = () => tl.isConnected ? fai() : removeEventListener("resize", r); addEventListener("resize", r); } else requestAnimationFrame(o => { prima = o; giro(o); }); });
  }
  return { seme: n => { SEME = n; }, ha: tema => !!PAGINE[tema], html: tema => `<div class="sfondo-tema scena tavole" aria-hidden="true" data-tavola="${tema}"></div>`, avvia, disegna };
})();
