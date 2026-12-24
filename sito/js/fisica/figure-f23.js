/* FISICA, CAPITOLO 23 — illustrazioni delle curiosità e animazioni (originali). */
(function () {
  const { C, S, H, T, num, fis, ill, svg, freccia, cursore, comandi, lettura } = window.FIS, I = window.ILLUSTRAZIONI, ANIM = window.ANIM;
  I.f23_mayer = ill("f23", "mayer", `<rect width="160" height="120" fill="#fbe9c9"/><circle cx="128" cy="26" r="14" fill="#f4c430"/><path d="M0 88 q20 -7 40 0 t40 0 t40 0 t40 0 V120 H0 Z" fill="#8fc0dd"/><path d="M34 78 H118 Q112 98 98 100 H52 Q40 96 34 78 Z" fill="#8d6a35" stroke="${C.K}" stroke-width="1.6"/><path d="M58 78 V16 M88 78 V22 M112 78 L132 66" stroke="${C.K}" stroke-width="2.6"/><path d="M42 24 H74 Q80 36 74 46 H42 Q48 36 42 24 Z M38 50 H78 Q85 62 78 73 H38 Q45 62 38 50 Z M76 30 H102 Q108 40 102 49 H76 Q82 40 76 30 Z M80 53 H106 Q112 63 106 73 H80 Q86 63 80 53 Z" fill="#fff" stroke="${C.K}" stroke-width="1.3"/><path d="M58 16 h14 l-4 -4 l4 -4 h-14 Z" fill="${C.A}"/><path d="M0 104 q20 -6 40 0 t40 0 t40 0 t40 0 V120 H0 Z" fill="#5f9fc6"/>`);
  I.f23_perpetuo = ill("f23", "perpetuo", `<rect width="160" height="120" fill="#f5ede2"/><path d="M80 58 L58 114 M80 58 L102 114 M50 114 H110" stroke="#8d6a35" stroke-width="5" stroke-linecap="round"/><circle cx="80" cy="56" r="27" fill="none" stroke="${C.K}" stroke-width="3"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = a * Math.PI / 180, x = 80 + 27 * Math.cos(r), y = 56 + 27 * Math.sin(r), b = Math.cos(r) > .1 ? r + .15 : Math.PI / 2 + .25, u = x + 19 * Math.cos(b), v = y + 19 * Math.sin(b); return `<path d="M80 56 L${x.toFixed(1)} ${y.toFixed(1)} L${u.toFixed(1)} ${v.toFixed(1)}" stroke="${C.P}" stroke-width="2" fill="none"/><circle cx="${u.toFixed(1)}" cy="${v.toFixed(1)}" r="5" fill="${C.A}" stroke="${C.K}"/>`; }).join("")}<circle cx="80" cy="56" r="5" fill="${C.K}"/>`);
  I.f23_acciarino = ill("f23", "acciarino", `<rect width="160" height="120" fill="#24372c"/><circle cx="80" cy="99" r="30" fill="#f4c430" opacity=".25"/><rect x="66" y="44" width="28" height="66" rx="4" fill="#dcf0f2" opacity=".85" stroke="#fff" stroke-width="2"/><rect x="69" y="76" width="22" height="9" fill="#8d6a35"/><rect x="76" y="24" width="8" height="54" fill="#c79a5e"/><rect x="58" y="14" width="44" height="11" rx="5" fill="#c79a5e" stroke="${C.K}"/><path d="M50 8 Q80 -4 110 8 L106 16 H54 Z" fill="#f0c9a4"/><path d="M80 87 l4 8 l9 1 l-7 5 l3 8 l-9 -5 l-9 5 l3 -8 l-7 -5 l9 -1 Z" fill="#f4c430" stroke="${C.A}"/>`);
  I.f23_nuvola = ill("f23", "nuvola", `<rect width="160" height="120" fill="#cfe3f7"/><path d="M20 120 L92 34 L112 56 L160 120 Z" fill="#7f9b76"/><path d="M92 34 L78 51 L88 50 L96 58 L103 47 Z" fill="#fff"/><path d="M34 62 H92 Q102 60 98 50 Q98 40 86 40 Q80 24 62 30 Q48 24 42 38 Q26 38 28 52 Q26 62 34 62 Z" fill="#fff" stroke="#9aa0a8"/><path d="M4 106 Q24 98 38 78 M0 90 Q18 86 30 70" stroke="${C.P}" stroke-width="3" fill="none"/><path d="M41 74 l-1 9 l-7 -5 Z M33 66 l-1 9 l-7 -5 Z" fill="${C.P}"/><path d="M116 50 Q132 66 148 94" stroke="${C.A}" stroke-width="3" fill="none"/><path d="M150 99 l-7 -6 l8 -3 Z" fill="${C.A}"/>`);

  /* assi del piano pressione-volume: V in L, p in kPa */
  function piano(g, x0, y0, w, h, vm, pm, dv, dp) {
    const X = v => x0 + v / vm * w, Y = p => y0 - p / pm * h;
    for (let v = dv; v <= vm; v += dv) { S("line", { x1: X(v), y1: y0, x2: X(v), y2: y0 - h, stroke: "#d5d9df" }, g); T(g, X(v), y0 + 19, v + "", 14); }
    for (let p = dp; p <= pm; p += dp) { S("line", { x1: x0, y1: Y(p), x2: x0 + w, y2: Y(p), stroke: "#d5d9df" }, g); T(g, x0 - 8, Y(p) + 5, p + "", 14, C.K, "end"); }
    S("path", { d: `M${x0} ${y0 - h - 10} V${y0} H${x0 + w + 10}`, stroke: C.K, "stroke-width": 2, fill: "none" }, g); T(g, x0 + w, y0 + 40, "volume (L)", 14, C.K, "end"); T(g, x0 + 8, y0 - h - 12, "pressione (kPa)", 14, C.K, "start");
    return { X, Y };
  }
  const via = (A, P) => "M" + P.map(q => `${A.X(q[0]).toFixed(1)} ${A.Y(q[1]).toFixed(1)}`).join(" L");
  const scelta = (com, t, voci) => { const l = H("label", {}, com, t + " "), s = H("select", {}, l); voci.forEach((v, i) => H("option", { value: i }, s, v)); return s; };
  const curva = (f, a, b) => { const P = []; for (let i = 0; i <= 50; i++) { const v = a + (b - a) * i / 50; P.push([v, f(v)]); } return P; };

  /* 1 — lavoro di un'isoterma con le strisce */
  ANIM.f23_strisce = function (el) {
    const g = svg(el, 760, 340, "anim-f23-strisce"), st = S("g", {}, g), A = piano(g, 60, 280, 430, 235, 10, 500, 1, 100); S("path", { d: via(A, curva(v => 800 / v, 1.62, 10)), fill: "none", stroke: C.K, "stroke-width": 3 }, g);
    const t = [0, 1, 2].map(i => T(g, 515, 110 + 58 * i, "", 19, [C.V, C.A, C.K][i], "start")); T(g, 515, 88, "somma delle strisce", 14, C.K, "start"); T(g, 515, 146, "formula con il logaritmo", 14, C.K, "start"); T(g, 515, 204, "differenza", 14, C.K, "start");
    const com = comandi(el), n = cursore(com, "Numero di strisce", 1, 40, 1, 4), r = cursore(com, "Rapporto fra i volumi", 1.5, 5, .5, 2), lett = lettura(el);
    function posa() { const N = +n.value, k = +r.value, h = 2 * (k - 1) / N; let s = 0; st.innerHTML = ""; for (let i = 0; i < N; i++) { const v = 2 + i * h, p = 800 / (v + h / 2); s += p * h; S("rect", { x: A.X(v), y: A.Y(p), width: A.X(h) - A.X(0), height: A.Y(0) - A.Y(p), fill: C.VC, stroke: C.V, "stroke-width": N > 20 ? .7 : 1.2 }, st); }
      const W = 800 * Math.log(k); t[0].textContent = fis(s, 1) + " J"; t[1].textContent = fis(W, 1) + " J"; t[2].textContent = fis(Math.abs(W - s) / W * 100, 2) + "%"; lett.innerHTML = `Il gas si espande a temperatura costante da 2 L a ${num(2 * k)} L, con n · R · T = 800 J. Con <b>${N}</b> ${N === 1 ? "striscia" : "strisce"} la somma delle aree è ${fis(s, 1)} J. La formula dà 800 J · ln ${num(k)} = <b>${fis(W, 1)} J</b>.`; }
    [n, r].forEach(z => z.addEventListener("input", posa)); posa();
  };

  /* 2 — calore, lavoro ed energia interna nelle trasformazioni di un gas monoatomico, 0,16 mol */
  ANIM.f23_bilancio = function (el) {
    const g = svg(el, 760, 350, "anim-f23-bilancio"), ar = S("path", { fill: C.PC }, g), A = piano(g, 56, 285, 360, 235, 12, 300, 2, 50), l = S("path", { fill: "none", stroke: C.V, "stroke-width": 3.4 }, g), p0 = S("circle", { r: 6, fill: C.K, cx: A.X(6), cy: A.Y(150) }, g), p = S("circle", { r: 7, fill: C.A, stroke: "#fff", "stroke-width": 2 }, g);
    S("line", { x1: 460, y1: 170, x2: 745, y2: 170, stroke: C.K, "stroke-width": 1.6 }, g); const B = [["Q", C.A, 505], ["W", C.P, 602], ["ΔU", C.V, 700]].map(([n, c, x]) => ({ n, x, r: S("rect", { x: x - 24, width: 48, fill: c }, g), t: T(g, x, 0, "", 15, c), l: T(g, x, 338, n, 18, c) }));
    const com = comandi(el), s = scelta(com, "Trasformazione", ["isobara", "isocora", "isoterma", "adiabatica"]), c = cursore(com, "Ampiezza", -10, 10, 1, 6), lett = lettura(el);
    function posa() { const k = +s.value, q = c.value / 10, ga = 5 / 3; let P, W; if (k === 0) { const v = 6 + q * 4; P = [[6, 150], [v, 150]]; W = 150 * (v - 6); } else if (k === 1) { P = [[6, 150], [6, 150 + q * 110]]; W = 0; } else { const v = q >= 0 ? 6 + q * 5 : 6 + q * 2.4, e = k === 2 ? 1 : ga, f = x => 150 * Math.pow(6 / x, e); P = curva(f, 6, v); W = k === 2 ? 900 * Math.log(v / 6) : 900 / (ga - 1) * (1 - Math.pow(6 / v, ga - 1)); }
      const F = P[P.length - 1], dU = k === 2 ? 0 : k === 3 ? -W : 1.5 * (F[0] * F[1] - 900), Q = dU + W; l.setAttribute("d", via(A, P)); ar.setAttribute("d", k === 1 || q === 0 ? "" : via(A, P) + ` L${A.X(F[0])} ${A.Y(0)} L${A.X(6)} ${A.Y(0)} Z`); p.setAttribute("cx", A.X(F[0])); p.setAttribute("cy", A.Y(F[1]));
      [Q, W, dU].forEach((v, i) => { const h = Math.abs(v) * .084, b = B[i]; b.r.setAttribute("y", v >= 0 ? 170 - h : 170); b.r.setAttribute("height", h); b.t.setAttribute("y", v >= 0 ? 163 - h : 185 + h); b.t.textContent = num(v, 0) + " J"; });
      const t1 = F[0] * F[1] / 900 * 300; const d = ["La pressione non cambia.", "Il volume non cambia e il lavoro è nullo.", "La temperatura non cambia, e tutto il calore corrisponde al lavoro.", "Non c'è scambio di calore, e il lavoro è compiuto a spese dell'energia interna."][k]; lett.innerHTML = `${d} Il gas, monoatomico, passa da 300 K a <b>${num(t1, 0)} K</b>. ΔU = Q − W = ${num(Q, 0)} J − ${W < -.5 ? "(" + num(W, 0) + ")" : num(W, 0)} J = <b>${num(dU, 0)} J</b>.`; }
    [s, c].forEach(z => z.addEventListener("input", posa)); posa();
  };

  /* 3 — adiabatica e isoterma */
  ANIM.f23_adiabatica = function (el) {
    const G = [["biatomico", 1.4], ["monoatomico", 5 / 3]];
    const g = svg(el, 760, 340, "anim-f23-adiabatica"), A = piano(g, 60, 280, 400, 235, 10, 1000, 1, 200), is = S("path", { fill: "none", stroke: C.P, "stroke-width": 3 }, g), ad = S("path", { fill: "none", stroke: C.A, "stroke-width": 3 }, g); S("circle", { r: 6, fill: C.K, cx: A.X(6), cy: A.Y(100) }, g); const q1 = S("circle", { r: 7, fill: C.P, stroke: "#fff", "stroke-width": 2 }, g), q2 = S("circle", { r: 7, fill: C.A, stroke: "#fff", "stroke-width": 2 }, g);
    T(g, 490, 78, "lenta, isoterma", 17, C.P, "start"); const a1 = T(g, 490, 104, "", 16, C.K, "start"), a2 = T(g, 490, 128, "", 16, C.K, "start"); T(g, 490, 178, "rapida, adiabatica", 17, C.A, "start"); const b1 = T(g, 490, 204, "", 16, C.K, "start"), b2 = T(g, 490, 228, "", 16, C.K, "start");
    const com = comandi(el), v = cursore(com, "Volume finale (L)", 1.5, 10, .1, 3), s = scelta(com, "Gas", G.map(x => x[0])), lett = lettura(el);
    function posa() { const V = +v.value, e = G[s.value][1], r = 6 / V, pi = 100 * r, pa = 100 * Math.pow(r, e), Ta = 293 * Math.pow(r, e - 1); is.setAttribute("d", via(A, curva(x => 600 / x, 6, V))); ad.setAttribute("d", via(A, curva(x => 100 * Math.pow(6 / x, e), 6, V)));
      q1.setAttribute("cx", A.X(V)); q1.setAttribute("cy", A.Y(pi)); q2.setAttribute("cx", A.X(V)); q2.setAttribute("cy", A.Y(pa)); a1.textContent = `pressione ${num(pi, 0)} kPa`; a2.textContent = "temperatura 293 K"; b1.textContent = `pressione ${num(pa, 0)} kPa`; b2.textContent = `temperatura ${num(Ta, 0)} K`;
      lett.innerHTML = V === 6 ? "Il volume non è cambiato. Sposta il cursore per comprimere il gas o farlo espandere." : `Il gas parte da 6 L, 100 kPa e 20 °C e ${V < 6 ? "viene compresso" : "si espande"} fino a ${num(V)} L. Se la trasformazione è adiabatica la temperatura ${V < 6 ? "sale" : "scende"} a <b>${num(Ta - 273, 0)} °C</b>, e la pressione è ${V < 6 ? "maggiore" : "minore"} di quella dell'isoterma.`; }
    [v, s].forEach(z => z.addEventListener("input", posa)); posa();
  };
})();
