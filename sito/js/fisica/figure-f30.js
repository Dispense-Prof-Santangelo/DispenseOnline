/* FISICA, CAPITOLO 30 — illustrazioni delle curiosità e animazioni (originali). */
(function () {
  const { C, S, T, num, fis, ill, tx, svg, cursore, bottone, comandi, lettura } = window.FIS, I = window.ILLUSTRAZIONI, ANIM = window.ANIM;
  const uccello = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k} 1)"><path d="M-15 -6 Q-10 -22 4 -21 Q8 -28 14 -25 L20 -22 L14 -20 Q14 -8 2 -5 L-22 0 Z" fill="#4b5a52" stroke="${C.K}" stroke-width="1"/><circle cx="11" cy="-23" r="1.3" fill="#fff"/><path d="M-3 -5 V1 M3 -5 V1" stroke="${C.A}" stroke-width="1.8"/></g>`;
  I.f30_uccelli = ill("f30", "uccelli", `<rect width="160" height="120" fill="#cfe3f7"/><path d="M0 120 V104 Q40 94 80 102 T160 98 V120 Z" fill="#8fae7c"/><path d="M128 104 L138 22 L148 104 M118 34 H158 M131 80 L145 80 M134 56 L142 56" stroke="${C.K}" stroke-width="2.2" fill="none"/><path d="M0 58 Q62 66 122 44" stroke="${C.K}" stroke-width="2.6" fill="none"/><path d="M122 34 V44" stroke="${C.A}" stroke-width="4"/><path d="M0 80 Q70 88 160 62" stroke="${C.K}" stroke-width="1.4" fill="none" opacity=".5"/>${uccello(40, 60, 1)}${uccello(80, 57, -1)}`);
  I.f30_lampadina = ill("f30", "lampadina", `<rect width="160" height="120" fill="#2b2f3a"/><circle cx="80" cy="50" r="46" fill="#f4c430" opacity=".22"/><path d="M80 14 a34 34 0 0 1 20 61 q-5 5 -5 13 h-30 q0 -8 -5 -13 a34 34 0 0 1 20 -61 Z" fill="#fff6d8" stroke="#fff" stroke-width="1.6"/><path d="M72 86 L68 52 l5 -7 l4 8 l4 -8 l4 8 l4 -8 l3 7 L88 86" fill="none" stroke="${C.A}" stroke-width="2.4"/><rect x="65" y="88" width="30" height="18" rx="2" fill="#aeb6bf" stroke="${C.K}"/><path d="M65 94 H95 M65 100 H95" stroke="${C.K}"/><path d="M73 106 h14 l-4 6 h-6 Z" fill="${C.K}"/>`);
  I.f30_anguilla = ill("f30", "anguilla", `<rect width="160" height="120" fill="#a9cfe0"/><path d="M0 120 V98 Q50 90 90 100 T160 96 V120 Z" fill="#b79a6a"/><path d="M20 100 Q14 70 22 44 M28 98 Q36 74 30 54 M146 97 Q140 74 148 52" stroke="#5c8a5a" stroke-width="4" fill="none"/><path d="M22 74 Q44 46 72 66 T120 54 Q138 46 144 58 Q142 70 124 68 Q100 72 78 80 Q50 84 22 74 Z" fill="#6b5a45" stroke="${C.K}" stroke-width="1.5"/><path d="M118 67 Q100 72 78 78 Q60 80 44 77" stroke="#d89a4a" stroke-width="3" fill="none"/><circle cx="134" cy="55" r="2" fill="#fff"/><path d="M96 40 l-7 -13 l8 2 l-5 -14 M62 46 l-9 -10 l9 0 l-8 -12 M112 88 l6 -8 l2 8 l8 -9" stroke="#fff" stroke-width="2.2" fill="none"/>`);
  I.f30_tergicristallo = ill("f30", "tergicristallo", `<rect width="160" height="120" fill="#8f9aa6"/><path d="M18 92 L38 22 Q80 12 122 22 L142 92 Q80 82 18 92 Z" fill="#cfe3f7" stroke="${C.K}" stroke-width="3"/><path d="M32 88 L70 34 A66 66 0 0 1 97 78 M88 84 L118 34 A60 60 0 0 1 136 84" fill="#fff" opacity=".55"/>${[[50, 30], [78, 24], [104, 28], [34, 60], [30, 76], [82, 40], [112, 24]].map(p => `<path d="M${p[0]} ${p[1]} q-3 6 0 8 q3 -2 0 -8" fill="${C.B}"/>`).join("")}<path d="M34 90 L70 34 M90 86 L118 34" stroke="${C.K}" stroke-width="3.4" stroke-linecap="round"/><path d="M0 98 Q80 84 160 98 V120 H0 Z" fill="${C.P}" stroke="${C.K}" stroke-width="1.6"/><circle cx="34" cy="92" r="3.5" fill="${C.K}"/><circle cx="90" cy="87" r="3.5" fill="${C.K}"/>`);

  /* elementi per gli schemi */
  const filo = (g, d) => S("path", { d, fill: "none", stroke: C.K, "stroke-width": 2.4 }, g);
  const pila = (g, x, y) => { S("rect", { x: x - 6, y: y - 7, width: 12, height: 14, fill: "#fff" }, g); S("line", { x1: x - 22, y1: y - 7, x2: x + 22, y2: y - 7, stroke: C.K, "stroke-width": 2.6 }, g); S("line", { x1: x - 12, y1: y + 7, x2: x + 12, y2: y + 7, stroke: C.K, "stroke-width": 6 }, g); T(g, x + 34, y - 6, "+", 20); };
  const res = (g, x, y, w, h) => S("rect", { x: x - w / 2, y: y - h / 2, width: w, height: h, fill: C.VC, stroke: C.V, "stroke-width": 2.4 }, g);
  const freccia = (g, x, y, a) => S("path", { d: "M9 0 L-7 -7 L-7 7 Z", fill: C.A, transform: `translate(${x} ${y}) rotate(${a})` }, g);

  /* 1 — prima legge di Ohm */
  ANIM.f30_ohm = function (el) {
    const g = svg(el, 760, 320, "anim-f30-ohm"); filo(g, "M70 60 H290 V260 H70 Z"); pila(g, 70, 160); res(g, 290, 160, 26, 80); freccia(g, 180, 60, 0); freccia(g, 180, 260, 180);
    const tv = T(g, 100, 200, "", 17, C.K, "start"), tr = T(g, 266, 166, "", 17, C.V, "end"), ti = T(g, 180, 42, "", 18, C.A);
    const x0 = 420, y0 = 270, X = v => x0 + v * 24, Y = i => y0 - i * 44;
    for (let v = 0; v <= 12; v += 2) { S("line", { x1: X(v), y1: y0, x2: X(v), y2: Y(5), stroke: "#d5d9df" }, g); T(g, X(v), y0 + 20, v + "", 14); } for (let i = 1; i <= 5; i++) { S("line", { x1: x0, y1: Y(i), x2: X(12), y2: Y(i), stroke: "#d5d9df" }, g); T(g, x0 - 9, Y(i) + 5, i + "", 14, C.K, "end"); }
    S("path", { d: `M${x0} ${Y(5) - 8} V${y0} H${X(12) + 10}`, fill: "none", stroke: C.K, "stroke-width": 2 }, g); T(g, X(12), y0 + 42, "tensione (V)", 15, C.K, "end"); T(g, x0 - 6, Y(5) - 20, "corrente (A)", 15, C.K, "start");
    const l = S("line", { x1: x0, y1: y0, stroke: C.V, "stroke-width": 3 }, g), p = S("circle", { r: 7, fill: C.A }, g), com = comandi(el), V = cursore(com, "Tensione (V)", 0, 12, .5, 6), R = cursore(com, "Resistenza (Ω)", 2.5, 20, .5, 4), lett = lettura(el);
    function posa() { const v = +V.value, r = +R.value, i = v / r, vm = Math.min(12, 5 * r); l.setAttribute("x2", X(vm)); l.setAttribute("y2", Y(vm / r)); p.setAttribute("cx", X(v)); p.setAttribute("cy", Y(Math.min(i, 5))); tv.textContent = num(v, 1) + " V"; tr.textContent = num(r, 1) + " Ω"; ti.textContent = fis(i, 2) + " A"; lett.innerHTML = `La corrente è ${num(v, 1)} V : ${num(r, 1)} Ω = <b>${fis(i, 2)} A</b>. Se cambia la tensione il punto si muove sulla retta, se cambia la resistenza cambia la pendenza della retta.`; }
    [V, R].forEach(z => z.addEventListener("input", posa)); posa();
  };

  /* 2 — serie e parallelo */
  ANIM.f30_serie = function (el) {
    const g = svg(el, 760, 320, "anim-f30-serie"), a = S("g", {}, g), t = [0, 1, 2, 3].map(i => T(g, 470, 70 + 46 * i, "", 17, [C.K, C.V, C.P, C.A][i], "start")); let par = false;
    const com = comandi(el), R1 = cursore(com, "Resistenza 1 (Ω)", 4, 24, 1, 12), R2 = cursore(com, "Resistenza 2 (Ω)", 4, 24, 1, 6), b = bottone(com, "Passa al parallelo", () => { par = !par; b.textContent = par ? "Passa alla serie" : "Passa al parallelo"; posa(); }, true), lett = lettura(el);
    const lamp = (x, y, P, col, n) => { const o = Math.min(.95, .08 + P / 36); S("circle", { cx: x, cy: y, r: 26 + 26 * o, fill: C.A, opacity: o * .3 }, a); S("circle", { cx: x, cy: y, r: 22, fill: "#fff6d8", stroke: col, "stroke-width": 2.6 }, a); S("path", { d: `M${x - 15} ${y - 15} L${x + 15} ${y + 15} M${x - 15} ${y + 15} L${x + 15} ${y - 15}`, stroke: col, "stroke-width": 2.6 }, a); return T(a, x + (par ? 32 : 0), y + (par ? 5 : 46), n, 17, col, par ? "start" : "middle"); };
    function posa() { a.innerHTML = ""; const r1 = +R1.value, r2 = +R2.value, req = par ? r1 * r2 / (r1 + r2) : r1 + r2, i = 12 / req, i1 = par ? 12 / r1 : i, i2 = par ? 12 / r2 : i, P1 = r1 * i1 * i1, P2 = r2 * i2 * i2;
      if (par) { filo(a, "M70 60 H380 V260 H70 Z M230 60 V260"); lamp(230, 160, P1, C.V, "1"); lamp(380, 160, P2, C.P, "2"); [[230, 60], [230, 260]].forEach(p => S("circle", { cx: p[0], cy: p[1], r: 5, fill: C.K }, a)); freccia(a, 230, 100, 90); freccia(a, 380, 100, 90); freccia(a, 150, 60, 0); }
      else { filo(a, "M70 60 H380 V260 H70 Z"); lamp(170, 60, P1, C.V, "1"); lamp(290, 60, P2, C.P, "2"); freccia(a, 230, 60, 0); freccia(a, 230, 260, 180); }
      pila(a, 70, 170); T(a, 84, 212, "12 V", 17, C.K, "start");
      t[0].textContent = `resistenza equivalente ${num(req, 1)} Ω`; t[1].textContent = `lampadina 1, ${fis(i1, 2)} A, ${num(P1, 1)} W`; t[2].textContent = `lampadina 2, ${fis(i2, 2)} A, ${num(P2, 1)} W`; t[3].textContent = `corrente totale ${fis(i, 2)} A`;
      lett.innerHTML = par ? "In parallelo la tensione è la stessa. Fa più luce la lampadina con la resistenza <b>minore</b>." : "In serie la corrente è la stessa. Fa più luce la lampadina con la resistenza <b>maggiore</b>."; if (r1 === r2) lett.innerHTML = "Le due resistenze sono uguali e le lampadine fanno la stessa luce, più intensa in parallelo che in serie."; }
    [R1, R2].forEach(z => z.addEventListener("input", posa)); posa();
  };

  /* 3 — carica e scarica */
  ANIM.f30_rc = function (el) {
    const g = svg(el, 760, 330, "anim-f30-rc"), x0 = 80, y0 = 270, X = t => x0 + t * 15, Y = v => y0 - v * 21;
    for (let t = 0; t <= 40; t += 5) { S("line", { x1: X(t), y1: y0, x2: X(t), y2: Y(10), stroke: "#d5d9df" }, g); T(g, X(t), y0 + 20, t + "", 14); } for (let v = 2; v <= 10; v += 2) { S("line", { x1: x0, y1: Y(v), x2: X(40), y2: Y(v), stroke: "#d5d9df" }, g); T(g, x0 - 9, Y(v) + 5, v + "", 14, C.K, "end"); }
    S("path", { d: `M${x0} ${Y(10) - 14} V${y0} H${X(40) + 14}`, fill: "none", stroke: C.K, "stroke-width": 2 }, g); T(g, X(40), y0 + 44, "tempo (s)", 15, C.K, "end"); T(g, x0 - 6, 28, "tensione sul condensatore (V)", 15, C.K, "start");
    const cur = S("path", { fill: "none", "stroke-width": 3.4 }, g), lt = S("path", { fill: "none", stroke: C.G, "stroke-width": 1.8, "stroke-dasharray": "6 5" }, g), p = S("circle", { r: 7, fill: C.A }, g), tt = T(g, 0, 0, "", 16, C.A, "start"); let car = true;
    const com = comandi(el), R = cursore(com, "Resistenza (kΩ)", 10, 100, 5, 50), K = cursore(com, "Capacità (µF)", 20, 150, 10, 100), b = bottone(com, "Mostra la scarica", () => { car = !car; b.textContent = car ? "Mostra la scarica" : "Mostra la carica"; posa(); }, true), lett = lettura(el);
    function posa() { const tau = R.value * K.value / 1000, f = t => car ? 10 * (1 - Math.exp(-t / tau)) : 10 * Math.exp(-t / tau); let d = ""; for (let k = 0; k <= 200; k++) d += (k ? "L" : "M") + X(k / 5).toFixed(1) + " " + Y(f(k / 5)).toFixed(1); cur.setAttribute("d", d); cur.setAttribute("stroke", car ? C.V : C.P); const u = X(tau), w = Y(f(tau)); p.setAttribute("cx", u); p.setAttribute("cy", w); lt.setAttribute("d", `M${x0} ${w} H${u} V${y0}`); tt.textContent = `${num(f(tau), 1)} V`; tt.setAttribute("x", u + 13); tt.setAttribute("y", car ? w + 20 : w - 8);
      lett.innerHTML = `Costante di tempo ${num(+R.value, 0)} kΩ · ${num(+K.value, 0)} µF = <b>${num(tau, 2)} s</b>. ` + (car ? "Dopo questo intervallo la tensione ha raggiunto il 63% di 10 V." : "Dopo questo intervallo resta il 37% dei 10 V iniziali."); }
    [R, K].forEach(z => z.addEventListener("input", posa)); posa();
  };
})();
