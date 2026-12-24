/* FISICA, CAPITOLO 32 — illustrazioni delle curiosità e animazioni (originali). */
(function () {
  const { C, S, T, num, fis, ill, tx, svg, freccia, cursore, bottone, comandi, lettura } = window.FIS, I = window.ILLUSTRAZIONI, ANIM = window.ANIM;
  /* chiave fissa per la descrizione accessibile: il contenuto delle animazioni cambia di continuo */
  const chiave = g => { g.dataset.chiave = g.dataset.d; return g; };
  const stelle = P => P.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1" fill="#fff"/>`).join("");
  I.f32_aurora = ill("f32", "aurora", `<rect width="160" height="120" fill="#12241f"/>${stelle([[14, 12], [40, 22], [70, 8], [104, 16], [132, 10], [150, 30], [22, 44], [120, 40]])}${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(k => { const x = 10 + k * 10.5, y = 54 + 12 * Math.sin(k * .8), h = 30 + 8 * Math.cos(k * 1.3); return `<rect x="${x}" y="${(y - h).toFixed(1)}" width="10.8" height="${h.toFixed(1)}" fill="#5fd08a" opacity="${(.45 + .3 * Math.sin(k * 1.7) ** 2).toFixed(2)}"/><rect x="${x}" y="${(y - h - 9).toFixed(1)}" width="10.8" height="9" fill="#d98a52" opacity=".35"/>`; }).join("")}<path d="M0 92 L24 74 L46 90 L74 70 L104 92 L130 78 L160 94 V120 H0 Z" fill="#dfe8e6"/><path d="M0 104 Q60 92 160 106 V120 H0 Z" fill="#f7faf9"/>${[[26, 104], [38, 107], [136, 106]].map(p => `<path d="M${p[0]} ${p[1] - 20} l8 20 h-16 Z" fill="#1f4a33"/>`).join("")}`);
  I.f32_rana = ill("f32", "rana", `<rect width="160" height="120" fill="#eef3f1"/><path d="M14 14 H52 V106 H14 Z M108 14 H146 V106 H108 Z" fill="#9aa0a8" stroke="${C.K}" stroke-width="1.6"/>${[24, 36, 48, 60, 72, 84, 96].map(y => `<path d="M14 ${y} H52 M108 ${y} H146" stroke="${C.A}" stroke-width="4"/>`).join("")}<path d="M62 108 V12 M98 108 V12" stroke="${C.P}" stroke-width="1.4" stroke-dasharray="5 4"/><ellipse cx="80" cy="60" rx="14" ry="10" fill="#6aa558" stroke="${C.K}"/><circle cx="73" cy="50" r="4.5" fill="#6aa558" stroke="${C.K}"/><circle cx="87" cy="50" r="4.5" fill="#6aa558" stroke="${C.K}"/><circle cx="73" cy="49.5" r="1.8" fill="${C.K}"/><circle cx="87" cy="49.5" r="1.8" fill="${C.K}"/><path d="M75 62 q5 4 10 0" stroke="${C.K}" fill="none"/><path d="M68 66 q-6 6 -2 14 M92 66 q6 6 2 14 M74 69 q-3 6 0 10 M86 69 q3 6 0 10" stroke="#4d8340" stroke-width="3.4" fill="none" stroke-linecap="round"/>`);
  I.f32_pet = ill("f32", "pet", `<rect width="160" height="120" fill="#e9f1ee"/><rect y="102" width="160" height="18" fill="#c9d3cd"/><rect x="12" y="22" width="92" height="26" rx="8" fill="#8fb3a0" stroke="${C.K}" stroke-width="1.6"/><rect x="12" y="68" width="92" height="26" rx="8" fill="#8fb3a0" stroke="${C.K}" stroke-width="1.6"/><rect x="24" y="52" width="68" height="12" fill="${C.AC}" stroke="${C.A}" stroke-width="1.4"/><path d="M58 52 V64" stroke="${C.A}" stroke-width="2"/><path d="M92 58 H116" stroke="${C.A}" stroke-width="2.4" stroke-dasharray="4 3"/><rect x="22" y="94" width="12" height="10" fill="#666"/><rect x="82" y="94" width="12" height="10" fill="#666"/><path d="M122 44 h20 v8 q8 4 8 14 v30 h-36 v-30 q0 -10 8 -14 Z" fill="#fff" stroke="${C.K}" stroke-width="1.6"/><path d="M114 74 h36 v22 h-36 Z" fill="${C.VC}"/><rect x="120" y="36" width="24" height="9" fill="${C.P}"/>${tx(132, 90, "F-18", 11, C.V)}`);
  I.f32_telefono = ill("f32", "telefono", `<rect width="160" height="120" fill="#eef3ee"/><rect x="48" y="6" width="64" height="108" rx="10" fill="#24302a" stroke="${C.K}" stroke-width="1.6"/><rect x="53" y="14" width="54" height="90" rx="4" fill="#f7f5f0"/><circle cx="80" cy="56" r="22" fill="#fff" stroke="${C.K}" stroke-width="1.8"/>${tx(80, 43, "N", 9, C.K)}${tx(80, 76, "S", 9, C.K)}<path d="M88 40 L84 58 L76 54 Z" fill="${C.A}"/><path d="M72 72 L84 58 L76 54 Z" fill="${C.P}"/>${tx(80, 97, "24° NE", 10, C.V)}`);

  /* 1 — carica in un campo magnetico entrante nel foglio */
  ANIM.f32_moto = function (el) {
    const g = chiave(svg(el, 760, 360, "anim-f32-moto")), cx = 300, cy = 184, kr = 20; let segno = 1, a = -Math.PI / 5;
    for (let x = 30; x <= 570; x += 45) for (let y = 24; y <= 340; y += 45) { S("circle", { cx: x, cy: y, r: 6, fill: "#fff", stroke: C.P, "stroke-width": 1.1 }, g); S("path", { d: `M${x - 3.6} ${y - 3.6} l7.2 7.2 M${x - 3.6} ${y + 3.6} l7.2 -7.2`, stroke: C.P, "stroke-width": 1.1 }, g); }
    const ci = S("circle", { cx, cy, fill: "none", stroke: C.K, "stroke-width": 2, "stroke-dasharray": "6 5" }, g), F = freccia(g, C.A, 4), V = freccia(g, C.V, 4), p = S("circle", { r: 13, stroke: C.K, "stroke-width": 1.6 }, g), se = T(g, 0, 0, "+", 20, "#fff");
    S("rect", { x: 596, y: 60, width: 150, height: 190, fill: "#fff", stroke: "#c4dccb" }, g);
    const t = [0, 1, 2, 3].map(i => T(g, 608, 92 + 42 * i, "", 16, [C.V, C.A, C.K, C.K][i], "start"));
    const com = comandi(el), v = cursore(com, "Velocità (km/s)", 200, 400, 50, 300), B = cursore(com, "Campo (T)", .2, .5, .05, .2), m = cursore(com, "Massa (u)", 1, 4, 1, 3); let raf = 0, prima = 0;
    const seg = bottone(com, "Cambia segno", () => { segno = -segno; dis(); }, true), via = bottone(com, "Avvia", () => { fermo = !fermo; via.textContent = fermo ? "Avvia" : "Ferma"; if (!fermo) { prima = 0; raf = requestAnimationFrame(passo); } }), lett = lettura(el); let fermo = true;
    const dati = () => { const q = 1.6e-19, M = m.value * 1.66e-27; return { r: M * v.value * 1e3 / (q * B.value), T: 2 * Math.PI * M / (q * B.value), F: q * v.value * 1e3 * B.value }; };
    function muovi() { const d = dati(), R = d.r * 100 * kr * .9, x = cx + R * Math.cos(a), y = cy - R * Math.sin(a), ux = Math.cos(a), uy = -Math.sin(a);
      ci.setAttribute("r", R); p.setAttribute("cx", x); p.setAttribute("cy", y); p.setAttribute("fill", segno > 0 ? C.A : C.P); se.setAttribute("x", x); se.setAttribute("y", y + 7); 
      F.posa(x - ux * 13, y - uy * 13, x - ux * (13 + 2e15 * d.F + 14), y - uy * (13 + 2e15 * d.F + 14)); const w = .26 * v.value + 14; V.posa(x + segno * uy * 13, y - segno * ux * 13, x + segno * uy * w, y - segno * ux * w);
    }
    /* i testi si riscrivono solo quando cambia un comando, non a ogni fotogramma */
    function dis() { muovi(); const d = dati(); se.textContent = segno > 0 ? "+" : "−";
      t[0].textContent = "velocità v"; t[1].textContent = "forza di Lorentz"; t[2].textContent = `r = ${num(d.r * 100, 1)} cm`; t[3].textContent = `T = ${num(d.T * 1e6, 2)} µs`;
      lett.innerHTML = `Carica elementare ${segno > 0 ? "positiva, gira in verso antiorario" : "negativa, gira in verso orario"}. Raggio <b>${num(d.r * 100, 1)} cm</b>, periodo <b>${num(d.T * 1e6, 2)} µs</b>. Cambiando la velocità cambia il raggio, il periodo no.`; }
    function passo(z) { if (!el.isConnected) return; if (fermo) return; const dt = prima ? Math.min(.05, (z - prima) / 1000) : 0; prima = z; a += segno * dt * 2 * Math.PI / (dati().T * 1e6 * 5); muovi(); raf = requestAnimationFrame(passo); }
    [v, B, m].forEach(z => z.addEventListener("input", dis)); dis();
  };

  /* 2 — selettore di velocità */
  ANIM.f32_selettore = function (el) {
    const g = chiave(svg(el, 760, 320, "anim-f32-selettore")), x1 = 110, x2 = 530, y0 = 160;
    for (const [y, c, f, s] of [[40, C.A, C.AC, "+"], [262, C.P, C.PC, "−"]]) { S("rect", { x: x1, y, width: x2 - x1, height: 18, fill: f, stroke: c, "stroke-width": 1.6 }, g); for (let x = x1 + 25; x < x2; x += 46) T(g, x, y + 15, s, 17, c); }
    for (let x = 140; x <= 520; x += 54) for (const y of [84, 236]) { S("circle", { cx: x, cy: y, r: 6, fill: "#fff", stroke: C.P, "stroke-width": 1.1 }, g); S("path", { d: `M${x - 3.6} ${y - 3.6} l7.2 7.2 M${x - 3.6} ${y + 3.6} l7.2 -7.2`, stroke: C.P, "stroke-width": 1.1 }, g); }
    S("rect", { x: 560, y: 30, width: 12, height: 116, fill: C.G, stroke: C.K }, g); S("rect", { x: 560, y: 174, width: 12, height: 116, fill: C.G, stroke: C.K }, g); S("line", { x1: 30, y1: y0, x2: 740, y2: y0, stroke: C.G, "stroke-width": 1.4, "stroke-dasharray": "6 5" }, g);
    const tr = S("path", { fill: "none", stroke: C.V, "stroke-width": 3.4 }, g), Fl = freccia(g, C.A, 4.5), Fe = freccia(g, C.K, 4.5), p = S("circle", { cx: 200, r: 12, fill: C.AC, stroke: C.A, "stroke-width": 2 }, g), pl = T(g, 200, 0, "+", 18, C.A), t = [0, 1, 2].map(i => T(g, 590, [66, 90, 226][i], "", i < 2 ? 14 : 17, [C.A, C.K, C.V][i], "start"));
    const com = comandi(el), v = cursore(com, "Velocità (km/s)", 100, 600, 50, 400), E = cursore(com, "Campo elettrico (kV/m)", 20, 100, 10, 60), B = cursore(com, "Campo magnetico (T)", .1, .4, .05, .2), lett = lettura(el);
    function posa() { const fe = +E.value, fl = v.value * B.value, d = (fl - fe) / 100, ok = Math.abs(fl - fe) < .01; let P = `M30 ${y0} H${x1}`, xf = x1, yf = y0;
      const Y = x => y0 - d * 700 * ((x - x1) / 420) ** 2 / (v.value * v.value / 6e4); for (let x = x1; x <= 560; x += 5) { const y = Y(x); if (y < 60 || y > 260) break; P += ` L${x} ${y.toFixed(1)}`; xf = x; yf = y; } if (ok) { P += " H740"; }
      tr.setAttribute("d", P); const yp = Y(200) < 62 || Y(200) > 258 ? y0 : Y(200); p.setAttribute("cy", yp); pl.setAttribute("y", yp + 6); Fl.posa(200, yp - 12, 200, yp - 12 - fl * .42); Fe.posa(200, yp + 12, 200, yp + 12 + fe * .42);
      t[0].textContent = "forza di Lorentz"; t[1].textContent = "forza elettrica"; t[2].textContent = ok ? "passa" : "non passa"; t[2].setAttribute("fill", ok ? C.V : C.A);
      lett.innerHTML = `Il rapporto E : B vale <b>${num(fe / B.value, 0)} km/s</b>, la velocità della carica <b>${num(+v.value, 0)} km/s</b>. ` + (ok ? "Le due forze si equilibrano." : fl > fe ? "La forza di Lorentz è maggiore e la carica devia verso l'alto." : "La forza elettrica è maggiore e la carica devia verso il basso."); }
    [v, E, B].forEach(z => z.addEventListener("input", posa)); posa();
  };

  /* 3 — ciclo di isteresi */
  ANIM.f32_isteresi = function (el) {
    const g = chiave(svg(el, 760, 340, "anim-f32-isteresi")), cx = 250, cy = 170, kx = 2.0, ky = 82; const X = b => cx + kx * b, Y = b => cy - ky * b;
    const linea = (a, b, c, d) => S("line", { x1: a, y1: b, x2: c, y2: d, stroke: C.K, "stroke-width": 1.6 }, g); linea(30, cy, 480, cy); linea(cx, 14, cx, 326);
    T(g, 484, cy - 10, "campo esterno (mT)", 13, C.K, "end"); T(g, cx + 12, 22, "campo nel ferro (T)", 13, C.K, "start"); for (const v of [-100, -50, 50, 100]) { linea(X(v), cy - 4, X(v), cy + 4); T(g, X(v), cy + 19, num(v, 0), 12); } for (const v of [-1.5, -1, 1, 1.5]) { S("line", { x1: 50, y1: Y(v), x2: X(100), y2: Y(v), stroke: "#dfe3e6" }, g); linea(cx - 4, Y(v), cx + 4, Y(v)); T(g, 44, Y(v) + 4, num(v, 1), 12, C.K, "end"); }
    /* modello semplice: la pendenza è quella della curva limite, corretta in proporzione alla distanza dalla saturazione */
    const su = b => 1.6 * Math.tanh((b - 26) / 26), giu = b => 1.6 * Math.tanh((b + 26) / 26); let M = 0, tr = [[0, 0]], b0 = 0;
    const cam = S("path", { fill: "none", stroke: C.A, "stroke-width": 3 }, g), pt = S("circle", { r: 7, fill: C.V, stroke: "#fff", "stroke-width": 1.6 }, g);
    const fr = []; for (let i = 0; i < 16; i++) { const x = 530 + 52 * (i % 4), y = 82 + 52 * Math.floor(i / 4); S("rect", { x: x - 26, y: y - 26, width: 52, height: 52, fill: "#f4f5f2", stroke: C.G }, g); fr.push([freccia(g, C.P, 3.4), x, y]); }
    const ord = [5, 12, 2, 9, 15, 0, 7, 10, 3, 14, 6, 1, 11, 8, 13, 4]; T(g, 608, 40, "domini nel ferro", 14);
    const com = comandi(el), c = cursore(com, "Campo esterno (mT)", -100, 100, 2, 0), lett = lettura(el); bottone(com, "Ferro mai magnetizzato", () => { M = 0; b0 = 0; tr = [[0, 0]]; c.value = 0; dis(); }, true);
    const der = (f, q) => (f(q + .05) - f(q - .05)) / .1;
    function vai(b) { const n = Math.max(1, Math.round(4 * Math.abs(b - b0))), h = (b - b0) / n; for (let i = 0; i < n; i++) { if (h > 0) M = Math.max(su(b0 + h), M + h * der(su, b0) * (1.6 - M) / (1.6 - su(b0))); else if (h < 0) M = Math.min(giu(b0 + h), M + h * der(giu, b0) * (1.6 + M) / (1.6 + giu(b0))); b0 += h; if (i % 4 === 3 || i === n - 1) tr.push([b0, M]); } b0 = b; if (tr.length > 1500) tr = tr.slice(-1500); }
    function dis() { cam.setAttribute("d", "M" + tr.map(p => `${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join(" L")); pt.setAttribute("cx", X(b0)); pt.setAttribute("cy", Y(M)); const f = (1 + M / 1.6) / 2; fr.forEach(([z, x, y], i) => { const k = ord.indexOf(i) / 16, a = k + 1 / 32 < f ? 0 : Math.PI; const u = Math.cos(a) * 18; z.posa(x - u, y, x + u, y); });
      lett.innerHTML = `Campo esterno <b>${num(b0, 0)} mT</b>, campo nel ferro <b>${num(Math.abs(M) < .005 ? 0 : M, 2)} T</b>. ` + (Math.abs(b0) < 1 && Math.abs(M) > .05 ? "Il campo esterno è nullo ma il ferro resta magnetizzato." : Math.abs(M) > 1.55 ? "Il ferro è vicino alla saturazione." : "Sposta il cursore da un estremo all'altro per percorrere il ciclo."); }
    c.addEventListener("input", () => { vai(+c.value); dis(); });
    [100, -100, 100, 0].forEach(vai); dis();   /* all'inizio il ciclo è già percorso: si vede anche nella stampa */
  };
})();
