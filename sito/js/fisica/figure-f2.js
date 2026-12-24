/* FISICA, CAPITOLO 2 — illustrazioni delle curiosità e animazioni (originali). */
(function () {
  const { C, S, T, num, fis, ill, tx, svg, cursore, bottone, comandi, lettura, caso, gauss } = window.FIS, I = window.ILLUSTRAZIONI, ANIM = window.ANIM;
  I.f2_neutrini = ill("f2", "neutrini", `<rect width="160" height="120" fill="#dfeef8"/><path d="M0 52 L30 26 L46 42 L70 14 L98 46 L124 30 L160 54 V120 H0 Z" fill="#8a7a62"/><path d="M62 22 L70 14 L79 24 Z M24 31 L30 26 L35 31 Z" fill="#fff"/>
    <path d="M14 70 L146 88" stroke="#ffd257" stroke-width="2.4" stroke-dasharray="6 4"/><circle cx="14" cy="70" r="6" fill="#fff" stroke="${C.K}" stroke-width="2"/><rect x="140" y="80" width="15" height="15" fill="#fff" stroke="${C.K}" stroke-width="2"/>
    <rect x="34" y="92" width="34" height="14" rx="3" fill="${C.K}"/><rect x="76" y="92" width="22" height="14" rx="3" fill="${C.G}"/><path d="M4 99 H34 M98 99 q20 0 24 14" stroke="${C.A}" stroke-width="4" fill="none"/><path d="M70 90 l4 -6 M72 108 l4 6" stroke="#ffd257" stroke-width="2"/>`);
  I.f2_nuoto = ill("f2", "nuoto", `<rect width="160" height="120" fill="#7fbfe0"/><path d="M0 60 H160" stroke="#fff" stroke-width="4" stroke-dasharray="9 5"/><rect x="146" width="14" height="120" fill="#e4e7ec"/>
    ${[30, 90].map((y, i) => `<g transform="translate(${i} ${y})"><circle cx="112" cy="0" r="8" fill="${i ? C.V : C.A}"/><path d="M104 2 Q80 12 56 4" stroke="#f0c9a4" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M116 -4 Q128 -12 142 -2" stroke="#f0c9a4" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M50 6 q-8 -6 -16 0 q-8 6 -16 0" stroke="#fff" stroke-width="2.5" fill="none"/></g>`).join("")}
    <rect x="8" y="48" width="66" height="22" rx="3" fill="${C.K}"/>${tx(41, 64, "21,98", 15, "#a8f0b8")}`);
  I.f2_everest = ill("f2", "everest", `<rect width="160" height="120" fill="#cfe3f7"/><path d="M0 120 L38 66 L56 82 L92 22 L122 68 L134 56 L160 90 V120 Z" fill="#6f7f8f"/><path d="M92 22 L76 49 L86 46 L93 54 L102 45 L109 48 Z M38 66 L29 79 L38 76 L46 74 Z" fill="#fff"/>
    <rect x="26" y="92" width="108" height="22" fill="#fff" stroke="${C.K}" stroke-width="1.4"/><text x="80" y="109" font-size="15" font-weight="700" text-anchor="middle" font-family="Inter, Arial, sans-serif" fill="${C.K}">29 00<tspan fill="${C.A}">2</tspan> piedi</text>`);
  I.f2_keplero = ill("f2", "keplero", `<rect width="160" height="120" fill="#1b2546"/>${[[12, 14], [40, 100], [146, 20], [150, 98], [22, 60], [138, 58]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.3" fill="#fff"/>`).join("")}
    <circle cx="80" cy="60" r="46" fill="none" stroke="#9aa0a8" stroke-width="1.4" stroke-dasharray="4 4"/><ellipse cx="80" cy="60" rx="50" ry="38" fill="none" stroke="#ffd257" stroke-width="2"/><circle cx="68" cy="60" r="8" fill="#ffb02e"/>
    ${[0, 50, 100, 160, 215, 280, 325].map(a => `<circle cx="${(80 + 50 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(60 + 38 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="3.4" fill="#ef7d4a" stroke="#fff"/>`).join("")}`);
  I.f2_galton = ill("f2", "galton", `<rect width="160" height="120" fill="#e9f2ea"/><rect x="26" y="6" width="108" height="108" rx="3" fill="#fff" stroke="${C.K}" stroke-width="2"/>${[0, 1, 2, 3, 4, 5].map(r => Array.from({ length: r + 3 }, (_, k) => `<circle cx="${80 + (k - (r + 2) / 2) * 11}" cy="${22 + r * 8}" r="1.9" fill="${C.G}"/>`).join("")).join("")}
    ${[1, 3, 7, 12, 14, 12, 7, 3, 1].map((h, i) => `<rect x="${31 + i * 11}" y="${112 - h * 2.9}" width="10" height="${h * 2.9}" fill="${C.V}" opacity=".8"/>`).join("")}<circle cx="80" cy="12" r="3.2" fill="${C.A}"/><circle cx="86" cy="42" r="3.2" fill="${C.A}"/>`);

  /* 1 — errore sistematico ed errori casuali */
  ANIM.f2_bersaglio = function (el) {
    const g = svg(el, 760, 300, "anim-f2-bersaglio"), cx = 180, cy = 150;
    [130, 98, 66, 34].forEach((r, i) => S("circle", { cx, cy, r, fill: i === 3 ? C.V : i % 2 ? "#fff" : C.VC, stroke: C.V, "stroke-width": 1.5 }, g));
    const r = caso(2027), P = Array.from({ length: 20 }, () => [gauss(r), gauss(r)]); const mx = P.reduce((a, p) => a + p[0], 0) / 20, my = P.reduce((a, p) => a + p[1], 0) / 20; P.forEach(p => { p[0] -= mx; p[1] -= my; });
    const pt = P.map(() => S("circle", { r: 5, fill: C.A, stroke: "#fff", "stroke-width": 1.2 }, g)), m = S("path", { stroke: C.K, "stroke-width": 3.5 }, g);
    const t1 = T(g, 370, 90, "", 19, C.K, "start"), t2 = T(g, 370, 126, "", 19, C.K, "start"), t3 = T(g, 370, 176, "", 22, C.V, "start"); T(g, 370, 218, "La croce nera è la media dei venti colpi.", 15, C.K, "start");
    const com = comandi(el), a = cursore(com, "Errore sistematico", 0, 80, 5, 45), b = cursore(com, "Errori casuali", 2, 32, 2, 8), lett = lettura(el);
    function posa() {
      const x = +a.value, d = +b.value, dx = x * .85, dy = -x * .53; P.forEach((p, i) => { pt[i].setAttribute("cx", cx + dx + p[0] * d); pt[i].setAttribute("cy", cy + dy + p[1] * d); });
      m.setAttribute("d", `M${cx + dx - 9} ${cy + dy} h18 M${cx + dx} ${cy + dy - 9} v18`); const acc = x <= 20, pre = d <= 12;
      t1.textContent = pre ? "Colpi vicini tra loro, misure precise" : "Colpi sparsi, misure poco precise"; t2.textContent = acc ? "Media vicina al centro, misure accurate" : "Media lontana dal centro, non accurate"; t3.textContent = acc && pre ? "Misure precise e accurate" : pre ? "Precise ma non accurate" : acc ? "Accurate ma non precise" : "Né precise né accurate";
      lett.innerHTML = x > 20 ? "L'errore sistematico sposta tutti i colpi dalla stessa parte. <b>Aumentare il numero dei colpi non avvicina la media al centro.</b>" : "Senza un errore sistematico importante gli errori casuali si compensano e <b>la media è vicina al centro</b>, anche se i colpi sono sparsi.";
      a.setAttribute("aria-valuetext", String(x)); b.setAttribute("aria-valuetext", String(d));
    }
    [a, b].forEach(z => z.addEventListener("input", posa)); posa();
  };

  /* 2 — ripetere una misura */
  ANIM.f2_misure = function (el, stampa) {
    const g = svg(el, 760, 210, "anim-f2-misure"), X = v => 60 + (v - 1.6) * 1066, d = S("g", {}, g); let r = caso(911), M = [];
    const com = comandi(el), lett = lettura(el);
    function misura(n) { for (let i = 0; i < n && M.length < 60; i++) M.push(Math.min(2.18, Math.max(1.62, Math.round((1.9 + .07 * gauss(r)) * 100) / 100))); posa(); }
    function posa() {
      d.innerHTML = ""; const n = M.length;
      if (n) { const me = M.reduce((a, b) => a + b, 0) / n, sd = Math.max((Math.max(...M) - Math.min(...M)) / 2, .01);
        S("rect", { x: X(me - sd), y: 34, width: X(me + sd) - X(me - sd), height: 116, fill: C.VC }, d); S("line", { x1: X(me), y1: 28, x2: X(me), y2: 150, stroke: C.A, "stroke-width": 2.5, "stroke-dasharray": "6 4" }, d);
        T(d, X(me), 20, "media " + fis(me, 2) + " s", 16, C.A); const c = {}; M.forEach(v => { c[v] = (c[v] || 0) + 1; S("circle", { cx: X(v), cy: 151 - 11 * c[v], r: 5, fill: C.V, stroke: "#fff", "stroke-width": 1 }, d); });
        lett.innerHTML = `${n} ${n === 1 ? "misura" : "misure"}. Ultima misura <b>${fis(M[n - 1], 2)} s</b>. Valore medio <b>${fis(me, 2)} s</b>, semidispersione <b>${fis(sd, 2)} s</b>.` + (n >= 10 ? " Aggiungendo altre misure il valore medio cambia sempre di meno." : " Le prime misure spostano molto la media.");
      } else lett.innerHTML = "Premi il pulsante per misurare il tempo di caduta.";
      S("line", { x1: 40, y1: 158, x2: 730, y2: 158, stroke: C.K, "stroke-width": 2 }, d);
      for (let k = 0; k <= 12; k++) { const v = 1.6 + k * .05; S("line", { x1: X(v), y1: 152, x2: X(v), y2: 164, stroke: C.K, "stroke-width": 1.5 }, d); if (k % 2 === 0) T(d, X(v), 184, fis(v, 1), 15); } T(d, 736, 202, "t (s)", 14, C.K, "end");
    }
    bottone(com, "Una misura", () => misura(1)); bottone(com, "Dieci misure", () => misura(10), true); bottone(com, "Ricomincia", () => { M = []; posa(); }, true);
    misura(stampa ? 12 : 1);
  };

  /* 3 — incertezza dell'area */
  ANIM.f2_area = function (el) {
    const g = svg(el, 760, 290, "anim-f2-area"), x = 50, y0 = 250, b = 240, h = 150;
    const c = S("rect", { x, y: y0 - h, width: b, height: h, fill: C.VC, stroke: C.V, "stroke-width": 2 }, g), s1 = S("rect", { fill: C.AC, stroke: C.A }, g), s2 = S("rect", { fill: C.AC, stroke: C.A }, g), an = S("rect", { fill: "#fff", stroke: C.G }, g);
    T(g, x + b / 2, y0 - h / 2 + 6, "area b · h", 18, C.V); T(g, x + b / 2, y0 + 24, "base b", 16); T(g, x - 8, y0 - h - 0 + 70, "h", 17, C.K, "end");
    const t = [0, 1, 2, 3].map(i => T(g, 400, 84 + 42 * i, "", i === 3 ? 21 : 18, i === 3 ? C.A : C.K, "start"));
    const com = comandi(el), p = cursore(com, "Errore della base (%)", 0, 20, 1, 8), q = cursore(com, "Errore dell'altezza (%)", 0, 20, 1, 5), lett = lettura(el);
    function posa() {
      const u = +p.value, v = +q.value, db = b * u / 100, dh = h * v / 100; const att = (e, o) => { for (const k in o) e.setAttribute(k, o[k]); };
      att(s1, { x, y: y0 - h - dh, width: b, height: dh }); att(s2, { x: x + b, y: y0 - h, width: db, height: h }); att(an, { x: x + b, y: y0 - h - dh, width: db, height: dh });
      const ve = ((1 + u / 100) * (1 + v / 100) - 1) * 100;
      t[0].textContent = `striscia a destra, ${u}% dell'area`; t[1].textContent = `striscia in alto, ${v}% dell'area`; t[2].textContent = `rettangolino, ${num(u * v / 100, 2)}% dell'area`; t[3].textContent = `errore dell'area, ${u}% + ${v}% = ${u + v}%`;
      lett.innerHTML = `Aumento effettivo dell'area <b>${num(ve, 2)}%</b>, somma degli errori <b>${u + v}%</b>. ` + (u * v / 100 < .5 ? "La differenza è trascurabile." : "Con errori così grandi il rettangolino comincia a farsi notare.");
      p.setAttribute("aria-valuetext", u + " per cento"); q.setAttribute("aria-valuetext", v + " per cento");
    }
    [p, q].forEach(z => z.addEventListener("input", posa)); posa();
  };

  /* 4 — dall'istogramma alla curva di Gauss */
  ANIM.f2_gauss = function (el, stampa) {
    const g = svg(el, 760, 300, "anim-f2-gauss"), d = S("g", {}, g), M0 = 14.3, oy = 250, X = v => 380 + (v - M0) * 400; let r = caso(4711), M = [];
    const com = comandi(el), sg = cursore(com, "Dispersione delle misure", 5, 25, 1, 15), lett = lettura(el);
    function piu(n) { for (let i = 0; i < n && M.length < 1000; i++) M.push(Math.round((M0 + sg.value / 100 * gauss(r)) * 20) / 20); posa(); }
    function posa() {
      d.innerHTML = ""; const n = M.length, me = M.reduce((a, b) => a + b, 0) / n, s = Math.sqrt(M.reduce((a, b) => a + (b - me) ** 2, 0) / n), c = {}; M.forEach(v => { const k = v.toFixed(2); c[k] = (c[k] || 0) + 1; });
      const mx = Math.max(...Object.values(c), 4), K = 185 / mx;
      S("rect", { x: X(me - s), y: 34, width: Math.max(1, X(me + s) - X(me - s)), height: oy - 34, fill: C.VC }, d);
      for (const k in c) S("rect", { x: X(+k) - 9.4, y: oy - c[k] * K, width: 18.8, height: c[k] * K, fill: "#6fb487", stroke: C.V, "stroke-width": 1.2 }, d);
      if (n >= 50) { let p = ""; for (let v = M0 - .85; v <= M0 + .85; v += .01) p += (p ? " L" : "M") + X(v).toFixed(1) + " " + (oy - K * n * .05 / (s * 2.5066) * Math.exp(-((v - me) ** 2) / (2 * s * s))).toFixed(1); S("path", { d: p, fill: "none", stroke: C.A, "stroke-width": 3 }, d); }
      S("line", { x1: X(me), y1: 34, x2: X(me), y2: oy, stroke: C.K, "stroke-width": 2, "stroke-dasharray": "6 4" }, d); T(d, X(me), 24, "valore medio " + fis(me, 2) + " s", 16);
      S("line", { x1: 20, y1: oy, x2: 740, y2: oy, stroke: C.K, "stroke-width": 2 }, d); for (let k = -8; k <= 8; k += 2) { S("line", { x1: X(M0 + k / 10), y1: oy, x2: X(M0 + k / 10), y2: oy + 7, stroke: C.K, "stroke-width": 1.5 }, d); T(d, X(M0 + k / 10), oy + 25, fis(M0 + k / 10, 1), 15); } T(d, 736, oy + 44, "t (s)", 14, C.K, "end");
      const den = M.filter(v => Math.abs(v - me) <= s).length;
      lett.innerHTML = `${n} misure. Scarto quadratico medio <b>${fis(s, 2)} s</b>. Nella fascia verde, larga uno scarto quadratico medio da ogni parte, cade il <b>${num(den / n * 100, 0)}%</b> delle misure.` + (n >= 200 ? " Con molte misure la percentuale si avvicina al 68%." : " Aggiungi altre misure per vedere comparire la campana.");
    }
    bottone(com, "Dieci misure", () => piu(10)); bottone(com, "Cento misure", () => piu(100), true); bottone(com, "Ricomincia", () => { M = []; piu(10); }, true);
    sg.addEventListener("input", () => { const n = M.length; M = []; r = caso(4711); piu(n); }); piu(stampa ? 300 : 20);
  };
})();
