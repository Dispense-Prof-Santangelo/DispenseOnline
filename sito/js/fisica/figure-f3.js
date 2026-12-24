/* FISICA, CAPITOLO 3 — illustrazioni delle curiosità e animazioni (originali). */
(function () {
  const { C, S, T, num, fis, ill, tx, svg, cursore, comandi, lettura } = window.FIS, I = window.ILLUSTRAZIONI, ANIM = window.ANIM;
  const pizza = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d99a4e" stroke="#9c6222" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="${r * .84}" fill="#e2583a"/><circle cx="${x}" cy="${y}" r="${r * .8}" fill="#f6d77a" opacity=".55"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${(x + r * .5 * Math.cos(a / 57.3)).toFixed(1)}" cy="${(y + r * .5 * Math.sin(a / 57.3)).toFixed(1)}" r="${(r * .13).toFixed(1)}" fill="#fff" opacity=".9"/>`).join("")}<circle cx="${x}" cy="${y}" r="${(r * .1).toFixed(1)}" fill="${C.V}"/>`;
  I.f3_uguale = ill("f3", "uguale", `<rect width="160" height="120" fill="#e9dcc0"/><path d="M14 10 H146 V110 H14 Z" fill="#f8f0dc" stroke="#a98f5c" stroke-width="1.5"/>${[24, 34, 88, 98].map(y => `<path d="M26 ${y} H134" stroke="#c9b68a" stroke-width="2.4"/>`).join("")}<text x="40" y="69" font-size="22" font-family="serif" fill="${C.K}" text-anchor="middle">14 a</text><path d="M66 58 H106 M66 65 H106" stroke="${C.A}" stroke-width="3"/><text x="123" y="69" font-size="22" font-family="serif" fill="${C.K}" text-anchor="middle">71</text>`);
  I.f3_pizza = ill("f3", "pizza", `<rect width="160" height="120" fill="#e7efe8"/>${pizza(44, 54, 35)}${pizza(122, 27, 24.5)}${pizza(122, 77, 24.5)}${tx(44, 108, "40 cm", 12)}${tx(122, 115, "28 cm", 12)}`);
  I.f3_gigante = ill("f3", "gigante", `<rect width="160" height="120" fill="#dcebdc"/><rect y="98" width="160" height="22" fill="#b9cfa4"/><path d="M54 98 V52 Q56 26 92 26 Q122 24 128 46 Q146 44 147 62 V88 H141 V66 Q139 60 131 64 V98 H115 V76 H72 V98 Z" fill="#8f97a1" stroke="${C.K}" stroke-width="1.5"/><path d="M112 36 q-13 10 -3 26 q12 0 13 -15 Z" fill="#7b838e"/><circle cx="131" cy="50" r="2" fill="${C.K}"/>
    <path d="M12 97 Q12 88 22 87 Q31 86 35 93 L31 97 Z" fill="#8a6a4a" stroke="${C.K}" stroke-width="1"/><circle cx="26" cy="86" r="3" fill="#8a6a4a" stroke="${C.K}" stroke-width=".8"/><path d="M12 96 q-8 0 -8 -8" stroke="#8a6a4a" stroke-width="1.4" fill="none"/>`);
  I.f3_piano = ill("f3", "piano", `<rect width="160" height="120" fill="#f1ead9"/><path d="M8 26 L152 86 V96 H8 Z" fill="#c79a5e" stroke="#7a5a2a" stroke-width="1.5"/><path d="M8 26 L152 86" stroke="#7a5a2a" stroke-width="3"/><circle cx="17" cy="23" r="6" fill="${C.V}" stroke="${C.K}"/>${[1, 4, 9, 16].map(k => { const x = 14 + k * 8.2, y = 26 + (x - 8) * .4167; return `<path d="M${x} ${y} V${y - 26}" stroke="${C.K}" stroke-width="1.2"/><path d="M${x - 5} ${y - 14} q0 -10 5 -10 q5 0 5 10 Z" fill="#e0b23a" stroke="${C.K}" stroke-width="1"/>`; }).join("")}<rect x="8" y="96" width="144" height="5" fill="#8a6a3a"/>`);

  const piano = (g, ox, oy, u, v, mx, my) => { for (let i = 0; i <= mx; i++) S("line", { x1: ox + i * u, y1: oy, x2: ox + i * u, y2: oy - my * v, stroke: "#e1e5ea" }, g); for (let i = 0; i <= my; i += 1) S("line", { x1: ox, y1: oy - i * v, x2: ox + mx * u, y2: oy - i * v, stroke: "#e1e5ea" }, g); S("line", { x1: ox, y1: oy, x2: ox + mx * u + 14, y2: oy, stroke: C.K, "stroke-width": 2 }, g); S("line", { x1: ox, y1: oy, x2: ox, y2: oy - my * v - 12, stroke: C.K, "stroke-width": 2 }, g); };

  /* 1 — la retta e la sua formula */
  ANIM.f3_retta = function (el) {
    const g = svg(el, 760, 330, "anim-f3-retta"), ox = 60, oy = 290, u = 40, v = 25; piano(g, ox, oy, u, v, 8, 10);
    [2, 4, 6, 8].forEach(i => T(g, ox + i * u, oy + 20, String(i), 14)); [2, 4, 6, 8, 10].forEach(i => T(g, ox - 8, oy - i * v + 5, String(i), 14, C.K, "end")); T(g, ox + 8 * u + 24, oy + 6, "x", 17); T(g, ox, oy - 10 * v - 18, "y", 17);
    const l = S("path", { stroke: C.V, "stroke-width": 4, fill: "none" }, g), q0 = S("circle", { r: 6, fill: C.A }, g), t = [0, 1, 2, 3].map(i => T(g, 450, 90 + 42 * i, "", i === 0 ? 24 : 17, i === 0 ? C.V : C.K, "start"));
    const com = comandi(el), k = cursore(com, "Costante k", -2, 3, .5, 1.5), q = cursore(com, "Valore iniziale q", 0, 8, 1, 0), lett = lettura(el);
    function posa() {
      const a = +k.value, b = +q.value; let x1 = 0, x2 = 8; if (a > 0) x2 = Math.min(8, (10 - b) / a); if (a < 0) x2 = Math.min(8, b / -a);
      l.setAttribute("d", `M${ox + x1 * u} ${oy - b * v} L${ox + x2 * u} ${oy - (a * x2 + b) * v}`); q0.setAttribute("cx", ox); q0.setAttribute("cy", oy - b * v);
      t[0].textContent = "y = " + (a ? num(a) + " · x" : "") + (b ? (a ? " + " : "") + b : a ? "" : "0"); t[1].textContent = "per x = 0, y = " + b; const f = x => a * x + b, ok = f(2) >= 0; t[2].textContent = ok ? "per x = 1, y = " + num(f(1)) : ""; t[3].textContent = ok ? "per x = 2, y = " + num(f(2)) : "";
      lett.innerHTML = a === 0 ? "Con k = 0 la grandezza y non cambia, e la retta è orizzontale." : b === 0 ? (a > 0 ? "La retta passa per l'origine. <b>Proporzionalità diretta</b>, se x raddoppia anche y raddoppia." : "Con q = 0 e k negativo i valori di y sono negativi. Aumenta il valore iniziale.") : `La retta parte da ${b}. <b>Dipendenza lineare</b>, y ${a > 0 ? "aumenta" : "diminuisce"} di ${num(Math.abs(a))} per ogni unità di x.`;
      k.setAttribute("aria-valuetext", num(a)); q.setAttribute("aria-valuetext", String(b));
    }
    [k, q].forEach(z => z.addEventListener("input", posa)); posa();
  };

  /* 2 — un rettangolo di area costante */
  ANIM.f3_rettangolo = function (el) {
    const g = svg(el, 760, 330, "anim-f3-rettangolo"), ox = 70, oy = 290, u = 22; piano(g, ox, oy, u * 2, u * 2, 6, 6);
    [4, 8, 12].forEach(i => { T(g, ox + i * u, oy + 20, String(i), 14); T(g, ox - 8, oy - i * u + 5, String(i), 14, C.K, "end"); }); T(g, ox + 12 * u, oy + 38, "base (cm)", 14, C.K, "end"); T(g, ox + 4, 12, "altezza (cm)", 14, C.K, "start");
    const r = S("rect", { fill: C.VC, stroke: C.V, "stroke-width": 2 }, g); let p = ""; for (let x = 2; x <= 12.01; x += .1) p += (p ? " L" : "M") + (ox + x * u).toFixed(1) + " " + (oy - 24 / x * u).toFixed(1); S("path", { d: p, fill: "none", stroke: C.A, "stroke-width": 3 }, g);
    const c = S("circle", { r: 7, fill: C.A, stroke: "#fff", "stroke-width": 2 }, g), t = [0, 1, 2].map(i => T(g, 420, 110 + 42 * i, "", 20, i === 2 ? C.V : C.K, "start"));
    const com = comandi(el), b = cursore(com, "Base", 2, 12, .5, 4), lett = lettura(el);
    function posa() { const x = +b.value, y = 24 / x; r.setAttribute("x", ox); r.setAttribute("y", oy - y * u); r.setAttribute("width", x * u); r.setAttribute("height", y * u); c.setAttribute("cx", ox + x * u); c.setAttribute("cy", oy - y * u);
      t[0].textContent = "base " + num(x, 1) + " cm"; t[1].textContent = "altezza " + num(y, 2) + " cm"; t[2].textContent = "area 24 cm²"; lett.innerHTML = `Con una base di ${num(x, 1)} cm l'altezza è <b>${num(y, 2)} cm</b>.` + (x <= 6 ? ` Se la base raddoppiasse, diventando ${num(2 * x, 1)} cm, l'altezza si dimezzerebbe, ${num(y / 2, 2)} cm.` : " Il vertice del rettangolo resta sempre sull'iperbole."); b.setAttribute("aria-valuetext", num(x, 1) + " centimetri"); }
    b.addEventListener("input", posa); posa();
  };

  /* 3 — ingrandire un quadrato */
  ANIM.f3_quadrato = function (el) {
    const g = svg(el, 760, 300, "anim-f3-quadrato"), ox = 50, oy = 270, u = 48, d = S("g", {}, g), t = [0, 1, 2].map(i => T(g, 380, 100 + 46 * i, "", 21, [C.K, C.P, C.V][i], "start"));
    const com = comandi(el), k = cursore(com, "Fattore di ingrandimento", 1, 5, .5, 2), lett = lettura(el);
    function posa() { const n = +k.value; d.innerHTML = ""; S("rect", { x: ox, y: oy - n * u, width: n * u, height: n * u, fill: C.VC, stroke: C.V, "stroke-width": 2 }, d); for (let i = 1; i < n; i++) { S("line", { x1: ox + i * u, y1: oy, x2: ox + i * u, y2: oy - n * u, stroke: C.V, "stroke-dasharray": "4 4" }, d); S("line", { x1: ox, y1: oy - i * u, x2: ox + n * u, y2: oy - i * u, stroke: C.V, "stroke-dasharray": "4 4" }, d); }
      S("rect", { x: ox, y: oy - u, width: u, height: u, fill: "#6fb487", stroke: C.V, "stroke-width": 2 }, d); const f = x => x === 1 ? "come all'inizio" : num(x) + " volte più grande"; t[0].textContent = "lato, " + f(n); t[1].textContent = "perimetro, " + f(n); t[2].textContent = "area, " + f(n * n);
      lett.innerHTML = `Il lato è moltiplicato per ${num(n)}, l'area per ${num(n)}² = <b>${num(n * n)}</b>.`; k.setAttribute("aria-valuetext", num(n)); }
    k.addEventListener("input", posa); posa();
  };
})();
