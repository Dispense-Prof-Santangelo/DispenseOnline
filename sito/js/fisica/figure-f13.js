/* FISICA, CAPITOLO 13 — illustrazioni delle curiosità e animazioni (originali). */
(function () {
  const { C, S, T, num, fis, ill, tx, svg, freccia, cursore, comandi, lettura } = window.FIS, I = window.ILLUSTRAZIONI, ANIM = window.ANIM;
  I.f13_celsius = ill("f13", "celsius", `<rect width="160" height="120" fill="#f5ede2"/><rect x="50" y="8" width="60" height="104" rx="5" fill="#d9b98a" stroke="${C.K}" stroke-width="1.6"/><rect x="74" y="16" width="9" height="76" rx="4" fill="#fff" stroke="${C.K}" stroke-width="1.2"/><circle cx="78.5" cy="97" r="8" fill="${C.A}" stroke="${C.K}"/><rect x="76.8" y="58" width="3.4" height="36" fill="${C.A}"/>${[0, 1, 2, 3, 4, 5].map(k => `<path d="M86 ${22 + k * 13} h7" stroke="${C.K}" stroke-width="1.3"/>`).join("")}${tx(101, 26, "0", 11)}${tx(101, 91, "100", 9)}<path d="M28 88 V32 M22 40 l6 -9 l6 9" stroke="${C.V}" stroke-width="3" fill="none"/><path d="M132 32 V88 M126 80 l6 9 l6 -9" stroke="${C.P}" stroke-width="3" fill="none"/>`);
  I.f13_browniano = ill("f13", "browniano", `<rect width="160" height="120" fill="#e9eef0"/><circle cx="80" cy="60" r="54" fill="#dcf0f2" stroke="${C.K}" stroke-width="3"/>${[[50, 34], [66, 22], [98, 26], [116, 44], [44, 66], [60, 92], [92, 98], [118, 78], [104, 62], [72, 72], [54, 52], [84, 40]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="2.4" fill="#7fa6c9"/>`).join("")}<path d="M48 80 L62 70 L55 58 L70 50 L66 38 L84 46 L90 34 L98 50 L88 60 L104 70 L96 82 L82 76" fill="none" stroke="${C.V}" stroke-width="2.2" stroke-linejoin="round"/><circle cx="82" cy="76" r="7.5" fill="${C.A}" stroke="${C.K}" stroke-width="1.3"/>`);
  I.f13_torre = ill("f13", "torre", `<rect width="160" height="120" fill="#cfe3f7"/><circle cx="130" cy="26" r="13" fill="#f4c430"/><rect y="106" width="160" height="14" fill="#a9c98f"/><path d="M38 106 Q66 74 72 14 H76 Q82 74 110 106 H94 Q88 88 74 88 Q60 88 54 106 Z" fill="#8a7560" stroke="${C.K}" stroke-width="1.3"/><path d="M57 80 H91 M65 52 H83" stroke="${C.K}" stroke-width="4"/><path d="M61 78 L82 54 M87 78 L66 54 M68 50 L77 26 M80 50 L71 26" stroke="#f5ede2" stroke-width="1.3"/><path d="M74 14 V6" stroke="${C.K}" stroke-width="2"/><path d="M30 14 H66" stroke="${C.V}" stroke-width="1.5" stroke-dasharray="4 3"/><path d="M34 34 V9 M29 15 l5 -7 l5 7" stroke="${C.V}" stroke-width="2.4" fill="none"/>`);
  I.f13_roccia = ill("f13", "roccia", `<rect width="160" height="120" fill="#dfe8ee"/><path d="M0 120 V104 H160 V120 Z" fill="#b9c4ba"/><path d="M18 106 L30 48 L62 26 L76 34 L80 106 Z" fill="#9a938a" stroke="${C.K}" stroke-width="1.6"/><path d="M84 106 L92 32 L122 38 L142 70 L146 106 Z" fill="#8c857c" stroke="${C.K}" stroke-width="1.6"/><path d="M76 34 L92 32 L84 106 H80 Z" fill="#cfe3f7" stroke="#7fa6c9" stroke-width="1.4"/><path d="M81 40 L86 52 L82 62 L84 78" stroke="#fff" stroke-width="1.6" fill="none"/><path d="M70 60 H50 M56 54 l-7 6 l7 6 M96 60 H116 M110 54 l7 6 l-7 6" stroke="${C.A}" stroke-width="3" fill="none"/>${[[24, 16], [48, 10], [104, 14], [136, 22]].map(p => `<path d="M${p[0] - 4} ${p[1]} h8 M${p[0]} ${p[1] - 4} v8 M${p[0] - 3} ${p[1] - 3} l6 6 M${p[0] + 3} ${p[1] - 3} l-6 6" stroke="#7fa6c9" stroke-width="1.1"/>`).join("")}`);

  /* 1 — la stessa temperatura su tre scale */
  ANIM.f13_scale = function (el) {
    const g = svg(el, 760, 330, "anim-f13-scale"), y0 = 280, yt = 60, q = (y0 - yt) / 160, Y = t => y0 - (t + 40) * q, D = [["Celsius", "°C", C.V, t => t, 20], ["Fahrenheit", "°F", C.A, t => 1.8 * t + 32, 36], ["Kelvin", "K", C.P, t => t + 273, 20]], out = [];
    D.forEach(([n, u, col, f, p], k) => { const x = 130 + 230 * k; S("rect", { x: x - 11, y: yt - 14, width: 22, height: y0 - yt + 24, rx: 11, fill: "#fff", stroke: C.K, "stroke-width": 2 }, g); S("circle", { cx: x, cy: y0 + 20, r: 19, fill: col, stroke: C.K, "stroke-width": 2 }, g); const l = S("rect", { x: x - 5, width: 10, fill: col }, g);
      for (let t = -40; t <= 120; t += 20) { S("line", { x1: x + 13, y1: Y(t), x2: x + 23, y2: Y(t), stroke: C.K, "stroke-width": 1.6 }, g); T(g, x + 29, Y(t) + 5, num(f(t), 0), 14, C.K, "start"); }
      T(g, x, 30, `${n} (${u})`, 18, col); out.push([l, T(g, x - 20, 0, "", 20, col, "end"), f, u]); });
    const com = comandi(el), c = cursore(com, "Temperatura (°C)", -40, 120, 1, 25), lett = lettura(el);
    function posa() { const t = +c.value; out.forEach(([l, w, f, u]) => { l.setAttribute("y", Y(t)); l.setAttribute("height", y0 + 10 - Y(t)); w.setAttribute("y", Y(t) + 6); w.textContent = num(f(t), 0); });
      lett.innerHTML = `<b>${num(t, 0)} °C = ${num(1.8 * t + 32, 1)} °F = ${num(t + 273, 0)} K</b>. ` + (t === -40 ? "Qui le scale Celsius e Fahrenheit segnano lo stesso numero." : t === 0 ? "È la temperatura del ghiaccio che fonde." : t === 100 ? "È la temperatura dell'acqua che bolle alla pressione atmosferica normale." : "Un aumento di 1 °C corrisponde a 1 K e a 1,8 °F."); c.setAttribute("aria-valuetext", num(t, 0) + " gradi Celsius"); }
    c.addEventListener("input", posa); posa();
  };

  /* 2 — dilatazione lineare */
  ANIM.f13_dilatazione = function (el) {
    const M = [["vetro", 9, "#cfe3f7"], ["acciaio", 12, "#9aa0a8"], ["rame", 17, "#c98055"], ["ottone", 19, "#e7b04b"], ["alluminio", 23, "#cfd6dc"], ["piombo", 29, "#767c86"]];
    const g = svg(el, 760, 250, "anim-f13-dilatazione"), x0 = 60, y = 100; S("rect", { x: 40, y: 70, width: 20, height: 104, fill: "#666", stroke: C.K }, g); const b = S("rect", { x: x0, y, height: 44, stroke: C.K, "stroke-width": 2 }, g), d = S("rect", { y, height: 44, fill: C.AC, stroke: C.A, "stroke-width": 2 }, g), v = S("line", { y1: 62, y2: 176, stroke: C.G, "stroke-width": 1.6, "stroke-dasharray": "6 5" }, g), n = T(g, 0, y + 28, "", 18), f = freccia(g, C.A, 3), a = T(g, 0, y + 29, "", 19, C.A, "start"), lt = T(g, 0, 212, "", 17, C.V);
    T(g, 40, 32, "allungamento ingrandito 50 volte rispetto alla sbarra", 15, C.K, "start");
    const com = comandi(el), m = cursore(com, "Materiale", 0, 5, 1, 1), l = cursore(com, "Lunghezza iniziale (m)", 1, 10, .5, 6), t = cursore(com, "Aumento di temperatura (°C)", 0, 100, 5, 60), lett = lettura(el);
    function posa() { const [nm, k, col] = M[m.value], L = +l.value, D = +t.value, mm = k * 1e-3 * L * D, w = L * 48, e = mm / 1000 * 48 * 50; b.setAttribute("width", w); b.setAttribute("fill", col); d.setAttribute("x", x0 + w); d.setAttribute("width", Math.max(e, .1)); d.setAttribute("visibility", e > .2 ? "visible" : "hidden"); v.setAttribute("x1", x0 + w); v.setAttribute("x2", x0 + w);
      n.setAttribute("x", x0 + Math.max(w / 2, 34)); n.textContent = L >= 2 ? nm : ""; a.setAttribute("x", x0 + w + e + 14); a.textContent = `Δl = ${num(mm, 1)} mm`; lt.setAttribute("x", x0 + Math.max(w / 2, 40)); lt.textContent = `l₀ = ${num(L, 1)} m`; f.posa(x0 + w, 160, x0 + w + e, 160);
      lett.innerHTML = `Una sbarra di <b>${nm}</b>, con λ = ${k} · 10<sup>−6</sup> K<sup>−1</sup>, lunga ${num(L, 1)} m e scaldata di ${D} °C si allunga di <b>${num(mm, 1)} mm</b>.`; m.setAttribute("aria-valuetext", nm); }
    [m, l, t].forEach(z => z.addEventListener("input", posa)); posa();
  };

  /* 3 — il volume dell'acqua tra 0 e 10 gradi */
  ANIM.f13_acqua = function (el) {
    const V = t => t >= 4 ? 1000.03 + .0081 * (t - 4) ** 2 - .0001 * (t - 4) ** 3 : 1000.03 + .0081 * (t - 4) ** 2;
    const g = svg(el, 760, 340, "anim-f13-acqua"), X = t => 340 + t * 38, Y = v => 290 - (v - 1000) * 800;
    for (let t = 0; t <= 10; t++) { S("line", { x1: X(t), y1: Y(1000), x2: X(t), y2: Y(1000.3), stroke: "#d5d9df" }, g); T(g, X(t), 312, t + "", 14); }
    for (let k = 0; k <= 6; k++) { S("line", { x1: X(0), y1: Y(1000 + k * .05), x2: X(10), y2: Y(1000 + k * .05), stroke: "#d5d9df" }, g); T(g, X(0) - 8, Y(1000 + k * .05) + 5, fis(1000 + k * .05, 2), 13, C.K, "end"); }
    T(g, X(0), 32, "volume di 1 kg d'acqua (cm³)", 15, C.K, "start"); T(g, X(10), 333, "temperatura (°C)", 15, C.K, "end");
    let p = ""; for (let t = 0; t <= 10.01; t += .2) p += `${p ? "L" : "M"}${X(t).toFixed(1)} ${Y(V(t)).toFixed(1)} `; S("path", { d: p, fill: "none", stroke: C.P, "stroke-width": 3 }, g);
    const tr = S("line", { stroke: C.A, "stroke-width": 1.6, "stroke-dasharray": "5 4" }, g), pt = S("circle", { r: 7, fill: C.A, stroke: "#fff", "stroke-width": 2 }, g);
    const ac = S("rect", { x: 72, width: 116, fill: C.BC }, g), su = S("line", { x1: 72, x2: 188, stroke: C.B, "stroke-width": 2.5 }, g); S("path", { d: "M70 90 V290 H190 V90", fill: "none", stroke: C.K, "stroke-width": 3 }, g); S("line", { x1: 60, x2: 200, y1: 190, y2: 190, stroke: C.A, "stroke-width": 1.6, "stroke-dasharray": "5 4" }, g); T(g, 130, 66, "livello ingrandito", 15);T(g, 206, 195, "a 4 °C", 14, C.A, "start");
    const com = comandi(el), c = cursore(com, "Temperatura (°C)", 0, 10, .5, 1), lett = lettura(el);
    function posa() { const t = +c.value, v = V(t), h = 190 - (v - V(4)) * 330; pt.setAttribute("cx", X(t)); pt.setAttribute("cy", Y(v)); [["x1", X(t)], ["x2", X(t)], ["y1", Y(v)], ["y2", Y(1000)]].forEach(([k, z]) => tr.setAttribute(k, z)); ac.setAttribute("y", h); ac.setAttribute("height", 288 - h); su.setAttribute("y1", h); su.setAttribute("y2", h);
      lett.innerHTML = `Il volume di 1 kg d'acqua a ${num(t, 1)} °C è <b>${fis(v, 2)} cm³</b>. ` + (t === 4 ? "Il volume è minimo e la densità è massima." : t < 4 ? "Sotto 4 °C l'acqua, scaldandosi, si contrae." : "Sopra 4 °C l'acqua, scaldandosi, si dilata."); c.setAttribute("aria-valuetext", num(t, 1) + " gradi Celsius"); }
    c.addEventListener("input", posa); posa();
  };
})();
