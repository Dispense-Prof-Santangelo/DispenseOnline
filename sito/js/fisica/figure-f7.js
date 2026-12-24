/* FISICA, CAPITOLO 7 — illustrazioni delle curiosità e animazioni (originali). */
(function () {
  const { C, S, T, num, fis, ill, tx, svg, cursore, bottone, comandi, lettura } = window.FIS, I = window.ILLUSTRAZIONI, ANIM = window.ANIM;
  const car = (x, y, col) => `<path d="M${x - 15} ${y - 3} v-6 h6 l5 -6 h10 l4 6 h6 v6 Z" fill="${col}" stroke="${C.K}" stroke-width="1"/><circle cx="${x - 8}" cy="${y - 3}" r="3.4" fill="#444"/><circle cx="${x + 9}" cy="${y - 3}" r="3.4" fill="#444"/>`;
  I.f7_media = ill("f7", "media", `<rect width="160" height="120" fill="#d9e8f4"/><path d="M0 74 Q40 58 80 70 T160 62 V120 H0 Z" fill="#a9c98f"/><rect y="84" width="160" height="24" fill="#6b7079"/><path d="M0 96 H160" stroke="#fff" stroke-width="2" stroke-dasharray="12 9"/>${[26, 134].map(x => `<path d="M${x - 14} 84 V34 H${x + 14} V84" fill="none" stroke="${C.K}" stroke-width="3.4"/><rect x="${x - 6}" y="36" width="12" height="8" fill="${C.A}" stroke="${C.K}"/>`).join("")}<path d="M26 24 H134 M26 18 v12 M134 18 v12" stroke="${C.V}" stroke-width="2.4"/>${tx(80, 18, "10 km", 13, C.V)}${car(82, 106, C.P)}`);
  I.f7_sprint = ill("f7", "sprint", `<rect width="160" height="120" fill="#f3efe2"/>${[6.9, 11.4, 12.0, 12.4, 12.0].map((v, i) => `<rect x="${12 + i * 28}" y="${92 - v * 2.9}" width="22" height="${v * 2.9}" fill="${i === 3 ? C.V : "#9ccbaa"}" stroke="${C.V}"/>`).join("")}<path d="M6 92 H154" stroke="${C.K}" stroke-width="2"/>${[0, 20, 40, 60, 80, 100].map((v, i) => tx(9 + i * 28, 104, v, 9)).join("")}${tx(80, 116, "metri", 10)}<g transform="translate(24 5) scale(.88)"><circle cx="22" cy="6" r="6" fill="#8a5a36"/><path d="M19 13 L13 30 L24 38 L17 50 M13 30 L4 40 L-7 38 M18 17 L29 23 L36 17 M18 17 L8 20 L3 28" fill="none" stroke="${C.A}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`);
  I.f7_orario = ill("f7", "orario", `<rect width="160" height="120" fill="#e9e3d2"/><rect x="14" y="10" width="132" height="98" fill="#fffdf6" stroke="${C.K}"/>${[24, 46, 60, 92].map(y => `<path d="M14 ${y} H146" stroke="#b9b29c"/>`).join("")}${[36, 58, 80, 102, 124].map(x => `<path d="M${x} 10 V108" stroke="#ddd6c0"/>`).join("")}<path d="M18 92 L36 60 H42 L50 46 H56 L68 24" fill="none" stroke="${C.V}" stroke-width="2.4"/><path d="M62 92 L88 24" stroke="${C.A}" stroke-width="2.4"/><path d="M24 24 L42 46 H50 L62 60 H68 L94 92" fill="none" stroke="${C.P}" stroke-width="2.4"/><path d="M92 92 L110 60 H116 L124 46 H130 L142 24" fill="none" stroke="${C.V}" stroke-width="2.4"/>`);
  I.f7_achille = ill("f7", "achille", `<rect width="160" height="120" fill="#f5e6cf"/><rect y="94" width="160" height="26" fill="#d9b98a"/><path d="M0 94 H160" stroke="${C.K}" stroke-width="2"/><circle cx="46" cy="26" r="9" fill="#c98f5e"/><path d="M37 24 q0 -13 12 -12 q9 2 8 12 l-8 -3 Z M44 13 q-14 -8 -20 8 q8 -4 14 0 Z" fill="${C.A}" stroke="${C.K}"/><path d="M44 36 L38 62" stroke="${C.P}" stroke-width="14" stroke-linecap="round"/><path d="M38 64 L54 76 L46 93 M36 64 L22 78 L6 74 M44 40 L60 50 L70 42" fill="none" stroke="#c98f5e" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M104 88 q3 -22 20 -22 q17 0 20 22 Z" fill="${C.V}" stroke="${C.K}" stroke-width="1.6"/><path d="M113 86 l6 -12 h10 l6 12 M119 74 l-2 -6 M129 74 l2 -6" fill="none" stroke="#dcefe1" stroke-width="1.6"/><circle cx="150" cy="80" r="5.5" fill="#8fae7c" stroke="${C.K}"/><circle cx="152" cy="79" r="1" fill="${C.K}"/><path d="M110 88 v6 M138 88 v6" stroke="#8fae7c" stroke-width="6"/>`);

  /* assi del piano spazio-tempo o velocità-tempo; restituisce le due scale */
  const assi = (g, b, xm, y0, ym, px, py, tX, tY) => {
    const X = v => b.x + v * b.w / xm, Y = v => b.y + b.h - (v - y0) * b.h / (ym - y0);
    for (let v = 0; v <= xm + 1e-9; v += px) { S("line", { x1: X(v), x2: X(v), y1: b.y, y2: b.y + b.h, stroke: "#d5d9df" }, g); T(g, X(v), b.y + b.h + 20, num(v), 14); }
    for (let v = y0; v <= ym + 1e-9; v += py) { S("line", { x1: b.x, x2: b.x + b.w, y1: Y(v), y2: Y(v), stroke: "#d5d9df" }, g); T(g, b.x - 9, Y(v) + 5, num(v), 14, C.K, "end"); }
    S("line", { x1: b.x, x2: b.x + b.w + 8, y1: Y(0), y2: Y(0), stroke: C.K, "stroke-width": 2 }, g); S("line", { x1: b.x, x2: b.x, y1: b.y + b.h, y2: b.y - 8, stroke: C.K, "stroke-width": 2 }, g);
    T(g, b.x + b.w + 8, b.y + b.h + 40, tX, 15, C.K, "end"); T(g, b.x + 8, b.y - 13, tY, 15, C.K, "start"); return { X, Y };
  };
  const legge = (s0, v) => `s = ${s0 ? num(s0) + " m " : ""}${v < 0 ? "− " : s0 ? "+ " : ""}${num(Math.abs(v), 1)} m/s · t`;

  /* 1 — il moto e il suo grafico */
  ANIM.f7_moto = function (el) {
    const g = svg(el, 760, 430, "anim-f7-moto"), XR = v => 380 + v * 3; S("line", { x1: 60, x2: 712, y1: 60, y2: 60, stroke: C.K, "stroke-width": 2 }, g); S("path", { d: "M720 60 l-12 -5 v10 Z", fill: C.K }, g);
    for (let v = -100; v <= 100; v += 20) { S("line", { x1: XR(v), x2: XR(v), y1: 54, y2: 66, stroke: C.K }, g); T(g, XR(v), 84, num(v), 13); } T(g, 720, 84, "s (m)", 14, C.K, "middle");
    const p = S("circle", { r: 10, cy: 60, fill: C.V, stroke: C.K }, g), q = { x: 70, y: 135, w: 440, h: 240 }, { X, Y } = assi(g, q, 10, -100, 100, 2, 50, "tempo t (s)", "posizione s (m)");
    const tr = S("line", { stroke: C.V, "stroke-width": 1.5, "stroke-dasharray": "5 5" }, g), li = S("line", { stroke: C.V, "stroke-width": 3.5 }, g), pg = S("circle", { r: 6, fill: C.A }, g), t1 = T(g, 545, 190, "", 18, C.K, "start"), t2 = T(g, 545, 222, "", 18, C.A, "start"), t3 = T(g, 545, 254, "", 18, C.V, "start");
    const com = comandi(el), s0 = cursore(com, "Posizione iniziale (m)", -40, 40, 5, 10), v = cursore(com, "Velocità (m/s)", -6, 6, .5, 4), lett = lettura(el); let t = 10, h = null;
    function posa() { const a = +s0.value, b = +v.value, s = a + b * t; p.setAttribute("cx", XR(s)); [["x1", X(0)], ["y1", Y(a)], ["x2", X(10)], ["y2", Y(a + 10 * b)]].forEach(([k, z]) => tr.setAttribute(k, z)); [["x1", X(0)], ["y1", Y(a)], ["x2", X(t)], ["y2", Y(s)]].forEach(([k, z]) => li.setAttribute(k, z)); pg.setAttribute("cx", X(t)); pg.setAttribute("cy", Y(s));
      t1.textContent = `t = ${fis(t, 1)} s`; t2.textContent = `s = ${fis(s, 1)} m`; t3.textContent = `v = ${num(b, 1)} m/s`; lett.innerHTML = `Legge oraria <b>${legge(a, b)}</b>. ` + (b > 0 ? "La velocità è positiva e la retta sale." : b < 0 ? "La velocità è negativa e la retta scende." : "La velocità è nulla, il corpo è fermo e la retta è orizzontale."); s0.setAttribute("aria-valuetext", a + " metri"); v.setAttribute("aria-valuetext", num(b, 1) + " metri al secondo"); }
    const ferma = () => { if (h) clearInterval(h); h = null; };
    bottone(com, "Avvia", () => { ferma(); t = 0; posa(); h = setInterval(() => { if (!el.isConnected) return ferma(); t = Math.min(10, t + .05); posa(); if (t >= 10) ferma(); }, 40); });
    [s0, v].forEach(z => z.addEventListener("input", () => { ferma(); t = 10; posa(); })); posa();
  };

  /* 2 — incontro e inseguimento */
  ANIM.f7_incontro = function (el) {
    const g = svg(el, 760, 400, "anim-f7-incontro"), q = { x: 74, y: 45, w: 440, h: 290 }, { X, Y } = assi(g, q, 60, 0, 300, 10, 50, "tempo t (s)", "posizione s (m)");
    const id = "f7clip" + Math.random().toString(36).slice(2, 8), cp = S("clipPath", { id }, g); S("rect", { x: q.x, y: q.y, width: q.w, height: q.h }, cp); const k = S("g", { "clip-path": `url(#${id})` }, g);
    const a = S("line", { stroke: C.V, "stroke-width": 3.5 }, k), b = S("line", { stroke: C.A, "stroke-width": 3.5 }, k), d1 = S("line", { stroke: C.G, "stroke-width": 1.8, "stroke-dasharray": "6 5" }, k), d2 = S("line", { stroke: C.G, "stroke-width": 1.8, "stroke-dasharray": "6 5" }, k), p = S("circle", { r: 7, fill: C.K }, k);
    const t1 = T(g, 536, 110, "corpo 1", 18, C.V, "start"), l1 = T(g, 536, 134, "", 15, C.V, "start"), t2 = T(g, 536, 180, "corpo 2", 18, C.A, "start"), l2 = T(g, 536, 204, "", 15, C.A, "start"), st = T(g, 536, 256, "", 17, C.K, "start");
    const com = comandi(el), v1 = cursore(com, "Velocità del corpo 1 (m/s)", 1, 10, .5, 6), D = cursore(com, "Vantaggio del corpo 2 (m)", 20, 200, 10, 100), v2 = cursore(com, "Velocità del corpo 2 (m/s)", -5, 8, .5, 3), lett = lettura(el);
    function posa() { const V1 = +v1.value, V2 = +v2.value, d = +D.value, L = (e, x1, y1, x2, y2) => [["x1", x1], ["y1", y1], ["x2", x2], ["y2", y2]].forEach(([n, z]) => e.setAttribute(n, z)); L(a, X(0), Y(0), X(60), Y(60 * V1)); L(b, X(0), Y(d), X(60), Y(d + 60 * V2)); l1.textContent = legge(0, V1); l2.textContent = V2 === 0 ? `s = ${num(d)} m` : legge(d, V2);
      const w = V1 - V2, ok = w > 0, t = ok ? d / w : 0, s = V1 * t, dentro = ok && t <= 60 && s <= 300; [d1, d2, p].forEach(z => z.setAttribute("visibility", dentro ? "visible" : "hidden")); if (dentro) { L(d1, X(t), Y(0), X(t), Y(s)); L(d2, X(0), Y(s), X(t), Y(s)); p.setAttribute("cx", X(t)); p.setAttribute("cy", Y(s)); }
      st.textContent = ok ? "si incontrano" : "nessun incontro"; st.setAttribute("fill", ok ? C.K : C.A);
      lett.innerHTML = ok ? `${V2 < 0 ? "I corpi si vengono incontro" : V2 === 0 ? "Il corpo 2 è fermo" : "Il corpo 1 insegue il corpo 2"}. Si incontrano dopo <b>${num(t, 1)} s</b> nella posizione <b>${num(s, 0)} m</b>.` + (dentro ? "" : " Il punto è fuori dal grafico.") : V1 === V2 ? "Le velocità sono uguali, le rette sono parallele e la distanza non cambia." : "Il corpo 1 è più lento del corpo 2 e la distanza aumenta."; }
    [v1, D, v2].forEach(z => z.addEventListener("input", posa)); posa();
  };

  /* 3 — l'area che misura lo spostamento */
  ANIM.f7_area = function (el) {
    const g = svg(el, 760, 370, "anim-f7-area"), q = { x: 70, y: 45, w: 440, h: 260 }, r = S("rect", { stroke: "none" }, g), { X, Y } = assi(g, q, 10, -6, 6, 2, 2, "tempo t (s)", "velocità v (m/s)"), l = S("line", { stroke: C.V, "stroke-width": 4.5 }, g), et = T(g, 0, 0, "", 17), t1 = T(g, 540, 130, "", 18, C.K, "start"), t2 = T(g, 540, 164, "", 18, C.K, "start"), t3 = T(g, 540, 206, "", 20, C.V, "start");
    const com = comandi(el), v = cursore(com, "Velocità (m/s)", -6, 6, .5, 4), d = cursore(com, "Durata (s)", 1, 10, .5, 6), lett = lettura(el);
    function posa() { const V = +v.value, D = +d.value, A = V * D, col = V < 0 ? C.A : C.V; r.setAttribute("x", X(0)); r.setAttribute("width", X(D) - X(0)); r.setAttribute("y", Math.min(Y(0), Y(V))); r.setAttribute("height", Math.abs(Y(V) - Y(0))); r.setAttribute("fill", V < 0 ? C.AC : C.VC); [["x1", X(0)], ["x2", X(D)], ["y1", Y(V)], ["y2", Y(V)], ["stroke", col]].forEach(([k, z]) => l.setAttribute(k, z));
      const vis = Math.abs(V) >= 2 && D >= 2.5; et.setAttribute("visibility", vis ? "visible" : "hidden"); et.setAttribute("x", X(D / 2)); et.setAttribute("y", (Y(V) + Y(0)) / 2 + 6); et.setAttribute("fill", col); et.textContent = num(A) + " m";
      t1.textContent = `altezza ${num(V, 1)} m/s`; t2.textContent = `base ${num(D, 1)} s`; t3.textContent = `Δs = ${num(A)} m`; t3.setAttribute("fill", col); lett.innerHTML = `Δs = ${num(V, 1)} m/s · ${num(D, 1)} s = <b>${num(A)} m</b>. ` + (V < 0 ? "Il rettangolo è sotto l'asse e lo spostamento è negativo." : V > 0 ? "Il rettangolo è sopra l'asse e lo spostamento è positivo." : "Il corpo è fermo e lo spostamento è nullo."); }
    [v, d].forEach(z => z.addEventListener("input", posa)); posa();
  };
})();
