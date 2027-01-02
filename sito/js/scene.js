/* =====================================================================
   SCENE ANIMATE DEGLI INDIRIZZI (disegnate su canvas, dietro ai contenuti)
   Ogni scena: function (W, H) → { disegna(ctx, t, dt), scura?, alto? }
   t = secondi dall'avvio, dt = secondi dall'ultimo fotogramma.
   scura: pagina con fondo scuro (titoli chiari); alto: spazio da lasciare
   in cima alla pagina (es. il frontone del tempio).
   Regola generale: le scritte non si sovrappongono, si urtano (vedi urti()).
   ===================================================================== */
(function () {
  const rnd = (a, b) => a + Math.random() * (b - a);
  const scegli = a => a[Math.floor(Math.random() * a.length)];
  function rgba(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
  function schiarisci(hex, k) { const n = parseInt(hex.slice(1), 16); const f = c => Math.round(c + (255 - c) * k); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; }
  function scurisci(hex, k) { const n = parseInt(hex.slice(1), 16); const f = c => Math.round(c * (1 - k)); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; }
  /* falce di luna: cerchio meno un cerchio spostato, ritagliata dentro il cerchio esterno (niente pezzi che escono) */
  function falce(ctx, x, y, R, dx, dy, r, col) { const d = Math.ceil(R * 2 + 4), c = nuovaTela(); c.width = d * 2; c.height = d * 2; const q = c.getContext("2d"); q.scale(2, 2);
    q.fillStyle = col; q.beginPath(); q.arc(d / 2, d / 2, R, 0, Math.PI * 2); q.fill(); q.globalCompositeOperation = "destination-out"; q.fillStyle = "#000"; q.beginPath(); q.arc(d / 2 + dx, d / 2 + dy, r, 0, Math.PI * 2); q.fill();
    ctx.drawImage(c, x - d / 2, y - d / 2, d, d); }
  const SERIF = "'Times New Roman','Libro Serif',Times,serif";
  const VIVI = ["#ff3b30", "#ff9500", "#ffcc00", "#34c759", "#00c7be", "#007aff", "#af52de", "#ff2d55", "#5856d6"];

  /* ---------- urti tra corpi (cerchi "c" o rettangoli "r"): nessuna sovrapposizione ---------- */
  function contatto(a, b) {
    if (a.f === "c" && b.f === "c") { const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.01, m = a.r + b.r; return d < m ? { nx: dx / d, ny: dy / d, ov: m - d } : null; }
    if (a.f === "r" && b.f === "r") { const dx = b.x - a.x, dy = b.y - a.y, ox = a.hw + b.hw - Math.abs(dx), oy = a.hh + b.hh - Math.abs(dy); if (ox <= 0 || oy <= 0) return null; return ox < oy ? { nx: Math.sign(dx) || 1, ny: 0, ov: ox } : { nx: 0, ny: Math.sign(dy) || 1, ov: oy }; }
    const inv = a.f === "r", c = inv ? b : a, r = inv ? a : b;
    const px = Math.max(r.x - r.hw, Math.min(c.x, r.x + r.hw)), py = Math.max(r.y - r.hh, Math.min(c.y, r.y + r.hh));
    let dx = px - c.x, dy = py - c.y, d = Math.hypot(dx, dy); if (d >= c.r) return null; if (d < 0.01) { dx = r.x - c.x; dy = r.y - c.y; d = Math.hypot(dx, dy) || 1; }
    const n = { nx: dx / d, ny: dy / d, ov: c.r - d }; if (inv) { n.nx *= -1; n.ny *= -1; } return n;
  }
  function urti(corpi, W, H, alto) {
    alto = alto || 0;
    corpi.forEach(a => { const ex = a.f === "c" ? a.r : a.hw, ey = a.f === "c" ? a.r : a.hh;
      if (a.x < ex) { a.x = ex; a.vx = Math.abs(a.vx); } if (a.x > W - ex) { a.x = W - ex; a.vx = -Math.abs(a.vx); }
      if (a.y < alto + ey) { a.y = alto + ey; a.vy = Math.abs(a.vy); } if (a.y > H - ey) { a.y = H - ey; a.vy = -Math.abs(a.vy); } });
    for (let i = 0; i < corpi.length; i++) for (let j = i + 1; j < corpi.length; j++) {
      const a = corpi[i], b = corpi[j], k = contatto(a, b); if (!k) continue;
      const ma = a.m || 1, mb = b.m || 1, ta = mb / (ma + mb), tb = ma / (ma + mb);
      a.x -= k.nx * k.ov * ta; a.y -= k.ny * k.ov * ta; b.x += k.nx * k.ov * tb; b.y += k.ny * k.ov * tb;
      const p = (a.vx - b.vx) * k.nx + (a.vy - b.vy) * k.ny;
      if (p > 0) { const q = 2 * p / (ma + mb); a.vx -= q * mb * k.nx; a.vy -= q * mb * k.ny; b.vx += q * ma * k.nx; b.vy += q * ma * k.ny; }
    }
  }
  /* solo separazione tra corpi (senza pareti): chi si tocca rimbalza e si allontana, non si sovrappone mai */
  function separa(corpi, giri) {
    for (let g = 0; g < (giri || 1); g++) for (let i = 0; i < corpi.length; i++) for (let j = i + 1; j < corpi.length; j++) {
      const a = corpi[i], b = corpi[j], k = contatto(a, b); if (!k) continue;
      const ma = a.m || 1, mb = b.m || 1, ta = mb / (ma + mb), tb = ma / (ma + mb);
      a.x -= k.nx * (k.ov + 0.5) * ta; a.y -= k.ny * (k.ov + 0.5) * ta; b.x += k.nx * (k.ov + 0.5) * tb; b.y += k.ny * (k.ov + 0.5) * tb;
      const p = (a.vx - b.vx) * k.nx + (a.vy - b.vy) * k.ny;
      if (p > 0) { const q = 2 * p / (ma + mb); a.vx -= q * mb * k.nx; a.vy -= q * mb * k.ny; b.vx += q * ma * k.nx; b.vy += q * ma * k.ny; }
    }
  }
  /* nuvole: si spostano in orizzontale, se si urtano cambiano un po' velocità e quota ma non si sovrappongono mai;
     quando escono da un lato rientrano dall'altro in un punto libero */
  function muoviNuvole(nuvole, dt, W, y0, y1, ew, eh) {
    nuvole.forEach(n => { n.f = "r"; n.hw = ew * n.s; n.hh = eh * n.s; if (n.vx === undefined) { n.vx = n.v; n.vy = 0; } n.m = n.s;
      n.vx += (n.v - n.vx) * Math.min(1, dt * 0.4); n.vy += (0 - n.vy) * Math.min(1, dt * 0.4); n.x += n.vx * dt; n.y += n.vy * dt; });
    if (!nuvole.pronte) { separa(nuvole, 80); nuvole.forEach(n => { n.vx = n.v; n.vy = 0; }); nuvole.pronte = true; }
    separa(nuvole, 2);
    nuvole.forEach(n => {
      if (n.y < y0) { n.y = y0; n.vy = Math.abs(n.vy); } if (n.y > y1) { n.y = y1; n.vy = -Math.abs(n.vy); }
      const fuori = n.v > 0 ? n.x - n.hw > W + 10 : n.x + n.hw < -10;
      if (fuori) { n.x = n.v > 0 ? -n.hw - 10 : W + n.hw + 10;
        for (let k = 0; k < 15; k++) { n.y = y0 + Math.random() * (y1 - y0); if (!nuvole.some(o => o !== n && contatto(n, o))) break; } n.vx = n.v; n.vy = 0; }
    });
  }
  function etichetta(ctx, testo, size) { ctx.font = `italic ${size}px ${SERIF}`; return { hw: ctx.measureText(testo).width / 2 + 8, hh: size * 0.62 + 4 }; }

  /* ---------- strumenti comuni delle scene rifatte (01/01/2027) ---------- */
  /* MEMORIA (02/01/2027): un telefono con poca memoria si può bloccare se gli sfondi già visti restano aperti. Ogni scena registra le tele che crea e, quando la pagina cambia, le svuota;
     immagini e programmi grafici si tengono solo per la scena attuale e per la precedente (così tornare indietro è immediato), poi si liberano: sgombra() */
  let CORRENTE = null, epoca = 0; const nuovaTela = () => { const c = document.createElement("canvas"); if (CORRENTE) CORRENTE.push(c); return c; };
  const svuota = L => { L.forEach(c => { c.width = c.height = 0; }); L.length = 0; };
  const SCHEDE = {}, usaGL = (nome, G, gl, azzera) => { SCHEDE[nome] = { uso: epoca, gl, azzera }; return G; };
  function sgombra() {
    for (const n in SCHEDE) if (SCHEDE[n].uso < epoca - 1) { const s = SCHEDE[n]; delete SCHEDE[n]; s.azzera(); const x = s.gl.getExtension("WEBGL_lose_context"); if (x) x.loseContext(); s.gl.canvas.width = s.gl.canvas.height = 1; }
    for (const n in IMMAGINI) if (USO[n] < epoca - 1 && !/comuni\/(luna|gabbiano2|nuvole|corone|nebulosa)$/.test(n)) { const q = IMMAGINI[n]; delete IMMAGINI[n]; q.then(i => { if (i.close) i.close(); }, () => 0); }
    if (FOGLIO.c && FOGLIO.uso < epoca - 1) { svuota([FOGLIO.c]); FOGLIO.c = FOGLIO.k = null; }
  }
  let DENS = 1;                                        // pixel veri per ogni pixel della pagina: lo imposta il motore prima di creare la scena
  function tela(w, h, disegno) { const c = nuovaTela(); c.width = Math.max(1, Math.ceil(w * DENS)); c.height = Math.max(1, Math.ceil(h * DENS)); const q = c.getContext("2d"); q.scale(DENS, DENS); disegno(q, w, h); c.w = w; c.h = h; return c; }
  /* formule scritte come sui libri: lettere in corsivo, numeri dritti, {numeratore|denominatore} frazione vera, _x indice, ^x esponente, [testo] dritto */
  const LIBRO_F = "'Libro Serif','Times New Roman',Times,serif";
  function componi(q, s, z) {
    const pezzi = []; let i = 0, x = 0, su = z * 0.74, giu = z * 0.24;
    const scrivi = (ch, cors, k, dy) => { const f = `${cors ? "italic " : ""}${z * k}px ${LIBRO_F}`; q.font = f; const w = q.measureText(ch).width; pezzi.push([ch, f, x, dy]); x += w + (cors && k === 1 ? z * 0.03 : 0); };
    while (i < s.length) {
      const c = s[i];
      if (c === "{") { const j = s.indexOf("}", i), [n, d] = s.slice(i + 1, j).split("|"), N = componi(q, n, z * 0.86), D = componi(q, d, z * 0.86), w = Math.max(N.w, D.w) + z * 0.24, a = z * 0.28;
        x += z * 0.08; pezzi.push([N, x + (w - N.w) / 2, -a - N.giu - z * 0.1], [D, x + (w - D.w) / 2, -a + D.su + z * 0.12], { x, w, y: -a }); su = Math.max(su, a + N.su + N.giu + z * 0.1); giu = Math.max(giu, D.su + D.giu - a + z * 0.12); x += w + z * 0.08; i = j + 1; continue; }
      if (c === "[") { const j = s.indexOf("]", i); scrivi(s.slice(i + 1, j), false, 1, 0); i = j + 1; continue; }
      if (c === "_" || c === "^") { scrivi(s[i + 1], /[a-z]/i.test(s[i + 1]), 0.66, c === "_" ? z * 0.17 : -z * 0.36); i += 2; continue; }
      scrivi(c, /[a-zA-ZλΔ]/.test(c) && c !== "Δ", 1, 0); i++;
    }
    return { w: x, su, giu, disegna(g, ox, oy) { pezzi.forEach(p => { if (p.length === 4) { g.font = p[1]; g.fillText(p[0], ox + p[2], oy + p[3]); } else if (p.length === 3) p[0].disegna(g, ox + p[1], oy + p[2]); else g.fillRect(ox + p.x, oy + p.y - z * 0.03, p.w, Math.max(1, z * 0.055)); }); } };
  }
  if (document.fonts) ["", "italic ", "600 "].forEach(k => document.fonts.load(`${k}20px 'Libro Serif'`, "Fx1"));   // pronti prima delle formule
  const misuratore = document.createElement("canvas").getContext("2d");
  function targhetta(testo, z, col) {                  // cartellino con la formula, già pronto: { img, hw, hh }
    const f = componi(misuratore, testo, z), w = f.w + z * 1.1, h = f.su + f.giu + z * 0.62, m = 14;
    const img = tela(w + m * 2, h + m * 2, q => { q.save(); q.shadowColor = col.ombra; q.shadowBlur = 10 * DENS; q.shadowOffsetY = 3 * DENS; q.fillStyle = col.fondo; q.fillRect(m, m, w, h); q.restore();
      q.strokeStyle = col.bordo; q.lineWidth = 1; q.strokeRect(m + 0.5, m + 0.5, w - 1, h - 1); q.fillStyle = col.testo; q.textAlign = "left"; q.textBaseline = "alphabetic"; f.disegna(q, m + z * 0.55, m + z * 0.31 + f.su); });
    return { img, hw: w / 2 + 2, hh: h / 2 + 2 };
  }
  function mostraTarghetta(ctx, e, a) { const k = 0.92 + 0.08 * a; ctx.globalAlpha = a; ctx.drawImage(e.img, e.x - e.img.w * k / 2, e.y - e.img.h * k / 2, e.img.w * k, e.img.h * k); ctx.globalAlpha = 1; }
  /* tinge un disegno già fatto (per esempio di giorno → di notte) senza toccare le parti trasparenti */
  function tingi(c, colore, W, H) { const o = nuovaTela(); o.width = c.width; o.height = c.height; o.getContext("2d").drawImage(c, 0, 0); const q = c.getContext("2d"); q.save(); q.setTransform(c.width / W, 0, 0, c.height / H, 0, 0); q.globalCompositeOperation = "multiply"; q.fillStyle = typeof colore === "function" ? colore(q) : colore; q.fillRect(0, 0, W, H); q.globalCompositeOperation = "destination-in"; q.setTransform(1, 0, 0, 1, 0, 0); q.drawImage(o, 0, 0); q.restore(); return c; }
  function bagliore(r, c, forza) { return tela(r * 2, r * 2, q => { const g = q.createRadialGradient(r, r, 0, r, r, r); g.addColorStop(0, `rgba(${c},${forza})`); g.addColorStop(0.25, `rgba(${c},${forza * 0.45})`); g.addColorStop(0.6, `rgba(${c},${forza * 0.1})`); g.addColorStop(1, `rgba(${c},0)`); q.fillStyle = g; q.fillRect(0, 0, r * 2, r * 2); }); }
  /* rumore morbido in tre dimensioni (nebulose, superfici dei pianeti) */
  const TAB = new Float32Array(4096).map(() => Math.random());
  function rumore(x, y, z) {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), u = x - xi, v = y - yi, w = z - zi, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), c = w * w * (3 - 2 * w);
    const h = (i, j, k) => TAB[(Math.imul(i, 73856093) ^ Math.imul(j, 19349663) ^ Math.imul(k, 83492791)) >>> 7 & 4095], m = (p, q, t) => p + (q - p) * t;
    return m(m(m(h(xi, yi, zi), h(xi + 1, yi, zi), a), m(h(xi, yi + 1, zi), h(xi + 1, yi + 1, zi), a), b), m(m(h(xi, yi, zi + 1), h(xi + 1, yi, zi + 1), a), m(h(xi, yi + 1, zi + 1), h(xi + 1, yi + 1, zi + 1), a), b), c);
  }
  /* cumulo realistico: densità dal rumore, base piatta, cima a cavolfiore; la luce attraversa la nuvola dall'alto a sinistra e la base resta in ombra */
  /* Disegni calcolati una volta per tutte e salvati come immagini (strumenti/sfondi3d/immagini_precalcolate.py): sui telefoni modesti rifarli costava più di mezzo secondo.
     nuvole: sei forme, a sinistra la luce e a destra la sagoma; corone: i raggi del Sole; nebulosa: la Via Lattea sfumata di alcune scene */
  const BASI = {}; let basi = null, quale = 0; const serveGrana = n => n === "scientifico" && !eNotte() ? carica("grana", "comuni").then(i => { BASI.grana = i; }, () => 0) : 0;
  const preparaBasi = () => basi || (basi = Promise.all(["nuvole", "corone", "nebulosa"].map(n => carica(n, "comuni").then(i => { BASI[n] = i; }, () => 0))));
  function cumulo(luce, ombra) {      // ogni scena colora la forma: la luce va dal colore dell'ombra a quello pieno
    const w = 320, h = 170, c = nuovaTela(), N = BASI.nuvole, k = quale++ % 6 * h; c.width = w; c.height = h; if (!N) return c; const q = c.getContext("2d");
    q.drawImage(N, 0, k, w, h, 0, 0, w, h); q.globalCompositeOperation = "multiply"; q.fillStyle = `rgb(${luce.map((v, i) => v - ombra[i])})`; q.fillRect(0, 0, w, h); q.globalCompositeOperation = "lighter"; q.fillStyle = `rgb(${ombra})`; q.fillRect(0, 0, w, h);
    q.globalCompositeOperation = "destination-in"; q.drawImage(N, w, k, w, h, 0, 0, w, h); return c;
  }
  function nuvolaR(x, y, z, n) { let s = 0, a = 0.5, t = 0; for (let k = 0; k < n; k++) { s += a * rumore(x, y, z); t += a; a *= 0.5; x = x * 2.03 + 7.1; y = y * 2.03 + 3.7; z = z * 2.03 + 1.3; } return s / t; }

  /* ------------------------------------------------------------------ */
  /* LICEO SCIENTIFICO: molecole in tre dimensioni (angoli di legame veri) che ruotano e si urtano; quando due si avvicinano
     compare la formula dell'interazione, che urta le altre. Titoli e riquadri della pagina (Z.fissi) sono ostacoli: nulla ci passa dietro */
  function scientifico(W, H, Z) {
    const EL = { H: ["#eef1f6", 9.5], O: ["#dd3a40", 14.5], C: ["#454c58", 15], N: ["#3567d6", 14.5], Na: ["#8f55c9", 17], Cl: ["#27a862", 18], S: ["#e6b312", 17] };
    const q3 = 1 / Math.sqrt(3), cs = (g, r) => [Math.sin(g * Math.PI / 180) * r, Math.cos(g * Math.PI / 180) * r, 0], anello = (r, e) => Array.from({ length: 6 }, (_, i) => [e, ...cs(i * 60, r)]);
    const MOL = [
      { a: [["O", 0, 0, 0], ["H", ...cs(52.25, 1)], ["H", ...cs(-52.25, 1)]], l: [[0, 1, 1], [0, 2, 1]] },
      { a: [["O", -1.25, 0, 0], ["C", 0, 0, 0], ["O", 1.25, 0, 0]], l: [[0, 1, 2], [1, 2, 2]] },
      { a: [["C", 0, 0, 0], ["H", 1.1 * q3, 1.1 * q3, 1.1 * q3], ["H", -1.1 * q3, -1.1 * q3, 1.1 * q3], ["H", -1.1 * q3, 1.1 * q3, -1.1 * q3], ["H", 1.1 * q3, -1.1 * q3, -1.1 * q3]], l: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]] },
      { a: [["N", 0, 0, 0], ["H", 0.97, 0, 0.39], ["H", -0.485, 0.84, 0.39], ["H", -0.485, -0.84, 0.39]], l: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] },
      { a: [["O", -0.66, 0, 0], ["O", 0.66, 0, 0]], l: [[0, 1, 2]] },
      { a: [["Na", 0, 0, 0]], l: [], carica: 1 }, { a: [["Cl", 0, 0, 0]], l: [], carica: -1 },
      { a: [["C", -0.68, 0, 0], ["C", 0.68, 0, 0], ["H", -1.24, -0.92, 0], ["H", -1.24, 0.92, 0], ["H", 1.24, -0.92, 0], ["H", 1.24, 0.92, 0]], l: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]] },
      { a: [["N", -0.62, 0, 0], ["N", 0.62, 0, 0]], l: [[0, 1, 3]] },
      { a: [["S", 0, 0, 0], ["O", ...cs(59.5, 1.3)], ["O", ...cs(-59.5, 1.3)]], l: [[0, 1, 2], [0, 2, 2]] },
      { a: anello(1.35, "C").concat(anello(2.35, "H")), l: [0, 1, 2, 3, 4, 5].flatMap(i => [[i, (i + 1) % 6, i % 2 ? 1 : 2], [i, i + 6, 1]]), grande: true }
    ];
    const COULOMB = "F = k{q_1q_2|r^2}", NEUTRE = ["F = G{m_1m_2|r^2}", "U = −G{m_1m_2|r}", "E = mc^2", "E = hf", "p = mv", "F = ma", "λ = {h|p}", "pV = nRT", "a^2 + b^2 = c^2", "F = −kx", "E = {1|2}mv^2", "ΔU = Q − L"], CARICHE = ["U = k{q_1q_2|r}", "E = k{Q|r^2}", "F = qE"];
    const stretto = W < 600, u = stretto ? 20 : 27, kr = u / 24, fissi = Z.fissi;
    const COL = { fondo: "rgba(255,255,255,.95)", bordo: "rgba(31,79,163,.5)", testo: "#1b2f63", ombra: "rgba(30,60,130,.22)" }, pronte = {};
    const cartellino = s => pronte[s] || (pronte[s] = targhetta(s, stretto ? 15 : 19, COL));

    /* fondo: luce morbida e carta millimetrata */
    const fondo = tela(W, H, q => {
      const g = q.createLinearGradient(0, 0, W * 0.5, H); g.addColorStop(0, "#dfeafa"); g.addColorStop(0.5, "#f3f8fe"); g.addColorStop(1, "#d9e6f8"); q.fillStyle = g; q.fillRect(0, 0, W, H);
      const P = 22; for (let k = 0; k * P < Math.max(W, H); k++) { q.fillStyle = k % 5 ? "rgba(45,95,180,.055)" : "rgba(45,95,180,.13)"; q.fillRect(k * P, 0, 1, H); q.fillRect(0, k * P, W, 1); }
      [[0.5, 0.1, 0.6, "#ffffff", 0.85], [0.12, 0.75, 0.42, "#bcd6fb", 0.5], [0.92, 0.55, 0.4, "#cfd0fa", 0.45], [0.6, 1, 0.4, "#bfe6ee", 0.45]].forEach(([x, y, r, c, a]) => { r *= Math.max(W, H); const l = q.createRadialGradient(W * x, H * y, 0, W * x, H * y, r); l.addColorStop(0, rgba(c, a)); l.addColorStop(1, rgba(c, 0)); q.fillStyle = l; q.fillRect(0, 0, W, H); });
    });
    /* atomi già pronti: sfera con luce in alto a sinistra, riflesso e luce di rimbalzo in basso a destra */
    const sfere = {};
    for (const e in EL) { const [c, r0] = EL[e], r = r0 * kr * 1.35, L = r * 2 + 4; sfere[e] = tela(L, L, q => { const o = L / 2, cerchio = () => { q.beginPath(); q.arc(o, o, r, 0, 7); };
      let g = q.createRadialGradient(o - r * 0.38, o - r * 0.45, r * 0.05, o - r * 0.1, o - r * 0.12, r * 1.18); g.addColorStop(0, schiarisci(c, 0.62)); g.addColorStop(0.35, schiarisci(c, 0.16)); g.addColorStop(0.68, c); g.addColorStop(1, scurisci(c, e === "H" ? 0.42 : 0.62)); q.fillStyle = g; cerchio(); q.fill();
      q.save(); cerchio(); q.clip(); g = q.createRadialGradient(o - r * 0.25, o - r * 0.3, r * 0.92, o - r * 0.25, o - r * 0.3, r * 1.45); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(215,232,255,.5)"); q.fillStyle = g; q.fillRect(0, 0, L, L); q.restore();
      q.save(); q.translate(o - r * 0.36, o - r * 0.48); q.rotate(-0.65); q.scale(1, 0.58); g = q.createRadialGradient(0, 0, 0, 0, 0, r * 0.36); g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(0.4, "rgba(255,255,255,.5)"); g.addColorStop(1, "rgba(255,255,255,0)"); q.fillStyle = g; q.beginPath(); q.arc(0, 0, r * 0.36, 0, 7); q.fill(); q.restore(); }); sfere[e].k = L / 2 / r; }
    const ombra = tela(64, 64, q => { const g = q.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "rgba(28,52,105,.3)"); g.addColorStop(0.45, "rgba(28,52,105,.17)"); g.addColorStop(1, "rgba(28,52,105,0)"); q.fillStyle = g; q.fillRect(0, 0, 64, 64); });
    /* molecole lontane, fuori fuoco: danno profondità */
    const lontane = []; for (let i = 0; i < (stretto ? 9 : 20); i++) { const m = MOL[i % MOL.length], k = rnd(0.5, 1.15) * u, R = 3 * k + 20; if (m.grande && stretto) continue;
      lontane.push({ x: rnd(0, W), y: rnd(0, H), vx: rnd(-5, 5), vy: rnd(-4, 4), a: rnd(0, 6), va: rnd(-0.05, 0.05), R, img: tela(R * 2, R * 2, q => m.a.forEach(([e, x, y]) => { const r = EL[e][1] * k / 24 * 1.7, X = R + x * k, Y = R + y * k, g = q.createRadialGradient(X, Y, 0, X, Y, r), c = e === "H" ? "#8ea6cf" : EL[e][0]; g.addColorStop(0, rgba(c, 0.2)); g.addColorStop(0.45, rgba(c, 0.14)); g.addColorStop(1, rgba(c, 0)); q.fillStyle = g; q.beginPath(); q.arc(X, Y, r, 0, 7); q.fill(); })) }); }

    const corpi = [], etichette = [], legami = [];
    const libera = W * (H - 60) - fissi.reduce((s, b) => s + b.hw * b.hh * 4, 0), n = Math.round(Math.min(30, Math.max(stretto ? 11 : 9, libera / (stretto ? 21000 : 27000))));
    for (let i = 0; i < n; i++) {
      const t = MOL[i % MOL.length]; if (t.grande && stretto) continue; let r = 0; t.a.forEach(([e, x, y, z]) => { r = Math.max(r, Math.hypot(x, y, z) * u + EL[e][1] * kr); });
      let x, y, giro = 0; do { x = rnd(r, W - r); y = rnd(70 + r, H - r); } while (++giro < 60 && fissi.some(b => contatto({ f: "c", x, y, r }, b)));
      const th = rnd(0, 6.28), z = rnd(-1, 1), s = Math.sqrt(1 - z * z);
      corpi.push({ f: "c", t, x, y, vx: rnd(-24, 24), vy: rnd(-24, 24), r: r + 4, m: t.a.length + 1, asse: [Math.cos(th) * s, Math.sin(th) * s, z], ang: rnd(0, 6), va: rnd(0.25, 0.7) * (Math.random() < 0.5 ? -1 : 1), mol: true });
    }
    const mol = corpi.slice(), urta = () => { fissi.forEach(b => { b.x = b.x0; b.y = b.y0; b.vx = b.vy = 0; }); const tutti = corpi.concat(fissi); for (let g = 0; g < 4; g++) { urti(tutti, W, H, 58); fissi.forEach(b => { b.x = b.x0; b.y = b.y0; b.vx = b.vy = 0; }); } };
    for (let k = 0; k < 250; k++) urta();
    mol.forEach(b => { const v = Math.hypot(b.vx, b.vy); if (v > 30) { b.vx *= 30 / v; b.vy *= 30 / v; } });

    function posa(b) {                                 // posizioni sullo schermo dopo la rotazione attorno al suo asse
      const [x, y, z] = b.asse, c = Math.cos(b.ang), s = Math.sin(b.ang), k = 1 - c;
      b.P = b.t.a.map(([e, X, Y, Zz]) => { const d = (x * X + y * Y + z * Zz) * k, rx = X * c + (y * Zz - z * Y) * s + x * d, ry = Y * c + (z * X - x * Zz) * s + y * d, rz = Zz * c + (x * Y - y * X) * s + z * d, p = 1 + rz * 0.09; return { e, x: b.x + rx * u * p, y: b.y + ry * u * p, z: rz, r: EL[e][1] * kr * p }; });
    }
    function legame(ctx, A, B, ord) {
      let dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy); if (d < 1) return; const vero = Math.hypot(d, (B.z - A.z) * u), ta = A.r * 0.93 / vero, tb = B.r * 0.93 / vero; if (ta + tb > 0.97) return;   // il legame parte dalla superficie, non dal centro
      A = { x: A.x + dx * ta, y: A.y + dy * ta }; B = { x: B.x - dx * tb, y: B.y - dy * tb }; const nx = -dy / d, ny = dx / d, largo = (ord === 1 ? 6.5 : ord === 2 ? 4.4 : 3.5) * kr, passo = largo * 1.42, luce = nx * -0.5 + ny * -0.8 > 0 ? 1 : -1;
      for (let k = 0; k < ord; k++) { const o = (k - (ord - 1) / 2) * passo; [[largo, "#5d6b85", 0], [largo * 0.72, "#98a6bf", 0.1], [largo * 0.26, "#eaf0fa", 0.22]].forEach(([w, c, sp]) => { const q = o + luce * largo * sp; ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(A.x + nx * q, A.y + ny * q); ctx.lineTo(B.x + nx * q, B.y + ny * q); ctx.stroke(); }); }
    }
    function molecola(ctx, b) {
      const cose = b.P.map(p => [p.z, p]); b.t.l.forEach(l => cose.push([(b.P[l[0]].z + b.P[l[1]].z) / 2 - 0.05, l])); cose.sort((p, q) => p[0] - q[0]);
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      cose.forEach(([, p]) => { if (Array.isArray(p)) return legame(ctx, b.P[p[0]], b.P[p[1]], p[2]);
        const R = p.r * sfere[p.e].k; ctx.drawImage(sfere[p.e], p.x - R, p.y - R, R * 2, R * 2);
        ctx.fillStyle = p.e === "H" ? "rgba(52,64,92,.85)" : "rgba(255,255,255,.94)"; ctx.font = `600 ${p.r * 0.92}px ${LIBRO_F}`; ctx.fillText(p.e, p.x - (b.t.carica ? p.r * 0.1 : 0), p.y + p.r * 0.06);
        if (b.t.carica) { ctx.font = `700 ${p.r * 0.8}px ${LIBRO_F}`; ctx.fillText(b.t.carica > 0 ? "+" : "−", p.x + p.r * (p.e.length > 1 ? 0.62 : 0.5), p.y - p.r * 0.42); } });
      ctx.textBaseline = "alphabetic";
    }
    let prossimo = 0.4;
    return {
      disegna(ctx, t, dt) {
        ctx.drawImage(fondo, 0, 0, W, H);
        lontane.forEach(l => { l.x += l.vx * dt; l.y += l.vy * dt; l.a += l.va * dt; if (l.x < -l.R) l.x = W + l.R; if (l.x > W + l.R) l.x = -l.R; if (l.y < -l.R) l.y = H + l.R; if (l.y > H + l.R) l.y = -l.R; ctx.save(); ctx.translate(l.x, l.y); ctx.rotate(l.a); ctx.drawImage(l.img, -l.R, -l.R, l.R * 2, l.R * 2); ctx.restore(); });
        corpi.forEach(b => { b.x += b.vx * dt; b.y += b.vy * dt; if (b.mol) { b.ang += b.va * dt; const v = Math.hypot(b.vx, b.vy); if (v > 42) { b.vx *= 0.97; b.vy *= 0.97; } else if (v < 9) { b.vx += rnd(-20, 20) * dt; b.vy += rnd(-20, 20) * dt; } } });
        urta(); mol.forEach(posa);
        /* nuove interazioni tra due molecole vicine; fra due ioni vale la forza di Coulomb: cariche opposte si attraggono, uguali si respingono */
        prossimo -= dt;
        if (prossimo <= 0 && etichette.length < Math.max(3, Math.round(n / 4))) {
          prossimo = rnd(0.6, 1.3); let best = null, dmin = 1e9;
          for (let k = 0; k < 16; k++) { const a = scegli(mol), b = scegli(mol); if (a === b || legami.some(l => l.a === a || l.b === b || l.a === b || l.b === a)) continue; const d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; if (fissi.some(f => Math.abs(mx - f.x) < f.hw + 20 && Math.abs(my - f.y) < f.hh + 10)) continue; if (d < dmin) { dmin = d; best = [a, b]; } }
          if (best && dmin < 330) {
            const [a, b] = best, ioni = a.t.carica && b.t.carica, usati = etichette.map(e => e.testo), liberi = NEUTRE.filter(f => !usati.includes(f));
            const testo = ioni ? COULOMB : (a.t.carica || b.t.carica) && Math.random() < 0.6 ? scegli(CARICHE) : scegli(liberi), c = cartellino(testo);
            const e = { f: "r", testo, img: c.img, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, vx: rnd(-14, 14), vy: rnd(-14, 14), hw: c.hw, hh: c.hh, m: 3, vita: 0 };
            /* il cartellino nasce solo dove c'è posto, vicino al centro del legame */
            const cx = e.x, cy = e.y; let ok = false; for (let k = 0; k < 24 && !ok; k++) { e.x = Math.max(e.hw, Math.min(W - e.hw, cx + rnd(-4, 4) * k)); e.y = Math.max(60 + e.hh, Math.min(H - e.hh, cy + rnd(-4, 4) * k)); ok = !corpi.some(o => contatto(e, o)) && !fissi.some(o => contatto(e, o)); }
            if (ok) { etichette.push(e); corpi.push(e); legami.push({ a, b, e, vita: 0, verso: ioni && a.t.carica === b.t.carica ? -1 : 1 }); } else prossimo = 0.15;
          }
        }
        mol.forEach(b => b.P.forEach(p => { const r = p.r * 1.75; ctx.drawImage(ombra, p.x - r + 7, p.y - r + 13, r * 2, r * 2); }));
        for (let i = legami.length - 1; i >= 0; i--) {
          const l = legami[i]; l.vita += dt; if (l.vita > 7) { legami.splice(i, 1); continue; }
          const a = Math.min(1, l.vita) * Math.min(1, (7 - l.vita) / 1.5), dx = l.b.x - l.a.x, dy = l.b.y - l.a.y, d = Math.hypot(dx, dy) || 1, nx = dx / d, ny = dy / d;
          ctx.strokeStyle = `rgba(31,79,163,${0.5 * a})`; ctx.lineWidth = 1.4; ctx.lineCap = "round"; ctx.setLineDash([1, 7]); ctx.lineDashOffset = -t * 14; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.moveTo(l.a.x, l.a.y); ctx.lineTo(l.b.x, l.b.y); ctx.stroke(); ctx.setLineDash([]); ctx.lineCap = "butt";
          const lung = Math.min(34, Math.max(14, (d - l.a.r - l.b.r) * 0.32));
          [[l.a, 1], [l.b, -1]].forEach(([c, s]) => { const v = s * l.verso, x0 = c.x + nx * v * (c.r + 2), y0 = c.y + ny * v * (c.r + 2), x1 = x0 + nx * v * lung, y1 = y0 + ny * v * lung, px = nx * v, py = ny * v;
            ctx.fillStyle = `rgba(200,40,45,${0.9 * a})`; ctx.beginPath(); ctx.moveTo(x0 - py * 1.3, y0 + px * 1.3); ctx.lineTo(x1 - px * 9 - py * 1.3, y1 - py * 9 + px * 1.3); ctx.lineTo(x1 - px * 11 - py * 5.2, y1 - py * 11 + px * 5.2); ctx.lineTo(x1, y1); ctx.lineTo(x1 - px * 11 + py * 5.2, y1 - py * 11 - px * 5.2); ctx.lineTo(x1 - px * 9 + py * 1.3, y1 - py * 9 - px * 1.3); ctx.lineTo(x0 + py * 1.3, y0 - px * 1.3); ctx.closePath(); ctx.fill(); });
          l.e.alfa = a;
        }
        mol.forEach(b => molecola(ctx, b));
        for (let i = etichette.length - 1; i >= 0; i--) { const e = etichette[i]; e.vita += dt; if (e.vita > 7) { etichette.splice(i, 1); corpi.splice(corpi.indexOf(e), 1); continue; } mostraTarghetta(ctx, e, e.alfa === undefined ? 0 : e.alfa); }
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /* SCIENTIFICO DI NOTTE: il sistema solare. I pianeti sono sfere vere (superficie che ruota, illuminata dal Sole dal lato giusto);
     le formule (Keplero, Newton…) urtano i pianeti, i titoli e tra loro */
  const MAPPE = {};
  function mappa(nome) {                               // superficie del pianeta: 192 × 96 punti, longitudine per latitudine
    if (MAPPE[nome]) return MAPPE[nome];
    const w = 192, h = 96, M = new Uint8ClampedArray(w * h * 3), hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * Math.max(0, Math.min(1, k)));
    const fasce = C => { const c = C.map(hex); return v => { const p = Math.max(0, Math.min(0.9999, v)) * (c.length - 1), i = Math.floor(p), f = p - i; return mix(c[i], c[i + 1], f * f * (3 - 2 * f)); }; };
    const giove = fasce(["#8d7560", "#b79c80", "#e9dcc4", "#a5663f", "#e6cfa8", "#f5ecd8", "#f0dfc0", "#b06a3e", "#d9b98f", "#eadcc2", "#a98a6c", "#7d6a59"]), saturno = fasce(["#a8945f", "#d8c48b", "#efe0b0", "#d9bf80", "#f3e7c0", "#e3cd92", "#cdb174", "#e8d7a2", "#a8935f"]);
    const o = nome.length * 11.3;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const la = (j + 0.5) / h * Math.PI, lo = i / w * Math.PI * 2, y = -Math.cos(la), s = Math.sin(la), x = Math.cos(lo) * s, z = Math.sin(lo) * s, lat = Math.abs(y); let c;
      const r = (k, n) => nuvolaR(x * k + o, y * k + o * 2, z * k + o * 3, n);
      if (nome === "Mercurio") c = mix(hex("#6f6860"), hex("#cfc6ba"), (r(5, 4) - 0.25) * 1.9);
      else if (nome === "Venere") c = mix(hex("#c08a3e"), hex("#fbeec6"), nuvolaR(x * 2 + y * 3.5 + o, y * 5, z * 2, 4) * 1.5 - 0.3);
      else if (nome === "Terra") { const t = r(2.1, 5), n = nuvolaR(x * 3 + 9, y * 5 + 2, z * 3 + 4, 4); c = t > 0.52 ? mix(mix(hex("#2f7d3e"), hex("#c2a76a"), (0.55 - Math.abs(lat - 0.38) * 3)), hex("#6b5a3a"), (t - 0.6) * 4) : mix(hex("#0b3a86"), hex("#2f86cf"), (t - 0.3) * 4.5); if (lat > 0.87) c = mix(c, [245, 250, 255], (lat - 0.87) * 14); c = mix(c, [255, 255, 255], (n - 0.53) * 5); }
      else if (nome === "Marte") { c = mix(hex("#8a3a1e"), hex("#e39a63"), (r(2.6, 5) - 0.28) * 2); if (lat > 0.91) c = mix(c, [250, 245, 240], (lat - 0.91) * 22); }
      else if (nome === "Giove") { c = giove((y + 1) / 2 + (nuvolaR(x * 4 + o, y * 14, z * 4, 4) - 0.5) * 0.1); const a = (lo - 2.2) / 0.3, b = (y - 0.36) / 0.13, d = a * a + b * b; if (d < 1.6) c = mix(c, d < 1 ? hex("#b8452a") : hex("#f3e4cc"), 1.6 - d); }
      else if (nome === "Saturno") c = saturno((y + 1) / 2 + (r(4, 3) - 0.5) * 0.03);
      else if (nome === "Urano") c = mix(hex("#8fd6dd"), hex("#d3f3f3"), y * 0.5 + 0.35);
      else if (nome === "Nettuno") { c = mix(hex("#2346ad"), hex("#5f8df0"), nuvolaR(x * 2 + o, y * 9, z * 2, 3) * 1.5 - 0.25); const a = (lo - 3) / 0.34, b = (y - 0.3) / 0.14; if (a * a + b * b < 1) c = mix(c, hex("#16307f"), 0.7); if (nuvolaR(x * 4, y * 22 + 3, z * 4, 3) > 0.66) c = mix(c, [255, 255, 255], 0.5); }
      else if (nome === "Luna") c = mix(hex("#77757a"), hex("#dedbd6"), (r(3.5, 4) - 0.28) * 2);
      else c = mix(hex("#ff9d1c"), hex("#fff6cf"), (r(9, 3) - 0.22) * 2);                       // Sole
      M.set(c, (j * w + i) * 3);
    }
    return MAPPE[nome] = M;
  }
  function globo(nome, r, inclina, aria) {             // sfera di raggio r: aggiorna(giro, lx, ly) la ridisegna con la luce che viene da (lx, ly)
    const R = Math.max(3, Math.round(r * DENS)), L = R * 2 + 4, c = nuovaTela(); c.width = c.height = L; const q = c.getContext("2d"), im = q.createImageData(L, L), D = im.data, M = mappa(nome), P = [], ci = Math.cos(inclina), si = Math.sin(inclina), sole = nome === "Sole";
    for (let j = 0; j < L; j++) for (let i = 0; i < L; i++) { const x = (i - L / 2 + 0.5) / R, y = (j - L / 2 + 0.5) / R, d = Math.hypot(x, y), cop = Math.min(1, (1 - d) * R + 0.5); if (cop <= 0) continue; const z = Math.sqrt(Math.max(0, 1 - d * d)), X = x * ci + y * si, Y = Math.max(-1, Math.min(1, -x * si + y * ci)); P.push(j * L + i, x, y, z, Math.atan2(z, X) / 6.2831853, Math.min(95, Math.floor(Math.acos(-Y) / Math.PI * 96)), cop); }
    return { img: c, R: r * L / (R * 2), aggiorna(giro, lx, ly, fronte) {          // fronte: componente della luce verso chi guarda (per le fasi della Luna)
      const lz = 0.42, ln = fronte === undefined ? Math.hypot(1, lz) : 1, n = P.length; lx /= ln; ly /= ln; const Lz = fronte === undefined ? lz / ln : fronte;
      for (let k = 0; k < n; k += 7) { const x = P[k + 1], y = P[k + 2], z = P[k + 3]; let t = P[k + 4] + giro; t = ((t - Math.floor(t)) * 192) | 0; const m = (P[k + 5] * 192 + t) * 3, p = P[k] * 4; let v, b = 0;
        if (sole) v = 0.72 + 0.38 * z; else if (fronte !== undefined) v = 0.07 + 1.5 * Math.pow(Math.max(0, Math.min(1, (x * lx + y * ly + z * Lz) * 2.2 + 0.06)), 0.7); else { const l = x * lx + y * ly + z * Lz; v = 0.045 + 1.12 * Math.max(0, Math.min(1, (l + 0.1) / 1.0)); if (aria) b = Math.pow(1 - z, 2.2) * Math.max(0, l + 0.25) * 0.9; }
        D[p] = M[m] * v + (aria ? aria[0] * b : 0); D[p + 1] = M[m + 1] * v + (aria ? aria[1] * b : 0); D[p + 2] = M[m + 2] * v + (aria ? aria[2] * b : 0); D[p + 3] = 255 * P[k + 6]; }
      q.putImageData(im, 0, 0); } };
  }
  function spazio(W, H, Z) {
    const stretto = W < 600, lato = Math.max(W, H), fissi = Z.fissi;
    /* cielo: nebulose e Via Lattea calcolate in piccolo e ingrandite (restano morbide), poi le stelle nitide */
    const nw = 200, nh = Math.max(60, Math.round(200 * H / W)), neb = nuovaTela(); neb.width = nw; neb.height = nh; { const q = neb.getContext("2d"), im = q.createImageData(nw, nh), s = 5 / Math.max(nw, nh), o = rnd(0, 50);
      for (let j = 0; j < nh; j++) for (let i = 0; i < nw; i++) { const x = i * s, y = j * s, w1 = nuvolaR(x + o, y, 3, 3), a = nuvolaR(x * 1.3 + w1 * 2, y * 1.3 + o, w1, 5), b = nuvolaR(x * 0.8 + 20, y * 0.8 + w1 * 2, o, 4), dd = (i / nw + (1 - j / nh) * 0.85 - 1.06) / 0.27, via = Math.exp(-dd * dd) * (0.35 + a * 0.9), v = Math.max(0, a - 0.47) * 2.4, c = Math.max(0, b - 0.5) * 2.2, p = (j * nw + i) * 4;
        im.data[p] = 5 + v * 66 + c * 16 + via * 40; im.data[p + 1] = 8 + v * 30 + c * 46 + via * 42; im.data[p + 2] = 21 + v * 88 + c * 88 + via * 64; im.data[p + 3] = 255; } q.putImageData(im, 0, 0); }
    const TINTE = ["255,255,255", "255,255,255", "196,214,255", "255,236,205", "255,212,170"];
    const fondo = tela(W, H, q => { q.imageSmoothingQuality = "high"; q.drawImage(neb, 0, 0, W, H);
      for (let i = 0; i < W * H / 420; i++) { const m = Math.pow(Math.random(), 5), lungo = Math.random() < 0.45; let x = rnd(0, W), y = rnd(0, H); if (lungo) { y = H * (1 - (1.06 - x / W + (Math.random() + Math.random() - 1) * 0.27) / 0.85); if (y < 0 || y > H) continue; } q.fillStyle = `rgba(${scegli(TINTE)},${0.25 + m * 0.7})`; q.beginPath(); q.arc(x, y, 0.35 + m * 0.95, 0, 7); q.fill(); } });
    const vive = Array.from({ length: stretto ? 16 : 34 }, () => ({ x: rnd(0, W), y: rnd(60, H), r: rnd(3, 7.5), f: rnd(0, 6), v: rnd(0.6, 1.9) }));
    const stella = tela(32, 32, q => { const g = q.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.12, "rgba(225,236,255,.75)"); g.addColorStop(0.35, "rgba(160,190,255,.14)"); g.addColorStop(1, "rgba(160,190,255,0)"); q.fillStyle = g; q.fillRect(0, 0, 32, 32); q.fillStyle = "rgba(235,243,255,.6)"; q.beginPath(); [[16, 0], [16.5, 15.5], [32, 16], [16.5, 16.5], [16, 32], [15.5, 16.5], [0, 16], [15.5, 15.5]].forEach(p => q.lineTo(...p)); q.fill(); });
    const sole = { x: W * (stretto ? 0.1 : 0.07), y: H * (stretto ? 0.9 : 0.93) }, sc = Math.max(0.78, Math.min(1.3, lato / 1250)), rs = 50 * sc;
    const astro = globo("Sole", rs, 0.1), SCH = 0.55, INC = -0.12, ci = Math.cos(INC), si = Math.sin(INC);
    const corona = tela(rs * 9, rs * 9, (q, L) => { const o = L / 2; let g = q.createRadialGradient(o, o, rs * 0.7, o, o, o); g.addColorStop(0, "rgba(255,214,120,.95)"); g.addColorStop(0.1, "rgba(255,176,66,.62)"); g.addColorStop(0.32, "rgba(255,126,36,.22)"); g.addColorStop(0.65, "rgba(255,96,30,.06)"); g.addColorStop(1, "rgba(255,90,30,0)"); q.fillStyle = g; q.fillRect(0, 0, L, L);
      q.translate(o, o); for (let i = 0; i < 60; i++) { const l = rs * rnd(1.5, 3.4), a = rnd(0.012, 0.05); q.save(); q.rotate(rnd(0, 6.28)); g = q.createLinearGradient(rs * 0.9, 0, l, 0); g.addColorStop(0, "rgba(255,226,150,.2)"); g.addColorStop(1, "rgba(255,170,70,0)"); q.fillStyle = g; q.beginPath(); q.moveTo(rs * 0.9, -rs * a); q.lineTo(l, -l * a); q.lineTo(l, l * a); q.lineTo(rs * 0.9, rs * a); q.fill(); q.restore(); } });
    /* nome, raggio, distanza dal Sole, velocità, inclinazione dell'asse, giri, aria */
    const PIANETI = [["Mercurio", 6, 0.15, 2.4, 0, 0.02], ["Venere", 10, 0.24, 1.8, 0.05, -0.02, [255, 225, 150]], ["Terra", 12, 0.35, 1.5, 0.41, 0.07, [110, 170, 255]], ["Marte", 9, 0.45, 1.2, 0.44, 0.07, [255, 170, 120]], ["Giove", 31, 0.63, 0.65, 0.05, 0.13, [255, 225, 190]], ["Saturno", 24, 0.8, 0.5, -0.38, 0.12, [255, 235, 180]], ["Urano", 16, 0.95, 0.35, 1.71, 0.08, [190, 245, 250]], ["Nettuno", 15, 1.07, 0.28, 0.49, 0.08, [120, 160, 255]]];
    const pianeti = PIANETI.map(([nome, r, d, v, inc, giri, aria], i) => { const r0 = r * sc * (stretto ? 0.86 : 1); return { nome, r0, g: globo(nome, r0, inc, aria), a: d * lato * 0.97, v: v * 0.05, ang: -0.15 - ((i * 0.47 + rnd(0, 0.25)) % 1.15), giri, giro: Math.random(), f: "c", m: 1e6, vx: 0, vy: 0, r: r0 * (nome === "Saturno" ? 1.9 : 1) + 6 }; });
    const luna = globo("Luna", 3.4 * sc, 0), terra = pianeti[2];
    const sasso = Array.from({ length: stretto ? 130 : 260 }, () => ({ a: (0.535 + (Math.random() + Math.random() - 1) * 0.035) * lato * 0.97, g: rnd(0, 6.28), v: rnd(0.035, 0.045), r: rnd(0.4, 1.25), c: `rgba(${scegli(["190,175,155", "150,145,140", "210,195,170"])},${rnd(0.3, 0.8).toFixed(2)})` }));
    const suOrbita = (a, g) => { const ex = Math.cos(g) * a, ey = Math.sin(g) * a * SCH; return [sole.x + ex * ci - ey * si, sole.y + ex * si + ey * ci]; };
    pianeti.forEach(p => { for (let k = 0; k < 50; k++) { const [x, y] = suOrbita(p.a, p.ang); if (x > p.r && x < W - p.r && y > 62 + p.r && y < H - p.r && !fissi.some(b => contatto({ f: "c", x, y, r: p.r }, b)) && !pianeti.some(o => o !== p && o.ok && Math.hypot(o.x - x, o.y - y) < o.r + p.r + 30)) { p.x = x; p.y = y; break; } p.ang = rnd(-1.6, 0.05); } p.ok = true; });   // all'inizio i pianeti sono dove si vedono
    /* anelli di Saturno: bande di trasparenza diversa con la divisione di Cassini */
    function anelli(ctx, x, y, r, dietro) { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.38); ctx.scale(1, 0.3); ctx.beginPath(); ctx.rect(-r * 3, dietro ? -r * 3 : 0, r * 6, r * 3); ctx.clip();
      [[1.28, 0.1, "150,132,98", 0.45], [1.43, 0.18, "222,203,158", 0.85], [1.62, 0.18, "240,224,182", 0.95], [1.79, 0.13, "205,184,138", 0.85], [2.02, 0.2, "214,196,150", 0.72], [2.18, 0.08, "180,162,122", 0.5]].forEach(([k, l, c, a]) => { ctx.strokeStyle = `rgba(${c},${a})`; ctx.lineWidth = l * r; ctx.beginPath(); ctx.arc(0, 0, k * r, 0, 7); ctx.stroke(); }); ctx.restore(); }
    const FORMULE = ["{T^2|a^3} = [costante]", "F = G{m_1m_2|r^2}", "g = G{M|r^2}", "E = mc^2", "c ≈ 3 · 10^8[ m/s]", "λ = {c|f}", "F = ma", "E = hf", "Eppur si muove", "Q.E.D."], COL = { fondo: "rgba(13,21,52,.86)", bordo: "rgba(150,180,255,.55)", testo: "#e8eeff", ombra: "rgba(0,0,0,.5)" }, pronte = {};
    const etichette = []; let prossima = 0.3, rifai = 0; const cometa = { vita: 6 };
    return {
      scura: true,
      disegna(ctx, t, dt) {
        ctx.drawImage(fondo, 0, 0, W, H);
        vive.forEach(s => { const a = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * s.v + s.f), 2), r = s.r * (0.8 + 0.2 * a); ctx.globalAlpha = a; ctx.drawImage(stella, s.x - r, s.y - r, r * 2, r * 2); }); ctx.globalAlpha = 1;
        ctx.strokeStyle = "rgba(170,195,255,.17)"; ctx.lineWidth = 1; pianeti.forEach(p => { ctx.beginPath(); ctx.ellipse(sole.x, sole.y, p.a, p.a * SCH, INC, 0, 7); ctx.stroke(); });
        sasso.forEach(s => { s.g += s.v * dt; const [x, y] = suOrbita(s.a, s.g); if (x < -2 || x > W + 2 || y < 0 || y > H + 2) return; ctx.fillStyle = s.c; ctx.beginPath(); ctx.arc(x, y, s.r, 0, 7); ctx.fill(); });
        const bat = 1 + 0.025 * Math.sin(t * 0.9) + 0.012 * Math.sin(t * 2.3), lc = corona.w * bat; ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.translate(sole.x, sole.y); ctx.rotate(t * 0.012); ctx.drawImage(corona, -lc / 2, -lc / 2, lc, lc); ctx.restore();
        /* le superfici si ridisegnano circa 15 volte al secondo, le posizioni a ogni fotogramma */
        rifai -= dt; const ora = rifai <= 0; if (ora) { rifai = 0.066; astro.aggiorna(t * 0.006, 0, 0); }
        ctx.drawImage(astro.img, sole.x - astro.R, sole.y - astro.R, astro.R * 2, astro.R * 2);
        pianeti.forEach(p => {
          p.ang += p.v * dt * 0.4; [p.x, p.y] = suOrbita(p.a, p.ang); p.giro += p.giri * dt; const fuori = p.r0 * 2.6; p.vede = p.x > -fuori && p.x < W + fuori && p.y > -fuori && p.y < H + fuori; if (!p.vede) { if (p.ang > 0.5) p.ang = -1.75; return; }
          const dx = sole.x - p.x, dy = sole.y - p.y, d = Math.hypot(dx, dy) || 1; if (ora || !p.fatto) { p.g.aggiorna(p.giro, dx / d, dy / d); p.fatto = true; }
          if (p.nome === "Saturno") anelli(ctx, p.x, p.y, p.r0, true);
          if (p === terra) { const la = t * 0.35, lx = p.x + Math.cos(la) * p.r0 * 2.3, ly = p.y + Math.sin(la) * p.r0 * 0.9, davanti = Math.sin(la) > 0, l = () => ctx.drawImage(luna.img, lx - luna.R, ly - luna.R, luna.R * 2, luna.R * 2); if (ora || !luna.fatto) { luna.aggiorna(0, dx / d, dy / d); luna.fatto = true; } if (!davanti) l(); ctx.drawImage(p.g.img, p.x - p.g.R, p.y - p.g.R, p.g.R * 2, p.g.R * 2); if (davanti) l(); }
          else ctx.drawImage(p.g.img, p.x - p.g.R, p.y - p.g.R, p.g.R * 2, p.g.R * 2);
          if (p.nome === "Saturno") anelli(ctx, p.x, p.y, p.r0, false);
        });
        /* cometa: due code, sempre dalla parte opposta al Sole */
        cometa.vita += dt; if (cometa.vita > 12) Object.assign(cometa, { vita: 0, x: rnd(0.55, 1.05) * W, y: 20, vx: rnd(-120, -70) * sc, vy: rnd(40, 75) * sc });
        if (cometa.vita < 8 && cometa.vx) { cometa.x += cometa.vx * dt; cometa.y += cometa.vy * dt; const a = Math.min(1, cometa.vita / 1.5) * Math.min(1, (8 - cometa.vita) / 2) * (fissi[0] ? Math.max(0, Math.min(1, Math.max(Math.abs(cometa.x - fissi[0].x) - fissi[0].hw - 20, Math.abs(cometa.y - fissi[0].y) - fissi[0].hh - 20) / 70)) : 1), dir = Math.atan2(cometa.y - sole.y, cometa.x - sole.x);
          [[0, 165, 4, "150,200,255", 0.16], [0.13, 115, 11, "255,240,214", 0.11]].forEach(([g, L, l, c, forza]) => { ctx.save(); ctx.translate(cometa.x, cometa.y); ctx.rotate(dir + g); const q = ctx.createLinearGradient(0, 0, L, 0); q.addColorStop(0, `rgba(${c},${forza * a * 1.6})`); q.addColorStop(0.35, `rgba(${c},${forza * a * 0.7})`); q.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = q;
            for (let k = 1; k <= 6; k++) { const b = l * k / 6, n = 0.4 + k * 0.3; ctx.beginPath(); ctx.moveTo(-1, -n); ctx.quadraticCurveTo(L * 0.5, -b * 0.7 - n, L, -b * 1.3 - n); ctx.lineTo(L, b * 1.3 + n); ctx.quadraticCurveTo(L * 0.5, b * 0.7 + n, -1, n); ctx.fill(); } ctx.restore(); });
          ctx.globalAlpha = a; ctx.drawImage(stella, cometa.x - 11, cometa.y - 11, 22, 22); ctx.globalAlpha = 1; }
        /* formule che urtano pianeti, titoli e altre formule */
        prossima -= dt;
        if (prossima <= 0 && etichette.length < (stretto ? 3 : 6)) { prossima = rnd(1, 2.2); const testo = scegli(FORMULE.filter(f => !etichette.some(e => e.testo === f))), c = pronte[testo] || (pronte[testo] = targhetta(testo, stretto ? 15 : 19, COL)), e = { f: "r", testo, img: c.img, vx: rnd(-20, 20), vy: rnd(-16, 16), hw: c.hw, hh: c.hh, m: 2, vita: 0 };
          for (let k = 0; k < 40; k++) { e.x = rnd(e.hw, W - e.hw); e.y = rnd(75 + e.hh, H - 20 - e.hh); if (!fissi.concat(etichette, pianeti.filter(p => p.vede)).some(b => contatto(e, b)) && Math.hypot(e.x - sole.x, e.y - sole.y) > rs * 2 + e.hw) { etichette.push(e); break; } } }
        fissi.forEach(b => { b.x = b.x0; b.y = b.y0; b.vx = b.vy = 0; });
        etichette.forEach(e => { e.x += e.vx * dt; e.y += e.vy * dt; }); urti(pianeti.filter(p => p.vede).map(p => ({ f: "c", x: p.x, y: p.y, r: p.r, m: 1e6, vx: 0, vy: 0 })).concat(etichette, fissi), W, H, 58);
        for (let i = etichette.length - 1; i >= 0; i--) { const e = etichette[i]; e.vita += dt; if (e.vita > 12) { etichette.splice(i, 1); continue; } mostraTarghetta(ctx, e, Math.min(1, e.vita) * Math.min(1, (12 - e.vita) / 1.5)); }
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /* SCIENTIFICO, GIORNO E NOTTE (02/01/2027, richiesta del docente: massimo dettaglio e pianeti con le mappe vere).
     Le sfere si calcolano sulla scheda grafica (WebGL2) in una tela nascosta, un riquadro per ogni corpo, e si copiano nella scena al pixel esatto.
     Senza WebGL2, o se le mappe non arrivano, restano le scene precedenti: scientifico() e spazio(). Fonti delle mappe: img/sfondi/scientifico/FONTI.txt */
  const VS_TUTTO = "#version 300 es\nin vec2 p; void main(){ gl_Position=vec4(p,0.,1.); }";
  function programmaGL(gl, FS) { const q = performance.now(), R = programmaGL_(gl, FS); segna("gl", performance.now() - q); return R; }
  function programmaGL_(gl, FS) {                       // un triangolo che copre tutto il riquadro; u: posizione delle variabili
    const P = gl.createProgram(); [[gl.VERTEX_SHADER, VS_TUTTO], [gl.FRAGMENT_SHADER, FS]].forEach(([k, s]) => { const h = gl.createShader(k); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(P, h); });
    gl.bindAttribLocation(P, 0, "p"); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(P));
    const u = {}; for (let i = 0, n = gl.getProgramParameter(P, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(P, i).name; u[a.replace("[0]", "")] = gl.getUniformLocation(P, a); } return { P, u };
  }
  /* come programmaGL, ma la scheda grafica compila per conto suo mentre la pagina continua; «pronto» arriva quando ha finito */
  function programmaPigro(gl, FS, VS = VS_TUTTO, lega = ["p"]) {
    const P = gl.createProgram(), R = { P, u: {}, pronto: null }, ext = gl.getExtension("KHR_parallel_shader_compile"), S = [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].map(([k, s]) => { const h = gl.createShader(k); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(P, h); return h; }); lega.forEach((n, i) => gl.bindAttribLocation(P, i, n)); gl.linkProgram(P);
    const fine = () => { if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw new Error(S.map(h => gl.getShaderInfoLog(h)).join() + gl.getProgramInfoLog(P)); for (let i = 0, n = gl.getProgramParameter(P, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(P, i).name; R.u[a.replace("[0]", "")] = gl.getUniformLocation(P, a); } };
    R.pronto = new Promise((ok, no) => { const prova = () => { try { if (ext && !gl.isContextLost() && !gl.getProgramParameter(P, ext.COMPLETION_STATUS_KHR)) return setTimeout(prova, 8); fine(); ok(); } catch (e) { no(e); } }; setTimeout(prova, 0); }); R.pronto.catch(() => 0); return R;
  }
  function telaGL() {
    const cv = document.createElement("canvas"), gl = cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false }); if (!gl) return null;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.disable(gl.BLEND); gl.enable(gl.SCISSOR_TEST); return { cv, gl, an: gl.getExtension("EXT_texture_filter_anisotropic") };
  }
  function trama(g, img, ripete) {
    const { gl, an } = g, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, ripete ? gl.REPEAT : gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8); return t;
  }
  /* dispone i riquadri (w, h in pixel veri) su ripiani dentro la tela nascosta, che cresce solo se serve */
  function riponi(g, R) {
    const L = Math.min(4096, Math.max(1024, ...R.map(r => r.w))); let x = 0, y = 0, alto = 0; R.slice().sort((a, b) => b.h - a.h).forEach(r => { if (x + r.w > L) { x = 0; y += alto; alto = 0; } r.tx = x; r.ty = y; x += r.w; alto = Math.max(alto, r.h); }); const H = y + alto;
    if (g.cv.width !== L) g.cv.width = L; if (g.cv.height < H || g.cv.height > H * 1.6) g.cv.height = H;
  }

  /* ---------- i pianeti ---------- */
  let PIANETI_GL = null;
  const NOMI_MAPPE = ["sole", "mercurio", "venere", "terra", "marte", "giove", "saturno", "urano", "nettuno", "luna", "nubi", "luci", "anelli"];
  const TESSERE = { giove: [0, 0, 640, 320], sole: [640, 0, 640, 320], terra: [0, 320, 512, 256], nubi: [512, 320, 512, 256], luna: [1024, 320, 256, 128], mercurio: [1024, 448, 256, 128], saturno: [0, 576, 512, 256], luci: [512, 576, 512, 256], urano: [1024, 576, 256, 128], nettuno: [1024, 704, 256, 128], marte: [0, 832, 384, 192], venere: [384, 832, 384, 192] };      // da strumenti/sfondi3d/mappa_pianeti_telefono.py
  function mappePianeti() {                            // le immagini delle superfici; dal disco (file://) si usa la copia in base64, perché lì il browser non le lascia leggere
    if (location.protocol !== "file:" && telefono() && window.createImageBitmap) return Promise.all([carica("p-tutte", "scientifico"), carica("p-anelli", "scientifico")]).then(([A, anelli]) => Promise.all(NOMI_MAPPE.map(n => n === "anelli" ? anelli : createImageBitmap(A, ...TESSERE[n], { premultiplyAlpha: "none", colorSpaceConversion: "none" }))));      // telefono: una sola immagine da scaricare e da aprire
    if (location.protocol !== "file:") return Promise.all(NOMI_MAPPE.map(n => carica("p-" + n, "scientifico")));
    return new Promise((ok, no) => { if (window.PIANETI_B64) return ok(); const s = document.createElement("script"); s.src = "img/sfondi/scientifico/pianeti.js"; s.onload = ok; s.onerror = no; document.head.appendChild(s); })
      .then(() => Promise.all(NOMI_MAPPE.map(n => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = "data:image/webp;base64," + window.PIANETI_B64["p-" + n]; }))));
  }
  const RUMORE_GL = `float h3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
      float ru(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+1.),f.x),f.y),f.z); }
      float fr(vec3 p){ float s=0., a=.5; for(int i=0;i<4;i++){ s+=a*ru(p); p=p*2.07+3.1; a*=.5; } return s; }`;
  function pianetiGL() {
    if (PIANETI_GL && !PIANETI_GL.g.gl.isContextLost()) return usaGL("PIANETI_GL", PIANETI_GL, PIANETI_GL.g.gl, () => { PIANETI_GL = null; });
    const g = telaGL(); if (!g) return null; const { gl } = g;
    /* tipo: 0 roccia, 1 gas, 2 Terra, 3 Saturno con gli anelli, 4 Sole. Tutto in raggi del pianeta: x a destra, y in alto, z verso chi guarda */
    const FS = `#version 300 es
      precision highp float; uniform vec2 C; uniform float R, giro, ob, t, ril; uniform int tipo; uniform vec3 L, aria; uniform mat3 M; uniform sampler2D A, B, D; out vec4 o;
      const float PI=3.14159265, R0=1.150, R1=2.339; ${RUMORE_GL}
      vec2 dux, duy; vec3 su(sampler2D s, vec2 uv){ return textureGrad(s,uv,dux,duy).rgb; }
      vec4 anello(float r){ float k=(r-R0)/(R1-R0), e=fwidth(r)/(R1-R0); return textureLod(D,vec2(k,.5),max(0.,log2(e*1024.*.75))); }
      void main(){
        vec2 q=(gl_FragCoord.xy-C)/R, p=q, as=normalize(M[1].xy+vec2(1e-5,0)); p+=as*dot(p,as)*(1./ob-1.);      // schiacciamento ai poli
        float d=length(p), cop=clamp((1.-d)*R+.5,0.,1.); vec2 pe=d>.999?p/d*.999:p; float z=sqrt(1.-dot(pe,pe)); vec3 n=vec3(pe,z), l=n*M;
        vec2 uv=vec2(atan(l.x,l.z)/(2.*PI)-giro, acos(clamp(l.y,-1.,1.))/PI); dux=dFdx(uv); duy=dFdy(uv); dux.x-=floor(dux.x+.5); duy.x-=floor(duy.x+.5); dux*=.8; duy*=.8; float mx=.06; dux=clamp(dux,-mx,mx); duy=clamp(duy,-mx,mx); float gm=.55/(2.*PI*R*max(z,.09)); if(length(dux)+length(duy)<gm) dux=vec2(gm,0.);
        if(tipo==4){                                                                                              // il Sole: superficie vera che ribolle, bordo più scuro, cromosfera e protuberanze
          vec2 w=vec2(ru(l*9.+t*.10),ru(l*9.+7.-t*.09))-.5; float fa=fract(t*.045), fb=fract(t*.045+.5); vec3 c=mix(su(A,uv+w*.030*fa),su(A,uv+w*.030*fb),abs(fa*2.-1.)); float gr=fr(l*26.+vec3(0,0,t*.35));
          float lu=dot(c,vec3(.4,.45,.15)); c=mix(vec3(.93,.34,.05),vec3(1.,.80,.34),smoothstep(.18,.72,lu+(gr-.47)*.42)); c=mix(c,vec3(1.,.97,.80),smoothstep(.70,1.12,lu+(gr-.47)*.30)); c*=mix(vec3(.80,.50,.30),vec3(1.12,1.10,1.08),pow(z,.55)); c+=vec3(1.,.42,.12)*pow(1.-z,4.)*.45;
          float an=atan(p.y,p.x), e=max(d-1.,0.); vec3 k=vec3(cos(an),sin(an),0.); float fi=fr(vec3(k.xy*5.5,t*.05)), lin=ru(vec3(k.xy*(30.+e*40.),e*26.-t*.55)), alt=.012+.085*smoothstep(.52,.80,fi); float fl=(1.-smoothstep(alt*.25,alt,e))*(.45+.75*lin), al=exp(-e*13.)*.42; vec3 f=vec3(1.,.36,.10)*fl*.85+vec3(1.,.62,.22)*al; float fa2=clamp(max(f.r,f.g),0.,1.)*smoothstep(1.34,1.16,d);
          o=vec4(mix(f*smoothstep(1.34,1.16,d),c,cop),mix(fa2*.55,1.,cop)); return; }
        vec3 c=su(A,uv), N=n; float nl=dot(n,L);
        if(ril>0.){ float e=1.2/512., h0=dot(c,vec3(.33)), hu=dot(su(A,uv+vec2(e,0)),vec3(.33))-h0, hv=dot(su(A,uv+vec2(0,e)),vec3(.33))-h0; vec3 E=normalize(vec3(l.z,0.,-l.x)+1e-4); N=normalize(n-ril*(M*(E*hu+cross(E,l)*hv))); }
        float li=max(dot(N,L),0.)*smoothstep(-.06,.10,nl), v=0.; vec3 col;
        if(tipo==0) col=c*(.018+1.34*pow(li,.80))*mix(.86,1.,z);
        else if(tipo==2){                                                                                         // Terra: mare che riflette il Sole, nuvole con ombra, città accese di notte
          vec2 dn=vec2(t*.0016,0.); float nu=smoothstep(.10,.80,su(B,uv+dn).r), om=su(B,uv+dn+vec2(dot(L,M[0]),-dot(L,M[1]))*.006).r, mare=smoothstep(.02,.16,c.b-c.r);
          vec3 s=c*mix(vec3(1.10),vec3(.62,.80,1.05),mare)*(1.-om*.38); float sp=pow(max(dot(n,normalize(L+vec3(0,0,1))),0.),70.)*mare*(1.-nu); col=mix(s,vec3(1.04),nu*.93)*(.012+1.30*pow(li,.82)); col*=mix(vec3(1.,.66,.42),vec3(1.),smoothstep(.0,.22,nl)); col+=vec3(1.,.93,.78)*sp*.75*step(0.,nl);
          vec3 ci=su(D,uv); col+=vec3(1.,.74,.38)*max(ci.r-.07,0.)*2.3*(1.-smoothstep(-.20,.06,nl))*(1.-nu*.6); }
        else { float so=1.;                                                                                       // pianeti gassosi: luce morbida, bordo più scuro; su Saturno anche l'ombra degli anelli
          if(tipo==3){ float k=dot(L,M[1]), tt=-dot(n,M[1])/(abs(k)<.05?(k<0.?-.05:.05):k); if(tt>0.){ float r=length(n+L*tt); vec4 a=textureGrad(D,vec2((r-R0)/(R1-R0),.5),vec2(.006,0),vec2(0)); so=1.-a.a*.80*smoothstep(.01,.11,abs(k))*smoothstep(R0,R0+.02,r)*(1.-smoothstep(R1-.02,R1,r)); } }
          col=c*(.014+1.12*pow(smoothstep(-.05,1.04,nl),.95)*so)*mix(vec3(.66,.60,.58),vec3(1.),pow(z,.5)); }
        float fre=pow(1.-z,2.6), gi=smoothstep(-.22,.45,nl); col+=aria*fre*gi*(tipo==2?1.05:.40);
        float ha=exp(-max(d-1.,0.)*(tipo==2?24.:38.))*smoothstep(-.25,.55,dot(vec3(pe,0.),L))*(tipo==0?0.:tipo==2?.62:.20)*smoothstep(1.2,1.1,d); vec3 h=aria*ha; o=vec4(mix(h,col,cop),mix(ha*.5,1.,cop));
        if(tipo==3){                                                                                              // anelli: piano equatoriale, divisione di Cassini, ombra del pianeta
          vec3 a=M[1]; float zr=-dot(q,a.xy)/a.z; vec3 P=vec3(q,zr); float r=length(P); vec4 T=anello(r); float dentro=smoothstep(R0,R0+.02,r)*(1.-smoothstep(R1-.01,R1,r)); float b=dot(P,L), dist=sqrt(max(r*r-b*b,0.)), om=b<0.?smoothstep(.965,1.03,dist):1.;
          float ver=dot(L,a), lu=mix(.55,1.12,smoothstep(-.06,.10,ver*sign(a.z))); vec3 rc=pow(T.rgb,vec3(.80))*vec3(1.22,1.14,1.00)*(.035+lu*om); float ra=clamp(T.a*1.08,0.,1.)*dentro; if(zr<z||d>1.) { float davanti=(d<1.&&zr<z&&zr<0.)?0.:1.; ra*=mix(1.,davanti,cop); } o=vec4(rc*ra+o.rgb*(1.-ra),ra+o.a*(1.-ra)); }
      }`;
    /* cometa: testa in (0,0), code verso destra; x da 0 a 1 lungo la coda */
    const FC = `#version 300 es
      precision highp float; uniform vec2 C; uniform float R, t; out vec4 o; ${RUMORE_GL}
      void main(){ vec2 p=(gl_FragCoord.xy-C)/R; float x=p.x, r=length(p), X=max(x,0.); vec3 c=vec3(0);
        float sf=smoothstep(-.004,.03,x), fine=smoothstep(1.,.62,x), io=0.; for(int i=0;i<7;i++){ float f=float(i)-3., y=f*.020*X*(1.+.5*sin(f*3.))+(ru(vec3(x*5.-t*.55,f*3.7,t*.12))-.5)*.055*X+.0015*f, w=.0022+.0075*X*(.6+.5*abs(sin(f*5.1))); io+=exp(-pow((p.y-y)/w,2.))*(.35+.95*ru(vec3(x*16.-t*1.7,f*9.,1.)))*(1.-abs(f)*.11); }
        io+=exp(-pow(p.y/(.006+.055*X),2.))*.34; c+=vec3(.36,.62,1.)*io*exp(-X*2.5)*sf*fine*.62;
        float yc=-.05*X-.30*X*X, la=.008+.135*X, k=(p.y-yc)/la, st=.72+.5*ru(vec3(k*7.+x*2.,x*1.3,4.))+.25*ru(vec3(k*19.,x*2.,8.)); c+=vec3(1.,.90,.70)*exp(-k*k*(k>0.?1.9:.95))*exp(-X*3.1)*sf*fine*st*.50;
        float co=exp(-r*58.)*1.15+exp(-r*19.)*.30*smoothstep(.30,.02,r); c+=mix(vec3(.62,1.,.86),vec3(1.,.99,.94),exp(-r*90.))*co; c+=vec3(1.)*exp(-r*r*16000.)*1.3; float an=atan(p.y,p.x); c+=vec3(.8,1.,.9)*exp(-r*48.)*.30*pow(.5+.5*sin(an*2.+r*130.-t*.5),3.);
        c=min(c,1.); o=vec4(c,0.); }`;
    const pp = programmaPigro(gl, FS), pc = programmaPigro(gl, FC);
    return usaGL("PIANETI_GL", 0, gl, () => { PIANETI_GL = null; }), PIANETI_GL = { g, T: null, pp, pc, pronto: Promise.all([pp.pronto, pc.pronto]),
      mappe(I) { if (this.T) return; gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); this.T = {}; NOMI_MAPPE.forEach((n, i) => { this.T[n] = trama(g, I[i], n !== "anelli"); }); gl.useProgram(pp.P); ["A", "B", "D"].forEach((n, i) => gl.uniform1i(pp.u[n], i)); },
      lega(i, n) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, this.T[n]); } };
  }
  /* riserva su canvas: le superfici vere prendono il posto di quelle inventate nelle tabelle di mappa() (Luna esclusa: la usano altri indirizzi) */
  function versaMappe(I) {
    try { NOMI_MAPPE.slice(0, 9).forEach((n, i) => { const c = nuovaTela(); c.width = 192; c.height = 96; const q = c.getContext("2d", { willReadFrequently: true }); q.imageSmoothingQuality = "high"; q.translate(192, 0); q.scale(-1, 1); q.drawImage(I[i], 0, 0, 192, 96); const d = q.getImageData(0, 0, 192, 96).data, m = mappa(n[0].toUpperCase() + n.slice(1)); for (let k = 0; k < 192 * 96; k++) { m[k * 3] = d[k * 4]; m[k * 3 + 1] = d[k * 4 + 1]; m[k * 3 + 2] = d[k * 4 + 2]; } }); } catch (e) { void e; }
  }
  function coroneSole() { return [0, 1].map(s => { const c = nuovaTela(); c.width = c.height = 300; if (BASI.corone) c.getContext("2d").drawImage(BASI.corone, s * 300, 0, 300, 300, 0, 0, 300, 300); return c; }); }
  function spazio3D(W, H, Z) {
    let G = null; try { G = pianetiGL(); } catch (e) { console.warn("pianeti", e); } if (!G) { mappePianeti().then(versaMappe, () => 0); return spazio(W, H, Z); }
    const stretto = W < 600, lato = Math.max(W, H), fissi = Z.fissi, { g } = G, { gl } = g; let riserva = null, pronta = 0, cielo = null;
    const ripiega = I => { if (riserva) return; if (I) versaMappe(I); riserva = spazio(W, H, Z); };
    let immagini = null; const pronto = carica(stretto || H > W ? "cielo-mob" : "cielo-desk", "scientifico").then(im => { cielo = im; fondo2 = dipingi(im); velo = 1; }, () => { fondo = dipingi(null); }), superfici = mappePianeti(), tutto = superfici.then(I => pronto.then(() => I)).then(I => { immagini = I; segna("mappe lette"); return G.pronto; }).then(() => { segna("programmi pronti"); G.mappe(immagini); pronta = entra = 1; }).catch(e => { console.warn("pianeti", e); ripiega(immagini); });

    /* cielo: fotografia della Via Lattea e, sopra, stelle nitide disegnate alla definizione dello schermo */
    const TINTE = ["255,255,255", "255,255,255", "196,214,255", "255,236,205", "255,206,160"];
    const punti = []; for (let i = 0; i < W * H / 330; i++) { const m = Math.pow(Math.random(), 6); punti.push([rnd(0, W), rnd(0, H), 0.28 + m * 0.95, `rgba(${scegli(TINTE)},${(0.22 + m * 0.75).toFixed(2)})`]); }
    const stella = tela(48, 48, q => { const g = q.createRadialGradient(24, 24, 0, 24, 24, 24); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.07, "rgba(238,244,255,.95)"); g.addColorStop(0.16, "rgba(190,212,255,.34)"); g.addColorStop(0.42, "rgba(160,190,255,.08)"); g.addColorStop(1, "rgba(160,190,255,0)"); q.fillStyle = g; q.fillRect(0, 0, 48, 48);
      q.translate(24, 24); for (let k = 0; k < 4; k++) { q.rotate(Math.PI / 2); const l = q.createLinearGradient(0, 0, 23, 0); l.addColorStop(0, "rgba(235,243,255,.75)"); l.addColorStop(1, "rgba(200,220,255,0)"); q.fillStyle = l; q.beginPath(); q.moveTo(0, -0.75); q.lineTo(23, 0); q.lineTo(0, 0.75); q.fill(); } });
    const dipingi = im => tela(W, H, q => { q.fillStyle = "#04060f"; q.fillRect(0, 0, W, H); if (im) { const k = Math.max(W / im.width, H / im.height); q.imageSmoothingQuality = "high"; q.drawImage(im, (W - im.width * k) / 2, (H - im.height * k) / 2, im.width * k, im.height * k); }
      punti.forEach(([x, y, r, c]) => { q.fillStyle = c; if (r < 0.62) { q.fillRect(x - r * 0.88, y - r * 0.88, r * 1.76, r * 1.76); return; } q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); }); });
    let fondo = null, fondo2 = null, velo = 0;
    const vive = Array.from({ length: stretto ? 16 : 36 }, () => ({ x: rnd(0, W), y: rnd(60, H), r: rnd(4, 10), f: rnd(0, 6), v: rnd(0.6, 1.9) }));

    const sole = { x: W * (stretto ? 0.1 : 0.07), y: H * (stretto ? 0.9 : 0.93) }, sc = Math.max(0.78, Math.min(1.5, lato / 1250)), rs = 56 * sc, SCH = 0.54, INC = -0.12, ci = Math.cos(INC), si = Math.sin(INC);
    /* una sola scena in tre dimensioni: il Sole nell'origine, le orbite sul piano dell'eclittica (X a destra, Y lontano da chi guarda, N verso il nord), la telecamera 33 gradi sopra il piano.
       Posizioni, grandezze, luce, assi e ordine di disegno vengono tutti da qui */
    const CE = Math.sqrt(1 - SCH * SCH), FUOCO = lato * 2.7; 
    const vista = (X, Y, N) => { const y = Y * SCH + N * CE; return [X * ci - y * si * -1, X * -si + y * ci, N * SCH - Y * CE]; };                   // dalle direzioni dello spazio a quelle dello schermo (x a destra, y in alto, z verso chi guarda)
    const inScena = (X, Y, N) => { const v = vista(X, Y, N), k = FUOCO / Math.max(FUOCO * 0.4, FUOCO - v[2]); return { x: sole.x + v[0] * k, y: sole.y - v[1] * k, k, z: v[2] }; };
    const luceDa = (X, Y, N) => { const v = vista(-X, -Y, -N), d = Math.hypot(...v) || 1; return v.map(c => c / d); };
    /* corona: bagliore che cala in fretta e pennacchi irregolari, calcolati una volta sola; due strati che girano piano in versi opposti */
    const LC = rs * 9.6, corone = coroneSole();

    /* nome, raggio, distanza dal Sole, obliquità dell'asse, da che parte pende, giri (il segno meno: rotazione retrograda), aria, tipo, schiacciamento. Distanze e raggi non sono in scala, gli angoli e i rapporti fra le velocità sì */
    const PIANETI = [["mercurio", 8, 0.16, 0.0, 180, 0.0016, [0, 0, 0], 0, 1], ["venere", 13.5, 0.25, 2.6, 180, -0.001, [1, 0.86, 0.56], 1, 1], ["terra", 16.5, 0.36, 23.4, 170, 0.03, [0.34, 0.60, 1], 2, 0.997], ["marte", 12.5, 0.47, 25.2, 200, 0.029, [1, 0.62, 0.42], 0, 0.994], ["giove", 42, 0.66, 3.1, 180, 0.072, [0.9, 0.8, 0.66], 1, 0.935], ["saturno", 31, 0.86, 26.7, 203, 0.067, [1, 0.9, 0.66], 3, 0.902], ["urano", 21, 1.04, 82.2, 200, -0.042, [0.62, 0.95, 1], 1, 0.977], ["nettuno", 20, 1.19, 28.3, 160, 0.045, [0.42, 0.62, 1], 1, 0.983]];
    /* l'asse di ogni pianeta ha l'obliquità vera e resta sempre parallelo a sé stesso; colonne: est, nord, fronte */
    const asse = (gradi, verso) => { const e = gradi * Math.PI / 180, f = verso * Math.PI / 180, n = vista(Math.sin(e) * Math.cos(f), Math.sin(e) * Math.sin(f), Math.cos(e)), d = Math.hypot(n[0], n[1]), E = [n[1] / d, -n[0] / d, 0]; return new Float32Array([...E, ...n, E[1] * n[2] - E[2] * n[1], E[2] * n[0] - E[0] * n[2], E[0] * n[1] - E[1] * n[0]]); };
    const keplero = d => 0.0066 * Math.pow(d, -1.5);                                     // terza legge: più lontani, più lenti
    const pianeti = PIANETI.map(([nome, r, d, obl, verso, giri, aria, tipo, ob], i) => { const r0 = r * sc * (stretto ? 0.86 : 1); return { nome, r0, a: d * lato * 0.97, v: keplero(d), k: 1, ang: -0.15 - ((i * 0.47 + rnd(0, 0.25)) % 1.15), giri, giro: { giove: 0.42, terra: 0.50, marte: 0.9 }[nome] || Math.random(), M: asse(obl, verso), aria: aria.map(k => k * 0.9), tipo, ob, est: tipo === 3 ? 2.36 : tipo === 2 ? 1.2 : 1.12, f: "c", m: 1e6, vx: 0, vy: 0, r: r0 * (tipo === 3 ? 2.2 : 1) + 6 }; });
    const luna = { nome: "luna", r0: 4.6 * sc, M: asse(1.5, 180), k: 1, aria: [0, 0, 0], tipo: 0, ob: 1, est: 1.1, giro: 0 }, terra = pianeti[2], astro = { nome: "sole", r0: rs, M: asse(7.2, 180), k: 1, z: 0, aria: [0, 0, 0], tipo: 4, ob: 1, est: 1.36, giro: 0.68, x: sole.x, y: sole.y };
    const codaL = 250 * sc, cometaT = { est: 0 }, corpi = pianeti.concat(luna, astro); let densita = 0, sup = 1, inizio = 0;                // sup: sugli schermi a bassa densità le sfere si calcolano al doppio (non sui dispositivi lenti)
    const suOrbita = (a, g) => { const s = inScena(Math.cos(g) * a, -Math.sin(g) * a, 0); return [s.x, s.y, s.k, s.z]; };      // g negativo: oltre il Sole, in alto sullo schermo
    const fuoriVista = (p, g) => { const [x, y, k] = suOrbita(p.a, g), f = p.r0 * p.est * k + 8; return x < -f || x > W + f || y < -f || y > H + f; };
    pianeti.forEach(p => { for (let k = 0; k < 70; k++) { const [x, y] = suOrbita(p.a, p.ang), r = p.r; if (x > r && x < W - r && y > 62 + r && y < H - r && !fissi.some(b => contatto({ f: "c", x, y, r }, b)) && !pianeti.some(o => o !== p && o.ok && Math.hypot(o.x - x, o.y - y) < o.r + r + 24)) { p.x = x; p.y = y; break; } p.ang = rnd(-1.6, 0.05); } p.ok = true; });   // all'inizio i pianeti sono dove si vedono
    /* asteroidi: sassi irregolari con la faccia verso il Sole illuminata (il disegno guarda a sinistra, poi si orienta) */
    const orbite = new Path2D(); pianeti.forEach(p => { for (let i = 0; i <= 240; i++) { const [x, y] = suOrbita(p.a, i / 240 * 2 * Math.PI); i ? orbite.lineTo(x, y) : orbite.moveTo(x, y); } });
    const sassi = Array.from({ length: 7 }, () => tela(12, 12, q => { const V = Array.from({ length: 9 }, (_, i) => { const a = i / 9 * 6.283, r = rnd(3.6, 5.6); return [6 + Math.cos(a) * r, 6 + Math.sin(a) * r * 0.82]; }), c = scegli([[236, 220, 196], [206, 200, 192], [246, 230, 204]]), g = q.createLinearGradient(0.5, 4, 11, 8); g.addColorStop(0, `rgb(${c})`); g.addColorStop(0.45, `rgb(${c.map(v => v * 0.62 | 0)})`); g.addColorStop(1, "#15130f"); q.fillStyle = g; q.beginPath(); V.forEach(p => q.lineTo(...p)); q.closePath(); q.fill(); q.clip(); for (let k = 0; k < 5; k++) { q.fillStyle = `rgba(20,16,12,${rnd(0.15, 0.4)})`; const x = rnd(2, 10), y = rnd(2, 10), r = rnd(0.5, 1.5); q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); q.fillStyle = "rgba(255,240,215,.22)"; q.beginPath(); q.arc(x + r * 0.5, y, r * 0.8, 0, 7); q.fill(); } }));
    const fascia = Array.from({ length: stretto ? 170 : 380 }, () => ({ a: (0.54 + (Math.random() + Math.random() - 1) * 0.03) * lato * 0.97, g: rnd(0, 6.28), r: 0.7 + Math.pow(Math.random(), 3) * (stretto ? 1.7 : 2.6), s: scegli(sassi), o: rnd(0.6, 1) }));
    /* vicino al titolo i corpi sfumano piano: nulla gli passa dietro */
    const sfuma = (x, y, r) => { const T = fissi[0]; if (!T) return 1; const k = Math.hypot(Math.max(0, Math.abs(x - T.x) - T.hw), Math.max(0, Math.abs(y - T.y) - T.hh)) - r; return Math.max(0, Math.min(1, k / 46)); };
    const FORMULE = ["{T^2|a^3} = [costante]", "F = G{m_1m_2|r^2}", "g = G{M|r^2}", "E = mc^2", "c ≈ 3 · 10^8[ m/s]", "λ = {c|f}", "F = ma", "E = hf", "Eppur si muove", "Q.E.D."], COL = { fondo: "rgba(13,21,52,.86)", bordo: "rgba(150,180,255,.55)", testo: "#e8eeff", ombra: "rgba(0,0,0,.5)" }, pronte = {};
    const etichette = []; let prossima = 0.3, entra = 0; const cometa = { vita: 6 }; let attesa = false;

    function calcola(t, dens) {                        // disegna nella tela nascosta tutte le sfere visibili, ognuna nel suo riquadro
      if (dens !== densita) { densita = dens; inizio = inizio || dens; sup = dens < 1.7 && dens >= inizio * 0.98 ? 2 : 1; corpi.forEach(p => { p.w = p.h = (Math.ceil(p.r0 * p.est * (p === astro ? 1 : 1.16) * dens) * 2 + 4) * sup; }); cometaT.w = Math.ceil(codaL * 1.18 * dens); cometaT.h = Math.ceil(codaL * 0.62 * dens); riponi(g, corpi.concat(cometaT)); }
      const { u, P } = G.pp; gl.useProgram(P); gl.uniform1f(u.t, t);
      corpi.forEach(p => { if (!p.vede) return; const X = p.x * dens, Y = p.y * dens; p.ix = Math.round(X - p.w / sup / 2); p.iy = Math.round(Y - p.h / sup / 2);      // riquadro su pixel interi, centro con la frazione: nitido e senza scatti
        const by = g.cv.height - p.ty - p.h; gl.viewport(p.tx, by, p.w, p.h); gl.scissor(p.tx, by, p.w, p.h); gl.uniform2f(u.C, p.tx + (X - p.ix) * sup, by + p.h - (Y - p.iy) * sup); gl.uniform1f(u.R, p.r0 * Math.min(p.k, 1.16) * dens * sup); gl.uniform1f(u.giro, p.giro); gl.uniform1f(u.ob, p.ob); gl.uniform1f(u.ril, p.tipo === 0 ? 2.6 : 0); gl.uniform1i(u.tipo, p.tipo); gl.uniform3f(u.L, p.lx || 0, p.ly || 0, p.lz || 1); gl.uniform3fv(u.aria, p.aria); gl.uniformMatrix3fv(u.M, false, p.M);
        G.lega(0, p.nome); G.lega(1, "nubi"); G.lega(2, p.tipo === 3 ? "anelli" : "luci"); gl.drawArrays(gl.TRIANGLES, 0, 3); });
      if (cometa.a > 0.004) { const c = G.pc, by = g.cv.height - cometaT.ty - cometaT.h; gl.useProgram(c.P); gl.viewport(cometaT.tx, by, cometaT.w, cometaT.h); gl.scissor(cometaT.tx, by, cometaT.w, cometaT.h); gl.uniform2f(c.u.C, cometaT.tx + codaL * 0.14 * dens, by + cometaT.h * 0.62); gl.uniform1f(c.u.R, codaL * dens); gl.uniform1f(c.u.t, t); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    }
    return {
      scura: true, pronto: tutto.then(() => 0, () => 0),
      disegna(ctx, t, dt, vero) {
        const muto = fermo && !vero; if (muto && !attesa) { attesa = true; Promise.resolve().then(() => { attesa = false; this.disegna(ctx, t, 0, true); }); }   // «riduci movimento»: i passi preparatori muovono soltanto, le sfere si calcolano una volta alla fine
        if (!riserva && gl.isContextLost()) ripiega(immagini); if (riserva) return riserva.disegna(ctx, t, dt);
        if (pronta && cielo && !fondo2) fondo2 = dipingi(cielo); if (fondo2 && velo < 1) velo = Math.min(1, velo + dt / 0.9);
        if (velo < 1 && fondo) ctx.drawImage(fondo, 0, 0, W, H); if (fondo2) { ctx.globalAlpha = velo; ctx.drawImage(fondo2, 0, 0, W, H); ctx.globalAlpha = 1; if (velo >= 1) fondo = null; }
        if (SOLO_FONDO) return;
        vive.forEach(s => { const a = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * s.v + s.f), 2), r = s.r * (0.8 + 0.2 * a); ctx.globalAlpha = a; ctx.drawImage(stella, s.x - r, s.y - r, r * 2, r * 2); }); ctx.globalAlpha = 1;
        const dens = ctx.canvas.width / W; if (pronta && entra < 1) entra = Math.min(1, entra + dt / 0.4);
        ctx.strokeStyle = "rgba(170,195,255,.17)"; ctx.lineWidth = 1; ctx.stroke(orbite);
        fascia.forEach(s => { s.g -= (s.v = s.v || keplero(s.a / lato / 0.97)) * dt; const [x, y] = suOrbita(s.a, s.g); if (x < -4 || x > W + 4 || y < -4 || y > H + 4) return; const a = Math.atan2(y - sole.y, x - sole.x), c = Math.cos(a) * dens, n = Math.sin(a) * dens; ctx.globalAlpha = s.o; ctx.setTransform(c, n, -n, c, x * dens, y * dens); ctx.drawImage(s.s, -s.r, -s.r, s.r * 2, s.r * 2); }); ctx.setTransform(dens, 0, 0, dens, 0, 0); ctx.globalAlpha = 1;
        /* posizioni */
        pianeti.forEach(p => { p.ang -= p.v * dt; [p.x, p.y, p.k, p.z] = suOrbita(p.a, p.ang); p.giro += p.giri * dt; p.vede = !fuoriVista(p, p.ang); p.r = p.r0 * p.k * (p.tipo === 3 ? 2.2 : 1) + 6;      // visti da nord, i pianeti girano in senso antiorario
          if (!p.vede && Math.cos(p.ang) < 0.35 && Math.sin(p.ang) < 0) for (let g = 0; g < 2.6; g += 0.03) if (fuoriVista(p, g)) { p.ang = g; break; }                                                       // uscito a sinistra: rientra dal basso, senza mai saltare sotto gli occhi
          [p.lx, p.ly, p.lz] = luceDa(Math.cos(p.ang), -Math.sin(p.ang), 0); p.alfa = p.vede ? sfuma(p.x, p.y, p.r0 * p.k * (p.tipo === 3 ? 2 : 1)) : 0; });
        /* la Luna gira attorno alla Terra nello stesso verso e le mostra sempre la stessa faccia */
        { const la = t * 0.35, R = terra.r0 * 2.5, X = Math.cos(terra.ang) * terra.a + Math.cos(la) * R, Y = -Math.sin(terra.ang) * terra.a + Math.sin(la) * R, N = Math.sin(la + 1) * R * 0.09, s = inScena(X, Y, N); luna.x = s.x; luna.y = s.y; luna.k = s.k; luna.z = s.z; luna.vede = terra.vede; [luna.lx, luna.ly, luna.lz] = luceDa(X, Y, N); luna.giro = la / 6.2832 + 0.5; luna.alfa = sfuma(luna.x, luna.y, luna.r0) * terra.alfa; }
        astro.vede = true; astro.giro += dt * 0.0045;
        /* cometa: due code, sempre dalla parte opposta al Sole */
        cometa.vita += dt; if (cometa.vita > 12) Object.assign(cometa, { vita: 0, x: rnd(0.55, 1.05) * W, y: 20, vx: rnd(-120, -70) * sc, vy: rnd(40, 75) * sc }); cometa.a = 0;
        if (cometa.vita < 8 && cometa.vx) { cometa.x += cometa.vx * dt; cometa.y += cometa.vy * dt; cometa.dir = Math.atan2(cometa.y - sole.y, cometa.x - sole.x); let s = 1; for (let k = 0; k < 4; k++) s = Math.min(s, sfuma(cometa.x + Math.cos(cometa.dir) * codaL * 0.2 * k, cometa.y + Math.sin(cometa.dir) * codaL * 0.2 * k, 14)); cometa.a = Math.min(1, cometa.vita / 1.5) * Math.min(1, (8 - cometa.vita) / 2) * s; }
        if (pronta) {
          if (!muto) calcola(t, dens);
          const posa = p => { if (muto || p.alfa <= 0) return; ctx.globalAlpha = entra * p.alfa; ctx.drawImage(g.cv, p.tx, p.ty, p.w, p.h, p.ix / dens, p.iy / dens, p.w / sup / dens, p.h / sup / dens); };
          ctx.save(); ctx.globalCompositeOperation = "lighter"; corone.forEach((c, i) => { const l = LC * (1 + 0.018 * Math.sin(t * 0.7 + i * 2)); ctx.globalAlpha = entra; ctx.setTransform(dens, 0, 0, dens, sole.x * dens, sole.y * dens); ctx.rotate((i ? -1 : 1) * t * 0.008); ctx.drawImage(c, -l / 2, -l / 2, l, l); }); ctx.restore();
          astro.alfa = 1; const dietro = pianeti.concat(luna, astro).filter(p => p.vede).sort((a, b) => a.z - b.z), iS = dietro.indexOf(astro); dietro.slice(0, iS + 1).forEach(posa);      // dal più lontano al più vicino, Sole compreso
          if (!muto && cometa.a > 0.004) { ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = entra * cometa.a; ctx.translate(cometa.x, cometa.y); ctx.rotate(cometa.dir); ctx.drawImage(g.cv, cometaT.tx, cometaT.ty, cometaT.w, cometaT.h, -codaL * 0.14, -cometaT.h * 0.38 / dens, cometaT.w / dens, cometaT.h / dens); ctx.restore(); }
          dietro.slice(iS + 1).forEach(posa); ctx.globalAlpha = 1;
        }
        /* formule che urtano pianeti, titoli e altre formule */
        prossima -= dt; const visti = pianeti.filter(p => p.vede);
        if (prossima <= 0 && etichette.length < (stretto ? 3 : 6)) { prossima = rnd(1, 2.2); const testo = scegli(FORMULE.filter(f => !etichette.some(e => e.testo === f))), c = pronte[testo] || (pronte[testo] = targhetta(testo, stretto ? 15 : 19, COL)), e = { f: "r", testo, img: c.img, vx: rnd(-20, 20), vy: rnd(-16, 16), hw: c.hw, hh: c.hh, m: 2, vita: 0 };
          for (let k = 0; k < 40; k++) { e.x = rnd(e.hw, W - e.hw); e.y = rnd(75 + e.hh, H - 20 - e.hh); if (!fissi.concat(etichette, visti).some(b => contatto(e, b)) && Math.hypot(e.x - sole.x, e.y - sole.y) > rs * 1.6 + e.hw) { etichette.push(e); break; } } }
        fissi.forEach(b => { b.x = b.x0; b.y = b.y0; b.vx = b.vy = 0; });
        etichette.forEach(e => { e.x += e.vx * dt; e.y += e.vy * dt; }); urti(visti.map(p => ({ f: "c", x: p.x, y: p.y, r: p.r, m: 1e6, vx: 0, vy: 0 })).concat({ f: "c", x: sole.x, y: sole.y, r: rs * 1.25, m: 1e6, vx: 0, vy: 0 }, etichette, fissi), W, H, 58);
        for (let i = etichette.length - 1; i >= 0; i--) { const e = etichette[i]; e.vita += dt; if (e.vita > 12) { etichette.splice(i, 1); continue; } mostraTarghetta(ctx, e, Math.min(1, e.vita) * Math.min(1, (12 - e.vita) / 1.5)); }
      }
    };
  }

  /* ---------- le molecole ---------- */
  let MOLECOLE_GL = null;
  function molecoleGL() {
    if (MOLECOLE_GL && !MOLECOLE_GL.g.gl.isContextLost()) return usaGL("MOLECOLE_GL", MOLECOLE_GL, MOLECOLE_GL.g.gl, () => { MOLECOLE_GL = null; });
    const g = telaGL(); if (!g) return null; const { gl } = g;
    /* una molecola per riquadro: per ogni punto si cerca la sfera o il legame più vicino a chi guarda (raggi paralleli), poi luce, riflessi, occlusione e ombre reciproche.
       Coordinate in pixel veri dal centro della molecola, y in alto; z verso chi guarda. modo 1: la sola ombra sul foglio */
    const FS = `#version 300 es
      precision highp float; uniform vec2 C; uniform float S, H; uniform int N, K, modo; uniform vec4 A[12], P[18], Q[18]; uniform vec4 F[12]; uniform sampler2D T; out vec4 o;
      const vec3 L=vec3(-.4264,.6396,.6396);
      float seg(vec2 p, vec2 a, vec2 b){ vec2 q=b-a, r=p-a; return length(r-q*clamp(dot(r,q)/max(dot(q,q),1e-4),0.,1.)); }
      float finestra(vec3 n){ vec2 q=n.xy-vec2(-.44,.57); q=mat2(.80,-.60,.60,.80)*q; q.y+=q.x*q.x*.9; vec2 b=smoothstep(vec2(.235,.125),vec2(.185,.085),abs(q)), c=smoothstep(.008,.028,abs(q)); return b.x*b.y*mix(.35,1.,c.x*c.y)*(.72+.28*smoothstep(-.1,.1,q.y)); }
      void main(){ vec2 p=gl_FragCoord.xy-C;
        if(modo==1){ float s=1.; for(int i=0;i<N;i++){ vec4 a=A[i]; float h=max(H+a.z,a.w*.9), b=h*.30+a.w*.16; vec2 c=a.xy-L.xy/L.z*h; s*=1.-.42*(1.-smoothstep(a.w-b,a.w+b*1.25,length(p-c)))*min(1.,a.w/b*.9); }
          for(int i=0;i<K;i++){ vec3 a=P[i].xyz,b=Q[i].xyz; float w=P[i].w, h=max(H+(a.z+b.z)*.5,w), e=h*.34; s*=1.-.42*(1.-smoothstep(w-e,w+e,seg(p,a.xy-L.xy/L.z*max(H+a.z,w),b.xy-L.xy/L.z*max(H+b.z,w))))*min(1.,w/e); } float k=1.-s; o=vec4(vec3(.115,.155,.30)*k,k)*.92; return; }
        float zz=-1e5, cop=0.; int id=-1; vec3 n=vec3(0,0,1);
        for(int i=0;i<N;i++){ vec4 a=A[i]; vec2 d=p-a.xy; float h=a.w*a.w-dot(d,d); cop=max(cop,clamp(a.w-length(d)+.5,0.,1.)); float z=a.z+sqrt(max(h,0.)); if(h>-a.w*1.2&&z>zz&&(h>0.||id<0)){ zz=z; id=i; n=normalize(vec3(d,sqrt(max(h,1e-3)))); } }
        for(int i=0;i<K;i++){ vec3 a=P[i].xyz, ba=Q[i].xyz-a; float w=P[i].w, l=dot(ba,ba); vec3 oc=vec3(p,0.)-a; float bo=dot(ba,oc), k2=l-ba.z*ba.z; if(k2<1e-3) continue; float k1=l*oc.z-bo*ba.z, k0=l*dot(oc,oc)-bo*bo-w*w*l, h=k1*k1-k2*k0; float cs=clamp(w-seg(p,a.xy,Q[i].xy)+.5,0.,1.); if(h<0.){ if(id<0&&cs>0.){ cop=max(cop,cs); h=0.; } else continue; }
          float z=(-k1+sqrt(h))/k2, y=(bo+z*ba.z)/l; if(y>-.02&&y<1.02&&z>zz){ zz=z; id=100+i; cop=max(cop,cs); n=normalize(vec3(p,z)-a-ba*y); } }
        if(id<0||cop<=0.){ o=vec4(0); return; }
        vec3 X=vec3(p,zz), c; float ao=1., om=1., lucido=1.;
        if(id<100){ c=F[id].rgb; vec2 q=(p-A[id].xy)/A[id].w; float l=length(q); q*=l>.01?asin(min(l,1.))/l:1.; if(abs(q.x)<.8&&abs(q.y)<.8){ float e=floor(F[id].w), i=texture(T,(vec2(mod(e,4.),floor(e/4.))+vec2(q.x,-q.y)/1.6+.5)/vec2(4.,2.),-.6).a; c=mix(c,fract(F[id].w)>.25?vec3(.10,.14,.26):vec3(.99),i*.96); lucido=1.-i*.25; } }
        else { vec3 a=P[id-100].xyz, ba=Q[id-100].xyz-a; c=vec3(.60,.65,.73); }
        for(int i=0;i<N;i++){ if(i==id) continue; vec4 a=A[i]; vec3 v=a.xyz-X; float l=length(v), nd=dot(n,v)/l; ao*=1.-.95*clamp(nd*.8+.2,0.,1.)*min(1.,a.w*a.w/(l*l)); float b=dot(v,L); if(b>0.){ float d=sqrt(max(l*l-b*b,0.)), e=.10*b+1.5*S; om*=smoothstep(a.w-e,a.w+e*.8,d); } }
        if(id<100) for(int i=0;i<K;i++){ vec3 a=P[i].xyz, ba=Q[i].xyz-a; float w=P[i].w, d=length(X-a-ba*clamp(dot(X-a,ba)/max(dot(ba,ba),1e-3),0.,1.)); ao*=1.-.55*(1.-smoothstep(w*.95,w*2.3,d)); }
        float nl=max(dot(n,L),0.)*om; vec3 cielo=mix(vec3(.66,.70,.80),vec3(.93,.97,1.06),smoothstep(-.3,1.,dot(n,normalize(vec3(-.25,.55,.8)))));
        c=mix(c,c*c,.22); vec3 col=c*(cielo*.46*mix(.26,1.,ao)+vec3(1.10,1.05,.97)*nl*.92+vec3(.10,.12,.17)*pow(1.-n.z,2.)*ao);
        vec3 r=reflect(vec3(0,0,-1),n); float fr=.045+.60*pow(1.-n.z,4.5); if(id<100) col+=finestra(n)*.66*mix(.3,1.,om)*lucido; else col+=pow(max(dot(n,normalize(vec3(-.35,.5,.8))),0.),26.)*.55*om; col+=vec3(.86,.92,1.)*fr*smoothstep(-1.,.2,r.y*.6+r.z*.5)*.62*ao; col+=vec3(1.)*pow(max(dot(r,normalize(vec3(.72,-.55,.42))),0.),14.)*.10*ao;
        col=col/(1.+max(col-.82,0.)*.55); o=vec4(clamp(col,0.,1.)*cop,cop); }`;
    return usaGL("MOLECOLE_GL", 0, gl, () => { MOLECOLE_GL = null; }), MOLECOLE_GL = { g, ...programmaPigro(gl, FS), T: null, lettere(nomi) { const c = nuovaTela(); c.width = 1024; c.height = 512; const q = c.getContext("2d"); q.fillStyle = "#fff"; q.textAlign = "center"; q.textBaseline = "middle";
      nomi.forEach((s, i) => { const x = (i % 4) * 256 + 128, y = (i >> 2) * 256 + 128; if (s.length > 1 && /[+−]/.test(s)) { q.font = `600 142px ${LIBRO_F}`; const w = q.measureText(s.slice(0, -1)).width; q.fillText(s.slice(0, -1), x - 14, y + 10); q.font = `700 112px ${LIBRO_F}`; q.fillText(s.slice(-1), x - 14 + w / 2 + 25, y - 46); } else { q.font = `600 158px ${LIBRO_F}`; q.fillText(s, x, y + 10); } });
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); if (this.T) gl.deleteTexture(this.T); this.T = trama(g, c); } };
  }
  /* foglio a quadretti: carta con grana e fibre, righe stampate con inchiostro non uniforme, luce morbida di una finestra */
  const FOGLIO = {}; function foglioQuadretti(W, H, P) { const k = [W, H, P, DENS].join(); if (FOGLIO.k !== k) { const q = CORRENTE, v = []; if (FOGLIO.c) v.push(FOGLIO.c); CORRENTE = v; try { FOGLIO.c = nuovoFoglio(W, H, P); } finally { CORRENTE = q; } svuota(v.filter(c => c !== FOGLIO.c)); FOGLIO.k = k; } FOGLIO.uso = epoca; return FOGLIO.c; }      // si tiene l'ultimo: si prepara a pagina ferma e si riusa
  function nuovoFoglio(W, H, P) {
    /* grana della carta (a sinistra) e inchiostro irregolare (a destra): tessere ripetibili già calcolate */
    const n = 192, [gr, inch] = [0, n].map(x => { const c = nuovaTela(); c.width = c.height = n; if (BASI.grana) c.getContext("2d").drawImage(BASI.grana, x, 0, n, n, 0, 0, n, n); return c; });
    const righe = tela(W, H, k => { const s = Math.max(1 / DENS, 0.9); for (let i = 0; i * P < Math.max(W, H); i++) { k.fillStyle = i % 5 ? "rgba(58,112,190,.33)" : "rgba(46,98,180,.56)"; const o = Math.round((i * P + 10.5) * DENS) / DENS; k.fillRect(o, 0, s, H); k.fillRect(0, o, W, s); } k.globalCompositeOperation = "destination-out"; k.setTransform(1, 0, 0, 1, 0, 0); k.fillStyle = k.createPattern(inch, "repeat"); k.fillRect(0, 0, W * DENS + 1, H * DENS + 1); });
    return tela(W, H, k => { let g = k.createLinearGradient(0, 0, W * 0.6, H); g.addColorStop(0, "#fbfcfe"); g.addColorStop(0.5, "#f3f6fb"); g.addColorStop(1, "#e4eaf4"); k.fillStyle = g; k.fillRect(0, 0, W, H); k.drawImage(righe, 0, 0, W, H);
      k.save(); k.setTransform(1, 0, 0, 1, 0, 0); k.fillStyle = k.createPattern(gr, "repeat"); k.fillRect(0, 0, W * DENS + 1, H * DENS + 1); k.restore();
      const M = Math.max(W, H); [[0.15, -0.05, 0.9, "255,253,246", 0.55], [1.05, 1.05, 0.8, "150,172,214", 0.34], [-0.05, 1.05, 0.55, "160,182,220", 0.20]].forEach(([x, y, r, c, a]) => { g = k.createRadialGradient(W * x, H * y, 0, W * x, H * y, M * r); g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`); k.fillStyle = g; k.fillRect(0, 0, W, H); }); });
  }
  function scientifico3D(W, H, Z) {
    let G = null; try { G = molecoleGL(); } catch (e) { console.warn("molecole", e); } if (!G) return scientifico(W, H, Z);
    /* elemento: colore, raggio, casella della lettera (+0.5 se scura) */
    const EL = { H: [[0.93, 0.945, 0.97], 9.5, 0.5], O: [[0.86, 0.13, 0.16], 14.5, 1], C: [[0.21, 0.235, 0.28], 15, 2], N: [[0.13, 0.33, 0.86], 14.5, 3], Na: [[0.52, 0.27, 0.80], 17, 4], Cl: [[0.07, 0.60, 0.32], 18, 5], S: [[0.95, 0.72, 0.06], 17, 6.5] }, NOMI = ["H", "O", "C", "N", "Na+", "Cl−", "S"];
    const q3 = 1 / Math.sqrt(3), cs = (g, r) => [Math.sin(g * Math.PI / 180) * r, Math.cos(g * Math.PI / 180) * r, 0], anello = (r, e) => Array.from({ length: 6 }, (_, i) => [e, ...cs(i * 60, r)]);
    const MOL = [
      { a: [["O", 0, 0, 0], ["H", ...cs(52.25, 1)], ["H", ...cs(-52.25, 1)]], l: [[0, 1, 1], [0, 2, 1]] },
      { a: [["O", -1.25, 0, 0], ["C", 0, 0, 0], ["O", 1.25, 0, 0]], l: [[0, 1, 2], [1, 2, 2]] },
      { a: [["C", 0, 0, 0], ["H", 1.1 * q3, 1.1 * q3, 1.1 * q3], ["H", -1.1 * q3, -1.1 * q3, 1.1 * q3], ["H", -1.1 * q3, 1.1 * q3, -1.1 * q3], ["H", 1.1 * q3, -1.1 * q3, -1.1 * q3]], l: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]] },
      { a: [["N", 0, 0, 0], ["H", 0.97, 0, 0.39], ["H", -0.485, 0.84, 0.39], ["H", -0.485, -0.84, 0.39]], l: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] },
      { a: [["O", -0.66, 0, 0], ["O", 0.66, 0, 0]], l: [[0, 1, 2]] },
      { a: [["Na", 0, 0, 0]], l: [], carica: 1 }, { a: [["Cl", 0, 0, 0]], l: [], carica: -1 },
      { a: [["C", -0.68, 0, 0], ["C", 0.68, 0, 0], ["H", -1.24, -0.92, 0], ["H", -1.24, 0.92, 0], ["H", 1.24, -0.92, 0], ["H", 1.24, 0.92, 0]], l: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]] },
      { a: [["N", -0.62, 0, 0], ["N", 0.62, 0, 0]], l: [[0, 1, 3]] },
      { a: [["S", 0, 0, 0], ["O", ...cs(59.5, 1.3)], ["O", ...cs(-59.5, 1.3)]], l: [[0, 1, 2], [0, 2, 2]] },
      { a: anello(1.35, "C").concat(anello(2.35, "H")), l: [0, 1, 2, 3, 4, 5].flatMap(i => [[i, (i + 1) % 6, i % 2 ? 1 : 2], [i, i + 6, 1]]), grande: true }
    ];
    const COULOMB = "F = k{q_1q_2|r^2}", NEUTRE = ["F = G{m_1m_2|r^2}", "U = −G{m_1m_2|r}", "E = mc^2", "E = hf", "p = mv", "F = ma", "λ = {h|p}", "pV = nRT", "a^2 + b^2 = c^2", "F = −kx", "E = {1|2}mv^2", "ΔU = Q − L"], CARICHE = ["U = k{q_1q_2|r}", "E = k{Q|r^2}", "F = qE"];
    const stretto = W < 600, u = stretto ? 20 : 27, kr = u / 24, SNELLO = 0.86, fissi = Z.fissi;                // SNELLO: atomi appena più piccoli, così si vedono i legami
    const COL = { fondo: "rgba(255,255,255,.97)", bordo: "rgba(31,79,163,.5)", testo: "#1b2f63", ombra: "rgba(30,60,130,.28)" }, pronte = {}, cartellino = s => pronte[s] || (pronte[s] = targhetta(s, stretto ? 15 : 19, COL));
    const fondo = foglioQuadretti(W, H, 22); G.lettere(NOMI); const caratteri = document.fonts && !(document.fonts.check && document.fonts.check(`600 40px ${LIBRO_F}`, "HOCNaCl")) ? document.fonts.load(`600 40px ${LIBRO_F}`, "HOCNaCl").then(() => G.lettere(NOMI), () => 0) : Promise.resolve(), pronto = Promise.all([caratteri, G.pronto]).then(() => 0, e => { console.warn("molecole", e); riserva = scientifico(W, H, Z); });

    const corpi = [], etichette = [], legami = [], libera = W * (H - 60) - fissi.reduce((s, b) => s + b.hw * b.hh * 4, 0), n = Math.round(Math.min(30, Math.max(stretto ? 11 : 9, libera / (stretto ? 21000 : 27000))));
    /* lontane: le stesse molecole viste da più distante (piccole, vicine al foglio), modellate con la stessa cura */
    const nl = Math.round(n * 0.5);
    for (let i = 0; i < n + nl; i++) {
      const lontana = i >= n, t = MOL[(lontana ? i * 3 + 1 : i) % MOL.length], k = lontana ? 0.56 : 1; if (t.grande && stretto) continue; let r = 0; t.a.forEach(([e, x, y, z]) => { r = Math.max(r, (Math.hypot(x, y, z) * u + EL[e][1] * kr) * k); });
      let x, y, giro = 0; do { x = rnd(r, W - r); y = rnd(70 + r, H - r); } while (++giro < 60 && fissi.some(b => contatto({ f: "c", x, y, r }, b)));
      const th = rnd(0, 6.28), z = rnd(-1, 1), s = Math.sqrt(1 - z * z);
      corpi.push({ f: "c", t, k, x, y, vx: rnd(-24, 24) * k, vy: rnd(-24, 24) * k, r: r + 4, m: (t.a.length + 1) * k * k, asse: [Math.cos(th) * s, Math.sin(th) * s, z], ang: rnd(0, 6), va: rnd(0.25, 0.7) * (Math.random() < 0.5 ? -1 : 1), mol: true });
    }
    const mol = corpi.slice(), vicine = mol.filter(b => b.k === 1), fermi = () => fissi.forEach(b => { b.x = b.x0; b.y = b.y0; b.vx = b.vy = 0; }), urta = () => { fermi(); const tutti = corpi.concat(fissi); for (let g = 0; g < 4; g++) { urti(tutti, W, H, 58); fermi(); } };
    for (let k = 0; k < 90; k++) urta();
    mol.forEach(b => { const v = Math.hypot(b.vx, b.vy); if (v > 30) { b.vx *= 30 / v; b.vy *= 30 / v; } });

    const { g } = G, { gl } = g, vA = new Float32Array(48), vF = new Float32Array(48), vP = new Float32Array(72), vQ = new Float32Array(72); let densita = 0, sup = 1, inizio = 0, rid = 1, riserva = null;
    function prepara(b, S) {                           // atomi e legami nello spazio dopo la rotazione attorno all'asse; S: pixel veri per pixel della pagina
      const [x, y, z] = b.asse, c = Math.cos(b.ang), s = Math.sin(b.ang), h = 1 - c, k = b.k * S; let K = 0;
      const A = b.t.a.map(([e, X, Y, Q], i) => { const d = (x * X + y * Y + z * Q) * h, rx = X * c + (y * Q - z * Y) * s + x * d, ry = Y * c + (z * X - x * Q) * s + y * d, rz = Q * c + (x * Y - y * X) * s + z * d, p = 1 + rz * 0.09, a = [rx * u * p * k, -ry * u * p * k, rz * u * k, EL[e][1] * kr * p * SNELLO * k]; vA.set(a, i * 4); vF.set(EL[e][0], i * 4); vF[i * 4 + 3] = EL[e][2]; return a; });
      b.t.l.forEach(([i, j, o]) => { const a = A[i], q = A[j], d = [q[0] - a[0], q[1] - a[1], q[2] - a[2]], m = Math.hypot(...d) || 1; let n = [d[1], -d[0], 0], l = Math.hypot(n[0], n[1]);
        /* i legami doppi e tripli stanno nel piano della molecola e girano con lei */
        if (b.t.a.length > 2) { const w = A.find((_, e) => e !== i && e !== j && Math.abs((A[e][0] - a[0]) * d[1] - (A[e][1] - a[1]) * d[0]) + Math.abs((A[e][1] - a[1]) * d[2] - (A[e][2] - a[2]) * d[1]) + Math.abs((A[e][2] - a[2]) * d[0] - (A[e][0] - a[0]) * d[2]) > m * m * 0.2); if (w) { const v = [w[0] - a[0], w[1] - a[1], w[2] - a[2]], f = (v[0] * d[0] + v[1] * d[1] + v[2] * d[2]) / m / m; n = v.map((e, r) => e - d[r] * f); l = Math.hypot(...n); } }
        if (l < 1e-3) { n = [1, 0, 0]; l = 1; } if (b.t.a.length <= 3 && o > 1 && b.t.a[0][0] !== "S") { const e = [x, -y, z], f = (e[0] * d[0] + e[1] * d[1] + e[2] * d[2]) / m / m; n = e.map((v, r) => v - d[r] * f); l = Math.hypot(...n); if (l < 0.2) { n = [d[1], -d[0], 0]; l = Math.hypot(d[1], d[0]) || 1; } }
        const w = (o === 1 ? 3.5 : o === 2 ? 2.35 : 1.95) * kr * k, pa = w * (o === 2 ? 3.1 : 2.9);
        for (let e = 0; e < o && K < 18; e++) { const f = (e - (o - 1) / 2) * pa / l; vP.set([a[0] + n[0] * f, a[1] + n[1] * f, a[2] + n[2] * f, w], K * 4); vQ.set([q[0] + n[0] * f, q[1] + n[1] * f, q[2] + n[2] * f, w], K * 4); K++; } });
      gl.uniform1i(G.u.N, A.length); gl.uniform1i(G.u.K, K); gl.uniform4fv(G.u.A, vA); gl.uniform4fv(G.u.F, vF); if (K) { gl.uniform4fv(G.u.P, vP); gl.uniform4fv(G.u.Q, vQ); }
    }
    const alto = b => (b.k === 1 ? 9 : 3) + b.r * 0.30;                                                           // distanza del centro dal foglio
    function calcola(dens) {
      if (dens !== densita) { densita = dens; inizio = inizio || dens; sup = dens < 1.6 && dens >= inizio * 0.98 ? 2 : 1; rid = 0.34; const R = []; mol.forEach(b => { const h = alto(b); b.T = { w: Math.ceil(b.r * 1.1 * dens * sup / 2) * 4 + 4 * sup }; b.T.h = b.T.w; b.ox = b.r + h * 1.7 + 6; b.O = { w: Math.ceil(b.ox * 2 * dens * rid) + 2 }; b.O.h = b.O.w; R.push(b.T, b.O); }); riponi(g, R); }
      gl.useProgram(G.P); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, G.T); gl.uniform1i(G.u.T, 0); const A = g.cv.height, riq = (r, cx, cy) => { const y = A - r.ty - r.h; gl.viewport(r.tx, y, r.w, r.h); gl.scissor(r.tx, y, r.w, r.h); gl.uniform2f(G.u.C, r.tx + cx, y + r.h - cy); gl.drawArrays(gl.TRIANGLES, 0, 3); };
      mol.forEach(b => { const S = dens * sup, l = b.T.w / sup, X = b.x * dens, Y = b.y * dens; b.ix = Math.round(X - l / 2); b.iy = Math.round(Y - l / 2); prepara(b, S); gl.uniform1f(G.u.S, S); gl.uniform1i(G.u.modo, 0); riq(b.T, (X - b.ix) * sup, (Y - b.iy) * sup);
        const s = dens * rid; prepara(b, s); gl.uniform1f(G.u.S, s); gl.uniform1f(G.u.H, alto(b) * s); gl.uniform1i(G.u.modo, 1); riq(b.O, b.O.w / 2, b.O.w / 2); });
    }
    let prossimo = 0.4, attesa = false, entra = 1;
    return {
      pronto,
      disegna(ctx, t, dt, vero) {
        const muto = fermo && !vero; if (muto && !attesa) { attesa = true; Promise.resolve().then(() => { attesa = false; this.disegna(ctx, t, 0, true); }); }   // «riduci movimento»: i passi preparatori muovono soltanto, le sfere si calcolano una volta alla fine
        if (!riserva && gl.isContextLost()) riserva = scientifico(W, H, Z); if (riserva) return riserva.disegna(ctx, t, dt);
        ctx.drawImage(fondo, 0, 0, W, H); if (SOLO_FONDO) return;
        corpi.forEach(b => { b.x += b.vx * dt; b.y += b.vy * dt; if (b.mol) { b.ang += b.va * dt; const v = Math.hypot(b.vx, b.vy) / b.k; if (v > 42) { b.vx *= 0.97; b.vy *= 0.97; } else if (v < 9) { b.vx += rnd(-20, 20) * dt; b.vy += rnd(-20, 20) * dt; } } });
        urta();
        /* nuove interazioni tra due molecole vicine; fra due ioni vale la forza di Coulomb: cariche opposte si attraggono, uguali si respingono */
        prossimo -= dt;
        if (prossimo <= 0 && etichette.length < Math.max(3, Math.round(n / 4))) {
          prossimo = rnd(0.6, 1.3); let best = null, dmin = 1e9;
          for (let k = 0; k < 16; k++) { const a = scegli(vicine), b = scegli(vicine); if (a === b || legami.some(l => l.a === a || l.b === b || l.a === b || l.b === a)) continue; const d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; if (fissi.some(f => Math.abs(mx - f.x) < f.hw + 20 && Math.abs(my - f.y) < f.hh + 10)) continue; if (d < dmin) { dmin = d; best = [a, b]; } }
          if (best && dmin < 330) {
            const [a, b] = best, ioni = a.t.carica && b.t.carica, usati = etichette.map(e => e.testo), liberi = NEUTRE.filter(f => !usati.includes(f));
            const testo = ioni ? COULOMB : (a.t.carica || b.t.carica) && Math.random() < 0.6 ? scegli(CARICHE) : scegli(liberi), c = cartellino(testo);
            const e = { f: "r", testo, img: c.img, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, vx: rnd(-14, 14), vy: rnd(-14, 14), hw: c.hw, hh: c.hh, m: 3, vita: 0 };
            /* il cartellino nasce solo dove c'è posto, vicino al centro del legame */
            const cx = e.x, cy = e.y; let ok = false; for (let k = 0; k < 24 && !ok; k++) { e.x = Math.max(e.hw, Math.min(W - e.hw, cx + rnd(-4, 4) * k)); e.y = Math.max(60 + e.hh, Math.min(H - e.hh, cy + rnd(-4, 4) * k)); ok = !corpi.some(o => contatto(e, o)) && !fissi.some(o => contatto(e, o)); }
            if (ok) { etichette.push(e); corpi.push(e); legami.push({ a, b, e, vita: 0, verso: ioni && a.t.carica === b.t.carica ? -1 : 1 }); } else prossimo = 0.15;
          }
        }
        const dens = ctx.canvas.width / W; if (!muto) calcola(dens);
        entra = Math.min(1, entra + dt / 0.35); ctx.globalAlpha = entra; if (!muto) mol.forEach(b => ctx.drawImage(g.cv, b.O.tx, b.O.ty, b.O.w, b.O.h, b.x - b.O.w / 2 / dens / rid, b.y - b.O.h / 2 / dens / rid, b.O.w / dens / rid, b.O.h / dens / rid));
        ctx.globalAlpha = 1; for (let i = legami.length - 1; i >= 0; i--) {
          const l = legami[i]; l.vita += dt; if (l.vita > 7) { legami.splice(i, 1); continue; }
          const a = Math.min(1, l.vita) * Math.min(1, (7 - l.vita) / 1.5), dx = l.b.x - l.a.x, dy = l.b.y - l.a.y, d = Math.hypot(dx, dy) || 1, nx = dx / d, ny = dy / d;
          ctx.strokeStyle = `rgba(31,79,163,${0.6 * a})`; ctx.lineCap = "round"; ctx.setLineDash([1, 7]); ctx.lineDashOffset = -t * 14; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.moveTo(l.a.x, l.a.y); ctx.lineTo(l.b.x, l.b.y); ctx.stroke(); ctx.setLineDash([]); ctx.lineCap = "butt";
          const posto = (d - l.a.r - l.b.r) / 2 - 3, lung = Math.min(34, Math.max(14, posto * 0.66), posto), pu = Math.min(1, lung / 15);   // se le molecole sono vicine le frecce si accorciano e non si incrociano
          if (lung > 4)
          [[l.a, 1], [l.b, -1]].forEach(([c, s]) => { const v = s * l.verso, x0 = c.x + nx * v * (c.r + 2), y0 = c.y + ny * v * (c.r + 2), x1 = x0 + nx * v * lung, y1 = y0 + ny * v * lung, px = nx * v, py = ny * v;
            ctx.fillStyle = `rgba(200,40,45,${0.9 * a})`; ctx.beginPath(); ctx.moveTo(x0 - py * 1.3 * pu, y0 + px * 1.3 * pu); ctx.lineTo(x1 - px * 9 * pu - py * 1.3 * pu, y1 - py * 9 * pu + px * 1.3 * pu); ctx.lineTo(x1 - px * 11 * pu - py * 5.2 * pu, y1 - py * 11 * pu + px * 5.2 * pu); ctx.lineTo(x1, y1); ctx.lineTo(x1 - px * 11 * pu + py * 5.2 * pu, y1 - py * 11 * pu - px * 5.2 * pu); ctx.lineTo(x1 - px * 9 * pu + py * 1.3 * pu, y1 - py * 9 * pu - px * 1.3 * pu); ctx.lineTo(x0 + py * 1.3 * pu, y0 - px * 1.3 * pu); ctx.closePath(); ctx.fill(); });
          l.e.alfa = a;
        }
        ctx.globalAlpha = entra; if (!muto) mol.forEach(b => ctx.drawImage(g.cv, b.T.tx, b.T.ty, b.T.w, b.T.h, b.ix / dens, b.iy / dens, b.T.w / sup / dens, b.T.h / sup / dens));
        ctx.globalAlpha = 1; for (let i = etichette.length - 1; i >= 0; i--) { const e = etichette[i]; e.vita += dt; if (e.vita > 7) { etichette.splice(i, 1); corpi.splice(corpi.indexOf(e), 1); continue; } mostraTarghetta(ctx, e, e.alfa === undefined ? 0 : e.alfa); }
      }
    };
  }
  /* fine SCIENTIFICO, GIORNO E NOTTE */

  /* SCIENZE APPLICATE DI NOTTE: pioggia di 0 e 1 verdi su fondo nero (stile Matrix) */
  function matrix(W, H) {
    const passo = W < 600 ? 14 : 17;
    const col = Array.from({ length: Math.ceil(W / passo) }, (_, i) => ({ x: i * passo + passo / 2, y: rnd(-H, H), v: rnd(70, 200), L: Math.floor(rnd(10, 30)), ch: Array.from({ length: 40 }, () => Math.random() < 0.5 ? "0" : "1") }));
    return {
      scura: true,
      disegna(ctx, t, dt) {
        ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
        ctx.font = `bold ${passo}px monospace`; ctx.textAlign = "center";
        col.forEach(c => {
          c.y += c.v * dt; if (c.y - c.L * passo > H) { c.y = rnd(-300, 0); c.v = rnd(70, 200); c.L = Math.floor(rnd(10, 30)); }
          if (Math.random() < dt * 6) c.ch[Math.floor(Math.random() * c.ch.length)] = Math.random() < 0.5 ? "0" : "1";
          for (let k = 0; k < c.L; k++) { const y = c.y - k * passo; if (y < -passo || y > H + passo) continue;
            ctx.fillStyle = k === 0 ? "rgba(210,255,220,.95)" : `rgba(0,${Math.round(255 - k * 4)},70,${0.85 * (1 - k / c.L)})`; ctx.fillText(c.ch[(k + Math.floor(c.y / passo)) % c.ch.length], c.x, y); }
        });
        const v = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.75); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,.55)"); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /* SCIENZE APPLICATE DI GIORNO: scheda madre che riempie lo schermo. Ogni componente compare una sola volta
     (CPU, GPU, RAM, ROM, SSD, I/O, Wi-Fi, NPU) ed è collegato agli altri da bus di piste percorse da impulsi di luce */
  function scienzeApplicate(W, H) {
    const TEAL = "#1f6f8b", g = W < 600 ? 12 : 18;
    const fondo = nuovaTela(); fondo.width = W; fondo.height = H; const f = fondo.getContext("2d");
    f.fillStyle = "#eef6f3"; f.fillRect(0, 0, W, H);
    f.strokeStyle = "rgba(31,111,139,.06)"; f.lineWidth = 1; for (let x = 0; x < W; x += g) { f.beginPath(); f.moveTo(x, 0); f.lineTo(x, H); f.stroke(); } for (let y = 0; y < H; y += g) { f.beginPath(); f.moveTo(0, y); f.lineTo(W, y); f.stroke(); }
    const TIPI = [["CPU", 7, 7], ["GPU", 7, 5], ["RAM", 10, 3], ["ROM", 5, 3], ["SSD", 6, 4], ["I/O", 5, 5], ["Wi-Fi", 4, 4], ["NPU", 5, 5]];
    const chip = [];
    TIPI.forEach(([nome, cw, chh]) => {
      const w = cw * g, h = chh * g;
      for (let k = 0; k < 400; k++) {
        const x = Math.round(rnd(g * 2, W - w - g * 2) / g) * g, y = Math.round(rnd(70, H - h - g * 2) / g) * g, m = g * 4;
        if (chip.some(c => x < c.x + c.w + m && c.x < x + w + m && y < c.y + c.h + m && c.y < y + h + m)) continue;
        chip.push({ nome, x, y, w, h, cx: x + w / 2, cy: y + h / 2 }); break;
      }
    });
    /* bus a 3 piste tra due componenti: esce dal lato verso l'altro, va in orizzontale, poi in verticale (angoli a 45°) */
    const piste = [];
    function bus(a, b) {
      const n = 3, sp = Math.max(5, g * 0.4), dx = b.cx - a.cx, dy = b.cy - a.cy;
      for (let i = 0; i < n; i++) {
        const o = (i - (n - 1) / 2) * sp;
        const x0 = dx > 0 ? a.x + a.w : a.x, y0 = a.cy + o, x1 = b.cx + o, y1 = dy > 0 ? b.y : b.y + b.h;
        const sx = Math.sign(x1 - x0) || 1, sy = Math.sign(y1 - y0) || 1, d = Math.min(Math.abs(x1 - x0), Math.abs(y1 - y0), 18);
        const pts = [[x0, y0], [x1 - sx * d - sx * o * sy * 0, y0], [x1, y0 + sy * d], [x1, y1]];
        let L = 0; for (let k = 1; k < pts.length; k++) L += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); piste.push({ pts, L });
      }
    }
    const cpu = chip.find(c => c.nome === "CPU");
    if (cpu) chip.forEach(c => { if (c !== cpu) bus(cpu, c); });
    const coppie = [["GPU", "RAM"], ["SSD", "ROM"], ["I/O", "Wi-Fi"], ["NPU", "RAM"]];
    coppie.forEach(([p, q]) => { const a = chip.find(c => c.nome === p), b = chip.find(c => c.nome === q); if (a && b) bus(a, b); });
    /* piste sparse ovunque, in modo disordinato: partono dai piedini dei componenti o da punti liberi della scheda,
       girano a 45° o 90° a caso, a volte in gruppi paralleli, e finiscono in un foro passante */
    const dentro = (x, y, m) => chip.some(c => x > c.x - m && x < c.x + c.w + m && y > c.y - m && y < c.y + c.h + m);
    const DIR = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
    const fori = [];
    for (let n = 0; n < W * H / 7000; n++) {
      let x, y, d, da = null;
      if (Math.random() < 0.55 && chip.length) { const c = scegli(chip), lato = Math.floor(rnd(0, 4)); da = c;
        if (lato === 0) { x = c.x + Math.round(rnd(0.1, 0.9) * c.w / (g / 2)) * (g / 2); y = c.y - 6; d = 6; }
        else if (lato === 1) { x = c.x + c.w + 6; y = c.y + Math.round(rnd(0.1, 0.9) * c.h / (g / 2)) * (g / 2); d = 0; }
        else if (lato === 2) { x = c.x + Math.round(rnd(0.1, 0.9) * c.w / (g / 2)) * (g / 2); y = c.y + c.h + 6; d = 2; }
        else { x = c.x - 6; y = c.y + Math.round(rnd(0.1, 0.9) * c.h / (g / 2)) * (g / 2); d = 4; } }
      else { x = Math.round(rnd(0, W) / g) * g; y = Math.round(rnd(70, H) / g) * g; d = Math.floor(rnd(0, 4)) * 2; if (dentro(x, y, 8)) continue; }
      const fasci = Math.random() < 0.3 ? Math.floor(rnd(2, 5)) : 1, sp = Math.max(5, g * 0.4);
      /* percorso guida */
      const guida = [[x, y]]; let ok = true;
      for (let seg = 0, ns = Math.floor(rnd(2, 6)); seg < ns; seg++) {
        if (seg) d = (d + scegli([1, -1, 2, -2, 1, -1]) + 8) % 8;
        const [ux, uy] = DIR[d], l = Math.round(rnd(2, 9)) * g * (ux && uy ? 0.7 : 1);
        let nx = x, ny = y, passo = 0;
        for (; passo < l; passo += 3) { const tx = x + ux * passo, ty = y + uy * passo; if (tx < -20 || tx > W + 20 || ty < 60 || ty > H + 20 || dentro(tx, ty, 8)) break; nx = tx; ny = ty; }
        if (passo < g) { if (seg === 0) ok = false; break; }
        x = nx; y = ny; guida.push([x, y]);
      }
      if (!ok || guida.length < 2) continue;
      for (let fi = 0; fi < fasci; fi++) {
        const o = (fi - (fasci - 1) / 2) * sp;
        const pts = guida.map(([px, py], i) => { const a = guida[Math.max(0, i - 1)], b = guida[Math.min(guida.length - 1, i + 1)], vx = b[0] - a[0], vy = b[1] - a[1], L = Math.hypot(vx, vy) || 1; return [px - vy / L * o, py + vx / L * o]; });
        let L = 0; for (let k = 1; k < pts.length; k++) L += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
        piste.push({ pts, L, sottile: true }); fori.push(pts[pts.length - 1]); if (!da) fori.push(pts[0]);
      }
    }
    f.lineCap = "round"; f.lineJoin = "round";
    piste.forEach(p => { f.strokeStyle = p.sottile ? "rgba(31,111,139,.28)" : "rgba(31,111,139,.42)"; f.lineWidth = p.sottile ? 1.5 : 2; f.beginPath(); f.moveTo(...p.pts[0]); p.pts.slice(1).forEach(q => f.lineTo(...q)); f.stroke(); });
    fori.forEach(([x, y]) => { f.fillStyle = "#c9a74b"; f.beginPath(); f.arc(x, y, 3.6, 0, 7); f.fill(); f.fillStyle = "#eef6f3"; f.beginPath(); f.arc(x, y, 1.5, 0, 7); f.fill(); });
    /* piccoli componenti: resistenze e condensatori */
    for (let k = 0; k < W * H / 30000; k++) { const x = rnd(0, W), y = rnd(70, H); if (chip.some(c => x > c.x - 20 && x < c.x + c.w + 20 && y > c.y - 20 && y < c.y + c.h + 20)) continue;
      if (Math.random() < 0.5) { f.fillStyle = "#d9c9a3"; f.fillRect(x, y, 16, 6); f.fillStyle = "#b5562b"; f.fillRect(x + 4, y, 2, 6); f.fillStyle = "#2a2a2a"; f.fillRect(x + 8, y, 2, 6); f.fillStyle = "#d9a514"; f.fillRect(x + 11, y, 2, 6); }
      else { f.fillStyle = "#2a6db0"; f.beginPath(); f.arc(x, y, 6, 0, 7); f.fill(); f.fillStyle = "#cfd8dc"; f.fillRect(x - 6, y - 1, 3, 2); } }
    chip.forEach(c => {
      f.fillStyle = "#26323d"; f.fillRect(c.x, c.y, c.w, c.h); f.strokeStyle = "#4a6472"; f.lineWidth = 2; f.strokeRect(c.x + 5, c.y + 5, c.w - 10, c.h - 10);
      f.fillStyle = "#c9a74b"; for (let x = c.x + g / 2; x < c.x + c.w - 2; x += g / 2) { f.fillRect(x - 1.5, c.y - 6, 3, 6); f.fillRect(x - 1.5, c.y + c.h, 3, 6); } for (let y = c.y + g / 2; y < c.y + c.h - 2; y += g / 2) { f.fillRect(c.x - 6, y - 1.5, 6, 3); f.fillRect(c.x + c.w, y - 1.5, 6, 3); }
      f.fillStyle = "rgba(220,235,245,.92)"; f.font = `bold ${Math.round(Math.min(c.h * 0.32, g * 1.2))}px ${SERIF}`; f.textAlign = "center"; f.textBaseline = "middle"; f.fillText(c.nome, c.cx, c.cy); f.textBaseline = "alphabetic";
      f.fillStyle = "#3a4a56"; f.beginPath(); f.arc(c.x + 10, c.y + 10, 2.5, 0, 7); f.fill();
    });
    function punto(p, s) { let d = s * p.L; for (let i = 1; i < p.pts.length; i++) { const [x0, y0] = p.pts[i - 1], [x1, y1] = p.pts[i], l = Math.hypot(x1 - x0, y1 - y0); if (d <= l) return [x0 + (x1 - x0) * d / l, y0 + (y1 - y0) * d / l]; d -= l; } return p.pts[p.pts.length - 1]; }
    const impulsi = [];
    return {
      disegna(ctx, t, dt) {
        ctx.drawImage(fondo, 0, 0, W, H);
        while (impulsi.length < Math.max(6, piste.length * 0.6)) impulsi.push({ p: scegli(piste), s: 0, v: rnd(160, 320), inv: Math.random() < 0.5 });
        for (let i = impulsi.length - 1; i >= 0; i--) {
          const q = impulsi[i]; q.s += q.v * dt / Math.max(60, q.p.L); if (q.s >= 1) { impulsi.splice(i, 1); continue; }
          for (let k = 0; k < 7; k++) { const u = Math.max(0, q.s - k * 0.02), [x, y] = punto(q.p, q.inv ? 1 - u : u); ctx.fillStyle = `rgba(34,184,240,${0.75 * (1 - k / 7)})`; ctx.beginPath(); ctx.arc(x, y, 3 - k * 0.3, 0, 7); ctx.fill(); }
          const [x, y] = punto(q.p, q.inv ? 1 - q.s : q.s), gl = ctx.createRadialGradient(x, y, 0, x, y, 16); gl.addColorStop(0, "rgba(34,184,240,.5)"); gl.addColorStop(1, "rgba(34,184,240,0)"); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(x, y, 16, 0, 7); ctx.fill();
        }
        /* il LED di ogni componente lampeggia quando ci arriva un impulso */
        chip.forEach((c, k) => { const on = Math.sin(t * 3 + k * 1.7) > 0.3; ctx.fillStyle = on ? "rgba(60,230,120,.95)" : "rgba(60,230,120,.25)"; ctx.beginPath(); ctx.arc(c.x + c.w - 10, c.y + 10, 3, 0, 7); ctx.fill(); });
        void TEAL;
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /* TRED: mosaico di esagoni nel cielo + paesaggio sostenibile (colline, fiume, alberi, pannelli, pale).
     Di notte: stelle e luna, finestre accese, luci rosse sulle pale, lucciole al posto delle foglie. */
  function tred(W, H, notte) {
    const P = notte ? { cielo: ["#0b1633", "#26406e"], c1: "#2e4a52", c2: "#284a3c", c3: "#1f3d2e", fiume: "#2b4f7a", tronco: "#3a2c20", pino: "#173826", chioma: "#1f4a2c", muro: "#8c8577", tetto: "#5e2c22", finestra: "#ffd76a", porta: "#3a2a1c", pannello: "#1a2b45", pala: "#9aa6b2", ombra: "#6b7682" }
      : { cielo: ["#d9efff", "#f4fbff"], c1: "#b9dcc0", c2: "#8fca8f", c3: "#6db56f", fiume: "#8fd0f0", tronco: "#7a5a3a", pino: "#2f7d4a", chioma: "#3f9a52", muro: "#f3e6d0", tetto: "#c0533d", finestra: "#7fb7e0", porta: "#8a5a3a", pannello: "#2d4f7c", pala: "#ffffff", ombra: "#cfd8dc" };
    const orizz = H * (W < 600 ? 0.62 : 0.55);
    const paes = nuovaTela(); paes.width = W; paes.height = H; const p = paes.getContext("2d");
    const cielo = p.createLinearGradient(0, 0, 0, orizz); cielo.addColorStop(0, P.cielo[0]); cielo.addColorStop(1, P.cielo[1]); p.fillStyle = cielo; p.fillRect(0, 0, W, orizz + 40);
    if (notte) for (let i = 0; i < W * orizz / 1500; i++) { p.fillStyle = `rgba(255,255,240,${rnd(0.3, 0.9)})`; p.beginPath(); p.arc(rnd(0, W), rnd(0, orizz), rnd(0.4, 1.4), 0, 7); p.fill(); }
    function collina(base, amp, col, fase, ond) { p.fillStyle = col; p.beginPath(); p.moveTo(0, H); for (let x = 0; x <= W + 10; x += 10) p.lineTo(x, base + Math.sin(x / ond + fase) * amp + Math.sin(x / (ond * 0.43) + fase * 2) * amp * 0.35); p.lineTo(W, H); p.closePath(); p.fill(); }
    const yC = (base, amp, fase, ond, x) => base + Math.sin(x / ond + fase) * amp + Math.sin(x / (ond * 0.43) + fase * 2) * amp * 0.35;
    const C1 = [orizz, H * 0.05, 1.3, W * 0.18], C2 = [orizz + H * 0.09, H * 0.05, 4.1, W * 0.22], C3 = [orizz + H * 0.2, H * 0.045, 2.2, W * 0.15];
    collina(C1[0], C1[1], P.c1, C1[2], C1[3]);
    collina(C2[0], C2[1], P.c2, C2[2], C2[3]);
    p.fillStyle = P.fiume; p.beginPath(); const fx = W * 0.3;
    for (let y = C2[0]; y <= H; y += 6) { const k = (y - C2[0]) / (H - C2[0]), x = fx + Math.sin(k * 4) * W * 0.06 - k * W * 0.05, w = 6 + k * W * 0.12; y === C2[0] ? p.moveTo(x - w, y) : p.lineTo(x - w, y); }
    for (let y = H; y >= C2[0]; y -= 6) { const k = (y - C2[0]) / (H - C2[0]), x = fx + Math.sin(k * 4) * W * 0.06 - k * W * 0.05, w = 6 + k * W * 0.12; p.lineTo(x + w, y); }
    p.closePath(); p.fill();
    collina(C3[0], C3[1], P.c3, C3[2], C3[3]);
    const px0 = W * 0.55, py0 = yC(...C3, W * 0.6) + 18, pw = Math.min(46, W * 0.05);
    for (let r = 0; r < 3; r++) for (let c = 0; c < Math.max(4, Math.round(W / 140)); c++) {
      const x = px0 + c * (pw + 8) + r * 10, y = py0 + r * (pw * 0.55 + 6);
      p.fillStyle = P.pannello; p.beginPath(); p.moveTo(x, y); p.lineTo(x + pw, y); p.lineTo(x + pw - 8, y + pw * 0.5); p.lineTo(x - 8, y + pw * 0.5); p.closePath(); p.fill();
      p.strokeStyle = notte ? "rgba(140,170,220,.35)" : "rgba(170,210,255,.7)"; p.lineWidth = 0.8; for (let k = 1; k < 4; k++) { p.beginPath(); p.moveTo(x + k * pw / 4, y); p.lineTo(x + k * pw / 4 - 8, y + pw * 0.5); p.stroke(); } p.beginPath(); p.moveTo(x - 4, y + pw * 0.25); p.lineTo(x + pw - 4, y + pw * 0.25); p.stroke();
      p.strokeStyle = "#6b7280"; p.beginPath(); p.moveTo(x + pw / 2 - 4, y + pw * 0.5); p.lineTo(x + pw / 2 - 4, y + pw * 0.7); p.stroke();
    }
    function albero(x, y, s, tipo) {
      p.fillStyle = P.tronco; p.fillRect(x - s * 0.08, y - s * 0.4, s * 0.16, s * 0.4);
      if (tipo) { p.fillStyle = P.pino; for (let k = 0; k < 3; k++) { p.beginPath(); p.moveTo(x, y - s * (1.25 - k * 0.25)); p.lineTo(x + s * (0.32 + k * 0.08), y - s * (0.55 - k * 0.2) - s * 0.25); p.lineTo(x - s * (0.32 + k * 0.08), y - s * (0.55 - k * 0.2) - s * 0.25); p.closePath(); p.fill(); } }
      else { p.fillStyle = P.chioma; [[0, -0.7, 0.38], [-0.22, -0.5, 0.28], [0.22, -0.5, 0.28]].forEach(([dx, dy, r]) => { p.beginPath(); p.arc(x + dx * s, y + dy * s, r * s, 0, 7); p.fill(); }); p.fillStyle = "rgba(255,255,255,.1)"; p.beginPath(); p.arc(x - s * 0.1, y - s * 0.8, s * 0.15, 0, 7); p.fill(); }
    }
    for (let k = 0; k < Math.round(W / 45); k++) { const x = rnd(0, W); if (Math.abs(x - fx) < W * 0.12) continue; albero(x, yC(...C2, x) + rnd(4, 20), rnd(22, 34), Math.random() < 0.5); }
    for (let k = 0; k < Math.round(W / 70); k++) { const x = rnd(0, W * 0.5); if (Math.abs(x - fx + W * 0.04) < W * 0.14) continue; albero(x, yC(...C3, x) + rnd(10, 40), rnd(34, 50), Math.random() < 0.5); }
    const finestre = [];
    for (let k = 0; k < 3; k++) { const x = W * (0.08 + k * 0.07), y = yC(...C3, x) + 30, s = 30;
      p.fillStyle = P.muro; p.fillRect(x - s / 2, y - s * 0.6, s, s * 0.6); p.fillStyle = P.tetto; p.beginPath(); p.moveTo(x - s * 0.6, y - s * 0.6); p.lineTo(x, y - s * 1.05); p.lineTo(x + s * 0.6, y - s * 0.6); p.closePath(); p.fill();
      p.fillStyle = P.pannello; p.beginPath(); p.moveTo(x + 2, y - s * 0.95); p.lineTo(x + s * 0.45, y - s * 0.66); p.lineTo(x + s * 0.3, y - s * 0.66); p.lineTo(x - 2, y - s * 0.86); p.closePath(); p.fill();
      p.fillStyle = P.finestra; p.fillRect(x - s * 0.3, y - s * 0.45, s * 0.2, s * 0.18); finestre.push([x - s * 0.2, y - s * 0.36]); p.fillStyle = P.porta; p.fillRect(x + s * 0.08, y - s * 0.38, s * 0.2, s * 0.38); }
    const pale = [], nP = W < 600 ? 3 : 6;
    for (let k = 0; k < nP; k++) { const lontana = k % 2 === 0, x = W * (0.12 + k * (0.8 / nP)) + rnd(-20, 20), base = lontana ? yC(...C1, x) + 6 : yC(...C2, x) + 8, h = lontana ? H * 0.17 : H * 0.25; if (Math.abs(x - fx) < 40) continue; pale.push({ x, base, h: Math.min(h, lontana ? 150 : 220), a: rnd(0, 6), v: rnd(0.8, 1.4), lontana, f: rnd(0, 6) }); }
    pale.sort((a, b) => a.lontana === b.lontana ? 0 : a.lontana ? -1 : 1);
    function pala(ctx, q, t) {
      const top = q.base - q.h, s = q.h / 200, col = q.lontana && !notte ? "#e6eef2" : P.pala, ombra = P.ombra;
      const g = ctx.createLinearGradient(q.x - 6 * s, 0, q.x + 6 * s, 0); g.addColorStop(0, ombra); g.addColorStop(0.5, col); g.addColorStop(1, ombra);
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(q.x - 7 * s, q.base); ctx.lineTo(q.x - 3 * s, top); ctx.lineTo(q.x + 3 * s, top); ctx.lineTo(q.x + 7 * s, q.base); ctx.closePath(); ctx.fill();
      ctx.fillStyle = ombra; ctx.fillRect(q.x - 5 * s, top - 6 * s, 16 * s, 9 * s);
      ctx.save(); ctx.translate(q.x, top - 2 * s); ctx.rotate(q.a);
      for (let k = 0; k < 3; k++) { ctx.rotate(Math.PI * 2 / 3); ctx.fillStyle = col; ctx.strokeStyle = ombra; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-3 * s, 0); ctx.quadraticCurveTo(-5 * s, -q.h * 0.25, -1.5 * s, -q.h * 0.48); ctx.lineTo(1.5 * s, -q.h * 0.48); ctx.quadraticCurveTo(4 * s, -q.h * 0.2, 3 * s, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      ctx.fillStyle = ombra; ctx.beginPath(); ctx.arc(0, 0, 4.5 * s, 0, 7); ctx.fill(); ctx.restore();
      if (notte && Math.sin(t * 2.5 + q.f) > 0.2) { const lx = q.x + 4 * s, ly = top - 7 * s, gl = ctx.createRadialGradient(lx, ly, 0, lx, ly, 10); gl.addColorStop(0, "rgba(255,60,50,.95)"); gl.addColorStop(1, "rgba(255,60,50,0)"); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(lx, ly, 10, 0, 7); ctx.fill(); }
    }
    const R = W < 600 ? 22 : 30, hexW = Math.sqrt(3) * R, celle = [];
    const ICONE = ["foglia", "goccia", "fulmine", "sole", "riciclo", "bit"];
    for (let row = 0, y = 60; y < orizz + R; row++, y += R * 1.5) for (let x = (row % 2) * hexW / 2; x < W + hexW; x += hexW) celle.push({ x, y, icona: Math.random() < 0.12 ? scegli(ICONE) : null, f: rnd(0, 6) });
    function esagono(ctx, x, y, r) { ctx.beginPath(); for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; k ? ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r) : ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } ctx.closePath(); }
    function icona(ctx, tipo, x, y, s, col) {
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 1.6;
      if (tipo === "foglia") { ctx.beginPath(); ctx.moveTo(x - s, y + s); ctx.quadraticCurveTo(x - s, y - s, x + s, y - s); ctx.quadraticCurveTo(x + s, y + s, x - s, y + s); ctx.fill(); }
      else if (tipo === "goccia") { ctx.beginPath(); ctx.moveTo(x, y - s * 1.1); ctx.quadraticCurveTo(x + s, y + 0.1 * s, x, y + s); ctx.quadraticCurveTo(x - s, y + 0.1 * s, x, y - s * 1.1); ctx.fill(); }
      else if (tipo === "fulmine") { ctx.beginPath(); ctx.moveTo(x + s * 0.3, y - s); ctx.lineTo(x - s * 0.5, y + s * 0.1); ctx.lineTo(x, y + s * 0.1); ctx.lineTo(x - s * 0.3, y + s); ctx.lineTo(x + s * 0.5, y - s * 0.1); ctx.lineTo(x, y - s * 0.1); ctx.closePath(); ctx.fill(); }
      else if (tipo === "sole") { ctx.beginPath(); ctx.arc(x, y, s * 0.45, 0, 7); ctx.fill(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * s * 0.65, y + Math.sin(a) * s * 0.65); ctx.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s); ctx.stroke(); } }
      else if (tipo === "riciclo") { for (let k = 0; k < 3; k++) { const a = k * Math.PI * 2 / 3 - Math.PI / 2; ctx.beginPath(); ctx.arc(x, y, s * 0.75, a + 0.3, a + 1.75); ctx.stroke(); const b = a + 1.75, ex = x + Math.cos(b) * s * 0.75, ey = y + Math.sin(b) * s * 0.75; ctx.beginPath(); ctx.moveTo(ex + Math.cos(b - 1.2) * 5, ey + Math.sin(b - 1.2) * 5); ctx.lineTo(ex + Math.cos(b + 1.57) * 4, ey + Math.sin(b + 1.57) * 4); ctx.lineTo(ex + Math.cos(b - 2.6) * 5, ey + Math.sin(b - 2.6) * 5); ctx.fill(); } }
      else { ctx.font = `bold ${s * 1.3}px ${SERIF}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(Math.round(x + y) % 2 ? "01" : "10", x, y); ctx.textBaseline = "alphabetic"; }
    }
    const nuvole = Array.from({ length: notte ? 3 : 5 }, () => ({ x: rnd(0, W), y: rnd(0.1, 0.4) * orizz, s: rnd(0.7, 1.3), v: rnd(6, 16) }));
    const foglie = [], pixel = [];
    const lucciole = notte ? Array.from({ length: Math.round(W / 40) }, () => ({ x: rnd(0, W), y: rnd(orizz, H), vx: rnd(-15, 15), vy: rnd(-10, 10), f: rnd(0, 6) })) : [];
    return {
      scura: !!notte,
      disegna(ctx, t, dt) {
        ctx.drawImage(paes, 0, 0, W, H);
        const c1x = W * (0.5 + 0.4 * Math.sin(t * 0.21)), c1y = orizz * (0.5 + 0.3 * Math.cos(t * 0.17));
        celle.forEach(c => {
          const fade = Math.max(0, 1 - c.y / orizz) * 0.9 + 0.1, d = Math.hypot(c.x - c1x, c.y - c1y), on = Math.max(0, Math.sin(d / 90 - t * 1.6 + c.f * 0.15)) ** 3;
          esagono(ctx, c.x, c.y, R - 2); ctx.fillStyle = on > 0.05 ? `rgba(${c.x < W / 2 ? "52,170,110" : "40,150,220"},${(notte ? 0.3 : 0.22) * on * fade})` : "rgba(255,255,255,0)"; ctx.fill();
          ctx.strokeStyle = notte ? `rgba(90,200,160,${0.18 * fade})` : `rgba(42,122,82,${0.16 * fade})`; ctx.lineWidth = 1; ctx.stroke();
          if (c.icona && on > 0.25) icona(ctx, c.icona, c.x, c.y, R * 0.38, `rgba(${c.icona === "goccia" || c.icona === "bit" ? "60,160,230" : c.icona === "sole" || c.icona === "fulmine" ? "230,170,30" : "52,160,92"},${0.8 * on * fade})`);
        });
        const sx = W * 0.86, sy = Math.min(140, orizz * 0.3);
        if (notte) { /* falce di luna vera (niente disco scuro sopra) e alone sfumato disegnato sopra */
          falce(ctx, sx, sy, 24, 10, -6, 21, "#fffbe6");
          const gm = ctx.createRadialGradient(sx - 6, sy + 3, 8, sx, sy, 85); gm.addColorStop(0, "rgba(255,250,225,.35)"); gm.addColorStop(0.4, "rgba(255,250,225,.12)"); gm.addColorStop(1, "rgba(255,250,225,0)"); ctx.fillStyle = gm; ctx.beginPath(); ctx.arc(sx, sy, 85, 0, 7); ctx.fill(); }
        else { const gs = ctx.createRadialGradient(sx, sy, 10, sx, sy, 90); gs.addColorStop(0, "rgba(255,214,90,.9)"); gs.addColorStop(0.35, "rgba(255,214,90,.45)"); gs.addColorStop(1, "rgba(255,214,90,0)"); ctx.fillStyle = gs; ctx.beginPath(); ctx.arc(sx, sy, 90, 0, 7); ctx.fill(); }
        ctx.fillStyle = notte ? "rgba(120,140,180,.35)" : "rgba(255,255,255,.92)"; muoviNuvole(nuvole, dt, W, 70, orizz * 0.45, 54, 36); ctx.beginPath(); nuvole.forEach(n => { [[0, 0, 26], [-30, 8, 20], [30, 8, 22], [10, -14, 20], [-14, -8, 17]].forEach(([dx, dy, r], i) => { ctx.moveTo(n.x + dx * n.s + r * n.s, n.y + dy * n.s); ctx.arc(n.x + dx * n.s, n.y + dy * n.s, r * n.s, 0, Math.PI * 2); }); }); ctx.fill();
        pale.forEach(q => { q.a += q.v * dt; pala(ctx, q, t); });
        if (notte) {
          finestre.forEach(([x, y]) => { const g = ctx.createRadialGradient(x, y, 0, x, y, 16); g.addColorStop(0, "rgba(255,215,106,.5)"); g.addColorStop(1, "rgba(255,215,106,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 16, 0, 7); ctx.fill(); });
          lucciole.forEach(l => { l.x += (l.vx + Math.sin(t + l.f) * 10) * dt; l.y += (l.vy + Math.cos(t * 1.3 + l.f) * 8) * dt; if (l.x < 0 || l.x > W) l.vx *= -1; if (l.y < orizz || l.y > H) l.vy *= -1;
            const a = 0.5 + 0.5 * Math.sin(t * 3 + l.f * 2); const g = ctx.createRadialGradient(l.x, l.y, 0, l.x, l.y, 7); g.addColorStop(0, `rgba(230,255,120,${a})`); g.addColorStop(1, "rgba(230,255,120,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(l.x, l.y, 7, 0, 7); ctx.fill(); });
          return;
        }
        if (Math.random() < dt * 2.2 && foglie.length < 26) foglie.push({ x: -20, y: rnd(0.1, 0.8) * orizz, v: rnd(70, 140), f: rnd(0, 6), r: rnd(0, 6), s: rnd(10, 17), lim: rnd(0.4, 0.92) * W, c: scegli(["#3f9a52", "#6aa84f", "#9bbb3a", "#e0a02a", "#d9732a"]) });
        for (let i = foglie.length - 1; i >= 0; i--) {
          const fo = foglie[i]; fo.x += fo.v * dt; fo.y += (Math.sin(t * 2 + fo.f) * 35 + 10) * dt; fo.r += dt * 2;
          if (fo.x > fo.lim) { for (let k = 0; k < 12; k++) pixel.push({ x: fo.x + rnd(-fo.s, fo.s), y: fo.y + rnd(-fo.s, fo.s) / 2, vx: rnd(30, 90), vy: rnd(-30, 30), vita: 0, bit: Math.random() < 0.4 ? (Math.random() < 0.5 ? "0" : "1") : null, c: k % 3 ? fo.c : "#2a86c9", s: rnd(3, 6) }); foglie.splice(i, 1); continue; }
          ctx.save(); ctx.translate(fo.x, fo.y); ctx.rotate(Math.sin(fo.r) * 1.1); ctx.fillStyle = fo.c; ctx.beginPath(); ctx.moveTo(-fo.s, 0); ctx.bezierCurveTo(-fo.s * 0.4, -fo.s * 0.8, fo.s * 0.6, -fo.s * 0.6, fo.s, 0); ctx.bezierCurveTo(fo.s * 0.6, fo.s * 0.6, -fo.s * 0.4, fo.s * 0.8, -fo.s, 0); ctx.fill();
          ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-fo.s * 1.25, 0); ctx.lineTo(fo.s * 0.9, 0); for (let k = -0.5; k <= 0.5; k += 0.33) { ctx.moveTo(fo.s * k, 0); ctx.lineTo(fo.s * (k + 0.25), -fo.s * 0.32); ctx.moveTo(fo.s * k, 0); ctx.lineTo(fo.s * (k + 0.25), fo.s * 0.32); } ctx.stroke(); ctx.restore();
        }
        ctx.font = `bold 13px ${SERIF}`; ctx.textAlign = "center";
        for (let i = pixel.length - 1; i >= 0; i--) { const q = pixel[i]; q.vita += dt; q.x += q.vx * dt; q.y += q.vy * dt; const a = 0.85 * (1 - q.vita / 2.5); if (a <= 0) { pixel.splice(i, 1); continue; } ctx.fillStyle = rgba(q.c, a); if (q.bit) ctx.fillText(q.bit, q.x, q.y); else ctx.fillRect(q.x, q.y, q.s, q.s); }
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /* LINGUISTICO: tre finestre affiancate sulle città delle tre lingue studiate.
     Londra (Big Ben con l'ora reale, Westminster, London Eye che gira, autobus rosso sul ponte),
     Parigi (Tour Eiffel, palazzi haussmanniani, Senna con il bateau-mouche),
     Berlino (Porta di Brandeburgo, Reichstag, torre della TV, autobus giallo).
     Di giorno e di notte; ogni finestra ha le sue nuvole, che non si sovrappongono. */
  function linguistico(W, H, notte) {
    const D = Math.min(2, window.devicePixelRatio || 1);
    const tela = (w, h) => { const c = nuovaTela(); c.width = Math.ceil(w * D); c.height = Math.ceil(h * D); const x = c.getContext("2d"); x.scale(D, D); return [c, x]; };
    const piccolo = W < 600, m = piccolo ? 6 : 14, pw = (W - 2 * m) / 3, u = Math.min(pw / 260, H / 760), yW = H * 0.8;
    const finestre = [];

    /* ---------- elementi comuni ---------- */
    function cielo(p, c0, c1) {
      const g = p.createLinearGradient(0, 0, 0, yW); g.addColorStop(0, c0); g.addColorStop(1, c1); p.fillStyle = g; p.fillRect(0, 0, pw, yW + 2);
      if (notte) for (let i = 0; i < pw * yW / 2500; i++) { p.fillStyle = `rgba(255,255,240,${rnd(0.3, 0.9)})`; p.beginPath(); p.arc(rnd(0, pw), rnd(0, yW * 0.75), rnd(0.4, 1.3), 0, 7); p.fill(); }
    }
    function lontano(p, y, h0, h1, col) {
      for (let x = -5; x < pw + 5;) { const w = rnd(10, 26) * u, h = rnd(h0, h1) * u; p.fillStyle = col; p.fillRect(x, y - h, w + 1, h + 2);
        if (notte) { p.fillStyle = "rgba(255,214,130,.55)"; for (let k = 0; k < h * w / 140; k++) if (Math.random() < 0.4) p.fillRect(x + rnd(2, w - 3), y - rnd(4, h - 2), 1.6 * u, 2 * u); }
        x += w; }
    }
    function finestrelle(p, x0, y0, w, h, passoX, passoY, fw, fh, col) {
      for (let y = y0; y + fh <= y0 + h; y += passoY) for (let x = x0; x + fw <= x0 + w; x += passoX) {
        p.fillStyle = notte ? (Math.random() < 0.45 ? "#ffd27a" : "#1d2338") : col; p.fillRect(x, y, fw, fh); }
    }
    function nuvoleIn(ctx, lista, dt, col, sotto) {
      muoviNuvole(lista, dt, pw, 30 * u, yW * 0.42, 50 * u, 22 * u);
      const sb = [[0, 0, 22], [-26, 6, 16], [26, 6, 18], [8, -12, 17], [-12, -6, 14]];
      ctx.fillStyle = sotto; ctx.beginPath(); lista.forEach(n => sb.forEach(([dx, dy, r]) => { const R = r * n.s * u; ctx.moveTo(n.x + dx * n.s * u + R, n.y + dy * n.s * u); ctx.arc(n.x + dx * n.s * u, n.y + dy * n.s * u, R, 0, 7); })); ctx.fill();
      ctx.fillStyle = col; ctx.beginPath(); lista.forEach(n => sb.forEach(([dx, dy, r]) => { const R = r * n.s * u * 0.86; ctx.moveTo(n.x + dx * n.s * u + R, n.y + (dy - 4) * n.s * u); ctx.arc(n.x + dx * n.s * u, n.y + (dy - 4) * n.s * u, R, 0, 7); })); ctx.fill();
    }
    const creaNuvole = q => Array.from({ length: q }, () => ({ x: rnd(0, pw), y: rnd(40, yW * 0.4), s: rnd(0.7, 1.1), v: rnd(5, 10) }));
    function riflessi(ctx, t, y0, y1, col) { ctx.fillStyle = col; for (let i = 0; i < 26; i++) { const v = ((i * 37) % 100) / 100, x = (i * 71 + t * (6 + v * 8)) % (pw + 40) - 20, y = y0 + 4 + v * (y1 - y0 - 8); if (Math.sin(t * 1.8 + i) > 0.3) ctx.fillRect(x, y, (6 + v * 14) * u, 1.3); } }
    function bandiera(ctx, tipo, x, y, w, h) {
      ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
      if (tipo === "uk") { ctx.fillStyle = "#012169"; ctx.fillRect(x, y, w, h); ctx.lineWidth = h * 0.3; ctx.strokeStyle = "#fff"; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y + h); ctx.moveTo(x + w, y); ctx.lineTo(x, y + h); ctx.stroke();
        ctx.lineWidth = h * 0.1; ctx.strokeStyle = "#C8102E"; ctx.stroke(); ctx.fillStyle = "#fff"; ctx.fillRect(x + w * 0.4, y, w * 0.2, h); ctx.fillRect(x, y + h * 0.33, w, h * 0.34);
        ctx.fillStyle = "#C8102E"; ctx.fillRect(x + w * 0.44, y, w * 0.12, h); ctx.fillRect(x, y + h * 0.4, w, h * 0.2); }
      else if (tipo === "fr") { ["#002654", "#ffffff", "#CE1126"].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(x + i * w / 3, y, w / 3 + 0.5, h); }); }
      else { ["#000000", "#DD0000", "#FFCE00"].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(x, y + i * h / 3, w, h / 3 + 0.5); }); }
      ctx.restore(); ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = 1; ctx.strokeRect(x, y, w, h);
    }
    function targa(ctx, tipo, citta, saluto) {
      const fs = Math.max(11, Math.round(15 * u)), fw = fs * 1.6, fh = fs * 1.05;
      ctx.font = `bold ${fs}px ${SERIF}`; const tw = ctx.measureText(citta).width; ctx.font = `italic ${fs}px ${SERIF}`; const sw = piccolo ? 0 : ctx.measureText(" · " + saluto).width;
      const w = fw + tw + sw + fs * 1.6, h = fs * 2, x = pw / 2 - w / 2, y = H - h - 10 * u;
      ctx.fillStyle = notte ? "rgba(16,20,40,.85)" : "rgba(253,250,242,.92)"; ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill();
      ctx.strokeStyle = notte ? "rgba(255,220,150,.5)" : "rgba(120,100,70,.4)"; ctx.lineWidth = 1; ctx.stroke();
      bandiera(ctx, tipo, x + fs * 0.7, y + (h - fh) / 2, fw, fh);
      ctx.textBaseline = "middle"; ctx.textAlign = "left"; ctx.fillStyle = notte ? "#f6ecd6" : "#2d2a26"; ctx.font = `bold ${fs}px ${SERIF}`; ctx.fillText(citta, x + fs * 0.7 + fw + fs * 0.45, y + h / 2 + 1);
      if (!piccolo) { ctx.font = `italic ${fs}px ${SERIF}`; ctx.fillStyle = notte ? "#d8c9a6" : "#6d5f4b"; ctx.fillText(" · " + saluto, x + fs * 0.7 + fw + fs * 0.45 + tw, y + h / 2 + 1); }
      ctx.textBaseline = "alphabetic";
    }

    /* ================= LONDRA ================= */
    {
      const [dietro, p] = tela(pw, H), [davanti, q] = tela(pw, H);
      cielo(p, notte ? "#0a1330" : "#9fb6c9", notte ? "#2a3560" : "#e4e8ea");
      lontano(p, yW - 4 * u, 25, 70, notte ? "#1b2447" : "#b9c4cc");
      /* cupola di St Paul e lo Shard sullo sfondo */
      const sp = pw * 0.6, sy = yW - 60 * u; p.fillStyle = notte ? "#1f2a50" : "#aab6bf"; p.fillRect(sp - 22 * u, sy, 44 * u, 60 * u); p.beginPath(); p.arc(sp, sy, 18 * u, Math.PI, 0); p.fill(); p.fillRect(sp - 3 * u, sy - 30 * u, 6 * u, 14 * u);
      const sh = pw * 0.93; let g = p.createLinearGradient(sh - 20 * u, 0, sh + 20 * u, 0); g.addColorStop(0, notte ? "#2a3762" : "#c8d6e0"); g.addColorStop(1, notte ? "#18203d" : "#8fa4b3"); p.fillStyle = g;
      p.beginPath(); p.moveTo(sh - 22 * u, yW); p.lineTo(sh - 2 * u, yW - 230 * u); p.lineTo(sh + 3 * u, yW - 215 * u); p.lineTo(sh + 22 * u, yW); p.fill();
      /* Tamigi */
      g = q.createLinearGradient(0, yW, 0, H); g.addColorStop(0, notte ? "#16213d" : "#6b8796"); g.addColorStop(1, notte ? "#0a1022" : "#40596a"); q.fillStyle = g; q.fillRect(0, yW, pw, H - yW);
      if (notte) for (let i = 0; i < 40; i++) { q.fillStyle = "rgba(255,210,120,.35)"; q.fillRect(rnd(0, pw), rnd(yW + 4, yW + 50 * u), rnd(1, 2), rnd(6, 16) * u); }
      /* Palazzo di Westminster */
      const pb = yW - 4 * u, ph = 68 * u, pierra = notte ? "#8a7550" : "#d4bc88", ombra = notte ? "#5e4e34" : "#b29a68";
      q.fillStyle = pierra; q.fillRect(-5, pb - ph, pw * 0.78, ph);
      q.fillStyle = ombra; for (let x = 0; x < pw * 0.78; x += 7 * u) q.fillRect(x, pb - ph + 6 * u, 1.2 * u, ph - 10 * u);
      finestrelle(q, 3 * u, pb - ph + 10 * u, pw * 0.76, ph - 16 * u, 7 * u, 16 * u, 3 * u, 9 * u, notte ? "" : "#8c7a58");
      q.fillStyle = pierra; for (let x = 0; x < pw * 0.78; x += 12 * u) { q.beginPath(); q.moveTo(x - 2 * u, pb - ph); q.lineTo(x, pb - ph - 12 * u); q.lineTo(x + 2 * u, pb - ph); q.fill(); }
      /* torre Victoria e guglia centrale */
      const vx = pw * 0.06, vw = 34 * u, vh = 190 * u; q.fillStyle = pierra; q.fillRect(vx, pb - vh, vw, vh); q.fillStyle = ombra; q.fillRect(vx + vw * 0.65, pb - vh, vw * 0.35, vh);
      finestrelle(q, vx + 6 * u, pb - vh + 14 * u, vw - 10 * u, vh - 30 * u, 8 * u, 20 * u, 3 * u, 12 * u, notte ? "" : "#8c7a58");
      q.fillStyle = pierra; [0, vw - 4 * u].forEach(dx => { q.beginPath(); q.moveTo(vx + dx, pb - vh); q.lineTo(vx + dx + 2 * u, pb - vh - 16 * u); q.lineTo(vx + dx + 4 * u, pb - vh); q.fill(); });
      q.strokeStyle = "#555"; q.lineWidth = 1; q.beginPath(); q.moveTo(vx + vw / 2, pb - vh); q.lineTo(vx + vw / 2, pb - vh - 26 * u); q.stroke(); bandiera(q, "uk", vx + vw / 2, pb - vh - 26 * u, 16 * u, 9 * u);
      const cx = pw * 0.42; q.fillStyle = pierra; q.beginPath(); q.moveTo(cx - 9 * u, pb - ph); q.lineTo(cx - 9 * u, pb - ph - 30 * u); q.lineTo(cx, pb - ph - 80 * u); q.lineTo(cx + 9 * u, pb - ph - 30 * u); q.lineTo(cx + 9 * u, pb - ph); q.fill();
      /* Big Ben (Elizabeth Tower) */
      const bx = Math.min(pw * 0.8, pw - 30 * u), bw = 30 * u, base = pb, alto1 = base - 205 * u, cs = alto1 - 44 * u;
      g = q.createLinearGradient(bx - bw / 2, 0, bx + bw / 2, 0); g.addColorStop(0, notte ? "#a88c58" : "#e2cd9c"); g.addColorStop(0.6, pierra); g.addColorStop(1, ombra); q.fillStyle = g;
      q.fillRect(bx - bw / 2, alto1, bw, base - alto1);
      q.fillStyle = ombra; for (let y = alto1 + 8 * u; y < base - 8 * u; y += 14 * u) { q.fillRect(bx - bw * 0.32, y, bw * 0.14, 9 * u); q.fillRect(bx + bw * 0.18, y, bw * 0.14, 9 * u); }
      q.fillStyle = g; q.fillRect(bx - bw * 0.62, cs, bw * 1.24, alto1 - cs);
      q.fillStyle = notte ? "#6e5a38" : "#a88f5f"; q.fillRect(bx - bw * 0.62, cs, bw * 1.24, 3 * u); q.fillRect(bx - bw * 0.62, alto1 - 3 * u, bw * 1.24, 3 * u);
      const bel = cs - 26 * u; q.fillStyle = g; q.fillRect(bx - bw * 0.5, bel, bw, 26 * u); q.fillStyle = notte ? "#2a2416" : "#5a4a30"; for (let k = 0; k < 3; k++) { const ax = bx - bw * 0.36 + k * bw * 0.28; q.beginPath(); q.arc(ax + 3 * u, bel + 10 * u, 3 * u, Math.PI, 0); q.fillRect(ax, bel + 10 * u, 6 * u, 12 * u); q.fill(); }
      q.fillStyle = notte ? "#2e3640" : "#3c4a55"; q.beginPath(); q.moveTo(bx - bw * 0.56, bel); q.lineTo(bx - bw * 0.1, bel - 62 * u); q.lineTo(bx + bw * 0.1, bel - 62 * u); q.lineTo(bx + bw * 0.56, bel); q.fill();
      q.fillStyle = "#d9b44a"; q.fillRect(bx - 1.2 * u, bel - 82 * u, 2.4 * u, 22 * u); q.beginPath(); q.arc(bx, bel - 82 * u, 2.5 * u, 0, 7); q.fill();
      for (let k = -1; k <= 1; k += 2) { q.beginPath(); q.moveTo(bx + k * bw * 0.56, bel); q.lineTo(bx + k * bw * 0.6, bel - 14 * u); q.lineTo(bx + k * bw * 0.46, bel); q.fill(); }
      const orologio = { x: bx, y: cs + (alto1 - cs) / 2, r: 14 * u };
      /* argine e ponte di Westminster */
      q.fillStyle = notte ? "#4d4a44" : "#9b9384"; q.fillRect(0, yW - 4 * u, pw, 8 * u);
      const yD = yW + (H - yW) * 0.42; q.fillStyle = notte ? "#2a4436" : "#4f7d62"; q.fillRect(0, yD, pw, 7 * u);
      q.fillStyle = notte ? "#3a3a3a" : "#8d8a82"; q.fillRect(0, yD + 7 * u, pw, 4 * u);
      for (let x = -20 * u; x < pw; x += 70 * u) { q.fillStyle = notte ? "#20352a" : "#3f6a52"; q.beginPath(); q.moveTo(x, yD + 11 * u); q.quadraticCurveTo(x + 35 * u, yD + 30 * u, x + 70 * u, yD + 11 * u); q.lineTo(x + 70 * u, yD + 36 * u); q.lineTo(x, yD + 36 * u); q.fill();
        q.fillStyle = notte ? "#4a463e" : "#a39c8c"; q.fillRect(x + 64 * u, yD + 11 * u, 12 * u, 34 * u); }
      q.fillStyle = notte ? "#e8c67a" : "#3f4a46"; for (let x = 10 * u; x < pw; x += 36 * u) { q.fillRect(x, yD - 16 * u, 1.4 * u, 16 * u); q.beginPath(); q.arc(x + 0.7 * u, yD - 17 * u, 2.4 * u, 0, 7); q.fill(); }
      const nuv = creaNuvole(piccolo ? 2 : 3), bus = { x: rnd(0, pw), v: 26 * u };
      finestre.push({ dietro, davanti, disegna(ctx, t, dt) {
        ctx.drawImage(dietro, 0, 0, pw, H);
        nuvoleIn(ctx, nuv, dt, notte ? "#2f3a63" : "#f3f5f6", notte ? "#232c4f" : "#cfd7dd");
        /* London Eye: la ruota gira lentamente */
        const ex = pw * 0.3, rE = Math.min(80 * u, pw * 0.22), ey = yW - 68 * u - rE * 0.8;
        ctx.strokeStyle = notte ? "rgba(120,170,255,.9)" : "#e9eef2"; ctx.lineWidth = 2.2 * u; ctx.beginPath(); ctx.arc(ex, ey, rE, 0, 7); ctx.stroke(); ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(ex, ey, rE * 0.92, 0, 7); ctx.stroke();
        ctx.strokeStyle = notte ? "rgba(120,170,255,.35)" : "rgba(220,228,234,.8)"; ctx.lineWidth = 0.7; ctx.beginPath(); for (let k = 0; k < 32; k++) { const a = k / 32 * 7 + t * 0.03; ctx.moveTo(ex, ey); ctx.lineTo(ex + Math.cos(a) * rE * 0.92, ey + Math.sin(a) * rE * 0.92); } ctx.stroke();
        ctx.fillStyle = notte ? "#bcd6ff" : "#f8fafb"; for (let k = 0; k < 32; k++) { const a = k / 32 * Math.PI * 2 + t * 0.03; ctx.beginPath(); ctx.ellipse(ex + Math.cos(a) * rE * 1.03, ey + Math.sin(a) * rE * 1.03, 2.6 * u, 1.8 * u, 0, 0, 7); ctx.fill(); }
        ctx.strokeStyle = notte ? "#5d6b8f" : "#c7cfd6"; ctx.lineWidth = 2.5 * u; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - rE * 0.3, yW - 4 * u); ctx.moveTo(ex, ey); ctx.lineTo(ex + rE * 0.3, yW - 4 * u); ctx.stroke();
        ctx.drawImage(davanti, 0, 0, pw, H);
        /* quadrante del Big Ben con l'ora reale */
        const o = orologio, d = new Date(), hh = (d.getHours() % 12) + d.getMinutes() / 60, mm = d.getMinutes() + d.getSeconds() / 60;
        ctx.fillStyle = notte ? "#ffe9a8" : "#f4efe0"; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 7); ctx.fill();
        ctx.strokeStyle = "#c9a54a"; ctx.lineWidth = 1.6 * u; ctx.stroke();
        ctx.fillStyle = "#222"; for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; ctx.fillRect(o.x + Math.sin(a) * o.r * 0.8 - 0.6, o.y - Math.cos(a) * o.r * 0.8 - 0.6, 1.2, 1.2); }
        ctx.strokeStyle = "#1a1a1a"; ctx.lineCap = "round"; ctx.lineWidth = 1.8 * u; ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(o.x + Math.sin(hh / 12 * Math.PI * 2) * o.r * 0.5, o.y - Math.cos(hh / 12 * Math.PI * 2) * o.r * 0.5); ctx.stroke();
        ctx.lineWidth = 1.1 * u; ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(o.x + Math.sin(mm / 60 * Math.PI * 2) * o.r * 0.78, o.y - Math.cos(mm / 60 * Math.PI * 2) * o.r * 0.78); ctx.stroke(); ctx.lineCap = "butt";
        if (notte) { const gl = ctx.createRadialGradient(o.x, o.y, o.r, o.x, o.y, o.r * 2.6); gl.addColorStop(0, "rgba(255,220,140,.35)"); gl.addColorStop(1, "rgba(255,220,140,0)"); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(o.x, o.y, o.r * 2.6, 0, 7); ctx.fill(); }
        riflessi(ctx, t, yW + 6 * u, yD - 2, notte ? "rgba(255,210,130,.35)" : "rgba(255,255,255,.35)");
        /* autobus rosso a due piani sul ponte */
        bus.x += bus.v * dt; if (bus.x > pw + 70 * u) bus.x = -70 * u;
        const L = 62 * u, h = 36 * u, x = bus.x, y = yD;
        ctx.fillStyle = "#c8102e"; ctx.beginPath(); ctx.roundRect(x - L, y - h - 4 * u, L, h, 4 * u); ctx.fill();
        ctx.fillStyle = notte ? "#ffe3a0" : "#2b3440"; for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) ctx.fillRect(x - L + 5 * u + k * 11 * u, y - h + r * 16 * u, 8 * u, 8 * u);
        ctx.fillStyle = "#f1e7c8"; ctx.fillRect(x - L, y - h * 0.52 - 4 * u, L, 2 * u);
        ctx.fillStyle = "#1a1a1a"; [x - L + 12 * u, x - 12 * u].forEach(wx => { ctx.beginPath(); ctx.arc(wx, y - 4 * u, 5 * u, 0, 7); ctx.fill(); });
        if (notte) { ctx.fillStyle = "rgba(255,240,180,.9)"; ctx.fillRect(x - 3 * u, y - 12 * u, 3 * u, 3 * u); }
        targa(ctx, "uk", "London", "Hello!");
      } });
    }

    /* ================= PARIGI ================= */
    {
      const [dietro, p] = tela(pw, H), [davanti, q] = tela(pw, H);
      cielo(p, notte ? "#0d1233" : "#7cb4e2", notte ? "#2b2752" : "#f5e4cc");
      lontano(p, yW - 4 * u, 20, 50, notte ? "#1f1e40" : "#c7c3c4");
      /* Tour Eiffel */
      const ex = pw / 2, eb = yW - 6 * u, hT = Math.min(440 * u, yW - 110 * u), half = y => 88 * u * Math.pow(1 - y, 2.3) + 4 * u;
      const col = notte ? "#d99a2b" : "#6f5236", traliccio = notte ? "#ffd987" : "#9a7754";
      p.beginPath(); for (let i = 0; i <= 40; i++) { const f = i / 40 * 0.93; p.lineTo(ex - half(f), eb - f * hT); } for (let i = 40; i >= 0; i--) { const f = i / 40 * 0.93; p.lineTo(ex + half(f), eb - f * hT); } p.closePath();
      p.moveTo(ex - 52 * u, eb); p.quadraticCurveTo(ex - 50 * u, eb - hT * 0.16, ex, eb - hT * 0.17); p.quadraticCurveTo(ex + 50 * u, eb - hT * 0.16, ex + 52 * u, eb); p.closePath();
      if (notte) { const gl = p.createRadialGradient(ex, eb - hT * 0.45, 10, ex, eb - hT * 0.45, hT * 0.7); gl.addColorStop(0, "rgba(255,190,90,.25)"); gl.addColorStop(1, "rgba(255,190,90,0)"); p.save(); p.fillStyle = gl; p.fillRect(0, 0, pw, yW); p.restore(); }
      p.fillStyle = col; p.fill("evenodd");
      p.save(); p.clip("evenodd"); p.strokeStyle = traliccio; p.lineWidth = 0.8; const s = 7 * u; p.beginPath(); for (let k = -H; k < H + pw; k += s) { p.moveTo(k, 0); p.lineTo(k - H, H); p.moveTo(k - H, 0); p.lineTo(k, H); } p.stroke(); p.restore();
      [[0.17, 1.25], [0.47, 1.4]].forEach(([f, ex2]) => { const w = half(f) * ex2; p.fillStyle = col; p.fillRect(ex - w, eb - f * hT - 6 * u, 2 * w, 7 * u); p.fillStyle = traliccio; for (let x = ex - w; x < ex + w; x += 4 * u) p.fillRect(x, eb - f * hT - 5 * u, 2 * u, 2 * u); });
      p.fillStyle = col; p.fillRect(ex - 6 * u, eb - hT * 0.93 - 10 * u, 12 * u, 12 * u); p.fillRect(ex - 1.2 * u, eb - hT - 4 * u, 2.4 * u, hT * 0.07 + 2 * u);
      const cima = { x: ex, y: eb - hT * 0.93 - 6 * u };
      /* Senna e palazzi haussmanniani */
      let g = q.createLinearGradient(0, yW, 0, H); g.addColorStop(0, notte ? "#1a1a3c" : "#5e8fa6"); g.addColorStop(1, notte ? "#0b0b20" : "#3c6a80"); q.fillStyle = g; q.fillRect(0, yW + 10 * u, pw, H);
      q.fillStyle = notte ? "#55503f" : "#cfc2a1"; q.fillRect(0, yW - 2 * u, pw, 13 * u); q.fillStyle = notte ? "#3d3a2e" : "#b2a37f"; q.fillRect(0, yW + 8 * u, pw, 3 * u);
      for (let x = 6 * u; x < pw; x += 24 * u) { q.fillStyle = notte ? "#2e4a28" : "#5f8a4a"; q.beginPath(); q.arc(x, yW - 12 * u, 9 * u, 0, 7); q.fill(); q.fillStyle = "#4a3a2a"; q.fillRect(x - 1, yW - 4 * u, 2, 5 * u); }
      function palazzo(x, w, h) {
        const y = yW - 2 * u - h;
        q.fillStyle = notte ? "#5d5444" : "#efe2c4"; q.fillRect(x, y, w, h);
        q.fillStyle = notte ? "#3f382d" : "#d9c9a5"; q.fillRect(x + w - 3 * u, y, 3 * u, h);
        finestrelle(q, x + 5 * u, y + 10 * u, w - 10 * u, h - 22 * u, 11 * u, 19 * u, 5 * u, 11 * u, "#5a6574");
        q.fillStyle = notte ? "#22201b" : "#3a3630"; [0.32, 0.82].forEach(f => q.fillRect(x + 2 * u, y + h * f, w - 4 * u, 1.6 * u));
        q.fillStyle = notte ? "#3b4450" : "#7e8b9a"; q.beginPath(); q.moveTo(x - 1, y); q.lineTo(x + 6 * u, y - 24 * u); q.lineTo(x + w - 6 * u, y - 24 * u); q.lineTo(x + w + 1, y); q.fill();
        q.fillStyle = notte ? "#ffd27a" : "#e9e3d6"; for (let dx = x + 10 * u; dx < x + w - 12 * u; dx += 16 * u) { q.fillRect(dx, y - 16 * u, 5 * u, 8 * u); }
        q.fillStyle = notte ? "#4a3e36" : "#b26b4f"; q.fillRect(x + w * 0.3, y - 30 * u, 6 * u, 8 * u); q.fillRect(x + w * 0.7, y - 30 * u, 6 * u, 8 * u);
      }
      for (let x = -10 * u; x < pw * 0.3; x += 0) { const w = rnd(44, 62) * u; palazzo(x, w, rnd(120, 150) * u); x += w + 2 * u; }
      for (let x = pw * 0.7; x < pw + 10 * u;) { const w = rnd(44, 62) * u; palazzo(x, w, rnd(120, 150) * u); x += w + 2 * u; }
      /* ponte ad arco sulla Senna */
      const yP = yW + (H - yW) * 0.62; q.fillStyle = notte ? "#4a4638" : "#d6c9a8";
      q.fillRect(0, yP - 8 * u, pw, 8 * u); for (let x = 0; x < pw; x += 80 * u) { q.beginPath(); q.moveTo(x, yP); q.quadraticCurveTo(x + 40 * u, yP - 2 * u, x + 80 * u, yP); q.lineTo(x + 80 * u, yP + 30 * u); q.quadraticCurveTo(x + 40 * u, yP + 2 * u, x, yP + 30 * u); q.fill(); }
      q.fillStyle = notte ? "#2a2720" : "#b3a47f"; q.fillRect(0, yP - 11 * u, pw, 3 * u);
      const nuv = creaNuvole(2), barca = { x: rnd(0, pw), v: 14 * u };
      finestre.push({ dietro, davanti, disegna(ctx, t, dt) {
        ctx.drawImage(dietro, 0, 0, pw, H);
        nuvoleIn(ctx, nuv, dt, notte ? "#38345f" : "#fbf6ee", notte ? "#2a2750" : "#e8dccb");
        if (notte) {
          /* faro che ruota dalla cima e scintillio della torre */
          const a = -Math.PI / 2 + Math.sin(t * 0.5) * 1.1, L = pw * 1.2; ctx.save(); ctx.translate(cima.x, cima.y); ctx.rotate(a);
          const gb = ctx.createLinearGradient(0, 0, L, 0); gb.addColorStop(0, "rgba(255,240,200,.35)"); gb.addColorStop(1, "rgba(255,240,200,0)"); ctx.fillStyle = gb; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(L, -L * 0.05); ctx.lineTo(L, L * 0.05); ctx.fill(); ctx.restore();
          ctx.fillStyle = "#fff"; for (let i = 0; i < 26; i++) { const f = ((i * 53 + Math.floor(t * 6) * 17) % 100) / 100 * 0.9, w = half(f); if ((i + Math.floor(t * 8)) % 3) continue; ctx.beginPath(); ctx.arc(ex + ((i * 29) % 100 / 100 - 0.5) * 2 * w, eb - f * hT, 1.4 * u, 0, 7); ctx.fill(); }
        }
        ctx.drawImage(davanti, 0, 0, pw, H);
        riflessi(ctx, t, yW + 12 * u, yP - 12 * u, notte ? "rgba(255,200,110,.35)" : "rgba(255,255,255,.4)");
        /* bateau-mouche (passa tra la riva e il ponte) */
        barca.x -= barca.v * dt; if (barca.x < -80 * u) barca.x = pw + 80 * u;
        const x = barca.x, y = yW + (yP - 12 * u - yW) * 0.75, L = 74 * u;
        ctx.fillStyle = "#f4f2ec"; ctx.beginPath(); ctx.moveTo(x - 4 * u, y - 6 * u); ctx.lineTo(x + L, y - 6 * u); ctx.lineTo(x + L - 6 * u, y + 3 * u); ctx.lineTo(x + 2 * u, y + 3 * u); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#1f3e6e"; ctx.fillRect(x, y - 3 * u, L - 4 * u, 2 * u);
        ctx.fillStyle = notte ? "rgba(255,225,150,.9)" : "rgba(150,190,215,.85)"; ctx.fillRect(x + 8 * u, y - 15 * u, L - 22 * u, 9 * u); ctx.strokeStyle = "#e8e6df"; ctx.lineWidth = 1; for (let k = x + 8 * u; k < x + L - 14 * u; k += 7 * u) { ctx.beginPath(); ctx.moveTo(k, y - 15 * u); ctx.lineTo(k, y - 6 * u); ctx.stroke(); }
        ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.fillRect(x + L, y + 2 * u, 26 * u, 1.2);
        targa(ctx, "fr", "Paris", "Bonjour !");
      } });
    }

    /* ================= BERLINO ================= */
    {
      const [dietro, p] = tela(pw, H), [davanti, q] = tela(pw, H);
      cielo(p, notte ? "#081228" : "#6aa6d9", notte ? "#232f55" : "#dbe9f2");
      lontano(p, yW - 4 * u, 20, 60, notte ? "#18213d" : "#bccad6");
      /* Fernsehturm, la torre della televisione */
      const tx = Math.min(pw * 0.8, pw - 24 * u), tb = yW, tS = tb - 290 * u, rS = 21 * u;
      let g = p.createLinearGradient(tx - 9 * u, 0, tx + 9 * u, 0); g.addColorStop(0, notte ? "#5a6070" : "#e9ecef"); g.addColorStop(1, notte ? "#2c3140" : "#a9b1b9"); p.fillStyle = g;
      p.beginPath(); p.moveTo(tx - 10 * u, tb); p.lineTo(tx - 5 * u, tS); p.lineTo(tx + 5 * u, tS); p.lineTo(tx + 10 * u, tb); p.fill();
      g = p.createRadialGradient(tx - 7 * u, tS - 7 * u, 2, tx, tS, rS); g.addColorStop(0, notte ? "#7b8296" : "#ffffff"); g.addColorStop(1, notte ? "#2c3346" : "#8d97a3"); p.fillStyle = g; p.beginPath(); p.arc(tx, tS, rS, 0, 7); p.fill();
      p.strokeStyle = notte ? "rgba(255,255,255,.15)" : "rgba(80,90,100,.35)"; p.lineWidth = 0.7; for (let k = -2; k <= 2; k++) { p.beginPath(); p.ellipse(tx, tS, rS * Math.abs(Math.cos(k * 0.6)), rS, 0, 0, 7); p.stroke(); }
      p.fillStyle = notte ? "#ffd27a" : "#3a4652"; p.fillRect(tx - rS * 0.95, tS - 1.5 * u, rS * 1.9, 3 * u);
      p.fillStyle = g; p.fillRect(tx - 3 * u, tS - rS - 12 * u, 6 * u, 12 * u);
      for (let k = 0; k < 6; k++) { p.fillStyle = k % 2 ? "#ffffff" : "#d63b2f"; p.fillRect(tx - 1.6 * u, tS - rS - 12 * u - (k + 1) * 9 * u, 3.2 * u, 9 * u); }
      const antenna = { x: tx, y: tS - rS - 66 * u };
      /* strada e piazza */
      g = q.createLinearGradient(0, yW, 0, H); g.addColorStop(0, notte ? "#2a2c33" : "#b9b6ae"); g.addColorStop(1, notte ? "#16171c" : "#8f8c85"); q.fillStyle = g; q.fillRect(0, yW, pw, H - yW);
      q.strokeStyle = notte ? "rgba(255,255,255,.06)" : "rgba(255,255,255,.25)"; q.lineWidth = 1; for (let y = yW + 6 * u; y < H; y += 9 * u) { q.beginPath(); q.moveTo(0, y); q.lineTo(pw, y); q.stroke(); }
      const yS = yW + (H - yW) * 0.48; q.fillStyle = notte ? "#1f2026" : "#6e6c68"; q.fillRect(0, yS - 16 * u, pw, 26 * u); q.fillStyle = notte ? "#8a8a70" : "#f2f0e8"; for (let x = 0; x < pw; x += 24 * u) q.fillRect(x, yS - 4 * u, 12 * u, 2 * u);
      /* Reichstag con la cupola di vetro */
      const rx = pw * 0.02, rw = 130 * u, rh = 56 * u, ry = yW - rh, pietra = notte ? "#7c705a" : "#d7cdb5", omb = notte ? "#544b3c" : "#b4a88e";
      q.fillStyle = pietra; q.fillRect(rx, ry, rw, rh); [rx - 4 * u, rx + rw - 18 * u].forEach(x => { q.fillRect(x, ry - 14 * u, 22 * u, rh + 14 * u); q.fillStyle = omb; q.fillRect(x + 16 * u, ry - 14 * u, 6 * u, rh + 14 * u); q.fillStyle = pietra; });
      finestrelle(q, rx + 22 * u, ry + 8 * u, rw - 44 * u, rh - 14 * u, 9 * u, 15 * u, 4 * u, 8 * u, "#6b6658");
      const pc = rx + rw / 2; q.fillStyle = pietra; q.fillRect(pc - 26 * u, ry - 6 * u, 52 * u, rh + 6 * u); q.fillStyle = omb; for (let k = 0; k < 6; k++) q.fillRect(pc - 23 * u + k * 9 * u, ry + 6 * u, 4 * u, rh - 6 * u);
      q.fillStyle = pietra; q.beginPath(); q.moveTo(pc - 29 * u, ry - 6 * u); q.lineTo(pc, ry - 22 * u); q.lineTo(pc + 29 * u, ry - 6 * u); q.fill();
      g = q.createLinearGradient(0, ry - 60 * u, 0, ry - 6 * u); g.addColorStop(0, notte ? "rgba(255,220,150,.85)" : "rgba(200,225,240,.9)"); g.addColorStop(1, notte ? "rgba(200,150,80,.6)" : "rgba(140,170,190,.8)"); q.fillStyle = g;
      q.beginPath(); q.ellipse(pc, ry - 6 * u, 24 * u, 34 * u, 0, Math.PI, 0); q.fill(); q.strokeStyle = notte ? "rgba(120,90,40,.6)" : "rgba(70,90,100,.6)"; q.lineWidth = 0.8;
      for (let k = 1; k < 5; k++) { q.beginPath(); q.ellipse(pc, ry - 6 * u, 24 * u * k / 5, 34 * u, 0, Math.PI, 0); q.stroke(); } for (let k = 1; k < 4; k++) { q.beginPath(); q.moveTo(pc - 24 * u * Math.sqrt(1 - (k / 4) ** 2), ry - 6 * u - 34 * u * k / 4); q.lineTo(pc + 24 * u * Math.sqrt(1 - (k / 4) ** 2), ry - 6 * u - 34 * u * k / 4); q.stroke(); }
      /* Porta di Brandeburgo */
      const gw = Math.min(210 * u, pw * 0.72), gx = Math.min(pw - gw * 0.72, Math.max(pw * 0.55, rx + rw + 112 * u)), gb = yW, ch = 92 * u, sand = notte ? "#9a8458" : "#e6d6ad", sabb = notte ? "#6d5c3c" : "#c3ae80";
      q.fillStyle = sabb; q.fillRect(gx - gw * 0.68, gb - 52 * u, gw * 0.16, 52 * u); q.fillRect(gx + gw * 0.52, gb - 52 * u, gw * 0.16, 52 * u);
      q.fillStyle = sand; q.fillRect(gx - gw / 2 - 4 * u, gb - 6 * u, gw + 8 * u, 6 * u);
      q.fillStyle = notte ? "#2a2418" : "#5a4e38"; q.fillRect(gx - gw / 2, gb - 6 * u - ch, gw, ch);
      for (let k = 0; k < 6; k++) { const cx = gx - gw / 2 + gw * 0.04 + k * gw * 0.92 / 5, cw = gw * 0.07;
        g = q.createLinearGradient(cx - cw / 2, 0, cx + cw / 2, 0); g.addColorStop(0, notte ? "#c2a468" : "#f6ead0"); g.addColorStop(0.5, sand); g.addColorStop(1, sabb); q.fillStyle = g;
        q.fillRect(cx - cw / 2, gb - 6 * u - ch, cw, ch); q.strokeStyle = notte ? "rgba(60,45,25,.5)" : "rgba(150,125,85,.5)"; q.lineWidth = 0.7; for (let f = -1; f <= 1; f++) { q.beginPath(); q.moveTo(cx + f * cw * 0.25, gb - 6 * u - ch + 6 * u); q.lineTo(cx + f * cw * 0.25, gb - 6 * u); q.stroke(); }
        q.fillStyle = sand; q.fillRect(cx - cw * 0.7, gb - 6 * u - ch, cw * 1.4, 5 * u); }
      const et = gb - 6 * u - ch; q.fillStyle = sand; q.fillRect(gx - gw / 2 - 6 * u, et - 18 * u, gw + 12 * u, 18 * u); q.fillStyle = sabb; for (let x = gx - gw / 2; x < gx + gw / 2; x += 10 * u) q.fillRect(x, et - 14 * u, 3 * u, 9 * u);
      q.fillStyle = sand; q.fillRect(gx - gw * 0.32, et - 40 * u, gw * 0.64, 22 * u); q.fillStyle = sabb; q.fillRect(gx - gw * 0.26, et - 35 * u, gw * 0.52, 12 * u);
      q.fillStyle = sand; q.fillRect(gx - gw * 0.36, et - 44 * u, gw * 0.72, 5 * u);
      /* quadriga stilizzata in bronzo verde */
      const qx = gx, qy = et - 44 * u, ver = notte ? "#3b6b5c" : "#4f8f78"; q.fillStyle = ver; q.strokeStyle = ver; q.lineWidth = 1.5 * u; q.lineCap = "round";
      for (let k = 0; k < 4; k++) { const hx = qx - 18 * u + k * 9 * u; q.beginPath(); q.ellipse(hx, qy - 9 * u, 4.5 * u, 3 * u, 0, 0, 7); q.fill(); q.beginPath(); q.moveTo(hx - 3 * u, qy - 7 * u); q.lineTo(hx - 3.5 * u, qy); q.moveTo(hx + 3 * u, qy - 7 * u); q.lineTo(hx + 2.5 * u, qy); q.moveTo(hx + 3 * u, qy - 11 * u); q.lineTo(hx + 5 * u, qy - 16 * u); q.stroke(); q.beginPath(); q.ellipse(hx + 5.5 * u, qy - 16.5 * u, 2.2 * u, 1.3 * u, 0.4, 0, 7); q.fill(); }
      q.fillRect(qx + 14 * u, qy - 12 * u, 9 * u, 8 * u); q.fillRect(qx + 17 * u, qy - 24 * u, 3 * u, 12 * u); q.beginPath(); q.arc(qx + 18.5 * u, qy - 26 * u, 2.2 * u, 0, 7); q.fill();
      q.beginPath(); q.moveTo(qx + 21 * u, qy - 18 * u); q.lineTo(qx + 24 * u, qy - 34 * u); q.stroke(); q.beginPath(); q.arc(qx + 24 * u, qy - 36 * u, 2.6 * u, 0, 7); q.lineWidth = 1 * u; q.stroke(); q.lineCap = "butt";
      if (notte) { g = q.createLinearGradient(0, gb, 0, gb - ch - 60 * u); g.addColorStop(0, "rgba(255,200,110,.35)"); g.addColorStop(1, "rgba(255,200,110,0)"); q.fillStyle = g; q.fillRect(gx - gw / 2 - 10 * u, gb - ch - 60 * u, gw + 20 * u, ch + 60 * u); }
      /* tigli di Unter den Linden */
      [pw * 0.98, pw * 1.12].forEach(x => { q.fillStyle = "#4a3a2a"; q.fillRect(x - 1.5 * u, yW - 26 * u, 3 * u, 26 * u); q.fillStyle = notte ? "#22392a" : "#5d8f4e"; q.beginPath(); q.arc(x, yW - 38 * u, 16 * u, 0, 7); q.fill(); q.fillStyle = notte ? "#2b4634" : "#77a862"; q.beginPath(); q.arc(x - 4 * u, yW - 42 * u, 9 * u, 0, 7); q.fill(); });
      const nuv = creaNuvole(piccolo ? 2 : 3), bus = { x: rnd(0, pw), v: 22 * u };
      finestre.push({ dietro, davanti, disegna(ctx, t, dt) {
        ctx.drawImage(dietro, 0, 0, pw, H);
        nuvoleIn(ctx, nuv, dt, notte ? "#2d3960" : "#f6f9fb", notte ? "#212b4e" : "#d3dde6");
        if (notte && Math.sin(t * 3) > 0) { const a = antenna, gl = ctx.createRadialGradient(a.x, a.y, 0, a.x, a.y, 9 * u); gl.addColorStop(0, "rgba(255,60,50,1)"); gl.addColorStop(1, "rgba(255,60,50,0)"); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(a.x, a.y, 9 * u, 0, 7); ctx.fill(); }
        ctx.drawImage(davanti, 0, 0, pw, H);
        /* autobus giallo a due piani (BVG) */
        bus.x -= bus.v * dt; if (bus.x < -70 * u) bus.x = pw + 70 * u;
        const L = 64 * u, h = 36 * u, x = bus.x, y = yS + 8 * u;
        ctx.fillStyle = "#f6c700"; ctx.beginPath(); ctx.roundRect(x, y - h - 4 * u, L, h, 4 * u); ctx.fill();
        ctx.fillStyle = notte ? "#ffe9b0" : "#2b3440"; for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) ctx.fillRect(x + 5 * u + k * 11.5 * u, y - h + r * 16 * u, 8.5 * u, 8 * u);
        ctx.fillStyle = "#1a1a1a"; [x + 12 * u, x + L - 12 * u].forEach(wx => { ctx.beginPath(); ctx.arc(wx, y - 4 * u, 5 * u, 0, 7); ctx.fill(); });
        if (notte) { ctx.fillStyle = "rgba(255,240,180,.9)"; ctx.fillRect(x, y - 12 * u, 3 * u, 3 * u); }
        targa(ctx, "de", "Berlin", "Hallo!");
      } });
    }

    return {
      scura: !!notte,
      disegna(ctx, t, dt) {
        finestre.forEach((f, i) => { const x0 = i * (pw + m); ctx.save(); ctx.translate(x0, 0); ctx.beginPath(); ctx.rect(0, 0, pw, H); ctx.clip(); f.disegna(ctx, t, dt); ctx.restore(); });
        /* montanti delle finestre */
        for (let i = 1; i < 3; i++) { const x = i * (pw + m) - m; const g = ctx.createLinearGradient(x, 0, x + m, 0); g.addColorStop(0, notte ? "#2a2a33" : "#d9d0bf"); g.addColorStop(0.5, notte ? "#4a4855" : "#f8f3e8"); g.addColorStop(1, notte ? "#24242c" : "#cfc5b1"); ctx.fillStyle = g; ctx.fillRect(x, 0, m, H); }
      }
    };
  }

  const COSTELLAZIONI = [
    { gr: "Ὠρίων", la: "Orion", s: [[0.2, 0.05], [0.75, 0.12], [0.38, 0.45], [0.5, 0.48], [0.62, 0.51], [0.25, 0.92], [0.8, 0.88], [0.5, 0.2]], l: [[0, 7], [1, 7], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6]] },
    { gr: "Κασσιόπεια", la: "Cassiopeia", s: [[0, 0.3], [0.25, 0.75], [0.5, 0.45], [0.75, 0.85], [1, 0.35]], l: [[0, 1], [1, 2], [2, 3], [3, 4]] },
    { gr: "Ἄρκτος Μεγάλη", la: "Ursa Maior", s: [[0, 0.2], [0.22, 0.25], [0.4, 0.35], [0.55, 0.5], [0.6, 0.85], [0.95, 0.85], [0.95, 0.5]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]] },
    { gr: "Πήγασος", la: "Pegasus", s: [[0.2, 0.3], [0.65, 0.3], [0.65, 0.75], [0.2, 0.75], [0.95, 0.15], [0, 0.95], [0.9, 0.95]], l: [[0, 1], [1, 2], [2, 3], [3, 0], [1, 4], [3, 5], [2, 6]] },
    { gr: "Κύκνος", la: "Cygnus", s: [[0.5, 0], [0.5, 0.4], [0.5, 1], [0, 0.35], [1, 0.45], [0.2, 0.37], [0.8, 0.43]], l: [[0, 1], [1, 2], [3, 5], [5, 1], [1, 6], [6, 4]] },
    { gr: "Σκορπίος", la: "Scorpius", s: [[0.1, 0], [0.15, 0.2], [0.3, 0.35], [0.4, 0.5], [0.45, 0.7], [0.6, 0.85], [0.8, 0.9], [0.95, 0.75], [0.9, 0.6]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]] },
    { gr: "Λέων", la: "Leo", s: [[0.1, 0.4], [0.2, 0.15], [0.4, 0.05], [0.5, 0.3], [0.4, 0.5], [0.9, 0.55], [0.85, 0.9], [0.45, 0.85]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [4, 7], [7, 6], [6, 5], [5, 3]] },
    { gr: "Λύρα", la: "Lyra", s: [[0.5, 0], [0.35, 0.35], [0.65, 0.35], [0.3, 0.95], [0.7, 0.95]], l: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4]] }
  ];
  /* tempio greco disegnato una volta sola: frontone, cornice con i mutuli, fregio con triglifi e gocce, colonne doriche scanalate, gradini con meandro */
  function tempioGreco(W, H) {
    const piccolo = W < 600, cw = piccolo ? 26 : Math.min(60, W * 0.05), fr = piccolo ? 70 : Math.min(130, H * 0.16), baseT = 54, alto = baseT + fr;
    const L = "#f6eedc", M = "#e9dec5", O = "#c6b58f", B = "#9c8862", SC = "#77664a", archTop = baseT + fr * 0.5, archBot = alto, sb = H - 46, hF = fr * 0.25, yF = archTop + fr * 0.08, yA = yF + hF;
    const canvas = tela(W, H, p => {
      const fascia = (y, h, a, b) => { const g = p.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, a); g.addColorStop(1, b); p.fillStyle = g; p.fillRect(0, y, W, h); };
      const ombraSotto = (x, y, w, h, a) => { const g = p.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, `rgba(70,50,25,${a})`); g.addColorStop(1, "rgba(70,50,25,0)"); p.fillStyle = g; p.fillRect(x, y, w, h); };
      /* frontone: cornice inclinata in luce, timpano incassato in ombra */
      const tri = (m, y0, y1) => { p.beginPath(); p.moveTo(W * m, y1); p.lineTo(W / 2, y0); p.lineTo(W * (1 - m), y1); p.closePath(); };
      let g = p.createLinearGradient(0, baseT, 0, archTop); g.addColorStop(0, L); g.addColorStop(1, M); p.fillStyle = g; tri(0, baseT + 2, archTop); p.fill(); p.strokeStyle = B; p.lineWidth = 1; p.stroke();
      p.strokeStyle = O; p.lineWidth = Math.max(1, fr * 0.018); tri(0.045, baseT + fr * 0.07, archTop - 2); p.stroke();
      g = p.createLinearGradient(0, baseT + fr * 0.1, 0, archTop); g.addColorStop(0, "#a8946c"); g.addColorStop(0.4, "#cdbd98"); g.addColorStop(1, "#dccfae"); p.fillStyle = g; tri(0.085, baseT + fr * 0.125, archTop - fr * 0.03); p.fill();
      /* corona d'alloro al centro del timpano */
      const cx = W / 2, cy = archTop - fr * 0.155, rc = fr * 0.095; for (let s = -1; s <= 1; s += 2) for (let k = 0; k < 9; k++) { const a = Math.PI / 2 + s * (0.25 + k * 0.3), x = cx + Math.cos(a) * rc, y = cy + Math.sin(a) * rc; for (let d = -1; d <= 1; d += 2) { p.save(); p.translate(x, y); p.rotate(a + s * (Math.PI / 2 + d * 0.55)); p.fillStyle = d > 0 ? "#f3ead4" : "#8f7b54"; p.beginPath(); p.ellipse(rc * 0.2, 0, rc * 0.25, rc * 0.085, 0, 0, 7); p.fill(); p.restore(); } }
      /* cornice orizzontale, fregio, architrave */
      fascia(archTop, fr * 0.08, L, M); p.fillStyle = B; p.fillRect(0, archTop + fr * 0.08 - 1, W, 1); fascia(yF, hF, "#d9ccab", "#e6dabf");
      const passo = (piccolo ? 46 : 78), n = Math.ceil(W / 2 / passo), tw = passo * 0.42;
      for (let k = -n; k <= n; k++) { const x = W / 2 + k * passo - tw / 2; p.fillStyle = "rgba(90,70,40,.25)"; p.fillRect(x + tw, yF, 3, hF); g = p.createLinearGradient(0, yF, 0, yA); g.addColorStop(0, M); g.addColorStop(1, L); p.fillStyle = g; p.fillRect(x, yF, tw, hF);
        for (let s = 0; s < 3; s++) { const sx = x + tw * (0.08 + s * 0.335); p.fillStyle = B; p.fillRect(sx + tw * 0.17, yF + hF * 0.14, tw * 0.07, hF * 0.86); p.fillStyle = "#fffaf0"; p.fillRect(sx, yF + hF * 0.14, tw * 0.05, hF * 0.86); }
        p.fillStyle = M; p.fillRect(x - 1, yF, tw + 2, hF * 0.13); for (let s = 0; s < 6; s++) { p.fillStyle = B; p.fillRect(x + tw * (0.04 + s * 0.17), yA + fr * 0.045, tw * 0.09, fr * 0.022); } }
      ombraSotto(0, yF, W, hF * 0.55, 0.4);
      fascia(yA, archBot - yA, L, M); p.fillStyle = L; p.fillRect(0, yA, W, fr * 0.035); p.fillStyle = B; p.fillRect(0, yA + fr * 0.035, W, 1);
      for (let k = -n; k <= n; k++) for (let s = 0; s < 6; s++) { p.fillStyle = "#a8956c"; p.fillRect(W / 2 + k * passo - tw / 2 + tw * (0.04 + s * 0.17), yA + fr * 0.037, tw * 0.09, fr * 0.025); }
      p.fillStyle = O; p.fillRect(0, archBot - 1.5, W, 1.5);
      /* colonna dorica: abaco, echino, collarino, fusto rastremato con le scanalature in prospettiva, più scure verso il bordo in ombra */
      function colonna(x) {
        const top = archBot, w = cw, yB = top + w * 0.2, yE = yB + w * 0.28, yN = yE + w * 0.1;
        g = p.createLinearGradient(x - w * 0.78, 0, x + w * 0.78, 0); g.addColorStop(0, M); g.addColorStop(0.3, L); g.addColorStop(1, O); p.fillStyle = g; p.fillRect(x - w * 0.78, top, w * 1.56, w * 0.2); p.fillStyle = B; p.fillRect(x - w * 0.78, yB - 1, w * 1.56, 1);
        g = p.createLinearGradient(x - w * 0.72, 0, x + w * 0.72, 0); g.addColorStop(0, O); g.addColorStop(0.3, L); g.addColorStop(0.65, M); g.addColorStop(1, B); p.fillStyle = g;
        p.beginPath(); p.moveTo(x - w * 0.72, yB); p.quadraticCurveTo(x - w * 0.7, yE - w * 0.04, x - w * 0.5, yE); p.lineTo(x + w * 0.5, yE); p.quadraticCurveTo(x + w * 0.7, yE - w * 0.04, x + w * 0.72, yB); p.closePath(); p.fill(); ombraSotto(x - w * 0.66, yB, w * 1.32, w * 0.16, 0.35);
        const N = 10, lato = (y, f) => { const k = (y - yE) / (sb - yE); return x + f * w * (0.5 + 0.1 * k + 0.012 * Math.sin(Math.PI * k)); };
        const luce = s => { const v = Math.max(0, Math.cos(Math.asin(s) + 0.55)); return v; }, mescola = (a, b, k) => `rgb(${[1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) + (parseInt(b.slice(i, i + 2), 16) - parseInt(a.slice(i, i + 2), 16)) * k)).join(",")})`;
        for (let i = 0; i < N; i++) { const a = -Math.PI / 2 + i * Math.PI / N, b = a + Math.PI / N, s0 = Math.sin(a), s1 = Math.sin(b), v = luce((s0 + s1) / 2); g = p.createLinearGradient(x + s0 * w * 0.56, 0, x + s1 * w * 0.56, 0); const c = mescola(SC, "#fbf4e4", 0.18 + 0.8 * v), c2 = mescola(SC, "#fbf4e4", 0.05 + 0.66 * v); g.addColorStop(0, c2); g.addColorStop(0.6, c); g.addColorStop(0.93, c); g.addColorStop(1, mescola(SC, "#fffaf0", 0.35 + 0.65 * v)); p.fillStyle = g;
          p.beginPath(); for (let k = 0; k <= 8; k++) p.lineTo(lato(yE + (sb - yE) * k / 8, s0), yE + (sb - yE) * k / 8); for (let k = 8; k >= 0; k--) p.lineTo(lato(yE + (sb - yE) * k / 8, s1) + 0.4, yE + (sb - yE) * k / 8); p.closePath(); p.fill(); }
        [yE + 2, yE + 5, yN].forEach(y => { p.strokeStyle = "rgba(95,78,48,.7)"; p.lineWidth = 1; p.beginPath(); p.moveTo(lato(y, -1), y); p.lineTo(lato(y, 1), y); p.stroke(); });
        for (let k = 1; k < 5; k++) { const y = yE + (sb - yE) * (k / 5 + 0.02 * Math.sin(k * 7 + x)); p.strokeStyle = "rgba(95,78,48,.28)"; p.beginPath(); p.moveTo(lato(y, -1), y); p.lineTo(lato(y, 1), y); p.stroke(); }      // giunti fra i rocchi
        ombraSotto(x - w * 0.5, yE, w, w * 0.5, 0.3);
      }
      colonna(cw * 1.1); colonna(W - cw * 1.1); if (W > 1100) { colonna(cw * 3); colonna(W - cw * 3); }
      /* gradini: pedata chiara, alzata con ombra; sul secondo il meandro */
      [[0, 16], [16, 15], [31, 15]].forEach(([dy, h]) => { fascia(sb + dy, h, M, O); p.fillStyle = "#fbf5e6"; p.fillRect(0, sb + dy, W, 2.5); p.fillStyle = "rgba(95,78,48,.55)"; p.fillRect(0, sb + dy + h - 1, W, 1); });
      const u = 2.6, per = u * 5; p.lineWidth = 1.3; [[0.8, "#fbf5e6"], [0, SC]].forEach(([d, c]) => { p.strokeStyle = c; for (let x = 2; x < W; x += per) { const y = sb + 20 + d, X = x + d; p.beginPath(); p.moveTo(X, y + u * 3); p.lineTo(X, y); p.lineTo(X + u * 4, y); p.lineTo(X + u * 4, y + u * 2.1); p.lineTo(X + u * 2, y + u * 2.1); p.lineTo(X + u * 2, y + u * 1.1); p.stroke(); p.beginPath(); p.moveTo(X, y + u * 3); p.lineTo(X + per, y + u * 3); p.stroke(); } });
      /* grana del marmo */
      for (let i = 0; i < W * 1.6; i++) { const y = Math.random() < 0.6 ? rnd(baseT, archBot) : rnd(sb, H); p.fillStyle = Math.random() < 0.5 ? "rgba(90,70,40,.07)" : "rgba(255,255,255,.12)"; p.fillRect(rnd(0, W), y, rnd(1, 7), 1); }
      /* tolgo ciò che esce sopra il frontone */
      p.globalCompositeOperation = "destination-out"; p.fillStyle = "#000"; p.beginPath(); p.moveTo(0, 0); p.lineTo(W, 0); p.lineTo(W, archTop); p.lineTo(W / 2, baseT + 2); p.lineTo(0, archTop); p.closePath(); p.fill();
    });
    const marg = piccolo ? cw * 2 : cw * (W > 1100 ? 4 : 2.2);
    return { canvas, alto, zona: { x0: marg, x1: W - marg, y0: alto + 20, y1: H - 70 }, piccolo, sb, cw };
  }

  /* CLASSICO DI GIORNO: tra le colonne del tempio un paesaggio dell'Egeo.
     A sinistra un promontorio con un tempio dorico e i cipressi; a destra un'isola con un villaggio cicladico
     (case bianche, chiesa con cupola blu, mulino a vento che gira); il mare con barche e riflessi;
     in primo piano ulivi secolari, fiori, un sentiero e una meridiana di marmo che segna l'ORA REALE
     (anche il sole è nella posizione dell'ora reale). */
  /* DI NOTTE (01/01/2027) è lo stesso paesaggio al chiaro di luna: la Luna ha la FASE REALE del giorno, le case hanno le finestre accese,
     due bracieri illuminano le colonne e nel cielo si disegnano le costellazioni del mito (nomi in greco e latino), lontano da titoli e riquadri (V.fissi) */
  function classico(W, H, V, notte) {
    const T = tempioGreco(W, H), { zona, alto, piccolo } = T;
    const D = DENS, luci = [];
    const tela = (w, h) => { const c = nuovaTela(); c.width = Math.ceil(w * D); c.height = Math.ceil(h * D); const x = c.getContext("2d"); x.scale(D, D); return [c, x]; };
    let seme = 12345; const sr = (a = 0, b = 1) => { seme = (seme * 16807) % 2147483647; return a + (b - a) * (seme / 2147483647); };
    const Z = zona.x1 - zona.x0, X = u => zona.x0 + Z * u, base = H - 46, R0 = base - alto, R = notte ? R0 * (piccolo ? 0.66 : 0.6) : R0;   // di notte l'orizzonte è più basso: più cielo per le costellazioni
    const k = (piccolo ? 0.6 : Math.max(0.8, Math.min(1.25, Z / 820))) * (notte ? 0.88 : 1);
    const orizz = alto + R0 * (notte ? 0.72 : piccolo ? 0.5 : 0.47);
    const ora = () => { const d = new Date(); return Math.max(6.2, Math.min(17.8, d.getHours() + d.getMinutes() / 60)); };
    const curva = pts => x => { if (x <= pts[0][0]) return pts[0][1]; for (let i = 0; i < pts.length - 1; i++) { const [a, ya] = pts[i], [b, yb] = pts[i + 1]; if (x <= b) { const u = (x - a) / (b - a), s = (1 - Math.cos(Math.PI * u)) / 2; return ya + (yb - ya) * s; } } return pts[pts.length - 1][1]; };
    const ruvido = (x, a) => (Math.sin(x * 0.071) * 1.6 + Math.sin(x * 0.23 + 1) * 0.9 + Math.sin(x * 0.53 + 2) * 0.4) * a;
    /* linea della riva in primo piano */
    const yG = x => base - R * (piccolo ? 0.13 : 0.16) + Math.sin(x / 95) * R * 0.014 + Math.sin(x / 37) * R * 0.005;
    const S = base - R * 0.16 - orizz;                                 /* altezza del mare visibile */
    const yH = orizz + S * 0.2, yV = orizz + S * 0.1;                  /* linee d'acqua del promontorio e dell'isola */

    /* ---------- CIELO ---------- */
    const [cielo, pc] = tela(W, H);
    const gc = pc.createLinearGradient(0, alto, 0, orizz); gc.addColorStop(0, "#3d93da"); gc.addColorStop(0.55, "#86c2ec"); gc.addColorStop(0.9, "#d8ecf4"); gc.addColorStop(1, "#f3ecdc");
    pc.fillStyle = gc; pc.fillRect(0, 0, W, orizz + 2);
    if (!notte) { const a = 200, b = 90, v = nuovaTela(); v.width = a; v.height = b; const q = v.getContext("2d"), im = q.createImageData(a, b), o = rnd(0, 60); for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) { const n = nuvolaR(i * 0.018 + j * 0.012 + o, j * 0.11 - i * 0.02, 2, 5), m = nuvolaR(i * 0.02, j * 0.03 + o, 7, 2), p = (j * a + i) * 4; im.data[p] = im.data[p + 1] = im.data[p + 2] = 255; im.data[p + 3] = Math.max(0, n * 0.62 + m * 0.5 - 0.6) * 480 * (1 - j / b * 0.5); } q.putImageData(im, 0, 0); pc.imageSmoothingQuality = "high"; pc.drawImage(v, 0, alto - 30, W, orizz - alto); }

    /* ---------- TERRA E MARE ---------- */
    const [terra, p] = tela(W, H);
    /* mare */
    const gm = p.createLinearGradient(0, orizz, 0, base); gm.addColorStop(0, "#5f95c4"); gm.addColorStop(0.04, "#2d6eac"); gm.addColorStop(0.45, "#1d64a8"); gm.addColorStop(0.8, "#1f88b9"); gm.addColorStop(1, "#38b5c2");
    p.fillStyle = gm; p.fillRect(0, orizz, W, base - orizz);
    for (let i = 0; i < 520; i++) { const u = Math.pow(sr(), 1.5), y = orizz + 3 + u * (S + R * 0.05), l = (3 + u * 34) * k, x = sr(-20, W);
      p.strokeStyle = sr() < 0.5 ? `rgba(255,255,255,${0.05 + u * 0.08})` : `rgba(8,40,90,${0.08 + u * 0.1})`; p.lineWidth = 0.6 + u * 1.2;
      p.beginPath(); p.moveTo(x, y); p.quadraticCurveTo(x + l / 2, y - 1 - u * 2, x + l, y); p.stroke(); }
    /* superficie della roccia: chiaro e scuro dal rumore, a strati orizzontali; si usa dentro un ritaglio */
    function roccioso(x0, y0, w, h, forza) { const a = Math.max(20, Math.round(w / 2.2)), b = Math.max(20, Math.round(h / 2.2)), v = nuovaTela(); v.width = a; v.height = b; const q = v.getContext("2d"), im = q.createImageData(a, b), H_ = new Float32Array(a * b); for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) H_[j * a + i] = nuvolaR(i * 0.05, j * 0.05, 3, 4) * 0.65 + nuvolaR(i * 0.035, j * 0.19 + Math.sin(i * 0.03), 9, 4) * 0.6;
      for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) { const l = (H_[j * a + i] - H_[Math.max(0, j - 1) * a + Math.max(0, i - 1)]) * 5.5 + (H_[j * a + i] - 0.62) * 0.7, p = (j * a + i) * 4, c = l > 0 ? [255, 240, 208] : [62, 44, 34]; im.data[p] = c[0]; im.data[p + 1] = c[1]; im.data[p + 2] = c[2]; im.data[p + 3] = Math.min(1, Math.abs(l)) * 255 * forza; } q.putImageData(im, 0, 0); p.imageSmoothingQuality = "high"; p.drawImage(v, x0, y0, w, h); }
    /* cespuglio della macchia: massa scura, luce in alto a sinistra, ombra a terra */
    function cespuglio(x, y, l) { const c = [["#4d5c34", "#7f8f52"], ["#57663a", "#919b5e"], ["#435430", "#6f8149"]][Math.floor(sr(0, 3))]; p.fillStyle = "rgba(50,38,24,.28)"; p.beginPath(); p.ellipse(x + l * 0.25, y + l * 0.1, l * 1.05, l * 0.3, 0, 0, 7); p.fill(); for (let i = 0; i < 4; i++) { p.fillStyle = c[0]; p.beginPath(); p.arc(x + sr(-0.6, 0.6) * l, y - sr(0.1, 0.5) * l, l * sr(0.35, 0.5), 0, 7); p.fill(); } for (let i = 0; i < 5; i++) { p.fillStyle = c[1]; p.beginPath(); p.arc(x + sr(-0.75, 0.3) * l, y - sr(0.35, 0.8) * l, l * sr(0.13, 0.24), 0, 7); p.fill(); } }
    /* isole lontane nella foschia */
    function lontana(x0, w, h, col, f) { p.fillStyle = col; p.beginPath(); p.moveTo(x0, orizz + 1); for (let i = 0; i <= 60; i++) { const u = i / 60, x = x0 + u * w; p.lineTo(x, orizz - Math.pow(Math.sin(Math.PI * u), 0.7) * h - ruvido(x * f, 0.25 * k) * Math.sin(Math.PI * u)); } p.lineTo(x0 + w, orizz + 1); p.closePath(); p.fill(); }
    lontana(X(0.28), Z * 0.3, R * 0.05, "#a9bdd2", 1.3);
    lontana(X(0.4), Z * 0.2, R * 0.075, "#9cb2cb", 1.7);
    lontana(X(0.5), Z * 0.14, R * 0.035, "#b7c8da", 2.1);

    /* promontorio a sinistra con il tempio */
    const piano = yH - R * 0.27;
    const promo = curva([[-30, yH - R * 0.2], [X(-0.02), yH - R * 0.23], [X(0.04), piano], [X(0.3), piano], [X(0.36), yH - R * 0.14], [X(0.42), yH - R * 0.05], [X(0.48), yH + 1]]);
    const yP = x => promo(x) + (x > X(0.03) && x < X(0.31) ? 0 : ruvido(x, k));
    p.beginPath(); p.moveTo(-30, yH + 2); for (let x = -30; x <= X(0.48); x += 3) p.lineTo(x, yP(x)); p.lineTo(X(0.48), yH + 2); p.closePath();
    let g = p.createLinearGradient(0, piano, 0, yH); g.addColorStop(0, "#d9c398"); g.addColorStop(0.5, "#c4a97b"); g.addColorStop(1, "#9c8260"); p.fillStyle = g; p.fill();
    p.save(); p.clip();
    /* parete della scogliera in ombra con le stratificazioni */
    p.fillStyle = "rgba(90,70,50,.35)"; p.beginPath(); p.moveTo(X(0.3), piano); for (let x = X(0.3); x <= X(0.49); x += 3) p.lineTo(x, yP(x)); p.lineTo(X(0.49), yH + 2); p.lineTo(X(0.25), yH + 2); p.closePath(); p.fill();
    roccioso(-30, piano - 6, X(0.49) + 30, yH - piano + 8, 0.55);
    for (let i = 0; i < 46; i++) { const x = sr(-30, X(0.41)), u = Math.pow(sr(), 1.6); cespuglio(x, yP(x) + 3 + u * (yH - yP(x)) * 0.6, sr(2.6, 5) * k * (0.8 + u * 0.5)); }
    p.restore();
    p.fillStyle = "rgba(10,40,80,.25)"; p.fillRect(-30, yH, X(0.475) + 30, 2.5 * k);
    /* cipressi */
    function cipresso(x, y, h) { const w = h * 0.16; g = p.createLinearGradient(x - w, 0, x + w, 0); g.addColorStop(0, "#3d5a33"); g.addColorStop(1, "#1f3420"); p.fillStyle = g;
      p.beginPath(); p.moveTo(x, y - h); p.bezierCurveTo(x + w * 0.9, y - h * 0.7, x + w * 1.1, y - h * 0.25, x + w * 0.5, y); p.lineTo(x - w * 0.5, y); p.bezierCurveTo(x - w * 1.1, y - h * 0.25, x - w * 0.9, y - h * 0.7, x, y - h); p.fill();
      p.strokeStyle = "rgba(120,150,90,.35)"; p.lineWidth = 1; for (let i = 0; i < 10; i++) { const yy = y - h * (0.1 + i * 0.08); p.beginPath(); p.moveTo(x - w * 0.5, yy); p.quadraticCurveTo(x - w * 0.2, yy - 3, x, yy - 1); p.stroke(); } }
    /* tempio dorico sul pianoro: poggia su un basamento che arriva fino al terreno */
    const tw = Z * (piccolo ? 0.18 : 0.15) * (notte ? 0.8 : 1), tx = X(0.17);
    let tb = Infinity, tg = -Infinity; for (let x = tx - tw * 0.6; x <= tx + tw * 0.6; x++) { tb = Math.min(tb, yP(x)); tg = Math.max(tg, yP(x)); }
    cipresso(X(0.055), yP(X(0.055)) + 2, tw * 0.62); cipresso(X(0.03), yP(X(0.03)) + 2, tw * 0.48);
    function tempietto(cx, by, w) {
      const L = "#f5eedd", O = "#cdbe9c", sc = w * 0.03;
      p.fillStyle = "#b39f78"; p.fillRect(cx - w * 0.58, by, w * 1.16, tg - by + 3);
      for (let s = 0; s < 3; s++) { const ww = w * (1.12 - s * 0.05), y = by - (s + 1) * sc; p.fillStyle = O; p.fillRect(cx - ww / 2, y, ww, sc); p.fillStyle = L; p.fillRect(cx - ww / 2, y, ww, sc * 0.4); }
      const cb = by - 3 * sc, ch = w * 0.42, n = 6, cwid = w * 0.075, top = cb - ch;
      p.fillStyle = "#a7967a"; p.fillRect(cx - w * 0.47, top, w * 0.94, ch);             /* cella in ombra */
      p.fillStyle = "#8c7c62"; p.fillRect(cx - w * 0.47, top, w * 0.94, ch * 0.12);
      for (let i = 0; i < n; i++) { const x = cx - w * 0.47 + cwid / 2 + i * (w * 0.94 - cwid) / (n - 1);
        g = p.createLinearGradient(x - cwid / 2, 0, x + cwid / 2, 0); g.addColorStop(0, "#fffaf0"); g.addColorStop(0.45, L); g.addColorStop(1, O); p.fillStyle = g;
        p.beginPath(); p.moveTo(x - cwid * 0.5, cb); p.lineTo(x - cwid * 0.4, top + sc * 1.6); p.lineTo(x + cwid * 0.4, top + sc * 1.6); p.lineTo(x + cwid * 0.5, cb); p.closePath(); p.fill();
        p.strokeStyle = "rgba(150,130,100,.45)"; p.lineWidth = 0.6; for (let f = -1; f <= 1; f++) { p.beginPath(); p.moveTo(x + f * cwid * 0.22, cb); p.lineTo(x + f * cwid * 0.18, top + sc * 1.6); p.stroke(); }
        p.fillStyle = O; p.beginPath(); p.ellipse(x, top + sc * 1.4, cwid * 0.62, sc * 0.55, 0, 0, 7); p.fill(); p.fillStyle = L; p.fillRect(x - cwid * 0.68, top + sc * 0.4, cwid * 1.36, sc * 0.7); }
      const ar = top - w * 0.055; p.fillStyle = L; p.fillRect(cx - w * 0.52, ar, w * 1.04, w * 0.055); p.fillStyle = O; p.fillRect(cx - w * 0.52, ar + w * 0.04, w * 1.04, w * 0.015);
      const fr = ar - w * 0.05; p.fillStyle = "#e9dfc8"; p.fillRect(cx - w * 0.53, fr, w * 1.06, w * 0.05);
      p.fillStyle = O; for (let x = cx - w * 0.5; x < cx + w * 0.5; x += w * 0.06) p.fillRect(x, fr + w * 0.008, w * 0.022, w * 0.034);
      p.fillStyle = L; p.fillRect(cx - w * 0.56, fr - w * 0.015, w * 1.12, w * 0.015);
      p.beginPath(); p.moveTo(cx - w * 0.57, fr - w * 0.015); p.lineTo(cx, fr - w * 0.2); p.lineTo(cx + w * 0.57, fr - w * 0.015); p.closePath(); p.fill();
      p.fillStyle = "#d8ccb0"; p.beginPath(); p.moveTo(cx - w * 0.47, fr - w * 0.025); p.lineTo(cx, fr - w * 0.17); p.lineTo(cx + w * 0.47, fr - w * 0.025); p.closePath(); p.fill();
    }
    tempietto(tx, tb, tw);
    cipresso(X(0.3), yP(X(0.3)) + 3, tw * 0.55);

    /* isola a destra con il villaggio cicladico */
    const isola = curva([[X(0.5), yV + 1], [X(0.57), yV - R * 0.05], [X(0.66), yV - R * 0.15], [X(0.78), yV - R * 0.25], [X(0.88), yV - R * 0.3], [W + 40, yV - R * 0.31]]);
    const yI = x => isola(x) + ruvido(x + 300, 0.8 * k);
    p.beginPath(); p.moveTo(X(0.5), yV + 2); for (let x = X(0.5); x <= W + 40; x += 3) p.lineTo(x, yI(x)); p.lineTo(W + 40, yV + 2); p.closePath();
    g = p.createLinearGradient(0, yV - R * 0.3, 0, yV); g.addColorStop(0, "#d4bd8f"); g.addColorStop(1, "#a88f66"); p.fillStyle = g; p.fill();
    p.save(); p.clip();
    roccioso(X(0.5), yV - R * 0.33, W + 40 - X(0.5), R * 0.34, 0.5);
    for (let i = 0; i < 60; i++) { const x = sr(X(0.53), W), h = yV - yI(x); if (h > 6) cespuglio(x, yI(x) + 3 + sr() * h * 0.9, sr(2, 3.8) * k); }
    p.restore();
    /* riva rocciosa, schiuma e ombra sull'acqua */
    for (let x = X(0.505); x < W + 10; x += sr(5, 11) * k) { const h = sr(2.5, 6) * k; p.fillStyle = ["#8d7656", "#a58c67", "#75624a"][Math.floor(sr(0, 3))]; p.beginPath(); p.moveTo(x - h * 1.3, yV + 2); p.lineTo(x - h * 0.6, yV - h); p.lineTo(x + h * 0.5, yV - h * 0.8); p.lineTo(x + h * 1.4, yV + 2); p.closePath(); p.fill(); }
    p.fillStyle = "rgba(255,255,255,.55)"; for (let x = X(0.5); x < W; x += sr(6, 16)) p.fillRect(x, yV + sr(1, 2.4), sr(4, 12), 1);

    /* VILLAGGIO CICLADICO: case a terrazze, una fila per ogni gradone, disegnate dall'alto verso la riva. Luce da sinistra: facciata chiara, fianco in ombra azzurra,
       tetti piani con il parapetto, volte a botte, cupolette, scale esterne, porte e imposte blu, bouganville, muretti e cipressi */
    const gradone = 15 * k, strada = y => X(0.69) + Math.sin((yV - y) / (34 * k)) * 26 * k + (yV - y) * 0.42;
    function finestra(x, y, w, h, i) { p.fillStyle = "#26384f"; p.fillRect(x, y, w, h); p.fillStyle = i % 3 ? "#2f66ad" : "#4a8fce"; p.fillRect(x - w * 0.3, y, w * 0.3, h); p.fillRect(x + w, y, w * 0.3, h); p.fillStyle = "rgba(90,100,125,.5)"; p.fillRect(x - w * 0.3, y + h, w * 1.6, 0.7 * k); if (notte && sr() < 0.5) luci.push([x, y, w, h]); }
    function casa(x, yb, w, h, i) {
      const s = w * 0.3, a = s * 0.36, tipo = sr(), tinta = sr(); let chiaro = "#ffffff", medio = "#eceff4", fianco = "#b3bfd4", fianco2 = "#94a3bf"; if (tinta < 0.07) { chiaro = "#f6dfb4"; medio = "#e9c98f"; fianco = "#c19f6c"; fianco2 = "#a5855a"; } else if (tinta < 0.13) { chiaro = "#f3cdbd"; medio = "#e5b3a0"; fianco = "#b98878"; fianco2 = "#9e7164"; }
      /* ombra portata a destra */
      p.fillStyle = "rgba(45,40,60,.3)"; p.beginPath(); p.moveTo(x + w * 0.3, yb); p.lineTo(x + w + s * 2, yb); p.lineTo(x + w + s * 1.6, yb - a * 1.5); p.lineTo(x + w, yb - a); p.closePath(); p.fill();
      const volume = (x, yb, w, h, s, a) => { let g = p.createLinearGradient(0, yb - h, 0, yb); g.addColorStop(0, fianco); g.addColorStop(1, fianco2); p.fillStyle = g; p.beginPath(); p.moveTo(x + w, yb); p.lineTo(x + w + s, yb - a); p.lineTo(x + w + s, yb - h - a); p.lineTo(x + w, yb - h); p.closePath(); p.fill();
        g = p.createLinearGradient(x, yb - h, x + w * 0.5, yb); g.addColorStop(0, chiaro); g.addColorStop(1, medio); p.fillStyle = g; p.fillRect(x, yb - h, w, h); };
      const tetto = (x, y, w, s, a) => { p.fillStyle = "#d9d8d4"; p.beginPath(); p.moveTo(x, y); p.lineTo(x + s, y - a); p.lineTo(x + w + s, y - a); p.lineTo(x + w, y); p.closePath(); p.fill(); p.strokeStyle = chiaro; p.lineWidth = 1.1 * k; p.beginPath(); p.moveTo(x + w, y); p.lineTo(x, y); p.lineTo(x + s, y - a); p.lineTo(x + w + s, y - a); p.stroke(); };
      volume(x, yb, w, h, s, a);
      if (tipo < 0.2) { /* volta a botte */ const g = p.createLinearGradient(x, 0, x + w + s, 0); g.addColorStop(0, "#ffffff"); g.addColorStop(0.55, medio); g.addColorStop(1, fianco); p.fillStyle = g; p.beginPath(); p.ellipse(x + w / 2 + s, yb - h - a, w / 2, h * 0.34, 0, Math.PI, 0); p.lineTo(x + w, yb - h); p.lineTo(x, yb - h); p.closePath(); p.fill(); p.fillStyle = chiaro; p.beginPath(); p.ellipse(x + w / 2, yb - h + 0.5, w / 2, h * 0.34, 0, Math.PI, 0); p.fill(); p.fillStyle = "#3b5f92"; p.beginPath(); p.arc(x + w / 2, yb - h - h * 0.1, w * 0.06, 0, 7); p.fill(); }
      else if (tipo < 0.27) { tetto(x, yb - h, w, s, a); const r = w * 0.3, cx = x + w / 2 + s / 2, cy = yb - h - a * 0.5; p.fillStyle = medio; p.fillRect(cx - r * 1.05, cy - r * 0.35, r * 2.1, r * 0.4); const g = p.createRadialGradient(cx - r * 0.4, cy - r * 0.9, r * 0.1, cx, cy - r * 0.3, r * 1.15); g.addColorStop(0, "#a9cdf2"); g.addColorStop(0.4, "#3f7ec6"); g.addColorStop(1, "#1c4687"); p.fillStyle = g; p.beginPath(); p.arc(cx, cy - r * 0.3, r, Math.PI, 0); p.fill(); }
      else { tetto(x, yb - h, w, s, a); if (tipo > 0.6) { /* stanza sul tetto */ const w2 = w * sr(0.4, 0.58), h2 = h * sr(0.45, 0.6), x2 = x + (tipo > 0.8 ? w * 0.06 : w * 0.4), s2 = s * 0.7, a2 = a * 0.7; p.fillStyle = "rgba(60,70,100,.3)"; p.beginPath(); p.moveTo(x2 + w2, yb - h); p.lineTo(x2 + w2 + s * 1.3, yb - h - a * 0.4); p.lineTo(x2 + w2 + s, yb - h - a); p.closePath(); p.fill(); volume(x2, yb - h - a * 0.25, w2, h2, s2, a2); tetto(x2, yb - h - a * 0.25 - h2, w2, s2, a2); finestra(x2 + w2 * 0.38, yb - h - a * 0.25 - h2 * 0.68, w2 * 0.2, h2 * 0.36, i); } else if (tipo > 0.5) { p.fillStyle = "#f4f4f2"; p.fillRect(x + w * 0.68 + s * 0.4, yb - h - a * 0.5 - h * 0.2, w * 0.1, h * 0.2); } }
      /* porta, finestre, scala, fiori */
      const pd = sr() < 0.75, px = x + w * (i % 2 ? 0.2 : 0.62), pw = w * 0.17, ph = h * 0.5; if (pd) { p.fillStyle = ["#2a5ea6", "#3f86c8", "#2a5ea6", "#7c4a2c"][i % 4]; p.beginPath(); p.moveTo(px, yb); p.lineTo(px, yb - ph * 0.75); p.quadraticCurveTo(px + pw / 2, yb - ph * 1.15, px + pw, yb - ph * 0.75); p.lineTo(px + pw, yb); p.closePath(); p.fill(); p.fillStyle = "rgba(20,35,65,.35)"; p.fillRect(px, yb - ph * 0.8, pw * 0.25, ph * 0.8); }
      finestra(x + w * (i % 2 ? 0.66 : 0.2), yb - h * 0.72, w * 0.13, h * 0.27, i); if (w > 24 * k) finestra(x + w * 0.44, yb - h * 0.72, w * 0.1, h * 0.27, i + 1);
      p.fillStyle = "rgba(50,66,104,.55)"; p.fillRect(x + w + s * 0.42, yb - h * 0.68 - a * 0.42, s * 0.24, h * 0.25);
      if (tipo > 0.3 && tipo < 0.42) for (let n = 0; n < 6; n++) { p.fillStyle = n % 2 ? "#dfe4ec" : "#ffffff"; p.fillRect(x - (5 - n) * 1.5 * k, yb - (n + 1) * h * 0.11, 2 * k, (n + 1) * h * 0.11); }
      if (sr() < 0.16) { const bx = x + w * sr(0.05, 0.9); for (let f = 0; f < 13; f++) { p.fillStyle = ["#c2357c", "#d9569a", "#a32a68", "#5d7a3a"][f % 4]; p.beginPath(); p.arc(bx + sr(-3, 3) * k, yb - h * sr(0.15, 0.85), sr(0.8, 1.5) * k, 0, 7); p.fill(); } }
    }
    { let n = 0; const righe = Math.floor(R * 0.31 / gradone); for (let j = righe; j >= 0; j--) { const y = yV - 5 * k - j * gradone; let x = X(0.555) + sr(0, 10) * k; while (x < W + 20) { const w = sr(16, 30) * k, h = sr(11, 17) * k, yy = y + Math.sin(x * 0.05 + j) * 1.6 * k, cima_ = Math.max(yI(x), yI(x + w)); if (yy < cima_ + 3 * k) { x += 7 * k; continue; }
        /* muretto a secco del gradone */
        p.fillStyle = "#b49c75"; p.fillRect(x - 2, yy - 0.5, w + 8 * k, 2.6 * k); p.fillStyle = "rgba(70,52,34,.4)"; p.fillRect(x - 2, yy + 1.8 * k, w + 8 * k, 1);
        const q_ = sr(); if (Math.abs(x + w / 2 - strada(yy)) < 11 * k) x += 12 * k; else if (q_ < 0.12) { const c = sr(9, 15) * k; cipressino(x + 4 * k, yy, c); if (sr() < 0.5) cipressino(x + 9 * k, yy + 1, c * 0.75); x += 14 * k; } else if (q_ < 0.2) { cespuglio(x + 6 * k, yy, 5 * k); x += 13 * k; } else { casa(x, yy, w, h, n++); x += w * 1.18 + (sr() < 0.3 ? sr(3, 9) * k : 0.5); } } } }
    function cipressino(x, y, h) { const w = h * 0.17, g = p.createLinearGradient(x - w, 0, x + w, 0); g.addColorStop(0, "#5d7a48"); g.addColorStop(0.5, "#38522f"); g.addColorStop(1, "#22361f"); p.fillStyle = g; p.beginPath(); p.moveTo(x, y - h); p.bezierCurveTo(x + w * 1.1, y - h * 0.6, x + w, y - h * 0.1, x + w * 0.4, y); p.lineTo(x - w * 0.4, y); p.bezierCurveTo(x - w, y - h * 0.1, x - w * 1.1, y - h * 0.6, x, y - h); p.fill(); }
    /* la scalinata bianca che sale fra le case */
    for (let y = yV - 3; y > yI(strada(y)) + 4 * k; y -= 2.1 * k) { const x = strada(y), w = 6.5 * k; p.fillStyle = "#fbfaf6"; p.fillRect(x - w / 2, y, w, 1.3 * k); p.fillStyle = "#aeb6c6"; p.fillRect(x - w / 2, y + 1.3 * k, w, 0.8 * k); }
    /* chiesa con la cupola blu e il campanile */
    const chx = X(0.74), chb = Math.max(yI(chx), yI(chx + 30 * k)) + R * 0.03, chw = 30 * k, chh = 20 * k;
    const muro = (x, y, w, h) => { const q = p.createLinearGradient(x, y, x + w, y + h); q.addColorStop(0, "#ffffff"); q.addColorStop(1, "#dfe5ef"); p.fillStyle = q; p.fillRect(x, y, w, h); };
    muro(chx, chb - chh, chw, chh); p.fillStyle = "#a3b1ca"; p.beginPath(); p.moveTo(chx + chw, chb); p.lineTo(chx + chw * 1.25, chb - chw * 0.08); p.lineTo(chx + chw * 1.25, chb - chh - chw * 0.08); p.lineTo(chx + chw, chb - chh); p.closePath(); p.fill(); p.fillStyle = "#d9d8d4"; p.beginPath(); p.moveTo(chx, chb - chh); p.lineTo(chx + chw * 0.25, chb - chh - chw * 0.08); p.lineTo(chx + chw * 1.25, chb - chh - chw * 0.08); p.lineTo(chx + chw, chb - chh); p.closePath(); p.fill();
    p.fillStyle = "#fdfdf8"; p.fillRect(chx + chw * 0.2, chb - chh - 5 * k, chw * 0.6, 5 * k);
    g = p.createRadialGradient(chx + chw * 0.42, chb - chh - 12 * k, 1, chx + chw / 2, chb - chh - 5 * k, chw * 0.4); g.addColorStop(0, "#6aa2e0"); g.addColorStop(1, "#1f4f99"); p.fillStyle = g;
    p.beginPath(); p.arc(chx + chw / 2, chb - chh - 5 * k, chw * 0.3, Math.PI, 0); p.fill();
    p.strokeStyle = "#e8d9a8"; p.lineWidth = 1.2; p.beginPath(); p.moveTo(chx + chw / 2, chb - chh - 5 * k - chw * 0.3); p.lineTo(chx + chw / 2, chb - chh - 5 * k - chw * 0.3 - 6 * k); p.moveTo(chx + chw / 2 - 2.5 * k, chb - chh - 5 * k - chw * 0.3 - 4 * k); p.lineTo(chx + chw / 2 + 2.5 * k, chb - chh - 5 * k - chw * 0.3 - 4 * k); p.stroke();
    p.fillStyle = "#2b5b9e"; p.beginPath(); p.arc(chx + chw / 2, chb - chh * 0.35, chw * 0.12, Math.PI, 0); p.fillRect(chx + chw / 2 - chw * 0.12, chb - chh * 0.35, chw * 0.24, chh * 0.35); p.fill();
    const ctx_ = chx - 9 * k; muro(ctx_, chb - chh - 16 * k, 9 * k, chh + 16 * k); p.fillStyle = "#b4c0d4"; p.fillRect(ctx_ + 7.2 * k, chb - chh - 16 * k, 1.8 * k, chh + 16 * k); p.fillStyle = "#fdfdf8";
    p.beginPath(); p.arc(ctx_ + 4.5 * k, chb - chh - 16 * k, 4.5 * k, Math.PI, 0); p.fill(); p.fillStyle = "#3b4f6a"; p.beginPath(); p.arc(ctx_ + 4.5 * k, chb - chh - 9 * k, 2.4 * k, Math.PI, 0); p.fillRect(ctx_ + 2.1 * k, chb - chh - 9 * k, 4.8 * k, 4 * k); p.fill();
    /* torre del mulino a vento (le pale girano) */
    const mx = X(0.9), mb = yI(mx) + 3 * k, mw = 16 * k, mh = 30 * k;
    g = p.createLinearGradient(mx - mw / 2, 0, mx + mw / 2, 0); g.addColorStop(0, "#eef0f2"); g.addColorStop(0.3, "#ffffff"); g.addColorStop(0.65, "#dfe3ec"); g.addColorStop(1, "#9dabc4"); p.fillStyle = g; p.beginPath(); p.moveTo(mx - mw * 0.44, mb - mh); p.lineTo(mx + mw * 0.44, mb - mh); p.lineTo(mx + mw * 0.54, mb); p.lineTo(mx - mw * 0.54, mb); p.closePath(); p.fill();
    p.fillStyle = "#8a6a45"; p.beginPath(); p.moveTo(mx - mw * 0.6, mb - mh); p.quadraticCurveTo(mx, mb - mh - mw * 0.9, mx + mw * 0.6, mb - mh); p.fill();
    p.fillStyle = "#2f63a8"; p.fillRect(mx - mw * 0.12, mb - mh * 0.35, mw * 0.24, mh * 0.35);
    const mulino = { x: mx - mw * 0.1, y: mb - mh - mw * 0.25, r: 26 * k };

    /* riflessi della costa nell'acqua ferma sotto riva, poi qualche increspatura */
    { const copia = nuovaTela(); copia.width = terra.width; copia.height = terra.height; copia.getContext("2d").drawImage(terra, 0, 0); const rifl = (x0, x1, y, h) => { const q = copia.width / W; for (let i = 0; i < h * 0.5; i++) { const sy = y - 3 - i * 2; p.globalAlpha = 0.34 * (1 - i / (h * 0.5)); p.drawImage(copia, x0 * q, sy * q, (x1 - x0) * q, 2 * q, x0 + Math.sin(i * 0.9) * (0.6 + i * 0.05), y + 3 + i, x1 - x0, 1.1); } p.globalAlpha = 1; };
      rifl(X(0.53), W, yV, Math.min(S * 0.5, R * 0.2)); rifl(0, X(0.47), yH, Math.min(S * 0.4, R * 0.16));
      for (let i = 0; i < 90; i++) { const x = sr(0, W), y = yV + 3 + Math.pow(sr(), 1.4) * S * 0.5; p.fillStyle = sr() < 0.5 ? "rgba(255,255,255,.16)" : "rgba(16,62,118,.28)"; p.fillRect(x, y, sr(8, 30) * k, 0.9); } }

    /* ---------- PRIMO PIANO ---------- */
    const [primo, q] = tela(W, H);
    q.beginPath(); q.moveTo(-10, base + 10); for (let x = -10; x <= W + 10; x += 4) q.lineTo(x, yG(x)); q.lineTo(W + 10, base + 10); q.closePath();
    g = q.createLinearGradient(0, base - R * 0.17, 0, base); g.addColorStop(0, "#cdb47f"); g.addColorStop(0.35, "#bfa26c"); g.addColorStop(1, "#a88b5a"); q.fillStyle = g; q.fill();
    q.save(); q.clip();
    q.fillStyle = "rgba(110,90,60,.18)"; for (let i = 0; i < 260; i++) { q.beginPath(); q.arc(sr(0, W), sr(base - R * 0.17, base), sr(0.6, 1.8), 0, 7); q.fill(); }
    /* sentiero di lastre verso la meridiana */
    const mdx = X(0.5);
    for (let r = 0; r < 6; r++) { const y0 = yG(mdx) + 10 * k + r * (base - yG(mdx)) / 6, y1 = y0 + (base - yG(mdx)) / 6 - 2, w0 = (40 + r * 14) * k;
      for (let s = -1; s <= 1; s += 2) { q.fillStyle = r % 2 ? "#d8ccb2" : "#cfc1a3"; q.beginPath(); q.moveTo(mdx + s * 2, y0); q.lineTo(mdx + s * w0 * 0.5, y0); q.lineTo(mdx + s * (w0 + 8 * k) * 0.5, y1); q.lineTo(mdx + s * 2, y1); q.closePath(); q.fill(); } }
    q.restore();
    /* bordo erboso secco */
    for (let x = -10; x < W + 10; x += 2.2) { const y = yG(x) + 1, h = sr(4, 11) * k; q.strokeStyle = ["#9aa05c", "#b2a868", "#8a8f50", "#c3b276"][Math.floor(sr(0, 4))]; q.lineWidth = 1; q.beginPath(); q.moveTo(x, y + 2); q.quadraticCurveTo(x + sr(-2, 2), y - h * 0.6, x + sr(-4, 4), y - h); q.stroke(); }
    /* rocce */
    function roccia(x, y, r) { g = q.createRadialGradient(x - r * 0.35, y - r * 0.5, 1, x, y, r * 1.2); g.addColorStop(0, "#e2d8c4"); g.addColorStop(0.6, "#b8aa90"); g.addColorStop(1, "#8a7c63"); q.fillStyle = g;
      q.beginPath(); q.moveTo(x - r, y); q.bezierCurveTo(x - r, y - r * 0.8, x - r * 0.3, y - r * 0.95, x + r * 0.2, y - r * 0.85); q.bezierCurveTo(x + r * 0.9, y - r * 0.6, x + r * 1.1, y - r * 0.2, x + r, y); q.closePath(); q.fill();
      q.fillStyle = "rgba(60,45,30,.25)"; q.beginPath(); q.ellipse(x, y, r * 1.05, r * 0.18, 0, 0, 7); q.fill(); }
    [[0.18, 0.55, 14], [0.33, 0.4, 9], [0.68, 0.5, 12], [0.79, 0.35, 8], [0.41, 0.78, 7], [0.61, 0.82, 10]].forEach(([u, v, r]) => { const x = X(u); roccia(x, yG(x) + (base - yG(x)) * v, r * k); });
    /* fiori di campo */
    for (let i = 0; i < (piccolo ? 60 : 150); i++) { const x = sr(0, W); if (Math.abs(x - mdx) < 70 * k) continue; const y = sr(yG(x) + 4, base - 4), c = ["#d6332c", "#e8c22c", "#f5f1e8", "#9b6ac2"][i % 4];
      q.strokeStyle = "#7f8a4a"; q.lineWidth = 0.8; q.beginPath(); q.moveTo(x, y + 5 * k); q.lineTo(x, y); q.stroke(); q.fillStyle = c; q.beginPath(); q.arc(x, y, (i % 4 === 0 ? 2.4 : 1.6) * k, 0, 7); q.fill(); }

    /* ---------- ULIVI (tronco fermo, chioma che ondeggia, foglie argentate che luccicano) ---------- */
    function creaUlivo(h) {
      const cw = h * 1.7, ch = h * 1.15, ox = cw / 2, oy = ch - 4;
      const [tr, pt] = tela(cw, ch), [ve, pv] = tela(cw, ch), [ar, pa] = tela(cw, ch), punte = [];
      const cort = ["#6d5e4c", "#7c6b56", "#5b4d3e"];
      function ramo(x, y, ang, len, w, liv) {
        ang = Math.max(-Math.PI + 0.35, Math.min(-0.35, ang));
        const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len, n = ang + Math.PI / 2, cx = (x + x2) / 2 + Math.cos(n) * len * sr(-0.22, 0.22), cy = (y + y2) / 2 + Math.sin(n) * len * sr(-0.22, 0.22), w2 = w * 0.6;
        const nx = Math.cos(n), ny = Math.sin(n);
        const gt = pt.createLinearGradient(x - nx * w, y - ny * w, x + nx * w, y + ny * w); gt.addColorStop(0, "#9c8b72"); gt.addColorStop(0.45, cort[liv % 3]); gt.addColorStop(1, "#3f342a"); pt.fillStyle = gt;
        pt.beginPath(); pt.moveTo(x + nx * w / 2, y + ny * w / 2); pt.quadraticCurveTo(cx + nx * (w + w2) / 4, cy + ny * (w + w2) / 4, x2 + nx * w2 / 2, y2 + ny * w2 / 2);
        pt.lineTo(x2 - nx * w2 / 2, y2 - ny * w2 / 2); pt.quadraticCurveTo(cx - nx * (w + w2) / 4, cy - ny * (w + w2) / 4, x - nx * w / 2, y - ny * w / 2); pt.closePath(); pt.fill();
        if (w > 4) { pt.strokeStyle = "rgba(40,30,22,.5)"; pt.lineWidth = Math.max(0.8, w * 0.08); for (let s = -1; s <= 1; s += 1) { pt.beginPath(); pt.moveTo(x + nx * w * 0.2 * s, y + ny * w * 0.2 * s); pt.quadraticCurveTo(cx + nx * w * 0.15 * s + sr(-2, 2), cy + ny * w * 0.15 * s, x2 + nx * w2 * 0.2 * s, y2 + ny * w2 * 0.2 * s); pt.stroke(); }
          pt.strokeStyle = "rgba(220,210,190,.35)"; pt.lineWidth = Math.max(0.6, w * 0.05); pt.beginPath(); pt.moveTo(x - nx * w * 0.32, y - ny * w * 0.32); pt.quadraticCurveTo(cx - nx * w * 0.25, cy - ny * w * 0.25, x2 - nx * w2 * 0.3, y2 - ny * w2 * 0.3); pt.stroke(); }
        if (liv >= 4 || len < h * 0.06) { punte.push([x2, y2, 1]); return; }
        if (liv >= 2) punte.push([x2, y2, 0.7]);
        const nf = liv === 0 ? 2 : sr() < 0.5 ? 2 : 3;
        for (let i = 0; i < nf; i++) ramo(x2, y2, ang + (i - (nf - 1) / 2) * 0.62 + sr(-0.25, 0.25), len * sr(0.62, 0.8), w2, liv + 1);
      }
      /* radici e due tronchi intrecciati, con un cavo scuro */
      g = pt.createRadialGradient(ox + h * 0.05, oy, 1, ox + h * 0.05, oy, h * 0.45); g.addColorStop(0, "rgba(70,55,30,.35)"); g.addColorStop(1, "rgba(70,55,30,0)"); pt.fillStyle = g; pt.beginPath(); pt.ellipse(ox + h * 0.05, oy, h * 0.45, h * 0.05, 0, 0, 7); pt.fill();
      ramo(ox - h * 0.035, oy, -Math.PI / 2 - 0.22, h * 0.34, h * 0.12, 0);
      ramo(ox + h * 0.035, oy, -Math.PI / 2 + 0.25, h * 0.3, h * 0.1, 0);
      pt.fillStyle = "#2e251d"; pt.beginPath(); pt.ellipse(ox - h * 0.01, oy - h * 0.14, h * 0.018, h * 0.045, 0.2, 0, 7); pt.fill();
      for (let i = 0; i < 5; i++) { pt.strokeStyle = "#5b4d3e"; pt.lineWidth = h * 0.018; pt.lineCap = "round"; pt.beginPath(); pt.moveTo(ox + (i - 2) * h * 0.02, oy - h * 0.03); pt.quadraticCurveTo(ox + (i - 2) * h * 0.05, oy - 1, ox + (i - 2) * h * 0.075, oy + 1); pt.stroke(); }
      /* chioma: masse scure, poi migliaia di foglioline strette (verdi sopra, argentate sotto) */
      punte.forEach(([x, y, f]) => { const r = h * sr(0.09, 0.13) * f + h * 0.03; for (let i = 0; i < 5; i++) { pv.fillStyle = i < 2 ? "#2f4229" : "#3a5032"; pv.beginPath(); pv.ellipse(x + sr(-r, r), y + sr(-r * 0.4, r * 0.3), r * sr(0.6, 0.9), r * sr(0.4, 0.6), 0, 0, 7); pv.fill(); } });
      punte.forEach(([x, y, f]) => { const r = h * sr(0.1, 0.14) * f + h * 0.03, nl = Math.round(110 * f);
        for (let i = 0; i < nl; i++) { const a = sr(0, 7), d = Math.sqrt(sr()), lx = x + Math.cos(a) * d * r * 1.35, ly = y + Math.sin(a) * d * r * 0.8, l = h * sr(0.022, 0.034), ang = sr(-0.9, 0.9) - 0.3;
          const alto_ = ly < y - r * 0.2 || lx < x - r * 0.4, arg = sr() < (alto_ ? 0.1 : 0.2);
          const c = arg ? (sr() < 0.5 ? "#b9c5a6" : "#9eae8c") : alto_ ? ["#6f8758", "#7d9463", "#8aa06c"][Math.floor(sr(0, 3))] : ["#3f5537", "#4b633f", "#566f48"][Math.floor(sr(0, 3))];
          const cc = arg ? pa : pv; cc.fillStyle = c; cc.beginPath(); cc.ellipse(lx, ly, l, l * 0.26, ang, 0, 7); cc.fill(); } });
      /* qualche oliva nera */
      for (let i = 0; i < 25; i++) { const [x, y] = punte[Math.floor(sr(0, punte.length))]; pv.fillStyle = "#2b2a33"; pv.beginPath(); pv.ellipse(x + sr(-h * 0.08, h * 0.08), y + sr(-h * 0.03, h * 0.06), h * 0.008, h * 0.011, 0, 0, 7); pv.fill(); }
      return { tr, ve, ar, cw, ch, ox, oy };
    }
    const hU = piccolo ? R * 0.27 : R * 0.4;
    const ulivi = (piccolo ? [0.12, 0.88] : [0.1, 0.9]).map((u, i) => { const x = X(u); return { x, y: yG(x) + (base - yG(x)) * 0.55, f: i * 2.1, m: creaUlivo(hU * (i ? 0.92 : 1)) }; });

    /* ---------- MERIDIANA ---------- */
    const md = { x: mdx, y: base - (piccolo ? 34 : 52) * k, rx: (piccolo ? 70 : 105) * k };
    md.ry = md.rx * 0.44;
    const LAT = 41 * Math.PI / 180, ROMANI = ["VI", "VII", "VIII", "IX", "X", "XI", "XII", "I", "II", "III", "IV", "V", "VI"];
    const angoloOra = h => Math.atan(Math.sin(LAT) * Math.tan((h - 12) * 15 * Math.PI / 180));
    const P = (a, f) => [md.x + Math.sin(a) * md.rx * f, md.y - Math.cos(a) * md.ry * f];
    function meridiana(ctx) {
      /* colonnina scanalata sul basamento */
      const cb = base - 4, pw = md.rx * 0.28;
      ctx.fillStyle = "#b5a483"; ctx.fillRect(md.x - md.rx * 0.45, cb - 9 * k, md.rx * 0.9, 9 * k); ctx.fillStyle = "#e7dcc3"; ctx.fillRect(md.x - md.rx * 0.45, cb - 9 * k, md.rx * 0.9, 3 * k);
      g = ctx.createLinearGradient(md.x - pw, 0, md.x + pw, 0); g.addColorStop(0, "#c2b391"); g.addColorStop(0.35, "#f6efdf"); g.addColorStop(1, "#ad9c79"); ctx.fillStyle = g;
      ctx.fillRect(md.x - pw / 2, md.y, pw, cb - 9 * k - md.y);
      ctx.strokeStyle = "rgba(140,120,90,.45)"; ctx.lineWidth = 0.8; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(md.x + i * pw * 0.18, md.y + md.ry); ctx.lineTo(md.x + i * pw * 0.18, cb - 10 * k); ctx.stroke(); }
      /* spessore della lastra e quadrante */
      ctx.fillStyle = "#b9a985"; ctx.beginPath(); ctx.ellipse(md.x, md.y + 7 * k, md.rx * 1.03, md.ry * 1.05, 0, 0, 7); ctx.fill();
      ctx.fillRect(md.x - md.rx * 1.03, md.y, md.rx * 2.06, 7 * k);
      const gq = ctx.createRadialGradient(md.x - md.rx * 0.3, md.y - md.ry * 0.5, 4, md.x, md.y, md.rx); gq.addColorStop(0, "#fdfaf2"); gq.addColorStop(1, "#e0d4b8");
      ctx.fillStyle = gq; ctx.beginPath(); ctx.ellipse(md.x, md.y, md.rx, md.ry, 0, 0, 7); ctx.fill(); ctx.strokeStyle = "#a8956b"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(md.x, md.y, md.rx * 0.8, md.ry * 0.8, 0, 0, 7); ctx.stroke();
      ctx.strokeStyle = "rgba(120,100,60,.65)"; ctx.lineWidth = 1; ctx.fillStyle = "#6e5a36"; ctx.font = `${Math.round(10 * k)}px ${SERIF}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for (let h = 6; h <= 18; h++) { const a = angoloOra(h) + (h === 6 ? -1e-3 : h === 18 ? 1e-3 : 0), [x0, y0] = P(a, 0.12), [x1, y1] = P(a, 0.8), [xn, yn] = P(a, 0.9); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.fillText(ROMANI[h - 6], xn, yn); }
      if (!notte) { const a = angoloOra(ora()), [sx, sy] = P(a, 0.78); ctx.fillStyle = "rgba(50,35,15,.55)"; ctx.beginPath(); ctx.moveTo(md.x - 3, md.y); ctx.lineTo(sx, sy); ctx.lineTo(md.x + 3, md.y); ctx.closePath(); ctx.fill(); }
      ctx.fillStyle = "#9a6b2a"; ctx.strokeStyle = "#6b4a1a"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(md.x - 1.5, md.y + 1); ctx.lineTo(md.x - 1.5, md.y - md.ry * 0.9); ctx.lineTo(md.x + 1.5, md.y - md.ry * 0.9); ctx.lineTo(md.x + 1.5, md.y + 1); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7d6a46"; ctx.font = `bold ${Math.round(11 * k)}px ${SERIF}`; ctx.fillText("T E M P U S   F U G I T", md.x, md.y + md.ry * 0.55);
      ctx.textBaseline = "alphabetic";
    }

    /* dei livelli grandi si copia solo la parte disegnata: molto più leggero */
    const pezzo = (ctx, c, x, y, w, h) => { x = Math.floor(x); y = Math.floor(y); w = Math.min(Math.ceil(w), W - x); h = Math.min(Math.ceil(h), H - y); if (w > 0 && h > 0) { const q = c.width / W, v = c.height / H; ctx.drawImage(c, x * q, y * v, w * q, h * v, x, y, w, h); } };
    const bordo = Math.ceil(T.cw * (W > 1100 ? 3.9 : 2)), cima = Math.floor(Math.min(orizz - R * 0.42, tb - tw * 0.88)), riva = Math.floor(base - R * 0.22);
    const colonne = (ctx, c) => { pezzo(ctx, c, 0, alto, bordo, T.sb - alto); pezzo(ctx, c, W - bordo, alto, bordo, T.sb - alto); };
    const tempio = (ctx, c) => { pezzo(ctx, c, 0, 50, W, alto - 50); colonne(ctx, c); pezzo(ctx, c, 0, T.sb, W, H - T.sb); };
    /* ---------- ELEMENTI MOBILI ---------- */
    const nuvole = Array.from({ length: piccolo ? 2 : 4 }, (_, i) => ({ x: rnd(0, W), y: rnd(alto + 40, piano - 30), s: rnd(0.75, 1.15) * (i % 2 ? 1 : 0.8) * (piccolo ? 0.72 : 1.15), v: rnd(3, 7) }));
    const nubi = notte ? [] : nuvole.map(() => cumulo([255, 255, 252], [158, 181, 212]));
    const gabbiani = Array.from({ length: piccolo ? 3 : 5 }, (_, i) => ({ x: rnd(0, W), y: alto + 50 + i * 26, v: rnd(18, 34), f: rnd(0, 6), d: i % 2 ? 1 : -1 }));
    const barche = [{ x: rnd(0, W), y: orizz + S * 0.3, s: 0.5 * k, v: 6, vela: true }, { x: rnd(0, W), y: orizz + S * 0.74, s: 0.95 * k, v: 11, vela: false }];
    function barca(ctx, b, t) {
      const { x, s } = b, y = b.y + Math.sin(t * 1.3 + x) * 1.2 * s;
      ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.beginPath(); ctx.moveTo(x - 30 * s, y + 6 * s); ctx.lineTo(x - 90 * s, y + 9 * s); ctx.lineTo(x - 90 * s, y + 7 * s); ctx.closePath(); ctx.fill();
      if (b.vela) {
        ctx.fillStyle = "#fbfbf6"; ctx.beginPath(); ctx.moveTo(x - 32 * s, y); ctx.lineTo(x + 34 * s, y); ctx.lineTo(x + 24 * s, y + 9 * s); ctx.lineTo(x - 26 * s, y + 9 * s); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#1f4f99"; ctx.fillRect(x - 30 * s, y + 2 * s, 62 * s, 2 * s);
        ctx.strokeStyle = "#555"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 62 * s); ctx.stroke();
        ctx.fillStyle = "#fffdf5"; ctx.beginPath(); ctx.moveTo(x + 2 * s, y - 60 * s); ctx.quadraticCurveTo(x + 30 * s, y - 30 * s, x + 30 * s, y - 4 * s); ctx.lineTo(x + 2 * s, y - 4 * s); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#eae4d4"; ctx.beginPath(); ctx.moveTo(x - 2 * s, y - 56 * s); ctx.quadraticCurveTo(x - 20 * s, y - 28 * s, x - 24 * s, y - 4 * s); ctx.lineTo(x - 2 * s, y - 4 * s); ctx.closePath(); ctx.fill();
      } else {
        /* caicco da pesca in legno, scafo bianco e azzurro con la cabina */
        ctx.fillStyle = "#f4f1e8"; ctx.beginPath(); ctx.moveTo(x - 34 * s, y - 6 * s); ctx.quadraticCurveTo(x - 30 * s, y + 9 * s, x - 18 * s, y + 10 * s); ctx.lineTo(x + 26 * s, y + 10 * s); ctx.quadraticCurveTo(x + 36 * s, y + 4 * s, x + 40 * s, y - 9 * s); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#2a8ac6"; ctx.fillRect(x - 31 * s, y - 2 * s, 68 * s, 3 * s); ctx.fillStyle = "#c2412d"; ctx.fillRect(x - 24 * s, y + 6 * s, 52 * s, 3 * s);
        ctx.fillStyle = "#e9e2cf"; ctx.fillRect(x - 6 * s, y - 20 * s, 18 * s, 14 * s); ctx.fillStyle = "#2a5d9a"; ctx.fillRect(x - 3 * s, y - 16 * s, 5 * s, 5 * s); ctx.fillRect(x + 5 * s, y - 16 * s, 5 * s, 5 * s);
        ctx.fillStyle = "#8a5a32"; ctx.fillRect(x - 7 * s, y - 22 * s, 20 * s, 2.5 * s);
        ctx.strokeStyle = "#6b4a2a"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x + 22 * s, y - 6 * s); ctx.lineTo(x + 22 * s, y - 30 * s); ctx.stroke();
      }
    }
    if (notte) return notturno();
    return {
      alto,
      disegna(ctx, t, dt) {
        pezzo(ctx, cielo, 0, 0, W, orizz + 2);
        /* sole all'ora reale e luce calda all'alba e al tramonto */
        const fr = (ora() - 6) / 12, sx = X(0.06 + 0.88 * fr), sy = orizz - 24 - Math.sin(Math.PI * fr) * (orizz - alto - 90);
        const calda = Math.pow(1 - Math.sin(Math.PI * fr), 2) * 0.45;
        if (calda > 0.01) { const gw = ctx.createLinearGradient(0, alto, 0, orizz); gw.addColorStop(0, "rgba(255,170,90,0)"); gw.addColorStop(1, `rgba(255,170,90,${calda})`); ctx.fillStyle = gw; ctx.fillRect(0, alto, W, orizz - alto); }
        const gs = ctx.createRadialGradient(sx, sy, 10, sx, sy, 130); gs.addColorStop(0, "rgba(255,252,230,1)"); gs.addColorStop(0.18, "rgba(255,236,160,.85)"); gs.addColorStop(1, "rgba(255,225,130,0)"); ctx.fillStyle = gs; ctx.beginPath(); ctx.arc(sx, sy, 130, 0, 7); ctx.fill();
        ctx.fillStyle = "#fff8dc"; ctx.beginPath(); ctx.arc(sx, sy, 22, 0, 7); ctx.fill();
        /* nuvole con il sotto in ombra (non si sovrappongono mai) */
        muoviNuvole(nuvole, dt, W, alto + 34, Math.max(alto + 50, piano - 30), 102, 46);
        nuvole.forEach((n, i) => { const a = 112 * n.s, b = 59 * n.s; ctx.drawImage(nubi[i], n.x - a, n.y - b, a * 2, b * 2); });
        pezzo(ctx, terra, 0, cima, W, base - cima + 2);
        /* riflesso del sole e luccichii che si muovono */
        const fondo = base - R * 0.16;
        for (let i = 0; i < 26; i++) { const u = i / 26, y = orizz + 3 + u * (fondo - orizz), w = (10 + u * 60) * (0.5 + 0.5 * Math.sin(t * 1.6 + i * 2.1)); ctx.fillStyle = `rgba(255,248,215,${0.55 - u * 0.35})`; ctx.fillRect(sx - w / 2 + Math.sin(t * 0.7 + i * 1.7) * 8 * u, y, w, 1 + u * 1.5); }
        ctx.fillStyle = "rgba(255,255,255,.7)"; for (let i = 0; i < 60; i++) { const u = ((i * 61) % 100) / 100, x = (i * 137 + t * (4 + u * 10)) % (W + 20) - 10, y = orizz + 6 + Math.pow(u, 1.3) * (fondo - orizz - 10); if (Math.sin(t * 2.2 + i * 1.3) > 0.75) ctx.fillRect(x, y, (2 + u * 8) * k, 1 + u); }
        /* mulino: le pale girano */
        const m = mulino; ctx.save(); ctx.translate(m.x, m.y); ctx.rotate(t * 0.6);
        for (let i = 0; i < 8; i++) { ctx.rotate(Math.PI / 4); ctx.strokeStyle = "#6b4a2a"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(m.r, 0); ctx.stroke(); ctx.fillStyle = "rgba(250,248,240,.95)"; ctx.beginPath(); ctx.moveTo(m.r * 0.25, 0); ctx.lineTo(m.r, 0); ctx.lineTo(m.r * 0.85, m.r * 0.22); ctx.lineTo(m.r * 0.3, m.r * 0.1); ctx.closePath(); ctx.fill(); }
        ctx.restore(); ctx.fillStyle = "#4a3a2a"; ctx.beginPath(); ctx.arc(m.x, m.y, 2.5 * k, 0, 7); ctx.fill();
        /* barche su due corsie diverse */
        barche.forEach(b => { b.x += b.v * dt; if (b.x > W + 120) b.x = -120; barca(ctx, b, t); });
        /* gabbiani, ognuno sulla sua quota */
        gabbiani.forEach(g => { g.x += g.d * g.v * dt; if (g.x > W + 30) g.x = -30; if (g.x < -30) g.x = W + 30; const ali = Math.sin(t * 5 + g.f) * 5 * k, y = g.y + Math.sin(t * 0.8 + g.f) * 6;
          ctx.strokeStyle = "rgba(60,70,90,.85)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(g.x - 11 * k, y - ali); ctx.quadraticCurveTo(g.x - 5 * k, y - 6 * k, g.x, y); ctx.quadraticCurveTo(g.x + 5 * k, y - 6 * k, g.x + 11 * k, y - ali); ctx.stroke(); });
        /* schiuma sulla riva */
        ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 2; ctx.beginPath(); for (let x = -10; x <= W + 10; x += 6) { const y = yG(x) - 2 - (1 + Math.sin(t * 1.1 + x / 60)) * 2.5; x === -10 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
        pezzo(ctx, primo, 0, riva, W, H - riva);
        /* ulivi */
        ulivi.forEach(u => { const { m } = u, x0 = u.x - m.ox, y0 = u.y - m.oy, s = Math.sin(t * 0.9 + u.f);
          ctx.drawImage(m.tr, x0, y0, m.cw, m.ch); ctx.drawImage(m.ve, x0 + s * 1.3, y0, m.cw, m.ch);
          ctx.globalAlpha = 0.8 + 0.2 * Math.sin(t * 2.1 + u.f); ctx.drawImage(m.ar, x0 + s * 2.2, y0 + Math.sin(t * 1.7 + u.f) * 0.6, m.cw, m.ch); ctx.globalAlpha = 1; });
        meridiana(ctx);
        tempio(ctx, T.canvas);
      }
    };

    /* ---------- LO STESSO PAESAGGIO DI NOTTE ---------- */
    function notturno() {
      const fondo = base - R * 0.16;
      /* fase reale della Luna: 0 nuova, 0,5 piena; nell'emisfero nord crescendo è illuminata a destra */
      const fase = 0.5, lit = (1 - Math.cos(fase * 2 * Math.PI)) / 2;
      const rl = piccolo ? 17 : 27, lx = piccolo ? X(0.9) : X(0.87), ly = alto + (piccolo ? 30 : 52), luna = globo("Luna", rl, 0.3); luna.aggiorna(0.2, Math.sin(fase * 2 * Math.PI), 0, -Math.cos(fase * 2 * Math.PI));
      const alone = bagliore(rl * 6, "190,210,255", 0.18 + 0.3 * lit), stella = bagliore(8, "255,250,232", 1), fuoco = bagliore(piccolo ? 90 : 170, "255,150,60", 0.5), lampada = bagliore(13 * k, "255,190,95", 0.75);
      /* cielo: blu profondo, chiarore all'orizzonte, Via Lattea e stelle */
      const nw = 160, nh = Math.max(50, Math.round(160 * orizz / W)), neb = nuovaTela(); neb.width = nw; neb.height = nh; { const q = neb.getContext("2d"), im = q.createImageData(nw, nh), s = 5 / Math.max(nw, nh), o = rnd(0, 40);
        for (let j = 0; j < nh; j++) for (let i = 0; i < nw; i++) { const d = (i / nw - 0.2 - (1 - j / nh) * 0.55) / 0.15, n = nuvolaR(i * s * 1.6 + o, j * s * 1.6, 2, 5), v = Math.exp(-d * d) * (0.25 + n * 1.1), p = (j * nw + i) * 4; im.data[p] = 205; im.data[p + 1] = 208; im.data[p + 2] = 255; im.data[p + 3] = Math.max(0, v - 0.18) * 105; } q.putImageData(im, 0, 0); }
      const [notteC, c] = tela(W, H); { let g = c.createLinearGradient(0, alto - 40, 0, orizz); g.addColorStop(0, "#050b22"); g.addColorStop(0.5, "#0e1c48"); g.addColorStop(0.85, "#243a72"); g.addColorStop(1, "#4a608f"); c.fillStyle = g; c.fillRect(0, 0, W, orizz + 2); c.imageSmoothingQuality = "high"; c.drawImage(neb, 0, 0, W, orizz);
        for (let i = 0; i < W * orizz / 300; i++) { const m = Math.pow(Math.random(), 6), y = rnd(alto - 60, orizz); c.fillStyle = `rgba(${scegli(["255,255,255", "205,220,255", "255,238,210"])},${(0.25 + m * 0.7) * (1 - 0.75 * Math.pow(y / orizz, 6))})`; c.beginPath(); c.arc(rnd(0, W), y, 0.4 + m, 0, 7); c.fill(); } }
      const vive = Array.from({ length: piccolo ? 18 : 40 }, () => [rnd(0, W), rnd(alto, orizz - 50), rnd(2, 4.2), rnd(0, 6), rnd(0.7, 2)]);
      /* il paesaggio del giorno, tinto dalla luce della Luna */
      tingi(terra, q => { const g = q.createLinearGradient(0, orizz - R * 0.35, 0, base); g.addColorStop(0, "#5a6fa6"); g.addColorStop(0.5, "#40568f"); g.addColorStop(1, "#33477c"); return g; }, W, H);
      tingi(primo, "#4a5684", W, H); ulivi.forEach(u => { tingi(u.m.tr, "#4d5782", u.m.cw, u.m.ch); tingi(u.m.ve, "#40558a", u.m.cw, u.m.ch); tingi(u.m.ar, "#8fa6d6", u.m.cw, u.m.ch); });
      luci.forEach(([x, y, w, h]) => { p.fillStyle = "#ffd58a"; p.fillRect(x, y, w, h); p.globalCompositeOperation = "lighter"; p.drawImage(lampada, x + w / 2 - 13 * k, y + h / 2 - 13 * k, 26 * k, 26 * k); p.globalCompositeOperation = "source-over"; });
      /* lucerne dentro il tempietto sul promontorio */
      p.save(); p.globalCompositeOperation = "lighter"; { const gt = bagliore(tw * 0.55, "255,170,80", 0.55); p.beginPath(); p.rect(tx - tw * 0.47, tb - tw * 0.5, tw * 0.94, tw * 0.41); p.clip(); p.drawImage(gt, tx - tw * 0.55, tb - tw * 0.72, tw * 1.1, tw * 1.1); } p.restore();
      const [oro, po] = tela(W, H); meridiana(po); tingi(oro, "#5c668f", W, H);
      const scafi = barche.map((b, i) => { const s = b.s, [cv, q] = tela(150 * s, 90 * s); q.translate(95 * s, 68 * s); barca(q, { x: 0, y: 0, s, vela: b.vela }, 0); tingi(cv, "#7686b4", 150 * s, 90 * s); return cv; });
      /* tempio in primo piano: freddo in alto, e una copia calda visibile solo vicino ai bracieri */
      const br = (piccolo ? [zona.x0 + 8, zona.x1 - 8] : [zona.x0 + 14, zona.x1 - 14]).map((x, i) => ({ x, y: T.sb + 3, h: (piccolo ? 46 : 78), f: i * 2.7 }));
      const [caldo, qc] = tela(W, H); qc.drawImage(T.canvas, 0, 0, W, H); tingi(caldo, "#ffb469", W, H); { const [m, qm] = tela(W, H), rr = Math.min(R0 * 0.78, piccolo ? 260 : 430); br.forEach(b => { const g = qm.createRadialGradient(b.x, b.y - b.h, 4, b.x, b.y - b.h, rr); g.addColorStop(0, "rgba(0,0,0,.85)"); g.addColorStop(0.3, "rgba(0,0,0,.52)"); g.addColorStop(0.65, "rgba(0,0,0,.18)"); g.addColorStop(1, "rgba(0,0,0,0)"); qm.fillStyle = g; qm.fillRect(0, 0, W, H); }); qc.globalCompositeOperation = "destination-in"; qc.drawImage(m, 0, 0, W, H); }
      tingi(T.canvas, q => { const g = q.createLinearGradient(0, 54, 0, H); g.addColorStop(0, "#8394c2"); g.addColorStop(0.5, "#5d6fa3"); g.addColorStop(1, "#52608f"); return g; }, W, H);
      function braciere(ctx, b, t) {
        const { x, y, h } = b, w = h * 0.34, cy = y - h * 0.72; ctx.lineCap = "round"; ctx.strokeStyle = "#1d1510"; ctx.lineWidth = h * 0.05; [[-0.8, -0.95], [0, 0.05], [0.8, 0.95]].forEach(([a, c]) => { ctx.beginPath(); ctx.moveTo(x + a * w * 0.6, cy); ctx.quadraticCurveTo(x + a * w * 0.25, y - h * 0.3, x + c * w * 0.85, y); ctx.stroke(); }); ctx.lineWidth = h * 0.025; ctx.beginPath(); ctx.ellipse(x, y - h * 0.3, w * 0.36, h * 0.03, 0, 0, 7); ctx.stroke(); ctx.lineCap = "butt";
        /* fiamme: tre lingue che si muovono, dal rosso al giallo chiaro */
        ctx.save(); ctx.globalCompositeOperation = "lighter"; [[1, 0.62, "rgba(255,84,16,.55)"], [0.72, 0.46, "rgba(255,150,36,.7)"], [0.42, 0.29, "rgba(255,226,140,.9)"]].forEach(([lw, lh, c], i) => { for (let j = -1; j <= 1; j++) { const o = Math.sin(t * (6 + i) + b.f + j * 2.1), hh = h * lh * (j ? 0.68 : 1) * (0.88 + 0.14 * Math.sin(t * 9 + j * 3 + b.f + i)), bx = x + j * w * 0.34 * lw, ww = w * 0.42 * lw; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(bx - ww, cy - 1); ctx.bezierCurveTo(bx - ww * 1.1, cy - hh * 0.4, bx - ww * 0.2 + o * ww * 0.3, cy - hh * 0.6, bx + o * ww * 0.55, cy - hh); ctx.bezierCurveTo(bx + ww * 0.35 + o * ww * 0.3, cy - hh * 0.6, bx + ww * 1.1, cy - hh * 0.4, bx + ww, cy - 1); ctx.fill(); } });
        for (let i = 0; i < 6; i++) { const u = (t * 0.45 + i * 0.37 + b.f) % 1; ctx.fillStyle = `rgba(255,170,70,${(1 - u) * 0.8})`; ctx.fillRect(x + Math.sin(i * 5 + t * 1.4) * w * (0.3 + u), cy - h * (0.35 + u * 1.5), 1.4, 1.4); } ctx.restore();
        const g = ctx.createLinearGradient(x - w, 0, x + w, 0); g.addColorStop(0, "#5a3a1e"); g.addColorStop(0.5, "#3a2414"); g.addColorStop(1, "#150d08"); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w, cy - 2); ctx.quadraticCurveTo(x - w * 0.8, cy + h * 0.16, x, cy + h * 0.16); ctx.quadraticCurveTo(x + w * 0.8, cy + h * 0.16, x + w, cy - 2); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#c98a45"; ctx.fillRect(x - w * 1.06, cy - 3, w * 2.12, 2.2);
      }
      /* costellazioni: nascono solo dove non ci sono titoli, riquadri, Luna o altre costellazioni */
      const figure = []; let prossima = 0.2, cade = rnd(4, 8), scia = null; const tetto = Math.min(orizz - R * 0.24, tb - tw * 0.88, mulino.y - mulino.r), GR = "'Times New Roman','Libro Serif',Times,serif";
      function nasce() {
        const cs = COSTELLAZIONI.filter(c => !figure.some(a => a.c === c)); if (!cs.length) return; const cc = scegli(cs);
        for (let k = 0; k < 220; k++) { const s = (piccolo ? 118 : 200) * (1 - k / 220 * (piccolo ? 0.35 : 0.55)), m = piccolo ? 6 : 12, x = rnd(zona.x0 + m, zona.x1 - s - m), y = rnd(alto + 14, tetto - s * 0.8 - 46); if (y < alto + 10 || x < zona.x0) continue;
          const b = { f: "r", x: x + s / 2, y: y + s * 0.4 + 20, hw: Math.max(s / 2, 52) + 6, hh: s * 0.4 + 25 }; if (V.fissi.some(f => contatto(b, f)) || figure.some(f => contatto(b, f.b)) || contatto(b, { f: "c", x: lx, y: ly, r: rl + 14 })) continue;
          figure.push({ c: cc, x, y, s, b, vita: 0, g: cc.s.map(() => rnd(0.75, 1.35)) }); return; }
      }
      return {
        scura: true, alto,
        disegna(ctx, t, dt) {
          pezzo(ctx, notteC, 0, 0, W, orizz + 2);
          vive.forEach(([x, y, r, f, v]) => { ctx.globalAlpha = 0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(t * v + f), 2); ctx.drawImage(stella, x - r, y - r, r * 2, r * 2); }); ctx.globalAlpha = 1;
          ctx.drawImage(alone, lx - rl * 6, ly - rl * 6, rl * 12, rl * 12); lunaVera(ctx, lx, ly, rl);
          /* stella cadente, ogni tanto */
          cade -= dt; if (cade <= 0) { cade = rnd(7, 14); scia = { x: rnd(X(0.3), X(0.95)), y: rnd(alto + 10, alto + R0 * 0.3), v: 0 }; }
          if (scia) { scia.v += dt; const u = scia.v / 0.9; if (u >= 1) scia = null; else { const hx = scia.x - u * 170, hy = scia.y + u * 80, g = ctx.createLinearGradient(hx, hy, hx + 72, hy - 34); g.addColorStop(0, `rgba(255,255,245,${Math.sin(u * Math.PI)})`); g.addColorStop(1, "rgba(200,215,255,0)"); ctx.strokeStyle = g; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + 72, hy - 34); ctx.stroke(); } }
          prossima -= dt; if (prossima <= 0 && figure.length < (piccolo ? 2 : 5)) { prossima = rnd(0.8, 2); nasce(); }
          for (let i = figure.length - 1; i >= 0; i--) {
            const a = figure[i], ys = 0.8; a.vita += dt; if (a.vita > 15) { figure.splice(i, 1); continue; } if (a.vita < 13 && V.fissi.concat(V.schede || []).some(f => contatto(a.b, f))) a.vita = Math.max(13, 15 - Math.min(2, a.vita * 2));
            const al = a.vita > 13 ? 1 - (a.vita - 13) / 2 : 1, prog = Math.min(1, a.vita / 3.2), Q = a.c.s.map(([x, y]) => [a.x + x * a.s, a.y + y * a.s * ys]);
            ctx.strokeStyle = `rgba(190,208,255,${0.5 * al})`; ctx.lineWidth = 1.1; a.c.l.forEach(([i0, i1], j) => { const u = Math.max(0, Math.min(1, prog * a.c.l.length - j)); if (!u) return; const [x0, y0] = Q[i0], [x1, y1] = Q[i1], d = Math.hypot(x1 - x0, y1 - y0), m = Math.min(6, d * 0.3) / d; ctx.beginPath(); ctx.moveTo(x0 + (x1 - x0) * m, y0 + (y1 - y0) * m); ctx.lineTo(x0 + (x1 - x0) * Math.max(m, u * (1 - m)), y0 + (y1 - y0) * Math.max(m, u * (1 - m))); ctx.stroke(); });
            Q.forEach(([x, y], j) => { const r = 7.5 * a.g[j] * (0.92 + 0.08 * Math.sin(t * 3 + j * 2)); ctx.globalAlpha = al * Math.min(1, a.vita * 1.5); ctx.drawImage(stella, x - r, y - r, r * 2, r * 2); }); ctx.globalAlpha = 1;
            const na = Math.max(0, Math.min(1, a.vita - 2.4)) * al, yn = a.y + a.s * ys; ctx.textAlign = "center"; ctx.fillStyle = `rgba(240,212,140,${na})`; ctx.font = `italic ${piccolo ? 15 : 19}px ${GR}`; ctx.fillText(a.c.gr, a.x + a.s / 2, yn + 24);
            ctx.fillStyle = `rgba(205,215,240,${na * 0.9})`; ctx.font = `${piccolo ? 10.5 : 12}px ${SERIF}`; ctx.fillText(a.c.la.toUpperCase().split("").join("\u2009"), a.x + a.s / 2, yn + 40);
          }
          pezzo(ctx, terra, 0, cima, W, base - cima + 2);
          /* scia della Luna e luci delle case sul mare */
          for (let i = 0; i < 30; i++) { const u = i / 30, y = orizz + 2 + u * (fondo - orizz), w = (8 + u * 74) * (0.45 + 0.55 * Math.sin(t * 1.5 + i * 2.1)); if (w > 0) { ctx.fillStyle = `rgba(214,226,255,${(0.28 + 0.4 * lit) * (1 - u * 0.5)})`; ctx.fillRect(lx - w / 2 + Math.sin(t * 0.7 + i * 1.7) * 9 * u, y, w, 1 + u * 1.3); } }
          luci.forEach(([x, , w], i) => { if (i % 3) return; for (let j = 0; j < 4; j++) { const y = yV + 4 + j * 4 * k, a = 0.28 * (1 - j / 4) * (0.6 + 0.4 * Math.sin(t * 2 + i + j)); ctx.fillStyle = `rgba(255,200,110,${a})`; ctx.fillRect(x + Math.sin(t * 1.3 + i + j * 1.4) * 2, y, w * 1.6, 1.3); } });
          const m = mulino; ctx.save(); ctx.translate(m.x, m.y); ctx.rotate(t * 0.25); for (let i = 0; i < 8; i++) { ctx.rotate(Math.PI / 4); ctx.strokeStyle = "#241f2c"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(m.r, 0); ctx.stroke(); ctx.fillStyle = "#7f8db8"; ctx.beginPath(); ctx.moveTo(m.r * 0.25, 0); ctx.lineTo(m.r, 0); ctx.lineTo(m.r * 0.85, m.r * 0.22); ctx.lineTo(m.r * 0.3, m.r * 0.1); ctx.closePath(); ctx.fill(); } ctx.restore();
          /* barche; quella da pesca ha la lampara accesa */
          barche.forEach((b, i) => { b.x += b.v * 0.6 * dt; if (b.x > W + 120) b.x = -120; const s = b.s, y = b.y + Math.sin(t * 1.3 + b.x * 0.05) * 1.2 * s; ctx.drawImage(scafi[i], b.x - 95 * s, y - 68 * s, 150 * s, 90 * s); if (!b.vela) { const a = 0.85 + 0.15 * Math.sin(t * 7), r = 30 * s * a; ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.drawImage(lampada, b.x + 22 * s - r, y - 30 * s - r, r * 2, r * 2); ctx.restore(); ctx.fillStyle = "#fff0c4"; ctx.beginPath(); ctx.arc(b.x + 22 * s, y - 30 * s, 2 * s, 0, 7); ctx.fill(); for (let j = 0; j < 5; j++) { const w = (9 - j) * s * (0.7 + 0.3 * Math.sin(t * 3 + j)); ctx.fillStyle = `rgba(255,205,120,${0.5 - j * 0.09})`; ctx.fillRect(b.x + 22 * s - w / 2 + Math.sin(t * 2 + j) * 2, y + (13 + j * 4) * s, w, 1.3); } } });
          ctx.strokeStyle = "rgba(205,220,255,.38)"; ctx.lineWidth = 1.6; ctx.beginPath(); for (let x = -10; x <= W + 10; x += 6) { const y = yG(x) - 2 - (1 + Math.sin(t * 1.1 + x / 60)) * 2.5; x === -10 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
          pezzo(ctx, primo, 0, riva, W, H - riva);
          ulivi.forEach(u => { const o = u.m, x0 = u.x - o.ox, y0 = u.y - o.oy, s = Math.sin(t * 0.9 + u.f); ctx.drawImage(o.tr, x0, y0, o.cw, o.ch); ctx.drawImage(o.ve, x0 + s * 1.3, y0, o.cw, o.ch); ctx.globalAlpha = 0.75 + 0.25 * Math.sin(t * 2.1 + u.f); ctx.drawImage(o.ar, x0 + s * 2.2, y0 + Math.sin(t * 1.7 + u.f) * 0.6, o.cw, o.ch); ctx.globalAlpha = 1; });
          pezzo(ctx, oro, md.x - md.rx * 1.1, md.y - md.ry * 1.2, md.rx * 2.2, base - md.y + md.ry * 1.2); tempio(ctx, T.canvas);
          const trema = 0.84 + 0.1 * Math.sin(t * 7.3) * Math.sin(t * 3.1) + 0.06 * Math.sin(t * 13); ctx.globalAlpha = trema; tempio(ctx, caldo); ctx.globalAlpha = 1;
          br.forEach(b => { const r = fuoco.w / 2 * (0.95 + 0.08 * Math.sin(t * 6 + b.f)); ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = trema; ctx.drawImage(fuoco, b.x - r, b.y - b.h * 0.95 - r, r * 2, r * 2); ctx.restore(); braciere(ctx, b, t); });
        }
      };
    }
  }

  /* ------------------------------------------------------------------ */
  /* CLASSICO, GIORNO E NOTTE (01/01/2027): paesaggio dell'Egeo costruito in 3D e calcolato con la luce vera (Blender, sorgenti in strumenti/sfondi3d).
     Nel sito arrivano solo le immagini, a strati (img/sfondi/classico): mare · terra (promontorio, isola, riva, meridiana) · ulivi · tempio; una serie per schermi larghi e una per telefoni.
     Qui si muovono: nuvole, onde e luccichii, barche, gabbiani, pale del mulino, chiome degli ulivi, ombra della meridiana (ORA REALE).
     Se le immagini non arrivano resta il disegno a mano di classico(). */
  const IMMAGINI = {}, USO = {};
  /* Telefoni (larghezza sotto i 600 punti): immagini alleggerite in img/sfondi/m, circa 2,2 punti per punto dello schermo (strumenti/sfondi3d/immagini_telefono.py). I nomi in LEGGERE ce l'hanno */
  const LEGGERE = new Set("applicate/scheda-mob tred/valle2-mob tred/n-valle2-mob linguistico/berlino-giorno-mob linguistico/berlino-notte-mob linguistico/londra-giorno-mob linguistico/londra-notte-mob linguistico/parigi-giorno-mob linguistico/parigi-notte-mob linguistico/pezzi-giorno-mob linguistico/pezzi-notte-mob classico/terra3-mob classico/n-terra3-mob classico/tempio2-mob classico/n-tempio2-mob classico/n-fuoco2-mob classico/mare3-mob classico/n-mare3-mob classico/ulivo02-mob classico/ulivo12-mob classico/n-ulivo02-mob classico/n-ulivo12-mob classico/caicco2 classico/n-caicco2 classico/vela2 classico/n-vela2 classico/pale2 classico/n-pale2 comuni/gabbiano2 logistica/porto-mob logistica/n-porto-mob logistica/pezzi logistica/n-pezzi navale/carta2-mob navale/porta4 navale/n-porta4 navale/traghetto3 navale/n-traghetto3 navale/rimorchiatore2 navale/n-peschereccio2 navale/vela2 navale/faro2 navale/costa2 scientifico/cielo-mob trasporti/mezzi-mob trasporti/n-mezzi-mob trasporti/strada-mob trasporti/n-strada-mob trasporti/ferrovia-mob trasporti/n-ferrovia-mob scientifico/p-tutte".split(" ")), telefono = () => Math.min(innerWidth, screen.width || innerWidth) < 600 && innerWidth < 600;
  function carica(nome, cartella) { nome = (cartella || "classico") + "/" + nome; if (telefono() && LEGGERE.has(nome)) nome = "m/" + nome;
    const via = `img/sfondi/${nome}.webp?v=4`, classica = () => new Promise((ok, no) => { const i = new Image(); i.decoding = "async"; i.onload = () => (i.decode ? i.decode().catch(() => 0) : Promise.resolve()).then(() => ok(i)); i.onerror = () => { delete IMMAGINI[nome]; no(new Error(nome)); }; i.src = via; });
    /* createImageBitmap decodifica fuori dal flusso principale e l'immagine resta pronta: il primo disegno non si ferma. Le superfici dei pianeti vanno alla scheda grafica così come sono, senza conversioni */
    const rapida = window.createImageBitmap && location.protocol !== "file:", sup = /scientifico\/p-/.test(nome) ? { premultiplyAlpha: "none", colorSpaceConversion: "none" } : undefined;
    USO[nome] = Math.max(USO[nome] || 0, epoca); return IMMAGINI[nome] || (IMMAGINI[nome] = rapida ? fetch(via).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => sup ? createImageBitmap(b, sup) : createImageBitmap(b)).catch(classica) : classica()); }
  /* immagini di ogni scena (g giorno, n notte; m telefono, d computer): si chiedono appena si tocca il pulsante, prima ancora di cambiare pagina. Se un nome manca qui la scena lo carica comunque da sé */
  const ELENCO = { "scientifico": { gm: "comuni:grana", nm: "scientifico:cielo-mob", gd: "comuni:grana", nd: "scientifico:cielo-desk" }, "scienze-applicate": { gm: "applicate:scheda-mob", nm: "", gd: "applicate:scheda-desk", nd: "" }, "tred": { gm: "tred:foglie60,rotore,valle2-mob", nm: "comuni:luna;tred:foglie60,n-valle2-mob,rotore", gd: "tred:foglie60,rotore,valle2-desk", nd: "comuni:luna;tred:foglie60,n-valle2-desk,rotore" }, "linguistico": { gm: "linguistico:berlino-giorno-mob,londra-giorno-mob,parigi-giorno-mob,pezzi-giorno-mob", nm: "comuni:luna;linguistico:berlino-notte-mob,londra-notte-mob,parigi-notte-mob,pezzi-notte-mob", gd: "linguistico:berlino-giorno-desk,londra-giorno-desk,parigi-giorno-desk,pezzi-giorno-desk", nd: "comuni:luna;linguistico:berlino-notte-desk,londra-notte-desk,parigi-notte-desk,pezzi-notte-desk" }, "classico": { gm: "classico:caicco2,mare3-mob,pale2,tempio2-mob,terra3-mob,ulivo02-mob,ulivo12-mob,vela2;comuni:gabbiano2", nm: "classico:n-caicco2,n-fuoco2-mob,n-mare3-mob,n-pale2,n-tempio2-mob,n-terra3-mob,n-ulivo02-mob,n-ulivo12-mob,n-vela2;comuni:luna", gd: "classico:caicco2,mare3-desk,pale2,tempio2-desk,terra3-desk,ulivo02-desk,ulivo12-desk,vela2;comuni:gabbiano2", nd: "classico:n-caicco2,n-fuoco2-desk,n-mare3-desk,n-pale2,n-tempio2-desk,n-terra3-desk,n-ulivo02-desk,n-ulivo12-desk,n-vela2;comuni:luna" }, "artistico": { gm: "artistico:assorbita-mob,carta,ombre-mob,riflessi-mob,vernice-mob", nm: "artistico:assorbita-mob,carta-notte,ombre-mob,riflessi-mob,vernice-mob", gd: "artistico:assorbita-desk,carta,ombre-desk,riflessi-desk,vernice-desk", nd: "artistico:assorbita-desk,carta-notte,ombre-desk,riflessi-desk,vernice-desk" }, "trasporti": { gm: "trasporti:citta-mob,ferrovia-mob,mezzi-mob,strada-mob", nm: "comuni:luna;trasporti:n-citta-mob,n-ferrovia-mob,n-mezzi-mob,n-strada-mob", gd: "trasporti:citta-desk,ferrovia-desk,mezzi-desk,strada-desk", nd: "comuni:luna;trasporti:n-citta-desk,n-ferrovia-desk,n-mezzi-desk,n-strada-desk" }, "logistica": { gm: "logistica:pezzi,porto-mob", nm: "comuni:luna;logistica:n-pezzi,n-porto-mob", gd: "logistica:pezzi,porto-desk", nd: "comuni:luna;logistica:n-pezzi,n-porto-desk" }, "navale": { gm: "comuni:gabbiano2;navale:carta2-mob,porta4,rimorchiatore2,traghetto3,vela2", nm: "comuni:luna;navale:costa2,faro2,n-boa2,n-peschereccio2,n-porta4,n-traghetto3,via-mob", gd: "comuni:gabbiano2;navale:carta2-desk,porta4,rimorchiatore2,traghetto3,vela2", nd: "comuni:luna;navale:costa2,faro2,n-boa2,n-peschereccio2,n-porta4,n-traghetto3,via-desk" } };
  function anticipa(nome, calda) { epoca++; try { anticipa_(nome, calda); } finally { epoca--; } }
  function anticipa_(nome, calda) { void calda; const e = ELENCO[nome]; if (!e || (navigator.connection && navigator.connection.saveData)) return; if (nome === "scientifico") try { eNotte() ? pianetiGL() && location.protocol !== "file:" && mappePianeti().catch(() => 0) : molecoleGL(); } catch (x) { void x; } if (nome === "navale") try { const M = mareGL(); if (M) { M.prepara(eNotte()); if (!eNotte()) compassoGL(); } } catch (x) { void x; } if (nome === "scienze-applicate" && eNotte()) try { motore3D(); } catch (x) { void x; } const v = e[(eNotte() ? "n" : "g") + (innerWidth / innerHeight < 0.8 ? "m" : "d")]; if (v) v.split(";").forEach(g => { const [c, n] = g.split(":"); n.split(",").forEach(x => { if (c !== "scientifico" || location.protocol !== "file:" || x[0] !== "p") carica(x, c).catch(() => 0); }); }); }
  /* ------------------------------------------------------------------ */
  /* LUNA VERA (02/01/2027, richiesta del docente): la faccia visibile ricavata da una mappa reale (img/sfondi/comuni/luna.webp, dati NASA), sempre piena.
     Uso: lunaVera(ctx, x, y, raggio) */
  let LUNA = null;
  function lunaVera(ctx, x, y, r) {
    if (!LUNA) { LUNA = {}; carica("luna", "comuni").then(im => { LUNA.img = im; }, () => 0); }
    if (LUNA.img) ctx.drawImage(LUNA.img, x - r, y - r, r * 2, r * 2);
  }

  /* GABBIANO (02/01/2027), comune a Classico e Conduzione del mezzo navale: modellato in Blender penna per penna. Atlante 14 x 7: posa 0 planata, 1-32 prima battuta (ampiezza che cresce), 33-64 battuta piena (si ripete), 65-96 ultima battuta (si smorza nella planata).
     Il corpo sale e scende già nelle pose; qui si aggiunge la quota: si guadagna battendo le ali, si perde planando */
  const GB = { w: 164, h: 251, cx: 92, cy: 127, L: 145, n: 32 };
  function gabbianoVero(ctx, g, dt) {
    if (!GB.chiesto) { GB.chiesto = true; carica("gabbiano2", "comuni").then(im => { GB.im = im; }, () => 0); } const im = GB.im; if (!im) return; if (g.p === undefined) { g.stadio = 1; g.p = rnd(0, GB.n); g.colpi = Math.round(rnd(1, 4)); g.fermo = 0; g.q = rnd(-4, 4); g.vq = 0; }
    const ritmo = 1.22 - g.s * 0.14;                                                                     // battiti al secondo: i più vicini, che sembrano più grandi, appena più lenti
    if (g.fermo > 0) g.fermo -= dt; else { g.p += dt * GB.n * ritmo; if (g.p >= GB.n) { g.p -= GB.n; if (g.stadio === 2) { g.stadio = -1; g.fermo = rnd(2.5, 6.5); g.p = 0; } else if (g.stadio === 0) g.stadio = --g.colpi > 0 ? 1 : 2; else if (g.stadio === 1 && --g.colpi <= 0) g.stadio = 2; } }
    if (g.stadio === -1 && g.fermo <= 0) { g.stadio = 0; g.colpi = Math.round(rnd(3, 7)); }
    const batte = g.stadio >= 0, n = batte ? 1 + g.stadio * GB.n + Math.min(GB.n - 1, Math.floor(g.p)) : 0, voglio = (batte ? -3.4 : 2.6) * g.s - g.q * 0.10; g.vq += (voglio - g.vq) * Math.min(1, dt * 1.1); g.q += g.vq * dt;
    const s = 26 * g.s / GB.L, R = im.width / (GB.w * 14); ctx.save(); ctx.translate(g.x, g.y + g.q); ctx.scale(g.d, 1); ctx.rotate(Math.max(-0.16, Math.min(0.16, g.vq / g.s * 0.035))); if (g.velo) ctx.globalAlpha = g.velo; ctx.drawImage(im, n % 14 * GB.w * R, (n / 14 | 0) * GB.h * R, GB.w * R, GB.h * R, -GB.cx * s, -GB.cy * s, GB.w * s, GB.h * s); ctx.restore(); }

  const EGEO = {"cielo":["#3474b8","#4a89c8","#68a1d6","#88b8e0","#a8cce6","#c4dbe8","#d9e3e4","#e6e3d8"],"desk":{"w":2000,"h":1188,"hor":0.535,"alto":0.2311,"hub":[0.78044,0.36702],"hub_r":0.02585,"mer":{"centro":[0.5,0.84698],"ore":[[0.43561,0.84698],[0.4355,0.84202],[0.43603,0.83709],[0.43717,0.83231],[0.43888,0.82775],[0.44105,0.82348],[0.44362,0.81956],[0.44648,0.81599],[0.44955,0.81278],[0.45277,0.80992],[0.45607,0.8074],[0.45941,0.80518],[0.46275,0.80324],[0.46607,0.80156],[0.46936,0.8001],[0.47261,0.79885],[0.47581,0.79778],[0.47896,0.79687],[0.48206,0.79612],[0.48512,0.79551],[0.48814,0.79501],[0.49113,0.79464],[0.4941,0.79438],[0.49706,0.79422],[0.5,0.79417],[0.50294,0.79422],[0.5059,0.79438],[0.50887,0.79464],[0.51186,0.79501],[0.51488,0.79551],[0.51794,0.79612],[0.52104,0.79687],[0.52419,0.79778],[0.52739,0.79885],[0.53064,0.8001],[0.53393,0.80156],[0.53725,0.80324],[0.54059,0.80518],[0.54393,0.8074],[0.54723,0.80992],[0.55045,0.81278],[0.55352,0.81599],[0.55638,0.81956],[0.55895,0.82348],[0.56112,0.82775],[0.56283,0.83231],[0.56397,0.83709],[0.5645,0.84202],[0.56439,0.84698]]},"lato":0.245,"wt":2500,"ht":1484,"colonna":0.1805,"fiamma":0.088,"fuochi":[[0.19844,0.83737],[0.80156,0.83737]],"cresta":[0.4402,0.4426,0.4402,0.4354,0.433,0.4251,0.4215,0.4215,0.4161,0.4155,0.4149,0.3776,0.3482,0.3428,0.3367,0.3283,0.3385,0.3452,0.3542,0.3692,0.4119,0.4281,0.4378,0.448,0.436,0.4299,0.436,0.4366,0.4269,0.4197,0.4203,0.4233,0.4438,0.4342,0.4173,0.4125,0.4119,0.4179,0.4317,0.4317,0.4408,0.4221,0.4095,0.4065,0.3933,0.3885,0.3548,0.3674,0.3728,0.3752,0.3746,0.3698,0.3752,0.3734,0.3728,0.3656,0.3656,0.3686,0.3776,0.3668],"mare":[0.53879,0.87673],"terra0":0.32772,"ulivi":[[0.08929,0.64281,0.3875,0.91401],[0.62179,0.64402,0.88,0.93145]],"barche":[{"w":0.03,"y":0.612,"v":5,"piede":0.886},{"w":0.088,"y":0.7,"v":9,"piede":0.815}]},"mob":{"w":900,"h":1950,"hor":0.545,"alto":0.1467,"hub":[0.77136,0.48223],"hub_r":0.01252,"mer":{"centro":[0.5,0.8093],"ore":[[0.39892,0.8093],[0.39883,0.80617],[0.39976,0.80306],[0.40165,0.80006],[0.40439,0.7972],[0.40788,0.79453],[0.41195,0.79207],[0.41647,0.78984],[0.42132,0.78784],[0.42637,0.78606],[0.43155,0.78449],[0.43678,0.78311],[0.44201,0.7819],[0.4472,0.78086],[0.45233,0.77995],[0.45739,0.77918],[0.46238,0.77851],[0.46728,0.77796],[0.47211,0.77749],[0.47687,0.77711],[0.48157,0.7768],[0.48622,0.77657],[0.49083,0.77641],[0.49542,0.77631],[0.5,0.77628],[0.50458,0.77631],[0.50917,0.77641],[0.51378,0.77657],[0.51843,0.7768],[0.52313,0.77711],[0.52789,0.77749],[0.53272,0.77796],[0.53762,0.77851],[0.54261,0.77918],[0.54767,0.77995],[0.5528,0.78086],[0.55799,0.7819],[0.56322,0.78311],[0.56845,0.78449],[0.57363,0.78606],[0.57868,0.78784],[0.58353,0.78984],[0.58805,0.79207],[0.59212,0.79453],[0.59561,0.7972],[0.59835,0.80006],[0.60024,0.80306],[0.60117,0.80617],[0.60108,0.8093]]},"lato":0.235,"wt":1125,"ht":2437,"colonna":0.1333,"fiamma":0.046,"fuochi":[[0.15897,0.88213],[0.84103,0.88213]],"cresta":[0.4914,0.4902,0.491,0.4902,0.4893,0.4889,0.4881,0.4881,0.4783,0.4664,0.4664,0.4512,0.4504,0.4487,0.4471,0.4426,0.4422,0.4467,0.4483,0.4504,0.4512,0.4586,0.4684,0.4971,0.5078,0.5062,0.5086,0.5107,0.5049,0.5025,0.5025,0.5045,0.5119,0.5094,0.5016,0.4979,0.4988,0.5037,0.4988,0.5041,0.5041,0.4938,0.4938,0.491,0.491,0.4779,0.4762,0.4762,0.4762,0.4737,0.4717,0.4684,0.4676,0.4696,0.4651,0.4635,0.4651,0.4639,0.4651,0.4676],"mare":[0.54594,0.83101],"terra0":0.44176,"ulivi":[[0.0,0.64684,0.42844,0.82199],[0.61867,0.68007,1.0,0.83757]],"barche":[{"w":0.085,"y":0.622,"v":5,"piede":0.886},{"w":0.24,"y":0.7,"v":9,"piede":0.815}]}};
  /* cielo di notte: stelle, Via Lattea, Luna con la fase reale, stelle cadenti e costellazioni del mito, che nascono solo dove c'è posto (limite = cima del paesaggio) */
  function cieloNotturno({ W, V, alto, orizz, x0, x1, limite, lx, ly, rl }) {
      const piccolo = W < 600, zona = { x0, x1 };
      const fase = 0.5, lit = (1 - Math.cos(fase * 2 * Math.PI)) / 2;
      const alone = bagliore(rl * 6, "190,210,255", 0.18 + 0.3 * lit), stella = bagliore(8, "255,250,232", 1);
      const notteC = tela(W, orizz + 4, c => { let g = c.createLinearGradient(0, alto - 40, 0, orizz); g.addColorStop(0, "#040817"); g.addColorStop(0.5, "#0a1434"); g.addColorStop(0.85, "#182b58"); g.addColorStop(1, "#2b4472"); c.fillStyle = g; c.fillRect(0, 0, W, orizz + 4); c.imageSmoothingQuality = "high"; if (BASI.nebulosa) c.drawImage(BASI.nebulosa, 0, 0, W, orizz);
        for (let i = 0; i < W * orizz / 300; i++) { const m = Math.pow(Math.random(), 6), y = rnd(alto - 60, orizz); c.fillStyle = `rgba(${scegli(["255,255,255", "205,220,255", "255,238,210"])},${(0.25 + m * 0.7) * (1 - 0.75 * Math.pow(y / orizz, 6))})`; c.beginPath(); c.arc(rnd(0, W), y, 0.4 + m, 0, 7); c.fill(); } });
      const vive = Array.from({ length: piccolo ? 18 : 40 }, () => [rnd(0, W), rnd(alto, orizz - 50), rnd(2, 4.2), rnd(0, 6), rnd(0.7, 2)]);
      /* costellazioni: nascono solo dove non ci sono titoli, riquadri, Luna o altre costellazioni */
      const figure = []; let prossima = 1.5, cade = rnd(4, 8), scia = null; const GR = "'Times New Roman','Libro Serif',Times,serif";
      function nasce() {
        const cs = COSTELLAZIONI.filter(c => !figure.some(a => a.c === c)); if (!cs.length) return; const cc = scegli(cs);
        for (let k = 0; k < 400; k++) { const s = (piccolo ? 118 : 200) * (1 - k / 400 * (piccolo ? 0.56 : 0.62)), m = piccolo ? 6 : 12, x = rnd(zona.x0 + m, zona.x1 - s - m), ya = alto + (piccolo ? 12 : 20), yb = limite(x + s / 2 - Math.max(s / 2, 60), x + s / 2 + Math.max(s / 2, 60)) - s * 0.8 - (piccolo ? 30 : 46), y = rnd(ya, yb); if (yb < ya) continue; if (y < alto + 10 || x < zona.x0) continue;
          const b = { f: "r", x: x + s / 2, y: y + s * 0.4 + (piccolo ? 13 : 20), hw: Math.max(s / 2, 52) + 6, hh: s * 0.4 + (piccolo ? 17 : 30) }; if (V.fissi.some(f => contatto(b, f)) || (V.schede || []).some(f => contatto(b, f)) || figure.some(f => contatto(b, f.b)) || contatto(b, { f: "c", x: lx, y: ly, r: rl + 14 })) continue;
          figure.push({ c: cc, x, y, s, b, vita: 0, g: cc.s.map(() => rnd(0.75, 1.35)) }); return; }
      }
      return { lit, disegna(ctx, t, dt) {
          ctx.drawImage(notteC, 0, 0, W, orizz + 4);
          vive.forEach(([x, y, r, f, v]) => { ctx.globalAlpha = 0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(t * v + f), 2); ctx.drawImage(stella, x - r, y - r, r * 2, r * 2); }); ctx.globalAlpha = 1;
          ctx.drawImage(alone, lx - rl * 6, ly - rl * 6, rl * 12, rl * 12); lunaVera(ctx, lx, ly, rl);
          /* stella cadente, ogni tanto */
          cade -= dt; if (cade <= 0) { cade = rnd(7, 14); scia = { x: rnd(W * 0.3, W * 0.9), y: rnd(alto + 10, alto + (orizz - alto) * 0.35), v: 0 }; }
          if (scia) { scia.v += dt; const u = scia.v / 0.9; if (u >= 1) scia = null; else { const hx = scia.x - u * 170, hy = scia.y + u * 80, g = ctx.createLinearGradient(hx, hy, hx + 72, hy - 34); g.addColorStop(0, `rgba(255,255,245,${Math.sin(u * Math.PI)})`); g.addColorStop(1, "rgba(200,215,255,0)"); ctx.strokeStyle = g; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + 72, hy - 34); ctx.stroke(); } }
          prossima -= dt; if (prossima <= 0 && figure.length < (piccolo ? 2 : 5)) { prossima = rnd(0.8, 2); nasce(); }
          for (let i = figure.length - 1; i >= 0; i--) {
            const a = figure[i], ys = 0.8; a.vita += dt; if (a.vita > 15) { figure.splice(i, 1); continue; } if (a.vita < 13 && V.fissi.concat(V.schede || []).some(f => contatto(a.b, f))) a.vita = Math.max(13, 15 - Math.min(2, a.vita * 2));
            const al = a.vita > 13 ? 1 - (a.vita - 13) / 2 : 1, prog = Math.min(1, a.vita / 3.2), Q = a.c.s.map(([x, y]) => [a.x + x * a.s, a.y + y * a.s * ys]);
            ctx.strokeStyle = `rgba(190,208,255,${0.5 * al})`; ctx.lineWidth = 1.1; a.c.l.forEach(([i0, i1], j) => { const u = Math.max(0, Math.min(1, prog * a.c.l.length - j)); if (!u) return; const [x0, y0] = Q[i0], [x1, y1] = Q[i1], d = Math.hypot(x1 - x0, y1 - y0), m = Math.min(6, d * 0.3) / d; ctx.beginPath(); ctx.moveTo(x0 + (x1 - x0) * m, y0 + (y1 - y0) * m); ctx.lineTo(x0 + (x1 - x0) * Math.max(m, u * (1 - m)), y0 + (y1 - y0) * Math.max(m, u * (1 - m))); ctx.stroke(); });
            Q.forEach(([x, y], j) => { const r = 7.5 * a.g[j] * (0.92 + 0.08 * Math.sin(t * 3 + j * 2)); ctx.globalAlpha = al * Math.min(1, a.vita * 1.5); ctx.drawImage(stella, x - r, y - r, r * 2, r * 2); }); ctx.globalAlpha = 1;
            const na = Math.max(0, Math.min(1, a.vita - 2.4)) * al, yn = a.y + a.s * ys; ctx.textAlign = "center"; ctx.fillStyle = `rgba(240,212,140,${na})`; ctx.font = `italic ${piccolo ? 15 : 19}px ${GR}`; ctx.fillText(a.c.gr, a.x + a.s / 2, yn + (piccolo ? 15 : 24));
            ctx.fillStyle = `rgba(205,215,240,${na * 0.9})`; ctx.font = `${piccolo ? 10.5 : 12}px ${SERIF}`; ctx.fillText(a.c.la.toUpperCase().split("").join("\u2009"), a.x + a.s / 2, yn + (piccolo ? 28 : 40));
          }
      } };
  }
  /* fuoco: scintille morbide sovrapposte, dal giallo chiaro al rosso, che salgono e si restringono */
  function fuoco(x, y, h) {
    const P = Array.from({ length: 80 }, () => ({ v: Math.random() })), C = [["255,214,120", 0.62], ["255,150,44", 0.55], ["255,86,16", 0.46], ["200,40,8", 0.30]].map(([a, f]) => bagliore(16, a, f)), nasci = p => { const a = (Math.random() + Math.random() - 1); p.a = a; p.d = rnd(0.45, 0.95) * (1 - Math.abs(a) * 0.45); p.f = rnd(0, 6.28); p.r = rnd(0.75, 1.2); }; P.forEach(nasci);
    return (ctx, t, dt) => { ctx.save(); ctx.globalCompositeOperation = "lighter"; P.forEach(p => { p.v += dt / p.d; if (p.v >= 1) { p.v = 0; nasci(p); } const v = p.v, s = C[v < 0.22 ? 0 : v < 0.48 ? 1 : v < 0.76 ? 2 : 3], r = h * 0.27 * p.r * (1 - v * 0.72), px = x + p.a * h * 0.40 * (1 - v * 0.75) + Math.sin(t * 5 + p.f + v * 4) * h * 0.06 * v, py = y - v * h * (1.15 - Math.abs(p.a) * 0.5); ctx.globalAlpha = Math.min(1, (1 - v) * 1.5) * Math.min(1, v * 8); ctx.drawImage(s, px - r, py - r * 1.7, r * 2, r * 3.4); });
      for (let i = 0; i < 5; i++) { const u = (t * 0.3 + i * 0.23 + x) % 1; ctx.globalAlpha = (1 - u) * 0.9; ctx.fillStyle = "#ffb257"; ctx.fillRect(x + Math.sin(i * 7 + t * 1.7) * h * (0.15 + u * 0.5), y - h * (0.5 + u * 2.4), 1.5, 1.5); } ctx.restore(); };
  }
  function classico3D(W, H, V, notte) {
    const tipo = W / H < 0.8 ? "mob" : "desk", E = EGEO[tipo], alto = Math.round(E.alto * H), stretto = W < 600;
    let I = null, arrivo = 0, riserva = null;
    const pronto = Promise.all(["mare3-" + tipo, "terra3-" + tipo, "tempio2-" + tipo, "ulivo02-" + tipo, "ulivo12-" + tipo, "caicco2", "vela2", "pale2"].concat(notte ? ["fuoco2-" + tipo] : []).map(n => carica(notte ? "n-" + n : n))).then(a => { I = a; }, () => { riserva = classico(W, H, V, notte); });
    /* il paesaggio copre lo schermo senza deformarsi; l'orizzonte resta sempre alla stessa altezza */
    const k = Math.max(W / E.w, H / E.h), iw = E.w * k, ih = E.h * k, x0 = (W - iw) / 2, y0 = Math.min(0, Math.max(H - ih, E.hor * (H - ih))), X = u => x0 + u * iw, Y = v => y0 + v * ih;
    const limite = (a, b) => { const n = E.cresta.length; let m = Y(E.hor); for (let i = 0; i < n; i++) { const x = X((i + 0.5) / n); if (x > a - iw / n && x < b + iw / n) m = Math.min(m, Y(E.cresta[i])); } return m; };
    const q0 = H / E.ht, ld0 = E.lato * E.wt * q0, colonne = E.colonna * E.wt * q0, lunaX = stretto ? W - colonne - 30 : W - colonne - Math.max(46, W * 0.045), lunaY = alto + (stretto ? 34 : 50);
    const notturno = notte && cieloNotturno({ W, V, alto, orizz: Y(E.hor), x0: colonne, x1: W - colonne, limite, lx: lunaX, ly: lunaY, rl: stretto ? 17 : Math.max(22, Math.min(32, W / 50)) });
    const fuochi = notte ? E.fuochi.map(([a, b], i) => fuoco(i ? W - (1 - a) * E.wt * q0 : a * E.wt * q0, b * H, H * E.fiamma)) : [], scie = notte ? Array.from({ length: stretto ? 60 : 110 }, () => ({ g: (Math.random() + Math.random() + Math.random()) / 1.5 - 1, u: Math.pow(Math.random(), 1.3), f: rnd(0, 6.28), v: rnd(1, 2.6) })) : [], argento = notte && bagliore(6, "214,228,255", 1);
    const cielo = tela(8, H, q => { const g = q.createLinearGradient(0, Y(0), 0, Y(E.hor)); EGEO.cielo.forEach((c, i, a) => g.addColorStop(i / (a.length - 1), c)); q.fillStyle = g; q.fillRect(0, 0, 8, H); });
    const nuvole = notte ? [] : Array.from({ length: stretto ? 3 : 4 }, (_, i) => ({ x: (i + rnd(0.1, 0.9)) * W / (stretto ? 3 : 4), y: rnd(0, 1), s: rnd(0.7, 1.15) * (stretto ? 0.7 : 1.1), v: rnd(2.5, 5.5), img: cumulo([255, 252, 245], [160, 176, 198]) }));
    const ny0 = alto + 30, ny1 = Math.max(ny0 + 30, Y(E.hor) - ih * 0.15); nuvole.forEach(n => { n.y = ny0 + n.y * (ny1 - ny0); });
    const mare0 = Y(E.mare[0]), mare1 = Y(E.mare[1]), lumi = Array.from({ length: stretto ? 70 : 150 }, () => ({ x: Math.random(), u: Math.pow(Math.random(), 1.5), f: rnd(0, 6.28), v: rnd(1.2, 3) })), luce = bagliore(6, "255,252,238", 1), lampada = bagliore(32, "255,178,84", 0.85);
    const barche = E.barche.map((b, i) => ({ ...b, x: rnd(0.15, 0.85) * W, n: i }));
    const gabbiani = Array.from({ length: stretto ? 3 : 6 }, (_, i) => { const s = [0.5, 0.95, 0.65, 0.42, 0.8, 0.55][i] * (stretto ? 0.85 : 1.1); return { x: rnd(0, W), y: ny0 + 26 + i * (stretto ? 26 : 22), v: 15 * s + 5, d: i % 3 ? 1 : -1, s, velo: s < 0.6 ? 0.85 : 0 }; });
    /* strisce orizzontali che oscillano: per le onde e per le chiome degli alberi */
    function ombraOra(ctx) {
      const d = new Date(), h = Math.max(6.3, Math.min(17.7, d.getHours() + d.getMinutes() / 60)), p = (h - 6) * 4, i = Math.floor(p), f = p - i, A = E.mer.ore[i], B = E.mer.ore[Math.min(48, i + 1)], cx = X(E.mer.centro[0]), cy = Y(E.mer.centro[1]), tx = X(A[0] + (B[0] - A[0]) * f), ty = Y(A[1] + (B[1] - A[1]) * f), q = Math.max(1, iw * 0.0011);
      ctx.save(); ctx.globalCompositeOperation = "multiply"; [[1.7, 0.16], [1, 0.42]].forEach(([w, a]) => { ctx.fillStyle = `rgba(58,66,92,${a})`; ctx.beginPath(); ctx.moveTo(cx - q * w, cy); ctx.lineTo(tx, ty); ctx.lineTo(cx + q * w, cy); ctx.closePath(); ctx.fill(); }); ctx.restore();
    }
    return {
      alto, pronto, scura: !!notte,
      disegna(ctx, t, dt) {
        if (riserva) return riserva.disegna(ctx, t, dt);
        if (notte) notturno.disegna(ctx, t, dt); else ctx.drawImage(cielo, 0, 0, W, H);
        muoviNuvole(nuvole, dt, W, ny0, ny1, 104, 48); nuvole.forEach(n => { const a = 118 * n.s, b = 62 * n.s; ctx.globalAlpha = 0.96; ctx.drawImage(n.img, n.x - a, n.y - b, a * 2, b * 2); }); ctx.globalAlpha = 1;
        if (!I) { if (notte) { ctx.fillStyle = "#0a1a33"; ctx.fillRect(0, Y(E.hor), W, H); } return; }
        arrivo = Math.min(1, arrivo + dt * 2.2); ctx.globalAlpha = arrivo;
        const [mare, terra, tempio, u0, u1, caicco, vela, pale, calore] = I;
        /* mare: le strisce più vicine ondeggiano di più */
        const sy = mare.height / (E.mare[1] - E.mare[0]), passo = stretto ? 3 : 2.5;
        for (let y = mare0; y < Math.min(H, mare1); y += passo) { const u = (y - mare0) / (mare1 - mare0), h = Math.min(passo + 0.6, mare1 - y), a = (0.25 + 3.1 * u) * (Math.sin(t * 1.25 + y * (0.55 - 0.38 * u)) * 0.6 + Math.sin(t * 0.8 - y * (0.23 - 0.12 * u)) * 0.5), v = u * mare.height; ctx.drawImage(mare, 0, v, mare.width, Math.max(0.5, h / (mare1 - mare0) * mare.height), x0 - 5 + a, y, iw + 10, h); } void sy;
        ctx.save(); ctx.globalCompositeOperation = "lighter"; if (notte) scie.forEach(l => { const b = Math.sin(t * l.v + l.f); if (b < 0) return; const u = l.u, r = (1 + u * 4.2) * (stretto ? 0.8 : 1), x = lunaX + l.g * (10 + u * (stretto ? 46 : 105)), y = mare0 + 2 + u * (mare1 - mare0) * 0.95; ctx.globalAlpha = arrivo * b * (0.25 + 0.6 * notturno.lit) * (1 - 0.5 * u); ctx.drawImage(argento, x - r * 3, y - r * 0.45, r * 6, r * 0.9); }); else lumi.forEach(l => { const b = Math.sin(t * l.v + l.f); if (b < 0.45) return; const u = l.u, r = (1.2 + u * 3.4) * (stretto ? 0.8 : 1), x = ((l.x * W + t * (1 + u * 3)) % (W + 20)) - 10, y = mare0 + 3 + u * (mare1 - mare0) * 0.97; ctx.globalAlpha = arrivo * (b - 0.45) * (0.75 - 0.3 * u); ctx.drawImage(luce, x - r * 2.4, y - r * 0.5, r * 4.8, r); }); ctx.restore(); ctx.globalAlpha = arrivo;
        ctx.drawImage(terra, x0, Y(E.terra0), iw, ih * (1 - E.terra0));
        /* pale del mulino */
        { const [hx, hy] = E.hub, r = E.hub_r * ih * 1.09; ctx.save(); ctx.translate(X(hx), Y(hy)); ctx.rotate(t * (notte ? 0.14 : 0.32)); ctx.drawImage(pale, -r, -r, r * 2, r * 2); ctx.restore(); }
        /* barche con riflesso e scia */
        barche.forEach(b => { const im = b.n ? caicco : vela, w = b.w * iw, h = w * im.height / im.width; b.x += b.v * dt * (stretto ? 0.7 : 1); if (b.x - w > W) b.x = -w; const yb = Y(b.y) + Math.sin(t * 1.1 + b.n * 2) * h * 0.008, rot = Math.sin(t * 0.9 + b.n) * 0.012, x = b.x - w / 2, base = h * b.piede;
          const n = 16, hr = h * 0.5; for (let i = 0; i < n; i++) { const s = i / n; ctx.globalAlpha = arrivo * 0.42 * (1 - s); ctx.drawImage(im, 0, im.height * b.piede * (1 - s * 0.62 - 0.62 / n), im.width, im.height * b.piede * 0.62 / n, x + Math.sin(t * 2 + i * 1.1) * (0.5 + s * w * 0.018), yb + s * hr, w, hr / n + 0.5); } ctx.globalAlpha = arrivo;
          const g = ctx.createLinearGradient(x + w * 0.1, 0, x - w * 1.5, 0); g.addColorStop(0, notte ? "rgba(150,180,230,.28)" : "rgba(240,250,255,.5)"); g.addColorStop(1, "rgba(240,250,255,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x + w * 0.12, yb - 0.6); ctx.lineTo(x - w * 1.5, yb + w * 0.035); ctx.lineTo(x - w * 1.5, yb + w * 0.05); ctx.lineTo(x + w * 0.12, yb + w * 0.012); ctx.fill();
          ctx.save(); ctx.translate(b.x, yb); ctx.rotate(rot); ctx.drawImage(im, 0, 0, im.width, im.height * b.piede, -w / 2, -base, w, base); ctx.restore(); if (notte && b.n) { const r = w * 0.2, lx = b.x + w * 0.086, ly = yb - base * 0.77; ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = 0.75; ctx.drawImage(lampada, lx - r, ly - r, r * 2, r * 2); for (let i = 0; i < 9; i++) { const s = i / 9, l = w * (0.05 + s * 0.06) * (0.7 + 0.3 * Math.sin(t * 3 + i * 1.9)); ctx.globalAlpha = 0.5 * (1 - s); ctx.fillStyle = "#ffbe6e"; ctx.fillRect(lx - l / 2 + Math.sin(t * 2 + i) * 1.5, yb + 3 + s * w * 0.42, l, 1.3); } ctx.restore(); ctx.globalAlpha = arrivo; } ctx.fillStyle = notte ? "rgba(150,180,230,.25)" : "rgba(244,251,255,.55)"; ctx.fillRect(x + w * 0.06, yb - 0.5, w * 0.84, Math.max(0.8, w * 0.008)); });
        if (!notte) gabbiani.forEach(g => { g.x += g.d * g.v * dt; if (g.x > W + 30) g.x = -30; if (g.x < -30) g.x = W + 30; gabbianoVero(ctx, g, dt); });
        if (!notte) ombraOra(ctx);
        /* ulivi: il piede è fermo, la chioma si muove appena con il vento */
        [u0, u1].forEach((im, j) => { const [a, b, c, d] = E.ulivi[j], h = (d - b) * ih, w = (c - a) * iw, n = Math.max(14, Math.round(h / 7)); for (let i = 0; i < n; i++) { const v = i / n, su = 1 - v, dx = Math.pow(su, 1.6) * w * 0.0065 * (Math.sin(t * 0.85 + j * 2 + v * 1.6) + 0.45 * Math.sin(t * 1.9 + j + v * 5)); ctx.drawImage(im, 0, v * im.height, im.width, im.height / n, X(a) + dx, Y(b) + v * h, w, h / n + 0.5); } });
        /* tempio: le colonne non si deformano mai, si adatta solo il tratto centrale */
        const posa = im => { const q = H / im.height, tw = im.width, ls = E.lato * tw, ld = ls * q; if (W - ld * 2 > 40) { ctx.drawImage(im, 0, 0, ls, im.height, 0, 0, ld, H); ctx.drawImage(im, tw - ls, 0, ls, im.height, W - ld, 0, ld, H); [[0, E.alto + 0.045], [0.84, 0.16]].forEach(([a, b]) => ctx.drawImage(im, ls, a * im.height, tw - ls * 2, b * im.height, ld - (notte ? 0 : 0.3), a * H, W - ld * 2 + (notte ? 0 : 0.6), b * H)); } else ctx.drawImage(im, 0, 0, W, H); };
        posa(tempio);
        /* di notte la luce dei bracieri è uno strato a parte, che trema con le fiamme */
        if (notte) { ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = arrivo * (0.86 + 0.08 * Math.sin(t * 7.3) * Math.sin(t * 3.1) + 0.06 * Math.sin(t * 12.7)); posa(calore); ctx.restore(); fuochi.forEach(f => f(ctx, t, dt)); }
        ctx.globalAlpha = 1;
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /* ARTISTICO DI GIORNO: macchie di colore e gocce che diventano schizzi "a fumetto":
     forma tonda e gonfia con lobi arrotondati, gocce staccate, bordo più scuro e riflesso bianco */
  function artistico(W, H, notte) {
    /* di notte: stesso tema su fondo scuro, con colori fluorescenti che brillano (come vernice sotto la luce UV) */
    /* verde e azzurro in tonalità più piene (come viola e arancione), niente verde acido o ciano */
    const TINTE = notte ? ["#ff2bd6", "#ff6b00", "#b026ff", "#ffd400", "#ff1744", "#3ac46a", "#3d6dff", "#ff8a1f", "#8f3dff"] : VIVI;
    const macchie = [], schizzi = [], gocce = [];
    function contorno(n, irr) { return Array.from({ length: n }, () => 1 + rnd(-irr, irr)); }
    function curvaChiusa(ctx, pts) { const n = pts.length; ctx.beginPath(); const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; ctx.moveTo(...m(pts[n - 1], pts[0])); for (let i = 0; i < n; i++) { const q = m(pts[i], pts[(i + 1) % n]); ctx.quadraticCurveTo(pts[i][0], pts[i][1], q[0], q[1]); } ctx.closePath(); }
    function nuovaMacchia() { macchie.push({ x: rnd(0, W), y: rnd(0, H), R: rnd(70, 180), c: scegli(TINTE), vita: 0, durata: rnd(10, 16), strati: Array.from({ length: 5 }, () => contorno(14, 0.25)), rot: rnd(0, 6) }); }
    for (let i = 0; i < 6; i++) { nuovaMacchia(); macchie[i].vita = rnd(0, 7); }
    /* uno schizzo è un'unione di cerchi: corpo centrale + lobi gonfi (catene di cerchi che finiscono con una "palla") + gocce staccate */
    function nuovoSchizzo(x, y, c) {
      const r = rnd(20, 34), cerchi = [[0, 0, r]];
      const n = Math.floor(rnd(6, 10)), a0 = rnd(0, 6);
      for (let k = 0; k < n; k++) {
        const a = a0 + k * Math.PI * 2 / n + rnd(-0.25, 0.25), L = rnd(1.1, 2.1), corto = Math.random() < 0.4;
        cerchi.push([Math.cos(a) * r * 0.75, Math.sin(a) * r * 0.75, r * rnd(0.45, 0.6)]);
        if (!corto) { cerchi.push([Math.cos(a) * r * L * 0.75, Math.sin(a) * r * L * 0.75, r * rnd(0.18, 0.26)]); cerchi.push([Math.cos(a) * r * L, Math.sin(a) * r * L, r * rnd(0.28, 0.4)]); }
      }
      const gocc = Array.from({ length: Math.floor(rnd(4, 9)) }, () => { const a = rnd(0, 7), d = rnd(2.4, 3.4) * r; return [Math.cos(a) * d, Math.sin(a) * d, r * rnd(0.1, 0.22)]; });
      schizzi.push({ x, y, c, vita: 0, cerchi, gocc, r });
    }
    /* tutti i cerchi di uno strato in un solo tracciato: dove si toccano il colore resta uniforme */
    function disegnaCerchi(ctx, s, lista, k, extra) { ctx.beginPath(); lista.forEach(([dx, dy, r]) => { const rr = Math.max(0.1, r * k + extra); ctx.moveTo(s.x + dx * k + rr, s.y + dy * k); ctx.arc(s.x + dx * k, s.y + dy * k, rr, 0, 7); }); ctx.fill(); }
    /* uno schizzo pieno (opaco): copre quelli caduti prima */
    function disegnaSchizzo(ctx, s, e, kk) {
      if (notte) { const R = s.r * 3.4 * e, gl = ctx.createRadialGradient(s.x, s.y, s.r * 0.5, s.x, s.y, R); gl.addColorStop(0, rgba(s.c, 0.45)); gl.addColorStop(1, rgba(s.c, 0)); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(s.x, s.y, R, 0, 7); ctx.fill(); ctx.fillStyle = s.c; disegnaCerchi(ctx, s, s.cerchi, e, 2.5); }
      ctx.fillStyle = notte ? schiarisci(s.c, 0.45) : scurisci(s.c, 0.35); disegnaCerchi(ctx, s, s.cerchi, e, notte ? 0 : 2.5); disegnaCerchi(ctx, s, s.gocc, Math.min(1, kk * 1.2), 2);
      ctx.fillStyle = s.c; disegnaCerchi(ctx, s, s.cerchi, e, notte ? -3 : 0); disegnaCerchi(ctx, s, s.gocc, Math.min(1, kk * 1.2), 0);
      ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.ellipse(s.x - s.r * 0.35 * e, s.y - s.r * 0.4 * e, s.r * 0.32 * e, s.r * 0.15 * e, -0.6, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(s.x + s.r * 0.1 * e, s.y - s.r * 0.62 * e, s.r * 0.07 * e, 0, 7); ctx.fill();
    }
    /* mentre svanisce, lo schizzo si disegna prima su un foglio a parte e poi si sfuma tutto insieme */
    const DPR = Math.min(2, window.devicePixelRatio || 1), foglio = nuovaTela(), fc = foglio.getContext("2d");
    function sfumaSchizzo(ctx, s, e, kk, a) {
      const B = Math.ceil(s.r * 8.6 + 24); if (foglio.width < B * DPR || foglio.height < B * DPR) { foglio.width = foglio.height = Math.ceil(B * DPR); }
      fc.setTransform(1, 0, 0, 1, 0, 0); fc.clearRect(0, 0, B * DPR, B * DPR); fc.setTransform(DPR, 0, 0, DPR, B / 2 - s.x, B / 2 - s.y);
      disegnaSchizzo(fc, s, e, kk);
      ctx.save(); ctx.globalAlpha = a; ctx.drawImage(foglio, 0, 0, B * DPR, B * DPR, s.x - B / 2, s.y - B / 2, B, B); ctx.restore();
    }
    let prossimaM = 1, prossimaG = 0.3;
    return {
      scura: !!notte,
      disegna(ctx, t, dt) {
        if (notte) { ctx.fillStyle = "#07070f"; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = "lighter"; }
        prossimaM -= dt; if (prossimaM <= 0 && macchie.length < 10) { prossimaM = rnd(1, 2); nuovaMacchia(); }
        for (let i = macchie.length - 1; i >= 0; i--) { macchie[i].vita += dt; if (macchie[i].vita >= macchie[i].durata) macchie.splice(i, 1); }
        for (const m of macchie) {
          const k = m.vita / m.durata, cr = 1 - Math.pow(1 - Math.min(1, k * 2.5), 3), a = k < 0.65 ? 1 : 1 - (k - 0.65) / 0.35;
          m.strati.forEach((s, j) => { const r = m.R * cr * (0.65 + j * 0.1); ctx.fillStyle = rgba(m.c, (notte ? 0.06 : 0.08) * a); curvaChiusa(ctx, s.map((q, n) => { const an = m.rot + n / s.length * Math.PI * 2; return [m.x + Math.cos(an) * r * q, m.y + Math.sin(an) * r * q]; })); ctx.fill(); });
        }
        if (notte) ctx.globalCompositeOperation = "source-over";
        prossimaG -= dt; if (prossimaG <= 0) { prossimaG = rnd(0.4, 0.9); gocce.push({ x: rnd(0.04, 0.96) * W, y: -20, fine: rnd(0.15, 0.92) * H, v: 0, c: scegli(TINTE) }); }
        /* prima si aggiornano le gocce in caduta (quelle che arrivano diventano schizzi) */
        for (let i = gocce.length - 1; i >= 0; i--) { const g = gocce[i]; g.v += 1000 * dt; g.y += g.v * dt; if (g.y >= g.fine) { gocce.splice(i, 1); nuovoSchizzo(g.x, g.fine, g.c); } }
        for (let i = schizzi.length - 1; i >= 0; i--) { schizzi[i].vita += dt; if (schizzi[i].vita > 12) schizzi.splice(i, 1); }
        /* schizzi dal più vecchio al più nuovo: l'ultimo arrivato sta sopra */
        for (const s of schizzi) {
          const kk = Math.min(1, s.vita * 4), e = kk < 1 ? 1 + 0.18 * Math.sin(kk * Math.PI) - (1 - kk) : 1;
          if (s.vita < 9) disegnaSchizzo(ctx, s, e, kk); else sfumaSchizzo(ctx, s, e, kk, 1 - (s.vita - 9) / 3);
        }
        /* le gocce che stanno cadendo passano sopra a tutto */
        for (const g of gocce) {
          if (notte) { const gl = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, 18); gl.addColorStop(0, rgba(g.c, 0.6)); gl.addColorStop(1, rgba(g.c, 0)); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(g.x, g.y, 18, 0, 7); ctx.fill(); }
          ctx.fillStyle = g.c; ctx.beginPath(); ctx.moveTo(g.x, g.y - 14); ctx.quadraticCurveTo(g.x + 7, g.y, g.x, g.y + 7); ctx.quadraticCurveTo(g.x - 7, g.y, g.x, g.y - 14); ctx.fill();
        }
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /* SCIENZE APPLICATE DI NOTTE (02/01/2027, idea scelta dal docente): il codice che costruisce il mondo. Si scrivono da sole poche righe in stile Python e ciò che dicono
     compare in 3D; con «del mondo» tutto crolla in pezzi e comincia un altro programma. Motore 3D proprio in WebGL 2, senza librerie: cubi smussati e sfere con ombre,
     riflessi e pavimento lucido. Se WebGL 2 manca resta la pioggia di 0 e 1 */
  let MOTORE = null;
  function motore3D() {
    if (MOTORE && !MOTORE.gl.isContextLost()) return usaGL("MOTORE", MOTORE, MOTORE.gl, () => { MOTORE = null; });
    const cv = document.createElement("canvas"), gl = cv.getContext("webgl2", { alpha: false, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: true }); if (!gl) return null;
    const LUCE = `const vec3 L=vec3(-.424,.806,.413);`;
    const VS = `#version 300 es
      layout(location=0) in vec3 p; layout(location=1) in vec4 iP; layout(location=2) in vec4 iD; layout(location=3) in vec4 iQ; layout(location=4) in vec4 iC; layout(location=5) in vec3 nF;
      uniform mat4 VP, SP; uniform float spec; out vec3 w, n; out vec4 c, s;
      vec3 gira(vec4 q, vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); }
      void main(){ vec3 d=iD.xyz; float r=min(iD.w,min(d.x,min(d.y,d.z))); vec3 a=p*d, b=clamp(a,-(d-r),d-r), e=a-b; n=length(e)>1e-5?normalize(e):nF; vec3 o=b+n*r; n=gira(iQ,n); w=gira(iQ,o)+iP.xyz; c=iC; s=SP*vec4(w,1.); vec3 z=w; if(spec>.5) z.y=-z.y; gl_Position=VP*vec4(z,1.); }`;
    const COM = `precision highp float; precision highp sampler2DShadow; uniform sampler2DShadow om; uniform vec3 occhio; uniform float acceso; ${LUCE}
      float ombra(vec4 s, float b){ vec3 q=s.xyz/s.w*.5+.5; if(q.x<0.||q.x>1.||q.y<0.||q.y>1.) return 1.; float k=0.; for(int i=-1;i<2;i++) for(int j=-1;j<2;j++) k+=texture(om,vec3(q.xy+vec2(i,j)*1.3/1024.,q.z-b)); return k/9.; }
      vec3 tono(vec3 x){ return pow(clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.),vec3(1./2.2)); }`;
    const FS = `#version 300 es
      ${COM} in vec3 w, n; in vec4 c, s; uniform float spec; out vec4 o;
      float pan(vec3 r, vec3 d, vec3 u, float a, float b){ float z=dot(r,d); if(z<=0.) return 0.; vec3 v=normalize(cross(d,u)); vec2 q=vec2(dot(r,v),dot(r,cross(v,d)))/z; return smoothstep(a,a*.82,abs(q.x))*smoothstep(b,b*.82,abs(q.y)); }
      vec3 amb(vec3 r){ vec3 k=mix(vec3(.010,.014,.030),vec3(.10,.14,.26),smoothstep(-.3,1.,r.y)); k+=vec3(2.6,2.7,3.)*pan(r,normalize(vec3(-.5,.75,.45)),vec3(0,1,0),.55,.34); k+=vec3(.25,1.1,1.7)*pan(r,normalize(vec3(.95,.25,-.25)),vec3(0,1,0),.16,1.1); k+=vec3(1.2,.35,1.5)*pan(r,normalize(vec3(-.9,.2,-.5)),vec3(0,1,0),.13,1.); return k; }
      void main(){ vec3 N=normalize(n), V=normalize(occhio-w); float nv=max(dot(N,V),0.), nl=max(dot(N,L),0.), b=ombra(s,.0025); vec3 H=normalize(L+V), R=reflect(-V,N); float F=.045+.955*pow(1.-nv,5.);
        vec3 k=c.rgb*(vec3(1.9,1.8,1.65)*nl*b+mix(vec3(.05,.07,.13),vec3(.30,.38,.58),N.y*.5+.5)); k=k*(1.-F)+amb(R)*F*mix(.55,1.,b)+vec3(1.4)*pow(max(dot(N,H),0.),180.)*b; k*=mix(.55,1.,smoothstep(0.,.5,w.y));
        k+=mix(c.rgb,vec3(dot(c.rgb,vec3(.33))),-.25)*c.a*(.75+.75*pow(nv,1.5)); if(spec>.5) k*=exp(-w.y*.55); o=vec4(tono(k),1.); }`;
    const VP_ = `#version 300 es
      layout(location=0) in vec3 p; uniform mat4 VP, SP; out vec3 w; out vec4 s; void main(){ w=vec3(p.x*26.,0.,p.y*26.); s=SP*vec4(w,1.); gl_Position=VP*vec4(w,1.); }`;
    const FP = `#version 300 es
      ${COM} in vec3 w; in vec4 s; uniform vec3 alone; out vec4 o;
      void main(){ float d=length(w.xz), b=ombra(s,.002); vec3 V=normalize(occhio-w); float F=.10+.90*pow(1.-max(V.y,0.),4.); vec2 g=abs(fract(w.xz+.5)-.5)/fwidth(w.xz); float gr=(1.-min(min(g.x,g.y),1.))*exp(-d*.26);
        vec3 k=vec3(.030,.038,.066)*(.30+1.5*b*exp(-d*d*.030))+vec3(.06,.16,.30)*gr*.55+alone*exp(-d*d*.16)*.30; float v=exp(-d*d*.010); o=vec4(tono(k)*v+vec3(.020,.027,.055)*(1.-v),1.-clamp(F*1.15,0.,.62)*v); }`;
    const VO = `#version 300 es
      layout(location=0) in vec3 p; layout(location=1) in vec4 iP; layout(location=2) in vec4 iD; layout(location=3) in vec4 iQ; uniform mat4 SP;
      vec3 gira(vec4 q, vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); }
      void main(){ vec3 d=iD.xyz; float r=min(iD.w,min(d.x,min(d.y,d.z))); vec3 a=p*d, b=clamp(a,-(d-r),d-r), e=a-b, n=length(e)>1e-5?normalize(e):vec3(0.); gl_Position=SP*vec4(gira(iQ,b+n*r)+iP.xyz,1.); }`;
    const prog = (v, f) => { const R = programmaPigro(gl, f, v, []); R.U = R.u; return R; };
    const pO = prog(VS, FS), pP = prog(VP_, FP), pS = prog(VO, `#version 300 es\n precision mediump float; void main(){}`);
    /* maglia: cubo suddiviso, che il vertex shader trasforma in cubo smussato o sfera */
    const maglia = n => { const pos = [], nor = [], ind = []; for (let f = 0; f < 6; f++) { const a = f >> 1, g = f & 1 ? -1 : 1, b0 = pos.length / 3; for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) { const e = t => { const u = t / n * 2 - 1; return Math.sign(u) * Math.pow(Math.abs(u), 0.55); }, v = [0, 0, 0]; v[a] = g; v[(a + 1) % 3] = e(i) * g; v[(a + 2) % 3] = e(j); pos.push(...v); nor.push(a === 0 ? g : 0, a === 1 ? g : 0, a === 2 ? g : 0); if (i < n && j < n) { const q = b0 + i * (n + 1) + j; ind.push(q, q + n + 1, q + 1, q + 1, q + n + 1, q + n + 2); } } } return { pos, nor, ind }; };
    const MAX = 900, dati = new Float32Array(MAX * 16), buf = (t, d, u) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, u || gl.STATIC_DRAW); return b; }, ist = buf(gl.ARRAY_BUFFER, dati.byteLength, gl.DYNAMIC_DRAW);
    /* due maglie: fine per gli oggetti (spigoli smussati, sfere), semplice per i pezzi del crollo. Nel deposito delle istanze gli oggetti stanno all'inizio, i pezzi da META in poi */
    const META = 300, maglie = [[10, 0], [1, META]].map(([n, da]) => { const G = maglia(n), vao = gl.createVertexArray(); gl.bindVertexArray(vao); buf(gl.ARRAY_BUFFER, new Float32Array(G.pos)); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0); buf(gl.ARRAY_BUFFER, new Float32Array(G.nor)); gl.enableVertexAttribArray(5); gl.vertexAttribPointer(5, 3, gl.FLOAT, false, 0, 0); buf(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(G.ind)); gl.bindBuffer(gl.ARRAY_BUFFER, ist); for (let i = 0; i < 4; i++) { gl.enableVertexAttribArray(1 + i); gl.vertexAttribPointer(1 + i, 4, gl.FLOAT, false, 64, da * 64 + i * 16); gl.vertexAttribDivisor(1 + i, 1); } return { vao, n: G.ind.length, q: 0 }; });
    const tutti = () => maglie.forEach(m => { if (m.q) { gl.bindVertexArray(m.vao); gl.drawElementsInstanced(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0, m.q); } });
    const vaoP = gl.createVertexArray(); gl.bindVertexArray(vaoP); buf(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0])); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, 1024, 1024); [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
    const fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tex, 0); gl.drawBuffers([gl.NONE]); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    const per = (a, b) => { const r = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; r[i * 4 + j] = s; } return r; };
    const nor = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); }, cro = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const guarda = (e, c) => { const z = nor([e[0] - c[0], e[1] - c[1], e[2] - c[2]]), x = nor(cro([0, 1, 0], z)), y = cro(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]); };
    const lu = [-0.424, 0.806, 0.413], SP = per(new Float32Array([1 / 6.5, 0, 0, 0, 0, 1 / 6.5, 0, 0, 0, 0, -2 / 30, 0, 0, 0, -1, 1]), guarda(lu.map((v, i) => v * 15 + (i === 1 ? 1 : 0)), [0, 1, 0]));
    /* cam: { az, el, dist, mira, fx, fy (fuoco), sx, sy (spostamento del centro), acceso, alone } */
    function disegna(ogg, w, h, cam) {
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } let A = 0, B = 0; for (const o of ogg) { let k; if (o.z) { if (META + B >= MAX) continue; k = (META + B++) * 16; } else { if (A >= META) continue; k = A++ * 16; } dati[k] = o.p[0]; dati[k + 1] = o.p[1]; dati[k + 2] = o.p[2]; dati[k + 4] = o.d[0]; dati[k + 5] = o.d[1]; dati[k + 6] = o.d[2]; dati[k + 7] = o.r; dati[k + 8] = o.q[0]; dati[k + 9] = o.q[1]; dati[k + 10] = o.q[2]; dati[k + 11] = o.q[3]; dati[k + 12] = o.c[0]; dati[k + 13] = o.c[1]; dati[k + 14] = o.c[2]; dati[k + 15] = o.e || 0; } maglie[0].q = A; maglie[1].q = B;
      gl.bindBuffer(gl.ARRAY_BUFFER, ist); if (A) gl.bufferSubData(gl.ARRAY_BUFFER, 0, dati, 0, A * 16); if (B) gl.bufferSubData(gl.ARRAY_BUFFER, META * 64, dati, META * 16, B * 16); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, 1024, 1024); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 2); gl.useProgram(pS.P); gl.uniformMatrix4fv(pS.U.SP, false, SP); tutti(); gl.disable(gl.POLYGON_OFFSET_FILL);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h); gl.clearColor(0.020, 0.027, 0.055, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const e = [cam.mira[0] + cam.dist * Math.cos(cam.el) * Math.sin(cam.az), cam.mira[1] + cam.dist * Math.sin(cam.el), cam.mira[2] + cam.dist * Math.cos(cam.el) * Math.cos(cam.az)], a = 1, b = 60, VP = per(new Float32Array([cam.fx, 0, 0, 0, 0, cam.fy, 0, 0, -cam.sx, -cam.sy, -(b + a) / (b - a), -1, 0, 0, -2 * a * b / (b - a), 0]), guarda(e, cam.mira));
      gl.bindTexture(gl.TEXTURE_2D, tex); const com = P => { gl.useProgram(P.P); gl.uniformMatrix4fv(P.U.VP, false, VP); gl.uniformMatrix4fv(P.U.SP, false, SP); gl.uniform3fv(P.U.occhio, e); gl.uniform1i(P.U.om, 0); };
      com(pO); gl.uniform1f(pO.U.spec, 1); tutti();
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); com(pP); gl.uniform3fv(pP.U.alone, cam.alone); gl.bindVertexArray(vaoP); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.disable(gl.BLEND);
      com(pO); gl.uniform1f(pO.U.spec, 0); tutti(); return cv;
    }
    return usaGL("MOTORE", 0, gl, () => { MOTORE = null; }), MOTORE = { gl, cv, disegna, pronto: Promise.all([pO.pronto, pP.pronto, pS.pronto]) };
  }
  function mondo3D(W, H, V) {
    let M = null; try { M = motore3D(); } catch (e) { console.warn("mondo3D", e); } if (!M) return pioggia3D(W, H, V);
    const stretto = W < 600, rad = Math.PI / 180, qy = a => [0, Math.sin(a / 2), 0, Math.cos(a / 2)], qm = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]], qv = (q, v) => { const [x, y, z, w] = q, c = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], u = c([x, y, z], v).map((k, i) => k + w * v[i]), r = c([x, y, z], u); return v.map((k, i) => k + 2 * r[i]); }, qa = (x, a) => { const l = Math.hypot(...x) || 1, s = Math.sin(a / 2) / l; return [x[0] * s, x[1] * s, x[2] * s, Math.cos(a / 2)]; };
    const C = { blu: [0.05, 0.20, 0.95], ciano: [0.02, 0.62, 0.80], viola: [0.34, 0.09, 0.90], rosa: [0.90, 0.06, 0.38], arancio: [1, 0.27, 0.03], oro: [1, 0.52, 0.05], verde: [0.05, 0.66, 0.25], bianco: [0.80, 0.83, 0.90] }, mista = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
    /* arcobaleno (scelta del docente): il colore segue la variabile del ciclo, da 0 (rosso) a 1 (viola) */
    const IRIDE = [[0.95, 0.02, 0.04], [1, 0.20, 0.01], [1, 0.58, 0.01], [0.06, 0.68, 0.10], [0.01, 0.55, 0.85], [0.03, 0.12, 0.95], [0.42, 0.03, 0.85]], arco = u => { const x = Math.max(0, Math.min(1, u)) * 6, k = Math.min(5, Math.floor(x)); return mista(IRIDE[k], IRIDE[k + 1], x - k); };
    /* ---- mondo ---- */
    let ogg = [], pezzi = [], giro = 0, vGiro = 0, vGiroT = 0, luce = 0, luceT = 0, tinta = C.blu, tempo = 0, extra = null;
    const crea = (p, d, c, o) => { const x = Object.assign({ p, p0: p.slice(), d, r: 0.06, q: [0, 0, 0, 1], c, e: 0, nato: tempo }, o || {}); ogg.push(x); return x; };
    const molla = u => u >= 1 ? 1 : 1 - Math.exp(-6.5 * u) * Math.cos(11 * u);
    function crolla() {
      const tot = ogg.reduce((s, o) => s + o.d[0] * o.d[1] * o.d[2], 0), lato = Math.max(0.085, Math.cbrt(tot / (stretto ? 260 : 380))); ogg.forEach(o => { const n = o.d.map(v => Math.max(1, Math.round(v / lato))), D = o.d.map((v, i) => v / n[i]), Q = o.vq || o.q, c = o.vp || o.p;      // da dove si trova in questo istante, non da dove è nato
        for (let i = 0; i < n[0]; i++) for (let j = 0; j < n[1]; j++) for (let k = 0; k < n[2]; k++) { if (pezzi.length > 590) return; const l = [(2 * i + 1 - n[0]) * D[0], (2 * j + 1 - n[1]) * D[1], (2 * k + 1 - n[2]) * D[2]]; if (o.r > 0.9 * o.d[0] && Math.hypot(...l) > o.d[0]) continue; const w = qv(Q, l), p = [c[0] + w[0], Math.max(D[1], c[1] + w[1]), c[2] + w[2]], a = Math.atan2(p[2], p[0]), f = rnd(0.2, 1.5);
        pezzi.push({ p, d: D.map(v => v * 0.96), r: 0, z: 1, q: Q, c: o.c, e: o.ve || 0, v: [Math.cos(a) * f + rnd(-0.5, 0.5), rnd(0.2, 2.4), Math.sin(a) * f + rnd(-0.5, 0.5)], w: [rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)], g: rnd(2, 9), t: -p[1] * 0.06, fine: rnd(1.9, 2.9) }); } });
      ogg = []; extra = null; giro = vGiro = vGiroT = 0; luceT = 0;
    }
    /* ---- programmi: righe di codice e che cosa fa ciascun gruppo di righe quando viene eseguito. nome: variabile mostrata a fianco ---- */
    const PROG = [
      () => ({ tinta: C.blu, alto: 0.55, raggio: 2.9, righe: ['cubo("bianco")', "for i in range(8):", "    cubo(giro=i*45)", "ruota(mondo)", "luce.accendi()"], passi: [
        { r: [0], n: 1, fa: () => crea([0, 0.72, 0], [0.72, 0.72, 0.72], C.bianco, { r: 0.10 }) },
        { r: [1, 2], n: 8, dt: 0.30, nome: "i", fa: i => { const a = i * 45 * rad; crea([Math.sin(a) * 2, 0.40, Math.cos(a) * 2], [0.40, 0.40, 0.40], arco(i / 7), { q: qy(a), e1: 1 }); } },
        { r: [3], n: 1, dopo: 1.6, fa: () => { vGiroT = 0.9; } }, { r: [4], n: 1, dopo: 3.2, fa: () => { luceT = 1; } }] }),
      () => ({ tinta: C.arancio, alto: 1.25, raggio: 3.3, righe: ["for i in range(18):", "    gradino(i, i*20)", "palla.posa(17)", "palla.rotola()"], passi: [
        { r: [0, 1], n: 18, dt: 0.16, nome: "i", fa: i => { const a = (i * 20 + 165) * rad, h = 0.16 + i * 0.145; crea([Math.sin(a) * 1.45, h - 0.065, Math.cos(a) * 1.45], [0.25, 0.065, 0.62], arco(i / 17), { q: qy(a + Math.PI / 2 * 0), r: 0.03 }); } },
        { r: [2], n: 1, dopo: 0.9, fa: () => { const a = (17 * 20 + 165) * rad; extra = { k: 17, u: 0, b: crea([Math.sin(a) * 1.45, 0.16 + 17 * 0.145 + 0.26, Math.cos(a) * 1.45], [0.26, 0.26, 0.26], C.bianco, { r: 0.26, e: 0.25 }) }; } },
        { r: [3], n: 1, dopo: 7.4, fa: () => { extra.via = true; luceT = 0.5; } }] }),
      () => ({ tinta: C.ciano, alto: 0.45, raggio: 2.9, righe: ["for x in range(9):", "    for z in range(9):", "        cubo(x, z)", "onda(mondo)"], passi: [
        { r: [0, 1, 2], n: 81, dt: 0.032, nome: "x, z", val: i => Math.floor(i / 9) + ", " + i % 9, fa: i => { const x = Math.floor(i / 9) - 4, z = i % 9 - 4; crea([x * 0.46, 0.20, z * 0.46], [0.20, 0.20, 0.20], arco((x + z + 8) / 16), { r: 0.045, e1: 0.5 }); } },
        { r: [3], n: 1, dopo: 5.5, fa: () => { extra = { onda: tempo }; luceT = 0.55; vGiroT = 0.25; } }] }),
      () => ({ tinta: C.verde, alto: 1.75, raggio: 3.5, righe: ["def albero(n):", "    ramo(n)", "    if n > 0:", "        albero(n-1)", "        albero(n-1)", "albero(5)"], scrivi: 5, passi: [
        { r: [5, 0, 1, 2, 3, 4], n: 6, dt: 0.62, nome: "n", val: i => 5 - i, dopo: 2.6, fa: i => { if (!i) { extra = { rami: [{ p: [0, 0, 0], q: [0, 0, 0, 1] }] }; vGiroT = 0.45; } const L = 0.52 * Math.pow(0.80, i), s = 0.105 * Math.pow(0.70, i), nuovi = []; extra.rami.forEach(({ p, q }, j) => { const d = qv(q, [0, 1, 0]), f = p.map((v, k) => v + d[k] * L * 2); crea(p.map((v, k) => v + d[k] * L), [s, L + s * 0.4, s], i === 5 ? C.verde : [0.30, 0.13, 0.05].map(v => v * (0.8 + 0.25 * i)), { q, r: s, da: p.slice(), cresce: true }); if (i === 5) crea(f, [0.115, 0.115, 0.115], mista([0.01, 0.26, 0.04], [0.20, 0.66, 0.05], rnd(0, 1)), { r: 0.115, e: 0.6 }); else { const b = (i % 2 ? 90 : 0) + 25 * i; [1, -1].forEach(v => nuovi.push({ p: f, q: qm(q, qm(qy(b * rad), qa([0, 0, 1], v * (30 + rnd(-5, 5)) * rad))) })); } }); extra.rami = nuovi; } }] }),
      () => { const v = Array.from({ length: 12 }, (_, i) => i + 1).sort(() => Math.random() - 0.5); return { tinta: C.viola, alto: 0.95, raggio: 3.1, righe: ["v = casuali(12)", "for i in range(12):", "    k = minimo(v, i)", "    scambia(v, i, k)"], passi: [
        { r: [0], n: 12, dt: 0.07, dopo: 0.7, fa: i => { const h = v[i] * 0.19; (extra = extra || { col: [] }).col[i] = crea([(i - 5.5) * 0.44, h / 2, 0], [0.165, h / 2, 0.165], arco((v[i] - 1) / 11), { r: 0.035, v: v[i] }); } },
        { r: [1, 2, 3], n: 12, dt: 0.62, nome: "i", dopo: 1.6, fa: i => { const K = extra.col; let k = i; for (let j = i; j < 12; j++) if (K[j].v < K[k].v) k = j; K.forEach(o => { o.e = Math.max(0, o.e); }); const A = K[i], B = K[k]; if (k !== i) { A.va = { x0: A.p[0], x1: (k - 5.5) * 0.44, t: tempo, z: 0.75 }; B.va = { x0: B.p[0], x1: (i - 5.5) * 0.44, t: tempo, z: -0.75 }; K[i] = B; K[k] = A; } K[i].ok = tempo + 0.4; } }] }; }
    ];
    /* ---- interprete ---- */
    let ordine = [], P = null, righe = [], fase = "scrivi", ri = 0, ci = 0, passo = 0, it = 0, att = 0.4, evid = [], valore = "", cade = [];
    function prossimo() { if (!ordine.length) ordine = PROG.map((_, i) => i).sort(() => Math.random() - 0.5); const quale = P ? ordine.pop() : window.MONDO_PROG || 0; P = PROG[quale](); if (ordine.length === PROG.length) ordine = ordine.filter(i => i); tinta = P.tinta; righe = []; passo = 0; fase = "scrivi"; ri = ci = 0; evid = []; valore = ""; att = 0.35; }
    prossimo();
    const ultimaDi = p => Math.max(...P.passi[p].r);
    function avanza(dt) {
      att -= dt; if (att > 0) return;
      if (fase === "scrivi") { const tutte = P.righe.concat("del mondo"), R = tutte[ri]; if (ci === 0) righe.push(""); if (ci < R.length) { ci = R[ci] === " " && R.slice(0, ci + 1).trim() === "" ? R.search(/\S/) : ci + 1; righe[ri] = R.slice(0, ci); att = rnd(0.018, 0.055) * (stretto ? 1.2 : 1); return; }
        evid = []; ri++; ci = 0; att = 0.22; if (ri === tutte.length) { fase = "fine"; evid = [ri - 1]; att = 0.35; } else if (passo < P.passi.length && ri - 1 === ultimaDi(passo)) { fase = "esegui"; it = 0; } return; }
      if (fase === "esegui") { const s = P.passi[passo]; if (it < s.n) { s.fa(it); evid = s.r.length > 1 && s.n < 40 ? [s.r[it === 0 ? 0 : 1 + (it % (s.r.length - 1))]] : s.r.slice(-1); if (s.nome) valore = s.nome + " = " + (s.val ? s.val(it) : it); it++; att = s.dt || 0.3; if (it === s.n) att += s.dopo === undefined ? 0.5 : s.dopo; return; } passo++; valore = ""; fase = "scrivi"; evid = []; return; }
      if (fase === "fine") { crolla(); fase = "vuoto"; att = 2.9; cade = null; return; }
      if (fase === "vuoto") prossimo();
    }
    /* ---- posto libero nella pagina: sotto le schede; sul telefono anche a destra dell'ultima ---- */
    const posto = { x: W * 0.62, y: H * 0.75, s: Math.min(W, H) * 0.2, cx: 40, cy: H * 0.62, ok: 0 };
    function dispone(dt) {
      const S = V.schede && V.schede.length ? V.schede : V.fissi.slice(1), fine = Math.min(H, V.basso || H), c = ch * 23, L = (P.righe.length + 1) * lh + barra + 14; let m;
      if (!stretto && W >= 900) { const y0 = S.length ? Math.max(...S.map(b => b.y + b.hh)) + 14 : H * 0.55, h = Math.max(160, fine - y0 - 12); m = { s: Math.min(h * 0.72, W * 0.26), x: W * 0.60, y: y0 + h * 0.56, cx: Math.max(36, W / 2 - 560), cy: y0 + Math.max(4, (h - L) * 0.42) }; }
      else { const u = S.length ? S.reduce((a, b) => b.y + b.hh > a.y + a.hh + 4 || (Math.abs(b.y - a.y) < 6 && b.x > a.x) ? b : a) : { x: 0, y: H * 0.4, hw: 0, hh: 0 }, xd = u.x + u.hw + 6, yb = u.y + u.hh + 8, ya = Math.max(70, u.y - u.hh + 4), lib = W - xd, sotto = fine - yb; 
        if (sotto > 190) m = { s: Math.min(sotto * 0.62, W * 0.44), x: W * 0.5, y: yb + sotto * 0.58, cx: lib > c + 20 ? xd + (lib - c - 20) / 2 : 12, cy: lib > c + 20 ? ya : yb };
        else if (lib > c + 12) { const h = fine - ya; m = { cx: xd + Math.max(2, (lib - c - 18) / 2), cy: ya, s: Math.min((h - L) * 0.72, lib * 0.46), x: xd + lib / 2, y: ya + L + (h - L) * 0.52 }; }
        else m = { s: Math.max(40, sotto * 0.42), x: W * 0.7, y: yb + sotto * 0.6, cx: 12, cy: yb }; m.s = Math.max(34, m.s); }
      const k = posto.ok ? Math.min(1, dt * 7) : 1; for (const q in m) posto[q] += (m[q] - posto[q]) * k; if (S.length) posto.ok = 1;
    }
    const ch = stretto ? 6.9 : 8.7, corpo = stretto ? 11.5 : 14.5, lh = stretto ? 16 : 22, barra = stretto ? 18 : 24, FONT = `${corpo}px ui-monospace, "SF Mono", Menlo, Consolas, "Roboto Mono", "DejaVu Sans Mono", monospace`;
    const COL = { k: "#ff7ab8", f: "#6fc3ff", n: "#ffc46b", s: "#8fe3a0", x: "#dfe6f5", o: "#8d9abb" }, pezza = r => r.match(/\s+|"[^"]*"?|[A-Za-z_]\w*|\d+|[^\sA-Za-z_\d"]/g) || [], tipo = (w, d) => /^(for|in|def|if|del|return)$/.test(w) ? "k" : /^"/.test(w) ? "s" : /^\d/.test(w) ? "n" : /^[A-Za-z_]/.test(w) ? (d === "(" ? "f" : "x") : "o";
    function scriveCodice(ctx, t, a) {
      const tot = P.righe.length + 1, x = posto.cx, y = posto.cy, w = ch * 23 + (stretto ? 18 : 46), h = barra + tot * lh + 12, mx = stretto ? 9 : 38;
      ctx.globalAlpha = a; ctx.fillStyle = "rgba(9,13,27,.80)"; ctx.fillRect(x, y, w, h); ctx.fillStyle = "rgba(120,160,255,.10)"; ctx.fillRect(x, y, w, barra); ctx.strokeStyle = "rgba(130,165,255,.34)"; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, w, h);
      ctx.font = FONT; ctx.textBaseline = "middle"; ctx.textAlign = "left"; ctx.fillStyle = "#9fb0d8"; ctx.fillText("mondo.py", x + mx, y + barra / 2 + 1); ctx.fillStyle = fase === "esegui" || fase === "fine" ? "#5ee38a" : "#5b6685"; ctx.beginPath(); ctx.moveTo(x + w - 20, y + barra / 2 - 5); ctx.lineTo(x + w - 11, y + barra / 2); ctx.lineTo(x + w - 20, y + barra / 2 + 5); ctx.fill();
      evid.forEach(r => { ctx.fillStyle = "rgba(94,160,255,.20)"; ctx.fillRect(x + 1, y + barra + 5 + r * lh, w - 1, lh); ctx.fillStyle = "#5ea0ff"; ctx.fillRect(x + 1, y + barra + 5 + r * lh, 2.5, lh); });
      if (!stretto) { ctx.textAlign = "right"; ctx.fillStyle = "#4d5877"; for (let i = 0; i < righe.length; i++) ctx.fillText(i + 1, x + 26, y + barra + 6 + (i + 0.5) * lh); ctx.textAlign = "left"; }
      const cw = ctx.measureText("0").width; righe.forEach((r, i) => { let q = x + mx; const T = pezza(r), yy = y + barra + 6 + (i + 0.5) * lh; T.forEach((p, k) => { ctx.fillStyle = COL[tipo(p, T[k + 1])]; ctx.fillText(p, q, yy); q += p.length * cw; }); if (i === righe.length - 1 && fase === "scrivi" && (t * 2.2 % 1 < 0.6 || ci)) { ctx.fillStyle = "#cfe0ff"; ctx.fillRect(q + 1.5, yy - lh * 0.34, stretto ? 1.6 : 2, lh * 0.68); } });
      if (valore) { ctx.textAlign = "right"; ctx.fillStyle = "#ffc46b"; ctx.fillText(valore, x + w - 30, y + barra / 2 + 1); ctx.textAlign = "left"; } ctx.textBaseline = "alphabetic"; ctx.globalAlpha = 1;
    }
    const alone = nuovaTela(), ax = alone.getContext("2d"); let aCod = 1, az = 0.5, lento = 1, conta = 0, somma = 0, calo = false;
    let senza = null;
    return {
      scura: true, pronto: M.pronto.then(() => 0, e => { console.warn("mondo3D", e); senza = pioggia3D(W, H, V); }),
      disegna(ctx, t, dt) {
        if (senza) return senza.disegna(ctx, t, dt);
        conta++; somma += dt; if (somma > 2) { if (conta / somma < 26) calo = true; conta = somma = 0; } if (calo && fase === "vuoto" && !pezzi.length) { calo = false; if (lento > 0.6) lento *= 0.8; }      // dispositivo lento: scende la definizione del solo 3D, ma a scena vuota, così non si nota
        tempo += dt; avanza(dt); dispone(dt); vGiro += (vGiroT - vGiro) * Math.min(1, dt * 2); giro += vGiro * dt; luce += (luceT - luce) * Math.min(1, dt * 2.5); az = 0.55 + 0.35 * Math.sin(t * 0.16);
        const G = qy(giro), L = [];
        /* palla: una parabola per ogni gradino, con gravità costante; il passo si fa via via più svelto, poi rimbalza sul pavimento sempre meno e rotola finché l'attrito la ferma */
        if (extra && extra.b && extra.via) { const E = extra, gr = 15, R0 = 1.45, rb = 0.26, ang = k => (k * 20 + 165) * rad, alt = k => k >= 0 ? 0.16 + k * 0.145 + rb : rb;
          if (!E.s) { const k = E.k, h = k < 0 ? [0.15, 0.06, 0.02][-1 - k] || 0 : k === 0 ? 0.17 : 0.13 + 0.09 * k / 17, giu = alt(k) - alt(k - 1); E.s = { h, v: Math.sqrt(2 * gr * h), T: h ? Math.sqrt(2 * h / gr) + Math.sqrt(2 * (h + Math.max(0, giu)) / gr) : 9, y: alt(k) }; if (k > 0) E.vel = 20 * rad * R0 / E.s.T; else if (k === 0) { const a = ang(0); E.dir = [-Math.cos(a), 0, Math.sin(a)]; E.x = [Math.sin(a) * R0, 0, Math.cos(a) * R0]; } else E.vel *= 0.93; }
          E.u += dt; const t1 = Math.min(E.u, E.s.T), y = E.s.y + E.s.v * t1 - gr * t1 * t1 / 2; let asse;
          if (E.k > 0) { const a = ang(E.k - t1 / E.s.T); E.b.p = [Math.sin(a) * R0, y, Math.cos(a) * R0]; asse = [-Math.sin(a), 0, -Math.cos(a)]; } else { if (!E.s.h) E.vel = Math.max(0, E.vel - 1.1 * dt); E.x = E.x.map((v, i) => v + E.dir[i] * E.vel * dt); E.b.p = [E.x[0], E.s.h ? y : rb, E.x[2]]; asse = [E.dir[2], 0, -E.dir[0]]; }
          E.b.q = qm(qa(asse, E.vel * dt / rb), E.b.q); if (E.s.h && E.u >= E.s.T) { const resto = E.u - E.s.T; E.k--; E.s = null; E.u = resto; } }
        ogg.forEach(o => { const u = (tempo - o.nato) / 0.75, s = Math.max(0.001, molla(u)), p = o.p.slice(), d = o.d.slice();
          if (o.cresce) { const g = Math.min(1, (tempo - o.nato) / 0.55), h = 1 - Math.pow(1 - g, 3); d[1] *= Math.max(0.02, h); for (let i = 0; i < 3; i++) p[i] = o.da[i] + (o.p[i] - o.da[i]) * h; } else for (let i = 0; i < 3; i++) d[i] *= s;
          if (!o.cresce && !o.va && o.p0[1] === o.p[1] && !(extra && extra.b === o)) p[1] = o.p[1] - (o.d[1] - d[1]) + 0.9 * Math.pow(Math.max(0, 1 - u * 1.6), 2);
          if (extra && extra.onda) { const k = Math.min(1, (tempo - extra.onda) / 1.2), h = 0.5 + 0.5 * Math.sin(Math.hypot(o.p[0], o.p[2]) * 2.3 - (tempo - extra.onda) * 3.2); p[1] += k * h * 0.85; o.e = k * luce * h * 0.9; }
          if (o.va) { const k = Math.min(1, (tempo - o.va.t) / 0.5), h = k * k * (3 - 2 * k); p[0] = o.va.x0 + (o.va.x1 - o.va.x0) * h; p[2] = o.va.z * Math.sin(k * Math.PI); if (k >= 1) { o.p[0] = o.va.x1; o.va = null; } } if (o.ok && tempo > o.ok) o.e = Math.min(0.5, (o.e || 0) + dt * 2);
          o.vp = giro ? qv(G, p) : p; o.vq = giro ? qm(G, o.q) : o.q; o.ve = Math.max(o.e || 0, (o.e1 || 0) * luce); L.push({ p: o.vp, d, r: Math.min(o.r, d[0]), q: o.vq, c: o.c, e: o.ve }); });
        for (let i = pezzi.length - 1; i >= 0; i--) { const z = pezzi[i]; z.t += dt; if (z.t > z.fine) { pezzi.splice(i, 1); continue; } if (z.t > 0) { z.v[1] -= 9.5 * dt; for (let k = 0; k < 3; k++) z.p[k] += z.v[k] * dt; z.q = qm(qa(z.w, z.g * dt), z.q); if (z.p[1] < z.d[1]) { z.p[1] = z.d[1]; z.v[1] *= -0.38; z.v[0] *= 0.72; z.v[2] *= 0.72; z.g *= 0.55; } } const k = Math.min(1, (z.fine - z.t) / 0.5); L.push({ p: z.p, d: z.d.map(v => v * k), r: 0, z: 1, q: z.q, c: z.c, e: z.e }); }
        const D = Math.min(DENS, stretto ? 2 : 1.5) * lento, w = Math.round(W * D), h = Math.round(H * D), dist = 10.5, f = posto.s * dist / P.raggio, al = luce * 0.8; const im = M.disegna(L, w, h, { az, el: 0.36, dist, mira: [0, P.alto, 0], fx: f / (W / 2), fy: f / (H / 2), sx: posto.x / W * 2 - 1, sy: 1 - posto.y / H * 2, alone: tinta.map(v => v * al) });
        ctx.drawImage(im, 0, 0, W, H);
        /* alone morbido delle parti accese */
        if (luce > 0.05 || pezzi.length) { const q = 10; if (alone.width !== Math.ceil(W / q)) { alone.width = Math.ceil(W / q); alone.height = Math.ceil(H / q); } ax.globalCompositeOperation = "copy"; ax.drawImage(im, 0, 0, alone.width, alone.height); ax.globalCompositeOperation = "multiply"; ax.drawImage(alone, 0, 0); ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = 0.42 * Math.max(luce, 0.15); ctx.drawImage(alone, 0, 0, W, H); ctx.restore(); }
        aCod += ((fase === "vuoto" && att < 2.3 ? 0 : 1) - aCod) * Math.min(1, dt * 5); scriveCodice(ctx, t, aCod);
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /* SCIENZE APPLICATE DI GIORNO (01/01/2027): scheda madre vera, in 3D, vista dall'alto (img/sfondi/applicate). I dati sono impulsi di luce che corrono sulle piste:
     percorsi, componenti e led vengono dallo stesso file usato per il modello 3D, quindi coincidono con il disegno */
  const SCHEDA = {"desk":{"W":2000,"H":1188,"b":[[116,86,125,86],[116,88,125,88],[116,90,125,90],[116,92,125,92],[116,94,125,94],[116,96,125,96],[116,98,125,98],[116,100,125,100],[48,98,54,98,58,94],[48,96,55,96,58,93],[48,94,55,94,58,91],[48,92,55,92,58,89],[48,90,55,90,58,87],[78,94,81,97,84,97],[78,93,81,96,84,96],[78,92,81,95,84,95],[78,91,81,94,84,94],[78,90,81,93,84,93],[78,89,81,92,84,92],[78,88,81,91,84,91],[78,87,81,90,84,90],[27,30,73,76,89,76,90,77],[29,30,74,75,90,75,92,77],[31,30,75,74,91,74,94,77],[166,27,117,76,105,76,104,77],[164,27,116,75,104,75,102,77],[189,31,189,63,171,81],[188,31,188,63,170,81],[187,31,187,63,169,81],[186,31,186,63,168,81],[185,31,185,63,167,81],[149,90,158,90,160,88],[149,92,158,92,160,90],[149,94,158,94,160,92],[178,86,181,86,182,87],[178,88,182,88],[178,90,182,90],[178,92,182,92],[178,94,182,94],[22,76,22,41,11,30],[24,76,24,41,13,30],[26,76,26,41,15,30],[94,110,91,113,37,113,36,112],[95,110,91,114,37,114,35,112],[96,110,91,115,37,115,34,112],[97,110,91,116,37,116,33,112],[98,110,91,117,37,117,32,112],[107,110,114,117,149,117,167,99],[106,110,114,118,149,118,168,99]],"r":[[63,13,84,13,97,26],[63,15,76,28,97,28],[63,17,76,30,97,30],[58,7,58,20,54,24],[58,9,59,10,59,22,55,26,54,26],[58,11,52,17,52,27,53,28,54,28],[97,14,89,14,84,9],[99,14,99,13,95,9,86,9],[101,14,101,13,96,8,89,8,88,9],[90,4,69,4,61,12,61,30,66,35],[92,4,94,4,103,13,103,27,95,35,68,35],[94,4,95,4,104,13,104,27,95,36,71,36,70,35],[129,12,116,12,110,18],[69,38,75,44,75,46],[71,38,77,44,77,46],[73,38,79,44,79,46],[75,38,81,44,81,46],[77,38,83,44,83,46],[79,38,85,44,85,46],[164,53,164,60,169,65],[164,55,163,56,163,62,168,67,169,67],[164,57,171,64,171,68,170,69,169,69],[30,45,38,53,40,53],[137,48,137,37,130,30],[142,18,152,18,153,19],[142,20,143,21,153,21],[161,39,170,48,172,48],[161,41,170,50,172,50],[161,43,170,52,172,52],[48,27,48,14,40,6,28,6],[123,34,131,26,131,22],[177,38,169,30,168,30],[177,40,176,40,168,32],[177,42,176,42,168,34],[107,59,96,48,96,45],[152,64,156,68,161,68],[152,66,156,70,161,70],[152,68,156,72,161,72],[152,70,156,74,161,74],[152,72,156,76,161,76],[152,74,156,78,161,78],[2,3,30,3,31,2],[107,33,124,50,138,50,141,47,141,42],[107,35,123,51,138,51,142,47,142,45,141,44],[71,44,71,55,70,56],[71,46,72,47,72,57,71,58,70,58],[71,48,68,51,68,59,69,60,70,60],[35,65,55,65,56,66],[37,65,38,64,57,64,58,65,58,66],[39,65,42,68,59,68,60,67,60,66],[15,72,3,60,3,57],[161,49,163,49,173,59,173,65],[161,51,161,64,168,71,170,71,173,68,173,67],[161,53,160,53,159,52,159,48,160,47,162,47,175,60,175,68,174,69,173,69],[125,42,117,34,115,34],[110,51,110,59,107,62,79,62],[112,51,112,58,107,63,82,63,81,62],[123,22,125,20,137,20,141,24],[141,29,143,27,143,23,142,22,141,22,137,18,137,9],[118,28,109,28,102,35,102,41],[120,28,120,27,119,26,110,26,100,36,100,42,101,43,103,43,104,42,104,41],[122,28,122,27,120,25,110,25,99,36,99,42,101,44,104,44,106,42,106,41],[5,86,5,93,8,96],[7,86,10,89,10,96],[66,79,58,71,52,71],[177,106,167,116,166,116],[181,39,173,31,173,14,172,13,156,13,155,14,155,22,153,24,152,24],[133,9,120,9,112,1],[114,17,128,17,135,10,135,8,132,5,127,5],[46,42,52,36,54,36],[81,53,91,43,99,43,105,49,113,49,122,58,122,59],[81,55,77,59,77,63,78,64,119,64,122,61],[76,52,76,63,86,73,100,73,101,74],[41,32,53,32,56,35,56,42],[194,64,194,49],[196,64,196,49],[198,64,198,49],[149,61,149,57,160,46,163,46,171,54,174,54,180,48],[149,63,150,64,150,75,155,80,165,80,180,65,180,50],[149,65,148,65,147,64,147,50,160,37,169,37,178,46,181,46,182,47,182,51,181,52,180,52],[15,64,6,55,6,43],[175,102,176,102,181,107,181,113,185,117],[18,53,13,48,13,43],[20,53,20,48,15,43],[56,103,65,103,66,102],[56,105,65,105,66,104],[56,107,65,107,66,106],[171,4,182,4],[171,6,182,6],[171,8,182,8],[37,72,31,66,31,55],[37,74,36,74,30,68,30,58,31,57],[57,77,55,77,47,69,36,69,33,66,33,64,44,53,45,53],[63,5,51,5,47,9],[119,66,102,66,100,68],[2,89,2,83,9,76],[2,91,1,91,0,90,0,82,8,74,10,74,11,75,11,77,10,78,9,78],[119,4,122,1,134,1],[121,4,122,3,135,3,136,2,136,1],[6,35,11,40,11,49,19,57,20,57],[53,41,53,47,61,55]],"l":[[643,557],[113,547],[1583,617],[1253,587],[863,407],[993,567],[1773,627],[443,37]]},"mob":{"W":900,"H":1950,"b":[[62,117,66,113,66,111],[64,117,68,113,68,111],[66,117,70,113,70,111],[68,117,72,113,72,111],[28,126,43,126,45,128],[28,128,43,128,45,130],[28,130,43,130,45,132],[28,132,43,132,45,134],[16,108,16,119,18,121],[18,108,18,119,20,121],[20,108,20,119,22,121],[26,108,34,116,48,116,49,117],[28,108,35,115,49,115,51,117],[30,108,36,114,50,114,53,117],[16,70,16,77,17,78],[18,70,18,77,19,78],[57,60,46,60,28,78],[57,62,46,62,30,78],[57,64,46,64,32,78],[38,154,46,146,51,146,52,145],[40,154,47,147,52,147,54,145],[42,154,48,148,53,148,56,145],[62,145,68,151,68,157],[64,145,70,151,70,157],[66,145,72,151,72,157],[68,173,68,176],[70,173,70,176],[72,173,72,176],[59,88,39,88,37,90],[59,90,39,90,37,92],[59,92,39,92,37,94],[59,94,39,94,37,96],[55,160,59,160,62,163],[55,161,59,161,62,164],[55,162,59,162,62,165],[55,163,59,163,62,166],[55,164,59,164,62,167]],"r":[[32,25,53,25,66,38],[32,27,45,40,66,40],[32,29,45,42,66,42],[30,13,30,26,26,30],[30,15,24,21,24,31,25,32,26,32],[30,17,31,17,32,16,32,12,31,11,29,11,23,17,23,32,25,34,26,34],[87,21,71,37,71,46],[87,23,87,33,72,48,71,48],[87,25,88,26,88,34,72,50,71,50],[76,118,83,111,83,106],[78,118,85,111,85,106],[31,40,38,47,38,53],[33,40,40,47,40,53],[35,40,42,47,42,53],[37,40,44,47,44,53],[3,126,3,145,1,147],[53,17,62,26,73,26],[27,179,9,179,1,187],[29,179,29,180,22,187,3,187],[31,179,31,180,23,188,6,188,5,187],[25,53,5,33,5,32],[34,11,43,11,44,12],[34,13,35,14,44,14],[34,15,35,16,44,16],[34,17,35,18,44,18],[34,19,35,20,44,20],[34,21,35,22,44,22],[25,2,4,23,2,23],[25,4,4,25,2,25],[88,127,88,106,82,100,81,100],[86,75,86,94],[86,77,84,79,84,95,85,96,86,96],[77,127,81,131,86,131],[77,129,81,133,86,133],[77,131,81,135,86,135],[77,133,81,137,86,137],[77,135,81,139,86,139],[77,137,81,141,86,141],[84,64,84,57,79,52,50,52,45,57],[81,174,81,149],[7,54,23,54,29,60,32,60],[7,56,24,56,30,62,32,62],[60,47,53,47,45,55,43,55,28,70],[8,139,8,122,3,117],[48,193,48,176,46,174],[59,4,47,4,45,2],[61,4,61,3,60,2,47,2],[63,4,63,3,61,1,50,1,49,2],[77,5,77,11,81,15],[79,5,83,9,83,15],[81,5,85,9,85,15],[20,152,6,152,4,154,4,171,7,174],[63,50,68,45,68,36,59,27],[32,146,11,146,2,155,2,169],[32,148,33,148,34,147,34,145,33,144,12,144,0,156,0,170,1,171,2,171],[13,37,3,27,1,27,0,26,0,22,18,4],[63,10,68,15,74,15],[10,2,12,0,38,0,49,11],[47,109,47,103,51,99],[43,191,47,195,49,195,50,194,50,182],[20,41,20,17,32,5],[75,142,82,142,85,145],[77,142,82,147,86,147,87,146,87,145],[51,110,50,111,46,111,41,106,41,99],[33,183,26,190,21,190],[33,185,26,192,21,192],[13,173,36,173,37,174],[10,25,16,31,16,39],[64,7,69,7,76,14,76,26,72,30,70,30],[14,111,7,111,1,105],[62,21,56,15,48,15],[81,51,89,59,89,76],[16,26,16,18,31,3,37,3,41,7],[78,48,89,37,89,20,86,17,80,17,78,15],[50,78,43,85],[52,78,52,79,46,85,45,85],[54,78,54,79,48,85,47,85],[56,78,56,79,50,85,49,85],[66,24,66,22,50,6],[68,24,68,22,52,6],[12,45,2,55,2,67],[12,47,13,47,14,46,14,44,13,43,11,43,0,54,0,68,1,69,2,69],[2,33,2,42,1,43],[2,35,3,36,3,44,2,45,1,45]],"l":[[23,997],[413,1217],[203,1757],[243,1497],[833,677],[803,207],[843,1707],[563,1027]]}};
  function scheda3D(W, H, V) {
    const tipo = W < 700 && H > W ? "mob" : "desk", S = SCHEDA[tipo], q = Math.max(W / S.W, H / S.H), ox = (W - S.W * q) / 2, oy = (H - S.H * q) / 2, X = x => ox + x * 10 * q, Y = y => oy + y * 10 * q, stretto = W < 600;
    let I = null, riserva = null, fondo = null; const pronto = carica("scheda-" + tipo, "applicate").then(i => { I = i; fondo = tela(W, H, c => c.drawImage(i, ox, oy, S.W * q, S.H * q)); }, () => { riserva = scienzeApplicate(W, H); });
    const vie = [].concat(S.b.map(p => ({ p, bus: true })), S.r.map(p => ({ p }))).map(v => { const P = []; for (let i = 0; i < v.p.length; i += 2) P.push([X(v.p[i]), Y(v.p[i + 1])]); const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return { P, L, l: L[L.length - 1], bus: v.bus }; }).filter(v => v.l > 16 && v.P.some(([x, y]) => x > 0 && x < W && y > 0 && y < H));
    const punto = (v, d) => { let i = 1; while (i < v.L.length - 1 && v.L[i] < d) i++; const u = (d - v.L[i - 1]) / (v.L[i] - v.L[i - 1]); return [v.P[i - 1][0] + (v.P[i][0] - v.P[i - 1][0]) * u, v.P[i - 1][1] + (v.P[i][1] - v.P[i - 1][1]) * u]; };
    const luce = (r, g, b) => { const c = nuovaTela(); c.width = c.height = 64; const x = c.getContext("2d"), G = x.createRadialGradient(32, 32, 0, 32, 32, 32); [[0, 1], [0.10, 0.9], [0.22, 0.42], [0.45, 0.15], [1, 0]].forEach(([s, a]) => G.addColorStop(s, `rgba(${r},${g},${b},${a})`)); x.fillStyle = G; x.fillRect(0, 0, 64, 64); return c; };
    const blu = luce(0, 128, 255), verde = luce(20, 225, 95), bianca = luce(255, 255, 255);
    const bus = vie.filter(v => v.bus), altre = vie.filter(v => !v.bus), impulsi = [], lampi = [], nI = Math.round(Math.max(stretto ? 16 : 24, Math.min(54, W * H / 26000)));
    const nasce = (meta) => { const v = scegli(Math.random() < 0.62 && bus.length ? bus : altre); if (!v || impulsi.filter(o => o.v === v).length > 1) return; impulsi.push({ v, d: meta ? rnd(0, v.l) : 0, verso: Math.random() < 0.5 ? 1 : -1, vel: (v.bus ? rnd(95, 175) : rnd(55, 110)) * (stretto ? 0.75 : 1), coda: v.bus ? rnd(46, 80) : rnd(24, 44) }); };
    for (let i = 0; i < nI; i++) nasce(true);
    const led = S.l.map(([x, y]) => ({ x: ox + x * q, y: oy + y * q, f: rnd(0, 7), v: rnd(1.5, 6) })), K = Math.max(0.8, q * 1.35); let prossimo = 0;
    return {
      pronto,
      disegna(ctx, t, dt) {
        if (riserva) { riserva.disegna(ctx, t, dt); return; }
        if (!fondo) { ctx.fillStyle = "#cddbd6"; ctx.fillRect(0, 0, W, H); return; }
        ctx.drawImage(fondo, 0, 0, W, H);
        led.forEach(l => { const a = Math.sin(t * l.v + l.f) * Math.sin(t * l.v * 0.37 + l.f * 2) > -0.1 ? 1 : 0.12, r = 15 * K; ctx.globalAlpha = 0.75 * a; ctx.drawImage(verde, l.x - r, l.y - r, r * 2, r * 2); });
        prossimo -= dt; if (prossimo <= 0) { prossimo = 0.05; if (impulsi.length < nI) nasce(); }
        for (let i = impulsi.length - 1; i >= 0; i--) { const m = impulsi[i], v = m.v, prima = m.d; m.d += m.vel * dt; if (prima < v.l && m.d >= v.l) lampi.push({ p: punto(v, m.verso > 0 ? v.l : 0), u: 0 }); if (m.d - m.coda > v.l) { impulsi.splice(i, 1); continue; }
          const n = Math.ceil(m.coda / 3.2); for (let k = n; k >= 0; k--) { const d = m.d - k * 3.2; if (d < 0 || d > v.l) continue; const [x, y] = punto(v, m.verso > 0 ? d : v.l - d), e = 1 - k / (n + 1), r = (k ? 3 + 4.6 * e : 14) * K; ctx.globalAlpha = (k ? 0.9 * Math.pow(e, 1.5) : 0.95); ctx.drawImage(blu, x - r, y - r, r * 2, r * 2); if (k < 3) { const z = (3.4 - k * 0.7) * K; ctx.globalAlpha = 0.95 * e; ctx.drawImage(bianca, x - z, y - z, z * 2, z * 2); } } }
        for (let i = lampi.length - 1; i >= 0; i--) { const l = lampi[i]; l.u += dt / 0.45; if (l.u >= 1) { lampi.splice(i, 1); continue; } const r = (9 + 12 * l.u) * K; ctx.globalAlpha = 0.8 * (1 - l.u); ctx.drawImage(blu, l.p[0] - r, l.p[1] - r, r * 2, r * 2); }
        ctx.globalAlpha = 1;
      }
    };
  }
  /* SCIENZE APPLICATE DI NOTTE (02/01/2027): pioggia di 0 e 1, cifre piene in 3D (modelli ripresi da 24 angoli) a tre distanze. Ogni cifra cade, rimbalza un poco sul pavimento
     bagnato, si rovescia e, distesa a terra, si frantuma in schegge. I riflessi sull'acqua non sono un'immagine fissa: sono le cifre di quel momento, capovolte, sfocate e increspate. Le colonne non si coprono e dietro al titolo non passa nessuna cifra */
  function pioggia3D(W, H, V) {
    const stretto = W < 600, CC = 132, oriz = H * (stretto ? 0.80 : 0.79), suolo = H - oriz;
    let I = null, riserva = null; const pronto = carica("cifre3d", "applicate").then(i => { I = [i]; sfoca(i); }, () => { riserva = matrix(W, H); });
    /* copia delle cifre schiacciata in verticale: ridisegnata grande diventa il riflesso sfocato; specchio: il foglio su cui si compongono i riflessi, a metà definizione */
    const foglio = (w, h) => { const c = nuovaTela(); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
    let molli = null; const SX = 4, SY = 11; function sfoca(i) { molli = foglio(i.width / SX, i.height / SY); const q = molli.getContext("2d"); q.imageSmoothingQuality = "high"; q.drawImage(i, 0, 0, molli.width, molli.height); }
    const specchio = foglio(W / 2, suolo / 2), sp = specchio.getContext("2d"); sp.scale(0.5, 0.5); sp.translate(0, -oriz);
    const fondo = (() => { const c = foglio(8, 128), q = c.getContext("2d"), g = q.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, "#020604"); g.addColorStop(0.12, "#04100a"); g.addColorStop(1, "#020805"); q.fillStyle = g; q.fillRect(0, 0, 8, 128); return c; })();
    const colonne = [], urti = [], schegge = [], onde = [], piani = [{ z: 2.5, n: 1, a: 0.55 }, { z: 1.6, n: 0.8, a: 0.85 }, { z: 1, n: 0.42, a: 1 }], lato = stretto ? 31 : 42, PASSO = 1.85;
    const nuova = c => ({ d: Math.random() < 0.5 ? 0 : 1, lato: Math.random() < 0.5 ? 1 : -1, f: rnd(0, 7), v: rnd(0.7, 1.5) });
    [2, 1, 0].forEach(j => { const P = piani[j], g = lato / P.z, n = Math.round(W / g * P.n * 0.66); for (let i = 0, prove = 0; i < n && prove < 2500; prove++) { const x = rnd(g * 0.6, W - g * 0.6); if (colonne.some(o => Math.abs(o.x - x) < (o.g + g) * 0.52)) continue; i++;
      const c = { j, g, x, a: P.a, base: oriz + suolo * (j === 0 ? rnd(0.05, 0.16) : j === 1 ? rnd(0.26, 0.48) : rnd(0.62, 0.86)) }; riparti(c, true); colonne.push(c); } });
    /* y: piede della prima cifra (la più bassa); le altre stanno sopra, a distanza costante */
    function riparti(c, subito) { const h = c.g * PASSO; c.v = rnd(2.4, 2.9) * c.g * [1.7, 1.2, 1][c.j]; c.fila = Array.from({ length: Math.round(rnd(7, 15) * [1.9, 1.35, 1][c.j]) }, () => nuova(c)); c.tot = c.fila.length; c.y = subito ? rnd(-h * 4, c.base) : rnd(-h * 1.5, 0); }
    /* angolo in gradi → casella: lo 0 ha 12 pose (è uguale visto da dietro), l'1 ne ha 24 */
    function posa(ctx, d, gradi, luce, x, y, g, rot, sy) { let k = Math.round(((gradi % 360) + 360) % 360 / 15) % 24, riga = (luce ? 3 : 0) + (d ? 1 : 0); if (!d) k %= 12; else if (k >= 12) { k -= 12; riga++; } const q = g * 1.72; if (rot || sy) { ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); if (sy) ctx.scale(1, sy); ctx.drawImage(I[0], k * CC, riga * CC, CC, CC, -q / 2, -q / 2, q, q); ctx.restore(); } else ctx.drawImage(I[0], k * CC, riga * CC, CC, CC, x - q / 2, y - q / 2, q, q); }
    function casella(d, gradi, luce) { let k = Math.round(((gradi % 360) + 360) % 360 / 15) % 24, riga = (luce ? 3 : 0) + (d ? 1 : 0); if (!d) k %= 12; else if (k >= 12) { k -= 12; riga++; } return [k, riga]; }
    /* riflesso di una cifra (o scheggia): specchiata rispetto al punto d'appoggio, allungata e tanto più debole quanto più è in alto */
    function rifletti(k, riga, x, y, g, rot, base, a, q0) { const sotto = base - y, f = 1 - sotto / (suolo * 1.5); if (f <= 0) return; const r = base + sotto * 1.05, q = g * (q0 || 1.72); if (r - q > H) return; sp.globalAlpha = a * 0.85 * f; sp.save(); sp.translate(x, r); if (rot) sp.rotate(-rot); sp.scale(1, -1.3); sp.drawImage(molli, k * CC / SX, riga * CC / SY, CC / SX, CC / SY, -q / 2, -q / 2, q, q); sp.restore(); }
    const lista = [];
    return {
      scura: true, pronto,
      disegna(ctx, t, dt) {
        if (riserva) { riserva.disegna(ctx, t, dt); return; }
        ctx.fillStyle = "#020604"; ctx.fillRect(0, 0, W, H); if (!I) return; const T = V.fissi[0], al = (x, y, g) => T && Math.abs(x - T.x) < T.hw + g * 0.45 && Math.abs(y - T.y) < T.hh + g * 0.6;
        ctx.drawImage(fondo, 0, oriz, W, suolo); lista.length = 0; sp.globalCompositeOperation = "source-over"; sp.clearRect(0, oriz, W, suolo); sp.globalCompositeOperation = "lighter";
        /* cifre in caduta */
        for (const c of colonne) { const h = c.g * PASSO; c.y += c.v * dt;
          while (c.fila.length && c.y >= c.base) { const n = c.fila.shift(); c.y -= h; urti.push({ c, n, x: c.x, y: c.base - c.g * 0.52, vx: n.lato * c.g * rnd(1.9, 2.7), vy: -c.g * rnd(3, 3.5), gradi: n.lato * 38, giro: n.lato * rnd(220, 420), rot: 0, vr: n.lato * rnd(0.8, 2.2) }); onde.push({ x: c.x, y: c.base, g: c.g, a: c.a, u: 0 }); }
          if (!c.fila.length) { riparti(c); continue; }
          c.fila.forEach((n, k) => { const y = c.y - c.g * 0.52 - k * h; if (y < -c.g) return; if (al(c.x, y, c.g)) return; const e = 1 - (k + c.tot - c.fila.length) / (c.tot + 2), gradi = n.lato * 38 + 20 * Math.sin(t * n.v + n.f), a = c.a * (0.16 + 0.84 * Math.pow(Math.max(0, e), 0.9)), luce = k === 0;
            lista.push([n.d, gradi, luce, c.x, y, c.g, 0, a]); rifletti(...casella(n.d, gradi, luce), c.x, y, c.g, 0, c.base, a); }); }
        /* un rimbalzo, poi la cifra si rovescia dalla parte opposta alla colonna e quando è distesa a terra si frantuma */
        for (let i = urti.length - 1; i >= 0; i--) { const u = urti[i], c = u.c, g = c.g, v = u.n.lato;
          if (!u.giu) { u.vy += g * 21 * dt * (c.j === 2 ? 1 : 1.25); u.x += u.vx * dt; u.y += u.vy * dt; u.gradi += u.giro * dt; u.rot += u.vr * dt; if (u.vy > 0 && u.y >= c.base - g * 0.50) { u.giu = true; u.piede = u.x; u.rot = Math.max(0.16, Math.abs(u.rot)) * v; u.w = 2.2; onde.push({ x: u.x, y: c.base, g: g * 0.7, a: c.a, u: 0 }); } }
          else { u.w += 24 * dt; u.rot += v * u.w * dt; u.gradi += (Math.round(u.gradi / 180) * 180 + v * 25 - u.gradi) * Math.min(1, dt * 9); const r = Math.min(Math.PI / 2, Math.abs(u.rot)); u.rot = r * v; u.x = u.piede + v * Math.sin(r) * g * 0.52; u.y = c.base - g * (0.52 * Math.cos(r) + 0.24 * Math.sin(r));
            if (r >= Math.PI / 2) { urti.splice(i, 1); onde.push({ x: u.x, y: c.base, g, a: c.a, u: 0 }); const m = c.j === 2 ? 16 : c.j === 1 ? 10 : 6; for (let k = 0; k < m; k++) { const z = rnd(-0.56, 0.56) * g; schegge.push({ x: u.x + z, y: u.y + rnd(-0.16, 0.16) * g, vx: z * rnd(1.5, 4) + v * g * 0.5, vy: -g * rnd(1.4, 4.6), g: g * rnd(0.10, 0.28), k: Math.floor(rnd(0, 12)), rot: rnd(0, 7), vr: rnd(-9, 9), base: c.base, a: c.a, vita: 0, d: rnd(0.5, 1) }); } continue; } }
          lista.push([u.n.d, u.gradi, true, u.x, u.y, g, u.rot || 1e-4, c.a]); rifletti(...casella(u.n.d, u.gradi, true), u.x, u.y, g, u.rot, c.base, c.a); }
        for (const s of schegge) rifletti(s.k, 6, s.x, s.y, s.g, s.rot, s.base, s.a * (1 - s.vita), 2);
        /* specchio sull'acqua, a strisce che ondeggiano (più ampie in primo piano) */
        ctx.save(); ctx.globalCompositeOperation = "lighter"; const alt = 2; for (let y = 0; y < suolo; y += alt) { const p = y / suolo, d = Math.sin(y * 0.30 - t * 3.1) * (0.5 + 2.6 * p) + Math.sin(y * 0.13 + t * 1.7) * (0.4 + 2.2 * p); ctx.globalAlpha = 0.8 + 0.2 * Math.sin(y * 0.42 - t * 4.3); ctx.drawImage(specchio, 0, y / 2, W / 2, alt / 2, d, oriz + y, W, alt); } ctx.restore(); ctx.globalAlpha = 1;
        for (let i = onde.length - 1; i >= 0; i--) { const o = onde[i]; o.u += dt / 0.8; if (o.u >= 1) { onde.splice(i, 1); continue; } ctx.strokeStyle = `rgba(90,255,140,${0.45 * o.a * (1 - o.u)})`; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(o.x, o.y, o.g * (0.3 + 1.2 * o.u), o.g * (0.08 + 0.3 * o.u), 0, 0, 7); ctx.stroke(); }
        for (const [d, gradi, luce, x, y, g, rot, a] of lista) { ctx.globalAlpha = a; posa(ctx, d, gradi, luce, x, y, g, rot); }
        for (let i = schegge.length - 1; i >= 0; i--) { const s = schegge[i]; s.vita += dt / s.d; if (s.vita >= 1) { schegge.splice(i, 1); continue; } s.vy += 15 * lato * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.rot += s.vr * dt; if (s.y > s.base - s.g * 0.3) { s.y = s.base - s.g * 0.3; s.vy *= -0.35; s.vx *= 0.6; s.vr *= 0.5; }
          const q = s.g * 2 * (1 - 0.35 * s.vita); ctx.save(); ctx.globalAlpha = s.a * (1 - s.vita * s.vita); ctx.translate(s.x, s.y); ctx.rotate(s.rot); ctx.drawImage(I[0], s.k * CC, 6 * CC, CC, CC, -q / 2, -q / 2, q, q); ctx.restore(); }
        ctx.globalAlpha = 1;
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /* ARTISTICO, GIORNO E NOTTE (01/01/2027): un foglio da acquerello visto dall'alto. È un unico processo (idea del docente): cade una goccia di vernice, diventa uno schizzo
     lucido in rilievo, la carta lo assorbe e lo stesso colore si allarga dal suo contorno, schiarisce e sparisce. Lo schizzo svanisce solo quando la macchia bagnata lo contiene già tutto. Nessuna macchia nasce senza la sua goccia. Di notte la vernice è fluorescente,
     sotto una lampada UV. Le forme sono modelli 3D (img/sfondi/artistico), la tinta la dà il sito. Uno schizzo non cade sopra un altro né sopra titoli e riquadri (V.fissi) */
  function artistico3D(W, H, V, notte) {
    const stretto = W < 600, C = stretto ? 320 : 460, CA = stretto ? 224 : 352, LARGA = 1.65, tipo = stretto ? "-mob" : "-desk";      // C, CA: lato delle caselle nelle immagini; LARGA: la casella della macchia è più grande di quella dello schizzo
    const TINTE = notte ? ["#ff2bd6", "#ff6b00", "#b026ff", "#ffd400", "#ff1744", "#2fd46a", "#3d6dff", "#12c8e0"] : ["#e3202b", "#f6760a", "#f9ba05", "#169a48", "#08a3a8", "#1a5fdb", "#4a37cc", "#9237c6", "#e21c74"];
    let I = null, riserva = null, mazzo = [], ultimo = -1;
    /* la carta compare subito, poi la vernice */
    const fogli = ["vernice" + tipo, "riflessi" + tipo, "ombre" + tipo, "assorbita" + tipo, notte ? "carta-notte" : "carta"].map(n => carica(n, "artistico"));
    fogli[4].then(c => prepara(c), () => 0);
    const pronto = Promise.all(fogli).then(a => { I = a; }, () => { riserva = artistico(W, H, notte); });
    /* tutti i colori prima di ripeterne uno, e mai lo stesso di chi sta vicino */
    const colore = (x, y, L, D) => { const m = mazzo; if (m.length < 4) m.unshift(...TINTE.slice().sort(() => Math.random() - 0.5)); const vicini = L.filter(o => Math.hypot(o.x - x, o.y - y) < D).map(o => o.c); let k = m.length - 1; while (k > 0 && vicini.includes(m[k])) k--; if (vicini.includes(m[k])) k = m.length - 1; return m.splice(k, 1)[0]; };
    const foglioN = (w, h) => { const c = nuovaTela(); c.width = w; c.height = h; return [c, c.getContext("2d")]; };
    /* ---- foglio: grana della carta e luce della finestra (di giorno) o lampada UV (di notte) ---- */
    let base = null, strato = null, attesa = 0;
    function prepara(carta) {
      base = tela(W, H, c => {
        const p = c.createPattern(carta, "repeat"); if (p.setTransform) p.setTransform(new DOMMatrix().scale(0.5)); c.fillStyle = p; c.fillRect(0, 0, W, H); c.globalCompositeOperation = "multiply";
        const L = Math.hypot(W, H);
        if (notte) { const g = c.createRadialGradient(W * 0.5, -H * 0.12, 0, W * 0.5, -H * 0.12, L * 0.95); g.addColorStop(0, "#3a2380"); g.addColorStop(0.35, "#1d1450"); g.addColorStop(0.75, "#0d0a28"); g.addColorStop(1, "#070616"); c.fillStyle = g; }
        else { const g = c.createRadialGradient(W * 0.12, 0, 0, W * 0.12, 0, L * 1.05); g.addColorStop(0, "#ffffff"); g.addColorStop(0.5, "#fdfbf6"); g.addColorStop(1, "#ece7de"); c.fillStyle = g; }
        c.fillRect(0, 0, W, H);
      });
    }
    /* ---- figurine già colorate: si preparano una volta per forma e colore ---- */
    const pronte = {};
    function vernice(i, col) {
      const k = i + col; if (pronte[k]) return pronte[k]; const [c, q] = foglioN(C, C), sx = (i % 3) * C, sy = Math.floor(i / 3) * C, m = (im, op, a) => { q.globalCompositeOperation = op; q.globalAlpha = a; q.drawImage(im, sx, sy, C, C, 0, 0, C, C); q.globalAlpha = 1; };
      const g = q.createRadialGradient(C * 0.42, C * 0.40, 0, C * 0.5, C * 0.5, C * 0.42); g.addColorStop(0, schiarisci(col, notte ? 0.22 : 0.10)); g.addColorStop(0.45, col); g.addColorStop(1, scurisci(col, notte ? 0.02 : 0.10)); q.fillStyle = g; q.fillRect(0, 0, C, C);
      m(I[0], "multiply", notte ? 0.5 : 0.84); m(I[0], "destination-in", 1); m(I[1], "source-atop", notte ? 0.62 : 0.95); if (i < 8) m(I[2], "destination-over", notte ? 0.55 : 0.72); return pronte[k] = c;
    }
    /* macchia bagnata: 4 stadi (k), ognuno contiene il precedente */
    function bagnato(i, k, col) { const n = "a" + i + k + col; if (pronte[n]) return pronte[n]; const [c, q] = foglioN(CA, CA); q.fillStyle = col; q.fillRect(0, 0, CA, CA); q.globalCompositeOperation = "destination-in"; q.drawImage(I[3], i * CA, k * CA, CA, CA, 0, 0, CA, CA); return pronte[n] = c; }
    function bagliore1(col) { const k = "b" + col; if (pronte[k]) return pronte[k]; const [c, q] = foglioN(128, 128), g = q.createRadialGradient(64, 64, 0, 64, 64, 64); [[0, 0.62], [0.25, 0.40], [0.5, 0.17], [0.75, 0.05], [1, 0]].forEach(([s, a]) => g.addColorStop(s, rgba(col, a))); q.fillStyle = g; q.fillRect(0, 0, 128, 128); return pronte[k] = c; }
    const [ombraG, qo] = foglioN(64, 64); { const g = qo.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "rgba(30,24,40,.6)"); g.addColorStop(0.5, "rgba(30,24,40,.25)"); g.addColorStop(1, "rgba(30,24,40,0)"); qo.fillStyle = g; qo.fillRect(0, 0, 64, 64); }
    /* ---- vita di uno schizzo, in secondi: il bagnato esce dal contorno (da BAGNA) e si allarga fino a LARGO; il lucido se ne va fra ASSORBE e ASCIUTTO, quando la macchia è già più grande; poi tutto schiarisce e sparisce (FINE) ---- */
    const BAGNA = 2, LARGO = 15, ASSORBE = 5, ASCIUTTO = 9, FINE = 21, volo = 0.55, CRESCE = [1.09, 1.11, 1.13];
    const schizzi = [], gocce = [], spruzzi = [], nS = stretto ? 6 : Math.max(5, Math.min(13, Math.round(W * H / 95000)));
    const passo01 = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
    function nuovaGoccia() {
      const lato = stretto ? rnd(130, 225) : rnd(165, 330), r = lato * 0.34;
      for (let k = 0; k < 60; k++) { const x = rnd(r * 0.7, W - r * 0.7), y = rnd(70 + r * 0.6, H - r * 0.7), b = { f: "c", x, y, r };
        if (V.fissi.some(f => contatto(b, f)) || gocce.concat(schizzi.filter(o => o.vita < 13)).some(o => Math.hypot(o.x - x, o.y - y) < (o.r + r) * (o.vita > 9 ? 0.9 : 1.2))) continue;
        const T = V.fissi[0]; if (T && Math.hypot(Math.max(0, Math.abs(x - T.x) - T.hw), Math.max(0, Math.abs(y - T.y) - T.hh)) < lato * 0.63) continue;      // nemmeno la macchia allargata arriva al titolo
        let i; do i = Math.floor(rnd(0, 8)); while (i === ultimo); ultimo = i;
        gocce.push({ x, y, r, lato, i, c: colore(x, y, schizzi.concat(gocce), stretto ? 260 : 430), u: 0, ritmo: rnd(0.8, 1.45), dx: rnd(-26, 26) }); if (I) vernice(i, gocce[gocce.length - 1].c); return; }      // la figurina si prepara mentre la goccia cade
    }
    let prossimaG = 0.1, cadute = 0;
    return {
      scura: !!notte, pronto,
      disegna(ctx, t, dt) {
        if (riserva) { riserva.disegna(ctx, t, dt); return; }
        /* foglio e macchie bagnate cambiano piano: si ridisegnano 10 volte al secondo (8 sul telefono), gli altri fotogrammi riusano lo stesso strato */
        attesa -= dt; if (base && attesa <= 0) { attesa = stretto ? 0.125 : 0.1; if (!strato) { strato = nuovaTela(); const d = Math.min(DENS, 2); strato.width = Math.ceil(W * d); strato.height = Math.ceil(H * d); strato.getContext("2d").scale(d, d); }
          const q = strato.getContext("2d"); q.globalAlpha = 1; q.globalCompositeOperation = "copy"; q.drawImage(base, 0, 0, W, H); q.globalCompositeOperation = notte ? "lighter" : "multiply"; let nuove = 0;
          if (I) schizzi.forEach(m => { const v = m.vita; if (v < BAGNA) return; const u = Math.min(1, (v - BAGNA) / (LARGO - BAGNA)), s = 3 * (1 - Math.pow(1 - u, 1.7)), k = Math.min(2, Math.floor(s)), f = s - k, g = CRESCE[k];      // s: da 0 (contorno) a 3 (macchia larga)
            const a = passo01(BAGNA, BAGNA + 1.2, v) * (1 - 0.20 * s) * (1 - passo01(FINE - 7, FINE, v)) * (m.via === undefined ? 1 : m.via) * (notte ? 0.62 : 0.95);      // più si allarga, più è chiara
            [[k, 1 - f, 1 + (g - 1) * f], [k + 1, f, 1 / g + (1 - 1 / g) * f]].forEach(([n, p, z]) => { if (p <= 0.01 || (!pronte["a" + m.i + n + m.c] && nuove++ > 1)) return; const l = m.lato * LARGA * z; q.globalAlpha = a * p; q.drawImage(bagnato(m.i, n, m.c), m.x - l / 2, m.y - l / 2, l, l); }); });
          q.globalAlpha = 1; }
        if (strato) ctx.drawImage(strato, 0, 0, W, H); else { ctx.fillStyle = notte ? "#0d0a28" : "#f8f5ef"; ctx.fillRect(0, 0, W, H); }
        prossimaG -= dt; if (prossimaG <= 0) { const freschi = schizzi.filter(s => s.vita < 9).length + gocce.length; prossimaG = cadute < 5 ? rnd(0.2, 0.45) : rnd(0.7, 1.5); if (freschi < nS) { nuovaGoccia(); cadute++; } }
        for (let i = gocce.length - 1; i >= 0; i--) { const g = gocce[i]; g.u += dt / volo; if (g.u >= 1) { gocce.splice(i, 1); schizzi.push(Object.assign(g, { vita: 0 }));
          for (let k = 0, n = Math.round(rnd(7, 13)); k < n; k++) { const a = rnd(0, 7), d = g.lato * rnd(0.28, 0.5); spruzzi.push({ x: g.x, y: g.y, vx: Math.cos(a) * d, vy: Math.sin(a) * d, u: 0, d: rnd(0.22, 0.42), r: g.lato * rnd(0.008, 0.022), c: g.c }); } } }
        for (let i = schizzi.length - 1; i >= 0; i--) { const s = schizzi[i]; s.vita += dt * (s.vita > 0.6 ? s.ritmo : 1); if (s.via === undefined && V.fissi[0] && contatto({ f: "c", x: s.x, y: s.y, r: s.r * 0.8 }, V.fissi[0])) s.via = 1; if (s.via !== undefined) s.via = Math.max(0, s.via - dt / 1.5); if (s.vita > FINE || s.via === 0) schizzi.splice(i, 1); }      // «via»: il titolo gli è passato sopra scorrendo la pagina
        if (!I) return;
        if (notte) { ctx.save(); ctx.globalCompositeOperation = "lighter"; for (const s of schizzi) { const e = Math.min(1, s.vita * 5) * (1 - 0.6 * passo01(ASSORBE, ASCIUTTO + 2, s.vita)) * (1 - passo01(ASCIUTTO, FINE - 3, s.vita)) * (s.via === undefined ? 1 : s.via), R = s.lato * 0.86; if (e <= 0) continue; ctx.globalAlpha = e * (0.88 + 0.12 * Math.sin(t * 1.7 + s.x)); ctx.drawImage(bagliore1(s.c), s.x - R, s.y - R, R * 2, R * 2); } ctx.restore(); }
        for (const s of schizzi) { if (s.vita >= ASCIUTTO) continue; const k = Math.min(1, s.vita / 0.26), e = k < 1 ? 0.22 + 0.84 * (1 - Math.pow(1 - k, 3)) : 1 + 0.06 * Math.exp(-(s.vita - 0.26) * 9), q = s.lato * e;
          ctx.globalAlpha = (1 - passo01(ASSORBE, ASCIUTTO, s.vita)) * (s.via === undefined ? 1 : s.via); ctx.drawImage(vernice(s.i, s.c), s.x - q / 2, s.y - q / 2, q, q); } ctx.globalAlpha = 1;
        /* goccioline lanciate dall'urto */
        for (let i = spruzzi.length - 1; i >= 0; i--) { const p = spruzzi[i]; p.u += dt / p.d; if (p.u >= 1) { spruzzi.splice(i, 1); continue; } const v = 1 - Math.pow(1 - p.u, 2), al = Math.sin(p.u * Math.PI), q = p.r * (1 + 0.9 * al) * 3.3, x = p.x + p.vx * v, y = p.y + p.vy * v - al * 9;
          ctx.globalAlpha = Math.min(1, (1 - p.u) * 4); if (!notte) ctx.drawImage(ombraG, p.x + p.vx * v + al * 8 - q * 0.5, p.y + p.vy * v + al * 8 - q * 0.5, q, q); ctx.drawImage(vernice(8, p.c), x - q / 2, y - q / 2, q, q); } ctx.globalAlpha = 1;
        /* gocce in volo: scendono verso il foglio, rimpiccioliscono e l'ombra va loro incontro */
        for (const g of gocce) { const z = 1 - g.u * g.u, R = g.lato * 0.085 * (1 + 1.3 * z), x = g.x + g.dx * z, y = g.y - z * Math.max(260, H * 0.5), q = R * 3.3, o = R * (2.4 + 1.6 * z), T = V.fissi[0], v = T ? Math.max(0, Math.min(1, (Math.hypot(Math.max(0, Math.abs(x - T.x) - T.hw), Math.max(0, Math.abs(y - T.y) - T.hh)) - R) / 26)) : 1;      // v: svanisce vicino al titolo
          if (notte) { ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = 0.8 * v; ctx.drawImage(bagliore1(g.c), x - R * 4, y - R * 4, R * 8, R * 8); ctx.globalAlpha = 0.5 * (1 - z); ctx.drawImage(bagliore1(g.c), g.x - g.lato / 2, g.y - g.lato / 2, g.lato, g.lato); ctx.restore(); }
          else { ctx.globalAlpha = 0.10 + 0.80 * (1 - z) * (1 - z); ctx.drawImage(ombraG, g.x + z * 70 - o / 2, g.y + z * 46 - o / 2, o, o); ctx.globalAlpha = 1; }
          ctx.save(); ctx.globalAlpha = v; ctx.translate(x, y); ctx.scale(1 - 0.10 * g.u, 1 + 0.22 * g.u); ctx.drawImage(vernice(8, g.c), -q / 2, -q / 2, q, q); ctx.restore(); }
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /* TRED, GIORNO E NOTTE (02/01/2027): valle sostenibile in 3D (img/sfondi/tred): fiume, boschi, campi, case con il tetto solare, campo fotovoltaico e pale eoliche che girano.
     Nel cielo il mosaico di esagoni di vetro; di giorno le foglie volano e diventano pixel, 0 e 1; di notte stelle, Luna, finestre accese, luci rosse sulle torri e lucciole.
     Nulla passa dietro al titolo (V.fissi[0]) */
  const TREDVALLE = {"desk":{"w":1600,"h":950,"hor":0.4,"pale":[[0.0375,0.2408,0.1712,0.939,1.1],[0.9665,0.2218,0.1682,0.955,1.15],[0.3627,0.3319,0.0954,0.98,2.13],[0.5803,0.3549,0.0804,0.989,2.53],[0.6935,0.3326,0.0623,0.969,3.27],[0.2413,0.328,0.0543,0.955,3.93],[0.722,0.3318,0.0427,0.955,5.0],[0.5056,0.373,0.0389,0.995,5.5]],"fiume":[[0.671,1.5643,0.1011],[0.6558,1.4455,0.0907],[0.639,1.3389,0.0804],[0.6204,1.2431,0.0703],[0.6001,1.1571,0.0603],[0.5782,1.0798,0.0506],[0.5552,1.0105,0.0413],[0.5317,0.9482,0.0328],[0.509,0.8922,0.0255],[0.4885,0.842,0.0201],[0.4726,0.7969,0.017],[0.464,0.7564,0.0166],[0.4656,0.7201,0.0184],[0.4799,0.6874,0.0215],[0.5081,0.6581,0.0237],[0.5486,0.6318,0.0231],[0.5889,0.6081,0.0187],[0.6196,0.5869,0.0126],[0.632,0.5678,0.0093],[0.6164,0.5507,0.0113],[0.5752,0.5353,0.0146],[0.5287,0.5215,0.0124],[0.5062,0.5091,0.0075],[0.5166,0.498,0.0094],[0.5267,0.488,0.0108],[0.4984,0.479,0.0064]],"cresta":[0.214,0.212,0.211,0.21,0.21,0.21,0.211,0.213,0.215,0.216,0.219,0.222,0.222,0.222,0.224,0.236,0.243,0.246,0.246,0.249,0.249,0.25,0.242,0.24,0.24,0.24,0.243,0.246,0.246,0.246,0.238,0.234,0.234,0.234,0.237,0.239,0.247,0.25,0.249,0.249,0.249,0.255,0.276,0.286,0.283,0.278,0.268,0.26,0.255,0.255,0.255,0.254,0.25,0.242,0.238,0.234,0.23,0.229,0.229,0.229,0.232,0.233,0.233,0.233,0.233,0.228,0.223,0.221,0.219,0.217,0.216,0.216,0.216,0.212,0.212,0.212,0.213,0.213,0.219,0.22],"fin":[[0.1538,0.8294],[0.1538,0.8127],[0.1673,0.8116],[0.1811,0.8264],[0.1478,0.8258],[0.1901,0.8051],[0.191,0.8167],[0.0942,0.7982],[0.1054,0.7993],[0.1009,0.7893],[0.0943,0.8096],[0.1292,0.7973],[0.1355,0.8087],[0.231,0.8108],[0.231,0.7948],[0.2424,0.7949],[0.2543,0.8103],[0.2543,0.7943],[0.2297,0.7866],[0.0847,0.7762],[0.0978,0.7896],[0.0978,0.7745],[0.0681,0.7708],[0.0666,0.7898],[0.1065,0.7704],[0.1076,0.7815],[0.1882,0.7723],[0.1999,0.7731],[0.2121,0.789],[0.2121,0.7739],[0.191,0.7646],[0.2232,0.771],[0.2709,0.7789],[0.2823,0.7636],[0.2939,0.777],[0.2939,0.7624],[0.2653,0.7759],[0.1503,0.757],[0.1617,0.7569],[0.1734,0.7706],[0.1734,0.7562],[0.1467,0.7683],[0.1847,0.7634],[0.3059,0.7925],[0.317,0.7787],[0.3286,0.7957],[0.3286,0.7803],[0.3094,0.7692],[0.3045,0.7881],[0.3396,0.7779],[0.3442,0.7891],[-0.0129,0.822],[-0.0129,0.8056],[0.0001,0.8053],[0.0134,0.8206],[0.0134,0.8043],[-0.011,0.7972],[0.025,0.8],[0.0292,0.8114]]},"mob":{"w":780,"h":1690,"hor":0.425,"pale":[[0.7535,0.4381,0.1048,0.955,0.87],[0.2738,0.3933,0.0611,0.969,1.73],[0.5926,0.4092,0.0398,0.98,2.73],[0.2195,0.399,0.0299,0.955,3.83],[0.7403,0.3902,0.0229,0.955,5.0]],"fiume":[[0.2684,1.0795,0.2073],[0.2645,1.0127,0.1859],[0.2662,0.9528,0.165],[0.2746,0.8989,0.1442],[0.291,0.8506,0.1238],[0.3166,0.8071,0.1038],[0.3524,0.7682,0.0847],[0.3989,0.7331,0.0672],[0.4553,0.7017,0.0523],[0.5194,0.6735,0.0412],[0.5864,0.6481,0.0349],[0.649,0.6254,0.034],[0.6976,0.6049,0.0378],[0.7219,0.5866,0.044],[0.7155,0.5701,0.0486],[0.6807,0.5553,0.0473],[0.6239,0.542,0.0383],[0.5757,0.53,0.0259],[0.5655,0.5193,0.0191],[0.5861,0.5097,0.0232],[0.5928,0.5011,0.0299],[0.5452,0.4933,0.0254],[0.4772,0.4863,0.0155],[0.4694,0.4801,0.0192],[0.4968,0.4745,0.0221],[0.4668,0.4694,0.0131]],"cresta":[0.342,0.342,0.341,0.34,0.339,0.337,0.336,0.335,0.335,0.335,0.336,0.338,0.34,0.34,0.339,0.339,0.338,0.338,0.338,0.339,0.337,0.335,0.333,0.332,0.332,0.332,0.333,0.334,0.334,0.336,0.338,0.34,0.341,0.34,0.34,0.34,0.34,0.341,0.342,0.346,0.352,0.358,0.364,0.359,0.355,0.354,0.354,0.354,0.355,0.357,0.359,0.359,0.357,0.355,0.352,0.349,0.347,0.345,0.344,0.344,0.344,0.344,0.344,0.343,0.343,0.343,0.342,0.34,0.337,0.336,0.335,0.334,0.333,0.33,0.329,0.329,0.329,0.329,0.329,0.329],"fin":[[0.1984,0.6832],[0.2238,0.6728],[0.2498,0.6817],[0.2637,0.669],[0.2615,0.6756],[0.0759,0.6709],[0.0759,0.6615],[0.1281,0.6719],[0.0783,0.656],[0.0699,0.668],[0.1506,0.6605],[0.1581,0.6669],[0.2997,0.6656],[0.2997,0.6564],[0.3533,0.6649],[0.3533,0.6557],[0.2862,0.6516],[0.2859,0.6633],[0.3692,0.6533],[0.3685,0.6597],[0.2016,0.6553],[0.2016,0.6465],[0.225,0.646],[0.1868,0.6536],[0.2575,0.6489]]}};
  function tred3D(W, H, V, notte) {
    const stretto = W < 600, tipo = W / H < 0.8 ? "mob" : "desk", E = TREDVALLE[tipo]; let I = null, riserva = null, arrivo = 0;
    const pronto = Promise.all([(notte ? "n-" : "") + "valle2-" + tipo, "rotore", "foglie60"].map(n => carica(n, "tred"))).then(a => { I = a; prepara(); }, () => { riserva = tred(W, H, notte); });
    const k = Math.max(W / E.w, H / E.h), iw = E.w * k, ih = E.h * k, x0 = (W - iw) / 2, y0 = Math.min(0, Math.max(H - ih, E.hor * (H - ih))), X = u => x0 + u * iw, Y = v => y0 + v * ih, orizz = Y(E.hor);
    const cresta = x => Y(E.cresta[Math.max(0, Math.min(79, Math.floor((x - x0) / iw * 80)))]), lontano = (x, y, r) => { const T = V.fissi[0]; if (!T) return 1; return Math.max(0, Math.min(1, (Math.hypot(Math.max(0, Math.abs(x - T.x) - T.hw), Math.max(0, Math.abs(y - T.y) - T.hh)) - r) / 24)); };
    const foglioN = (w, h) => { const c = nuovaTela(); c.width = Math.ceil(w); c.height = Math.ceil(h); return [c, c.getContext("2d")]; };
    /* ---- cielo ---- */
    let sx = stretto ? W * 0.87 : W * 0.72, sy = stretto ? 225 : 90, posto = false; const rl = stretto ? 14 : 20;      // Sole e Luna: sul computer sopra il titolo, sul telefono a destra del sottotitolo
    const vera = typeof lunaVera === "function", luna = notte && !vera && globo("Luna", rl, 0.3); if (luna) luna.aggiorna(0.2, 0.86, 0.1, 0.15);
    const fondo = tela(W, orizz + 40, c => {
      const g = c.createLinearGradient(0, 0, 0, orizz); (notte ? [[0, "#040817"], [0.45, "#0a1533"], [0.8, "#1a2f5c"], [1, "#34507f"]] : [[0, "#2f7fcb"], [0.4, "#6aaae2"], [0.75, "#a9d0ee"], [1, "#dcebf3"]]).forEach(([s, q]) => g.addColorStop(s, q)); c.fillStyle = g; c.fillRect(0, 0, W, orizz + 40);
      if (notte) { c.save(); c.translate(W * 0.36, orizz * 0.45); c.rotate(-0.5); c.globalCompositeOperation = "lighter"; for (let i = 0; i < 46; i++) { const r = rnd(40, 110) * (stretto ? 0.6 : 1), a = rnd(-1, 1) * W * 0.7, b = (Math.random() + Math.random() - 1) * 60, G = c.createRadialGradient(a, b, 0, a, b, r); G.addColorStop(0, `rgba(${scegli(["120,130,190", "150,140,180", "100,125,190"])},.055)`); G.addColorStop(1, "rgba(120,130,190,0)"); c.fillStyle = G; c.fillRect(a - r, b - r, r * 2, r * 2); } c.restore();
        for (let i = 0; i < W * orizz / 330; i++) { const m = Math.pow(Math.random(), 6), y = rnd(0, orizz); c.fillStyle = `rgba(${scegli(["255,255,255", "205,220,255", "255,238,210"])},${(0.25 + m * 0.7) * (1 - 0.7 * Math.pow(y / orizz, 5))})`; c.beginPath(); c.arc(rnd(0, W), y, 0.4 + m, 0, 7); c.fill(); } }
    });
    const disco = notte ? bagliore(64, "190,210,255", 0.34) : bagliore(64, "255,240,196", 1), vive = Array.from({ length: notte ? (stretto ? 16 : 34) : 0 }, () => { const x = rnd(0, W); return [x, rnd(60, Math.max(70, cresta(x) - 20)), rnd(2, 4), rnd(0, 6), rnd(0.7, 2)]; }), stella = bagliore(16, "225,235,255", 1);
    const nuvole = Array.from({ length: stretto ? 3 : 5 }, (_, i) => ({ x: (i + rnd(0.1, 0.9)) * W / (stretto ? 3 : 5), y: 0, s: rnd(0.65, 1.15) * (stretto ? 0.66 : 1.05), v: rnd(3, 7), img: notte ? cumulo([92, 108, 150], [22, 30, 58]) : cumulo([255, 252, 246], [158, 176, 202]) }));
    const ny0 = stretto ? 84 : 92, ny1 = Math.max(ny0 + 30, Y(0.16)); nuvole.forEach(n => { n.y = rnd(ny0, ny1); });
    /* ---- mosaico di esagoni di vetro: figurine già pronte, che si accendono a onde ---- */
    const R = stretto ? 23 : 34, hw = Math.sqrt(3) * R, DD = Math.min(3, window.devicePixelRatio || 1), celle = [], ICONE = ["foglia", "goccia", "fulmine", "sole", "riciclo", "bit"], TI = { foglia: "verde", riciclo: "verde", goccia: "blu", bit: "blu", fulmine: "oro", sole: "oro" }, CO = { verde: notte ? [70, 225, 150] : [22, 140, 84], blu: notte ? [90, 180, 255] : [20, 104, 190], oro: notte ? [255, 205, 90] : [214, 140, 12] };
    for (let r = 0, y = R * 0.6; y < orizz; r++, y += R * 1.5) for (let x = (r % 2) * hw / 2; x < W + hw; x += hw) { const ic = Math.random() < 0.16 ? scegli(ICONE) : null; celle.push({ x, y, ic, tin: ic ? TI[ic] : x < W / 2 ? "verde" : "blu", f: rnd(0, 6) }); }
    const esa = (q, r) => { q.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; q.lineTo(Math.cos(a) * r, Math.sin(a) * r); } q.closePath(); };
    function segno(q, n, s) { q.lineCap = q.lineJoin = "round"; q.lineWidth = s * 0.17;
      if (n === "foglia") { q.beginPath(); q.moveTo(-s, s * 0.9); q.quadraticCurveTo(-s * 1.05, -s * 0.9, s, -s); q.quadraticCurveTo(s * 1.0, s * 0.95, -s * 0.72, s * 0.62); q.fill(); q.save(); q.globalCompositeOperation = "destination-out"; q.beginPath(); q.moveTo(-s * 0.8, s * 0.7); q.quadraticCurveTo(-s * 0.1, s * 0.1, s * 0.5, -s * 0.5); q.lineWidth = s * 0.1; q.stroke(); q.restore(); }
      else if (n === "goccia") { q.beginPath(); q.moveTo(0, -s * 1.1); q.bezierCurveTo(s * 0.35, -s * 0.45, s * 0.78, 0, s * 0.72, s * 0.4); q.arc(0, s * 0.35, s * 0.72, 0.07, Math.PI - 0.07); q.bezierCurveTo(-s * 0.78, 0, -s * 0.35, -s * 0.45, 0, -s * 1.1); q.fill(); }
      else if (n === "fulmine") { q.beginPath(); [[0.3, -1.1], [-0.6, 0.12], [-0.05, 0.12], [-0.3, 1.1], [0.62, -0.2], [0.05, -0.2]].forEach(([a, b]) => q.lineTo(a * s, b * s)); q.closePath(); q.fill(); }
      else if (n === "sole") { q.beginPath(); q.arc(0, 0, s * 0.48, 0, 7); q.fill(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; q.beginPath(); q.moveTo(Math.cos(a) * s * 0.74, Math.sin(a) * s * 0.74); q.lineTo(Math.cos(a) * s * 1.06, Math.sin(a) * s * 1.06); q.stroke(); } }
      else if (n === "riciclo") for (let i = 0; i < 3; i++) { q.save(); q.rotate(i * Math.PI * 2 / 3); q.beginPath(); q.arc(0, 0, s * 0.8, -1.5, -0.1); q.stroke(); q.translate(s * 0.8, 0); q.beginPath(); q.moveTo(-s * 0.34, -s * 0.12); q.lineTo(s * 0.34, -s * 0.12); q.lineTo(0, s * 0.34); q.closePath(); q.fill(); q.restore(); }
      else { q.font = `600 ${s * 1.5}px ui-monospace, Menlo, Consolas, monospace`; q.textAlign = "center"; q.textBaseline = "middle"; q.fillText("01", 0, s * 0.08); } }
    const vetri = {}; function vetro(tin, ic) { const n = tin + ic; if (vetri[n]) return vetri[n]; const l = R * 2.1, [c, q] = foglioN(l * DD, l * DD), C = CO[tin].join(","); q.scale(DD, DD); q.translate(l / 2, l / 2); esa(q, R - 2.5); const g = q.createLinearGradient(-R * 0.6, -R, R * 0.6, R); g.addColorStop(0, `rgba(${C},${notte ? 0.42 : 0.36})`); g.addColorStop(0.5, `rgba(${C},.13)`); g.addColorStop(1, `rgba(${C},${notte ? 0.30 : 0.26})`); q.fillStyle = g; q.fill(); q.save(); q.clip(); q.fillStyle = "rgba(255,255,255,.20)"; q.beginPath(); q.moveTo(-R, -R); q.lineTo(R * 0.5, -R); q.lineTo(-R, R * 0.45); q.fill(); q.restore();
      q.lineWidth = 1.4; q.strokeStyle = `rgba(${C},.9)`; esa(q, R - 2.5); q.stroke(); q.lineWidth = 0.9; q.strokeStyle = "rgba(255,255,255,.75)"; q.beginPath(); for (let i = 2; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; q.lineTo(Math.cos(a) * (R - 4.2), Math.sin(a) * (R - 4.2)); } q.stroke(); if (ic) { const [c2, q2] = foglioN(l * DD, l * DD); q2.scale(DD, DD); q2.translate(l / 2, l / 2); q2.fillStyle = q2.strokeStyle = notte ? `rgb(${C})` : "#ffffff"; segno(q2, ic, R * 0.40); q.shadowColor = `rgba(${C},.95)`; q.shadowBlur = 5 * DD; q.drawImage(c2, -l / 2, -l / 2, l, l); } return vetri[n] = c; }
    const rete = tela(W, orizz, q => { q.strokeStyle = notte ? "rgba(140,190,255,.13)" : "rgba(255,255,255,.30)"; q.lineWidth = 1; celle.forEach(c => { if (c.y + R * 0.9 > cresta(c.x)) return; q.save(); q.translate(c.x, c.y); esa(q, R - 1.5); q.stroke(); q.restore(); }); });
    /* ---- pale: dalla più lontana ---- */
    const pale = E.pale.map(([a, b, r, c, l], i) => ({ x: X(a), y: Y(b), r: r * ih, c, a: rnd(0, 6), v: rnd(0.55, 0.8), f: i * 1.3, l })).sort((p, q) => q.l - p.l); let rotG = null, rotL = null, foglieT = {};
    const TINTE = ["#4f9a2c", "#86b52e", "#d8a81c", "#e0741a", "#c4401c", "#2f8a45"];
    function prepara() { const fa = (lato, col) => { const [c, q] = foglioN(lato, lato); q.imageSmoothingQuality = "high"; q.drawImage(I[1], 0, 0, lato, lato); if (col) { q.globalCompositeOperation = "multiply"; q.fillStyle = col; q.fillRect(0, 0, lato, lato); q.globalCompositeOperation = "destination-in"; q.drawImage(I[1], 0, 0, lato, lato); } return c; }; rotG = fa(I[1].width, notte ? "#56699a" : ""); rotL = fa(160, notte ? "#3a4c7c" : "#dbe7f2");
      TINTE.forEach(col => { const [c, q] = foglioN(I[2].width, I[2].height); q.fillStyle = col; q.fillRect(0, 0, c.width, c.height); q.globalCompositeOperation = "multiply"; q.drawImage(I[2], 0, 0); q.globalCompositeOperation = "destination-in"; q.drawImage(I[2], 0, 0); foglieT[col] = c; }); }
    const rosso = bagliore(24, "255,54,40", 1), caldo = bagliore(24, "255,176,84", 0.7), scint = bagliore(6, notte ? "190,214,255" : "255,255,246", 1), luc = bagliore(12, "214,255,110", 1);
    /* ---- riflessi sul fiume, lucciole, foglie ---- */
    const RI = E.fiume, lumi = Array.from({ length: stretto ? 46 : 80 }, () => { const u = Math.pow(Math.random(), 1.5) * (RI.length - 1.01), i = Math.floor(u), f = u - i, A = RI[i], B = RI[i + 1], m = j => A[j] + (B[j] - A[j]) * f; return { x: X(m(0) + rnd(-0.75, 0.75) * m(2)), y: Y(m(1)), r: Math.max(0.7, Math.min(3, m(2) * iw * 0.05)), f: rnd(0, 6.3), v: rnd(1.2, 3) }; }).filter(l => l.y < H && l.x > 0 && l.x < W);
    const lucciole = notte ? Array.from({ length: stretto ? 20 : Math.round(W / 34) }, () => ({ x: rnd(0, W), y: rnd(Y(0.62), H), vx: rnd(-14, 14), vy: rnd(-8, 8), f: rnd(0, 6) })) : [], foglie = [], pixel = [];
    const nF = stretto ? 9 : 20; let attesa = 0;
    const nasce = prima => { const T = V.fissi[0], s = rnd(stretto ? 13 : 17, stretto ? 21 : 29); let y; for (let i = 0; i < 20; i++) { y = rnd(Y(0.10), Y(0.66)); if (!T || Math.abs(y - T.y) > T.hh + s + 24) break; } foglie.push({ x: prima ? rnd(0, W * 0.5) : -s, y, v: rnd(46, 92), f: rnd(0, 7), p: rnd(0, 60), g: rnd(17, 30), eta: 0, rot: rnd(0, 7), s, lim: rnd(0.45, 0.95) * W, c: scegli(TINTE) }); };
    return {
      scura: !!notte, pronto,
      disegna(ctx, t, dt) {
        if (riserva) return riserva.disegna(ctx, t, dt);
        if (!posto && V.fissi[0]) { const T = V.fissi[0]; posto = t > 1; sy = stretto ? T.y + T.hh - 4 : Math.max(64 + rl, T.y - T.hh - 15); if (!stretto && T.y - T.hh - 64 < rl * 2) sx = Math.min(W - 40, T.x + T.hw + rl + 16); }
        ctx.drawImage(fondo, 0, 0, W, orizz + 40);
        if (notte) { ctx.fillStyle = "#101f30"; ctx.fillRect(0, orizz + 38, W, H); } else { ctx.fillStyle = "#7f9f6a"; ctx.fillRect(0, orizz + 38, W, H); }
        vive.forEach(([x, y, r, f, v]) => { ctx.globalAlpha = 0.25 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(t * v + f), 2); ctx.drawImage(stella, x - r, y - r, r * 2, r * 2); }); ctx.globalAlpha = 1;
        { const g = notte ? rl * 6 : stretto ? 110 : 190; ctx.drawImage(disco, sx - g, sy - g, g * 2, g * 2); if (notte && vera) lunaVera(ctx, sx, sy, rl); else if (notte) ctx.drawImage(luna.img, sx - luna.R, sy - luna.R, luna.R * 2, luna.R * 2); else { const r = stretto ? 15 : 22; ctx.drawImage(disco, sx - r * 2, sy - r * 2, r * 4, r * 4); ctx.fillStyle = "#fffdf2"; ctx.beginPath(); ctx.arc(sx, sy, r * 0.62, 0, 7); ctx.fill(); } }
        muoviNuvole(nuvole, dt, W, ny0, ny1, 104, 48); nuvole.forEach(n => { const a = 118 * n.s, b = 62 * n.s; ctx.globalAlpha = notte ? 0.62 : 0.95; ctx.drawImage(n.img, n.x - a, n.y - b, a * 2, b * 2); }); ctx.globalAlpha = 1;
        /* mosaico: un'onda di luce attraversa il cielo */
        ctx.drawImage(rete, 0, 0, W, orizz); const cx = W * (0.5 + 0.45 * Math.sin(t * 0.17)), cy = orizz * (0.4 + 0.35 * Math.cos(t * 0.13)), L = R * 2.1;
        if (!I) return; arrivo = Math.min(1, arrivo + dt * 2.2); ctx.globalAlpha = arrivo; ctx.drawImage(I[0], x0, y0, iw, ih);
        celle.forEach(c => { const o = Math.pow(Math.max(0, Math.sin(Math.hypot(c.x - cx, c.y - cy) / (R * 3.1) - t * 1.05 + c.f * 0.14)), 3) * (c.ic ? 1 : 0.62) * lontano(c.x, c.y, R * 0.5); if (o < 0.03) return; ctx.globalAlpha = o; const z = L * (0.94 + 0.06 * o); ctx.drawImage(vetro(c.tin, c.ic), c.x - z / 2, c.y - z / 2, z, z); }); ctx.globalAlpha = 1;
        ctx.save(); ctx.globalCompositeOperation = "lighter"; lumi.forEach(l => { const b = Math.sin(t * l.v + l.f); if (b < 0.3) return; ctx.globalAlpha = arrivo * (b - 0.3) * (notte ? 1.3 : 1.1); ctx.drawImage(scint, l.x - l.r * 2.6, l.y - l.r * 0.7, l.r * 5.2, l.r * 1.4); });
        if (notte) E.fin.forEach(([a, b], i) => { const r = iw * (stretto ? 0.014 : 0.007), v = 0.5 + 0.06 * Math.sin(t * 2 + i); ctx.globalAlpha = arrivo * v; ctx.drawImage(caldo, X(a) - r, Y(b) - r, r * 2, r * 2); }); ctx.restore();
        pale.forEach(p => { p.a += p.v * dt; const im = p.r > 46 ? rotG : rotL, q = p.r * 1.03; ctx.globalAlpha = arrivo * (p.l > 3 ? 0.9 : 1); ctx.save(); ctx.translate(p.x, p.y); ctx.scale(p.c, 1); ctx.rotate(p.a); ctx.drawImage(im, -q, -q, q * 2, q * 2); ctx.restore(); });
        if (notte) { ctx.save(); ctx.globalCompositeOperation = "lighter"; pale.forEach(p => { const a = Math.pow(Math.max(0, Math.sin(t * 2.1 + p.f * 0.2)), 2), r = 5 + p.r * 0.10; ctx.globalAlpha = a * arrivo; ctx.drawImage(rosso, p.x - r, p.y - p.r * 0.06 - r, r * 2, r * 2); });
          lucciole.forEach(l => { l.x += (l.vx + Math.sin(t + l.f) * 10) * dt; l.y += (l.vy + Math.cos(t * 1.3 + l.f) * 8) * dt; if (l.x < 0) l.x = W; if (l.x > W) l.x = 0; if (l.y < Y(0.6)) l.vy = Math.abs(l.vy); if (l.y > H) l.vy = -Math.abs(l.vy); const r = 3 + 6 * (l.y / H - 0.4); ctx.globalAlpha = Math.pow(0.5 + 0.5 * Math.sin(t * 2.2 + l.f * 3), 2); ctx.drawImage(luc, l.x - r, l.y - r, r * 2, r * 2); }); ctx.restore(); ctx.globalAlpha = 1; return; }
        /* foglie nel vento: girano davvero (60 pose, e fra due pose vicine una dissolvenza: il moto è continuo) e si sciolgono in pixel, 0 e 1 */
        attesa -= dt; if (attesa <= 0) { attesa = rnd(0.25, 0.7); if (foglie.length < nF) nasce(foglie.length < 4); }
        for (let i = foglie.length - 1; i >= 0; i--) { const f = foglie[i], soffio = 1 + 0.5 * Math.sin(t * 0.7 + f.f); f.x += f.v * soffio * dt; f.y += (Math.sin(t * 1.5 + f.f) * 26 + 5) * dt; f.p += f.g * dt; f.rot += (0.6 + 0.9 * Math.sin(t * 1.3 + f.f)) * dt; f.eta += dt; const a = lontano(f.x, f.y, f.s) * Math.min(1, f.eta * 1.6);
          if (f.x > f.lim) { const C = f.c; for (let j = 0; j < (stretto ? 14 : 22); j++) { const an = rnd(0, 7), r = Math.sqrt(Math.random()) * f.s * 0.8; pixel.push({ x: f.x + Math.cos(an) * r, y: f.y + Math.sin(an) * r * 0.6, vx: f.v * rnd(0.5, 1.5), vy: rnd(-26, 20), u: -rnd(0, 0.35), d: rnd(1.3, 2.6), b: Math.random() < 0.38 ? (Math.random() < 0.5 ? "0" : "1") : "", c: j % 3 ? C : "#1766b8", s: rnd(2, 4.6) * (stretto ? 0.8 : 1) }); } foglie.splice(i, 1); continue; }
          if (a <= 0) continue; const q = f.s * 2, k0 = Math.floor(f.p) % 60, u = f.p - Math.floor(f.p), cw = I[2].width / 10, posa = (k, al) => { if (al < 0.02) return; ctx.globalAlpha = al; ctx.drawImage(foglieT[f.c], (k % 10) * cw, Math.floor(k / 10) * cw, cw, cw, -q / 2, -q / 2, q, q); }; ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.rot); posa(k0, a); posa((k0 + 1) % 60, a * u); ctx.restore(); }
        ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `600 ${stretto ? 11 : 14}px ui-monospace, Menlo, Consolas, monospace`;
        for (let i = pixel.length - 1; i >= 0; i--) { const p = pixel[i]; p.u += dt / p.d; if (p.u >= 1) { pixel.splice(i, 1); continue; } if (p.u > 0) { p.x += p.vx * dt; p.y += (p.vy + Math.sin(t * 3 + p.d * 9) * 12) * dt; } const a = (1 - Math.max(0, p.u)) * lontano(p.x, p.y, 4); if (a <= 0) continue; ctx.globalAlpha = a; ctx.fillStyle = p.c; if (p.b && p.u > 0.08) { ctx.lineWidth = 2.4; ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.strokeText(p.b, p.x, p.y); ctx.fillText(p.b, p.x, p.y); } else { ctx.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s); ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s * 0.28); } }
        ctx.globalAlpha = 1; ctx.textBaseline = "alphabetic";
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /* LINGUISTICO, GIORNO E NOTTE (02/01/2027): tre finestre su Londra, Parigi e Berlino, città modellate in 3D (img/sfondi/linguistico). Si muovono la ruota panoramica, gli autobus,
     il battello, le nuvole e i riflessi nell'acqua; il Big Ben segna l'ora vera; di notte la Tour Eiffel luccica e il suo faro gira. Nulla passa dietro al titolo che non sia cielo */
  function linguistico3D(W, H, V, notte) {
    const stretto = W < 600, tipo = stretto ? "mob" : "desk", bordo = stretto ? 6 : 14, pw = (W - 2 * bordo) / 3, yW = H * 0.8;
    const LARGO = stretto ? 204 : 460, u = Math.max(pw / LARGO, stretto ? 0 : H / 760), SU = 400;         // u: pixel per unità; le immagini coprono LARGO × (SU sopra la riva)
    const CX = stretto ? { londra: 80, parigi: 0, berlino: 54 } : { londra: -2, parigi: 0, berlino: 0 };     // che cosa sta al centro di ogni finestra
    let I = null, riserva = null; const nomi = ["londra", "parigi", "berlino"].map(n => n + (notte ? "-notte-" : "-giorno-") + tipo).concat(["pezzi-" + (notte ? "notte-" : "giorno-") + tipo]);
    const pronto = Promise.all(nomi.map(n => carica(n, "linguistico"))).then(a => { I = a; prepara(); }, () => { riserva = linguistico(W, H, notte); });
    const P = {"ruota":[0,0,658,658,158.0,-79.0],"ponte-londra":[0,662,1472,640,460,-170.0],"ponte-parigi":[0,1306,1472,486,460,-120.0],"bus-rosso":[0,1796,302,176,84.0,-1.5],"bus-giallo":[306,1796,390,227,84.0,-1.5],"battello":[700,1796,424,140,112.0,-1.0]};      // nome: [x, y, larghezza, altezza nel foglio dei pezzi; larghezza in unità; quota della base]
    const foglio = (w, h) => { const c = nuovaTela(); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return [c, c.getContext("2d")]; };
    /* pezzo(nome, x, y, specchia): x centro, y linea d'appoggio */
    function pezzo(c, n, x, y, sx, rot) { const [a, b, w, h, lu, zb] = P[n], k = lu * u / w, f = I[3].width / 1476; c.save(); c.translate(x, y); if (sx) c.scale(-1, 1); c.drawImage(I[3], a * f, b * f, w * f, h * f, -w * k / 2, -h * k - zb * u, w * k, h * k); c.restore(); }
    const X0 = i => i * (pw + bordo), sch = (n, x) => pw / 2 + (x - CX[n]) * u;
    /* ---- cielo ---- */
    const CIELI = notte ? [["#071029", "#141f45", "#2c3763"], ["#0a0e2b", "#1b1b4a", "#4a3563"], ["#06112a", "#122248", "#2b3f6c"]] : [["#7f9fbd", "#a9c0d2", "#e6e4dc"], ["#4f93d2", "#9cc6e6", "#fbe3c2"], ["#3f8ad0", "#86bbe6", "#e2eef5"]];
    const cieli = CIELI.map((C, i) => tela(pw, H, c => { const g = c.createLinearGradient(0, 0, 0, yW); C.forEach((k, j) => g.addColorStop([0, 0.5, 1][j], k)); c.fillStyle = g; c.fillRect(0, 0, pw, H);
      if (notte) for (let k = 0; k < pw * yW / 900; k++) { const m = Math.pow(Math.random(), 5), y = rnd(0, yW * 0.86); c.fillStyle = `rgba(${scegli(["255,255,255", "205,220,255", "255,238,210"])},${(0.25 + m * 0.7) * (1 - 0.8 * y / yW)})`; c.beginPath(); c.arc(rnd(0, pw), y, 0.35 + m * 1.1, 0, 7); c.fill(); } }));
    const TINTE = notte ? [[[74, 86, 128], [26, 34, 66]], [[104, 84, 130], [32, 28, 66]], [[66, 84, 128], [22, 32, 64]]] : [[[246, 247, 248], [150, 166, 184]], [[255, 250, 240], [176, 182, 200]], [[255, 255, 253], [158, 181, 212]]];
    const ks = Math.min(1, pw / 330), alto0 = 76, alto1 = Math.max(alto0 + 30, yW - 388 * u - 34 * Math.min(1, pw / 330));      // nuvole sempre più in alto delle torri
    const nubi = [0, 1, 2].map(i => Array.from({ length: stretto ? 2 : i === 0 ? 3 : 2 }, (_, k, n) => ({ x: pw * (k + rnd(0.1, 0.9)) / 2, y: rnd(alto0, alto1), s: rnd(0.6, 1) * ks * (stretto ? 1.15 : 0.95), v: rnd(2.5, 6), img: cumulo(...TINTE[i]) })));
    const stelle = notte ? Array.from({ length: stretto ? 10 : 26 }, () => [rnd(0, W), rnd(20, yW * 0.5), rnd(0, 7), rnd(0.6, 1.8)]) : [];
    const faville = Array.from({ length: stretto ? 22 : 54 }, () => ({ p: null, t: rnd(0, 2), d: rnd(0.12, 0.3) }));      // luccichii: solo su punti del traliccio calcolati dal modello 3D
    /* ---- strati fissi: città, acqua ---- */
    let citta = null, riflessi = null; const giu = H - yW, GIU = stretto ? 156 : 156;
    const disegnaCitta = (c, i) => { const im = I[i], n = ["londra", "parigi", "berlino"][i], k = LARGO * u / im.width; c.drawImage(im, pw / 2 - (stretto ? LARGO / 2 : LARGO / 2 + CX[n]) * u, yW - SU * u, LARGO * u, im.height * k); };
    const RUOTA = stretto ? 34 : -72, ruota = { x: sch("londra", RUOTA), y: yW - 118 * u };
    function prepara() {
      citta = [0, 1, 2].map(i => tela(pw, H, c => disegnaCitta(c, i)));
      /* ciò che l'acqua riflette: cielo e città capovolti e schiacciati, a mezza definizione */
      riflessi = [0, 1].map(i => { const [c, q] = foglio(pw / 2, giu / 2); q.scale(0.5, 0.5); const g = q.createLinearGradient(0, 0, 0, giu); g.addColorStop(0, CIELI[i][2]); g.addColorStop(1, CIELI[i][0]); q.fillStyle = g; q.fillRect(0, 0, pw, giu); q.save(); q.scale(1, -0.52); q.translate(0, -yW); if (i === 0) { q.globalAlpha = 0.8; q.save(); q.beginPath(); q.rect(0, 0, pw, yW); q.clip(); pezzo(q, "ruota", ruota.x, ruota.y, false); q.restore(); } q.globalAlpha = 1; q.beginPath(); q.rect(0, 0, pw, yW); q.clip(); disegnaCitta(q, i); q.restore();
        q.globalCompositeOperation = "source-over"; const f = q.createLinearGradient(0, 0, 0, giu); (notte ? [["rgba(8,14,34,.34)", "rgba(5,9,22,.86)"], ["rgba(14,12,36,.30)", "rgba(7,6,20,.86)"]] : [["rgba(70,96,112,.46)", "rgba(38,62,76,.88)"], ["rgba(70,118,138,.40)", "rgba(34,80,100,.86)"]])[i].forEach((k, j) => f.addColorStop(j, k)); q.fillStyle = f; q.fillRect(0, 0, pw, giu); return c; });
    }
    function acqua(ctx, i, t) { const a = stretto ? 2 : 3; for (let y = 0; y < giu; y += a) { const p = y / giu, d = Math.sin(y * 0.34 - t * 1.9) * (0.4 + 3.4 * p) + Math.sin(y * 0.12 + t * 1.1 + i) * (0.3 + 3 * p); ctx.drawImage(riflessi[i], 0, y / 2, pw / 2, a / 2, d - 6 * p, yW + y, pw + 12 * p, a + 0.5); }
      ctx.fillStyle = notte ? "rgba(255,205,130,.30)" : "rgba(255,255,255,.34)"; for (let k = 0; k < (stretto ? 10 : 26); k++) { const v = (k * 37 % 100) / 100, x = (k * 71 + t * (3 + v * 7)) % (pw + 40) - 20, y = yW + 5 + Math.pow(v, 1.3) * (giu - 10), s = Math.sin(t * 1.6 + k * 2.1); if (s > 0.2) { ctx.globalAlpha = (s - 0.2) * 1.1; ctx.fillRect(x, y, (5 + v * 16) * u, 0.8 + v * 0.8); } } ctx.globalAlpha = 1; }
    function scia(ctx, x, y, w, t) { ctx.strokeStyle = notte ? "rgba(220,225,255,.35)" : "rgba(255,255,255,.6)"; ctx.lineWidth = 1; for (let k = 0; k < 3; k++) { ctx.globalAlpha = 1 - k * 0.3; ctx.beginPath(); for (let j = 0; j <= 8; j++) { const q = x + j * w / 8; ctx.lineTo(q, y + k * 2.2 * u + Math.sin(j * 1.1 + t * 3 + k) * 0.7 * u); } ctx.stroke(); } ctx.globalAlpha = 1; }
    /* ---- targhe smaltate, come quelle delle vie ---- */
    const TARGHE = [["London", "Hello!", "#ffffff", "#1a1a1a", "#c8102e"], ["Paris", "Bonjour !", "#123f86", "#ffffff", "#1d6b46"], ["Berlin", "Hallo!", "#f6f6f2", "#1a1a1a", "#1a1a1a"]].map(([citta_, ciao, fondo, testo, orlo], i) => { const fs = stretto ? 11.5 : Math.round(16 * Math.min(1.25, u)), q0 = nuovaTela().getContext("2d"); q0.font = `600 ${fs}px Inter,sans-serif`; const a = q0.measureText(citta_).width; q0.font = `italic ${fs}px ${SERIF}`; const b = stretto ? 0 : q0.measureText(ciao).width + fs * 0.7, bw = fs * 1.5, w = Math.ceil(bw + a + b + fs * 2), h = Math.ceil(fs * 1.95);
      return tela(w + 8, h + 8, c => { c.translate(3, 2); c.save(); c.shadowColor = "rgba(0,0,0,.45)"; c.shadowBlur = 5; c.shadowOffsetY = 2; c.fillStyle = fondo; c.fillRect(0, 0, w, h); c.restore(); const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(255,255,255,.28)"); g.addColorStop(0.5, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(0,0,0,.14)"); c.fillStyle = g; c.fillRect(0, 0, w, h); c.strokeStyle = orlo; c.lineWidth = 2; c.strokeRect(2, 2, w - 4, h - 4);
        const x = fs * 0.6, y = h / 2 - fs * 0.5, bh = fs; if (i === 0) { c.save(); c.beginPath(); c.rect(x, y, bw, bh); c.clip(); c.fillStyle = "#012169"; c.fillRect(x, y, bw, bh); [["#fff", 0.28], ["#c8102e", 0.1]].forEach(([k, l]) => { c.strokeStyle = k; c.lineWidth = bh * l; c.beginPath(); c.moveTo(x, y); c.lineTo(x + bw, y + bh); c.moveTo(x + bw, y); c.lineTo(x, y + bh); c.stroke(); }); [["#fff", 0.34], ["#c8102e", 0.2]].forEach(([k, l]) => { c.fillStyle = k; c.fillRect(x + bw / 2 - bh * l / 2, y, bh * l, bh); c.fillRect(x, y + bh / 2 - bh * l / 2, bw, bh * l); }); c.restore(); } else (i === 1 ? ["#002654", "#fff", "#ce1126"] : ["#111", "#d00", "#ffce00"]).forEach((k, j) => { c.fillStyle = k; i === 1 ? c.fillRect(x + j * bw / 3, y, bw / 3 + 0.3, bh) : c.fillRect(x, y + j * bh / 3, bw, bh / 3 + 0.3); }); c.strokeStyle = "rgba(0,0,0,.35)"; c.lineWidth = 0.7; c.strokeRect(x, y, bw, bh);
        c.textBaseline = "middle"; c.fillStyle = testo; c.font = `600 ${fs}px Inter,sans-serif`; c.fillText(citta_, x + bw + fs * 0.5, h / 2 + 1); if (!stretto) { c.globalAlpha = 0.85; c.font = `italic ${fs}px ${SERIF}`; c.fillText(ciao, x + bw + fs * 1.2 + a, h / 2 + 1); } }); });
    /* ---- telaio delle finestre: due montanti di legno laccato, con spigoli in luce e ombra sul vetro ---- */
    const telaio = tela(bordo + 24, H, (c, w) => { const g = c.createLinearGradient(0, 0, 12, 0), k = notte ? ["#0c0f1c", "#565f7d", "#343b55", "#1a1f33"] : ["#a79f90", "#ffffff", "#efe9dc", "#b9b09d"]; let o = c.createLinearGradient(12 + bordo, 0, w, 0); o.addColorStop(0, "rgba(0,0,0,.34)"); o.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = o; c.fillRect(12 + bordo, 0, 12, H); o = c.createLinearGradient(12, 0, 4, 0); o.addColorStop(0, "rgba(0,0,0,.18)"); o.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = o; c.fillRect(0, 0, 12, H);
      const m = c.createLinearGradient(12, 0, 12 + bordo, 0); [[0, 0], [0.14, 1], [0.34, 2], [0.5, 1], [0.68, 2], [0.88, 3], [1, 0]].forEach(([s, j]) => m.addColorStop(s, k[j])); c.fillStyle = m; c.fillRect(12, 0, bordo, H); });
    const alone = notte ? bagliore(60 * u, "255,214,130", 0.55) : null, luceF = notte ? bagliore(26 * u, "255,240,200", 0.95) : null, azzurro = notte ? bagliore(128, "70,120,255", 0.5) : null, rossa = bagliore(9 * u, "255,60,40", 0.95);
    const busR = { x: rnd(0, pw), v: 24 * u }, busG = { x: rnd(0, pw), v: 27 * u }, barca = { x: rnd(0, pw), v: 11 * u };
    let lunaY = 0;
    const INFO = {londra:{"oro":[12.678,23.266,1.532]},parigi:{"cima":[0.0,34.798],"base":[0.0,1.25],"alto":33.215,"luci":[[-5.92,1.38],[5.92,1.38],[-5.59,2.06],[5.59,2.06],[-4.67,4.03],[4.67,4.03],[-5.87,4.67],[5.87,4.67],[-7.02,5.29],[-4.13,5.29],[-5.58,5.29],[7.02,5.29],[4.13,5.29],[5.58,5.29],[-6.71,5.91],[-3.88,5.91],[-5.29,5.91],[6.71,5.91],[3.88,5.91],[5.29,5.91],[-6.41,6.52],[-3.64,6.52],[-5.03,6.52],[6.41,6.52],[3.64,6.52],[5.03,6.52],[-5.85,7.7],[-3.19,7.7],[-4.52,7.7],[5.85,7.7],[3.19,7.7],[4.52,7.7],[-5.58,8.28],[-2.98,8.28],[-4.28,8.28],[5.58,8.28],[2.98,8.28],[4.28,8.28],[-5.33,8.85],[-2.79,8.85],[-4.06,8.85],[5.33,8.85],[2.79,8.85],[4.06,8.85],[-5.09,9.41],[-2.6,9.41],[-3.84,9.41],[5.09,9.41],[2.6,9.41],[3.84,9.41],[-4.86,9.97],[-2.41,9.97],[-3.64,9.97],[4.86,9.97],[2.41,9.97],[3.64,9.97],[-4.63,10.52],[-2.24,10.52],[-3.44,10.52],[4.63,10.52],[2.24,10.52],[3.44,10.52],[-4.42,11.05],[-2.08,11.05],[-3.25,11.05],[4.42,11.05],[2.08,11.05],[3.25,11.05],[-4.21,11.59],[-1.92,11.59],[-3.07,11.59],[4.21,11.59],[1.92,11.59],[3.07,11.59],[-4.02,12.11],[-1.78,12.11],[-2.9,12.11],[4.02,12.11],[1.78,12.11],[2.9,12.11],[-3.83,12.63],[-1.64,12.63],[-2.73,12.63],[3.83,12.63],[1.64,12.63],[2.73,12.63],[-3.65,13.15],[-1.5,13.15],[-2.58,13.15],[3.65,13.15],[1.5,13.15],[2.58,13.15],[-3.48,13.65],[-1.38,13.65],[-2.43,13.65],[3.48,13.65],[1.38,13.65],[2.43,13.65],[-3.31,14.15],[-1.26,14.15],[-2.28,14.15],[3.31,14.15],[1.26,14.15],[2.28,14.15],[-3.15,14.65],[-1.14,14.65],[-2.15,14.65],[3.15,14.65],[1.14,14.65],[2.15,14.65],[-3.0,15.14],[-1.04,15.14],[-2.02,15.14],[3.0,15.14],[1.04,15.14],[2.02,15.14],[-2.85,15.62],[-0.94,15.62],[-1.9,15.62],[2.85,15.62],[0.94,15.62],[1.9,15.62],[-2.71,16.1],[-0.84,16.1],[-1.78,16.1],[2.71,16.1],[0.84,16.1],[1.78,16.1],[-2.58,16.58],[-1.67,16.58],[0.75,16.58],[1.67,16.58],[-2.33,17.51],[2.33,17.51],[0.0,17.51],[-2.22,17.97],[2.22,17.97],[0.0,17.97],[-2.11,18.42],[2.11,18.42],[0.0,18.42],[-2.0,18.87],[2.0,18.87],[0.0,18.87],[-1.9,19.32],[1.9,19.32],[0.0,19.32],[-1.8,19.75],[1.8,19.75],[0.0,19.75],[-1.71,20.19],[1.71,20.19],[0.0,20.19],[-1.62,20.62],[1.62,20.62],[0.0,20.62],[-1.54,21.05],[1.54,21.05],[0.0,21.05],[-1.46,21.48],[1.46,21.48],[0.0,21.48],[-1.39,21.89],[1.39,21.89],[0.0,21.89],[-1.31,22.31],[1.31,22.31],[0.0,22.31],[-1.25,22.72],[1.25,22.72],[0.0,22.72],[-1.18,23.13],[1.18,23.13],[0.0,23.13],[-1.12,23.54],[1.12,23.54],[0.0,23.54],[-1.06,23.94],[1.06,23.94],[0.0,23.94],[-1.01,24.34],[1.01,24.34],[0.0,24.34],[-0.96,24.73],[0.96,24.73],[0.0,24.73],[-0.91,25.12],[0.91,25.12],[0.0,25.12],[-0.86,25.51],[0.86,25.51],[0.0,25.51],[-0.82,25.9],[0.82,25.9],[0.0,25.9],[-0.78,26.28],[0.78,26.28],[0.0,26.28],[-0.74,26.66],[0.74,26.66],[0.0,26.66],[-0.71,27.03],[0.71,27.03],[0.0,27.03],[-0.67,27.4],[0.67,27.4],[0.0,27.4],[-0.64,27.77],[0.64,27.77],[0.0,27.77],[-0.61,28.14],[0.61,28.14],[0.0,28.14],[-0.59,28.5],[0.59,28.5],[0.0,28.5],[-0.56,28.86],[0.56,28.86],[0.0,28.86],[-0.54,29.22],[0.54,29.22],[0.0,29.22],[-0.52,29.57],[0.52,29.57],[0.0,29.57],[-0.5,29.92],[0.5,29.92],[0.0,29.92],[-0.48,30.27],[0.48,30.27],[0.0,30.27],[-0.47,30.62],[0.47,30.62],[0.0,30.62],[-0.45,30.96],[0.45,30.96],[0.0,30.96],[-0.44,31.3],[0.44,31.3],[0.0,31.3],[-0.43,31.64],[0.43,31.64],[0.0,31.64],[-0.42,31.98],[0.42,31.98],[0.0,31.98],[-0.41,32.31],[0.41,32.31],[0.0,32.31],[-0.4,32.64],[0.4,32.64],[0.0,32.64],[-0.39,32.97],[0.39,32.97],[0.0,32.97],[-0.39,33.29],[0.39,33.29],[0.0,33.29],[-7.01,7.23],[0.0,7.23],[6.0,7.23],[-3.17,17.57],[-2.26,17.57],[-1.36,17.57],[-0.45,17.57],[-4.64,4.36],[-3.9,4.99],[-3.03,5.5],[-2.07,5.88],[-1.05,6.11],[-0.0,6.19],[1.05,6.11],[2.07,5.88],[3.03,5.5],[3.9,4.99],[4.64,4.36]]},berlino:{"antenna":[13.187,37.9],"strada":[-3.2,-2.743]}};
    function lancette(ctx, x, y, r) { const d = new Date(), m = d.getMinutes() + d.getSeconds() / 60, h = d.getHours() % 12 + m / 60; ctx.strokeStyle = "#16181c"; ctx.lineCap = "round"; [[h / 12, 0.52, 0.13], [m / 60, 0.86, 0.075]].forEach(([a, l, s]) => { a *= Math.PI * 2; ctx.lineWidth = Math.max(0.9, r * s); ctx.beginPath(); ctx.moveTo(x - Math.sin(a) * r * 0.16, y + Math.cos(a) * r * 0.16); ctx.lineTo(x + Math.sin(a) * r * l, y - Math.cos(a) * r * l); ctx.stroke(); }); ctx.lineCap = "butt"; ctx.fillStyle = "#c9a33c"; ctx.beginPath(); ctx.arc(x, y, r * 0.09, 0, 7); ctx.fill(); }
    return {
      scura: !!notte, pronto,
      disegna(ctx, t, dt) {
        if (riserva) { riserva.disegna(ctx, t, dt); return; }
        for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(X0(i), 0); ctx.beginPath(); ctx.rect(0, 0, pw, H); ctx.clip(); ctx.drawImage(cieli[i], 0, 0, pw, H);
          if (i === 2 && notte && typeof lunaVera === "function") { const r = stretto ? 12 : Math.min(26, pw * 0.055), x = pw * (stretto ? 0.74 : 0.30), T = V.fissi[0], y = lunaY = lunaY || Math.max(stretto ? 104 : 118, T ? T.y - 6 : 0); if (!T || Math.abs(X0(2) + x - T.x) > T.hw + r + 6 || Math.abs(y - T.y) > T.hh + r + 6) lunaVera(ctx, x, y, r); }
          muoviNuvole(nubi[i], dt, pw, alto0, alto1, 104 * ks, 48 * ks); nubi[i].forEach(n => { const a = 118 * n.s, b = 62 * n.s; const T = V.fissi[0], d = T ? Math.hypot(Math.max(0, Math.abs(X0(i) + n.x - T.x) - T.hw - a * 0.72), Math.max(0, Math.abs(n.y - T.y) - T.hh - b * 0.7)) : 99; ctx.globalAlpha = (notte ? 0.55 : 0.95) * Math.min(1, d / 26);      /* le nuvole svaniscono prima di arrivare al titolo */ ctx.drawImage(n.img, n.x - a, n.y - b, a * 2, b * 2); }); ctx.globalAlpha = 1; ctx.restore(); }
        stelle.forEach(([x, y, f, v]) => { ctx.globalAlpha = 0.25 + 0.6 * Math.pow(0.5 + 0.5 * Math.sin(t * v + f), 2); ctx.fillStyle = "#fff"; ctx.fillRect(x, y, 1.5, 1.5); }); ctx.globalAlpha = 1;
        if (citta) {
          /* ===== Londra ===== */
          ctx.save(); ctx.translate(X0(0), 0); ctx.beginPath(); ctx.rect(0, 0, pw, H); ctx.clip();
          { const [a, b, w, h, lu] = P.ruota, l = lu * u, f = I[3].width / 1476; ctx.save(); ctx.strokeStyle = notte ? "#56658f" : "#cfd7de"; ctx.lineWidth = 3 * u; ctx.beginPath(); ctx.moveTo(ruota.x, ruota.y); ctx.lineTo(ruota.x - 26 * u, yW); ctx.moveTo(ruota.x, ruota.y); ctx.lineTo(ruota.x + 26 * u, yW); ctx.stroke(); if (notte) { ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = 0.5; const q = l * 0.75; ctx.drawImage(azzurro, ruota.x - q, ruota.y - q, q * 2, q * 2); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1; } ctx.translate(ruota.x, ruota.y); ctx.rotate(t * 0.035); ctx.drawImage(I[3], a * f, b * f, w * f, h * f, -l / 2, -l / 2, l, l); ctx.restore(); }
          acqua(ctx, 0, t); ctx.drawImage(citta[0], 0, 0, pw, H);
          { const [x, z, r] = INFO.londra.oro, cx = sch("londra", x * 10), cy = yW - z * 10 * u; if (notte) { ctx.globalCompositeOperation = "lighter"; ctx.drawImage(alone, cx - 60 * u, cy - 60 * u, 120 * u, 120 * u); ctx.globalCompositeOperation = "source-over"; } if (notte) { ctx.fillStyle = "rgba(255,243,212,.8)"; ctx.beginPath(); ctx.arc(cx, cy, r * 7.3 * u, 0, 7); ctx.fill(); } lancette(ctx, cx, cy, r * 10 * u); }
          const yD = yW + giu * 0.40; busR.x += busR.v * dt; if (busR.x > pw + 50 * u) busR.x = -50 * u; pezzo(ctx, "bus-rosso", busR.x, yD); pezzo(ctx, "ponte-londra", pw / 2, yD);      /* prima l'autobus, poi il ponte: il parapetto traforato e i lampioni gli passano davanti */ if (notte) faro(ctx, busR.x + 35 * u, yD - 9 * u); targa(ctx, 0); ctx.restore();
          /* ===== Parigi ===== */
          ctx.save(); ctx.translate(X0(1), 0); ctx.beginPath(); ctx.rect(0, 0, pw, H); ctx.clip(); const cT = [sch("parigi", INFO.parigi.cima[0] * 10), yW - INFO.parigi.cima[1] * 10 * u];
          if (notte) { ctx.save(); ctx.globalCompositeOperation = "lighter"; [0, Math.PI].forEach(o => { const a = t * 0.42 + o, k = Math.cos(a), L = pw * 1.3 * Math.abs(k) + 20, s = Math.sign(k) || 1, f = 0.10 + 0.34 * Math.max(0, Math.sin(a) * 0.5 + 0.5); const g = ctx.createLinearGradient(cT[0], 0, cT[0] + s * L, 0); g.addColorStop(0, `rgba(255,240,205,${f})`); g.addColorStop(1, "rgba(255,240,205,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cT[0], cT[1]); ctx.lineTo(cT[0] + s * L, cT[1] - L * 0.10 - 5); ctx.lineTo(cT[0] + s * L, cT[1] + L * 0.01 + 5); ctx.fill(); }); ctx.restore(); }
          acqua(ctx, 1, t); ctx.drawImage(citta[1], 0, 0, pw, H);
          if (notte) { ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.drawImage(luceF, cT[0] - 26 * u, cT[1] - 26 * u, 52 * u, 52 * u); faville.forEach(s => { s.t -= dt; if (s.t < -s.d) { s.t = rnd(0.05, 1.3); s.p = scegli(INFO.parigi.luci); } if (s.t > 0 || !s.p) return; const k = Math.sin(-s.t / s.d * Math.PI), x = sch("parigi", s.p[0] * 10), y = yW - s.p[1] * 10 * u, r = (2.2 + 2.4 * k) * Math.max(0.55, u * 0.85); ctx.globalAlpha = k; ctx.drawImage(luceF, x - r * 2, y - r * 2, r * 4, r * 4); ctx.fillStyle = "#fff"; ctx.fillRect(x - r, y - 0.35, r * 2, 0.7); ctx.fillRect(x - 0.35, y - r, 0.7, r * 2); }); ctx.restore(); }
          barca.x -= barca.v * dt; if (barca.x < -70 * u) barca.x = pw + 70 * u; const yB = yW + giu * 0.30; scia(ctx, barca.x + 40 * u, yB, 46 * u, t); pezzo(ctx, "battello", barca.x, yB + 2 * u); if (notte) faro(ctx, barca.x - 50 * u, yB - 9 * u);
          pezzo(ctx, "ponte-parigi", pw / 2, yW + giu * 0.60); targa(ctx, 1); ctx.restore();
          /* ===== Berlino ===== */
          ctx.save(); ctx.translate(X0(2), 0); ctx.beginPath(); ctx.rect(0, 0, pw, H); ctx.clip(); ctx.drawImage(citta[2], 0, 0, pw, H);
          { const [x, z] = INFO.berlino.antenna, a = Math.pow(Math.max(0, Math.sin(t * 2.4)), 3), q = 9 * u; if (a > 0.02) { ctx.globalAlpha = a; ctx.drawImage(rossa, sch("berlino", x * 10) - q, yW - z * 10 * u - q, q * 2, q * 2); ctx.globalAlpha = 1; } }
          const yS = yW - INFO.berlino.strada[1] * 10 * u; busG.x += busG.v * dt; if (busG.x > pw + 60 * u) busG.x = -60 * u; ctx.fillStyle = notte ? "rgba(0,0,0,.45)" : "rgba(20,20,30,.30)"; ctx.beginPath(); ctx.ellipse(busG.x - 2 * u, yS + 1 * u, 44 * u, 3.4 * u, 0, 0, 7); ctx.fill(); ctx.save(); ctx.translate(busG.x, yS); ctx.scale(1.25, 1.25); ctx.translate(-busG.x, -yS); pezzo(ctx, "bus-giallo", busG.x, yS + 1 * u); ctx.restore(); if (notte) faro(ctx, busG.x + 44 * u, yS - 11 * u); targa(ctx, 2); ctx.restore();
        } else for (let i = 0; i < 2; i++) { ctx.fillStyle = notte ? "#0a1022" : "#5f8193"; ctx.fillRect(X0(i), yW, pw, giu); }
        [pw, 2 * pw + bordo].forEach(x => ctx.drawImage(telaio, x - 12, 0, bordo + 24, H));
      }
    };
    function faro(ctx, x, y) { ctx.save(); ctx.globalCompositeOperation = "lighter"; const q = 15 * u; ctx.drawImage(luceF, x - q, y - q, q * 2, q * 2); ctx.restore(); }
    function targa(ctx, i) { const g = TARGHE[i]; ctx.drawImage(g, Math.round(pw / 2 - g.w / 2), H - g.h - (stretto ? 8 : 12), g.w, g.h); }
  }

  /* ------------------------------------------------------------------ */
  /* TRASPORTI E LOGISTICA, GIORNO E NOTTE (02/01/2027): gli stessi elementi di prima (aereo, città, mare con le navi, ferrovia, strada a due corsie) come modelli 3D, dal più lontano
     al più vicino. I mezzi sono ripresi in vista ortografica: restano giusti in ogni punto della corsia. Su ogni corsia la velocità è una sola e la distanza minima è garantita.
     Dietro al titolo non passa niente. Immagini in img/sfondi/trasporti */
  const STRADE = {"citta":{"b":428.5,"h":744.6,"torri":[[-848,-371],[-724,-426],[-623,-343],[-478,-275],[-311,-282],[-145,-297],[4,-254],[140,-288],[300,-273],[452,-282],[631,-320],[742,-411],[859,-362],[963,-379],[-413,-229]]},"ferrovia":{"b":156.9,"h":322.3},"strada":{"b":330.0,"h":720.0,"lampioni":[[-1192,-410],[-689,-364],[-187,-318],[315,-272],[817,-226],[1320,-180]]},"B":{"a0d":[0,0,179,86,75.5,63.7],"a1d":[179,0,179,86,75.5,63.7],"a2d":[359,0,179,86,75.5,63.7],"a3d":[538,0,179,86,75.5,63.7],"a4d":[717,0,179,86,75.5,63.7],"a0s":[897,0,179,86,75.5,63.7],"a1s":[1076,0,179,86,75.5,63.7],"a2s":[1255,0,179,86,75.5,63.7],"a3s":[1435,0,179,86,75.5,63.7],"a4s":[1614,0,179,86,75.5,63.7],"c0d":[0,90,396,159,163.4,128.0],"c1d":[396,90,396,159,163.4,128.0],"c2d":[792,90,396,159,163.4,128.0],"c0s":[0,253,396,159,163.4,128.0],"c1s":[396,253,396,159,163.4,128.0],"c2s":[792,253,396,159,163.4,128.0],"b0d":[0,416,384,148,160.9,118.0],"b0s":[384,416,384,148,160.9,118.0],"b1d":[767,416,384,148,160.9,118.0],"b1s":[1151,416,384,148,160.9,118.0],"treno":[0,570,1403,167,674.2,123.4],"porta":[0.0,745.0,408.5,124.7,204.3,117.9],"traghetto":[408.5,745.0,330.0,112.9,165.0,106.7],"aereo":[0,875,420,230,210.0,115.0]},"L":{"a0d":[[[51.1,-5.7],[59.4,-16.4]],[[-60.8,-18.2],[-52.2,-29.2]]],"a1d":[[[51.1,-5.7],[59.4,-16.4]],[[-60.8,-18.2],[-52.2,-29.2]]],"a2d":[[[51.1,-5.7],[59.4,-16.4]],[[-60.8,-18.2],[-52.2,-29.2]]],"a3d":[[[51.1,-5.7],[59.4,-16.4]],[[-60.8,-18.2],[-52.2,-29.2]]],"a4d":[[[51.1,-5.7],[59.4,-16.4]],[[-60.8,-18.2],[-52.2,-29.2]]],"a0s":[[[-51.1,-26.5],[-59.4,-15.9]],[[60.8,-18.9],[52.2,-7.9]]],"a1s":[[[-51.1,-26.5],[-59.4,-15.9]],[[60.8,-18.9],[52.2,-7.9]]],"a2s":[[[-51.1,-26.5],[-59.4,-15.9]],[[60.8,-18.9],[52.2,-7.9]]],"a3s":[[[-51.1,-26.5],[-59.4,-15.9]],[[60.8,-18.9],[52.2,-7.9]]],"a4s":[[[-51.1,-26.5],[-59.4,-15.9]],[[60.8,-18.9],[52.2,-7.9]]],"c0d":[[[134.3,-1.8],[145.9,-16.5]],[[-150.4,-26.7],[-138.9,-41.3]]],"c1d":[[[134.3,-1.8],[145.9,-16.5]],[[-150.4,-26.7],[-138.9,-41.3]]],"c2d":[[[134.3,-1.8],[145.9,-16.5]],[[-150.4,-26.7],[-138.9,-41.3]]],"c0s":[[[-134.3,-42.2],[-145.9,-27.4]],[[150.4,-14.8],[138.9,-0.2]]],"c1s":[[[-134.3,-42.2],[-145.9,-27.4]],[[150.4,-14.8],[138.9,-0.2]]],"c2s":[[[-134.3,-42.2],[-145.9,-27.4]],[[150.4,-14.8],[138.9,-0.2]]],"b0d":[[[136.4,0.3],[147.9,-14.3]],[[-147.0,-31.6],[-134.2,-47.9]]],"b0s":[[[-136.4,-40.4],[-147.9,-25.8]],[[147.0,-22.1],[134.2,-5.8]]],"b1d":[[[136.4,0.3],[147.9,-14.3]],[[-147.0,-31.6],[-134.2,-47.9]]],"b1s":[[[-136.4,-40.4],[-147.9,-25.8]],[[147.0,-22.1],[134.2,-5.8]]],"treno":[[[658.2,14.1],[661.1,10.3]],[[-661.1,-52.3],[-658.2,-56.1]]],"aereo":[[[115.7,-48.9],[-8.8,14.0],[0.0,18.4],[156.2,-49.2]]]}};
  function trasporti3D(W, H, V, notte) {
    const stretto = W < 700 && H > W, T = stretto ? { w: 900, h: 1950, citta: 1125, nave: 1205, treno: 1352, strada: 1585, aereo: 730, ns: 0.92 } : { w: 2000, h: 1188, citta: 632, nave: 690, treno: 806, strada: 1003, aereo: 0, ns: 1 };
    const q = Math.max(W / T.w, H / T.h), cx = W / 2, Y = y => H - (T.h - y) * q, D = STRADE, pre = notte ? "n-" : "", suf = stretto ? "-mob" : "-desk", PS = 0.09164, PT = 0.0503, PN = 0.0192, CORSIA = 66, ZC = stretto ? 1.35 : 1;      // K: pixel di ogni immagine per unità del disegno (1,3 in quelle intere); ZC: sul telefono la città è ingrandita
    let I = null, riserva = null, K = [1.3, 1.3, 1.3, 1.3]; const pronto = Promise.all(["citta" + suf, "ferrovia" + suf, "strada" + suf, "mezzi" + suf].map(n => carica(pre + n, "trasporti"))).then(a => { I = a; if (stretto) K = a.map((g, i) => 1.3 * g.width / [910, 1248, 1248, 2626][i]); prepara(); }, () => { riserva = trasporti(W, H, notte); });
    const orizz = Y(T.citta), strato = (ctx, i, n, y) => { const g = I[i], w = g.width / K[i] * q; ctx.drawImage(g, cx - w / 2, Y(y) - D[n].b * q, w, g.height / K[i] * q); };
    /* ---- cielo ---- */
    const cielo = tela(W, orizz + 30, c => { const g = c.createLinearGradient(0, 0, 0, orizz); if (notte) { g.addColorStop(0, "#040817"); g.addColorStop(0.55, "#0c1838"); g.addColorStop(0.88, "#24335e"); g.addColorStop(1, "#4a4a6e"); } else { g.addColorStop(0, "#2f7fd0"); g.addColorStop(0.45, "#74b2e6"); g.addColorStop(0.85, "#c3dff2"); g.addColorStop(1, "#e6eff3"); } c.fillStyle = g; c.fillRect(0, 0, W, orizz + 30);
      if (notte) for (let i = 0; i < W * orizz / 420; i++) { const m = Math.pow(Math.random(), 6), y = rnd(0, orizz); c.fillStyle = `rgba(${scegli(["255,255,255", "205,220,255", "255,238,210"])},${(0.25 + m * 0.7) * (1 - 0.9 * Math.pow(y / orizz, 3))})`; c.beginPath(); c.arc(rnd(0, W), y, 0.4 + m, 0, 7); c.fill(); } });
    const rl = stretto ? 13 : 24, lx = stretto ? W - 20 : W * 0.2; let ly = 0, luna = null, aloneL = null; if (notte) { const f = 0.5, lit = (1 - Math.cos(f * 2 * Math.PI)) / 2; luna = {}; aloneL = bagliore(rl * 6, "190,210,255", 0.48); }
    const nuvole = Array.from({ length: stretto ? 3 : 5 }, (_, i) => ({ x: (i + rnd(0.1, 0.9)) * W / (stretto ? 3 : 5), y: rnd(80, orizz * 0.62), s: rnd(0.7, 1.15) * (stretto ? 0.62 : 1.05), v: -rnd(3, 6.5), img: notte ? cumulo([92, 104, 146], [22, 30, 58]) : cumulo([255, 253, 248], [166, 184, 206]) }));
    const sfuma = (x, y, hw, hh) => { const t = V.fissi[0]; if (!t) return 1; const d = Math.max(Math.abs(x - t.x) - t.hw - hw, Math.abs(y - t.y) - t.hh - hh); return Math.max(0, Math.min(1, d / 34)); };      // verso il titolo si svanisce
    /* ---- mezzi ---- */
    const LUNGO = { a: 4.5 * 25.1, c: 11.4 * 25.1, b: 11.2 * 25.1 }, disegnaM = (ctx, n, x, y, k) => { const b = D.B[n], s = q * (k || 1); ctx.drawImage(I[3], b[0] * K[3], b[1] * K[3], b[2] * K[3], b[3] * K[3], x - b[4] * s, y - b[5] * s, b[2] * s, b[3] * s); };
    const yS = (c, x) => Y(T.strada + c.dy) + PS * (x - cx), yT = x => Y(T.treno) + PT * (x - cx), yN = x => Y(T.nave) + PN * (x - cx);
    const corsie = [{ dy: -CORSIA, dir: -1, v: 105 }, { dy: CORSIA, dir: 1, v: 128 }].map(c => Object.assign(c, { m: [], ultimo: "" })), MIN = 62 * q, bordo = 430 * q;      // i mezzi nascono e spariscono del tutto fuori dallo schermo: il più lungo sporge 233 dal suo centro
    const TINTA = { a0: "rosso", a1: "blu", a2: "bianco", a3: "giallo", a4: "grigio", c0: "blu", c1: "rosso", c2: "verde", b0: "giallo", b1: "blu" };      // mai lo stesso mezzo fra i 4 precedenti, né lo stesso colore fra gli ultimi 2
    const nuovo = c => { let k, g = 0; c.visti = c.visti || []; do { const r = Math.random(); k = r < 0.58 ? "a" + Math.floor(rnd(0, 5)) : r < 0.82 ? "c" + Math.floor(rnd(0, 3)) : "b" + Math.floor(rnd(0, 2)); } while (++g < 90 && (c.visti.slice(-4).includes(k) || c.visti.slice(-2).some(v => TINTA[v] === TINTA[k]) || (k[0] !== "a" && c.visti.slice(-1).some(v => v[0] === k[0])))); c.visti.push(k); if (c.visti.length > 6) c.visti.shift(); return { n: k + (c.dir > 0 ? "d" : "s"), L: LUNGO[k[0]] * q }; };
    corsie.forEach(c => { let x = c.dir > 0 ? W + bordo : -bordo; while (c.dir > 0 ? x > -bordo : x < W + bordo) { const m = nuovo(c); m.x = x - c.dir * m.L / 2; c.m.push(m); x -= c.dir * (m.L + MIN + rnd(0, 190) * q); } });
    const LT = 1290 * q; let treno = { x: stretto ? W * 0.2 - LT * 0.2 : W * 0.30 }, attesa = 0; const navi = []; { const g = (stretto ? 560 : 760) * q; let i = Math.random() < 0.5 ? 0 : 1; for (let x = W + 80 * q; x > -g; x -= g) { navi.push({ n: i++ % 2 ? "porta" : "traghetto", x: x - g * 0.35 }); } navi.passo = g; }
    const aereo = { u: 0.3, att: 0 };
    let riflessi = {}, luceA = null, luceB = null, luceR = null, fascio = null, mareY = 0;
    function prepara() {
      ["porta", "traghetto"].forEach(n => { const b = D.B[n];
        /* specchiata: la riga più bassa dello scafo diventa la più alta */ const r = nuovaTela(); r.width = b[2]; r.height = Math.ceil(b[5] * 0.8); const y = r.getContext("2d"); y.save(); y.translate(0, 0); y.scale(1, -0.8); y.drawImage(I[3], b[0] * K[3], b[1] * K[3], b[2] * K[3], b[5] * K[3], 0, -b[5], b[2], b[5]); y.restore(); y.globalCompositeOperation = "destination-in"; const h = y.createLinearGradient(0, 0, 0, r.height); h.addColorStop(0, "rgba(0,0,0,.55)"); h.addColorStop(0.9, "rgba(0,0,0,0)"); y.fillStyle = h; y.fillRect(0, 0, r.width, r.height); riflessi[n] = r; });
      if (notte) { luceA = bagliore(32, "255,240,205", 1); luceR = bagliore(32, "255,40,24", 1); luceB = bagliore(32, "255,196,110", 0.9); luceB.verde = bagliore(32, "70,255,140", 1); luceB.rossa = luceR;
        fascio = nuovaTela(); fascio.width = 260; fascio.height = 90; const x = fascio.getContext("2d"), im = x.createImageData(260, 90); for (let j = 0; j < 90; j++) for (let i = 0; i < 260; i++) { const u = i / 260, v = (j - 45) / (7 + 34 * u), a = Math.exp(-v * v * 2.2) * Math.pow(1 - u, 1.5) * Math.min(1, u * 14), p = (j * 260 + i) * 4; im.data[p] = 255; im.data[p + 1] = 236; im.data[p + 2] = 190; im.data[p + 3] = 150 * a; } x.putImageData(im, 0, 0); }
    }
    const lumi = Array.from({ length: stretto ? 34 : 90 }, () => ({ x: Math.random(), u: Math.pow(Math.random(), 1.3), v: rnd(1.1, 3), f: rnd(0, 7) })), brillo = bagliore(8, notte ? "255,214,150" : "255,255,255", 1);
    return {
      scura: !!notte, pronto,
      disegna(ctx, t, dt) {
        if (riserva) { riserva.disegna(ctx, t, dt); return; }
        ctx.fillStyle = notte ? "#101c20" : "#7d9a5a"; ctx.fillRect(0, 0, W, H); ctx.drawImage(cielo, 0, 0, W, orizz + 30);
        if (!ly && V.fissi[0]) ly = Math.max(stretto ? 96 : 100, V.fissi[0].y - (stretto ? 6 : 42));      /* la Luna sta all'altezza del titolo, mai sotto la barra in alto */
        if (luna && ly) { const a = stretto ? 1 : sfuma(lx, ly, rl, rl); if (a) { ctx.globalAlpha = a; ctx.drawImage(aloneL, lx - rl * 6, ly - rl * 6, rl * 12, rl * 12); if (typeof lunaVera === "function") lunaVera(ctx, lx, ly, rl); else ctx.drawImage(luna.img, lx - luna.R, ly - luna.R, luna.R * 2, luna.R * 2); ctx.globalAlpha = 1; } }
        muoviNuvole(nuvole, dt, W, 84, orizz * 0.66, 104, 48); nuvole.forEach(n => { const a = 118 * n.s, b = 62 * n.s, o = sfuma(n.x, n.y, a * 0.72, b * 0.6) * (luna ? Math.max(0, Math.min(1, (Math.hypot((n.x - lx) / (a + rl), (n.y - ly) / (b + rl)) - 0.9) * 3)) : 1); if (!o) return; ctx.globalAlpha = 0.95 * o; ctx.drawImage(n.img, n.x - a, n.y - b, a * 2, b * 2); }); ctx.globalAlpha = 1;
        if (!I) return;
        /* città; il mare si ridisegna a strisce che ondeggiano */
        { const g = I[0], z = q * ZC / K[0], w = g.width * z, x0 = cx - w / 2, y0 = Y(T.citta) - D.citta.b * q * ZC, r0 = Math.round((D.citta.b + 9) * K[0]), passo = Math.max(3, 3.2 / z); ctx.drawImage(g, 0, 0, g.width, r0, x0, y0, w, r0 * z); const fine = Math.min(g.height, r0 + (T.treno - T.citta + 60) * q / z); for (let r = r0; r < fine; r += passo) { const u = (r - r0) / (fine - r0), h = Math.min(passo, g.height - r), d = (0.2 + 2.4 * u) * (Math.sin(t * 1.3 + r * 0.25) * 0.6 + Math.sin(t * 0.8 - r * 0.11) * 0.5); ctx.drawImage(g, 0, r, g.width, h, x0 - 4 + d, y0 + r * z, w + 8, h * z + 0.6); }
          mareY = y0 + r0 * z; const mh = Y(T.treno) - mareY; ctx.save(); ctx.globalCompositeOperation = "lighter"; lumi.forEach(l => { const b = Math.sin(t * l.v + l.f); if (b < 0.35) return; const r = (1 + l.u * 3) * (stretto ? 0.75 : 1); ctx.globalAlpha = (b - 0.35) * (notte ? 0.5 : 0.85); ctx.drawImage(brillo, l.x * W - r * 3, mareY + 4 + l.u * mh - r * 0.4, r * 6, r * 0.8); }); ctx.restore(); ctx.globalAlpha = 1;
          if (notte) { ctx.save(); ctx.globalCompositeOperation = "lighter"; (D.citta.torri || []).forEach(([x, y], i) => { const r = 9 * q * ZC, a = 0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(t * 2.2 + i * 2), 2); ctx.globalAlpha = a; ctx.drawImage(luceR, cx + x * q * ZC - r, Y(T.citta) + y * q * ZC - r, r * 2, r * 2); }); ctx.restore(); } }
        /* aereo: attraversa tutto lo schermo nel corridoio di cielo fra il titolo e le schede, così niente lo copre; si rimpicciolisce se il corridoio è stretto */
        aereo.att -= dt; if (aereo.att <= 0) { const b = D.B.aereo, T0 = V.fissi[0], sotto = T0 ? T0.y + T0.hh - 4 : 120, sopra = T0 ? Math.min(...V.schede.concat(V.fissi.slice(1)).map(o => o.y - o.hh).filter(y => y > sotto), sotto + 120) : 200, aria = sopra - sotto, s = Math.min(q * 0.95, (aria - 4) / 88), w = 330 * s; aereo.u += dt * 78 / (W + w);
          if (aereo.u > 1) { aereo.u = 0; aereo.att = rnd(3, 7); } else if (aria > 26) { const x = W + w / 2 - aereo.u * (W + w), y = (sotto + sopra) / 2 + Math.sin(t * 0.5) * 0.8;
            ctx.save(); ctx.translate(x + (b[4] - 218) * s, y + (b[5] - 109) * s); ctx.drawImage(I[3], b[0] * K[3], b[1] * K[3], b[2] * K[3], b[3] * K[3], -b[4] * s, -b[5] * s, b[2] * s, b[3] * s); if (notte) { ctx.globalCompositeOperation = "lighter"; const P = D.L.aereo[0]; [[P[0], luceB.verde, 1], [P[1], luceR, 1], [P[3], luceA, t * 1.3 % 1 < 0.09 ? 1.6 : 0], [P[2], luceR, (t * 0.9 + 0.4) % 1 < 0.14 ? 1.2 : 0]].forEach(([p, im, k]) => { if (!k) return; const r = 15 * s * k; ctx.drawImage(im, p[0] * s - r, p[1] * s - r, r * 2, r * 2); }); } ctx.restore(); } }
        /* navi */
        navi.forEach(n => { n.x += 17 * q * dt * 1.6; if (n.x > W + navi.passo * 0.5) n.x -= navi.length * navi.passo; const b = D.B[n.n], k = q * T.ns, y = yN(n.x) + Math.sin(t * 0.8 + n.x * 0.01) * 0.6, x = n.x; if (x + b[2] * k < 0 || x - b[2] * k > W) return; const R = riflessi[n.n], n0 = 9; for (let i = 0; i < n0; i++) { const h = R.height / n0; ctx.globalAlpha = notte ? 0.8 : 0.75; ctx.drawImage(R, 0, i * h, R.width, h, x - b[4] * k + Math.sin(t * 1.9 + i * 1.3) * (0.5 + i * 0.28), y + i * h * k - 1, b[2] * k, h * k + 0.7); } ctx.globalAlpha = 1;
          const g = ctx.createLinearGradient(x - b[2] * k * 0.95, 0, x - b[2] * k * 0.3, 0); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(1, notte ? "rgba(190,210,240,.28)" : "rgba(255,255,255,.75)"); ctx.fillStyle = g; ctx.fillRect(x - b[2] * k * 0.95, y - 1.4 - b[2] * k * 0.0094, b[2] * k * 0.62, 1.8);
          disegnaM(ctx, n.n, x, y, T.ns); });
        /* ferrovia e treno */
        strato(ctx, 1, "ferrovia", T.treno); if (attesa > 0) attesa -= dt; else { treno.x += 215 * q * dt; if (treno.x - LT * 0.6 > W) { treno.x = -LT * 0.6; attesa = rnd(1.5, 4); } else disegnaM(ctx, "treno", treno.x, yT(treno.x));
          if (notte) { ctx.save(); ctx.globalCompositeOperation = "lighter"; const P = D.L.treno, x = treno.x, y = yT(x); P[0].forEach(p => { const r = 20 * q; ctx.globalAlpha = 1; ctx.drawImage(luceA, x + p[0] * q - r, y + p[1] * q - r, r * 2, r * 2); }); P[1].forEach(p => { const r = 11 * q; ctx.drawImage(luceR, x + p[0] * q - r, y + p[1] * q - r, r * 2, r * 2); }); ctx.translate(x + P[0][0][0] * q, y + P[0][0][1] * q + 8 * q); ctx.rotate(PT + 0.03); ctx.globalAlpha = 0.9; ctx.drawImage(fascio, 0, -34 * q, 330 * q, 68 * q); ctx.restore(); } }
        /* strada: corsia lontana, poi quella vicina */
        strato(ctx, 2, "strada", T.strada); if (notte) { ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = 0.9; (D.strada.lampioni || []).forEach(([x, y]) => { const r = 46 * q; ctx.drawImage(luceB, cx + x * q - r, Y(T.strada) + y * q - r, r * 2, r * 2); }); ctx.restore(); }
        corsie.forEach(c => {
          c.m.forEach(m => { m.x += c.dir * c.v * q * 1.5 * dt; }); c.m = c.m.filter(m => c.dir > 0 ? m.x - m.L / 2 < W + bordo : m.x + m.L / 2 > -bordo); const u = c.m.reduce((a, m) => !a || (c.dir > 0 ? m.x < a.x : m.x > a.x) ? m : a, null);
          if (!c.prox) { c.prox = nuovo(c); c.gap = MIN + rnd(0, 190) * q; } const coda = u ? (c.dir > 0 ? u.x - u.L / 2 + bordo : W + bordo - u.x - u.L / 2) : 1e9; if (coda >= c.gap + c.prox.L) { const m = c.prox; m.x = u && coda < 1e8 ? u.x - c.dir * (u.L / 2 + c.gap + m.L / 2) : c.dir > 0 ? -bordo : W + bordo; c.m.push(m); c.prox = null; }
          if (notte) { ctx.save(); ctx.globalCompositeOperation = "lighter"; c.m.forEach(m => { const P = D.L[m.n][0], y = yS(c, m.x), px = m.x + (P[0][0] + P[1][0]) / 2 * q, py = y + (P[0][1] + P[1][1]) / 2 * q + 15 * q; ctx.save(); ctx.translate(px, py); ctx.rotate(PS); if (c.dir < 0) ctx.scale(-1, 1); ctx.globalAlpha = 0.95; ctx.drawImage(fascio, -4 * q, -33 * q, 250 * q, 66 * q); ctx.restore(); }); ctx.restore(); }
          c.m.slice().sort((a, b) => a.x - b.x).forEach(m => disegnaM(ctx, m.n, m.x, yS(c, m.x)));
          if (notte) { ctx.save(); ctx.globalCompositeOperation = "lighter"; c.m.forEach(m => { const y = yS(c, m.x); D.L[m.n].forEach((P, i) => P.forEach((p, j) => { const r = (i ? 10 : 17) * q; ctx.globalAlpha = (j ? 0.75 : 1) * (i ? 0.9 : 1); ctx.drawImage(i ? luceR : luceA, m.x + p[0] * q - r, y + p[1] * q - r, r * 2, r * 2); })); }); ctx.restore(); }
        });
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /* LOGISTICA, GIORNO E NOTTE (02/01/2027): terminal portuale in 3D (img/sfondi/logistica). Dietro, la nave ormeggiata e le gru di banchina; davanti, una gru a cavalletto
     porta i container e li impila; quando il piazzale è pieno li riprende dall'alto e li porta via. Container, spreader e trave sono modelli 3D; la pila non tocca titoli e schede */
  function logistica3D(W, H, V, notte) {
    const stretto = W < 700 && H > W, tipo = stretto ? "mob" : "desk", n = notte ? "n-" : "", IW = stretto ? 900 : 2000, IH = stretto ? 1950 : 1188, q = Math.max(W / IW, H / IH), ox = (W - IW * q) / 2, oy = (H - IH * q) / 2, oriz = oy + IH * q / 2;
    let I = null, Q = 1, riserva = null, fondo = null; const pronto = Promise.all([n + "porto-" + tipo, n + "pezzi"].map(x => carica(x, "logistica"))).then(a => { I = a; Q = a[1].width / 1290; fondo = tela(W, H, c => c.drawImage(a[0], ox, oy, IW * q, IH * q)); }, () => { riserva = logistica(W, H, notte); });
    /* ---- cielo ---- */
    const cielo = notte ? null : tela(W, H, c => { const g = c.createLinearGradient(0, 0, 0, oriz + 10); g.addColorStop(0, "#3d86cf"); g.addColorStop(0.55, "#8cbfe8"); g.addColorStop(1, "#e6f0f5"); c.fillStyle = g; c.fillRect(0, 0, W, H); });
    const nuvole = notte ? [] : Array.from({ length: stretto ? 3 : 5 }, (_, i) => ({ x: (i + rnd(0.1, 0.9)) * W / (stretto ? 3 : 5), y: rnd(0, 1), s: rnd(0.7, 1.15) * (stretto ? 0.7 : 1.1), v: rnd(2.5, 5.5), img: cumulo([255, 253, 248], [158, 178, 204]) }));
    const T0 = V.fissi && V.fissi[0], rl = stretto ? 14 : 24, notturno = notte ? cieloNotturno({ W, V, alto: 66, orizz: oriz + 6, x0: 0, x1: W, limite: () => oy + IH * q * (stretto ? 0.27 : 0.10), lx: W * (stretto ? 0.90 : W < 1000 ? 0.86 : 0.69), ly: stretto ? (T0 ? T0.y + T0.hh + rl + 5 : 225) : T0 ? T0.y + T0.hh - 4 : 195, rl }) : null;
    /* ---- piazzale: celle, pila, gru ---- */
    const cw = stretto ? 62 : Math.max(84, Math.min(104, W / 15)), k = cw / 190, ch = 76.6 * k + 0.6, gamba = stretto ? 0 : 150 * k + 8, nc = Math.floor((W - gamba * 2) / cw), x0 = (W - nc * cw) / 2, base = stretto ? H * 0.865 : H - 16;
    const schede = (V.fissi || []).slice(1).concat(V.schede || []), sotto = schede.length ? Math.max(...schede.map(b => b.y + b.hh)) : 0, minimo = base - ch * 7 - 130 * k - 60;
    const trave = Math.round(Math.max(H * (stretto ? 0.52 : 0.50), stretto ? 0 : Math.min(sotto + 14, base - ch * 4.5 - 190 * k - 20), Math.min(minimo, H * 0.6))), sottoT = trave + 93 * k, appeso = sottoT + 64 * k + ch, maxR = Math.max(2, Math.min(7, Math.floor((base - appeso - 8) / ch)));
    const col = Array.from({ length: nc }, () => []), alt = (c, w) => w > 1 ? Math.max(col[c].length, col[c + 1].length) : col[c].length;      // ogni colonna è una pila di { i, w, primo }
    let ult = -1; const tinta = () => { let i; do i = Math.floor(rnd(0, 8)); while (i === ult); return ult = i; };
    const posa = (c, d) => { const h = alt(c, d.w); for (let j = 0; j < d.w; j++) col[c + j][h] = { d, primo: j === 0 }; };
    const libere = (a, b, w, lim) => { const L = []; for (let c = a; c + w <= b; c++) { const h = alt(c, w); if (h < lim && (w < 2 || col[c].length === col[c + 1].length)) L.push([c, h]); } const m = Math.min(...L.map(l => l[1])); return L.filter(l => l[1] <= m + (Math.random() < 0.3 ? 1 : 0)); };
    for (let j = 0, N = Math.round(nc * Math.min(2.2, maxR * 0.45)); j < N; j++) { const w = Math.random() < 0.5 ? 2 : 1, L = libere(0, nc, w, Math.max(1, maxR - 2)); if (L.length) posa(scegli(L)[0], { i: tinta(), w }); }
    const gru = stretto || nc < 8 ? [{ a: 0, b: nc, v: 1 }] : [{ a: 0, b: nc >> 1, v: -1 }, { a: nc >> 1, b: nc, v: 1 }], alto = appeso;
    gru.forEach((g, i) => Object.assign(g, { fuori: g.v < 0 ? -cw * 1.6 : W + cw * 1.6, vx: 0, y: alto, sw: 0, vs: 0, att: i * 1.2, stato: "pausa", carico: null, togli: false })); gru.forEach(g => { g.x = g.fuori; });
    const centro = (c, w) => x0 + (c + w / 2) * cw, sosta = g => g.b - g.a > 0 ? g.fuori : 0;
    function compito(g) {
      const pieno = () => { let s = 0; for (let c = g.a; c < g.b; c++) s += col[c].length; return s / ((g.b - g.a) * maxR); }; if (pieno() > 0.80) g.togli = true; if (pieno() < 0.34) g.togli = false;
      if (!g.togli) { const w = Math.random() < 0.5 ? 2 : 1, L = libere(g.a, g.b, w, maxR), M = L.length ? L : libere(g.a, g.b, 1, maxR); if (!M.length) { g.togli = true; return compito(g); } g.c = scegli(M)[0]; g.w = L.length ? w : 1; g.carico = { i: tinta(), w: g.w }; g.x = g.fuori; }
      else { const L = []; for (let c = g.a; c < g.b; c++) { const p = col[c], e = p[p.length - 1]; if (e && e.primo && (e.d.w < 2 || (c + 1 < g.b && col[c + 1].length === p.length))) L.push([c, p.length]); } if (!L.length) { g.att = 1; return; } const m = Math.max(...L.map(l => l[1])), e = scegli(L.filter(l => l[1] === m)); g.c = e[0]; g.w = col[g.c][col[g.c].length - 1].d.w; g.carico = null; g.x = g.fuori; }
      g.meta = centro(g.c, g.w); g.stato = "vai";
    }
    const VX = stretto ? 150 : 250, VY = stretto ? 80 : 120;
    function muovi(g, dt) {
      const ax = g.vx; if (g.stato === "vai" || g.stato === "esci") { const m = g.stato === "vai" ? g.meta : g.fuori, d = m - g.x, v = Math.sign(d) * Math.min(VX, Math.sqrt(Math.abs(d) * 2 * VX * 0.8)); g.vx += Math.max(-VX * 1.1 * dt, Math.min(VX * 1.1 * dt, v - g.vx)); g.x += g.vx * dt; if (Math.abs(d) < 1.2 && Math.abs(g.vx) < 14) { g.x = m; g.vx = 0; g.att = 0.25; g.stato = g.stato === "vai" ? "cala" : "pausa"; } } else g.vx = 0;
      g.vs += (-g.sw * 9 - g.vs * 1.5 - (g.vx - ax) / Math.max(dt, 1e-3) * 0.035) * dt; g.sw += g.vs * dt;
      if ((g.att -= dt) > 0) return;
      if (g.stato === "pausa") { compito(g); return; }
      if (g.stato === "cala") { const h = alt(g.c, g.w), m = base - (g.carico ? h : h - 1) * ch, d = m - g.y; g.y += Math.min(d, Math.max(12, Math.min(VY, d * 3)) * dt); if (d < 0.6) { g.y = m; if (g.carico) { posa(g.c, g.carico); g.carico = null; } else { g.carico = col[g.c][h - 1].d; for (let j = 0; j < g.w; j++) col[g.c + j].pop(); } g.att = 0.45; g.stato = "sali"; } }
      else if (g.stato === "sali") { g.y -= Math.min(g.y - alto, VY * 1.15 * dt); if (g.y - alto < 0.5) { g.y = alto; g.stato = "esci"; } }
    }
    /* ---- disegno dei pezzi ---- */
    const cont = (ctx, x, y, d) => { const c = (d.i % 2) * 640, r = (d.i >> 1) * 120, w = d.w > 1; ctx.drawImage(I[1], ((w ? 227 : 7) + c) * Q, (26 + r) * Q, (w ? 388 : 196) * Q, 107 * Q, x - (w ? 194 : 98) * k, y - 105 * k, (w ? 388 : 196) * k * (w ? cw * 2 / (382 * k) : 1), 107 * k); };      // x: centro, y: piede
    const campata = 250.8 * k, lampi = notte ? (stretto ? [[750, 961, 1], [163, 830], [478, 830]] : [[396, 532, 1], [1658, 532, 1], [286, 414], [1748, 414]]) : [], rossi = stretto ? [[386, 512]] : [[324, 76], [1777, 76]];
    const gBia = notte && bagliore(30, "255,206,140", 0.5), gRos = notte && bagliore(16, "255,60,45", 1), gFar = notte && bagliore(110, "255,214,150", 0.14);
    const ombra = tela(W, 26, c => { const g = c.createLinearGradient(0, 0, 0, 26); g.addColorStop(0, "rgba(10,14,22,.62)"); g.addColorStop(0.35, "rgba(10,14,22,.30)"); g.addColorStop(1, "rgba(10,14,22,0)"); c.fillStyle = g; c.fillRect(0, 0, W, 26); });
    return {
      scura: !!notte, pronto,
      disegna(ctx, t, dt) {
        if (riserva) { riserva.disegna(ctx, t, dt); return; }
        if (notte) { ctx.fillStyle = "#101b36"; ctx.fillRect(0, 0, W, H); notturno.disegna(ctx, t, dt); } else { ctx.drawImage(cielo, 0, 0, W, H); muoviNuvole(nuvole, dt, W, 74, Math.max(110, oriz * 0.62), 104, 48); nuvole.forEach(n => { const a = 118 * n.s, b = 62 * n.s; ctx.drawImage(n.img, n.x - a, n.y - b, a * 2, b * 2); }); }
        if (!fondo) return; ctx.drawImage(fondo, 0, 0, W, H);
        if (notte) { ctx.save(); ctx.globalCompositeOperation = "lighter"; lampi.forEach(([x, y, palo]) => { const r = palo ? 30 : 20; ctx.globalAlpha = palo ? 0.8 : 0.5; ctx.drawImage(gBia, ox + x * q - r, oy + y * q - r, r * 2, r * 2); }); rossi.forEach(([x, y], i) => { ctx.globalAlpha = Math.pow(Math.max(0, Math.sin(t * 2.4 + i * 1.7)), 2); ctx.drawImage(gRos, ox + x * q - 16, oy + y * q - 16, 32, 32); }); ctx.restore(); }
        gru.forEach(g => muovi(g, dt)); const S = I[1];
        /* gambe della gru a cavalletto */
        if (gamba) [[x0 - 92 * k - 4, 1], [W - x0 + 92 * k + 4, -1]].forEach(([x]) => { const y1 = base + 8, hb = 55 * k, y0 = trave + 60 * k; ctx.drawImage(S, 1043 * Q, 745 * Q, 173 * Q, 55 * Q, x - 86.5 * k, y1 - hb, 173 * k, hb); ctx.drawImage(S, 1043 * Q, 560 * Q, 173 * Q, 185 * Q, x - 86.5 * k, y0, 173 * k, y1 - hb - y0 + 0.5); });
        /* carrelli dietro alla trave, poi la trave e le funi */
        gru.forEach(g => ctx.drawImage(S, 656 * Q, 528 * Q, 266 * Q, 134 * Q, g.x - 104 * k, trave - 66 * k, 266 * k, 134 * k));
        for (let x = -campata * 0.3; x < W; x += campata) ctx.drawImage(S, 72.7 * Q, 680 * Q, 250.8 * Q, 91 * Q, x, trave, campata + 0.6, 91 * k);
        /* pila: dal basso, ogni container copre il tetto di quello sotto */
        for (let c = 0; c < nc; c++) if (col[c].length) ctx.drawImage(ombra, 0, 0, ombra.width, ombra.height, x0 + c * cw - 1, base - 3, cw + 4, 15);
        for (let r = 0; r < maxR + 1; r++) for (let c = 0; c < nc; c++) { const e = col[c][r]; if (e && e.primo) cont(ctx, centro(c, e.d.w), base - r * ch, e.d); }
        /* funi, spreader e carico */
        gru.forEach(g => { const w = g.w || 1, x = g.x + g.sw * (g.y - sottoT) * 0.012, yt = g.y - ch, la = (w > 1 ? 191 : 95) * k, yS = yt - 2 * k, mx = 45 * k; if (x < -la * 2 || x > W + la * 2) return;
          ctx.strokeStyle = notte ? "rgba(190,196,206,.75)" : "rgba(38,42,48,.85)"; ctx.lineWidth = stretto ? 1 : 1.5; ctx.beginPath(); [-1, 1].forEach(v => [0, 5 * k].forEach(u => { ctx.moveTo(g.x + v * mx + u, sottoT - 2); ctx.lineTo(x + v * mx * 0.78 + u, yS - 50 * k); })); ctx.stroke();
          if (g.carico) cont(ctx, x, g.y, g.carico); ctx.drawImage(S, (w > 1 ? 228 : 6) * Q, 556 * Q, (w > 1 ? 387 : 198) * Q, 58 * Q, x - (w > 1 ? 193 : 99) * k, yS - 52 * k, (w > 1 ? 387 : 198) * k, 58 * k);
          if (notte) { ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = 0.9; ctx.drawImage(gFar, x - 110, g.y - 120, 220, 220); ctx.restore(); } });
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /* CONDUZIONE DEL MEZZO NAVALE, GIORNO E NOTTE (02/01/2027). Giorno: la carta nautica, stampata su carta vera, fa da cielo; un compasso d'ottone in 3D (vera geometria, luce e ombra fisse)
     misura la rotta passo per passo; sotto c'è un mare vero con navi in 3D e gabbiani. Notte: il cielo del Nord com'è davvero (catalogo Hipparcos, Via Lattea reale) con le costellazioni che servono
     a trovare la Polare; promontorio in 3D con il faro, che gira e illumina il mare, navi con i fanali di via, lampara, boa e Luna piena.
     Il mare è calcolato in tempo reale (WebGL 2, un solo disegno a fotogramma, onde lette da una tessera già pronta). Navi, faro e costa sono modelli Blender (img/sfondi/navale).
     Se WebGL o le immagini mancano restano navaleCarta e navaleFaro */
  function glProgramma(gl, VS, FS) { return programmaPigro(gl, FS, VS, ["p", "n"]); }
  let MARE_GL = null;
  function mareGL() {
    if (MARE_GL && !MARE_GL.gl.isContextLost()) return usaGL("MARE_GL", MARE_GL, MARE_GL.gl, () => { MARE_GL = null; });
    const cv = document.createElement("canvas"), gl = cv.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: true, powerPreference: "high-performance" }); if (!gl) return null;
    /* tessera delle onde, ripetibile (7 creste per lato = 22 unità): altezza, le due pendenze e un rumore morbido. Si calcola una volta sola, con tutte le riduzioni (mipmap) */
    const N = 256, L = 22, ca = new Float32Array(L * L), D = new Float32Array(N * N * 4), A = new Float32Array(N * N); for (let i = 0; i < ca.length; i++) { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; ca[i] = s - Math.floor(s); }
    const ru = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const g = (a, b) => ca[((b % L + L) % L) * L + (a % L + L) % L]; return (g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - v) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * v; };
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = i * L / N, y = j * L / N, r = ru(x, y), f = Math.PI * 7 / L, a = x * f + r * 1.6, b = y * f + r * 1.6; let sx = 1 - Math.abs(Math.sin(a)), sy = 1 - Math.abs(Math.sin(b)); sx += (Math.abs(Math.cos(a)) - sx) * sx; sy += (Math.abs(Math.cos(b)) - sy) * sy; A[j * N + i] = 1 - Math.pow(Math.max(0, sx * sy), 0.65); D[(j * N + i) * 4 + 3] = r; }
    const q = N / L / 2; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = (j * N + i) * 4; D[k] = A[j * N + i]; D[k + 1] = (A[j * N + (i + 1) % N] - A[j * N + (i + N - 1) % N]) * q; D[k + 2] = (A[((j + 1) % N) * N + i] - A[((j + N - 1) % N) * N + i]) * q; }
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (let n = N, d = D, liv = 0; n >= 1; n >>= 1, liv++) { gl.texImage2D(gl.TEXTURE_2D, liv, gl.RGBA16F, n, n, 0, gl.RGBA, gl.FLOAT, d); if (n === 1) break; const m = n >> 1, e = new Float32Array(m * m * 4); for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) for (let c = 0; c < 4; c++) e[(j * m + i) * 4 + c] = (d[(2 * j * n + 2 * i) * 4 + c] + d[(2 * j * n + 2 * i + 1) * 4 + c] + d[((2 * j + 1) * n + 2 * i) * 4 + c] + d[((2 * j + 1) * n + 2 * i + 1) * 4 + c]) / 4; d = e; }
    [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_NEAREST], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.REPEAT], [gl.TEXTURE_WRAP_T, gl.REPEAT]].forEach(a => gl.texParameteri(gl.TEXTURE_2D, ...a));
    const VS = "#version 300 es\nin vec2 p; void main(){ gl_Position=vec4(p,0.,1.); }";
    const FS = notte => `#version 300 es
      ${notte ? "#define NOTTE" : ""}
      precision highp float; uniform vec2 R; uniform float t, f; uniform vec3 sole; uniform vec4 faro; uniform vec3 lampara; uniform float lit; uniform highp sampler2D onde; out vec4 o;
      const mat2 M=mat2(1.6,1.2,-1.2,1.6);
      /* altezza (x) e pendenza (yz) di n ottave; imp = quanta acqua copre un pixel: sceglie la riduzione giusta, niente sfarfallio in lontananza */
      vec3 alt(vec2 p, int n, float z, float imp, int due){ float a=.62, q=.16, c=3.2; vec3 s=vec3(0.); mat2 J=mat2(.75,0.,0.,1.); p=J*p; float T=t*.55;
        for(int i=0;i<n;i++){ float v=a*exp(-z*q*.020), lo=log2(max(imp*q*exp2(float(i))*${(N / L).toFixed(2)},1e-4)); vec2 u=p*q, d=vec2(T*q); vec4 A=textureLod(onde,(u+d)/22.,lo), B=i<due?textureLod(onde,(u-d)/22.,lo):A; float pa=pow(A.x,c-1.), pb=pow(B.x,c-1.);
          s.x+=(pa*A.x+pb*B.x)*v; s.yz+=(transpose(J)*(A.yz*pa+B.yz*pb))*(c*v*q); J=M*J; p=M*p; q*=1.72; a*=.26; c=mix(c,1.,.2); } return s; }
      vec3 cielo(vec3 r){ float y=abs(r.y);
      #ifdef NOTTE
        return mix(vec3(.085,.135,.26),vec3(.012,.020,.058),pow(y,.45));
      #else
        return mix(vec3(.90,.93,.91),vec3(.30,.55,.82),pow(y,.42));
      #endif
      }
      void main(){ vec2 q=gl_FragCoord.xy; float y=max(R.y-q.y,.5), H=10.; vec3 rd=normalize(vec3((q.x-R.x*.5)/f,-y/f,1.)); float z=H*f/y; vec2 p=vec2(rd.x/rd.z*z,z); float l=length(vec3(p,H)), imp=l/f*sqrt(sqrt(l/H))*.60;
        for(int i=1;i<3;i++) p=rd.xz*((H-alt(p,i,l,imp,i).x)/-rd.y);
        vec3 h=alt(p,5,l,imp,3); float a0=h.x; vec3 n=normalize(vec3(-h.y,1.,-h.z)); n=normalize(mix(n,vec3(0,1,0),clamp(l/2600.,0.,.72)));
        vec3 r=reflect(rd,n); float F=1.-max(dot(n,-rd),0.); F=min(.02+.98*F*F*F*F*F,.75); float lu=max(dot(r,normalize(sole+vec3(0,l*.00008,0))),0.), du=smoothstep(.0,1.,l/500.), sch=a0*.62+texture(onde,(p*1.9+t*.25)/22.).w*.34+texture(onde,p*6./22.).w*.12; sch=smoothstep(.80,1.12,sch)*exp(-l*.006)*.62; vec3 c;
      #ifdef NOTTE
        c=vec3(.006,.020,.042)+vec3(.005,.025,.035)*clamp((a0-.25)*.34,0.,1.); c=mix(c,cielo(r),F); c+=vec3(.80,.88,1.)*lit*(pow(lu,mix(420.,150.,du))*2.2+pow(lu,26.)*.10); c=mix(c,vec3(.20,.26,.38),sch);
        vec2 L=vec2((faro.x-R.x*.5)/f*faro.y,faro.y), d=p-L; float m=length(d), an=atan(d.x,d.y); vec3 nf=normalize(vec3(-d.x/m,.35,-d.y/m)); float sp=max(dot(n,nf),0.); sp=sp*sp*sp*.75*(.4+a0*.3)+.07;
        for(int i=0;i<2;i++){ float g=(abs(mod(an-faro.z-float(i)*3.14159+9.42478,6.28318)-3.14159))/.085; c+=vec3(1.,.90,.66)*exp(-g*g)*faro.w*sp*exp(-m*.0045); }
        vec2 k=p-vec2((lampara.x-R.x*.5)/f*lampara.y,lampara.y); c+=vec3(1.,.72,.36)*lampara.z*exp(-dot(k,k)*.010)*(.05+.5*pow(max(dot(r,normalize(vec3(-k.x,5.,-k.y))),0.),6.));
        c=mix(c,vec3(.055,.090,.19),smoothstep(300.,5200.,l)*.85); c=c/(1.+c*.18); o=vec4(pow(clamp(c,0.,1.),vec3(.62)),1.);
      #else
        vec3 fondo=vec3(.012,.135,.235); c=fondo*(1.+max(dot(n,sole),0.)*.8)+vec3(.062,.285,.322)*clamp((a0-.25)*.34,0.,1.); c=mix(c,cielo(r),F); c+=vec3(1.15,1.09,.94)*(pow(lu,mix(420.,150.,du))*1.7+pow(lu,26.)*.13); c=mix(c,vec3(.93,.97,.98),sch);
        c=mix(c,vec3(.84,.89,.89),smoothstep(300.,5200.,l)*.92); c=c/(1.+c*.18); o=vec4(pow(clamp(c,0.,1.),vec3(.80)),1.);
      #endif
      }`;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); const prog = {};
    return usaGL("MARE_GL", 0, gl, () => { MARE_GL = null; }), MARE_GL = { gl, prepara(notte) { const k = notte ? "n" : "g"; return prog[k] || (prog[k] = glProgramma(gl, VS, FS(notte))); }, disegna(w, h, f, t, s) { const { P, u } = this.prepara(s.notte); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } gl.viewport(0, 0, w, h); gl.useProgram(P); gl.uniform2f(u.R, w, h); gl.uniform1f(u.f, f); gl.uniform1f(u.t, t); gl.uniform3fv(u.sole, s.sole); if (s.notte) { gl.uniform4fv(u.faro, s.faro); gl.uniform3fv(u.lampara, s.lampara); gl.uniform1f(u.lit, s.lit); } gl.drawArrays(gl.TRIANGLES, 0, 3); return cv; } };
  }
  /* Compasso nautico in vera geometria 3D: la carta è il piano Z=0, l'altezza sale sullo schermo (proiezione obliqua, KZ), luce e vista non si muovono mai rispetto alla carta.
     Unità: apertura = 2,24; cerniera a 4,05. Punta ferma nell'origine, punta mobile sull'asse x. Ritorna i triangoli: posizione, normale, materiale (0 ottone, 1 acciaio, 2 ottone scuro degli incavi) */
  function compassoMesh(fine = 1) {
    const V = [], I = [], su = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], ver = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
    /* solido di rotazione attorno a un asse: profilo [raggio, quota, materiale, zigrinatura], con spigoli vivi dove il profilo gira bruscamente; piatto = schiacciamento lungo la normale al piano */
    const tornio = (o, asse, lato, prof, lati, piatto = () => 1) => { const n = Math.round(lati * fine); const w = ver(asse), a = ver(lato), b = su(w, a), P = []; for (let i = 0; i < prof.length - 1; i++) { const [r0, z0, m, zi] = prof[i], [r1, z1] = prof[i + 1], k = Math.hypot(r1 - r0, z1 - z0) || 1; P.push([r0, z0, r1, z1, (z1 - z0) / k, -(r1 - r0) / k, m || 0, zi || 0]); }
      P.forEach((s, i) => { const pr = P[i - 1], su_ = P[i + 1], liscio = (x, y) => x && y && x[4] * y[4] + x[5] * y[5] > 0.86 && x[6] === y[6]; [[0, liscio(pr, s) ? pr : null], [1, liscio(s, su_) ? su_ : null]].forEach(([e, c]) => { const r = s[e * 2], z = s[e * 2 + 1], nr = s[4] + (c ? c[4] : 0), nz = s[5] + (c ? c[5] : 0), f = piatto(z); for (let j = 0; j <= n; j++) { const t = j / n * 2 * Math.PI, zg = s[7] ? 1 + 0.045 * Math.cos(t * s[7]) : 1, tn = s[7] ? 0.9 * Math.sin(t * s[7]) : 0, c0 = Math.cos(t), s0 = Math.sin(t), q = [0, 1, 2].map(x => o[x] + w[x] * z + (a[x] * c0 + b[x] * s0 * f) * r * zg), N = ver([0, 1, 2].map(x => (a[x] * (c0 - s0 * tn) + b[x] * (s0 + c0 * tn) / f) * nr + w[x] * nz)); V.push(...q, ...N, s[6]); } }); const k = V.length / 7 - 2 * (n + 1); for (let j = 0; j < n; j++) I.push(k + j, k + j + 1, k + n + 2 + j, k + j, k + n + 2 + j, k + n + 1 + j); }); };
    const C = [1.12, 0, 4.05], LU = Math.hypot(1.12, 4.05);
    [[0, 0.085], [2.24, -0.085]].forEach(([x, dy]) => { const d = ver([x - 1.12, 0, -4.05]), l = ver([d[2], 0, -d[0]]);
      /* gamba: da 0 (cerniera) a LU (punta). Ottone tornito con anelli, ghiera zigrinata, ago d'acciaio */
      tornio(C, d, l, [[0.02, 0.10], [0.15, 0.14], [0.185, 0.22], [0.19, 0.5], [0.165, 0.95], [0.16, 1.0], [0.20, 1.03], [0.20, 1.09], [0.165, 1.12, 2], [0.165, 1.16], [0.195, 1.19], [0.195, 1.23], [0.155, 1.26], [0.175, 1.6], [0.17, 1.95], [0.14, 2.35], [0.135, 2.38], [0.185, 2.41], [0.20, 2.44, 0, 22], [0.20, 2.70], [0.185, 2.73], [0.13, 2.76, 2], [0.13, 2.79], [0.155, 2.81], [0.155, 2.85], [0.115, 2.90], [0.085, 2.94, 1], [0.078, 3.3, 1], [0.050, 3.75, 1], [0.022, LU - 0.12, 1], [0.002, LU, 1]], 44, z => z < 0.95 ? 0.62 + 0.38 * Math.max(0, z - 0.2) / 0.75 : 1);
      /* guancia della cerniera */
      tornio([1.12, dy, 4.05], [0, 1, 0], [1, 0, 0], [[0, -0.085], [0.30, -0.085], [0.335, -0.06], [0.335, 0.06], [0.30, 0.085], [0, 0.085]], 56); });
    /* perno: dischi d'acciaio, vite e gola */
    [-1, 1].forEach(s => tornio([1.12, 0, 4.05], [0, s, 0], [1, 0, 0], [[0.25, 0.16], [0.25, 0.195], [0.225, 0.215], [0.165, 0.215, 2], [0.165, 0.20, 2], [0.15, 0.20, 1], [0.15, 0.245, 1], [0.13, 0.265, 1], [0.05, 0.265, 2], [0.05, 0.24, 2], [0, 0.24, 2]], 40));
    /* collo e anello */
    tornio([1.12, 0, 4.34], [0, 0, 1], [1, 0, 0], [[0.13, 0], [0.13, 0.05], [0.165, 0.07], [0.165, 0.12], [0.11, 0.15], [0.085, 0.22], [0.10, 0.28], [0.06, 0.30]], 32);
    { const R = 0.20, r = 0.048, k0 = V.length / 7, n = Math.round(48 * fine), m = Math.round(16 * fine); for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const a = i / n * 2 * Math.PI, b = j / m * 2 * Math.PI, N = [Math.cos(a) * Math.cos(b), Math.sin(b), Math.sin(a) * Math.cos(b)]; V.push(1.12 + Math.cos(a) * R + N[0] * r, N[1] * r, 4.84 + Math.sin(a) * R + N[2] * r, ...N, 0); } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const k = k0 + i * (m + 1) + j; I.push(k, k + 1, k + m + 2, k, k + m + 2, k + m + 1); } }
    return { V: new Float32Array(V), I: new Uint16Array(I) };
  }
  let COMPASSO_GL = null;
  function compassoGL() {
    if (COMPASSO_GL && !COMPASSO_GL.gl.isContextLost()) return usaGL("COMPASSO_GL", COMPASSO_GL, COMPASSO_GL.gl, () => { COMPASSO_GL = null; });
    const cv = document.createElement("canvas"), gl = cv.getContext("webgl2", { alpha: true, antialias: true, depth: true, premultipliedAlpha: true, preserveDrawingBuffer: true }); if (!gl) return null; const G = compassoMesh(), g = compassoMesh(0.3), KZ = 0.74, OMB = 20;
    const POSA = `uniform vec2 dir; uniform float incl; uniform vec4 vista; const float KZ=${KZ}; vec3 gira(vec3 v){ float c=cos(incl), s=sin(incl); v=vec3(v.x*c-v.z*s,v.y,v.x*s+v.z*c); return vec3(v.x*dir.x-v.y*dir.y,v.x*dir.y+v.y*dir.x,v.z); }`;
    const corpo = glProgramma(gl, `#version 300 es
      precision highp float; in vec3 p; in vec4 n; out vec3 P, N; out float mt; ${POSA}
      void main(){ P=gira(p); N=gira(n.xyz); mt=n.w; vec2 s=vec2(P.x,P.y+KZ*P.z); gl_Position=vec4(s*vista.xy+vista.zw,-(P.z-KZ*P.y)*.05-.2,1.); }`, `#version 300 es
      precision highp float; in vec3 P, N; in float mt; out vec4 o; const float KZ=${KZ};
      /* la stanza riflessa dal metallo: carta sotto, finestra in alto a sinistra, pareti calde e soffitto chiaro. ru = quanto è sfocato il riflesso */
      vec3 stanza(vec3 r, float ru, vec3 p){ float z=p.z; float w=.06+ru*.5; vec3 c=mix(vec3(.20,.17,.14),vec3(.50,.48,.45),smoothstep(-.1,.9+w,r.z))*(1.25-1.02*smoothstep(-.25,.85,r.x)); c+=vec3(1.,.96,.88)*(1.9*smoothstep(.16+w*.5,.0,abs(r.x+.46))+.55*smoothstep(.10+w*.4,.0,abs(r.x-.62)))*smoothstep(-.05,.35,r.z); c=mix(c,vec3(.05,.035,.025),.88*smoothstep(.30+w,.02,abs(r.z-.16))); vec2 q0=p.xy+r.xy*z/max(-r.z,.04); float di=length(q0); vec3 ca=mix(vec3(1.02,.94,.78)*(.30+.70*smoothstep(0.,1.3,z))*(1.05-.16*min(di,5.)),vec3(.24,.16,.095),smoothstep(4.2-ru*3.,5.4+ru*4.,di)); ca*=1.-.45*exp(-3.*abs(q0.y*.79+q0.x*.61+.2)); c=mix(ca,c,smoothstep(-.10-w*.5,.02+w*.5,r.z));
        vec3 F=normalize(vec3(-.38,.30,.875)); vec3 u=normalize(cross(F,vec3(0,0,1))), v=cross(u,F); float k=max(dot(r,F),.001); vec2 q=vec2(dot(r,u),dot(r,v))/k; float fi=smoothstep(.34+w*.5,.34-w*.5,abs(q.x))*smoothstep(.46+w*.5,.46-w*.5,abs(q.y))*step(.01,dot(r,F)); fi*=1.-.55*smoothstep(.05+w*.3,.02,abs(q.x))*(1.-ru); return c+vec3(1.,.97,.90)*fi*4.2/(1.+ru*3.); }
      void main(){ vec3 n=normalize(N), V=normalize(vec3(0.,-KZ,1.)); if(dot(n,V)<0.) n=normalize(n-V*dot(n,V)*1.02); vec3 L=normalize(vec3(-.38,.30,.875)), r=reflect(-V,n); bool ac=mt>.5&&mt<1.5; float sc=mt>1.5?.42:1.;
        float gr=fract(sin(dot(floor(P.xz*90.),vec2(12.98,78.23)))*43758.5); vec3 f0=ac?vec3(.66,.69,.73):mix(vec3(.93,.67,.28),vec3(.80,.52,.20),.35+.15*sin(P.z*3.1+P.x*2.)); float ru=(ac?.10:.20)+gr*.04, fr=pow(1.-max(dot(n,V),0.),5.);
        vec3 c=stanza(r,ru,P)*mix(f0,vec3(1.),fr*.7); float di=max(dot(n,L),0.); vec3 h=normalize(L+V); vec3 T=cross(n,vec3(0,0,1)); float lt=length(T), th=dot(T,h)/max(lt,.01); c*=.80; c+=f0*di*.10+f0*lt*pow(max(1.-th*th,0.),ac?60.:26.)*sqrt(di)*(ac?.8:1.15); c+=f0*pow(max(dot(n,h),0.),ac?190.:90.)*2.4; c*=sc*mix(.62,1.,smoothstep(0.,.6,P.z+.15)); c=c*(1.+c*.18)/(1.+c*.55); o=vec4(pow(clamp(c,0.,1.),vec3(.78)),1.); }`);
    /* ombra portata sulla carta: la stessa geometria schiacciata lungo 18 direzioni vicine (la finestra è larga): netta vicino alle punte, sfumata in alto. La profondità evita i doppi strati */
    const ombra = glProgramma(gl, `#version 300 es
      precision highp float; in vec3 p; uniform vec2 luce; uniform float liv; ${POSA}
      void main(){ vec3 P=gira(p); vec2 s=P.xy-luce*P.z; gl_Position=vec4(s*vista.xy+vista.zw,liv,1.); }`, `#version 300 es
      precision mediump float; uniform float a; out vec4 o; void main(){ o=vec4(vec3(.13,.085,.04)*a,a); }`);
    const vao = G => { const v = gl.createVertexArray(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, G.V, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, G.I, gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 28, 12); return v; }, vG = vao(G), vg = vao(g); let ultima = "";      // l'ombra usa la stessa forma con meno facce
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LESS); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    /* riquadro attorno alla punta ferma, in unità: sinistra, destra, sotto, sopra */
    const B = { s: 3.0, d: 4.9, g: 4.0, a: 6.8 };
    return usaGL("COMPASSO_GL", 0, gl, () => { COMPASSO_GL = null; }), COMPASSO_GL = { gl, B, KZ, pronto: Promise.all([corpo.pronto, ombra.pronto]), disegna(ctx, x, y, u, dens, ang, incl) {
      const w = Math.ceil((B.s + B.d) * u * dens), h = Math.ceil((B.g + B.a) * u * dens), posa = [w, h, ang, incl].join(), posato = () => ctx.drawImage(cv, x - B.s * u, y - B.a * u, w / dens, h / dens); if (posa === ultima) { posato(); return; } ultima = posa; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clearDepth(1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const vis = [2 / (B.s + B.d), 2 / (B.g + B.a), B.s * 2 / (B.s + B.d) - 1, B.g * 2 / (B.g + B.a) - 1], comuni = q => { gl.useProgram(q.P); gl.uniform2f(q.u.dir, Math.cos(ang), Math.sin(ang)); gl.uniform1f(q.u.incl, incl); gl.uniform4fv(q.u.vista, vis); };
      gl.bindVertexArray(vg); comuni(ombra); gl.uniform1f(ombra.u.a, 0.046); for (let i = 0; i < OMB; i++) { const r = 0.052 * Math.sqrt((i + 0.5) / OMB), a = i * 2.39996; gl.uniform2f(ombra.u.luce, -0.43 + r * Math.cos(a), 0.34 + r * Math.sin(a)); gl.uniform1f(ombra.u.liv, 0.98 - i * 0.004); gl.drawElements(gl.TRIANGLES, g.I.length, gl.UNSIGNED_SHORT, 0); }
      gl.bindVertexArray(vG); comuni(corpo); gl.drawElements(gl.TRIANGLES, G.I.length, gl.UNSIGNED_SHORT, 0); posato(); } };
  }
  /* ------------------------------------------------------------------ */
  /* CIELO DEL NORD: stelle vere fino alla magnitudine 5,45 (ascensione retta, declinazione, magnitudine, colore; dalla più brillante, 6 caratteri l'una), Via Lattea reale (img/sfondi/navale/via-*),
     proiezione stereografica con la Polare al centro. Il cielo gira piano attorno al polo; le figure si accendono a turno: Orsa Maggiore, la linea Merak-Dubhe riportata cinque volte, Orsa Minore, Cassiopea.
     Il posto si sceglie da solo: il più grande rettangolo di cielo libero da titolo, schede e faro. ostacoli = rettangoli {x0,x1,y0,y1}; fari(x, y) = luce del fascio in quel punto */
  const STELLE_VERE = "<@02$1XNJ$4]jmX.516l^?6M6_6=70?d?{:@95AS:goHBW>949H*?iU@42A)bp)2Bt@*PECT{+&sC6rW]mD4I%DnE.=1'BG*?HS1H27@@jI)7FPlI,8$;AI+8>:mJ*SDfNJ0/jb+JBLNj_KV=j)5KHVeadK.9M]UL4;rH#L1,O~LMG:w/;M)FM5|Me*zM+MYIhJNMX%f/9MUkz);N,#RQ0N0'CUqNj8g58N+ZasWNffxE9N6.iYbN1*hZaNcO?FcO4&TiwO/^HOJP2U9egP3qEY3PI%SfvPZh<c;Ph7h;}P+#WhkP>a$+wP-LCflQ2Z>OcQSvPC?RhOZdrR3eF0tR3{NPHRm>i',R.tvk:R:rtT_SU{SG0S1.F?0Slc?4XS2M.J|T5aA-yT/7l/DT8P}/VT-lG&cT3]?5KT/_$@oUZ*2K3U79NV~U.R0+CUP(DiUU7W2IKUE5UT*Ugim&fVco/CpVhau9SVjbOjNVQRY;1V>7|7zV*Zb0^V6gL?OVZ688SV7btKaVRe_FUVZf^cqVR7Q-:WMcWRzWHc8'uW*j9)vWU#oG.W*AM*dWA1]S1W:16MUW.StD+WRvb0XW7o(]cW1:yLGWllr-)X>>zB2X.SPWkX-_x)GX+1sY#X*b@)kX;ue84XN.TdfXJz3Q{XOQr0?X1wr;|XS1t2MYk8,KIY,GZM?YMhr&=YSTx+QYQlWF3Y1+,UFY6Lq]8YY]SqwY30y_YY-:j&UY+=J+'Y.P[+wYa5s[hYDYPWkY8n1P@ZWq>1UZM<9N=ZcIuZ*Zkm%nwZTDL@NZSKY0TZ]Dd_kZ9ebN*Z4F)T{[iebVd[eFmcG[Be=mQ[-kB(j[-61Yt[,5-A6[B6+,+[fdYBz[ZtTQ{]T}dv+]Ub/8o]Sio:-]RuSp~]*pd;Y]/Wu(~]W[P*#]nl3Sg]/%LRH]^f.*5]*zv0n]36U0S]-]mh^]Z:ILG^k.VX1^hP{g:^4hJ51^Tlb(<^ZM/G>^1@@*>^]*0l&^,7<:M^)<@EN^ABuiw^Omp>K^<Cx@o_IUw;j_57zCB_+SM>^_jx2h,_j3lG[_72'E4_.roje_Qz*D#_.*)QO_Bg^P1_KISM(_<l]8b_.IV[+_2&)goaF'=4saZ]6T3aS-5>Ra4H{H;a0cbX7aQ)P0faJ=C(+apMGT%ad[DY<aR<Z$la->PL%a>zYmraVowJ8ajzZMwaR0{52aQG@C@aCk[T6a1l,-#aYx.@_a43lJ#aTB&BnagN?%;aR_B9fa0g+1-a:3-#sb-8b1Rb5inrUbB$65qb[ML1UbX@%MjbRD}_0b1YNR)b_>EH,b5q.32bP).a5b_6q7;b-8R,&bBOH=MbC(:6?bV<mT^b5^U'zbc-[Oob./mBdbPI13>bT(fG9bS1@MQb/{CZab.rAFdc@38GKcSFekYc>_/G>c4y=<3c?]}Q1c<^_&ic+WjlTc/55@8c,Cf$?c+o5ITca{p,{c[%?e#c*5vYjcYO._XcZv905c</M,SckhCQ:cR|?>UcQ5F={d+9<2#d=_I?Id6h{C*d7od@ndO0?5FdP1(MUd-9Me<dTt'[odk/zC5d.ZF=Ud1h+g0dZzk6hdl)|4idYbDI~d;taWXd?gg>0d38{-2dS;>7/d-lS,TdTn,cJd6yKbGd2-afJdn1*Zqd@3JHodS82:@d*rMG_d/uH,)dTwyNKd@>rP6dUGyhdd;Z)F*d3r|5Cd1.q]OdSKoTpdUMERvdF/#'AeD?b(ve+^ICle:m?d[eRpq^qe^47&5eR^wO.e2}X^^eS*[>4e2ExVce3N6p-ekbx=[e2g6^@e+J.0*ef1%SKe23lGceRJTBve,h|Pve0iC-&e8o:pleP:t$.eOR+pJe-_jGMeBi}KseZjc6;ea&TWwe64F1veWh:W$ebxq;5e/1-Mhe/Z48.e>_m'2e*oR<xeG*,J+f/H'Nxf].%5lfW<t*lfpE^=sf/Q8;ff2oiULfUG8;Efa25@Qf2BY9Ff1^M1TfTb7^Sf,diRMf0mY/Bf9tg?}fD-ud3fL4;9lf*aI-@f/hS>?f2?o5@fU?~'Cf7ClI;fWsVYpf2*erAf1;l.AfU2T_Tg0DlZ<gAp{_Tgf|b-fgW8|XEgY_I#~g/zGM2gV1yU|g2us^%gP*P-%gi:I7bgaU@elg7MhCkg@ah.4g4)Nbcg.4q9rg,=PK$gP>3(xg,a-hCgCqoR(g?D1(9g_PR*Fg=l7G'gWlB8)gW+WTVg25|iegQCwPvgThp>#gOr)DAg-~zA/g@2h7<g<O-@vghY)cRgByd<-g..nawhFMV@Sh/VpGVhhzX2Hhj5RExhZ?OOUhiMm/Mh9XO7thCy?h:hL%{MahW,|<Jh*.G+4h7<u3SheL8/%hWkz[phdt-/lh1u.JLhX8(BuhR_=I:hl)'Z#hD-;a]hC=N0zh-G|1QhQ2ya'hR9^C0h7P@BOhSs8(ohl796WiR;?Jhi-_Z01iTrs*#i@}g@9iC03EQiX10MJi/CB@>i1^>Rki-_qOTi]vSN_i@xOWEif=~;qi1f7Vyi1}j]-i/9iLziN?)S*i<a;4$iAfF*li;%)kPi6xT6XiSX>4miaXR^Ei4xJg;i;z&(gi-kBJ~iB7a@Ni,@m+fiJJ8V[iQc.Zhi1zHD{iCz~$jiR0)iBj@3XL9j6csy:jPqqkTj8-_Wkj=13+Lj@bb.wj9ilqUj.kK8kjWkvVijjrqR?jVtpXUj4|/7qji?{P~jXTOP;jEVY$Hj?WY=?j5aT]Tj/vLhQj~vaadj-'>|=j[-:27j-R,Y|jFgA2yj4|85_jX2HbKj147CQj74=YvjZ6@5vj*BI[=jiY6tcjevWj5jB'B_6j1)XBljR0C,[j-5Em{j1D_Dgj6hXKhj?wflfj>&yAtjR-?CNj<2|BYj/4EE5j54]Lfj-rwGmjU|~@ljV3^L[j:G)xhjgJ4%pjefL&dj?ppfxj5u/0*jPx-T*jA0U<OjE6|2ej)OU#lj._#v5j2by08jQwu26j.yL$wj1}[[Bj.&a')k,,:B=k/1*Mnk-3XI,k39O^;koCd>^k*K|N$k2NU;YkSR#0Sk?q+34kQ]kW,k<aL-3kNrF;GkR0S_uk/4R.&kk7iIWk{:LQJkUCu2KkQFgLgkiTDHnkAV}$Kk,f'2zk2?$B[keed)'kOigV1kZ%>TMk-%HQ>kO'Kevk7;O+Ak(fG?3kgk=W;k8kJI=k6vRHckZyA_Tkn.}JGkU51BYk1=*h:kOD%@Gk/QbPTkX]C&OkWfi|Sk2m;W^k^vT$Ik/+?BVkP01_hkc2=L+kV5>8;k:6W2tk.=#/xk/AS:'kSnS;;k.#.7skl>H*8k,i'K3k+TD86l1pTv0l/|s-Alf1BmDlt7xC&l,90JllF:}?Pl9A/=tl^H~CFlf[I=dlUdDCQl.f(-#l?nhI2lLnnHklU&WM(lR@:)Rl/AU.Bl+=zQ|l^faN~lehGQyl>trU@l-{gtMlM|C5Xl,|H$klX9|Fpl+;s/)lY>/)7l+LFJfl3Z]()lc_0AOlFhY=/l3x|cmlU|oM'lG1/3Olk2{6clN5Wdul0m,XEl,p1(9llqNSDlbreG'l<r}8Wll#w.Vll&'A_lg:fhbl2?E,0lCn&M{lh)A@0lb-V$slS6Q3_l.:9FIl+CI>Yl]M=9Vl8c#,hl6m6s$l^nDAQlZ,?nfm61^:)mI6W>:mZE>cBm;L}+jm2zk$Sm0-@.omB/RQ-mi5_=Jmc;:$hm+;UANm2F=O'm]Fxcam2Y_QZm>[)9)m<t^CGmD%m_{m/3^GKm:<O=ymWH~;ym0bP-jmT{N>zm-{_+,mP*[q9m74+&jmS<9EfmZH{UVm8Z&H$m1nRbCm?t4*5mkvPPumC}s=Nm8}w1fm085?2m.O9JimDVdHjmCp}P7m^tB4$mQuS,PmPx$$Km3xCXlmcz%])ma$0Vbm3'NQrmW8oXGmR^qJCm3p2o(mav(.3m+~]gXm[-OQ:mXXc2Vm5[ROYm]mY0em4rog^mDuZM6mlyG[9m.&-Yjm,9P9~m[XAcNm9fH8Sm>ge(2mFr{VMm.|%ajm<6uT7m^;c+am0Fh;Bm5FuVGmQFvpMmLZdIzmJ]$-zm/om(]mf{bB|mj})EFmR#8/en/0.hXnB=:uZnc?-Dqn_H#e.n2b<*mnLi#'enRvCqSnXxm^dn.y%ann4-fUJni9*P*n1E1WtnUM5Lonms9OdnNt1_PnjbWF>n1bX+@n9gDr/n@kwLPnLoWMSn/7{8en+V{llnjaj(+n+g-6Cn6|SM=n71GqTn37I>In*CQlQnZFV:5n?_BN|nM_X)|n.k;Xen7nS*<n.~>'zn13/bGn3Hn2ln.Z@HHnS_SZinEmSmPn2#A8+nU$)X'n3*,>OnQ.{XenX>wa[n1@~.{n4^E4{nTr-UWnk&ThmnR1~*wn-5zKhn67h6zn(E9)WnkLUANn=bg62n7hR9Tn?l#?7n7.5KUo3?|'holCf6~oNV=eVol[+maok_J)_o.kch{oZ~qN>oj1Y*No,5JCPo49hJdo9^dVVo-d-4JoBeqW'o3hzBOoRmv<KoEr5Fio5yoc>o:{Pb8oV-6P0o-4-Fuo:6&G=o/?2%woQ?L'ko-P'@{o5'MKBoU)q4Po=<(C@o)<}-do>><(.okCdK_o1Ks[=o0RK6Ko]hm&voLi[(goli|5joRp(P3o7'ZMvoV0+aqo.2yYBoT4LG_o69t1Ko3AiHvoDEJkxo>hPH:o^j?1eo4k;Xio7n;pBoMso$}oP(shpoT*k'-o,.2Xio3G0?ToaHQA~okJwS7oNUh7cokUvaOo6ndQvoSv,6To7z6.^oc3_FloS6zY)oG?^)yo.A*;4ogvDc'o-7%,wo/NS50o.k/5bo>og);oKtFCOo:zuzxoe}@-0o2.8BZp-5<FLpq7Z;Hpk7lSEp;F+)PplF5'KpPO'.~pSo]B=pUts%&p3{r,&pI(Do9pV7-;xp+8yW(plAd2upRFL,-pYJ-TRp:JVY>p9Q=I$pTTqYGp<a2^Bp.ek;tpXvH.ZpO,,bFpi<wEcp<LC:HpkaUVMpUs<5gp<$~eKp.'|Oop2,P17pA/PmLp-028Tp.DvnupiTu/$pJ_KK>pihN+(p0n7U#p,sg_Hp.wd:^p.W)%6p-XPc3p9^s.&pj|Go8pN-c-*pQ9%=Spc:bp,p2@r&Cp6G@+6p-MKWcp5QPc@pPSbHgpjUL0dpWV}T~pkm:KYp/v-jup:{cNSp_%j4UpT.Yg%pU837#p6<LA}pdE}3WpQN0:&piSF5Apkg(odp@hc6?p?jRg;pFq,WWp>q<3$p/ql/Ep?zLz(p^&?;Epi+&WLp51.kmpK3wGrp75h32p:7y7tp(ARc<p3GQ(5pCIgJ6pAQGNmpCTq@/plXy(6pafd*zp2xoPXp1y8?WpU#wJhpj*DM4p;5=V[pd_KUspTbt*-p-gn%Ep0hQ?Bp.pzN[p+x,r<pQ%]bVq-&?j5qD/85qq93B^aq03PHiq65p7&q+;{Zlq]EGnRqBEie+q8F%5@qQR3LOq1T4P+qgX'v%qcX[UiqVZ6O>qn[EN5qhb/'Yq1eoT%q+po^vq5s@]1q,y)=4q+z,Q>q16CGIq<9DNtq.FyXfqTMk4EqiY::XqIj*-HqarGKLq0s'^GqE6XWvq8;{2$qf<q-]q*?C1hqcJHfPqDV+V@q9X0N:qDa/LZq3bD<yq=d)^>q4dn91qgj-mGqZkuqRqYt$-vq7xpD~q,yG4Qq/|BaOqm}q/DqN&Jh_q](N]uq@,|3^qA>=+HqkBA$Gqe[N_PqHbkZBq_kDOFq[l(7~qV(]@[qc+@]'qg+VTpqF/L>[qI2sBsqM8AH,q-L<>mqYO*B0q7XgGyq]c&DMqgcTldq[cog*q>ox)AqP{_h}q//#siq2/ITpqg?-+[q:im>]qQ$h$Jql/G+~qQ<Fh~q4CN&wqQJctdqRX{B<q1Z,B*qTbERJqScHaIqjfiewq;gL,XqAkt+oqdm6*$qEwq?pqf(0]}qW,h@7qP/3KBq12v4nqYCY0fqVDM(;q6H/)Sq[Jo(Mqlo/-|qVuwWyqW,.3Br07NK~r,8nMtrU9)#sr,>H*Rr+RZCVr4SjRCrZdOm+rBk669rXmB.UrT~3hIrX~w9]rR~xfAr/#d1)rB5.W4rf7==Rr*8qE>r/?cU,r?@/IRreJq2Vr~S@KOrQe*EDr5fiexr:o$W+rRs-#trTyzX?r*}-hBr-&(bur.(C1cr]8G=:rY=,]_r2S2#fr0aA-zr0oJLNr,-0Y/rE3~<2ra5p-jr/66I[rH:h:*rk=u90rU=}XPrfJw0'rQUxV|r?[>6)r1]1%Qr>cX/IrWe*eHrAofczr5qq:.rZr=:DrkzzBTr1*=+}re9Z4Vr-9n0Ar8;(abrv?4yRrlLW(Tr>Q^Oor;Ut>pr2VrKPre]i4jrAiiL$rkkobdrQrmNFrZ3*K$r:3<U*rR5dWNr2?yhMr5@}9Tr[GF*}rDN;'/rDQ$MJrRS7P%rISlfkr>X20LrnZb:TrT[dN,r@ah4{r4nT7/r/pWVfr,pvVcr6rzTzr_|=6]rk}~QArR+;R$rL.4URr]>].Qr0A6P6rYH3.QrjJ#mGr/T?+UrVTYY,rVbhodr/l9SArfptG/r4qsaJr.x.$jrB%e_(r7(#h.rI1pkYr.8>;Fr*::Gnr,M~>:rTR2pZra_t1xr.b+tgr?ogWvr.zh[Erj|x=,r2~/>er~)=YHs/)CZtsG,Z'ss//X[Fs33kG}sY6{L,sR93f>s3Vr/0sV_reZs:a5)Ws]hsL4smi7+/sVi8Rnsm|lk&sn*9o^s.0vT^s/3;OusY@XOMs4Q;>WsZURF-sJY:&|s.^i+'sadyFBsk}DRhsc}f1{s:~-^ZsW)I9Tsc++Nss=62cBs=7{8@sC7{8>s.?j16siCP36seL=@Xs7QbOQs4^8Y^s4a*Qcs/i~hSs4l$?7s8mR8>sRoghUsj#<4]sl*^eIs/0#aRs.0u%5s+1oj4se4J3Ms473>hs.<aZ<s^=J90s*>qBtsTAp0psVE.?ss[FhDAsVMa[PsTQ%T#sYX:=ys-]cR#sEiClUs@mhQRs-p:%.s[{$b#sq|I5<s02<hlsB7<HesD:N2@s.=#2+sZ>Gans4G)A.sV^6utsiaPHMsRhJ&Ismh{[OsQky+tsblA^~s8m-ghsYnGJJs.o0TNsB#^^Ds?$iI*sj)6]1sP5t)<sV6eSgs9:[jNst?-P=sXK4oxsdQZX=sRQtp$slf$I5smo>I}s4os1's33mEXs97=W-sfFo-#sUK}T@sXW<O~se]?qvscgnbis3gpuYsCipaUslk==bs/l*-@s6mo*Us9vf%{s2*wLPs55/0RsT9d)<sb@.1es=L6Y>sGR4IIsYVB5ysld7Mzs^dr%(s.evD%sik1f3s/n1:4sqoGdBs_sGPGsg#0&ms,':[ps5/;bssX9K5?s8:RE&s@<4]:sg>eN8sQ?eHxslTP0SsA]K=MsD^3YXsk_W-bs1tu[ps/v'Y=s8wKrts@yq91sY/Kb:t/1@MWt.7#T^t;?k|qtkCK+ttJhyR5tCx6h|t8{pBKtg|Q@)t[~8o$t10tketm6e(mt/7-*DtH:87Nt*;98jt+?F+>tAL>XIt:nl]|t@nv0Xt<p*b;tXrGMUt,s.[wt8~RI|tk&(HFtC/';AtE4OdHtW7<;UtS>*Gptm?*PKt5FhC4tcG;1tt,H%6Dt2JaA5tQX=(VtYc:d>t0eBYUt_fho9tWlbD2t/rJCLtJvrQxt1wnk&t9%:e4t.1;D7t-4KGVt656Iit871w8tC7NU$td<N5ftrGk^AtGJF;gt,J[+,tkK6Lut2Md.bt@kw0|t6pIM5t+qd/+t/w)2Kt>yfs6t?*AI%tQ0.f.t25jx^ta;Y;@t,>[Jwth@z+HtXG_g@tkQ#Fxt3_K9|t6ab'%tYglN^tYp?JXtVv:[Ctkw(Nrt,ws]Ytj{GZ}t4|bE)ta}zC]tn.*S4t1/aK/t]2[x=tF3OC$t4O=(ztkTm%QtSY#@Ft5a)I%tTi'J[t7mG<}tYv6=ntUvU5_tX{9g4tT(Y,[t26=8~tA<rolt-HCYitBj$X]t3lnu?t<w<l#tiyvg+tiz9Z>tS628qt/>[VatW@N=Mt-K-mQt[KqeOtbRwH/tbimP}t8jL.zt2jb4=tQn2PAt.nJ4XtXoJCdtExq,^tV#-:%u-#v6Yuk's>mu3,:#ru4/llcuz7{8@u2B:OluBBZA^uRN>%oujW~[jug^H(#uaf'Mpu1l|g/uT%>]7uk'^6OuA00DCu01BT%u39eJEu.<bnqu,=ND*ud?W98u@@6T:ulA?E^u2Piv*u>Q>2JuVTua|u/Xe:VuU^KX<um_m#hu6es*euVm,=qu/mpJKuToVgZu-q1UEuH'KRou:,PV7ug:Y0+u_@2W6ukD9[buSE;nBuhGJr6uUT84MuYZD)tu<Z_0bu?]1nbuD^&=Ru:crBEuio~Vsu,rL<TuVrO//umrwGmuB{}BNu6$@WSu@+vfGu>.&9Ru4/HbCu.;L3<u^@N24uFEAL)uSJcg=u=W2;-uW]rG>um^G5Xu.u2A,u3vA2+uIzjC<uB$v+)u5&/4SuC';eguJ,tr[uP-?E1u93N9Pu4@C/lu_Oh/qu0QQN~u4RW2pu@h*Y#uZmmDmuLmtVBu-nS]EuQtf-AuZ~K.Xu-$B'AuT$j]1u3)Jq&u02HP)u-5IDIu56NGhuh88Nqu,8[$zu'>l0Su0E^jHuFK7^Lu<M@=^uhX9p3uknc@*u1oGX*ump{M.uUq{t1u5vJr:uV+w+(uF,%b5uS9j7Du/;5<Hu[D-$YuPJA:7u/NPp,uSTlB}uE[_0Ouk_1k;u3ptPru8sMF*uXt{lvu/yvk|u4|J2QuP|_1Du8$tQZu:%59ZuE3'dlu34/6;uo93i?u1:II~u@<0Hvu3=GM]uR>9i/uW>}K]uANr$mugQ<,5u.T,U|u/WG*7u.bFTSulj4<AuBl(StuFldSYu>t0$wuXt2X+uV|J2QuM'ZA_v<2JQ*v>9I<Yv1;$3vv];3h:vi<.5YvhTh-qvTUm4tvS_F=kvUy_-=vA%m,Cv=*qt~vR.2:4v12wCGv.4B:Hv;6/h_v.7-Z=v,;ODQv7<Na@vY=D8*vn?#A5v9DWG8v6P.[4v;RqAfv<c}?}v1kY-VvdkZS]v5maO,v-p*lsvkuW^dvS}5XKvU()Puvd+>KMvA._7nvj<<%pv->iYNv^DNP>vTDfSSvQE8Ctv.Kp-dvBSMm?v<ZN)HvRawTVvFdG7jvWfyjhvFlm@Vv=p.N1v>)GJlvN.>cuv/0Q/[v-1&;Cv.17+$v41FNZv94/5hvf76g[v17}8dv:<I[VvE?:=Wv9CD)>v0El7[vZN^B(vg[]eNvSar3bvdbf6fvobvJzv_rK1Jv,sb?=vAvD+KvTx8g-vDzM.*vR~#/'v.)E$xvV+PT6v17622v);r$wvZ@/Czv2A;$bvuIY6Fv=JJy]v?^ZY9vPh^K5v.ixI&v^kCsSvRldV4v-z*Y1v,{LnWv^-WHjv/.Q6fv83=G)v93=m+vN8h@qv9;dPDv1HFE1v0NlKVvSOa)cvPX$amvl^RCGvQbCozvXl7O*v]wgk]vi(]_&vT*oupv=+?&*v1,M=pv^/WKIv/3XL3v::g6Vv+?BGXv3H7b)v4O3f9v_UH3'vgZu*LvbdqTDv2l4F#vEq'Y:vmwmkGvdx?|4v0}u1*vb)1rkvS1lbcv@2+;*v,68Jvv58-'TvB8gF5v,9}.Gvm<I1nv0<fKsv0Cz:pv3Egg'vjG0Y2v9P'.'v*Q8aLvl]0Q4v3cDfRvVjZ$Jv-mCDTv8nvDevEoiDIv1q5.Jvd~-.iv;#i/<vg)Y*2v?*Nlfv1+bPov2+s<Nvm,:QUv<2qAiv>3]RpvT5#g(v:7#3Av-<}+bv+>I)(vRG~Miv9QmNrv/XICMvTiK-<v1uIaCv5v[Lfvcwl;Tv9%VXYwP-'Obw40<^Cw?4b[Hw2<D1Tw4@#Niwi@u=mwRANKgwGD*9fw.EZ[?w,I.2|w>N)XQw2f5'ywiicMmwhnl0MwXq'M{wRqK@'wSs]L;wesb?=wAt<,zw1uKVxw,vE@=wm{f^Xwd}k%-wS~RD*w8+Bb{wQ+d_?w1@#bPw1M8Ekw[NnTowJO9B/w2T]-qwOf^;JwJtf1<wl'Hoew1.I6awR/da[w.28@-w.4@<ww-7u>ww3@?*;wKBV*uwgKWClw2Nvn9w^ZW2$w3Z}#ow3]4?iwWeRCowk',K_w15A>#wl5IAmw[69B?w=AL-Gw5B|I7wjC'Jww^ToF'wal/HdwKo~HnwjxF-%wM}ALFwg*W&YwP-rWmw@1,@Uw.37Ksw-6z>)w?7l;(w*:LGow-:rdbwA;xXxw.<IgCwS<ni#wI?KROwTAmoOwUY'*AwS^rEKw2d>S%w<nHZgw3vtH^w?x=U-wYxT2{wY{(a9w-&2lKwC&P4+wh(FJ#w?4tD[w89wWvw::.h[wW>l%>wV?.a{wACU^4wTVJ>hwW]U<ew[__[:wmaP)9wmdLIMwdg&a3wYm&6Nw4xi6Vw/|ZS,w-}cbSw/%PK]wZ%wGAwj,Q;LwT2:>8wC4Pdcw=7q;Dw+8{6lw*:>mQwb:b5Jw]>0>Jw[>6&,w,Af6YwPEdF{waGNF=wkKDR=w/O~>pw1U3/JwT^b.>wPf#NWw3r|x4wY}p/7wj)[8)wh7|MPw.9w93w-:NiFwb>e(1wi>nDYw5A$sHweHUS3wIQsh9w8Sgn0w_b)i6wiha*ewBjJ$Kw7kF,*wkkFtPw3x9iywZxj@Dw0$=B+xb$Tjex1%&JnxV,gU2xm22<#xC3=-Ax03HN^x04KAsx:6yTOx+@fJQx0FN7oxGS)z9x2]ZSwx/_Z*Sx1f&SVxGjB:jxSjZcuxWjjBjx?kL8+x_oH4Kx?pFV+xOqixnxTsn^Ix*u:-4xZx4blx6-[(*x11h__x.2bO:x=4kD7x:5g4nxM:VCCx5<U1=x.A>wHx0FfUMxiMh=6xRYx]2x2_.:vx0a(T3xFaZ9dxfdIK=xSii0mxgl:bWx+nIQHxEr-EWx4uMP*x3{sC;x/&z8exX1@q7x43Cixxg3wF*x:7KI/x.82R0xA;kWtx~>c%6x+DFR6xVFRBfxFFS^%xTF}U}xLM,<0x0URiCx1Y0J&x9bGTLxhbS&nxGlI9Sx1lTd]x1lU9>xXpAjpx[ts/9x-#f(4xb%pe{x2)#1-x]=a4)x2>f%$x+RC(_x=Ve/BxlXdEUx>_#0wx9_Z*yx0bk<bxfe9V)x<fT<Jx9icAIxWitL{xljkT=x-ne[%x/r]bJx-tV(?xe#X('x?%~t*x/'l:GxP**YRxa*d<=x6+u;Ux=3cxExZ<=Q(xfB|.,x/E9QTxPISF*xmR,T/xTRn]wx~Y=78xgrCDFx3uNn=x.{k=gxQ*O-5xl*R6(xd+t4Jx>-:]+xQ6AC<x:7]kYxo;O6@xcJQFExnLl'}x3R|n<xj_gWQx=_v*@x.ai6'x5eC4[xAh4r&x=jkA#x?kiK[x/wT'ex.x13sx-zYfKxZ{5<uxS~=j~xH&ZQ)xW.++%x9/Rv1x81;M(x/2^76xR6RsJx-88$exQ:NE8x2<FwNxC<v;Fx7={;}x<DODVxfDUSux7KI/hx5aFo$x0h=9:xZpo;Mxeqza]xj{V6_x<|La5xT%AUbxP%Kagxm,xL$x7.XNEx01'Mbx029B,x>2W0Gx,4PD}x-=,*Mx??8HPxXDxMmx0Kr:axSPc+5x3[J$dx-__Joxkmp*zxenY8rx@xF(6x-yCvzx4{*K0xH";
  const FIGURE = [["Orsa Maggiore", [[206.885, 49.313], [200.981, 54.925], [193.507, 55.960], [183.857, 57.033], [178.458, 53.695], [165.460, 56.382], [165.932, 61.751], [183.857, 57.033]], { 0: "Alkaid", 5: "Merak", 6: "Dubhe" }],
    ["Orsa Minore", [[37.95, 89.264], [263.05, 86.586], [251.49, 82.037], [236.01, 77.794], [222.676, 74.156], [230.18, 71.834], [244.376, 75.755], [236.01, 77.794]], { 4: "Kochab" }],
    ["Cassiopea", [[2.295, 59.150], [10.127, 56.537], [14.177, 60.717], [21.454, 60.235], [28.599, 63.670]], { 1: "Schedar" }],
    ["Cefeo", [[319.645, 62.586], [322.165, 70.561], [354.837, 77.632], [342.420, 66.200], [332.714, 58.201], [319.645, 62.586]], {}], ["Cigno", [[310.358, 45.280], [305.557, 40.257], [299.077, 35.083], [292.680, 27.960]], { 0: "Deneb" }], ["Lira", [[279.235, 38.784], [281.193, 37.605], [283.626, 36.899], [284.736, 32.690], [282.520, 33.363], [281.193, 37.605]], { 0: "Vega" }],
    ["Auriga", [[79.172, 45.998], [89.882, 44.947], [89.930, 37.213], [81.573, 28.608], [74.248, 33.166], [79.172, 45.998]], { 0: "Capella" }], ["Boote", [[213.915, 19.182], [221.247, 27.074], [228.876, 33.315], [225.487, 40.391], [218.019, 38.308], [217.957, 30.371], [213.915, 19.182]], { 0: "Arturo" }]];
  function cieloNord({ W, orizz, via, ostacoli, ostacoliGiu, testata, x0, x1, y0, y1, fari, coperto }) {
    const RAD = Math.PI / 180, eq = (ar, de) => { const r = 2 * Math.tan((90 - de) / 2 * RAD) / RAD; return [r, ar * RAD]; }, punto = ([r, a], ts) => [-r * Math.sin(ts - a), -r * Math.cos(ts - a)];
    const fig = FIGURE.map(([n, p, nomi]) => ({ n, p: p.map(a => eq(...a)), nomi, a: 0, nota: null }));
    /* ---- scelta del posto: per ogni ora siderale l'ingombro delle figure, per ogni rettangolo libero la scala più grande ---- */
    let X, Y, meglio = { s: 0 }; const bordi = () => { X = [x0, x1]; Y = [y0, y1]; ostacoli.forEach(o => { X.push(o.x0, o.x1); Y.push(o.y0, o.y1); }); }; bordi();
    const prova = (nf, mx, my) => { for (let g = 236; g <= 300; g += 4) { const P = fig.slice(0, nf).flatMap(f => f.p.map(a => punto(a, g * RAD))), a0 = Math.min(...P.map(p => p[0])), a1 = Math.max(...P.map(p => p[0])), b0 = Math.min(...P.map(p => p[1])), b1 = Math.max(...P.map(p => p[1]));
      X.forEach(l => X.forEach(r => { if (l < x0 || r > x1 || r - l < 90) return; Y.forEach(t => Y.forEach(b => { if (t < y0 || b > y1 || b - t < 44) return; const s = Math.min((r - l - 2 * mx) / (a1 - a0), (b - t - 2 * my) / (b1 - b0), 8.6); if (s <= meglio.s + 0.02) return; if (ostacoli.some(o => o.x0 < r - 1 && o.x1 > l + 1 && o.y0 < b - 1 && o.y1 > t + 1)) return; meglio = { s, ts: g * RAD, x: (l + r) / 2 - s * (a0 + a1) / 2, y: (t + b) / 2 - s * (b0 + b1) / 2, z: { x0: l, x1: r, y0: t, y1: b }, nf }; })); })); } };
    const st = W < 600, mx = st ? 9 : 26, my = st ? 9 : 22; prova(3, mx, my); if (meglio.s < 2.3 && ostacoliGiu) { const t = [meglio, ostacoli, y0]; meglio = { s: 0 }; ostacoli = ostacoliGiu; y0 = testata; bordi(); prova(3, mx, my); if (meglio.s < t[0].s * 1.2) { [meglio, ostacoli, y0] = t; bordi(); } } if (meglio.s < 2.3) { const t = meglio; meglio = { s: 0 }; prova(2, mx, my); if (meglio.s < 2.3 || meglio.s < t.s * 1.25) meglio = t; } const mostra = meglio.s >= 1.9; if (!mostra) meglio = { s: 5, ts: 262 * RAD, x: W * 0.2, y: orizz * 0.45, z: { x0, x1, y0, y1 }, nf: 0 };
    const { s, ts, x: cx, y: cy } = meglio;
    /* ---- stelle: posizione all'ora ts attorno al polo ---- */
    const cod = c => { const v = c.charCodeAt(0) - 35; return v > 60 ? v - 2 : v > 57 ? v - 1 : v; }, due = i => cod(STELLE_VERE[i]) * 90 + cod(STELLE_VERE[i + 1]), stelle = [], rmax = Math.max(Math.hypot(cx, cy), Math.hypot(W - cx, cy), Math.hypot(W - cx, orizz - cy), Math.hypot(cx, orizz - cy)) + 20;
    for (let i = 0; i < STELLE_VERE.length; i += 6) { const ar = due(i) / 8099 * 360, de = due(i + 2) / 8099 * 125 - 35, m = cod(STELLE_VERE[i + 4]) / 12 - 1.5, bv = cod(STELLE_VERE[i + 5]) / 35 - 0.4, e = eq(ar, de); if (e[0] * s > rmax) continue; const [x, y] = punto(e, ts), ecc = Math.pow(10, -0.4 * (m - 2)); stelle.push({ x: x * s, y: y * s, m, r: Math.max(0.66, Math.min(4.2, 1.95 * Math.pow(ecc, 0.36))) * (st ? 0.80 : 1.08) * 2.6, a: Math.max(0.26, Math.min(1, 1.05 * Math.pow(ecc, 0.34))), c: Math.max(0, Math.min(7, Math.round((bv + 0.25) * 4.2))), f: rnd(0, 7), v: rnd(3, 7) }); }
    const TINTE = ["158,188,255", "186,208,255", "220,230,255", "250,248,255", "255,242,218", "255,226,182", "255,206,146", "255,186,118"], disco = TINTE.map(c => tela(24, 24, q => { const g = q.createRadialGradient(12, 12, 0, 12, 12, 12); g.addColorStop(0, "#fff"); g.addColorStop(0.20, "#fff"); g.addColorStop(0.34, `rgba(${c},.92)`); g.addColorStop(0.52, `rgba(${c},.26)`); g.addColorStop(1, `rgba(${c},0)`); q.fillStyle = g; q.fillRect(0, 0, 24, 24); })), alone = TINTE.map(c => bagliore(32, c, 0.55));
    /* ---- scritte: si misurano una volta, si mettono dove non toccano stelle brillanti, linee e ostacoli ---- */
    const mis = nuovaTela().getContext("2d"), corpo = st ? 9.5 : Math.max(11.5, Math.min(14, W / 110)), fF = `italic ${corpo + (st ? 0.5 : 1.5)}px ${SERIF}`, fS = `${corpo - 0.5}px ${SERIF}`, scritte = [], presi = []; const P0 = e => { const p = punto(e, ts); return [cx + p[0] * s, cy + p[1] * s]; }, dentro = (a, m = 0) => a.x0 - m > x0 && a.x1 + m < x1 && a.y0 - m > y0 && a.y1 + m < y1 && !ostacoli.some(o => o.x0 < a.x1 + m && o.x1 > a.x0 - m && o.y0 < a.y1 + m && o.y1 > a.y0 - m), tocca = (a, b) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0;
    fig.forEach((f, i) => { const Q = f.p.map(P0); f.si = mostra && (i < meglio.nf || (!st && Q.every(([x, y]) => dentro({ x0: x, x1: x, y0: y, y1: y }, 8)))); });
    const segm = []; fig.forEach(f => { if (!f.si) return; const Q = f.p.map(P0); Q.forEach((a, j) => { presi.push({ x0: a[0] - 4, x1: a[0] + 4, y0: a[1] - 4, y1: a[1] + 4 }); if (j) segm.push([Q[j - 1], a]); }); });
    const MER = P0(fig[0].p[5]), DUB = P0(fig[0].p[6]), POL = [cx, cy]; if (mostra) segm.push([DUB, POL]); segm.forEach(([a, b]) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 6); for (let i = 1; i < n; i++) { const x = a[0] + (b[0] - a[0]) * i / n, y = a[1] + (b[1] - a[1]) * i / n; presi.push({ x0: x - 2, x1: x + 2, y0: y - 2, y1: y + 2 }); } });
    const metti = (t, x, y, font, fi, gr, raggi) => { mis.font = font; const w = mis.measureText(t).width, h = corpo; for (const d of raggi) for (let k = 0; k < 24; k++) { const a = (k % 2 ? -1 : 1) * Math.ceil(k / 2) * Math.PI / 12, X_ = x + Math.cos(a) * (d + w / 2), Y_ = y + Math.sin(a) * (d + h * 0.3), b = { x0: X_ - w / 2 - 2, x1: X_ + w / 2 + 2, y0: Y_ - h * 0.62, y1: Y_ + h * 0.62 }; if (!dentro(b, 2) || presi.some(p => tocca(p, b))) continue; presi.push(b); scritte.push({ t, font, fi, gr, dx: X_ - x, dy: Y_ - y, e: null, x, y, w, h, a: 0 }); return true; } return false; };
    if (mostra) { metti("Polare", cx, cy, `600 ${corpo + 1}px ${SERIF}`, 1, 1, [9, 13, 18]); fig.forEach((f, i) => { if (!f.si) return; const Q = f.p.map(P0); Object.entries(f.nomi).forEach(([k, n]) => { if (st && !/Merak|Dubhe/.test(n)) return; metti(n, Q[k][0], Q[k][1], fS, i, 1, [6, 9, 13, 18]); }); }); fig.forEach((f, i) => { if (!f.si) return; const Q = f.p.map(P0), mxx = Q.reduce((u, q) => u + q[0], 0) / Q.length, myy = Q.reduce((u, q) => u + q[1], 0) / Q.length, ra = Math.min(...Q.map(q => Math.hypot(q[0] - mxx, q[1] - myy))); if (!metti(f.n, mxx, myy, fF, i, 0, [ra * 0.3, 10, 18, 28, 40, 54, 70])) metti(f.n, Q[0][0], Q[0][1], fF, i, 0, [8, 16, 26]); }); }
    let giro = 0, met = null, prossima = rnd(5, 12); const PER = 26, acceso = (t, a, b) => { const u = t % PER; return Math.max(0, Math.min(1, (u - a) / 1.4, (b - u) / 1.8)); };
    return { mostra, zona: meglio.z, polo: POL, disegna(ctx, t, dt) {
      giro += dt * RAD * 0.8 / 60; const cg = Math.cos(giro), sg = Math.sin(giro), R = 215 * s;      // meno di un grado al minuto: si nota solo restando a guardare
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, orizz + 2); ctx.clip(); ctx.globalCompositeOperation = "lighter"; ctx.translate(cx, cy); ctx.rotate(-ts - giro); ctx.globalAlpha = 0.95; ctx.drawImage(via, -R, -R, 2 * R, 2 * R); ctx.restore();
      const px = (x, y) => cx + x * cg + y * sg, py = (x, y) => cy - x * sg + y * cg;
      for (let i = 0; i < stelle.length; i++) { const o = stelle[i], x = px(o.x, o.y), y = py(o.x, o.y); if (x < -6 || x > W + 6 || y < -6 || y > orizz) continue; const b = (orizz - y) / orizz, est = b > 0.24 ? 1 : 0.25 + b * 3.1, sc = o.m < 4 ? 1 - (0.13 + 0.22 * (1 - est)) * (1 + Math.sin(t * o.v + o.f) * Math.sin(t * o.v * 0.37 + o.f * 2)) : 1, r = o.r * (o.m < 4 ? 0.94 + 0.06 * sc : 1); if (o.m < 2.6) { const g = r * (3.0 - o.m * 0.35); ctx.globalAlpha = 0.55 * est * sc; ctx.drawImage(alone[o.c], x - g, y - g, g * 2, g * 2); } ctx.globalAlpha = o.a * est * sc; ctx.drawImage(disco[o.c], x - r, y - r, r * 2, r * 2); }
      /* stella cadente, ogni tanto */
      prossima -= dt; if (prossima < 0 && !met) { met = { x: rnd(W * 0.1, W * 0.9), y: rnd(20, orizz * 0.35), a: rnd(0.25, 0.7) * (Math.random() < 0.5 ? 1 : -1), u: 0, l: rnd(70, 150) * (st ? 0.7 : 1) }; prossima = rnd(11, 22); }
      if (met) { met.u += dt / 0.9; if (met.u >= 1) met = null; else { const d = Math.sign(met.a), q = met.u * met.l * 2.2, x = met.x + d * Math.cos(met.a) * q, y = met.y + Math.abs(Math.sin(met.a)) * q, l = met.l * Math.sin(Math.PI * met.u), g = ctx.createLinearGradient(x, y, x - d * Math.cos(met.a) * l, y - Math.abs(Math.sin(met.a)) * l); g.addColorStop(0, `rgba(235,242,255,${0.9 * Math.sin(Math.PI * met.u)})`); g.addColorStop(1, "rgba(200,215,255,0)"); ctx.globalAlpha = 1; ctx.strokeStyle = g; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - d * Math.cos(met.a) * l, y - Math.abs(Math.sin(met.a)) * l); ctx.stroke(); } }
      if (!mostra) { ctx.globalAlpha = 1; return; }
      /* ---- figure, linea dei puntatori, nord ---- */
      const Q = e => { const p = punto(e, ts + giro); return [cx + p[0] * s, cy + p[1] * s]; }, luci = [acceso(t, 0, 12.5), acceso(t, 11.5, 18), acceso(t, 17, 24)], pu = acceso(t, 3.2, 13.5), cor = Math.min(1, (t % PER - 3.2) / 4.6); ctx.lineCap = "round";
      fig.forEach((f, i) => { if (!f.si) return; f.a = i < 3 ? 0.52 + 0.48 * luci[i] : 0.42; const P = f.p.map(Q); ctx.lineWidth = st ? 0.9 : 1.1; ctx.strokeStyle = `rgba(160,198,255,${0.72 * f.a})`; ctx.beginPath(); for (let j = 1; j < P.length; j++) { const a = P[j - 1], b = P[j], l = Math.hypot(b[0] - a[0], b[1] - a[1]), g = Math.min(l * 0.3, st ? 3 : 5), ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l; ctx.moveTo(a[0] + ux * g, a[1] + uy * g); ctx.lineTo(b[0] - ux * g, b[1] - uy * g); } ctx.globalAlpha = 1; ctx.stroke();
        if (i < 3 && luci[i] > 0) P.forEach(p => { const r = st ? 7 : 11; ctx.globalAlpha = 0.30 * luci[i]; ctx.drawImage(alone[1], p[0] - r, p[1] - r, r * 2, r * 2); }); });
      if (pu > 0 && cor > 0) { const M = Q(fig[0].p[5]), D = Q(fig[0].p[6]), E = cor, x = D[0] + (cx - D[0]) * E, y = D[1] + (cy - D[1]) * E; ctx.globalAlpha = pu; ctx.strokeStyle = "rgba(255,222,150,.80)"; ctx.lineWidth = st ? 1 : 1.3; ctx.beginPath(); ctx.moveTo(M[0], M[1]); ctx.lineTo(D[0], D[1]); ctx.stroke(); ctx.setLineDash([2, 4]); ctx.beginPath(); ctx.moveTo(D[0], D[1]); ctx.lineTo(x, y); ctx.stroke(); ctx.setLineDash([]);
        const l = Math.hypot(cx - D[0], cy - D[1]) || 1, nx = -(cy - D[1]) / l * (st ? 2.6 : 4), ny = (cx - D[0]) / l * (st ? 2.6 : 4); ctx.beginPath(); for (let i = 1; i < 5; i++) if (E >= i / 5) { const a = D[0] + (cx - D[0]) * i / 5, b = D[1] + (cy - D[1]) * i / 5; ctx.moveTo(a - nx, b - ny); ctx.lineTo(a + nx, b + ny); } ctx.stroke(); }
      { const k = 0.5 + 0.5 * Math.max(luci[1], pu * (cor >= 1 ? 1 : 0)), r = (st ? 9 : 15) * (1 + 0.06 * Math.sin(t * 2)); const [ax, ay] = Q(fig[1].p[0]); ctx.globalAlpha = 0.75 * k; ctx.drawImage(alone[4], ax - r, ay - r, r * 2, r * 2); ctx.strokeStyle = `rgba(255,232,180,${0.75 * k})`; ctx.globalAlpha = 1; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(ax, ay, st ? 5.5 : 8, 0, 7); ctx.stroke();
        /* dalla Polare si scende all'orizzonte: lì è il nord */
        const yb = orizz - (st ? 9 : 16), g = ctx.createLinearGradient(0, cy, 0, yb); g.addColorStop(0, "rgba(255,226,160,0)"); g.addColorStop(0.12, `rgba(255,226,160,${0.34 * k})`); g.addColorStop(1, `rgba(255,226,160,${0.12 * k})`); ctx.strokeStyle = g; ctx.setLineDash([1.5, 5]); ctx.beginPath(); ctx.moveTo(cx, cy + 10); ctx.lineTo(cx, yb); ctx.stroke(); ctx.setLineDash([]); }
      ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
      scritte.forEach(o => { const x = o.x === cx && o.y === cy ? cx : px(o.x - cx, o.y - cy), y = o.x === cx && o.y === cy ? cy : py(o.x - cx, o.y - cy), X_ = x + o.dx, Y_ = y + o.dy, b = { x0: X_ - o.w / 2, x1: X_ + o.w / 2, y0: Y_ - o.h / 2, y1: Y_ + o.h / 2 }, L = o.t === "Polare" ? 1 : o.fi < 3 ? luci[o.fi] : 0.3, m = (dentro(b) && !coperto(b) ? 1 : 0) * (1 - Math.min(1, fari(X_ - o.w / 2, Y_) + fari(X_, Y_) + fari(X_ + o.w / 2, Y_))), v = m * (o.gr ? (o.t === "Polare" ? 0.95 : 0.50 + 0.45 * L) : 0.62 + 0.36 * L); o.a += (v - o.a) * Math.min(1, dt * 7); if (o.a < 0.02) return; ctx.globalAlpha = o.a; ctx.font = o.font; ctx.strokeStyle = "rgba(5,10,28,.75)"; ctx.lineWidth = 2.4; ctx.strokeText(o.t, X_, Y_); ctx.fillStyle = o.t === "Polare" ? "#ffe7b4" : o.gr ? "#e6eeff" : "#a9c6ff"; ctx.fillText(o.t, X_, Y_); }); ctx.globalAlpha = 1; } };
  }
  const CARTA_ROTTE = {"desk": [[[0.262, 0.47], [0.247, 0.735], [0.5, 0.765], [0.7, 0.735], [0.868, 0.755]], [[0.262, 0.56], [0.36, 0.58], [0.52, 0.63], [0.6, 0.575], [0.69, 0.6]]], "mob": [[[0.1, 0.828], [0.32, 0.806], [0.6, 0.836]]]}, FARO_POS = {"lan": [0.48214285714285715, 0.3128860956764614], "mare": [0.375, 0.9241979736439361], "cam": [0.6875, 0.5386686780620017], "sx": [0.0357142857142857, 0.8932347492467416]};
  function navale3D(W, H, V, notte) {
    const vecchia = () => notte ? navaleFaro(W, H) : navaleCarta(W, H); let M = null, CG = null, riserva = null, emerso = 1; const attese = [], accendi = () => { try { M = mareGL(); if (M) attese.push(M.prepara(!!notte).pronto); } catch (e) { M = null; console.warn("navale3D", e); } if (M && !notte && !CG) try { CG = compassoGL(); attese.push(CG.pronto.catch(e => { CG = null; console.warn("compasso", e); })); } catch (e) { console.warn("compasso", e); } if (!M) riserva = vecchia(); return M; };      // la scheda grafica prepara mare e compasso mentre arrivano le immagini
    const stretto = W < 600, ultima = stretto && V.schede && V.schede.length ? Math.max(...V.schede.map(b => b.y + b.hh)) : 0, orizz = Math.round(stretto ? Math.max(H * 0.70, Math.min(H * 0.84, ultima + 150)) : H * 0.66),      // sul telefono l'orizzonte sta sotto l'ultima scheda
      hs = H - orizz, tipo = stretto ? "-mob" : "-desk", foc = Math.max(W, 760) * 0.95; let I = null;
    const nomi = notte ? ["via" + tipo, "costa2", "faro2", "n-porta4", "n-traghetto3", "n-peschereccio2", "n-boa2"] : ["carta2" + tipo, "porta4", "traghetto3", "rimorchiatore2", "vela2"];
    const immagini = nomi.map(n => carica(n, "navale")); accendi(); const mare = Promise.all(attese); mare.catch(() => 0); const pronto = Promise.all(immagini).then(a => mare.then(() => a)).then(a => { I = {}; nomi.forEach((n, i) => { I[n.replace(/^n-|[2-9]?(-(mob|desk))?$/g, "")] = a[i]; }); prepara(); }, () => { riserva = vecchia(); });
    /* V.fissi tiene il blocco intero delle schede: qui servono i riquadri uno per uno, per usare il cielo libero ai lati */
    const schedeVere = () => { const d = document.querySelector(".pagina-tema-dentro"), e = d && d.parentElement.querySelector(".sfondo-tema"); if (!d || !e) return (V.fissi.slice(1)).concat(V.schede || []); const o = e.getBoundingClientRect(); return [...d.children].filter(c => !c.matches("h1,h2,.sottotitolo")).flatMap(c => c.children.length > 1 ? [...c.children] : [c]).map(c => c.getBoundingClientRect()).filter(q => q.width && q.height).map(q => ({ x: (q.left + q.right) / 2 - o.left, y: (q.top + q.bottom) / 2 - o.top, hw: q.width / 2 + 5, hh: q.height / 2 + 5 })); };
    /* profondità (in unità del mare) di una riga sotto l'orizzonte */
    const zDi = dy => 10 * foc / Math.max(1, dy), luceP = bagliore(40, "255,255,255", 1), cal = bagliore(40, "255,214,140", 1), rosso = bagliore(20, "255,60,50", 1), verde = bagliore(20, "70,255,130", 1), bianco = bagliore(20, "255,248,225", 1), schizzo = bagliore(24, "245,250,252", 0.9);
    let fondo = null;
    /* ---- navi: lunghezza a schermo, riga d'acqua, direzione; ognuna sulla sua corsia, mai due sulla stessa ---- */
    const k = stretto ? 0.62 : Math.max(0.8, Math.min(1.25, W / 1280)), navi = (notte ? [["porta", stretto ? 185 : 250, 0.06, 1, 7], ["traghetto", 215, 0.24, 1, 11], ["peschereccio", 130, 0.52, -1, 8]] : [["porta", 330, 0.07, 1, 9], ["traghetto", 265, 0.25, 1, 14], ["rimorchiatore", 150, 0.48, 1, 11], ["vela", 120, 0.72, -1, 9]]).map(([n, l, r, d, v], i) => ({ n, l: l * k, r, d, v: v * k, x: W * [0.30, 0.68, 0.22, 0.80][i], f: rnd(0, 7) }));
    /* piede: quota dell'acqua nell'immagine (frazione dall'alto); luci: fanali [x, y] in frazioni, guardando a destra */
    const NAVI_3D = {"porta": {"piede": 0.8982, "acqua": [0.0611, 0.8606], "t": [0.8758, 0.4002], "t2": [0.153, 0.0249], "l": [0.153, 0.2517]}, "traghetto": {"piede": 0.9052, "acqua": [0.0858, 0.8584], "t": [0.632, 0.0326], "l": [0.644, 0.2907]}, "rimorchiatore": {"piede": 0.8412, "acqua": [0.0684, 0.9008], "t": [0.5476, 0.0672], "l": [0.5524, 0.3316]}, "vela": {"piede": 0.8974, "acqua": [0.1224, 0.8338]}, "peschereccio": {"piede": 0.8737, "acqua": [0.0955, 0.8677], "t": [0.3232, 0.3676], "l": [0.3146, 0.5255], "lamp": [0.6037, 0.237]}, "boa": {"piede": 0.8689, "acqua": [0.2, 0.8], "t": [0.5, 0.2692]}}, PIEDE = {}, LUCI = {}; Object.entries(NAVI_3D).forEach(([n, v]) => { PIEDE[n] = v.piede; if (v.t) LUCI[n] = v; });
    /* gabbiani su piani diversi: piano 0 dietro a tutte le navi (piccoli, velati dalla foschia), 1 e 2 fra una nave e l'altra, 4 davanti a tutto (grandi e più veloci) */
    const gabbiani = notte ? [] : (stretto ? [0, 0, 1, 4] : [0, 0, 0, 1, 2, 4, 4]).map((piano, i, A) => { const g = { piano, velo: piano ? 0 : 0.85, x: W * ((i + rnd(0.2, 0.8)) / A.length), f: rnd(0, 7), d: i % 3 ? 1 : -1, s: [0.55, 0.78, 1, 1.2, 1.7][piano] * rnd(0.92, 1.1) * (stretto ? 0.8 : Math.max(0.9, Math.min(1.2, k))) }; g.v = 17 * g.s + 5; g.y = quota(g); return g; });
    function quota(g) { return orizz + (g.piano === 0 ? -rnd(8, 46) * k : g.piano < 3 ? rnd(-34, hs * 0.10) : stretto ? rnd(-22, 22) : rnd(hs * 0.06, hs * 0.40)); }
    function stormo(ctx, piano, t, dt) { gabbiani.forEach(g => { if (g.piano !== piano) return; const m = 32 * g.s; g.x += g.d * g.v * dt; if (g.x > W + m || g.x < -m) { g.d = Math.random() < 0.5 ? 1 : -1; g.x = g.d > 0 ? -m : W + m; g.y = quota(g); } if (!V.fissi[0] || !contatto({ f: "c", x: g.x, y: g.y, r: 20 * g.s }, V.fissi[0])) gabbianoVero(ctx, g, dt); }); }

    /* ======== giorno: carta e compasso ======== */
    let rotte = [], passi = [], apertura = 50, pas = 0, avanti = 1, pu = 0, segno = 1, fatti = 1, q = 1, ox = 0;
    const gradi = (a, b) => String(Math.round((Math.atan2(b[0] - a[0], a[1] - b[1]) * 180 / Math.PI + 360) % 360)).padStart(3, "0") + "°";
    /* se la carta è più larga dello schermo, della rotta resta il tratto più lungo che si vede */
    const taglia = p => { const a = 26, b = W - 26, o = []; let c = null; const px = (u, v, x) => [x, u[1] + (v[1] - u[1]) * (x - u[0]) / (v[0] - u[0])], si = q => q[0] >= a && q[0] <= b; p.forEach((q, i) => { const d = p[i - 1]; if (d && si(d) !== si(q)) { const x = Math.min(d[0], q[0]) < a && Math.max(d[0], q[0]) > a ? a : b, m = px(d, q, x); if (si(q)) { c = [m]; o.push(c); } else if (c) { c.push(m); c = null; } } else if (d && !si(d) && Math.min(d[0], q[0]) < a && Math.max(d[0], q[0]) > b) o.push([px(d, q, a), px(d, q, b)]); if (si(q)) { if (!c) { c = []; o.push(c); } c.push(q); } }); const l = s => s.length > 1 ? Math.abs(s[s.length - 1][0] - s[0][0]) : 0; return o.sort((s, t) => l(t) - l(s))[0] || p; };
    function preparaGiorno() {
      const c = I.carta; q = Math.max(W / c.width, (orizz + 8) / c.height); ox = (W - c.width * q) / 2; const oy = stretto ? Math.min(72, orizz - 46 - 0.895 * c.height * q) : 0,      /* sul telefono la rosa dei venti (fino a 0,895 dell'altezza) e la rotta stanno tutte sopra l'orizzonte e sopra le navi */
        X = u => ox + u * c.width * q, Y = v => oy + v * c.height * q;
      rotte = CARTA_ROTTE[stretto ? "mob" : "desk"].map((P, i) => { const p = taglia(P.map(([a, b]) => [X(a), Y(b)])), L = [0]; for (let j = 1; j < p.length; j++) L.push(L[j - 1] + Math.hypot(p[j][0] - p[j - 1][0], p[j][1] - p[j - 1][1])); return { p, L, l: L[L.length - 1], d: rnd(0.1, 0.6) * L[L.length - 1], v: (i ? 7 : 9) * k }; });
      /* il compasso cammina sulla prima rotta ad apertura costante: ogni tratto si arrotonda a un numero intero di passi, così le punte cadono sui vertici e sulla linea */
      const g = Math.max(28, Math.min(66, W * 0.036)), R = rotte[0], Q = [R.p[0]]; passi = [R.p[0]]; for (let j = 1; j < R.p.length; j++) { const a = Q[j - 1], b = R.p[j], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / g)), ux = (b[0] - a[0]) / l * g, uy = (b[1] - a[1]) / l * g; for (let i = 1; i <= n; i++) passi.push([a[0] + ux * i, a[1] + uy * i]); Q.push(passi[passi.length - 1]); } R.p = Q; apertura = g;
      fondo = tela(W, orizz + 4, x => { x.fillStyle = "#efe7d3"; x.fillRect(0, 0, W, orizz + 4); x.imageSmoothingQuality = "high"; x.drawImage(c, ox, oy, c.width * q, c.height * q);
        rotte.forEach(({ p }) => { x.strokeStyle = "rgba(176,38,34,.78)"; x.lineWidth = stretto ? 1.4 : 1.9; x.setLineDash([9, 6]); x.beginPath(); p.forEach((a, i) => i ? x.lineTo(...a) : x.moveTo(...a)); x.stroke(); x.setLineDash([]); p.forEach(a => { x.fillStyle = "#f4ecd8"; x.beginPath(); x.arc(a[0], a[1], stretto ? 3 : 4, 0, 7); x.fill(); x.stroke(); });
          x.fillStyle = "rgba(160,34,30,.95)"; x.font = `italic ${stretto ? 11 : 14}px ${SERIF}`; x.textAlign = "center"; for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 62) continue; x.save(); x.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); x.rotate(Math.atan2(b[1] - a[1], b[0] - a[0])); x.fillText(gradi(a, b), 0, stretto ? 14 : 18); x.restore(); } });
        const s = x.createLinearGradient(0, orizz - H * 0.07, 0, orizz + 2); s.addColorStop(0, "rgba(226,236,236,0)"); s.addColorStop(0.7, "rgba(226,236,236,.62)"); s.addColorStop(1, "rgba(230,239,239,1)"); x.fillStyle = s; x.fillRect(0, orizz - H * 0.07, W, H * 0.07 + 4); });
    }
    function cartaViva(ctx, t, dt) {
            rotte.forEach((R, i) => { if (!i) return; R.d = (R.d + R.v * dt) % R.l; let j = 1; while (j < R.L.length - 1 && R.L[j] < R.d) j++; const u = (R.d - R.L[j - 1]) / (R.L[j] - R.L[j - 1]), a = R.p[j - 1], b = R.p[j], x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u, s = stretto ? 0.8 : 1.1; ctx.globalAlpha = Math.min(1, R.d / 20, (R.l - R.d) / 20); ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(b[1] - a[1], b[0] - a[0])); ctx.scale(s, s); ctx.fillStyle = "rgba(20,30,60,.22)"; ctx.beginPath(); ctx.ellipse(1, 3, 13, 5, 0, 0, 7); ctx.fill(); ctx.fillStyle = "#1f3260"; ctx.beginPath(); ctx.moveTo(15, 0); ctx.quadraticCurveTo(8, -5.5, -3, -5.5); ctx.lineTo(-12, -4.5); ctx.lineTo(-12, 4.5); ctx.lineTo(-3, 5.5); ctx.quadraticCurveTo(8, 5.5, 15, 0); ctx.fill(); ctx.fillStyle = "#f4ecd8"; ctx.fillRect(-9, -2.6, 6, 5.2); ctx.restore(); ctx.globalAlpha = 1; });
      /* un passo: punta ferma in F, l'altra va da A a B girando di mezzo giro (più la svolta), un po' sollevata; da una parte e poi dall'altra. In fondo alla rotta torna indietro */
      const n = passi.length - 1; if (n < 2 || !CG) return; pu += dt / 1.25; if (pu > 1.3) { pu = 0; pas += avanti; segno = -segno; if (pas + avanti * 2 > n || pas + avanti * 2 < 0) { pas += avanti; avanti = -avanti; } }
      const A = passi[pas], F = passi[pas + avanti], B = passi[pas + avanti * 2], e = Math.min(1, pu), s = e * e * e * (10 - 15 * e + 6 * e * e), a0 = Math.atan2(-(A[1] - F[1]), A[0] - F[0]), a1 = Math.atan2(-(B[1] - F[1]), B[0] - F[0]); let d = ((a1 - a0) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI); if (segno < 0) d -= 2 * Math.PI; fatti = Math.max(fatti, pas + (avanti > 0 ? 1 : 0), e >= 1 ? pas + avanti * 2 : 0);
      ctx.fillStyle = "rgba(70,34,20,.85)"; for (let i = 0; i <= fatti; i++) { ctx.beginPath(); ctx.arc(passi[i][0], passi[i][1], stretto ? 1.1 : 1.4, 0, 7); ctx.fill(); }
      CG.disegna(ctx, F[0], F[1], apertura / 2.24, Math.min(DENS, 2.5), a0 + d * s, 0.11 * Math.sin(Math.PI * s));
    }

    /* ======== notte: cielo, faro, fascio ======== */
    /* la Luna piena sta a destra, lontana dal polo: sul telefono nella fascia fra titolo e schede, se c'è posto */
    const TT = V.fissi[0], primaS = stretto && V.schede && V.schede.length ? Math.min(...V.schede.map(b => b.y - b.hh)) : 0, fascia = TT && primaS ? primaS - (TT.y + TT.hh) : 0, lassu = stretto && fascia >= 20, rl = stretto ? (lassu ? Math.min(16, fascia / 2 - 1) : 14) : Math.max(22, Math.min(36, W * 0.020)), mx = stretto ? (lassu ? W * 0.89 : W - 22) : W * 0.935, my = stretto ? (lassu ? primaS - fascia / 2 : Math.max(ultima + rl + 6, orizz * 0.55)) : TT ? Math.min(TT.y + TT.hh + rl + 24, orizz * 0.5) : H * 0.28;
    let F = null, cielo = null, CN = null, lit = 1, ang = 0; 
    function preparaNotte() {
      const im = I.faro, hf = Math.min(hs * 0.45 + orizz * (stretto ? 0.50 : 0.62), stretto ? W * 0.47 : W * 0.40), sc = hf / im.height, w = im.width * sc, x = W - w * (stretto ? 0.78 : 0.96), yM = orizz + hs * 0.16, y = yM - FARO_POS.mare[1] * hf; F = { x, y, w, h: hf, lx: x + FARO_POS.lan[0] * w, ly: y + FARO_POS.lan[1] * hf, yM, cx: x + FARO_POS.cam[0] * w, cy: y + FARO_POS.cam[1] * hf, z: zDi(yM - orizz) * 0.62, sx: x + Math.max(0.08, FARO_POS.sx[0]) * w };
      const coh = W * (stretto ? 0.62 : 0.52), fo = I.costa ? coh * I.costa.height / I.costa.width : 20;
      cielo = tela(W, orizz + 3, c => { let g = c.createLinearGradient(0, 0, 0, orizz); g.addColorStop(0, "#020612"); g.addColorStop(0.45, "#071029"); g.addColorStop(0.80, "#122452"); g.addColorStop(0.94, "#25406f"); g.addColorStop(1, "#3a5680"); c.fillStyle = g; c.fillRect(0, 0, W, orizz + 3);
        g = c.createRadialGradient(mx, my, rl * 0.9, mx, my, rl * 8); g.addColorStop(0, "rgba(196,214,255,.36)"); g.addColorStop(0.3, "rgba(170,195,255,.13)"); g.addColorStop(1, "rgba(160,190,255,0)"); c.fillStyle = g; c.fillRect(0, 0, W, orizz); });
      costa = tela(W, fo + 8, c => { c.imageSmoothingQuality = "high"; c.drawImage(I.costa, W * 0.0, 0, coh, fo); }); costa.fo = fo;
      const os = V.fissi.slice(0, 1).concat(schedeVere()).map(b => ({ x0: b.x - b.hw, x1: b.x + b.hw, y0: b.y - b.hh, y1: b.y + b.hh })); os.push({ x0: F.x + F.w * 0.21, x1: W + 9, y0: F.y + F.h * 0.62, y1: orizz + 99 }, { x0: F.lx - F.w * 0.05, x1: F.lx + F.w * 0.05, y0: F.y + F.h * 0.19, y1: orizz + 99 }, { x0: mx - rl * 1.7, x1: mx + rl * 1.7, y0: my - rl * 1.7, y1: my + rl * 1.7 });
      /* schermi bassi: le schede coprono il cielo finché non si scorre; le figure si mettono dove il cielo resta libero in fondo alla pagina */
      const giu = Math.max(0, document.documentElement.scrollHeight - innerHeight - scrollY), nt = (V.fissi[0] ? 1 : 0) + schedeVere().length, osGiu = giu > 30 ? os.map((o, i) => i < nt ? { ...o, y0: o.y0 - giu, y1: o.y1 - giu } : o) : null;
      CN = cieloNord({ W, orizz, via: I.via, ostacoli: os, ostacoliGiu: osGiu, testata: TT ? Math.max(70, TT.y - TT.hh - 20) : 70, x0: 4, x1: W - 4, y0: TT ? TT.y - TT.hh : 70, y1: orizz - Math.max(stretto ? 12 : 24, fo * 0.72), fari: luceFascio, coperto: b => V.fissi.slice(0, 1).concat(V.schede || []).some(o => o.x - o.hw < b.x1 && o.x + o.hw > b.x0 && o.y - o.hh < b.y1 && o.y + o.hh > b.y0) });
    }
    /* quanto è lungo un raggio verso destra (s > 0) o verso sinistra: a sinistra si spegne prima delle costellazioni */
    const portata = s => { const L = Math.max(W, H) * 1.15; return s > 0 || !CN || !CN.mostra ? L : Math.max(W * 0.50, Math.min(L, (F.lx - CN.zona.x1) * 1.5)); };
    function luceFascio(x, y) { let v = 0; { const n = navi[0]; if (Math.abs(x - n.x) < n.l * 0.55 && y > orizz + hs * n.r - n.l * 0.34) return 1; } for (const di of [ang, ang + Math.PI]) { const c = Math.sin(di), s = Math.sign(c) || 1; if ((x - F.lx) * s < 0) continue; const L = portata(s) * Math.abs(c) + 20, u = Math.abs(x - F.lx) / L; if (u > 0.85) continue; const sp = L * (0.055 + 0.10 * (1 - Math.abs(c))), pen = -Math.cos(di) * L * 0.10; if (Math.abs(y - F.ly - pen * u) < sp * u * 0.75 + 9) v = Math.max(v, Math.min(1, 1.6 * (0.85 - u))); } return v; }
    let costa = null;
    const fumo = [], spruzzi = [];
    /* fascio nell'aria: due raggi opposti; di = direzione vista da sopra (0 = verso il fondo). Verso di noi si accorcia e abbaglia */
    function fascio(ctx, di, forza) { const c = Math.sin(di), ver = -Math.cos(di), s = Math.sign(c) || 1, L = portata(s) * Math.abs(c) + 20, a = forza * Math.pow(Math.abs(c), 0.55); if (L < 40) return ver; const sp = L * (0.055 + 0.10 * (1 - Math.abs(c))), pen = ver * L * 0.10; ctx.save(); ctx.globalCompositeOperation = "lighter"; for (const [z, b] of [[1, 0.07], [0.84, 0.08], [0.68, 0.09], [0.53, 0.10], [0.39, 0.12], [0.26, 0.14], [0.14, 0.18]]) { const g = ctx.createLinearGradient(F.lx, F.ly, F.lx + s * L, F.ly); g.addColorStop(0, `rgba(255,240,200,${0.85 * b * a * 1.6})`); g.addColorStop(0.12, `rgba(255,236,190,${0.55 * b * a * 1.4})`); g.addColorStop(0.5, `rgba(240,228,200,${0.20 * b * a * 1.4})`); g.addColorStop(1, "rgba(230,225,210,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(F.lx, F.ly - 1.5); ctx.lineTo(F.lx + s * L, F.ly - sp * z + pen); ctx.lineTo(F.lx + s * L, F.ly + sp * z + pen); ctx.lineTo(F.lx, F.ly + 1.5); ctx.fill(); } ctx.restore(); return ver; }

    function prepara() { if (notte) preparaNotte(); else preparaGiorno(); }

    /* ---- una nave: riflesso a strisce, scia, schiuma, scafo, fanali ---- */
    function nave(ctx, n, t, dt, luci) {
      const im = I[n.n], w = n.l, h = w * im.height / im.width, y0 = orizz + hs * n.r + (stretto ? 3 : 5), vx = n.v * n.d; n.x += vx * dt; if (n.x > W + w * 0.7) n.x = -w * 0.7; if (n.x < -w * 0.7) n.x = W + w * 0.7;
      const pro = 0.25 + n.r, bob = Math.sin(t * 0.9 + n.f) * (0.6 + 2.2 * pro) * k, rol = Math.sin(t * 0.7 + n.f * 2) * 0.012 * (0.6 + pro), p = PIEDE[n.n], y = y0 + bob;
      ctx.save(); ctx.translate(n.x, y); ctx.scale(n.d, 1);
      const st = 15, hr = h * 0.62; for (let i = 0; i < st; i++) { const s = i / st; ctx.globalAlpha = (notte ? 0.34 : 0.30) * (1 - s); ctx.drawImage(im, 0, im.height * p * (1 - (s + 1 / st) * 0.9), im.width, im.height * p * 0.9 / st, -w / 2 + Math.sin(t * 2.3 + i * 1.1 + n.f) * (0.6 + s * 4) * (0.5 + pro), s * hr, w, hr / st + 0.6); }
      /* scia e baffi di prua */
      ctx.globalAlpha = 1; const ac = NAVI_3D[n.n].acqua, po = w * (ac[0] - 0.49), le = w * 0.95, sp = (2.2 + 6 * pro) * k; for (let i = 0; i < 22; i++) { const s = ((i / 22 + t * n.v * 0.0035) % 1), x = po - s * le, r = sp * (1 + 2.2 * s); ctx.globalAlpha = (notte ? 0.20 : 0.55) * Math.pow(1 - s, 1.3) * (0.7 + 0.3 * Math.sin(i * 7.1)); ctx.drawImage(schizzo, x - r * 2.6, sp * 0.2 - r * 0.55 + Math.sin(i * 3.7) * sp * (0.2 + s * 0.6), r * 5.2, r * 1.1); }
      ctx.globalAlpha = 1; ctx.rotate(rol); ctx.drawImage(im, 0, 0, im.width, im.height * p, -w / 2, -h * p, w, h * p);
      for (let i = 0; i < 16; i++) { const s = i / 15, x = w * (ac[0] - 0.5 + s * (ac[1] - ac[0])), r = sp * (0.42 + 0.5 * Math.pow(s, 4)) * (0.8 + 0.35 * Math.sin(t * 3.1 + i * 2.1)); ctx.globalAlpha = notte ? 0.22 : 0.62; ctx.drawImage(schizzo, x - r * 2.2, -r * 0.55, r * 4.4, r * 1.25); }
      if (luci) { const L = LUCI[n.n], X = a => (a - 0.5) * w, Y = b => -h * p + b * h, pu = (im2, x, yy, r, a) => { ctx.globalAlpha = a; ctx.drawImage(im2, x - r, yy - r, r * 2, r * 2); }; ctx.globalCompositeOperation = "lighter"; const r = (5 + 7 * pro) * k; pu(bianco, X(L.t[0]), Y(L.t[1]), r, 1); if (L.t2) pu(bianco, X(L.t2[0]), Y(L.t2[1]), r, 1); pu(n.d > 0 ? verde : rosso, X(L.l[0]), Y(L.l[1]), r * 0.9, 0.95);
        [[L.t[0], "255,246,220"], [L.l[0], n.d > 0 ? "80,255,140" : "255,70,60"]].forEach(([a, c]) => { for (let i = 0; i < 7; i++) { ctx.fillStyle = `rgba(${c},${0.30 * (1 - i / 7)})`; const q = (5 - i * 0.4) * (0.6 + pro); ctx.globalAlpha = 1; ctx.fillRect(X(a) - q / 2 + Math.sin(t * 3 + i * 1.7) * 2, 3 + i * (3 + 5 * pro), q, 1.2); } }); }
      ctx.restore(); ctx.globalAlpha = 1; return y;
    }
    let qm = 1, tp = 0, np = 0, alterno = false, giroM = 0, acqua = null; const DM = () => Math.min(DENS, stretto ? 1.6 : 1.25), sole = (() => { const x = ((notte ? mx : W * 0.66) - W / 2) / foc, y = notte ? (orizz - my) / foc : 0.40, l = Math.hypot(x, y, 1); return [x / l, y / l, 1 / l]; })();
    return {
      scura: !!notte, pronto,
      disegna(ctx, t, dt) {
        if (riserva) { riserva.disegna(ctx, t, dt); return; }
        if (!I) { ctx.fillStyle = notte ? "#0a1534" : "#efe7d3"; ctx.fillRect(0, 0, W, H); return; }
        /* se il dispositivo è lento il mare si ricalcola un fotogramma sì e uno no; se non basta si abbassa la definizione del solo mare */
        tp += dt; np++; if (tp > 1.5) { if (tp / np > 0.024 && !alterno) alterno = true; else if (tp / np > 0.030 && qm > 0.4) qm = Math.max(0.4, qm * 0.72); tp = np = 0; }
        const d = DM() * qm, w = Math.round(W * d), h = Math.round(hs * d), st = { notte, sole, lit };
        if (notte) { ang += dt * 0.62; const pe = navi[2], LA = NAVI_3D.peschereccio.lamp; st.faro = [F.lx * d, F.z, ang, 1]; st.lampara = [(pe.x + pe.l * (LA[0] - 0.5) * pe.d) * d, zDi(hs * pe.r + 8), 0.9 + 0.1 * Math.sin(t * 9)]; }
        if (notte) { ctx.drawImage(cielo, 0, 0, W, orizz + 3); CN.disegna(ctx, t, dt); lunaVera(ctx, mx, my, rl); ctx.drawImage(costa, 0, orizz + 2 - costa.fo, W, costa.fo + 8); }
        else { ctx.drawImage(fondo, 0, 0, W, orizz + 4); cartaViva(ctx, t, dt); }
        if (emerso < 1) { const g = ctx.createLinearGradient(0, orizz, 0, H); (notte ? ["#26345a", "#141d38"] : ["#c6d3d6", "#4f86a0", "#2f6785"]).forEach((c, i, A) => g.addColorStop(A.length > 2 ? [0, 0.35, 1][i] : i, c)); ctx.fillStyle = g; ctx.fillRect(0, orizz, W, hs); }
        if (!SOLO_FONDO) { if (!M && !accendi()) return; if (!acqua || !alterno || !(++giroM % 2)) acqua = M.disegna(w, h, foc * d, t, st); emerso = Math.min(1, emerso + dt / 0.4); ctx.globalAlpha = emerso; ctx.drawImage(acqua, 0, orizz, W, hs); ctx.globalAlpha = 1; }
        if (!notte) { navi.forEach((n, i) => { stormo(ctx, i, t, dt); nave(ctx, n, t, dt); }); stormo(ctx, 4, t, dt); return; }
        /* ordine: nave lontana · fascio verso il fondo · promontorio · navi vicine · fascio verso di noi */
        nave(ctx, navi[0], t, dt, true); const dietro = [ang, ang + Math.PI].filter(a => Math.cos(a) > 0), davanti = [ang, ang + Math.PI].filter(a => Math.cos(a) <= 0); dietro.forEach(a => fascio(ctx, a, 0.9));
        ctx.drawImage(I.faro, F.x, F.y, F.w, F.h);
        /* fumo dal comignolo */
        if (Math.random() < dt * 3) fumo.push({ x: F.cx, y: F.cy, u: 0, s: rnd(0.8, 1.2) }); for (let i = fumo.length - 1; i >= 0; i--) { const f = fumo[i]; f.u += dt / 6; if (f.u >= 1) { fumo.splice(i, 1); continue; } const r = (3 + 20 * f.u) * k * f.s; ctx.globalAlpha = 0.10 * (1 - f.u); ctx.drawImage(schizzo, f.x + f.u * 46 * k - r, f.y - f.u * 44 * k + Math.sin(f.u * 7 + f.s * 9) * 3 - r, r * 2, r * 2); } ctx.globalAlpha = 1;
        /* onde che si rompono sugli scogli */
        for (let i = 0; i < (stretto ? 12 : 22); i++) { const x = F.sx + (W - F.sx) * (i + 0.5) / (stretto ? 12 : 22) * 0.98, a = Math.pow(Math.max(0, Math.sin(t * 0.85 + i * 2.4)), 2), r = (7 + 9 * a) * k; ctx.globalAlpha = 0.16 + 0.34 * a; ctx.drawImage(schizzo, x - r * 2.4, F.yM - r * 0.55 + Math.sin(i * 5) * 3 * k, r * 4.8, r * 1.3); if (a > 0.96 && Math.random() < dt * 9 && i < 9) for (let j = 0; j < 7; j++) spruzzi.push({ x: x + rnd(-8, 8) * k, y: F.yM, vx: rnd(-16, 16) * k, vy: -rnd(26, 74) * k, u: 0, r: rnd(2, 5) * k }); }
        for (let i = spruzzi.length - 1; i >= 0; i--) { const s = spruzzi[i]; s.u += dt / 1.1; s.vy += 95 * k * dt; s.x += s.vx * dt; s.y += s.vy * dt; if (s.u >= 1 || s.y > F.yM + 4) { spruzzi.splice(i, 1); continue; } ctx.globalAlpha = 0.5 * (1 - s.u); const r = s.r * (1 + s.u); ctx.drawImage(schizzo, s.x - r, s.y - r, r * 2, r * 2); } ctx.globalAlpha = 1;
        nave(ctx, navi[1], t, dt, true); const pe = navi[2], py = nave(ctx, pe, t, dt, true), LA = NAVI_3D.peschereccio.lamp, ip = I.peschereccio, lx = pe.x + pe.l * (LA[0] - 0.5) * pe.d, ly = py - (PIEDE.peschereccio - LA[1]) * pe.l * ip.height / ip.width, rr = 34 * k; ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = 0.8; ctx.drawImage(cal, lx - rr, ly - rr, rr * 2, rr * 2); ctx.restore();
        /* boa rossa a traliccio che dondola e lampeggia */
        const bx = W * (stretto ? 0.60 : 0.53), by = orizz + hs * 0.80 + Math.sin(t * 1.3) * 2.4 * k, s = 1.15 * k, ib = I.boa, bw = 46 * s, bh = bw * ib.height / ib.width, pb = NAVI_3D.boa.piede, lb = (NAVI_3D.boa.t[1] - pb) * bh, am = (t % 4) < 0.35 || ((t % 4) > 0.7 && (t % 4) < 1.05);
        ctx.save(); ctx.translate(bx, by); for (let i = 0; i < 12; i++) { ctx.globalAlpha = 0.26 * (1 - i / 12); ctx.drawImage(ib, 0, ib.height * pb * (1 - (i + 1) / 13), ib.width, ib.height * pb / 13, -bw / 2 + Math.sin(t * 2.6 + i) * (0.6 + i * 0.22), 2 * s + i * 2.6 * s, bw, 2.7 * s); }
        ctx.globalAlpha = 1; ctx.rotate(Math.sin(t * 1.05) * 0.10); ctx.drawImage(ib, 0, 0, ib.width, ib.height * pb, -bw / 2, -bh * pb, bw, bh * pb); if (am) { ctx.globalCompositeOperation = "lighter"; const r = 26 * s; ctx.drawImage(rosso, -r, lb - r, r * 2, r * 2); ctx.globalAlpha = 0.4; ctx.drawImage(rosso, -r * 1.2, 10 * s, r * 2.4, r * 1.1); } ctx.restore();
        for (let i = 0; i < 6; i++) { const r = (5 + Math.sin(t * 2.2 + i * 2)) * s; ctx.globalAlpha = 0.28; ctx.drawImage(schizzo, bx + (i - 2.5) * 5.6 * s - r * 1.6, by + 1 * s - r * 0.4, r * 3.2, r); } ctx.globalAlpha = 1;
        davanti.forEach(a => fascio(ctx, a, 0.75));
        /* lanterna: alone sempre acceso e lampo quando un raggio guarda verso di noi */
        const ver = Math.pow(Math.abs(Math.cos(ang)), 26); ctx.save(); ctx.globalCompositeOperation = "lighter"; for (const [r, a] of [[14 * k, 0.9], [46 * k, 0.45 + 0.4 * ver], [(60 + 190 * ver) * k, 0.10 + 0.75 * ver]]) { ctx.globalAlpha = a; ctx.drawImage(cal, F.lx - r, F.ly - r, r * 2, r * 2); } if (ver > 0.3) { ctx.globalAlpha = (ver - 0.3); const r = 230 * k; ctx.drawImage(luceP, F.lx - r, F.ly - 3.5 * k, r * 2, 7 * k); } ctx.restore();
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /* TRASPORTI E LOGISTICA (biennio): paesaggio con cielo, ferrovia, strada a due corsie e mare;
     su ogni corsia i mezzi vanno alla stessa velocità e restano distanziati (niente sovrapposizioni) */
  function trasporti(W, H, notte) {
    const piccolo = W < 600, k = piccolo ? 0.7 : 1;
    const yAria = H * 0.2, yTreno = H * 0.47, yS1 = H * 0.64, yS2 = H * 0.74, yMare = H * 0.88;
    const fondo = nuovaTela(); fondo.width = W; fondo.height = H; const f = fondo.getContext("2d");
    const cielo = f.createLinearGradient(0, 0, 0, yTreno); cielo.addColorStop(0, notte ? "#0a1430" : "#cfe8fb"); cielo.addColorStop(1, notte ? "#26385f" : "#eef7ff"); f.fillStyle = cielo; f.fillRect(0, 0, W, yTreno + 10);
    if (notte) { for (let i = 0; i < W * yTreno / 1400; i++) { f.fillStyle = `rgba(255,255,240,${rnd(0.3, 0.9)})`; f.beginPath(); f.arc(rnd(0, W), rnd(0, yTreno - 120), rnd(0.4, 1.3), 0, 7); f.fill(); }
      const ly = H * 0.1 + (W < 600 ? 80 : 0); falce(f, W * 0.12, ly, 22, 9, -5, 19, "#fffbe6"); const ga = f.createRadialGradient(W * 0.12, ly, 6, W * 0.12, ly, 70); ga.addColorStop(0, "rgba(255,250,225,.3)"); ga.addColorStop(1, "rgba(255,250,225,0)"); f.fillStyle = ga; f.beginPath(); f.arc(W * 0.12, ly, 70, 0, 7); f.fill(); }
    /* città lontana */
    const palazzi = [];
    for (let x = 0; x < W;) { const w = rnd(24, 60), h = rnd(30, 110); palazzi.push([x, yTreno - 30 - h, w, h + 30, notte ? "#1c2740" : "#c7d6e6"]); x += w + rnd(0, 6); }
    for (let x = 10; x < W; x += rnd(60, 140)) { const w = rnd(18, 34), h = rnd(70, 150); palazzi.push([x, yTreno - 30 - h, w, h + 30, notte ? "#16203a" : "#b5c8db"]); }
    /* finestre solo dentro i palazzi (prima comparivano anche nel cielo) */
    palazzi.forEach(([x, y, w, h, c]) => { f.fillStyle = c; f.fillRect(x, y, w, h);
      f.fillStyle = notte ? "rgba(255,215,110,.85)" : "rgba(255,255,255,.55)";
      for (let yy = y + 6; yy < y + h - 34; yy += 9) for (let xx = x + 4; xx < x + w - 6; xx += 8) if (Math.random() < (notte ? 0.35 : 0.2)) f.fillRect(xx, yy, 3, 4); });
    /* terrapieno, ferrovia */
    f.fillStyle = notte ? "#223b2c" : "#9fcf8f"; f.fillRect(0, yTreno - 12, W, yS1 - yTreno - 30); f.fillStyle = notte ? "#4a4740" : "#a39a8c"; f.fillRect(0, yTreno + 2, W, 14);
    f.fillStyle = "#6d5a48"; for (let x = 0; x < W; x += 14) f.fillRect(x, yTreno + 4, 6, 10);
    f.fillStyle = "#555"; f.fillRect(0, yTreno + 4, W, 2.5); f.fillRect(0, yTreno + 11, W, 2.5);
    f.strokeStyle = "#7b8794"; f.lineWidth = 2; for (let x = 40; x < W; x += 160) { f.beginPath(); f.moveTo(x, yTreno + 4); f.lineTo(x, yTreno - 78 * k); f.lineTo(x + 18, yTreno - 78 * k); f.stroke(); }
    f.lineWidth = 1; f.beginPath(); f.moveTo(0, yTreno - 72 * k); f.lineTo(W, yTreno - 72 * k); f.stroke();
    /* strada */
    const sTop = yS1 - 46 * k, sBot = yS2 + 12; f.fillStyle = notte ? "#4f4b45" : "#c9c2b5"; f.fillRect(0, sTop - 10, W, 10); f.fillRect(0, sBot, W, 10);
    f.fillStyle = notte ? "#2c3038" : "#5f6670"; f.fillRect(0, sTop, W, sBot - sTop); f.fillStyle = "#f4f4f4"; for (let x = 0; x < W; x += 60) f.fillRect(x, (yS1 + yS2) / 2 - 20 * k, 32, 4);
    f.fillStyle = notte ? "#223b2c" : "#9fcf8f"; f.fillRect(0, sBot + 10, W, yMare - sBot - 40);
    const lampioni = []; for (let x = 70; x < W; x += 220) { f.strokeStyle = notte ? "#8a909a" : "#6b7280"; f.lineWidth = 2.5; f.beginPath(); f.moveTo(x, sTop - 10); f.lineTo(x, sTop - 70 * k); f.lineTo(x + 16, sTop - 70 * k); f.stroke(); lampioni.push([x + 16, sTop - 66 * k]); }
    /* mare */
    const mare = f.createLinearGradient(0, yMare - 30, 0, H); mare.addColorStop(0, notte ? "#16305a" : "#6fb8e6"); mare.addColorStop(1, notte ? "#0b1a36" : "#2f7fbf"); f.fillStyle = mare; f.fillRect(0, yMare - 30, W, H);
    const corsie = [
      { y: yAria, dir: -1, v: 120, tipi: ["aereo"], gap: W * 0.5 }, { y: yTreno, dir: 1, v: 140, tipi: ["treno"], gap: W * 0.4 },
      { y: yS1, dir: -1, v: 95, tipi: ["auto", "auto", "camion", "bus"], gap: 50 }, { y: yS2, dir: 1, v: 110, tipi: ["auto", "auto", "camion", "bus"], gap: 50 },
      { y: yMare, dir: 1, v: 26, tipi: ["portacontainer", "traghetto"], gap: 160 }];
    const LUNG = { aereo: 165, treno: 520, auto: 80, camion: 150, bus: 130, portacontainer: 260, traghetto: 200 };
    /* distanza minima tra due mezzi della stessa corsia (dal fanale posteriore di uno al muso dell'altro) */
    const DIST = { aereo: W * 0.45, treno: W * 0.35, strada: 70, mare: 140 };
    const colori = ["#e5484d", "#2a6db0", "#f2b705", "#2a7a52", "#ffffff", "#8a3b8f", "#ff7f2a"];
    corsie.forEach(c => { c.min = (c.tipi[0] === "aereo" ? DIST.aereo : c.tipi[0] === "treno" ? DIST.treno : c.y > yMare - 1 ? DIST.mare : DIST.strada) * (c.tipi[0] === "aereo" || c.tipi[0] === "treno" ? 1 : k);
      c.mezzi = []; let muso = c.dir > 0 ? W + 50 : -50;
      while (c.dir > 0 ? muso > -200 : muso < W + 200) { const tipo = scegli(c.tipi); c.mezzi.push({ tipo, x: muso, L: LUNG[tipo], col: scegli(colori) });
        /* il muso del mezzo successivo sta dietro la coda di questo, più la distanza minima e un margine a caso */
        muso -= c.dir * (LUNG[tipo] * k + c.min + rnd(0, c.min)); } });
    const nuvole = Array.from({ length: 6 }, () => ({ x: rnd(0, W), y: rnd(0.05, 0.35) * H, s: rnd(0.7, 1.3), v: -rnd(5, 12) }));
    function ruota(ctx, x, y, r) { ctx.fillStyle = "#2b2b2b"; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.fillStyle = "#cfd4da"; ctx.beginPath(); ctx.arc(x, y, r * 0.45, 0, 7); ctx.fill(); }
    let luci = false; function finestrini(ctx, x0, y, n, w, h, passo) { const ga = ctx.globalAlpha; if (luci) ctx.globalAlpha = 1; ctx.fillStyle = notte ? "#ffd76a" : "#9ed2f2"; for (let i = 0; i < n; i++) ctx.fillRect(x0 + i * passo, y, w, h); ctx.globalAlpha = ga; }
    function mezzo(ctx, m, y, dir) {
      ctx.save(); ctx.translate(m.x, y); ctx.scale(dir * k, k); // il mezzo è disegnato verso destra, con la coda in x = −L
      if (m.tipo === "aereo") { ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#9aa7b4"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(-150, -6); ctx.lineTo(-140, -14); ctx.lineTo(-10, -14); ctx.quadraticCurveTo(12, -12, 14, -2); ctx.quadraticCurveTo(8, 6, -8, 6); ctx.lineTo(-140, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#1f4fa3"; ctx.fillRect(-140, -2, 140, 4); ctx.beginPath(); ctx.moveTo(-148, -10); ctx.lineTo(-160, -42); ctx.lineTo(-146, -42); ctx.lineTo(-120, -14); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#d7dee5"; ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(-95, 34); ctx.lineTo(-80, 34); ctx.lineTo(-35, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#b9c3cc"; ctx.fillRect(-82, 10, 20, 8); finestrini(ctx, -128, -10, 13, 4, 4, 8); ctx.fillStyle = "#2a3b55"; ctx.beginPath(); ctx.moveTo(2, -10); ctx.lineTo(9, -8); ctx.lineTo(8, -5); ctx.lineTo(0, -6); ctx.fill(); }
      else if (m.tipo === "treno") { const n = 5; for (let i = 0; i < n; i++) { const x = -i * 104 - 100; ctx.fillStyle = "#f4f6f8"; ctx.fillRect(x, -44, 100, 38); ctx.fillStyle = "#c8102e"; ctx.fillRect(x, -16, 100, 6); finestrini(ctx, x + 8, -36, 6, 11, 11, 15); ctx.fillStyle = "#555"; ctx.fillRect(x + 2, -6, 96, 3); ruota(ctx, x + 18, -2, 6); ruota(ctx, x + 32, -2, 6); ruota(ctx, x + 68, -2, 6); ruota(ctx, x + 82, -2, 6); }
        ctx.fillStyle = "#f4f6f8"; ctx.beginPath(); ctx.moveTo(0, -44); ctx.quadraticCurveTo(38, -40, 44, -6); ctx.lineTo(0, -6); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#c8102e"; ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(40, -16); ctx.lineTo(43, -10); ctx.lineTo(0, -10); ctx.fill(); ctx.fillStyle = "#2a3b55"; ctx.beginPath(); ctx.moveTo(6, -40); ctx.quadraticCurveTo(26, -38, 32, -26); ctx.lineTo(6, -26); ctx.fill();
        ctx.strokeStyle = "#444"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-60, -44); ctx.lineTo(-48, -60); ctx.lineTo(-36, -44); ctx.moveTo(-54, -66); ctx.lineTo(-42, -66); ctx.stroke(); }
      else if (m.tipo === "camion") { ctx.fillStyle = m.col === "#ffffff" ? "#2a6db0" : m.col; ctx.fillRect(-150, -46, 110, 38); ctx.fillStyle = "rgba(0,0,0,.12)"; for (let x = -146; x < -42; x += 7) ctx.fillRect(x, -44, 2, 34);
        ctx.fillStyle = "#f0f0f0"; ctx.beginPath(); ctx.moveTo(-36, -8); ctx.lineTo(-36, -40); ctx.lineTo(-10, -40); ctx.lineTo(0, -24); ctx.lineTo(0, -8); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#9ed2f2"; ctx.beginPath(); ctx.moveTo(-30, -36); ctx.lineTo(-12, -36); ctx.lineTo(-4, -24); ctx.lineTo(-30, -24); ctx.fill();
        ctx.fillStyle = "#333"; ctx.fillRect(-150, -8, 150, 4); ruota(ctx, -136, -2, 8); ruota(ctx, -118, -2, 8); ruota(ctx, -62, -2, 8); ruota(ctx, -18, -2, 8); }
      else if (m.tipo === "bus") { ctx.fillStyle = m.col === "#ffffff" ? "#f2b705" : m.col; ctx.fillRect(-130, -42, 130, 36); ctx.fillStyle = "#fff"; ctx.fillRect(-130, -16, 130, 3); finestrini(ctx, -122, -36, 6, 15, 12, 19); ctx.fillStyle = "#9ed2f2"; ctx.fillRect(-8, -38, 6, 20); ruota(ctx, -104, -4, 8); ruota(ctx, -24, -4, 8); }
      else if (m.tipo === "auto") { /* muso (cofano lungo e fari) a destra, in x = 0 */
        ctx.fillStyle = m.col; ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(0, -20); ctx.lineTo(-20, -24); ctx.lineTo(-32, -37); ctx.lineTo(-58, -37); ctx.lineTo(-70, -25); ctx.lineTo(-80, -22); ctx.lineTo(-80, -8); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = notte ? "#26324a" : "#9ed2f2"; const ga = ctx.globalAlpha;
        ctx.beginPath(); ctx.moveTo(-23, -24); ctx.lineTo(-34, -34); ctx.lineTo(-43, -34); ctx.lineTo(-43, -24); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(-47, -24); ctx.lineTo(-47, -34); ctx.lineTo(-56, -34); ctx.lineTo(-66, -24); ctx.closePath(); ctx.fill(); ctx.globalAlpha = ga;
        ctx.fillStyle = "rgba(0,0,0,.2)"; ctx.fillRect(-45, -22, 1.5, 12); ctx.fillStyle = "#ffd34d"; ctx.fillRect(-4, -18, 4, 4); ctx.fillStyle = "#c0392b"; ctx.fillRect(-80, -19, 3, 4); ruota(ctx, -64, -6, 8); ruota(ctx, -16, -6, 8); }
      else if (m.tipo === "portacontainer") { ctx.fillStyle = "#24303f"; ctx.beginPath(); ctx.moveTo(-260, -16); ctx.lineTo(0, -16); ctx.lineTo(-14, 10); ctx.lineTo(-250, 10); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#c0392b"; ctx.fillRect(-250, 2, 238, 8);
        const CC = ["#e5484d", "#2a6db0", "#2a7a52", "#f2b705", "#ff7f2a", "#8a3b8f"]; for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) { ctx.fillStyle = CC[(r * 3 + c * 5 + Math.floor(m.L)) % CC.length]; ctx.fillRect(-214 + c * 22, -30 - r * 13, 21, 12); }
        ctx.fillStyle = "#f4f4f4"; ctx.fillRect(-250, -54, 30, 38); finestrini(ctx, -246, -50, 3, 7, 5, 9); ctx.fillStyle = "#c0392b"; ctx.fillRect(-244, -66, 10, 12); }
      else { ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.moveTo(-200, -16); ctx.lineTo(0, -16); ctx.lineTo(-16, 10); ctx.lineTo(-190, 10); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#1f4fa3"; ctx.fillRect(-196, 0, 184, 6);
        ctx.fillStyle = "#f4f4f4"; ctx.fillRect(-170, -40, 140, 24); ctx.fillRect(-150, -56, 90, 16); finestrini(ctx, -164, -34, 12, 7, 6, 11); finestrini(ctx, -144, -51, 7, 7, 5, 11); ctx.fillStyle = "#e5484d"; ctx.fillRect(-100, -72, 14, 16); }
      ctx.restore();
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5), strato = nuovaTela(); strato.width = W * dpr; strato.height = H * dpr; const sctx = strato.getContext("2d"); sctx.scale(dpr, dpr);
    function fanale(ctx, x, y, dir, lungo, col) { const g = ctx.createLinearGradient(x, y, x + dir * lungo, y); g.addColorStop(0, `rgba(${col},.32)`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y - 2); ctx.lineTo(x + dir * lungo, y - lungo * 0.12); ctx.lineTo(x + dir * lungo, y + lungo * 0.2); ctx.closePath(); ctx.fill(); }
    function punto(ctx, x, y, r, col) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},1)`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    function fasciMezzo(ctx, m, y, dir) {
      if (m.tipo === "treno") fanale(ctx, m.x + dir * 42 * k, y - 12 * k, dir, 110 * k, "255,245,200");
      else if (["auto", "camion", "bus"].includes(m.tipo)) fanale(ctx, m.x, y - 14 * k, dir, 70 * k, "255,240,180");
    }
    function luciMezzo(ctx, m, y, dir, t) {
      const coda = m.x - dir * m.L * k;
      if (m.tipo === "aereo") { if (Math.sin(t * 6 + m.L) > 0.6) punto(ctx, coda + dir * 10 * k, y - 40 * k, 9, "255,255,255"); punto(ctx, m.x - dir * 88 * k, y + 34 * k, 6, dir > 0 ? "60,255,120" : "255,60,60"); }
      else if (m.tipo === "treno") { punto(ctx, m.x + dir * 42 * k, y - 12 * k, 6, "255,250,220"); }
      else if (m.tipo === "portacontainer" || m.tipo === "traghetto") { punto(ctx, m.x - dir * (m.tipo === "traghetto" ? 93 : 239) * k, y - 72 * k, 6, "255,255,230"); punto(ctx, m.x - dir * 8 * k, y - 12 * k, 5, dir > 0 ? "60,255,120" : "255,60,60"); }
      else { punto(ctx, m.x - dir * 2 * k, y - 14 * k, 5, "255,250,220"); punto(ctx, coda + dir * 2 * k, y - 14 * k, 5, "255,40,40"); }
    }
    return {
      scura: !!notte,
      disegna(ctx, t, dt) {
        ctx.drawImage(fondo, 0, 0, W, H);
        if (notte) lampioni.forEach(([x, y]) => { punto(ctx, x, y, 26, "255,220,140"); const g = ctx.createLinearGradient(0, y, 0, y + 80); g.addColorStop(0, "rgba(255,220,140,.25)"); g.addColorStop(1, "rgba(255,220,140,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x - 40, y + 80); ctx.lineTo(x + 40, y + 80); ctx.lineTo(x + 4, y); ctx.fill(); });
        ctx.fillStyle = notte ? "rgba(120,140,180,.3)" : "rgba(255,255,255,.95)"; muoviNuvole(nuvole, dt, W, 40, H * 0.36, 50, 32); ctx.beginPath(); nuvole.forEach(n => { [[0, 0, 24], [-28, 8, 18], [28, 8, 20], [8, -12, 18]].forEach(([dx, dy, r], i) => { ctx.moveTo(n.x + dx * n.s + r * n.s, n.y + dy * n.s); ctx.arc(n.x + dx * n.s, n.y + dy * n.s, r * n.s, 0, Math.PI * 2); }); }); ctx.fill();
        ctx.strokeStyle = notte ? "rgba(150,180,230,.35)" : "rgba(255,255,255,.55)"; ctx.lineWidth = 1.5; for (let r = 0; r < 4; r++) { ctx.beginPath(); for (let x = 0; x <= W; x += 10) { const y = yMare + 14 + r * 16 + Math.sin(x / 30 + t * 1.5 + r) * 3; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
        corsie.forEach(c => {
          c.mezzi.forEach(m => { m.x += c.dir * c.v * dt; });
          /* esce un mezzo → ne entra uno nuovo solo se c'è spazio dietro l'ultimo */
          c.mezzi = c.mezzi.filter(m => c.dir > 0 ? m.x - m.L * k < W + 40 : m.x + m.L * k > -40);
          const ultimo = c.mezzi.reduce((u, m) => !u || (c.dir > 0 ? m.x < u.x : m.x > u.x) ? m : u, null);
          /* un nuovo mezzo entra solo se dietro l'ultimo c'è almeno la distanza minima (più un margine scelto a caso una volta) */
          if (c.margine === undefined) c.margine = rnd(0, c.min);
          const libero = !ultimo ? Infinity : c.dir > 0 ? (ultimo.x - ultimo.L * k) - (-40) : (W + 40) - (ultimo.x + ultimo.L * k);
          if (libero >= c.min + c.margine) { const tipo = scegli(c.tipi); c.mezzi.push({ tipo, x: c.dir > 0 ? -40 : W + 40, L: LUNG[tipo], col: scegli(colori) }); c.margine = rnd(0, c.min); }
        });
        if (!notte) { corsie.forEach(c => c.mezzi.forEach(m => mezzo(ctx, m, c.y, c.dir))); return; }
        /* di notte i mezzi si scuriscono e restano accese solo le luci */
        corsie.forEach(c => c.mezzi.forEach(m => fasciMezzo(ctx, m, c.y, c.dir)));   /* i fasci dei fari stanno sotto i mezzi */
        sctx.clearRect(0, 0, W, H); corsie.forEach(c => c.mezzi.forEach(m => mezzo(sctx, m, c.y, c.dir)));
        sctx.globalCompositeOperation = "source-atop"; sctx.fillStyle = "rgba(6,12,32,.55)"; sctx.fillRect(0, 0, W, H); sctx.globalCompositeOperation = "source-over";
        ctx.drawImage(strato, 0, 0, W, H);
        luci = true; ctx.save(); ctx.globalAlpha = 0; corsie.forEach(c => c.mezzi.forEach(m => mezzo(ctx, m, c.y, c.dir))); ctx.restore(); luci = false;
        corsie.forEach(c => c.mezzi.forEach(m => luciMezzo(ctx, m, c.y, c.dir, t)));
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /* LOGISTICA: porto con gru di banchina; i container scendono appesi allo spreader e si impilano come nel Tetris.
     Container dettagliati: lamiera ondulata, longheroni, blocchi d'angolo, porte con barre di chiusura, sigla. */
  function logistica(W, H, notte) {
    const COL = ["#b5562b", "#2a6db0", "#2a7a52", "#e8752a", "#7a7f87", "#d9a514", "#8a3b8f", "#c0392b", "#1f8a8a"];
    const cw = W < 600 ? 62 : 86, ch = Math.round(cw * 0.42), nc = Math.floor(W / cw), x0 = (W - nc * cw) / 2;
    const maxR = Math.max(4, Math.floor(H * 0.42 / ch)), base = H - 14;
    const mare = H * 0.5;
    /* sfondo: cielo, mare, nave e gru */
    const fondo = nuovaTela(); fondo.width = W; fondo.height = H; const f = fondo.getContext("2d");
    const cg = f.createLinearGradient(0, 0, 0, mare); cg.addColorStop(0, notte ? "#0a1430" : "#bfe0f7"); cg.addColorStop(1, notte ? "#2a3c63" : "#f1f8fd"); f.fillStyle = cg; f.fillRect(0, 0, W, mare);
    if (notte) for (let i = 0; i < W * mare / 1500; i++) { f.fillStyle = `rgba(255,255,240,${rnd(0.3, 0.9)})`; f.beginPath(); f.arc(rnd(0, W), rnd(0, mare - 40), rnd(0.4, 1.3), 0, 7); f.fill(); }
    const mg = f.createLinearGradient(0, mare, 0, mare + 60); mg.addColorStop(0, notte ? "#16305a" : "#6fb8e6"); mg.addColorStop(1, notte ? "#0f2347" : "#3f8fcf"); f.fillStyle = mg; f.fillRect(0, mare, W, 60);
    f.fillStyle = notte ? "#3a3d44" : "#b8b4ac"; f.fillRect(0, mare + 60, W, H - mare - 60);
    f.strokeStyle = notte ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.08)"; f.lineWidth = 1; for (let x = 0; x < W; x += 60) { f.beginPath(); f.moveTo(x, mare + 60); f.lineTo(x - 40, H); f.stroke(); }
    f.fillStyle = notte ? "#d9c34a" : "#f2c94c"; f.fillRect(0, mare + 62, W, 3);
    /* nave portacontainer ormeggiata */
    const nx = W * 0.05, nw = Math.min(W * 0.9, 900), ny = mare + 40;
    f.fillStyle = notte ? "#141c2a" : "#24303f"; f.beginPath(); f.moveTo(nx, ny - 26); f.lineTo(nx + nw, ny - 26); f.lineTo(nx + nw - 30, ny + 14); f.lineTo(nx + 16, ny + 14); f.closePath(); f.fill();
    f.fillStyle = notte ? "#5a1f19" : "#b03a2e"; f.fillRect(nx + 16, ny + 4, nw - 46, 10);
    for (let r = 0; r < 4; r++) for (let c = 0; c < Math.floor((nw - 160) / 26); c++) { f.fillStyle = COL[(r * 5 + c * 3) % COL.length]; f.globalAlpha = notte ? 0.45 : 0.85; f.fillRect(nx + 130 + c * 26, ny - 38 - r * 12, 25, 11); } f.globalAlpha = 1;
    f.fillStyle = notte ? "#9aa0aa" : "#f4f4f4"; f.fillRect(nx + 30, ny - 82, 60, 56); f.fillStyle = notte ? "#ffd76a" : "#7fb7e0"; for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) f.fillRect(nx + 36 + c * 11, ny - 76 + r * 12, 6, 6);
    /* gru di banchina (STS) */
    const gru = [];
    for (let k = 0; k < (W < 600 ? 1 : 3); k++) {
      const gx = W * (0.25 + k * 0.28), gh = H * 0.42, top = mare + 62 - gh, col = notte ? "#6b4a2a" : "#e8752a";
      f.strokeStyle = col; f.lineWidth = 5; f.beginPath(); f.moveTo(gx - 40, mare + 64); f.lineTo(gx - 34, top + 30); f.moveTo(gx + 40, mare + 64); f.lineTo(gx + 34, top + 30); f.stroke();
      f.lineWidth = 2.5; f.beginPath(); for (let y = mare + 60; y > top + 40; y -= 34) { f.moveTo(gx - 38, y); f.lineTo(gx + 38, y - 30); f.moveTo(gx - 38, y); f.lineTo(gx + 38, y); } f.stroke();
      f.lineWidth = 6; f.beginPath(); f.moveTo(gx - 120, top + 30); f.lineTo(gx + 180, top + 30); f.stroke(); f.lineWidth = 2; f.beginPath(); f.moveTo(gx, top - 30); f.lineTo(gx - 110, top + 28); f.moveTo(gx, top - 30); f.lineTo(gx + 170, top + 28); f.moveTo(gx, top - 30); f.lineTo(gx, top + 30); f.stroke();
      f.fillStyle = notte ? "#c8c8c8" : "#f4f4f4"; f.fillRect(gx - 22, top + 34, 30, 22); f.fillStyle = notte ? "#ffd76a" : "#7fb7e0"; f.fillRect(gx - 18, top + 38, 22, 8);
      gru.push({ x: gx, top });
    }
    const griglia = [], cadono = [], svuota = []; let prossimo = 0;
    const riga = () => Array(nc).fill(null);
    const altezza = col => { for (let r = griglia.length - 1; r >= 0; r--) if (griglia[r][col]) return r + 1; return 0; };
    const sigla = () => "DSPU " + String(Math.floor(rnd(100000, 999999))) + " " + Math.floor(rnd(0, 10));
    const nuovoC = (w) => ({ c: scegli(COL), w, sig: sigla(), porta: Math.random() < 0.5 });
    for (let r = 0; r < Math.min(3, maxR - 1); r++) { const R = riga(); for (let c = 0; c < nc; c++) if (Math.random() < 0.75 - r * 0.22 && (r === 0 || griglia[r - 1][c])) R[c] = Object.assign(nuovoC(1), { primo: true }); griglia.push(R); }
    function container(ctx, x, y, w, d, a) {
      const h = ch - 2, X = x + 1, Y = y + 1, Wc = w - 2;
      ctx.save(); ctx.globalAlpha = a;
      ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.fillRect(X + 3, Y + h, Wc - 2, 3);
      ctx.fillStyle = d.c; ctx.fillRect(X, Y, Wc, h);
      /* lamiera ondulata */
      for (let k = X + 5; k < X + Wc - 5; k += 6) { ctx.fillStyle = "rgba(255,255,255,.16)"; ctx.fillRect(k, Y + 4, 2, h - 8); ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.fillRect(k + 2.5, Y + 4, 1.5, h - 8); }
      /* longheroni sopra e sotto */
      ctx.fillStyle = scurisci(d.c, 0.35); ctx.fillRect(X, Y, Wc, 3.5); ctx.fillRect(X, Y + h - 3.5, Wc, 3.5);
      /* porte con barre di chiusura */
      const px = d.porta ? X + Wc - Math.min(26, Wc * 0.32) : X, pw = Math.min(26, Wc * 0.32);
      ctx.fillStyle = scurisci(d.c, 0.12); ctx.fillRect(px, Y + 3.5, pw, h - 7); ctx.strokeStyle = scurisci(d.c, 0.45); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px + pw / 2, Y + 3.5); ctx.lineTo(px + pw / 2, Y + h - 3.5); ctx.stroke();
      ctx.strokeStyle = "rgba(220,220,220,.9)"; ctx.lineWidth = 1.2; [0.18, 0.38, 0.62, 0.82].forEach(u => { const bx = px + pw * u; ctx.beginPath(); ctx.moveTo(bx, Y + 5); ctx.lineTo(bx, Y + h - 5); ctx.stroke(); });
      ctx.fillStyle = "rgba(230,230,230,.9)"; [0.18, 0.62].forEach(u => ctx.fillRect(px + pw * u - 1, Y + h * 0.48, 4, 2));
      /* blocchi d'angolo */
      ctx.fillStyle = "#3a3a3a"; [[X, Y], [X + Wc - 5, Y], [X, Y + h - 5], [X + Wc - 5, Y + h - 5]].forEach(([cx, cy]) => ctx.fillRect(cx, cy, 5, 5));
      /* sigla */
      if (Wc > 70) { ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.font = `bold ${Math.max(7, Math.round(ch * 0.22))}px monospace`; ctx.textAlign = "left"; ctx.fillText(d.sig, (d.porta ? X : X + pw) + 6, Y + h * 0.42); ctx.font = `${Math.max(6, Math.round(ch * 0.18))}px monospace`; ctx.fillText(d.w > 1 ? "45G1" : "22G1", (d.porta ? X : X + pw) + 6, Y + h * 0.72); }
      ctx.strokeStyle = "rgba(0,0,0,.35)"; ctx.lineWidth = 1; ctx.strokeRect(X, Y, Wc, h);
      if (notte) { ctx.fillStyle = "rgba(6,12,32,.45)"; ctx.fillRect(X, Y, Wc, h + 3); }
      ctx.restore();
    }
    return {
      scura: !!notte,
      disegna(ctx, t, dt) {
        ctx.drawImage(fondo, 0, 0, W, H);
        ctx.strokeStyle = notte ? "rgba(150,180,230,.3)" : "rgba(255,255,255,.5)"; ctx.lineWidth = 1.3; for (let r = 0; r < 3; r++) { ctx.beginPath(); for (let x = 0; x <= W; x += 10) { const y = mare + 10 + r * 14 + Math.sin(x / 30 + t * 1.4 + r) * 2.5; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
        if (notte) gru.forEach(g => { const l = ctx.createRadialGradient(g.x, g.top + 34, 0, g.x, g.top + 34, 150); l.addColorStop(0, "rgba(255,230,160,.35)"); l.addColorStop(1, "rgba(255,230,160,0)"); ctx.fillStyle = l; ctx.beginPath(); ctx.arc(g.x, g.top + 34, 150, 0, 7); ctx.fill();
          if (Math.sin(t * 3 + g.x) > 0) { const r = ctx.createRadialGradient(g.x, g.top - 30, 0, g.x, g.top - 30, 9); r.addColorStop(0, "rgba(255,60,50,1)"); r.addColorStop(1, "rgba(255,60,50,0)"); ctx.fillStyle = r; ctx.beginPath(); ctx.arc(g.x, g.top - 30, 9, 0, 7); ctx.fill(); } });
        prossimo -= dt;
        if (prossimo <= 0 && cadono.length < Math.max(2, Math.floor(nc / 5))) {
          prossimo = rnd(0.4, 1); const lungo = Math.random() < 0.45 && nc > 2, w = lungo ? 2 : 1, col = Math.floor(rnd(0, nc - w + 1));
          if (!cadono.some(q => q.col < col + w && col < q.col + q.w)) cadono.push(Object.assign(nuovoC(w), { col, y: -ch - 40, v: rnd(110, 170) }));
        }
        for (let i = cadono.length - 1; i >= 0; i--) {
          const q = cadono[i]; let h = 0; for (let k = 0; k < q.w; k++) h = Math.max(h, altezza(q.col + k));
          const dest = base - (h + 1) * ch; q.y = Math.min(dest, q.y + q.v * dt);
          const x = x0 + q.col * cw, w = q.w * cw;
          /* funi e spreader che calano il container */
          ctx.strokeStyle = notte ? "rgba(200,200,200,.5)" : "rgba(60,60,60,.6)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x + w * 0.3, 0); ctx.lineTo(x + w * 0.3, q.y - 8); ctx.moveTo(x + w * 0.7, 0); ctx.lineTo(x + w * 0.7, q.y - 8); ctx.stroke();
          ctx.fillStyle = notte ? "#8a6a2a" : "#f2c94c"; ctx.fillRect(x + 4, q.y - 9, w - 8, 7); ctx.fillStyle = "#333"; ctx.fillRect(x + 4, q.y - 3, 4, 4); ctx.fillRect(x + w - 8, q.y - 3, 4, 4);
          container(ctx, x, q.y, w, q, 1);
          if (q.y >= dest) {
            while (griglia.length <= h) griglia.push(riga());
            for (let k = 0; k < q.w; k++) griglia[h][q.col + k] = Object.assign({}, q, { primo: k === 0 });
            cadono.splice(i, 1);
            griglia.forEach((r, ri) => { if (r.every(Boolean) && !svuota.includes(ri)) svuota.push(ri); });
            if (griglia.length >= maxR && !svuota.length) svuota.push(0);
          }
        }
        if (svuota.length) { svuota.t = (svuota.t || 0) + dt; if (svuota.t > 0.6) { svuota.sort((a, b) => b - a).forEach(r => griglia.splice(r, 1)); svuota.length = 0; svuota.t = 0; } }
        griglia.forEach((r, ri) => r.forEach((cell, ci) => {
          if (!cell || !cell.primo) return; const a = svuota.includes(ri) ? 0.4 + 0.6 * Math.abs(Math.sin((svuota.t || 0) * 20)) : 1;
          container(ctx, x0 + ci * cw, base - (ri + 1) * ch, cell.w * cw, cell, a);
        }));
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /* CONDUZIONE DEL MEZZO NAVALE (A): carta nautica + onde, navi e gabbiani */
  function navaleCarta(W, H) {
    const C = "#1f3260", B = "#2a86c9";
    const fondali = Array.from({ length: Math.round(W * H / 24000) }, () => [rnd(0, W), rnd(0, H * 0.75), String(Math.floor(rnd(8, 95)))]);
    const rotte = Array.from({ length: 2 }, (_, i) => ({ pts: Array.from({ length: 5 }, (_, k) => [W * (0.08 + k * 0.21), H * (0.25 + i * 0.25) + rnd(-50, 50)]), s: rnd(0, 1), v: 0.035 }));
    const navi = ["portacontainer", "veliero", "rimorchiatore", "traghetto"].map((tipo, k) => ({ tipo, corsia: k, x: rnd(0, W), v: [10, 16, 22, 14][k] * (W < 600 ? 0.7 : 1), s: (0.45 + k * 0.17) * (W < 600 ? 0.65 : 1), f: rnd(0, 6) }));
    function nave(ctx, n, y, t, dt) {
      n.x += n.v * dt; if (n.x > W + 260 * n.s) n.x = -260 * n.s;
      const bob = Math.sin(t * 1.3 + n.f) * 0.03;
      /* scia attaccata alla poppa: acqua bianca rimescolata + due onde che si allargano a V; onda di prua */
      const [poppa, prua] = { portacontainer: [-232, 166], veliero: [-64, 76], rimorchiatore: [-56, 58], traghetto: [-146, 126] }[n.tipo];
      const xs = n.x + poppa * n.s, xp = n.x + prua * n.s, Lw = 300 * n.s + 60, ap = 4 + 14 * n.s;
      ctx.fillStyle = "rgba(20,60,110,.25)"; ctx.beginPath(); ctx.ellipse((xs + xp) / 2, y + 6 * n.s + 2, (xp - xs) / 2, 3 + 4 * n.s, 0, 0, 7); ctx.fill();
      for (let k = 0; k < 14; k++) { const f = k / 14, x = xs - f * Lw * 0.55, r = (3 + 10 * n.s) * (0.6 + f * 1.2), a = 0.55 * (1 - f);
        ctx.fillStyle = `rgba(255,255,255,${a})`; ctx.beginPath(); ctx.ellipse(x + Math.sin(t * 3 + k) * 2, y + 4 * n.s + Math.sin(t * 2.3 + k * 1.7) * 1, r * 1.6, r * 0.45, 0, 0, 7); ctx.fill(); }
      ["-", "+"].forEach(sg => { const d = sg === "-" ? -1 : 1, gw = ctx.createLinearGradient(xs, 0, xs - Lw, 0); gw.addColorStop(0, "rgba(255,255,255,.7)"); gw.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = gw; ctx.lineWidth = 1.2 + n.s * 1.2; ctx.beginPath(); ctx.moveTo(xs, y + 5 * n.s);
        for (let k = 1; k <= 20; k++) { const f = k / 20; ctx.lineTo(xs - f * Lw, y + 5 * n.s + d * f * ap + Math.sin(f * 14 - t * 3) * 1.2); } ctx.stroke(); });
      ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.beginPath(); ctx.moveTo(xp + 2 * n.s, y + 1); ctx.quadraticCurveTo(xp + 14 * n.s + Math.sin(t * 4) * 2, y + 6 * n.s, xp - 30 * n.s, y + 9 * n.s); ctx.quadraticCurveTo(xp - 6 * n.s, y + 4 * n.s, xp + 2 * n.s, y + 1); ctx.fill();
      ctx.save(); ctx.translate(n.x, y); ctx.rotate(bob); ctx.scale(n.s, n.s);
      const fin = (x0, yy, nn, w, h, p) => { ctx.fillStyle = "#cfe8f7"; for (let i = 0; i < nn; i++) ctx.fillRect(x0 + i * p, yy, w, h); };
      if (n.tipo === "portacontainer") {
        ctx.fillStyle = "#b03a2e"; ctx.beginPath(); ctx.moveTo(-230, 0); ctx.lineTo(150, 0); ctx.lineTo(138, 14); ctx.lineTo(-218, 14); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#1f2b3a"; ctx.beginPath(); ctx.moveTo(-236, -22); ctx.lineTo(160, -22); ctx.quadraticCurveTo(178, -22, 168, 0); ctx.lineTo(-226, 0); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#f4f4f4"; ctx.font = `bold 9px ${SERIF}`; ctx.fillText("DISPENSE", 60, -9);
        const CC = ["#e5484d", "#2a6db0", "#2a7a52", "#f2b705", "#ff7f2a", "#8a3b8f", "#7a7f87"];
        for (let c = 0; c < 12; c++) for (let r = 0; r < 3 + (c % 3 === 0 ? 1 : 0); r++) { ctx.fillStyle = CC[(c * 3 + r * 5) % CC.length]; ctx.fillRect(-150 + c * 24, -34 - r * 12, 23, 11); ctx.fillStyle = "rgba(0,0,0,.15)"; for (let q = 0; q < 23; q += 4) ctx.fillRect(-150 + c * 24 + q, -34 - r * 12, 1, 11); }
        ctx.fillStyle = "#f4f4f4"; ctx.fillRect(-215, -70, 50, 48); fin(-210, -64, 4, 8, 5, 11); fin(-210, -52, 4, 8, 5, 11); ctx.fillStyle = "#e0e0e0"; ctx.fillRect(-220, -78, 60, 8);
        ctx.fillStyle = "#1f2b3a"; ctx.fillRect(-200, -100, 14, 22); ctx.fillStyle = "#e5484d"; ctx.fillRect(-200, -94, 14, 5);
        ctx.strokeStyle = "#555"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-180, -78); ctx.lineTo(-180, -110); ctx.moveTo(-188, -102); ctx.lineTo(-172, -102); ctx.moveTo(150, -22); ctx.lineTo(150, -48); ctx.stroke();
      } else if (n.tipo === "veliero") {
        ctx.fillStyle = "#f4f4f4"; ctx.beginPath(); ctx.moveTo(-70, -10); ctx.lineTo(80, -10); ctx.quadraticCurveTo(70, 8, 50, 10); ctx.lineTo(-60, 10); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#1f4fa3"; ctx.fillRect(-62, 2, 118, 4);
        ctx.strokeStyle = "#5a4630"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, -150); ctx.stroke();
        ctx.fillStyle = "#fffaf0"; ctx.strokeStyle = "#c9bfa8"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-4, -146); ctx.quadraticCurveTo(-60, -80, -66, -16); ctx.lineTo(-4, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(4, -140); ctx.quadraticCurveTo(50, -80, 70, -14); ctx.lineTo(4, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "rgba(0,0,0,.12)"; [-110, -80, -50].forEach(yy => { ctx.beginPath(); ctx.moveTo(-4, yy); ctx.lineTo(-40 - (yy + 110) * 0.2, yy + 8); ctx.stroke(); });
        ctx.fillStyle = "#e5484d"; ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(16, -146); ctx.lineTo(0, -142); ctx.fill();
      } else if (n.tipo === "rimorchiatore") {
        ctx.fillStyle = "#c0392b"; ctx.beginPath(); ctx.moveTo(-60, -10); ctx.lineTo(55, -10); ctx.quadraticCurveTo(62, 4, 45, 10); ctx.lineTo(-52, 10); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#222"; ctx.fillRect(-56, -12, 112, 4);
        ctx.fillStyle = "#333"; for (let k = -50; k < 50; k += 12) { ctx.beginPath(); ctx.arc(k, -2, 3, 0, 7); ctx.fill(); }
        ctx.fillStyle = "#f4f4f4"; ctx.fillRect(-20, -34, 40, 22); ctx.fillRect(-12, -50, 26, 16); fin(-16, -30, 4, 6, 6, 9); fin(-8, -46, 3, 5, 5, 7);
        ctx.fillStyle = "#1f2b3a"; ctx.fillRect(-34, -44, 10, 30); ctx.fillStyle = "#f2b705"; ctx.fillRect(-34, -40, 10, 4); ctx.fillStyle = "rgba(200,200,200,.5)"; ctx.beginPath(); ctx.arc(-29, -54 - (t * 10) % 20, 6 + (t * 6) % 6, 0, 7); ctx.fill();
      } else {
        ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.moveTo(-150, -14); ctx.lineTo(120, -14); ctx.quadraticCurveTo(132, 2, 108, 12); ctx.lineTo(-142, 12); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#1f4fa3"; ctx.fillRect(-146, 2, 250, 6);
        ctx.fillStyle = "#f7f7f7"; ctx.fillRect(-120, -38, 200, 24); ctx.fillRect(-90, -58, 140, 20); ctx.fillRect(-50, -74, 70, 16);
        fin(-114, -32, 16, 8, 7, 12); fin(-84, -52, 11, 8, 6, 12); fin(-44, -70, 5, 8, 5, 12);
        ctx.fillStyle = "#ff7f2a"; for (let k = -100; k < 60; k += 36) { ctx.beginPath(); ctx.ellipse(k, -42, 12, 4, 0, 0, 7); ctx.fill(); }
        ctx.fillStyle = "#1f4fa3"; ctx.fillRect(0, -92, 18, 18); ctx.fillStyle = "#f2b705"; ctx.fillRect(0, -86, 18, 4);
      }
      ctx.restore();
    }
    const gabbiani = Array.from({ length: 5 }, () => ({ x: rnd(0, W), y: rnd(0.55, 0.75) * H, v: rnd(25, 45), f: rnd(0, 6) }));
    function rosa(ctx, x, y, r) {
      ctx.save(); ctx.translate(x, y); ctx.strokeStyle = rgba(C, 0.3); ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, r * 0.82, 0, 7); ctx.stroke();
      for (let k = 0; k < 72; k++) { const a = k * Math.PI / 36, l = k % 2 ? 4 : 8; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); ctx.lineTo(Math.cos(a) * (r - l), Math.sin(a) * (r - l)); ctx.stroke(); }
      for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8 - Math.PI / 2, l = k % 4 === 0 ? r * 0.8 : k % 2 === 0 ? r * 0.55 : r * 0.38, w = k % 4 === 0 ? 0.13 : 0.1;
        ctx.fillStyle = rgba(k % 2 ? B : C, 0.22); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a - w) * l * 0.3, Math.sin(a - w) * l * 0.3); ctx.lineTo(Math.cos(a) * l, Math.sin(a) * l); ctx.lineTo(Math.cos(a + w) * l * 0.3, Math.sin(a + w) * l * 0.3); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      ctx.fillStyle = rgba(C, 0.5); ctx.font = `bold ${Math.round(r * 0.16)}px ${SERIF}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      [["N", 0], ["E", 1], ["S", 2], ["W", 3]].forEach(([s, k]) => { const a = k * Math.PI / 2 - Math.PI / 2; ctx.fillText(s, Math.cos(a) * r * 1.13, Math.sin(a) * r * 1.13); });
      ctx.restore(); ctx.textBaseline = "alphabetic";
    }
    function punto(p, s) { const n = p.pts.length - 1, f = s * n, i = Math.min(n - 1, Math.floor(f)), u = f - i; return [p.pts[i][0] + (p.pts[i + 1][0] - p.pts[i][0]) * u, p.pts[i][1] + (p.pts[i + 1][1] - p.pts[i][1]) * u, Math.atan2(p.pts[i + 1][1] - p.pts[i][1], p.pts[i + 1][0] - p.pts[i][0])]; }
    const orizz = H * (W < 600 ? 0.74 : 0.72);
    const mare = (() => {
      const D = Math.min(2, window.devicePixelRatio || 1), tela = () => { const c = nuovaTela(); c.width = Math.ceil(W * D); c.height = Math.ceil(H * D); const x = c.getContext("2d"); x.scale(D, D); return [c, x]; };
      const [c, p] = tela(), [onde, o] = tela();
      /* costa lontana con un faro */
      p.fillStyle = "rgba(110,140,170,.55)"; p.beginPath(); p.moveTo(-10, orizz + 1); for (let x = -10; x <= W * 0.42; x += 6) { const f = x / (W * 0.42); p.lineTo(x, orizz - Math.sin(Math.PI * Math.min(1, f * 1.1)) * 26 - Math.sin(x / 17) * 2); } p.lineTo(W * 0.42, orizz + 1); p.closePath(); p.fill();
      const fx = W * 0.12, fy = orizz - 20; p.fillStyle = "#f1f1ee"; p.beginPath(); p.moveTo(fx - 5, fy); p.lineTo(fx - 3, fy - 34); p.lineTo(fx + 3, fy - 34); p.lineTo(fx + 5, fy); p.fill();
      p.fillStyle = "#c9443c"; p.fillRect(fx - 4.4, fy - 14, 8.8, 6); p.fillRect(fx - 3.6, fy - 28, 7.2, 5); p.fillStyle = "#2b3440"; p.fillRect(fx - 4, fy - 40, 8, 6); p.beginPath(); p.moveTo(fx - 5, fy - 40); p.lineTo(fx, fy - 45); p.lineTo(fx + 5, fy - 40); p.fill();
      p.fillStyle = "rgba(130,155,180,.45)"; p.beginPath(); p.moveTo(W * 0.62, orizz + 1); for (let x = W * 0.62; x <= W + 10; x += 6) p.lineTo(x, orizz - Math.sin(Math.PI * (x - W * 0.62) / (W * 0.4)) * 14); p.lineTo(W + 10, orizz + 1); p.fill();
      const g = p.createLinearGradient(0, orizz, 0, H); g.addColorStop(0, "#8cc4e4"); g.addColorStop(0.08, "#4d9ad0"); g.addColorStop(0.5, "#2f7fc0"); g.addColorStop(1, "#1d5d99"); p.fillStyle = g; p.fillRect(0, orizz, W, H - orizz);
      p.strokeStyle = "rgba(255,255,255,.7)"; p.lineWidth = 1; p.beginPath(); p.moveTo(0, orizz + 0.5); p.lineTo(W, orizz + 0.5); p.stroke();
      for (let i = 0; i < W * (H - orizz) / 160; i++) { const v = Math.pow(Math.random(), 1.4), y = orizz + 3 + v * (H - orizz - 3), l = 4 + v * 40, x = rnd(-20, W);
        o.strokeStyle = Math.random() < 0.45 ? `rgba(255,255,255,${0.1 + v * 0.14})` : `rgba(10,45,95,${0.1 + v * 0.14})`; o.lineWidth = 0.6 + v * 1.4;
        o.beginPath(); o.moveTo(x, y); o.quadraticCurveTo(x + l / 2, y - 1 - v * 3, x + l, y); o.stroke(); }
      return { c, onde };
    })();
    return {
      disegna(ctx, t, dt) {
        /* reticolo di latitudine e longitudine */
        ctx.strokeStyle = rgba(C, 0.12); ctx.lineWidth = 1; ctx.fillStyle = rgba(C, 0.35); ctx.font = `12px ${SERIF}`;
        const gx = W / 6, gy = H / 5;
        for (let k = 1; k < 6; k++) { ctx.beginPath(); ctx.moveTo(k * gx, 0); ctx.lineTo(k * gx, H); ctx.stroke(); ctx.fillText(`${12 + k}° E`, k * gx + 4, 70); }
        for (let k = 1; k < 5; k++) { ctx.beginPath(); ctx.moveTo(0, k * gy); ctx.lineTo(W, k * gy); ctx.stroke(); ctx.fillText(`${45 - k}° N`, 6, k * gy - 4); }
        ctx.fillStyle = rgba(C, 0.2); ctx.font = `italic 11px ${SERIF}`; fondali.forEach(([x, y, s]) => ctx.fillText(s, x, y));
        rosa(ctx, W * 0.78, W < 700 ? H * 0.58 : H * 0.3, Math.min(W, H) * 0.16);
        /* rotte tracciate con la nave che le percorre */
        rotte.forEach(p => {
          ctx.strokeStyle = rgba("#b8322f", 0.4); ctx.lineWidth = 1.5; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.moveTo(...p.pts[0]); p.pts.slice(1).forEach(q => ctx.lineTo(...q)); ctx.stroke(); ctx.setLineDash([]);
          p.pts.forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.stroke(); });
          p.s = (p.s + p.v * dt) % 1; const [x, y, a] = punto(p, p.s);
          ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = rgba(C, 0.55); ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(4, -5); ctx.lineTo(-10, -5); ctx.lineTo(-10, 5); ctx.lineTo(4, 5); ctx.closePath(); ctx.fill(); ctx.restore();
          ctx.fillStyle = rgba("#b8322f", 0.5); ctx.font = `italic 12px ${SERIF}`; ctx.fillText(`rotta ${String(Math.round(((a * 180 / Math.PI) + 90 + 360) % 360)).padStart(3, "0")}°`, x + 10, y - 10);
        });
        /* mare: costa lontana con il faro, tessitura d'onde fissa che scorre piano, navi su corsie a distanze diverse */
        ctx.drawImage(mare.c, 0, 0, W, H);
        const dx = (t * 6) % W; ctx.save(); ctx.beginPath(); ctx.rect(0, orizz, W, H - orizz); ctx.clip(); ctx.drawImage(mare.onde, -dx, 0, W, H); ctx.drawImage(mare.onde, W - dx, 0, W, H); ctx.restore();
        /* riflessi che si accendono e spengono piano */
        for (let k = 0; k < 30; k++) { const v = ((k * 53) % 100) / 100, y = orizz + 8 + Math.pow(v, 1.4) * (H - orizz - 14), x = ((k * 211) % W + t * (3 + v * 6)) % W, a = Math.max(0, Math.sin(t * 0.9 + k * 2.1)) * 0.5, l = 6 + v * 26;
          ctx.strokeStyle = `rgba(255,255,255,${a})`; ctx.lineWidth = 1 + v; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + l / 2, y - 1.5 - v * 2, x + l, y); ctx.stroke(); }
        navi.sort((a, b) => a.corsia - b.corsia).forEach(n => { const yy = orizz + (H - orizz) * [0.2, 0.42, 0.64, 0.86][n.corsia]; nave(ctx, n, yy + Math.sin(t * 1.2 + n.f) * (1 + n.corsia * 0.6), t, dt); });
        gabbiani.forEach(g => { g.x += g.v * dt; if (g.x > W + 30) { g.x = -30; g.y = rnd(0.55, 0.75) * H; } const ali = Math.sin(t * 6 + g.f) * 5;
          ctx.strokeStyle = rgba(C, 0.45); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(g.x - 10, g.y - ali); ctx.quadraticCurveTo(g.x - 5, g.y - 5, g.x, g.y); ctx.quadraticCurveTo(g.x + 5, g.y - 5, g.x + 10, g.y - ali); ctx.stroke(); });
      }
    };
  }

  /* CONDUZIONE DEL MEZZO NAVALE (B): notte sul mare con il faro su un promontorio.
     Faro a strisce con lanterna a vetri, lente che ruota e lampeggia, galleria con ringhiera; casa del guardiano con le finestre accese
     e il fumo dal camino; onde che si infrangono sugli scogli; navi lontane con i fanali di via (bianco, rosso, verde), un peschereccio
     con la lampara, una boa che lampeggia; luna con il riflesso sul mare e nuvole che non si sovrappongono. */
  function navaleFaro(W, H) {
    const D = Math.min(2, window.devicePixelRatio || 1);
    const tela = () => { const c = nuovaTela(); c.width = Math.ceil(W * D); c.height = Math.ceil(H * D); const x = c.getContext("2d"); x.scale(D, D); return [c, x]; };
    const piccolo = W < 600, k = piccolo ? 0.62 : Math.min(1.15, Math.max(0.8, W / 1280)), orizz = H * (piccolo ? 0.72 : 0.74);
    const fx = W * (piccolo ? 0.72 : 0.79), fh = Math.min(H * 0.4, 330 * k);
    const mx = piccolo ? W * 0.2 : W * 0.1, my = piccolo ? H * 0.3 : H * 0.22;

    /* ---------- cielo ---------- */
    const [cielo, c] = tela();
    let g = c.createLinearGradient(0, 0, 0, orizz); g.addColorStop(0, "#050b1e"); g.addColorStop(0.6, "#0f1d42"); g.addColorStop(1, "#253a6b"); c.fillStyle = g; c.fillRect(0, 0, W, orizz + 2);
    /* via lattea appena accennata */
    c.save(); c.translate(W * 0.45, H * 0.1); c.rotate(0.35); for (let i = 0; i < 900; i++) { const x = rnd(-W * 0.7, W * 0.7), y = (Math.random() + Math.random() + Math.random() - 1.5) * 50; c.fillStyle = `rgba(210,220,255,${rnd(0.05, 0.35)})`; c.fillRect(x, y, 1, 1); }
    const gv = c.createLinearGradient(0, -70, 0, 70); gv.addColorStop(0, "rgba(150,170,230,0)"); gv.addColorStop(0.5, "rgba(150,170,230,.07)"); gv.addColorStop(1, "rgba(150,170,230,0)"); c.fillStyle = gv; c.fillRect(-W, -70, 2 * W, 140); c.restore();
    for (let i = 0; i < W * orizz / 2600; i++) { c.fillStyle = `rgba(255,255,240,${rnd(0.2, 0.8)})`; c.beginPath(); c.arc(rnd(0, W), rnd(0, orizz - 20), rnd(0.3, 1.1), 0, 7); c.fill(); }
    /* bagliore all'orizzonte e costa lontana con le luci di un paese */
    g = c.createLinearGradient(0, orizz - 60, 0, orizz); g.addColorStop(0, "rgba(90,120,180,0)"); g.addColorStop(1, "rgba(90,120,180,.25)"); c.fillStyle = g; c.fillRect(0, orizz - 60, W, 60);
    c.fillStyle = "#101a36"; c.beginPath(); c.moveTo(-10, orizz + 1); for (let x = -10; x <= W * 0.5; x += 5) c.lineTo(x, orizz - 10 - Math.sin(x / 60) * 6 - Math.sin(x / 23) * 2 - (x < W * 0.25 ? Math.sin(Math.PI * x / (W * 0.25)) * 14 : 0)); c.lineTo(W * 0.5, orizz + 1); c.fill();
    for (let i = 0; i < 40; i++) { const x = rnd(W * 0.05, W * 0.45); c.fillStyle = Math.random() < 0.8 ? "rgba(255,210,130,.85)" : "rgba(255,255,230,.9)"; c.fillRect(x, orizz - rnd(3, 12), 1.5, 1.5); }

    /* ---------- mare (fisso) e tessitura delle onde ---------- */
    const [mare, q] = tela(), [onde, o] = tela();
    g = q.createLinearGradient(0, orizz, 0, H); g.addColorStop(0, "#1a2c55"); g.addColorStop(0.4, "#0e1b3a"); g.addColorStop(1, "#070f24"); q.fillStyle = g; q.fillRect(0, orizz, W, H - orizz);
    q.strokeStyle = "rgba(160,190,240,.35)"; q.lineWidth = 1; q.beginPath(); q.moveTo(0, orizz + 0.5); q.lineTo(W, orizz + 0.5); q.stroke();
    for (let i = 0; i < W * (H - orizz) / 150; i++) { const v = Math.pow(Math.random(), 1.4), y = orizz + 3 + v * (H - orizz), l = 4 + v * 44, x = rnd(-20, W);
      o.strokeStyle = Math.random() < 0.4 ? `rgba(120,160,230,${0.08 + v * 0.14})` : `rgba(0,5,20,${0.2 + v * 0.2})`; o.lineWidth = 0.6 + v * 1.5; o.beginPath(); o.moveTo(x, y); o.quadraticCurveTo(x + l / 2, y - 1 - v * 3, x + l, y); o.stroke(); }

    /* ---------- promontorio, casa del guardiano e faro (fissi) ---------- */
    const [terra, p] = tela();
    const cima = orizz - 46 * k, x0 = fx - 230 * k;
    const prof = x => x < x0 ? orizz + 20 : x < fx - 120 * k ? cima + (1 - Math.sin(Math.PI / 2 * (x - x0) / (110 * k))) * (orizz + 20 - cima) * 0.9 + Math.sin(x / 9) * 3 : cima + Math.sin(x / 13) * 2 + (x > fx + 150 * k ? (x - fx - 150 * k) * 0.25 : 0);
    p.beginPath(); p.moveTo(x0 - 20, orizz + 22); for (let x = x0 - 20; x <= W + 10; x += 3) p.lineTo(x, Math.min(orizz + 22, prof(x))); p.lineTo(W + 10, orizz + 22); p.closePath();
    g = p.createLinearGradient(0, cima, 0, orizz + 60); g.addColorStop(0, "#1d2440"); g.addColorStop(1, "#090d1e"); p.fillStyle = g; p.fill();
    p.save(); p.clip();
    /* stratificazioni della roccia e ciuffi d'erba sul pianoro */
    for (let i = 0; i < 14; i++) { const y0 = cima + 8 + i * (orizz + 20 - cima) / 14; p.strokeStyle = `rgba(${i % 2 ? "120,140,200" : "0,0,10"},${0.12 + (i % 3) * 0.04})`; p.lineWidth = 1 + (i % 2); p.beginPath(); for (let x = x0 - 20; x <= W + 10; x += 8) { const y = y0 + Math.sin(x / 41 + i) * 3 + Math.sin(x / 13 + i * 2) * 1.2; x === x0 - 20 ? p.moveTo(x, y) : p.lineTo(x, y); } p.stroke(); }
    for (let i = 0; i < 26; i++) { const x = rnd(x0 + 20 * k, W), y = rnd(prof(x) + 12, orizz + 16); p.strokeStyle = "rgba(0,0,10,.35)"; p.lineWidth = 1; p.beginPath(); p.moveTo(x, y); p.lineTo(x + rnd(-3, 3), y + rnd(6, 14) * k); p.stroke(); }
    /* bordo illuminato dalla luna */
    p.restore(); for (let x = fx - 120 * k; x <= W; x += 3) { p.strokeStyle = "rgba(90,110,70,.55)"; p.lineWidth = 1; p.beginPath(); p.moveTo(x, prof(x) + 1); p.lineTo(x + rnd(-2, 2), prof(x) - rnd(2, 6) * k); p.stroke(); }
    p.strokeStyle = "rgba(170,190,240,.35)"; p.lineWidth = 1.2; p.beginPath(); for (let x = x0; x <= W; x += 3) x === x0 ? p.moveTo(x, Math.min(orizz + 22, prof(x))) : p.lineTo(x, Math.min(orizz + 22, prof(x))); p.stroke();
    /* scogli in acqua ai piedi del promontorio */
    const scogli = [[x0 - 30 * k, 16], [x0 + 10 * k, 22], [x0 + 60 * k, 12], [fx - 40 * k, 0]].filter(([x]) => x > 0);
    scogli.forEach(([x, r]) => { if (!r) return; r *= k; p.fillStyle = "#0b1024"; p.beginPath(); p.moveTo(x - r * 1.4, orizz + 18); p.quadraticCurveTo(x - r, orizz + 18 - r * 1.3, x, orizz + 18 - r); p.quadraticCurveTo(x + r, orizz + 18 - r * 1.2, x + r * 1.5, orizz + 18); p.fill();
      p.strokeStyle = "rgba(170,190,240,.3)"; p.beginPath(); p.moveTo(x - r, orizz + 18 - r * 0.8); p.quadraticCurveTo(x - r * 0.4, orizz + 18 - r * 1.2, x + r * 0.2, orizz + 18 - r); p.stroke(); });
    /* recinto e sentiero */
    p.strokeStyle = "rgba(200,190,170,.35)"; p.lineWidth = 1; for (let x = fx - 110 * k; x < fx + 150 * k; x += 12 * k) { p.beginPath(); p.moveTo(x, prof(x)); p.lineTo(x, prof(x) - 8 * k); p.stroke(); }
    p.beginPath(); p.moveTo(fx - 110 * k, prof(fx - 110 * k) - 6 * k); for (let x = fx - 110 * k; x < fx + 150 * k; x += 6) p.lineTo(x, prof(x) - 6 * k); p.stroke();
    /* casa del guardiano */
    const hx = fx + 40 * k, hw = 90 * k, hh = 42 * k, hy = cima;
    p.fillStyle = "#cfcbc0"; p.fillRect(hx, hy - hh, hw, hh); p.fillStyle = "#a9a59b"; p.fillRect(hx + hw * 0.7, hy - hh, hw * 0.3, hh);
    p.fillStyle = "#4b2a28"; p.beginPath(); p.moveTo(hx - 6 * k, hy - hh); p.lineTo(hx + hw * 0.5, hy - hh - 26 * k); p.lineTo(hx + hw + 6 * k, hy - hh); p.fill();
    p.fillStyle = "#3a3f4c"; p.fillRect(hx + hw * 0.66, hy - hh - 30 * k, 9 * k, 16 * k);
    const finH = [[0.12, 0.35], [0.38, 0.35]]; finH.forEach(([u, v]) => { p.fillStyle = "#ffcf73"; p.fillRect(hx + hw * u, hy - hh + hh * v, 14 * k, 14 * k); p.strokeStyle = "#5a4a30"; p.lineWidth = 1; p.strokeRect(hx + hw * u, hy - hh + hh * v, 14 * k, 14 * k); p.beginPath(); p.moveTo(hx + hw * u + 7 * k, hy - hh + hh * v); p.lineTo(hx + hw * u + 7 * k, hy - hh + hh * v + 14 * k); p.moveTo(hx + hw * u, hy - hh + hh * v + 7 * k); p.lineTo(hx + hw * u + 14 * k, hy - hh + hh * v + 7 * k); p.stroke(); });
    p.fillStyle = "#3e4a5e"; p.fillRect(hx + hw * 0.76, hy - 22 * k, 11 * k, 22 * k);
    g = p.createRadialGradient(hx + hw * 0.3, hy - hh * 0.4, 2, hx + hw * 0.3, hy - hh * 0.4, 50 * k); g.addColorStop(0, "rgba(255,200,110,.25)"); g.addColorStop(1, "rgba(255,200,110,0)"); p.fillStyle = g; p.beginPath(); p.arc(hx + hw * 0.3, hy - hh * 0.4, 50 * k, 0, 7); p.fill();
    const comignolo = { x: hx + hw * 0.66 + 4.5 * k, y: hy - hh - 30 * k };
    /* torre del faro: tronco di cono con strisce, ombreggiatura cilindrica, finestrelle e porta */
    const tb = cima + 2, tt = tb - fh, wb = 26 * k, wt = 17 * k, wAt = y => wt + (wb - wt) * (y - tt) / (tb - tt);
    p.fillStyle = "#545a6b"; p.fillRect(fx - wb - 8 * k, tb - 8 * k, (wb + 8 * k) * 2, 10 * k);
    p.save(); p.beginPath(); p.moveTo(fx - wb, tb - 8 * k); p.lineTo(fx - wt, tt); p.lineTo(fx + wt, tt); p.lineTo(fx + wb, tb - 8 * k); p.closePath(); p.clip();
    const strisce = 5; for (let i = 0; i < strisce; i++) { p.fillStyle = i % 2 ? "#a3302c" : "#dcd8cc"; p.fillRect(fx - wb, tt + i * (tb - tt) / strisce, wb * 2, (tb - tt) / strisce + 1); }
    g = p.createLinearGradient(fx - wb, 0, fx + wb, 0); g.addColorStop(0, "rgba(150,170,230,.25)"); g.addColorStop(0.3, "rgba(0,0,0,0)"); g.addColorStop(0.65, "rgba(0,0,20,.35)"); g.addColorStop(1, "rgba(0,0,20,.7)"); p.fillStyle = g; p.fillRect(fx - wb, tt, wb * 2, tb - tt);
    p.restore();
    [0.22, 0.45, 0.68].forEach(f => { const y = tt + f * (tb - tt); p.fillStyle = "#ffd27a"; p.fillRect(fx - 2.5 * k, y, 5 * k, 9 * k); p.fillStyle = "#3a3020"; p.fillRect(fx - 3.5 * k, y - 1.5 * k, 7 * k, 1.5 * k); });
    p.fillStyle = "#2d3445"; p.beginPath(); p.moveTo(fx - 6 * k, tb - 8 * k); p.lineTo(fx - 6 * k, tb - 24 * k); p.arc(fx, tb - 24 * k, 6 * k, Math.PI, 0); p.lineTo(fx + 6 * k, tb - 8 * k); p.fill();
    /* galleria con ringhiera */
    const gy = tt; p.fillStyle = "#2a2f3c"; p.fillRect(fx - wt - 10 * k, gy - 4 * k, (wt + 10 * k) * 2, 5 * k);
    p.strokeStyle = "#3b4152"; p.lineWidth = 1; p.beginPath(); p.moveTo(fx - wt - 10 * k, gy - 14 * k); p.lineTo(fx + wt + 10 * k, gy - 14 * k); for (let x = fx - wt - 10 * k; x <= fx + wt + 10 * k; x += 4 * k) { p.moveTo(x, gy - 4 * k); p.lineTo(x, gy - 14 * k); } p.stroke();
    for (let x = fx - wt - 6 * k; x < fx + wt + 6 * k; x += 7 * k) { p.fillStyle = "#2a2f3c"; p.beginPath(); p.moveTo(x, gy + 1 * k); p.lineTo(x + 3 * k, gy + 7 * k); p.lineTo(x + 6 * k, gy + 1 * k); p.fill(); }
    const lan = { x: fx, y: gy - 14 * k - 14 * k, w: wt * 0.85, h: 24 * k };
    /* cupola di rame con ventilatore e parafulmine (sopra la lanterna, disegnata dopo) */
    const cup = (ctx) => { const cy = lan.y - lan.h / 2; ctx.fillStyle = "#1f3a36"; ctx.beginPath(); ctx.moveTo(fx - lan.w - 4 * k, cy); ctx.quadraticCurveTo(fx - lan.w, cy - 16 * k, fx, cy - 18 * k); ctx.quadraticCurveTo(fx + lan.w, cy - 16 * k, fx + lan.w + 4 * k, cy); ctx.fill();
      ctx.strokeStyle = "rgba(120,170,150,.5)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(fx - lan.w * 0.6, cy - 6 * k); ctx.quadraticCurveTo(fx - lan.w * 0.3, cy - 14 * k, fx, cy - 17 * k); ctx.stroke();
      ctx.fillStyle = "#1f3a36"; ctx.beginPath(); ctx.arc(fx, cy - 20 * k, 3.5 * k, 0, 7); ctx.fill(); ctx.strokeStyle = "#3c4456"; ctx.beginPath(); ctx.moveTo(fx, cy - 23 * k); ctx.lineTo(fx, cy - 36 * k); ctx.stroke(); };

    /* ---------- elementi mobili ---------- */
    const ny0 = my + 70, ny1 = Math.max(my + 90, orizz * 0.6), nuvole = Array.from({ length: piccolo ? 2 : 4 }, () => ({ x: rnd(0, W), y: rnd(ny0, ny1), s: rnd(0.7, 1.2), v: rnd(4, 8) }));
    const navi = [
      { x: rnd(0, W), y: orizz - 1, s: 0.55 * k, v: 4, tipo: "mercantile", dir: 1 },
      { x: rnd(0, W), y: orizz + (H - orizz) * 0.18, s: 0.8 * k, v: 7, tipo: "traghetto", dir: -1 },
      { x: rnd(0, W * 0.5), y: orizz + (H - orizz) * 0.42, s: 1 * k, v: 6, tipo: "peschereccio", dir: 1 }
    ];
    const boa = { x: W * (piccolo ? 0.38 : 0.5), y: orizz + (H - orizz) * 0.68 };
    const fumo = [];
    function fanali(ctx, x, y, dir, s, t) { /* fanale di testa bianco, rosso a sinistra, verde a dritta */
      const L = (cx, cy, col, r) => { const gl = ctx.createRadialGradient(cx, cy, 0, cx, cy, r * 4); gl.addColorStop(0, col); gl.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(cx, cy, r * 4, 0, 7); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(cx, cy, r * 0.6, 0, 7); ctx.fill(); };
      L(x + dir * 10 * s, y - 26 * s, "rgba(255,255,230,.9)", 2.2); L(x + dir * 24 * s, y - 8 * s, dir > 0 ? "rgba(60,255,120,.9)" : "rgba(255,60,60,.9)", 1.8); void t;
    }
    function nave(ctx, n, t) {
      const { x, s, dir } = n, y = n.y + Math.sin(t * 1.1 + x * 0.01) * 0.8 * s;
      ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s);
      ctx.fillStyle = "#0a1020";
      if (n.tipo === "mercantile") {
        ctx.beginPath(); ctx.moveTo(-70, -8); ctx.lineTo(70, -8); ctx.lineTo(62, 2); ctx.lineTo(-66, 2); ctx.fill(); ctx.fillRect(-60, -14, 30, 6); ctx.fillRect(-58, -26, 18, 12); ctx.fillRect(-54, -34, 6, 8);
        for (let i = 0; i < 6; i++) ctx.fillRect(-24 + i * 14, -15, 12, 7);
        ctx.fillStyle = "#ffd27a"; for (let i = 0; i < 4; i++) ctx.fillRect(-56 + i * 4, -22, 2, 2);
      } else if (n.tipo === "traghetto") {
        ctx.beginPath(); ctx.moveTo(-80, -10); ctx.lineTo(76, -10); ctx.quadraticCurveTo(84, 0, 70, 4); ctx.lineTo(-74, 4); ctx.fill(); ctx.fillRect(-64, -24, 120, 14); ctx.fillRect(-40, -34, 76, 10); ctx.fillRect(4, -44, 10, 10);
        ctx.fillStyle = "#ffe0a0"; for (let r = 0; r < 2; r++) for (let i = 0; i < 18; i++) if ((i * 7 + r * 3) % 5) ctx.fillRect(-60 + i * 6.5, -21 + r * 7 - (r ? 0 : 0), 3.5, 3);
        for (let i = 0; i < 10; i++) ctx.fillRect(-36 + i * 7, -31, 3.5, 3);
      } else {
        ctx.beginPath(); ctx.moveTo(-26, -6); ctx.lineTo(28, -8); ctx.quadraticCurveTo(30, 2, 20, 4); ctx.lineTo(-22, 4); ctx.fill(); ctx.fillRect(-6, -20, 14, 13); ctx.strokeStyle = "#0a1020"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(14, -8); ctx.lineTo(14, -34); ctx.moveTo(14, -30); ctx.lineTo(-20, -8); ctx.stroke();
        ctx.fillStyle = "#ffd27a"; ctx.fillRect(-3, -17, 4, 4); ctx.fillRect(3, -17, 3, 4);
      }
      ctx.restore();
      if (n.tipo === "peschereccio") { /* lampara: luce forte verso l'acqua */
        const lx = x - dir * 10 * s, ly = y - 10 * s, gl = ctx.createRadialGradient(lx, ly, 0, lx, ly, 40 * s); gl.addColorStop(0, "rgba(255,240,200,.7)"); gl.addColorStop(1, "rgba(255,240,200,0)"); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(lx, ly, 40 * s, 0, 7); ctx.fill();
        ctx.fillStyle = "rgba(255,240,200,.25)"; for (let i = 0; i < 6; i++) { const w = (18 - i * 2) * s + Math.sin(t * 3 + i) * 3; ctx.fillRect(lx - w / 2, y + 5 + i * 4 * s, w, 1.5); }
        const tx = x + dir * 14 * s, ty = y - 34 * s, gt = ctx.createRadialGradient(tx, ty, 0, tx, ty, 8); gt.addColorStop(0, "rgba(255,255,230,.9)"); gt.addColorStop(1, "rgba(255,255,230,0)"); ctx.fillStyle = gt; ctx.beginPath(); ctx.arc(tx, ty, 8, 0, 7); ctx.fill();
      } else fanali(ctx, x, y, dir, s, t);
    }

    return {
      scura: true,
      disegna(ctx, t, dt) {
        ctx.drawImage(cielo, 0, 0, W, H);
        /* stelle che brillano */
        for (let i = 0; i < 40; i++) { const x = (i * 263) % W, y = ((i * 131) % 100) / 100 * orizz * 0.8, a = 0.3 + 0.6 * Math.max(0, Math.sin(t * 1.3 + i * 2.7)); ctx.fillStyle = `rgba(255,255,240,${a})`; ctx.beginPath(); ctx.arc(x, y, 1.2, 0, 7); ctx.fill(); }
        /* luna */
        const gm = ctx.createRadialGradient(mx, my, 10, mx, my, 120); gm.addColorStop(0, "rgba(255,250,225,.28)"); gm.addColorStop(1, "rgba(255,250,225,0)"); ctx.fillStyle = gm; ctx.beginPath(); ctx.arc(mx, my, 120, 0, 7); ctx.fill();
        falce(ctx, mx, my, 26, 10, -6, 23, "rgba(255,250,225,.95)");
        /* nuvole scure col bordo illuminato dalla luna (non si sovrappongono) */
        muoviNuvole(nuvole, dt, W, ny0, ny1, 60, 24);
        const sb = [[0, 0, 22], [-30, 6, 16], [30, 6, 18], [10, -10, 18], [-14, -6, 14], [-50, 10, 10], [50, 10, 11]];
        ctx.fillStyle = "rgba(150,170,220,.35)"; ctx.beginPath(); nuvole.forEach(n => sb.forEach(([dx, dy, r]) => { const R = r * n.s; ctx.moveTo(n.x + dx * n.s + R, n.y + dy * n.s - 2); ctx.arc(n.x + dx * n.s, n.y + dy * n.s - 2, R, 0, 7); })); ctx.fill();
        ctx.fillStyle = "#16224a"; ctx.beginPath(); nuvole.forEach(n => sb.forEach(([dx, dy, r]) => { const R = r * n.s; ctx.moveTo(n.x + dx * n.s + R, n.y + dy * n.s + 1); ctx.arc(n.x + dx * n.s, n.y + dy * n.s + 1, R, 0, 7); })); ctx.fill();
        /* mare con le onde che scorrono e il riflesso della luna */
        ctx.drawImage(mare, 0, 0, W, H);
        const dx = (t * 5) % W; ctx.save(); ctx.beginPath(); ctx.rect(0, orizz, W, H - orizz); ctx.clip(); ctx.drawImage(onde, -dx, 0, W, H); ctx.drawImage(onde, W - dx, 0, W, H); ctx.restore();
        for (let i = 0; i < 22; i++) { const f = i / 22, y = orizz + 4 + f * (H - orizz) * 0.9, w = (8 + f * 70) * (0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i * 1.9))); ctx.fillStyle = `rgba(255,250,225,${0.45 - f * 0.3})`; ctx.fillRect(mx - w / 2 + Math.sin(t * 0.8 + i * 2.3) * 6 * f, y, w, 1 + f * 1.5); }
        /* fascio del faro: ruota; quando punta verso di noi la lanterna lampeggia e il mare si illumina */
        const a = t * 0.8, sc = Math.cos(a), verso = Math.sin(a), lungo = Math.max(W, H) * 1.3;
        const lampo = Math.pow(Math.max(0, verso), 8);
        /* fascio orizzontale come prima, ma senza scatti: quando cambia lato (cos a = 0) si accorcia fino a zero
           e sfuma, poi rinasce dall'altra parte; l'apertura si allarga mentre si accorcia (effetto prospettico) */
        const vis = Math.abs(sc), sf = Math.min(1, vis / 0.3), dol = sf * sf * (3 - 2 * sf);
        if (vis > 0.005) {
          ctx.save(); ctx.translate(lan.x, lan.y); const dir = sc >= 0 ? 0 : Math.PI, ap = 0.07 + 0.25 * (1 - vis), R = lungo * vis + 18 * k;
          const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, R); gr.addColorStop(0, `rgba(255,240,190,${0.5 * Math.max(vis, 0.12) * dol})`); gr.addColorStop(0.5, `rgba(255,240,190,${0.15 * Math.max(vis, 0.12) * dol})`); gr.addColorStop(1, "rgba(255,240,190,0)");
          ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R, dir - ap, dir + ap); ctx.closePath(); ctx.fill(); ctx.restore();
        }
        if (lampo > 0.01) { ctx.fillStyle = `rgba(255,240,190,${0.18 * lampo})`; for (let i = 0; i < 16; i++) { const f = i / 16, y = orizz + 3 + f * (H - orizz), w = (20 + f * 120); ctx.fillRect(lan.x - w / 2, y, w, 1.5 + f * 2); } }
        /* navi con i fanali, peschereccio con la lampara */
        navi.forEach(n => { n.x += n.dir * n.v * dt; if (n.x > W + 100) n.x = -100; if (n.x < -100) n.x = W + 100; nave(ctx, n, t); });
        /* boa che dondola e lampeggia */
        const by = boa.y + Math.sin(t * 1.6) * 2, bt = Math.sin(t * 1.6) * 0.12; ctx.save(); ctx.translate(boa.x, by); ctx.rotate(bt);
        ctx.fillStyle = "#3a1414"; ctx.beginPath(); ctx.moveTo(-7 * k, 0); ctx.lineTo(-4 * k, -18 * k); ctx.lineTo(4 * k, -18 * k); ctx.lineTo(7 * k, 0); ctx.fill(); ctx.fillStyle = "#14202a"; ctx.fillRect(-1, -26 * k, 2, 8 * k); ctx.restore();
        if ((t % 3) < 0.5) { const gl = ctx.createRadialGradient(boa.x, by - 27 * k, 0, boa.x, by - 27 * k, 18); gl.addColorStop(0, "rgba(255,70,60,1)"); gl.addColorStop(1, "rgba(255,70,60,0)"); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(boa.x, by - 27 * k, 18, 0, 7); ctx.fill(); ctx.fillStyle = "rgba(255,70,60,.3)"; ctx.fillRect(boa.x - 3, by + 4, 6, 14); }
        ctx.strokeStyle = "rgba(150,180,230,.4)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(boa.x, by + 1, 11 * k, 2.5, 0, 0, 7); ctx.stroke();
        /* promontorio, casa e faro */
        ctx.drawImage(terra, 0, 0, W, H);
        /* fumo dal camino */
        if (Math.random() < dt * 3) fumo.push({ x: comignolo.x, y: comignolo.y, r: 3 * k, a: 0.35 });
        for (let i = fumo.length - 1; i >= 0; i--) { const f = fumo[i]; f.y -= 10 * k * dt; f.x += 6 * k * dt; f.r += 4 * k * dt; f.a -= 0.06 * dt; if (f.a <= 0) { fumo.splice(i, 1); continue; } ctx.fillStyle = `rgba(150,160,190,${f.a})`; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill(); }
        /* lanterna: vetri, montanti, lente che gira */
        const L = lan, gl0 = ctx.createRadialGradient(L.x, L.y, 2, L.x, L.y, 70 * k + lampo * 160 * k); gl0.addColorStop(0, `rgba(255,236,170,${0.55 + 0.45 * lampo})`); gl0.addColorStop(1, "rgba(255,236,170,0)"); ctx.fillStyle = gl0; ctx.beginPath(); ctx.arc(L.x, L.y, 70 * k + lampo * 160 * k, 0, 7); ctx.fill();
        ctx.fillStyle = "#2a2f3c"; ctx.fillRect(L.x - L.w - 2 * k, L.y + L.h / 2, (L.w + 2 * k) * 2, 4 * k);
        ctx.fillStyle = `rgba(255,236,170,${0.85 + 0.15 * lampo})`; ctx.fillRect(L.x - L.w, L.y - L.h / 2, L.w * 2, L.h);
        const lx = L.x + Math.sin(a) * L.w * 0.5; ctx.fillStyle = "#fffdf2"; ctx.beginPath(); ctx.ellipse(lx, L.y, L.w * 0.35 * (0.4 + 0.6 * Math.abs(Math.sin(a))), L.h * 0.38, 0, 0, 7); ctx.fill();
        ctx.strokeStyle = "#2a2f3c"; ctx.lineWidth = 1.4; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(L.x + i * L.w * 0.66, L.y - L.h / 2); ctx.lineTo(L.x + i * L.w * 0.66, L.y + L.h / 2); ctx.stroke(); }
        ctx.beginPath(); ctx.moveTo(L.x - L.w, L.y); ctx.lineTo(L.x + L.w, L.y); ctx.stroke();
        cup(ctx);
        /* onde che si infrangono sugli scogli: schiuma che sale e ricade (spruzzo sfumato) e orlo di schiuma alla base */
        scogli.forEach(([x, r], i) => { if (!r) return; const R = r * k, f = (t * 0.45 + i * 0.37) % 1, sl = Math.sin(Math.PI * f), cy = orizz + 18 - R * 0.9 - sl * R * 1.2;
          const gs = ctx.createRadialGradient(x, cy, 0, x, cy, R * (0.8 + f * 1.4)); gs.addColorStop(0, `rgba(225,235,255,${0.55 * sl})`); gs.addColorStop(1, "rgba(225,235,255,0)");
          ctx.fillStyle = gs; ctx.beginPath(); ctx.ellipse(x, cy, R * (0.8 + f * 1.4), R * (0.5 + f * 0.8), 0, 0, 7); ctx.fill();
          ctx.strokeStyle = `rgba(220,232,255,${0.35 + 0.3 * sl})`; ctx.lineWidth = 2; ctx.beginPath(); for (let j = 0; j <= 16; j++) { const u = j / 16, xx = x - R * 1.6 + u * R * 3.2, yy = orizz + 18 - Math.sin(Math.PI * u) * (2 + sl * 3) + Math.sin(u * 20 + t * 4) * 0.8; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); });
      }
    };
  }
  /* ------------------------------------------------------------------ */
  /* SEGNI FLUTTUANTI (copertina, pagine dei docenti e delle discipline, pulsanti): salgono lentamente;
     se si urtano cambiano un po' velocità e direzione, ma non si sovrappongono mai */
  const immaginiIcone = {};
  function immagineIcona(nome, col) {
    const k = nome + col; if (immaginiIcone[k]) return immaginiIcone[k];
    const img = new Image(); img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96" fill="none" stroke="${col}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${(window.TEMI.SVG || {})[nome] || ""}</svg>`.replace(/currentColor/g, col));
    return (immaginiIcone[k] = img);
  }
  function segni(W, H, opt) {
    const T = window.TEMI.dati(opt.tema), mini = opt.mini, alfa = mini ? 0.22 : opt.tema === "neutro" ? 0.17 : 0.2;
    const misura = nuovaTela().getContext("2d");
    const n = Math.min(opt.quanti, Math.round(W * H / (mini ? 2600 : 7000)));
    const corpi = [];
    const L = T.segni.length, mcd = (a, b) => b ? mcd(b, a % b) : a, passo = [7, 5, 11, 3, 13, 1].find(x => mcd(x, L) === 1);
    for (let i = 0; i < n; i++) {
      const s = T.segni[(i * passo) % L], icona = s[0] === "@";
      const base = mini ? 11 + ((i * 7) % 5) * 3 : 16 + ((i * 7) % 6) * 6, fs = !icona && s.length > 3 ? base * 0.6 : base;
      let hw, hh; if (icona) { hw = hh = fs * 0.8 + 2; } else { misura.font = `${fs}px ${SERIF}`; hw = misura.measureText(s).width / 2 + 3; hh = fs * 0.5 + 2; }
      const v = -(mini ? rnd(10, 20) : rnd(12, 28));
      corpi.push({ f: "r", s, icona, fs, hw, hh, x: rnd(hw, W - hw), y: rnd(0, H), vx: rnd(-6, 6), vy: v, v, dx: rnd(-6, 6), rot: rnd(-0.25, 0.25), m: fs });
    }
    separa(corpi, 120);
    return {
      disegna(ctx, t, dt) {
        const col = mini && opt.el && opt.el.parentElement && opt.el.parentElement.matches(":hover") ? "#ffffff" : T.colore;
        corpi.forEach(c => { c.vx += (c.dx - c.vx) * Math.min(1, dt * 0.5); c.vy += (c.v - c.vy) * Math.min(1, dt * 0.5); c.x += c.vx * dt; c.y += c.vy * dt;
          if (c.x < c.hw) { c.x = c.hw; c.vx = Math.abs(c.vx); c.dx = Math.abs(c.dx); } if (c.x > W - c.hw) { c.x = W - c.hw; c.vx = -Math.abs(c.vx); c.dx = -Math.abs(c.dx); } });
        separa(corpi, 2);
        corpi.forEach(c => { if (c.y + c.hh < -4) { c.y = H + c.hh + rnd(0, 40); c.x = rnd(c.hw, W - c.hw); c.vy = c.v; } });
        ctx.save(); ctx.globalAlpha = col === "#ffffff" ? 0.3 : alfa; ctx.fillStyle = col; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        corpi.forEach(c => {
          ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.rot + Math.sin(t * 0.4 + c.fs) * 0.08);
          if (c.icona) { const img = immagineIcona(c.s.slice(1), col); if (img.complete) ctx.drawImage(img, -c.hw + 2, -c.hh + 2, (c.hw - 2) * 2, (c.hh - 2) * 2); }
          else { ctx.font = `${c.fs}px ${SERIF}`; ctx.fillText(c.s, 0, 1); }
          ctx.restore();
        });
        ctx.restore();
      }
    };
  }

  /* ---------- giorno o notte: dalle 7 alle 19 è giorno. Per provare: ?ora=giorno oppure ?ora=notte nell'indirizzo ---------- */
  function eNotte() { if (window.ORA_SFONDI) return window.ORA_SFONDI === "notte"; const q = new URLSearchParams(location.search).get("ora"); if (q === "notte") return true; if (q === "giorno") return false; const h = new Date().getHours(); return h >= 19 || h < 7; }
  const SCENE = {
    scientifico: (W, H, n, Z) => n ? spazio3D(W, H, Z) : scientifico3D(W, H, Z),
    "scienze-applicate": (W, H, n, Z) => n ? mondo3D(W, H, Z) : scheda3D(W, H, Z),
    tred: (W, H, n, Z) => tred3D(W, H, Z, n),
    linguistico: (W, H, n, Z) => linguistico3D(W, H, Z, n),
    classico: (W, H, n, Z) => classico3D(W, H, Z, n),
    artistico: (W, H, n, Z) => artistico3D(W, H, Z, n),
    trasporti: (W, H, n, Z) => trasporti3D(W, H, Z, n),
    logistica: (W, H, n, Z) => logistica3D(W, H, Z, n),
    navale: (W, H, n, Z) => navale3D(W, H, Z, n),
    "navale-giorno": (W, H, n, Z) => navale3D(W, H, Z, false), "navale-faro": (W, H, n, Z) => navale3D(W, H, Z, true)
  };

  /* ---------- motore: un solo ciclo di animazione per tutte le scene attive ---------- */
  const segna = (k, v) => { if (window.TEMPI) window.TEMPI(k, v); };      // cronometro facoltativo (solo nell'anteprima)
  let SOLO_FONDO = false;      // vero per i primi fotogrammi: le scene pesanti disegnano solo ciò che è già pronto, la scheda grafica parte subito dopo
  let altaK = "", altaV = 0; const altezzaMax = () => { const k = innerWidth + "x" + screen.height; if (k === altaK && altaV >= innerHeight) return altaV; altaK = k; const p = document.createElement("div"); p.style.cssText = "position:fixed;top:0;height:100vh;height:100lvh;visibility:hidden"; document.body.appendChild(p); const h = p.offsetHeight; p.remove(); return altaV = Math.max(h, innerHeight); };
  const attive = [], ALTO = { classico: (W, H) => Math.round(EGEO[W / H < 0.8 ? "mob" : "desk"].alto * H) };      // scene che lasciano spazio in alto: la misura serve prima di crearle
  /* colore di fondo mentre la scena si prepara: giorno, notte */
  const FONDI = { scientifico: ["#e9eef8", "#05070f"], "scienze-applicate": ["#e2f1ea", "#05070c"], tred: ["linear-gradient(#6fb3e6,#d5e8ef 55%,#7fa35a)", "#0c1730"], linguistico: ["linear-gradient(#7fb4e0,#dbe8ee)", "#0f1534"], classico: ["linear-gradient(#8fbfe8,#dcebf3 50%,#2f86a8 52%,#3fa3ad)", "#0a1434"], artistico: ["#f4f0e8", "#120c1c"],
    trasporti: ["linear-gradient(#3f8bd6,#cfe3f1 45%,#8f9a6a)", "#0a1430"], logistica: ["linear-gradient(#5ea3dc,#d6e6ef 50%,#8a8f96)", "#0a1230"], navale: ["linear-gradient(#efe4c8 64%,#3f6f8c)", "linear-gradient(#060b1f,#1b2c5c 66%,#1a2238)"] };
  const fermo = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const densitaPagina = (W, H) => Math.min(window.devicePixelRatio || 1, W < 600 ? 2.2 : 3, Math.sqrt(4.6e6 / (W * H)));
  function crea(el) {
    const nome = el.dataset.scena; if (!SCENE[nome] && nome !== "segni") return; if (el.querySelector("canvas")) return;
    const cv = document.createElement("canvas"); el.appendChild(cv); const ctx = cv.getContext("2d");
    const s = { el, cv, ctx, nome, t: 0, tele: [] };
    const mini = el.classList.contains("mini"), pg = !mini && el.closest(".pagina-tema"); s.Z = { fissi: [] }; s.qual = 1;
    /* definizione piena anche sui telefoni (fino a 3), con un tetto ai pixel; se il dispositivo è lento si abbassa da sola (s.qual) */
    const densita = () => Math.max(1, densitaPagina(s.W, s.H) * s.qual);
    s.nitidezza = () => { const d = densita(); cv.width = Math.round(s.W * d); cv.height = Math.round(s.H * d); ctx.setTransform(cv.width / s.W, 0, 0, cv.height / s.H, 0, 0); return d; };
    /* titoli e riquadri della pagina: rettangoli che le scene trattano come ostacoli (sul telefono solo i titoli, perché i riquadri occupano quasi tutto) */
    s.ostacoli = () => { s.Z.fissi.length = 0; s.Z.schede = []; if (!pg) return; const o = el.getBoundingClientRect(); s.Z.basso = pg.getBoundingClientRect().bottom - o.top; const metti = (r, m) => { if (r.width && r.bottom > 0 && r.top < s.H) { const b = { f: "r", x: (r.left + r.right) / 2 - o.left, y: (r.top + r.bottom) / 2 - o.top, hw: r.width / 2 + m, hh: r.height / 2 + m, m: 1e9, vx: 0, vy: 0 }; b.x0 = b.x; b.y0 = b.y; s.Z.fissi.push(b); } };
      const testo = e => { const g = document.createRange(); g.selectNodeContents(e); return g.getBoundingClientRect(); };
      const d = pg.querySelector(".pagina-tema-dentro"); if (!d) return;
      const T = [...d.children].filter(e => e.matches("h1,.sottotitolo")).map(testo); if (T.length) metti({ left: Math.min(...T.map(r => r.left)), right: Math.max(...T.map(r => r.right)), top: Math.min(...T.map(r => r.top)), bottom: Math.max(...T.map(r => r.bottom)), width: 1, height: Math.max(...T.map(r => r.bottom)) - Math.min(...T.map(r => r.top)) }, 8);
      const b = s.Z.fissi[0]; if (b && T.length) b.hw = (Math.max(...T.map(r => r.right)) - Math.min(...T.map(r => r.left))) / 2 + 12;
      if (s.W >= 900) [...d.children].filter(e => !e.matches("h1,h2,.sottotitolo")).forEach(e => { const r = e.getBoundingClientRect(); if (r.height < s.H * 0.55) metti(r, 4); });
      else [...d.children].filter(e => !e.matches("h1,h2,.sottotitolo")).flatMap(e => e.children.length > 1 ? [...e.children] : [e]).forEach(e => { const r = e.getBoundingClientRect(); if (r.width) s.Z.schede.push({ f: "r", x: (r.left + r.right) / 2 - o.left, y: (r.top + r.bottom) / 2 - o.top, hw: r.width / 2 + 4, hh: r.height / 2 + 4 }); }); };   // schermi stretti: schede a parte, le evitano le costellazioni
    /* l'altezza è quella massima della finestra: quando la barra del browser compare o sparisce la scena non riparte */
    const altezza = altezzaMax;
    /* ogni tela creata qui dentro appartiene alla scena; rifacendola (finestra ridimensionata) quelle di prima si svuotano */
    function dim(seServe) { const q = CORRENTE, prima = s.tele, W0 = s.scena; s.tele = CORRENTE = []; let v; try { v = dim_(seServe); } finally { CORRENTE = pg ? s.tele : q; if (s.scena === W0) { s.tele = prima.concat(s.tele); if (pg) CORRENTE = s.tele; } else svuota(prima); } return v; }
    function dim_(seServe) { const W = mini ? el.clientWidth || 260 : innerWidth, H = mini ? el.clientHeight || 170 : altezza(); if (seServe === true && W === s.W && H === s.H) { s.ostacoli(); return; }
      s.W = W; s.H = H; if (!mini) cv.style.height = H + "px"; DENS = s.nitidezza(); s.ostacoli();
      s.scena = nome === "segni" ? segni(s.W, s.H, { tema: el.dataset.tema, quanti: +el.dataset.quanti || 60, mini, el }) : SCENE[nome](s.W, s.H, eNotte(), s.Z);
      if (pg) { pg.classList.toggle("scura", !!s.scena.scura); pg.style.paddingTop = s.scena.alto ? (s.scena.alto - 20) + "px" : ""; s.ostacoli(); }
      if (fermo && s.scena.pronto) { const q = s.scena; q.pronto.then(() => { if (s.scena === q) for (let k = 0; k < 40; k++) passo(s, 1 / 30); }); }   // «riduci movimento»: un solo disegno, quando le immagini sono arrivate
      return true; }
    s.dim = dim;
    /* Scena a tutta pagina: prima compaiono titolo e pulsanti, poi, senza farli aspettare, si prepara lo sfondo; quando è pronto appare sfumando.
       Colore di fondo e spazio in alto si conoscono già, così niente si sposta */
    if (pg && !fermo && SCENE[nome]) {
      pg.classList.toggle("scura", nome === "navale-faro" || (nome !== "navale-giorno" && eNotte())); if (ALTO[nome]) pg.style.paddingTop = ALTO[nome](innerWidth, altezza()) - 20 + "px"; cv.classList.add("attesa"); s.attesa = true;
      const F = FONDI[nome]; if (F) el.style.background = F[pg.classList.contains("scura") ? 1 : 0];
      requestAnimationFrame(() => setTimeout(() => preparaBasi().then(() => serveGrana(nome)).then(() => { if (!cv.isConnected) return; segna("inizio scena"); epoca++; dim(); attive.push(s); segna("scena creata");
        const mostra = () => { if (!s.attesa || !cv.isConnected) return; segna("immagini pronte"); s.attesa = false; passo(s, 1 / 60); segna("primo disegno"); requestAnimationFrame(() => requestAnimationFrame(() => { s.n = s.lento = 0; cv.classList.remove("attesa"); segna("visibile"); setTimeout(sgombra, 1200); })); };
        if (s.scena.pronto) { Promise.resolve(s.scena.pronto).then(mostra, mostra); setTimeout(mostra, 3500); } else mostra(); }), 0)); return; }
    if (pg) { epoca++; setTimeout(sgombra, 4000); } dim(); attive.push(s);
    if (fermo) { for (let k = 0; k < 240; k++) passo(s, 1 / 30, k === 239); }
  }
  function passo(s, dt, disegna) {
    s.t += dt; const { ctx, W, H } = s; ctx.clearRect(0, 0, W, H);
    const q = CORRENTE; CORRENTE = s.tele; SOLO_FONDO = s.solo > 0 && s.solo-- > 0; try { s.scena.disegna(ctx, s.t, dt); } catch (e) { console.warn("scena", s.nome, e); s.rotta = true; } SOLO_FONDO = false; CORRENTE = q;
    void disegna; if (window.TEMPI && s.Z && !s.attesa) segna("fotogramma", s);
  }
  /* dispositivo lento: se per due secondi i fotogrammi sono pochi, la definizione scende di un gradino */
  function controlla(s, dt) { s.n = (s.n || 0) + 1; s.lento = (s.lento || 0) + dt; if (s.lento < 2) return; if (s.lento / s.n > 0.03 && s.t > 3 && s.qual > 0.45) { s.qual *= 0.75; s.nitidezza(); passo(s, 0); } s.n = s.lento = 0; }
  let ultimo = 0;
  function ciclo(ora) {
    const dt = Math.min(0.05, (ora - ultimo) / 1000 || 0.016); ultimo = ora;
    for (let i = attive.length - 1; i >= 0; i--) { const s = attive[i]; if (!s.cv.isConnected || s.rotta) { attive.splice(i, 1); if (!s.cv.isConnected) { if (CORRENTE === s.tele) CORRENTE = null; svuota(s.tele); svuota([s.cv]); } continue; } if (window.SOSTA || s.ferma) continue; if (!fermo && !s.attesa) { passo(s, dt, true); controlla(s, dt); } }
    requestAnimationFrame(ciclo);
  }
  requestAnimationFrame(ciclo);
  let timer; window.addEventListener("resize", () => { clearTimeout(timer); timer = setTimeout(() => attive.forEach(s => { if (s.dim(true) && fermo) for (let k = 0; k < 240; k++) passo(s, 1 / 30); }), 200); });
  let scorre = 0; window.addEventListener("scroll", () => { if (!scorre) scorre = requestAnimationFrame(() => { scorre = 0; attive.forEach(s => s.ostacoli()); }); }, { passive: true });
  if (document.fonts) document.fonts.ready.then(() => attive.forEach(s => s.ostacoli()));
  window.SCENE = { memoria: () => ({ immagini: Object.keys(IMMAGINI).length, programmi: Object.keys(SCHEDE).length, scene: attive.length, tele: attive.reduce((a, s) => a + s.tele.length, 0), mb: Math.round(attive.reduce((a, s) => a + s.tele.reduce((b, c) => b + c.width * c.height * 4, s.cv.width * s.cv.height * 4), 0) / 1e6) }), anticipa, ferma: sez => attive.forEach(s => { if (sez.contains(s.el)) s.ferma = true; }), avvia: radice => preparaBasi() && radice.querySelectorAll(".sfondo-tema[data-scena]").forEach(crea), esiste: n => !!SCENE[n], ostacoli: () => attive.forEach(s => s.ostacoli()) };
})();

