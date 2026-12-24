/* FISICA, CAPITOLO 1 — illustrazioni delle curiosità e animazioni (originali). Si carica dopo illustrazioni.js e animazioni.js. */
(function () {
  const K = "#1c2333", V = "#146634", VC = "#dcefe1", A = "#b4501a", B = "#1f4fa3", G = "#9aa0a8";
  const I = window.ILLUSTRAZIONI, ANIM = window.ANIM;
  const s = (nome, c) => `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img" data-d="ill-f1-${nome}">${c}</svg>`;
  const tx = (x, y, t, d, c, extra) => `<text x="${x}" y="${y}" font-size="${d}" text-anchor="middle" fill="${c || K}" font-family="Inter, Arial, sans-serif" font-weight="700" ${extra || ""}>${t}</text>`;

  I.f1_sonda = s("sonda", `<rect width="160" height="120" fill="#10182e"/>${[[14, 20], [40, 60], [70, 12], [96, 30], [24, 96], [60, 104], [84, 70]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.2" fill="#fff"/>`).join("")}
    <circle cx="150" cy="104" r="46" fill="#c4562f"/><path d="M116 92 q14 -10 30 -2 M112 108 q20 6 40 -2" stroke="#8f3a1c" stroke-width="3" fill="none"/>
    <g transform="translate(46 46) rotate(18)"><rect x="-9" y="-8" width="18" height="16" fill="#e4e7ec" stroke="#fff"/><rect x="-36" y="-5" width="24" height="10" fill="#4a78c8" stroke="#cfe0ff"/><rect x="12" y="-5" width="24" height="10" fill="#4a78c8" stroke="#cfe0ff"/><path d="M0 -8 v-7 M-6 -15 q6 5 12 0" stroke="#fff" fill="none" stroke-width="1.6"/></g>
    <path d="M58 60 Q92 78 108 78" stroke="#fff" stroke-dasharray="4 4" fill="none"/><rect x="80" y="8" width="34" height="15" fill="#fff"/><rect x="122" y="8" width="36" height="15" fill="#fff"/>${tx(97, 19, "libbre", 9)}${tx(140, 19, "newton", 9)}${tx(118, 20, "≠", 12, "#ffd257")}`);
  I.f1_sabbia = s("sabbia", `<rect width="160" height="120" fill="#1b2546"/>${[[12, 16], [30, 40], [52, 14], [118, 20], [140, 44], [150, 12], [100, 46], [20, 62], [134, 66]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.4" fill="#fff"/>`).join("")}
    <path d="M0 120 V104 Q40 96 58 78 Q80 52 102 78 Q122 98 160 104 V120 Z" fill="#e2bd74"/>${[...Array(46)].map((_, i) => `<circle cx="${20 + (i * 37) % 122}" cy="${100 + (i * 11) % 17}" r="1" fill="#a97b33"/>`).join("")}
    <text x="80" y="40" font-size="24" text-anchor="middle" fill="#ffd257" font-family="serif" font-weight="700">10<tspan font-size="15" dy="-9">63</tspan></text>`);
  I.f1_orologio = s("orologio", `<rect width="160" height="120" fill="#eaf2fb"/><g transform="translate(40 26) rotate(-20)"><rect x="-8" y="-8" width="16" height="16" fill="${G}" stroke="${K}"/><rect x="-32" y="-5" width="22" height="10" fill="${B}"/><rect x="10" y="-5" width="22" height="10" fill="${B}"/></g>
    <path d="M54 42 L96 78" stroke="${A}" stroke-width="2" stroke-dasharray="5 4"/><rect x="94" y="58" width="32" height="54" rx="4" fill="${K}"/><rect x="97" y="63" width="26" height="42" fill="#d6ede0"/><path d="M97 88 L123 74 M106 63 L114 105" stroke="#fff" stroke-width="4"/><path d="M110 90 c-9 -11 -5 -17 0 -17 s9 6 0 17 Z" fill="#c8373b"/>
    <circle cx="34" cy="88" r="21" fill="#fff" stroke="${K}" stroke-width="2.5"/><path d="M34 88 V74 M34 88 L44 93" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/>`);
  I.f1_kilo = s("kilo", `<rect width="160" height="120" fill="#f7f5f0"/><rect x="20" y="104" width="120" height="8" fill="#8a6a2f"/>${[[52, 92], [40, 72], [28, 54]].map(([r, h]) => `<path d="M${80 - r} 104 V${104 - h + r * .6} Q${80 - r} ${104 - h} 80 ${104 - h} Q${80 + r} ${104 - h} ${80 + r} ${104 - h + r * .6} V104" fill="#dcebf7" fill-opacity=".45" stroke="#6f8fae" stroke-width="1.8"/>`).join("")}
    <rect x="65" y="76" width="30" height="28" fill="#b9bec6" stroke="${K}" stroke-width="1.6"/><ellipse cx="80" cy="76" rx="15" ry="4" fill="#dfe2e7" stroke="${K}" stroke-width="1.6"/>${tx(80, 97, "1 kg", 11)}`);
  I.f1_corona = s("corona", `<rect width="160" height="120" fill="#f7f5f0"/><path d="M34 44 V104 H126 V44" fill="none" stroke="${K}" stroke-width="2.4"/><rect x="35.5" y="44" width="89" height="59" fill="#cfe3f7"/><path d="M35 44 H125" stroke="${B}" stroke-width="2"/>
    <path d="M54 92 L50 62 L64 76 L80 56 L96 76 L110 62 L106 92 Z" fill="#f0c23b" stroke="#8a6a00" stroke-width="2"/><rect x="54" y="86" width="52" height="8" fill="#d9a514" stroke="#8a6a00" stroke-width="1.6"/>${[50, 80, 110].map(x => `<circle cx="${x}" cy="${x === 80 ? 55 : 61}" r="3.4" fill="#c8373b"/>`).join("")}
    ${[[26, 54], [22, 72], [27, 90], [134, 54], [138, 72], [133, 90]].map(p => `<path d="M${p[0]} ${p[1]} q5 8 0 10 q-5 -2 0 -10 Z" fill="${B}"/>`).join("")}<path d="M10 108 H32 M128 108 H150" stroke="${B}" stroke-width="3"/>${tx(80, 24, "Eureka!", 17, V)}`);

  /* ---------- strumenti comuni alle animazioni ---------- */
  const NS = "http://www.w3.org/2000/svg";
  const S = (t, a, p, x) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (x !== undefined) e.textContent = x; p.appendChild(e); return e; };
  const H = (t, a, p, h) => { const e = document.createElement(t); for (const k in a) e.setAttribute(k, a[k]); if (h !== undefined) e.innerHTML = h; p.appendChild(e); return e; };
  const T = (p, x, y, t, d, c, anc) => S("text", { x, y, "font-size": d, fill: c || K, "text-anchor": anc || "middle", "font-family": "Inter, Arial, sans-serif", "font-weight": 600 }, p, t);
  const num = (x, c) => x.toLocaleString("it-IT", { maximumFractionDigits: c === undefined ? 2 : c, useGrouping: x >= 10000 });
  const SUP = n => String(n).replace("-", "⁻").replace(/\d/g, c => "⁰¹²³⁴⁵⁶⁷⁸⁹"[c]);

  /* 1 — viaggio fra le potenze di 10 */
  const OGG = { "-15": "il nucleo di un atomo di idrogeno", "-14": "il nucleo di un atomo grande, come l'oro", "-10": "un atomo", "-9": "una piccola molecola", "-8": "lo spessore della membrana di una cellula", "-7": "un virus", "-6": "un batterio", "-5": "un globulo rosso", "-4": "lo spessore di un capello o di un foglio", "-3": "un granello di sale grosso", "-2": "un'unghia", "-1": "una mela", "0": "un bambino di pochi anni", "1": "un autobus", "2": "un campo da calcio", "3": "un ponte lungo, un quartiere", "4": "il monte Everest (quasi 9 km)", "5": "la distanza fra due città vicine", "6": "la lunghezza dell'Italia", "7": "il diametro della Terra", "8": "la distanza fra la Terra e la Luna", "9": "il diametro del Sole", "11": "la distanza fra la Terra e il Sole", "13": "il sistema solare, fino ai pianeti più lontani", "16": "un anno luce", "17": "la distanza di Sirio, la stella più luminosa del cielo notturno", "21": "la Via Lattea, la nostra galassia", "22": "la distanza della galassia di Andromeda", "26": "l'universo osservabile" };
  ANIM.f1_scala = function (el) {
    const W = 760, g = S("svg", { viewBox: `0 0 ${W} 150`, role: "img", "data-d": "anim-f1-scala" }, el), X = n => 40 + (n + 15) * (W - 80) / 41;
    S("line", { x1: 20, y1: 100, x2: W - 14, y2: 100, stroke: K, "stroke-width": 2 }, g);
    for (let n = -15; n <= 26; n++) { const m = n % 5 === 0; S("line", { x1: X(n), y1: m ? 91 : 95, x2: X(n), y2: m ? 109 : 105, stroke: K, "stroke-width": m ? 2 : 1 }, g); if (m) T(g, X(n), 132, "10" + SUP(n), 16); }
    const c = S("circle", { cy: 100, r: 10, fill: V, stroke: "#fff", "stroke-width": 3 }, g), t1 = T(g, W / 2, 34, "", 23, V), t2 = T(g, W / 2, 64, "", 19);
    const com = H("div", { class: "comandi" }, el), l = H("label", {}, com, "Lunghezza "), r = H("input", { type: "range", min: -15, max: 26, step: 1, value: 0 }, l);
    const lett = H("div", { class: "lettura" }, el);
    function posa() {
      const n = +r.value, o = OGG[n]; c.setAttribute("cx", X(n)); t1.textContent = "10" + SUP(n) + " m"; t2.textContent = o || "(nessun esempio comune di questa lunghezza)";
      const d = n === 0 ? "È il nostro punto di partenza." : n > 0 ? `È 10<sup>${n}</sup> volte la lunghezza di un bambino.` : `In un metro ce ne stanno 10<sup>${-n}</sup> in fila.`;
      lett.innerHTML = `Ordine di grandezza <b>10<sup>${String(n).replace("-", "−")}</sup> m</b>. ${d}`; r.setAttribute("aria-valuetext", `10 alla ${n} metri, ${o || "nessun esempio"}`);
    }
    r.addEventListener("input", posa);
    [["◀ 10 volte più piccolo", -1], ["10 volte più grande ▶", 1]].forEach(([t, d]) => H("button", { type: "button", class: "secondario" }, com, t).addEventListener("click", () => { r.value = +r.value + d; posa(); }));
    posa();
  };

  /* 2 — massa, volume, densità */
  const MAT = [["sughero", .24, "#d9b27c"], ["legno di abete", .45, "#c79a5e"], ["acqua", 1, "#bcd9f3"], ["vetro", 2.5, "#cfeae4"], ["alluminio", 2.7, "#cfd3d9"], ["ferro", 7.87, "#8d939c"], ["piombo", 11.3, "#5f6570"], ["oro", 19.3, "#f0c23b"]];
  ANIM.f1_densita = function (el) {
    const g = S("svg", { viewBox: "0 0 760 230", role: "img", "data-d": "anim-f1-densita" }, el);
    S("path", { d: "M70 190 H350 L370 222 H50 Z", fill: "#e4e7ec", stroke: K, "stroke-width": 2 }, g); S("rect", { x: 140, y: 195, width: 140, height: 23, fill: "#24302a" }, g);
    const dis = S("text", { x: 268, y: 213, "font-size": 19, "text-anchor": "end", fill: "#a8f0b8", "font-family": "monospace" }, g);
    const f = S("rect", { stroke: K, "stroke-width": 2 }, g), top = S("path", { stroke: K, "stroke-width": 2 }, g), lato = S("path", { stroke: K, "stroke-width": 2 }, g), nome = T(g, 210, 24, "", 18);
    const m1 = T(g, 430, 70, "", 20, K, "start"), m2 = T(g, 430, 106, "", 20, K, "start"), m3 = T(g, 430, 142, "", 22, V, "start");
    const com = H("div", { class: "comandi" }, el), l1 = H("label", {}, com, "Materiale "), sel = H("select", {}, l1, MAT.map((m, i) => `<option value="${i}"${i === 2 ? " selected" : ""}>${m[0]}</option>`).join(""));
    const l2 = H("label", {}, com, "Volume "), r = H("input", { type: "range", min: 10, max: 100, step: 10, value: 40 }, l2), lett = H("div", { class: "lettura" }, el);
    function posa() {
      const [n, d, c] = MAT[+sel.value], v = +r.value, m = d * v, q = 26 * Math.cbrt(v), x = 210 - q / 2 - q * .12, y = 190 - q, o = q * .24;
      Object.entries({ x, y, width: q, height: q, fill: c }).forEach(([k, z]) => f.setAttribute(k, z));
      top.setAttribute("d", `M${x} ${y} l${o} ${-o} h${q} l${-o} ${o} Z`); lato.setAttribute("d", `M${x + q} ${y} l${o} ${-o} v${q} l${-o} ${o} Z`); [top, lato].forEach(z => z.setAttribute("fill", c));
      dis.textContent = num(m, 1) + " g"; nome.textContent = n; m1.textContent = `massa  m = ${num(m, 1)} g`; m2.textContent = `volume  V = ${v} cm³`; m3.textContent = `densità  m : V = ${num(d)} g/cm³`;
      lett.innerHTML = `Cambia il volume di <b>${n}</b>: la massa cambia nello stesso rapporto, la densità resta <b>${num(d)} g/cm<sup>3</sup></b>. Cambia il materiale e cambia la densità.`.replace("</b>: la", "</b>, la");
      r.setAttribute("aria-valuetext", v + " centimetri cubi");
    }
    sel.addEventListener("change", posa); r.addEventListener("input", posa); posa();
  };

  /* 3 — leggere un cilindro graduato */
  const CIL = [[100, 20, 4, 9], [50, 10, 5, 17], [250, 50, 5, 13], [10, 2, 10, 23], [500, 100, 4, 11], [25, 5, 5, 18]];   /* portata, passo dei numeri, divisioni fra due numeri, tacca del livello */
  ANIM.f1_cilindro = function (el, stampa) {
    const g = S("svg", { viewBox: "0 0 760 270", role: "img", "data-d": "anim-f1-cilindro" }, el), dentro = S("g", {}, g); let k = 0;
    const com = H("div", { class: "comandi" }, el), lett = H("div", { class: "lettura" }, el);
    const righe = () => { const [P, n, d, j] = CIL[k], q = n / d, sotto = Math.floor(j / d) * n, r = j % d;
      return [`Fra due numeri ci sono ${n} mL e ${d} divisioni.`, `Sensibilità ${n} mL : ${d} = ${num(q)} mL`, `Il livello è ${r} ${r === 1 ? "divisione" : "divisioni"} sopra ${sotto} mL.`, `Volume ${sotto} mL + ${r} · ${num(q)} mL = ${num(j * q)} mL`]; };
    function disegna(mostra) {
      dentro.innerHTML = ""; const [P, n, d, j] = CIL[k], tot = P / n * d, y = t => 244 - t * 210 / tot;
      S("rect", { x: 121, y: y(j), width: 98, height: 244 - y(j), fill: "#cfe3f7" }, dentro); S("line", { x1: 121, y1: y(j), x2: 219, y2: y(j), stroke: B, "stroke-width": 2.5 }, dentro);
      S("path", { d: "M120 18 V244 H220 V18", fill: "none", stroke: K, "stroke-width": 2.5 }, dentro); S("rect", { x: 100, y: 244, width: 140, height: 9, fill: "#e4e7ec", stroke: K }, dentro);
      for (let t = 0; t <= tot; t++) { const m = t % d === 0; S("line", { x1: 220, y1: y(t), x2: m ? 178 : 198, y2: y(t), stroke: K, "stroke-width": m ? 2 : 1.2 }, dentro); if (m && t) T(dentro, 228, y(t) + 5, num(t / d * n), 16, K, "start"); }
      T(dentro, 170, 13, "mL", 14);
      if (mostra) righe().forEach((t, i) => T(dentro, 300, 84 + i * 36, t, 17, i === 3 ? V : K, "start")); else T(dentro, 300, 130, "Quanto liquido c'è?", 22, V, "start");
      lett.innerHTML = mostra ? righe()[3].replace(/= (.*)$/, "= <b>$1</b>") + "." : `Trova la sensibilità e leggi il volume. Il cilindro ha portata <b>${P} mL</b>.`;
    }
    H("button", { type: "button" }, com, "Mostra la lettura").addEventListener("click", () => disegna(true));
    H("button", { type: "button", class: "secondario" }, com, "Un altro cilindro").addEventListener("click", () => { k = (k + 1) % CIL.length; disegna(false); });
    disegna(!!stampa);
  };
})();
