/* FISICA, CAPITOLO 15 — illustrazioni delle curiosità e animazioni (originali). */
(function () {
  const { C, S, T, num, fis, ill, tx, svg, cursore, bottone, comandi, lettura } = window.FIS, I = window.ILLUSTRAZIONI, ANIM = window.ANIM;
  const stelle = v => v.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.2" fill="#fff"/>`).join("");
  I.f15_luna = ill("f15", "luna", `<rect width="160" height="120" fill="#16202c"/>${stelle([[18, 18], [52, 12], [80, 34], [30, 52], [96, 14], [66, 62], [150, 96], [110, 104]])}<circle cx="18" cy="112" r="42" fill="#3f7fc4"/><path d="M2 84 q14 -10 26 0 q0 12 -12 12 q-10 2 -14 -12 M30 96 q12 -6 18 6 q-6 14 -16 10 Z" fill="#69a45a"/><circle cx="130" cy="34" r="26" fill="#d9dadd"/><circle cx="138" cy="26" r="5" fill="#c1c3c8"/><circle cx="126" cy="48" r="4" fill="#c1c3c8"/><circle cx="143" cy="42" r="3" fill="#c1c3c8"/><path d="M46 80 L108 44" stroke="${C.V}" stroke-width="7" opacity=".45"/><path d="M46 80 L108 44" stroke="#7fe08f" stroke-width="2.4"/><rect x="102" y="35" width="13" height="13" transform="rotate(-30 108 42)" fill="#eef5ee" stroke="${C.K}" stroke-width="1.2"/><path d="M42 76 l8 8" stroke="#f2efe6" stroke-width="5"/>`);
  I.f15_ambulanza = ill("f15", "ambulanza", `<rect width="160" height="120" fill="#dfe7e4"/><path d="M0 88 H160 V120 H0 Z" fill="#8a8f98"/><path d="M12 92 V46 Q12 36 22 36 H70 Q80 36 80 46 V92 Z" fill="#fff" stroke="${C.K}" stroke-width="1.8"/><path d="M20 42 H72 L76 58 H16 Z" fill="#cfe3f7" stroke="${C.K}" stroke-width="1.2"/><rect x="38" y="29" width="16" height="7" fill="${C.B}"/><g transform="translate(46 75) scale(-1 1)">${tx(0, 0, "AMBULANZA", 9.6, C.A)}</g><circle cx="21" cy="84" r="4" fill="#f4c430"/><circle cx="71" cy="84" r="4" fill="#f4c430"/><rect x="16" y="92" width="12" height="9" fill="#333"/><rect x="64" y="92" width="12" height="9" fill="#333"/><path d="M92 22 h54 q8 0 8 9 v30 q0 9 -8 9 h-54 q-6 0 -6 -9 v-30 q0 -9 6 -9 Z" fill="#cfe0dc" stroke="${C.K}" stroke-width="4"/><path d="M101 62 V38 q0 -6 6 -6 h26 q6 0 6 6 V62 Z" fill="#fff" stroke="${C.K}" stroke-width="1.2"/><path d="M106 35 h28 l2 9 h-32 Z" fill="#cfe3f7"/>${tx(120, 55, "AMBULANZA", 5.6, C.A)}`);
  I.f15_miraggio = ill("f15", "miraggio", `<rect width="160" height="64" fill="#bfe0f2"/><circle cx="132" cy="16" r="9" fill="#f4c430"/><path d="M0 64 L30 48 L56 60 L92 44 L126 60 L160 50 V64 Z" fill="#a8987a"/><rect y="62" width="160" height="58" fill="#dcc894"/><path d="M74 62 H86 L132 120 H28 Z" fill="#5c6066"/><path d="M80 82 V92 M80 100 V114" stroke="#fff" stroke-width="3"/><path d="M66 72 q14 -5 28 0 q3 3 -2 5 q-12 4 -25 0 q-4 -2 -1 -5" fill="#cfeaf7" opacity=".95"/><path d="M70 74 h8 M83 75 h7" stroke="#fff" stroke-width="1.2"/><rect x="75" y="58" width="9" height="7" rx="1.5" fill="${C.A}"/>`);
  I.f15_galileo = ill("f15", "galileo", `<rect width="160" height="120" fill="#16202c"/>${stelle([[14, 12], [40, 24], [60, 8], [146, 70], [90, 60], [24, 44]])}<path d="M0 104 H160 V120 H0 Z" fill="#33413a"/><circle cx="122" cy="26" r="11" fill="#e3b878"/><path d="M112 22 H132 M111.500 28 H132.500" stroke="#a9723e" stroke-width="2.4"/>${[96, 105, 142, 151].map((x, i) => `<circle cx="${x}" cy="${26 + (i % 2 ? -1 : 1)}" r="1.900" fill="#fff"/>`).join("")}<path d="M24 104 Q24 72 42 70 Q58 72 58 104 Z" fill="#4a3a2c"/><path d="M32 72 q10 8 18 0 l-2 -6 h-14 Z" fill="#fff"/><circle cx="42" cy="56" r="11" fill="#f0c9a4"/><path d="M33 60 Q42 80 51 60 Q42 66 33 60 Z" fill="#8a6a4a"/><path d="M31 54 Q32 42 43 43 Q52 44 53 51 Q42 47 31 54 Z" fill="#5a4330"/><path d="M52 54 L96 34" stroke="${C.K}" stroke-width="10"/><path d="M52 54 L96 34" stroke="#b98d55" stroke-width="7"/><path d="M50 82 L68 52" stroke="#4a3a2c" stroke-width="8" stroke-linecap="round"/><path d="M76 46 L70 104 M76 46 L88 104" stroke="#8a6a4a" stroke-width="3"/>`);

  /* raggio con la punta a metà */
  const raggio = (g, x1, y1, x2, y2, col, d) => { S("line", { x1, y1, x2, y2, stroke: col, "stroke-width": d ? 2 : 2.8, ...(d ? { "stroke-dasharray": "8 6" } : {}) }, g); const l = Math.hypot(x2 - x1, y2 - y1); if (d || l < 40) return; const a = Math.atan2(y2 - y1, x2 - x1), x = x1 + (x2 - x1) * .5, y = y1 + (y2 - y1) * .5, p = t => `${x - 11 * Math.cos(a + t)} ${y - 11 * Math.sin(a + t)}`; S("path", { d: `M${x + 6 * Math.cos(a)} ${y + 6 * Math.sin(a)} L${p(.45)} L${p(-.45)} Z`, fill: col }, g); };
  const freccia = (g, x, y, h, col, d) => { const e = h > 0 ? 1 : -1, q = Math.min(14, Math.abs(h) * .5); S("line", { x1: x, y1: y, x2: x, y2: y - h + e * q * .7, stroke: col, "stroke-width": 5, ...(d ? { "stroke-dasharray": "6 4" } : {}) }, g); S("path", { d: `M${x} ${y - h} L${x - q * .6} ${y - h + e * q} L${x + q * .6} ${y - h + e * q} Z`, fill: col }, g); };
  const cornice = (g, id) => { const d = S("defs", {}, g), c = S("clipPath", { id }, d); S("rect", { x: 2, y: 2, width: 756, height: 316 }, c); return S("g", { "clip-path": `url(#${id})` }, g); };

  /* 1 e 3 — immagine di uno specchio o di una lente: stessa legge, scala 3 px = 1 cm */
  function immagine(el, nome, lente) {
    const g = svg(el, 760, 330, "anim-f15-" + nome), k = 3, y = 160, xv = lente ? 400 : 470, z = cornice(g, "clip-f15-" + nome), com = comandi(el); let conv = true;
    const b = bottone(com, "", () => { conv = !conv; posa(); }), P = cursore(com, "Distanza dell'oggetto p (cm)", 10, 120, 1, 75), F = cursore(com, "Distanza focale (cm)", 15, 40, 1, 25), lett = lettura(el);
    function posa() {
      const p = +P.value, f = (conv ? 1 : -1) * F.value, h = 42, inf = Math.abs(p - f) < 1e-9, q = inf ? Infinity : p * f / (p - f), G = inf ? 0 : -q / p, hi = G * h, s = lente ? 1 : -1; z.innerHTML = "";
      b.textContent = lente ? (conv ? "Passa alla lente divergente" : "Passa alla lente convergente") : (conv ? "Passa allo specchio convesso" : "Passa allo specchio concavo");
      S("line", { x1: 4, y1: y, x2: 756, y2: y, stroke: C.G, "stroke-width": 1.6 }, z);
      const Hh = 130;
      if (lente) S("path", { d: conv ? `M${xv} ${y - Hh} Q${xv + 34} ${y} ${xv} ${y + Hh} Q${xv - 34} ${y} ${xv} ${y - Hh} Z` : `M${xv - 15} ${y - Hh} H${xv + 15} Q${xv - 9} ${y} ${xv + 15} ${y + Hh} H${xv - 15} Q${xv + 9} ${y} ${xv - 15} ${y - Hh} Z`, fill: "#dcf0f2", stroke: C.P, "stroke-width": 2.5 }, z);
      else { const R = 2 * F.value * k * 1.9, e = conv ? -1 : 1, sg = R - Math.sqrt(R * R - Hh * Hh); S("path", { d: `M${xv + e * sg} ${y - Hh} Q${xv - e * sg} ${y} ${xv + e * sg} ${y + Hh}`, fill: "none", stroke: C.K, "stroke-width": 5 }, z); }
      const xo = xv - p * k, xF = lente ? xv + f * k : xv - f * k, U = 900;
      /* raggio parallelo all'asse, poi per il fuoco; raggio per il centro della lente o per il vertice dello specchio */
      const m1 = h / (f * k), m2 = h / (p * k), xi = xv + s * q * k;
      raggio(z, xo, y - h, xv, y - h, C.A); raggio(z, xo, y - h, xv, y, C.V);
      const L = inf || q < 0 ? 330 : Math.min(700, q * k * 1.25), dx = s * L; raggio(z, xv, y - h, xv + dx, y - h + m1 * L, C.A); raggio(z, xv, y, xv + dx, y + m2 * L, C.V);
      if (!inf && q < 0) { raggio(z, xv, y - h, xi, y - hi, C.A, 1); raggio(z, xv, y, xi, y - hi, C.V, 1); }
      const fu = [xF], T_ = (...a) => { const e = T(...a); e.setAttribute("stroke", "#fff"); e.setAttribute("stroke-width", 6); e.setAttribute("paint-order", "stroke"); return e; }; if (lente) fu.push(xv - f * k); fu.forEach(x => S("circle", { cx: x, cy: y, r: 5, fill: C.K }, z)); /* nomi dei punti dove non passano raggi */
      if (lente) { T_(z, xF + (conv ? 14 : 0), conv ? y - 12 : y + 24, conv ? "F′" : "F", 17); T_(z, xv - f * k + (conv ? 0 : 14), conv ? y + 20 : y - 12, conv ? "F" : "F′", 17); }
      else if (!conv) T_(z, xF, y + 24, "F", 17);
      else [[xF, "F"], [xv - 2 * f * k, "C"]].forEach(([x, n]) => { S("circle", { cx: x, cy: y, r: 5, fill: C.K }, z); S("line", { x1: x, y1: y - 6, x2: x, y2: y - 52, stroke: C.G, "stroke-width": 1.4, "stroke-dasharray": "3 4" }, z); T_(z, x, y - 62, n, 17); });
      freccia(z, xo, y, h, C.K); if (!inf) freccia(z, xi, y, hi, C.A, q < 0);
      const fuori = !inf && (xi < 4 || xi > 756 || Math.abs(hi) > 155);
      lett.innerHTML = `${lente ? "Lente " + (conv ? "convergente" : "divergente") : "Specchio " + (conv ? "concavo" : "convesso")}, <i>p</i> = <b>${p} cm</b>, <i>f</i> = <b>${num(f)} cm</b>. ` + (inf ? "L'oggetto è nel fuoco. I raggi escono paralleli e l'immagine non si forma." : `Risulta <i>q</i> = <b>${num(q, 1)} cm</b> e <i>G</i> = <b>${num(G, 2)}</b>. Immagine ${q > 0 ? "reale e capovolta" : "virtuale e diritta"}, ${Math.abs(Math.abs(G) - 1) < 1e-9 ? "uguale all'oggetto" : Math.abs(G) > 1 ? "ingrandita" : "rimpicciolita"}.` + (fuori ? " L'immagine esce dal disegno." : ""));
      P.setAttribute("aria-valuetext", p + " centimetri"); F.setAttribute("aria-valuetext", F.value + " centimetri");
    }
    [P, F].forEach(c => c.addEventListener("input", posa)); posa();
  }
  ANIM.f15_specchio = el => immagine(el, "specchio", false);
  ANIM.f15_lente = el => immagine(el, "lente", true);

  /* 2 — rifrazione con le semicorde e riflessione totale */
  ANIM.f15_rifrazione = function (el) {
    const g = svg(el, 760, 340, "anim-f15-rifrazione"), x = 230, y = 170, R = 150, z = S("g", {}, g), casi = [["aria", 1, "acqua", 1.33], ["aria", 1, "vetro", 1.5], ["acqua", 1.33, "aria", 1], ["vetro", 1.5, "aria", 1]]; let c = casi[2];
    const t = [0, 1, 2, 3].map(i => T(g, 470, 90 + 38 * i, "", 18, [C.A, C.A, C.V, C.V][i], "start")), st = T(g, 470, 262, "", 19, C.K, "start");
    const com = comandi(el), a = cursore(com, "Angolo di incidenza", 0, 85, 1, 35); casi.forEach(k => bottone(com, `${k[0]} → ${k[2]}`, () => { c = k; posa(); }, true)); const lett = lettura(el), sc = v => 10 * Math.sin(v * Math.PI / 180), tinta = m => m === "acqua" ? "#cfe3f7" : m === "vetro" ? "#dcf0f2" : "#ffffff";
    function posa() {
      z.innerHTML = ""; const al = +a.value, sa = sc(al), sb = sa * c[1] / c[3], tot = sb > 10, be = tot ? 0 : Math.asin(sb / 10) * 180 / Math.PI, u = al * Math.PI / 180, w = be * Math.PI / 180, lim = c[1] > c[3] ? Math.asin(c[3] / c[1]) * 180 / Math.PI : 0;
      S("rect", { x: 30, y: 10, width: 400, height: 160, fill: tinta(c[0]) }, z); S("rect", { x: 30, y: 170, width: 400, height: 160, fill: tinta(c[2]) }, z); S("line", { x1: 30, y1: y, x2: 430, y2: y, stroke: C.K, "stroke-width": 2.4 }, z); S("line", { x1: x, y1: 12, x2: x, y2: 328, stroke: C.G, "stroke-width": 1.8, "stroke-dasharray": "7 5" }, z); S("circle", { cx: x, cy: y, r: R, fill: "none", stroke: C.G, "stroke-width": 1.6 }, z);
      const A = [x - R * Math.sin(u), y - R * Math.cos(u)], B = [x + R * Math.sin(w), y + R * Math.cos(w)]; raggio(z, A[0], A[1], x, y, C.A);
      if (al) S("line", { x1: A[0], y1: A[1], x2: x, y2: A[1], stroke: C.A, "stroke-width": 3, "stroke-dasharray": "8 4" }, z);
      if (tot) raggio(z, x, y, x + R * Math.sin(u), A[1], C.A); else { raggio(z, x, y, B[0], B[1], C.V); if (al) S("line", { x1: B[0], y1: B[1], x2: x, y2: B[1], stroke: C.V, "stroke-width": 3, "stroke-dasharray": "8 4" }, z); }
      T(z, 424, 36, c[0], 17, C.K, "end"); T(z, 424, 318, c[2], 17, C.K, "end");
      t[0].textContent = `α = ${al}°`; t[1].textContent = `a = ${fis(sa, 2)} cm`; t[2].textContent = tot ? "nessun raggio rifratto" : `β = ${fis(be, 0)}°`; t[3].textContent = tot ? "" : `b = ${fis(sb, 2)} cm`; st.textContent = tot ? "riflessione totale" : ""; st.setAttribute("fill", C.A);
      lett.innerHTML = tot ? `Dovrebbe essere <i>b</i> = ${fis(sb, 2)} cm, più del raggio della circonferenza, che è 10 cm. Il raggio rifratto non esiste.` : `Il rapporto <i>a</i> : <i>b</i> è uguale a <i>n</i><sub>2</sub> : <i>n</i><sub>1</sub> = <b>${fis(c[3] / c[1], 2)}</b> per ogni angolo.` + (lim ? ` L'angolo limite è circa <b>${fis(lim, 0)}°</b>.` : " In questo verso la riflessione totale non è possibile."); a.setAttribute("aria-valuetext", al + " gradi");
    }
    a.addEventListener("input", posa); posa();
  };
})();
