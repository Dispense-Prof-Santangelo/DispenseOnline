/* =====================================================================
   ANIMAZIONI INTERATTIVE
   Ogni animazione è una funzione ANIM.nome(contenitore, stampa).
   Nel testo si richiama con <div class="anim" data-anim="nome"></div>.
   ===================================================================== */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const C = { blu: "#1f4fa3", bluc: "#cfdcf5", arancio: "#b4501a", aranc: "#fbd9bf", verde: "#1a7a50", verdec: "#c9ecd9",
    viola: "#6b47b8", violac: "#ddd2f3", giallo: "#f4c430", rosso: "#c8373b", grigio: "#9aa4b8", testo: "#1c2333" };

  function S(tag, attrs, parent, testo) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (testo !== undefined) e.textContent = testo;
    if (parent) parent.appendChild(e);
    return e;
  }
  function H(tag, attrs, parent, html) {
    const e = document.createElement(tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (html !== undefined) e.innerHTML = html;
    if (parent) parent.appendChild(e);
    return e;
  }
  function svg(parent, w, h) { return S("svg", { viewBox: `0 0 ${w} ${h}`, role: "img" }, parent); }
  function cursore(comandi, etichetta, min, max, val, cb) {
    const l = H("label", {}, comandi, etichetta + " ");
    const r = H("input", { type: "range", min, max, value: val, step: 1 }, l);
    const meno = v => String(v).replace(/^-/, "\u2212"); /* meno tipografico */
    const o = H("output", {}, l, meno(val));
    r.addEventListener("input", () => { o.textContent = meno(r.value); cb(+r.value); });
    return r;
  }
  function bottone(comandi, testo, cb, secondario) {
    const b = H("button", { type: "button", class: secondario ? "secondario" : "" }, comandi, testo);
    b.addEventListener("click", cb); return b;
  }
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  const mcm = (a, b) => (a / mcd(a, b)) * b;
  const sup = n => String(n).split("").map(c => "⁰¹²³⁴⁵⁶⁷⁸⁹"[c]).join("");

  const ANIM = {};

  /* 1 ─ Semiretta: successivo e precedente */
  ANIM.semiretta = function (el, stampa) {
    const W = 760, H0 = 150, x0 = 40, passo = 48, N = 14;
    const s = svg(el, W, H0);
    S("line", { x1: x0 - 10, y1: 100, x2: W - 14, y2: 100, stroke: C.testo, "stroke-width": 2.5 }, s);
    S("path", { d: `M${W - 14} 100 l-12 -7 v14 z`, fill: C.testo }, s);
    for (let i = 0; i <= N; i++) {
      const x = x0 + i * passo;
      S("line", { x1: x, y1: 92, x2: x, y2: 108, stroke: C.testo, "stroke-width": 2 }, s);
      S("text", { x, y: 132, "text-anchor": "middle", "font-size": 17, "font-weight": 700, fill: C.testo }, s, i);
    }
    S("text", { x: x0, y: 30, "font-size": 13, fill: C.grigio }, s, "origine");
    const arco = S("path", { fill: "none", stroke: C.arancio, "stroke-width": 2.5, "stroke-dasharray": "5 5", opacity: 0 }, s);
    const etArco = S("text", { "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: C.arancio, opacity: 0 }, s, "+1");
    const pall = S("circle", { r: 13, cy: 100, fill: C.blu, stroke: "#fff", "stroke-width": 3 }, s);
    let n = 5, inCorsa = null;
    const lett = H("div", { class: "lettura" }, el);
    function posa() {
      pall.setAttribute("cx", x0 + n * passo);
      lett.innerHTML = n === 0
        ? "<b>n = 0</b> · il precedente <b>non esiste</b> (0 è il più piccolo naturale) · il successivo è <b>1</b>"
        : `<b>n = ${n}</b> · il precedente è <b>${n - 1}</b> · il successivo è <b>${n + 1}</b>`;
      r.value = n; r.nextElementSibling.textContent = n;
    }
    function salta(dir, fine) {
      const da = n, a = n + dir; if (a < 0 || a > N) { fine && fine(); return; }
      const xa = x0 + da * passo, xb = x0 + a * passo, xm = (xa + xb) / 2;
      arco.setAttribute("d", `M${xa} 100 Q${xm} 30 ${xb} 100`); arco.setAttribute("opacity", 1);
      etArco.textContent = dir > 0 ? "+1" : "−1"; etArco.setAttribute("x", xm); etArco.setAttribute("y", 54); etArco.setAttribute("opacity", 1);
      const t0 = performance.now(), dur = 550;
      (function f(t) {
        const p = Math.min(1, (t - t0) / dur), x = xa + (xb - xa) * p, y = 100 - 4 * 70 * p * (1 - p) * 0.9;
        pall.setAttribute("cx", x); pall.setAttribute("cy", y);
        if (p < 1) requestAnimationFrame(f);
        else { n = a; pall.setAttribute("cy", 100); posa(); setTimeout(() => { arco.setAttribute("opacity", 0); etArco.setAttribute("opacity", 0); }, 250); fine && fine(); }
      })(t0);
    }
    const com = H("div", { class: "comandi" }, el);
    const r = cursore(com, "n =", 0, N, n, v => { n = v; posa(); });
    bottone(com, "◀ precedente", () => { if (n === 0) { lett.innerHTML = "Lo <b>0</b> non ha precedente: non si può tornare indietro!"; return; } salta(-1); }, true);
    bottone(com, "successivo ▶", () => salta(1), true);
    bottone(com, "▶ Avvia i salti", () => {
      if (inCorsa) return; n = 0; posa();
      inCorsa = true; (function giro() { if (n >= N) { inCorsa = null; return; } salta(1, () => setTimeout(giro, 120)); })();
    });
    posa();
  };

  /* 2 ─ Divisione con resto: caramelle nei sacchetti */
  ANIM.divisione = function (el) {
    let a = 23, b = 5;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const com = H("div", { class: "comandi" }, el);
    cursore(com, "Caramelle (a)", 1, 40, a, v => { a = v; disegna(); });
    cursore(com, "Per sacchetto (b)", 1, 9, b, v => { b = v; disegna(); });
    function disegna() {
      box.innerHTML = "";
      const q = Math.floor(a / b), r = a % b, R = 7, sp = 17;
      const wS = b * sp + 14, hS = 46, gap = 12, W = 760;
      const perRiga = Math.max(1, Math.floor((W - 20) / (wS + gap)));
      const righe = Math.ceil(q / perRiga) || 0;
      const H0 = 20 + righe * (hS + 18) + 60;
      const s = svg(box, W, H0);
      let k = 0;
      for (let i = 0; i < q; i++) {
        const x = 10 + (i % perRiga) * (wS + gap), y = 10 + Math.floor(i / perRiga) * (hS + 18);
        S("rect", { x, y, width: wS, height: hS, rx: 2, fill: C.bluc, stroke: C.blu, "stroke-width": 2 }, s);
        S("text", { x: x + wS / 2, y: y + hS + 14, "text-anchor": "middle", "font-size": 12, fill: C.blu, "font-weight": 700 }, s, "sacchetto " + (i + 1));
        for (let j = 0; j < b; j++) {
          const c = S("circle", { cx: x + 14 + j * sp, cy: y + hS / 2, r: R, fill: C.arancio, class: "car" }, s);
          c.style.cssText = `opacity:0;transition:opacity .25s ${k++ * 0.025}s`;
        }
      }
      const yr = 20 + righe * (hS + 18) + 10;
      S("text", { x: 10, y: yr + 20, "font-size": 14, "font-weight": 800, fill: r ? C.rosso : C.verde }, s, r ? "avanzano:" : "nessuna caramella avanza: divisione esatta!");
      for (let j = 0; j < r; j++) {
        const c = S("circle", { cx: 100 + j * sp, cy: yr + 15, r: R, fill: C.rosso }, s);
        c.style.cssText = `opacity:0;transition:opacity .25s ${k++ * 0.025}s`;
      }
      requestAnimationFrame(() => requestAnimationFrame(() => s.querySelectorAll("circle").forEach(c => (c.style.opacity = 1))));
      lett.innerHTML = `<b>${a}</b> = <b>${b}</b> · <b style="color:${C.blu}">${q}</b> + <b style="color:${C.rosso}">${r}</b> &emsp; → quoziente <b>${q}</b>, resto <b>${r}</b> ${r < b ? "(il resto è minore del divisore ✓)" : ""}`;
    }
    disegna();
  };

  /* 3 ─ Albero delle potenze */
  ANIM.albero = function (el, stampa) {
    let base = 2, esp = 4;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const com = H("div", { class: "comandi" }, el);
    let rEsp;
    cursore(com, "Base", 2, 3, base, v => { base = v; const mx = base === 2 ? 6 : 4; rEsp.max = mx; if (esp > mx) { esp = mx; rEsp.value = mx; rEsp.nextElementSibling.textContent = mx; } disegna(); });
    rEsp = cursore(com, "Esponente", 0, 6, esp, v => { esp = v; disegna(); });
    function disegna() {
      box.innerHTML = "";
      const W = 760, dy = 52, H0 = 40 + Math.max(1, esp) * dy + 20;
      const s = svg(box, W, H0);
      let prec = [W / 2];
      const nodo0 = S("circle", { cx: W / 2, cy: 24, r: 9, fill: C.blu }, s);
      for (let k = 1; k <= esp; k++) {
        const nNodi = Math.pow(base, k), y = 24 + k * dy, larg = (W - 40) / nNodi, nuovi = [];
        const g = S("g", {}, s);
        g.style.cssText = stampa ? "" : `opacity:0;transition:opacity .4s ${k * 0.35}s`;
        for (let i = 0; i < nNodi; i++) {
          const x = 20 + larg * (i + 0.5), padre = prec[Math.floor(i / base)];
          S("line", { x1: padre, y1: y - dy + 6, x2: x, y2: y - 5, stroke: k === esp ? C.verde : C.grigio, "stroke-width": k === esp ? 1.6 : 1.2 }, g);
          S("circle", { cx: x, cy: y, r: Math.max(2.2, Math.min(8, larg / 3)), fill: k === esp ? C.verde : C.blu }, g);
          nuovi.push(x);
        }
        S("text", { x: W - 6, y: y - 10, "text-anchor": "end", "font-size": 13, "font-weight": 800, fill: C.viola }, g, `${base}${sup(k)} = ${nNodi}`);
        prec = nuovi;
      }
      S("text", { x: W - 6, y: 20, "text-anchor": "end", "font-size": 13, "font-weight": 800, fill: C.viola }, s, `${base}⁰ = 1`);
      if (!stampa) requestAnimationFrame(() => requestAnimationFrame(() => s.querySelectorAll("g").forEach(g => (g.style.opacity = 1))));
      const fattori = esp === 0 ? "nessun fattore: per convenzione vale 1" : Array(esp).fill(base).join(" · ");
      lett.innerHTML = `<b>${base}${sup(esp)}</b> = ${fattori} = <b>${Math.pow(base, esp)}</b> rami all'ultimo livello`;
    }
    disegna();
  };

  /* 4 ─ Espressione passo dopo passo */
  ANIM.espressione = function (el, stampa) {
    const P = [
      ["{[(<span class=hl>2 + 3</span>)² − 5 · 3] : 2 + 4⁰} · 3", "Si comincia dalle parentesi <b>tonde</b>, cioè 2 + 3 = 5"],
      ["{[<span class=hl>5²</span> − 5 · 3] : 2 + 4⁰} · 3", "Nelle quadre, prima la <b>potenza</b>, cioè 5² = 25"],
      ["{[25 − <span class=hl>5 · 3</span>] : 2 + 4⁰} · 3", "Poi la <b>moltiplicazione</b>, cioè 5 · 3 = 15"],
      ["{[<span class=hl>25 − 15</span>] : 2 + 4⁰} · 3", "Infine la <b>sottrazione</b>, cioè 25 − 15 = 10. Le quadre sono risolte"],
      ["{10 : 2 + <span class=hl>4⁰</span>} · 3", "Nelle graffe, prima la <b>potenza</b>, cioè 4⁰ = 1"],
      ["{<span class=hl>10 : 2</span> + 1} · 3", "Poi la <b>divisione</b>, cioè 10 : 2 = 5"],
      ["{<span class=hl>5 + 1</span>} · 3", "Poi l'<b>addizione</b>, cioè 5 + 1 = 6"],
      ["<span class=hl>6 · 3</span>", "Fuori dalle parentesi resta l'ultima operazione, cioè 6 · 3 = 18"],
      ["18", "Il <b>valore</b> dell'espressione è <b>18</b> ✓"]
    ];
    if (stampa) {
      const ol = H("ol", { style: "font-family:var(--serif);font-size:1.05rem" }, el);
      P.forEach(p => H("li", {}, ol, p[0].replace(/<[^>]+>/g, "") + " &emsp; <span style='font-family:var(--serif);font-size:.9rem;color:#566079'>— " + p[1] + "</span>"));
      return;
    }
    let i = 0;
    const ex = H("div", { class: "passo-expr" }, el), nota = H("div", { class: "passo-nota" }, el);
    const com = H("div", { class: "comandi" }, el);
    const av = bottone(com, "Passo successivo ▶", () => { if (i < P.length - 1) { i++; mostra(); } });
    bottone(com, "↺ Ricomincia", () => { i = 0; mostra(); }, true);
    const cont = H("span", { style: "color:#566079" }, com);
    function mostra() { ex.innerHTML = P[i][0]; nota.innerHTML = P[i][1]; cont.textContent = `passo ${i + 1} di ${P.length}`; av.disabled = i === P.length - 1; av.style.opacity = av.disabled ? .5 : 1; }
    mostra();
  };

  /* 5 ─ Proprietà distributiva con le aree */
  ANIM.area = function (el) {
    let a = 4, b = 5, c = 3;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const com = H("div", { class: "comandi" }, el);
    cursore(com, "a", 1, 7, a, v => { a = v; disegna(); });
    cursore(com, "b", 1, 10, b, v => { b = v; disegna(); });
    cursore(com, "c", 1, 8, c, v => { c = v; disegna(); });
    function disegna() {
      box.innerHTML = "";
      const u = 34, x0 = 60, y0 = 40, W = 760, H0 = y0 + 7 * u + 40;
      const s = svg(box, W, H0);
      function blocco(x, w, col, colc, nome) {
        for (let i = 0; i < w; i++) for (let j = 0; j < a; j++) {
          const q = S("rect", { x: x + i * u, y: y0 + j * u, width: u, height: u, fill: colc, stroke: "#fff", "stroke-width": 2 }, s);
          q.style.cssText = `opacity:0;transition:opacity .3s ${(i + j) * 0.03}s`;
        }
        S("rect", { x, y: y0, width: w * u, height: a * u, fill: "none", stroke: col, "stroke-width": 3, rx: 3 }, s);
        S("text", { x: x + (w * u) / 2, y: y0 + (a * u) / 2 + 6, "text-anchor": "middle", "font-size": 18, "font-weight": 800, fill: col }, s, nome);
      }
      blocco(x0, b, C.blu, C.bluc, `a·b = ${a * b}`);
      blocco(x0 + b * u, c, C.arancio, C.aranc, `a·c = ${a * c}`);
      S("text", { x: x0 + (b * u) / 2, y: y0 - 12, "text-anchor": "middle", "font-size": 16, "font-weight": 800, fill: C.blu }, s, `b = ${b}`);
      S("text", { x: x0 + b * u + (c * u) / 2, y: y0 - 12, "text-anchor": "middle", "font-size": 16, "font-weight": 800, fill: C.arancio }, s, `c = ${c}`);
      S("text", { x: x0 - 12, y: y0 + (a * u) / 2 + 6, "text-anchor": "end", "font-size": 16, "font-weight": 800, fill: C.testo }, s, `a = ${a}`);
      requestAnimationFrame(() => requestAnimationFrame(() => s.querySelectorAll("rect").forEach(r => (r.style.opacity = 1))));
      lett.innerHTML = `a · (b + c) = ${a} · ${b + c} = <b>${a * (b + c)}</b> &emsp; a · b + a · c = <span style="color:${C.blu}">${a * b}</span> + <span style="color:${C.arancio}">${a * c}</span> = <b>${a * b + a * c}</b> &emsp; ✓`;
    }
    disegna();
  };

  /* 6 ─ Prodotto di potenze con la stessa base */
  ANIM.gettoni = function (el, stampa) {
    let m = 3, n = 2, unito = false;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const com = H("div", { class: "comandi" }, el);
    cursore(com, "m", 1, 5, m, v => { m = v; unito = false; disegna(); });
    cursore(com, "n", 1, 5, n, v => { n = v; unito = false; disegna(); });
    const bu = bottone(com, "Unisci i fattori ▶", () => { unito = !unito; disegna(); });
    function disegna() {
      box.innerHTML = "";
      const W = 760, H0 = 130, R = 24, sp = 58, gap = 110;
      const s = svg(box, W, H0);
      const tot = (m + n) * sp + (unito ? 0 : gap), xs = (W - tot) / 2 + R;
      const g1 = S("g", {}, s), g2 = S("g", {}, s);
      g2.style.cssText = "transition:transform .8s cubic-bezier(.3,.8,.3,1)";
      for (let i = 0; i < m; i++) {
        S("circle", { cx: xs + i * sp, cy: 60, r: R, fill: C.bluc, stroke: C.blu, "stroke-width": 3 }, g1);
        S("text", { x: xs + i * sp, y: 67, "text-anchor": "middle", "font-size": 20, "font-weight": 800, fill: C.blu }, g1, "a");
        if (i < m - 1 || unito) S("text", { x: xs + i * sp + sp / 2, y: 66, "text-anchor": "middle", "font-size": 20, fill: C.testo }, g1, "·");
      }
      const xs2 = xs + m * sp + (unito ? 0 : gap);
      if (!unito) S("text", { x: xs + m * sp - sp / 2 + gap / 2 + 12, y: 68, "text-anchor": "middle", "font-size": 30, "font-weight": 800, fill: C.testo }, s, "·");
      for (let i = 0; i < n; i++) {
        S("circle", { cx: xs2 + i * sp, cy: 60, r: R, fill: unito ? C.bluc : C.aranc, stroke: unito ? C.blu : C.arancio, "stroke-width": 3 }, g2);
        S("text", { x: xs2 + i * sp, y: 67, "text-anchor": "middle", "font-size": 20, "font-weight": 800, fill: unito ? C.blu : C.arancio }, g2, "a");
        if (i < n - 1) S("text", { x: xs2 + i * sp + sp / 2, y: 66, "text-anchor": "middle", "font-size": 20, fill: C.testo }, g2, "·");
      }
      if (unito) {
        g2.style.transform = `translateX(${gap}px)`;
        requestAnimationFrame(() => requestAnimationFrame(() => { g2.style.transform = "translateX(0)"; }));
        S("text", { x: W / 2, y: 120, "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: C.verde }, s, `${m + n} fattori uguali ad a`);
      } else {
        S("text", { x: xs + ((m - 1) * sp) / 2, y: 120, "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: C.blu }, s, `a${sup(m)} → ${m} fattori`);
        S("text", { x: xs2 + ((n - 1) * sp) / 2, y: 120, "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: C.arancio }, s, `a${sup(n)} → ${n} fattori`);
      }
      bu.textContent = unito ? "↺ Separa" : "Unisci i fattori ▶";
      lett.innerHTML = `a<sup>${m}</sup> · a<sup>${n}</sup> = a<sup>${m}+${n}</sup> = <b>a<sup>${m + n}</sup></b> &emsp; con a = 2 si ha ${2 ** m} · ${2 ** n} = <b>${2 ** (m + n)}</b> = 2<sup>${m + n}</sup>`;
    }
    if (stampa) unito = false;
    disegna();
  };

  /* 7 ─ Piastrelle e rettangoli: i divisori */
  ANIM.rettangoli = function (el) {
    let n = 12;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const com = H("div", { class: "comandi" }, el);
    cursore(com, "Piastrelle n =", 1, 36, n, v => { n = v; disegna(); });
    function disegna() {
      box.innerHTML = "";
      const coppie = []; for (let d = 1; d * d <= n; d++) if (n % d === 0) coppie.push([d, n / d]);
      const u = n <= 18 ? 30 : 20, W = 760, gap = 30;
      // disposizione a righe
      let x = 10, y = 10, hRiga = 0; const pos = [];
      coppie.forEach(([h, w]) => {
        const ww = w * u, hh = h * u + 22;
        if (x + ww > W - 10) { x = 10; y += hRiga + 16; hRiga = 0; }
        pos.push([x, y, h, w]); x += ww + gap; hRiga = Math.max(hRiga, hh);
      });
      const s = svg(box, W, y + hRiga + 10);
      let k = 0;
      pos.forEach(([x, y, h, w], idx) => {
        const col = idx === 0 ? [C.verde, C.verdec] : [C.blu, C.bluc];
        for (let i = 0; i < h; i++) for (let j = 0; j < w; j++) {
          const q = S("rect", { x: x + j * u, y: y + i * u, width: u - 2, height: u - 2, rx: 1, fill: col[1], stroke: col[0], "stroke-width": 1.2 }, s);
          q.style.cssText = `opacity:0;transition:opacity .2s ${(k++) * 0.006 + idx * 0.25}s`;
        }
        S("text", { x, y: y + h * u + 16, "font-size": 13, "font-weight": 800, fill: col[0] }, s, `${h} · ${w}`);
      });
      requestAnimationFrame(() => requestAnimationFrame(() => s.querySelectorAll("rect").forEach(r => (r.style.opacity = 1))));
      const div = []; for (let d = 1; d <= n; d++) if (n % d === 0) div.push(d);
      const tipo = n === 1 ? "<b>1</b> non è né primo né composto (ha un solo divisore)" : div.length === 2 ? `<b style="color:${C.verde}">${n} è PRIMO</b>: si dispone solo in una fila` : `<b style="color:${C.blu}">${n} è COMPOSTO</b>: si dispone in ${coppie.length} rettangoli diversi`;
      lett.innerHTML = `I divisori di ${n} sono <b>${div.join(", ")}</b> (${div.length} divisori) · ${tipo}`;
    }
    disegna();
  };

  /* 8 ─ Crivello di Eratostene */
  ANIM.crivello = function (el, stampa) {
    const W = 760, cw = 74, ch = 38, x0 = 10, y0 = 8, cols = 10;
    const s = svg(el, W, y0 + 10 * ch + 8);
    const colori = { 2: "#f6d2b8", 3: "#d6e4f7", 5: "#e3d8f5", 7: "#f9e3a7" };
    const celle = {};
    for (let v = 1; v <= 100; v++) {
      const i = v - 1, x = x0 + (i % cols) * cw, y = y0 + Math.floor(i / cols) * ch;
      const r = S("rect", { x: x + 2, y: y + 2, width: cw - 4, height: ch - 4, rx: 1, fill: "#fff", stroke: "#d9dfeb" }, s);
      const t = S("text", { x: x + cw / 2, y: y + ch / 2 + 6, "text-anchor": "middle", "font-size": 16, "font-weight": 700, fill: C.testo }, s, v);
      const l = S("line", { x1: x + 14, y1: y + ch - 10, x2: x + cw - 14, y2: y + 10, stroke: C.rosso, "stroke-width": 2, opacity: 0 }, s);
      celle[v] = { r, t, l };
    }
    const lett = H("div", { class: "lettura" }, el);
    const com = H("div", { class: "comandi" }, el);
    let timer = [];
    function azzera() {
      timer.forEach(clearTimeout); timer = [];
      for (let v = 1; v <= 100; v++) { celle[v].r.setAttribute("fill", "#fff"); celle[v].l.setAttribute("opacity", 0); celle[v].t.setAttribute("fill", C.testo); celle[v].r.setAttribute("stroke", "#d9dfeb"); }
      lett.innerHTML = "Premi <b>Avvia</b>: verranno cancellati, uno dopo l'altro, i multipli di 2, 3, 5 e 7.";
    }
    function cancella(v, col) { celle[v].r.setAttribute("fill", col); celle[v].l.setAttribute("opacity", .8); celle[v].t.setAttribute("fill", C.grigio); }
    function primo(v) { celle[v].r.setAttribute("fill", C.verde); celle[v].t.setAttribute("fill", "#fff"); celle[v].r.setAttribute("stroke", C.verde); }
    function finale() {
      const primi = []; for (let v = 2; v <= 100; v++) { let p = true; for (let d = 2; d * d <= v; d++) if (v % d === 0) p = false; if (p) { primi.push(v); primo(v); } }
      lett.innerHTML = `Sono rimasti <b>${primi.length} numeri primi</b> minori di 100. Bastano i multipli di 2, 3, 5, 7 perché 11 · 11 = 121 supera già 100.`;
    }
    function avvia() {
      azzera(); let t = 0; const d = 70;
      timer.push(setTimeout(() => { cancella(1, "#eceff5"); lett.innerHTML = "L'<b>1</b> non è primo: lo togliamo subito."; }, t)); t += 700;
      [2, 3, 5, 7].forEach(p => {
        timer.push(setTimeout(() => { primo(p); lett.innerHTML = `<b>${p}</b> è primo: cancelliamo tutti i suoi multipli (da ${p * p} in poi, i precedenti sono già cancellati).`; }, t)); t += 600;
        for (let v = p * p; v <= 100; v += p) { const vv = v; timer.push(setTimeout(() => cancella(vv, colori[p]), t)); t += d; }
        t += 400;
      });
      timer.push(setTimeout(finale, t));
    }
    if (stampa) { cancella(1, "#eceff5"); [2, 3, 5, 7].forEach(p => { for (let v = p * p; v <= 100; v += p) cancella(v, colori[p]); }); finale(); return; }
    bottone(com, "▶ Avvia", avvia);
    bottone(com, "↺ Ricomincia", azzera, true);
    const leg = H("span", { style: "font-size:.85rem;color:#566079" }, com,
      Object.entries(colori).map(([p, c]) => `<span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:${c};vertical-align:-1px"></span> multipli di ${p}`).join(" &emsp; "));
    azzera();
  };

  /* 9 ─ Piastrelle quadrate: il MCD */
  ANIM.piastrelle = function (el) {
    let a = 24, b = 18;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const com = H("div", { class: "comandi" }, el);
    cursore(com, "Base (dm)", 2, 36, a, v => { a = v; disegna(); });
    cursore(com, "Altezza (dm)", 2, 24, b, v => { b = v; disegna(); });
    function disegna() {
      box.innerHTML = "";
      const g = mcd(a, b), W = 760, u = Math.min(700 / a, 300 / b), x0 = (W - a * u) / 2, y0 = 14;
      const s = svg(box, W, b * u + 30);
      let k = 0;
      for (let i = 0; i < a / g; i++) for (let j = 0; j < b / g; j++) {
        const q = S("rect", { x: x0 + i * g * u, y: y0 + j * g * u, width: g * u, height: g * u, fill: (i + j) % 2 ? C.verdec : "#e9f7ef", stroke: C.verde, "stroke-width": 1.5 }, s);
        q.style.cssText = `opacity:0;transition:opacity .25s ${(k++) * 0.02}s`;
      }
      S("rect", { x: x0, y: y0, width: a * u, height: b * u, fill: "none", stroke: C.testo, "stroke-width": 3 }, s);
      requestAnimationFrame(() => requestAnimationFrame(() => s.querySelectorAll("rect").forEach(r => (r.style.opacity = 1))));
      const n = (a / g) * (b / g);
      lett.innerHTML = `MCD(${a}; ${b}) = <b>${g}</b> → la piastrella più grande è un quadrato di lato <b>${g} dm</b>; ne servono ${a / g} · ${b / g} = <b>${n}</b>.` + (g === 1 ? " I due numeri sono <b>primi tra loro</b>." : "");
    }
    disegna();
  };

  /* 10 ─ Cicale e predatori: il mcm */
  ANIM.cicale = function (el) {
    let c = 13, p = 4;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const com = H("div", { class: "comandi" }, el);
    cursore(com, "Ciclo cicale (anni)", 10, 18, c, v => { c = v; disegna(); });
    cursore(com, "Ciclo predatore", 2, 6, p, v => { p = v; disegna(); });
    function disegna() {
      box.innerHTML = "";
      const W = 760, Y = 120, x0 = 30, x1 = W - 20, u = (x1 - x0) / Y;
      const s = svg(box, W, 150);
      S("line", { x1: x0, y1: 120, x2: x1, y2: 120, stroke: C.testo, "stroke-width": 2 }, s);
      for (let t = 0; t <= Y; t += 10) {
        S("line", { x1: x0 + t * u, y1: 116, x2: x0 + t * u, y2: 124, stroke: C.testo }, s);
        S("text", { x: x0 + t * u, y: 140, "text-anchor": "middle", "font-size": 11, fill: C.grigio }, s, t);
      }
      S("text", { x: x0, y: 16, "font-size": 12, "font-weight": 800, fill: C.verde }, s, "cicale");
      S("text", { x: x0, y: 98, "font-size": 12, "font-weight": 800, fill: C.rosso }, s, "predatori");
      const M = mcm(c, p); let incontri = 0, k = 0;
      for (let t = M; t <= Y; t += M) {
        incontri++;
        const r = S("rect", { x: x0 + t * u - 7, y: 22, width: 14, height: 92, rx: 1, fill: C.giallo, opacity: 0 }, s);
        r.style.cssText = `transition:opacity .4s ${0.6 + incontri * 0.3}s`;
      }
      for (let t = 0; t <= Y; t += c) {
        const e = S("circle", { cx: x0 + t * u, cy: 40, r: 8, fill: C.verde }, s);
        e.style.cssText = `opacity:0;transition:opacity .3s ${(k++) * 0.06}s`;
      }
      for (let t = 0; t <= Y; t += p) {
        const e = S("path", { d: `M${x0 + t * u} 70 l7 12 h-14 z`, fill: C.rosso }, s);
        e.style.cssText = `opacity:0;transition:opacity .3s ${(k++) * 0.02}s`;
      }
      requestAnimationFrame(() => requestAnimationFrame(() => s.querySelectorAll("circle,path,rect").forEach(r => { r.style.opacity = r.tagName === "rect" ? .55 : 1; })));
      lett.innerHTML = `Si incontrano ogni <b>mcm(${c}; ${p}) = ${M} anni</b> → in 120 anni <b>${incontri}</b> ${incontri === 1 ? "incontro" : "incontri"} (oltre all'anno 0).` +
        (M === c ? ` &emsp; <span style="color:${C.rosso}">Ahi! Le cicale incontrano i predatori a <b>ogni</b> uscita.</span>` : "");
    }
    disegna();
  };


  /* ===================== CAPITOLO 2 – I NUMERI INTERI ===================== */
  const fz = n => (n > 0 ? "+" + n : n < 0 ? "−" + (-n) : "0");          // intero con segno
  const fp = n => (n < 0 ? "(" + fz(n) + ")" : fz(n));                      // tra parentesi se negativo
  function cursoreZ(comandi, etichetta, min, max, val, cb) {
    const l = H("label", {}, comandi, etichetta + " ");
    const r = H("input", { type: "range", min, max, value: val, step: 1 }, l);
    const o = H("output", {}, l, fz(val));
    r.addEventListener("input", () => { o.textContent = fz(+r.value); cb(+r.value); });
    return r;
  }
  function retta(s, x0, u, y, da, a, etichette) {
    S("line", { x1: x0 + da * u - 18, y1: y, x2: x0 + a * u + 22, y2: y, stroke: C.testo, "stroke-width": 2.2 }, s);
    S("path", { d: `M${x0 + a * u + 24} ${y} l-11 -6 v12 z`, fill: C.testo }, s);
    for (let i = da; i <= a; i++) {
      const x = x0 + i * u;
      S("line", { x1: x, y1: y - 7, x2: x, y2: y + 7, stroke: C.testo, "stroke-width": i === 0 ? 2.6 : 1.5 }, s);
      if (etichette !== false) S("text", { x, y: y + 26, "text-anchor": "middle", "font-size": u < 28 ? 11.5 : 14, "font-weight": i === 0 ? 800 : 600, fill: i < 0 ? C.rosso : i > 0 ? C.blu : C.testo }, s, fz(i));
    }
  }

  /* 11 ─ Termometro: sopra e sotto lo zero */
  ANIM.termometro = function (el) {
    let t = -4;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const com = H("div", { class: "comandi" }, el);
    cursoreZ(com, "Temperatura (°C)", -20, 30, t, v => { t = v; disegna(); });
    function disegna() {
      box.innerHTML = "";
      const W = 760, H0 = 236, xT = 120, y0 = 12, u = 3;   // scala da +30 a −20
      const s = svg(box, W, H0);
      const yv = v => y0 + 10 + (30 - v) * u;
      S("rect", { x: xT - 11, y: y0, width: 22, height: 50 * u + 20, rx: 11, fill: "#fff", stroke: C.testo, "stroke-width": 2 }, s);
      S("circle", { cx: xT, cy: y0 + 50 * u + 34, r: 20, fill: C.rosso, stroke: C.testo, "stroke-width": 2 }, s);
      S("rect", { x: xT - 6, y: yv(t), width: 12, height: y0 + 50 * u + 30 - yv(t), fill: C.rosso }, s);
      for (let v = -20; v <= 30; v += 5) {
        S("line", { x1: xT + 14, y1: yv(v), x2: xT + (v % 10 ? 22 : 30), y2: yv(v), stroke: C.testo, "stroke-width": v === 0 ? 2.6 : 1.3 }, s);
        if (v % 10 === 0) S("text", { x: xT + 36, y: yv(v) + 5, "font-size": 14, "font-weight": v === 0 ? 800 : 600, fill: v < 0 ? C.rosso : v > 0 ? C.blu : C.testo }, s, fz(v));
      }
      S("line", { x1: xT - 40, y1: yv(0), x2: W - 30, y2: yv(0), stroke: C.grigio, "stroke-dasharray": "6 5", "stroke-width": 1.5 }, s);
      S("text", { x: W - 30, y: yv(0) - 8, "text-anchor": "end", "font-size": 13, fill: C.grigio }, s, "livello di riferimento, 0 °C (il ghiaccio fonde)");
      S("text", { x: 260, y: 50, "font-size": 16, "font-weight": 800, fill: C.blu }, s, "sopra lo zero → numeri positivi");
      S("text", { x: 260, y: 180, "font-size": 16, "font-weight": 800, fill: C.rosso }, s, "sotto lo zero → numeri negativi");
      S("path", { d: `M${xT - 18} ${yv(t)} l-14 -7 v14 z`, fill: C.arancio }, s);
      S("text", { x: xT - 38, y: yv(t) + 5, "text-anchor": "end", "font-size": 16, "font-weight": 800, fill: C.arancio }, s, fz(t) + " °C");
      lett.innerHTML = t > 0 ? `<b>${fz(t)} °C</b> → ${t} gradi <b>sopra</b> lo zero, quindi numero <b style="color:${C.blu}">positivo</b>`
        : t < 0 ? `<b>${fz(t)} °C</b> → ${-t} gradi <b>sotto</b> lo zero, quindi numero <b style="color:${C.rosso}">negativo</b>`
        : `<b>0 °C</b> → è il livello di riferimento e lo zero non è né positivo né negativo`;
    }
    disegna();
  };

  /* 12 ─ Retta dei numeri interi: opposto e valore assoluto */
  ANIM.rettaz = function (el) {
    let a = -5;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const com = H("div", { class: "comandi" }, el);
    cursoreZ(com, "a =", -9, 9, a, v => { a = v; disegna(); });
    function disegna() {
      box.innerHTML = "";
      const W = 760, u = 38, x0 = W / 2, y = 110;
      const s = svg(box, W, 178);
      retta(s, x0, u, y, -9, 9);
      if (a !== 0) {
        const xa = x0 + a * u, xo = x0 - a * u;
        S("path", { d: `M${x0} ${y - 14} L${xa} ${y - 14}`, stroke: C.arancio, "stroke-width": 5, opacity: .8 }, s);
        S("path", { d: `M${x0} ${y + 40} L${xo} ${y + 40}`, stroke: C.verde, "stroke-width": 5, opacity: .8 }, s);
        S("text", { x: (x0 + xa) / 2, y: y - 22, "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: C.arancio }, s, `distanza da 0 = |a| = ${Math.abs(a)}`);
        S("text", { x: (x0 + xo) / 2, y: y + 58, "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: C.verde }, s, `distanza da 0 = ${Math.abs(a)}`);
        S("path", { d: `M${xa} ${y - 46} Q${x0} ${y - 100} ${xo} ${y - 46}`, fill: "none", stroke: C.viola, "stroke-width": 2, "stroke-dasharray": "5 5" }, s);
        S("text", { x: x0, y: y - 80, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: C.viola }, s, "simmetrici rispetto a 0");
        S("circle", { cx: xo, cy: y, r: 11, fill: C.verde, stroke: "#fff", "stroke-width": 3 }, s);
        S("text", { x: xo, y: y - 34, "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: C.verde }, s, "−a");
      }
      S("circle", { cx: x0 + a * u, cy: y, r: 11, fill: C.arancio, stroke: "#fff", "stroke-width": 3 }, s);
      S("text", { x: x0 + a * u, y: y - 34, "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: C.arancio }, s, "a");
      lett.innerHTML = a === 0 ? "<b>a = 0</b> → lo zero è opposto di se stesso e |0| = 0"
        : `<b>a = ${fz(a)}</b> → opposto <b>−a = ${fz(-a)}</b> &emsp; valore assoluto <b>|${fz(a)}| = ${Math.abs(a)}</b> &emsp; precedente ${fz(a - 1)}, successivo ${fz(a + 1)}`;
    }
    disegna();
  };

  /* 13 ─ Somma con i salti sulla retta */
  ANIM.somma = function (el, stampa) {
    let a = 2, b = -6;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const com = H("div", { class: "comandi" }, el);
    cursoreZ(com, "a =", -7, 7, a, v => { a = v; disegna(); });
    cursoreZ(com, "b =", -7, 7, b, v => { b = v; disegna(); });
    function disegna() {
      box.innerHTML = "";
      const W = 760, u = 25, x0 = W / 2, y = 112;
      const s = svg(box, W, 190);
      retta(s, x0, u, y, -14, 14);
      const xa = x0 + a * u, xs = x0 + (a + b) * u;
      if (a) {
        S("path", { d: `M${x0} ${y + 44} L${xa} ${y + 44}`, stroke: C.blu, "stroke-width": 4 }, s);
        S("text", { x: (x0 + xa) / 2, y: y + 64, "text-anchor": "middle", "font-size": 13, "font-weight": 800, fill: C.blu }, s, "a = " + fz(a));
      }
      const g = S("g", {}, s);
      S("path", { d: `M${xa} ${y - 4} Q${(xa + xs) / 2} ${y - 95} ${xs} ${y - 4}`, fill: "none", stroke: b >= 0 ? C.verde : C.rosso, "stroke-width": 3, "stroke-dasharray": "7 5" }, g);
      S("text", { x: (xa + xs) / 2, y: y - 58, "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: b >= 0 ? C.verde : C.rosso }, g,
        b === 0 ? "nessuno spostamento" : `b = ${fz(b)} → ${Math.abs(b)} ${Math.abs(b) === 1 ? "passo" : "passi"} verso ${b > 0 ? "destra" : "sinistra"}`);
      if (!stampa) { g.style.cssText = "opacity:0;transition:opacity .5s .15s"; requestAnimationFrame(() => requestAnimationFrame(() => (g.style.opacity = 1))); }
      S("circle", { cx: xa, cy: y, r: 9, fill: C.blu, stroke: "#fff", "stroke-width": 2.5 }, s);
      S("circle", { cx: xs, cy: y, r: 11, fill: C.arancio, stroke: "#fff", "stroke-width": 3 }, s);
      const tipo = a === 0 || b === 0 ? "" : (a > 0) === (b > 0) ? "addendi <b>concordi</b> → si sommano i valori assoluti, segno comune"
        : "addendi <b>discordi</b> → differenza dei valori assoluti, segno di quello con valore assoluto maggiore";
      lett.innerHTML = `${fp(a)} + ${fp(b)} = <b style="color:${C.arancio}">${fz(a + b)}</b> &emsp; ${tipo}`;
    }
    disegna();
  };

  /* 14 ─ Regola del prodotto dei segni: la regolarità della tabellina */
  ANIM.segni = function (el, stampa) {
    let k = stampa ? 8 : 4, f = -3;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const com = H("div", { class: "comandi" }, el);
    cursoreZ(com, "fattore fisso", -5, -1, f, v => { f = v; disegna(); });
    if (!stampa) {
      bottone(com, "Riga successiva ▼", () => { if (k < 8) { k++; disegna(); } });
      bottone(com, "↺ Ricomincia", () => { k = 4; disegna(); }, true);
    }
    function disegna() {
      box.innerHTML = "";
      const W = 760, dy = 21, H0 = 30 + 9 * dy;
      const s = svg(box, W, H0);
      for (let i = 0; i <= k; i++) {
        const m = 4 - i, y = 24 + i * dy, p = f * m, neg = m < 0;
        S("text", { x: 250, y, "text-anchor": "end", "font-size": 17, "font-weight": 700, fill: C.testo }, s, `(${fz(f)}) · ${m ? "(" + fz(m) + ")" : "0"} =`);
        S("text", { x: 262, y, "font-size": 17, "font-weight": 800, fill: p > 0 ? C.verde : p < 0 ? C.rosso : C.testo }, s, fz(p));
        if (i > 0) S("text", { x: 330, y: y - 4, "font-size": 13, fill: C.viola, "font-weight": 700 }, s, `↓ ${fz(-f)}`);
        if (neg) S("rect", { x: 70, y: y - 16, width: 230, height: 21, fill: C.verdec, opacity: .5 }, s);
      }
      S("text", { x: 420, y: 40, "font-size": 15, fill: C.testo }, s, "Quando il secondo fattore");
      S("text", { x: 420, y: 60, "font-size": 15, fill: C.testo }, s, "diminuisce di 1, il prodotto");
      S("text", { x: 420, y: 80, "font-size": 15, fill: C.viola, "font-weight": 800 }, s, `aumenta di ${-f} ogni volta.`);
      if (k > 4) {
        S("text", { x: 420, y: 130, "font-size": 15, fill: C.verde, "font-weight": 800 }, s, "Continuando la regolarità oltre lo 0,");
        S("text", { x: 420, y: 150, "font-size": 15, fill: C.verde, "font-weight": 800 }, s, "negativo per negativo dà positivo!");
      }
      lett.innerHTML = k <= 4 ? "Premi <b>Riga successiva</b> e prova a indovinare il risultato prima di vederlo."
        : `${fp(f)} · ${fp(4 - k)} = <b style="color:${C.verde}">${fz(f * (4 - k))}</b> &emsp; due fattori negativi (concordi) → prodotto <b>positivo</b>`;
    }
    disegna();
  };

  /* 15 ─ Il segno di una potenza */
  ANIM.potenza = function (el) {
    let b = -2, n = 3;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const com = H("div", { class: "comandi" }, el);
    cursoreZ(com, "base", -5, 5, b, v => { b = v; disegna(); });
    cursore(com, "esponente", 0, 7, n, v => { n = v; disegna(); });
    function disegna() {
      box.innerHTML = "";
      const W = 760, s = svg(box, W, 120), r = 22, sp = 70, x0 = W / 2 - ((Math.max(n, 1) - 1) * sp) / 2;
      if (n === 0) S("text", { x: W / 2, y: 60, "text-anchor": "middle", "font-size": 18, "font-weight": 700, fill: C.testo }, s, b === 0 ? "0⁰ non è definita" : "nessun fattore, per definizione la potenza vale +1");
      for (let i = 0; i < n; i++) {
        const x = x0 + i * sp, g = S("g", {}, s);
        S("circle", { cx: x, cy: 50, r, fill: b < 0 ? "#f6d4d2" : b > 0 ? C.bluc : "#eee", stroke: b < 0 ? C.rosso : C.blu, "stroke-width": 2.5 }, g);
        S("text", { x, y: 57, "text-anchor": "middle", "font-size": 17, "font-weight": 800, fill: b < 0 ? C.rosso : C.blu }, g, fz(b));
        if (i < n - 1) S("text", { x: x + sp / 2, y: 56, "text-anchor": "middle", "font-size": 22, fill: C.testo }, s, "·");
        if (b < 0) S("text", { x, y: 100, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: C.rosso }, s, `${i + 1}° segno −`);
      }
      const v = b === 0 && n === 0 ? null : Math.pow(b, n);
      const motivo = b >= 0 || n === 0 ? (b > 0 ? "base positiva → potenza positiva" : b === 0 ? "base 0 → la potenza vale 0" : "")
        : n % 2 ? `${n} fattori negativi, un numero <b>dispari</b> → potenza <b style="color:${C.rosso}">negativa</b>` : `${n} fattori negativi, un numero <b>pari</b> → potenza <b style="color:${C.verde}">positiva</b>`;
      lett.innerHTML = v === null ? "0<sup>0</sup> non è definita" : `${fp(b)}<sup>${n}</sup> = <b>${fz(v)}</b> &emsp; ${motivo}`;
    }
    disegna();
  };

  /* 16 ─ Leggi di monotonia: moltiplicare una disuguaglianza */
  ANIM.monotonia = function (el) {
    let a = -1, b = 3, c = -2;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const com = H("div", { class: "comandi" }, el);
    cursoreZ(com, "a =", -4, 4, a, v => { a = v; disegna(); });
    cursoreZ(com, "b =", -4, 4, b, v => { b = v; disegna(); });
    cursoreZ(com, "moltiplico per c =", -3, 3, c, v => { c = v; disegna(); });
    const rel = (x, y) => (x < y ? "&lt;" : x > y ? "&gt;" : "=");
    function disegna() {
      box.innerHTML = "";
      const W = 760, u = 30, x0 = W / 2, s = svg(box, W, 200);
      [[60, a, b, "prima"], [150, a * c, b * c, "dopo"]].forEach(([y, p, q, et], j) => {
        retta(s, x0, u, y, -12, 12);
        S("text", { x: 14, y: y - 18, "font-size": 13, "font-weight": 700, fill: C.grigio }, s, et === "prima" ? "a e b" : "a·c e b·c");
        S("circle", { cx: x0 + p * u, cy: y, r: 10, fill: C.blu, stroke: "#fff", "stroke-width": 3 }, s);
        S("text", { x: x0 + p * u, y: y - 16, "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: C.blu }, s, j ? "a·c" : "a");
        S("circle", { cx: x0 + q * u, cy: y, r: 10, fill: C.arancio, stroke: "#fff", "stroke-width": 3 }, s);
        S("text", { x: x0 + q * u, y: y - 16 - (p === q ? 16 : 0), "text-anchor": "middle", "font-size": 14, "font-weight": 800, fill: C.arancio }, s, j ? "b·c" : "b");
      });
      const r1 = rel(a, b), r2 = rel(a * c, b * c), cambia = a !== b && c !== 0 && r1 !== r2;
      lett.innerHTML = `${fz(a)} ${r1} ${fz(b)} &ensp;→&ensp; ${fp(a)} · ${fp(c)} ${r2} ${fp(b)} · ${fp(c)}, cioè <b>${fz(a * c)} ${r2} ${fz(b * c)}</b> &emsp; `
        + (c === 0 ? `con c = 0 i due membri diventano uguali, per questo c deve essere diverso da 0`
          : a === b ? "l'uguaglianza resta vera" : cambia ? `<b style="color:${C.rosso}">c negativo → il verso si è invertito</b>` : `<b style="color:${C.verde}">c positivo → il verso resta lo stesso</b>`);
    }
    disegna();
  };

  /* ======================= CAPITOLO 3 – NUMERI RAZIONALI ======================= */
  const FR = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
  const FRs = (n, d) => { const g = mcd(Math.abs(n), d), a = n / g, b = d / g; return b === 1 ? (a < 0 ? "−" + (-a) : "" + a) : (a < 0 ? "−" : "") + FR(Math.abs(a), b); };

  /* 21 ─ Che cosa indica una frazione: barre divise in d parti, n parti colorate */
  ANIM.frazione = function (el) {
    let n = 3, d = 4;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    cursore(com, "numeratore n", 0, 12, n, v => { n = v; disegna(); });
    cursore(com, "denominatore d", 1, 8, d, v => { d = v; disegna(); });
    function disegna() {
      box.innerHTML = "";
      const nb = Math.max(1, Math.ceil(n / d)), W = 760, bw = 680 / Math.max(nb, 1) - 14, h = 54;
      const s = svg(box, W, 120);
      for (let b = 0; b < nb; b++) {
        const x0 = 40 + b * (bw + 14);
        for (let k = 0; k < d; k++) {
          const pieno = b * d + k < n;
          S("rect", { x: x0 + k * bw / d, y: 28, width: bw / d, height: h, fill: pieno ? C.aranc : "#fff", stroke: C.testo, "stroke-width": 1.6 }, s);
        }
        S("text", { x: x0 + bw / 2, y: 104, "text-anchor": "middle", "font-size": 14, fill: C.grigio }, s, `intero ${b + 1}`);
      }
      const tipo = n % d === 0 ? "apparente, cioè rappresenta un numero intero, " + (n / d) : (n < d ? "propria, cioè minore dell'intero" : "impropria, cioè maggiore dell'intero");
      lett.innerHTML = `Ogni intero è diviso in <b>${d}</b> parti uguali e se ne prendono <b>${n}</b>. La frazione ${FR(n, d)} è <b>${tipo}</b>.`;
    }
    disegna();
  };

  /* 22 ─ Frazioni equivalenti: moltiplico numeratore e denominatore per k */
  ANIM.equivalenti = function (el) {
    let n = 2, d = 3, k = 2;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    cursore(com, "n", 1, 5, n, v => { n = Math.min(v, d); disegna(); });
    cursore(com, "d", 2, 6, d, v => { d = v; if (n > d) n = d; disegna(); });
    cursore(com, "fattore k", 1, 5, k, v => { k = v; disegna(); });
    function barra(s, y, num, den, col) {
      for (let i = 0; i < den; i++) S("rect", { x: 40 + i * 680 / den, y, width: 680 / den, height: 40, fill: i < num ? col : "#fff", stroke: C.testo, "stroke-width": 1.4 }, s);
    }
    function disegna() {
      box.innerHTML = ""; const s = svg(box, 760, 120);
      barra(s, 10, n, d, C.aranc); barra(s, 66, n * k, d * k, C.bluc);
      lett.innerHTML = `${FR(n, d)} ∼ ${FR(n + " · " + k, d + " · " + k)} = ${FR(n * k, d * k)} &emsp; la parte colorata è la stessa, quindi le due frazioni sono <b>equivalenti</b> (prodotti in croce ${n} · ${d * k} = ${d} · ${n * k} = ${n * d * k}).`;
    }
    disegna();
  };

  /* 23 ─ Un numero razionale sulla retta orientata */
  ANIM.rettaq = function (el) {
    let n = -7, d = 4;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    cursore(com, "numeratore", -12, 12, n, v => { n = v; disegna(); });
    cursore(com, "denominatore", 1, 6, d, v => { d = v; disegna(); });
    function disegna() {
      box.innerHTML = "";
      const W = 760, x0 = W / 2, u = 110, y = 90, s = svg(box, W, 150);
      S("line", { x1: 20, y1: y, x2: W - 14, y2: y, stroke: C.testo, "stroke-width": 2.5 }, s);
      S("path", { d: `M${W - 12} ${y} l-12 -7 v14 z`, fill: C.testo }, s);
      for (let i = -3 * d; i <= 3 * d; i++) {
        const x = x0 + i * u / d, intero = i % d === 0;
        S("line", { x1: x, y1: y - (intero ? 10 : 5), x2: x, y2: y + (intero ? 10 : 5), stroke: intero ? C.testo : C.grigio, "stroke-width": intero ? 2 : 1.2 }, s);
        if (intero) S("text", { x, y: y + 32, "text-anchor": "middle", "font-size": 16, "font-weight": 700, fill: C.testo }, s, i / d < 0 ? "−" + (-i / d) : i / d);
      }
      const v = n / d, xv = x0 + Math.max(-3.2, Math.min(3.2, v)) * u;
      S("path", { d: `M${x0} ${y - 22} L${xv} ${y - 22}`, stroke: v < 0 ? C.verde : C.arancio, "stroke-width": 5, opacity: .8 }, s);
      S("circle", { cx: xv, cy: y, r: 10, fill: C.rosso, stroke: "#fff", "stroke-width": 3 }, s);
      const fuori = Math.abs(v) > 3 ? " (fuori dal disegno)" : "";
      lett.innerHTML = `${FRs(n, d)} ${n === 0 ? "coincide con l'origine" : `si trova a <b>${FRs(Math.abs(n), d)}</b> unità ${v < 0 ? "a sinistra" : "a destra"} dello 0${fuori}`}. Ogni unità è divisa in ${d} parti e si contano ${Math.abs(n)} parti ${v < 0 ? "verso sinistra" : "verso destra"}.`;
    }
    disegna();
  };

  /* 24 ─ Il prodotto di due frazioni come area */
  ANIM.prodottofrazioni = function (el) {
    let a = 2, b = 3, c = 4, d = 5;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    cursore(com, "a", 1, 6, a, v => { a = Math.min(v, b); disegna(); });
    cursore(com, "b", 1, 6, b, v => { b = v; if (a > b) a = b; disegna(); });
    cursore(com, "c", 1, 6, c, v => { c = Math.min(v, d); disegna(); });
    cursore(com, "d", 1, 6, d, v => { d = v; if (c > d) c = d; disegna(); });
    function disegna() {
      box.innerHTML = ""; const L0 = 220, x0 = 270, y0 = 16, s = svg(box, 760, 260);
      for (let i = 0; i < d; i++) for (let j = 0; j < b; j++) {
        const dentro = i < c && j < a;
        S("rect", { x: x0 + i * L0 / d, y: y0 + L0 - (j + 1) * L0 / b, width: L0 / d, height: L0 / b, fill: dentro ? C.aranc : (i < c ? "#fdf0e4" : (j < a ? "#e7eefb" : "#fff")), stroke: C.testo, "stroke-width": 1.2 }, s);
      }
      S("rect", { x: x0, y: y0, width: L0, height: L0, fill: "none", stroke: C.testo, "stroke-width": 2.5 }, s);
      S("text", { x: x0 + L0 * c / d / 2, y: y0 + L0 + 22, "text-anchor": "middle", "font-size": 15, "font-weight": 800, fill: C.arancio }, s, `${c}/${d}`);
      S("text", { x: x0 - 12, y: y0 + L0 - L0 * a / b / 2 + 5, "text-anchor": "end", "font-size": 15, "font-weight": 800, fill: C.blu }, s, `${a}/${b}`);
      S("text", { x: x0 + L0 + 16, y: y0 + 20, "font-size": 13, fill: C.grigio }, s, "lato 1");
      lett.innerHTML = `Il quadrato di lato 1 è diviso in ${b} · ${d} = <b>${b * d}</b> rettangolini; quelli colorati sono ${a} · ${c} = <b>${a * c}</b>. Quindi ${FR(a, b)} · ${FR(c, d)} = ${FR(a * c, b * d)}${mcd(a * c, b * d) > 1 ? " = " + FRs(a * c, b * d) : ""}.`;
    }
    disegna();
  };

  /* 25 ─ Dalla frazione al numero decimale: i resti si ripetono */
  ANIM.periodo = function (el) {
    let n = 17, d = 7;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    cursore(com, "numeratore", 1, 40, n, v => { n = v; disegna(); });
    cursore(com, "denominatore", 2, 30, d, v => { d = v; disegna(); });
    function disegna() {
      const ip = Math.floor(n / d); let r = n % d; const cifre = [], resti = [], visti = {};
      while (r && visti[r] === undefined && cifre.length < 40) { visti[r] = cifre.length; resti.push(r); r *= 10; cifre.push(Math.floor(r / d)); r %= d; }
      let testo, tipo;
      if (!r) { testo = ip + (cifre.length ? "," + cifre.join("") : ""); tipo = cifre.length ? "decimale <b>finito</b>: a un certo punto il resto è 0" : "numero <b>intero</b>: la frazione è apparente"; }
      else { const k = visti[r]; testo = ip + "," + cifre.slice(0, k).join("") + `<span class="per">${cifre.slice(k).join("")}</span>`;
        tipo = `decimale <b>periodico ${k ? "misto" : "semplice"}</b>, perché il resto ${r} è già comparso e da lì le cifre si ripetono`; }
      box.innerHTML = `<div class="passo-expr" style="font-size:1.25rem;text-align:center">${FR(n, d)} = ${n} : ${d} = <b>${testo}</b></div>
        <p style="text-align:center;margin:.4em 0 0">resti incontrati: ${resti.map(x => x === r ? `<b style="color:${C.rosso}">${x}</b>` : x).join(", ") || "nessuno"}</p>`;
      lett.innerHTML = tipo + `. I resti possibili sono minori di ${d}, quindi al massimo ${d - 1} diversi da 0.`;
    }
    disegna();
  };

  /* 26 ─ La percentuale su una griglia 10 × 10 */
  ANIM.percentuale = function (el) {
    let p = 35, tot = 240;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    cursore(com, "percentuale", 0, 100, p, v => { p = v; disegna(); });
    cursore(com, "totale", 20, 500, tot, v => { tot = v; disegna(); });
    function disegna() {
      box.innerHTML = ""; const s = svg(box, 760, 230), q = 20, x0 = 270;
      for (let i = 0; i < 100; i++) S("rect", { x: x0 + (i % 10) * q, y: 10 + Math.floor(i / 10) * q, width: q, height: q, fill: i < p ? C.aranc : "#fff", stroke: C.grigio, "stroke-width": 1 }, s);
      S("rect", { x: x0, y: 10, width: 10 * q, height: 10 * q, fill: "none", stroke: C.testo, "stroke-width": 2 }, s);
      const val = Math.round(p * tot) / 100;
      lett.innerHTML = `${p}% = ${FR(p, 100)}${mcd(p, 100) > 1 && p ? " = " + FRs(p, 100) : ""} = ${(p / 100).toString().replace(".", ",")} &emsp; il ${p}% di ${tot} è ${FR(p, 100)} · ${tot} = <b>${String(val).replace(".", ",")}</b>`;
    }
    disegna();
  };

  /* 27 ─ Notazione scientifica: sposto la virgola */
  ANIM.notazione = function (el) {
    let e = 5;
    const cifre = "345";
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    cursore(com, "esponente n", -6, 8, e, v => { e = v; disegna(); });
    function decim(n) {
      const s0 = cifre[0] + "," + cifre.slice(1);
      if (n === 0) return s0;
      if (n > 0) { let c = cifre.slice(0) + "0".repeat(Math.max(0, n + 1 - cifre.length)); const intera = c.slice(0, n + 1), dec = c.slice(n + 1); return grp(intera) + (dec ? "," + dec : ""); }
      return "0," + "0".repeat(-n - 1) + cifre;
    }
    function grp(s) { return s.replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
    function disegna() {
      box.innerHTML = `<div class="passo-expr" style="font-size:1.3rem;text-align:center">3,45 · 10<sup>${e < 0 ? "−" + (-e) : e}</sup> = <b>${decim(e)}</b></div>`;
      lett.innerHTML = e === 0 ? "10<sup>0</sup> = 1: la virgola resta dov'è." : `Moltiplicare per 10<sup>${e < 0 ? "−" + (-e) : e}</sup> sposta la virgola di <b>${Math.abs(e)}</b> ${Math.abs(e) === 1 ? "posto" : "posti"} verso ${e > 0 ? "destra (numero grande)" : "sinistra (numero piccolo)"}. Poiché il coefficiente 3,45 è minore di 5,5, il numero è più vicino a 10<sup>${e < 0 ? "−" + (-e) : e}</sup> che a 10<sup>${e + 1 < 0 ? "−" + (-(e + 1)) : e + 1}</sup>, quindi l'ordine di grandezza è 10<sup>${e < 0 ? "−" + (-e) : e}</sup>.`;
    }
    disegna();
  };


  /* ===== CAPITOLO 4 ===== */
  /* 28 ─ Costruisci un sottoinsieme: ogni elemento dentro (1) o fuori (0) */
  ANIM.sottoinsiemi = function (el, stampa) {
    const el4 = [1, 2, 3, 4]; let dentro = stampa ? [true, false, true, false] : [true, false, true, false];
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    el4.forEach((x, i) => bottone(com, "elemento " + x, () => { dentro[i] = !dentro[i]; disegna(); }, true));
    function disegna() {
      box.innerHTML = ""; const s = svg(box, 520, 150);
      S("ellipse", { cx: 200, cy: 78, rx: 180, ry: 64, fill: "#fff", stroke: C.blu, "stroke-width": 2 }, s);
      S("text", { x: 34, y: 28, "font-size": 18, "font-style": "italic", "font-weight": 700, fill: C.blu, "font-family": "serif" }, s, "A");
      el4.forEach((x, i) => {
        const cx = 80 + i * 80;
        S("circle", { cx, cy: 78, r: 24, fill: dentro[i] ? C.aranc : "#fff", stroke: dentro[i] ? C.arancio : C.grigio, "stroke-width": 2 }, s);
        S("text", { x: cx, y: 85, "font-size": 20, "text-anchor": "middle", fill: C.testo, "font-family": "serif" }, s, x);
        S("text", { x: 430 + i * 20, y: 85, "font-size": 22, "text-anchor": "middle", fill: dentro[i] ? C.arancio : C.grigio, "font-family": "monospace", "font-weight": 700 }, s, dentro[i] ? 1 : 0);
      });
      S("text", { x: 460, y: 50, "font-size": 12, "text-anchor": "middle", fill: C.testo, "font-family": "serif" }, s, "codice");
      const B = el4.filter((x, i) => dentro[i]), cod = dentro.map(d => d ? 1 : 0).join("");
      lett.innerHTML = `<i>B</i> = ${B.length ? "{" + B.join(", ") + "}" : "∅"} &emsp; codice ${cod} &emsp; ` +
        (B.length === 0 ? "è l'insieme vuoto, che è un sottoinsieme proprio di <i>A</i>. " : B.length === 4 ? "è <i>A</i> stesso, l'unico sottoinsieme improprio. " : "è un sottoinsieme proprio di <i>A</i>. ") +
        `Ogni elemento ha 2 scelte, quindi i sottoinsiemi di <i>A</i> sono 2<sup>4</sup> = 16.`;
    }
    disegna();
  };

  /* 29 ─ Le operazioni fra insiemi sul diagramma di Eulero-Venn */
  ANIM.operazioni = function (el, stampa) {
    const U = [1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 18], A = [1, 2, 3, 4, 6, 12], B = [1, 2, 3, 6, 9, 18];
    const pos = { 4: [120, 70], 12: [112, 112], 1: [200, 56], 2: [214, 94], 3: [200, 128], 6: [186, 94], 9: [282, 78], 18: [290, 116], 5: [44, 40], 7: [372, 44], 8: [372, 150] };
    const OP = [["A ∩ B", (a, b) => a && b], ["A ∪ B", (a, b) => a || b], ["A − B", (a, b) => a && !b], ["B − A", (a, b) => b && !a],
      ["complementare di A", (a, b) => !a], ["complementare di A ∪ B", (a, b) => !(a || b)]];
    let k = 0; let n = 0;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    OP.forEach((o, i) => bottone(com, o[0], () => { k = i; disegna(); }, true));
    function disegna() {
      box.innerHTML = ""; const s = svg(box, 420, 180); n++;
      const id = "op" + Math.random().toString(36).slice(2, 7);
      const d = S("defs", {}, s);
      const zone = [[true, true], [true, false], [false, true], [false, false]];
      const cA = { cx: 155, cy: 90, r: 72 }, cB = { cx: 245, cy: 90, r: 72 };
      zone.forEach(([a, b], z) => {
        if (!OP[k][1](a, b)) return;
        let g = S("g", {}, s), inner = g;
        if (a) { const cp = S("clipPath", { id: id + "a" + z }, d); S("circle", cA, cp); inner = S("g", { "clip-path": `url(#${id}a${z})` }, inner); }
        if (b) { const cp = S("clipPath", { id: id + "b" + z }, d); S("circle", cB, cp); inner = S("g", { "clip-path": `url(#${id}b${z})` }, inner); }
        if (!a || !b) {
          const m = S("mask", { id: id + "m" + z }, d); S("rect", { x: 0, y: 0, width: 420, height: 180, fill: "#fff" }, m);
          if (!a) S("circle", Object.assign({ fill: "#000" }, cA), m); if (!b) S("circle", Object.assign({ fill: "#000" }, cB), m);
          inner.setAttribute("mask", `url(#${id}m${z})`);
        }
        S("rect", { x: 0, y: 0, width: 420, height: 180, fill: "#f6d58e" }, inner);
      });
      S("rect", { x: 2, y: 2, width: 416, height: 176, fill: "none", stroke: C.testo, "stroke-width": 1.5 }, s);
      S("text", { x: 12, y: 22, "font-size": 17, "font-style": "italic", "font-weight": 700, fill: C.testo, "font-family": "serif" }, s, "U");
      S("circle", Object.assign({ fill: "none", stroke: C.blu, "stroke-width": 2.2 }, cA), s);
      S("circle", Object.assign({ fill: "none", stroke: "#c8621f", "stroke-width": 2.2 }, cB), s);
      S("text", { x: 96, y: 30, "font-size": 18, "font-style": "italic", "font-weight": 700, fill: C.blu, "font-family": "serif" }, s, "A");
      S("text", { x: 304, y: 30, "font-size": 18, "font-style": "italic", "font-weight": 700, fill: "#c8621f", "font-family": "serif" }, s, "B");
      const ris = U.filter(x => OP[k][1](A.includes(x), B.includes(x)));
      U.forEach(x => S("text", { x: pos[x][0], y: pos[x][1] + 6, "font-size": 16, "text-anchor": "middle", fill: ris.includes(x) ? C.rosso : C.testo, "font-weight": ris.includes(x) ? 700 : 400, "font-family": "serif" }, s, x));
      const nome = ["<i>A</i> ∩ <i>B</i>", "<i>A</i> ∪ <i>B</i>", "<i>A</i> − <i>B</i>", "<i>B</i> − <i>A</i>", '<span class="compl"><i>A</i></span>', '<span class="compl"><i>A</i> ∪ <i>B</i></span>'][k];
      lett.innerHTML = `${nome} = ${ris.length ? "{" + ris.join(", ") + "}" : "∅"} &emsp; <i>A</i> = divisori di 12, <i>B</i> = divisori di 18, <i>U</i> = {1, 2, …, 9, 12, 18}.`;
    }
    disegna();
  };

  /* 30 ─ Connettivi e interruttori: in serie (e), in parallelo (o) */
  ANIM.circuito = function (el, stampa) {
    let p = true, q = stampa ? false : true, serie = true;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    bottone(com, "interruttore p", () => { p = !p; disegna(); }, true);
    bottone(com, "interruttore q", () => { q = !q; disegna(); }, true);
    bottone(com, "serie / parallelo", () => { serie = !serie; disegna(); });
    function interr(s, x, y, chiuso, nome) {
      S("circle", { cx: x, cy: y, r: 4, fill: "#fff", stroke: C.testo, "stroke-width": 2 }, s);
      S("circle", { cx: x + 50, cy: y, r: 4, fill: "#fff", stroke: C.testo, "stroke-width": 2 }, s);
      S("line", { x1: x + 4, y1: y, x2: chiuso ? x + 46 : x + 40, y2: chiuso ? y : y - 22, stroke: chiuso ? C.verde : C.rosso, "stroke-width": 4 }, s);
      S("text", { x: x + 25, y: y - 26, "font-size": 16, "font-style": "italic", "text-anchor": "middle", fill: C.blu, "font-family": "serif", "font-weight": 700 }, s, nome);
      S("text", { x: x + 25, y: y + 22, "font-size": 13, "text-anchor": "middle", fill: chiuso ? C.verde : C.rosso, "font-family": "serif", "font-weight": 700 }, s, chiuso ? "chiuso · V" : "aperto · F");
    }
    function disegna() {
      box.innerHTML = ""; const s = svg(box, 560, 190);
      const acceso = serie ? p && q : p || q, L = (d, c) => S("path", { d, fill: "none", stroke: c || C.testo, "stroke-width": 2.4 }, s);
      S("rect", { x: 20, y: 90, width: 24, height: 34, fill: "#fff", stroke: C.testo, "stroke-width": 2 }, s);
      S("text", { x: 32, y: 112, "font-size": 14, "text-anchor": "middle", "font-family": "serif" }, s, "+");
      if (serie) { L("M32 90 V50 H100"); interr(s, 100, 50, p, "p"); L("M154 50 H220"); interr(s, 220, 50, q, "q"); L("M274 50 H300 V120 H338 M382 120 H400 V170 H32 V124"); }
      else { L("M32 90 V80 H80 M80 40 V120 M80 40 H120 M80 120 H120"); interr(s, 120, 40, p, "p"); interr(s, 120, 120, q, "q"); L("M174 40 H220 V120 H174 M220 80 H300 V120 H338 M382 120 H400 V170 H32 V124"); }
      S("circle", { cx: 360, cy: 120, r: 22, fill: acceso ? "#ffd84a" : "#e9e6df", stroke: C.testo, "stroke-width": 2 }, s);
      if (acceso) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; S("line", { x1: 360 + 28 * Math.cos(a), y1: 120 + 28 * Math.sin(a), x2: 360 + 38 * Math.cos(a), y2: 120 + 38 * Math.sin(a), stroke: "#e0a800", "stroke-width": 3 }, s); }
      const op = serie ? "∧" : "∨", vf = b => b ? "V" : "F";
      let t = `<table class="tab tav" style="margin:0"><tr><th><i>p</i></th><th><i>q</i></th><th><i>p</i> ${op} <i>q</i></th></tr>`;
      [[true, true], [true, false], [false, true], [false, false]].forEach(([a, b]) => { const r = serie ? a && b : a || b;
        t += `<tr${a === p && b === q ? ' class="evid"' : ""}><td>${vf(a)}</td><td>${vf(b)}</td><td>${vf(r)}</td></tr>`; });
      const fo = document.createElementNS(NS, "foreignObject"); fo.setAttribute("x", 420); fo.setAttribute("y", 14); fo.setAttribute("width", 140); fo.setAttribute("height", 170);
      fo.innerHTML = `<div xmlns="http://www.w3.org/1999/xhtml" style="font-size:14px">${t}</table></div>`; s.appendChild(fo);
      lett.innerHTML = `Interruttori in <b>${serie ? "serie" : "parallelo"}</b>, come <i>p</i> ${op} <i>q</i>. <i>p</i> è ${vf(p)}, <i>q</i> è ${vf(q)} &emsp; la lampadina è <b>${acceso ? "accesa (V)" : "spenta (F)"}</b>.`;
    }
    disegna();
  };


  /* ====================== CAPITOLO 5 ====================== */
  function freccia(s, x1, y1, x2, y2, col) {
    S("line", { x1, y1, x2, y2, stroke: col, "stroke-width": 2 }, s);
    const a = Math.atan2(y2 - y1, x2 - x1), L = 10, W = 4.5;
    S("polygon", { points: `${x2},${y2} ${x2 - L * Math.cos(a) + W * Math.sin(a)},${y2 - L * Math.sin(a) - W * Math.cos(a)} ${x2 - L * Math.cos(a) - W * Math.sin(a)},${y2 - L * Math.sin(a) + W * Math.cos(a)}`, fill: col }, s);
  }

  /* 31 ─ Relazione o funzione? Si cambiano le frecce che partono da ogni elemento di A */
  ANIM.relfun = function (el, stampa) {
    const A = [1, 2, 3, 4], B = ["a", "b", "c", "d"];
    const SCELTE = [[], [0], [1], [2], [3], [0, 1]];
    let st = [1, 2, 3, 4];
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    A.forEach((x, i) => bottone(com, "frecce da " + x, () => { st[i] = (st[i] + 1) % SCELTE.length; disegna(); }, true));
    bottone(com, "esempio biiettiva", () => { st = [2, 3, 4, 1]; disegna(); });
    function disegna() {
      box.innerHTML = ""; const s = svg(box, 420, 190);
      S("ellipse", { cx: 110, cy: 100, rx: 52, ry: 80, fill: "#eef3fb", stroke: C.blu, "stroke-width": 2 }, s);
      S("ellipse", { cx: 310, cy: 100, rx: 52, ry: 80, fill: "#fdf0e4", stroke: C.arancio, "stroke-width": 2 }, s);
      S("text", { x: 60, y: 26, "font-size": 18, "font-style": "italic", "font-weight": 700, fill: C.blu, "font-family": "serif" }, s, "A");
      S("text", { x: 352, y: 26, "font-size": 18, "font-style": "italic", "font-weight": 700, fill: C.arancio, "font-family": "serif" }, s, "B");
      const y = i => 46 + i * 36, arrivi = B.map(() => 0);
      A.forEach((x, i) => { S("text", { x: 100, y: y(i) + 6, "font-size": 17, "text-anchor": "middle", "font-family": "serif" }, s, x);
        S("circle", { cx: 122, cy: y(i), r: 3, fill: C.testo }, s); });
      B.forEach((b, j) => { S("text", { x: 320, y: y(j) + 6, "font-size": 17, "text-anchor": "middle", "font-family": "serif" }, s, b);
        S("circle", { cx: 298, cy: y(j), r: 3, fill: C.testo }, s); });
      A.forEach((x, i) => SCELTE[st[i]].forEach(j => { arrivi[j]++; freccia(s, 125, y(i), 294, y(j), SCELTE[st[i]].length > 1 ? C.rosso : C.verde); }));
      const senza = A.filter((x, i) => SCELTE[st[i]].length === 0), doppie = A.filter((x, i) => SCELTE[st[i]].length > 1);
      let t;
      if (senza.length || doppie.length) {
        t = "<b>Non è una funzione</b>, perché " + [senza.length ? "da " + senza.join(" e ") + " non parte nessuna freccia" : "", doppie.length ? "da " + doppie.join(" e ") + " partono due frecce" : ""].filter(Boolean).join(" e ") + ".";
      } else {
        const inj = arrivi.every(n => n <= 1), sur = arrivi.every(n => n >= 1);
        t = "<b>È una funzione</b>, da ogni elemento di <i>A</i> parte una sola freccia. " +
          (inj && sur ? "È <b>biiettiva</b>, a ogni elemento di <i>B</i> arriva esattamente una freccia." :
            (inj ? "È iniettiva" : "Non è iniettiva, a " + B.filter((b, j) => arrivi[j] > 1).join(" e ") + " arrivano più frecce") + ", " +
            (sur ? "è suriettiva." : "non è suriettiva, a " + B.filter((b, j) => !arrivi[j]).join(" e ") + " non arriva nessuna freccia."));
      }
      lett.innerHTML = t;
    }
    disegna();
  };

  /* 32 ─ Composizione: due macchine in fila, f(x) = x + 3 e g(x) = x² */
  ANIM.composizione = function (el, stampa) {
    let x = 2, prima_f = true;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const cx = cursore(com, "x =", -5, 5, x, v => { x = v; disegna(); }); cx.addEventListener("input", () => { cx.nextSibling.textContent = nf(+cx.value); });
    bottone(com, "scambia l'ordine", () => { prima_f = !prima_f; disegna(); });
    const f = t => t + 3, g = t => t * t, nf = t => (t < 0 ? "−" + (-t) : "" + t);
    function macchina(s, x0, nome, legge, col) {
      S("rect", { x: x0, y: 50, width: 110, height: 70, fill: "#fff", stroke: col, "stroke-width": 2.5 }, s);
      S("rect", { x: x0 + 10, y: 36, width: 90, height: 14, fill: col }, s);
      S("text", { x: x0 + 55, y: 82, "font-size": 20, "text-anchor": "middle", "font-style": "italic", "font-weight": 700, fill: col, "font-family": "serif" }, s, nome);
      S("text", { x: x0 + 55, y: 106, "font-size": 14, "text-anchor": "middle", fill: C.testo, "font-family": "serif" }, s, legge);
    }
    function disegna() {
      box.innerHTML = ""; const s = svg(box, 560, 160);
      const P = prima_f ? [["f", "aggiunge 3", f, C.blu], ["g", "eleva al quadrato", g, C.arancio]] : [["g", "eleva al quadrato", g, C.arancio], ["f", "aggiunge 3", f, C.blu]];
      const v1 = P[0][2](x), v2 = P[1][2](v1);
      macchina(s, 120, P[0][0], P[0][1], P[0][3]); macchina(s, 330, P[1][0], P[1][1], P[1][3]);
      [[30, 112, x], [236, 322, v1], [446, 520, v2]].forEach(([a, b, v], i) => {
        freccia(s, a + (i ? 0 : 40), 85, b, 85, C.testo);
        S("text", { x: i === 0 ? 40 : (a + b) / 2, y: 74, "font-size": 20, "text-anchor": "middle", "font-weight": 700, fill: i === 2 ? C.rosso : C.testo, "font-family": "serif" }, s, nf(v));
      });
      const nome = prima_f ? "(<i>g</i> ∘ <i>f</i>)" : "(<i>f</i> ∘ <i>g</i>)", altro = prima_f ? x * x + 3 : (x + 3) * (x + 3);
      lett.innerHTML = `${nome}(${nf(x)}) = ${prima_f ? "<i>g</i>(<i>f</i>" : "<i>f</i>(<i>g</i>"}(${nf(x)})) = ${prima_f ? "<i>g</i>" : "<i>f</i>"}(${nf(v1)}) = <b>${nf(v2)}</b>. ` +
        `Con l'ordine scambiato si otterrebbe ${nf(altro)}` + (altro === v2 ? ", lo stesso numero solo per caso." : ", quindi la composizione non è commutativa.");
    }
    disegna();
  };

  /* 33 ─ Grafici delle funzioni fondamentali, con i parametri che si muovono */
  ANIM.grafici = function (el, stampa) {
    let tipo = 0, m = 2, q = 1, k = 4, a = 1;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el), par = H("div", { class: "comandi" }, el);
    const TIPI = ["lineare", "inversa", "quadratica", "valore assoluto"];
    TIPI.forEach((t, i) => bottone(com, t, () => { tipo = i; comandi(); disegna(); }, true));
    const fmt = v => (v < 0 ? "−" : "") + String(Math.abs(v)).replace(".", ",");
    function slider(etich, min, max, step, val, cb, zeroOk) {
      const l = H("label", {}, par, etich + " ");
      const r = H("input", { type: "range", min, max, step, value: val }, l), o = H("output", {}, l, fmt(val));
      r.addEventListener("input", () => { let v = +r.value; if (v === 0 && min < 0 && !zeroOk) v = step; o.textContent = fmt(v); cb(v); disegna(); });
    }
    function comandi() {
      par.innerHTML = "";
      if (tipo === 0) { slider("m", -3, 3, 0.5, m, v => m = v); slider("q", -4, 4, 1, q, v => q = v, true); }
      if (tipo === 1) slider("k", -8, 8, 1, k, v => k = v);
      if (tipo === 2) slider("a", -2, 2, 0.5, a, v => a = v);
    }
    function disegna() {
      box.innerHTML = ""; const s = svg(box, 360, 300), u = 25, ox = 180, oy = 150; s.style.maxWidth = "420px"; s.style.display = "block"; s.style.margin = "0 auto";
      const X = t => ox + t * u, Y = t => oy - t * u;
      for (let i = -7; i <= 7; i++) S("line", { x1: X(i), y1: 0, x2: X(i), y2: 300, stroke: "#ece4d2" }, s);
      for (let j = -6; j <= 6; j++) S("line", { x1: 0, y1: Y(j), x2: 360, y2: Y(j), stroke: "#ece4d2" }, s);
      freccia(s, 0, oy, 356, oy, C.testo); freccia(s, ox, 300, ox, 4, C.testo);
      S("text", { x: 348, y: oy - 8, "font-size": 15, "font-style": "italic", "font-family": "serif" }, s, "x");
      S("text", { x: ox + 8, y: 16, "font-size": 15, "font-style": "italic", "font-family": "serif" }, s, "y");
      [-6, -4, -2, 2, 4, 6].forEach(i => { S("text", { x: X(i), y: oy + 15, "font-size": 11, "text-anchor": "middle", "font-family": "serif" }, s, i < 0 ? "−" + (-i) : i);
        S("text", { x: ox - 6, y: Y(i) + 4, "font-size": 11, "text-anchor": "end", "font-family": "serif" }, s, i < 0 ? "−" + (-i) : i); });
      const f = [t => m * t + q, t => (t === 0 ? NaN : k / t), t => a * t * t, t => Math.abs(t)][tipo];
      let d = "", su = false;
      for (let i = 0; i <= 720; i++) {
        const t = -7.2 + i * 0.02, v = f(t);
        if (!isFinite(v) || Math.abs(v) > 40 || (tipo === 1 && Math.abs(t) < 0.011)) { su = false; continue; }
        d += (su ? " L" : " M") + X(t).toFixed(1) + " " + Y(v).toFixed(1); su = true;
      }
      S("path", { d, fill: "none", stroke: C.blu, "stroke-width": 2.6 }, s);
      let t;
      if (tipo === 0) t = `<i>y</i> = ${fmt(m)} · <i>x</i> ${q < 0 ? "− " + (-q) : q > 0 ? "+ " + q : ""} &emsp; retta che passa per (0; ${fmt(q)}). ` + (m > 0 ? "Con <i>m</i> &gt; 0 è crescente." : "Con <i>m</i> &lt; 0 è decrescente.") + (q === 0 ? " Con <i>q</i> = 0 è una proporzionalità diretta." : "");
      if (tipo === 1) t = `<i>y</i> = ${fmt(k)} : <i>x</i> &emsp; iperbole con i rami nel ${k > 0 ? "primo e nel terzo" : "secondo e nel quarto"} quadrante. Il prodotto <i>x</i> · <i>y</i> vale sempre ${fmt(k)}.`;
      if (tipo === 2) t = `<i>y</i> = ${fmt(a)} · <i>x</i><sup>2</sup> &emsp; parabola con il vertice nell'origine, rivolta verso ${a > 0 ? "l'alto" : "il basso"}. ` + (Math.abs(a) > 1 ? "È più stretta di <i>y</i> = <i>x</i><sup>2</sup>." : Math.abs(a) < 1 ? "È più larga di <i>y</i> = <i>x</i><sup>2</sup>." : "");
      if (tipo === 3) t = "<i>y</i> = |<i>x</i>| &emsp; a destra dell'asse <i>y</i> coincide con <i>y</i> = <i>x</i>, a sinistra con <i>y</i> = −<i>x</i>. Non è mai negativa.";
      lett.innerHTML = t;
    }
    comandi(); disegna();
  };


  /* 34 ─ Valore numerico: si scelgono l'espressione e i valori delle lettere */
  ANIM.valorenum = function (el, stampa) {
    let k = 0, a = -2, b = 3;
    const nf = t => (t < 0 ? "−" + (-t) : "" + t), p = t => (t < 0 ? "(" + nf(t) + ")" : nf(t));
    const I = x => `<i>${x}</i>`;
    const E = [
      { t: `3${I("a")} + 2${I("b")}`, s: (a, b) => [`3 · ${p(a)} + 2 · ${p(b)}`, `${nf(3 * a)} + ${p(2 * b)}`], v: (a, b) => 3 * a + 2 * b },
      { t: `${I("a")}<sup>2</sup> − 2${I("b")}`, s: (a, b) => [`${p(a)}<sup>2</sup> − 2 · ${p(b)}`, `${nf(a * a)} − ${p(2 * b)}`], v: (a, b) => a * a - 2 * b },
      { t: `−${I("a")}<sup>2</sup> + ${I("ab")}`, s: (a, b) => [`−${p(a)}<sup>2</sup> + ${p(a)} · ${p(b)}`, `${nf(-a * a)} + ${p(a * b)}`], v: (a, b) => -a * a + a * b },
      { t: `2${I("a")}<sup>2</sup>${I("b")}`, s: (a, b) => [`2 · ${p(a)}<sup>2</sup> · ${p(b)}`, `2 · ${a * a} · ${p(b)}`], v: (a, b) => 2 * a * a * b }
    ];
    const box = H("div", { class: "lettura", style: "font-size:1.15rem;line-height:2.2;text-align:center" }, el);
    const com = H("div", { class: "comandi" }, el), par = H("div", { class: "comandi" }, el);
    E.forEach((e, i) => bottone(com, "", () => { k = i; disegna(); }, true).innerHTML = e.t);
    const ca = cursore(par, "a =", -5, 5, a, v => { a = v; disegna(); }), cb = cursore(par, "b =", -5, 5, b, v => { b = v; disegna(); });
    [ca, cb].forEach(c => c.addEventListener("input", () => { c.nextSibling.textContent = nf(+c.value); }));
    ca.nextSibling.textContent = nf(a);
    function disegna() {
      const e = E[k], st = e.s(a, b);
      box.innerHTML = `${e.t} &emsp; con ${I("a")} = ${nf(a)} e ${I("b")} = ${nf(b)}<br>${st[0]} = ${st[1]} = <b style="color:#c8373b">${nf(e.v(a, b))}</b>`;
    }
    disegna();
  };

  /* 35 ─ Tessere: si aggiungono monomi a, b, a² positivi e negativi e si raggruppano i simili */
  ANIM.tessere = function (el, stampa) {
    let T = stampa ? ["a", "a", "a2", "-a", "b", "a", "-b", "b"] : ["a", "a", "-a", "b", "a2"];
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const NOMI = { a: "<i>a</i>", b: "<i>b</i>", a2: "<i>a</i><sup>2</sup>" };
    [["+ a", "a"], ["− a", "-a"], ["+ b", "b"], ["− b", "-b"], ["+ a²", "a2"], ["− a²", "-a2"]].forEach(([t, x]) =>
      bottone(com, t, () => { if (T.length < 14) T.push(x); disegna(); }, true));
    bottone(com, "ricomincia", () => { T = []; disegna(); });
    const dim = { a: [16, 46], b: [16, 30], a2: [46, 46] }, COL = { a: C.blu, b: C.verde, a2: C.viola };
    function tessera(s, x, y, t) {
      const neg = t[0] === "-", tipo = neg ? t.slice(1) : t, [w, h] = dim[tipo];
      S("rect", { x, y: y + 46 - h, width: w, height: h, fill: neg ? "#f6d5d5" : { a: C.bluc, b: C.verdec, a2: C.violac }[tipo], stroke: neg ? C.rosso : COL[tipo], "stroke-width": 2 }, s);
      S("text", { x: x + w / 2, y: y + 46 - h / 2 + 4, "font-size": 11, "text-anchor": "middle", "font-family": "serif", "font-style": "italic", fill: neg ? C.rosso : COL[tipo] }, s, (neg ? "−" : "") + (tipo === "a2" ? "a²" : tipo));
      return w;
    }
    function disegna() {
      box.innerHTML = ""; const s = svg(box, 560, 150);
      S("text", { x: 4, y: 14, "font-size": 12, "font-family": "serif", fill: C.grigio }, s, "come le hai messe");
      let x = 4; T.forEach(t => { x += tessera(s, x, 20, t) + 6; });
      S("text", { x: 4, y: 92, "font-size": 12, "font-family": "serif", fill: C.grigio }, s, "raggruppate (le tessere opposte si annullano)");
      const n = { a: 0, b: 0, a2: 0 }; T.forEach(t => { if (t[0] === "-") n[t.slice(1)]--; else n[t]++; });
      x = 4;
      ["a2", "a", "b"].forEach(tp => { for (let i = 0; i < Math.abs(n[tp]); i++) x += tessera(s, x, 98, (n[tp] < 0 ? "-" : "") + tp) + 4; if (n[tp]) x += 14; });
      const pezzo = (t, i) => { const neg = t[0] === "-", nome = NOMI[neg ? t.slice(1) : t]; return i === 0 ? (neg ? "−" : "") + nome : (neg ? " − " : " + ") + nome; };
      let somma = T.map(pezzo).join("") || "0", ris = "";
      ["a2", "a", "b"].forEach(tp => { const c = n[tp]; if (!c) return; const m = (Math.abs(c) === 1 ? "" : Math.abs(c)) + NOMI[tp];
        ris += ris === "" ? (c < 0 ? "−" : "") + m : (c < 0 ? " − " : " + ") + m; });
      lett.innerHTML = `${somma} = <b>${ris || "0"}</b>` + (Object.values(n).filter(c => c).length > 1 ? " &emsp; Le tessere di tipo diverso restano separate, quindi il risultato è un polinomio." : "");
    }
    disegna();
  };

  /* 36 ─ Prodotto di due monomi come area di un rettangolo */
  ANIM.rettangolo = function (el, stampa) {
    let m = 3, n = 2, conB = true;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const cm = cursore(com, "coefficiente della base", 1, 6, m, v => { m = v; disegna(); });
    const cn = cursore(com, "coefficiente dell'altezza", 1, 4, n, v => { n = v; disegna(); });
    const bb = bottone(com, "altezza con a", () => { conB = !conB; bb.textContent = conB ? "altezza con a" : "altezza con b"; disegna(); }, true);
    function disegna() {
      box.innerHTML = ""; const s = svg(box, 420, 260); s.style.maxWidth = "440px"; s.style.margin = "0 auto";
      const ua = 52, ub = conB ? 34 : 52, x0 = 70, y0 = 14;
      for (let i = 0; i < m; i++) for (let j = 0; j < n; j++)
        S("rect", { x: x0 + i * ua, y: y0 + j * ub, width: ua, height: ub, fill: (i + j) % 2 ? C.bluc : "#e6eefb", stroke: C.blu, "stroke-width": 1.4 }, s);
      S("rect", { x: x0, y: y0, width: m * ua, height: n * ub, fill: "none", stroke: C.blu, "stroke-width": 3 }, s);
      const lb = conB ? "b" : "a";
      S("text", { x: x0 + m * ua / 2, y: y0 + n * ub + 22, "font-size": 17, "text-anchor": "middle", "font-family": "serif", fill: C.testo }, s).innerHTML = (m > 1 ? m : "") + '<tspan font-style="italic">a</tspan>';
      S("text", { x: x0 - 10, y: y0 + n * ub / 2 + 6, "font-size": 17, "text-anchor": "end", "font-family": "serif", fill: C.testo }, s).innerHTML = (n > 1 ? n : "") + `<tspan font-style="italic">${lb}</tspan>`;
      S("text", { x: x0 + ua / 2, y: y0 + ub / 2 + 5, "font-size": 13, "text-anchor": "middle", "font-family": "serif", "font-style": "italic", fill: C.blu }, s, conB ? "ab" : "a²");
      const K = m * n, A = "<i>a</i>", L = conB ? "<i>b</i>" : "<i>a</i>", P = conB ? "<i>ab</i>" : "<i>a</i><sup>2</sup>";
      lett.innerHTML = `${m > 1 ? m : ""}${A} · ${n > 1 ? n : ""}${L} = (${m} · ${n})${P} = <b>${K > 1 ? K : ""}${P}</b> &emsp; il rettangolo contiene ${K} ${K === 1 ? "rettangolino" : "rettangolini"} di area ${P}.`;
    }
    disegna();
  };

  /* 37 ─ Somma per differenza: dal quadrato a² si toglie b² e il pezzo si sposta a formare (a + b)(a − b) */
  ANIM.sommadiff = function (el, stampa) {
    let a = 7, b = 3, t = stampa ? 1 : 0, anim = null;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const ca = cursore(com, "a =", 3, 9, a, v => { a = v; if (b >= a) { b = a - 1; cb.value = b; cb.nextSibling.textContent = b; } disegna(); });
    const cb = cursore(com, "b =", 1, 8, b, v => { b = Math.min(v, a - 1); cb.value = b; cb.nextSibling.textContent = b; disegna(); });
    const bt = bottone(com, "sposta il pezzo 1", () => {
      const da = t, a_ = t < 0.5 ? 1 : 0, t0 = performance.now();
      if (anim) cancelAnimationFrame(anim);
      const passo = ora => { const k = Math.min(1, (ora - t0) / 900); t = da + (a_ - da) * (k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2); disegna(); if (k < 1) anim = requestAnimationFrame(passo); };
      anim = requestAnimationFrame(passo);
    });
    function disegna() {
      box.innerHTML = ""; const s = svg(box, 440, 270); s.style.maxWidth = "460px"; s.style.margin = "0 auto";
      const u = Math.min(24, 320 / (a + b), 210 / a), x0 = 92, y0 = 20, X = v => x0 + v * u, Y = v => y0 + v * u;
      S("rect", { x: X(a - b), y: Y(0), width: b * u, height: b * u, fill: "none", stroke: C.rosso, "stroke-width": 1.5, "stroke-dasharray": "5 4" }, s);
      S("text", { x: X(a - b / 2), y: Y(b / 2) + 5, "font-size": 14, "text-anchor": "middle", "font-family": "serif", fill: C.rosso }, s).innerHTML = '<tspan font-style="italic">b</tspan>²';
      S("rect", { x: X(0), y: Y(b), width: a * u, height: (a - b) * u, fill: C.bluc, stroke: C.blu, "stroke-width": 2 }, s);
      S("text", { x: X(a / 2), y: Y(b + (a - b) / 2) + 6, "font-size": 16, "text-anchor": "middle", "font-family": "serif", fill: C.blu }, s, "2");
      const cx = X((a - b) / 2) + (X(a + b / 2) - X((a - b) / 2)) * t, cy = Y(b / 2) + (Y(b + (a - b) / 2) - Y(b / 2)) * t;
      const g = S("g", { transform: `translate(${cx} ${cy}) rotate(${90 * t})` }, s);
      S("rect", { x: -(a - b) * u / 2, y: -b * u / 2, width: (a - b) * u, height: b * u, fill: C.aranc, stroke: C.arancio, "stroke-width": 2 }, g);
      S("text", { x: 0, y: 6, "font-size": 16, "text-anchor": "middle", "font-family": "serif", fill: C.arancio, transform: `rotate(${-90 * t})` }, g, "1");
      const et = (x, y, txt, anc) => S("text", { x, y, "font-size": 15, "text-anchor": anc || "middle", "font-family": "serif", fill: C.testo }, s).innerHTML = txt;
      const I = v => `<tspan font-style="italic">${v}</tspan>`;
      if (t > 0.98) { et(X((a + b) / 2), Y(a) + 22, `${I("a")} + ${I("b")} = ${a + b}`); et(X(0) - 6, Y(b + (a - b) / 2) + 5, `${I("a")} − ${I("b")} = ${a - b}`, "end"); }
      else if (t < 0.02) { et(X(a / 2), Y(a) + 22, `${I("a")} = ${a}`); et(X(a) + 6, Y(b / 2) + 5, `${I("b")} = ${b}`, "start"); }
      bt.textContent = t > 0.5 ? "rimetti a posto il pezzo 1" : "sposta il pezzo 1";
      lett.innerHTML = `<i>a</i><sup>2</sup> − <i>b</i><sup>2</sup> = ${a}<sup>2</sup> − ${b}<sup>2</sup> = ${a * a} − ${b * b} = <b>${a * a - b * b}</b> &emsp; (<i>a</i> + <i>b</i>)(<i>a</i> − <i>b</i>) = ${a + b} · ${a - b} = <b>${(a + b) * (a - b)}</b>`;
    }
    disegna();
  };

  /* 38 ─ Quadrato di un binomio: il quadrato di lato a + b e i suoi quattro pezzi */
  ANIM.quadratobinomio = function (el, stampa) {
    let a = 5, b = 3, sbagliata = false;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    cursore(com, "a =", 1, 9, a, v => { a = v; disegna(); });
    cursore(com, "b =", 1, 6, b, v => { b = v; disegna(); });
    const bt = bottone(com, "prova la formula sbagliata a² + b²", () => { sbagliata = !sbagliata; disegna(); }, true);
    function disegna() {
      box.innerHTML = ""; const s = svg(box, 420, 330); s.style.maxWidth = "420px"; s.style.margin = "0 auto";
      const u = Math.min(28, 280 / (a + b)), x0 = 60, y0 = 14, L = (a + b) * u;
      const pezzo = (x, y, w, h, f, st, txt, vuoto) => {
        S("rect", { x, y, width: w, height: h, fill: vuoto ? "#fff" : f, stroke: vuoto ? C.rosso : st, "stroke-width": vuoto ? 1.5 : 2, "stroke-dasharray": vuoto ? "5 4" : "none" }, s);
        S("text", { x: x + w / 2, y: y + h / 2 + 5, "font-size": Math.min(16, Math.max(11, Math.min(w, h) / 2.2)), "text-anchor": "middle", "font-family": "serif", fill: vuoto ? C.rosso : st }, s).innerHTML = txt;
      };
      const I = v => `<tspan font-style="italic">${v}</tspan>`;
      pezzo(x0, y0, a * u, a * u, C.bluc, C.blu, `${I("a")}² = ${a * a}`);
      pezzo(x0 + a * u, y0, b * u, a * u, C.aranc, C.arancio, `${I("ab")} = ${a * b}`, sbagliata);
      pezzo(x0, y0 + a * u, a * u, b * u, C.aranc, C.arancio, `${I("ab")} = ${a * b}`, sbagliata);
      pezzo(x0 + a * u, y0 + a * u, b * u, b * u, C.verdec, C.verde, `${I("b")}² = ${b * b}`);
      S("rect", { x: x0, y: y0, width: L, height: L, fill: "none", stroke: C.testo, "stroke-width": 2.5 }, s);
      S("text", { x: x0 + a * u / 2, y: y0 + L + 20, "font-size": 15, "text-anchor": "middle", "font-family": "serif" }, s).innerHTML = `${I("a")} = ${a}`;
      S("text", { x: x0 + a * u + b * u / 2, y: y0 + L + 20, "font-size": 15, "text-anchor": "middle", "font-family": "serif" }, s).innerHTML = `${I("b")} = ${b}`;
      bt.textContent = sbagliata ? "rimetti i due rettangoli" : "prova la formula sbagliata a² + b²";
      const tot = (a + b) * (a + b);
      lett.innerHTML = sbagliata
        ? `<i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> = ${a * a} + ${b * b} = ${a * a + b * b}, ma il quadrato ha area ${a + b}<sup>2</sup> = ${tot}. <b style="color:#c8373b">Mancano i due rettangoli</b>, cioè 2<i>ab</i> = ${2 * a * b}.`
        : `(<i>a</i> + <i>b</i>)<sup>2</sup> = ${a + b}<sup>2</sup> = <b>${tot}</b> &emsp; <i>a</i><sup>2</sup> + 2<i>ab</i> + <i>b</i><sup>2</sup> = ${a * a} + ${2 * a * b} + ${b * b} = <b>${a * a + 2 * a * b + b * b}</b>`;
    }
    disegna();
  };

  /* 39 ─ Triangolo di Tartaglia: si aggiungono righe, si clicca un numero per vedere da dove viene, si colorano i dispari */
  ANIM.tartaglia = function (el, stampa) {
    let n = stampa ? 6 : 4, sel = null, dispari = false;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const C_ = (r, k) => { let c = 1; for (let i = 0; i < k; i++) c = c * (r - i) / (i + 1); return Math.round(c); };
    bottone(com, "+ una riga", () => { n = Math.min(dispari ? 31 : 10, n + 1); sel = null; disegna(); });
    bottone(com, "− una riga", () => { n = Math.max(0, n - 1); sel = null; disegna(); }, true);
    const bd = bottone(com, "colora i dispari", () => { dispari = !dispari; n = dispari ? 31 : 6; sel = null; disegna(); }, true);
    const sup = k => (k === 1 ? "" : `<sup>${k}</sup>`);
    function sviluppo(r) {
      if (r === 0) return "1";
      const t = [];
      for (let k = 0; k <= r; k++) {
        const c = C_(r, k), pa = r - k ? `<i>a</i>${sup(r - k)}` : "", pb = k ? `<i>b</i>${sup(k)}` : "";
        t.push(`${c > 1 ? c : ""}${pa}${pb}`);
      }
      return t.join(" + ");
    }
    function disegna() {
      box.innerHTML = "";
      const W = 520, dy = dispari ? 9 : 30, dx = dispari ? 16 : 46, H_ = (n + 1) * dy + 16;
      const s = svg(box, W, H_); s.style.maxWidth = "560px"; s.style.margin = "0 auto";
      for (let r = 0; r <= n; r++) for (let k = 0; k <= r; k++) {
        const x = W / 2 + (k - r / 2) * dx, y = 8 + r * dy, c = C_(r, k);
        let f = "#fff", st = C.blu;
        if (dispari) { f = c % 2 ? C.viola : "#fff"; st = c % 2 ? C.viola : "#ddd"; }
        else if (sel && r === sel[0] && k === sel[1]) { f = C.aranc; st = C.arancio; }
        else if (sel && r === sel[0] - 1 && (k === sel[1] - 1 || k === sel[1])) { f = C.verdec; st = C.verde; }
        else if (sel && r === sel[0]) { f = "#fdf3d6"; }
        const rc = S("rect", { x: x - dx / 2 + 2, y, width: dx - 4, height: dy - 3, fill: f, stroke: st, "stroke-width": dispari ? .5 : 1.4, style: dispari ? "" : "cursor:pointer" }, s);
        if (!dispari) {
          S("text", { x, y: y + dy / 2 + 3, "font-size": c > 99 ? 11 : 13, "text-anchor": "middle", "font-family": "serif", fill: C.testo, style: "pointer-events:none" }, s, String(c));
          rc.addEventListener("click", () => { sel = [r, k]; disegna(); });
        }
      }
      if (dispari) { lett.innerHTML = `${n + 1} righe: i numeri dispari sono colorati. Compare il <b>triangolo di Sierpiński</b>, fatto di triangoli dentro triangoli.`; bd.textContent = "torna ai numeri"; return; }
      bd.textContent = "colora i dispari";
      if (sel && sel[1] > 0 && sel[1] < sel[0]) {
        const [r, k] = sel;
        lett.innerHTML = `Riga ${r}: ${C_(r - 1, k - 1)} + ${C_(r - 1, k)} = <b>${C_(r, k)}</b>, la somma dei due numeri che gli stanno sopra.<br>(<i>a</i> + <i>b</i>)<sup>${r}</sup> = ${sviluppo(r)}`;
      } else {
        const r = sel ? sel[0] : n;
        lett.innerHTML = `Clicca un numero per vedere da dove viene. &emsp; Riga ${r}<br>(<i>a</i> + <i>b</i>)<sup>${r}</sup> = ${sviluppo(r)}`;
      }
    }
    disegna();
  };


  /* 40 ─ Regola di Ruffini passo per passo: si abbassa, si moltiplica per a, si somma; l'ultimo numero è il resto = P(a) */
  ANIM.ruffini = function (el, stampa) {
    const PRESET = [[[2, -5, 0, 4], 2], [[1, 0, -3, 1, -5], -1], [[1, -2, -5, 6], 3], [[1, 0, 0, -8], 2], [[2, 3, -1, 5], -2]];
    let ip = 0, a = PRESET[0][1], passo = 0;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const segno = n => (n < 0 ? "−" + (-n) : String(n));
    const piu = n => (n > 0 ? "+" + n : segno(n));
    const I = v => `<i>${v}</i>`;
    function poli(c) {
      const n = c.length - 1; let t = "";
      c.forEach((k, i) => { if (!k) return; const e = n - i, ab = Math.abs(k);
        t += (t ? (k < 0 ? " − " : " + ") : (k < 0 ? "−" : "")) + (ab === 1 && e > 0 ? "" : ab) + (e > 0 ? I("x") : "") + (e > 1 ? `<sup>${e}</sup>` : ""); });
      return t || "0";
    }
    const div = () => (a === 0 ? I("x") : `${I("x")} ${a < 0 ? "+" : "−"} ${Math.abs(a)}`);
    function conti() { const c = PRESET[ip][0], q = [c[0]], pr = [null];
      for (let i = 1; i < c.length; i++) { pr.push(q[i - 1] * a); q.push(c[i] + q[i - 1] * a); } return { c, q, pr }; }
    const sa = cursore(com, "a =", -4, 4, a, v => { a = v; passo = 0; disegna(); });
    bottone(com, "passo successivo", () => { const n = PRESET[ip][0].length; if (passo < 2 * n - 1) passo++; disegna(); });
    bottone(com, "tutto", () => { passo = 2 * PRESET[ip][0].length - 1; disegna(); }, true);
    bottone(com, "altro polinomio", () => { ip = (ip + 1) % PRESET.length; a = PRESET[ip][1]; sa.value = a; sa.nextSibling.textContent = a; passo = 0; disegna(); }, true);
    if (stampa) passo = 2 * PRESET[0][0].length - 1;
    function disegna() {
      const { c, q, pr } = conti(), n = c.length;
      // passo 1 = abbasso il primo; poi per ogni colonna i ≥ 1: prodotto (2i), somma (2i + 1)
      const vediP = i => passo >= 2 * i, vediQ = i => (i === 0 ? passo >= 1 : passo >= 2 * i + 1);
      let h = '<table class="ruffini"><tr><td class="ra"></td>' + c.map((k, i) => `<td${i === n - 1 ? ' class="rr"' : ""}>${segno(k)}</td>`).join("") + "</tr>";
      h += `<tr class="rp"><td class="ra">${segno(a)}</td>` + c.map((k, i) => `<td${i === n - 1 ? ' class="rr"' : ""}>${i && vediP(i) ? piu(pr[i]) : (i === 0 && passo === 1 ? '<span style="display:block;color:#c8373b;font-size:2em;font-weight:700;line-height:.9" aria-label="si abbassa">↓</span>' : "")}</td>`).join("") + "</tr>";
      h += '<tr class="rq"><td class="ra"></td>' + c.map((k, i) => `<td${i === n - 1 ? ' class="rr"' : ""}>${vediQ(i) ? segno(q[i]) : ""}</td>`).join("") + "</tr></table>";
      box.innerHTML = `<p style="text-align:center;margin:4px 0">(${poli(c)}) : (${div()})</p>` + h;
      let t;
      if (passo === 0) t = "Si scrivono i coefficienti del dividendo, ordinato e completo, e a sinistra il numero <i>a</i>. Premi «passo successivo».";
      else if (passo === 1) t = `Si abbassa il primo coefficiente, ${segno(q[0])}, come indica la freccia: si riscrive uguale nell'ultima riga.`;
      else { const i = Math.floor(passo / 2);
        t = passo % 2 === 0 ? `Si moltiplica ${segno(q[i - 1])} per ${segno(a)} e si scrive il prodotto, ${segno(pr[i])}, nella colonna successiva.`
          : `Si somma in colonna: ${segno(c[i])} + (${segno(pr[i])}) = ${segno(q[i])}.`; }
      if (passo === 2 * n - 1) { const r = q[n - 1], qq = q.slice(0, n - 1);
        t = `Quoziente ${poli(qq)}, resto <b>${segno(r)}</b>. Per il teorema del resto anche <i>P</i>(${segno(a)}) = ${segno(r)}. ` +
          (r === 0 ? `<b style="color:#1a7a50">Il resto è 0: ${div()} è un fattore del polinomio.</b>` : "Il resto non è 0: la divisione non è esatta. Prova a cambiare <i>a</i>."); }
      lett.innerHTML = t;
    }
    disegna();
  };

  /* 41 ─ Trinomio x² + sx + p con le tessere: se ci sono due numeri con somma s e prodotto p, le tessere formano un rettangolo */
  ANIM.trinomio = function (el, stampa) {
    let s_ = 5, p_ = 6;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    cursore(com, "s =", 2, 9, s_, v => { s_ = v; disegna(); });
    cursore(com, "p =", 1, 20, p_, v => { p_ = v; disegna(); });
    const I = v => `<tspan font-style="italic">${v}</tspan>`;
    function disegna() {
      box.innerHTML = ""; const W = 460, H_ = 250, s = svg(box, W, H_); s.style.maxWidth = "460px"; s.style.margin = "0 auto";
      const X = 110, u = 17, x0 = 40, y0 = 14;
      let m = 0; for (let k = 1; k < s_; k++) if (k * (s_ - k) === p_) { m = k; break; }
      const quad = (x, y) => { S("rect", { x, y, width: X, height: X, fill: C.bluc, stroke: C.blu, "stroke-width": 1.6 }, s);
        S("text", { x: x + X / 2, y: y + X / 2 + 6, "font-size": 18, "text-anchor": "middle", "font-family": "serif", fill: C.blu }, s).innerHTML = `${I("x")}²`; };
      const str = (x, y, vert) => { S("rect", { x, y, width: vert ? u : X, height: vert ? X : u, fill: C.aranc, stroke: C.arancio, "stroke-width": 1.2 }, s);
        S("text", { x: x + (vert ? u / 2 : X / 2), y: y + (vert ? X / 2 + 4 : u / 2 + 4), "font-size": 11, "text-anchor": "middle", "font-family": "serif", fill: C.arancio }, s).innerHTML = I("x"); };
      const uno = (x, y) => S("rect", { x, y, width: u, height: u, fill: C.verdec, stroke: C.verde, "stroke-width": 1 }, s);
      const tr = `${I("x")}² + ${s_}${I("x")} + ${p_}`;
      if (m) {
        const n = s_ - m;
        quad(x0, y0);
        for (let k = 0; k < m; k++) str(x0 + X + k * u, y0, true);
        for (let k = 0; k < n; k++) str(x0, y0 + X + k * u, false);
        for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) uno(x0 + X + i * u, y0 + X + j * u);
        const Wt = X + m * u, Ht = X + n * u;
        S("rect", { x: x0, y: y0, width: Wt, height: Ht, fill: "none", stroke: C.testo, "stroke-width": 2.4 }, s);
        S("text", { x: x0 + Wt / 2, y: y0 + Ht + 22, "font-size": 15, "text-anchor": "middle", "font-family": "serif" }, s).innerHTML = `${I("x")} + ${m}`;
        S("text", { x: x0 + Wt + 10, y: y0 + Ht / 2 + 5, "font-size": 15, "font-family": "serif" }, s).innerHTML = `${I("x")} + ${n}`;
        lett.innerHTML = `${m} + ${n} = ${s_} e ${m} · ${n} = ${p_}. Le tessere formano un rettangolo di lati <i>x</i> + ${m} e <i>x</i> + ${n}.<br><i>x</i><sup>2</sup> + ${s_}<i>x</i> + ${p_} = <b>(<i>x</i> + ${m})(<i>x</i> + ${n})</b>`;
      } else {
        quad(x0, y0);
        for (let k = 0; k < s_; k++) str(x0 + X + 14 + (k % 9) * (u + 4), y0 + Math.floor(k / 9) * (X + 6), true);
        for (let k = 0; k < p_; k++) uno(x0 + (k % 10) * (u + 4), y0 + X + 20 + Math.floor(k / 10) * (u + 4));
        lett.innerHTML = `Nessuna coppia di numeri naturali ha somma ${s_} e prodotto ${p_}: con le tessere di <i>x</i><sup>2</sup> + ${s_}<i>x</i> + ${p_} non si forma un rettangolo. Cambia <i>p</i> oppure <i>s</i>.`;
      }
      S("text", { x: W - 10, y: 22, "font-size": 15, "text-anchor": "end", "font-family": "serif", fill: C.testo }, s).innerHTML = tr;
    }
    disegna();
  };

  /* 42 ─ Gli zeri di un polinomio: il punto (a; P(a)) sul grafico, il resto della divisione per x − a e i fattori */
  ANIM.zeri = function (el, stampa) {
    const POL = [
      { t: "<i>x</i><sup>3</sup> − 7<i>x</i> + 6", f: x => x * x * x - 7 * x + 6, z: [-3, 1, 2], sc: "(<i>x</i> + 3)(<i>x</i> − 1)(<i>x</i> − 2)" },
      { t: "<i>x</i><sup>3</sup> − 3<i>x</i><sup>2</sup> − <i>x</i> + 3", f: x => x * x * x - 3 * x * x - x + 3, z: [-1, 1, 3], sc: "(<i>x</i> + 1)(<i>x</i> − 1)(<i>x</i> − 3)" },
      { t: "<i>x</i><sup>3</sup> − <i>x</i><sup>2</sup> − <i>x</i> − 2", f: x => x * x * x - x * x - x - 2, z: [2], sc: "(<i>x</i> − 2)(<i>x</i><sup>2</sup> + <i>x</i> + 1)" }];
    let ip = 0, a = 0;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const sa = cursore(com, "a =", -4, 4, a, v => { a = v; disegna(); });
    bottone(com, "altro polinomio", () => { ip = (ip + 1) % POL.length; disegna(); }, true);
    const num = v => (v < 0 ? "−" + (-v) : String(v));
    function disegna() {
      box.innerHTML = ""; const W = 480, H_ = 300, s = svg(box, W, H_); s.style.maxWidth = "480px"; s.style.margin = "0 auto";
      const P = POL[ip], cx = W / 2, cy = H_ / 2, ux = 52, uy = 6;
      const X = x => cx + x * ux, Y = y => cy - y * uy;
      for (let k = -4; k <= 4; k++) { S("line", { x1: X(k), y1: 10, x2: X(k), y2: H_ - 10, stroke: "#eef1f6" }, s);
        S("text", { x: X(k), y: cy + 16, "font-size": 11, "text-anchor": "middle", fill: C.grigio }, s, num(k)); }
      S("line", { x1: 8, y1: cy, x2: W - 8, y2: cy, stroke: C.testo, "stroke-width": 1.4 }, s);
      S("line", { x1: cx, y1: 6, x2: cx, y2: H_ - 6, stroke: C.testo, "stroke-width": 1.4 }, s);
      let d = ""; for (let x = -4.4; x <= 4.4; x += 0.02) { const y = Math.max(-26, Math.min(26, P.f(x))); d += (d ? "L" : "M") + X(x).toFixed(1) + " " + Y(y).toFixed(1); }
      S("path", { d, fill: "none", stroke: C.blu, "stroke-width": 2.4 }, s);
      P.z.forEach(z => S("circle", { cx: X(z), cy: cy, r: 5, fill: "#fff", stroke: C.verde, "stroke-width": 2.4 }, s));
      const v = P.f(a), yv = Math.max(-26, Math.min(26, v));
      S("line", { x1: X(a), y1: cy, x2: X(a), y2: Y(yv), stroke: C.arancio, "stroke-width": 2, "stroke-dasharray": "5 4" }, s);
      S("circle", { cx: X(a), cy: Y(yv), r: 6, fill: v === 0 ? C.verde : C.arancio }, s);
      const div = a === 0 ? "<i>x</i>" : `<i>x</i> ${a < 0 ? "+" : "−"} ${Math.abs(a)}`;
      lett.innerHTML = `<i>P</i>(<i>x</i>) = ${P.t} &emsp; <i>P</i>(${num(a)}) = <b>${num(v)}</b> = resto della divisione per ${div}.<br>` +
        (v === 0 ? `<b style="color:#1a7a50">${num(a)} è uno zero: il grafico tocca l'asse <i>x</i> e ${div} è un fattore.</b> &emsp; <i>P</i>(<i>x</i>) = ${P.sc}`
          : "Muovi <i>a</i> fino a un punto in cui il grafico incontra l'asse <i>x</i>.");
    }
    disegna();
  };


  /* 43 ─ Semplificare i fattori, non gli addendi: valore della frazione data e di quella «semplificata» al variare di x */
  ANIM.semplifica = function (el, stampa) {
    const I = v => `<i>${v}</i>`, x_ = I("x");
    const fr = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
    const ba = t => `<span class="canc f">${t}</span>`;
    const P = [
      { t: fr(`${x_}<sup>2</sup> − 1`, `${x_} − 1`), sc: fr(`(${x_} + 1)${ba(`(${x_} − 1)`)}`, ba(`${x_} − 1`)), r: `${x_} + 1`, ok: true,
        n: x => [x * x - 1, x - 1], s: x => [x + 1, 1], ce: "C.E. " + x_ + " ≠ 1" },
      { t: fr(`${x_}<sup>2</sup> + 2${x_}`, `${x_}<sup>2</sup> − 4`), sc: fr(`${x_}${ba(`(${x_} + 2)`)}`, `${ba(`(${x_} + 2)`)}(${x_} − 2)`), r: fr(x_, `${x_} − 2`), ok: true,
        n: x => [x * x + 2 * x, x * x - 4], s: x => [x, x - 2], ce: "C.E. " + x_ + " ≠ −2 ∧ " + x_ + " ≠ 2" },
      { t: fr(`${x_} + 3`, x_), sc: fr(`${ba(x_)} + 3`, ba(x_)), r: "3", ok: false,
        n: x => [x + 3, x], s: x => [3, 1], ce: "C.E. " + x_ + " ≠ 0" },
      { t: fr(`${x_} + 6`, `${x_} + 2`), sc: fr(`${ba(x_)} + 6`, `${ba(x_)} + 2`), r: fr("6", "2") + " = 3", ok: false,
        n: x => [x + 6, x + 2], s: x => [3, 1], ce: "C.E. " + x_ + " ≠ −2" }];
    let ip = 0, x = 2, sem = false;
    const box = H("div", { style: "text-align:center;font-size:1.2rem;margin:6px 0 2px" }, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const mcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
    const num = v => (v < 0 ? "−" + (-v) : String(v));
    const val = ([a, b]) => { if (b === 0) return null; let g = mcd(a, b); if (b < 0) g = -g; a /= g; b /= g; return b === 1 ? num(a) : (a < 0 ? "−" : "") + fr(Math.abs(a), b); };
    bottone(com, "semplifica", () => { sem = !sem; disegna(); });
    bottone(com, "altra frazione", () => { ip = (ip + 1) % P.length; sem = false; disegna(); }, true);
    cursore(com, "x =", -5, 5, x, v => { x = v; disegna(); });
    if (stampa) sem = true;
    function disegna() {
      const p = P[ip];
      box.innerHTML = p.t + (sem ? " = " + p.sc + " = " + p.r : "") + `<div style="font-size:.85rem;color:#555;margin-top:4px">${p.ce}</div>`;
      const a = val(p.n(x)), b = val(p.s(x));
      let t = `Con ${x_} = ${num(x)} &emsp; la frazione data vale <b>${a === null ? "non esiste" : a}</b>`;
      if (sem) t += `, quella semplificata vale <b>${b}</b>. `;
      else t += ". Premi «semplifica».";
      if (sem) {
        if (!p.ok) t += a !== b ? `<b style="color:#c8373b">I valori sono diversi: si sono semplificati degli addendi, ed è sbagliato.</b>` : "Per questo valore i risultati coincidono per caso. Prova altri valori.";
        else t += a === null ? "Qui la frazione data non esiste: il risultato vale solo nelle C.E." : `<b style="color:#1a7a50">I valori sono uguali: si sono semplificati dei fattori.</b>`;
      }
      lett.innerHTML = t;
    }
    disegna();
  };

  /* 44 ─ Somma di frazioni algebriche passo per passo (i passaggi arrivano dal generatore, nel data-passi) */
  ANIM.stessoden = function (el, stampa) {
    let D = []; try { D = JSON.parse(el.dataset.passi || "[]"); } catch (e) { D = []; }
    if (!D.length) return;
    let ie = 0, passo = 0;
    const box = H("div", {}, el), com = H("div", { class: "comandi" }, el);
    bottone(com, "passo successivo", () => { if (passo < D[ie].p.length) passo++; disegna(); });
    bottone(com, "tutto", () => { passo = D[ie].p.length; disegna(); }, true);
    bottone(com, "altro esempio", () => { ie = (ie + 1) % D.length; passo = 0; disegna(); }, true);
    if (stampa) passo = D[0].p.length;
    function disegna() {
      const e = D[ie];
      let h = `<p style="text-align:center;font-size:1.15rem;margin:4px 0 10px">${e.t}</p><ol class="passaggi">`;
      e.p.forEach((q, k) => { if (k < passo) h += `<li${k === passo - 1 ? ' style="background:#eef4fb"' : ""}>${q[0]} &emsp; ${q[1]}</li>`; });
      h += "</ol>";
      if (passo === 0) h += '<div class="lettura">Premi «passo successivo» per vedere un passaggio alla volta.</div>';
      else if (passo === e.p.length) h += '<div class="lettura"><b>Fatto.</b> Prova con «altro esempio».</div>';
      box.innerHTML = h;
    }
    disegna();
  };

  /* 45 ─ Il grafico di una frazione algebrica: punti che mancano e grafici che si spezzano */
  ANIM.buco = function (el, stampa) {
    const I = v => `<i>${v}</i>`, x_ = I("x");
    const fr = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
    const F = [
      { t: fr(`${x_}<sup>2</sup> − 3${x_} + 2`, `${x_} − 1`), f: x => x - 2, no: [1], as: [], s: `${x_} − 2` },
      { t: fr(`${x_}<sup>2</sup> − 1`, `${x_} + 1`), f: x => x - 1, no: [-1], as: [], s: `${x_} − 1` },
      { t: fr(`${x_} + 1`, `${x_} − 1`), f: x => (x + 1) / (x - 1), no: [1], as: [1], s: null },
      { t: fr(`${x_}<sup>2</sup> + ${x_}`, `${x_}<sup>2</sup> − 1`), f: x => x / (x - 1), no: [-1, 1], as: [1], s: fr(x_, `${x_} − 1`) }];
    let ip = 0, a = 2;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const sa = cursore(com, "x =", -4, 4, a, v => { a = v; disegna(); });
    bottone(com, "altra frazione", () => { ip = (ip + 1) % F.length; disegna(); }, true);
    const num = v => { const r = Math.round(v * 100) / 100; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
    function disegna() {
      box.innerHTML = ""; const W = 480, H_ = 300, s = svg(box, W, H_); s.style.maxWidth = "480px"; s.style.margin = "0 auto";
      const P = F[ip], cx = W / 2, cy = H_ / 2, u = 52;
      const X = x => cx + x * u, Y = y => cy - y * u;
      for (let k = -4; k <= 4; k++) { S("line", { x1: X(k), y1: 6, x2: X(k), y2: H_ - 6, stroke: "#eef1f6" }, s);
        if (k) S("text", { x: X(k), y: cy + 16, "font-size": 11, "text-anchor": "middle", fill: C.grigio }, s, num(k)); }
      for (let k = -2; k <= 2; k++) { S("line", { x1: 6, y1: Y(k), x2: W - 6, y2: Y(k), stroke: "#eef1f6" }, s);
        if (k) S("text", { x: cx - 8, y: Y(k) + 4, "font-size": 11, "text-anchor": "end", fill: C.grigio }, s, num(k)); }
      S("line", { x1: 6, y1: cy, x2: W - 6, y2: cy, stroke: C.testo, "stroke-width": 1.4 }, s);
      S("line", { x1: cx, y1: 4, x2: cx, y2: H_ - 4, stroke: C.testo, "stroke-width": 1.4 }, s);
      P.as.forEach(z => S("line", { x1: X(z), y1: 4, x2: X(z), y2: H_ - 4, stroke: C.rosso, "stroke-width": 1.2, "stroke-dasharray": "5 4" }, s));
      let d = "", su = false;
      for (let x = -4.6; x <= 4.6; x += 0.01) {
        if (P.as.some(z => Math.abs(x - z) < 0.012)) { su = false; continue; }
        const y = P.f(x); if (Math.abs(y) > 3.2) { su = false; continue; }
        d += (su ? "L" : "M") + X(x).toFixed(1) + " " + Y(y).toFixed(1); su = true;
      }
      S("path", { d, fill: "none", stroke: C.blu, "stroke-width": 2.4 }, s);
      P.no.filter(z => !P.as.includes(z)).forEach(z => S("circle", { cx: X(z), cy: Y(P.f(z)), r: 5, fill: "#fff", stroke: C.blu, "stroke-width": 2 }, s));
      const escluso = P.no.includes(a);
      if (!escluso) { const v = P.f(a); if (Math.abs(v) <= 3.2) S("circle", { cx: X(a), cy: Y(v), r: 6, fill: C.arancio }, s); }
      else S("line", { x1: X(a), y1: 4, x2: X(a), y2: H_ - 4, stroke: C.arancio, "stroke-width": 1.5, "stroke-dasharray": "3 3" }, s);
      const ce = P.no.map(z => `${x_} ≠ ${num(z)}`).join(" ∧ ");
      let t = `<i>f</i>(${x_}) = ${P.t} &emsp; dominio ${ce}<br>`;
      if (escluso) t += `<b style="color:#c8373b">Per ${x_} = ${num(a)} il denominatore vale 0: la funzione non esiste. </b>` +
        (P.as.includes(a) ? "Vicino a questo valore la frazione diventa grandissima, in positivo o in negativo, e il grafico si spezza." : "Nel grafico manca solo un punto, segnato con un cerchietto vuoto.");
      else t += `<i>f</i>(${num(a)}) = <b>${num(P.f(a))}</b>` + (P.s ? ` &emsp; Semplificando, <i>f</i>(${x_}) = ${P.s} per ogni ${x_} del dominio.` : "");
      lett.innerHTML = t;
    }
    disegna();
  };

  /* ==== CAPITOLO 10 ==== */
  /* 46 ─ L'equazione come una bilancia: si toglie la stessa cosa dai due piatti, poi si divide */
  ANIM.bilancia = function (el, stampa) {
    const EQ = [[3, 2, 1, 8], [2, 7, 0, 13], [4, 1, 2, 9], [5, 2, 2, 11], [3, 6, 1, 10]];
    let ie = 0, st, msg = "";
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const I = v => `<i>${v}</i>`;
    function reset() { const [a, b, c, d] = EQ[ie]; st = { a, b, c, d, div: false }; msg = "Ogni sacchetto blu contiene lo stesso numero <i>x</i> di cubetti. La bilancia è in equilibrio: i due piatti pesano lo stesso."; }
    const membro = (k, n) => { const p = []; if (k) p.push((k === 1 ? "" : k) + I("x")); if (n || !k) p.push(String(n)); return p.join(" + "); };
    bottone(com, "togli 1 cubetto da ogni piatto", () => {
      if (st.b > 0 && st.d > 0) { st.b--; st.d--; msg = "Si è tolto 1 da entrambi i membri (primo principio): l'equilibrio resta."; }
      else msg = "Un piatto non ha più cubetti sciolti: non si può togliere un cubetto da tutti e due."; disegna(); });
    bottone(com, "togli 1 sacchetto da ogni piatto", () => {
      if (st.a > 0 && st.c > 0) { st.a--; st.c--; msg = "Si è tolto " + I("x") + " da entrambi i membri (primo principio): l'equilibrio resta."; }
      else msg = "Un piatto non ha sacchetti: non si può togliere un sacchetto da tutti e due."; disegna(); });
    bottone(com, "dividi in parti uguali", () => {
      if (st.a > 1 && st.b === 0 && st.c === 0 && st.d % st.a === 0) { msg = `Si dividono i due piatti in ${st.a} parti uguali (secondo principio): un sacchetto pesa ${st.d / st.a} cubetti.`; st.d = st.d / st.a; st.a = 1; }
      else if (st.a === 1 && st.b === 0 && st.c === 0) msg = "Sul primo piatto c'è già un solo sacchetto: l'equazione è risolta.";
      else msg = "Prima bisogna lasciare soltanto sacchetti su un piatto e soltanto cubetti sull'altro."; disegna(); });
    bottone(com, "ricomincia", () => { reset(); disegna(); }, true);
    bottone(com, "altra equazione", () => { ie = (ie + 1) % EQ.length; reset(); disegna(); }, true);
    function disegna() {
      box.innerHTML = ""; const W = 520, Hh = 250, s = svg(box, W, Hh); s.style.maxWidth = "520px"; s.style.margin = "0 auto";
      S("polygon", { points: `${W / 2 - 40},${Hh - 8} ${W / 2 + 40},${Hh - 8} ${W / 2},${Hh - 60}`, fill: C.grigio }, s);
      S("line", { x1: W / 2, y1: Hh - 60, x2: W / 2, y2: 70, stroke: C.testo, "stroke-width": 4 }, s);
      S("line", { x1: 40, y1: 70, x2: W - 40, y2: 70, stroke: C.testo, "stroke-width": 5 }, s);
      S("circle", { cx: W / 2, cy: 70, r: 7, fill: C.testo }, s);
      [[110, st.a, st.b], [W - 110, st.c, st.d]].forEach(([cx, k, n]) => {
        S("line", { x1: cx - 70, y1: 70, x2: cx - 90, y2: 170, stroke: C.grigio }, s);
        S("line", { x1: cx + 70, y1: 70, x2: cx + 90, y2: 170, stroke: C.grigio }, s);
        S("path", { d: `M${cx - 100} 170 Q${cx} 196 ${cx + 100} 170 Z`, fill: C.bluc, stroke: C.blu, "stroke-width": 1.5 }, s);
        let x0 = cx - 92, y0 = 146;
        for (let i = 0; i < k; i++) { const g = S("g", {}, s); S("rect", { x: x0, y: y0 - 6, width: 26, height: 30, rx: 6, fill: C.blu }, g);
          S("text", { x: x0 + 13, y: y0 + 14, "font-size": 15, "text-anchor": "middle", fill: "#fff", "font-style": "italic", "font-family": "serif" }, g, "x"); x0 += 30; }
        for (let i = 0; i < n; i++) { if (x0 > cx + 80) { x0 = cx - 92; y0 -= 22; } S("rect", { x: x0, y: y0 + 4, width: 16, height: 16, fill: C.aranc, stroke: C.arancio }, s); x0 += 19; }
      });
      const fine = st.a === 1 && st.b === 0 && st.c === 0;
      lett.innerHTML = `<b>${membro(st.a, st.b)} = ${membro(st.c, st.d)}</b> &emsp; ${msg}` + (fine ? ` <b style="color:#1a7a50">Soluzione ${I("x")} = ${st.d}.</b>` : "");
    }
    reset(); disegna();
  };

  /* 47 ─ Due veicoli che si vengono incontro: posizioni nel tempo e l'equazione v1·t + v2·t = d */
  ANIM.incontro = function (el, stampa) {
    let v1 = 18, v2 = 12, D = 60, tm = 60;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    cursore(com, "velocità da A (km/h)", 6, 30, v1, v => { v1 = v; disegna(); });
    cursore(com, "velocità da B (km/h)", 6, 30, v2, v => { v2 = v; disegna(); });
    cursore(com, "distanza (km)", 20, 90, D, v => { D = v; disegna(); });
    const ct = cursore(com, "minuti", 0, 300, tm, v => { tm = v; disegna(); });
    ct.step = 5;
    const num = v => { const r = Math.round(v * 100) / 100; return String(r).replace(".", ","); };
    function disegna() {
      box.innerHTML = ""; const W = 520, Hh = 150, s = svg(box, W, Hh); s.style.maxWidth = "520px"; s.style.margin = "0 auto";
      const x0 = 40, x1 = W - 40, X = k => x0 + (x1 - x0) * k / D, t = tm / 60, T = D / (v1 + v2);
      const p1 = Math.min(v1 * t, D), p2 = Math.max(D - v2 * t, 0), incontrati = t >= T - 1e-9;
      S("line", { x1: x0, y1: 70, x2: x1, y2: 70, stroke: C.testo, "stroke-width": 3 }, s);
      for (let k = 0; k <= D; k += 10) { S("line", { x1: X(k), y1: 64, x2: X(k), y2: 76, stroke: C.grigio }, s); S("text", { x: X(k), y: 92, "font-size": 11, "text-anchor": "middle", fill: C.grigio }, s, String(k)); }
      S("text", { x: x0, y: 40, "font-size": 16, "text-anchor": "middle", fill: C.blu, "font-style": "italic", "font-weight": 700 }, s, "A");
      S("text", { x: x1, y: 40, "font-size": 16, "text-anchor": "middle", fill: C.arancio, "font-style": "italic", "font-weight": 700 }, s, "B");
      const q1 = incontrati ? v1 * T : p1, q2 = incontrati ? D - v2 * T : p2;
      S("line", { x1: X(0), y1: 112, x2: X(q1), y2: 112, stroke: C.blu, "stroke-width": 4 }, s);
      S("line", { x1: X(q2), y1: 122, x2: X(D), y2: 122, stroke: C.arancio, "stroke-width": 4 }, s);
      S("circle", { cx: X(q1), cy: 70, r: 9, fill: C.blu }, s); S("circle", { cx: X(q2), cy: 70, r: 9, fill: C.arancio }, s);
      if (incontrati) S("circle", { cx: X(v1 * T), cy: 70, r: 15, fill: "none", stroke: C.verde, "stroke-width": 3 }, s);
      const fT = `${v1}<i>t</i> + ${v2}<i>t</i> = ${D} &emsp; → &emsp; ${v1 + v2}<i>t</i> = ${D} &emsp; → &emsp; <i>t</i> = ${num(T)} h = ${num(T * 60)} minuti`;
      lett.innerHTML = `Dopo ${tm} minuti il primo ha fatto ${num(Math.min(v1 * t, v1 * T))} km, il secondo ${num(Math.min(v2 * t, v2 * T))} km. ` +
        (incontrati ? `<b style="color:#1a7a50">Si sono incontrati a ${num(v1 * T)} km da <i>A</i>.</b>` : `Fra loro restano ${num(D - p1 - (D - p2))} km.`) + `<br>Equazione dell'incontro &emsp; ${fT}`;
    }
    disegna();
  };

  /* 48 ─ Due rette e l'equazione f(x) = g(x): punto di incontro, rette parallele o coincidenti */
  ANIM.rette = function (el, stampa) {
    let a = 2, b = -1, c = -1, d = 5;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    cursore(com, "a", -3, 3, a, v => { a = v; disegna(); }); cursore(com, "b", -4, 4, b, v => { b = v; disegna(); });
    cursore(com, "c", -3, 3, c, v => { c = v; disegna(); }); cursore(com, "d", -4, 4, d, v => { d = v; disegna(); });
    const n = v => (v < 0 ? "−" + (-v) : String(v));
    const mcd = (p, q) => { p = Math.abs(p); q = Math.abs(q); while (q) [p, q] = [q, p % q]; return p || 1; };
    const fr = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = mcd(p, q); p /= g; q /= g; return q === 1 ? n(p) : (p < 0 ? "−" : "") + `<span class="fr"><span>${Math.abs(p)}</span><span>${q}</span></span>`; };
    const lin = (m, q) => { let t = m === 0 ? "" : (m === 1 ? "" : m === -1 ? "−" : n(m)) + "<i>x</i>"; if (q || !t) t += (t ? (q < 0 ? " − " : " + ") + Math.abs(q) : n(q)); return t; };
    function disegna() {
      box.innerHTML = ""; const W = 360, Hh = 300, s = svg(box, W, Hh); s.style.maxWidth = "380px"; s.style.margin = "0 auto";
      const u = 24, cx = W / 2, cy = Hh / 2, X = x => cx + x * u, Y = y => cy - y * u;
      for (let k = -7; k <= 7; k++) { S("line", { x1: X(k), y1: 0, x2: X(k), y2: Hh, stroke: "#eef1f6" }, s); }
      for (let k = -6; k <= 6; k++) { S("line", { x1: 0, y1: Y(k), x2: W, y2: Y(k), stroke: "#eef1f6" }, s); }
      S("line", { x1: 0, y1: cy, x2: W, y2: cy, stroke: C.testo, "stroke-width": 1.3 }, s); S("line", { x1: cx, y1: 0, x2: cx, y2: Hh, stroke: C.testo, "stroke-width": 1.3 }, s);
      [-6, -4, -2, 2, 4, 6].forEach(k => { S("text", { x: X(k), y: cy + 14, "font-size": 10, "text-anchor": "middle", fill: C.grigio }, s, n(k)); S("text", { x: cx - 5, y: Y(k) + 4, "font-size": 10, "text-anchor": "end", fill: C.grigio }, s, n(k)); });
      const retta = (m, q, col, w) => S("line", { x1: X(-8), y1: Y(m * -8 + q), x2: X(8), y2: Y(m * 8 + q), stroke: col, "stroke-width": w }, s);
      retta(a, b, C.blu, 2.6); retta(c, d, C.arancio, a === c && b === d ? 6 : 2.4); if (a === c && b === d) retta(a, b, C.blu, 2.6);
      const et = (m, q, nome, col) => { let xe = 6.2, ye = m * xe + q; if (Math.abs(ye) > 5.6) { ye = ye > 0 ? 5.6 : -5.6; xe = m ? (ye - q) / m : 6.2; } S("text", { x: X(xe) + 6, y: Y(ye) + 4, "font-size": 14, fill: col, "font-style": "italic", "font-weight": 700 }, s, nome); };
      et(a, b, "f", C.blu); et(c, d, "g", C.arancio);
      let t = `<i>f</i>(<i>x</i>) = ${lin(a, b)} &ensp; e &ensp; <i>g</i>(<i>x</i>) = ${lin(c, d)} &emsp; equazione ${lin(a, b)} = ${lin(c, d)}<br>`;
      if (a !== c) {
        const xs = (d - b) / (a - c), ys = a * xs + b;
        if (Math.abs(xs) < 7.5 && Math.abs(ys) < 6.2) S("circle", { cx: X(xs), cy: Y(ys), r: 6, fill: C.rosso }, s);
        S("line", { x1: X(xs), y1: cy, x2: X(xs), y2: Y(ys), stroke: C.rosso, "stroke-dasharray": "4 3" }, s);
        t += `${lin(a - c, 0)} = ${n(d - b)} &emsp; → &emsp; <b><i>x</i> = ${fr(d - b, a - c)}</b>. Le rette si incontrano in un punto e l'equazione è determinata.`;
      } else if (b !== d) t += `0<i>x</i> = ${n(d - b)}. Le rette sono <b>parallele</b> e non si incontrano, quindi l'equazione è <b>impossibile</b>.`;
      else t += `0<i>x</i> = 0. Le rette <b>coincidono</b>, ogni <i>x</i> è soluzione, l'equazione è <b>indeterminata</b>.`;
      lett.innerHTML = t;
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 10 ==== */
  /* ==== CAPITOLO 11 ==== */
  /* 46 ─ Quando il verso cambia: due numeri a e b, poi si aggiunge k oppure si moltiplica per k */
  ANIM.verso = function (el, stampa) {
    const n = v => (v < 0 ? "−" + (-v) : String(v));
    const rel = (p, q) => (p < q ? "&lt;" : p > q ? "&gt;" : "=");
    let a = -2, b = 3, k = -2, op = "per";
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    cursore(com, "a =", -6, 6, a, v => { a = v; disegna(); });
    cursore(com, "b =", -6, 6, b, v => { b = v; disegna(); });
    cursore(com, "k =", -4, 4, k, v => { k = v; disegna(); });
    bottone(com, "moltiplica per k", () => { op = "per"; disegna(); });
    bottone(com, "aggiungi k", () => { op = "piu"; disegna(); }, true);
    const W = 660, H0 = 170, X = v => 30 + (v + 24) * 12.5;
    function retta(s, y, nome) {
      S("line", { x1: 16, y1: y, x2: W - 12, y2: y, stroke: C.testo, "stroke-width": 1.4 }, s);
      S("path", { d: `M${W - 6} ${y} l-10 -5 v10 z`, fill: C.testo }, s);
      for (let t = -24; t <= 24; t += 2) {
        S("line", { x1: X(t), y1: y - (t % 6 ? 3 : 6), x2: X(t), y2: y + (t % 6 ? 3 : 6), stroke: C.testo, "stroke-width": 1 }, s);
        if (t % 6 === 0) S("text", { x: X(t), y: y + 19, "font-size": 11, "text-anchor": "middle", fill: C.grigio }, s, n(t));
      }
      S("text", { x: 16, y: y - 12, "font-size": 12, fill: C.grigio }, s, nome);
    }
    function punto(s, v, y, col, nome) {
      S("circle", { cx: X(v), cy: y, r: 7, fill: col, stroke: "#fff", "stroke-width": 2 }, s);
      S("text", { x: X(v), y: y - 13, "font-size": 15, "font-style": "italic", "font-family": "serif", "font-weight": 700, "text-anchor": "middle", fill: col }, s, nome);
    }
    function disegna() {
      box.innerHTML = ""; const s = svg(box, W, H0); s.setAttribute("class", "dis-retta");
      const a2 = op === "per" ? a * k : a + k, b2 = op === "per" ? b * k : b + k;
      retta(s, 48, "prima"); retta(s, 128, op === "per" ? "dopo la moltiplicazione per k" : "dopo l'aggiunta di k");
      [[a, a2, C.blu], [b, b2, C.arancio]].forEach(([p, q, col]) => S("line", { x1: X(p), y1: 56, x2: X(q), y2: 120, stroke: col, "stroke-width": 1.5, "stroke-dasharray": "4 4" }, s));
      punto(s, a, 48, C.blu, "a"); punto(s, b, 48, C.arancio, "b");
      punto(s, a2, 128, C.blu, op === "per" ? "ak" : "a + k"); punto(s, b2, 128, C.arancio, op === "per" ? "bk" : "b + k");
      const r1 = rel(a, b), r2 = rel(a2, b2);
      let t = `<i>a</i> = ${n(a)}, <i>b</i> = ${n(b)}, quindi <i>a</i> ${r1} <i>b</i>. &emsp; `;
      t += op === "per" ? `Per <i>k</i> = ${n(k)} si ha <i>ak</i> = ${n(a2)} e <i>bk</i> = ${n(b2)}, quindi <i>ak</i> ${r2} <i>bk</i>.<br>`
                        : `Per <i>k</i> = ${n(k)} si ha <i>a</i> + <i>k</i> = ${n(a2)} e <i>b</i> + <i>k</i> = ${n(b2)}, quindi <i>a</i> + <i>k</i> ${r2} <i>b</i> + <i>k</i>.<br>`;
      if (a === b) t += "I due numeri sono uguali: restano uguali qualunque operazione si faccia.";
      else if (op === "piu") t += "<b>Il verso resta.</b> Aggiungendo lo stesso numero i due punti si spostano insieme, della stessa quantità.";
      else if (k > 0) t += "<b>Il verso resta.</b> Moltiplicando per un numero positivo le distanze cambiano, ma l'ordine no.";
      else if (k < 0) t += '<b style="color:#c8373b">Il verso cambia.</b> Moltiplicando per un numero negativo la retta si capovolge, come in uno specchio.';
      else t += "Moltiplicando per 0 i due numeri diventano uguali: per questo nei princìpi di equivalenza non si moltiplica mai per 0.";
      lett.innerHTML = t;
    }
    disegna();
  };

  /* 47 ─ Il segno di un prodotto e di una frazione: si muove x e si leggono i segni dei fattori */
  ANIM.quadrosegni = function (el, stampa) {
    const it = '<tspan font-style="italic">x</tspan>';
    const E = [
      { t: "(<i>x</i> + 2)(3 − <i>x</i>)", fr: false, f: [{ n: `${it} + 2`, g: x => x + 2 }, { n: `3 − ${it}`, g: x => 3 - x }], fin: "prodotto" },
      { t: "<i>x</i>(<i>x</i> − 1)(<i>x</i> + 3)", fr: false, f: [{ n: it, g: x => x }, { n: `${it} − 1`, g: x => x - 1 }, { n: `${it} + 3`, g: x => x + 3 }], fin: "prodotto" },
      { t: '<span class="fr"><span><i>x</i> − 1</span><span><i>x</i> + 2</span></span>', fr: true, f: [{ n: `${it} − 1`, g: x => x - 1 }, { n: `${it} + 2`, g: x => x + 2, d: true }], fin: "frazione" },
      { t: '<span class="fr"><span>2 − <i>x</i></span><span><i>x</i>(<i>x</i> + 4)</span></span>', fr: true, f: [{ n: `2 − ${it}`, g: x => 2 - x }, { n: it, g: x => x, d: true }, { n: `${it} + 4`, g: x => x + 4, d: true }], fin: "frazione" }];
    let ie = 0, x = 1;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const l = H("label", {}, com, "<i>x</i> = "); const r = H("input", { type: "range", min: -6, max: 6, step: 0.5, value: x }, l); const o = H("output", {}, l, "1");
    r.addEventListener("input", () => { x = +r.value; disegna(); });
    bottone(com, "altra espressione", () => { ie = (ie + 1) % E.length; disegna(); }, true);
    const num = v => (v < 0 ? "−" : "") + String(Math.abs(v)).replace(".", ",");
    const W = 640, X = v => 140 + (v + 6) * 40;
    function disegna() {
      o.textContent = num(x);
      const e = E[ie]; formula.innerHTML = e.t;
      const zeri = [...new Set(e.f.map(q => { for (let z = -6; z <= 6; z += 0.5) if (q.g(z) === 0) return z; return null; }).filter(z => z !== null))].sort((p, q) => p - q);
      const nr = e.f.length + 1, H_ = 46 + nr * 34;
      box.innerHTML = ""; const s = svg(box, W, H_); s.setAttribute("class", "dis-retta");
      S("line", { x1: 130, y1: 26, x2: W - 10, y2: 26, stroke: C.testo, "stroke-width": 1.3 }, s);
      S("path", { d: `M${W - 4} 26 l-9 -4.5 v9 z`, fill: C.testo }, s);
      zeri.forEach(z => { S("line", { x1: X(z), y1: 20, x2: X(z), y2: H_ - 6, stroke: C.grigio, "stroke-dasharray": "3 3" }, s);
        S("text", { x: X(z), y: 15, "font-size": 13, "text-anchor": "middle", fill: C.testo }, s, num(z)); });
      const prod = v => e.f.reduce((p, q) => (q.d ? p / q.g(v) : p * q.g(v)), 1);
      const righe = e.f.map(q => ({ n: q.n, g: q.g, d: q.d })).concat([{ n: e.fin, g: prod, fin: true }]);
      righe.forEach((q, j) => {
        const y = 52 + j * 34;
        const tx = S("text", { x: 122, y: y + 5, "font-size": 14, "text-anchor": "end", fill: C.testo, "font-weight": q.fin ? 700 : 400 }, s);
        tx.innerHTML = q.n;
        const bordi = [-6.4].concat(zeri, [6.4]);
        for (let k = 0; k < bordi.length - 1; k++) {
          const m = (bordi[k] + bordi[k + 1]) / 2, v = q.fin ? (e.f.some(w => w.d && w.g(m) === 0) ? 0 : prod(m)) : q.g(m);
          const col = v > 0 ? C.verde : C.rosso;
          S("line", { x1: X(Math.max(bordi[k], -6.2)) + 3, y1: y, x2: X(Math.min(bordi[k + 1], 6.2)) - 3, y2: y, stroke: col, "stroke-width": q.fin ? 6 : 4, opacity: q.fin ? 1 : .75 }, s);
          S("text", { x: X(m), y: y - 7, "font-size": 15, "text-anchor": "middle", fill: col, "font-weight": 700 }, s, v > 0 ? "+" : "−");
        }
        zeri.forEach(z => {
          const zf = !q.fin && q.g(z) === 0, nd = q.fin && e.f.some(w => w.d && w.g(z) === 0), zn = q.fin && !nd && prod(z) === 0;
          if (zf || zn) { S("circle", { cx: X(z), cy: y, r: 9, fill: "#fff", stroke: C.testo }, s); S("text", { x: X(z), y: y + 4.5, "font-size": 13, "text-anchor": "middle", fill: C.testo }, s, "0"); }
          if (nd) { S("circle", { cx: X(z), cy: y, r: 9, fill: "#fff", stroke: C.rosso }, s); S("text", { x: X(z), y: y + 4.5, "font-size": 13, "text-anchor": "middle", fill: C.rosso }, s, "∄"); }
        });
      });
      S("line", { x1: X(x), y1: 22, x2: X(x), y2: H_ - 4, stroke: C.arancio, "stroke-width": 2.5 }, s);
      S("circle", { cx: X(x), cy: 26, r: 6, fill: C.arancio }, s);
      const vals = e.f.map(q => q.g(x));
      const nonEs = e.f.some(q => q.d && q.g(x) === 0);
      const parti = e.f.map((q, j) => `${q.n.replace(/<tspan font-style="italic">x<\/tspan>/g, "<i>x</i>")} = ${num(vals[j])} ${vals[j] > 0 ? "(+)" : vals[j] < 0 ? "(−)" : "(0)"}`);
      let t = `Per <i>x</i> = ${num(x)} &emsp; ` + parti.join(", &ensp; ") + "<br>";
      if (nonEs) t += `<b style="color:#c8373b">Il denominatore vale 0: la frazione non esiste.</b>`;
      else {
        const p = prod(x), neg = vals.filter(v => v < 0).length;
        const chi = e.fr ? "la frazione" : "il prodotto";
        const agg = p > 0 ? (e.fr ? "positiva" : "positivo") : (e.fr ? "negativa" : "negativo");
        t += p === 0 ? `Un fattore del numeratore vale 0: ${chi} vale 0.` : `${neg} ${neg === 1 ? "fattore negativo" : "fattori negativi"}: ${chi} è <b>${agg}</b>.`;
      }
      lett.innerHTML = t;
    }
    disegna();
  };

  /* 48 ─ Il valore assoluto come distanza: |x − c| confrontato con r */
  ANIM.assoluto = function (el, stampa) {
    const n = v => (v < 0 ? "−" + (-v) : String(v));
    const RELS = ["&lt;", "≤", "&gt;", "≥"];
    let c = 1, r = 3, ir = 0;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    cursore(com, "c =", -4, 4, c, v => { c = v; disegna(); });
    cursore(com, "r =", 0, 5, r, v => { r = v; disegna(); });
    bottone(com, "cambia il simbolo", () => { ir = (ir + 1) % 4; disegna(); }, true);
    const W = 660, X = v => 30 + (v + 10) * 30;
    function disegna() {
      const arg = c === 0 ? "<i>x</i>" : `<i>x</i> ${c > 0 ? "−" : "+"} ${Math.abs(c)}`;
      formula.innerHTML = `|${arg}| ${RELS[ir]} ${r}`;
      box.innerHTML = ""; const s = svg(box, W, 120); s.setAttribute("class", "dis-retta");
      const y = 70;
      S("line", { x1: 14, y1: y, x2: W - 10, y2: y, stroke: C.testo, "stroke-width": 1.3 }, s);
      S("path", { d: `M${W - 4} ${y} l-9 -4.5 v9 z`, fill: C.testo }, s);
      for (let t = -10; t <= 10; t++) {
        S("line", { x1: X(t), y1: y - 4, x2: X(t), y2: y + 4, stroke: C.testo }, s);
        if (t % 2 === 0) S("text", { x: X(t), y: y + 20, "font-size": 11, "text-anchor": "middle", fill: C.grigio }, s, n(t));
      }
      const L = c - r, R = c + r, piene = ir === 1 || ir === 3;
      const seg = (p, q) => S("line", { x1: X(Math.max(p, -10.4)), y1: y, x2: X(Math.min(q, 10.4)), y2: y, stroke: C.blu, "stroke-width": 6 }, s);
      const pall = (p, pieno) => S("circle", { cx: X(p), cy: y, r: 6, fill: pieno ? C.blu : "#fff", stroke: C.blu, "stroke-width": 2 }, s);
      let sol = "";
      if (ir < 2) {
        if (r === 0) { if (ir === 1) { pall(c, true); sol = `solo <i>x</i> = ${n(c)}`; } else sol = "nessun punto: S = ∅"; }
        else { seg(L, R); pall(L, piene); pall(R, piene); sol = `${n(L)} ${ir === 0 ? "&lt;" : "≤"} <i>x</i> ${ir === 0 ? "&lt;" : "≤"} ${n(R)}`; }
      } else {
        if (r === 0) { seg(-11, 11); if (ir === 2) { pall(c, false); sol = `tutti i punti tranne <i>x</i> = ${n(c)}`; } else sol = "tutti i punti: S = ℝ"; }
        else { seg(-11, L); seg(R, 11); pall(L, piene); pall(R, piene); sol = `<i>x</i> ${ir === 2 ? "&lt;" : "≤"} ${n(L)} ∨ <i>x</i> ${ir === 2 ? "&gt;" : "≥"} ${n(R)}`; }
      }
      S("circle", { cx: X(c), cy: y, r: 4, fill: C.arancio }, s);
      S("text", { x: X(c), y: y - 30, "font-size": 13, "font-weight": 700, "text-anchor": "middle", fill: C.arancio }, s, "c = " + n(c));
      if (r > 0) {
        [[L, c], [c, R]].forEach(([p, q]) => {
          S("line", { x1: X(p) + 2, y1: y - 16, x2: X(q) - 2, y2: y - 16, stroke: C.arancio, "stroke-width": 1.4 }, s);
          S("path", { d: `M${X(p) + 2} ${y - 16} l7 -4 v8 z M${X(q) - 2} ${y - 16} l-7 -4 v8 z`, fill: C.arancio }, s);
          S("text", { x: (X(p) + X(q)) / 2, y: y - 21, "font-size": 12, "text-anchor": "middle", fill: C.arancio }, s, "r = " + r);
        });
      }
      const frase = ["meno di", "al massimo", "più di", "almeno"][ir];
      lett.innerHTML = `|${arg}| è la distanza di <i>x</i> dal punto ${n(c)}. La disequazione chiede i punti che distano da ${n(c)} ${frase} ${r}.<br>Soluzioni: <b>${sol}</b>`;
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 11 ==== */
  /* ==== CAPITOLO S1 ==== */
  const S1n = v => { const r = Math.round(v * 100) / 100; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  function S1range(comandi, etichetta, min, max, step, val, cb, fmt) {
    const l = H("label", {}, comandi, etichetta + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, fmt ? fmt(val) : S1n(val));
    r.addEventListener("input", () => { o.textContent = fmt ? fmt(+r.value) : S1n(+r.value); cb(+r.value); });
    return r;
  }

  /* S1-1 ─ L'istogramma cambia con l'ampiezza delle classi (battiti al minuto di 40 ragazzi a riposo) */
  ANIM.classi = function (el, stampa) {
    const D = [62, 71, 68, 75, 80, 66, 73, 70, 58, 77, 69, 72, 84, 65, 74, 71, 79, 67, 63, 76, 70, 88, 72, 69, 61, 74, 78, 73, 66, 92, 71, 75, 68, 82, 70, 64, 76, 73, 69, 86];
    const AMP = [2, 4, 5, 10, 20];
    let ia = 2;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    S1range(com, "ampiezza delle classi", 0, AMP.length - 1, 1, ia, v => { ia = v; disegna(); }, v => AMP[v] + " battiti");
    function disegna() {
      box.innerHTML = ""; const W = 520, H_ = 250, s = svg(box, W, H_); s.style.maxWidth = "520px"; s.style.margin = "0 auto";
      s.setAttribute("data-d", "anim-classi");
      const a = AMP[ia], lo = 50, hi = 100, x0 = 50, y0 = 210;
      const nc = Math.ceil((hi - lo) / a), hiE = lo + nc * a, X = v => x0 + (v - lo) / (hiE - lo) * (W - x0 - 20), f = Array(nc).fill(0);
      D.forEach(d => f[Math.floor((d - lo) / a)]++);
      const fm = Math.max(...f), ymax = Math.max(4, Math.ceil(fm / 2) * 2), Y = v => y0 - v / ymax * 170;
      const passo = ymax <= 10 ? 2 : ymax <= 20 ? 4 : 5;
      for (let v = 0; v <= ymax; v += passo) { S("line", { x1: x0, y1: Y(v), x2: W - 10, y2: Y(v), stroke: "#e9e4d8" }, s);
        S("text", { x: x0 - 7, y: Y(v) + 4, "font-size": 12, "text-anchor": "end", fill: C.testo }, s, v); }
      f.forEach((q, k) => { if (q) S("rect", { x: X(lo + k * a), y: Y(q), width: X(lo + a) - X(lo), height: y0 - Y(q), fill: q === fm ? C.aranc : C.bluc, stroke: q === fm ? C.arancio : C.blu, "stroke-width": 1.4 }, s); });
      for (let v = lo; v <= hiE; v += (a < 5 ? 10 : a)) { S("line", { x1: X(v), y1: y0, x2: X(v), y2: y0 + 4, stroke: C.testo }, s);
        S("text", { x: X(v), y: y0 + 18, "font-size": 12, "text-anchor": "middle", fill: C.testo }, s, v); }
      S("line", { x1: x0, y1: y0, x2: W - 10, y2: y0, stroke: C.testo, "stroke-width": 1.3 }, s);
      S("line", { x1: x0, y1: y0, x2: x0, y2: 26, stroke: C.testo, "stroke-width": 1.3 }, s);
      S("text", { x: x0 - 4, y: 18, "font-size": 12, fill: C.testo }, s, "ragazzi");
      S("text", { x: W - 12, y: H_ - 6, "font-size": 12, "text-anchor": "end", fill: C.testo }, s, "battiti al minuto");
      const mod = f.map((q, k) => q === fm ? `${lo + k * a} ⊢ ${lo + (k + 1) * a}` : null).filter(Boolean);
      lett.innerHTML = `Con classi di ampiezza <b>${a}</b> le classi sono <b>${nc}</b>. ${mod.length > 1 ? "Classi modali" : "Classe modale"} <b>${mod.join(", ")}</b> (frequenza ${fm}, in arancione). ` +
        (a <= 2 ? "Con classi troppo strette il grafico è pieno di buchi e di picchi casuali." : a >= 20 ? "Con classi troppo larghe si vede pochissimo, perché la maggior parte dei dati finisce in una sola classe." : "Con questa ampiezza si vede bene la forma dei dati, con molti valori fra 65 e 80 e pochi agli estremi.");
    }
    disegna();
  };

  /* S1-2 ─ La media come punto di equilibrio di un'asta */
  ANIM.asta = function (el, stampa) {
    const D = [2, 3, 5, 7, 8];
    let fulcro = 3, sel = 4;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const rf = S1range(com, "appoggio", 0, 10, 0.5, fulcro, v => { fulcro = v; disegna(); });
    const rv = S1range(com, "ultimo dato", 0, 10, 1, D[sel], v => { D[sel] = v; disegna(); });
    bottone(com, "metti l'appoggio nella media", () => { fulcro = D.reduce((a, b) => a + b, 0) / D.length; rf.value = fulcro; rf.nextSibling.textContent = S1n(fulcro); disegna(); }, true);
    if (stampa) fulcro = 5;
    function disegna() {
      box.innerHTML = ""; const W = 520, H_ = 220, s = svg(box, W, H_); s.style.maxWidth = "520px"; s.style.margin = "0 auto";
      s.setAttribute("data-d", "anim-asta");
      const M = D.reduce((a, b) => a + b, 0) / D.length, sc = D.reduce((a, b) => a + (b - fulcro), 0);
      const ang = Math.max(-7, Math.min(7, sc * 1.2)), cx = 40 + fulcro * 44, cy = 120;
      const X = v => 40 + v * 44;
      const g = S("g", { transform: `rotate(${ang} ${cx} ${cy})` }, s);
      S("rect", { x: 22, y: cy - 6, width: 476, height: 6, fill: "#8a6a3a" }, g);
      for (let v = 0; v <= 10; v++) { S("line", { x1: X(v), y1: cy - 6, x2: X(v), y2: cy, stroke: "#fff", "stroke-width": 1 }, g);
        S("text", { x: X(v), y: cy + 16, "font-size": 11, "text-anchor": "middle", fill: C.grigio }, g, v); }
      const cont = {};
      D.forEach((d, k) => { const j = cont[d] = (cont[d] || 0) + 1;
        S("rect", { x: X(d) - 11, y: cy - 6 - j * 22, width: 22, height: 20, fill: k === sel ? C.aranc : C.bluc, stroke: k === sel ? C.arancio : C.blu, "stroke-width": 1.5 }, g);
        const scx = d - fulcro; S("text", { x: X(d), y: cy - 12 - (j - 1) * 22, "font-size": 10, "text-anchor": "middle", fill: C.testo }, g, (scx > 0 ? "+" : "") + S1n(scx)); });
      S("path", { d: `M${cx} ${cy + 1} l-16 34 h32 z`, fill: C.verde }, s);
      S("rect", { x: 10, y: cy + 35, width: 500, height: 4, fill: "#d8cfbd" }, s);
      S("line", { x1: X(M), y1: 30, x2: X(M), y2: 50, stroke: C.rosso, "stroke-width": 2 }, s);
      S("text", { x: X(M), y: 24, "font-size": 12, "text-anchor": "middle", fill: C.rosso, "font-weight": 700 }, s, "M = " + S1n(M));
      const eq = Math.abs(sc) < 1e-9;
      lett.innerHTML = `Dati ${D.map(S1n).join(", ")} &emsp; media M = <b>${S1n(M)}</b> &emsp; appoggio in <b>${S1n(fulcro)}</b>.<br>Sopra ogni peso c'è la sua distanza con il segno dall'appoggio. Somma = <b>${S1n(sc)}</b>. ` +
        (eq ? `<b style="color:#1a7a50">L'asta è in equilibrio, perché l'appoggio è nella media e la somma degli scarti è 0.</b>` : `L'asta pende verso ${sc > 0 ? "destra" : "sinistra"}: sposta l'appoggio ${sc > 0 ? "a destra" : "a sinistra"}.`);
    }
    disegna();
  };

  /* S1-3 ─ Media e mediana con un valore anomalo */
  ANIM.mediana = function (el, stampa) {
    const B = [3, 4, 4, 5, 6, 6, 7, 8];
    let ultimo = 9, dieci = false;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    S1range(com, "dato più grande", 9, 40, 1, ultimo, v => { ultimo = v; disegna(); });
    const bt = bottone(com, "aggiungi un dato (5)", () => { dieci = !dieci; bt.textContent = dieci ? "togli il dato aggiunto" : "aggiungi un dato (5)"; disegna(); }, true);
    if (stampa) ultimo = 30;
    function disegna() {
      box.innerHTML = ""; const W = 520, H_ = 170, s = svg(box, W, H_); s.style.maxWidth = "520px"; s.style.margin = "0 auto";
      s.setAttribute("data-d", "anim-mediana");
      const d = B.concat(dieci ? [5] : [], [ultimo]).sort((a, b) => a - b), n = d.length;
      const M = d.reduce((a, b) => a + b, 0) / n, Me = n % 2 ? d[(n - 1) / 2] : (d[n / 2 - 1] + d[n / 2]) / 2;
      const X = v => 24 + v / 40 * 472, y0 = 130;
      S("line", { x1: 14, y1: y0, x2: 506, y2: y0, stroke: C.testo, "stroke-width": 1.3 }, s);
      for (let v = 0; v <= 40; v += 5) { S("line", { x1: X(v), y1: y0 - 4, x2: X(v), y2: y0 + 4, stroke: C.testo }, s);
        S("text", { x: X(v), y: y0 + 18, "font-size": 11, "text-anchor": "middle", fill: C.testo }, s, v); }
      const cont = {};
      d.forEach(v => { const j = cont[v] = (cont[v] || 0) + 1;
        S("circle", { cx: X(v), cy: y0 - 10 - (j - 1) * 14, r: 6, fill: v === ultimo && j === 1 && v > 8 ? C.aranc : C.bluc, stroke: v === ultimo && v > 8 ? C.arancio : C.blu, "stroke-width": 1.5 }, s); });
      [[M, "M", C.rosso, 22], [Me, "Me", C.verde, 42]].forEach(([v, t, c, y]) => {
        S("line", { x1: X(v), y1: y, x2: X(v), y2: y0, stroke: c, "stroke-width": 1.8, "stroke-dasharray": "5 3" }, s);
        S("text", { x: X(v) + 4, y: y - 4, "font-size": 12, fill: c, "font-weight": 700 }, s, `${t} = ${S1n(v)}`); });
      lett.innerHTML = `I ${n} dati sono ${d.join(", ")}.<br>Media M = <b>${S1n(M)}</b> &emsp; mediana Me = <b>${S1n(Me)}</b>. ` +
        (ultimo > 15 ? "Il dato più grande è un valore anomalo, che tira la media verso destra, mentre la mediana non si sposta." : "Muovi il cursore, allontana il dato più grande e guarda che cosa succede alla media e alla mediana.");
    }
    disegna();
  };
  /* ==== FINE CAPITOLO S1 ==== */
  /* ==== CAPITOLO G1 ==== */
  /* strumenti comuni del capitolo G1 (nomi con g1 davanti) */
  const G1 = { ink: "#2a2620", c1: "#c8373b", c2: "#1f4fa3", c3: "#1a7a50", c4: "#6b47b8", gr: "#8a8f99", c1l: "#f8dcdc", c2l: "#dbe6f7", c3l: "#d5efe1", c4l: "#e8e0f7" };
  const g1pol = (O, r, d) => [O[0] + r * Math.cos(d * Math.PI / 180), O[1] - r * Math.sin(d * Math.PI / 180)];
  const g1dir = (A, B) => ((Math.atan2(-(B[1] - A[1]), B[0] - A[0]) * 180 / Math.PI) + 360) % 360;
  const g1dist = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  const g1gr = v => String(Math.round(v)) + "°";
  function g1cerchi(O1, r1, O2, r2) {
    const d = g1dist(O1, O2), a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
    const ux = (O2[0] - O1[0]) / d, uy = (O2[1] - O1[1]) / d, P = [O1[0] + a * ux, O1[1] + a * uy];
    return [[P[0] - h * uy, P[1] + h * ux], [P[0] + h * uy, P[1] - h * ux]];
  }
  function g1traccia(e, anima) {
    if (!anima || !e.getTotalLength) return e;
    const L = Math.ceil(e.getTotalLength()) + 2; e.style.setProperty("--g1l", L); e.classList.add("g1-traccia"); return e;
  }
  function g1seg(s, A, B, col, sw, dash, anima) {
    const e = S("line", { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: col || G1.ink, "stroke-width": sw || 2.2, "stroke-linecap": "round" }, s);
    if (dash) e.setAttribute("stroke-dasharray", dash);
    return g1traccia(e, anima);
  }
  function g1arco(s, O, r, a1, a2, col, sw, anima, dash) {
    while (a2 < a1) a2 += 360;
    const P = g1pol(O, r, a1), Q = g1pol(O, r, a2), M = g1pol(O, r, (a1 + a2) / 2);
    /* un arco di 360° (angolo giro) ha gli estremi coincidenti: si disegna in due metà, altrimenti sparisce */
    const d = a2 - a1 >= 359.9 ? `M${P[0]} ${P[1]} A${r} ${r} 0 0 0 ${M[0]} ${M[1]} A${r} ${r} 0 0 0 ${Q[0]} ${Q[1]}`
                              : `M${P[0]} ${P[1]} A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${Q[0]} ${Q[1]}`;
    const e = S("path", { d, fill: "none", stroke: col || G1.gr, "stroke-width": sw || 1.6 }, s);
    if (dash) e.setAttribute("stroke-dasharray", dash);
    return g1traccia(e, anima);
  }
  function g1settore(s, O, r, a1, a2, fill) {
    while (a2 < a1) a2 += 360;
    if (a2 - a1 >= 359.9) return S("circle", { cx: O[0], cy: O[1], r, fill }, s);
    const P = g1pol(O, r, a1), Q = g1pol(O, r, a2);
    return S("path", { d: `M${O[0]} ${O[1]} L${P[0]} ${P[1]} A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${Q[0]} ${Q[1]} Z`, fill }, s);
  }
  function g1lab(s, x, y, t, col, size, peso, corsivo) {
    const e = S("text", { x, y: y + (size || 16) * 0.35, "font-size": size || 16, "text-anchor": "middle", fill: col || G1.ink, "font-family": "serif" }, s, t);
    if (peso) e.setAttribute("font-weight", peso);
    if (corsivo) e.setAttribute("font-style", "italic");
    return e;
  }
  function g1punto(s, P, nome, ang, col, d) {
    S("circle", { cx: P[0], cy: P[1], r: 4, fill: col || G1.ink }, s);
    if (nome) { const L = g1pol(P, d || 17, ang === undefined ? 45 : ang); g1lab(s, L[0], L[1], nome, col || G1.ink, 17); }
  }
  function g1tacca(s, A, B, n, col) {
    const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], d = g1dir(A, B);
    for (let k = 0; k < n; k++) { const C = g1pol(M, (k - (n - 1) / 2) * 6, d); g1seg(s, g1pol(C, 8, d + 75), g1pol(C, 8, d + 255), col || G1.ink, 2); }
  }
  function g1semiretta(s, O, d, L, col, sw, anima) { return g1seg(s, O, g1pol(O, L, d), col, sw, null, anima); }
  /* zona passo passo comune (costruzioni e dimostrazioni; correzioni del docente 07/12 sera):
     figura in alto, sotto i pulsanti fermi, sotto l'elenco di TUTTI i passaggi, sempre visibile.
     k = −1 prima di cominciare (e nel PDF) → passaggi tutti neri, figura completa; k = 0…n−1 → passaggio corrente evidenziato
     (fondo azzurrino, filetto blu), quelli già fatti neri, quelli da fare grigi; all'ultimo passo tutti neri.
     disegna(s, k, anima) disegna la figura del passo k (k = −1 figura completa). */
  function g1passopasso(el, stampa, o) {
    el.classList.add("g1-anim", "g1-pp");
    const box = H("div", { class: "g1-pp-fig" }, el), com = H("div", { class: "comandi g1-pp-comandi" }, el);
    if (o.intro) H("p", { class: "g1-pp-intro" }, el, o.intro);
    const lista = H("ol", { class: "g1-pp-lista" }, el);
    o.testi.forEach(t => H("li", {}, lista, t));
    const n = o.testi.length;
    let k = -1;
    /* pulsanti uguali in tutti i capitoli di geometria: «◀ Passo precedente», «Passo successivo ▶» e il contatore «Passaggio k di n»;
       dal primo passaggio «Passo precedente» torna alla figura completa con tutti i passaggi neri */
    const prec = bottone(com, "◀ Passo precedente", () => { if (k > -1) { k--; mostra(false); } }, true);
    const succ = bottone(com, "Passo successivo ▶", () => { if (k < n - 1) { k++; mostra(true); } });
    const cont = H("span", { class: "g1-pp-cont", "aria-live": "polite" }, com);
    function mostra(anima) {
      box.innerHTML = ""; const s = svg(box, o.W, o.H); s.setAttribute("data-d", "anim-" + o.chiave); s.setAttribute("data-passo", k);
      o.disegna(s, k, anima);
      [...lista.children].forEach((li, i) => {
        li.className = k < 0 ? "" : i < k ? "fatto" : i === k ? "attivo" : "dafare";
        if (i === k) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
      });
      el.classList.toggle("g1-pp-via", k >= 0);
      prec.disabled = k < 0; succ.disabled = k >= n - 1;
      cont.textContent = `Passaggio ${k + 1} di ${n}`;
    }
    mostra(false);
    if (stampa) [prec, succ].forEach(b => b.disabled = true);
  }
  /* costruzione passo passo: base(s) disegna i dati, ogni passo p.d(s, nuovo, anima) aggiunge archi e rette (il passo corrente in rosso) */
  function g1passi(el, stampa, W, Hh, chiave, intro, base, passi) {
    g1passopasso(el, stampa, { W, H: Hh, chiave, intro, testi: passi.map((p, i) => p.t + (i === passi.length - 1 ? " <b>Fine della costruzione.</b>" : "")),
      disegna: (s, k, anima) => {
        base(s, k);
        const fino = k < 0 ? passi.length - 1 : k;
        for (let i = 0; i <= fino; i++) passi[i].d(s, i === k, anima && i === k);
      } });
  }

  /* G1-1 ─ Copiare un segmento con il compasso */
  ANIM.g1_copiasegmento = function (el, stampa) {
    const A = [70, 60], B = [250, 60], C = [90, 175], r = g1dist(A, B), D = [C[0] + r, C[1]];
    g1passi(el, stampa, 520, 235, "g1_copiasegmento", "Vogliamo disegnare sulla semiretta di origine C un segmento CD congruente al segmento AB.",
      s => { g1seg(s, A, B, G1.c2, 3); g1punto(s, A, "A", 270); g1punto(s, B, "B", 320, G1.ink, 22); g1semiretta(s, C, 0, 410, G1.ink, 2); g1punto(s, C, "C", 270); },
      [{ t: "Si apre il compasso puntando una punta in A e l'altra in B. L'apertura del compasso è lunga come AB.",
         d: (s, nuovo, an) => { g1arco(s, A, r, -18, 18, nuovo ? G1.c1 : G1.gr, 1.8, an); g1seg(s, A, B, nuovo ? G1.c1 : G1.c2, 3); } },
       { t: "Senza cambiare l'apertura si punta il compasso in C e si traccia un arco che taglia la semiretta.",
         d: (s, nuovo, an) => g1arco(s, C, r, -22, 22, nuovo ? G1.c1 : G1.gr, 1.8, an) },
       { t: "Il punto D in cui l'arco taglia la semiretta è il punto cercato, e CD ≅ AB (le tacche uguali lo ricordano).",
         d: (s, nuovo, an) => { g1seg(s, C, D, G1.c2, 3.2, null, an); g1punto(s, D, "D", 320, G1.c2, 22); g1tacca(s, A, B, 1, G1.c2); g1tacca(s, C, D, 1, G1.c2); } }]);
  };

  /* G1-2 ─ Copiare un angolo con riga e compasso */
  ANIM.g1_copiaangolo = function (el, stampa) {
    const O = [50, 215], a = 50, r = 95, O2 = [300, 215];
    const P = g1pol(O, r, 0), Q = g1pol(O, r, a), P2 = g1pol(O2, r, 0), Q2 = g1pol(O2, r, a), rq = g1dist(P, Q);
    g1passi(el, stampa, 520, 250, "g1_copiaangolo", "Vogliamo copiare l'angolo ∠AOB in modo che abbia il vertice in O′ e un lato sulla semiretta O′A′.",
      s => { g1semiretta(s, O, 0, 210, G1.ink, 2); g1semiretta(s, O, a, 200, G1.ink, 2); g1settore(s, O, 34, 0, a, G1.c1l); g1arco(s, O, 34, 0, a, G1.c1, 2);
             g1punto(s, O, "O", 235); g1lab(s, 240, 230, "A", G1.ink, 17); g1lab(s, 145, 60, "B", G1.ink, 17);
             g1semiretta(s, O2, 0, 205, G1.ink, 2); g1punto(s, O2, "O′", 250); g1lab(s, 492, 232, "A′", G1.ink, 17); },
      [{ t: "Si punta il compasso in O e si traccia un arco che taglia i due lati dell'angolo nei punti P e Q.",
         d: (s, nuovo, an) => { g1arco(s, O, r, -12, a + 14, nuovo ? G1.c1 : G1.gr, 1.8, an); g1punto(s, P, "P", 315, G1.ink, 20); g1punto(s, Q, "Q", 95, G1.ink, 24); } },
       { t: "Con la stessa apertura si punta in O′ e si traccia un arco che taglia la semiretta nel punto P′.",
         d: (s, nuovo, an) => { g1arco(s, O2, r, -12, a + 22, nuovo ? G1.c1 : G1.gr, 1.8, an); g1punto(s, P2, "P′", 315, G1.ink, 20); } },
       { t: "Si apre il compasso puntando una punta in P e l'altra in Q, cioè con apertura PQ.",
         d: (s, nuovo, an) => g1seg(s, P, Q, nuovo ? G1.c1 : G1.gr, 1.8, "5 4", an) },
       { t: "Con apertura PQ si punta in P′ e si traccia un arco che taglia il primo arco nel punto Q′.",
         d: (s, nuovo, an) => { const d0 = g1dir(P2, Q2); g1arco(s, P2, rq, d0 - 20, d0 + 20, nuovo ? G1.c1 : G1.gr, 1.8, an); g1punto(s, Q2, "Q′", 95, G1.ink, 24); } },
       { t: "Si traccia con la riga la semiretta O′Q′. L'angolo ∠A′O′B′ è congruente a ∠AOB (gli archetti uguali lo ricordano).",
         d: (s, nuovo, an) => { g1semiretta(s, O2, a, 200, G1.c2, 2.4, an); g1settore(s, O2, 34, 0, a, G1.c1l); g1arco(s, O2, 34, 0, a, G1.c1, 2); g1lab(s, 400, 60, "B′", G1.c2, 17); } }]);
  };

  /* G1-3 ─ Il punto medio di un segmento */
  ANIM.g1_puntomedio = function (el, stampa) {
    const A = [110, 135], B = [410, 135], r = 180, [D, C] = g1cerchi(A, r, B, r), M = [260, 135];
    const aA = g1dir(A, C), aB = g1dir(B, C);
    g1passi(el, stampa, 520, 270, "g1_puntomedio", "Vogliamo trovare il punto medio del segmento AB usando solo la riga e il compasso.",
      s => { g1seg(s, A, B, G1.ink, 3); g1punto(s, A, "A", 200); g1punto(s, B, "B", 340); },
      [{ t: "Si punta il compasso in A con un'apertura maggiore della metà di AB e si tracciano due archi, uno sopra e uno sotto il segmento.",
         d: (s, nuovo, an) => { g1arco(s, A, r, aA - 12, aA + 12, nuovo ? G1.c1 : G1.gr, 1.8, an); g1arco(s, A, r, -aA - 12, -aA + 12, nuovo ? G1.c1 : G1.gr, 1.8, an); } },
       { t: "Con la stessa apertura si punta in B e si tracciano altri due archi, che tagliano i primi nei punti C e D.",
         d: (s, nuovo, an) => { g1arco(s, B, r, aB - 12, aB + 12, nuovo ? G1.c1 : G1.gr, 1.8, an); g1arco(s, B, r, 360 - aB - 12, 360 - aB + 12, nuovo ? G1.c1 : G1.gr, 1.8, an);
                                 g1punto(s, C, "C", 10, G1.ink, 30); g1punto(s, D, "D", 350, G1.ink, 30); } },
       { t: "Si traccia con la riga la retta CD, che taglia il segmento AB nel punto M.",
         d: (s, nuovo, an) => { g1seg(s, [C[0], C[1] - 12], [D[0], D[1] + 12], nuovo ? G1.c1 : G1.gr, 1.8, null, an); g1punto(s, M, "M", 315, G1.c1); } },
       { t: "M è il punto medio di AB, cioè AM ≅ MB. Perché la costruzione funziona lo dimostreremo nel capitolo G2.",
         d: (s, nuovo, an) => { g1seg(s, A, M, G1.c2, 3.4); g1seg(s, M, B, G1.c2, 3.4); g1tacca(s, A, M, 1, G1.c2); g1tacca(s, M, B, 1, G1.c2); g1punto(s, M, null, 0, G1.c1); } }]);
  };

  /* G1-4 ─ La bisettrice di un angolo */
  ANIM.g1_bisettrice = function (el, stampa) {
    const O = [70, 220], a = 64, r1 = 120, P = g1pol(O, r1, 0), Q = g1pol(O, r1, a), r2 = 110;
    const R = g1cerchi(P, r2, Q, r2).sort((u, v) => g1dist(O, v) - g1dist(O, u))[0], b = g1dir(O, R);
    g1passi(el, stampa, 520, 250, "g1_bisettrice", "Vogliamo dividere l'angolo ∠AOB in due angoli congruenti, cioè tracciarne la bisettrice.",
      s => { g1semiretta(s, O, 0, 430, G1.ink, 2); g1semiretta(s, O, a, 235, G1.ink, 2); g1punto(s, O, "O", 225); g1lab(s, 480, 238, "A", G1.ink, 17); g1lab(s, 200, 18, "B", G1.ink, 17); },
      [{ t: "Si punta il compasso in O e si traccia un arco che taglia i lati nei punti P e Q.",
         d: (s, nuovo, an) => { g1arco(s, O, r1, -8, a + 8, nuovo ? G1.c1 : G1.gr, 1.8, an); g1punto(s, P, "P", 315, G1.ink, 20); g1punto(s, Q, "Q", 200, G1.ink, 22); } },
       { t: "Si punta in P e si traccia un arco dentro l'angolo.",
         d: (s, nuovo, an) => { const d0 = g1dir(P, R); g1arco(s, P, r2, d0 - 18, d0 + 18, nuovo ? G1.c1 : G1.gr, 1.8, an); } },
       { t: "Con la stessa apertura si punta in Q e si traccia un arco che taglia il precedente nel punto R.",
         d: (s, nuovo, an) => { const d0 = g1dir(Q, R); g1arco(s, Q, r2, d0 - 18, d0 + 18, nuovo ? G1.c1 : G1.gr, 1.8, an); g1punto(s, R, "R", b + 90, G1.ink, 25); } },
       { t: "Si traccia con la riga la semiretta OR. È la bisettrice, quindi ∠AOR ≅ ∠ROB (lo dimostreremo nel capitolo G2).",
         d: (s, nuovo, an) => { g1semiretta(s, O, b, 420, G1.c2, 2.4, an); g1arco(s, O, 46, 1, b - 1.5, G1.c1, 2); g1arco(s, O, 46, b + 1.5, a - 1, G1.c1, 2);
                                 [b / 2, (a + b) / 2].forEach(d => g1seg(s, g1pol(O, 40, d), g1pol(O, 52, d), G1.c1, 2)); } }]);
  };

  /* G1-5 ─ La somma di due angoli consecutivi */
  ANIM.g1_somma = function (el, stampa) {
    let al = 40, be = 30;
    el.classList.add("g1-anim");
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const ra = cursore(com, "α", 5, 180, al, v => { al = v; if (al + be > 360) { be = 360 - al; rb.value = be; rb.nextSibling.textContent = be; } disegna(); });
    const rb = cursore(com, "β", 5, 180, be, v => { be = v; if (al + be > 360) { be = 360 - al; rb.value = be; rb.nextSibling.textContent = be; } disegna(); });
    if (stampa) { al = 70; be = 60; }
    function disegna() {
      box.innerHTML = ""; const s = svg(box, 400, 290); s.style.maxWidth = "440px"; s.setAttribute("data-d", "anim-g1_somma");
      const O = [200, 148], t = al + be;
      g1settore(s, O, 70, 0, al, G1.c2l); g1settore(s, O, 70, al, t, G1.c1l);
      g1arco(s, O, 104, 0, t, G1.c3, 2.4);
      g1semiretta(s, O, 0, 190, G1.ink, 2.2); g1semiretta(s, O, al, 112, G1.ink, 2.2); g1semiretta(s, O, t, 112, G1.ink, 2.2);
      g1arco(s, O, 40, 0, al, G1.c2, 2); g1arco(s, O, 34, al, t, G1.c1, 2); g1arco(s, O, 30, al, t, G1.c1, 2);
      const La = g1pol(O, 56, al / 2), Lb = g1pol(O, 56, al + be / 2), Lt = g1pol(O, 134, t / 2);
      g1lab(s, La[0], La[1], "α", G1.c2, 18, 700); g1lab(s, Lb[0], Lb[1], "β", G1.c1, 18, 700); g1lab(s, Lt[0], Lt[1], "α + β", G1.c3, 15, 700);
      g1punto(s, O, "O", t < 340 ? (t + 360) / 2 : 270, G1.ink, t < 340 ? 18 : 86);   // nella parte di piano libera fra α + β e il primo lato
      const tipo = t < 90 ? "acuto" : t === 90 ? "retto" : t < 180 ? "ottuso" : t === 180 ? "piatto" : t < 360 ? "concavo" : "giro";
      lett.innerHTML = `α = <b>${al}°</b>, β = <b>${be}°</b>. La somma α + β = <b style="color:${G1.c3}">${t}°</b> è un angolo <b>${tipo}</b>.` +
        (t === 180 ? " In questo caso α e β sono adiacenti, cioè supplementari." : t === 90 ? " In questo caso α e β sono complementari." : t === 360 ? " In questo caso α e β sono esplementari." : "");
    }
    disegna();
  };

  /* G1-6 ─ Gli angoli opposti al vertice restano congruenti mentre una retta ruota */
  ANIM.g1_opposti = function (el, stampa) {
    let th = 50;
    el.classList.add("g1-anim");
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    cursore(com, "inclinazione della retta s", 10, 170, th, v => { th = v; disegna(); });
    if (stampa) th = 35;
    function disegna() {
      box.innerHTML = ""; const s = svg(box, 520, 260); s.setAttribute("data-d", "anim-g1_opposti");
      const O = [260, 130];
      g1settore(s, O, 46, 0, th, G1.c1l); g1settore(s, O, 46, 180, 180 + th, G1.c1l);
      g1settore(s, O, 32, th, 180, G1.c2l); g1settore(s, O, 32, 180 + th, 360, G1.c2l);
      g1seg(s, [12, 130], [508, 130], G1.ink, 2.2); const P1 = g1pol(O, 300, th), P2 = g1pol(O, 300, th + 180);
      g1seg(s, P1, P2, G1.ink, 2.2);
      g1arco(s, O, 46, 0, th, G1.c1, 2); g1arco(s, O, 46, 180, 180 + th, G1.c1, 2);
      g1arco(s, O, 32, th, 180, G1.c2, 2); g1arco(s, O, 27, th, 180, G1.c2, 2); g1arco(s, O, 32, 180 + th, 360, G1.c2, 2); g1arco(s, O, 27, 180 + th, 360, G1.c2, 2);
      const t = [[th / 2, "α", G1.c1, th], [180 + th / 2, "β", G1.c1, th], [(th + 180) / 2, "γ", G1.c2, 180 - th], [(th + 540) / 2, "δ", G1.c2, 180 - th]];
      t.forEach(([d, n, c, v]) => { const L = g1pol(O, v < 30 ? 96 : 76, d); g1lab(s, L[0], L[1], `${n} = ${v}°`, c, 15, 700); });
      g1lab(s, 495, 114, "r", G1.ink, 17, null, true); const Ls = g1pol(O, 120, th); g1lab(s, Ls[0] + 14, Ls[1], "s", G1.ink, 17, null, true);
      g1punto(s, O, null);
      lett.innerHTML = `α = β = <b style="color:${G1.c1}">${th}°</b> &emsp; γ = δ = <b style="color:${G1.c2}">${180 - th}°</b> &emsp; α + γ = ${th}° + ${180 - th}° = 180°. ` +
        (th === 90 ? "Le rette formano quattro angoli retti." : "Gli angoli cambiano, ma quelli opposti al vertice restano congruenti.");
    }
    disegna();
  };

  /* G1-7 ─ La dimostrazione del teorema degli angoli opposti al vertice, riga per riga */
  ANIM.g1_dimopposti = function (el, stampa) {
    const FINE = '<span class="fine-dim" aria-label="fine della dimostrazione">□</span>';
    const P = [
      ["Ipotesi → α e β sono opposti al vertice. Tesi → α ≅ β.", { a: 1, b: 1 }],
      ["Si considera l'angolo γ, adiacente sia ad α sia a β.", { g: 1 }],
      ["α e γ sono adiacenti, quindi α + γ è un angolo piatto (definizione di angoli adiacenti).", { a: 1, g: 1, r: 1 }],
      ["β e γ sono adiacenti, quindi β + γ è un angolo piatto (stesso motivo).", { b: 1, g: 1, s: 1 }],
      ["α e β sono supplementari dello stesso angolo γ (i due passaggi precedenti).", { a: 1, b: 1, g: 1 }],
      ["Supplementari dello stesso angolo sono congruenti, quindi α ≅ β." + FINE, { a: 1, b: 1, fine: 1 }]];
    g1passopasso(el, stampa, { W: 520, H: 250, chiave: "g1_dimopposti", testi: P.map(p => p[0]),
      disegna: (s, k) => {
        const O = [260, 125], th = 50, h = k < 0 ? {} : P[k][1];
        const fa = h.fine ? G1.c1l : "#fbf0c4";
        if (h.a) g1settore(s, O, 60, 0, th, fa); if (h.b) g1settore(s, O, 60, 180, 180 + th, fa); if (h.g) g1settore(s, O, 54, th, 180, G1.c2l);
        g1seg(s, [12, 125], [508, 125], h.r ? G1.c3 : G1.ink, h.r ? 4 : 2.2);
        g1seg(s, g1pol(O, 280, th), g1pol(O, 280, th + 180), h.s ? G1.c3 : G1.ink, h.s ? 4 : 2.2);
        g1arco(s, O, 44, 0, th, G1.c1, 2); g1arco(s, O, 44, 180, 180 + th, G1.c1, 2); g1arco(s, O, 38, th, 180, G1.c2, 2); g1arco(s, O, 33, th, 180, G1.c2, 2);
        const La = g1pol(O, 78, th / 2), Lb = g1pol(O, 78, 180 + th / 2), Lg = g1pol(O, 72, 115);
        g1lab(s, La[0], La[1], "α", G1.c1, 20, 700); g1lab(s, Lb[0], Lb[1], "β", G1.c1, 20, 700); g1lab(s, Lg[0], Lg[1], "γ", G1.c2, 20, 700);
        g1lab(s, 495, 110, "r", G1.ink, 18, null, true); const Ls = g1pol(O, 140, th); g1lab(s, Ls[0] + 14, Ls[1], "s", G1.ink, 18, null, true);
        g1punto(s, O, "O", 290, G1.ink, 20);
      } });
  };

  /* G1-8 ─ Figura convessa o concava: i punti P e Q si trascinano */
  ANIM.g1_convessa = function (el, stampa) {
    const FIG = {
      convessa: [[70, 210], [80, 80], [220, 30], [400, 60], [450, 190], [260, 245]],
      concava: [[50, 235], [70, 40], [230, 150], [400, 30], [460, 240], [250, 205]] };
    const PRESET = { convessa: [[[120, 180], [380, 90]], [[100, 100], [400, 170]], [[240, 60], [260, 225]]],
                     concava: [[[100, 90], [400, 90]], [[100, 200], [400, 200]], [[120, 160], [330, 210]]] };
    let tipo = stampa ? "concava" : "convessa", ip = 0, Pp = PRESET[tipo][0].map(p => p.slice()), drag = -1;
    el.classList.add("g1-anim");
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const bt = bottone(com, "mostra la figura concava", () => { tipo = tipo === "convessa" ? "concava" : "convessa"; bt.textContent = tipo === "convessa" ? "mostra la figura concava" : "mostra la figura convessa"; ip = 0; Pp = PRESET[tipo][0].map(p => p.slice()); disegna(); });
    bottone(com, "un'altra coppia di punti", () => { ip = (ip + 1) % PRESET[tipo].length; Pp = PRESET[tipo][ip].map(p => p.slice()); disegna(); }, true);
    const dentro = (P, pol) => { let c = false; for (let i = 0, j = pol.length - 1; i < pol.length; j = i++) { const [xi, yi] = pol[i], [xj, yj] = pol[j];
      if ((yi > P[1]) !== (yj > P[1]) && P[0] < xi + (P[1] - yi) * (xj - xi) / (yj - yi)) c = !c; } return c; };
    let s, gseg, cerchi = [], etich = [];
    function disegna() {
      box.innerHTML = ""; s = svg(box, 520, 270); s.setAttribute("data-d", "anim-g1_convessa");
      const pol = FIG[tipo], col = tipo === "convessa" ? G1.c3 : G1.c1, fill = tipo === "convessa" ? G1.c3l : G1.c1l;
      S("polygon", { points: pol.map(p => p.join(",")).join(" "), fill, stroke: col, "stroke-width": 2.4 }, s);
      gseg = S("g", {}, s); cerchi = []; etich = [];
      Pp.forEach((p, i) => { const c = S("circle", { cx: p[0], cy: p[1], r: 11, fill: G1.c2, stroke: "#fff", "stroke-width": 3, class: "g1-trascina" }, s);
        c.addEventListener("pointerdown", e => { drag = i; c.setPointerCapture(e.pointerId); e.preventDefault(); });
        c.addEventListener("pointermove", e => { if (drag !== i) return; const pt = s.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const q = pt.matrixTransform(s.getScreenCTM().inverse());
          Pp[i] = [Math.max(10, Math.min(510, q.x)), Math.max(10, Math.min(260, q.y))]; aggiorna(); });
        c.addEventListener("pointerup", () => { drag = -1; });
        cerchi.push(c); etich.push(g1lab(s, 0, 0, "PQ"[i], G1.c2, 18, 700)); });
      aggiorna();
    }
    function aggiorna() {
      const pol = FIG[tipo]; gseg.innerHTML = "";
      const N = 160; let fuori = 0, k0 = 0, stato = null;
      const pt = t => [Pp[0][0] + (Pp[1][0] - Pp[0][0]) * t / N, Pp[0][1] + (Pp[1][1] - Pp[0][1]) * t / N];
      const tratto = (a, b, ok) => S("line", { x1: pt(a)[0], y1: pt(a)[1], x2: pt(b)[0], y2: pt(b)[1], stroke: ok ? G1.c2 : G1.c1, "stroke-width": ok ? 3 : 3.4, "stroke-dasharray": ok ? "" : "6 4" }, gseg);
      for (let t = 0; t < N; t++) {
        const ok = dentro(pt(t + 0.5), pol); if (!ok) fuori++;
        if (stato === null) stato = ok;
        if (ok !== stato) { tratto(k0, t, stato); k0 = t; stato = ok; }
      }
      tratto(k0, N, stato);
      Pp.forEach((p, i) => { cerchi[i].setAttribute("cx", p[0]); cerchi[i].setAttribute("cy", p[1]); etich[i].setAttribute("x", p[0] + 18); etich[i].setAttribute("y", p[1] - 12); });
      const dP = dentro(Pp[0], pol), dQ = dentro(Pp[1], pol);
      lett.innerHTML = !(dP && dQ) ? `Il punto ${!dP ? "P" : "Q"} è fuori dalla figura. Trascinalo dentro.`
        : fuori ? `Il segmento PQ <b style="color:${G1.c1}">esce dalla figura</b> (parte rossa tratteggiata). Basta questa coppia di punti per dire che la figura è <b>concava</b>.`
        : `Il segmento PQ è <b style="color:${G1.c2}">tutto dentro la figura</b>. ` + (tipo === "convessa" ? "Prova con altri punti. Per questa figura succede sempre, perché è convessa." : "Prova altri punti, per esempio uno per ogni «punta» della figura.");
    }
    disegna();
  };
  /* ==== FINE CAPITOLO G1 ==== */
  /* ==== CAPITOLO G2 ==== */
  const g2fermo = () => !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const g2n = (v, d) => { const k = Math.pow(10, d === undefined ? 1 : d), r = Math.round(v * k) / k; return String(r).replace(".", ","); };
  const g2ang = (A, V, B) => { const u = [A[0] - V[0], A[1] - V[1]], w = [B[0] - V[0], B[1] - V[1]];
    const c = (u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w)); return Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI; };
  const g2d = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
  const g2piede = (P, A, B) => { const d = [B[0] - A[0], B[1] - A[1]], t = ((P[0] - A[0]) * d[0] + (P[1] - A[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]); return [A[0] + d[0] * t, A[1] + d[1] * t, t]; };
  const g2int = (A, B, C, D) => { const r = [B[0] - A[0], B[1] - A[1]], s = [D[0] - C[0], D[1] - C[1]], den = r[0] * s[1] - r[1] * s[0];
    if (Math.abs(den) < 1e-9) return null; const t = ((C[0] - A[0]) * s[1] - (C[1] - A[1]) * s[0]) / den; return [A[0] + r[0] * t, A[1] + r[1] * t]; };
  function g2etichetta(s, P, testo, cen, col) {
    const d = [P[0] - cen[0], P[1] - cen[1]], n = Math.hypot(...d) || 1;
    return S("text", { x: P[0] + d[0] / n * 28, y: P[1] + d[1] / n * 28 + 6, "font-size": 16, "text-anchor": "middle", fill: col || C.testo, "font-family": "'STIX Two','Times New Roman',serif" }, s, testo);
  }
  /* trascinamento di un punto in un svg (mouse, dito, penna) */
  function g2trascina(s, cerchio, cb) {
    cerchio.style.cursor = "grab"; cerchio.style.touchAction = "none";
    cerchio.addEventListener("pointerdown", e => {
      e.preventDefault(); cerchio.setPointerCapture(e.pointerId);
      const muovi = ev => { const pt = s.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; const q = pt.matrixTransform(s.getScreenCTM().inverse()); cb(q.x, q.y); };
      const fine = () => { cerchio.removeEventListener("pointermove", muovi); cerchio.removeEventListener("pointerup", fine); cerchio.removeEventListener("pointercancel", fine); };
      cerchio.addEventListener("pointermove", muovi); cerchio.addEventListener("pointerup", fine); cerchio.addEventListener("pointercancel", fine);
    });
  }

  /* G2-1 ─ Dimostrazione che si colora riga per riga.
     data-fig = figura SVG (generata da teoria_capG2.py, con i gruppi data-el); data-passi = JSON [{t, p, on, nuovi}]:
     t testo del passaggio, p perché, on elementi da evidenziare, nuovi elementi che compaiono in quel passaggio. */
  ANIM.g2_dim = function (el, stampa) {
    /* Tutti i passaggi sono sempre visibili. Prima di cominciare (e nel PDF) sono tutti neri e la figura è completa;
       dal primo «Passo successivo» il passaggio corrente è evidenziato, quelli fatti sono neri, quelli da fare grigi.
       I pulsanti stanno fra la figura e l'elenco e non si spostano: l'altezza dell'insieme non cambia. */
    let passi = []; try { passi = JSON.parse(el.dataset.passi || "[]"); } catch (e) { passi = []; }
    const box = H("div", { class: "g2-dimbox" }, el);
    const fig = H("div", { class: "g2-dimfig" }, box, el.dataset.fig || "");
    const dx = H("div", { class: "g2-dimdx" }, box);
    const com = H("div", { class: "comandi g2-dimcom" }, dx);
    const ol = H("ol", { class: "g2-passi" }, dx);
    /* data-tipo="costruzione": costruzione con riga e compasso, stessi pulsanti e colori, senza il quadratino di fine dimostrazione */
    const costr = el.dataset.tipo === "costruzione";
    const FINE = costr ? "" : '<span class="fine-dim" aria-label="fine della dimostrazione">□</span>';
    const li = passi.map((q, i) => H("li", i === passi.length - 1 && !costr ? { class: "g2-ultimo" } : {}, ol,
      `${q.t}${q.p ? ` <span class="perche">${q.p}</span>` : ""}${i === passi.length - 1 ? FINE : ""}`));
    if (!stampa) H("div", { class: "lettura g2-dimlett" }, el, costr
      ? "Premi «Passo successivo». A ogni passo si disegna un arco o una retta; i passi ancora da fare sono in grigio."
      : "Premi «Passo successivo». A ogni passaggio si colorano sulla figura gli elementi che usa; i passaggi ancora da fare sono in grigio.");
    const s = fig.querySelector("svg");
    /* figure larghe (due triangoli affiancati): la figura sta sopra i passaggi, a tutta larghezza, per restare leggibile */
    const vb = s && s.viewBox && s.viewBox.baseVal;
    if (vb && vb.height && vb.width / vb.height > 1.7) box.classList.add("g2-largo");
    const gruppi = s ? [...s.querySelectorAll("[data-el]")] : [], etich = s ? [...s.querySelectorAll("[data-lab]")] : [];
    const nasce = {}; passi.forEach((q, i) => (q.nuovi || []).forEach(n => { if (!(n in nasce)) nasce[n] = i + 1; }));
    let k = 0;
    const bp = bottone(com, "◀ Passo precedente", () => { if (k > 0) { k--; mostra(); } }, true);
    const bs = bottone(com, "Passo successivo ▶", () => { if (k < passi.length) { k++; mostra(); } });
    const stato = H("span", { class: "g2-dimstato", "aria-live": "polite" }, com);
    function mostra() {
      const on = k > 0 ? (passi[k - 1].on || []) : [];
      /* k = 0 → figura completa; poi compaiono le costruzioni man mano che i passaggi le introducono */
      const c = n => k === 0 || !(n in nasce) || nasce[n] <= k;
      etich.forEach(g => { g.style.display = c(g.dataset.lab) ? "" : "none"; });
      gruppi.forEach(g => {
        const n = g.dataset.el;
        g.style.display = c(n) ? "" : "none";
        g.classList.toggle("g2-on", on.includes(n));
        g.classList.toggle("g2-off", on.length > 0 && !on.includes(n));
      });
      li.forEach((x, i) => { x.classList.toggle("g2-ora", k > 0 && i === k - 1); x.classList.toggle("g2-dopo", k > 0 && i > k - 1); });
      bp.disabled = k === 0; bs.disabled = k === passi.length;
      stato.textContent = `${costr ? "Passo" : "Passaggio"} ${k} di ${passi.length}`;
    }
    mostra();
  };

  /* G2-2 ─ Altezze, mediane e bisettrici in un triangolo con i vertici da trascinare */
  ANIM.g2_punti = function (el, stampa) {
    const W = 520, H0 = 330;
    const PRE = { acutangolo: [[120, 270], [430, 270], [250, 60]], rettangolo: [[120, 270], [420, 270], [120, 80]], ottusangolo: [[220, 200], [460, 200], [170, 70]] };
    let P = PRE.acutangolo.map(x => x.slice()), tipo = "altezze";
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const s = svg(box, W, H0); s.setAttribute("data-d", "anim-g2_punti"); s.style.maxWidth = "520px"; s.style.margin = "0 auto"; s.style.touchAction = "none";
    const gT = S("g", {}, s), gL = S("g", {}, s), gE = S("g", {}, s), gV = S("g", {}, s);
    const COL = { altezze: C.verde, mediane: C.rosso, bisettrici: C.blu };
    const bt = {};
    ["altezze", "mediane", "bisettrici"].forEach(t => { bt[t] = bottone(com, t, () => { tipo = t; disegna(); }, t !== tipo); });
    Object.keys(PRE).forEach(n => bottone(com, n, () => { P = PRE[n].map(x => x.slice()); disegna(); }, true));
    const vert = P.map((_, i) => { const c = S("circle", { r: 11, fill: "#fff", stroke: C.testo, "stroke-width": 2 }, gV); c.setAttribute("aria-label", "vertice " + "ABC"[i]);
      g2trascina(s, c, (x, y) => { P[i] = [Math.max(20, Math.min(W - 20, x)), Math.max(20, Math.min(H0 - 20, y))]; disegna(); }); return c; });
    function linea(g, A, B, col, w, dash) { return S("line", { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: col, "stroke-width": w, "stroke-dasharray": dash || "", "stroke-linecap": "round" }, g); }
    function disegna() {
      [gL, gT, gE].forEach(g => (g.innerHTML = ""));
      Object.entries(bt).forEach(([t, b]) => b.className = t === tipo ? "" : "secondario");
      const [A, B, Cc] = P, nomi = ["A", "B", "C"], col = COL[tipo];
      S("polygon", { points: P.map(q => q.join(",")).join(" "), fill: "#eef3fb", stroke: C.testo, "stroke-width": 2.4, "stroke-linejoin": "round" }, gT);
      const cen = [(A[0] + B[0] + Cc[0]) / 3, (A[1] + B[1] + Cc[1]) / 3];
      const ang = [g2ang(B, A, Cc), g2ang(A, B, Cc), g2ang(A, Cc, B)];
      let esterne = 0;
      for (let i = 0; i < 3; i++) {
        const V = P[i], Q = P[(i + 1) % 3], R = P[(i + 2) % 3];
        if (tipo === "altezze") {
          const [hx, hy, t] = g2piede(V, Q, R), Hh = [hx, hy];
          if (t < -0.001 || t > 1.001) { esterne++; const E = t < 0 ? Q : R; linea(gL, E, Hh, C.grigio, 1.6, "6 5"); }
          linea(gL, V, Hh, col, 2.4);
          const u = [Q[0] - R[0], Q[1] - R[1]], nu = Math.hypot(...u) || 1, w = [V[0] - hx, V[1] - hy], nw = Math.hypot(...w) || 1;
          if (nw > 14) { const a = [u[0] / nu * 9, u[1] / nu * 9], b = [w[0] / nw * 9, w[1] / nw * 9], sg = (t > 0.5 ? 1 : -1);
            S("path", { d: `M${hx + sg * a[0]} ${hy + sg * a[1]} l${b[0]} ${b[1]} l${-sg * a[0]} ${-sg * a[1]}`, fill: "none", stroke: col, "stroke-width": 1.5 }, gL); }
          S("circle", { cx: hx, cy: hy, r: 3.5, fill: col }, gL);
        } else if (tipo === "mediane") {
          const M = [(Q[0] + R[0]) / 2, (Q[1] + R[1]) / 2]; linea(gL, V, M, col, 2.4); S("circle", { cx: M[0], cy: M[1], r: 3.5, fill: col }, gL);
          [[Q, M], [M, R]].forEach(([X, Y]) => { const m = [(X[0] + Y[0]) / 2, (X[1] + Y[1]) / 2], d = [Y[0] - X[0], Y[1] - X[1]], n = Math.hypot(...d) || 1;
            linea(gL, [m[0] - d[1] / n * 6, m[1] + d[0] / n * 6], [m[0] + d[1] / n * 6, m[1] - d[0] / n * 6], col, 2); });
        } else {
          const a = g2d(V, Q), b = g2d(V, R), D = [Q[0] + (R[0] - Q[0]) * a / (a + b), Q[1] + (R[1] - Q[1]) * a / (a + b)];
          linea(gL, V, D, col, 2.4); S("circle", { cx: D[0], cy: D[1], r: 3.5, fill: col }, gL);
          const dirQ = Math.atan2(Q[1] - V[1], Q[0] - V[0]), dirR = Math.atan2(R[1] - V[1], R[0] - V[0]);
          [[dirQ, Math.atan2(D[1] - V[1], D[0] - V[0])], [Math.atan2(D[1] - V[1], D[0] - V[0]), dirR]].forEach(([u1, u2], j) => {
            const rr = 20 + j * 0 , p1 = [V[0] + rr * Math.cos(u1), V[1] + rr * Math.sin(u1)], p2 = [V[0] + rr * Math.cos(u2), V[1] + rr * Math.sin(u2)];
            let dd = u2 - u1; while (dd > Math.PI) dd -= 2 * Math.PI; while (dd < -Math.PI) dd += 2 * Math.PI;
            S("path", { d: `M${p1[0]} ${p1[1]} A${rr} ${rr} 0 0 ${dd > 0 ? 1 : 0} ${p2[0]} ${p2[1]}`, fill: "none", stroke: col, "stroke-width": 1.6 }, gL); });
        }
      }
      /* punto comune delle tre linee */
      let O;
      if (tipo === "altezze") { const h1 = g2piede(A, B, Cc), h2 = g2piede(B, Cc, A); O = g2int(A, h1, B, h2); }
      else if (tipo === "mediane") O = cen;
      else { const a = g2d(B, Cc), b = g2d(A, Cc), c = g2d(A, B); O = [(a * A[0] + b * B[0] + c * Cc[0]) / (a + b + c), (a * A[1] + b * B[1] + c * Cc[1]) / (a + b + c)]; }
      if (O && O[0] > -200 && O[0] < W + 200) S("circle", { cx: O[0], cy: O[1], r: 5, fill: "#fff", stroke: col, "stroke-width": 2.4 }, gE);
      P.forEach((q, i) => { vert[i].setAttribute("cx", q[0]); vert[i].setAttribute("cy", q[1]); g2etichetta(gE, q, nomi[i], cen); });
      const max = Math.max(...ang), tri = Math.abs(max - 90) < 1.5 ? "rettangolo" : max > 90 ? "ottusangolo" : "acutangolo";
      const nome = { altezze: "le tre altezze", mediane: "le tre mediane", bisettrici: "le tre bisettrici" }[tipo];
      let t = `Angoli ≈ ${ang.map(x => Math.round(x) + "°").join(", ")} → triangolo <b>${tri}</b>. Disegnate ${nome} (in colore); il cerchietto bianco è il punto in cui si incontrano le rette che le contengono. `;
      if (tipo === "altezze") t += tri === "ottusangolo" ? `Due altezze cadono <b>fuori</b> dal triangolo, e per disegnarle bisogna prolungare i lati (tratteggio grigio).` :
        tri === "rettangolo" ? "Due altezze sono i cateti, e si incontrano nel vertice dell'angolo retto." : "Tutte e tre le altezze sono interne al triangolo.";
      else if (tipo === "mediane") t += "Ogni mediana unisce un vertice al punto medio del lato opposto (tacche uguali). Le mediane sono sempre interne.";
      else t += "Ogni bisettrice divide un angolo in due parti congruenti. Le bisettrici sono sempre interne.";
      lett.innerHTML = t + (stampa ? "" : " Trascina i vertici.");
    }
    disegna();
  };

  /* G2-3 ─ Costruire un triangolo dati i tre lati, con riga e compasso, passo per passo */
  ANIM.g2_costruzione = function (el, stampa) {
    let a = 6, b = 5, c = 7, k = stampa ? 5 : 0;
    /* i pulsanti stanno subito sotto la figura, così non si spostano quando cambia la spiegazione */
    const box = H("div", {}, el), com = H("div", { class: "comandi" }, el), lett = H("div", { class: "lettura" }, el), com2 = H("div", { class: "comandi" }, el);
    const W = 560, H0 = 300, sc = 26;
    const s = svg(box, W, H0); s.setAttribute("data-d", "anim-g2_costruzione"); s.style.maxWidth = "520px"; s.style.margin = "0 auto";
    const bp = bottone(com, "◀ Passo precedente", () => { if (k > 0) { k--; disegna(); } }, true);
    const bs = bottone(com, "Passo successivo ▶", () => { if (k < 5) { k++; disegna(); } });
    const rng = (et, v0, cb) => cursore(com2, et, 1, 12, v0, v => { cb(v); disegna(); });
    rng("lato a (BC) =", a, v => a = v); rng("lato b (CA) =", b, v => b = v); rng("lato c (AB) =", c, v => c = v);
    const TXT = ["Si devono costruire i lati <b>a</b> = BC, <b>b</b> = CA e <b>c</b> = AB (le lunghezze si cambiano con i cursori).",
      "Passo 1 · Con la riga si disegna il segmento <b>AB</b> lungo <b>c</b>.",
      "Passo 2 · Si punta il compasso in <b>A</b> con apertura <b>b</b> e si traccia un arco, i cui punti distano b da A.",
      "Passo 3 · Si punta il compasso in <b>B</b> con apertura <b>a</b> e si traccia un secondo arco, i cui punti distano a da B.",
      "Passo 4 · Il punto <b>C</b> in cui gli archi si incontrano dista b da A e a da B.",
      "Passo 5 · Con la riga si uniscono C con A e con B, e il triangolo ABC ha i lati richiesti."];
    function disegna() {
      s.innerHTML = "";
      const ok = a < b + c && b < a + c && c < a + b, uguale = !ok && (a === b + c || b === a + c || c === a + b);
      const ox = (W - c * sc) / 2, oy = 235, A = [ox, oy], B = [ox + c * sc, oy];
      const x = (b * b + c * c - a * a) / (2 * c), yy = Math.sqrt(Math.max(0, b * b - x * x)), Cc = [ox + x * sc, oy - yy * sc];
      for (let gx = 10; gx < W; gx += sc) S("line", { x1: gx, y1: 8, x2: gx, y2: H0 - 8, stroke: "#eef1f6" }, s);
      for (let gy = 235 % sc; gy < H0; gy += sc) S("line", { x1: 8, y1: gy, x2: W - 8, y2: gy, stroke: "#eef1f6" }, s);
      if (k >= 2) S("path", { d: `M${A[0] - b * sc} ${A[1]} A${b * sc} ${b * sc} 0 0 1 ${A[0] + b * sc} ${A[1]}`, fill: "none", stroke: C.blu, "stroke-width": 1.5, "stroke-dasharray": k === 2 ? "" : "5 4", opacity: k === 2 ? 1 : .75 }, s);
      if (k >= 3) S("path", { d: `M${B[0] - a * sc} ${B[1]} A${a * sc} ${a * sc} 0 0 1 ${B[0] + a * sc} ${B[1]}`, fill: "none", stroke: C.verde, "stroke-width": 1.5, "stroke-dasharray": k === 3 ? "" : "5 4", opacity: k === 3 ? 1 : .75 }, s);
      if (k >= 1) { S("line", { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: C.rosso, "stroke-width": 3, "stroke-linecap": "round" }, s);
        S("text", { x: (A[0] + B[0]) / 2, y: oy + 22, "font-size": 15, "text-anchor": "middle", fill: C.rosso, "font-style": "italic", "font-family": "serif" }, s, "c = " + c); }
      if (k >= 4 && (ok || uguale)) {
        S("circle", { cx: Cc[0], cy: Cc[1], r: 5, fill: C.testo }, s);
        if (k >= 5) { S("polygon", { points: [A, B, Cc].map(q => q.join(",")).join(" "), fill: ok ? "rgba(31,79,163,.10)" : "none", stroke: C.testo, "stroke-width": 2.4, "stroke-linejoin": "round" }, s);
          S("line", { x1: A[0], y1: A[1], x2: Cc[0], y2: Cc[1], stroke: C.blu, "stroke-width": 3 }, s); S("line", { x1: B[0], y1: B[1], x2: Cc[0], y2: Cc[1], stroke: C.verde, "stroke-width": 3 }, s);
          S("line", { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: C.rosso, "stroke-width": 3 }, s); }
        if (ok) S("text", { x: Cc[0], y: Cc[1] - 12, "font-size": 16, "text-anchor": "middle", fill: C.testo, "font-family": "serif" }, s, "C");
      }
      [[A, "A", -1], [B, "B", 1]].forEach(([q, n, d]) => { S("circle", { cx: q[0], cy: q[1], r: 4, fill: C.testo }, s); S("text", { x: q[0] + d * 14, y: q[1] + 6, "font-size": 16, "text-anchor": "middle", fill: C.testo, "font-family": "serif" }, s, n); });
      let t = TXT[k];
      if (k >= 4 && !ok) {
        const lmax = Math.max(a, b, c), altri = a + b + c - lmax;
        t = uguale ? `Gli archi si toccano in un solo punto, che sta <b>sul segmento AB</b>, perché il lato più lungo (${lmax}) è uguale alla somma degli altri due (${altri}) e il «triangolo» si schiaccia in un segmento. <b>Il triangolo non esiste.</b>`
          : `Gli archi <b>non si incontrano</b>, perché il lato più lungo (${lmax}) è maggiore della somma degli altri due (${altri}). <b>Il triangolo non esiste.</b> È la disuguaglianza triangolare del paragrafo 6.`;
      } else if (k === 5) t += " Controllo → " + [a, b, c].map((v, i) => `${v} < ${[b, c, a][i]} + ${[c, a, b][i]}`).join(", ") + ".";
      lett.innerHTML = t; bp.disabled = k === 0; bs.disabled = k === 5;
    }
    disegna();
  };

  /* G2-4 ─ Due triangoli congruenti: il movimento rigido che li sovrappone (traslazione, rotazione, ribaltamento) */
  ANIM.g2_sovrapponi = function (el, stampa) {
    const COPPIE = [
      { T: [[60, 250], [210, 250], [100, 130]], ruota: 28, ribalta: false },
      { T: [[60, 250], [210, 250], [100, 130]], ruota: -20, ribalta: true }];
    let ic = 0, t = stampa ? 1 : 0, corsa = null;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const W = 520, H0 = 300, s = svg(box, W, H0); s.setAttribute("data-d", "anim-g2_sovrapponi"); s.style.maxWidth = "520px"; s.style.margin = "0 auto";
    const bv = bottone(com, "Sovrapponi ▶", () => anima(1)), br = bottone(com, "Ricomincia", () => { cancelAnimationFrame(corsa); t = 0; disegna(); }, true);
    bottone(com, "Altra coppia", () => { cancelAnimationFrame(corsa); ic = 1 - ic; t = 0; disegna(); }, true);
    /* triangolo di partenza e triangolo di arrivo (calcolato con lo stesso movimento: congruenti davvero) */
    function arrivo(cp) {
      const [A] = cp.T, cx = 135, cy = 200, ang = cp.ruota * Math.PI / 180;
      return cp.T.map(([x, y]) => { let X = x - cx, Y = y - cy; if (cp.ribalta) X = -X; return [Math.cos(ang) * X - Math.sin(ang) * Y + 385, Math.sin(ang) * X + Math.cos(ang) * Y + 150]; });
    }
    function posa(cp, u) {
      /* u da 0 a 1: prima il ribaltamento (se serve), poi la rotazione, poi la traslazione */
      const cx = 135, cy = 200, fr = cp.ribalta ? Math.min(1, u * 3) : 1, ur = cp.ribalta ? Math.max(0, (u - 1 / 3) * 1.5) : u;
      const ang = cp.ruota * Math.PI / 180 * Math.min(1, ur * 2), tr = Math.max(0, ur * 2 - 1);
      return cp.T.map(([x, y]) => { let X = x - cx, Y = y - cy; if (cp.ribalta) X = X * Math.cos(Math.PI * fr);
        return [Math.cos(ang) * X - Math.sin(ang) * Y + cx + (385 - cx) * tr, Math.sin(ang) * X + Math.cos(ang) * Y + cy + (150 - cy) * tr]; });
    }
    function tri(P, fill, stroke, dash, nomi, segni) {
      S("polygon", { points: P.map(q => q.join(",")).join(" "), fill, stroke, "stroke-width": 2.4, "stroke-dasharray": dash || "", "stroke-linejoin": "round" }, s);
      if (segni) [[0, 1, 1], [1, 2, 2], [2, 0, 3]].forEach(([i, j, n]) => { const m = [(P[i][0] + P[j][0]) / 2, (P[i][1] + P[j][1]) / 2], d = [P[j][0] - P[i][0], P[j][1] - P[i][1]], L = Math.hypot(...d);
        for (let q = 0; q < n; q++) { const o = (q - (n - 1) / 2) * 5, c = [m[0] + d[0] / L * o, m[1] + d[1] / L * o];
          S("line", { x1: c[0] - d[1] / L * 6, y1: c[1] + d[0] / L * 6, x2: c[0] + d[1] / L * 6, y2: c[1] - d[0] / L * 6, stroke: C.rosso, "stroke-width": 2 }, s); } });
      const cen = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
      if (nomi) P.forEach((q, i) => g2etichetta(s, q, nomi[i], cen, stroke));
    }
    function disegna() {
      s.innerHTML = ""; const cp = COPPIE[ic], R = arrivo(cp), P = posa(cp, t);
      tri(R, "rgba(26,122,80,.10)", C.verde, "", ["A′", "B′", "C′"], true);
      if (t > 0 && t < 1) tri(cp.T, "none", C.grigio, "5 4");
      tri(P, t >= 1 ? "rgba(31,79,163,.18)" : "rgba(31,79,163,.12)", C.blu, "", ["A", "B", "C"], true);
      lett.innerHTML = t === 0 ? `Due triangoli con i lati congruenti a due a due (stesse tacche). ${cp.ribalta ? "Questa volta il secondo è «girato al contrario»." : ""} Premi «Sovrapponi».`
        : t < 1 ? (cp.ribalta && t < 1 / 3 ? "<b>Ribaltamento</b>. Il triangolo si capovolge, come una figura ritagliata che si gira dall'altra parte." : "<b>Rotazione</b> e <b>traslazione</b>. Il triangolo si muove senza deformarsi.")
        : `Il triangolo ABC coincide con A′B′C′, perché <b>A</b> va su <b>A′</b>, <b>B</b> su <b>B′</b>, <b>C</b> su <b>C′</b>. Con un movimento rigido${cp.ribalta ? " (qui serve anche il ribaltamento)" : ""} i due triangoli si sovrappongono, quindi sono <b>congruenti</b>, ΔABC ≅ ΔA′B′C′.`;
      bv.disabled = t >= 1; br.disabled = t === 0;
    }
    function anima() {
      if (g2fermo()) { t = 1; disegna(); return; }
      const t0 = performance.now(), dur = COPPIE[ic].ribalta ? 3600 : 2600;
      const passo = now => { t = Math.min(1, (now - t0) / dur); disegna(); if (t < 1) corsa = requestAnimationFrame(passo); };
      corsa = requestAnimationFrame(passo);
    }
    disegna();
  };

  /* G2-5 ─ Le disuguaglianze nel triangolo: lato maggiore e angolo maggiore, angolo esterno, disuguaglianza triangolare */
  ANIM.g2_disug = function (el, stampa) {
    const W = 520, H0 = 320, sc = 40;
    let P = [[110, 260], [400, 260], [190, 90]];
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const s = svg(box, W, H0); s.setAttribute("data-d", "anim-g2_disug"); s.style.maxWidth = "520px"; s.style.margin = "0 auto"; s.style.touchAction = "none";
    const g = S("g", {}, s), gV = S("g", {}, s);
    let modo = "lati";
    const bl = bottone(com, "lati e angoli opposti", () => { modo = "lati"; disegna(); }), be = bottone(com, "angolo esterno", () => { modo = "esterno"; disegna(); }, true);
    const RANGO = [C.rosso, C.viola, C.blu];
    const vert = P.map((_, i) => { const c = S("circle", { r: 11, fill: "#fff", stroke: C.testo, "stroke-width": 2 }, gV); c.setAttribute("aria-label", "vertice " + "ABC"[i]);
      g2trascina(s, c, (x, y) => { P[i] = [Math.max(25, Math.min(W - 25, x)), Math.max(25, Math.min(H0 - 25, y))]; disegna(); }); return c; });
    function arco(V, A, B, r, col, fill) {
      const u1 = Math.atan2(A[1] - V[1], A[0] - V[0]), u2 = Math.atan2(B[1] - V[1], B[0] - V[0]); let dd = u2 - u1; while (dd > Math.PI) dd -= 2 * Math.PI; while (dd < -Math.PI) dd += 2 * Math.PI;
      const p1 = [V[0] + r * Math.cos(u1), V[1] + r * Math.sin(u1)], p2 = [V[0] + r * Math.cos(u2), V[1] + r * Math.sin(u2)];
      S("path", { d: `M${V[0]} ${V[1]} L${p1[0]} ${p1[1]} A${r} ${r} 0 0 ${dd > 0 ? 1 : 0} ${p2[0]} ${p2[1]} Z`, fill: fill || "none", stroke: col, "stroke-width": 2 }, g);
      return [V[0] + (r + 16) * Math.cos(u1 + dd / 2), V[1] + (r + 16) * Math.sin(u1 + dd / 2)];
    }
    function disegna() {
      g.innerHTML = ""; bl.className = modo === "lati" ? "" : "secondario"; be.className = modo === "esterno" ? "" : "secondario";
      const [A, B, Cc] = P, cen = [(A[0] + B[0] + Cc[0]) / 3, (A[1] + B[1] + Cc[1]) / 3];
      const lati = [g2d(B, Cc) / sc, g2d(Cc, A) / sc, g2d(A, B) / sc], ang = [g2ang(B, A, Cc), g2ang(A, B, Cc), g2ang(A, Cc, B)];
      const ord = [0, 1, 2].sort((i, j) => lati[j] - lati[i]), col = [];
      ord.forEach((i, r) => col[i] = RANGO[r]);
      if (modo === "lati") {
        S("polygon", { points: P.map(q => q.join(",")).join(" "), fill: "#f5f7fb", stroke: "none" }, g);
        [[1, 2, 0], [2, 0, 1], [0, 1, 2]].forEach(([i, j, o]) => {
          S("line", { x1: P[i][0], y1: P[i][1], x2: P[j][0], y2: P[j][1], stroke: col[o], "stroke-width": 3.5, "stroke-linecap": "round" }, g);
          const m = [(P[i][0] + P[j][0]) / 2, (P[i][1] + P[j][1]) / 2], d = [m[0] - cen[0], m[1] - cen[1]], n = Math.hypot(...d) || 1;
          S("text", { x: m[0] + d[0] / n * 18, y: m[1] + d[1] / n * 18 + 5, "font-size": 14, "text-anchor": "middle", fill: col[o], "font-weight": 700 }, g, g2n(lati[o]));
          const q = arco(P[o], P[(o + 1) % 3], P[(o + 2) % 3], 24, col[o], col[o] + "22"), dq = [cen[0] - P[o][0], cen[1] - P[o][1]], nq = Math.hypot(...dq) || 1;
          S("text", { x: P[o][0] + dq[0] / nq * 46, y: P[o][1] + dq[1] / nq * 46 + 5, "font-size": 13, "text-anchor": "middle", fill: col[o], "font-weight": 700 }, g, Math.round(ang[o]) + "°");
        });
        const nm = "ABC", lt = ["BC", "CA", "AB"];
        lett.innerHTML = `Lati dal più lungo al più corto → ${ord.map(i => `<b style="color:${col[i]}">${lt[i]} = ${g2n(lati[i])}</b>`).join(" &gt; ")}. ` +
          `Angoli opposti → ${ord.map(i => `<b style="color:${col[i]}">∠${nm[i]} ≈ ${Math.round(ang[i])}°</b>`).join(" &gt; ")}. Lo stesso colore indica un lato e l'angolo opposto. <b>A lato maggiore si oppone angolo maggiore</b>. ` +
          `Disuguaglianza triangolare → ${g2n(lati[ord[0]])} &lt; ${g2n(lati[ord[1]])} + ${g2n(lati[ord[2]])} = ${g2n(lati[ord[1]] + lati[ord[2]])}.` + (stampa ? "" : " Trascina i vertici.");
      } else {
        const d = [Cc[0] - B[0], Cc[1] - B[1]], n = Math.hypot(...d), D = [Cc[0] + d[0] / n * 90, Cc[1] + d[1] / n * 90];
        S("polygon", { points: P.map(q => q.join(",")).join(" "), fill: "#f5f7fb", stroke: C.testo, "stroke-width": 2.4, "stroke-linejoin": "round" }, g);
        S("line", { x1: Cc[0], y1: Cc[1], x2: D[0], y2: D[1], stroke: C.grigio, "stroke-width": 2, "stroke-dasharray": "6 5" }, g);
        S("text", { x: D[0] + d[0] / n * 12, y: D[1] + d[1] / n * 12 + 5, "font-size": 15, "text-anchor": "middle", fill: C.testo, "font-family": "serif" }, g, "D");
        const est = 180 - ang[2];
        const qe = arco(Cc, A, D, 26, C.rosso, "rgba(200,55,59,.15)");
        const qa = arco(A, B, Cc, 26, C.blu, "rgba(31,79,163,.15)"), qb = arco(B, Cc, A, 26, C.verde, "rgba(26,122,80,.15)");
        S("text", { x: qe[0], y: qe[1] + 5, "font-size": 13, "text-anchor": "middle", fill: C.rosso, "font-weight": 700 }, g, Math.round(est) + "°");
        S("text", { x: qa[0], y: qa[1] + 5, "font-size": 13, "text-anchor": "middle", fill: C.blu, "font-weight": 700 }, g, Math.round(ang[0]) + "°");
        S("text", { x: qb[0], y: qb[1] + 5, "font-size": 13, "text-anchor": "middle", fill: C.verde, "font-weight": 700 }, g, Math.round(ang[1]) + "°");
        lett.innerHTML = `L'angolo esterno <b style="color:${C.rosso}">∠ACD ≈ ${Math.round(est)}°</b> è maggiore di ciascuno degli angoli interni non adiacenti, <b style="color:${C.blu}">∠A ≈ ${Math.round(ang[0])}°</b> e <b style="color:${C.verde}">∠B ≈ ${Math.round(ang[1])}°</b>, comunque si muovano i vertici.` + (stampa ? "" : " Trascina i vertici.");
      }
      P.forEach((q, i) => { vert[i].setAttribute("cx", q[0]); vert[i].setAttribute("cy", q[1]); g2etichetta(g, q, "ABC"[i], cen); });
    }
    disegna();
  };
  /* ==== FINE CAPITOLO G2 ==== */
  /* ==== CAPITOLO G3 ==== */
  const g3n = v => { const r = Math.round(v * 10) / 10; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  function g3range(comandi, etichetta, min, max, step, val, cb, fmt) {
    const l = H("label", {}, comandi, etichetta + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, fmt ? fmt(val) : g3n(val));
    r.addEventListener("input", () => { o.textContent = fmt ? fmt(+r.value) : g3n(+r.value); cb(+r.value); });
    r.imposta = v => { r.value = v; o.textContent = fmt ? fmt(v) : g3n(v); };
    return r;
  }
  /* trascinamento di un punto in un svg: cb riceve le coordinate nel sistema della viewBox */
  /* s può essere una funzione che restituisce la svg corrente (la figura si ridisegna durante il trascinamento) */
  function g3trascina(s, el, cb) {
    const svgOra = () => (typeof s === "function" ? s() : s);
    const pos = e => { const q = svgOra(), p = q.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(q.getScreenCTM().inverse()); };
    el.style.cursor = "grab"; el.style.touchAction = "none";
    el.addEventListener("pointerdown", e => {
      e.preventDefault();
      const muovi = ev => { const p = pos(ev); cb(p.x, p.y); };
      const fine = () => { window.removeEventListener("pointermove", muovi); window.removeEventListener("pointerup", fine); window.removeEventListener("pointercancel", fine); };
      window.addEventListener("pointermove", muovi); window.addEventListener("pointerup", fine); window.addEventListener("pointercancel", fine);
    });
  }
  const g3pol = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];
  function g3arco(s, cx, cy, r, d1, d2, col, fill) {   // angolo da d1 a d2 (gradi, verso antiorario, d2 > d1)
    const [x1, y1] = g3pol(cx, cy, r, d1), [x2, y2] = g3pol(cx, cy, r, d2), big = d2 - d1 > 180 ? 1 : 0;
    const out = [];
    if (fill) out.push(S("path", { d: `M${cx} ${cy} L${x1} ${y1} A${r} ${r} 0 ${big} 0 ${x2} ${y2} Z`, fill, "fill-opacity": 0.7 }, s));
    out.push(S("path", { d: `M${x1} ${y1} A${r} ${r} 0 ${big} 0 ${x2} ${y2}`, fill: "none", stroke: col, "stroke-width": 2 }, s));
    return out;
  }
  const G3_FINE = '<span class="fine-dim" aria-label="fine della dimostrazione">□</span>';
  function g3txt(s, x, y, t, col, sz, it, w) {
    return S("text", { x, y, "font-size": sz || 15, "text-anchor": "middle", fill: col || C.testo, "font-family": "serif", "font-style": it ? "italic" : "normal", "font-weight": w || 400,
      "paint-order": "stroke", stroke: "#fff", "stroke-width": 3, "stroke-linejoin": "round" }, s, t);
  }

  /* G3-1 ─ Costruzioni e dimostrazioni passo passo (figura e passaggi preparati da teoria_capG3.py in window.G3_PASSI).
     Costruzioni: gli elementi con data-k="sN" compaiono al passo N. Dimostrazioni: a ogni passaggio si evidenziano
     gli elementi della figura che quel passaggio usa (data-k), gli altri si attenuano. */
  /* Correzioni del 07/12 sera: l'elenco dei passaggi è sempre tutto visibile. Prima di cominciare (passo 0) i passaggi
     sono tutti neri e la figura è completa; dal primo «Passo successivo» il passaggio corrente è evidenziato (fondo
     azzurrino, filetto blu), quelli fatti sono neri, quelli da fare grigi. I pulsanti stanno sotto la figura, sopra
     l'elenco, e la riga di stato ha sempre la stessa altezza (tutti i testi possibili sono impilati nella stessa cella
     e se ne vede uno solo): nulla si sposta da un passo all'altro. */
  /* «Passaggio k di n» accanto ai pulsanti: tutti i testi sono impilati nella stessa cella (se ne vede uno), così la
     larghezza non cambia e i pulsanti non si spostano */
  function g3stato(com, n) {
    const st = H("span", { class: "g3-stato", "aria-live": "polite" }, com);
    const sp = [...Array(n + 1)].map((_, k) => H("span", {}, st, `Passaggio ${k} di ${n}`));
    return k => sp.forEach((x, i) => { x.classList.toggle("g3-vis", i === k); x.setAttribute("aria-hidden", i === k ? "false" : "true"); });
  }
  function g3lista(ol, passo, n) {
    ol.classList.toggle("g3-avviato", passo > 0);
    [...ol.children].forEach((li, i) => {
      li.classList.toggle("g3-ora", passo === i + 1);
      li.classList.toggle("g3-dopo", passo > 0 && i + 1 > passo);
      if (passo === i + 1) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
    });
  }
  ANIM.g3_passi = function (el, stampa) {
    const D = (window.G3_PASSI || {})[el.dataset.id]; if (!D) return;
    const costr = D.tipo === "costr", n = D.passi.length;
    el.classList.add("g3-passi", costr ? "g3-costr" : "g3-dimo");
    const corpo = H("div", { class: "g3-corpo" }, el);
    const fig = H("div", { class: "g3-pfig" }, corpo, D.svg);
    const s = fig.querySelector("svg");
    if (D.ip) H("div", { class: "g3-iptesi" }, corpo, `<p><b>Ipotesi</b><span>${D.ip}</span></p><p><b>Tesi</b><span>${D.tesi}</span></p>`);
    let passo = 0, mostra = () => {}, indietro = null, avanti = null;
    if (!stampa) {
      const com = H("div", { class: "comandi g3-com" }, el);
      indietro = bottone(com, "◀ Passo precedente", () => { if (passo > 0) passo--; disegna(); }, true);
      avanti = bottone(com, "Passo successivo ▶", () => { if (passo < n) passo++; disegna(); });
      mostra = g3stato(com, n);
    }
    const ol = H("ol", { class: "g3-lista" }, el, D.passi.map(p => `<li>${p.t}</li>`).join(""));
    const el_k = [...s.querySelectorAll("[data-k]")];
    function disegna() {
      el_k.forEach(e => {
        const ks = e.dataset.k.split(" "), st = ks.map(k => /^s\d+$/.test(k) ? +k.slice(1) : 0).reduce((a, b) => Math.max(a, b), 0);
        const ev = passo > 0 && (costr ? st === passo : (D.passi[passo - 1].ev || []).some(k => ks.includes(k)));
        e.style.display = costr && passo > 0 && st > passo ? "none" : "";     // passo 0: figura completa
        e.classList.toggle("g3-on", ev);
      });
      s.classList.toggle("g3-attivo", !costr && passo > 0);
      g3lista(ol, passo, n);
      if (indietro) { indietro.disabled = passo === 0; avanti.disabled = passo === n; }
      mostra(passo);
    }
    disegna();
  };

  /* G3-2 ─ Due rette tagliate da una trasversale: la retta a ruota, gli angoli alterni interni sono congruenti solo quando a ∥ b */
  ANIM.g3_trasversale = function (el, stampa) {
    let delta = stampa ? 0 : -12;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const fmt = v => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v) + "°";
    const rr = g3range(com, "rotazione della retta a", -30, 30, 1, delta, v => { delta = v; disegna(); }, fmt);
    bottone(com, "rendi a parallela a b", () => { delta = 0; rr.imposta(0); disegna(); }, true);
    function disegna() {
      box.innerHTML = ""; const W = 520, Hh = 290, s = svg(box, W, Hh); s.style.maxWidth = "520px"; s.style.margin = "0 auto";
      s.setAttribute("data-d", "anim-g3_trasversale");
      const phi = 60, Pb = [220, 225], L = 130, Pa = g3pol(Pb[0], Pb[1], L, phi);
      const lin = (p, d, col, w, nome, lato) => { const a = g3pol(p[0], p[1], 600, d), b = g3pol(p[0], p[1], 600, d + 180);
        S("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: col, "stroke-width": w }, s);
        if (nome) { const q = g3pol(p[0], p[1], lato, d); g3txt(s, q[0] + (nome === "t" ? 14 : 0), q[1] - 10, nome, col, 17, true); } };
      lin(Pb, phi, C.testo, 1.8, "t", 200); lin(Pb, 0, C.blu, 2.2, "b", 270); lin(Pa, delta, delta === 0 ? C.verde : C.arancio, 2.2, "a", Math.min(200, 85 / Math.max(0.01, Math.abs(Math.sin(delta * Math.PI / 180)))));
      const alfa = phi - delta, beta = phi, coni = 120 + delta;
      g3arco(s, Pa[0], Pa[1], 34, 180 + delta, 240, C.rosso, C.aranc);
      g3arco(s, Pb[0], Pb[1], 34, 0, 60, C.rosso, C.aranc);
      g3arco(s, Pa[0], Pa[1], 24, 240, 360 + delta, C.viola, C.violac);
      const qa = g3pol(Pa[0], Pa[1], 54, 210 + delta / 2), qb = g3pol(Pb[0], Pb[1], 54, 30), qc = g3pol(Pa[0], Pa[1], 42, 300 + delta / 2);
      g3txt(s, qa[0], qa[1] + 5, alfa + "°", C.rosso, 15, false, 700); g3txt(s, qb[0], qb[1] + 5, beta + "°", C.rosso, 15, false, 700);
      g3txt(s, qc[0] + 8, qc[1] + 5, coni + "°", C.viola, 13, false, 700);
      [Pa, Pb].forEach(p => S("circle", { cx: p[0], cy: p[1], r: 4, fill: C.testo }, s));
      if (delta !== 0) g3txt(s, delta < 0 ? 440 : 80, 270, delta < 0 ? "si incontrano a destra →" : "← si incontrano a sinistra", C.arancio, 13, false, 700);
      lett.innerHTML = `Gli angoli alterni interni <b style="color:#c8373b">${alfa}°</b> e <b style="color:#c8373b">${beta}°</b> ` +
        (delta === 0 ? `<b style="color:#1a7a50">sono congruenti e le rette <i>a</i> e <i>b</i> sono parallele.</b>` : `non sono congruenti e le rette <i>a</i> e <i>b</i> non sono parallele.`) +
        `<br>Coniugati interni a destra della trasversale <span style="color:#6b47b8">${coni}°</span> + ${beta}° = <b>${coni + beta}°</b>` +
        (delta === 0 ? " (supplementari)." : `, una somma ${coni + beta < 180 ? "minore" : "maggiore"} di 180°. Le rette si incontrano dalla parte ${coni + beta < 180 ? "destra" : "sinistra"}, dove i coniugati hanno somma minore di 180°.`);
    }
    disegna();
  };

  /* G3-3 ─ La somma degli angoli interni di un triangolo: si «ritagliano» gli angoli in A e in B e si appoggiano in C sulla parallela ad AB */
  /* controllo automatico «nessuna etichetta coperta»: il riquadro di un testo (ridotto di 1 px) non deve essere
     attraversato da nessun segmento dell'elenco né toccare un altro riquadro. Segmento [x1, y1, x2, y2]. */
  function g3taglia(sg, r) {
    let t0 = 0, t1 = 1; const dx = sg[2] - sg[0], dy = sg[3] - sg[1];
    for (const [p, q] of [[-dx, sg[0] - r.x0], [dx, r.x1 - sg[0]], [-dy, sg[1] - r.y0], [dy, r.y1 - sg[1]]]) {
      if (Math.abs(p) < 1e-9) { if (q <= 0) return false; }
      else { const t = q / p; if (p < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t); if (t0 >= t1) return false; }
    }
    return true;
  }
  function g3riq(t, m) {
    let b = null; try { b = t.getBBox(); } catch (e) { b = null; }
    if (!b || !b.width) {      // figura non ancora nella pagina: misura stimata dal testo
      const fs = +t.getAttribute("font-size") || 14, w = 0.6 * fs * t.textContent.length;
      b = { x: +t.getAttribute("x") - w / 2, y: +t.getAttribute("y") - 0.75 * fs, width: w, height: 0.95 * fs };
    }
    return { x0: b.x + m, y0: b.y + m, x1: b.x + b.width - m, y1: b.y + b.height - m };
  }
  function g3libero(t, segs, riq) {
    const r = g3riq(t, 1);
    if (segs.some(sg => g3taglia(sg, r))) return false;
    return !riq.some(q => r.x0 < q.x1 && q.x0 < r.x1 && r.y0 < q.y1 && q.y0 < r.y1);
  }
  /* etichetta di un angolo di vertice p sulla bisettrice (direzione d): parte dal raggio r0 e si allontana finché è
     libera; se non lo è mai resta a r0 e viene contata in s.dataset.g3coperte (lo legge il controllo con Playwright) */
  function g3etAng(s, p, d, t, col, r0, segs, riq, sz) {
    let el = null;
    for (let r = r0; r <= r0 + 70; r += 4) {
      const q = g3pol(p[0], p[1], r, d);
      if (el) el.remove();
      el = g3txt(s, q[0], q[1] + 5, t, col, sz || 14, false, 700);
      if (g3libero(el, segs, riq)) { riq.push(g3riq(el, 0)); return el; }
    }
    el.remove(); const q = g3pol(p[0], p[1], r0, d); el = g3txt(s, q[0], q[1] + 5, t, col, sz || 14, false, 700);
    s.dataset.g3coperte = (+(s.dataset.g3coperte || 0) + 1); riq.push(g3riq(el, 0)); return el;
  }

  /* Correzioni del 07/12 sera: i quattro passaggi sono sempre tutti visibili sotto i pulsanti (passaggio corrente
     evidenziato, da fare in grigio, □ alla fine); al passo 0 figura completa; pulsanti fermi. */
  ANIM.g3_somma = function (el, stampa) {
    let a = 55, b = 65, passo = 0;
    el.classList.add("g3-somma");
    const box = H("div", {}, el), com = H("div", { class: "comandi" }, el), com2 = stampa ? null : H("div", { class: "comandi g3-com" }, el);
    const fmt = v => v + "°";
    const ra = g3range(com, "angolo in A", 30, 110, 1, a, v => { a = Math.min(v, 150 - b); ra.imposta(a); disegna(); }, fmt);
    const rb = g3range(com, "angolo in B", 30, 110, 1, b, v => { b = Math.min(v, 150 - a); rb.imposta(b); disegna(); }, fmt);
    let ind = null, av = null, mostra = () => {};
    if (!stampa) {
      ind = bottone(com2, "◀ Passo precedente", () => { if (passo > 0) passo--; disegna(); }, true);
      av = bottone(com2, "Passo successivo ▶", () => { if (passo < 4) passo++; disegna(); });
      mostra = g3stato(com2, 4);
    }
    const T = ["Si traccia per C la retta parallela ad AB (esiste ed è unica, per il quinto postulato).",
      "L'angolo in A si «ritaglia» e si appoggia in C, a sinistra. È alterno interno all'angolo in A, rispetto alle parallele e alla trasversale AC, quindi è congruente.",
      "Lo stesso si fa con l'angolo in B, a destra, che è alterno interno all'angolo in B rispetto alla trasversale BC.",
      "In C i tre angoli sono uno accanto all'altro e formano un angolo piatto. Quindi la somma è 180°." + G3_FINE];
    const ol = H("ol", { class: "g3-lista" }, el, T.map(t => `<li>${t}</li>`).join(""));
    const lett = H("div", { class: "lettura" }, el);
    function disegna() {
      box.innerHTML = ""; const W = 520, Hh = 270, s = svg(box, W, Hh); s.style.maxWidth = "520px"; s.style.margin = "0 auto";
      s.setAttribute("data-d", "anim-g3_somma");
      const dp = passo === 0 ? 4 : passo;          // passo 0: figura completa
      // vertice C dagli angoli in A e in B (vale anche con un angolo ottuso), poi la figura si adatta al riquadro
      const g = 180 - a - b, aR = a * Math.PI / 180, bR = b * Math.PI / 180, tt = Math.sin(bR) / Math.sin(aR + bR);
      const cx = tt * Math.cos(aR), cy = tt * Math.sin(aR), x0 = Math.min(0, cx), x1 = Math.max(1, cx);
      const k = Math.min(440 / (x1 - x0), 190 / cy), X0 = 260 - (x0 + x1) / 2 * k;
      const PA = [X0, 238], PB = [X0 + k, 238], PC = [X0 + cx * k, 238 - cy * k];
      const on = [];                                // elementi evidenziati nel passo corrente
      S("polygon", { points: `${PA} ${PB} ${PC}`, fill: "#f7f5f0", stroke: C.testo, "stroke-width": 2 }, s);
      const aA = g3arco(s, PA[0], PA[1], 30, 0, a, C.rosso, "#f6d5d5"), aB = g3arco(s, PB[0], PB[1], 30, 180 - b, 180, C.blu, "#d6e2f6");
      const aC = g3arco(s, PC[0], PC[1], 26, 180 + a, 360 - b, C.verde, "#cdebdc");
      const segs = [[...PA, ...PB], [...PB, ...PC], [...PC, ...PA]];
      if (dp >= 1) { const l = S("line", { x1: 10, y1: PC[1], x2: 510, y2: PC[1], stroke: C.viola, "stroke-width": 2, "stroke-dasharray": dp === 1 ? "6 4" : "" }, s); segs.push([10, PC[1], 510, PC[1]]); if (passo === 1) on.push(l); }
      if (dp >= 2) { const x = g3arco(s, PC[0], PC[1], 30, 180, 180 + a, C.rosso, "#f6d5d5"); if (passo === 2) on.push(...x, ...aA); }
      if (dp >= 3) { const x = g3arco(s, PC[0], PC[1], 30, 360 - b, 360, C.blu, "#d6e2f6"); if (passo === 3) on.push(...x, ...aB); }
      if (passo === 4) on.push(...aC);
      // lettere dei vertici, poi le ampiezze (si allontanano dal vertice finché nessuna linea le attraversa)
      const riq = [];
      [[PA[0] - 12, PA[1] + 20, "A"], [PB[0] + 12, PB[1] + 20, "B"], [PC[0], PC[1] - 12, "C"]].forEach(([x, y, t]) => riq.push(g3riq(g3txt(s, x, y, t, C.testo, 17, false, 700), 0)));
      const r0 = Math.min(44, k * 0.38);
      g3etAng(s, PA, a / 2, a + "°", C.rosso, r0, segs, riq); g3etAng(s, PB, 180 - b / 2, b + "°", C.blu, r0, segs, riq);
      g3etAng(s, PC, 270 + (a - b) / 2, g + "°", C.verde, Math.min(40, r0), segs, riq);
      if (dp >= 2) g3etAng(s, PC, 180 + a / 2, a + "°", C.rosso, 44, segs, riq);
      if (dp >= 3) g3etAng(s, PC, 360 - b / 2, b + "°", C.blu, 44, segs, riq);
      on.forEach(e => e.classList.add("g3-on"));
      g3lista(ol, passo, 4);
      if (ind) { ind.disabled = passo === 0; av.disabled = passo === 4; }
      mostra(passo);
      lett.innerHTML = `${a}° + ${b}° + ${g}° = <b>${a + b + g}°</b>`;
    }
    disegna();
  };

  /* G3-4 ─ Somma degli angoli interni di un poligono convesso: diagonali da un vertice, n − 2 triangoli */
  /* Vertici del poligono con n lati: un po' irregolare, ma con un controllo automatico. Ogni angolo interno deve stare
     fra (angolo del poligono regolare − 25°) e min(160°, angolo regolare + 12°), quindi è sempre lontano da 180° (mai
     tre vertici quasi allineati), e ogni lato deve essere almeno il 70% del lato del poligono regolare. Se una forma non
     passa il controllo, l'irregolarità si riduce fino al poligono regolare, che lo passa sempre. */
  const G3_SCARTO = [0, 7, -5, 6, -7, 4, -6, 7, -4, 5, -6, 3], G3_RAGGIO = [0, 0.07, -0.05, 0.04, -0.07, 0.06, -0.03, 0.05, -0.06, 0.03, -0.05, 0.06];
  function g3angoliPol(v) {
    const n = v.length;
    return v.map((p, k) => {
      const a = v[(k + n - 1) % n], b = v[(k + 1) % n];
      const u = [a[0] - p[0], a[1] - p[1]], w = [b[0] - p[0], b[1] - p[1]];
      const c = (u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w));
      const conv = (u[0] * w[1] - u[1] * w[0]);            // segno: tutti uguali se il poligono è convesso
      return { ang: Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI, conv };
    });
  }
  function g3poligonoOk(v) {
    const n = v.length, reg = 180 * (n - 2) / n, lmin = 0.7 * 2 * Math.sin(Math.PI / n);
    const A = g3angoliPol(v), R = Math.max(...v.map(p => Math.hypot(p[0], p[1])));
    if (!(A.every(x => x.conv > 0) || A.every(x => x.conv < 0))) return false;
    if (A.some(x => x.ang < reg - 25 || x.ang > Math.min(160, reg + 12))) return false;
    return v.every((p, k) => Math.hypot(p[0] - v[(k + 1) % n][0], p[1] - v[(k + 1) % n][1]) / R >= lmin);
  }
  function g3verticiPol(n) {
    for (let f = 1; f >= -1e-9; f -= 0.1) {
      const v = [...Array(n)].map((_, k) => g3pol(0, 0, 1 + f * G3_RAGGIO[k], 90 + 360 * k / n + f * G3_SCARTO[k] * Math.min(1, 6 / n) * (n > 4 ? 1 : 0.6)));
      if (g3poligonoOk(v) || f < 0.05) return { v, f: Math.max(0, f) };
    }
  }
  ANIM.g3_poligono = function (el, stampa) {
    let n = stampa ? 7 : 6;
    const box = H("div", {}, el), com = H("div", { class: "comandi" }, el), lett = H("div", { class: "lettura" }, el);
    g3range(com, "numero dei lati n", 3, 12, 1, n, v => { n = v; disegna(); }, v => String(v));
    const COL = ["#f6d5d5", "#d6e2f6", "#cdebdc", "#e3d9f5", "#fbe0cc", "#fbefc4"];
    function disegna() {
      box.innerHTML = ""; const W = 520, Hh = 280, s = svg(box, W, Hh); s.style.maxWidth = "520px"; s.style.margin = "0 auto";
      s.setAttribute("data-d", "anim-g3_poligono");
      const cx = 260, cy = 140, R = 118, P0 = g3verticiPol(n);
      const v = P0.v.map(p => [cx + R * p[0], cy + R * p[1]]);   // g3pol ha già la y verso il basso
      const A = g3angoliPol(v);
      s.dataset.g3angoli = A.map(x => x.ang.toFixed(1)).join(" ");   // per il controllo con Playwright
      s.dataset.g3irregolare = P0.f.toFixed(1);
      const nums = [];
      for (let k = 1; k < n - 1; k++) {
        S("polygon", { points: `${v[0]} ${v[k]} ${v[k + 1]}`, fill: COL[(k - 1) % 6], stroke: "none" }, s);
        // il numero del triangolo va nell'incentro (il punto più lontano dai tre lati), grande quanto il cerchio inscritto
        const P = [v[0], v[k], v[k + 1]], l = [0, 1, 2].map(i => Math.hypot(P[(i + 1) % 3][0] - P[(i + 2) % 3][0], P[(i + 1) % 3][1] - P[(i + 2) % 3][1]));
        const per = l[0] + l[1] + l[2], ix = (l[0] * P[0][0] + l[1] * P[1][0] + l[2] * P[2][0]) / per, iy = (l[0] * P[0][1] + l[1] * P[1][1] + l[2] * P[2][1]) / per;
        const area = Math.abs((P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[2][0] - P[0][0]) * (P[1][1] - P[0][1])) / 2, ri = 2 * area / per;
        const mx = (P[1][0] + P[2][0]) / 2, my = (P[1][1] + P[2][1]) / 2;   // verso il lato opposto il triangolo è più largo
        nums.push([ix, iy, k, Math.max(10, Math.min(14, Math.round(ri * 1.45))), mx, my]);
      }
      for (let k = 2; k < n - 1; k++) S("line", { x1: v[0][0], y1: v[0][1], x2: v[k][0], y2: v[k][1], stroke: C.rosso, "stroke-width": 1.8, "stroke-dasharray": "6 4" }, s);
      S("polygon", { points: v.map(p => p.join(",")).join(" "), fill: "none", stroke: C.testo, "stroke-width": 2.2 }, s);
      v.forEach((p, k) => S("circle", { cx: p[0], cy: p[1], r: k ? 3.5 : 5, fill: k ? C.testo : C.rosso }, s));
      // numeri sopra le linee; controllo automatico: nessun lato o diagonale attraversa il numero
      const segs = v.map((p, k) => [...p, ...v[(k + 1) % n]]).concat(v.slice(2, n - 1).map(q => [...v[0], ...q]));
      let coperte = 0;
      // controllo automatico: si prova l'incentro, poi punti più vicini al lato opposto, poi caratteri più piccoli
      nums.forEach(([x, y, k, sz, mx, my]) => {
        let t = null;
        for (const z of [sz, 12, 11, 10].filter(z => z <= sz)) for (const f of [0, 0.15, 0.3, 0.45, 0.6]) {
          if (t && g3libero(t, segs, [])) break;
          if (t) t.remove();
          const qx = x + (mx - x) * f, qy = y + (my - y) * f;
          t = g3txt(s, qx, qy + z * 0.36, String(k), C.testo, z, false, 700);
        }
        if (!g3libero(t, segs, [])) coperte++;
      });
      s.dataset.g3coperte = coperte;
      lett.innerHTML = `Poligono convesso con <b>${n}</b> lati. ` + (n === 3 ? `Dal vertice rosso non parte nessuna diagonale, perché il poligono è già un triangolo. ` : n === 4 ? `Dal vertice rosso parte 1 diagonale, che lo divide in <b>2</b> triangoli. ` : `Le diagonali che partono dal vertice rosso sono ${n - 3} e lo dividono in <b>${n - 2}</b> triangoli. `) +
        `Gli angoli dei triangoli formano, tutti insieme, gli angoli del poligono, quindi<br>somma degli angoli interni = (${n} − 2) · 180° = ${n - 2} · 180° = <b>${(n - 2) * 180}°</b>.`;
    }
    disegna();
  };

  /* ==== FINE CAPITOLO G3 ==== */
  /* ==== CAPITOLO G4 ==== */
  const g4n = (v, d) => { const k = Math.pow(10, d === undefined ? 1 : d); return String(Math.round(v * k) / k).replace(".", ",").replace("-", "−"); };
  const g4col = { k: "#2a2620", c1: "#c8373b", c2: "#1f4fa3", c3: "#1a7a50", c4: "#6b47b8", o: "#b4501a", g: "#8a8577" };
  const g4luce = { c1: "#f6d5d5", c2: "#dbe6f7", c3: "#d6ede0", c4: "#e6ddf6", o: "#fbe3cf", g: "#eeeae0" };
  /* trascinamento di un punto in un svg (mouse, dito e tastiera); mosso(x, y) riceve le coordinate del viewBox */
  function g4trascina(s, g, mosso, passoTastiera) {
    let attivo = false;
    const pt = e => { const p = s.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(s.getScreenCTM().inverse()); };
    g.addEventListener("pointerdown", e => { attivo = true; g.setPointerCapture(e.pointerId); e.preventDefault(); });
    g.addEventListener("pointermove", e => { if (!attivo) return; const p = pt(e); mosso(p.x, p.y, false); });
    const fine = () => { attivo = false; };
    g.addEventListener("pointerup", fine); g.addEventListener("pointercancel", fine);
    g.addEventListener("keydown", e => {
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (!d) return; e.preventDefault(); mosso(d[0] * passoTastiera, d[1] * passoTastiera, true);
    });
  }
  function g4maniglia(s, nome, col) {
    const g = S("g", { class: "g4-vertice", tabindex: 0, role: "button", "aria-label": "punto " + nome + ": trascinalo o usa le frecce" }, s);
    S("circle", { r: 15, fill: "transparent" }, g);
    S("circle", { r: 6.5, fill: "#fff", stroke: col || g4col.k, "stroke-width": 2.5, class: "g4-maniglia" }, g);
    return g;
  }

  /* G4-1 ─ Dimostrazioni e costruzioni passo passo (figura e passaggi da window.G4_PASSI, scritti da teoria_capG4.py).
     L'elenco dei passaggi è sempre tutto visibile. Prima di cominciare (passo 0) la figura è completa e i passaggi sono neri;
     poi il passaggio corrente è evidenziato, quelli fatti sono neri, quelli da fare grigi. I pulsanti stanno sopra l'elenco,
     quindi non si spostano. Nelle dimostrazioni il quadratino □ chiude l'ultima riga (D.fine è un'eventuale nota finale). */
  ANIM.g4_passi = function (el, stampa) {
    const D = (window.G4_PASSI || {})[el.dataset.chiave]; if (!D) return;
    const box = H("div", {}, el); box.innerHTML = D.svg;
    const s = box.querySelector("svg"); s.classList.add("g4-svg");
    const els = [...s.querySelectorAll("[data-p], [data-h]")], n = D.passi.length;
    function spessore(e, on) {
      const t = e.matches("line, polyline") ? [e] : [...e.querySelectorAll("line, polyline")];
      t.forEach(x => { if (!x.dataset.sw) x.dataset.sw = x.getAttribute("stroke-width") || "1"; x.setAttribute("stroke-width", on ? +x.dataset.sw * 1.7 : x.dataset.sw); });
    }
    const qd = '<span class="fine-dim" aria-label="fine della dimostrazione">□</span>';
    const dim = D.tipo === "dim";
    const ultimo = k => dim && !D.fine && k === n - 1;
    const voce = (p, k) => `<li${ultimo(k) ? ' class="g4-fine"' : ""}>${p[0]}${p[1] ? ` <span class="perche">${p[1]}</span>` : ""}${ultimo(k) ? qd : ""}</li>`;
    const corpo = D.passi.map(voce).join("");
    const nota = D.fine ? `<p class="g4-nota${dim ? " g4-fine" : ""}">${D.fine}${dim ? qd : ""}</p>` : "";
    if (stampa) { H("ol", { class: "g4-elenco" }, el, corpo); if (nota) H("div", {}, el, nota); return; }
    let i = 0;
    const com = H("div", { class: "comandi g4-comandi" }, el);
    const indietro = bottone(com, "◀ Passo precedente", () => { if (i > 0) { i--; mostra(); } }, true);
    const avanti = bottone(com, "Passo successivo ▶", () => { if (i < n) { i++; mostra(); } });
    const cont = H("span", { class: "g4-conta", "aria-live": "polite" }, com);
    const elenco = H("ol", { class: "g4-elenco" }, el, corpo);
    if (nota) H("div", {}, el, nota);
    const voci = [...elenco.children];
    function mostra() {
      els.forEach(e => {
        const p = +(e.dataset.p || 0), h = (e.dataset.h || "").split(" ").filter(Boolean).map(Number);
        e.style.visibility = i > 0 && p > i ? "hidden" : "";
        const on = i > 0 && h.includes(i); e.classList.toggle("on", on); spessore(e, on && !e.classList.contains("g4-sfondo"));
      });
      voci.forEach((v, k) => { v.classList.toggle("ora", k + 1 === i); v.classList.toggle("dafare", i > 0 && k + 1 > i); });
      if (i > 0) voci[i - 1].setAttribute("aria-current", "step"); voci.forEach((v, k) => { if (k + 1 !== i) v.removeAttribute("aria-current"); });
      cont.textContent = `Passaggio ${i} di ${n}`;
      indietro.disabled = i === 0; avanti.disabled = i === n;
      indietro.style.opacity = indietro.disabled ? .5 : 1; avanti.style.opacity = avanti.disabled ? .5 : 1;
    }
    mostra();
  };

  /* G4-2 ─ Che quadrilatero è? Vertici trascinabili sulla griglia e diagramma delle famiglie */
  ANIM.g4_famiglie = function (el, stampa) {
    const PR = { parallelogramma: [[1, 1], [6, 1], [8, 5], [3, 5]], rettangolo: [[1, 1], [8, 1], [8, 5], [1, 5]], rombo: [[1, 3], [4, 1], [7, 3], [4, 5]],
      quadrato: [[2, 1], [6, 1], [6, 5], [2, 5]], "trapezio isoscele": [[1, 1], [9, 1], [7, 5], [3, 5]], qualsiasi: [[1, 1], [7, 2], [8, 5], [2, 6]] };
    let V = PR.parallelogramma.map(p => p.slice());
    const NX = 10, NY = 6, L = 34, O = 22, X = x => O + x * L, Y = y => O + (NY - y) * L;
    const box = H("div", {}, el);
    const s = svg(box, NX * L + 2 * O, NY * L + 2 * O); s.classList.add("g4-svg"); s.setAttribute("data-d", "anim-g4-famiglie");
    for (let x = 0; x <= NX; x++) for (let y = 0; y <= NY; y++) S("circle", { cx: X(x), cy: Y(y), r: 1.6, fill: "#c9c2b2" }, s);
    const poli = S("polygon", { fill: g4luce.c2, "fill-opacity": .6, stroke: "none" }, s);
    const diag = [0, 1].map(() => S("line", { stroke: g4col.g, "stroke-width": 1.4, "stroke-dasharray": "5 4" }, s));
    const lati = [0, 1, 2, 3].map(() => S("line", { "stroke-width": 3, "stroke-linecap": "round" }, s));
    const nomi = "ABCD".split("").map(t => S("text", { "font-size": 16, "font-family": "serif", "text-anchor": "middle", fill: g4col.k }, s, t));
    const man = "ABCD".split("").map((t, k) => g4maniglia(s, t));
    const lett = H("div", { class: "lettura" }, el);
    const d = H("div", {}, el);
    const sd = svg(d, 520, 240); sd.classList.add("g4-svg"); sd.setAttribute("data-d", "anim-g4-famiglie-diagramma"); sd.style.maxWidth = "420px";
    const z = {};
    S("rect", { x: 4, y: 4, width: 512, height: 232, rx: 10, fill: "#faf7f0", stroke: g4col.k, "stroke-width": 1.6 }, sd);
    z.trapezio = S("ellipse", { cx: 88, cy: 140, rx: 70, ry: 52, fill: g4luce.o, stroke: g4col.o, "stroke-width": 1.8 }, sd);
    z.parallelogramma = S("rect", { x: 176, y: 34, width: 330, height: 192, rx: 40, fill: g4luce.c2, stroke: g4col.c2, "stroke-width": 1.8 }, sd);
    z.rettangolo = S("ellipse", { cx: 300, cy: 148, rx: 92, ry: 58, fill: g4luce.c1, "fill-opacity": .75, stroke: g4col.c1, "stroke-width": 1.8 }, sd);
    z.rombo = S("ellipse", { cx: 398, cy: 148, rx: 92, ry: 58, fill: g4luce.c4, "fill-opacity": .75, stroke: g4col.c4, "stroke-width": 1.8 }, sd);
    [["quadrilateri", 18, 26, g4col.k, "start"], ["trapezi", 88, 128, g4col.o], ["parallelogrammi", 341, 58, g4col.c2], ["rettangoli", 262, 153, g4col.c1], ["rombi", 440, 153, g4col.c4], ["quadrati", 349, 153, g4col.c3]]
      .forEach(([t, x, y, c, a]) => S("text", { x, y, "font-size": t === "quadrati" ? 14 : 16, "font-family": "serif", fill: c, "text-anchor": a || "middle", "font-weight": 700 }, sd, t));
    const stella = S("circle", { r: 9, fill: "#f2b705", stroke: g4col.k, "stroke-width": 1.5 }, sd);
    const POS = { qualsiasi: [470, 19], trapezio: [88, 160], parallelogramma: [205, 100], rettangolo: [252, 172], rombo: [446, 172], quadrato: [349, 172] };
    const sub2 = (a, b) => [a[0] - b[0], a[1] - b[1]], cr = (a, b) => a[0] * b[1] - a[1] * b[0], dot = (a, b) => a[0] * b[0] + a[1] * b[1], q = a => dot(a, a);
    function tipo() {
      const [A, B, C, D] = V, ab = sub2(B, A), bc = sub2(C, B), cd = sub2(D, C), da = sub2(A, D);
      const c = [cr(ab, bc), cr(bc, cd), cr(cd, da), cr(da, ab)];
      if (!(c.every(x => x > 0) || c.every(x => x < 0))) return ["nessuno", "ABCD non è un quadrilatero convesso (oppure tre vertici sono allineati). Sposta un vertice."];
      const p1 = cr(ab, cd) === 0, p2 = cr(bc, da) === 0;
      if (p1 && p2) {
        const ret = dot(ab, bc) === 0, rom = q(ab) === q(bc);
        if (ret && rom) return ["quadrato", "ABCD è un <b>quadrato</b>, cioè un parallelogramma con gli angoli retti e i lati congruenti. È anche rettangolo e rombo."];
        if (ret) return ["rettangolo", "ABCD è un <b>rettangolo</b>, cioè un parallelogramma con gli angoli retti. I lati consecutivi non sono congruenti, quindi non è un quadrato."];
        if (rom) return ["rombo", "ABCD è un <b>rombo</b>, cioè un parallelogramma con i quattro lati congruenti. Gli angoli non sono retti, quindi non è un quadrato."];
        return ["parallelogramma", "ABCD è un <b>parallelogramma</b>, perché AB ∥ DC e AD ∥ BC. Non ha angoli retti e i lati consecutivi non sono congruenti."];
      }
      if (p1 || p2) {
        const [l1, l2] = p1 ? [bc, da] : [ab, cd], base = p1 ? ab : bc;
        const iso = q(l1) === q(l2), ret = dot(l1, base) === 0 || dot(l2, base) === 0;
        return ["trapezio", `ABCD è un <b>trapezio${iso ? " isoscele" : ret ? " rettangolo" : ""}</b>, perché ha due soli lati paralleli, ${p1 ? "AB ∥ DC" : "AD ∥ BC"}.`];
      }
      return ["qualsiasi", "ABCD è un <b>quadrilatero</b> senza lati paralleli."];
    }
    function ang(k) { const P = V[k], A = V[(k + 3) % 4], B = V[(k + 1) % 4], a = sub2(A, P), b = sub2(B, P);
      return Math.acos(dot(a, b) / Math.sqrt(q(a) * q(b))) * 180 / Math.PI; }
    function disegna() {
      const P = V.map(([x, y]) => [X(x), Y(y)]), [t, txt] = tipo();
      poli.setAttribute("points", P.map(p => p.join(",")).join(" "));
      poli.setAttribute("fill", t === "trapezio" ? g4luce.o : t === "qualsiasi" || t === "nessuno" ? "#ece6d8" : g4luce.c2);
      [[0, 2], [1, 3]].forEach(([a, b], k) => { diag[k].setAttribute("x1", P[a][0]); diag[k].setAttribute("y1", P[a][1]); diag[k].setAttribute("x2", P[b][0]); diag[k].setAttribute("y2", P[b][1]); });
      lati.forEach((l, k) => { const a = P[k], b = P[(k + 1) % 4]; l.setAttribute("x1", a[0]); l.setAttribute("y1", a[1]); l.setAttribute("x2", b[0]); l.setAttribute("y2", b[1]);
        l.setAttribute("stroke", k % 2 ? g4col.c2 : g4col.c1); });
      const cx = P.reduce((a, p) => a + p[0], 0) / 4, cy = P.reduce((a, p) => a + p[1], 0) / 4;
      nomi.forEach((e, k) => { const dx = P[k][0] - cx, dy = P[k][1] - cy, l = Math.hypot(dx, dy) || 1; e.setAttribute("x", P[k][0] + dx / l * 20); e.setAttribute("y", P[k][1] + dy / l * 20 + 5); });
      man.forEach((g, k) => g.setAttribute("transform", `translate(${P[k][0]} ${P[k][1]})`));
      Object.entries(z).forEach(([k, e]) => e.setAttribute("stroke-width", (t === k || (k === "parallelogramma" && ["rettangolo", "rombo", "quadrato"].includes(t)) || ((k === "rettangolo" || k === "rombo") && t === "quadrato")) ? 4 : 1.8));
      const ps = POS[t] || POS.qualsiasi; stella.setAttribute("cx", ps[0]); stella.setAttribute("cy", ps[1]); stella.style.visibility = t === "nessuno" ? "hidden" : "";
      const lat = V.map((p, k) => Math.sqrt(q(sub2(V[(k + 1) % 4], p))));
      lett.innerHTML = txt + (t === "nessuno" ? "" : `<br>Lati AB = ${g4n(lat[0])}, BC = ${g4n(lat[1])}, CD = ${g4n(lat[2])}, DA = ${g4n(lat[3])} (quadretti) &emsp; angoli ∠A = ${g4n(ang(0), 0)}°, ∠B = ${g4n(ang(1), 0)}°, ∠C = ${g4n(ang(2), 0)}°, ∠D = ${g4n(ang(3), 0)}°.`);
    }
    man.forEach((g, k) => g4trascina(s, g, (x, y, tast) => {
      let nx, ny;
      if (tast) { nx = V[k][0] + x; ny = V[k][1] - y; } else { nx = Math.round((x - O) / L); ny = NY - Math.round((y - O) / L); }
      nx = Math.max(0, Math.min(NX, nx)); ny = Math.max(0, Math.min(NY, ny));
      if (V.some((p, j) => j !== k && p[0] === nx && p[1] === ny)) return;
      if (nx !== V[k][0] || ny !== V[k][1]) { V[k] = [nx, ny]; disegna(); }
    }, 1));
    if (!stampa) {
      const com = H("div", { class: "comandi g4-pulsanti" }, el);
      Object.keys(PR).forEach(k => bottone(com, k, () => { V = PR[k].map(p => p.slice()); disegna(); }, true));
    }
    disegna();
  };

  /* G4-3 ─ Teorema del fascio: la trasversale si sposta, i segmenti restano congruenti */
  ANIM.g4_fascio = function (el, stampa) {
    const W = 460, Hh = 300, YS = [60, 120, 180, 240], U = 40;
    let P = [330, 22], Q = [420, 278];
    const T0 = [[70, 22], [120, 278]];
    const box = H("div", {}, el); const s = svg(box, W, Hh); s.classList.add("g4-svg"); s.setAttribute("data-d", "anim-g4-fascio");
    YS.forEach((y, k) => { S("line", { x1: 10, y1: y, x2: W - 10, y2: y, stroke: g4col.c2, "stroke-width": 1.8 }, s); S("text", { x: W - 8, y: y - 6, "font-size": 15, "font-style": "italic", "font-family": "serif", "text-anchor": "end", fill: g4col.c2 }, s, "abcd"[k]); });
    const inter = (A, B, y) => [A[0] + (B[0] - A[0]) * (y - A[1]) / (B[1] - A[1]), y];
    const t0 = S("line", { x1: T0[0][0], y1: T0[0][1], x2: T0[1][0], y2: T0[1][1], stroke: g4col.k, "stroke-width": 2 }, s);
    S("text", { x: T0[0][0] - 6, y: T0[0][1] + 12, "font-size": 15, "font-style": "italic", "font-family": "serif", "text-anchor": "end" }, s, "t");
    const tt = S("line", { stroke: g4col.c1, "stroke-width": 2.4 }, s);
    const etT = S("text", { "font-size": 15, "font-style": "italic", "font-family": "serif", fill: g4col.c1 }, s, "t′");
    const g0 = S("g", {}, s), g1 = S("g", {}, s);
    function tacche(g, pts, col) {
      g.innerHTML = "";
      for (let k = 0; k < 3; k++) { const a = pts[k], b = pts[k + 1], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
        S("line", { x1: m[0] - u[1] * 7, y1: m[1] + u[0] * 7, x2: m[0] + u[1] * 7, y2: m[1] - u[0] * 7, stroke: col, "stroke-width": 2 }, g);
        pts.forEach(p => S("circle", { cx: p[0], cy: p[1], r: 3, fill: col }, g)); }
    }
    tacche(g0, YS.map(y => inter(T0[0], T0[1], y)), g4col.k);
    const mP = g4maniglia(s, "superiore della trasversale", g4col.c1), mQ = g4maniglia(s, "inferiore della trasversale", g4col.c1);
    const lett = H("div", { class: "lettura" }, el);
    function disegna() {
      tt.setAttribute("x1", P[0]); tt.setAttribute("y1", P[1]); tt.setAttribute("x2", Q[0]); tt.setAttribute("y2", Q[1]);
      etT.setAttribute("x", P[0] + 8); etT.setAttribute("y", P[1] + 12);
      const pts = YS.map(y => inter(P, Q, y)); tacche(g1, pts, g4col.c1);
      mP.setAttribute("transform", `translate(${P[0]} ${P[1]})`); mQ.setAttribute("transform", `translate(${Q[0]} ${Q[1]})`);
      const l = pts.slice(1).map((p, k) => Math.hypot(p[0] - pts[k][0], p[1] - pts[k][1]) / U);
      const l0 = Math.hypot(T0[1][0] - T0[0][0], T0[1][1] - T0[0][1]) * 60 / 256 / U;
      lett.innerHTML = `Su <i>t</i> i tre segmenti misurano ${g4n(l0)} cm ciascuno. Su <i>t</i>′ misurano <b>${l.map(x => g4n(x)).join(" cm, ")} cm</b>. ` +
        "In generale sono diversi da quelli di <i>t</i>, ma sono sempre congruenti fra loro. Trascina gli estremi rossi di <i>t</i>′.";
    }
    g4trascina(s, mP, (x, y, tast) => { P = [Math.max(150, Math.min(W - 20, tast ? P[0] + x : x)), 22]; disegna(); }, 6);
    g4trascina(s, mQ, (x, y, tast) => { Q = [Math.max(150, Math.min(W - 20, tast ? Q[0] + x : x)), 278]; disegna(); }, 6);
    disegna();
  };

  /* G4-4 ─ Teorema del punto medio nel triangolo e nel trapezio */
  ANIM.g4_puntomedio = function (el, stampa) {
    const W = 460, Hh = 290, U = 40;
    let modo = "triangolo";
    let T = { A: [150, 40], B: [50, 250], C: [400, 250] }, Z = { A: [40, 250], B: [420, 250], C: [310, 80], D: [140, 80] };
    const box = H("div", {}, el); const s = svg(box, W, Hh); s.classList.add("g4-svg"); s.setAttribute("data-d", "anim-g4-puntomedio");
    const fondo = S("polygon", { fill: g4luce.c2, "fill-opacity": .6, stroke: g4col.k, "stroke-width": 2.2, "stroke-linejoin": "round" }, s);
    const base = S("line", { stroke: g4col.c2, "stroke-width": 3.2 }, s), base2 = S("line", { stroke: g4col.c2, "stroke-width": 3.2 }, s);
    const mn = S("line", { stroke: g4col.c1, "stroke-width": 3.2 }, s);
    const segni = S("g", {}, s);
    const et = {}; ["A", "B", "C", "D", "M", "N"].forEach(n => et[n] = S("text", { "font-size": 16, "font-family": "serif", "text-anchor": "middle", fill: n === "M" || n === "N" ? g4col.c1 : g4col.k }, s, n));
    const man = {}; ["A", "B", "C", "D"].forEach(n => man[n] = g4maniglia(s, n));
    const lett = H("div", { class: "lettura" }, el);
    const med = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], lun = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]) / U;
    function tacca(g, a, b, n) { const m = med(a, b), l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
      for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 5, c = [m[0] + u[0] * o, m[1] + u[1] * o];
        S("line", { x1: c[0] - u[1] * 7, y1: c[1] + u[0] * 7, x2: c[0] + u[1] * 7, y2: c[1] - u[0] * 7, stroke: g4col.k, "stroke-width": 2 }, g); } }
    function lab(n, p, c) { const dx = p[0] - c[0], dy = p[1] - c[1], l = Math.hypot(dx, dy) || 1; et[n].setAttribute("x", p[0] + dx / l * 20); et[n].setAttribute("y", p[1] + dy / l * 20 + 5); }
    const linea = (e, a, b) => { e.setAttribute("x1", a[0]); e.setAttribute("y1", a[1]); e.setAttribute("x2", b[0]); e.setAttribute("y2", b[1]); };
    function disegna() {
      segni.innerHTML = "";
      if (modo === "triangolo") {
        const { A, B, C } = T, M = med(A, B), N = med(A, C), c = med(med(A, B), C);
        fondo.setAttribute("points", [A, B, C].map(p => p.join(",")).join(" "));
        linea(base, B, C); base2.style.display = "none"; linea(mn, M, N);
        tacca(segni, A, M, 1); tacca(segni, M, B, 1); tacca(segni, A, N, 2); tacca(segni, N, C, 2);
        [["A", A], ["B", B], ["C", C], ["M", M], ["N", N]].forEach(([n, p]) => lab(n, p, c)); et.D.style.display = "none"; man.D.style.display = "none";
        ["A", "B", "C"].forEach(n => man[n].setAttribute("transform", `translate(${T[n][0]} ${T[n][1]})`));
        const a1 = Math.atan2(N[1] - M[1], N[0] - M[0]) * 180 / Math.PI, a2 = Math.atan2(C[1] - B[1], C[0] - B[0]) * 180 / Math.PI;
        lett.innerHTML = `MN = <b>${g4n(lun(M, N), 2)}</b> cm &emsp; BC = <b>${g4n(lun(B, C), 2)}</b> cm &emsp; MN : BC = <b>${g4n(lun(M, N) / lun(B, C), 2)}</b><br>` +
          `Inclinazione di MN ${g4n(-a1, 0)}°, di BC ${g4n(-a2, 0)}°. Sono uguali, quindi MN ∥ BC. Trascina i vertici del triangolo.`;
      } else {
        const { A, B, C, D } = Z, M = med(A, D), N = med(B, C), c = med(med(A, B), med(C, D));
        fondo.setAttribute("points", [A, B, C, D].map(p => p.join(",")).join(" "));
        linea(base, A, B); base2.style.display = ""; linea(base2, D, C); linea(mn, M, N);
        tacca(segni, A, M, 1); tacca(segni, M, D, 1); tacca(segni, B, N, 2); tacca(segni, N, C, 2);
        [["A", A], ["B", B], ["C", C], ["D", D], ["M", M], ["N", N]].forEach(([n, p]) => lab(n, p, c)); et.D.style.display = ""; man.D.style.display = "";
        ["A", "B", "C", "D"].forEach(n => man[n].setAttribute("transform", `translate(${Z[n][0]} ${Z[n][1]})`));
        lett.innerHTML = `AB = <b>${g4n(lun(A, B), 2)}</b> cm &emsp; DC = <b>${g4n(lun(D, C), 2)}</b> cm &emsp; MN = <b>${g4n(lun(M, N), 2)}</b> cm<br>` +
          `(AB + DC) : 2 = <b>${g4n((lun(A, B) + lun(D, C)) / 2, 2)}</b> cm. Trascina i vertici: le basi restano parallele e MN è sempre la semisomma delle basi.`;
      }
    }
    const lim = (v, a, b) => Math.max(a, Math.min(b, v));
    ["A", "B", "C", "D"].forEach(n => g4trascina(s, man[n], (x, y, tast) => {
      if (modo === "triangolo") {
        const p = tast ? [T[n][0] + x, T[n][1] + y] : [x, y]; const np = [lim(p[0], 15, W - 15), lim(p[1], 15, Hh - 15)];
        const o = ["A", "B", "C"].filter(k => k !== n).map(k => T[k]);
        const area = Math.abs((o[0][0] - np[0]) * (o[1][1] - np[1]) - (o[1][0] - np[0]) * (o[0][1] - np[1]));
        if (area > 3000) { T[n] = np; disegna(); }
      } else {
        const p = tast ? [Z[n][0] + x, Z[n][1] + y] : [x, y];
        if (n === "A") Z.A = [lim(p[0], 15, Z.B[0] - 60), Z.A[1]];
        if (n === "B") Z.B = [lim(p[0], Z.A[0] + 60, W - 15), Z.B[1]];
        if (n === "D") { const yy = lim(p[1], 25, Z.A[1] - 60); Z.D = [lim(p[0], 15, Z.C[0] - 40), yy]; Z.C = [Z.C[0], yy]; }
        if (n === "C") { const yy = lim(p[1], 25, Z.A[1] - 60); Z.C = [lim(p[0], Z.D[0] + 40, W - 15), yy]; Z.D = [Z.D[0], yy]; }
        disegna();
      }
    }, 6));
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      const b = bottone(com, "passa al trapezio", () => { modo = modo === "triangolo" ? "trapezio" : "triangolo"; b.textContent = modo === "triangolo" ? "passa al trapezio" : "torna al triangolo"; disegna(); }, true);
    }
    disegna();
  };
  /* ==== FINE CAPITOLO G4 ==== */
  /* ==== CAPITOLO 12 ==== */
  /* c12 ─ utilità comuni alle animazioni del capitolo 12 */
  const n12 = v => (v < 0 ? "−" + (-v) : String(v));
  const fr12 = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = mcd(Math.abs(p), q) || 1; p /= g; q /= g; return q === 1 ? n12(p) : (p < 0 ? "−" : "") + `<span class="fr"><span>${Math.abs(p)}</span><span>${q}</span></span>`; };
  const lin12 = (a, b, c) => { let t = ""; const m = (k, v) => k === 0 ? "" : (k === 1 ? "" : k === -1 ? "−" : n12(k)) + `<i>${v}</i>`;
    if (a) t = m(a, "x"); if (b) t += t ? (b < 0 ? " − " : " + ") + m(Math.abs(b), "y") : m(b, "y"); if (!t) t = "0"; return t + " = " + n12(c); };
  const graffa12 = (r1, r2) => `<span class="sistema"><span class="graffa"></span><span class="righe"><span>${r1}</span><span>${r2}</span></span></span>`;

  /* c12-1 ─ Due rette, un sistema: coefficienti con i cursori, punto di incontro, parallele o coincidenti, rapporti */
  ANIM.rette12 = function (el, stampa) {
    let a = 1, b = 1, c = 4, a2 = 1, b2 = -1, c2 = 2;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const sc = H("div", { class: "c12-scelte" }, el);
    [["incidenti", [1, 1, 4, 1, -1, 2]], ["parallele", [1, -2, 1, 2, -4, 6]], ["coincidenti", [2, -1, 4, 4, -2, 8]]].forEach(([t, v]) =>
      bottone(sc, t, () => { [a, b, c, a2, b2, c2] = v; sincro(); disegna(); }, true));
    const cs = [];
    [["a", -4, 4], ["b", -4, 4], ["c", -8, 8], ["a′", -4, 4], ["b′", -4, 4], ["c′", -8, 8]].forEach(([t, mi, ma], k) =>
      cs.push(cursore(com, t, mi, ma, [a, b, c, a2, b2, c2][k], v => { [a, b, c, a2, b2, c2] = Object.assign([a, b, c, a2, b2, c2], { [k]: v }); disegna(); })));
    function sincro() { [a, b, c, a2, b2, c2].forEach((v, k) => { cs[k].value = v; cs[k].nextSibling.textContent = v; }); }
    function disegna() {
      box.innerHTML = ""; const W = 360, Hh = 300, s = svg(box, W, Hh); s.setAttribute("class", "c12-svg"); s.style.maxWidth = "380px";
      const u = 24, cx = W / 2, cy = Hh / 2, X = x => cx + x * u, Y = y => cy - y * u;
      for (let k = -7; k <= 7; k++) S("line", { x1: X(k), y1: 0, x2: X(k), y2: Hh, stroke: "#eef1f6" }, s);
      for (let k = -6; k <= 6; k++) S("line", { x1: 0, y1: Y(k), x2: W, y2: Y(k), stroke: "#eef1f6" }, s);
      S("line", { x1: 0, y1: cy, x2: W, y2: cy, stroke: C.testo, "stroke-width": 1.3 }, s); S("line", { x1: cx, y1: 0, x2: cx, y2: Hh, stroke: C.testo, "stroke-width": 1.3 }, s);
      [-6, -4, -2, 2, 4, 6].forEach(k => { S("text", { x: X(k), y: cy + 14, "font-size": 10, "text-anchor": "middle", fill: C.grigio }, s, n12(k)); S("text", { x: cx - 5, y: Y(k) + 4, "font-size": 10, "text-anchor": "end", fill: C.grigio }, s, n12(k)); });
      const retta = (p, q, r, col, w) => { if (p === 0 && q === 0) return;
        if (q !== 0) S("line", { x1: X(-8), y1: Y((r - p * -8) / q), x2: X(8), y2: Y((r - p * 8) / q), stroke: col, "stroke-width": w }, s);
        else S("line", { x1: X(r / p), y1: 0, x2: X(r / p), y2: Hh, stroke: col, "stroke-width": w }, s); };
      const D = a * b2 - a2 * b, Dx = c * b2 - c2 * b, Dy = a * c2 - a2 * c;
      const coinc = D === 0 && Dx === 0 && Dy === 0;
      retta(a2, b2, c2, C.arancio, coinc ? 7 : 2.6); retta(a, b, c, C.blu, 2.6);
      let t = graffa12(lin12(a, b, c), lin12(a2, b2, c2)) + " &emsp; ";
      if ((a === 0 && b === 0) || (a2 === 0 && b2 === 0)) { lett.innerHTML = t + "Un'equazione non ha incognite: scegli coefficienti di <i>x</i> e <i>y</i> non entrambi nulli."; return; }
      if (D !== 0) {
        const xs = Dx / D, ys = Dy / D;
        if (Math.abs(xs) < 7.5 && Math.abs(ys) < 6.2) S("circle", { cx: X(xs), cy: Y(ys), r: 6, fill: C.rosso }, s);
        t += `<i>ab</i>′ − <i>a</i>′<i>b</i> = ${n12(D)} ≠ 0, i coefficienti di <i>x</i> e di <i>y</i> non sono proporzionali. Le rette sono <b>incidenti</b>: il sistema è <b>determinato</b>, <i>S</i> = {(${fr12(Dx, D)}; ${fr12(Dy, D)})}.`;
      } else if (!coinc) t += `<i>ab</i>′ − <i>a</i>′<i>b</i> = 0, quindi i coefficienti di <i>x</i> e di <i>y</i> sono proporzionali, ma i termini noti no. Le rette sono <b>parallele</b> e distinte: il sistema è <b>impossibile</b>, <i>S</i> = ∅.`;
      else t += `<i>ab</i>′ − <i>a</i>′<i>b</i> = 0 e anche i termini noti sono nella stessa proporzione dei coefficienti. Le rette <b>coincidono</b>: il sistema è <b>indeterminato</b>.`;
      lett.innerHTML = t;
    }
    disegna();
  };

  /* c12-2 ─ Il metodo di riduzione: si sceglie per quanto moltiplicare le equazioni, poi si sommano o si sottraggono */
  ANIM.riduzione12 = function (el, stampa) {
    const SIS = [[2, 3, 8, 1, -1, -1], [3, 2, 4, 2, -5, 9], [5, 3, 2, 2, 3, -1], [4, -3, 5, 6, 5, 17], [3, 2, 1, 4, 3, 3]];
    let is = 0, m1 = 1, m2 = 1, esito = "";
    const box = H("div", { class: "c12-formula" }, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const c1 = cursore(com, "moltiplica la 1ª per", -6, 6, 1, v => { if (v === 0) { v = 1; c1.value = 1; c1.nextSibling.textContent = 1; } m1 = v; esito = ""; disegna(); });
    const c2 = cursore(com, "moltiplica la 2ª per", -6, 6, 1, v => { if (v === 0) { v = 1; c2.value = 1; c2.nextSibling.textContent = 1; } m2 = v; esito = ""; disegna(); });
    const sc = H("div", { class: "c12-scelte" }, el);
    bottone(sc, "somma membro a membro", () => { esito = "+"; disegna(); });
    bottone(sc, "sottrai membro a membro", () => { esito = "−"; disegna(); });
    bottone(sc, "altro sistema", () => { is = (is + 1) % SIS.length; m1 = m2 = 1; c1.value = c2.value = 1; c1.nextSibling.textContent = c2.nextSibling.textContent = 1; esito = ""; disegna(); }, true);
    function disegna() {
      const [a, b, c, a2, b2, c2] = SIS[is];
      const A = [a * m1, b * m1, c * m1], B = [a2 * m2, b2 * m2, c2 * m2];
      let h = graffa12(lin12(a, b, c), lin12(a2, b2, c2)) + " &emsp; → &emsp; " + graffa12(lin12(...A), lin12(...B));
      let t = "Scegli i moltiplicatori (lo 0 non è permesso) in modo che i coefficienti di <i>x</i> o di <i>y</i> diventino opposti o uguali.";
      if (esito) {
        const s = esito === "+" ? 1 : -1, R = [A[0] + s * B[0], A[1] + s * B[1], A[2] + s * B[2]];
        h += `<br>${esito === "+" ? "somma" : "differenza"} &emsp; <b>${lin12(...R)}</b>`;
        if (R[0] === 0 && R[1] !== 0) t = `<b style="color:#1a7a50">Ottimo, <i>x</i> è sparita.</b> Da ${lin12(...R)} si ricava <i>y</i> = ${fr12(R[2], R[1])}.`;
        else if (R[1] === 0 && R[0] !== 0) t = `<b style="color:#1a7a50">Ottimo, <i>y</i> è sparita.</b> Da ${lin12(...R)} si ricava <i>x</i> = ${fr12(R[2], R[0])}.`;
        else t = "Nessuna incognita è sparita: i coefficienti non erano opposti (per la somma) o uguali (per la differenza). Prova altri moltiplicatori.";
      }
      box.innerHTML = h; lett.innerHTML = t;
    }
    disegna();
  };

  /* c12-3 ─ I tre determinanti di Cramer: colonna dei termini noti al posto di quella di x o di y */
  ANIM.cramer12 = function (el, stampa) {
    let v = [4, -3, 5, 6, 5, 17], vista = "D";
    const box = H("div", { class: "c12-formula" }, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    ["a", "b", "c", "a′", "b′", "c′"].forEach((t, k) => cursore(com, t, -9, 9, v[k], x => { v[k] = x; disegna(); }));
    const sc = H("div", { class: "c12-scelte" }, el);
    ["D", "Dx", "Dy"].forEach(k => bottone(sc, k === "D" ? "D" : "D" + k[1], () => { vista = k; disegna(); }, k !== "D"));
    const cel = (x, col) => `<span style="color:${col};font-weight:${col === C.testo ? 400 : 700}">${n12(x)}</span>`;
    const det = M => `<span class="gp gb c12-det"><span class="gpL"></span><span class="gpC"><span class="c12-mat c12-n2">${M.map(r => r.join("")).join("")}</span></span><span class="gpR"></span></span>`;
    function disegna() {
      const [a, b, c, a2, b2, c2] = v, D = a * b2 - a2 * b, Dx = c * b2 - c2 * b, Dy = a * c2 - a2 * c;
      const nero = C.testo, ver = C.verde;
      let M, val, nome, spieg;
      if (vista === "D") { M = [[cel(a, C.blu), cel(b, C.arancio)], [cel(a2, C.blu), cel(b2, C.arancio)]]; val = D; nome = "<i>D</i>"; spieg = "colonna dei coefficienti di <i>x</i> (blu) e di <i>y</i> (arancione)"; }
      else if (vista === "Dx") { M = [[cel(c, ver), cel(b, C.arancio)], [cel(c2, ver), cel(b2, C.arancio)]]; val = Dx; nome = "<i>D</i><sub>x</sub>"; spieg = "i termini noti (verde) prendono il posto della colonna di <i>x</i>"; }
      else { M = [[cel(a, C.blu), cel(c, ver)], [cel(a2, C.blu), cel(c2, ver)]]; val = Dy; nome = "<i>D</i><sub>y</sub>"; spieg = "i termini noti (verde) prendono il posto della colonna di <i>y</i>"; }
      const e = vista === "D" ? [a, b2, b, a2] : vista === "Dx" ? [c, b2, b, c2] : [a, c2, c, a2];
      const P = x => (x < 0 ? `(${n12(x)})` : n12(x));
      box.innerHTML = graffa12(lin12(a, b, c), lin12(a2, b2, c2)) + " &emsp; " + nome + " = " + det(M) + ` = ${P(e[0])} · ${P(e[1])} − ${P(e[2])} · ${P(e[3])} = <b>${n12(val)}</b>`;
      let t = spieg + ". ";
      if (D !== 0) t += `Poiché <i>D</i> ≠ 0, <i>x</i> = ${fr12(Dx, D)} e <i>y</i> = ${fr12(Dy, D)}.`;
      else if (Dx !== 0 || Dy !== 0) t += "<i>D</i> = 0 e almeno uno fra <i>D</i><sub>x</sub> e <i>D</i><sub>y</sub> non è 0, quindi il sistema è impossibile.";
      else t += "<i>D</i> = <i>D</i><sub>x</sub> = <i>D</i><sub>y</sub> = 0, quindi il sistema è indeterminato (se i coefficienti non sono tutti nulli).";
      lett.innerHTML = t;
    }
    disegna();
  };

  /* c12-4 ─ Teste e zampe: fagiani e conigli nella gabbia, si cambia il numero di conigli fino a contare le zampe giuste */
  ANIM.fagiani12 = function (el, stampa) {
    let T = 35, Z = 94, k = 0;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const ck = cursore(com, "conigli", 0, T, k, v => { k = v; disegna(); });
    cursore(com, "teste", 10, 40, T, v => { T = v; ck.max = T; if (k > T) { k = T; ck.value = T; ck.nextSibling.textContent = T; } disegna(); });
    const cz = cursore(com, "zampe", 20, 160, Z, v => { Z = v; disegna(); }); cz.step = 2;
    function disegna() {
      box.innerHTML = ""; const W = 560, Hh = 170, s = svg(box, W, Hh); s.setAttribute("class", "c12-svg");
      const f = T - k, z = 2 * f + 4 * k;
      for (let i = 0; i < T; i++) {
        const x = 22 + (i % 20) * 26, y = 30 + Math.floor(i / 20) * 64, con = i < k;
        if (con) { S("ellipse", { cx: x, cy: y + 8, rx: 10, ry: 8, fill: "#d9d2c3", stroke: C.testo, "stroke-width": 1 }, s);
          S("ellipse", { cx: x - 4, cy: y - 6, rx: 2.5, ry: 8, fill: "#d9d2c3", stroke: C.testo, "stroke-width": 1 }, s); S("ellipse", { cx: x + 4, cy: y - 6, rx: 2.5, ry: 8, fill: "#d9d2c3", stroke: C.testo, "stroke-width": 1 }, s);
          [-7, -3, 3, 7].forEach(d => S("line", { x1: x + d, y1: y + 14, x2: x + d, y2: y + 22, stroke: C.blu, "stroke-width": 2 }, s)); }
        else { S("ellipse", { cx: x, cy: y + 8, rx: 10, ry: 7, fill: "#c8621f", stroke: C.testo, "stroke-width": 1 }, s);
          S("circle", { cx: x + 8, cy: y - 2, r: 4, fill: "#2a7a52" }, s); S("path", { d: `M${x - 10} ${y + 6} l-8 -8`, stroke: "#8a5a2b", "stroke-width": 2 }, s);
          [-3, 3].forEach(d => S("line", { x1: x + d, y1: y + 14, x2: x + d, y2: y + 22, stroke: C.arancio, "stroke-width": 2 }, s)); }
      }
      S("text", { x: W / 2, y: Hh - 8, "font-size": 14, "text-anchor": "middle", fill: z === Z ? C.verde : C.testo, "font-weight": 700 }, s, `${f} fagiani e ${k} conigli → ${T} teste, ${z} zampe`);
      let t = graffa12(`<i>x</i> + <i>y</i> = ${T}`, `2<i>x</i> + 4<i>y</i> = ${Z}`) + " &emsp; ";
      if (z === Z) t += `<b style="color:#1a7a50">Giusto, ${f} fagiani e ${k} conigli.</b> Con il metodo di Maestro Sun ${Z} : 2 = ${Z / 2} e ${Z / 2} − ${T} = ${Z / 2 - T} conigli.`;
      else if (Z % 2 || Z < 2 * T || Z > 4 * T) t += "Con questi dati il problema non ha soluzione con numeri naturali: le zampe devono essere pari e comprese fra 2 e 4 volte le teste.";
      else t += (Z > z ? `Mancano ${Z - z} zampe.` : `Ci sono ${z - Z} zampe di troppo.`) + " Ogni coniglio al posto di un fagiano aggiunge 2 zampe.";
      lett.innerHTML = t;
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 12 ==== */
  /* ==== CAPITOLO 13 ==== */
  /* radicale scritto come nel testo (classi c13-… di stile.css) */
  const rq13 = (ind, x) => ind && ind !== 2 && ind !== "2"
    ? `<span class="c13-rq c13-n"><span class="c13-ri">${ind}</span><span class="c13-rs"></span><span class="c13-rv">${x}</span></span>`
    : `<span class="c13-rq"><span class="c13-rs"></span><span class="c13-rv">${x}</span></span>`;
  const num13 = (v, c) => { const t = v.toFixed(c === undefined ? 3 : c).replace(".", ","); return v < 0 ? "−" + t.slice(1) : t; };

  /* 60 ─ Il lato del quadrato e lo spigolo del cubo: radice quadrata e cubica sulla retta */
  ANIM.radice13 = function (el, stampa) {
    let modo = "q", a = 20;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const r = cursore(com, "area o volume", 1, 64, a, v => { a = v; disegna(); });
    bottone(com, "quadrato", () => { modo = "q"; disegna(); });
    bottone(com, "cubo", () => { modo = "c"; disegna(); }, true);
    const W = 660, H0 = 215;
    function disegna() {
      box.innerHTML = ""; const s = svg(box, W, H0);
      const lato = modo === "q" ? Math.sqrt(a) : Math.cbrt(a), u = 26;
      if (modo === "q") {
        const L = lato * u;
        S("rect", { x: 40, y: 190 - L, width: L, height: L, fill: C.bluc, stroke: C.blu, "stroke-width": 2 }, s);
        for (let i = 1; i < Math.floor(lato + 1e-9) + 1 && i * u < L; i++) {
          S("line", { x1: 40 + i * u, y1: 190 - L, x2: 40 + i * u, y2: 190, stroke: "#fff", "stroke-width": 1 }, s);
          S("line", { x1: 40, y1: 190 - i * u, x2: 40 + L, y2: 190 - i * u, stroke: "#fff", "stroke-width": 1 }, s);
        }
        /* revisione 07/12/2026: se la figura è piccola la scritta va sopra, non dentro */
        S("text", { x: L < 100 ? 40 : 40 + L / 2, y: L < 100 ? 190 - L - 10 : 190 - L / 2 + 5, "text-anchor": L < 100 ? "start" : "middle", "font-size": 18, fill: C.blu, "font-weight": 700 }, s, "area " + a);
      } else {
        const L = lato * u * 1.25, d = L * 0.45, x = 50, y = 190;
        S("path", { d: `M${x} ${y} h${L} v${-L} h${-L} z`, fill: C.bluc, stroke: C.blu, "stroke-width": 2 }, s);
        S("path", { d: `M${x} ${y - L} l${d} ${-d} h${L} l${-d} ${d} z`, fill: "#e3ebfa", stroke: C.blu, "stroke-width": 2 }, s);
        S("path", { d: `M${x + L} ${y} l${d} ${-d} v${-L} l${-d} ${d} z`, fill: "#b9cbee", stroke: C.blu, "stroke-width": 2 }, s);
        S("text", { x: L < 110 ? x : x + L / 2, y: L < 110 ? y - L - d - 10 : y - L / 2 + 5, "text-anchor": L < 110 ? "start" : "middle", "font-size": 18, fill: C.blu, "font-weight": 700 }, s, "volume " + a);
      }
      /* retta dei numeri da 0 a 8 */
      const X = v => 300 + v * 42, y0 = 150;
      S("line", { x1: 290, y1: y0, x2: 648, y2: y0, stroke: C.testo, "stroke-width": 1.5 }, s);
      S("path", { d: `M654 ${y0} l-10 -5 v10 z`, fill: C.testo }, s);
      for (let t = 0; t <= 8; t++) {
        S("line", { x1: X(t), y1: y0 - 6, x2: X(t), y2: y0 + 6, stroke: C.testo }, s);
        S("text", { x: X(t), y: y0 + 24, "text-anchor": "middle", "font-size": 18, fill: C.testo }, s, t);
      }
      const k = Math.floor(lato + 1e-9), esatto = Math.abs(lato - Math.round(lato)) < 1e-9;
      if (!esatto) S("rect", { x: X(k), y: y0 - 4, width: 42, height: 8, fill: C.aranc }, s);
      S("circle", { cx: X(lato), cy: y0, r: 7, fill: esatto ? C.verde : C.arancio, stroke: "#fff", "stroke-width": 2 }, s);
      S("text", { x: X(lato), y: y0 - 16, "text-anchor": "middle", "font-size": 19, "font-weight": 700, fill: esatto ? C.verde : C.arancio }, s, num13(lato));
      S("text", { x: 300, y: 60, "font-size": 17, fill: C.grigio }, s, modo === "q" ? "il lato del quadrato sulla retta dei numeri" : "lo spigolo del cubo sulla retta dei numeri");
      const R = modo === "q" ? rq13(2, a) : rq13(3, a), pot = modo === "q" ? "quadrato" : "cubo";
      lett.innerHTML = esatto
        ? `${R} = <b>${Math.round(lato)}</b>, perché ${Math.round(lato)} al ${pot} fa ${a}: ${a} è un ${modo === "q" ? "quadrato" : "cubo"} perfetto e ${modo === "q" ? "il lato" : "lo spigolo"} è un numero naturale.`.replace(": " + a + " è", ", quindi " + a + " è")
        : `${R} ≈ <b>${num13(lato)}</b>. Sta fra ${k} e ${k + 1}, perché ${k} al ${pot} fa ${modo === "q" ? k * k : k * k * k} e ${k + 1} al ${pot} fa ${modo === "q" ? (k + 1) ** 2 : (k + 1) ** 3}. Non è un numero razionale: le sue cifre decimali non finiscono e non si ripetono.`.replace("razionale: le", "razionale, le");
    }
    disegna();
  };

  /* 61 ─ La radice quadrata di x² è |x|: grafico di y = √(x²) */
  ANIM.assoluto13 = function (el, stampa) {
    let x = -3;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    cursore(com, "x =", -5, 5, x, v => { x = v; disegna(); });
    const W = 420, H0 = 300, O = [210, 250], u = 34, P = (a, b) => [O[0] + a * u, O[1] - b * u];
    function disegna() {
      box.innerHTML = ""; const s = svg(box, W, H0); s.style.maxWidth = "440px"; s.style.display = "block"; s.style.margin = "0 auto";
      for (let t = -5; t <= 5; t++) {
        S("line", { x1: P(t, 0)[0], y1: 20, x2: P(t, 0)[0], y2: 280, stroke: "#e6e9ef" }, s);
        if (t >= -1) S("line", { x1: 20, y1: P(0, t)[1], x2: 400, y2: P(0, t)[1], stroke: "#e6e9ef" }, s);
      }
      S("line", { x1: 20, y1: O[1], x2: 404, y2: O[1], stroke: C.testo, "stroke-width": 1.4 }, s);
      S("line", { x1: O[0], y1: 284, x2: O[0], y2: 12, stroke: C.testo, "stroke-width": 1.4 }, s);
      S("text", { x: 404, y: O[1] + 18, "font-size": 14, "font-style": "italic", "font-family": "serif" }, s, "x");
      S("text", { x: O[0] + 8, y: 20, "font-size": 14, "font-style": "italic", "font-family": "serif" }, s, "y");
      for (let t = -5; t <= 5; t++) if (t) S("text", { x: P(t, 0)[0], y: O[1] + 16, "text-anchor": "middle", "font-size": 11, fill: C.grigio }, s, t < 0 ? "−" + -t : t);
      const [a1, b1] = P(-1, -1), [a2, b2] = P(5, 5);
      S("line", { x1: a1, y1: b1, x2: a2, y2: b2, stroke: C.grigio, "stroke-width": 2, "stroke-dasharray": "6 5" }, s);
      const [c1, d1] = P(-5, 5), [c2, d2] = P(0, 0);
      S("path", { d: `M${c1} ${d1} L${c2} ${d2} L${a2} ${b2}`, fill: "none", stroke: C.blu, "stroke-width": 3 }, s);
      S("text", { x: 30, y: 60, "font-size": 13, fill: C.blu, "font-weight": 700 }, s).innerHTML = 'y = √<tspan text-decoration="overline">x²</tspan>';
      S("text", { x: 330, y: 92, "font-size": 13, fill: C.grigio }, s, "y = x");
      const [px, py] = P(x, Math.abs(x)), [qx, qy] = P(x, 0);
      S("line", { x1: qx, y1: qy, x2: px, y2: py, stroke: C.arancio, "stroke-width": 2, "stroke-dasharray": "4 3" }, s);
      S("circle", { cx: px, cy: py, r: 7, fill: C.arancio, stroke: "#fff", "stroke-width": 2 }, s);
      if (x < 0) { const [rx, ry] = P(x, x); if (x >= -1) S("circle", { cx: rx, cy: ry, r: 5, fill: C.grigio }, s); }
      const xs = x < 0 ? "−" + -x : String(x), q = x * x;
      lett.innerHTML = `Per <i>x</i> = ${xs} si ha <i>x</i><sup>2</sup> = ${q} e ${rq13(2, q)} = ${Math.abs(x)}` +
        (x < 0 ? `, che è il valore assoluto |${xs}|. Il punto <b>non</b> sta sulla retta <i>y</i> = <i>x</i>, perché la radice quadrata non è mai negativa.`
               : `. Per <i>x</i> ≥ 0 il grafico coincide con la retta <i>y</i> = <i>x</i>.`);
    }
    disegna();
  };

  /* 62 ─ Il metodo di Erone: un rettangolo di area N diventa, passo dopo passo, un quadrato */
  ANIM.erone13 = function (el, stampa) {
    let N = 2, x0 = 1, passi = [];
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    cursore(com, "area N =", 2, 40, N, v => { N = v; x0 = 1; inizia(); });
    bottone(com, "passo successivo", () => { if (passi.length < 6) { const x = passi[passi.length - 1]; passi.push((x + N / x) / 2); disegna(); } });
    bottone(com, "ricomincia", () => inizia(), true);
    const W = 660, H0 = 250;
    function inizia() { passi = [x0]; disegna(); }
    function disegna() {
      box.innerHTML = ""; const s = svg(box, W, H0);
      const x = passi[passi.length - 1], y = N / x, sc = Math.min(200 / Math.max(x, y), 170 / Math.min(x, y), 300 / Math.max(x, y));
      const w = x * sc, h = y * sc;
      const r = Math.sqrt(N) * sc;
      S("rect", { x: 80, y: 220 - h, width: w, height: h, fill: C.bluc, stroke: C.blu, "stroke-width": 2 }, s);
      S("rect", { x: 80, y: 220 - r, width: r, height: r, fill: "none", stroke: C.verde, "stroke-width": 1.6, "stroke-dasharray": "6 4" }, s);
      S("text", { x: 80 + w / 2, y: 238, "text-anchor": "middle", "font-size": 17, fill: C.blu }, s, num13(x, 4));
      S("text", { x: 74, y: 220 - h / 2, "text-anchor": "end", "font-size": 17, fill: C.blu }, s, num13(y, 4));
      S("text", { x: 420, y: 30, "font-size": 18, "font-weight": 700, fill: C.testo, "text-anchor": "end" }, s, "passo"); S("text", { x: 450, y: 30, "font-size": 18, "font-weight": 700, fill: C.testo }, s, "lato");
      passi.forEach((v, i) => { const at = { y: 58 + i * 25, "font-size": 18, fill: i === passi.length - 1 ? C.arancio : C.testo, "font-weight": i === passi.length - 1 ? 700 : 400 }; S("text", { ...at, x: 420, "text-anchor": "end" }, s, i); S("text", { ...at, x: 450 }, s, num13(v, 8)); });
      S("text", { x: 420, y: 226, "font-size": 17, fill: C.verde }, s).innerHTML = '√<tspan text-decoration="overline">N</tspan> = ' + num13(Math.sqrt(N), 8);
      const err = Math.abs(x - Math.sqrt(N));
      lett.innerHTML = `Rettangolo di lati ${num13(x, 4)} e ${num13(y, 4)}, area ${N}. Il nuovo lato è la media dei due lati; il quadrato tratteggiato ha lato ${rq13(2, N)}. ` +
        (err < 5e-9 ? "<b>Ora il rettangolo è un quadrato, a meno di un errore minore di un miliardesimo.</b>" : `L'errore è circa ${err < 1e-4 ? err.toExponential(1).replace(".", ",").replace("e-", " · 10<sup>−") + "</sup>" : num13(err, 4)}.`);
    }
    inizia();
  };

  /* 63 ─ Portare fuori dalla radice: i fattori primi si raggruppano a n a n */
  ANIM.fuori13 = function (el, stampa) {
    const NUM = [12, 18, 24, 48, 54, 72, 80, 108, 162, 200, 250, 432];
    let iN = 5, n = 2, fuori = false;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    bottone(com, "altro numero", () => { iN = (iN + 1) % NUM.length; fuori = false; disegna(); });
    bottone(com, "indice 2, 3, 4", () => { n = n === 4 ? 2 : n + 1; fuori = false; disegna(); }, true);
    bottone(com, "porta fuori", () => { fuori = !fuori; disegna(); });
    const W = 560, H0 = 190, COL = { 2: C.blu, 3: C.verde, 5: C.arancio, 7: C.viola };
    function fattori(m) { const f = []; for (let p = 2; m > 1; p++) while (m % p === 0) { f.push(p); m /= p; } return f; }
    function disegna() {
      box.innerHTML = ""; const s = svg(box, W, H0);
      const N = NUM[iN], f = fattori(N);
      const gruppi = {}; f.forEach(p => (gruppi[p] = (gruppi[p] || 0) + 1));
      let x = 40, est = 1, dentro = 1;
      S("path", { d: "M170 120 l12 -8 l22 62 l26 -150 h330", fill: "none", stroke: C.testo, "stroke-width": 2.4 }, s);
      if (n !== 2) S("text", { x: 176, y: 100, "font-size": 16, "text-anchor": "end", fill: C.testo }, s, n);
      let xi = 250; const resti = [];
      Object.keys(gruppi).map(Number).forEach(p => {
        const k = gruppi[p], q = Math.floor(k / n), r = k % n;
        est *= p ** q; dentro *= p ** r;
        for (let g = 0; g < q; g++) {
          const xs = fuori ? x : xi, ys = fuori ? 130 : 90;
          S("rect", { x: xs - 4, y: ys - 22, width: (fuori ? 1 : n) * 34 + 2, height: 40, fill: "none", stroke: COL[p] || C.testo, "stroke-width": 1.5, "stroke-dasharray": fuori ? "" : "4 3" }, s);
          for (let j = 0; j < (fuori ? 1 : n); j++) {
            S("circle", { cx: xs + 14 + j * 34, cy: ys - 2, r: 14, fill: COL[p] || C.testo }, s);
            S("text", { x: xs + 14 + j * 34, y: ys + 3, "text-anchor": "middle", "font-size": 14, fill: "#fff", "font-weight": 700 }, s, p);
          }
          if (fuori) x += 40; else xi += n * 34 + 12;
        }
        for (let j = 0; j < r; j++) resti.push(p);
      });
      resti.forEach(p => {
        S("circle", { cx: xi + 14, cy: 88, r: 14, fill: COL[p] || C.testo, opacity: 0.85 }, s);
        S("text", { x: xi + 14, y: 93, "text-anchor": "middle", "font-size": 14, fill: "#fff", "font-weight": 700 }, s, p);
        xi += 34;
      });
      if (fuori && est === 1) S("text", { x: 60, y: 135, "font-size": 13, fill: C.grigio }, s, "nessun gruppo");
      const fstr = Object.keys(gruppi).map(p => gruppi[p] > 1 ? `${p}<sup>${gruppi[p]}</sup>` : p).join(" · ");
      const ris = est === 1 ? `${rq13(n, N)} non ha fattori da portare fuori` : (dentro === 1 ? `${rq13(n, N)} = <b>${est}</b>` : `${rq13(n, N)} = <b>${est}${rq13(n, dentro)}</b>`);
      lett.innerHTML = `${N} = ${fstr}. Con l'indice ${n} ogni gruppo di ${n} fattori uguali esce dalla radice come un fattore solo; i fattori che restano non bastano a formare un gruppo. ` + (fuori ? ris + "." : "Premi «porta fuori».");
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 13 ==== */
  /* ==== CAPITOLO 14 ==== */
  /* strumenti comuni del capitolo 14: piano cartesiano con griglia, numeri con il meno tipografico, frazioni, radicali */
  const N14 = v => (v < 0 ? "−" + (-v) : String(v));
  const MCD14 = (p, q) => { p = Math.abs(p); q = Math.abs(q); while (q) [p, q] = [q, p % q]; return p || 1; };
  const FR14 = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = MCD14(p, q); p /= g; q /= g; return q === 1 ? N14(p) : (p < 0 ? "−" : "") + `<span class="fr"><span>${Math.abs(p)}</span><span>${q}</span></span>`; };
  const RAD14 = n => { if (n === 0) return "0"; let k = 1, r = n; for (let d = 2; d * d <= r; d++) while (r % (d * d) === 0) { r /= d * d; k *= d; }
    return r === 1 ? String(k) : (k === 1 ? "" : k) + `<span class="c13-rq"><span class="c13-rs"></span><span class="c13-rv">${r}</span></span>`; };
  const LIN14 = (a, b, c) => { /* ax + by + c in html */
    const t = []; const term = (k, v) => { if (!k) return; const s = Math.abs(k) === 1 && v ? "" : Math.abs(k);
      t.push((t.length ? (k < 0 ? " − " : " + ") : (k < 0 ? "−" : "")) + s + (v ? `<i>${v}</i>` : "")); };
    term(a, "x"); term(b, "y"); term(c, ""); return t.join("") || "0"; };
  function piano14(box, x0, x1, y0, y1, u) {
    const m = 22, W = (x1 - x0) * u + 2 * m, Hh = (y1 - y0) * u + 2 * m;
    const s = svg(box, W, Hh); s.style.maxWidth = Math.min(W, 420) + "px"; s.style.display = "block"; s.style.margin = "0 auto"; s.style.width = "100%"; s.style.height = "auto";
    const X = x => m + (x - x0) * u, Y = y => m + (y1 - y) * u;
    S("rect", { x: m, y: m, width: W - 2 * m, height: Hh - 2 * m, fill: "#fff" }, s);
    for (let k = x0; k <= x1; k++) S("line", { x1: X(k), y1: m, x2: X(k), y2: Hh - m, stroke: "#ebe5d6" }, s);
    for (let k = y0; k <= y1; k++) S("line", { x1: m, y1: Y(k), x2: W - m, y2: Y(k), stroke: "#ebe5d6" }, s);
    S("line", { x1: m - 6, y1: Y(0), x2: W - m + 8, y2: Y(0), stroke: C.testo, "stroke-width": 1.3 }, s);
    S("line", { x1: X(0), y1: Hh - m + 6, x2: X(0), y2: m - 8, stroke: C.testo, "stroke-width": 1.3 }, s);
    S("text", { x: W - m + 4, y: Y(0) - 6, "font-size": 13, "font-style": "italic", "font-family": "serif", "font-weight": 700, fill: C.testo }, s, "x");
    S("text", { x: X(0) + 6, y: m - 6, "font-size": 13, "font-style": "italic", "font-family": "serif", "font-weight": 700, fill: C.testo }, s, "y");
    for (let k = x0; k <= x1; k++) if (k && k % 2 === 0) S("text", { x: X(k), y: Y(0) + 13, "font-size": 10, "text-anchor": "middle", fill: "#6b6457" }, s, N14(k));
    for (let k = y0; k <= y1; k++) if (k && k % 2 === 0) S("text", { x: X(0) - 4, y: Y(k) + 4, "font-size": 10, "text-anchor": "end", fill: "#6b6457" }, s, N14(k));
    /* retta ax + by + c = 0 tagliata dalla finestra */
    const retta = (a, b, c, col, w, tratt) => {
      const P = [];
      if (b !== 0) { for (const x of [x0, x1]) { const y = -(a * x + c) / b; if (y >= y0 - 1e-9 && y <= y1 + 1e-9) P.push([x, y]); } }
      if (a !== 0) { for (const y of [y0, y1]) { const x = -(b * y + c) / a; if (x >= x0 - 1e-9 && x <= x1 + 1e-9) P.push([x, y]); } }
      if (P.length < 2) return null;
      P.sort((p, q) => p[0] - q[0] || p[1] - q[1]); const p = P[0], q = P[P.length - 1];
      const at = { x1: X(p[0]), y1: Y(p[1]), x2: X(q[0]), y2: Y(q[1]), stroke: col, "stroke-width": w || 2.4 };
      if (tratt) at["stroke-dasharray"] = "7 5";
      return S("line", at, s);
    };
    const punto = (x, y, col, nome, dx, dy) => {
      S("circle", { cx: X(x), cy: Y(y), r: 5, fill: col, stroke: "#fff", "stroke-width": 1.5 }, s);
      if (nome) S("text", { x: X(x) + (dx === undefined ? 8 : dx), y: Y(y) + (dy === undefined ? -8 : dy), "font-size": 14, "font-family": "serif", "font-weight": 700, fill: col,
        stroke: "#fff", "stroke-width": 3, "paint-order": "stroke", "text-anchor": dx < 0 ? "end" : "start" }, s, nome);
    };
    const seg = (xa, ya, xb, yb, col, w, tratt) => { const at = { x1: X(xa), y1: Y(ya), x2: X(xb), y2: Y(yb), stroke: col, "stroke-width": w || 2.4, "stroke-linecap": "round" }; if (tratt) at["stroke-dasharray"] = "6 4"; return S("line", at, s); };
    return { s, X, Y, retta, punto, seg, W, Hh };
  }

  /* 14a ─ distanza fra due punti e punto medio: si spostano A e B, si vedono i cateti e il punto medio */
  ANIM.distanza14 = function (el, stampa) {
    let xa = -3, ya = -1, xb = 3, yb = 3;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    /* (correzione del docente, 08/12/2026) x e y di A su una riga, x e y di B sulla riga sotto, su computer e su cellulare */
    const comA = H("div", { class: "comandi c14-coord" }, el), comB = H("div", { class: "comandi c14-coord" }, el);
    cursore(comA, "<span class=\"c14-et\"><i>x</i><sub>A</sub></span>", -5, 5, xa, v => { xa = v; disegna(); }); cursore(comA, "<span class=\"c14-et\"><i>y</i><sub>A</sub></span>", -4, 4, ya, v => { ya = v; disegna(); });
    cursore(comB, "<span class=\"c14-et\"><i>x</i><sub>B</sub></span>", -5, 5, xb, v => { xb = v; disegna(); }); cursore(comB, "<span class=\"c14-et\"><i>y</i><sub>B</sub></span>", -4, 4, yb, v => { yb = v; disegna(); });
    function disegna() {
      box.innerHTML = ""; const P = piano14(box, -6, 6, -5, 5, 26);
      const dx = xb - xa, dy = yb - ya, d2 = dx * dx + dy * dy;
      if (dx && dy) { P.seg(xa, ya, xb, ya, C.blu, 2.6); P.seg(xb, ya, xb, yb, C.arancio, 2.6);
        const sx = dx > 0 ? -1 : 1, sy = dy > 0 ? 1 : -1;
        S("path", { d: `M${P.X(xb) + sx * 9} ${P.Y(ya)} v${-sy * 9} h${-sx * 9}`, fill: "none", stroke: C.testo }, P.s); }
      if (d2) P.seg(xa, ya, xb, yb, C.verde, 3);
      const mx = (xa + xb) / 2, my = (ya + yb) / 2;
      P.punto(xa, ya, C.testo, "A", -8, 16); P.punto(xb, yb, C.testo, "B", 8, -8); if (d2) P.punto(mx, my, C.rosso, "M", 8, 16);
      if (!d2) { lett.innerHTML = "I due punti coincidono, quindi la distanza è 0."; return; }
      let t = `Δ<i>x</i> = ${N14(xb)} − ${xa < 0 ? "(" + N14(xa) + ")" : xa} = <b style="color:${C.blu}">${N14(dx)}</b>, &ensp; Δ<i>y</i> = ${N14(yb)} − ${ya < 0 ? "(" + N14(ya) + ")" : ya} = <b style="color:${C.arancio}">${N14(dy)}</b><br>`;
      const pq = v => (v < 0 ? "(" + N14(v) + ")" : String(v));
      t += `AB = <span class="c13-rq"><span class="c13-rs"></span><span class="c13-rv">${pq(dx)}<sup>2</sup> + ${pq(dy)}<sup>2</sup></span></span> = <span class="c13-rq"><span class="c13-rs"></span><span class="c13-rv">${d2}</span></span>`;
      const sem = RAD14(d2); if (sem !== `<span class="c13-rq"><span class="c13-rs"></span><span class="c13-rv">${d2}</span></span>`) t += " = " + sem;
      t += ` &emsp; <span class="nw">M(${FR14(xa + xb, 2)}; ${FR14(ya + yb, 2)})</span>`;
      if (!dx || !dy) t += "<br>I punti sono su una stessa " + (!dy ? "orizzontale" : "verticale") + ", quindi la distanza è il valore assoluto della differenza.";
      lett.innerHTML = t;
    }
    disegna();
  };

  /* 14b ─ la pendenza: Δy e Δx come passi, q come spostamento in alto */
  ANIM.pendenza14 = function (el, stampa) {
    let dy = 2, dx = 3, q = -1;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    /* (correzione del docente, 08/12/2026) prima Δx, poi Δy: nei comandi, nella figura e nei testi */
    cursore(com, "<span class=\"c14-et\">Δ<i>x</i></span>", 1, 6, dx, v => { dx = v; disegna(); }); cursore(com, "<span class=\"c14-et\">Δ<i>y</i></span>", -6, 6, dy, v => { dy = v; disegna(); });
    cursore(com, "<span class=\"c14-et\"><i>q</i></span>", -4, 4, q, v => { q = v; disegna(); });
    function disegna() {
      box.innerHTML = ""; const P = piano14(box, -6, 6, -6, 6, 24);
      const g = MCD14(dy, dx), a = dy / g, b = dx / g; /* m = a/b */
      if (q) P.retta(a, -b, 0, C.grigio, 1.6, true);
      P.retta(a, -b, q * b, C.blu, 2.6);
      P.seg(0, q, dx, q, C.arancio, 3); P.seg(dx, q, dx, q + dy, C.verde, 3);
      P.punto(0, q, C.rosso, "(0; " + N14(q) + ")", -8, q >= 0 ? -8 : 18);
      if (Math.abs(q + dy) <= 6) P.punto(dx, q + dy, C.blu);
      /* etichette dei due passi nella figura: prima Δx (orizzontale), poi Δy (verticale) */
      const lab = (x, y, nome, val, col, anc) => { const t = S("text", { x, y, "font-size": 12, "font-family": "serif", "font-weight": 700, fill: col, "text-anchor": anc,
          stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, P.s); S("tspan", {}, t, "Δ"); S("tspan", { "font-style": "italic" }, t, nome); S("tspan", {}, t, " = " + val); };
      lab(P.X(dx / 2), P.Y(q) + (dy > 0 ? 16 : -8), "x", N14(dx), C.arancio, "middle");
      /* (revisione 8/12) l'etichetta di Δy non si appoggia sull'asse x: se cadrebbe lì, si sposta lungo il segmento */
      let yl = q + dy / 2; if (Math.abs(yl) < 0.5 && Math.abs(dy) > 1) yl = Math.abs(q + dy * 0.75) >= 0.5 ? q + dy * 0.75 : q + dy * 0.25;
      if (dy) lab(P.X(dx) + 7, P.Y(yl) + 4, "y", N14(dy), C.verde, "start");
      const m = FR14(dy, dx);
      let t = `Δ<i>x</i> = ${N14(dx)}, &ensp; Δ<i>y</i> = ${N14(dy)} &emsp; <i>m</i> = <span class="fr"><span>Δ<i>y</i></span><span>Δ<i>x</i></span></span> = ${dx !== 1 ? FR14(dy, 1) + " : " + dx + " = " : ""}${m} &emsp; <b><i>y</i> = ${dy ? (dy === dx ? "" : dy === -dx ? "−" : m) + "<i>x</i>" : ""}${q ? (dy ? (q < 0 ? " − " : " + ") + Math.abs(q) : N14(q)) : (dy ? "" : "0")}</b><br>`;
      t += dy > 0 ? "La retta <b>sale</b>. Andando a destra di " + dx + " si sale di " + dy + "." : dy < 0 ? "La retta <b>scende</b>. Andando a destra di " + dx + " si scende di " + (-dy) + "." : "Con <i>m</i> = 0 la retta è <b>orizzontale</b>.";
      if (q) t += " La retta tratteggiata grigia è <i>y</i> = " + (dy ? (dy === dx ? "" : dy === -dx ? "−" : m) + "<i>x</i>" : "0") + ", parallela. Il numero <i>q</i> sposta la retta in alto o in basso.";
      lett.innerHTML = t;
    }
    disegna();
  };

  /* 14c ─ ruotare di un angolo retto: A(a; b) e B(−b; a), pendenze con prodotto −1 */
  ANIM.perpendicolare14 = function (el, stampa) {
    let a = 3, b = 1;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    cursore(com, "<span class=\"c14-et\"><i>a</i></span>", -4, 4, a, v => { a = v; disegna(); }); cursore(com, "<span class=\"c14-et\"><i>b</i></span>", -4, 4, b, v => { b = v; disegna(); });
    function disegna() {
      box.innerHTML = ""; const P = piano14(box, -5, 5, -5, 5, 28);
      if (!a && !b) { P.punto(0, 0, C.testo, "O"); lett.innerHTML = "Scegli un punto A diverso dall'origine."; return; }
      P.retta(b, -a, 0, C.blu, 1.4, true); P.retta(a, b, 0, C.arancio, 1.4, true);
      P.seg(0, 0, a, b, C.blu, 3); P.seg(0, 0, -b, a, C.arancio, 3); P.seg(a, b, -b, a, C.verde, 2, true);
      /* quadratino dell'angolo retto */
      const L = Math.hypot(a, b), k = 0.45 / L, p1 = [a * k, b * k], p2 = [-b * k, a * k];
      S("path", { d: `M${P.X(p1[0])} ${P.Y(p1[1])} L${P.X(p1[0] + p2[0])} ${P.Y(p1[1] + p2[1])} L${P.X(p2[0])} ${P.Y(p2[1])}`, fill: "none", stroke: C.testo }, P.s);
      /* (revisione) vicino ai bordi l'etichetta va verso l'interno, così non esce dalla figura */
      const lato = x => (x >= 3 ? -8 : x <= -3 ? 8 : x >= 0 ? 8 : -8);
      P.punto(a, b, C.blu, "A(" + N14(a) + "; " + N14(b) + ")", lato(a), b >= 0 ? -8 : 18);
      P.punto(-b, a, C.arancio, "B(" + N14(-b) + "; " + N14(a) + ")", lato(-b), a >= 0 ? -8 : 18);
      let t = `A(${N14(a)}; ${N14(b)}) ruotato di 90° attorno a O diventa B(${N14(-b)}; ${N14(a)}).<br>`;
      if (a && b) t += `<i>m</i><sub>OA</sub> = ${FR14(b, a)}, &ensp; <i>m</i><sub>OB</sub> = ${FR14(a, -b)}, &ensp; prodotto ${FR14(b, a)} · ${FR14(a, -b).startsWith("−") ? "(" + FR14(a, -b) + ")" : FR14(a, -b)} = <b>−1</b>.`;
      else t += "Una delle due rette è orizzontale e l'altra verticale. Il coefficiente angolare della verticale non esiste, ma le rette sono perpendicolari.";
      t += `<br>Pitagora. OA<sup>2</sup> + OB<sup>2</sup> = ${a * a + b * b} + ${a * a + b * b} = ${2 * (a * a + b * b)} = AB<sup>2</sup>.`;
      lett.innerHTML = t;
    }
    disegna();
  };

  /* 14d ─ fascio proprio e fascio improprio */
  ANIM.fascio14 = function (el, stampa) {
    const PEND = [[-4, 1], [-3, 1], [-2, 1], [-1, 1], [-1, 2], [-1, 3], [0, 1], [1, 3], [1, 2], [1, 1], [2, 1], [3, 1], [4, 1], [1, 0]];
    let modo = "proprio", cx = 1, cy = 2, im = 9, k = 1;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const rm = cursore(com, "<span class=\"c14-et\"><i>m</i></span>", 0, PEND.length - 1, im, v => { im = v; disegna(); });
    const om = rm.parentNode.querySelector("output");
    const lx = H("span", {}, com), lk = H("span", {}, com);
    cursore(lx, "<span class=\"c14-et\"><i>x</i><sub>C</sub></span>", -3, 3, cx, v => { cx = v; disegna(); }); cursore(lx, "<span class=\"c14-et\"><i>y</i><sub>C</sub></span>", -3, 3, cy, v => { cy = v; disegna(); });
    cursore(lk, "<span class=\"c14-et\"><i>k</i></span>", -5, 5, k, v => { k = v; disegna(); });
    const bt = bottone(com, "passa al fascio improprio", () => { modo = modo === "proprio" ? "improprio" : "proprio"; bt.textContent = modo === "proprio" ? "passa al fascio improprio" : "passa al fascio proprio"; disegna(); }, true);
    function disegna() {
      om.innerHTML = PEND[im][1] === 0 ? "∄" : FR14(PEND[im][0], PEND[im][1]);
      lx.style.display = modo === "proprio" ? "" : "none"; lk.style.display = modo === "proprio" ? "none" : "";
      if (modo === "improprio" && PEND[im][1] === 0) im = 9;
      box.innerHTML = ""; const P = piano14(box, -6, 6, -6, 6, 24);
      const [p, q] = PEND[im];
      if (modo === "proprio") {
        PEND.forEach(([a, b], j) => { if (j !== im) P.retta(a, -b, -(a * cx) + b * cy, C.grigio, 1, false); });
        P.retta(p, -q, -(p * cx) + q * cy, C.blu, 3);
        P.punto(cx, cy, C.rosso, "C(" + N14(cx) + "; " + N14(cy) + ")", 8, -10);
        let t = `Fascio proprio di centro C(${N14(cx)}; ${N14(cy)}), e tutte le rette passano per C.<br>`;
        const sy = cy ? `<i>y</i> ${cy < 0 ? "+" : "−"} ${Math.abs(cy)}` : "<i>y</i>", sx = cx ? `(<i>x</i> ${cx < 0 ? "+" : "−"} ${Math.abs(cx)})` : "<i>x</i>";
        const sx1 = p === q && cx ? sx.slice(1, -1) : sx;
        t += q === 0 ? `Retta evidenziata, la verticale <b><i>x</i> = ${N14(cx)}</b>, che non si scrive con <i>m</i>.` : `Retta evidenziata &ensp; <b>${sy} = ${p === 0 ? "0" : (p === q ? "" : p === -q ? "−" : FR14(p, q))}${p === 0 ? "" : sx1}</b>, con <i>m</i> = ${FR14(p, q)}.`;
        lett.innerHTML = t;
      } else {
        for (let j = -6; j <= 6; j++) if (j !== k) P.retta(p, -q, j * q, C.grigio, 1, false);
        P.retta(p, -q, k * q, C.arancio, 3);
        P.punto(0, k, C.rosso, "(0; " + N14(k) + ")", 8, 16);
        const mm = p === 0 ? "" : (p === q ? "" : p === -q ? "−" : FR14(p, q)) + "<i>x</i>";
        lett.innerHTML = `Fascio improprio di rette parallele con <i>m</i> = ${FR14(p, q)}, cioè <i>y</i> = ${mm || ""}${mm ? " + " : ""}<i>k</i>.<br>Retta evidenziata, con <i>k</i> = ${N14(k)} &ensp; <b><i>y</i> = ${mm}${k ? (mm ? (k < 0 ? " − " : " + ") + Math.abs(k) : N14(k)) : (mm ? "" : "0")}</b>. Cambiando <i>k</i> la retta scorre parallela a sé stessa.`;
      }
    }
    disegna();
  };

  /* 14e ─ il semipiano e il punto di prova */
  ANIM.semipiano14 = function (el, stampa) {
    let a = 2, b = 3, c = -6, rel = "≤", px = 0, py = 0;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    cursore(com, "<span class=\"c14-et\"><i>a</i></span>", -4, 4, a, v => { a = v; disegna(); }); cursore(com, "<span class=\"c14-et\"><i>b</i></span>", -4, 4, b, v => { b = v; disegna(); }); cursore(com, "<span class=\"c14-et\"><i>c</i></span>", -8, 8, c, v => { c = v; disegna(); });
    const sc = H("div", { class: "dis-scelta" }, el);
    ["&lt;", "≤", "&gt;", "≥"].forEach(r => bottone(sc, r.replace("&lt;", "<").replace("&gt;", ">"), () => { rel = r.replace("&lt;", "<").replace("&gt;", ">"); disegna(); }, true));
    const c2 = H("div", { class: "comandi" }, el);
    cursore(c2, "<span class=\"c14-et\">punto di prova <i>x</i></span>", -5, 5, px, v => { px = v; disegna(); }); cursore(c2, "<span class=\"c14-et\"><i>y</i></span>", -5, 5, py, v => { py = v; disegna(); });
    const vero = v => rel === "<" ? v < 0 : rel === "≤" ? v <= 0 : rel === ">" ? v > 0 : v >= 0;
    function disegna() {
      box.innerHTML = ""; const P = piano14(box, -6, 6, -6, 6, 24);
      if (!a && !b) { lett.innerHTML = "Con <i>a</i> = <i>b</i> = 0 non c'è nessuna retta. Scegli <i>a</i> o <i>b</i> diverso da 0."; return; }
      /* poligono della finestra tagliato dal semipiano (Sutherland–Hodgman) */
      let poly = [[-6, -6], [6, -6], [6, 6], [-6, 6]]; const f = p => a * p[0] + b * p[1] + c, tiene = p => vero(f(p)) || f(p) === 0;
      const out = []; for (let i = 0; i < poly.length; i++) { const p = poly[i], q = poly[(i + 1) % poly.length], fp = f(p), fq = f(q);
        if (tiene(p)) out.push(p); if ((fp < 0) !== (fq < 0) && fp !== 0 && fq !== 0) { const t = fp / (fp - fq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } }
      if (out.length > 2) S("polygon", { points: out.map(p => P.X(p[0]) + "," + P.Y(p[1])).join(" "), fill: C.bluc, "fill-opacity": .75 }, P.s);
      P.retta(a, b, c, C.blu, 2.6, rel === "<" || rel === ">");
      const v = f([px, py]), ok = vero(v);
      P.punto(px, py, ok ? C.verde : C.rosso, "P", 8, -8);
      let t = `Disequazione <b>${LIN14(a, b, c)} ${rel.replace("<", "&lt;").replace(">", "&gt;")} 0</b>. La retta è ${rel === "<" || rel === ">" ? "tratteggiata, perché è esclusa" : "continua, perché è compresa"}.<br>`;
      t += `Punto di prova P(${N14(px)}; ${N14(py)}) &ensp; ${N14(a)} · ${px < 0 ? "(" + N14(px) + ")" : px} ${b < 0 ? "−" : "+"} ${Math.abs(b)} · ${py < 0 ? "(" + N14(py) + ")" : py} ${c < 0 ? "−" : "+"} ${Math.abs(c)} = ${N14(v)}, e ${N14(v)} ${rel.replace("<", "&lt;").replace(">", "&gt;")} 0 è <b style="color:${ok ? C.verde : C.rosso}">${ok ? "vera" : "falsa"}</b>. `;
      t += v === 0 ? "P sta sulla retta. Per decidere quale semipiano colorare scegli un altro punto." : ok ? "Il semipiano colorato è quello che contiene P." : "Il semipiano colorato è quello che non contiene P.";
      lett.innerHTML = t;
    }
    disegna();
  };
  
  /* 14f ─ dalla tabella alla retta: si scelgono a, b, c; per ogni x si calcola y, il punto va nella tabella e nella figura */
  ANIM.tabella14 = function (el, stampa) {
    let a = 2, b = -1, c = -1, x = 2, punti = [], retta = false;
    const box = H("div", {}, el), tab = H("div", { class: "c14-tabanim" }, el), lett = H("div", { class: "lettura" }, el);
    const com = H("div", { class: "comandi" }, el), com2 = H("div", { class: "comandi" }, el);
    const azzera = () => { punti = []; retta = false; };
    cursore(com, "<span class=\"c14-et\"><i>a</i></span>", -4, 4, a, v => { a = v; azzera(); disegna(); }); cursore(com, "<span class=\"c14-et\"><i>b</i></span>", -4, 4, b, v => { b = v; azzera(); disegna(); });
    cursore(com, "<span class=\"c14-et\"><i>c</i></span>", -8, 8, c, v => { c = v; azzera(); disegna(); });
    const cx = cursore(com2, "<span class=\"c14-et\"><i>x</i></span>", -5, 5, x, v => { x = v; disegna(); });
    const lx = cx.parentNode.querySelector("i");
    bottone(com2, "aggiungi il punto", () => { const p = calcola(); if (p && !punti.some(q => q[0] === p[0] && q[1] === p[1])) { punti.push(p); if (punti.length > 8) punti.shift(); } disegna(); });
    const bt = bottone(com2, "traccia la retta", () => { retta = !retta; disegna(); }, true);
    bottone(com2, "ricomincia", () => { azzera(); disegna(); }, true);
    /* il punto con il valore scelto: con b ≠ 0 il cursore dà x, con b = 0 dà y (la retta è verticale) */
    function calcola() {
      if (!a && !b) return null;
      if (b) return [x, -(a * x + c) / b, x, b];
      return [-c / a, x, x, 0];
    }
    const par = v => (v < 0 ? "(" + N14(v) + ")" : String(v));
    const pref = k => (k === 1 ? "" : k === -1 ? "−" : N14(k) + " · ");
    function frase() {
      if (!b) return `Manca <i>y</i>, quindi l'equazione dice <i>x</i> = ${FR14(-c, a)} qualunque sia <i>y</i>. Il cursore sceglie <i>y</i> = ${N14(x)} e il punto è (${FR14(-c, a)}; ${N14(x)}).`;
      let s = (a ? pref(a) + par(x) : "");
      s += (s ? (b < 0 ? " − " : " + ") : (b < 0 ? "−" : "")) + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "<i>y</i>";
      if (c) s += (c < 0 ? " − " : " + ") + Math.abs(c);
      const k = a * x + c;
      return `Con <i>x</i> = ${N14(x)} &ensp; <span class="nw">${s} = 0</span> &ensp; → &ensp; <span class="nw">${LIN14(0, b, k)} = 0</span> &ensp; → &ensp; <span class="nw"><i>y</i> = ${FR14(-k, b)}</span>. Il punto è <span class="nw">(${N14(x)}; ${FR14(-k, b)})</span>.`;
    }
    function disegna() {
      lx.textContent = b ? "x" : "y";
      bt.textContent = retta ? "nascondi la retta" : "traccia la retta";
      box.innerHTML = ""; const P = piano14(box, -6, 6, -6, 6, 24);
      if (!a && !b) { tab.innerHTML = ""; lett.innerHTML = "Con <i>a</i> = <i>b</i> = 0 l'equazione non contiene incognite. Scegli <i>a</i> o <i>b</i> diverso da 0."; return; }
      if (retta) P.retta(a, b, c, C.blu, 2.6);
      const p = calcola(), dentro = q => Math.abs(q[0]) <= 6 && Math.abs(q[1]) <= 6;
      punti.forEach(q => { if (dentro(q)) P.punto(q[0], q[1], C.rosso); });
      if (dentro(p)) S("circle", { cx: P.X(p[0]), cy: P.Y(p[1]), r: 7, fill: "none", stroke: C.arancio, "stroke-width": 2.2, "stroke-dasharray": "3 2" }, P.s);
      const v = q => (b ? [N14(q[2]), FR14(-(a * q[2] + c), b)] : [FR14(-c, a), N14(q[2])]);
      tab.innerHTML = punti.length ? `<table class="tab c14-tab"><tr><th><i>x</i></th>${punti.map(q => `<td>${v(q)[0]}</td>`).join("")}</tr><tr><th><i>y</i></th>${punti.map(q => `<td>${v(q)[1]}</td>`).join("")}</tr></table>` : "";
      let t = `Equazione <b>${LIN14(a, b, c)} = 0</b>.<br>` + frase();
      if (!dentro(p)) t += " Il punto è fuori dalla figura.";
      if (punti.length >= 3 && !retta) t += "<br>I punti trovati sono allineati: prova a tracciare la retta.";
      if (retta) t += "<br>Tutte le soluzioni stanno sulla retta blu, e ogni punto della retta è una soluzione.";
      lett.innerHTML = t;
    }
    if (stampa) { punti = [-2, -1, 0, 1, 2, 3].map(k => [k, 2 * k - 1, k, -1]); retta = true; }
    disegna();
  };
/* ==== FINE CAPITOLO 14 ==== */
  /* ==== CAPITOLO 15 ==== */
  /* strumenti comuni delle animazioni del cap. 15 */
  const C15n = (v, d) => { const r = Math.round(v * Math.pow(10, d === undefined ? 2 : d)) / Math.pow(10, d === undefined ? 2 : d); return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  const C15mcd = (p, q) => { p = Math.abs(p); q = Math.abs(q); while (q) [p, q] = [q, p % q]; return p || 1; };
  const C15fr = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = C15mcd(p, q); p /= g; q /= g; return q === 1 ? C15n(p) : (p < 0 ? "−" : "") + `<span class="fr"><span>${Math.abs(p)}</span><span>${q}</span></span>`; };
  const C15rad = t => `<span class="c13-rq"><span class="c13-rs"></span><span class="c13-rv">${t}</span></span>`;
  const C15quad = n => Number.isInteger(Math.sqrt(n));
  /* termine con il segno: (coefficiente, lettera) → « + 3x», « − x²» */
  const C15t = (c, l, primo) => {
    if (c === 0) return "";
    const a = Math.abs(c), s = c < 0 ? (primo ? "−" : " − ") : (primo ? "" : " + ");
    return s + (a === 1 && l ? "" : C15n(a)) + l;
  };
  const C15poly = (a, b, c, x) => { x = x || "<i>x</i>"; let t = C15t(a, x + "<sup>2</sup>", true) + C15t(b, x, !a) + C15t(c, "", !a && !b); return t || "0"; };
  function C15range(com, et, min, max, step, val, cb) {
    const l = H("label", {}, com, et + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, C15n(val));
    r.addEventListener("input", () => { o.textContent = C15n(+r.value); cb(+r.value); });
    return r;
  }

  /* 60 ─ Completare il quadrato: x² + px = q con il quadrato, i due rettangoli e l'angolo da aggiungere */
  ANIM.quadrato15 = function (el, stampa) {
    let p = 6, q = 16, fase = 0;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    C15range(com, "coefficiente di <i>x</i>, <i>p</i> =", 2, 12, 1, p, v => { p = v; fase = 0; disegna(); });
    C15range(com, "termine noto, <i>q</i> =", 1, 60, 1, q, v => { q = v; fase = 0; disegna(); });
    const bAv = bottone(com, "Avanti", () => { fase = Math.min(3, fase + 1); disegna(); });
    bottone(com, "Ricomincia", () => { fase = 0; disegna(); }, true);
    function disegna() {
      const h = p / 2, k = q + h * h, r = Math.sqrt(k), x = r - h;
      formula.innerHTML = `<i>x</i><sup>2</sup> + ${p}<i>x</i> = ${q}`;
      box.innerHTML = ""; const W = 440, H0 = 330, s = svg(box, W, H0); s.style.maxWidth = "460px"; s.style.margin = "0 auto";
      const u = 250 / (x + h), X0 = 90, Y0 = 34, L = x * u, B = h * u;
      const gap = fase === 0 ? 14 : 0;
      S("rect", { x: X0, y: Y0, width: L, height: L, fill: C.bluc, stroke: C.blu, "stroke-width": 2 }, s);
      S("rect", { x: X0 + L + gap, y: Y0, width: B, height: L, fill: C.aranc, stroke: C.arancio, "stroke-width": 2 }, s);
      S("rect", { x: X0, y: Y0 + L + gap, width: L, height: B, fill: C.aranc, stroke: C.arancio, "stroke-width": 2 }, s);
      const t = (x_, y_, testo, col, sz) => { const e = S("text", { x: x_, y: y_, "font-size": sz || 15, "text-anchor": "middle", fill: col || C.testo, "font-family": "serif" }, s); e.innerHTML = testo; return e; };
      t(X0 + L / 2, Y0 + L / 2 + 6, '<tspan font-style="italic">x</tspan><tspan baseline-shift="super" font-size="11">2</tspan>', C.blu, 20);
      t(X0 + L + gap + B / 2, Y0 + L / 2 + 5, `${C15n(h)}<tspan font-style="italic">x</tspan>`, C.arancio, 14);
      t(X0 + L / 2, Y0 + L + gap + B / 2 + 5, `${C15n(h)}<tspan font-style="italic">x</tspan>`, C.arancio, 14);
      t(X0 + L / 2, Y0 - 10, '<tspan font-style="italic">x</tspan>', C.testo, 14); t(X0 + L + gap + B / 2, Y0 - 10, C15n(h), C.testo, 14);
      t(X0 - 14, Y0 + L / 2 + 5, '<tspan font-style="italic">x</tspan>', C.testo, 14); t(X0 - 14, Y0 + L + gap + B / 2 + 5, C15n(h), C.testo, 14);
      if (fase >= 2) {
        S("rect", { x: X0 + L, y: Y0 + L, width: B, height: B, fill: C.verdec, stroke: C.verde, "stroke-width": 2, "stroke-dasharray": "6 4" }, s);
        t(X0 + L + B / 2, Y0 + L + B / 2 + 5, C15n(h * h), C.verde, 14);
      }
      if (fase >= 3) {
        S("rect", { x: X0 - 1, y: Y0 - 1, width: L + B + 2, height: L + B + 2, fill: "none", stroke: C.rosso, "stroke-width": 2.5 }, s);
        t(X0 + (L + B) / 2, Y0 + L + B + 24, `lato <tspan font-style="italic">x</tspan> + ${C15n(h)} = ${C15n(r)}`, C.rosso, 15);
      }
      const esatto = Number.isInteger(Math.sqrt(4 * k));   /* revisione: con p dispari k = 12,25 ha la radice esatta 3,5 */
      const rr = esatto ? C15n(r) : C15rad(C15n(k)) + " ≈ " + C15n(r);
      const passi = [
        `<i>x</i><sup>2</sup> + ${p}<i>x</i> è un quadrato di lato <i>x</i> e due rettangoli di lati <i>x</i> e ${C15n(h)}, la metà di ${p}. Premi «Avanti».`,
        `I due rettangoli si attaccano al quadrato. Per avere un quadrato più grande manca l'angolo, di lato ${C15n(h)}.`,
        `Si aggiunge l'angolo, di area ${C15n(h)}<sup>2</sup> = ${C15n(h * h)}, a entrambi i membri &emsp; <i>x</i><sup>2</sup> + ${p}<i>x</i> + ${C15n(h * h)} = ${q} + ${C15n(h * h)} = ${C15n(k)}`,
        `(<i>x</i> + ${C15n(h)})<sup>2</sup> = ${C15n(k)}, quindi il lato del quadrato grande è ${rr} e <b><i>x</i> = ${C15n(r)} − ${C15n(h)} = ${C15n(x)}</b>${esatto ? "" : " circa"}. L'altra soluzione, <i>x</i> = −${C15n(r)} − ${C15n(h)} = ${C15n(-r - h)}${esatto ? "" : " circa"}, è negativa e nella figura non compare.`];
      lett.innerHTML = passi[fase];
      bAv.disabled = fase === 3;
    }
    disegna();
  };

  /* 61 ─ Due numeri con somma e prodotto dati: il rettangolo con semiperimetro s e area p */
  ANIM.somprod15 = function (el, stampa) {
    let s0 = 10, p0 = 21;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    C15range(com, "semiperimetro <i>s</i> =", 2, 20, 1, s0, v => { s0 = v; disegna(); });
    C15range(com, "area <i>p</i> =", 1, 100, 1, p0, v => { p0 = v; disegna(); });
    function disegna() {
      formula.innerHTML = `<i>t</i><sup>2</sup> − ${s0}<i>t</i> + ${p0} = 0`;
      box.innerHTML = ""; const W = 460, H0 = 270, s = svg(box, W, H0); s.style.maxWidth = "480px"; s.style.margin = "0 auto";
      const D = s0 * s0 - 4 * p0, m = s0 / 2;
      // retta dei numeri: s/2 e i due numeri simmetrici
      const Xr = v => 30 + v * 20, yr = 228;
      S("line", { x1: 20, y1: yr, x2: W - 14, y2: yr, stroke: C.testo, "stroke-width": 1.3 }, s); S("path", { d: `M${W - 8} ${yr} l-9 -4.5 v9 z`, fill: C.testo }, s);
      for (let v = 0; v <= 20; v++) { S("line", { x1: Xr(v), y1: yr - (v % 5 ? 3 : 6), x2: Xr(v), y2: yr + (v % 5 ? 3 : 6), stroke: C.testo }, s); if (v % 5 === 0) S("text", { x: Xr(v), y: yr + 19, "font-size": 11, "text-anchor": "middle", fill: C.grigio }, s, String(v)); }
      S("circle", { cx: Xr(m), cy: yr, r: 4, fill: C.viola }, s);
      const tm = S("text", { x: Xr(m), y: yr - 12, "font-size": 12, "text-anchor": "middle", fill: C.viola, "font-weight": 700 }, s); tm.innerHTML = `${C15n(m)}`;
      let t = `Due numeri con somma ${s0} e prodotto ${p0} sono le soluzioni di <i>t</i><sup>2</sup> − ${s0}<i>t</i> + ${p0} = 0, &ensp; Δ = ${s0}<sup>2</sup> − 4 · ${p0} = ${C15n(D)}.<br>`;
      if (D >= 0) {
        const u = Math.sqrt(D) / 2, a = m - u, b = m + u;
        const sc = Math.min(150 / Math.max(a, 0.5), 300 / Math.max(b, 0.5), 22);
        const wR = b * sc, hR = a * sc;
        S("rect", { x: 40, y: 20, width: wR, height: Math.max(hR, 1.5), fill: C.bluc, stroke: C.blu, "stroke-width": 2 }, s);
        const e1 = S("text", { x: 40 + wR / 2, y: 14, "font-size": 13, "text-anchor": "middle", fill: C.blu }, s); e1.textContent = C15n(b);
        const e2 = S("text", { x: 34, y: 20 + hR / 2 + 4, "font-size": 13, "text-anchor": "end", fill: C.blu }, s); e2.textContent = C15n(a);
        [[a, C.arancio], [b, C.arancio]].forEach(([v]) => S("circle", { cx: Xr(v), cy: yr, r: 6, fill: C.arancio, stroke: "#fff", "stroke-width": 2 }, s));
        if (u > 0) S("path", { d: `M${Xr(a)} ${yr - 30} H${Xr(b)}`, stroke: C.arancio, "stroke-dasharray": "4 3" }, s);
        const ex = C15quad(D) ? "" : " circa";
        t += D === 0 ? `Δ = 0, quindi i due numeri sono uguali, <b>${C15n(m)} e ${C15n(m)}</b>, e il rettangolo è un <b>quadrato</b>, quello con l'area più grande fra quelli con semiperimetro ${s0}.`
          : `I numeri sono ${C15n(m)} − <i>u</i> e ${C15n(m)} + <i>u</i>, con <i>u</i><sup>2</sup> = ${C15n(m)}<sup>2</sup> − ${p0} = ${C15n(m * m - p0)}, quindi sono <b>${C15n(a)} e ${C15n(b)}</b>${ex}. Sono i lati del rettangolo.`;
      } else {
        S("rect", { x: 40, y: 20, width: m * 14, height: m * 14, fill: "none", stroke: C.grigio, "stroke-width": 1.5, "stroke-dasharray": "5 4" }, s);
        const e = S("text", { x: 40 + m * 7, y: 20 + m * 7 + 4, "font-size": 12, "text-anchor": "middle", fill: C.grigio }, s); e.textContent = "area massima " + C15n(m * m);
        t += `Δ &lt; 0, quindi <b>due numeri reali così non esistono</b>. Con semiperimetro ${s0} l'area più grande è quella del quadrato di lato ${C15n(m)}, cioè ${C15n(m * m)}, minore di ${p0}.`;
      }
      lett.innerHTML = t;
    }
    disegna();
  };

  /* 62 ─ La parabola y = ax² + bx + c: vertice, asse, intersezioni con gli assi e discriminante */
  ANIM.parabola15 = function (el, stampa) {
    let a = 1, b = -2, c = -3;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    C15range(com, "<i>a</i> =", -3, 3, 0.5, a, v => { a = v; disegna(); });
    C15range(com, "<i>b</i> =", -6, 6, 1, b, v => { b = v; disegna(); });
    C15range(com, "<i>c</i> =", -6, 6, 1, c, v => { c = v; disegna(); });
    function disegna() {
      box.innerHTML = ""; const W = 380, Hh = 380, s = svg(box, W, Hh); s.style.maxWidth = "400px"; s.style.margin = "0 auto";
      const u = 27, cx = W / 2, cy = Hh / 2, X = x => cx + x * u, Y = y => cy - y * u;
      for (let k = -7; k <= 7; k++) { S("line", { x1: X(k), y1: 0, x2: X(k), y2: Hh, stroke: "#eef1f6" }, s); S("line", { x1: 0, y1: Y(k), x2: W, y2: Y(k), stroke: "#eef1f6" }, s); }
      S("line", { x1: 0, y1: cy, x2: W, y2: cy, stroke: C.testo, "stroke-width": 1.3 }, s); S("line", { x1: cx, y1: 0, x2: cx, y2: Hh, stroke: C.testo, "stroke-width": 1.3 }, s);
      [-6, -4, -2, 2, 4, 6].forEach(k => { S("text", { x: X(k), y: cy + 14, "font-size": 10, "text-anchor": "middle", fill: C.grigio }, s, C15n(k)); S("text", { x: cx - 5, y: Y(k) + 4, "font-size": 10, "text-anchor": "end", fill: C.grigio }, s, C15n(k)); });
      if (a === 0) {
        formula.innerHTML = `<i>y</i> = ${C15poly(0, b, c)}`;
        S("line", { x1: X(-8), y1: Y(-8 * b + c), x2: X(8), y2: Y(8 * b + c), stroke: C.blu, "stroke-width": 2.6 }, s);
        lett.innerHTML = "Con <i>a</i> = 0 la funzione non è quadratica e il grafico è una retta, non una parabola. Sposta il cursore di <i>a</i>.";
        return;
      }
      formula.innerHTML = `<i>y</i> = ${C15poly(a, b, c)}`;
      const D = b * b - 4 * a * c, xv = -b / (2 * a), yv = -D / (4 * a);
      S("line", { x1: X(xv), y1: 0, x2: X(xv), y2: Hh, stroke: C.rosso, "stroke-dasharray": "5 4", "stroke-width": 1.4 }, s);
      let d = "";
      for (let i = 0; i <= 400; i++) { const x = -7.2 + 14.4 * i / 400, y = a * x * x + b * x + c; const yy = Math.max(-9, Math.min(9, y)); d += (i ? " L" : "M") + X(x).toFixed(1) + " " + Y(yy).toFixed(1); }
      S("path", { d, fill: "none", stroke: C.blu, "stroke-width": 2.6 }, s);
      if (Math.abs(yv) < 7) S("circle", { cx: X(xv), cy: Y(yv), r: 5.5, fill: C.rosso }, s);
      if (Math.abs(c) < 7) S("circle", { cx: cx, cy: Y(c), r: 5, fill: C.viola }, s);
      let zeri = "";
      if (D > 0) {
        const r = Math.sqrt(D), x1 = (-b - r) / (2 * a), x2 = (-b + r) / (2 * a), lo = Math.min(x1, x2), hi = Math.max(x1, x2);
        [lo, hi].forEach(z => { if (Math.abs(z) < 7) S("circle", { cx: X(z), cy: cy, r: 5.5, fill: C.verde, stroke: "#fff", "stroke-width": 1.5 }, s); });
        zeri = `Δ = ${C15n(D)} &gt; 0, quindi la parabola <b>taglia</b> l'asse <i>x</i> in due punti, <i>x</i><sub>1</sub> ${C15quad(D) ? "=" : "≈"} ${C15n(lo)}, <i>x</i><sub>2</sub> ${C15quad(D) ? "=" : "≈"} ${C15n(hi)}, e l'equazione ${C15poly(a, b, c)} = 0 ha due soluzioni.`;
      } else if (D === 0) {
        zeri = `Δ = 0, quindi la parabola <b>tocca</b> l'asse <i>x</i> nel vertice e l'equazione ha due soluzioni coincidenti, <i>x</i> = ${C15n(xv)}.`;
        S("circle", { cx: X(xv), cy: cy, r: 5.5, fill: C.verde, stroke: "#fff", "stroke-width": 1.5 }, s);
      } else zeri = `Δ = ${C15n(D)} &lt; 0, quindi la parabola <b>non incontra</b> l'asse <i>x</i> e l'equazione è impossibile.`;
      lett.innerHTML = `Concavità verso ${a > 0 ? "l'alto" : "il basso"} (<i>a</i> ${a > 0 ? "&gt;" : "&lt;"} 0). &ensp; Asse <i>x</i> = ${C15n(xv)}. &ensp; Vertice <i>V</i>(${C15n(xv)}; ${C15n(yv)}). &ensp; Asse <i>y</i> in (0; ${C15n(c)}).<br>` + zeri;
    }
    disegna();
  };

  /* 63 ─ Il lancio verso l'alto: h = vt − 5t², quando la palla passa all'altezza k */
  ANIM.lancio15 = function (el, stampa) {
    let v = 20, k = 15, tCorr = null, timer = null;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    C15range(com, "velocità <i>v</i> (m/s) =", 10, 30, 1, v, val => { v = val; ferma(); disegna(); });
    C15range(com, "altezza <i>k</i> (m) =", 0, 50, 1, k, val => { k = val; ferma(); disegna(); });
    bottone(com, "Lancia", () => { ferma(); const t0 = performance.now(); timer = setInterval(() => { tCorr = (performance.now() - t0) / 1000; if (tCorr >= v / 5) { tCorr = v / 5; clearInterval(timer); timer = null; } disegna(); }, 40); });
    function ferma() { if (timer) clearInterval(timer); timer = null; tCorr = null; }
    function disegna() {
      formula.innerHTML = `<i>h</i> = ${v}<i>t</i> − 5<i>t</i><sup>2</sup>`;
      box.innerHTML = ""; const W = 480, Hh = 310, s = svg(box, W, Hh); s.style.maxWidth = "500px"; s.style.margin = "0 auto";
      const X = t => 90 + t * 60, Y = h => 286 - h * 5;
      for (let t = 0; t <= 6; t++) { S("line", { x1: X(t), y1: Y(0), x2: X(t), y2: Y(50), stroke: "#eef1f6" }, s); S("text", { x: X(t), y: Y(0) + 15, "font-size": 11, "text-anchor": "middle", fill: C.grigio }, s, String(t)); }
      for (let h = 0; h <= 50; h += 10) { S("line", { x1: X(0), y1: Y(h), x2: X(6.2), y2: Y(h), stroke: "#eef1f6" }, s); S("text", { x: X(0) - 6, y: Y(h) + 4, "font-size": 11, "text-anchor": "end", fill: C.grigio }, s, String(h)); }
      S("line", { x1: X(0), y1: Y(0), x2: X(6.4), y2: Y(0), stroke: C.testo, "stroke-width": 1.3 }, s); S("line", { x1: X(0), y1: Y(0), x2: X(0), y2: Y(54), stroke: C.testo, "stroke-width": 1.3 }, s);
      const et = (x_, y_, txt, an) => { const e = S("text", { x: x_, y: y_, "font-size": 13, "text-anchor": an || "middle", fill: C.testo, "font-family": "serif", "font-style": "italic" }, s); e.textContent = txt; };
      et(X(6.4), Y(0) - 6, "t (s)", "end"); et(X(0) + 6, Y(54) + 4, "h (m)", "start");
      let d = ""; const T = v / 5;
      for (let i = 0; i <= 200; i++) { const t = T * i / 200; d += (i ? " L" : "M") + X(t).toFixed(1) + " " + Y(v * t - 5 * t * t).toFixed(1); }
      S("path", { d, fill: "none", stroke: C.blu, "stroke-width": 2.6 }, s);
      S("line", { x1: X(0), y1: Y(k), x2: X(6.2), y2: Y(k), stroke: C.arancio, "stroke-width": 2, "stroke-dasharray": "6 4" }, s);
      et(X(6.2), Y(k) - 6, "h = " + k, "end");
      // colonna con la palla
      S("line", { x1: 40, y1: Y(0), x2: 40, y2: Y(50), stroke: C.grigio, "stroke-dasharray": "2 3" }, s);
      const tt = tCorr === null ? 0 : tCorr, hh = v * tt - 5 * tt * tt;
      S("circle", { cx: 40, cy: Y(hh) - 7, r: 7, fill: C.arancio, stroke: C.testo }, s);
      if (tCorr !== null) S("circle", { cx: X(tt), cy: Y(hh), r: 5, fill: C.arancio }, s);
      const D = v * v - 20 * k, hmax = v * v / 20;
      let t = `Equazione 5<i>t</i><sup>2</sup> − ${v}<i>t</i> + ${k} = 0, &ensp; Δ = ${v}<sup>2</sup> − 20 · ${k} = ${C15n(D)}. &ensp; Altezza massima ${C15n(hmax)} m dopo ${C15n(v / 10)} s.<br>`;
      if (D > 0) {
        const r = Math.sqrt(D), t1 = (v - r) / 10, t2 = (v + r) / 10;
        [t1, t2].forEach(z => { S("circle", { cx: X(z), cy: Y(k), r: 6, fill: C.rosso }, s); S("line", { x1: X(z), y1: Y(k), x2: X(z), y2: Y(0), stroke: C.rosso, "stroke-dasharray": "3 3" }, s); });
        t += `Due soluzioni. La palla è a ${k} m dopo <b>${C15n(t1)} s</b>, mentre sale, e dopo <b>${C15n(t2)} s</b>, mentre scende.` + (k === 0 ? " (A 0 m la palla parte e torna a terra.)" : "");
      } else if (D === 0) {
        S("circle", { cx: X(v / 10), cy: Y(k), r: 6, fill: C.rosso }, s);
        t += `Δ = 0, quindi la palla tocca i ${k} m una sola volta, dopo <b>${C15n(v / 10)} s</b>, nel punto più alto.`;
      } else t += `Δ &lt; 0, quindi la palla non arriva a ${k} m, perché l'altezza massima è ${C15n(hmax)} m.`;
      lett.innerHTML = t;
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 15 ==== */
  /* ==== CAPITOLO 16 ==== */
  /* 66 ─ L'equazione binomia xⁿ = k: il grafico di y = xⁿ e la retta y = k */
  ANIM.binomia16 = function (el, stampa) {
    let n = 3, k = 4;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    C15range(com, "esponente <i>n</i> =", 2, 6, 1, n, v => { n = v; disegna(); });
    C15range(com, "<i>k</i> =", -6, 6, 0.5, k, v => { k = v; disegna(); });
    function disegna() {
      formula.innerHTML = `<i>x</i><sup>${n}</sup> = ${C15n(k)}`;
      box.innerHTML = ""; const W = 360, Hh = 340, s = svg(box, W, Hh); s.style.maxWidth = "380px"; s.style.margin = "0 auto";
      const u = 52, cx = W / 2, cy = Hh / 2, sy = 22, X = x => cx + x * u, Y = y => cy - y * sy;
      for (let i = -3; i <= 3; i++) S("line", { x1: X(i), y1: 0, x2: X(i), y2: Hh, stroke: "#eef1f6" }, s);
      for (let j = -7; j <= 7; j++) S("line", { x1: 0, y1: Y(j), x2: W, y2: Y(j), stroke: "#eef1f6" }, s);
      S("line", { x1: 0, y1: cy, x2: W, y2: cy, stroke: C.testo, "stroke-width": 1.3 }, s); S("line", { x1: cx, y1: 0, x2: cx, y2: Hh, stroke: C.testo, "stroke-width": 1.3 }, s);
      [-3, -2, -1, 1, 2, 3].forEach(i => S("text", { x: X(i), y: cy + 14, "font-size": 10, "text-anchor": "middle", fill: C.grigio }, s, C15n(i)));
      [-6, -4, -2, 2, 4, 6].forEach(j => S("text", { x: cx - 5, y: Y(j) + 4, "font-size": 10, "text-anchor": "end", fill: C.grigio }, s, C15n(j)));
      let d = "";
      for (let i = 0; i <= 300; i++) { const x = -3.4 + 6.8 * i / 300, y = Math.max(-8, Math.min(8, Math.pow(x, n))); d += (i ? " L" : "M") + X(x).toFixed(1) + " " + Y(y).toFixed(1); }
      S("path", { d, fill: "none", stroke: C.blu, "stroke-width": 2.6 }, s);
      S("line", { x1: 0, y1: Y(k), x2: W, y2: Y(k), stroke: C.arancio, "stroke-width": 2, "stroke-dasharray": "6 4" }, s);
      const r = Math.pow(Math.abs(k), 1 / n), sol = [];
      if (k === 0) sol.push(0);
      else if (n % 2) sol.push(k > 0 ? r : -r);
      else if (k > 0) sol.push(-r, r);
      sol.forEach(x => S("circle", { cx: X(x), cy: Y(k), r: 6, fill: C.rosso, stroke: "#fff", "stroke-width": 1.5 }, s));
      const pari = n % 2 === 0;
      let t = `Il grafico blu è quello di <i>y</i> = <i>x</i><sup>${n}</sup>, la retta arancione è <i>y</i> = ${C15n(k)}. Le soluzioni sono le ascisse dei punti comuni. `;
      if (k === 0) t += "L'unica soluzione è <b>0</b>.";
      const ug = Math.abs(r - Math.round(r)) < 1e-9 ? "=" : "≈";   /* «≈» solo se la radice non è esatta (revisione 08/12/2026) */
      if (k === 0) {}
      else if (!pari) t += `Con l'esponente dispari il grafico sale sempre e la retta lo incontra <b>una sola volta</b>, in <i>x</i> ${ug} ${C15n(sol[0])}.`;
      else if (k > 0) t += `Con l'esponente pari il grafico è simmetrico rispetto all'asse <i>y</i>, quindi ci sono <b>due soluzioni opposte</b>, <i>x</i> ${ug} ±${C15n(r)}.`;
      else t += "Con l'esponente pari il grafico non scende mai sotto l'asse <i>x</i>, quindi non c'è <b>nessuna soluzione</b>.";
      lett.innerHTML = t;
    }
    disegna();
  };

  /* 67 ─ La retta y = mx + 1 gira attorno a (0; 1) e incontra la parabola y = x² in due punti */
  ANIM.rotazione16 = function (el, stampa) {
    let m = 1;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    C15range(com, "coefficiente angolare <i>m</i> =", -2, 2, 0.5, m, v => { m = v; disegna(); });
    function disegna() {
      formula.innerHTML = `<span class="sistema"><span class="graffa"></span><span class="righe"><span><i>y</i> = <i>x</i><sup>2</sup></span><span><i>y</i> = ${C15poly(0, m, 1)}</span></span></span>`;
      box.innerHTML = ""; const W = 380, Hh = 360, s = svg(box, W, Hh); s.style.maxWidth = "400px"; s.style.margin = "0 auto";
      const u = 38, cx = W / 2, cy = Hh - 50, X = x => cx + x * u, Y = y => cy - y * u;
      for (let i = -5; i <= 5; i++) S("line", { x1: X(i), y1: 0, x2: X(i), y2: Hh, stroke: "#eef1f6" }, s);
      for (let j = -1; j <= 8; j++) S("line", { x1: 0, y1: Y(j), x2: W, y2: Y(j), stroke: "#eef1f6" }, s);
      S("line", { x1: 0, y1: cy, x2: W, y2: cy, stroke: C.testo, "stroke-width": 1.3 }, s); S("line", { x1: cx, y1: 0, x2: cx, y2: Hh, stroke: C.testo, "stroke-width": 1.3 }, s);
      [-4, -2, 2, 4].forEach(i => S("text", { x: X(i), y: cy + 14, "font-size": 10, "text-anchor": "middle", fill: C.grigio }, s, C15n(i)));
      [2, 4, 6, 8].forEach(j => S("text", { x: cx - 5, y: Y(j) + 4, "font-size": 10, "text-anchor": "end", fill: C.grigio }, s, C15n(j)));
      let d = "";
      for (let i = 0; i <= 300; i++) { const x = -3.2 + 6.4 * i / 300; d += (i ? " L" : "M") + X(x).toFixed(1) + " " + Y(Math.min(9, x * x)).toFixed(1); }
      S("path", { d, fill: "none", stroke: C.blu, "stroke-width": 2.6 }, s);
      S("line", { x1: X(-5), y1: Y(-5 * m + 1), x2: X(5), y2: Y(5 * m + 1), stroke: C.arancio, "stroke-width": 2.2 }, s);
      S("circle", { cx: X(0), cy: Y(1), r: 4.5, fill: C.verde }, s);
      const D = m * m + 4, x1 = (m - Math.sqrt(D)) / 2, x2 = (m + Math.sqrt(D)) / 2;
      [x1, x2].forEach(x => { if (Math.abs(x) < 5 && x * x < 9.3) S("circle", { cx: X(x), cy: Y(x * x), r: 6, fill: C.rosso, stroke: "#fff", "stroke-width": 1.5 }, s); });
      lett.innerHTML = `Sostituendo si ottiene l'equazione risolvente <i>x</i><sup>2</sup> ${m ? (m > 0 ? "− " : "+ ") + (Math.abs(m) === 1 ? "" : C15n(Math.abs(m))) + "<i>x</i> " : ""}− 1 = 0, con Δ = <i>m</i><sup>2</sup> + 4 = ${C15n(D)}, sempre positivo. ` +
        `Per ogni <i>m</i> il sistema ha <b>due soluzioni</b>, <i>x</i><sub>1</sub> ≈ ${C15n(x1)}, <i>x</i><sub>2</sub> ≈ ${C15n(x2)}. Il punto verde (0; 1) sta dentro la parabola, quindi ogni retta non verticale che passa per quel punto la attraversa in due punti.`;
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 16 ==== */
  /* ==== CAPITOLO 17 ==== */
  /* strumenti comuni delle animazioni del cap. 17 */
  const C17n = (v, d) => { const k = Math.pow(10, d === undefined ? 2 : d); const r = Math.round(v * k) / k; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  const C17t = (c, l, primo) => { if (c === 0) return ""; const a = Math.abs(c), s = c < 0 ? (primo ? "−" : " − ") : (primo ? "" : " + "); return s + (a === 1 && l ? "" : C17n(a)) + l; };
  const C17poly = (a, b, c, x) => { x = x || "<i>x</i>"; const t = C17t(a, x + "<sup>2</sup>", true) + C17t(b, x, !a) + C17t(c, "", !a && !b); return t || "0"; };
  function C17range(com, et, min, max, step, val, cb) {
    const l = H("label", {}, com, et + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, C17n(val));
    r.addEventListener("input", () => { o.textContent = C17n(+r.value); cb(+r.value); });
    return r;
  }
  /* insieme delle x con a·x² + b·x + c rel 0, in parole e con le disuguaglianze */
  function C17sol(a, b, c, rel) {
    const D = b * b - 4 * a * c, x = "<i>x</i>";
    const pos = rel === ">" || rel === "≥", eq = rel === "≥" || rel === "≤";
    const sa = a > 0 ? 1 : -1;
    const vuole = pos ? 1 : -1;            /* segno richiesto */
    if (D < 0) return sa === vuole ? "ogni " + x + " reale" : "nessun valore di " + x + " (impossibile)";
    if (Math.abs(D) < 1e-12) {
      const z = C17n(-b / (2 * a));
      if (sa === vuole) return eq ? "ogni " + x + " reale" : x + " ≠ " + z;
      return eq ? "solo " + x + " = " + z : "nessun valore di " + x + " (impossibile)";
    }
    const r = Math.sqrt(D), z1 = C17n(Math.min((-b - r) / (2 * a), (-b + r) / (2 * a))), z2 = C17n(Math.max((-b - r) / (2 * a), (-b + r) / (2 * a)));
    const lt = eq ? "≤" : "&lt;", gt = eq ? "≥" : "&gt;";
    return sa === vuole ? `${x} ${lt} ${z1} ∨ ${x} ${gt} ${z2} (valori esterni)` : `${z1} ${lt} ${x} ${lt} ${z2} (valori interni)`;
  }

  /* 70 ─ Il segno del trinomio: la parabola sopra e sotto l'asse x */
  ANIM.segno17 = function (el, stampa) {
    let a = 1, b = -2, c = -3, rel = ">";
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    C17range(com, "<i>a</i> =", -3, 3, 0.5, a, v => { a = v; disegna(); });
    C17range(com, "<i>b</i> =", -6, 6, 1, b, v => { b = v; disegna(); });
    C17range(com, "<i>c</i> =", -6, 6, 1, c, v => { c = v; disegna(); });
    const com2 = H("div", { class: "comandi" }, el);
    const bb = [">", "≥", "<", "≤"].map(r => { const b = bottone(com2, "… " + r.replace("<", "&lt;").replace(">", "&gt;") + " 0", () => { rel = r; bb.forEach((x, k) => x.className = [">", "≥", "<", "≤"][k] === rel ? "" : "secondario"); disegna(); }, r !== ">"); return b; });
    function disegna() {
      box.innerHTML = ""; const W = 380, Hh = 300, s = svg(box, W, Hh); s.style.maxWidth = "400px"; s.style.margin = "0 auto";
      const u = 25, cx = W / 2, cy = Hh / 2, X = x => cx + x * u, Y = y => cy - y * u;
      for (let k = -7; k <= 7; k++) { S("line", { x1: X(k), y1: 0, x2: X(k), y2: Hh, stroke: "#eef1f6" }, s); S("line", { x1: 0, y1: Y(k), x2: W, y2: Y(k), stroke: "#eef1f6" }, s); }
      S("line", { x1: cx, y1: 0, x2: cx, y2: Hh, stroke: C.testo, "stroke-width": 1 }, s);
      [-6, -4, -2, 2, 4, 6].forEach(k => S("text", { x: X(k), y: cy + 15, "font-size": 10, "text-anchor": "middle", fill: C.grigio }, s, C17n(k)));
      if (a === 0) {
        formula.innerHTML = C17poly(0, b, c);
        S("line", { x1: 0, y1: cy, x2: W, y2: cy, stroke: C.testo, "stroke-width": 1.3 }, s);
        lett.innerHTML = "Con <i>a</i> = 0 il polinomio non è di secondo grado. Sposta il cursore di <i>a</i>.";
        return;
      }
      formula.innerHTML = `${C17poly(a, b, c)} ${rel.replace("<", "&lt;").replace(">", "&gt;")} 0`;
      /* l'asse x colorato: verde dove il trinomio è positivo, rosso dove è negativo */
      const f = x => a * x * x + b * x + c;
      for (let px = 0; px < W; px += 2) {
        const x = (px + 1 - cx) / u, v = f(x);
        S("line", { x1: px, y1: cy, x2: px + 2, y2: cy, stroke: v > 0 ? C.verde : (v < 0 ? C.rosso : C.testo), "stroke-width": 5 }, s);
      }
      let d = "";
      for (let px = 0; px <= W; px += 2) { const y = Y(f((px - cx) / u)); d += (d ? " L" : "M") + px + " " + Math.max(-50, Math.min(Hh + 50, y)).toFixed(1); }
      S("path", { d, fill: "none", stroke: C.blu, "stroke-width": 2.6 }, s);
      const D = b * b - 4 * a * c;
      if (D >= 0) {
        const r = Math.sqrt(D);
        [(-b - r) / (2 * a), (-b + r) / (2 * a)].forEach(z => S("circle", { cx: X(z), cy, r: 5, fill: "#fff", stroke: C.testo, "stroke-width": 2 }, s));
      }
      const dd = D > 0 ? "Δ &gt; 0, due zeri" : (D === 0 ? "Δ = 0, un solo zero" : "Δ &lt; 0, nessuno zero");
      lett.innerHTML = `<i>a</i> ${a > 0 ? "&gt;" : "&lt;"} 0, Δ = ${C17n(D)} &ensp; (${dd}). Sull'asse <i>x</i> il tratto <b style="color:${C.verde}">verde</b> indica dove il trinomio è positivo, quello <b style="color:${C.rosso}">rosso</b> dove è negativo.<br>Soluzioni di ${C17poly(a, b, c)} ${rel.replace("<", "&lt;").replace(">", "&gt;")} 0 &emsp; <b>${C17sol(a, b, c, rel)}</b>`;
    }
    disegna();
  };

  /* 71 ─ Il recinto con il perimetro fissato: l'area in funzione di un lato */
  ANIM.recinto17 = function (el, stampa) {
    let p = 40, A = 96, x = 6;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    C17range(com, "perimetro (m) =", 20, 60, 4, p, v => { p = v; x = Math.min(x, p / 2 - 1); disegna(); });
    C17range(com, "area minima (m²) =", 10, 200, 2, A, v => { A = v; disegna(); });
    const rx = C17range(com, "lato <i>x</i> (m) =", 1, 29, 0.5, x, v => { x = v; disegna(); });
    function disegna() {
      const h = p / 2; if (x >= h) x = h - 0.5;
      formula.innerHTML = `<i>x</i>(${C17n(h)} − <i>x</i>) &gt; ${A}`;
      box.innerHTML = ""; const W = 520, Hh = 270, s = svg(box, W, Hh); s.style.maxWidth = "540px"; s.style.margin = "0 auto";
      /* il rettangolo */
      const sc = 150 / h, rw = x * sc, rh = (h - x) * sc, area = x * (h - x);
      S("rect", { x: 20, y: 40, width: rw, height: Math.max(rh, 1), fill: area > A ? C.verdec : C.aranc, stroke: area > A ? C.verde : C.arancio, "stroke-width": 2 }, s);
      const t1 = S("text", { x: 20 + rw / 2, y: 32, "font-size": 12, "text-anchor": "middle", fill: C.testo }, s); t1.textContent = C17n(x);
      const t2 = S("text", { x: 24 + rw, y: 40 + rh / 2, "font-size": 12, fill: C.testo }, s); t2.textContent = C17n(h - x);
      /* il grafico dell'area */
      const gx = 220, gy = 240, gw = 280, gh = 200, amax = h * h / 4, sy = gh / Math.max(amax, A) * 0.92, sx = gw / h;
      S("line", { x1: gx, y1: gy, x2: gx + gw + 8, y2: gy, stroke: C.testo, "stroke-width": 1.2 }, s);
      S("line", { x1: gx, y1: gy, x2: gx, y2: gy - gh - 8, stroke: C.testo, "stroke-width": 1.2 }, s);
      S("text", { x: gx + gw + 6, y: gy + 16, "font-size": 12, "font-style": "italic", fill: C.testo }, s, "x");
      S("text", { x: gx + 6, y: gy - gh - 4, "font-size": 12, fill: C.testo }, s, "area");
      let d = "";
      for (let k = 0; k <= 100; k++) { const xx = h * k / 100; d += (k ? " L" : "M") + (gx + xx * sx).toFixed(1) + " " + (gy - xx * (h - xx) * sy).toFixed(1); }
      const D = h * h - 4 * A;
      if (D > 0) {
        const z1 = (h - Math.sqrt(D)) / 2, z2 = (h + Math.sqrt(D)) / 2;
        S("line", { x1: gx + z1 * sx, y1: gy, x2: gx + z2 * sx, y2: gy, stroke: C.verde, "stroke-width": 6 }, s);
      }
      S("path", { d, fill: "none", stroke: C.blu, "stroke-width": 2.4 }, s);
      S("line", { x1: gx, y1: gy - A * sy, x2: gx + gw, y2: gy - A * sy, stroke: C.rosso, "stroke-width": 1.5, "stroke-dasharray": "6 4" }, s);
      S("text", { x: gx + gw, y: gy - A * sy - 6, "font-size": 11, "text-anchor": "end", fill: C.rosso }, s, "area " + A);
      S("circle", { cx: gx + x * sx, cy: gy - area * sy, r: 5, fill: area > A ? C.verde : C.arancio, stroke: "#fff", "stroke-width": 2 }, s);
      let t = `Con il lato <i>x</i> = ${C17n(x)} m l'altro lato è ${C17n(h - x)} m e l'area è ${C17n(area)} m<sup>2</sup>, ${area > A ? "maggiore" : "non maggiore"} di ${A} m<sup>2</sup>.<br>`;
      if (D > 0) {
        const z1 = (h - Math.sqrt(D)) / 2, z2 = (h + Math.sqrt(D)) / 2;
        t += `La disequazione <i>x</i><sup>2</sup> − ${C17n(h)}<i>x</i> + ${A} &lt; 0 ha i valori interni, <b>${C17n(z1)} &lt; <i>x</i> &lt; ${C17n(z2)}</b>${Number.isInteger(Math.sqrt(D)) ? "" : " (valori arrotondati)"} (tratto verde). L'area più grande, ${C17n(amax)} m<sup>2</sup>, si ha con il quadrato di lato ${C17n(h / 2)} m.`;
      } else {
        t += `L'area più grande possibile è ${C17n(amax)} m<sup>2</sup>, quella del quadrato di lato ${C17n(h / 2)} m${D === 0 ? ", che è uguale a " + A + " e non maggiore" : ", minore di " + A}. La disequazione è <b>impossibile</b>.`;
      }
      lett.innerHTML = t;
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 17 ==== */
  /* ==== CAPITOLO 18 ==== */
  /* strumenti comuni delle animazioni del cap. 18 */
  const C18n = (v, d) => { const p = Math.pow(10, d === undefined ? 2 : d); const r = Math.round(v * p) / p; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  const C18rad = t => `<span class="c13-rq"><span class="c13-rs"></span><span class="c13-rv">${t}</span></span>`;
  function C18range(com, et, min, max, step, val, cb) {
    const l = H("label", {}, com, et + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, C18n(val));
    r.addEventListener("input", () => { o.textContent = C18n(+r.value); cb(+r.value); });
    return r;
  }
  /* piano cartesiano: restituisce {s, X, Y, curva(f, da, a, col, w, dash)} */
  function C18piano(box, xmin, xmax, ymin, ymax, W) {
    const u = W / (xmax - xmin), Hh = (ymax - ymin) * u, s = svg(box, W, Hh); s.style.maxWidth = (W + 20) + "px"; s.style.margin = "0 auto"; s.style.display = "block";
    const X = x => (x - xmin) * u, Y = y => (ymax - y) * u;
    for (let k = Math.ceil(xmin); k <= xmax; k++) S("line", { x1: X(k), y1: 0, x2: X(k), y2: Hh, stroke: "#eef1f6" }, s);
    for (let k = Math.ceil(ymin); k <= ymax; k++) S("line", { x1: 0, y1: Y(k), x2: W, y2: Y(k), stroke: "#eef1f6" }, s);
    S("line", { x1: 0, y1: Y(0), x2: W, y2: Y(0), stroke: C.testo, "stroke-width": 1.3 }, s);
    S("line", { x1: X(0), y1: 0, x2: X(0), y2: Hh, stroke: C.testo, "stroke-width": 1.3 }, s);
    for (let k = Math.ceil(xmin); k <= xmax; k++) if (k && k % 2 === 0 && k > xmin + 0.4 && k < xmax - 0.4) S("text", { x: X(k), y: Y(0) + 14, "font-size": 10, "text-anchor": "middle", fill: C.grigio }, s, C18n(k));
    for (let k = Math.ceil(ymin); k <= ymax; k++) if (k && k % 2 === 0 && k > ymin + 0.4 && k < ymax - 0.4) S("text", { x: X(0) - 5, y: Y(k) + 4, "font-size": 10, "text-anchor": "end", fill: C.grigio }, s, C18n(k));
    const curva = (f, da, a, col, w, dash) => {
      let d = "", su = false;
      for (let i = 0; i <= 400; i++) { const x = da + (a - da) * i / 400, y = f(x);
        if (y === null || isNaN(y) || y > ymax + 3 || y < ymin - 3) { su = false; continue; }
        d += (su ? " L" : " M") + X(x).toFixed(1) + " " + Y(y).toFixed(1); su = true; }
      const p = S("path", { d, fill: "none", stroke: col, "stroke-width": w || 2.6 }, s); if (dash) p.setAttribute("stroke-dasharray", dash); return p;
    };
    return { s, X, Y, curva, Hh };
  }

  /* 70 ─ Quante soluzioni ha |x² − 4x| = k? La retta y = k e il grafico del valore assoluto */
  ANIM.assol18 = function (el, stampa) {
    let k = 3;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    C18range(com, "<i>k</i> =", -2, 7, 0.5, k, v => { k = v; disegna(); });
    function disegna() {
      formula.innerHTML = `|<i>x</i><sup>2</sup> − 4<i>x</i>| = ${C18n(k)}`;
      box.innerHTML = "";
      const P = C18piano(box, -2.5, 6.5, -3, 7, 380);
      P.curva(x => x * x - 4 * x, -2, 6, "#b9c8e6", 1.6, "5 4");
      P.curva(x => Math.abs(x * x - 4 * x), -2, 6, C.blu, 2.8);
      S("line", { x1: 0, y1: P.Y(k), x2: P.X(6), y2: P.Y(k), stroke: C.arancio, "stroke-width": 2.2 }, P.s);
      const sol = [];
      [k, -k].forEach(c => { const D = 16 + 4 * c; if (D >= 0) { const r = Math.sqrt(D) / 2; [2 - r, 2 + r].forEach(x => { if (!sol.some(y => Math.abs(y - x) < 1e-9)) sol.push(x); }); } });
      sol.sort((a, b) => a - b);
      if (k >= 0) sol.forEach(x => { S("circle", { cx: P.X(x), cy: P.Y(k), r: 5.5, fill: C.rosso, stroke: "#fff", "stroke-width": 1.5 }, P.s); S("line", { x1: P.X(x), y1: P.Y(k), x2: P.X(x), y2: P.Y(0), stroke: C.rosso, "stroke-dasharray": "3 3" }, P.s); });
      const ss = k < 0 ? [] : sol;
      const esatto = x => Number.isInteger(Math.round(x * 1e6) / 1e6) ? C18n(x) : "≈ " + C18n(x);
      let t;
      if (k < 0) t = "La retta sta sotto l'asse <i>x</i>, il grafico del valore assoluto no. <b>Nessuna soluzione.</b>";
      else t = `<b>${ss.length} soluzion${ss.length === 1 ? "e" : "i"}</b>: ` + ss.map(esatto).join(", ") + ". ";
      if (k > 0 && k < 4) t += "La retta taglia i due rami esterni e la parte ribaltata fra 0 e 4.";
      if (k === 4) t += "La retta tocca il punto più alto della parte ribaltata, (2; 4).";
      if (k > 4) t += "La retta passa sopra la parte ribaltata e incontra solo i rami esterni.";
      if (k === 0) t += "Sono gli zeri, 0 e 4.";
      lett.innerHTML = t.replace(": ", ", ");
    }
    disegna();
  };

  /* 71 ─ Da dove viene la soluzione estranea? √(x + 3) = x − q e la parabola coricata x = y² − 3 */
  ANIM.radice18 = function (el, stampa) {
    let q = 3;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    C18range(com, "<i>q</i> =", -3, 6, 0.5, q, v => { q = v; disegna(); });
    function disegna() {
      formula.innerHTML = `${C18rad("<i>x</i> + 3")} = <i>x</i> − ${C18n(q)}`.replace("− −", "+ ").replace(" − 0<", "<").replace(/ − 0$/, "");
      box.innerHTML = "";
      const P = C18piano(box, -4, 9, -4, 5, 400);
      P.curva(x => x >= -3 ? -Math.sqrt(x + 3) : null, -3, 9, "#9fb4dc", 2, "5 4");
      P.curva(x => x >= -3 ? Math.sqrt(x + 3) : null, -3, 9, C.blu, 2.8);
      P.curva(x => x - q, -4, 9, C.arancio, 2.2);
      const D = 13 + 4 * q;
      let t = `Elevando al quadrato si ottiene <i>x</i> + 3 = ${q === 0 ? "<i>x</i>" : `(<i>x</i> − ${C18n(q)})`}<sup>2</sup>, che descrive i punti comuni alla retta e a <b>tutta</b> la parabola coricata, anche alla metà tratteggiata. `.replace("− −", "+ ");
      if (D < 0) { t += "Qui la retta non incontra la parabola, e l'equazione è impossibile."; }
      else {
        const ys = D === 0 ? [0.5] : [(1 - Math.sqrt(D)) / 2, (1 + Math.sqrt(D)) / 2];
        const buone = [], cattive = [];
        ys.forEach(y => { const x = y + q; if (y >= 0) buone.push(x); else cattive.push(x);
          S("circle", { cx: P.X(x), cy: P.Y(y), r: 6, fill: y >= 0 ? C.verde : C.rosso, stroke: "#fff", "stroke-width": 1.5 }, P.s); });
        const ug = x => `<i>x</i> ${Number.isInteger(Math.round(x * 1e6) / 1e6) ? "=" : "≈"} ${C18n(x)}`;
        t += buone.length === 2 ? `I due punti verdi stanno sulla radice: <b>${ug(buone[0])}</b> e <b>${ug(buone[1])}</b> sono entrambe soluzioni. ` : (buone.length ? `Il punto verde sta sulla radice: <b>${ug(buone[0])}</b> è la soluzione. ` : "Nessun punto comune sta sulla radice: l'equazione è impossibile. ");
        if (cattive.length) t += `Il punto rosso, con <i>x</i> ${Number.isInteger(Math.round(cattive[0] * 1e6) / 1e6) ? "=" : "≈"} ${C18n(cattive[0])}, sta sulla metà tratteggiata, cioè su <i>y</i> = −${C18rad("<i>x</i> + 3")}: è una <b>soluzione estranea</b>.`;
      }
      lett.innerHTML = t.replace(/: /g, ", ");
    }
    disegna();
  };

  /* 72 ─ Quando la radice supera la retta? √(x + a) > x − b */
  ANIM.confronto18 = function (el, stampa) {
    let a = 2, b = 0;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    C18range(com, "<i>a</i> =", 0, 6, 1, a, v => { a = v; disegna(); });
    C18range(com, "<i>b</i> =", -2, 4, 1, b, v => { b = v; disegna(); });
    function disegna() {
      const bt = b === 0 ? "" : (b > 0 ? ` − ${b}` : ` + ${-b}`);
      formula.innerHTML = `${C18rad("<i>x</i>" + (a ? " + " + a : ""))} &gt; <i>x</i>${bt}`;
      box.innerHTML = "";
      const P = C18piano(box, -7, 9, -4, 5, 400);
      P.curva(x => x >= -a ? Math.sqrt(x + a) : null, -a, 9, C.blu, 2.8);
      P.curva(x => x - b, -7, 9, C.arancio, 2.2);
      const D = 4 * b + 1 + 4 * a, xs = ((2 * b + 1) + Math.sqrt(D)) / 2;
      if (D < 0) {   /* revisione: per a + b < 0 la retta sta sempre sopra la curva (prima compariva «circa NaN») */
        lett.innerHTML = `La radice esiste per <i>x</i> ≥ ${C18n(-a)}, ma la retta sta sempre sopra la curva blu e non la incontra mai. <b>Nessuna soluzione.</b>`;
        return;
      }
      S("line", { x1: P.X(-a), y1: P.Y(0), x2: P.X(xs), y2: P.Y(0), stroke: C.rosso, "stroke-width": 6 }, P.s);
      S("circle", { cx: P.X(-a), cy: P.Y(0), r: 5, fill: C.rosso }, P.s);
      S("circle", { cx: P.X(xs), cy: P.Y(0), r: 5, fill: "#fff", stroke: C.rosso, "stroke-width": 2 }, P.s);
      S("circle", { cx: P.X(xs), cy: P.Y(xs - b), r: 5, fill: C.verde }, P.s);
      const ex = Number.isInteger(Math.round(xs * 1e6) / 1e6);
      lett.innerHTML = `La radice esiste per <i>x</i> ≥ ${C18n(-a)}. La curva blu sta sopra la retta da lì fino al punto verde, di ascissa ${ex ? "" : "circa "}${C18n(xs)}. Quindi <b>${C18n(-a)} ≤ <i>x</i> &lt; ${C18n(xs)}</b>, il tratto rosso sull'asse <i>x</i>. Dove la retta sta sotto l'asse <i>x</i> la disuguaglianza è vera senza fare calcoli, perché la radice non è mai negativa.`;
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 18 ==== */
  /* ==== CAPITOLO S2 ==== */
  const S2fr = (a, b) => { const g = mcd(a, b); return b / g === 1 ? String(a / g) : `${a / g}/${b / g}`; };
  const S2n = (v, d) => v.toFixed(d).replace(".", ",");
  function S2frSvg(s, x, y, a, b, col, fs) { /* frazione ridotta dentro un svg */
    const g = mcd(a, b) || 1, n = a / g, dd = b / g; fs = fs || 12;
    if (dd === 1) { S("text", { x, y: y + 4, "font-size": fs, "text-anchor": "middle", fill: col, "font-weight": 700 }, s, n); return; }
    const w = 7 * Math.max(String(n).length, String(dd).length) + 6;
    S("rect", { x: x - w / 2 - 1, y: y - 14, width: w + 2, height: 28, fill: "#fff", opacity: 0.9 }, s);
    S("text", { x, y: y - 3, "font-size": fs, "text-anchor": "middle", fill: col, "font-weight": 700 }, s, n);
    S("line", { x1: x - w / 2, y1: y + 1, x2: x + w / 2, y2: y + 1, stroke: col, "stroke-width": 1.1 }, s);
    S("text", { x, y: y + 13, "font-size": fs, "text-anchor": "middle", fill: col, "font-weight": 700 }, s, dd);
  }

  /* S2-1 ─ Le somme di due dadi: tabella a doppia entrata e casi favorevoli */
  ANIM.dadiS2 = function (el, stampa) {
    let somma = 7, lancio = null;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    cursore(com, "somma scelta", 2, 12, somma, v => { somma = v; lancio = null; disegna(); });
    bottone(com, "lancia i due dadi", () => { lancio = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)]; disegna(); }, true);
    function disegna() {
      box.innerHTML = ""; const W = 520, H_ = 250, s = svg(box, W, H_); s.style.maxWidth = "520px"; s.style.margin = "0 auto";
      s.setAttribute("data-d", "anim-dadiS2");
      const x0 = 40, y0 = 34, c = 30;
      S("text", { x: x0 - 22, y: y0 - 12, "font-size": 12, fill: C.testo, "font-style": "italic" }, s, "rosso ↓  blu →");
      for (let k = 1; k <= 6; k++) {
        S("rect", { x: x0 + k * c, y: y0, width: c, height: c, fill: "#cfdcf5", stroke: C.blu }, s);
        S("text", { x: x0 + k * c + c / 2, y: y0 + 20, "font-size": 14, "text-anchor": "middle", fill: C.blu, "font-weight": 700 }, s, k);
        S("rect", { x: x0, y: y0 + k * c, width: c, height: c, fill: "#f6d5d5", stroke: C.rosso }, s);
        S("text", { x: x0 + c / 2, y: y0 + k * c + 20, "font-size": 14, "text-anchor": "middle", fill: C.rosso, "font-weight": 700 }, s, k);
      }
      let fav = 0;
      for (let r = 1; r <= 6; r++) for (let b = 1; b <= 6; b++) {
        const si = r + b === somma; if (si) fav++;
        const usc = lancio && lancio[0] === r && lancio[1] === b;
        S("rect", { x: x0 + b * c, y: y0 + r * c, width: c, height: c, fill: si ? C.aranc : "#fff", stroke: usc ? C.verde : "#c9c2b2", "stroke-width": usc ? 3 : 1 }, s);
        S("text", { x: x0 + b * c + c / 2, y: y0 + r * c + 20, "font-size": 13, "text-anchor": "middle", fill: si ? C.arancio : C.testo, "font-weight": si ? 700 : 400 }, s, r + b);
      }
      /* diagramma a barre dei casi favorevoli di ogni somma */
      const bx = 290, by = 220, bw = 19;
      S("line", { x1: bx - 4, y1: by, x2: bx + 11 * (bw + 2) + 4, y2: by, stroke: C.testo, "stroke-width": 1.2 }, s);
      for (let k = 2; k <= 12; k++) {
        const n = 6 - Math.abs(7 - k), h = n * 26, x = bx + (k - 2) * (bw + 2);
        S("rect", { x, y: by - h, width: bw, height: h, fill: k === somma ? C.aranc : C.bluc, stroke: k === somma ? C.arancio : C.blu }, s);
        S("text", { x: x + bw / 2, y: by + 14, "font-size": 11, "text-anchor": "middle", fill: C.testo }, s, k);
        S("text", { x: x + bw / 2, y: by - h - 4, "font-size": 10, "text-anchor": "middle", fill: C.testo }, s, n);
      }
      S("text", { x: bx, y: 30, "font-size": 12, fill: C.testo, "font-style": "italic" }, s, "casi favorevoli di ogni somma");
      lett.innerHTML = `Somma <b>${somma}</b> &rarr; <b>${fav}</b> ${fav === 1 ? "caso favorevole" : "casi favorevoli"} su 36, quindi la probabilità è <b>${S2fr(fav, 36)}</b>` +
        (lancio ? `. Lancio uscito &rarr; dado rosso ${lancio[0]}, dado blu ${lancio[1]}, somma ${lancio[0] + lancio[1]} (casella bordata di verde).` : ".");
    }
    disegna();
  };

  /* S2-2 ─ La frequenza relativa si avvicina alla probabilità */
  ANIM.moneteS2 = function (el, stampa) {
    let tipo = "moneta", esiti = [];
    let seme = 12345;
    const rnd = () => stampa ? ((seme = (seme * 1103515245 + 12345) % 2147483648) / 2147483648) : Math.random();
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const sel = H("select", { "aria-label": "esperimento" }, com, '<option value="moneta">moneta: esce testa</option><option value="dado">dado: esce il 6</option>');
    sel.addEventListener("change", () => { tipo = sel.value; esiti = []; disegna(); });
    [1, 10, 100, 1000].forEach(n => bottone(com, `+${n} ${n === 1 ? "prova" : "prove"}`, () => { prove(n); disegna(); }, n !== 100));
    bottone(com, "ricomincia", () => { esiti = []; disegna(); }, true);
    function prove(n) { const p = tipo === "moneta" ? 1 / 2 : 1 / 6; for (let i = 0; i < n && esiti.length < 5000; i++) esiti.push(rnd() < p ? 1 : 0); }
    if (stampa) prove(800);
    function disegna() {
      box.innerHTML = ""; const W = 520, H_ = 230, s = svg(box, W, H_); s.style.maxWidth = "520px"; s.style.margin = "0 auto";
      s.setAttribute("data-d", "anim-moneteS2");
      const p = tipo === "moneta" ? 1 / 2 : 1 / 6, n = esiti.length, N = Math.max(100, Math.ceil(n / 100) * 100);
      const x0 = 46, y0 = 196, larg = W - x0 - 16, alt = 170, X = k => x0 + k / N * larg, Y = v => y0 - v * alt;
      [0, 0.25, 0.5, 0.75, 1].forEach(v => { S("line", { x1: x0, y1: Y(v), x2: W - 10, y2: Y(v), stroke: "#e9e4d8" }, s);
        S("text", { x: x0 - 6, y: Y(v) + 4, "font-size": 11, "text-anchor": "end", fill: C.testo }, s, S2n(v, 2).replace(/,?0+$/, "") || "0"); });
      const passo = N / 5; for (let k = 0; k <= N; k += passo) S("text", { x: X(k), y: y0 + 16, "font-size": 11, "text-anchor": "middle", fill: C.testo }, s, k);
      S("line", { x1: x0, y1: y0, x2: W - 10, y2: y0, stroke: C.testo, "stroke-width": 1.3 }, s);
      S("line", { x1: x0, y1: Y(p), x2: W - 10, y2: Y(p), stroke: C.rosso, "stroke-width": 1.6, "stroke-dasharray": "6 4" }, s);
      S("text", { x: W - 12, y: Y(p) - 6, "font-size": 11, "text-anchor": "end", fill: C.rosso, "font-weight": 700 }, s, "probabilità " + (tipo === "moneta" ? "1/2" : "1/6"));
      let cum = 0; const pts = [];
      esiti.forEach((e, k) => { cum += e; if (k < 50 || k % 3 === 0 || k === n - 1) pts.push(`${X(k + 1).toFixed(1)},${Y(cum / (k + 1)).toFixed(1)}`); });
      if (pts.length) S("polyline", { points: pts.join(" "), fill: "none", stroke: C.blu, "stroke-width": 1.8 }, s);
      S("text", { x: W - 10, y: H_ - 2, "font-size": 11, "text-anchor": "end", fill: C.testo, "font-style": "italic" }, s, "numero di prove");
      const succ = esiti.reduce((a, b) => a + b, 0);
      lett.innerHTML = n ? `Prove <b>${n}</b>, successi <b>${succ}</b>, frequenza relativa <b>${S2n(succ / n, 3)}</b> (probabilità ${tipo === "moneta" ? "0,5" : "≈ 0,167"}).` +
        (n < 50 ? " Con poche prove la frequenza può essere molto lontana dalla probabilità." : n >= 1000 ? " Con molte prove la frequenza si avvicina alla probabilità, ma ogni serie dà un valore un po' diverso." : "")
        : "Scegli l'esperimento e premi un pulsante per fare le prove.";
    }
    disegna();
  };

  /* S2-3 ─ Due estrazioni da un'urna, con e senza reimmissione, sul diagramma ad albero */
  ANIM.alberoS2 = function (el, stampa) {
    let r = 3, b = 2, reimm = false, ev = "RR";
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    cursore(com, "palline rosse", 1, 6, r, v => { r = v; disegna(); });
    cursore(com, "palline blu", 1, 6, b, v => { b = v; disegna(); });
    const bt = bottone(com, "senza reimmissione", () => { reimm = !reimm; bt.textContent = reimm ? "con reimmissione" : "senza reimmissione"; disegna(); }, true);
    const sel = H("select", { "aria-label": "evento" }, com, '<option value="RR">due rosse</option><option value="BB">due blu</option><option value="uguali">stesso colore</option><option value="diversi">colori diversi</option>');
    sel.addEventListener("change", () => { ev = sel.value; disegna(); });
    const fav = q => ev === "RR" ? q === "RR" : ev === "BB" ? q === "BB" : ev === "uguali" ? q[0] === q[1] : q[0] !== q[1];
    function disegna() {
      box.innerHTML = ""; const W = 520, H_ = 230, s = svg(box, W, H_); s.style.maxWidth = "520px"; s.style.margin = "0 auto";
      s.setAttribute("data-d", "anim-alberoS2");
      const n = r + b;
      /* urna */
      S("path", { d: "M18 70 Q10 200 70 202 Q130 200 122 70 Z", fill: "#f6f2e8", stroke: C.testo, "stroke-width": 1.4 }, s);
      S("ellipse", { cx: 70, cy: 70, rx: 52, ry: 8, fill: "#ece6d6", stroke: C.testo }, s);
      for (let k = 0; k < n; k++) { const rr = Math.floor(k / 4), cc = k % 4, nr = Math.min(4, n - rr * 4);
        S("circle", { cx: 70 + (cc - (nr - 1) / 2) * 23, cy: 176 - rr * 23, r: 10, fill: k < r ? "#e9a19e" : "#a9c1ea", stroke: k < r ? C.rosso : C.blu, "stroke-width": 1.3 }, s); }
      S("text", { x: 70, y: 52, "font-size": 12, "text-anchor": "middle", fill: C.testo }, s, `${r} rosse, ${b} blu`);
      /* albero */
      const xr = 160, x1 = 270, x2 = 380, yc = 116, ys1 = [62, 170], ys2 = [36, 88, 144, 196];
      const p1 = [[r, n], [b, n]];
      const p2 = reimm ? [[r, n], [b, n], [r, n], [b, n]] : [[r - 1, n - 1], [b, n - 1], [r, n - 1], [b - 1, n - 1]];
      const nomi = ["RR", "RB", "BR", "BB"]; let tot = [0, 1];
      S("circle", { cx: xr, cy: yc, r: 4, fill: C.testo }, s);
      [0, 1].forEach(i => {
        const f1 = fav(nomi[2 * i]) || fav(nomi[2 * i + 1]), col = f1 ? C.rosso : C.blu;
        S("line", { x1: xr + 4, y1: yc, x2: x1 - 12, y2: ys1[i], stroke: col, "stroke-width": f1 ? 2.2 : 1.4 }, s);
        S2frSvg(s, (xr + x1) / 2, (yc + ys1[i]) / 2 + (i ? 12 : -12), p1[i][0], p1[i][1], C.verde, 12);
        S("circle", { cx: x1, cy: ys1[i], r: 11, fill: "#fff", stroke: col }, s);
        S("text", { x: x1, y: ys1[i] + 4.5, "font-size": 13, "text-anchor": "middle", "font-weight": 700, fill: C.testo }, s, i ? "B" : "R");
        [0, 1].forEach(j => {
          const k = 2 * i + j, f = fav(nomi[k]), c2 = f ? C.rosso : C.blu, num = p1[i][0] * p2[k][0], den = p1[i][1] * p2[k][1];
          S("line", { x1: x1 + 11, y1: ys1[i], x2: x2 - 11, y2: ys2[k], stroke: c2, "stroke-width": f ? 2.2 : 1.4 }, s);
          S2frSvg(s, (x1 + x2) / 2, (ys1[i] + ys2[k]) / 2 + (j ? 11 : -11), p2[k][0], p2[k][1], C.verde, 12);
          S("circle", { cx: x2, cy: ys2[k], r: 11, fill: "#fff", stroke: c2 }, s);
          S("text", { x: x2, y: ys2[k] + 4.5, "font-size": 13, "text-anchor": "middle", "font-weight": 700, fill: C.testo }, s, j ? "B" : "R");
          S("text", { x: x2 + 22, y: ys2[k] + 4.5, "font-size": 13, fill: f ? C.rosso : C.testo, "font-weight": f ? 700 : 400 }, s, nomi[k]);
          if (num === 0) S("text", { x: x2 + 70, y: ys2[k] + 4.5, "font-size": 13, "text-anchor": "middle", fill: f ? C.rosso : C.testo, "font-weight": 700 }, s, "0");
          else S2frSvg(s, x2 + 70, ys2[k], num, den, f ? C.rosso : C.testo, 12);
          if (f) { tot = [tot[0] * den + num * tot[1], tot[1] * den]; }
        });
      });
      lett.innerHTML = `${reimm ? "Con" : "Senza"} reimmissione. Sui rami del secondo livello la probabilità ${reimm ? "è la stessa del primo, perché l'urna torna come prima" : "cambia, perché nell'urna c'è una pallina in meno"}. ` +
        `Probabilità dell'evento scelto, sommando i percorsi rossi &rarr; <b>${S2fr(tot[0], tot[1])}</b>.`;
    }
    disegna();
  };
  /* ==== FINE CAPITOLO S2 ==== */
  /* ==== CAPITOLO G5 ==== */
  const g5col = { k: "#2a2620", c1: "#c8373b", c2: "#1f4fa3", c3: "#1a7a50", c4: "#6b47b8", o: "#b4501a", g: "#8a8577" };
  const g5luce = { c1: "#f6d5d5", c2: "#dbe6f7", c3: "#d6ede0", c4: "#e6ddf6", o: "#fbe3cf" };
  const g5n = (v, d) => { const k = Math.pow(10, d === undefined ? 1 : d); return String(Math.round(v * k) / k).replace(".", ",").replace("-", "−"); };
  const g5gr = v => (Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : g5n(v, 1)) + "°";
  const g5rad = d => d * Math.PI / 180;
  /* punto della circonferenza (cx, cy, r) nella direzione a (gradi, in senso antiorario, y verso il basso nello schermo) */
  const g5pt = (cx, cy, r, a) => [cx + r * Math.cos(g5rad(a)), cy - r * Math.sin(g5rad(a))];
  /* archetto di un angolo con vertice V fra le direzioni a1 e a2 (gradi, antiorario da a1 ad a2) */
  function g5arco(s, V, a1, a2, r, col, testo) {
    let d = ""; const n = 24;
    for (let i = 0; i <= n; i++) { const a = a1 + (a2 - a1) * i / n, p = g5pt(V[0], V[1], r, a); d += (i ? " L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }
    S("path", { d: `M${V[0].toFixed(1)} ${V[1].toFixed(1)} ` + d.replace("M", "L") + " Z", fill: g5luce[col] || "#eee", stroke: "none" }, s);
    S("path", { d, fill: "none", stroke: g5col[col], "stroke-width": 1.8 }, s);
    if (testo) { const m = g5pt(V[0], V[1], r + 16, (a1 + a2) / 2); S("text", { x: m[0], y: m[1] + 5, "font-size": 14, "text-anchor": "middle", "font-weight": 700, fill: g5col[col], "font-family": "serif" }, s, testo); }
  }
  const g5dir = (P, Q) => Math.atan2(-(Q[1] - P[1]), Q[0] - P[0]) * 180 / Math.PI;
  function g5etich(s, P, t, dx, dy, col) { S("text", { x: P[0] + dx, y: P[1] + dy, "font-size": 16, "text-anchor": "middle", fill: col || g5col.k, "font-family": "serif" }, s, t); }
  /* trascinamento lungo una circonferenza: mosso(angolo in gradi) */
  function g5trascinaCirc(s, g, cx, cy, mosso, getA) {
    let attivo = false;
    const pt = e => { const p = s.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(s.getScreenCTM().inverse()); };
    g.addEventListener("pointerdown", e => { attivo = true; g.setPointerCapture(e.pointerId); e.preventDefault(); });
    g.addEventListener("pointermove", e => { if (!attivo) return; const p = pt(e); mosso(Math.round(Math.atan2(-(p.y - cy), p.x - cx) * 180 / Math.PI)); });
    const fine = () => { attivo = false; };
    g.addEventListener("pointerup", fine); g.addEventListener("pointercancel", fine);
    g.addEventListener("keydown", e => {
      const d = { ArrowLeft: 3, ArrowUp: 3, ArrowRight: -3, ArrowDown: -3 }[e.key];
      if (!d) return; e.preventDefault(); mosso(getA() + d);
    });
  }
  function g5maniglia(s, nome, col) {
    const g = S("g", { class: "g5-vertice", tabindex: 0, role: "button", "aria-label": "punto " + nome + ": trascinalo lungo la circonferenza o usa le frecce" }, s);
    S("circle", { r: 15, fill: "transparent" }, g);
    S("circle", { r: 6.5, fill: "#fff", stroke: col || g5col.k, "stroke-width": 2.5, class: "g5-maniglia" }, g);
    return g;
  }
  const g5norm = a => ((a % 360) + 360) % 360;

  /* G5-1 ─ Dimostrazioni e costruzioni passo passo (figura e passaggi da window.G5_PASSI, scritti da teoria_capG5.py).
     L'elenco dei passaggi è sempre tutto visibile; avviata l'animazione il passaggio corrente è evidenziato, quelli fatti neri,
     quelli da fare grigi. I pulsanti non si spostano. Nel PDF figura completa ed elenco.
     Dimostrazioni nel formato «proposta A» (docente, 12/12/2026): nessun titolo visibile (resta nella descrizione per i lettori
     di schermo); la prima riga comincia con «Dim.» nel quadratino; le frasi delle due implicazioni dei luoghi geometrici
     (passo [testo, "", 1]) sono in corsivo, senza numero, e la numerazione continua; figura e pulsanti a destra del testo
     quando c'è posto (sotto i 640 px sopra il testo), nel PDF figura a destra. Le costruzioni restano «Costruzione · …». */
  ANIM.g5_passi = function (el, stampa) {
    const D = (window.G5_PASSI || {})[el.dataset.chiave]; if (!D) return;
    const dim = D.tipo === "dim";
    let lato = el, testo = el;
    if (dim) {
      const t = el.querySelector(":scope > .anim-titolo"); if (t) t.remove();
      el.classList.add("g5-dimanim");
      const corpo = H("div", { class: "g5-dimcorpo" }, el);
      lato = H("div", { class: "g5-dimlato" }, corpo); testo = H("div", { class: "g5-dimtesto" }, corpo);
    }
    const box = H("div", { class: "g5-pbox" }, lato); box.innerHTML = D.svg;
    const s = box.querySelector("svg"); s.classList.add("g5-svg");
    const els = [...s.querySelectorAll("[data-p], [data-h]")];
    function spessore(e, on) {
      const t = e.matches("line, polyline") ? [e] : [...e.querySelectorAll("line, polyline")];
      t.forEach(x => { if (!x.dataset.sw) x.dataset.sw = x.getAttribute("stroke-width") || "1"; x.setAttribute("stroke-width", on ? +x.dataset.sw * 1.7 : x.dataset.sw); });
    }
    const qd = '<span class="fine-dim" aria-label="fine della dimostrazione">□</span>';
    const frase = p => p[2] === 1;
    const n = D.passi.filter(p => !frase(p)).length;
    let ultimo = -1; D.passi.forEach((p, k) => { if (!frase(p)) ultimo = k; });
    /* numero del passaggio di ogni riga (per una frase, quello del passaggio che la segue) */
    const numero = []; let c = 0;
    D.passi.forEach((p, k) => { if (!frase(p)) c++; numero[k] = frase(p) ? c + 1 : c; });
    const voce = (p, k) => {
      const dq = dim && k === 0 ? '<span class="g5-dimq">Dim.</span>' : "";
      if (frase(p)) return `<li class="g5-frase${dq ? " g5-dimprima" : ""}" data-passo="${numero[k]}">${dq}<span class="g5-fr">${p[0]}</span></li>`;
      const fine = dim && !D.fine && k === ultimo;
      const cl = [dq ? "g5-dimprima" : "", fine ? "g5-fine" : ""].filter(Boolean).join(" ");
      return `<li value="${numero[k]}"${cl ? ` class="${cl}"` : ""} data-passo="${numero[k]}">${dq}${dq ? `<span class="g5-dn">${numero[k]}.</span>` : ""}${p[0]}${p[1] ? ` <span class="perche">${p[1]}</span>` : ""}${fine ? qd : ""}</li>`;
    };
    const corpo = D.passi.map(voce).join("");
    const nota = D.fine ? `<p class="g5-nota${dim ? " g5-fine" : ""}">${D.fine}${dim ? qd : ""}</p>` : "";
    if (stampa) { H("ol", { class: "g5-elenco" }, testo, corpo); if (nota) H("div", {}, testo, nota); return; }
    let i = 0;
    const com = H("div", { class: "comandi g5-comandi" }, lato);
    const indietro = bottone(com, "◀ Passo precedente", () => { if (i > 0) { i--; mostra(); } }, true);
    const avanti = bottone(com, "Passo successivo ▶", () => { if (i < n) { i++; mostra(); } });
    const cont = H("span", { class: "g5-conta", "aria-live": "polite" }, com);
    const elenco = H("ol", { class: "g5-elenco" }, testo, corpo);
    if (nota) H("div", {}, testo, nota);
    const voci = [...elenco.children];
    function mostra() {
      els.forEach(e => {
        const p = +(e.dataset.p || 0), h = (e.dataset.h || "").split(" ").filter(Boolean).map(Number);
        e.style.visibility = i > 0 && p > i ? "hidden" : "";
        const on = i > 0 && h.includes(i); e.classList.toggle("on", on); spessore(e, on && !e.classList.contains("g5-sfondo"));
      });
      voci.forEach(v => {
        const k = +v.dataset.passo, ora = k === i && !v.classList.contains("g5-frase");
        v.classList.toggle("ora", ora); v.classList.toggle("dafare", i > 0 && k > i);
        if (ora) v.setAttribute("aria-current", "step"); else v.removeAttribute("aria-current");
      });
      cont.textContent = `Passaggio ${i} di ${n}`;
      indietro.disabled = i === 0; avanti.disabled = i === n;
      indietro.style.opacity = indietro.disabled ? .5 : 1; avanti.style.opacity = avanti.disabled ? .5 : 1;
    }
    mostra();
  };

  /* G5-2 ─ Retta e circonferenza: la retta si sposta con un cursore */
  ANIM.g5_retta = function (el, stampa) {
    const W = 420, H0 = 270, cx = 210, cy = 115, R = 80;   /* 1 cm = 20 px: raggio 4 cm */
    const box = H("div", {}, el);
    const s = svg(box, W, H0); s.classList.add("g5-svg"); s.setAttribute("data-d", "anim-g5-retta");
    const lett = H("div", { class: "lettura" }, el);
    let d = 6;   /* distanza in mezzi centimetri */
    function disegna() {
      s.innerHTML = "";
      const dp = d * 10, y = cy + dp;
      S("circle", { cx, cy, r: R, fill: g5luce.c2, "fill-opacity": .45, stroke: g5col.k, "stroke-width": 2.2 }, s);
      S("line", { x1: 20, y1: y, x2: W - 20, y2: y, stroke: g5col.c2, "stroke-width": 2.4 }, s);
      S("line", { x1: cx, y1: cy, x2: cx, y2: y, stroke: g5col.c1, "stroke-width": 2, "stroke-dasharray": "6 4" }, s);
      S("polyline", { points: `${cx + 10},${y} ${cx + 10},${y - 10} ${cx},${y - 10}`, fill: "none", stroke: g5col.c1, "stroke-width": 1.5 }, s);
      S("circle", { cx, cy, r: 3.5, fill: g5col.k }, s); g5etich(s, [cx, cy], "O", -14, -4);
      const r2 = R * R - dp * dp; let tipo, pti = 0;
      if (r2 < -1e-9) { tipo = "esterna"; g5etich(s, [cx, y], "H", -16, 20); }
      else if (Math.abs(r2) < 1e-9) { tipo = "tangente"; pti = 1; S("circle", { cx, cy: y, r: 5, fill: g5col.c1 }, s); g5etich(s, [cx, y], "T", -16, 20); }
      else { tipo = "secante"; pti = 2; const h = Math.sqrt(r2); [cx - h, cx + h].forEach((x, k) => { S("circle", { cx: x, cy: y, r: 5, fill: g5col.c1 }, s); g5etich(s, [x, y], k ? "B" : "A", k ? 12 : -12, 20); }); g5etich(s, [cx, y], "H", 14, 20); }
      S("text", { x: cx + 14, y: (cy + y) / 2 + 5, "font-size": 15, fill: g5col.c1, "font-family": "serif", "font-style": "italic" }, s, "d");
      const dd = g5n(d / 2, 1), rr = "4";
      const conf = tipo === "esterna" ? "&gt;" : tipo === "tangente" ? "=" : "&lt;";
      lett.innerHTML = `Raggio <i>r</i> = ${rr} cm, distanza dal centro <i>d</i> = ${dd} cm. Poiché <i>d</i> ${conf} <i>r</i>, la retta è <b>${tipo}</b> e ha ${pti === 0 ? "nessun punto" : pti === 1 ? "un solo punto" : "due punti"} in comune con la circonferenza.`;
    }
    if (!stampa) { const com = H("div", { class: "comandi" }, el); cursore(com, "Distanza d in mezzi cm", 0, 13, d, v => { d = v; disegna(); }); }
    disegna();
  };

  /* G5-3 ─ Due circonferenze: distanza dei centri e raggi con i cursori */
  ANIM.g5_duecirc = function (el, stampa) {
    const W = 520, H0 = 270, cy = 135, U = 18;
    const box = H("div", {}, el);
    const s = svg(box, W, H0); s.classList.add("g5-svg"); s.setAttribute("data-d", "anim-g5-duecirc");
    const lett = H("div", { class: "lettura" }, el);
    let d = 9, r1 = 6, r2 = 4;
    function disegna() {
      s.innerHTML = "";
      const x1 = W / 2 - d * U / 2 - (r1 - r2) * U / 4, x2 = x1 + d * U;
      S("circle", { cx: x1, cy, r: r1 * U, fill: g5luce.c2, "fill-opacity": .35, stroke: g5col.c2, "stroke-width": 2.2 }, s);
      S("circle", { cx: x2, cy, r: r2 * U, fill: g5luce.c1, "fill-opacity": .35, stroke: g5col.c1, "stroke-width": 2.2 }, s);
      if (d > 0) S("line", { x1, y1: cy, x2, y2: cy, stroke: g5col.g, "stroke-width": 1.4, "stroke-dasharray": "5 4" }, s);
      S("circle", { cx: x1, cy, r: 3.5, fill: g5col.c2 }, s); S("circle", { cx: x2, cy, r: 3.5, fill: g5col.c1 }, s);
      S("text", { x: x1 - 6, y: cy + 20, "font-size": 15, fill: g5col.c2, "font-family": "serif", "text-anchor": "end" }, s, "O₁");
      if (d > 0) S("text", { x: x2 + 6, y: cy + 20, "font-size": 15, fill: g5col.c1, "font-family": "serif" }, s, "O₂");
      const som = r1 + r2, dif = Math.abs(r1 - r2);
      let nome, pti;
      if (d === 0 && r1 === r2) { nome = "coincidenti (sono la stessa circonferenza)"; pti = "infiniti"; }
      else if (d === 0) { nome = "concentriche"; pti = "0"; }
      else if (d > som) { nome = "esterne"; pti = "0"; }
      else if (d === som) { nome = "tangenti esternamente"; pti = "1"; }
      else if (d > dif) { nome = "secanti"; pti = "2"; }
      else if (d === dif) { nome = "tangenti internamente"; pti = "1"; }
      else { nome = "una interna all'altra"; pti = "0"; }
      const conf = d > som ? `<i>d</i> &gt; <i>r</i>₁ + <i>r</i>₂` : d === som ? `<i>d</i> = <i>r</i>₁ + <i>r</i>₂` : d > dif ? `|<i>r</i>₁ − <i>r</i>₂| &lt; <i>d</i> &lt; <i>r</i>₁ + <i>r</i>₂` : d === dif ? `<i>d</i> = |<i>r</i>₁ − <i>r</i>₂|` : `<i>d</i> &lt; |<i>r</i>₁ − <i>r</i>₂|`;
      lett.innerHTML = `<i>d</i> = O₁O₂ = ${d}, &ensp; <i>r</i>₁ = ${r1}, &ensp; <i>r</i>₂ = ${r2}, &ensp; <i>r</i>₁ + <i>r</i>₂ = ${som}, &ensp; |<i>r</i>₁ − <i>r</i>₂| = ${dif}.<br>${d === 0 && r1 === r2 ? "" : conf + " → "}le circonferenze sono <b>${nome}</b>; punti in comune ${pti}.`;
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      cursore(com, "Distanza dei centri d", 0, 14, d, v => { d = v; disegna(); });
      cursore(com, "r₁", 1, 7, r1, v => { r1 = v; disegna(); });
      cursore(com, "r₂", 1, 7, r2, v => { r2 = v; disegna(); });
    }
    disegna();
  };

  /* G5-4 ─ L'angolo alla circonferenza: P si trascina lungo la circonferenza */
  ANIM.g5_alla = function (el, stampa) {
    const W = 400, H0 = 320, cx = 200, cy = 160, R = 115;
    const box = H("div", {}, el);
    const s = svg(box, W, H0); s.classList.add("g5-svg"); s.setAttribute("data-d", "anim-g5-alla");
    const lett = H("div", { class: "lettura" }, el);
    let arco = 110, aP = 100;          /* arco AB (gradi) centrato in basso; posizione di P */
    const sfondo = S("g", {}, s), man = g5maniglia(s, "P", g5col.c1);
    function disegna() {
      sfondo.innerHTML = "";
      const aA = 270 - arco / 2, aB = 270 + arco / 2;
      const A = g5pt(cx, cy, R, aA), B = g5pt(cx, cy, R, aB), O = [cx, cy];
      let p = g5norm(aP);
      const sulMinore = p > g5norm(aA) && p < g5norm(aB);
      const vicino = q => Math.min(g5norm(p - q), g5norm(q - p)) < 22;
      if (vicino(aA) || vicino(aB)) { p = sulMinore ? 270 : 90; aP = p; }
      const P = g5pt(cx, cy, R, p);
      S("circle", { cx, cy, r: R, fill: "none", stroke: g5col.k, "stroke-width": 2.2 }, sfondo);
      /* arco su cui insiste l'angolo in P (quello che non contiene P) */
      let d = "", a1 = sulMinore ? aB : aA, a2 = sulMinore ? aA + 360 : aB;
      for (let i = 0; i <= 48; i++) { const q = g5pt(cx, cy, R, a1 + (a2 - a1) * i / 48); d += (i ? " L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }
      S("path", { d, fill: "none", stroke: g5col.c1, "stroke-width": 4.5, "stroke-linecap": "round" }, sfondo);
      const centrale = sulMinore ? 360 - arco : arco, alla = centrale / 2;
      if (!sulMinore) g5arco(sfondo, O, aA, aB, 26, "c2", g5gr(centrale));
      else g5arco(sfondo, O, aB, aA + 360, 22, "c2", g5gr(centrale));
      S("line", { x1: cx, y1: cy, x2: A[0], y2: A[1], stroke: g5col.c2, "stroke-width": 1.8 }, sfondo);
      S("line", { x1: cx, y1: cy, x2: B[0], y2: B[1], stroke: g5col.c2, "stroke-width": 1.8 }, sfondo);
      S("line", { x1: P[0], y1: P[1], x2: A[0], y2: A[1], stroke: g5col.k, "stroke-width": 2 }, sfondo);
      S("line", { x1: P[0], y1: P[1], x2: B[0], y2: B[1], stroke: g5col.k, "stroke-width": 2 }, sfondo);
      let dA = g5dir(P, A), dB = g5dir(P, B); let x1 = dA, x2 = dB; if (g5norm(x2 - x1) > 180) { const t = x1; x1 = x2; x2 = t; }
      g5arco(sfondo, P, x1, x1 + g5norm(x2 - x1), 30, "c1", g5gr(alla));
      S("circle", { cx, cy, r: 3.5, fill: g5col.k }, sfondo); g5etich(sfondo, O, "O", -16, -6);
      g5etich(sfondo, A, "A", -14, 16); g5etich(sfondo, B, "B", 14, 16);
      const ep = g5pt(cx, cy, R + 20, p); g5etich(sfondo, ep, "P", 0, 5, g5col.c1);
      man.setAttribute("transform", `translate(${P[0].toFixed(1)},${P[1].toFixed(1)})`);
      lett.innerHTML = `L'angolo alla circonferenza ∠APB misura <b>${g5gr(alla)}</b>; l'angolo al centro che insiste sullo stesso arco (in rosso) misura ${g5gr(centrale)}${sulMinore ? ", ed è un angolo concavo" : ""}. ` +
        `${g5gr(alla)} è la metà di ${g5gr(centrale)}.` + (sulMinore ? ` Con P sull'arco minore l'angolo in P è il supplementare di ${g5gr(arco / 2)}.` : "");
    }
    if (!stampa) {
      g5trascinaCirc(s, man, cx, cy, a => { aP = a; disegna(); }, () => aP);
      const com = H("div", { class: "comandi" }, el);
      cursore(com, "Ampiezza dell'arco AB (gradi)", 40, 170, arco, v => { arco = v; disegna(); });
    } else man.style.display = "none";
    disegna();
  };

  /* G5-5 ─ Quadrilatero inscritto: i vertici si trascinano lungo la circonferenza */
  ANIM.g5_quadri = function (el, stampa) {
    const W = 400, H0 = 330, cx = 200, cy = 165, R = 120;
    const box = H("div", {}, el);
    const s = svg(box, W, H0); s.classList.add("g5-svg"); s.setAttribute("data-d", "anim-g5-quadri");
    const lett = H("div", { class: "lettura" }, el);
    let ang = [215, 300, 20, 110];      /* A, B, C, D in senso antiorario */
    const fondo = S("g", {}, s); const man = "ABCD".split("").map(t => g5maniglia(s, t));
    function disegna() {
      fondo.innerHTML = "";
      const P = ang.map(a => g5pt(cx, cy, R, a));
      S("circle", { cx, cy, r: R, fill: "none", stroke: g5col.k, "stroke-width": 2.2 }, fondo);
      S("polygon", { points: P.map(p => p.map(v => v.toFixed(1)).join(",")).join(" "), fill: g5luce.c2, "fill-opacity": .5, stroke: g5col.k, "stroke-width": 2.2 }, fondo);
      /* angolo in un vertice = metà dell'arco opposto (fra i due vertici vicini, senza il vertice) */
      const am = [0, 1, 2, 3].map(k => g5norm(ang[(k + 3) % 4] - ang[(k + 1) % 4]) / 2);
      const cols = ["c1", "c3", "c1", "c3"];
      [0, 1, 2, 3].forEach(k => {
        const V = P[k], d1 = g5dir(V, P[(k + 1) % 4]), d2 = g5dir(V, P[(k + 3) % 4]);
        g5arco(fondo, V, d1, d1 + g5norm(d2 - d1), 22, cols[k], g5gr(am[k]));
        const e = g5pt(cx, cy, R + 22, ang[k]); g5etich(fondo, e, "ABCD"[k], 0, 5);
      });
      man.forEach((m, k) => m.setAttribute("transform", `translate(${P[k][0].toFixed(1)},${P[k][1].toFixed(1)})`));
      lett.innerHTML = `∠A = ${g5gr(am[0])}, ∠C = ${g5gr(am[2])}, &ensp; ∠A + ∠C = <b>${g5gr(am[0] + am[2])}</b>; &emsp; ∠B = ${g5gr(am[1])}, ∠D = ${g5gr(am[3])}, &ensp; ∠B + ∠D = <b>${g5gr(am[1] + am[3])}</b>.`;
    }
    if (!stampa) man.forEach((m, k) => g5trascinaCirc(s, m, cx, cy, a => {
      /* il vertice resta fra i due vicini, ad almeno 12° da loro */
      const prev = ang[(k + 3) % 4], next = ang[(k + 1) % 4];
      const span = g5norm(next - prev), rel = g5norm(a - prev);
      if (rel < 12 || rel > span - 12) return;
      ang[k] = g5norm(a); disegna();
    }, () => ang[k]));
    else man.forEach(m => { m.style.display = "none"; });
    disegna();
  };

  /* G5-6 ─ Poligoni regolari: numero dei lati con un cursore */
  ANIM.g5_regolari = function (el, stampa) {
    const W = 400, H0 = 320, cx = 200, cy = 160, R = 125;
    const box = H("div", {}, el);
    const s = svg(box, W, H0); s.classList.add("g5-svg"); s.setAttribute("data-d", "anim-g5-regolari");
    const lett = H("div", { class: "lettura" }, el);
    let n = 6;
    function disegna() {
      s.innerHTML = "";
      const V = [...Array(n)].map((_, k) => g5pt(cx, cy, R, 90 + 360 * k / n));
      const ap = R * Math.cos(Math.PI / n);
      S("circle", { cx, cy, r: R, fill: "none", stroke: g5col.c2, "stroke-width": 1.8 }, s);
      S("polygon", { points: V.map(p => p.map(v => v.toFixed(1)).join(",")).join(" "), fill: g5luce.c2, "fill-opacity": .45, stroke: g5col.k, "stroke-width": 2.2 }, s);
      S("circle", { cx, cy, r: ap, fill: "none", stroke: g5col.c3, "stroke-width": 1.6 }, s);
      const a1 = 90, a2 = 90 + 360 / n;
      g5arco(s, [cx, cy], a1, a2, 24, "c4", "");
      S("line", { x1: cx, y1: cy, x2: V[0][0], y2: V[0][1], stroke: g5col.c2, "stroke-width": 2.2 }, s);
      S("line", { x1: cx, y1: cy, x2: V[1][0], y2: V[1][1], stroke: g5col.c4, "stroke-width": 1.4 }, s);
      const mA = g5pt(cx, cy, ap, 90 + 180 + 180 / n);
      S("line", { x1: cx, y1: cy, x2: mA[0], y2: mA[1], stroke: g5col.c3, "stroke-width": 2.2 }, s);
      S("circle", { cx, cy, r: 3.5, fill: g5col.k }, s);
      S("text", { x: cx + 8, y: cy - R / 2, "font-size": 15, fill: g5col.c2, "font-family": "serif", "font-style": "italic" }, s, "r");
      const mt = g5pt(cx, cy, ap / 2, 90 + 180 + 180 / n); S("text", { x: mt[0] + 10, y: mt[1] + 4, "font-size": 15, fill: g5col.c3, "font-family": "serif", "font-style": "italic" }, s, "a");
      const ac = 360 / n, ai = (n - 2) * 180 / n;
      const f = v => Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) + "°" : "circa " + g5n(v, 1) + "°";
      lett.innerHTML = `Poligono regolare con <b>${n}</b> lati. Angolo al centro 360° : ${n} = ${f(ac)}; angolo interno (${n} − 2) · 180° : ${n} = ${f(ai)}. ` +
        `Il raggio <i>r</i> (blu) va dal centro a un vertice, l'apotema <i>a</i> (verde) dal centro al punto medio di un lato.`;
    }
    if (!stampa) { const com = H("div", { class: "comandi" }, el); cursore(com, "Numero dei lati", 3, 12, n, v => { n = v; disegna(); }); }
    disegna();
  };
  /* G5-7 ─ Asse e bisettrice come luoghi (paragrafo 1): il punto P si sposta sul luogo geometrico (e fuori), le due distanze restano uguali solo sul luogo geometrico.
     Spostata dal G3 il 12/12/2026 (i luoghi si studiano nel G5); usa le funzioni di servizio g3range, g3trascina, g3txt, g3n del blocco G3. */
  ANIM.g5_luogo = function (el, stampa) {
    const bis = el.dataset.modo === "bisettrice";
    let t = bis ? 4.5 : 2.5, o = 0;
    const omax = () => bis ? Math.min(1.5, Math.round(t * Math.tan(28 * Math.PI / 180) * 10) / 10) : 1.5;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const rt = g3range(com, bis ? "P lungo la bisettrice" : "P lungo l'asse", bis ? 1.5 : -3, bis ? 6 : 4, 0.1, t, v => { t = v; o = Math.max(-omax(), Math.min(omax(), o)); ro.imposta(o); disegna(); });
    const ro = g3range(com, "P fuori dal luogo geometrico", -1.5, 1.5, 0.1, o, v => { o = Math.max(-omax(), Math.min(omax(), v)); if (o !== v) ro.imposta(o); disegna(); });
    bottone(com, "riporta P sul luogo geometrico", () => { o = 0; ro.imposta(0); disegna(); }, true);
    const u = 40;
    function disegna() {
      box.innerHTML = ""; const W = 520, Hh = 300, s = svg(box, W, Hh); s.style.maxWidth = "520px"; s.style.margin = "0 auto";
      s.setAttribute("data-d", bis ? "anim-g5_luogo_bis" : "anim-g5_luogo_asse");
      const X = (x, y) => [70 + x * u, 250 - y * u];
      const seg = (p, q, col, w, d) => S("line", { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: col, "stroke-width": w || 2, "stroke-dasharray": d || "" }, s);
      const pt = (p, nome, dx, dy, col) => { S("circle", { cx: p[0], cy: p[1], r: 4, fill: col || C.testo }, s); g3txt(s, p[0] + dx, p[1] + dy, nome, col || C.testo, 17, false, 700); };
      const quad = (v, a, b) => { const ua = [(a[0] - v[0]), (a[1] - v[1])], ub = [(b[0] - v[0]), (b[1] - v[1])], la = Math.hypot(...ua), lb = Math.hypot(...ub), k = 11;
        const p1 = [v[0] + ua[0] / la * k, v[1] + ua[1] / la * k], p3 = [v[0] + ub[0] / lb * k, v[1] + ub[1] / lb * k], p2 = [p1[0] + ub[0] / lb * k, p1[1] + ub[1] / lb * k];
        S("path", { d: `M${p1} L${p2} L${p3}`, fill: "none", stroke: C.testo, "stroke-width": 1.4 }, s); };
      let d1, d2, Pp, testo;
      if (!bis) {
        const A = [1.5, 0], B = [7.5, 0], M = [4.5, 0], P = [4.5 + o, t];
        seg(X(4.5, -1.2), X(4.5, 5.2), C.verde, 2, "7 4"); g3txt(s, X(4.5, 5.2)[0] + 14, X(4.5, 5.2)[1] + 6, "asse", C.verde, 14, true);
        seg(X(...A), X(...B), C.testo, 2.4); quad(X(...M), X(...B), X(4.5, 1));
        [[2.8, 0], [6.2, 0]].forEach(c => seg(X(c[0], -0.17), X(c[0], 0.17), C.testo, 1.8));
        Pp = X(...P); d1 = Math.hypot(P[0] - A[0], P[1] - A[1]); d2 = Math.hypot(P[0] - B[0], P[1] - B[1]);
        seg(Pp, X(...A), C.rosso, 2.2); seg(Pp, X(...B), C.blu, 2.2);
        pt(X(...A), "A", -14, 6); pt(X(...B), "B", 14, 6); pt(X(...M), "M", 12, 20);
        testo = ["PA", "PB"];
      } else {
        const O = [0, 0], a1 = 0, a2 = 64, bb = 32, rad = d => d * Math.PI / 180;
        const P = [t * Math.cos(rad(bb)) - o * Math.sin(rad(bb)), t * Math.sin(rad(bb)) + o * Math.cos(rad(bb))];
        const Hh2 = [P[0], 0], k = P[0] * Math.cos(rad(a2)) + P[1] * Math.sin(rad(a2)), K = [k * Math.cos(rad(a2)), k * Math.sin(rad(a2))];
        seg(X(0, 0), X(10.4, 0), C.testo, 2.2); seg(X(0, 0), X(6.6 * Math.cos(rad(a2)), 6.6 * Math.sin(rad(a2))), C.testo, 2.2);
        seg(X(0, 0), X(10 * Math.cos(rad(bb)), 10 * Math.sin(rad(bb))), C.verde, 2, "7 4");
        const eb = X(10 * Math.cos(rad(bb)), 10 * Math.sin(rad(bb))); g3txt(s, eb[0] - 30, eb[1] + 2, "bisettrice", C.verde, 14, true);
        Pp = X(...P); d1 = Math.hypot(P[0] - Hh2[0], P[1]); d2 = Math.hypot(P[0] - K[0], P[1] - K[1]);
        seg(Pp, X(...Hh2), C.rosso, 2.2); seg(Pp, X(...K), C.blu, 2.2);
        quad(X(...Hh2), X(0, 0), Pp); quad(X(...K), X(0, 0), Pp);
        pt(X(0, 0), "O", -14, 6); pt(X(...Hh2), "H", 0, 22, C.rosso); pt(X(...K), "K", -14, -4, C.blu);
        testo = ["PH", "PK"];
      }
      const ok = Math.abs(o) < 0.05;
      const cP = S("circle", { cx: Pp[0], cy: Pp[1], r: 9, fill: ok ? C.verde : C.arancio, stroke: "#fff", "stroke-width": 2 }, s);
      g3txt(s, Pp[0] + 16, Pp[1] - 10, "P", C.testo, 17, false, 700);
      g3trascina(() => box.querySelector("svg"), cP, (x, y) => {
        const mx = (x - 70) / u, my = (250 - y) / u;
        if (!bis) { t = Math.max(-3, Math.min(4, Math.round(my * 10) / 10)); o = Math.max(-1.5, Math.min(1.5, Math.round((mx - 4.5) * 10) / 10)); }
        else { const rad = Math.PI * 32 / 180; t = Math.max(1.5, Math.min(6, Math.round((mx * Math.cos(rad) + my * Math.sin(rad)) * 10) / 10)); o = Math.max(-omax(), Math.min(omax(), Math.round((-mx * Math.sin(rad) + my * Math.cos(rad)) * 10) / 10)); }
        rt.imposta(t); ro.imposta(o); disegna();
      });
      lett.innerHTML = `<span style="color:#c8373b">${testo[0]} = ${g3n(d1)} cm</span> &emsp; <span style="color:#1f4fa3">${testo[1]} = ${g3n(d2)} cm</span><br>` +
        (ok ? `<b style="color:#1a7a50">P è sul${bis ? "la bisettrice" : "l'asse"}, quindi le due distanze sono uguali, dovunque si trovi P (implicazione necessaria, ⟸).</b>`
            : `P è fuori dal${bis ? "la bisettrice" : "l'asse"} e le due distanze sono diverse. P è più vicino ${bis ? (d1 < d2 ? "al lato OH" : "al lato OK") : (d1 < d2 ? "ad A" : "a B")}. Solo i punti del${bis ? "la bisettrice" : "l'asse"} soddisfano la proprietà (implicazione sufficiente, ⟹).`) +
        " Puoi anche trascinare il punto P con il mouse o con il dito.";
    }
    disegna();
  };
  /* ==== FINE CAPITOLO G5 ==== */
  /* ==== CAPITOLO G6 ==== */
  const g6col = { k: "#2a2620", c1: "#c8373b", c2: "#1f4fa3", c3: "#1a7a50", c4: "#6b47b8", o: "#b4501a", g: "#8a8577" };
  const g6luce = { c1: "#f6d5d5", c2: "#dbe6f7", c3: "#d6ede0", c4: "#e6ddf6", o: "#fbe3cf", g: "#eeeae0", y: "#fbf0c4" };
  const g6n = (v, d) => { const k = Math.pow(10, d === undefined ? 2 : d); return String(Math.round(v * k) / k).replace(".", ",").replace("-", "−"); };
  const g6pt = pts => pts.map(p => p.map(v => v.toFixed(1)).join(",")).join(" ");
  /* trascinamento di un punto in un svg (mouse, dito e tastiera); mosso(x, y, tastiera) riceve le coordinate del viewBox */
  function g6trascina(s, g, mosso, passoTastiera) {
    let attivo = false;
    const pt = e => { const p = s.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(s.getScreenCTM().inverse()); };
    g.addEventListener("pointerdown", e => { attivo = true; g.setPointerCapture(e.pointerId); e.preventDefault(); });
    g.addEventListener("pointermove", e => { if (!attivo) return; const p = pt(e); mosso(p.x, p.y, false); });
    const fine = () => { attivo = false; };
    g.addEventListener("pointerup", fine); g.addEventListener("pointercancel", fine);
    g.addEventListener("keydown", e => {
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (!d) return; e.preventDefault(); mosso(d[0] * passoTastiera, d[1] * passoTastiera, true);
    });
  }

  /* G6-1 ─ Dimostrazioni e costruzioni passo passo (figura e passaggi da window.G6_PASSI, scritti da teoria_capG6.py).
     Come nei capitoli G3 e G4: elenco dei passaggi sempre visibile; passo 0 = figura completa e passaggi neri; poi il passaggio
     corrente è evidenziato, i fatti neri, quelli da fare grigi; i pulsanti stanno sopra l'elenco e non si spostano. */
  ANIM.g6_passi = function (el, stampa) {
    const D = (window.G6_PASSI || {})[el.dataset.chiave]; if (!D) return;
    const box = H("div", {}, el); box.innerHTML = D.svg;
    const s = box.querySelector("svg"); s.classList.add("g6-svg");
    const els = [...s.querySelectorAll("[data-p], [data-h]")], n = D.passi.length;
    function spessore(e, on) {
      const t = e.matches("line, polyline") ? [e] : [...e.querySelectorAll("line, polyline")];
      t.forEach(x => { if (!x.dataset.sw) x.dataset.sw = x.getAttribute("stroke-width") || "1"; x.setAttribute("stroke-width", on ? +x.dataset.sw * 1.7 : x.dataset.sw); });
    }
    const qd = '<span class="fine-dim" aria-label="fine della dimostrazione">□</span>';
    const dim = D.tipo === "dim";
    const ultimo = k => dim && !D.fine && k === n - 1;
    const voce = (p, k) => `<li${ultimo(k) ? ' class="g6-fine"' : ""}>${p[0]}${p[1] ? ` <span class="perche">${p[1]}</span>` : ""}${ultimo(k) ? qd : ""}</li>`;
    const corpo = D.passi.map(voce).join("");
    const nota = D.fine ? `<p class="g6-nota${dim ? " g6-fine" : ""}">${D.fine}${dim ? qd : ""}</p>` : "";
    if (stampa) { H("ol", { class: "g6-elenco" }, el, corpo); if (nota) H("div", {}, el, nota); return; }
    let i = 0;
    const com = H("div", { class: "comandi g6-comandi" }, el);
    const indietro = bottone(com, "◀ Passo precedente", () => { if (i > 0) { i--; mostra(); } }, true);
    const avanti = bottone(com, "Passo successivo ▶", () => { if (i < n) { i++; mostra(); } });
    const cont = H("span", { class: "g6-conta", "aria-live": "polite" }, com);
    const elenco = H("ol", { class: "g6-elenco" }, el, corpo);
    if (nota) H("div", {}, el, nota);
    const voci = [...elenco.children];
    function mostra() {
      els.forEach(e => {
        const p = +(e.dataset.p || 0), h = (e.dataset.h || "").split(" ").filter(Boolean).map(Number);
        e.style.visibility = i > 0 && p > i ? "hidden" : "";
        const on = i > 0 && h.includes(i); e.classList.toggle("on", on); spessore(e, on && !e.classList.contains("g6-sfondo"));
      });
      voci.forEach((v, k) => { v.classList.toggle("ora", k + 1 === i); v.classList.toggle("dafare", i > 0 && k + 1 > i); });
      if (i > 0) voci[i - 1].setAttribute("aria-current", "step"); voci.forEach((v, k) => { if (k + 1 !== i) v.removeAttribute("aria-current"); });
      cont.textContent = `Passaggio ${i} di ${n}`;
      indietro.disabled = i === 0; avanti.disabled = i === n;
      indietro.style.opacity = indietro.disabled ? .5 : 1; avanti.style.opacity = avanti.disabled ? .5 : 1;
    }
    mostra();
  };

  /* G6-2 ─ Dal parallelogramma al rettangolo: il triangolo tagliato scorre lungo la base (cursore, nessun movimento automatico) */
  ANIM.g6_taglia = function (el, stampa) {
    const U = 40, O = 24, W = 8 * U + 2 * O + 10, Hh = 3 * U + 2 * O;
    const X = x => O + x * U, Y = y => O + (3 - y) * U;
    const s = svg(H("div", {}, el), W, Hh); s.classList.add("g6-svg"); s.setAttribute("data-d", "anim-g6-taglia"); s.style.maxWidth = "430px";
    for (let x = 0; x <= 8; x++) S("line", { x1: X(x), y1: Y(0), x2: X(x), y2: Y(3), stroke: "#e2dccd", "stroke-width": 1 }, s);
    for (let y = 0; y <= 3; y++) S("line", { x1: X(0), y1: Y(y), x2: X(8), y2: Y(y), stroke: "#e2dccd", "stroke-width": 1 }, s);
    S("polygon", { points: g6pt([[X(2), Y(0)], [X(6), Y(0)], [X(6), Y(3)], [X(2), Y(3)]]), fill: g6luce.c2, stroke: g6col.c2, "stroke-width": 2 }, s);
    S("polygon", { points: g6pt([[X(6), Y(0)], [X(8), Y(3)], [X(6), Y(3)]]), fill: "none", stroke: g6col.g, "stroke-width": 1.4, "stroke-dasharray": "5 4" }, s);
    const tri = S("polygon", { fill: g6luce.c1, stroke: g6col.c1, "stroke-width": 2.2 }, s);
    S("line", { x1: X(2), y1: Y(0), x2: X(2), y2: Y(3), stroke: g6col.k, "stroke-width": 1.4, "stroke-dasharray": "4 3" }, s);
    const lett = H("div", { class: "g6-lettura", "aria-live": "polite" }, el);
    function disegna(t) {
      const dx = 6 * t;
      tri.setAttribute("points", g6pt([[X(0 + dx), Y(0)], [X(2 + dx), Y(3)], [X(2 + dx), Y(0)]]));
      lett.innerHTML = t === 0 ? "Parallelogramma di base 6 e altezza 3, area 18 quadretti." : t === 1 ? "Rettangolo di base 6 e altezza 3, fatto degli stessi due pezzi, area 18 quadretti."
        : "Il triangolo rosso scorre parallelamente alla base. I pezzi non cambiano, quindi l'area resta 18 quadretti.";
    }
    if (stampa) { disegna(0.55); return; }
    const com = H("div", { class: "comandi g6-cursore" }, el);
    cursore(com, "Sposta il triangolo", 0, 100, 0, v => disegna(v / 100));
    disegna(0);
  };

  /* G6-3 ─ Triangoli con la stessa base e il vertice su una parallela: l'area non cambia */
  ANIM.g6_triangoli = function (el, stampa) {
    const U = 40, W = 420, Hh = 200, yB = 165, yC = 45, xA = 110, xB = 310;
    const s = svg(H("div", {}, el), W, Hh); s.classList.add("g6-svg"); s.setAttribute("data-d", "anim-g6-triangoli");
    S("line", { x1: 10, y1: yC, x2: W - 10, y2: yC, stroke: g6col.g, "stroke-width": 1.4, "stroke-dasharray": "6 4" }, s);
    S("line", { x1: 10, y1: yB, x2: W - 10, y2: yB, stroke: g6col.g, "stroke-width": 1, "stroke-dasharray": "2 4" }, s);
    const tri = S("polygon", { fill: g6luce.c2, stroke: g6col.c2, "stroke-width": 2.2, "stroke-linejoin": "round" }, s);
    const alt = S("line", { stroke: g6col.c1, "stroke-width": 1.6, "stroke-dasharray": "4 3" }, s);
    S("text", { x: xA - 6, y: yB + 20, "font-size": 16, "font-family": "serif", "text-anchor": "middle", fill: g6col.k }, s, "A");
    S("text", { x: xB + 6, y: yB + 20, "font-size": 16, "font-family": "serif", "text-anchor": "middle", fill: g6col.k }, s, "B");
    const nc = S("text", { y: yC - 10, "font-size": 16, "font-family": "serif", "text-anchor": "middle", fill: g6col.k }, s, "C");
    const g = S("g", { tabindex: 0, role: "button", "aria-label": "vertice C: trascinalo o usa le frecce", class: "g6-vertice" }, s);
    S("circle", { r: 15, fill: "transparent" }, g); S("circle", { r: 6.5, fill: "#fff", stroke: g6col.c1, "stroke-width": 2.5, class: "g6-maniglia" }, g);
    const lett = H("div", { class: "g6-lettura", "aria-live": "polite" }, el);
    let xC = 170;
    function disegna() {
      tri.setAttribute("points", g6pt([[xA, yB], [xB, yB], [xC, yC]]));
      alt.setAttribute("x1", xC); alt.setAttribute("y1", yC); alt.setAttribute("x2", xC); alt.setAttribute("y2", yB);
      g.setAttribute("transform", `translate(${xC},${yC})`); nc.setAttribute("x", xC);
      const b = (xB - xA) / U, h = (yB - yC) / U, l1 = Math.hypot(xC - xA, yB - yC) / U, l2 = Math.hypot(xC - xB, yB - yC) / U;
      lett.innerHTML = `base AB = ${g6n(b, 1)}, altezza = ${g6n(h, 1)}, area = ${g6n(b * h / 2, 1)} (sempre la stessa); perimetro ≈ ${g6n(b + l1 + l2, 1)} (cambia)`;
    }
    disegna(); if (stampa) return;
    g6trascina(s, g, (x, y, tast) => { xC = Math.max(20, Math.min(W - 20, tast ? xC + x : x)); disegna(); }, 8);
  };

  /* G6-4 ─ Pitagora per equiscomponibilità: due quadrati di lato a + b con gli stessi quattro triangoli */
  ANIM.g6_pitagora = function (el, stampa) {
    const L = 200, P = 12;
    const due = H("div", { class: "g6-due" }, el);
    const s1 = svg(due, L + 2 * P, L + 2 * P), s2 = svg(due, L + 2 * P, L + 2 * P);
    [s1, s2].forEach(s => s.classList.add("g6-svg")); s1.setAttribute("data-d", "anim-g6-pitagora"); s2.setAttribute("data-d", "anim-g6-pitagora-2");
    const lett = H("div", { class: "g6-lettura", "aria-live": "polite" }, el);
    function disegna(a) {
      const b = 5 - a, k = L / 5, A = a * k, B = b * k, q = (x, y) => [P + x, P + L - y];
      [s1, s2].forEach(s => { while (s.firstChild) s.removeChild(s.firstChild); });
      const poli = (s, pts, f, st) => S("polygon", { points: g6pt(pts.map(p => q(p[0], p[1]))), fill: f, stroke: st || g6col.k, "stroke-width": 1.6, "stroke-linejoin": "round" }, s);
      poli(s1, [[0, 0], [L, 0], [L, L], [0, L]], "#fff");
      poli(s1, [[A, 0], [L, A], [B, L], [0, B]], g6luce.c1, g6col.c1);
      [[[0, 0], [A, 0], [0, B]], [[A, 0], [L, 0], [L, A]], [[L, A], [L, L], [B, L]], [[B, L], [0, L], [0, B]]].forEach(t => poli(s1, t, g6luce.y));
      poli(s2, [[0, 0], [L, 0], [L, L], [0, L]], "#fff");
      poli(s2, [[0, 0], [A, 0], [A, A], [0, A]], g6luce.c2, g6col.c2); poli(s2, [[A, A], [L, A], [L, L], [A, L]], g6luce.c3, g6col.c3);
      [[[A, 0], [L, 0], [A, A]], [[L, 0], [L, A], [A, A]], [[0, A], [A, A], [0, L]], [[A, A], [A, L], [0, L]]].forEach(t => poli(s2, t, g6luce.y));
      const tx = (s, x, y, t, c) => S("text", { x: q(x, y)[0], y: q(x, y)[1] + 5, "font-size": 15, "font-family": "serif", "font-style": "italic", "text-anchor": "middle", fill: c, "font-weight": 700 }, s, t);
      tx(s1, L / 2, L / 2, "c²", g6col.c1);
      if (A > 28) tx(s2, A / 2, A / 2, "a²", g6col.c2);
      tx(s2, A + B / 2, A + B / 2, "b²", g6col.c3);
      const c2 = a * a + b * b;
      lett.innerHTML = `a = ${g6n(a)}, b = ${g6n(b)} &emsp; a<sup>2</sup> + b<sup>2</sup> = ${g6n(a * a)} + ${g6n(b * b)} = ${g6n(c2)} = c<sup>2</sup>`;
    }
    if (stampa) { disegna(1.8); return; }
    const com = H("div", { class: "comandi g6-cursore" }, el);
    const l = H("label", {}, com, "Cateto <i>a</i> ");
    const r = H("input", { type: "range", min: 5, max: 25, value: 18, step: 1, "aria-label": "lunghezza del cateto a" }, l);
    r.addEventListener("input", () => disegna(+r.value / 10));
    disegna(1.8);
  };
  /* ==== FINE CAPITOLO G6 ==== */
  /* ==== CAPITOLO G7 ==== */
  const g7col = { k: "#2a2620", c1: "#c8373b", c2: "#1f4fa3", c3: "#1a7a50", c4: "#6b47b8", o: "#b4501a", g: "#8a8577" };
  const g7luce = { c1: "#f6d5d5", c2: "#dbe6f7", c3: "#d6ede0", c4: "#e6ddf6", o: "#fbe3cf", g: "#eeeae0" };
  const g7n = (v, d) => { const k = Math.pow(10, d === undefined ? 2 : d); return String(Math.round(v * k) / k).replace(".", ",").replace("-", "−"); };
  const g7pt = pts => pts.map(p => p.map(v => v.toFixed(1)).join(",")).join(" ");
  const g7fr = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
  const g7mcd = (a, b) => (b ? g7mcd(b, a % b) : a);
  /* multiplo razionale di π scritto in forma esatta: (n/d)π → 4π, π/3, 5π/2 */
  function g7pi(n, d) {
    const m = g7mcd(n, d); n /= m; d /= m;
    const num = (n === 1 ? "" : String(n)) + "π";
    return d === 1 ? num : g7fr(num, d);
  }
  /* trascinamento di un punto (mouse, dito e tastiera); mosso(x, y, tastiera) riceve le coordinate del viewBox */
  function g7trascina(s, g, mosso, passo) {
    let attivo = false;
    const pt = e => { const p = s.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(s.getScreenCTM().inverse()); };
    g.addEventListener("pointerdown", e => { attivo = true; g.setPointerCapture(e.pointerId); e.preventDefault(); });
    g.addEventListener("pointermove", e => { if (!attivo) return; const p = pt(e); mosso(p.x, p.y, false); });
    const fine = () => { attivo = false; };
    g.addEventListener("pointerup", fine); g.addEventListener("pointercancel", fine);
    g.addEventListener("keydown", e => {
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (!d) return; e.preventDefault(); mosso(d[0] * passo, d[1] * passo, true);
    });
  }
  function g7maniglia(s, nome, col) {
    const g = S("g", { class: "g7-vertice", tabindex: 0, role: "button", "aria-label": "punto " + nome + ": trascinalo o usa le frecce" }, s);
    S("circle", { r: 15, fill: "transparent" }, g);
    S("circle", { r: 6.5, fill: "#fff", stroke: col || g7col.k, "stroke-width": 2.5, class: "g7-maniglia" }, g);
    return g;
  }
  const g7t = (s, x, y, t, col, an, sz, it) => S("text", { x, y, "font-size": sz || 16, "text-anchor": an || "middle", fill: col || g7col.k, "font-family": "serif", "font-style": it ? "italic" : "normal" }, s, t);

  /* G7-1 ─ Dimostrazioni e costruzioni passo passo (figura e passaggi da window.G7_PASSI, scritti da teoria_capG7.py).
     Copia di ANIM.g5_passi (formato «proposta A» deciso dal docente il 12/12/2026) con il prefisso g7. */
  ANIM.g7_passi = function (el, stampa) {
    const D = (window.G7_PASSI || {})[el.dataset.chiave]; if (!D) return;
    const dim = D.tipo === "dim";
    let lato = el, testo = el;
    if (dim) {
      const t = el.querySelector(":scope > .anim-titolo"); if (t) t.remove();
      el.classList.add("g7-dimanim");
      const corpo = H("div", { class: "g7-dimcorpo" }, el);
      lato = H("div", { class: "g7-dimlato" }, corpo); testo = H("div", { class: "g7-dimtesto" }, corpo);
    }
    const box = H("div", { class: "g7-pbox" }, lato); box.innerHTML = D.svg;
    const s = box.querySelector("svg"); s.classList.add("g7-svg");
    const els = [...s.querySelectorAll("[data-p], [data-h]")];
    function spessore(e, on) {
      const t = e.matches("line, polyline") ? [e] : [...e.querySelectorAll("line, polyline")];
      t.forEach(x => { if (!x.dataset.sw) x.dataset.sw = x.getAttribute("stroke-width") || "1"; x.setAttribute("stroke-width", on ? +x.dataset.sw * 1.7 : x.dataset.sw); });
    }
    const qd = '<span class="fine-dim" aria-label="fine della dimostrazione">□</span>';
    const frase = p => p[2] === 1;
    const n = D.passi.filter(p => !frase(p)).length;
    let ultimo = -1; D.passi.forEach((p, k) => { if (!frase(p)) ultimo = k; });
    const numero = []; let c = 0;
    D.passi.forEach((p, k) => { if (!frase(p)) c++; numero[k] = frase(p) ? c + 1 : c; });
    const voce = (p, k) => {
      const dq = dim && k === 0 ? '<span class="g7-dimq">Dim.</span>' : "";
      if (frase(p)) return `<li class="g7-frase${dq ? " g7-dimprima" : ""}" data-passo="${numero[k]}">${dq}<span class="g7-fr">${p[0]}</span></li>`;
      const fine = dim && !D.fine && k === ultimo;
      const cl = [dq ? "g7-dimprima" : "", fine ? "g7-fine" : ""].filter(Boolean).join(" ");
      return `<li value="${numero[k]}"${cl ? ` class="${cl}"` : ""} data-passo="${numero[k]}">${dq}${dq ? `<span class="g7-dn">${numero[k]}.</span>` : ""}${p[0]}${p[1] ? ` <span class="perche">${p[1]}</span>` : ""}${fine ? qd : ""}</li>`;
    };
    const corpo = D.passi.map(voce).join("");
    const nota = D.fine ? `<p class="g7-nota${dim ? " g7-fine" : ""}">${D.fine}${dim ? qd : ""}</p>` : "";
    if (stampa) { H("ol", { class: "g7-elenco" }, testo, corpo); if (nota) H("div", {}, testo, nota); return; }
    let i = 0;
    const com = H("div", { class: "comandi g7-comandi" }, lato);
    const indietro = bottone(com, "◀ Passo precedente", () => { if (i > 0) { i--; mostra(); } }, true);
    const avanti = bottone(com, "Passo successivo ▶", () => { if (i < n) { i++; mostra(); } });
    const cont = H("span", { class: "g7-conta", "aria-live": "polite" }, com);
    const elenco = H("ol", { class: "g7-elenco" }, testo, corpo);
    if (nota) H("div", {}, testo, nota);
    const voci = [...elenco.children];
    function mostra() {
      els.forEach(e => {
        const p = +(e.dataset.p || 0), h = (e.dataset.h || "").split(" ").filter(Boolean).map(Number);
        e.style.visibility = i > 0 && p > i ? "hidden" : "";
        const on = i > 0 && h.includes(i); e.classList.toggle("on", on); spessore(e, on && !e.classList.contains("g7-sfondo"));
      });
      voci.forEach(v => {
        const k = +v.dataset.passo, ora = k === i && !v.classList.contains("g7-frase");
        v.classList.toggle("ora", ora); v.classList.toggle("dafare", i > 0 && k > i);
        if (ora) v.setAttribute("aria-current", "step"); else v.removeAttribute("aria-current");
      });
      cont.textContent = `Passaggio ${i} di ${n}`;
      indietro.disabled = i === 0; avanti.disabled = i === n;
      indietro.style.opacity = indietro.disabled ? .5 : 1; avanti.style.opacity = avanti.disabled ? .5 : 1;
    }
    mostra();
  };

  /* G7-2 ─ Perimetri e aree di triangoli simili: il triangolo grande ha i lati k volte quelli del piccolo;
     con k intero è diviso in k · k triangolini congruenti al piccolo */
  ANIM.g7_simili = function (el, stampa) {
    const W = 520, H0 = 232, U = 54, u = [1, 0], v = [0.32, -0.85], O1 = [22, 205], O2 = [120, 205];
    const s = svg(H("div", {}, el), W, H0); s.classList.add("g7-svg"); s.setAttribute("data-d", "anim-g7-simili");
    const lett = H("div", { class: "g7-lettura", "aria-live": "polite" }, el);
    let k = 3;
    const P = (O, a, b, sc) => [O[0] + sc * (a * u[0] + b * v[0]), O[1] + sc * (a * u[1] + b * v[1])];
    function disegna() {
      while (s.firstChild) s.removeChild(s.firstChild);
      S("polygon", { points: g7pt([P(O1, 0, 0, U), P(O1, 1, 0, U), P(O1, 0, 1, U)]), fill: g7luce.c1, stroke: g7col.c1, "stroke-width": 2.2, "stroke-linejoin": "round" }, s);
      const sc = U * k;
      S("polygon", { points: g7pt([P(O2, 0, 0, sc), P(O2, 1, 0, sc), P(O2, 0, 1, sc)]), fill: g7luce.c2, stroke: g7col.c2, "stroke-width": 2.2, "stroke-linejoin": "round" }, s);
      if (Number.isInteger(k)) {
        for (let j = 1; j < k; j++) {
          [[P(O2, 0, j, U), P(O2, k - j, j, U)], [P(O2, j, 0, U), P(O2, j, k - j, U)], [P(O2, j, 0, U), P(O2, 0, j, U)]].forEach(([a, b]) =>
            S("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: g7col.c2, "stroke-width": 1, opacity: .75 }, s));
        }
        S("polygon", { points: g7pt([P(O2, 0, 0, U), P(O2, 1, 0, U), P(O2, 0, 1, U)]), fill: g7luce.c1, stroke: g7col.c1, "stroke-width": 1.6 }, s);
      }
      g7t(s, P(O1, 0.45, 0, U)[0], O1[1] + 18, "1", g7col.c1, "middle", 15);
      g7t(s, P(O2, 0.5, 0, sc)[0], O2[1] + 18, g7n(k, 1), g7col.c2, "middle", 15);
      const kk = g7n(k, 1), k2 = g7n(k * k, 2);
      lett.innerHTML = `Rapporto dei lati <i>k</i> = ${kk}; rapporto dei perimetri = ${kk}; rapporto delle aree = <i>k</i><sup>2</sup> = ${k2}` +
        (Number.isInteger(k) ? `; il triangolo rosso sta ${k * k} volte in quello blu` : "");
    }
    if (!stampa) { const com = H("div", { class: "comandi" }, el); cursore(com, "Rapporto k in mezze unità", 2, 8, 6, x => { k = x / 2; disegna(); }); }
    disegna();
  };

  /* G7-3 ─ I teoremi di Euclide sulla semicirconferenza: A si trascina lungo la semicirconferenza di diametro BC */
  ANIM.g7_euclide = function (el, stampa) {
    const W = 520, H0 = 260, cx = 260, cy = 220, r = 200, U = 40;   /* BC = 10 unità */
    const s = svg(H("div", {}, el), W, H0); s.classList.add("g7-svg"); s.setAttribute("data-d", "anim-g7-euclide");
    S("path", { d: `M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}`, fill: "none", stroke: g7col.g, "stroke-width": 1.4, "stroke-dasharray": "5 4" }, s);
    const tri = S("polygon", { fill: g7luce.c2, stroke: g7col.k, "stroke-width": 2.2, "stroke-linejoin": "round" }, s);
    const alt = S("line", { stroke: g7col.c1, "stroke-width": 2.2 }, s);
    const qH = S("polyline", { fill: "none", stroke: g7col.c1, "stroke-width": 1.5 }, s);
    g7t(s, cx - r - 4, cy + 20, "B", g7col.k, "middle"); g7t(s, cx + r + 4, cy + 20, "C", g7col.k, "middle");
    const nA = g7t(s, 0, 0, "A"), nH = g7t(s, 0, cy + 20, "H");
    const g = g7maniglia(s, "A", g7col.c1);
    const lett = H("div", { class: "g7-lettura", "aria-live": "polite" }, el);
    let ang = 120;
    function disegna() {
      const t = ang * Math.PI / 180, A = [cx + r * Math.cos(t), cy - r * Math.sin(t)], Hh = [A[0], cy];
      tri.setAttribute("points", g7pt([[cx - r, cy], [cx + r, cy], A]));
      alt.setAttribute("x1", A[0]); alt.setAttribute("y1", A[1]); alt.setAttribute("x2", Hh[0]); alt.setAttribute("y2", cy);
      const sg = A[0] < cx ? 1 : -1;
      qH.setAttribute("points", g7pt([[Hh[0] + 10 * sg, cy], [Hh[0] + 10 * sg, cy - 10], [Hh[0], cy - 10]]));
      g.setAttribute("transform", `translate(${A[0]},${A[1]})`);
      nA.setAttribute("x", A[0] + (A[0] < cx ? -14 : 14)); nA.setAttribute("y", A[1] - 10); nH.setAttribute("x", Hh[0] - 14 * sg);
      const bh = (Hh[0] - (cx - r)) / U, hc = (cx + r - Hh[0]) / U, ah = (cy - A[1]) / U, ab = Math.hypot(A[0] - (cx - r), A[1] - cy) / U;
      lett.innerHTML = `BH = ${g7n(bh)}, HC = ${g7n(hc)}, AH = ${g7n(ah)}, AB = ${g7n(ab)} (BC = 10)<br>` +
        `secondo teorema → AH<sup>2</sup> = ${g7n(ah * ah)} e BH · HC = ${g7n(bh * hc)}; primo teorema → AB<sup>2</sup> = ${g7n(ab * ab)} e BC · BH = ${g7n(10 * bh)}`;
    }
    disegna(); if (stampa) return;
    g7trascina(s, g, (x, y, tast) => {
      if (tast) ang = Math.max(8, Math.min(172, ang - x / 2 - y / 2));
      else ang = Math.max(8, Math.min(172, Math.atan2(cy - y, x - cx) * 180 / Math.PI));
      disegna();
    }, 4);
  };

  /* G7-4 ─ Corde e secanti per un punto: il prodotto PA · PB non dipende dalla retta */
  ANIM.g7_corde = function (el, stampa) {
    const W = 520, H0 = 280, cx = 300, cy = 140, U = 20, R = 5;   /* raggio 5 unità */
    const s = svg(H("div", {}, el), W, H0); s.classList.add("g7-svg"); s.setAttribute("data-d", "anim-g7-corde");
    const lett = H("div", { class: "g7-lettura", "aria-live": "polite" }, el);
    let d = 3, phi = 70;   /* distanza di P dal centro (unità) e angolo della retta blu */
    const inters = (P, ang) => {   /* intersezioni della retta per P con direzione ang (gradi) con la circonferenza, in unità */
      const u = [Math.cos(ang * Math.PI / 180), Math.sin(ang * Math.PI / 180)], f = [P[0], P[1]];
      const b = 2 * (f[0] * u[0] + f[1] * u[1]), c = f[0] * f[0] + f[1] * f[1] - R * R, D = b * b - 4 * c;
      if (D < 0) return [];
      return [(-b - Math.sqrt(D)) / 2, (-b + Math.sqrt(D)) / 2].map(t => [P[0] + t * u[0], P[1] + t * u[1]]);
    };
    const X = q => [cx + q[0] * U, cy - q[1] * U];
    function disegna() {
      while (s.firstChild) s.removeChild(s.firstChild);
      S("circle", { cx, cy, r: R * U, fill: g7luce.c2, "fill-opacity": .4, stroke: g7col.k, "stroke-width": 2.2 }, s);
      S("circle", { cx, cy, r: 3, fill: g7col.k }, s); g7t(s, cx + 12, cy + 16, "O", g7col.k, "middle", 14);
      const P = [-d, 0], Pp = X(P);
      const angR = Math.atan2(1.2 - P[1], 0.8 - P[0]) * 180 / Math.PI;
      const righe = [];
      [[angR, g7col.c1, ["A", "B"]], [phi, g7col.c2, ["C", "D"]]].forEach(([a, col, nomi]) => {
        const u = [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)];
        const e1 = X([P[0] - 12 * u[0], P[1] - 12 * u[1]]), e2 = X([P[0] + 12 * u[0], P[1] + 12 * u[1]]);
        S("line", { x1: e1[0], y1: e1[1], x2: e2[0], y2: e2[1], stroke: col, "stroke-width": 2 }, s);
        const I2 = inters(P, a);
        if (I2.length === 2) {
          const pr = Math.hypot(I2[0][0] - P[0], I2[0][1] - P[1]) * Math.hypot(I2[1][0] - P[0], I2[1][1] - P[1]);
          I2.sort((p, q) => Math.hypot(p[0] - P[0], p[1] - P[1]) - Math.hypot(q[0] - P[0], q[1] - P[1]));
          I2.forEach((q, i) => { const Q = X(q); S("circle", { cx: Q[0], cy: Q[1], r: 4.5, fill: col }, s); g7t(s, Q[0] + (q[0] > 0 ? 14 : -14), Q[1] + (q[1] > 0 ? -8 : 18), nomi[i], col, "middle", 15); });
          righe.push(`P${nomi[0]} · P${nomi[1]} = ${g7n(Math.hypot(I2[0][0] - P[0], I2[0][1] - P[1]))} · ${g7n(Math.hypot(I2[1][0] - P[0], I2[1][1] - P[1]))} = ${g7n(pr)}`);
        } else righe.push(`la retta ${col === g7col.c1 ? "rossa" : "blu"} non incontra la circonferenza`);
      });
      S("circle", { cx: Pp[0], cy: Pp[1], r: 5, fill: g7col.k }, s); g7t(s, Pp[0] - 4, Pp[1] + 22, "P", g7col.k, "middle", 16);
      let tang = "";
      if (d > R) {
        const t = Math.sqrt(d * d - R * R), a0 = Math.acos(R / d), T = [-R * Math.cos(a0), R * Math.sin(a0)], Tp = X(T);
        S("line", { x1: Pp[0], y1: Pp[1], x2: Tp[0], y2: Tp[1], stroke: g7col.c3, "stroke-width": 2, "stroke-dasharray": "6 4" }, s);
        S("circle", { cx: Tp[0], cy: Tp[1], r: 4, fill: g7col.c3 }, s); g7t(s, Tp[0] - 12, Tp[1] - 8, "T", g7col.c3, "middle", 15);
        tang = `; tangente PT<sup>2</sup> = ${g7n(t * t)}`;
      }
      lett.innerHTML = `P ${d < R ? "è interno" : d === R ? "sta sulla circonferenza" : "è esterno"} (OP = ${g7n(d, 1)}, raggio 5)<br>` + righe.join("; ") + tang;
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      cursore(com, "Distanza OP in mezze unità", 0, 18, 6, x => { d = x / 2; disegna(); });
      cursore(com, "Angolo della retta blu", 0, 179, phi, x => { phi = x; disegna(); });
    }
    disegna();
  };

  /* G7-5 ─ Poligoni regolari inscritti e circoscritti: perimetri e aree che si avvicinano a π */
  ANIM.g7_poligoni = function (el, stampa) {
    const W = 300, H0 = 300, cx = 150, cy = 150, r = 105, N = [3, 4, 6, 12, 24, 48, 96];
    const s = svg(H("div", {}, el), W, H0); s.classList.add("g7-svg"); s.setAttribute("data-d", "anim-g7-poligoni");
    const lett = H("div", { class: "g7-lettura", "aria-live": "polite" }, el);
    let i = 2;
    const f4 = (v, su) => (su ? Math.ceil(v * 1e4 - 1e-7) : Math.floor(v * 1e4 + 1e-7)) / 1e4;
    const q = v => v.toFixed(4).replace(".", ",");
    function disegna() {
      while (s.firstChild) s.removeChild(s.firstChild);
      const n = N[i], Rc = r / Math.cos(Math.PI / n);
      const pts = (rr) => [...Array(n)].map((_, k) => [cx + rr * Math.cos(Math.PI / 2 + 2 * Math.PI * k / n), cy - rr * Math.sin(Math.PI / 2 + 2 * Math.PI * k / n)]);
      S("polygon", { points: g7pt(pts(Rc)), fill: g7luce.c1, "fill-opacity": .5, stroke: g7col.c1, "stroke-width": 1.6 }, s);
      S("circle", { cx, cy, r, fill: "#fff", stroke: g7col.k, "stroke-width": 2 }, s);
      S("polygon", { points: g7pt(pts(r)), fill: g7luce.c2, "fill-opacity": .6, stroke: g7col.c2, "stroke-width": 1.6 }, s);
      S("circle", { cx, cy, r: 3, fill: g7col.k }, s);
      const pi_ = n * Math.sin(Math.PI / n), Pi_ = n * Math.tan(Math.PI / n), ai = n * Math.sin(2 * Math.PI / n) / 2;
      lett.innerHTML = `${n} lati → perimetri divisi per il diametro, inscritto ${q(f4(pi_, false))} e circoscritto ${q(f4(Pi_, true))}; ` +
        `aree divise per <i>r</i><sup>2</sup>, inscritto ${q(f4(ai, false))} e circoscritto ${q(f4(Pi_, true))}; π ≈ 3,1416`;
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      const rr = cursore(com, "Numero dei lati", 0, N.length - 1, i, x => { i = x; disegna(); o.textContent = N[x]; });
      const o = rr.parentNode.querySelector("output"); o.textContent = N[i];
    }
    disegna();
  };

  /* G7-6 ─ Lunghezza dell'arco e area del settore in un cerchio di raggio 6 cm */
  ANIM.g7_settore = function (el, stampa) {
    const W = 300, H0 = 280, cx = 150, cy = 140, r = 120;
    const s = svg(H("div", {}, el), W, H0); s.classList.add("g7-svg"); s.setAttribute("data-d", "anim-g7-settore");
    const lett = H("div", { class: "g7-lettura", "aria-live": "polite" }, el);
    let a = 120;
    function disegna() {
      while (s.firstChild) s.removeChild(s.firstChild);
      S("circle", { cx, cy, r, fill: "#fff", stroke: g7col.k, "stroke-width": 1.8 }, s);
      const t = a * Math.PI / 180, E = [cx + r * Math.cos(t), cy - r * Math.sin(t)], grande = a > 180 ? 1 : 0;
      if (a < 360) {
        S("path", { d: `M${cx} ${cy} L${cx + r} ${cy} A${r} ${r} 0 ${grande} 0 ${E[0].toFixed(1)} ${E[1].toFixed(1)} Z`, fill: g7luce.c2, stroke: g7col.k, "stroke-width": 1.6 }, s);
        S("path", { d: `M${cx + r} ${cy} A${r} ${r} 0 ${grande} 0 ${E[0].toFixed(1)} ${E[1].toFixed(1)}`, fill: "none", stroke: g7col.c1, "stroke-width": 5 }, s);
      } else {
        S("circle", { cx, cy, r, fill: g7luce.c2, stroke: g7col.c1, "stroke-width": 5 }, s);
      }
      S("circle", { cx, cy, r: 3, fill: g7col.k }, s);
      const m = g7mcd(a, 360);
      lett.innerHTML = `α = ${a}° → frazione del cerchio ${a === 360 ? "1" : g7fr(a / m, 360 / m)}; arco <i>l</i> = ${g7pi(a, 30)} cm ≈ ${g7n(Math.PI * a / 30)} cm; settore ${g7pi(a, 10)} cm<sup>2</sup> ≈ ${g7n(Math.PI * a / 10)} cm<sup>2</sup> (raggio 6 cm)`;
    }
    if (!stampa) { const com = H("div", { class: "comandi" }, el); cursore(com, "Angolo al centro α in gradi", 10, 360, a, x => { a = Math.round(x / 10) * 10; disegna(); }).step = 10; }
    disegna();
  };
  /* ==== FINE CAPITOLO G7 ==== */
/* ==== CAPITOLO G8 ==== */
  const g8col = { k: "#2a2620", c1: "#c8373b", c2: "#1f4fa3", c3: "#1a7a50", c4: "#6b47b8", o: "#b4501a", g: "#8a8577" };
  const g8luce = { c1: "#f6d5d5", c2: "#dbe6f7", c3: "#d6ede0", c4: "#e6ddf6", o: "#fbe3cf", g: "#eeeae0" };
  const g8n = (v, d) => { const k = Math.pow(10, d === undefined ? 1 : d); return String(Math.round(v * k) / k).replace(".", ",").replace("-", "−"); };
  const g8rad = d => d * Math.PI / 180;
  const g8pts = pts => pts.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
  /* trascinamento di un punto (mouse, dito e tastiera): mosso(x, y, tastiera) riceve le coordinate del viewBox */
  function g8trascina(s, g, mosso, passoTastiera) {
    let attivo = false;
    const pt = e => { const p = s.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(s.getScreenCTM().inverse()); };
    g.addEventListener("pointerdown", e => { attivo = true; g.setPointerCapture(e.pointerId); e.preventDefault(); });
    g.addEventListener("pointermove", e => { if (!attivo) return; const p = pt(e); mosso(p.x, p.y, false); });
    const fine = () => { attivo = false; };
    g.addEventListener("pointerup", fine); g.addEventListener("pointercancel", fine);
    g.addEventListener("keydown", e => {
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (!d) return; e.preventDefault(); mosso(d[0] * passoTastiera, d[1] * passoTastiera, true);
    });
  }
  function g8maniglia(s, nome, col) {
    const g = S("g", { class: "g8-vertice", tabindex: 0, role: "button", "aria-label": nome + ": trascinalo o usa le frecce" }, s);
    S("circle", { r: 15, fill: "transparent" }, g);
    S("circle", { r: 6.5, fill: "#fff", stroke: col || g8col.k, "stroke-width": 2.5, class: "g8-maniglia" }, g);
    return g;
  }
  /* griglia leggera (quadretti di u px) */
  function g8griglia(s, W, H0, u, cx, cy) {
    for (let x = cx % u; x <= W; x += u) S("line", { x1: x, y1: 0, x2: x, y2: H0, stroke: "#ebe5d6", "stroke-width": 1 }, s);
    for (let y = cy % u; y <= H0; y += u) S("line", { x1: 0, y1: y, x2: W, y2: y, stroke: "#ebe5d6", "stroke-width": 1 }, s);
  }
  function g8freccia(s, A, B, col, w) {
    const a = Math.atan2(B[1] - A[1], B[0] - A[0]), L = 11, Wd = 4.6;
    const B0 = [B[0] - 0.8 * L * Math.cos(a), B[1] - 0.8 * L * Math.sin(a)];
    S("line", { x1: A[0], y1: A[1], x2: B0[0], y2: B0[1], stroke: col, "stroke-width": w || 2.4, "stroke-linecap": "round" }, s);
    S("polygon", { points: g8pts([B, [B[0] - L * Math.cos(a) + Wd * Math.sin(a), B[1] - L * Math.sin(a) - Wd * Math.cos(a)], [B[0] - L * Math.cos(a) - Wd * Math.sin(a), B[1] - L * Math.sin(a) + Wd * Math.cos(a)]]), fill: col }, s);
  }
  function g8testo(s, x, y, t, col, opz) {
    const o = Object.assign({ x, y, "font-size": 15, "text-anchor": "middle", fill: col || g8col.k, "font-family": "serif" }, opz || {});
    return S("text", o, s, t);
  }
  /* la «bandierina» F: una figura senza simmetrie, che mostra il verso (unità della griglia, y verso l'alto) */
  const g8BAND = [[0, 0], [0, 4], [2.5, 4], [2.5, 3.2], [0.9, 3.2], [0.9, 2.4], [2, 2.4], [2, 1.6], [0.9, 1.6], [0.9, 0]];
  function g8poli(s, pts, col, riemp, op, tratt) {
    return S("polygon", { points: g8pts(pts), fill: riemp ? g8luce[col] : "none", "fill-opacity": op === undefined ? 1 : op, stroke: g8col[col], "stroke-width": 2.2, "stroke-linejoin": "round", "stroke-dasharray": tratt ? "6 4" : "none" }, s);
  }

  /* G8-1 ─ Dimostrazioni e costruzioni passo passo (figura e passaggi da window.G8_PASSI, scritti da teoria_capG8.py).
     Come nel G5 (formato «proposta A», docente, 12/12/2026): elenco dei passaggi sempre visibile, «Dim.» nel quadratino all'inizio,
     passaggio corrente evidenziato, fatti neri, da fare grigi, pulsanti fermi, □ in fondo; costruzioni «Costruzione passo passo · …». */
  ANIM.g8_passi = function (el, stampa) {
    const D = (window.G8_PASSI || {})[el.dataset.chiave]; if (!D) return;
    const dim = D.tipo === "dim";
    let lato = el, testo = el;
    if (dim) {
      const t = el.querySelector(":scope > .anim-titolo"); if (t) t.remove();
      el.classList.add("g8-dimanim");
      const corpo = H("div", { class: "g8-dimcorpo" }, el);
      lato = H("div", { class: "g8-dimlato" }, corpo); testo = H("div", { class: "g8-dimtesto" }, corpo);
    }
    const box = H("div", { class: "g8-pbox" }, lato); box.innerHTML = D.svg;
    const s = box.querySelector("svg"); s.classList.add("g8-svg");
    const els = [...s.querySelectorAll("[data-p], [data-h]")];
    function spessore(e, on) {
      const t = e.matches("line, polyline") ? [e] : [...e.querySelectorAll("line, polyline")];
      t.forEach(x => { if (!x.dataset.sw) x.dataset.sw = x.getAttribute("stroke-width") || "1"; x.setAttribute("stroke-width", on ? +x.dataset.sw * 1.7 : x.dataset.sw); });
    }
    const qd = '<span class="fine-dim" aria-label="fine della dimostrazione">□</span>';
    const frase = p => p[2] === 1;
    const n = D.passi.filter(p => !frase(p)).length;
    let ultimo = -1; D.passi.forEach((p, k) => { if (!frase(p)) ultimo = k; });
    const numero = []; let c = 0;
    D.passi.forEach((p, k) => { if (!frase(p)) c++; numero[k] = frase(p) ? c + 1 : c; });
    const voce = (p, k) => {
      const dq = dim && k === 0 ? '<span class="g8-dimq">Dim.</span>' : "";
      if (frase(p)) return `<li class="g8-frase${dq ? " g8-dimprima" : ""}" data-passo="${numero[k]}">${dq}<span class="g8-fr">${p[0]}</span></li>`;
      const fine = dim && !D.fine && k === ultimo;
      const cl = [dq ? "g8-dimprima" : "", fine ? "g8-fine" : ""].filter(Boolean).join(" ");
      return `<li value="${numero[k]}"${cl ? ` class="${cl}"` : ""} data-passo="${numero[k]}">${dq}${dq ? `<span class="g8-dn">${numero[k]}.</span>` : ""}${p[0]}${p[1] ? ` <span class="perche">${p[1]}</span>` : ""}${fine ? qd : ""}</li>`;
    };
    const corpo = D.passi.map(voce).join("");
    const nota = D.fine ? `<p class="g8-nota${dim ? " g8-fine" : ""}">${D.fine}${dim ? qd : ""}</p>` : "";
    if (stampa) { H("ol", { class: "g8-elenco" }, testo, corpo); if (nota) H("div", {}, testo, nota); return; }
    let i = 0;
    const com = H("div", { class: "comandi g8-comandi" }, lato);
    const indietro = bottone(com, "◀ Passo precedente", () => { if (i > 0) { i--; mostra(); } }, true);
    const avanti = bottone(com, "Passo successivo ▶", () => { if (i < n) { i++; mostra(); } });
    const cont = H("span", { class: "g8-conta", "aria-live": "polite" }, com);
    const elenco = H("ol", { class: "g8-elenco" }, testo, corpo);
    if (nota) H("div", {}, testo, nota);
    const voci = [...elenco.children];
    function mostra() {
      els.forEach(e => {
        const p = +(e.dataset.p || 0), h = (e.dataset.h || "").split(" ").filter(Boolean).map(Number);
        e.style.visibility = i > 0 && p > i ? "hidden" : "";
        const on = i > 0 && h.includes(i); e.classList.toggle("on", on); spessore(e, on && !e.classList.contains("g8-sfondo"));
      });
      voci.forEach(v => {
        const k = +v.dataset.passo, ora = k === i && !v.classList.contains("g8-frase");
        v.classList.toggle("ora", ora); v.classList.toggle("dafare", i > 0 && k > i);
        if (ora) v.setAttribute("aria-current", "step"); else v.removeAttribute("aria-current");
      });
      cont.textContent = `Passaggio ${i} di ${n}`;
      indietro.disabled = i === 0; avanti.disabled = i === n;
      indietro.style.opacity = indietro.disabled ? .5 : 1; avanti.style.opacity = avanti.disabled ? .5 : 1;
    }
    mostra();
  };

  /* G8-2 ─ La traslazione: si trascina la punta del vettore v (anche con le frecce); il triangolo ABC si trasla */
  ANIM.g8_traslazione = function (el, stampa) {
    const W = 440, H0 = 300, u = 20, ox = 40, oy = 260;   /* origine della griglia in basso a sinistra */
    const s = svg(H("div", {}, el), W, H0); s.classList.add("g8-svg"); s.setAttribute("data-d", "anim-g8-traslazione");
    const lett = H("div", { class: "lettura g8-lettura", "aria-live": "polite" }, el);
    const T = [[2, 1], [7, 2], [4, 5]], nomi = ["A", "B", "C"];
    const V0 = [12, 9]; let v = [6, 3];
    const P = q => [ox + q[0] * u, oy - q[1] * u];
    let man;
    function disegna() {
      [...s.childNodes].forEach(n => { if (n !== man) n.remove(); });
      g8griglia(s, W, H0, u, ox, oy);
      const T2 = T.map(q => [q[0] + v[0], q[1] + v[1]]);
      g8poli(s, T.map(P), "c2", true, .8); g8poli(s, T2.map(P), "c1", true, .8);
      T.forEach((q, k) => { const a = P(q), b = P(T2[k]); S("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: g8col.g, "stroke-width": 1.4, "stroke-dasharray": "5 4" }, s); });
      T.forEach((q, k) => { const a = P(q), b = P(T2[k]);
        S("circle", { cx: a[0], cy: a[1], r: 3.2, fill: g8col.c2 }, s); S("circle", { cx: b[0], cy: b[1], r: 3.2, fill: g8col.c1 }, s);
        g8testo(s, a[0] + (k === 1 ? 10 : -10), a[1] + (k === 2 ? -8 : 16), nomi[k], g8col.c2);
        g8testo(s, b[0] + (k === 1 ? 12 : -12), b[1] + (k === 2 ? -8 : 16), nomi[k] + "′", g8col.c1); });
      const a = P(V0), b = P([V0[0] + v[0], V0[1] + v[1]]);
      if (v[0] || v[1]) g8freccia(s, a, b, g8col.k, 2.6);
      S("circle", { cx: a[0], cy: a[1], r: 3, fill: g8col.k }, s);
      g8testo(s, (a[0] + b[0]) / 2 - 12, (a[1] + b[1]) / 2 - 8, "v", g8col.k, { "font-style": "italic", "font-weight": 700 });
      if (man) { s.appendChild(man); man.setAttribute("transform", `translate(${b[0]},${b[1]})`); }
      const m = Math.hypot(v[0], v[1]);
      lett.innerHTML = `Vettore <span class="g8-v">v</span>(${g8n(v[0])}; ${g8n(v[1])}), lungo ${Number.isInteger(m) ? m : `<span class="c13-rq"><span class="c13-rs"></span><span class="c13-rv">${v[0] * v[0] + v[1] * v[1]}</span></span> ≈ ` + g8n(m, 2)} quadretti. ` +
        `I segmenti AA′, BB′, CC′ sono paralleli, hanno lo stesso verso e la stessa lunghezza del vettore; il triangolo A′B′C′ è congruente ad ABC.`;
    }
    if (!stampa) {
      man = g8maniglia(s, "punta del vettore v", g8col.k);
      const muovi = (X, Y, tast) => {
        let q = tast ? [v[0] + X, v[1] - Y] : [Math.round((X - ox) / u) - V0[0], Math.round((oy - Y) / u) - V0[1]];
        q[0] = Math.max(-V0[0], Math.min(9, q[0])); q[1] = Math.max(-V0[1] + 1, Math.min(4, q[1]));
        q[0] = Math.max(q[0], -9); v = q; disegna();
      };
      g8trascina(s, man, muovi, 1);
    }
    disegna();
  };

  /* G8-3 ─ La rotazione: un cursore cambia l'angolo α; la bandierina ruota attorno a O */
  ANIM.g8_rotazione = function (el, stampa) {
    const W = 420, H0 = 320, u = 22, cx = 210, cy = 165;
    const s = svg(H("div", {}, el), W, H0); s.classList.add("g8-svg"); s.setAttribute("data-d", "anim-g8-rotazione");
    const lett = H("div", { class: "lettura g8-lettura", "aria-live": "polite" }, el);
    let a = 60;
    const P = q => [cx + q[0] * u, cy - q[1] * u];
    const B = g8BAND.map(q => [q[0] + 1.2, q[1] - 0.6]);
    const ruota = (q, t) => [q[0] * Math.cos(g8rad(t)) - q[1] * Math.sin(g8rad(t)), q[0] * Math.sin(g8rad(t)) + q[1] * Math.cos(g8rad(t))];
    function disegna() {
      s.innerHTML = ""; g8griglia(s, W, H0, u, cx, cy);
      const B2 = B.map(q => ruota(q, a));
      g8poli(s, B.map(P), "c2", true, .85); g8poli(s, B2.map(P), "c1", true, .85);
      const Q = B[2], Q2 = B2[2], r = Math.hypot(Q[0], Q[1]), a0 = Math.atan2(Q[1], Q[0]) * 180 / Math.PI;
      let d = ""; for (let k = 0; k <= 40; k++) { const t = a0 + a * k / 40, p = P([r * Math.cos(g8rad(t)), r * Math.sin(g8rad(t))]); d += (k ? " L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }
      if (a) S("path", { d, fill: "none", stroke: g8col.c3, "stroke-width": 2, "stroke-dasharray": "5 4" }, s);
      const o = P([0, 0]), q1 = P(Q), q2 = P(Q2);
      S("line", { x1: o[0], y1: o[1], x2: q1[0], y2: q1[1], stroke: g8col.c3, "stroke-width": 1.6 }, s);
      S("line", { x1: o[0], y1: o[1], x2: q2[0], y2: q2[1], stroke: g8col.c3, "stroke-width": 1.6 }, s);
      S("circle", { cx: o[0], cy: o[1], r: 3.6, fill: g8col.k }, s); g8testo(s, o[0] - 12, o[1] + 16, "O");
      S("circle", { cx: q1[0], cy: q1[1], r: 3.2, fill: g8col.c2 }, s); S("circle", { cx: q2[0], cy: q2[1], r: 3.2, fill: g8col.c1 }, s);
      g8testo(s, q1[0] + 12, q1[1] - 6, "P", g8col.c2); g8testo(s, q2[0] + (Q2[0] >= 0 ? 12 : -12), q2[1] - 6, "P′", g8col.c1);
      const verso = a > 0 ? "antiorario" : a < 0 ? "orario" : "";
      lett.innerHTML = a === 0 ? "Con α = 0° ogni punto resta al suo posto, cioè si ottiene l'identità." :
        `α = ${g8n(a, 0)}°, rotazione in senso ${verso}. Il punto P percorre un arco della circonferenza di centro O, quindi OP′ = OP; l'angolo POP′ misura ${Math.abs(a)}°. ` +
        (Math.abs(a) === 180 ? "Con 180° la rotazione è la simmetria centrale di centro O." : "La bandierina ruotata ha lo stesso verso di quella di partenza.");
    }
    if (!stampa) { const com = H("div", { class: "comandi" }, el); cursore(com, "Angolo α in gradi", -180, 180, a, v => { a = v; disegna(); }).step = 15; }
    disegna();
  };

  /* G8-4 ─ La simmetria assiale: un cursore inclina l'asse r; il punto P si trascina e si vede P′; il triangolo cambia verso */
  ANIM.g8_simmetria = function (el, stampa) {
    const W = 420, H0 = 320, u = 22, cx = 210, cy = 160;
    const s = svg(H("div", {}, el), W, H0); s.classList.add("g8-svg"); s.setAttribute("data-d", "anim-g8-simmetria");
    const lett = H("div", { class: "lettura g8-lettura", "aria-live": "polite" }, el);
    let t = 90, p = [-5, -4], man;
    const P = q => [cx + q[0] * u, cy - q[1] * u];
    const T = [[-6, 1], [-2, 2], [-4, 5]], nomi = ["A", "B", "C"];
    const rifletti = q => { const c = Math.cos(g8rad(t)), sn = Math.sin(g8rad(t)), k = q[0] * c + q[1] * sn; return [2 * k * c - q[0], 2 * k * sn - q[1]]; };
    function disegna() {
      [...s.childNodes].forEach(n => { if (n !== man) n.remove(); });
      g8griglia(s, W, H0, u, cx, cy);
      const c = Math.cos(g8rad(t)), sn = Math.sin(g8rad(t)), L = 12;
      const a1 = P([-L * c, -L * sn]), a2 = P([L * c, L * sn]);
      S("line", { x1: a1[0], y1: a1[1], x2: a2[0], y2: a2[1], stroke: g8col.c3, "stroke-width": 2.2, "stroke-dasharray": "8 5" }, s);
      const T2 = T.map(rifletti);
      g8poli(s, T.map(P), "c2", true, .85); g8poli(s, T2.map(P), "c1", true, .85);
      T.forEach((q, k) => { const a = P(q), b = P(T2[k]); g8testo(s, a[0], a[1] + (k === 2 ? -9 : 17), nomi[k], g8col.c2); g8testo(s, b[0], b[1] + (T2[k][1] > T2.reduce((m, z) => m + z[1], 0) / 3 ? -9 : 17), nomi[k] + "′", g8col.c1); });
      const p2 = rifletti(p), A = P(p), B = P(p2);
      S("line", { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: g8col.c4, "stroke-width": 1.6, "stroke-dasharray": "4 3" }, s);
      const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
      S("circle", { cx: M[0], cy: M[1], r: 3, fill: g8col.c3 }, s);
      S("circle", { cx: B[0], cy: B[1], r: 4, fill: g8col.c4 }, s); g8testo(s, B[0] + 12, B[1] - 8, "P′", g8col.c4);
      g8testo(s, A[0] + 12, A[1] - 8, "P", g8col.c4);
      g8testo(s, a2[0] + (c >= 0 ? -10 : 10), Math.max(16, Math.min(H0 - 6, a2[1] + 18)), "r", g8col.c3, { "font-style": "italic", "font-weight": 700 });
      if (man) { s.appendChild(man); man.setAttribute("transform", `translate(${A[0]},${A[1]})`); }
      const d1 = Math.hypot(p[0] - (p[0] + p2[0]) / 2, p[1] - (p[1] + p2[1]) / 2);
      lett.innerHTML = `Asse <i>r</i> inclinato di ${t}°. PP′ è perpendicolare a <i>r</i> e il punto medio di PP′ sta su <i>r</i>; P e P′ distano da <i>r</i> ${g8n(d1 / 1, 1)} quadretti. ` +
        `Il triangolo ABC è percorso in senso antiorario (A → B → C), il suo simmetrico A′B′C′ in senso orario, perché la simmetria assiale inverte il verso.`;
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      cursore(com, "Inclinazione dell'asse in gradi", 0, 180, t, v => { t = v; disegna(); }).step = 15;
      man = g8maniglia(s, "punto P", g8col.c4);
      g8trascina(s, man, (X, Y, tast) => { p = tast ? [p[0] + X, p[1] - Y] : [Math.round((X - cx) / u * 2) / 2, Math.round((cy - Y) / u * 2) / 2];
        p[0] = Math.max(-9, Math.min(9, p[0])); p[1] = Math.max(-7, Math.min(7, p[1])); disegna(); }, 0.5);
    }
    disegna();
  };

  /* G8-5 ─ Due simmetrie assiali di seguito: assi paralleli (traslazione) o incidenti (rotazione) */
  ANIM.g8_composizione = function (el, stampa) {
    const W = 440, H0 = 320, u = 20, cx = 150, cy = 170;
    const s = svg(H("div", {}, el), W, H0); s.classList.add("g8-svg"); s.setAttribute("data-d", "anim-g8-composizione");
    const lett = H("div", { class: "lettura g8-lettura", "aria-live": "polite" }, el);
    let modo = "parallele", d = 3, a = 40;
    const P = q => [cx + q[0] * u, cy - q[1] * u];
    const Bf = g8BAND.map(q => [q[0] - 4.5, q[1] - 2]);
    const rif = (q, t, h) => { /* simmetria rispetto alla retta per (h; 0) con inclinazione t */
      const c = Math.cos(g8rad(t)), sn = Math.sin(g8rad(t)), x = q[0] - h, k = x * c + q[1] * sn; return [2 * k * c - x + h, 2 * k * sn - q[1]]; };
    function asse(t, h, col, nome) {
      const c = Math.cos(g8rad(t)), sn = Math.sin(g8rad(t)), L = 14;
      const a1 = P([h - L * c, -L * sn]), a2 = P([h + L * c, L * sn]);
      S("line", { x1: a1[0], y1: a1[1], x2: a2[0], y2: a2[1], stroke: col, "stroke-width": 2, "stroke-dasharray": "8 5" }, s);
      const e = P([h + 6.6 * c, 6.6 * sn]); g8testo(s, e[0] + 10, e[1] + 4, nome, col, { "font-style": "italic", "font-weight": 700, "text-anchor": "start" });
    }
    function disegna() {
      s.innerHTML = ""; g8griglia(s, W, H0, u, cx, cy);
      let F1, F2;
      if (modo === "parallele") { asse(90, 0, g8col.c3, "r"); asse(90, d, g8col.c4, "s"); F1 = Bf.map(q => rif(q, 90, 0)); F2 = F1.map(q => rif(q, 90, d)); }
      else { asse(0, 0, g8col.c3, "r"); asse(a, 0, g8col.c4, "s"); F1 = Bf.map(q => rif(q, 0, 0)); F2 = F1.map(q => rif(q, a, 0)); }
      g8poli(s, Bf.map(P), "c2", true, .85); g8poli(s, F1.map(P), "g", true, .6, true); g8poli(s, F2.map(P), "c1", true, .85);
      const q0 = P(Bf[2]), q2 = P(F2[2]);
      if (modo === "parallele") g8freccia(s, q0, q2, g8col.k, 2);
      else { const o = P([0, 0]); S("circle", { cx: o[0], cy: o[1], r: 3.6, fill: g8col.k }, s); g8testo(s, o[0] - 12, o[1] + 16, "O");
        S("line", { x1: o[0], y1: o[1], x2: q0[0], y2: q0[1], stroke: g8col.k, "stroke-width": 1.2, "stroke-dasharray": "3 3" }, s);
        S("line", { x1: o[0], y1: o[1], x2: q2[0], y2: q2[1], stroke: g8col.k, "stroke-width": 1.2, "stroke-dasharray": "3 3" }, s); }
      g8testo(s, P(Bf[1])[0], P(Bf[1])[1] - 8, "F", g8col.c2, { "font-weight": 700 });
      g8testo(s, P(F1[1])[0], P(F1[1])[1] - 8, "F′", g8col.g, { "font-weight": 700 });
      g8testo(s, P(F2[1])[0], P(F2[1])[1] - 8, "F″", g8col.c1, { "font-weight": 700 });
      lett.innerHTML = modo === "parallele"
        ? `Assi paralleli a distanza ${d} quadretti. F′ è la simmetrica di F rispetto a <i>r</i>, F″ la simmetrica di F′ rispetto a <i>s</i>. F″ si ottiene da F con una <b>traslazione</b> di ${2 * d} quadretti, perpendicolare agli assi, da <i>r</i> verso <i>s</i>.`
        : `Assi incidenti in O che formano un angolo di ${a}°. F″ si ottiene da F con una <b>rotazione</b> di centro O e angolo ${2 * a}°, il doppio dell'angolo fra gli assi${a === 90 ? ", cioè con la simmetria centrale di centro O" : ""}.`;
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      let cur;
      const b1 = bottone(com, "Assi paralleli", () => { modo = "parallele"; aggiorna(); });
      const b2 = bottone(com, "Assi incidenti", () => { modo = "incidenti"; aggiorna(); }, true);
      const lab = H("span", {}, com);
      function aggiorna() {
        lab.innerHTML = "";
        cur = modo === "parallele" ? cursore(lab, "Distanza fra gli assi", 2, 6, d, v => { d = v; disegna(); }) : cursore(lab, "Angolo fra gli assi in gradi", 15, 90, a, v => { a = v; disegna(); });
        if (modo !== "parallele") cur.step = 5;
        b1.classList.toggle("secondario", modo !== "parallele"); b2.classList.toggle("secondario", modo === "parallele"); disegna();
      }
      aggiorna();
    } else disegna();
  };

  /* G8-6 ─ L'omotetia: un cursore cambia il rapporto k (da −3 a 3); il quadrilatero e la sua immagine */
  ANIM.g8_omotetia = function (el, stampa) {
    const W = 440, H0 = 330, u = 18, cx = 220, cy = 170;
    const s = svg(H("div", {}, el), W, H0); s.classList.add("g8-svg"); s.setAttribute("data-d", "anim-g8-omotetia");
    const lett = H("div", { class: "lettura g8-lettura", "aria-live": "polite" }, el);
    let k2 = 4;   /* k = k2 / 2 */
    const P = q => [cx + q[0] * u, cy - q[1] * u];
    const Qd = [[1, 1], [3, 1], [3.5, 2.5], [1.5, 3]], nomi = ["A", "B", "C", "D"];
    function disegna() {
      s.innerHTML = ""; g8griglia(s, W, H0, u, cx, cy);
      const k = k2 / 2, Q2 = Qd.map(q => [k * q[0], k * q[1]]);
      const o = P([0, 0]);
      Qd.forEach((q, i) => { const fa = [q[0] * 4, q[1] * 4], fb = [-q[0] * 3.4, -q[1] * 3.4];
        const A = P(fa), B = P(fb); S("line", { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: "#c9c2b2", "stroke-width": 1.2 }, s); });
      g8poli(s, Qd.map(P), "c2", true, .85); g8poli(s, Q2.map(P), "c1", true, .6);
      Qd.forEach((q, i) => { const a = P(q); g8testo(s, a[0] + (i === 0 || i === 3 ? -10 : 11), a[1] + (i < 2 ? 15 : -6), nomi[i], g8col.c2, { "font-size": 13 }); });
      Q2.forEach((q, i) => { const a = P(q); S("circle", { cx: a[0], cy: a[1], r: 3, fill: g8col.c1 }, s);
        const sgn = k > 0 ? 1 : -1; g8testo(s, a[0] + sgn * (i === 0 || i === 3 ? -11 : 12), a[1] + sgn * (i < 2 ? 16 : -7), nomi[i] + "′", g8col.c1, { "font-size": 13 }); });
      S("circle", { cx: o[0], cy: o[1], r: 3.8, fill: g8col.k }, s); g8testo(s, o[0] - 12, o[1] + 16, "O");
      const tipo = k === 1 ? "l'identità" : k === -1 ? "la simmetria centrale di centro O" : Math.abs(k) > 1 ? "un ingrandimento" : "una riduzione";
      lett.innerHTML = `Con <i>k</i> = ${g8n(k, 1)} l'omotetia è ${tipo}${k < 0 ? ", e le immagini stanno dalla parte opposta di O" : ""}. ` +
        `Ogni lato di A′B′C′D′ è parallelo al lato corrispondente e lungo ${g8n(Math.abs(k), 1)} volte; il perimetro è moltiplicato per ${g8n(Math.abs(k), 1)}, l'area per ${g8n(k * k, 2)}.`;
    }
    if (!stampa) { const com = H("div", { class: "comandi" }, el);
      const l = H("label", {}, com, "Rapporto <i>k</i> "); const r = H("input", { type: "range", min: -6, max: 6, value: k2, step: 1 }, l); const out = H("output", {}, l, "2");
      r.addEventListener("input", () => { let v = +r.value; if (v === 0) v = k2 > 0 ? -1 : 1; r.value = v; k2 = v; out.textContent = g8n(v / 2, 1); disegna(); }); }
    disegna();
  };
  /* ==== FINE CAPITOLO G8 ==== */
  /* ==== CAPITOLO 19 ==== */
  /* strumenti comuni delle animazioni del cap. 19 */
  /* arrotondamento simmetrico (−8,125 → −8,13 come 8,125 → 8,13), così due numeri opposti si scrivono opposti */
  const C19n = (v, d) => { const p = Math.pow(10, d === undefined ? 2 : d); const r = Math.sign(v) * Math.round(Math.abs(v) * p + 1e-9) / p; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  const C19rad = t => `<span class="c13-rq"><span class="c13-rs"></span><span class="c13-rv">${t}</span></span>`;
  const C19fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  function C19range(com, et, min, max, step, val, cb) {
    const l = H("label", {}, com, et + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, C19n(val));
    r.addEventListener("input", () => { o.textContent = C19n(+r.value); cb(+r.value); });
    return r;
  }
  /* pulsanti di scelta: uno solo attivo (gli altri con lo stile secondario) */
  function C19scelta(box, voci, attiva, cb) {
    const d = H("div", { class: "dis-scelta" }, box);
    const bb = voci.map((t, i) => { const b = H("button", { type: "button", class: i === attiva ? "" : "secondario" }, d, t);
      b.addEventListener("click", () => { bb.forEach((x, j) => x.className = j === i ? "" : "secondario"); cb(i); }); return b; });
    return d;
  }
  /* piano cartesiano con griglia, assi, numeri e curve spezzate dove la funzione non esiste */
  function C19piano(box, xmin, xmax, ymin, ymax, W) {
    const u = W / (xmax - xmin), Hh = (ymax - ymin) * u, s = svg(box, W, Hh); s.style.maxWidth = (W + 20) + "px"; s.style.margin = "0 auto"; s.style.display = "block";
    const X = x => (x - xmin) * u, Y = y => (ymax - y) * u;
    for (let k = Math.ceil(xmin); k <= xmax; k++) S("line", { x1: X(k), y1: 0, x2: X(k), y2: Hh, stroke: "#eef1f6" }, s);
    for (let k = Math.ceil(ymin); k <= ymax; k++) S("line", { x1: 0, y1: Y(k), x2: W, y2: Y(k), stroke: "#eef1f6" }, s);
    S("line", { x1: 0, y1: Y(0), x2: W, y2: Y(0), stroke: C.testo, "stroke-width": 1.3 }, s);
    S("line", { x1: X(0), y1: 0, x2: X(0), y2: Hh, stroke: C.testo, "stroke-width": 1.3 }, s);
    for (let k = Math.ceil(xmin); k <= xmax; k++) if (k && k % 2 === 0 && k > xmin + 0.4 && k < xmax - 0.4) S("text", { x: X(k), y: Y(0) + 14, "font-size": 10, "text-anchor": "middle", fill: C.grigio }, s, C19n(k));
    for (let k = Math.ceil(ymin); k <= ymax; k++) if (k && k % 2 === 0 && k > ymin + 0.4 && k < ymax - 0.4) S("text", { x: X(0) - 5, y: Y(k) + 4, "font-size": 10, "text-anchor": "end", fill: C.grigio }, s, C19n(k));
    const curva = (f, da, a, col, w, dash) => {
      let d = "", su = false, prec = null;
      for (let i = 0; i <= 600; i++) { const x = da + (a - da) * i / 600, y = f(x);
        if (y === null || !isFinite(y) || y > ymax + 2 || y < ymin - 2 || (prec !== null && Math.abs(y - prec) > (ymax - ymin))) { su = false; prec = (y === null || !isFinite(y)) ? null : y; continue; }
        d += (su ? " L" : " M") + X(x).toFixed(1) + " " + Y(y).toFixed(1); su = true; prec = y; }
      const p = S("path", { d, fill: "none", stroke: col, "stroke-width": w || 2.6, "stroke-linejoin": "round" }, s); if (dash) p.setAttribute("stroke-dasharray", dash); return p;
    };
    const punto = (x, y, col, nome, dx, dy) => { if (x < xmin || x > xmax || y < ymin || y > ymax) return;
      S("circle", { cx: X(x), cy: Y(y), r: 5, fill: col, stroke: "#fff", "stroke-width": 1.5 }, s);
      if (nome) S("text", { x: X(x) + (dx === undefined ? 8 : dx), y: Y(y) + (dy === undefined ? -8 : dy), "font-size": 13, "font-weight": 700, fill: col, "font-family": "serif", stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, s, nome); };
    return { s, X, Y, curva, punto, Hh };
  }
  const C19pt = (x, y) => `(${C19n(x)}; ${C19n(y)})`;

  /* 73 ─ Il grafico dell'inversa allo specchio: P(a; f(a)) e P′(f(a); a) */
  ANIM.inversa19 = function (el, stampa) {
    const FUN = [
      { n: "<i>f</i>(<i>x</i>) = 2<i>x</i> + 1", f: x => 2 * x + 1, g: x => (x - 1) / 2, d: [-3, 2.5], inv: `<i>f</i><sup>−1</sup>(<i>x</i>) = ${C19fr("<i>x</i> − 1", "2")}` },
      { n: "<i>f</i>(<i>x</i>) = <i>x</i><sup>3</sup>", f: x => x * x * x, g: x => Math.cbrt(x), d: [-1.7, 1.7], inv: `<i>f</i><sup>−1</sup>(<i>x</i>) = <span class="c13-rq c13-n"><span class="c13-ri">3</span><span class="c13-rs"></span><span class="c13-rv"><i>x</i></span></span>` },
      { n: `<i>f</i>(<i>x</i>) = ${C19rad("<i>x</i> − 1")}`, f: x => x >= 1 ? Math.sqrt(x - 1) : null, g: x => x >= 0 ? x * x + 1 : null, d: [1, 5], inv: "<i>f</i><sup>−1</sup>(<i>x</i>) = <i>x</i><sup>2</sup> + 1, con <i>x</i> ≥ 0" },
      { n: "<i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup>, con <i>x</i> ≥ 0", f: x => x >= 0 ? x * x : null, g: x => x >= 0 ? Math.sqrt(x) : null, d: [0, 2.2], inv: `<i>f</i><sup>−1</sup>(<i>x</i>) = ${C19rad("<i>x</i>")}` }];
    let k = 0, a = 1, mostra = true;
    const scelta = H("div", {}, el), formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    C19scelta(scelta, ["2<i>x</i> + 1", "<i>x</i><sup>3</sup>", C19rad("<i>x</i> − 1"), "<i>x</i><sup>2</sup>, <i>x</i> ≥ 0"], 0, i => { k = i; a = FUN[k].d[0] + (FUN[k].d[1] - FUN[k].d[0]) * 0.6; rng.value = a; rng.dispatchEvent(new Event("input")); });
    const rng = C19range(com, "<i>a</i> =", -3, 5, 0.1, a, v => { a = v; disegna(); });
    bottone(com, "Mostra o nascondi l'inversa", () => { mostra = !mostra; disegna(); }, true);
    function disegna() {
      const F = FUN[k];
      rng.min = F.d[0]; rng.max = F.d[1];
      if (a < F.d[0]) a = F.d[0]; if (a > F.d[1]) a = F.d[1];
      formula.innerHTML = F.n + (mostra ? " &emsp; " + F.inv : "");
      box.innerHTML = "";
      const P = C19piano(box, -4, 6, -4, 6, 360);
      S("line", { x1: P.X(-4), y1: P.Y(-4), x2: P.X(6), y2: P.Y(6), stroke: C.grigio, "stroke-width": 1.4, "stroke-dasharray": "6 4" }, P.s);
      S("text", { x: P.X(5.1), y: P.Y(5.6), "font-size": 12, fill: C.grigio, "font-family": "serif", "font-style": "italic" }, P.s, "y = x");
      P.curva(F.f, -4, 6, C.blu, 2.8);
      if (mostra) P.curva(F.g, -4, 6, C.arancio, 2.6);
      const b = F.f(a);
      if (b === null) { lett.innerHTML = "Il numero scelto non appartiene al dominio."; return; }
      S("line", { x1: P.X(a), y1: P.Y(b), x2: P.X(b), y2: P.Y(a), stroke: C.rosso, "stroke-width": 1.4, "stroke-dasharray": "4 3" }, P.s);
      P.punto(a, b, C.blu, "P", 8, 16); if (mostra) P.punto(b, a, C.arancio, "P′", 8, -8);
      P.punto((a + b) / 2, (a + b) / 2, C.grigio);
      lett.innerHTML = `P${C19pt(a, b)} sta sul grafico di <i>f</i>, perché <i>f</i>(${C19n(a)}) ≈ ${C19n(b)}. ` +
        (mostra ? `Scambiando le coordinate si ottiene P′${C19pt(b, a)}, che sta sul grafico dell'inversa. Il segmento PP′ è perpendicolare alla retta <i>y</i> = <i>x</i> e il suo punto medio, in grigio, sta sulla retta: P′ è il simmetrico di P.` : "Premi il pulsante per vedere il grafico dell'inversa.");
      lett.innerHTML = lett.innerHTML.replace("retta: P′", "retta, quindi P′").replace("≈ " + C19n(b) + ".", (Math.abs(b - Math.round(b * 100) / 100) < 1e-9 ? "= " : "≈ ") + C19n(b) + ".");
    }
    disegna();
  };

  /* 74 ─ Pari, dispari o nessuna delle due? Il punto P(a; f(a)) e il punto Q(−a; f(−a))
     Corretto il 14/12/2026 (richiesta del docente): il cursore di a ha per ogni funzione un intervallo in cui P, Q e i due
     simmetrici restano dentro il piano; con a = 0 o con le due immagini uguali a 0 non si trae nessuna conclusione;
     «=» o «≈» secondo il valore; numeri opposti scritti opposti; Q è un anello, così il punto che copre resta visibile;
     la conclusione si appoggia sul calcolo di f(−x); comandi subito sotto il grafico (comodi sul cellulare). */
  ANIM.simmetrie19 = function (el, stampa) {
    const X_ = "<i>x</i>", MX = "(−<i>x</i>)";
    const FUN = [
      { b: "<i>x</i><sup>4</sup> − 3<i>x</i><sup>2</sup>", f: x => x ** 4 - 3 * x * x, t: "pari", am: 1.9,
        c: `<i>f</i>(−<i>x</i>) = ${MX}<sup>4</sup> − 3${MX}<sup>2</sup> = <i>x</i><sup>4</sup> − 3<i>x</i><sup>2</sup> = <i>f</i>(<i>x</i>)` },
      { b: "<i>x</i><sup>3</sup> − 3<i>x</i>", f: x => x ** 3 - 3 * x, t: "dispari", am: 2.1,
        c: `<i>f</i>(−<i>x</i>) = ${MX}<sup>3</sup> − 3${MX} = −<i>x</i><sup>3</sup> + 3<i>x</i> = −<i>f</i>(<i>x</i>)` },
      { b: "<i>x</i><sup>2</sup> + <i>x</i>", f: x => x * x + x, t: "né", am: 1.4,
        c: `<i>f</i>(−<i>x</i>) = ${MX}<sup>2</sup> + ${MX} = <i>x</i><sup>2</sup> − <i>x</i>, che non è uguale né a <i>f</i>(<i>x</i>) né a −<i>f</i>(<i>x</i>) = −<i>x</i><sup>2</sup> − <i>x</i>` },
      { b: C19fr("4<i>x</i>", "<i>x</i><sup>2</sup> + 1"), f: x => 4 * x / (x * x + 1), t: "dispari", am: 3,
        c: `<i>f</i>(−<i>x</i>) = ${C19fr("4" + MX, MX + "<sup>2</sup> + 1")} = −${C19fr("4<i>x</i>", "<i>x</i><sup>2</sup> + 1")} = −<i>f</i>(<i>x</i>)` },
      { b: "|<i>x</i>| − 2", f: x => Math.abs(x) - 2, t: "pari", am: 3,
        c: "<i>f</i>(−<i>x</i>) = |−<i>x</i>| − 2 = |<i>x</i>| − 2 = <i>f</i>(<i>x</i>)" }];
    const XM = 3.5, YM = 3.5;              /* finestra del piano: x e y fra −3,5 e 3,5 */
    let k = 0, a = 1.5;
    const scelta = H("div", {}, el), formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), com = H("div", { class: "comandi" }, el), lett = H("div", { class: "lettura" }, el);
    C19scelta(scelta, FUN.map(F => F.b), 0, i => { k = i; limiti(); disegna(); });
    const rng = C19range(com, "<i>a</i> =", -FUN[0].am, FUN[0].am, 0.1, a, v => { a = v; disegna(); });
    const out = rng.parentNode.querySelector("output");
    function limiti() {                    /* intervallo del cursore della funzione scelta; a resta dentro */
      const m = FUN[k].am; rng.min = -m; rng.max = m;
      a = Math.max(-m, Math.min(m, a)); rng.value = a; a = +rng.value; out.textContent = C19n(a);
    }
    const scrivi = v => (Math.abs(v - Math.round(v * 100) / 100) < 1e-9 ? "= " : "≈ ") + C19n(v);
    function disegna() {
      const F = FUN[k];
      formula.innerHTML = "<i>f</i>(<i>x</i>) = " + F.b;
      box.innerHTML = "";
      const P = C19piano(box, -XM, XM, -YM, YM, 340);
      P.curva(F.f, -XM, XM, C.blu, 2.8);
      const fa = F.f(a), fm = F.f(-a);
      S("line", { x1: P.X(a), y1: P.Y(fa), x2: P.X(-a), y2: P.Y(fa), stroke: C.verde, "stroke-width": 1.3, "stroke-dasharray": "4 3" }, P.s);
      S("line", { x1: P.X(a), y1: P.Y(fa), x2: P.X(-a), y2: P.Y(-fa), stroke: C.viola, "stroke-width": 1.3, "stroke-dasharray": "4 3" }, P.s);
      P.punto(-a, fa, C.verde); P.punto(-a, -fa, C.viola);
      /* Q è un anello rosso: se coincide con il punto verde o con quello viola, quel punto si vede dentro */
      S("circle", { cx: P.X(-a), cy: P.Y(fm), r: 8.5, fill: "none", stroke: C.rosso, "stroke-width": 2.6 }, P.s);
      S("text", { x: P.X(-a) - 12, y: P.Y(fm) - 11, "font-size": 13, "font-weight": 700, fill: C.rosso, "font-family": "serif", "text-anchor": "end", stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, P.s, "Q");
      P.punto(a, fa, C.blu, "P", 9, -9);
      const ug = (u, v) => Math.abs(u - v) < 1e-9;
      let t = `P(${C19n(a)}; ${C19n(fa)}) e Q(${C19n(-a)}; ${C19n(fm)}), &ensp; perché <i>f</i>(${C19n(a)}) ${scrivi(fa)} e <i>f</i>(${C19n(-a)}) ${scrivi(fm)}. `;
      let conclusione = true;
      if (Math.abs(a) < 1e-9) { t = `Con <i>a</i> = 0 i numeri <i>a</i> e −<i>a</i> coincidono, quindi P e Q sono lo stesso punto, (0; ${C19n(fa)}). Il confronto non dice nulla, scegli un altro valore di <i>a</i>.`; conclusione = false; }
      else if (ug(fa, 0) && ug(fm, 0)) { t += "Le due immagini sono entrambe 0, quindi sono sia uguali sia opposte, e con questo valore non si può decidere. Scegli un altro valore di <i>a</i>."; conclusione = false; }
      else if (ug(fm, fa)) t += "Le immagini sono <b>uguali</b>, e Q coincide con il punto verde, simmetrico di P rispetto all'asse <i>y</i>. ";
      else if (ug(fm, -fa)) t += "Le immagini sono <b>opposte</b>, e Q coincide con il punto viola, simmetrico di P rispetto all'origine. ";
      else t += "Le immagini non sono né uguali né opposte, e Q non coincide né con il punto verde né con quello viola. ";
      if (conclusione) {
        if (F.t === "né") t += `Basta un valore così per dire che la funzione <b>non è né pari né dispari</b>. Infatti ${F.c}.`;
        else t += `Un solo valore non basta a concludere, ma il calcolo vale <span style="white-space:nowrap">∀ <i>x</i> ∈ ℝ</span>, ${F.c}. Quindi la funzione è <b>${F.t}</b>.`;
      }
      lett.innerHTML = t;
    }
    limiti(); disegna();
  };

  /* 75 ─ Due macchine in fila: x → f(x) → g(f(x)), e nell'altro ordine */
  ANIM.composta19 = function (el, stampa) {
    const FF = [
      { n: "<i>x</i> − 3", f: x => x - 3 }, { n: "<i>x</i><sup>2</sup>", f: x => x * x }, { n: "2<i>x</i> + 1", f: x => 2 * x + 1 }];
    const GG = [
      { n: C19rad("<i>t</i>"), f: t => t >= 0 ? Math.sqrt(t) : null, no: "la radice quadrata di un numero negativo non esiste" },
      { n: C19fr("1", "<i>t</i>"), f: t => t !== 0 ? 1 / t : null, no: "non si divide per 0" },
      { n: "|<i>t</i>| − 2", f: t => Math.abs(t) - 2, no: "" }];
    let i = 0, j = 0, x = 4, inverti = false;
    const s1 = H("div", {}, el), s2 = H("div", {}, el), formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    H("p", { class: "c19-et" }, s1, "Prima macchina, <i>f</i>");
    C19scelta(s1, FF.map(F => F.n), 0, k => { i = k; disegna(); });
    H("p", { class: "c19-et" }, s2, "Seconda macchina, <i>g</i>");
    C19scelta(s2, GG.map(G => G.n), 0, k => { j = k; disegna(); });
    C19range(com, "<i>x</i> =", -4, 6, 1, x, v => { x = v; disegna(); });
    bottone(com, "Scambia l'ordine", () => { inverti = !inverti; disegna(); }, true);
    const sost = (h, v) => h.replace(/<i>[xt]<\/i>/g, v);
    function disegna() {
      const F = FF[i], G = GG[j];
      const prima = inverti ? { n: sost(G.n, "<i>x</i>"), f: G.f, no: G.no, nome: "g" } : { n: F.n, f: F.f, no: "", nome: "f" };
      const dopo = inverti ? { n: sost(F.n, "<i>t</i>"), f: F.f, no: "", nome: "f" } : { n: G.n, f: G.f, no: G.no, nome: "g" };
      formula.innerHTML = inverti ? "(<i>f</i> ∘ <i>g</i>)(<i>x</i>) = <i>f</i>(<i>g</i>(<i>x</i>))" : "(<i>g</i> ∘ <i>f</i>)(<i>x</i>) = <i>g</i>(<i>f</i>(<i>x</i>))";
      box.innerHTML = "";
      const s = svg(box, 520, 150); s.style.maxWidth = "540px"; s.style.margin = "0 auto";
      const y1 = prima.f(x), y2 = y1 === null ? null : dopo.f(y1);
      const val = v => v === null ? "?" : C19n(v);
      const scatola = (x0, nome, col, colc) => { S("rect", { x: x0, y: 40, width: 120, height: 70, fill: colc, stroke: col, "stroke-width": 2 }, s);
        S("text", { x: x0 + 60, y: 82, "font-size": 26, "font-style": "italic", "font-weight": 700, "text-anchor": "middle", fill: col, "font-family": "serif" }, s, nome); };
      const freccia = (x0, x1) => { S("line", { x1: x0, y1: 75, x2: x1 - 8, y2: 75, stroke: C.testo, "stroke-width": 2 }, s); S("path", { d: `M${x1} 75 l-10 -5 v10 z`, fill: C.testo }, s); };
      const num = (xx, t, col) => S("text", { x: xx, y: 66, "font-size": 17, "font-weight": 700, "text-anchor": "middle", fill: col, "font-family": "serif" }, s, t);
      scatola(130, prima.nome, C.blu, C.bluc); scatola(320, dopo.nome, C.arancio, C.aranc);
      freccia(40, 130); freccia(250, 320); freccia(440, 510);
      num(82, C19n(x), C.testo); num(285, val(y1), y1 === null ? C.rosso : C.blu); num(478, val(y2), y2 === null ? C.rosso : C.arancio);
      let t = `<i>${prima.nome}</i>(<i>x</i>) = ${prima.n}, &ensp; <i>${dopo.nome}</i>(<i>t</i>) = ${dopo.n}. &emsp; `;
      if (y1 === null) t += `Con <i>x</i> = ${C19n(x)} la prima macchina si blocca, perché ${prima.no}: ${C19n(x)} non appartiene al dominio della composta.`;
      else if (y2 === null) t += `La prima macchina dà ${C19n(y1)}, ma la seconda si blocca, perché ${dopo.no}: ${C19n(x)} non appartiene al dominio della composta, anche se appartiene a quello della prima funzione.`;
      else t += `<i>${prima.nome}</i>(${C19n(x)}) = ${C19n(y1)}, poi <i>${dopo.nome}</i>(${C19n(y1)}) ${Number.isInteger(Math.round(y2 * 1e6) / 1e6) ? "=" : "≈"} ${C19n(y2)}. Prova a scambiare l'ordine con lo stesso <i>x</i>.`;
      lett.innerHTML = t.replace(/: (?=[−0-9])/g, ", quindi ");
    }
    disegna();
  };

  /* 76 ─ Sposta, ribalta, dilata: y = k · f(±(x − a)) ± … + b a partire da un grafico noto */
  ANIM.trasf19 = function (el, stampa) {
    const BASE = [
      { n: "<i>x</i><sup>2</sup>", f: x => x * x, h: u => /^[0-9a-z<>/|]+$/.test(u.replace(/<\/?i>/g, "")) && !/[ −+]/.test(u) ? `${u}<sup>2</sup>` : `(${u})<sup>2</sup>` },
      { n: "|<i>x</i>|", f: x => Math.abs(x), h: u => `|${u}|` },
      { n: C19rad("<i>x</i>"), f: x => x >= 0 ? Math.sqrt(x) : null, h: u => C19rad(u) },
      { n: C19fr("1", "<i>x</i>"), f: x => x !== 0 ? 1 / x : null, h: u => C19fr("1", u) },
      { n: "<i>x</i><sup>3</sup>", f: x => x * x * x, h: u => /[ −+]/.test(u) ? `(${u})<sup>3</sup>` : `${u}<sup>3</sup>` }];
    let k = 0, a = 0, b = 0, d = 1, sx = false, sy = false, modo = 0;
    const scelta = H("div", {}, el), formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el), com2 = H("div", { class: "comandi" }, el);
    C19scelta(scelta, BASE.map(B => "<i>y</i> = " + B.n), 0, i => { k = i; disegna(); });
    C19range(com, "<i>a</i> =", -4, 4, 1, a, v => { a = v; disegna(); });
    C19range(com, "<i>b</i> =", -4, 4, 1, b, v => { b = v; disegna(); });
    C19range(com, "<i>k</i> =", 0.5, 3, 0.5, d, v => { d = v; disegna(); });
    const c1 = H("label", {}, com2, "<input type=\"checkbox\"> simmetria asse <i>x</i>"), c2 = H("label", {}, com2, "<input type=\"checkbox\"> simmetria asse <i>y</i>");
    c1.querySelector("input").addEventListener("change", e => { sx = e.target.checked; disegna(); });
    c2.querySelector("input").addEventListener("change", e => { sy = e.target.checked; disegna(); });
    C19scelta(com2, ["nessun valore assoluto", "|<i>f</i>(<i>x</i>)|", "<i>f</i>(|<i>x</i>|)"], 0, i => { modo = i; disegna(); });
    /* argomento: ±(x − a); con f(|x|) al posto di x si scrive |x| */
    const arg = () => { const x = modo === 2 ? "|<i>x</i>|" : "<i>x</i>";
      if (!sy) return a === 0 ? x : `${x} ${a > 0 ? "−" : "+"} ${Math.abs(a)}`;
      if (a === 0) return "−" + x;
      return a > 0 ? `${a} − ${x}` : `−${x} − ${Math.abs(a)}`; };
    function disegna() {
      const B = BASE[k];
      /* h = funzione trasformata con cursori e simmetrie; il valore assoluto si applica DOPO, a tutta h */
      const h = x => { const v = B.f(sy ? -(x - a) : x - a); return v === null ? null : (sx ? -1 : 1) * d * v + b; };
      const g = modo === 1 ? (x => { const v = h(x); return v === null ? null : Math.abs(v); })
              : modo === 2 ? (x => h(Math.abs(x))) : h;
      const ar = arg();
      const corpo = B.h(ar);
      const coef = (sx ? "−" : "") + (d === 1 ? "" : C19n(d));
      let tf;
      if (k === 3) tf = (sx ? "−" : "") + C19fr(d === 1 ? "1" : C19n(d), ar);
      else tf = coef + (coef && /^[−0-9]/.test(corpo) ? `(${corpo})` : corpo);
      if (b) tf += ` ${b > 0 ? "+" : "−"} ${Math.abs(b)}`;
      if (modo === 1) tf = `|${tf}|`;
      formula.innerHTML = "<i>y</i> = " + tf;
      box.innerHTML = "";
      const P = C19piano(box, -7, 7, -6, 7, 380);
      P.curva(B.f, -7, 7, C.grigio, 1.8, "5 4");
      if (modo) P.curva(h, -7, 7, C.arancio || "#d9822b", 1.6, "3 3");
      P.curva(g, -7, 7, C.blu, 2.8);
      const passi = [];
      if (sy) passi.push("simmetria rispetto all'asse <i>y</i>");
      if (a) passi.push(`traslazione orizzontale di ${Math.abs(a)} verso ${a > 0 ? "destra" : "sinistra"}`);
      if (d !== 1) passi.push(`${d > 1 ? "dilatazione" : "contrazione"} verticale con <i>k</i> = ${C19n(d)}`);
      if (sx) passi.push("simmetria rispetto all'asse <i>x</i>");
      if (b) passi.push(`traslazione verticale di ${Math.abs(b)} verso ${b > 0 ? "l'alto" : "il basso"}`);
      let t = passi.length ? "In grigio <i>y</i> = " + B.n + ". Nell'ordine: " + passi.join(", poi ") + "." : (modo ? "In grigio <i>y</i> = " + B.n + "." : "Muovi i cursori o scegli una simmetria per trasformare il grafico grigio.");
      if (modo === 1) t += " Il valore assoluto si applica per ultimo a <b>tutta</b> la funzione ottenuta (in arancione tratteggiato): le parti che stanno <b>sotto</b> l'asse <i>x</i> si ribaltano sopra, quelle sopra restano uguali. Il risultato è in blu.";
      if (modo === 2) t += " Infine si scrive |<i>x</i>| al posto di <i>x</i> nella funzione ottenuta (in arancione tratteggiato): la parte a <b>destra</b> dell'asse <i>y</i> resta, quella a sinistra si cancella e si sostituisce con la simmetrica della parte destra rispetto all'asse <i>y</i>. Il risultato, in blu, è simmetrico rispetto all'asse <i>y</i>.";
      else if (!modo && passi.length) t += " In blu il grafico trasformato.";
      lett.innerHTML = t;
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 19 ==== */
  /* ==== CAPITOLO 20 ==== */
  /* strumenti comuni delle animazioni del cap. 20: numeri all'italiana (virgola, meno tipografico, spazio per le migliaia) */
  const C20n = (v, d) => {
    const k = d === undefined ? 2 : d, p = Math.pow(10, k);
    let r = Math.round(Math.abs(v) * p) / p, t = d === undefined ? String(r) : r.toFixed(k);
    let [a, b] = t.split(".");
    if (a.length > 4) a = a.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return (v < 0 && r !== 0 ? "−" : "") + a + (b ? "," + b : "");
  };
  const C20i = t => `<i>${t}</i>`;
  const C20q = v => C20n(v, 4).replace(/,?0+$/, "");   /* 1,05 e non 1,050 */
  const C20an = (l, i) => `<i>${l || "a"}</i><sub>${i || "<i>n</i>"}</sub>`;
  function C20range(com, et, min, max, step, val, cb, fmt) {
    const l = H("label", {}, com, et + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, (fmt || C20n)(val));
    r.addEventListener("input", () => { o.textContent = (fmt || C20n)(+r.value); cb(+r.value); });
    return r;
  }
  /* piano cartesiano per le successioni: assi, tacche, punti isolati */
  function C20piano(s, W, H0, nmax, ymin, ymax, passoY, ml, lettera) {
    ml = ml || 46; const mr = 16, mt = 18, mb = 30, pw = W - ml - mr, ph = H0 - mt - mb;
    const X = x => ml + x / (nmax + 0.6) * pw, Y = y => mt + (ymax - y) / (ymax - ymin) * ph;
    const y0 = (ymin <= 0 && ymax >= 0) ? Y(0) : Y(ymin);
    for (let y = Math.ceil(ymin / passoY) * passoY; y <= ymax + 1e-9; y += passoY) {
      if (Math.abs(y) < 1e-9) continue;
      S("line", { x1: ml, y1: Y(y), x2: W - mr, y2: Y(y), stroke: "#e3ddd0" }, s);
      S("text", { x: ml - 6, y: Y(y) + 4, "font-size": 12, "text-anchor": "end", fill: C.testo }, s, C20n(y));
    }
    S("line", { x1: ml, y1: y0, x2: W - 6, y2: y0, stroke: C.testo, "stroke-width": 1.4 }, s);
    S("path", { d: `M${W - 2} ${y0} l-9 -4.5 v9 z`, fill: C.testo }, s);
    S("line", { x1: X(0), y1: H0 - mb + 4, x2: X(0), y2: 6, stroke: C.testo, "stroke-width": 1.4 }, s);
    S("path", { d: `M${X(0)} 2 l-4.5 9 h9 z`, fill: C.testo }, s);
    const passoX = nmax > 12 ? 2 : 1;
    for (let k = passoX; k <= nmax; k += passoX) {
      S("line", { x1: X(k), y1: y0 - 3, x2: X(k), y2: y0 + 3, stroke: C.testo }, s);
      S("text", { x: X(k), y: y0 + 16, "font-size": 12, "text-anchor": "middle", fill: C.testo }, s, String(k));
    }
    const tn = S("text", { x: W - 8, y: y0 + 16, "font-size": 14, "text-anchor": "end", fill: C.testo, "font-style": "italic", "font-family": "serif" }, s); tn.textContent = "n";
    const ta = S("text", { x: X(0) + 8, y: 16, "font-size": 14, fill: C.testo, "font-family": "serif" }, s);
    ta.innerHTML = `<tspan font-style="italic">${lettera || "a"}</tspan><tspan font-size="10" baseline-shift="sub" font-style="italic">n</tspan>`;
    return { X, Y };
  }

  /* 70 ─ Il grafico di una successione: punti isolati, monotonia, limitatezza */
  ANIM.succ20 = function (el, stampa) {
    const fr = (p, q) => `<span class="fr"><span>${p}</span><span>${q}</span></span>`;
    const SUC = [
      { nome: "12/n", h: `${C20an()} = ${fr("12", C20i("n"))}`, f: n => 12 / n, mono: "decrescente", lim: "limitata, perché 0 &lt; " + C20an() + " ≤ 12" },
      { nome: "(2n + 1)/(n + 1)", h: `${C20an()} = ${fr("2" + C20i("n") + " + 1", C20i("n") + " + 1")}`, f: n => (2 * n + 1) / (n + 1), mono: "crescente", lim: "limitata, perché " + fr(3, 2) + " ≤ " + C20an() + " &lt; 2", M: 2 },
      { nome: "n² − 6n", h: `${C20an()} = ${C20i("n")}<sup>2</sup> − 6${C20i("n")}`, f: n => n * n - 6 * n, mono: "non monotona (scende fino a <i>n</i> = 3, poi sale)", lim: "limitata inferiormente da −9, illimitata superiormente" },
      { nome: "(−1)ⁿ", h: `${C20an()} = (−1)<sup><i>n</i></sup>`, f: n => (n % 2 ? -1 : 1), mono: "non monotona, a segni alterni", lim: "limitata, perché −1 ≤ " + C20an() + " ≤ 1" },
      { nome: "(−1)ⁿ · n", h: `${C20an()} = (−1)<sup><i>n</i></sup><i>n</i>`, f: n => (n % 2 ? -n : n), mono: "non monotona, a segni alterni", lim: "né limitata superiormente né inferiormente" },
      { nome: "a₁ = 3, aₙ₊₁ = 2aₙ − 1", h: `${C20an("a", "1")} = 3, &ensp; ${C20an("a", "<i>n</i>+1")} = 2${C20an()} − 1`, f: null, a1: 3, g: a => 2 * a - 1, mono: "crescente", lim: "limitata inferiormente da 3, illimitata superiormente" },
      { nome: "3n − 1", h: `${C20an()} = 3${C20i("n")} − 1`, f: n => 3 * n - 1, mono: "crescente (progressione aritmetica con <i>d</i> = 3)", lim: "limitata inferiormente da 2, illimitata superiormente" }];
    let idx = 1, quanti = 8;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", { class: "c20-anim" }, el), lett = H("div", { class: "lettura" }, el);
    const com = H("div", { class: "comandi" }, el);
    const lab = H("label", {}, com, "successione ");
    const sel = H("select", { class: "c20-scelta" }, lab);
    SUC.forEach((q, i) => { const o = H("option", { value: i }, sel); o.textContent = q.nome; if (i === idx) o.selected = true; });
    sel.addEventListener("change", () => { idx = +sel.value; disegna(); });
    C20range(com, "termini", 1, 15, 1, quanti, v => { quanti = v; disegna(); }, v => String(v));
    function valori(q, k) {
      const v = [];
      if (q.f) for (let n = 1; n <= k; n++) v.push(q.f(n));
      else { let a = q.a1; for (let n = 1; n <= k; n++) { v.push(a); a = q.g(a); } }
      return v;
    }
    function disegna() {
      const q = SUC[idx], v = valori(q, quanti), tutti = valori(q, Math.max(quanti, 4));
      formula.innerHTML = q.h;
      box.innerHTML = "";
      const W = 520, H0 = 300, s = svg(box, W, H0);
      let lo = Math.min(0, ...tutti), hi = Math.max(0, ...tutti);
      if (q.M) hi = Math.max(hi, q.M * 1.15);
      const passi = [0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000];
      const passo = passi.find(p => (hi - lo) / p <= 8) || 10000;
      lo = Math.floor(lo / passo) * passo; hi = Math.ceil(hi / passo) * passo;
      const P = C20piano(s, W, H0, 15, lo, hi, passo, 54);
      if (q.M) {
        S("line", { x1: P.X(0), y1: P.Y(q.M), x2: W - 16, y2: P.Y(q.M), stroke: C.rosso, "stroke-width": 1.5, "stroke-dasharray": "6 4" }, s);
        S("text", { x: W - 18, y: P.Y(q.M) - 6, "font-size": 13, "text-anchor": "end", fill: C.rosso, "font-weight": 700 }, s, "M = 2");
      }
      v.forEach((y, i) => S("circle", { cx: P.X(i + 1), cy: P.Y(y), r: i === v.length - 1 ? 6 : 4.5, fill: i === v.length - 1 ? C.arancio : C.blu, stroke: "#fff", "stroke-width": 1.2 }, s));
      const ult = v[v.length - 1];
      const esatti = v.every(x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-9);
      lett.innerHTML = `${quanti > 8 ? "Gli ultimi otto dei primi " + quanti + " termini" : "I primi " + quanti + " termini"}${esatti ? "" : ", arrotondati al centesimo,"} sono ${v.slice(-8).map(x => C20n(x)).join(v.every(Number.isInteger) ? ", " : "; ")}. L'ultimo, in arancione, è ${C20an("a", String(quanti))} ${esatti ? "=" : "≈"} ${C20n(ult)}.<br>` +
        `La successione è <b>${q.mono}</b> ed è <b>${q.lim}</b>. I punti non si uniscono, perché fra un indice e il successivo la successione non è definita.`;
    }
    disegna();
  };

  /* 71 ─ Il domino dell'induzione: passo base e passo induttivo */
  ANIM.domino20 = function (el, stampa) {
    const N = 12, W = 640, H0 = 200, base = 140, h = 78, w = 12, gap = 36, x0 = 40;
    const box = H("div", { class: "c20-anim" }, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el), com = H("div", { class: "comandi" }, el);
    let modo = 0, ang = [], corsa = null;
    const MODI = ["entrambi i passi", "senza passo base", "un anello che manca"];
    const lab = H("label", {}, com, "caso ");
    const sel = H("select", { class: "c20-scelta" }, lab);
    MODI.forEach((m, i) => { const o = H("option", { value: i }, sel); o.textContent = m; });
    sel.addEventListener("change", () => { modo = +sel.value; ferma(); reset(); disegna(); spiega(0); });
    bottone(com, "Spingi la prima tessera", () => { ferma(); reset(); avvia(); });
    bottone(com, "Rimetti in piedi", () => { ferma(); reset(); disegna(); spiega(0); }, true);
    const xt = i => x0 + i * gap + (modo === 2 && i >= 5 ? 84 : 0);
    function reset() { ang = Array(N).fill(0); }
    function ferma() { if (corsa) cancelAnimationFrame(corsa); corsa = null; }
    function maxAng(i) {
      if (i === N - 1) return 90;
      const d = xt(i + 1) - xt(i) - w;            /* distanza dalla tessera successiva */
      if (d >= h) return 90;
      return Math.asin(Math.min(1, (d + w * 0.15) / h)) * 180 / Math.PI;
    }
    function disegna() {
      box.innerHTML = ""; const s = svg(box, W, H0);
      S("line", { x1: 20, y1: base, x2: W - 10, y2: base, stroke: C.testo, "stroke-width": 2 }, s);
      for (let i = 0; i < N; i++) {
        const px = xt(i) + w, py = base;
        const g = S("g", { transform: `rotate(${ang[i]} ${px} ${py})` }, s);
        const caduta = ang[i] > 1;
        S("rect", { x: xt(i), y: base - h, width: w, height: h, fill: caduta ? C.aranc : C.bluc, stroke: caduta ? C.arancio : C.blu, "stroke-width": 1.6 }, g);
        S("circle", { cx: xt(i) + w / 2, cy: base - h * 0.72, r: 2.2, fill: C.testo }, g);
        S("circle", { cx: xt(i) + w / 2, cy: base - h * 0.28, r: 2.2, fill: C.testo }, g);
        S("text", { x: xt(i) + w / 2, y: base + 20, "font-size": 13, "text-anchor": "middle", fill: C.testo, "font-family": "serif" }, s, String(i + 1));
      }
      S("text", { x: W - 12, y: base + 40, "font-size": 12, "text-anchor": "end", fill: C.grigio }, s, "… e così via, senza fine");
      if (modo === 2) {
        S("path", { d: `M${xt(4) + w + 6} ${base - 6} H${xt(5) - 6}`, stroke: C.rosso, "stroke-width": 2, "stroke-dasharray": "4 3" }, s);
        S("text", { x: (xt(4) + w + xt(5)) / 2, y: base - h - 12, "font-size": 12, "text-anchor": "middle", fill: C.rosso, "font-weight": 700 }, s, "troppo lontana");
      }
    }
    function spiega(k) {
      const testi = [
        "Scegli un caso e premi «Spingi la prima tessera». La tessera numero <i>n</i> rappresenta la proprietà P(<i>n</i>); «cade» vuol dire «è vera».",
        "Il passo base fa cadere la tessera 1, cioè P(1) è vera. Il passo induttivo garantisce che ogni tessera che cade fa cadere la successiva, cioè che da P(<i>n</i>) segue P(<i>n</i> + 1). Cadono tutte, quindi P(<i>n</i>) è vera per ogni <i>n</i>.",
        "Senza il passo base nessuno spinge la prima tessera. Anche se ogni tessera farebbe cadere la successiva, nessuna cade. Il passo induttivo da solo non dimostra nulla.",
        "Le tessere da 1 a 5 cadono, ma la 5 non arriva a toccare la 6, perché il passo induttivo manca proprio fra 5 e 6. Le altre restano in piedi, come una proprietà vera solo nei primi casi."];
      lett.innerHTML = testi[k];
    }
    function avvia() {
      if (modo === 1) { disegna(); spiega(2); return; }
      let i = 0, t0 = performance.now();
      const passo = t => {
        const p = Math.min(1, (t - t0) / 260), m = maxAng(i);
        ang[i] = m * p * p; disegna();
        if (p < 1) { corsa = requestAnimationFrame(passo); return; }
        const tocca = i < N - 1 && maxAng(i) < 89;
        if (tocca) { i++; t0 = t; corsa = requestAnimationFrame(passo); }
        else { corsa = null; spiega(modo === 0 ? 1 : 3); }
      };
      corsa = requestAnimationFrame(passo);
    }
    reset();
    if (stampa) { for (let i = 0; i < N; i++) ang[i] = maxAng(i); disegna(); spiega(1); }
    else { disegna(); spiega(0); }
  };

  /* 72 ─ Due scale fanno un rettangolo: 1 + 2 + … + n = n(n + 1)/2 */
  ANIM.gauss20 = function (el, stampa) {
    let n = 6, unite = !!stampa;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", { class: "c20-anim" }, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    C20range(com, "<i>n</i> =", 1, 12, 1, n, v => { n = v; disegna(); }, v => String(v));
    const b = bottone(com, "Aggiungi la seconda scala", () => { unite = !unite; b.textContent = unite ? "Togli la seconda scala" : "Aggiungi la seconda scala"; disegna(); });
    if (stampa) b.textContent = "Togli la seconda scala";
    function disegna() {
      const W = 520, H0 = 330; box.innerHTML = ""; const s = svg(box, W, H0);
      const u = Math.min(30, 250 / (n + 1), 380 / n), X0 = (W - n * u) / 2, Y0 = 30 + (n + 1) * u;
      for (let c = 0; c < n; c++) {
        for (let r = 0; r < c + 1; r++) S("rect", { x: X0 + c * u, y: Y0 - (r + 1) * u, width: u, height: u, fill: C.bluc, stroke: C.blu, "stroke-width": 1.3 }, s);
        if (unite) for (let r = c + 1; r < n + 1; r++) S("rect", { x: X0 + c * u, y: Y0 - (r + 1) * u, width: u, height: u, fill: C.aranc, stroke: C.arancio, "stroke-width": 1.3 }, s);
        S("text", { x: X0 + c * u + u / 2, y: Y0 + 18, "font-size": 12, "text-anchor": "middle", fill: C.blu, "font-weight": 700 }, s, String(c + 1));
        if (unite) S("text", { x: X0 + c * u + u / 2, y: Y0 - (n + 1) * u - 6, "font-size": 12, "text-anchor": "middle", fill: C.arancio, "font-weight": 700 }, s, String(n - c));
      }
      if (unite) {
        S("rect", { x: X0, y: Y0 - (n + 1) * u, width: n * u, height: (n + 1) * u, fill: "none", stroke: C.rosso, "stroke-width": 2.4 }, s);
        S("text", { x: X0 - 8, y: Y0 - (n + 1) * u / 2 + 4, "font-size": 13, "text-anchor": "end", fill: C.rosso, "font-weight": 700 }, s, String(n + 1));
        S("text", { x: X0 + n * u / 2, y: Y0 + 36, "font-size": 13, "text-anchor": "middle", fill: C.rosso, "font-weight": 700 }, s, `${n} colonne`);
      }
      const somma = n * (n + 1) / 2;
      formula.innerHTML = `1 + 2 + … + ${n} = ${somma}`;
      lett.innerHTML = unite
        ? `Ogni colonna ha un quadretto blu in più della precedente e uno arancione in meno, quindi in tutto ${n} + 1 = ${n + 1} quadretti. Le due scale formano un rettangolo di ${n} · ${n + 1} = ${n * (n + 1)} quadretti, quindi una scala ne ha la metà, <b>${n * (n + 1)} : 2 = ${somma}</b>. È la formula <i>S</i><sub><i>n</i></sub> = <i>n</i>(<i>a</i><sub>1</sub> + <i>a</i><sub><i>n</i></sub>) : 2 con <i>a</i><sub>1</sub> = 1 e <i>a</i><sub><i>n</i></sub> = ${n}.`
        : `La scala blu ha 1 + 2 + … + ${n} quadretti. Premi «Aggiungi la seconda scala» per contarli senza fare tutte le addizioni.`;
    }
    disegna();
  };

  /* 73 ─ Interesse semplice o composto? Tabella, grafico e raddoppio trovato per tentativi */
  ANIM.interesse20 = function (el, stampa) {
    let Cap = 2000, r = 5, anni = 20;
    const box = H("div", { class: "c20-anim" }, el), tab = H("div", { class: "c20-scorre" }, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    C20range(com, "capitale (€)", 500, 10000, 500, Cap, v => { Cap = v; disegna(); }, v => C20n(v, 0));
    C20range(com, "tasso (%)", 0.5, 10, 0.5, r, v => { r = v; disegna(); }, v => C20n(v, 1));
    C20range(com, "anni", 5, 30, 1, anni, v => { anni = v; disegna(); }, v => String(v));
    function disegna() {
      const q = 1 + r / 100, sem = [], com_ = [];
      for (let k = 0; k <= anni; k++) { sem.push(Cap * (1 + k * r / 100)); com_.push(Cap * Math.pow(q, k)); }
      let dop = 0; while (Math.pow(q, dop) < 2) dop++;
      const dopS = Math.ceil(100 / r - 1e-9);
      box.innerHTML = ""; const W = 540, H0 = 300, s = svg(box, W, H0);
      const top = Math.max(com_[anni], 2 * Cap) * 1.08, passi = [100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000];
      const passo = passi.find(p => top / p <= 7) || 200000;
      const P = C20piano(s, W, H0, anni, 0, Math.ceil(top / passo) * passo, passo, 64, "M");
      S("line", { x1: P.X(0), y1: P.Y(2 * Cap), x2: W - 16, y2: P.Y(2 * Cap), stroke: C.verde, "stroke-width": 1.4, "stroke-dasharray": "6 4" }, s);
      S("text", { x: P.X(0) + 6, y: P.Y(2 * Cap) - 6, "font-size": 12, fill: C.verde, "font-weight": 700 }, s, "doppio del capitale");
      for (let k = 0; k <= anni; k++) {
        S("rect", { x: P.X(k) - 3.5, y: P.Y(sem[k]) - 3.5, width: 7, height: 7, fill: C.arancio }, s);
        S("circle", { cx: P.X(k), cy: P.Y(com_[k]), r: 3.8, fill: C.blu }, s);
      }
      S("rect", { x: W - 190, y: 30, width: 9, height: 9, fill: C.arancio }, s); S("text", { x: W - 176, y: 39, "font-size": 12, fill: C.testo }, s, "interesse semplice");
      S("circle", { cx: W - 185.5, cy: 52.5, r: 4.5, fill: C.blu }, s); S("text", { x: W - 176, y: 57, "font-size": 12, fill: C.testo }, s, "interesse composto");
      let t = '<table class="c20-tab"><tr><th>anno</th><th>semplice (€)</th><th>composto (€)</th></tr>';
      for (let k = 0; k <= anni; k++) t += `<tr${k === dop ? ' class="c20-evid"' : ""}><td>${k}</td><td>${C20n(sem[k], 2)}</td><td>${C20n(com_[k], 2)}</td></tr>`;
      tab.innerHTML = t + "</table>";
      lett.innerHTML = `Con l'interesse semplice ogni anno si aggiungono ${C20n(Cap * r / 100, 2)} € (progressione aritmetica). Con l'interesse composto ogni anno si moltiplica per ${C20q(q)} (progressione geometrica). ` +
        `Per tentativi, il montante composto raddoppia per la prima volta dopo <b>${dop} anni</b> (riga evidenziata, ${C20q(q)}<sup>${dop}</sup> ≈ ${C20n(Math.pow(q, dop), 3)}), quello semplice dopo ${dopS} anni.`;
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 20 ==== */
  /* ==== CAPITOLO 21 ==== */
  /* strumenti comuni delle animazioni del cap. 21 (parabola) */
  const C21n = (v, d) => { const k = Math.pow(10, d === undefined ? 2 : d); const r = Math.round(v * k) / k; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  const C21eq = (a, b, c, v) => {   /* a v² + b v + c con i segni giusti */
    v = v || "x"; const t = [];
    const term = (co, l, primo) => { if (co === 0) return ""; const s = co < 0 ? (primo ? "−" : " − ") : (primo ? "" : " + "); const ab = Math.abs(co); return s + (ab === 1 && l ? "" : C21n(ab)) + l; };
    let s = term(a, `<i>${v}</i><sup>2</sup>`, true); s += term(b, `<i>${v}</i>`, !s); s += term(c, "", !s); return s || "0";
  };
  /* piano con griglia: restituisce le funzioni di coordinate */
  function C21piano(s, W, H, u, cx, cy, passo) {
    passo = passo || 2;
    const X = x => cx + x * u, Y = y => cy - y * u;
    for (let k = -20; k <= 20; k++) {
      if (X(k) >= 0 && X(k) <= W) S("line", { x1: X(k), y1: 0, x2: X(k), y2: H, stroke: "#eef1f6" }, s);
      if (Y(k) >= 0 && Y(k) <= H) S("line", { x1: 0, y1: Y(k), x2: W, y2: Y(k), stroke: "#eef1f6" }, s);
    }
    S("line", { x1: 0, y1: cy, x2: W, y2: cy, stroke: C.testo, "stroke-width": 1.3 }, s);
    S("line", { x1: cx, y1: 0, x2: cx, y2: H, stroke: C.testo, "stroke-width": 1.3 }, s);
    for (let k = -20; k <= 20; k += passo) if (k) {
      if (X(k) > 8 && X(k) < W - 8) S("text", { x: X(k), y: cy + 14, "font-size": 10, "text-anchor": "middle", fill: C.grigio }, s, C21n(k));
      if (Y(k) > 8 && Y(k) < H - 8) S("text", { x: cx - 5, y: Y(k) + 4, "font-size": 10, "text-anchor": "end", fill: C.grigio }, s, C21n(k));
    }
    S("text", { x: W - 8, y: cy - 6, "font-size": 13, "font-style": "italic", "text-anchor": "end", fill: C.testo, "font-family": "serif" }, s, "x");
    S("text", { x: cx + 6, y: 12, "font-size": 13, "font-style": "italic", fill: C.testo, "font-family": "serif" }, s, "y");
    return { X, Y };
  }
  /* curva (t → [x, y]) tagliata alla finestra */
  function C21curva(s, P, f, t0, t1, W, H, attr) {
    let d = "", su = false;
    for (let i = 0; i <= 400; i++) {
      const t = t0 + (t1 - t0) * i / 400, q = f(t), x = P.X(q[0]), y = P.Y(q[1]);
      if (!isFinite(x) || !isFinite(y) || y < -40 || y > H + 40 || x < -40 || x > W + 40) { su = false; continue; }
      d += (su ? " L" : " M") + x.toFixed(1) + " " + y.toFixed(1); su = true;
    }
    return S("path", Object.assign({ d, fill: "none", stroke: C.blu, "stroke-width": 2.6 }, attr || {}), s);
  }
  const C21pt = (s, x, y, col, r) => S("circle", { cx: x, cy: y, r: r || 5, fill: col, stroke: "#fff", "stroke-width": 1.3 }, s);
  const C21tx = (s, x, y, t, col, an) => S("text", { x, y, "font-size": 14, "font-weight": 700, "text-anchor": an || "middle", fill: col || C.testo, "font-family": "serif", stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, s, t);

  /* 1 ─ Il luogo geometrico: PF = PH per ogni punto P della parabola */
  ANIM.luogo21 = function (el, stampa) {
    let f = 1, xp = 3;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    function disegna() {
      box.innerHTML = ""; const W = 420, Hh = 330, s = svg(box, W, Hh); s.style.maxWidth = "440px"; s.style.margin = "0 auto";
      s.setAttribute("data-d", "anim-luogo21");
      const P = C21piano(s, W, Hh, 30, W / 2, 230, 1), a = 1 / (4 * f);
      formula.innerHTML = `F(0; ${C21n(f)}), &ensp; direttrice <i>y</i> = ${C21n(-f)} &emsp; → &emsp; <i>y</i> = ${C21n(a, 4)}<i>x</i><sup>2</sup>`;
      S("line", { x1: 0, y1: P.Y(-f), x2: W, y2: P.Y(-f), stroke: C.viola, "stroke-width": 2, "stroke-dasharray": "7 5" }, s);
      C21tx(s, W - 12, P.Y(-f) - 6, "d", C.viola, "end");
      C21curva(s, P, t => [t, a * t * t], -7.5, 7.5, W, Hh);
      const yp = a * xp * xp, Pp = [P.X(xp), P.Y(yp)], F = [P.X(0), P.Y(f)], Hp = [P.X(xp), P.Y(-f)];
      S("line", { x1: Pp[0], y1: Pp[1], x2: F[0], y2: F[1], stroke: C.rosso, "stroke-width": 2.4 }, s);
      S("line", { x1: Pp[0], y1: Pp[1], x2: Hp[0], y2: Hp[1], stroke: C.arancio, "stroke-width": 2.4 }, s);
      C21pt(s, F[0], F[1], C.verde); C21tx(s, F[0] - 10, F[1] + 4, "F", C.verde, "end");
      C21pt(s, Pp[0], Pp[1], C.rosso); C21tx(s, Pp[0] + (xp >= 0 ? 10 : -10), Pp[1] - 6, "P", C.rosso, xp >= 0 ? "start" : "end");
      C21pt(s, Hp[0], Hp[1], C.testo, 4); C21tx(s, Hp[0] + 8, Hp[1] + 16, "H", C.testo, "start");
      C21pt(s, P.X(0), P.Y(0), C.rosso, 4); C21tx(s, P.X(0) + 8, P.Y(0) + 15, "V", C.rosso, "start");
      const PF = Math.hypot(xp, yp - f), PH = yp + f;
      lett.innerHTML = `P(${C21n(xp)}; ${C21n(yp)}) &emsp; <span class="seg">PF</span> = <span class="c13-rq"><span class="c13-rs"></span><span class="c13-rv">${C21n(xp)}<sup>2</sup> + (${C21n(yp)} − ${C21n(f)})<sup>2</sup></span></span> = <b>${C21n(PF)}</b> &emsp; <span class="seg">PH</span> = ${C21n(yp)} − (${C21n(-f)}) = <b>${C21n(PH)}</b>.<br>` +
        `In qualunque punto della parabola si trovi P, le due distanze sono uguali. Il vertice V è il punto medio fra F e il punto in cui l'asse incontra la direttrice; quanto più il fuoco è vicino al vertice, tanto più la parabola è stretta.`;
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C21range21(com, "ascissa di P =", -6, 6, 0.5, xp, v => { xp = v; disegna(); });
      C21range21(com, "fuoco F(0; <i>f</i>), <i>f</i> =", 0.5, 2.5, 0.5, f, v => { f = v; disegna(); });
    }
    disegna();
  };
  function C21range21(com, et, min, max, step, val, cb) {
    const l = H("label", {}, com, et + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, C21n(val));
    r.addEventListener("input", () => { o.textContent = C21n(+r.value); cb(+r.value); });
    return r;
  }

  /* 2 ─ Vertice, fuoco e direttrice di y = ax² + bx + c (o x = ay² + by + c con data-asse="x") */
  ANIM.elementi21 = function (el, stampa) {
    const oriz = el.dataset.asse === "x";
    let a = oriz ? 0.5 : 1, b = oriz ? -2 : -4, c = oriz ? -1 : 3;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    const v = oriz ? "y" : "x", w = oriz ? "x" : "y";
    const pt = (t, z) => oriz ? [z, t] : [t, z];   /* t variabile indipendente, z dipendente */
    function disegna() {
      box.innerHTML = ""; const W = 400, Hh = 360, s = svg(box, W, Hh); s.style.maxWidth = "420px"; s.style.margin = "0 auto";
      s.setAttribute("data-d", oriz ? "anim-elementi21x" : "anim-elementi21");
      const P = C21piano(s, W, Hh, 25, W / 2, Hh / 2, 2);
      formula.innerHTML = `<i>${w}</i> = ${C21eq(a, b, c, v)}`;
      const D = b * b - 4 * a * c, h = -b / (2 * a), zv = -D / (4 * a), zf = (1 - D) / (4 * a), zd = -(1 + D) / (4 * a);
      /* asse e direttrice */
      if (oriz) {
        S("line", { x1: 0, y1: P.Y(h), x2: W, y2: P.Y(h), stroke: C.grigio, "stroke-dasharray": "5 4" }, s);
        S("line", { x1: P.X(zd), y1: 0, x2: P.X(zd), y2: Hh, stroke: C.viola, "stroke-width": 2, "stroke-dasharray": "7 5" }, s);
        C21tx(s, P.X(zd) - 6, 16, "d", C.viola, "end");
      } else {
        S("line", { x1: P.X(h), y1: 0, x2: P.X(h), y2: Hh, stroke: C.grigio, "stroke-dasharray": "5 4" }, s);
        S("line", { x1: 0, y1: P.Y(zd), x2: W, y2: P.Y(zd), stroke: C.viola, "stroke-width": 2, "stroke-dasharray": "7 5" }, s);
        C21tx(s, W - 10, P.Y(zd) - 6, "d", C.viola, "end");
      }
      C21curva(s, P, t => pt(t, a * t * t + b * t + c), -9, 9, W, Hh);
      const V = pt(h, zv), F = pt(h, zf);
      C21pt(s, P.X(V[0]), P.Y(V[1]), C.rosso); C21pt(s, P.X(F[0]), P.Y(F[1]), C.verde);
      if (oriz) {   /* revisione: con l'asse orizzontale V a sinistra del vertice (dalla parte opposta alla concavità) e F oltre il fuoco; prima la F stava sul vertice */
        C21tx(s, P.X(V[0]) + (a > 0 ? -9 : 9), P.Y(V[1]) - 8, "V", C.rosso, a > 0 ? "end" : "start");
        C21tx(s, P.X(F[0]) + (a > 0 ? 9 : -9), P.Y(F[1]) - 8, "F", C.verde, a > 0 ? "start" : "end");
      } else {
        C21tx(s, P.X(V[0]) + 9, P.Y(V[1]) + (a > 0 ? 16 : -8), "V", C.rosso, "start");
        C21tx(s, P.X(F[0]) - 9, P.Y(F[1]) + 5, "F", C.verde, "end");
      }
      const conc = oriz ? (a > 0 ? "verso destra" : "verso sinistra") : (a > 0 ? "verso l'alto" : "verso il basso");
      lett.innerHTML = `Δ = ${C21n(D)}. &ensp; Asse <i>${v}</i> = ${C21n(h)}. &ensp; Vertice V(${C21n(V[0])}; ${C21n(V[1])}). &ensp; Fuoco F(${C21n(F[0])}; ${C21n(F[1])}). &ensp; Direttrice <i>${w}</i> = ${C21n(zd)}.<br>` +
        `Concavità ${conc}. Il fuoco dista <span class="gp gb"><span class="gpL"></span><span class="gpC"><span class="fr"><span>1</span><span>4<i>a</i></span></span></span><span class="gpR"></span></span> = ${C21n(Math.abs(1 / (4 * a)))} dal vertice, dalla parte della concavità; la direttrice è alla stessa distanza dall'altra parte. Cambiando solo <i>b</i> e <i>c</i> la parabola trasla senza cambiare forma.`;
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      const ra = C21range21(com, "<i>a</i> =", -2, 2, 0.25, a, x => { if (x === 0) { x = a > 0 ? -0.25 : 0.25; ra.value = x; ra.nextElementSibling.textContent = C21n(x); } a = x; disegna(); });
      C21range21(com, "<i>b</i> =", -6, 6, 1, b, x => { b = x; disegna(); });
      C21range21(com, "<i>c</i> =", -6, 6, 1, c, x => { c = x; disegna(); });
    }
    disegna();
  };

  /* 3 ─ Retta e parabola: secante, tangente, esterna con il discriminante */
  ANIM.retta21 = function (el, stampa) {
    let m = 2, q = -6;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    function disegna() {
      box.innerHTML = ""; const W = 400, Hh = 340, s = svg(box, W, Hh); s.style.maxWidth = "420px"; s.style.margin = "0 auto";
      s.setAttribute("data-d", "anim-retta21");
      const P = C21piano(s, W, Hh, 28, 110, 220, 2);
      const qq = q < 0 ? ` − ${C21n(-q)}` : q > 0 ? ` + ${C21n(q)}` : "";
      formula.innerHTML = `<i>y</i> = <i>x</i><sup>2</sup> − 4<i>x</i> + 3 &emsp; e &emsp; <i>y</i> = ${m === 0 ? "" : (m === 1 ? "" : m === -1 ? "−" : C21n(m))}${m === 0 ? C21n(q) : "<i>x</i>" + qq}`;
      C21curva(s, P, t => [t, t * t - 4 * t + 3], -5, 10, W, Hh);
      S("line", { x1: P.X(-5), y1: P.Y(-5 * m + q), x2: P.X(12), y2: P.Y(12 * m + q), stroke: C.arancio, "stroke-width": 2.4 }, s);
      const B = -4 - m, Cc = 3 - q, D = B * B - 4 * Cc;
      let t = `Equazione risolvente ${C21eq(1, B, Cc)} = 0, &ensp; Δ = ${C21n(D)}. &emsp; `;   /* revisione: niente «+ 0x» */
      if (Math.abs(D) < 1e-9) {
        const x0 = -B / 2; C21pt(s, P.X(x0), P.Y(x0 * x0 - 4 * x0 + 3), C.verde, 6);
        t += `Δ = 0, quindi la retta è <b>tangente</b> nel punto (${C21n(x0)}; ${C21n(x0 * x0 - 4 * x0 + 3)}).`;
      } else if (D > 0) {
        const r = Math.sqrt(D), xs = [(-B - r) / 2, (-B + r) / 2];
        xs.forEach(x => C21pt(s, P.X(x), P.Y(x * x - 4 * x + 3), C.rosso));
        t += `Δ &gt; 0, quindi la retta è <b>secante</b>, con i punti di ascissa ${C21n(xs[0])} e ${C21n(xs[1])}.`;
      } else t += `Δ &lt; 0, quindi la retta è <b>esterna</b>, nessun punto in comune.`;
      lett.innerHTML = t + `<br>Con <i>m</i> fisso, le rette sono parallele e una sola è tangente; prova con <i>m</i> = 2, poi cerca <i>q</i>.`;
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C21range21(com, "coefficiente angolare <i>m</i> =", -4, 4, 0.5, m, v => { m = v; disegna(); });
      C21range21(com, "ordinata all'origine <i>q</i> =", -10, 4, 0.5, q, v => { q = v; disegna(); });
    }
    disegna();
  };

  /* 4 ─ Il fascio y = x² − 2x − 3 + k(x² − 3x): punti base e parabola degenere */
  ANIM.fascio21 = function (el, stampa) {
    let k = 1;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    function disegna() {
      box.innerHTML = ""; const W = 400, Hh = 340, s = svg(box, W, Hh); s.style.maxWidth = "420px"; s.style.margin = "0 auto";
      s.setAttribute("data-d", "anim-fascio21");
      const P = C21piano(s, W, Hh, 30, 130, 170, 2);
      [-3, -2, -0.5, 0, 2, 3].forEach(kk => C21curva(s, P, t => [t, (kk + 1) * t * t - (3 * kk + 2) * t - 3], -6, 9, W, Hh, { stroke: "#c9d3e6", "stroke-width": 1.2 }));
      S("line", { x1: P.X(0), y1: 0, x2: P.X(0), y2: Hh, stroke: C.grigio, "stroke-dasharray": "5 4", "stroke-width": 1.6 }, s);
      S("line", { x1: P.X(3), y1: 0, x2: P.X(3), y2: Hh, stroke: C.grigio, "stroke-dasharray": "5 4", "stroke-width": 1.6 }, s);
      const A = k + 1, B = -(3 * k + 2);
      C21curva(s, P, t => [t, A * t * t + B * t - 3], -6, 9, W, Hh, { stroke: k === -1 ? C.arancio : C.blu, "stroke-width": 3 });
      C21pt(s, P.X(0), P.Y(-3), C.rosso, 6); C21pt(s, P.X(3), P.Y(0), C.rosso, 6);
      C21tx(s, P.X(0) - 8, P.Y(-3) + 4, "A", C.rosso, "end"); C21tx(s, P.X(3) + 8, P.Y(0) - 8, "B", C.rosso, "start");
      formula.innerHTML = `<i>k</i> = ${C21n(k)} &emsp; → &emsp; <i>y</i> = ${C21eq(A, B, -3)}`;
      lett.innerHTML = k === -1 ? "Per <i>k</i> = −1 il coefficiente di <i>x</i><sup>2</sup> è 0, quindi la curva è la retta <i>y</i> = <i>x</i> − 3, una <b>parabola degenere</b>. Passa anch'essa per i punti base A e B."
        : `Parabola con la concavità ${A > 0 ? "verso l'alto" : "verso il basso"}, asse <i>x</i> = ${C21n(-B / (2 * A))}, vertice (${C21n(-B / (2 * A), 3)}; ${C21n(-3 - B * B / (4 * A), 3)}). Qualunque sia <i>k</i>, la curva passa per i punti base A(0; −3) e B(3; 0); le rette grigie <i>x</i> = 0 e <i>x</i> = 3 formano la seconda generatrice.`;
    }
    if (!stampa) { const com = H("div", { class: "comandi" }, el); C21range21(com, "<i>k</i> =", -3, 3, 0.25, k, v => { k = v; disegna(); }); }
    disegna();
  };

  /* 5 ─ Archimede: il segmento parabolico riempito di triangoli */
  ANIM.archimede21 = function (el, stampa) {
    let xa = -1, xb = 2, liv = stampa ? 3 : 0;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    const area = pts => { let s2 = 0; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; s2 += p[0] * q[1] - q[0] * p[1]; } return Math.abs(s2) / 2; };
    function disegna() {
      box.innerHTML = ""; const W = 400, Hh = 320, s = svg(box, W, Hh); s.style.maxWidth = "420px"; s.style.margin = "0 auto";
      s.setAttribute("data-d", "anim-archimede21");
      const P = C21piano(s, W, Hh, 32, W / 2, 290, 1);
      const L = xb - xa, segm = L * L * L / 6, tri = L * L * L / 8;
      const colori = ["#f2b98f", "#f7cda9", "#fadcc2", "#fce8d8", "#fdf1e7", "#fef7f1"];
      for (let n = liv; n >= 0; n--) {
        const N = Math.pow(2, n + 1), pts = [];
        for (let j = 0; j <= N; j++) { const x = xa + L * j / N; pts.push([x, x * x]); }
        S("polygon", { points: pts.map(p => P.X(p[0]).toFixed(1) + "," + P.Y(p[1]).toFixed(1)).join(" "), fill: colori[n], stroke: C.arancio, "stroke-width": 1 }, s);
      }
      C21curva(s, P, t => [t, t * t], -4, 4, W, Hh);
      S("line", { x1: P.X(xa), y1: P.Y(xa * xa), x2: P.X(xb), y2: P.Y(xb * xb), stroke: C.arancio, "stroke-width": 2.2 }, s);
      C21pt(s, P.X(xa), P.Y(xa * xa), C.rosso); C21pt(s, P.X(xb), P.Y(xb * xb), C.rosso);
      C21tx(s, P.X(xa) - 8, P.Y(xa * xa), "A", C.rosso, "end"); C21tx(s, P.X(xb) + 8, P.Y(xb * xb), "B", C.rosso, "start");
      const N = Math.pow(2, liv + 1), pts = []; for (let j = 0; j <= N; j++) { const x = xa + L * j / N; pts.push([x, x * x]); }
      const ins = area(pts);
      formula.innerHTML = `<i>y</i> = <i>x</i><sup>2</sup>, &ensp; corda da <i>x</i> = ${C21n(xa)} a <i>x</i> = ${C21n(xb)} &emsp; passo ${liv + 1}`;
      let somma = []; for (let n = 0; n <= liv; n++) somma.push(n === 0 ? "1" : `<span class="fr"><span>1</span><span>${Math.pow(4, n)}</span></span>`);
      lett.innerHTML = `Il triangolo ABT ha l'area ${C21n(tri, 3)}. I triangoli inseriti finora hanno l'area ${C21n(ins, 3)}${liv ? ` = (${somma.join(" + ")}) · ${C21n(tri, 3)}` : ""}.<br>` +
        `L'area del segmento parabolico è {4/3} · ${C21n(tri, 3)} = <b>${C21n(segm, 3)}</b>. A ogni passo si aggiunge un quarto dell'area aggiunta al passo prima, e la parte scoperta diventa sempre più piccola.`.replace("{4/3}", `<span class="fr"><span>4</span><span>3</span></span>`);
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C21range21(com, "ascissa di A =", -3, 0, 0.5, xa, v => { xa = v; disegna(); });
      C21range21(com, "ascissa di B =", 0.5, 3, 0.5, xb, v => { xb = v; disegna(); });
      bottone(com, "Aggiungi triangoli", () => { liv = Math.min(5, liv + 1); disegna(); });
      bottone(com, "Ricomincia", () => { liv = 0; disegna(); }, true);
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 21 ==== */
  /* ==== CAPITOLO 22 ==== */
  /* numeri con la virgola e il meno tipografico; frazioni semplici; termini con il segno; piano cartesiano con griglia */
  const C22n = (v, d) => { const k = Math.pow(10, d === undefined ? 2 : d); let r = Math.round(v * k) / k; if (Object.is(r, -0)) r = 0; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  const C22t = (c, l, primo) => {
    if (Math.abs(c) < 1e-12) return "";
    const a = Math.abs(c), s = c < 0 ? (primo ? "−" : " − ") : (primo ? "" : " + ");
    return s + (l && a === 1 ? "" : C22n(a)) + l;
  };
  const C22bin = (v, l) => Math.abs(v) < 1e-12 ? `${l}<sup>2</sup>` : `(${l} ${v > 0 ? "−" : "+"} ${C22n(Math.abs(v))})<sup>2</sup>`;
  function C22range(com, et, min, max, step, val, cb) {
    const l = H("label", {}, com, et + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, C22n(val));
    r.addEventListener("input", () => { o.textContent = C22n(+r.value); cb(+r.value); });
    return r;
  }
  /* piano: x da x0 a x1, y da y0 a y1, u pixel per unità; restituisce le funzioni di conversione */
  function C22piano(box, x0, x1, y0, y1, u, desc) {
    const m = 18, W = (x1 - x0) * u + 2 * m, Hh = (y1 - y0) * u + 2 * m;
    const s = svg(box, W, Hh); s.style.maxWidth = Math.min(W, 460) + "px"; s.style.display = "block"; s.style.margin = "0 auto";
    if (desc) s.setAttribute("data-d", desc);
    const X = x => m + (x - x0) * u, Y = y => m + (y1 - y) * u;
    S("rect", { x: m, y: m, width: W - 2 * m, height: Hh - 2 * m, fill: "#fff" }, s);
    for (let k = Math.ceil(x0); k <= x1; k++) S("line", { x1: X(k), y1: m, x2: X(k), y2: Hh - m, stroke: "#ece6d8" }, s);
    for (let k = Math.ceil(y0); k <= y1; k++) S("line", { x1: m, y1: Y(k), x2: W - m, y2: Y(k), stroke: "#ece6d8" }, s);
    S("line", { x1: m - 6, y1: Y(0), x2: W - m + 6, y2: Y(0), stroke: C.testo, "stroke-width": 1.3 }, s);
    S("line", { x1: X(0), y1: Hh - m + 6, x2: X(0), y2: m - 6, stroke: C.testo, "stroke-width": 1.3 }, s);
    const pas = x1 - x0 > 14 ? 2 : 1;
    for (let k = Math.ceil(x0); k <= x1; k++) if (k && k % pas === 0 && k < x1) S("text", { x: X(k), y: Y(0) + 13, "font-size": 10, "text-anchor": "middle", fill: "#5a5448" }, s, C22n(k));
    for (let k = Math.ceil(y0); k <= y1; k++) if (k && k % pas === 0 && k < y1) S("text", { x: X(0) - 4, y: Y(k) + 3.5, "font-size": 10, "text-anchor": "end", fill: "#5a5448" }, s, C22n(k));
    S("text", { x: W - m + 2, y: Y(0) - 6, "font-size": 13, "font-style": "italic", "font-family": "serif", fill: C.testo }, s, "x");
    S("text", { x: X(0) + 6, y: m - 4, "font-size": 13, "font-style": "italic", "font-family": "serif", fill: C.testo }, s, "y");
    /* elementi da ridisegnare: gruppo sopra la griglia */
    const g = S("g", {}, s);
    return { s, g, X, Y, u, W, Hh, x0, x1, y0, y1 };
  }
  function C22circ(P, g, a, b, r, col, w, tratt) {
    return S("circle", { cx: P.X(a), cy: P.Y(b), r: r * P.u, fill: "none", stroke: col, "stroke-width": w || 2.4, "stroke-dasharray": tratt ? "6 4" : "none" }, g);
  }
  function C22punto(P, g, x, y, col, nome, dx, dy) {
    S("circle", { cx: P.X(x), cy: P.Y(y), r: 4.5, fill: col, stroke: "#fff", "stroke-width": 1.2 }, g);
    if (nome) S("text", { x: P.X(x) + (dx === undefined ? 8 : dx), y: P.Y(y) + (dy === undefined ? -7 : dy), "font-size": 13, "font-weight": 700, "font-family": "serif", fill: col, stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, g, nome);
  }
  /* retta ax + by + c = 0 dentro la finestra */
  function C22retta(P, g, a, b, c, col, w, tratt) {
    let p = [];
    if (Math.abs(b) > 1e-12) { p = [[P.x0, -(a * P.x0 + c) / b], [P.x1, -(a * P.x1 + c) / b]]; }
    else p = [[-c / a, P.y0], [-c / a, P.y1]];
    S("line", { x1: P.X(p[0][0]), y1: P.Y(p[0][1]), x2: P.X(p[1][0]), y2: P.Y(p[1][1]), stroke: col, "stroke-width": w || 2.2, "stroke-dasharray": tratt ? "7 5" : "none" }, g);
  }
  /* clip della finestra, per le rette che escono */
  function C22clip(P) {
    const id = "c22clip" + Math.random().toString(36).slice(2, 8);
    const d = S("defs", {}, P.s); const cp = S("clipPath", { id }, d);
    S("rect", { x: P.X(P.x0), y: P.Y(P.y1), width: (P.x1 - P.x0) * P.u, height: (P.y1 - P.y0) * P.u }, cp);
    P.g.setAttribute("clip-path", `url(#${id})`);
  }

  /* 22-1 ─ Il punto P e la circonferenza: si trascina P (anche con le frecce); si confronta (x − 2)² + (y + 1)² con r² = 9 */
  ANIM.luogo22 = function (el, stampa) {
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const P = C22piano(box, -3, 7, -5, 4, 34, "anim-luogo22");
    const a = 2, b = -1, r = 3;
    let px = 4, py = 1;
    const fondo = S("g", {}, P.g), sopra = S("g", {}, P.g);
    C22circ(P, fondo, a, b, r, C.blu, 2.4);
    S("text", { x: P.X(-1.5), y: P.Y(1.1), "font-size": 15, "font-family": "serif", fill: C.blu, "font-weight": 700 }, fondo, "γ");
    C22punto(P, fondo, a, b, C.testo, "C", 7, 16);
    const man = S("g", { tabindex: 0, role: "button", "aria-label": "Punto P: trascinalo o usa le frecce", style: "cursor:grab" }, P.s);
    S("circle", { r: 15, fill: "transparent" }, man);
    S("circle", { r: 6.5, fill: "#fff", stroke: C.rosso, "stroke-width": 2.6 }, man);
    function disegna() {
      sopra.innerHTML = "";
      const d2 = (px - a) ** 2 + (py - b) ** 2, sul = Math.abs(d2 - 9) < 1e-9;
      const col = sul ? C.verde : (d2 < 9 ? C.viola : C.arancio);
      S("line", { x1: P.X(a), y1: P.Y(b), x2: P.X(px), y2: P.Y(py), stroke: col, "stroke-width": 2, "stroke-dasharray": sul ? "none" : "5 4" }, sopra);
      S("text", { x: P.X(px) + 10, y: P.Y(py) - 10, "font-size": 14, "font-weight": 700, "font-family": "serif", fill: col, stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, sopra, "P");
      man.setAttribute("transform", `translate(${P.X(px)},${P.Y(py)})`);
      man.querySelector("circle:last-child").setAttribute("stroke", col);
      const pos = sul ? "<b>sta sulla circonferenza</b>, perché PC = 3 = <i>r</i>" : (d2 < 9 ? "è <b>interno</b>, perché PC<sup>2</sup> &lt; 9, cioè PC &lt; 3" : "è <b>esterno</b>, perché PC<sup>2</sup> &gt; 9, cioè PC &gt; 3");
      lett.innerHTML = `P(${C22n(px)}; ${C22n(py)}) &emsp; PC<sup>2</sup> = (<i>x</i> − 2)<sup>2</sup> + (<i>y</i> + 1)<sup>2</sup> = (${C22n(px)} − 2)<sup>2</sup> + (${C22n(py)} + 1)<sup>2</sup> = ${C22n(d2)}. &emsp; Il punto P ${pos}.` +
        (sul ? " Le sue coordinate soddisfano l'equazione (<i>x</i> − 2)<sup>2</sup> + (<i>y</i> + 1)<sup>2</sup> = 9." : " Le sue coordinate non soddisfano l'equazione.");
    }
    function muovi(x, y) {
      x = Math.max(-2.5, Math.min(6.5, x)); y = Math.max(-4.5, Math.min(3.5, y));
      x = Math.round(x * 2) / 2; y = Math.round(y * 2) / 2;
      px = x; py = y; disegna();
    }
    if (!stampa) {
      let attivo = false;
      const pt = e => { const q = P.s.createSVGPoint(); q.x = e.clientX; q.y = e.clientY; return q.matrixTransform(P.s.getScreenCTM().inverse()); };
      man.addEventListener("pointerdown", e => { attivo = true; man.setPointerCapture(e.pointerId); e.preventDefault(); });
      man.addEventListener("pointermove", e => { if (!attivo) return; const q = pt(e); muovi((q.x - P.X(0)) / P.u, (P.Y(0) - q.y) / P.u); });
      man.addEventListener("pointerup", () => { attivo = false; }); man.addEventListener("pointercancel", () => { attivo = false; });
      man.addEventListener("keydown", e => { const d = { ArrowLeft: [-.5, 0], ArrowRight: [.5, 0], ArrowUp: [0, .5], ArrowDown: [0, -.5] }[e.key]; if (!d) return; e.preventDefault(); muovi(px + d[0], py + d[1]); });
      const com = H("div", { class: "comandi" }, el);
      let giro = null;
      bottone(com, "Fai girare P sulla circonferenza", () => {
        if (giro) { clearInterval(giro); giro = null; return; }
        let t = 0; giro = setInterval(() => {
          t += 0.05; const x = a + r * Math.cos(t), y = b + r * Math.sin(t);
          sopra.innerHTML = "";
          S("line", { x1: P.X(a), y1: P.Y(b), x2: P.X(x), y2: P.Y(y), stroke: C.verde, "stroke-width": 2 }, sopra);
          man.setAttribute("transform", `translate(${P.X(x)},${P.Y(y)})`);
          lett.innerHTML = `P(${C22n(x, 2)}; ${C22n(y, 2)}) &emsp; (<i>x</i> − 2)<sup>2</sup> + (<i>y</i> + 1)<sup>2</sup> = ${C22n((x - a) ** 2 + (y - b) ** 2, 2)} &emsp; Mentre P gira, la distanza da C resta 3 e il primo membro dell'equazione resta 9.`;
          if (t > 2 * Math.PI) { clearInterval(giro); giro = null; px = 5; py = -1; disegna(); }
        }, 40);
      });
    }
    disegna();
  };

  /* 22-2 ─ Dai coefficienti al grafico: cursori a, b, c di x² + y² + ax + by + c = 0 */
  ANIM.grafico22 = function (el, stampa) {
    let a = -4, b = 2, c = -4;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const P = C22piano(box, -7, 7, -7, 7, 24, "anim-grafico22"); C22clip(P);
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C22range(com, "<i>a</i> =", -8, 8, 1, a, v => { a = v; disegna(); });
      C22range(com, "<i>b</i> =", -8, 8, 1, b, v => { b = v; disegna(); });
      C22range(com, "<i>c</i> =", -20, 20, 1, c, v => { c = v; disegna(); });
    }
    function disegna() {
      P.g.innerHTML = "";
      formula.innerHTML = `<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup>${C22t(a, "<i>x</i>")}${C22t(b, "<i>y</i>")}${C22t(c, "")} = 0`;
      const al = -a / 2, be = -b / 2, r2 = al * al + be * be - c;
      let t = `α = −<span class="fr"><span><i>a</i></span><span>2</span></span> = ${C22n(al)}, &ensp; β = −<span class="fr"><span><i>b</i></span><span>2</span></span> = ${C22n(be)}, &ensp; α<sup>2</sup> + β<sup>2</sup> − <i>c</i> = ${C22n(r2)}. &emsp; `;
      if (r2 > 0) {
        C22circ(P, P.g, al, be, Math.sqrt(r2), C.blu, 2.6);
        C22punto(P, P.g, al, be, C.rosso, "C", 7, 15);
        S("line", { x1: P.X(al), y1: P.Y(be), x2: P.X(al + Math.sqrt(r2)), y2: P.Y(be), stroke: C.rosso, "stroke-width": 1.6, "stroke-dasharray": "4 3" }, P.g);
        const rq = Number.isInteger(Math.sqrt(r2)) ? C22n(Math.sqrt(r2)) : `√${C22n(r2)} ≈ ${C22n(Math.sqrt(r2), 2)}`;
        t += `È una circonferenza di centro C(${C22n(al)}; ${C22n(be)}) e raggio <i>r</i> = ${rq}.`;
        const cs = [];
        if (a === 0 && b === 0) cs.push("ha il centro nell'origine"); else if (a === 0) cs.push("ha il centro sull'asse <i>y</i>"); else if (b === 0) cs.push("ha il centro sull'asse <i>x</i>");
        if (c === 0) cs.push("passa per l'origine");
        if (cs.length) t += " Caso particolare, " + cs.join(" e ") + ".";
      } else if (r2 === 0) {
        C22punto(P, P.g, al, be, C.rosso, "C", 7, 15);
        t += `La «circonferenza» ha raggio 0, cioè si riduce al solo punto (${C22n(al)}; ${C22n(be)}).`;
      } else t += `Il secondo membro di (<i>x</i> − α)<sup>2</sup> + (<i>y</i> − β)<sup>2</sup> = ${C22n(r2)} è negativo; una somma di quadrati non può esserlo, quindi <b>nessun punto</b> soddisfa l'equazione.`;
      lett.innerHTML = t;
    }
    disegna();
  };

  /* 22-3 ─ Una retta che si sposta: y = mx + q e la circonferenza di centro (1; 1) e raggio 3; distanza e Δ */
  ANIM.retta22 = function (el, stampa) {
    let m = 0.5, q = 4;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const P = C22piano(box, -5, 7, -4, 6, 30, "anim-retta22"); C22clip(P);
    const al = 1, be = 1, r = 3;
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C22range(com, "<i>m</i> =", -3, 3, 0.25, m, v => { m = v; disegna(); });
      C22range(com, "<i>q</i> =", -8, 8, 0.5, q, v => { q = v; disegna(); });
    }
    function disegna() {
      P.g.innerHTML = "";
      formula.innerHTML = `<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> − 2<i>x</i> − 2<i>y</i> − 7 = 0 &emsp; e &emsp; <i>y</i> = ${C22t(m, "<i>x</i>", true) || ""}${C22t(q, "", m === 0)}${m === 0 && q === 0 ? "0" : ""}`;
      C22circ(P, P.g, al, be, r, C.blu, 2.6); C22punto(P, P.g, al, be, C.testo, "C", 7, 15);
      C22retta(P, P.g, m, -1, q, C.arancio, 2.4);
      const d = Math.abs(m * al - be + q) / Math.sqrt(m * m + 1);
      /* piede della perpendicolare dal centro */
      const t0 = (al + m * (be - q)) / (1 + m * m), H0 = [t0, m * t0 + q];
      S("line", { x1: P.X(al), y1: P.Y(be), x2: P.X(H0[0]), y2: P.Y(H0[1]), stroke: C.viola, "stroke-width": 1.8, "stroke-dasharray": "4 3" }, P.g);
      /* equazione risolvente (1 + m²)x² + (2mq − 2 − 2m)x + q² − 2q − 7 = 0 */
      const A = 1 + m * m, B = 2 * m * q - 2 - 2 * m, Cc = q * q - 2 * q - 7, D = B * B - 4 * A * Cc;
      const tang = Math.abs(D) < 1e-9;
      let pos, pts = [];
      if (tang) { pos = "tangente"; const x = -B / (2 * A); pts = [[x, m * x + q]]; }
      else if (D > 0) { pos = "secante"; const s = Math.sqrt(D); pts = [(-B - s) / (2 * A), (-B + s) / (2 * A)].map(x => [x, m * x + q]); }
      else pos = "esterna";
      pts.forEach(p => C22punto(P, P.g, p[0], p[1], C.rosso));
      const rel = tang ? "=" : (d < r ? "&lt;" : "&gt;");
      lett.innerHTML = `Distanza del centro dalla retta <i>d</i> = ${C22n(d)} ${rel} 3 = <i>r</i>. &emsp; Equazione risolvente ${C22t(A, "<i>x</i><sup>2</sup>", true)}${C22t(B, "<i>x</i>")}${C22t(Cc, "")} = 0, &ensp; Δ = ${C22n(D)}${tang ? "" : (D > 0 ? " &gt; 0" : " &lt; 0")}.<br>La retta è <b>${pos}</b>` +
        (pts.length === 2 ? `, con i punti comuni di ascissa circa ${C22n(pts[0][0])} e ${C22n(pts[1][0])}.` : pts.length === 1 ? `, con il punto di contatto (${C22n(pts[0][0])}; ${C22n(pts[0][1])}).` : ", senza punti comuni.") +
        (tang ? "" : " Prova, per esempio, con <i>m</i> = 0 e <i>q</i> = 4, e la retta diventa tangente.");
    }
    disegna();
  };

  /* 22-4 ─ Due circonferenze: γ₁ di centro O e raggio r₁, γ₂ di centro (d; 0) e raggio r₂; posizione e asse radicale */
  ANIM.duecirc22 = function (el, stampa) {
    let r1 = 3, r2 = 2, d = 4;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const P = C22piano(box, -6, 12, -6, 6, 22, "anim-duecirc22"); C22clip(P);
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C22range(com, "<i>r</i><sub>1</sub> =", 1, 5, 0.5, r1, v => { r1 = v; disegna(); });
      C22range(com, "<i>r</i><sub>2</sub> =", 1, 5, 0.5, r2, v => { r2 = v; disegna(); });
      C22range(com, "<i>d</i> =", 0, 10, 0.5, d, v => { d = v; disegna(); });
    }
    function disegna() {
      P.g.innerHTML = "";
      C22circ(P, P.g, 0, 0, r1, C.blu, 2.4); C22circ(P, P.g, d, 0, r2, C.arancio, 2.4);
      C22punto(P, P.g, 0, 0, C.blu, "C₁", -22, 15); C22punto(P, P.g, d, 0, C.arancio, "C₂", 6, 15);
      const s = r1 + r2, df = Math.abs(r1 - r2);
      let pos;
      if (d === 0) pos = r1 === r2 ? "coincidenti" : "concentriche";
      else if (d > s) pos = "esterne"; else if (d === s) pos = "tangenti esternamente";
      else if (d > df) pos = "secanti"; else if (d === df) pos = "tangenti internamente"; else pos = "una interna all'altra";
      let ar = "";
      if (d > 0) {
        const xa = (d * d + r1 * r1 - r2 * r2) / (2 * d);
        C22retta(P, P.g, 1, 0, -xa, C.verde, 2, true);
        ar = `L'asse radicale è la retta verticale <i>x</i> = ${C22n(xa)}, perpendicolare alla retta dei centri (l'asse <i>x</i>).`;
        const h2 = r1 * r1 - xa * xa;
        if (h2 > 1e-9) { C22punto(P, P.g, xa, Math.sqrt(h2), C.rosso); C22punto(P, P.g, xa, -Math.sqrt(h2), C.rosso); ar += " Passa per i due punti comuni."; }
        else if (Math.abs(h2) <= 1e-9) { C22punto(P, P.g, xa, 0, C.rosso); ar += " È la tangente comune nel punto di contatto."; }
        else ar += " Non ha punti in comune con le circonferenze.";
      } else ar = r1 === r2 ? "Le due circonferenze coincidono." : "Le circonferenze sono concentriche; sottraendo le equazioni resta un'uguaglianza falsa fra numeri, e l'asse radicale non esiste.";
      lett.innerHTML = `<i>d</i> = ${C22n(d)}, &ensp; <i>r</i><sub>1</sub> + <i>r</i><sub>2</sub> = ${C22n(s)}, &ensp; |<i>r</i><sub>1</sub> − <i>r</i><sub>2</sub>| = ${C22n(df)}. &emsp; Le circonferenze sono <b>${pos}</b>.<br>${ar}`;
    }
    disegna();
  };

  /* 22-5 ─ Le circonferenze di un fascio: x² + y² − 4 + k(x² + y² − 4x − 4y + 4) = 0 */
  ANIM.fascio22 = function (el, stampa) {
    let k = 3;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const P = C22piano(box, -5, 7, -5, 7, 25, "anim-fascio22"); C22clip(P);
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C22range(com, "<i>k</i> =", -6, 6, 0.25, k, v => { k = v; disegna(); });
    }
    function disegna() {
      P.g.innerHTML = "";
      formula.innerHTML = `<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> − 4 + <i>k</i>(<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> − 4<i>x</i> − 4<i>y</i> + 4) = 0, &ensp; <i>k</i> = ${C22n(k)}`;
      C22circ(P, P.g, 0, 0, 2, C.grigio, 1.4, true); C22circ(P, P.g, 2, 2, 2, C.grigio, 1.4, true);
      S("line", { x1: P.X(-5), y1: P.Y(-5), x2: P.X(7), y2: P.Y(7), stroke: "#d8d2c4", "stroke-width": 1.2 }, P.g);
      let t;
      if (Math.abs(k + 1) < 1e-9) {
        C22retta(P, P.g, 1, 1, -2, C.verde, 2.6);
        t = "Per <i>k</i> = −1 i termini di secondo grado si cancellano e si ottiene l'<b>asse radicale</b> <i>x</i> + <i>y</i> − 2 = 0, la retta dei punti base.";
      } else {
        const al = 2 * k / (1 + k), r2 = 2 * al * al - (4 * k - 4) / (1 + k);
        C22circ(P, P.g, al, al, Math.sqrt(r2), C.blu, 2.6); C22punto(P, P.g, al, al, C.blu, "C", 7, 15);
        const eq = `<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup>${C22t(-2 * al, "<i>x</i>")}${C22t(-2 * al, "<i>y</i>")}${C22t((4 * k - 4) / (1 + k), "")} = 0`;
        t = (k === 0 ? "Per <i>k</i> = 0 si ottiene la generatrice γ<sub>1</sub>. " : "") + `Dividendo per 1 + <i>k</i> = ${C22n(1 + k)} si ha ${eq}, con il centro C(${C22n(al)}; ${C22n(al)}) sulla retta <i>y</i> = <i>x</i> e il raggio ≈ ${C22n(Math.sqrt(r2))}.` +
          (Math.abs(k) > 5 ? " Per valori di <i>k</i> molto grandi la circonferenza si avvicina alla seconda generatrice γ<sub>2</sub>." : "");
      }
      C22punto(P, P.g, 0, 2, C.rosso, "A", -16, -6); C22punto(P, P.g, 2, 0, C.rosso, "B", 6, 16);
      lett.innerHTML = t + " Tutte le circonferenze del fascio passano per i punti base A(0; 2) e B(2; 0).";
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 22 ==== */
  /* ==== CAPITOLO 23 ==== */
  const C23ug = v => (Math.abs(v - Math.round(v)) < 1e-9 ? "=" : "≈");
  /* numeri con la virgola e il meno tipografico; piano cartesiano con griglia; ellissi, rette e punti */
  const C23n = (v, d) => { const k = Math.pow(10, d === undefined ? 2 : d); let r = Math.round(v * k) / k; if (Object.is(r, -0)) r = 0; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  const C23t = (c, l, primo) => {
    if (Math.abs(c) < 1e-12) return "";
    const a = Math.abs(c), s = c < 0 ? (primo ? "−" : " − ") : (primo ? "" : " + ");
    return s + (l && Math.abs(a - 1) < 1e-12 ? "" : C23n(a)) + l;
  };
  function C23range(com, et, min, max, step, val, cb) {
    const l = H("label", {}, com, et + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, C23n(val));
    r.addEventListener("input", () => { o.textContent = C23n(+r.value); cb(+r.value); });
    return r;
  }
  function C23piano(box, x0, x1, y0, y1, u, desc) {
    const m = 18, W = (x1 - x0) * u + 2 * m, Hh = (y1 - y0) * u + 2 * m;
    const s = svg(box, W, Hh); s.style.maxWidth = Math.min(W, 470) + "px"; s.style.display = "block"; s.style.margin = "0 auto";
    if (desc) s.setAttribute("data-d", desc);
    const X = x => m + (x - x0) * u, Y = y => m + (y1 - y) * u;
    S("rect", { x: m, y: m, width: W - 2 * m, height: Hh - 2 * m, fill: "#fff" }, s);
    for (let k = Math.ceil(x0); k <= x1; k++) S("line", { x1: X(k), y1: m, x2: X(k), y2: Hh - m, stroke: "#ece6d8" }, s);
    for (let k = Math.ceil(y0); k <= y1; k++) S("line", { x1: m, y1: Y(k), x2: W - m, y2: Y(k), stroke: "#ece6d8" }, s);
    S("line", { x1: m - 6, y1: Y(0), x2: W - m + 6, y2: Y(0), stroke: C.testo, "stroke-width": 1.3 }, s);
    S("line", { x1: X(0), y1: Hh - m + 6, x2: X(0), y2: m - 6, stroke: C.testo, "stroke-width": 1.3 }, s);
    const pas = x1 - x0 > 14 ? 2 : 1;
    for (let k = Math.ceil(x0); k <= x1; k++) if (k && k % pas === 0 && k < x1) S("text", { x: X(k), y: Y(0) + 13, "font-size": 10, "text-anchor": "middle", fill: "#5a5448" }, s, C23n(k));
    for (let k = Math.ceil(y0); k <= y1; k++) if (k && k % pas === 0 && k < y1) S("text", { x: X(0) - 4, y: Y(k) + 3.5, "font-size": 10, "text-anchor": "end", fill: "#5a5448" }, s, C23n(k));
    S("text", { x: W - m + 2, y: Y(0) - 6, "font-size": 13, "font-style": "italic", "font-family": "serif", fill: C.testo }, s, "x");
    S("text", { x: X(0) + 6, y: m - 4, "font-size": 13, "font-style": "italic", "font-family": "serif", fill: C.testo }, s, "y");
    const id = "c23clip" + Math.random().toString(36).slice(2, 8);
    const d = S("defs", {}, s); const cp = S("clipPath", { id }, d);
    S("rect", { x: m, y: m, width: W - 2 * m, height: Hh - 2 * m }, cp);
    const g = S("g", { "clip-path": `url(#${id})` }, s);
    const sopra = S("g", {}, s);
    return { s, g, sopra, X, Y, u, W, Hh, x0, x1, y0, y1 };
  }
  function C23ell(P, g, x0, y0, a, b, col, w, tratt) {
    return S("ellipse", { cx: P.X(x0), cy: P.Y(y0), rx: a * P.u, ry: b * P.u, fill: "none", stroke: col, "stroke-width": w || 2.4, "stroke-dasharray": tratt ? "6 4" : "none" }, g);
  }
  function C23punto(P, g, x, y, col, nome, dx, dy, r) {
    S("circle", { cx: P.X(x), cy: P.Y(y), r: r || 4.5, fill: col, stroke: "#fff", "stroke-width": 1.2 }, g);
    if (nome) S("text", { x: P.X(x) + (dx === undefined ? 8 : dx), y: P.Y(y) + (dy === undefined ? -7 : dy), "font-size": 13, "font-weight": 700, "font-family": "serif", fill: col, stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, g, nome);
  }
  function C23seg(P, g, x1, y1, x2, y2, col, w, tratt) {
    return S("line", { x1: P.X(x1), y1: P.Y(y1), x2: P.X(x2), y2: P.Y(y2), stroke: col, "stroke-width": w || 2, "stroke-dasharray": tratt ? "5 4" : "none", "stroke-linecap": "round" }, g);
  }
  function C23retta(P, g, a, b, c, col, w, tratt) {
    let p;
    if (Math.abs(b) > 1e-12) p = [[P.x0, -(a * P.x0 + c) / b], [P.x1, -(a * P.x1 + c) / b]];
    else p = [[-c / a, P.y0], [-c / a, P.y1]];
    C23seg(P, g, p[0][0], p[0][1], p[1][0], p[1][1], col, w || 2.2, tratt);
  }
  const C23fr = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
  /* equazione canonica con i denominatori a², b² (numeri) */
  const C23eq = (a, b) => `${C23fr("<i>x</i><sup>2</sup>", C23n(a * a))} + ${C23fr("<i>y</i><sup>2</sup>", C23n(b * b))} = 1`;

  /* 23-1 ─ La costruzione del giardiniere: la corda lunga 2a fissata nei fuochi; P percorre l'ellisse */
  ANIM.giardiniere23 = function (el, stampa) {
    let a = 5, c = 3, t = 0.9;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const P = C23piano(box, -7, 7, -5, 5, 28, "anim-giardiniere23");
    const traccia = S("polyline", { fill: "none", stroke: C.blu, "stroke-width": 2.6, points: "" }, P.g);
    const disegno = S("g", {}, P.g);
    let punti = [], giro = null;
    function pos(tt) { const b = Math.sqrt(a * a - c * c); return [a * Math.cos(tt), b * Math.sin(tt)]; }
    function disegna(completa) {
      disegno.innerHTML = "";
      const b = Math.sqrt(a * a - c * c);
      if (completa) C23ell(P, disegno, 0, 0, a, b, C.blu, 2.6);
      const [x, y] = pos(t);
      const d1 = Math.hypot(x + c, y), d2 = Math.hypot(x - c, y);
      C23seg(P, disegno, -c, 0, x, y, C.arancio, 2.6); C23seg(P, disegno, c, 0, x, y, C.arancio, 2.6);
      C23punto(P, disegno, -c, 0, C.verde, "F₁", -10, 31); C23punto(P, disegno, c, 0, C.verde, "F₂", -4, 31);
      C23punto(P, disegno, x, y, C.rosso, "P", 8, y >= 0 ? -8 : 18, 5.5);
      lett.innerHTML = `PF<sub>1</sub> = ${C23n(d1)}, &ensp; PF<sub>2</sub> = ${C23n(d2)}, &ensp; PF<sub>1</sub> + PF<sub>2</sub> = ${C23n(d1 + d2)} = 2<i>a</i>. &emsp; ` +
        `I fuochi distano 2<i>c</i> = ${C23n(2 * c)}; il semiasse minore <i>b</i> ha <i>b</i><sup>2</sup> = <i>a</i><sup>2</sup> − <i>c</i><sup>2</sup> = ${C23n(a * a - c * c)}, quindi <i>b</i> ${C23ug(b)} ${C23n(b)}.` +
        (c === 0 ? " Con <i>c</i> = 0 i due fuochi coincidono e la curva è una circonferenza." : "");
    }
    function rifai() { punti = []; traccia.setAttribute("points", ""); disegna(true); }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C23range(com, "<i>a</i> =", 3, 6, 0.5, a, v => { a = v; if (c > a - 0.5) { c = a - 0.5; rc.value = c; rc.dispatchEvent(new Event("input")); } rifai(); });
      const rc = C23range(com, "<i>c</i> =", 0, 5.5, 0.5, c, v => { c = Math.min(v, a - 0.5); rifai(); });
      bottone(com, "Tendi la corda e disegna", () => {
        if (giro) return;
        punti = []; t = 0; traccia.setAttribute("points", "");
        giro = setInterval(() => {
          t += 0.06; const [x, y] = pos(t);
          punti.push(`${P.X(x).toFixed(1)},${P.Y(y).toFixed(1)}`); traccia.setAttribute("points", punti.join(" "));
          disegna(false);
          if (t >= 2 * Math.PI + 0.06) { clearInterval(giro); giro = null; t = 0.9; disegna(true); }
        }, 40);
      });
    }
    disegna(true);
  };

  /* 23-2 ─ I semiassi, i fuochi e l'eccentricità: cursori a e b */
  ANIM.forma23 = function (el, stampa) {
    let a = 5, b = 3;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const P = C23piano(box, -7, 7, -7, 7, 22, "anim-forma23");
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C23range(com, "<i>a</i> =", 1, 6, 0.5, a, v => { a = v; disegna(); });
      C23range(com, "<i>b</i> =", 1, 6, 0.5, b, v => { b = v; disegna(); });
    }
    function disegna() {
      P.g.innerHTML = "";
      formula.innerHTML = C23eq(a, b);
      C23ell(P, P.g, 0, 0, a, b, C.blu, 2.6);
      [[-a, 0], [a, 0], [0, -b], [0, b]].forEach(v => C23punto(P, P.g, v[0], v[1], C.rosso));
      const c = Math.sqrt(Math.abs(a * a - b * b));
      let t;
      if (Math.abs(a - b) < 1e-9) {
        C23punto(P, P.g, 0, 0, C.verde);
        t = `<i>a</i> = <i>b</i> = ${C23n(a)}, quindi è la circonferenza di raggio ${C23n(a)}. I fuochi coincidono con il centro, <i>c</i> = 0 e <i>e</i> = 0.`;
      } else {
        const fx = a > b;
        const F = fx ? [[-c, 0], [c, 0]] : [[0, -c], [0, c]];
        F.forEach(f => C23punto(P, P.g, f[0], f[1], C.verde));
        const M = Math.max(a, b), e = c / M;
        t = `${fx ? "<i>a</i> &gt; <i>b</i>" : "<i>b</i> &gt; <i>a</i>"}, quindi i fuochi stanno sull'asse <i>${fx ? "x" : "y"}</i>. &emsp; <i>c</i><sup>2</sup> = ${fx ? "<i>a</i><sup>2</sup> − <i>b</i><sup>2</sup>" : "<i>b</i><sup>2</sup> − <i>a</i><sup>2</sup>"} = ${C23n(c * c)}, &ensp; <i>c</i> ${C23ug(c)} ${C23n(c)}, &ensp; ` +
          `fuochi ${fx ? `(±${C23n(c)}; 0)` : `(0; ±${C23n(c)})`}.<br>Eccentricità <i>e</i> = ${fx ? C23fr("<i>c</i>", "<i>a</i>") : C23fr("<i>c</i>", "<i>b</i>")} ${C23ug(e * 100)} ${C23n(e)}` +
          (e < 0.4 ? ", l'ellisse è quasi rotonda." : (e > 0.85 ? ", l'ellisse è molto schiacciata." : "."));
      }
      lett.innerHTML = "Vertici rossi, fuochi verdi. " + t;
    }
    disegna();
  };

  /* 23-3 ─ Una retta e un'ellisse: y = mx + q e x²/16 + y²/9 = 1; equazione risolvente e Δ */
  ANIM.retta23 = function (el, stampa) {
    let m = 0.5, q = 4;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const P = C23piano(box, -6, 6, -5, 6, 28, "anim-retta23");
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C23range(com, "<i>m</i> =", -3, 3, 0.25, m, v => { m = v; disegna(); });
      C23range(com, "<i>q</i> =", -6, 6, 0.5, q, v => { q = v; disegna(); });
    }
    function disegna() {
      P.g.innerHTML = "";
      const yq = (C23t(m, "<i>x</i>", true) + C23t(q, "", m === 0)) || "0";
      formula.innerHTML = `${C23eq(4, 3)} &emsp; e &emsp; <i>y</i> = ${yq}`;
      C23ell(P, P.g, 0, 0, 4, 3, C.blu, 2.6);
      C23retta(P, P.g, m, -1, q, C.arancio, 2.4);
      /* 9x² + 16(mx + q)² = 144 → (9 + 16m²)x² + 32mq x + 16q² − 144 = 0 */
      const A = 9 + 16 * m * m, B = 32 * m * q, Cc = 16 * q * q - 144, D4 = (B / 2) * (B / 2) - A * Cc;
      const tang = Math.abs(D4) < 1e-6;
      let pos, pts = [];
      if (tang) { pos = "tangente"; const x = -B / (2 * A); pts = [[x, m * x + q]]; }
      else if (D4 > 0) { pos = "secante"; const s = Math.sqrt(D4); pts = [(-B / 2 - s) / A, (-B / 2 + s) / A].map(x => [x, m * x + q]); }
      else pos = "esterna";
      pts.forEach(p => C23punto(P, P.g, p[0], p[1], tang ? C.verde : C.rosso));
      lett.innerHTML = `Equazione risolvente ${C23t(A, "<i>x</i><sup>2</sup>", true)}${C23t(B, "<i>x</i>")}${C23t(Cc, "")} = 0, &ensp; ${C23fr("Δ", "4")} = ${C23n(D4)}${tang ? "" : (D4 > 0 ? " &gt; 0" : " &lt; 0")}.<br>La retta è <b>${pos}</b>` +
        (pts.length === 2 ? `, con i punti comuni di ascissa circa ${C23n(pts[0][0])} e ${C23n(pts[1][0])}.` : pts.length === 1 ? `, con il punto di contatto (${C23n(pts[0][0])}; ${C23n(pts[0][1])}).` : ", senza punti comuni.") +
        (tang ? "" : " Prova, per esempio, con <i>m</i> = 0 e <i>q</i> = 3, oppure con <i>m</i> = 1 e <i>q</i> = 5, e guarda che cosa succede al discriminante.");
    }
    disegna();
  };

  /* 23-4 ─ Dalla circonferenza all'ellisse: dilatazione verticale y′ = ky della circonferenza x² + y² = 16 */
  ANIM.dilata23 = function (el, stampa) {
    let k = 0.5;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const P = C23piano(box, -6, 6, -6, 6, 24, "anim-dilata23");
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C23range(com, "<i>k</i> =", 0.25, 1.5, 0.25, k, v => { k = v; disegna(); });
    }
    function disegna() {
      P.g.innerHTML = "";
      const a = 4, b = 4 * k;
      formula.innerHTML = `<i>x</i>′ = <i>x</i>, &ensp; <i>y</i>′ = ${C23n(k)}<i>y</i> &emsp; → &emsp; ${Math.abs(k - 1) < 1e-9 ? "<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> = 16" : C23eq(a, b)}`;
      C23ell(P, P.g, 0, 0, 4, 4, C.grigio, 1.6, true);
      C23ell(P, P.g, 0, 0, a, b, C.blu, 2.6);
      [30, 60, 120, 150, 210, 240, 300, 330, 90, 270].forEach(g => {
        const t = g * Math.PI / 180, x = 4 * Math.cos(t), y = 4 * Math.sin(t);
        if (Math.abs(k - 1) > 1e-9) C23seg(P, P.g, x, y, x, k * y, C.viola, 1.4, true);
        C23punto(P, P.g, x, y, C.grigio, null, 0, 0, 3);
        C23punto(P, P.g, x, k * y, C.rosso, null, 0, 0, 3.5);
      });
      const area = 16 * k;
      lett.innerHTML = `Ogni punto della circonferenza grigia mantiene l'ascissa e ha l'ordinata moltiplicata per <i>k</i> = ${C23n(k)}. ` +
        (Math.abs(k - 1) < 1e-9 ? "Con <i>k</i> = 1 nulla cambia." : `Si ottiene l'ellisse con <i>a</i> = 4 e <i>b</i> = 4<i>k</i> = ${C23n(b)}, ${k < 1 ? "schiacciata" : "allungata"} in verticale, con i fuochi sull'asse <i>${k < 1 ? "x" : "y"}</i>.`) +
        ` L'area racchiusa è π · 4 · ${C23n(b)} = ${C23n(area)}π, cioè l'area del cerchio, 16π, moltiplicata per <i>k</i>.`;
    }
    disegna();
  };

  /* 23-5 ─ Dal fuoco F₁ al fuoco F₂: la proprietà di riflessione su x²/25 + y²/9 = 1 */
  ANIM.riflessione23 = function (el, stampa) {
    let g0 = 50;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const P = C23piano(box, -6, 6, -4, 4, 32, "anim-riflessione23");
    const a = 5, b = 3, c = 4;
    function raggio(t, g, col, w) {
      const x = a * Math.cos(t), y = b * Math.sin(t);
      C23seg(P, g, -c, 0, x, y, col, w); C23seg(P, g, x, y, c, 0, col, w);
    }
    let lampo = null;
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C23range(com, "sposta P", 0, 355, 5, g0, v => { g0 = v; disegna(); });
      bottone(com, "Fai partire tanti raggi da F₁", () => {
        if (lampo) return;
        let n = 0;
        lampo = setInterval(() => { n += 1; raggio(n * 2 * Math.PI / 36, P.g, C.giallo, 1.2); if (n >= 36) { clearInterval(lampo); lampo = null; } }, 60);
      });
    }
    function disegna() {
      P.g.innerHTML = "";
      C23ell(P, P.g, 0, 0, a, b, C.blu, 2.6);
      const t = g0 * Math.PI / 180, x = a * Math.cos(t), y = b * Math.sin(t);
      /* tangente: x x0/25 + y y0/9 = 1 */
      C23retta(P, P.g, x / 25, y / 9, -1, C.arancio, 2);
      raggio(t, P.g, C.viola, 2.2);
      C23punto(P, P.g, -c, 0, C.verde, "F₁", -10, 31); C23punto(P, P.g, c, 0, C.verde, "F₂", -4, 31);
      C23punto(P, P.g, x, y, C.rosso, "P", 8, y >= 0 ? -8 : 18);
      /* angoli fra la tangente e i segmenti PF₁, PF₂ (in gradi, solo per mostrarli) */
      const tx = -a * Math.sin(t), ty = b * Math.cos(t), L = Math.hypot(tx, ty);
      const ang = (ux, uy) => { const l = Math.hypot(ux, uy); return Math.acos(Math.min(1, Math.abs(ux * tx + uy * ty) / (l * L))) * 180 / Math.PI; };
      const a1 = ang(-c - x, -y), a2 = ang(c - x, -y);
      const d1 = Math.hypot(x + c, y), d2 = Math.hypot(x - c, y);
      lett.innerHTML = `PF<sub>1</sub> + PF<sub>2</sub> = ${C23n(d1)} + ${C23n(d2)} = 10. &emsp; Angolo fra la tangente e PF<sub>1</sub> ≈ ${C23n(a1, 1)}°, angolo fra la tangente e PF<sub>2</sub> ≈ ${C23n(a2, 1)}°. ` +
        "Gli angoli risultano uguali in ogni posizione di P che provi, come dice la regola: il raggio che parte da F<sub>1</sub> e si riflette in P arriva in F<sub>2</sub>.";
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 23 ==== */
  /* ==== CAPITOLO 24 ==== */
  /* numeri con la virgola e il meno tipografico; frazioni; piano cartesiano con griglia (helper C24…, propri del capitolo 24) */
  const C24n = (v, d) => { const k = Math.pow(10, d === undefined ? 2 : d); let r = Math.round(v * k) / k; if (Object.is(r, -0)) r = 0; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  const C24fr = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
  const C24mcd = (a, b) => (b ? C24mcd(b, a % b) : Math.abs(a));
  /* frazione n/d ridotta in html, con il meno davanti */
  const C24q = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = C24mcd(Math.abs(n), d) || 1; n /= g; d /= g; const s = n < 0 ? "−" : ""; return d === 1 ? s + Math.abs(n) : s + C24fr(Math.abs(n), d); };
  /* radice di un numero intero non negativo: intero se è un quadrato, altrimenti √n ≈ decimale */
  const C24rad = v => { const r = Math.sqrt(v); if (Math.abs(r - Math.round(r)) < 1e-9) return C24n(Math.round(r)); return `√${C24n(v)} ≈ ${C24n(r)}`; };
  function C24range(com, et, min, max, step, val, cb, fmt) {
    const l = H("label", {}, com, et + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, fmt ? fmt(val) : C24n(val));
    r.addEventListener("input", () => { o.innerHTML = fmt ? fmt(+r.value) : C24n(+r.value); cb(+r.value); });
    return r;
  }
  function C24piano(box, x0, x1, y0, y1, u, desc, passo) {
    const m = 18, W = (x1 - x0) * u + 2 * m, Hh = (y1 - y0) * u + 2 * m;
    const s = svg(box, W, Hh); s.style.maxWidth = Math.min(W, 460) + "px"; s.style.display = "block"; s.style.margin = "0 auto";
    if (desc) s.setAttribute("data-d", desc);
    const X = x => m + (x - x0) * u, Y = y => m + (y1 - y) * u;
    S("rect", { x: m, y: m, width: W - 2 * m, height: Hh - 2 * m, fill: "#fff" }, s);
    for (let k = Math.ceil(x0); k <= x1; k++) S("line", { x1: X(k), y1: m, x2: X(k), y2: Hh - m, stroke: "#ece6d8" }, s);
    for (let k = Math.ceil(y0); k <= y1; k++) S("line", { x1: m, y1: Y(k), x2: W - m, y2: Y(k), stroke: "#ece6d8" }, s);
    S("line", { x1: m - 6, y1: Y(0), x2: W - m + 6, y2: Y(0), stroke: C.testo, "stroke-width": 1.3 }, s);
    S("line", { x1: X(0), y1: Hh - m + 6, x2: X(0), y2: m - 6, stroke: C.testo, "stroke-width": 1.3 }, s);
    const pas = passo || (x1 - x0 > 14 ? 2 : 1);
    for (let k = Math.ceil(x0); k <= x1; k++) if (k && k % pas === 0 && k < x1) S("text", { x: X(k), y: Y(0) + 13, "font-size": 10, "text-anchor": "middle", fill: "#5a5448" }, s, C24n(k));
    for (let k = Math.ceil(y0); k <= y1; k++) if (k && k % pas === 0 && k < y1) S("text", { x: X(0) - 4, y: Y(k) + 3.5, "font-size": 10, "text-anchor": "end", fill: "#5a5448" }, s, C24n(k));
    S("text", { x: W - m + 2, y: Y(0) - 6, "font-size": 13, "font-style": "italic", "font-family": "serif", fill: C.testo }, s, "x");
    S("text", { x: X(0) + 6, y: m - 4, "font-size": 13, "font-style": "italic", "font-family": "serif", fill: C.testo }, s, "y");
    const g = S("g", {}, s);
    /* ritaglio alla finestra */
    const id = "c24clip" + Math.random().toString(36).slice(2, 8);
    const cp = S("clipPath", { id }, S("defs", {}, s));
    S("rect", { x: m, y: m, width: W - 2 * m, height: Hh - 2 * m }, cp);
    g.setAttribute("clip-path", `url(#${id})`);
    const sopra = S("g", {}, s);
    return { s, g, sopra, X, Y, u, W, Hh, x0, x1, y0, y1 };
  }
  /* polilinea da una lista di punti [x, y] */
  function C24linea(P, g, pts, col, w, tratt) {
    if (pts.length < 2) return;
    S("polyline", { points: pts.map(p => `${P.X(p[0]).toFixed(1)},${P.Y(p[1]).toFixed(1)}`).join(" "), fill: "none", stroke: col, "stroke-width": w || 2.4, "stroke-dasharray": tratt ? "6 4" : "none", "stroke-linejoin": "round" }, g);
  }
  /* iperbole (x − x0)²/a² − (y − y0)²/b² = s, s = 1 o −1 */
  function C24iperb(P, g, a, b, s, col, w, tratt, x0, y0) {
    x0 = x0 || 0; y0 = y0 || 0;
    const T = Math.asinh(Math.max(P.x1 - P.x0, P.y1 - P.y0) / Math.min(a, b)) + .3;
    for (const r of [1, -1]) {
      const pts = [];
      for (let k = 0; k <= 300; k++) { const t = -T + 2 * T * k / 300; pts.push(s > 0 ? [x0 + r * a * Math.cosh(t), y0 + b * Math.sinh(t)] : [x0 + a * Math.sinh(t), y0 + r * b * Math.cosh(t)]); }
      C24linea(P, g, pts, col, w, tratt);
    }
  }
  function C24retta(P, g, m, q, col, w, tratt, vert) {
    if (vert !== undefined) S("line", { x1: P.X(vert), y1: P.Y(P.y0), x2: P.X(vert), y2: P.Y(P.y1), stroke: col, "stroke-width": w || 2, "stroke-dasharray": tratt ? "7 5" : "none" }, g);
    else S("line", { x1: P.X(P.x0), y1: P.Y(m * P.x0 + q), x2: P.X(P.x1), y2: P.Y(m * P.x1 + q), stroke: col, "stroke-width": w || 2, "stroke-dasharray": tratt ? "7 5" : "none" }, g);
  }
  function C24punto(P, g, x, y, col, nome, dx, dy, vuoto) {
    S("circle", { cx: P.X(x), cy: P.Y(y), r: 4.5, fill: vuoto ? "#fff" : col, stroke: vuoto ? col : "#fff", "stroke-width": vuoto ? 1.8 : 1.2 }, g);
    if (nome) S("text", { x: P.X(x) + (dx === undefined ? 8 : dx), y: P.Y(y) + (dy === undefined ? -7 : dy), "font-size": 13, "font-weight": 700, "font-family": "serif", fill: col, stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, g, nome);
  }

  /* 24-1 ─ Costruire l'iperbole per punti: circonferenze di centro F₂ e raggio r, di centro F₁ e raggio r + 6; i loro punti comuni stanno sull'iperbole x²/9 − y²/16 = 1 */
  ANIM.luogo24 = function (el, stampa) {
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const P = C24piano(box, -9, 9, -8, 8, 24, "anim-luogo24", 2);
    const a = 3, c = 5;
    let r = 4, ramo = 1;
    const segnati = stampa ? [2, 3, 4, 5, 6, 8, 10].flatMap(v => [[v, 1], [v, -1]]) : [];
    function punti(rr, rm) {
      /* ramo destro: PF₂ = rr, PF₁ = rr + 6; x = (3rr + 9)/5; sinistro per simmetria */
      const x = (3 * rr + 9) / 5, y2 = rr * rr - (x - 5) * (x - 5), y = Math.sqrt(Math.max(0, y2));
      return [[rm * x, y], [rm * x, -y]];
    }
    function disegna() {
      P.g.innerHTML = ""; P.sopra.innerHTML = "";
      C24iperb(P, P.g, a, 4, 1, C.blu, 3.2);
      const Fv = ramo > 0 ? [5, -5] : [-5, 5];   /* fuoco vicino, fuoco lontano */
      S("circle", { cx: P.X(Fv[0]), cy: P.Y(0), r: r * P.u, fill: "none", stroke: C.verde, "stroke-width": 1 }, P.g);
      S("circle", { cx: P.X(Fv[1]), cy: P.Y(0), r: (r + 6) * P.u, fill: "none", stroke: C.arancio, "stroke-width": 1 }, P.g);
      for (const [v, rm] of segnati) for (const p of punti(v, rm)) C24punto(P, P.g, p[0], p[1], C.blu, null);
      const pp = punti(r, ramo);
      for (const p of pp) {
        S("line", { x1: P.X(Fv[0]), y1: P.Y(0), x2: P.X(p[0]), y2: P.Y(p[1]), stroke: C.verde, "stroke-width": 1.4, "stroke-dasharray": "4 3" }, P.g);
        S("line", { x1: P.X(Fv[1]), y1: P.Y(0), x2: P.X(p[0]), y2: P.Y(p[1]), stroke: C.arancio, "stroke-width": 1.4, "stroke-dasharray": "4 3" }, P.g);
      }
      C24punto(P, P.sopra, pp[0][0], pp[0][1], C.rosso, "P", 8, -8);
      if (pp[0][1] > 0.01) C24punto(P, P.sopra, pp[1][0], pp[1][1], C.rosso, "P′", 8, 16);
      C24punto(P, P.sopra, -5, 0, C.verde, "F₁", -6, -9); C24punto(P, P.sopra, 5, 0, C.verde, "F₂", -6, -9);
      const vic = ramo > 0 ? "F<sub>2</sub>" : "F<sub>1</sub>", lon = ramo > 0 ? "F<sub>1</sub>" : "F<sub>2</sub>";
      lett.innerHTML = `Circonferenza verde di centro ${vic} e raggio ${C24n(r)}, circonferenza arancione di centro ${lon} e raggio ${C24n(r)} + 6 = ${C24n(r + 6)}. ` +
        (pp[0][1] > 0.01 ? `Si incontrano nei punti P e P′, e per ciascuno P${lon} − P${vic} = ${C24n(r + 6)} − ${C24n(r)} = 6 = 2<i>a</i>.` : `Si toccano nel solo punto P, il vertice ${ramo > 0 ? "A<sub>2</sub>(3; 0)" : "A<sub>1</sub>(−3; 0)"}, e P${lon} − P${vic} = 8 − 2 = 6.`) +
        ` Con il raggio minore di <i>c</i> − <i>a</i> = 2 le circonferenze non si incontrano.`;
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      const cur = C24range(com, "raggio <i>r</i> =", 2, 10, 0.25, r, v => { r = v; disegna(); });
      bottone(com, "Segna i punti", () => { segnati.push([r, ramo]); disegna(); });
      bottone(com, "Cambia ramo", () => { ramo = -ramo; disegna(); }, true);
      bottone(com, "Cancella", () => { segnati.length = 0; disegna(); }, true);
    }
    disegna();
  };

  /* 24-1b ─ Gli asintoti: per x ≥ a la differenza d fra l'ordinata dell'asintoto y = (b/a)x e quella dell'iperbole diminuisce ma resta positiva (x²/9 − y²/16 = 1) */
  ANIM.asintoti24 = function (el, stampa) {
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const P = C24piano(box, -1, 16, -1, 22, 20, "anim-asintoti24", 2);
    const a = 3, b = 4;
    let x = stampa ? 6 : 4, lontano = 0;
    const yI = t => b / a * Math.sqrt(Math.max(0, t * t - a * a)), yA = t => b / a * t;
    function disegna() {
      P.g.innerHTML = ""; P.sopra.innerHTML = "";
      C24retta(P, P.g, b / a, 0, C.arancio, 1.8, true);
      const pts = []; for (let k = 0; k <= 300; k++) { const t = a + (16 - a) * k / 300; pts.push([t, yI(t)]); }
      C24linea(P, P.g, pts, C.blu, 3);
      S("line", { x1: P.X(x), y1: P.Y(yI(x)), x2: P.X(x), y2: P.Y(yA(x)), stroke: C.rosso, "stroke-width": 3 }, P.sopra);
      C24punto(P, P.sopra, x, yI(x), C.blu, "P", 8, 14);
      C24punto(P, P.sopra, x, yA(x), C.arancio, "Q", -18, -6);
      const d = a * b / (x + Math.sqrt(x * x - a * a));
      let t = `Con <i>x</i> = ${C24n(x)} il punto P dell'iperbole ha ordinata ${C24n(yI(x))}, il punto Q dell'asintoto <i>y</i> = ${C24fr(4, 3)}<i>x</i> ha ordinata ${C24n(yA(x))}; ` +
        `la differenza è <i>d</i> = ${C24fr(12, "<i>x</i> + √(<i>x</i><sup>2</sup> − 9)")} ≈ ${C24n(d, 3)}, positiva ma sempre più piccola.`;
      if (lontano) {
        const dl = a * b / (lontano + Math.sqrt(lontano * lontano - a * a));
        t += ` Fuori dalla figura, con <i>x</i> = ${String(lontano).replace(/\B(?=(\d{3})+(?!\d))/g, " ")}, si ha <i>d</i> ≈ ${dl.toExponential(2).replace(".", ",").replace("e-", " · 10<sup>−").replace(/$/, "</sup>")}: ancora maggiore di zero.`;
      }
      lett.innerHTML = t;
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C24range(com, "<i>x</i> =", 3, 15.5, 0.1, x, v => { x = v; lontano = 0; disegna(); }, v => C24n(v, 1));
      bottone(com, "x = 100", () => { lontano = 100; disegna(); }, true);
      bottone(com, "x = 10 000", () => { lontano = 10000; disegna(); }, true);
      bottone(com, "x = 1 000 000", () => { lontano = 1000000; disegna(); }, true);
    }
    disegna();
  };

  /* 24-6b ─ Iperbole equilatera riferita agli asintoti: x² − y² = 8 ruotata di θ intorno a O; con θ = 45° diventa xy = 4 */
  ANIM.rotazione24 = function (el, stampa) {
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const P = C24piano(box, -7, 7, -7, 7, 24, "anim-rotazione24", 2);
    const a = Math.sqrt(8);
    let th = stampa ? 45 : 0;
    const ruota = (p, r) => [p[0] * Math.cos(r) - p[1] * Math.sin(r), p[0] * Math.sin(r) + p[1] * Math.cos(r)];
    function disegna() {
      P.g.innerHTML = ""; P.sopra.innerHTML = "";
      const r = th * Math.PI / 180;
      if (th > 0) {   /* curva di partenza, grigia */
        for (const s of [1, -1]) { const pts = []; for (let k = 0; k <= 200; k++) { const t = -2.6 + 5.2 * k / 200; pts.push([s * a * Math.cosh(t), a * Math.sinh(t)]); } C24linea(P, P.g, pts, "#b9b2a3", 1.4, true); }
      }
      for (const m of [1, -1]) { const p1 = ruota([-10, -10 * m], r), p2 = ruota([10, 10 * m], r); S("line", { x1: P.X(p1[0]), y1: P.Y(p1[1]), x2: P.X(p2[0]), y2: P.Y(p2[1]), stroke: C.arancio, "stroke-width": 1.8, "stroke-dasharray": "7 5" }, P.g); }
      for (const s of [1, -1]) { const pts = []; for (let k = 0; k <= 200; k++) { const t = -2.6 + 5.2 * k / 200; pts.push(ruota([s * a * Math.cosh(t), a * Math.sinh(t)], r)); } C24linea(P, P.g, pts, C.blu, 3); }
      const V2 = ruota([a, 0], r), V1 = ruota([-a, 0], r);
      C24punto(P, P.sopra, V2[0], V2[1], C.rosso, "A₂", 8, -8); C24punto(P, P.sopra, V1[0], V1[1], C.rosso, "A₁", -24, 16);
      const fine = Math.abs(th - 45) < 0.01;
      lett.innerHTML = `Rotazione di ${C24n(th, 0)}° in verso antiorario intorno all'origine dell'iperbole equilatera <i>x</i><sup>2</sup> − <i>y</i><sup>2</sup> = 8 (grigia tratteggiata), con gli asintoti arancioni. ` +
        `Il vertice A<sub>2</sub> si trova in (${C24n(V2[0])}; ${C24n(V2[1])}), sempre a distanza √8 ≈ 2,83 dall'origine. ` +
        (fine ? `Con 45° gli asintoti coincidono con gli assi cartesiani, A<sub>2</sub> = (2; 2) e la curva ruotata ha equazione <i>xy</i> = 4, cioè ${C24fr("<i>a</i><sup>2</sup>", 2)} con <i>a</i><sup>2</sup> = 8.` : `Gli asintoti formano con l'asse <i>x</i> gli angoli di ${C24n(45 + th, 0)}° e ${C24n(th - 45, 0)}°; con 45° coincideranno con gli assi.`);
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      const cur = C24range(com, "angolo θ =", 0, 45, 1, th, v => { th = v; disegna(); }, v => C24n(v, 0) + "°");
      bottone(com, "Ruota fino a 45°", () => {
        let v = th >= 45 ? 0 : th; const passo = () => { v = Math.min(45, v + 1); th = v; cur.value = v; cur.dispatchEvent(new Event("input")); if (v < 45) setTimeout(passo, 40); };
        passo();
      });
    }
    disegna();
  };

  /* 24-2 ─ I semiassi e la forma: cursori a e b, fuochi su x (= 1) o su y (= −1); rettangolo, asintoti, vertici, fuochi, eccentricità */
  ANIM.elementi24 = function (el, stampa) {
    let a = 2, b = 3, s = 1;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const P = C24piano(box, -8, 8, -8, 8, 24, "anim-elementi24", 2);
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C24range(com, "<i>a</i> =", 1, 6, 0.5, a, v => { a = v; disegna(); });
      C24range(com, "<i>b</i> =", 1, 6, 0.5, b, v => { b = v; disegna(); });
      bottone(com, "= 1 oppure = −1", () => { s = -s; disegna(); }, true);
    }
    function disegna() {
      P.g.innerHTML = ""; P.sopra.innerHTML = "";
      const a2 = a * a, b2 = b * b, c = Math.sqrt(a2 + b2);
      formula.innerHTML = `${C24fr("<i>x</i><sup>2</sup>", C24n(a2))} − ${C24fr("<i>y</i><sup>2</sup>", C24n(b2))} = ${s > 0 ? "1" : "−1"}`;
      S("rect", { x: P.X(-a), y: P.Y(b), width: 2 * a * P.u, height: 2 * b * P.u, fill: "none", stroke: C.grigio, "stroke-width": 1.2, "stroke-dasharray": "4 3" }, P.g);
      C24retta(P, P.g, b / a, 0, C.viola, 1.6, true); C24retta(P, P.g, -b / a, 0, C.viola, 1.6, true);
      C24iperb(P, P.g, a, b, s, C.blu, 2.6);
      const e = s > 0 ? c / a : c / b;
      if (s > 0) {
        C24punto(P, P.sopra, -a, 0, C.rosso, "A₁", -18, -8); C24punto(P, P.sopra, a, 0, C.rosso, "A₂", 6, -8);
        C24punto(P, P.sopra, 0, -b, C.testo, null, 0, 0, true); C24punto(P, P.sopra, 0, b, C.testo, null, 0, 0, true);
        if (c < 8) { C24punto(P, P.sopra, -c, 0, C.verde, "F₁", -8, 17); C24punto(P, P.sopra, c, 0, C.verde, "F₂", -8, 17); }
      } else {
        C24punto(P, P.sopra, 0, -b, C.rosso, "B₁", 7, 16); C24punto(P, P.sopra, 0, b, C.rosso, "B₂", 7, -8);
        C24punto(P, P.sopra, -a, 0, C.testo, null, 0, 0, true); C24punto(P, P.sopra, a, 0, C.testo, null, 0, 0, true);
        if (c < 8) { C24punto(P, P.sopra, 0, -c, C.verde, "F₁", 7, 16); C24punto(P, P.sopra, 0, c, C.verde, "F₂", 7, -8); }
      }
      lett.innerHTML = `<i>c</i><sup>2</sup> = <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> = ${C24n(a2 + b2)}, &ensp; <i>c</i> = ${C24rad(a2 + b2)}. &emsp; ` +
        (s > 0 ? `Vertici (±${C24n(a)}; 0), fuochi (±<i>c</i>; 0), asse trasverso sull'asse <i>x</i>. ` : `Vertici (0; ±${C24n(b)}), fuochi (0; ±<i>c</i>), asse trasverso sull'asse <i>y</i>. `) +
        `Asintoti <i>y</i> = ±${C24fr("<i>b</i>", "<i>a</i>")}<i>x</i> = ±${Math.abs(b / a - 1) < 1e-9 ? "" : C24n(b / a)}<i>x</i>. &emsp; Eccentricità <i>e</i> = ${C24fr("<i>c</i>", s > 0 ? "<i>a</i>" : "<i>b</i>")} ≈ ${C24n(e)}` +
        (a === b ? ` = √2. È un'<b>iperbole equilatera</b>, con gli asintoti perpendicolari.` : (e < 1.3 ? `, vicina a 1, quindi i rami sono stretti.` : (e > 2.5 ? `, grande, quindi i rami sono molto aperti.` : `.`)));
    }
    disegna();
  };

  /* 24-3 ─ Una retta che si sposta: y = mx + q e l'iperbole x²/9 − y²/16 = 1; equazione risolvente, Δ/4 = 144(q² + 16 − 9m²), casi del primo grado */
  ANIM.retta24 = function (el, stampa) {
    const MS = [[-3, 1], [-2, 1], [-5, 3], [-4, 3], [-1, 1], [-2, 3], [-1, 3], [0, 1], [1, 3], [2, 3], [1, 1], [4, 3], [5, 3], [2, 1], [3, 1]];
    let im = 8, q = 2;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const P = C24piano(box, -9, 9, -8, 8, 24, "anim-retta24", 2);
    if (stampa) { im = 12; q = -4; }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C24range(com, "<i>m</i> =", 0, MS.length - 1, 1, im, v => { im = v; disegna(); }, v => C24q(MS[v][0], MS[v][1]));
      C24range(com, "<i>q</i> =", -6, 6, 1, q, v => { q = v; disegna(); });
    }
    function disegna() {
      P.g.innerHTML = ""; P.sopra.innerHTML = "";
      const [mn, md] = MS[im], m = mn / md;
      C24retta(P, P.g, 4 / 3, 0, C.viola, 1.4, true); C24retta(P, P.g, -4 / 3, 0, C.viola, 1.4, true);
      C24iperb(P, P.g, 3, 4, 1, C.blu, 2.6);
      C24retta(P, P.g, m, q, C.arancio, 2.4);
      formula.innerHTML = `<i>y</i> = ${m === 0 ? "" : (mn === md ? "" : (mn === -md ? "−" : C24q(mn, md)))}${m === 0 ? "" : "<i>x</i>"}${q === 0 ? (m === 0 ? "0" : "") : (m === 0 ? C24n(q) : (q > 0 ? " + " : " − ") + Math.abs(q))} &emsp; e &emsp; 16<i>x</i><sup>2</sup> − 9<i>y</i><sup>2</sup> = 144`;
      /* risolvente: (16 − 9m²)x² − 18mq x − 9q² − 144 = 0, moltiplicata per md² per avere interi */
      let A = 16 * md * md - 9 * mn * mn, B = -18 * mn * q * md, Cc = (-9 * q * q - 144) * md * md;
      const g0 = C24mcd(C24mcd(Math.abs(A), Math.abs(B)), Math.abs(Cc)) || 1; A /= g0; B /= g0; Cc /= g0;
      const pt = [];
      let t;
      const eq = (A ? `${C24n(A)}<i>x</i><sup>2</sup>` : "") + (B ? `${B > 0 ? (A ? " + " : "") : (A ? " − " : "−")}${C24n(Math.abs(B))}<i>x</i>` : "") + `${Cc > 0 ? " + " : " − "}${C24n(Math.abs(Cc))} = 0`;
      if (A !== 0) {
        const D4 = 144 * (q * q + 16 - 9 * m * m);
        if (D4 > 1e-9) { const r = Math.sqrt((B / 2) ** 2 - A * Cc); [(-B / 2 - r) / A, (-B / 2 + r) / A].forEach(x => pt.push([x, m * x + q])); t = `${C24fr("Δ", "4")} &gt; 0, la retta è <b>secante</b>, con due punti comuni` + (pt[0][0] * pt[1][0] < 0 ? ", uno su ciascun ramo." : ", sullo stesso ramo."); }
        else if (Math.abs(D4) < 1e-9) { const x = -B / 2 / A; pt.push([x, m * x + q]); t = `${C24fr("Δ", "4")} = 0, la retta è <b>tangente</b> nel punto (${C24n(x)}; ${C24n(m * x + q)}).`; }
        else t = `${C24fr("Δ", "4")} &lt; 0, la retta è <b>esterna</b> e non ci sono punti comuni.`;
        t = `Equazione risolvente ${eq}. &emsp; ` + t;
      } else if (q === 0) t = `Il coefficiente di <i>x</i><sup>2</sup> e quello di <i>x</i> si annullano e resta −144 = 0, impossibile. La retta è un <b>asintoto</b>.`;
      else { const x = -Cc / B; pt.push([x, m * x + q]); t = `Il coefficiente di <i>x</i><sup>2</sup> è 0, perché la retta è parallela a un asintoto. Resta ${eq}, di primo grado, con un solo punto comune, (${C24n(x)}; ${C24n(m * x + q)}), ma la retta <b>non è tangente</b>, attraversa la curva.`; }
      for (const p of pt) if (Math.abs(p[1]) < 30) C24punto(P, P.sopra, p[0], p[1], C.rosso, null);
      lett.innerHTML = t;
    }
    disegna();
  };

  /* 24-4 ─ I coefficienti della funzione omografica y = (ax + b)/(cx + d): centro, asintoti, k, casi c = 0 e ad − bc = 0 */
  ANIM.omografica24 = function (el, stampa) {
    let a = 2, b = 1, c = 1, d = -1;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const P = C24piano(box, -8, 8, -8, 8, 24, "anim-omografica24", 2);
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C24range(com, "<i>a</i> =", -4, 4, 1, a, v => { a = v; disegna(); });
      C24range(com, "<i>b</i> =", -4, 4, 1, b, v => { b = v; disegna(); });
      C24range(com, "<i>c</i> =", -4, 4, 1, c, v => { c = v; disegna(); });
      C24range(com, "<i>d</i> =", -4, 4, 1, d, v => { d = v; disegna(); });
    }
    const pol = (p, q) => { let s = ""; if (p) s = (p === 1 ? "" : (p === -1 ? "−" : C24n(p))) + "<i>x</i>"; if (q) s += (s ? (q > 0 ? " + " : " − ") + Math.abs(q) : C24n(q)); return s || "0"; };
    function disegna() {
      P.g.innerHTML = ""; P.sopra.innerHTML = "";
      formula.innerHTML = `<i>y</i> = ${C24fr(pol(a, b), pol(c, d))}`;
      const f = x => (a * x + b) / (c * x + d);
      if (c === 0 && d === 0) { lett.innerHTML = "Con <i>c</i> = <i>d</i> = 0 il denominatore è sempre 0 e la funzione non esiste."; return; }
      if (c === 0) {
        C24retta(P, P.g, a / d, b / d, C.blu, 2.6);
        lett.innerHTML = `Con <i>c</i> = 0 il denominatore è il numero ${C24n(d)} e la funzione è <i>y</i> = ${C24q(a, d)}<i>x</i> + ${C24q(b, d)}, e il grafico è una <b>retta</b>, non un'iperbole.`; return;
      }
      const x0 = -d / c, y0 = a / c, k = (b * c - a * d) / (c * c);
      if (a * d - b * c === 0) {
        C24retta(P, P.g, 0, y0, C.blu, 2.6);
        C24punto(P, P.sopra, x0, y0, C.blu, null, 0, 0, true);
        lett.innerHTML = `Qui <i>ad</i> − <i>bc</i> = 0, quindi il numeratore è un multiplo del denominatore e la funzione vale sempre ${C24q(a, c)}, tranne in <i>x</i> = ${C24q(-d, c)}, dove non esiste. Il grafico è una retta orizzontale senza un punto.`;
        return;
      }
      C24retta(P, P.g, 0, 0, C.viola, 1.6, true, x0); C24retta(P, P.g, 0, y0, C.viola, 1.6, true);
      for (const [lo, hi] of [[P.x0 - 1, x0], [x0, P.x1 + 1]]) {
        const pts = [];
        for (let j = 0; j <= 400; j++) { const t = j / 400, x = lo + (hi - lo) * t; if (Math.abs(x - x0) < 1e-3) continue; const y = f(x); if (Math.abs(y) < 60) pts.push([x, y]); }
        C24linea(P, P.g, pts, C.blu, 2.6);
      }
      C24punto(P, P.sopra, x0, y0, C.testo, "O′", 7, -8);
      lett.innerHTML = `Asintoto verticale <i>x</i> = −${C24fr("<i>d</i>", "<i>c</i>")} = ${C24q(-d, c)}, asintoto orizzontale <i>y</i> = ${C24fr("<i>a</i>", "<i>c</i>")} = ${C24q(a, c)}, centro O′(${C24q(-d, c)}; ${C24q(a, c)}). &emsp; ` +
        `<i>k</i> = ${C24fr("<i>bc</i> − <i>ad</i>", "<i>c</i><sup>2</sup>")} = ${C24q(b * c - a * d, c * c)}, quindi ` + (k > 0 ? "i rami stanno in alto a destra e in basso a sinistra rispetto a O′." : "i rami stanno in alto a sinistra e in basso a destra rispetto a O′.");
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 24 ==== */
  /* ==== CAPITOLO 25 ==== */
  /* numeri con la virgola e il meno tipografico */
  const C25n = (v, d) => { const k = Math.pow(10, d === undefined ? 2 : d); let r = Math.round(v * k) / k; if (Object.is(r, -0)) r = 0; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  function C25range(com, et, min, max, step, val, cb, fmt) {
    const l = H("label", {}, com, et + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const f = fmt || C25n;
    const o = H("output", {}, l, f(val));
    r.addEventListener("input", () => { o.textContent = f(+r.value); cb(+r.value); });
    return { r, set: v => { r.value = v; o.textContent = f(v); } };
  }
  /* piano cartesiano con griglia: x da x0 a x1, y da y0 a y1, u pixel per unità */
  function C25piano(box, x0, x1, y0, y1, u, passo) {
    const m = 18, W = (x1 - x0) * u + 2 * m, Hh = (y1 - y0) * u + 2 * m;
    const s = svg(box, W, Hh); s.style.maxWidth = Math.min(W, 460) + "px"; s.style.display = "block"; s.style.margin = "0 auto";
    const X = x => m + (x - x0) * u, Y = y => m + (y1 - y) * u;
    S("rect", { x: m, y: m, width: W - 2 * m, height: Hh - 2 * m, fill: "#fff" }, s);
    for (let k = Math.ceil(x0); k <= x1; k++) S("line", { x1: X(k), y1: m, x2: X(k), y2: Hh - m, stroke: "#ece6d8" }, s);
    for (let k = Math.ceil(y0); k <= y1; k++) S("line", { x1: m, y1: Y(k), x2: W - m, y2: Y(k), stroke: "#ece6d8" }, s);
    if (y0 <= 0 && y1 >= 0) S("line", { x1: m - 6, y1: Y(0), x2: W - m + 6, y2: Y(0), stroke: C.testo, "stroke-width": 1.3 }, s);
    if (x0 <= 0 && x1 >= 0) S("line", { x1: X(0), y1: Hh - m + 6, x2: X(0), y2: m - 6, stroke: C.testo, "stroke-width": 1.3 }, s);
    const pas = passo || (x1 - x0 > 14 ? 2 : 1);
    if (y0 <= 0 && y1 >= 0) for (let k = Math.ceil(x0); k <= x1; k++) if (k && k % pas === 0 && k < x1) S("text", { x: X(k), y: Y(0) + 13, "font-size": 10, "text-anchor": "middle", fill: "#5a5448" }, s, C25n(k));
    if (x0 <= 0 && x1 >= 0) for (let k = Math.ceil(y0); k <= y1; k++) if (k && k % pas === 0 && k < y1) S("text", { x: X(0) - 4, y: Y(k) + 3.5, "font-size": 10, "text-anchor": "end", fill: "#5a5448" }, s, C25n(k));
    S("text", { x: W - m + 2, y: Y(Math.max(y0, Math.min(0, y1))) - 6, "font-size": 13, "font-style": "italic", "font-family": "serif", fill: C.testo }, s, "x");
    S("text", { x: X(Math.max(x0, Math.min(0, x1))) + 6, y: m - 4, "font-size": 13, "font-style": "italic", "font-family": "serif", fill: C.testo }, s, "y");
    const id = "c25clip" + Math.random().toString(36).slice(2, 8);
    const df = S("defs", {}, s); const cp = S("clipPath", { id }, df);
    S("rect", { x: m, y: m, width: W - 2 * m, height: Hh - 2 * m }, cp);
    const g = S("g", { "clip-path": `url(#${id})` }, s);
    const sopra = S("g", {}, s);
    return { s, g, sopra, X, Y, u, W, Hh, x0, x1, y0, y1 };
  }
  /* curva f(x, y) = 0 con i quadrati che marciano (griglia n × n); ok(x, y) limita l'arco */
  function C25curva(P, g, f, col, w, tratt, ok, n) {
    n = n || 160;
    const dx = (P.x1 - P.x0) / n, dy = (P.y1 - P.y0) / n;
    const v = []; for (let i = 0; i <= n; i++) { v.push([]); for (let j = 0; j <= n; j++) v[i].push(f(P.x0 + i * dx, P.y0 + j * dy)); }
    let d = "";
    const ip = (a, b, fa, fb) => a + (b - a) * fa / (fa - fb);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const xa = P.x0 + i * dx, ya = P.y0 + j * dy, xb = xa + dx, yb = ya + dy;
      const a = v[i][j], b = v[i + 1][j], c = v[i + 1][j + 1], e = v[i][j + 1];
      const pts = [];
      if ((a > 0) !== (b > 0)) pts.push([ip(xa, xb, a, b), ya]);
      if ((b > 0) !== (c > 0)) pts.push([xb, ip(ya, yb, b, c)]);
      if ((c > 0) !== (e > 0)) pts.push([ip(xb, xa, c, e), yb]);
      if ((e > 0) !== (a > 0)) pts.push([xa, ip(yb, ya, e, a)]);
      for (let k = 0; k + 1 < pts.length; k += 2) {
        const p = pts[k], q = pts[k + 1];
        if (ok && !(ok(p[0], p[1]) && ok(q[0], q[1]))) continue;
        d += `M${P.X(p[0]).toFixed(1)} ${P.Y(p[1]).toFixed(1)}L${P.X(q[0]).toFixed(1)} ${P.Y(q[1]).toFixed(1)}`;
      }
    }
    return S("path", { d, fill: "none", stroke: col, "stroke-width": w || 2.6, "stroke-linecap": "round", "stroke-dasharray": tratt ? "6 4" : "none" }, g);
  }
  function C25punto(P, g, x, y, col, nome, dx, dy, vuoto) {
    S("circle", { cx: P.X(x), cy: P.Y(y), r: 4.5, fill: vuoto ? "#fff" : col, stroke: vuoto ? col : "#fff", "stroke-width": vuoto ? 2 : 1.2 }, g);
    if (nome) S("text", { x: P.X(x) + (dx === undefined ? 8 : dx), y: P.Y(y) + (dy === undefined ? -7 : dy), "font-size": 13, "font-weight": 700, "font-family": "serif", fill: col, stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, g, nome);
  }
  /* retta ax + by + c = 0 nella finestra */
  function C25retta(P, g, a, b, c, col, w, tratt) {
    let p;
    if (Math.abs(b) > 1e-12) p = [[P.x0 - 1, -(a * (P.x0 - 1) + c) / b], [P.x1 + 1, -(a * (P.x1 + 1) + c) / b]];
    else p = [[-c / a, P.y0 - 1], [-c / a, P.y1 + 1]];
    return S("line", { x1: P.X(p[0][0]), y1: P.Y(p[0][1]), x2: P.X(p[1][0]), y2: P.Y(p[1][1]), stroke: col, "stroke-width": w || 2.2, "stroke-dasharray": tratt ? "7 5" : "none" }, g);
  }
  const C25tipo = { ell: "un'<b>ellisse</b>", circ: "una <b>circonferenza</b>", par: "una <b>parabola</b>", ip: "un'<b>iperbole</b>" };

  /* 25-1 ─ Il piano che taglia il cono: a sinistra il cono visto di lato, a destra la vera forma della sezione */
  ANIM.sezioni25 = function (el, stampa) {
    const al = 30; let be = 60, h = 1.6;
    const riga = H("div", { style: "display:flex;flex-wrap:wrap;gap:10px;justify-content:center" }, el);
    const b1 = H("div", { style: "flex:1 1 220px;max-width:300px" }, riga), b2 = H("div", { style: "flex:1 1 220px;max-width:300px" }, riga);
    const lett = H("div", { class: "lettura" }, el);
    const W = 260, Hh = 260, cx = 130, cy = 130, u = 38;
    const s1 = svg(b1, W, Hh), s2 = svg(b2, W, Hh);
    S("rect", { width: W, height: Hh, fill: "#fff" }, s1); S("rect", { width: W, height: Hh, fill: "#fff" }, s2);
    const ta = Math.tan(al * Math.PI / 180);
    for (const sg of [1, -1]) S("line", { x1: cx - sg * 3.2 * u * ta, y1: cy - 3.2 * u, x2: cx + sg * 3.2 * u * ta, y2: cy + 3.2 * u, stroke: C.testo, "stroke-width": 1.6 }, s1);
    S("line", { x1: cx, y1: 4, x2: cx, y2: Hh - 4, stroke: C.grigio, "stroke-dasharray": "5 4" }, s1);
    S("circle", { cx, cy, r: 3, fill: C.testo }, s1);
    S("text", { x: cx - 8, y: cy + 4, "font-size": 13, "font-weight": 700, "font-family": "serif", "text-anchor": "end", fill: C.testo }, s1, "V");
    S("text", { x: 8, y: 18, "font-size": 12, "font-family": "serif", fill: C.testo }, s1, "il cono visto di lato");
    S("text", { x: 8, y: 18, "font-size": 12, "font-family": "serif", fill: C.testo }, s2, "la sezione, vista di fronte al piano");
    const g1 = S("g", {}, s1);
    const id = "c25cl" + Math.random().toString(36).slice(2, 7);
    const df = S("defs", {}, s2); S("rect", { x: 0, y: 26, width: W, height: Hh - 26 }, S("clipPath", { id }, df));
    const g2 = S("g", { "clip-path": `url(#${id})` }, s2);
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C25range(com, "angolo fra piano e asse β =", 0, 90, 1, be, v => { be = v; disegna(); }, v => v + "°");
      C25range(com, "distanza del piano dal vertice", -2, 2, 0.1, h, v => { h = v; disegna(); });
    }
    function disegna() {
      g1.innerHTML = ""; g2.innerHTML = "";
      const sb = Math.sin(be * Math.PI / 180), cb = Math.cos(be * Math.PI / 180);
      /* piano visto di taglio (revisione): |h| è la distanza del piano da V; il piede della perpendicolare da V è
         Q = h(−cos β; sin β) e la direzione del piano è (sin β; cos β). Con β = 0° il piano è parallelo all'asse
         e non passa per V (prima passava sempre per l'asse, quindi per V, e la sezione era degenere) */
      const L = 5, qx = -h * cb, qz = h * sb;
      S("line", { x1: cx + (qx - L * sb) * u, y1: cy - (qz - L * cb) * u, x2: cx + (qx + L * sb) * u, y2: cy - (qz + L * cb) * u, stroke: C.viola, "stroke-width": 2.6 }, g1);
      S("text", { x: Math.min(W - 40, Math.max(4, cx + (qx - 3.1 * sb) * u + 6)), y: Math.min(Hh - 8, cy - (qz - 3.1 * cb) * u + 16), "font-size": 12, "font-family": "serif", "font-style": "italic", fill: C.viola, stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, g1, "piano");
      /* sezione: coordinate s (lungo il piano, nel foglio) e w (perpendicolare al foglio) */
      const f = (s, w) => Math.pow((qz + s * cb) * ta, 2) - Math.pow(qx + s * sb, 2) - w * w;
      const u2 = 30, X = s => cx + s * u2, Y = w => cy - w * u2;
      S("line", { x1: 4, y1: cy, x2: W - 4, y2: cy, stroke: C.grigio, "stroke-width": .8, "stroke-dasharray": "4 3" }, g2);
      const Pv = { x0: -4.4, x1: 4.4, y0: -4.4, y1: 4.4, X, Y };
      let tipo;
      if (be === 90) tipo = "circ"; else if (be > al) tipo = "ell"; else if (be === al) tipo = "par"; else tipo = "ip";
      if (Math.abs(h) < 1e-9) {
        if (tipo === "ell" || tipo === "circ") { S("circle", { cx: X(0), cy: Y(0), r: 5, fill: C.blu }, g2); }
        else if (tipo === "par") { S("line", { x1: X(-4.8), y1: Y(0), x2: X(4.8), y2: Y(0), stroke: C.blu, "stroke-width": 3 }, g2); }
        else { const m = Math.sqrt(cb * cb * ta * ta - sb * sb); for (const sg of [1, -1]) S("line", { x1: X(-4.8), y1: Y(-4.8 * m * sg), x2: X(4.8), y2: Y(4.8 * m * sg), stroke: C.blu, "stroke-width": 3 }, g2); }
        const nome = { ell: "il solo punto V", circ: "il solo punto V", par: "una sola retta, la generatrice che il piano tocca", ip: "due rette incidenti nel vertice" }[tipo];
        lett.innerHTML = `Il piano passa per il vertice V, quindi la sezione è <b>degenere</b>, ${nome}. Sposta un poco il piano per vedere la curva.`;
        return;
      }
      C25curva(Pv, g2, f, C.blu, 2.8, false, null, 140);
      /* punti di taglio nel profilo */
      for (const sg of [1, -1]) {
        const den = sb - sg * ta * cb; /* qx + s sin β = sg (qz + s cos β) tan α */
        if (Math.abs(den) > 1e-9) { const s = (sg * ta * qz - qx) / den; const x = qx + s * sb, z = qz + s * cb; if (Math.abs(z) < 3.3) S("circle", { cx: cx + x * u, cy: cy - z * u, r: 4, fill: C.rosso }, g1); }
      }
      const spieg = { circ: "Con β = 90° il piano è perpendicolare all'asse", ell: `Con α = ${al}° &lt; β = ${be}° &lt; 90° il piano taglia tutte le generatrici in una sola falda`,
        par: `Con β = α = ${al}° il piano è parallelo a una generatrice`, ip: `Con β = ${be}° &lt; α = ${al}° il piano taglia le due falde` }[tipo];
      lett.innerHTML = `${spieg}, quindi la sezione è ${C25tipo[tipo]}. I punti rossi sono quelli in cui il piano taglia le due generatrici disegnate.`;
    }
    disegna();
  };

  /* 25-2 ─ Un fuoco, una direttrice e l'eccentricità: F(0; 0), d x = −2, PF = e · PH */
  ANIM.eccentricita25 = function (el, stampa) {
    let e = 0.6, th = 60;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const P = C25piano(box, -6, 9, -6, 6, 26);
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C25range(com, "eccentricità <i>e</i> =", 0.2, 2.5, 0.05, e, v => { e = v; disegna(); });
      C25range(com, "sposta P", -180, 180, 2, th, v => { th = v; disegna(); }, v => "");
    }
    function disegna() {
      P.g.innerHTML = ""; P.sopra.innerHTML = "";
      S("line", { x1: P.X(-2), y1: P.Y(P.y0), x2: P.X(-2), y2: P.Y(P.y1), stroke: C.viola, "stroke-width": 1.8, "stroke-dasharray": "7 5" }, P.g);
      S("text", { x: P.X(-2) - 14, y: P.Y(5.3), "font-size": 13, "font-style": "italic", "font-family": "serif", fill: C.viola, "font-weight": 700 }, P.sopra, "d");
      C25curva(P, P.g, (x, y) => x * x + y * y - e * e * (x + 2) * (x + 2), C.blu, 2.6);
      C25punto(P, P.sopra, 0, 0, C.verde, "F", 6, 16);
      const t = th * Math.PI / 180, den = 1 - e * Math.cos(t);
      let txt;
      if (Math.abs(den) < 0.04) txt = "In questa direzione la conica non ha punti vicini. Sposta un poco P.";
      else {
        const r = 2 * e / den, x = r * Math.cos(t), y = r * Math.sin(t);
        if (x < P.x0 || x > P.x1 || y < P.y0 || y > P.y1) txt = "Il punto P è uscito dalla figura. Spostalo un poco.";
        else {
          S("line", { x1: P.X(0), y1: P.Y(0), x2: P.X(x), y2: P.Y(y), stroke: C.arancio, "stroke-width": 2.2 }, P.sopra);
          S("line", { x1: P.X(x), y1: P.Y(y), x2: P.X(-2), y2: P.Y(y), stroke: C.rosso, "stroke-width": 2.2, "stroke-dasharray": "5 3" }, P.sopra);
          C25punto(P, P.sopra, -2, y, C.rosso, "H", -16, -6, true);
          C25punto(P, P.sopra, x, y, C.testo, "P");
          const PF = Math.abs(r), PH = Math.abs(x + 2);
          txt = `PF = ${C25n(PF)}, &ensp; PH = ${C25n(PH)}, &ensp; PF : PH = ${C25n(PF / PH)} = <i>e</i>.`;
        }
      }
      const tipo = Math.abs(e - 1) < 1e-9 ? "par" : (e < 1 ? "ell" : "ip");
      lett.innerHTML = `Con <i>e</i> = ${C25n(e)} ${e < 1 - 1e-9 ? "&lt; 1" : (e > 1 + 1e-9 ? "&gt; 1" : "= 1")} la conica è ${C25tipo[tipo]}. ` + txt +
        (tipo === "ell" ? " Più <i>e</i> si avvicina a 0, più l'ellisse è rotonda e lontana dalla direttrice." : tipo === "ip" ? " I due rami stanno ai due lati della direttrice." : " È la parabola di fuoco F e direttrice <i>d</i>.");
    }
    disegna();
  };

  /* 25-3 ─ La famiglia k x² + (4 − k) y² = 4 */
  ANIM.coniche25 = function (el, stampa) {
    let k = 1;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const P = C25piano(box, -4, 4, -4, 4, 34);
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C25range(com, "<i>k</i> =", -3, 7, 0.25, k, v => { k = v; disegna(); });
    }
    function disegna() {
      P.g.innerHTML = ""; P.sopra.innerHTML = "";
      const A = k, B = 4 - k;
      const t = (c, l, primo) => Math.abs(c) < 1e-12 ? "" : (c < 0 ? (primo ? "−" : " − ") : (primo ? "" : " + ")) + (Math.abs(c) === 1 ? "" : C25n(Math.abs(c))) + l;
      formula.innerHTML = (t(A, "<i>x</i><sup>2</sup>", true) + t(B, "<i>y</i><sup>2</sup>", Math.abs(A) < 1e-12)) + " = 4";
      C25curva(P, P.g, (x, y) => A * x * x + B * y * y - 4, C.blu, 2.8);
      for (const [x, y] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) C25punto(P, P.sopra, x, y, C.rosso);
      let d;
      if (k < 0) d = "Il coefficiente di <i>x</i><sup>2</sup> è negativo e quello di <i>y</i><sup>2</sup> è positivo, quindi è un'<b>iperbole</b> con i fuochi sull'asse <i>y</i>.";
      else if (k === 0) d = "L'equazione diventa 4<i>y</i><sup>2</sup> = 4, cioè le due <b>rette parallele</b> <i>y</i> = ±1 (conica degenere).";
      else if (k < 2) d = "I coefficienti sono positivi e quello di <i>x</i><sup>2</sup> è più piccolo, quindi è un'<b>ellisse</b> con i fuochi sull'asse <i>x</i>.";
      else if (k === 2) d = "I coefficienti sono uguali, quindi è la <b>circonferenza</b> <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> = 2.";
      else if (k < 4) d = "I coefficienti sono positivi e quello di <i>y</i><sup>2</sup> è più piccolo, quindi è un'<b>ellisse</b> con i fuochi sull'asse <i>y</i>.";
      else if (k === 4) d = "L'equazione diventa 4<i>x</i><sup>2</sup> = 4, cioè le due <b>rette parallele</b> <i>x</i> = ±1 (conica degenere).";
      else d = "Il coefficiente di <i>x</i><sup>2</sup> è positivo e quello di <i>y</i><sup>2</sup> è negativo, quindi è un'<b>iperbole</b> con i fuochi sull'asse <i>x</i>.";
      lett.innerHTML = `<i>k</i> = ${C25n(k)} &ensp;→&ensp; ${d} Tutte le curve passano per i quattro punti rossi (±1; ±1).`;
    }
    disegna();
  };

  /* 25-4 ─ La scala che scivola: AB = 6, P a distanza PA dal piede */
  ANIM.scala25 = function (el, stampa) {
    let pa = 2, t = 37;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const P = C25piano(box, -7, 7, -7, 7, 22);
    let traccia = [];
    const com = stampa ? null : H("div", { class: "comandi" }, el);
    let cT = null;
    if (!stampa) {
      C25range(com, "distanza PA =", 0, 6, 0.5, pa, v => { pa = v; traccia = []; disegna(); });
      cT = C25range(com, "posizione della scala", 0, 360, 1, t, v => { t = v; disegna(); }, v => "");
      let giro = null;
      bottone(com, "Fai scivolare la scala", () => {
        if (giro) { clearInterval(giro); giro = null; return; }
        traccia = []; let k = 0;
        giro = setInterval(() => { t = (t + 2) % 360; cT.set(t); disegna(); if (++k >= 180) { clearInterval(giro); giro = null; } }, 40);
      });
    }
    function disegna() {
      P.g.innerHTML = ""; P.sopra.innerHTML = "";
      const r = t * Math.PI / 180, a = 6 * Math.cos(r), b = 6 * Math.sin(r), l = pa / 6;
      const x = (1 - l) * a, y = l * b;
      traccia.push([x, y]); if (traccia.length > 400) traccia.shift();
      const A1 = 6 - pa, B1 = pa;
      if (A1 > 0 && B1 > 0) C25curva(P, P.g, (X, Y) => X * X / (A1 * A1) + Y * Y / (B1 * B1) - 1, C.grigio, 1.4, true);
      if (traccia.length > 1) S("polyline", { points: traccia.map(p => `${P.X(p[0]).toFixed(1)},${P.Y(p[1]).toFixed(1)}`).join(" "), fill: "none", stroke: C.blu, "stroke-width": 2.6 }, P.g);
      S("line", { x1: P.X(a), y1: P.Y(0), x2: P.X(0), y2: P.Y(b), stroke: C.arancio, "stroke-width": 4, "stroke-linecap": "round" }, P.sopra);
      C25punto(P, P.sopra, a, 0, C.testo, "A", 4, 16); C25punto(P, P.sopra, 0, b, C.testo, "B", 8, 4); C25punto(P, P.sopra, x, y, C.rosso, "P");
      const fr25 = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
      const fx = A1 === 0 ? "" : `<span class="nw">${fr25("<i>x</i><sup>2</sup>", C25n(A1 * A1))} + ${fr25("<i>y</i><sup>2</sup>", C25n(B1 * B1))} = 1</span>`;
      let d;
      if (pa === 0 || pa === 6) d = `P coincide con ${pa === 0 ? "A e scorre sull'asse <i>x</i>" : "B e scorre sull'asse <i>y</i>"}, quindi la curva si riduce a un segmento.`;
      else if (pa === 3) d = `P è il punto medio della scala e descrive la circonferenza di centro O e raggio 3, ${fx}.`;
      else d = `P descrive l'ellisse con i semiassi PB = ${C25n(A1)} sull'asse <i>x</i> e PA = ${C25n(B1)} sull'asse <i>y</i>, ${fx}.`;
      lett.innerHTML = `A(${C25n(a)}; 0), B(0; ${C25n(b)}), P(${C25n(x)}; ${C25n(y)}). ` + d;
    }
    disegna();
  };

  /* 25-5 ─ Sistemi parametrici: una retta che si muove su un arco di conica */
  ANIM.sistema25 = function (el, stampa) {
    const casi = [
      { nome: "arco di parabola e rette orizzontali", f: [-1, 0, 4, 1, -3], ok: (x, y) => x >= -1e-9 && x <= 3 + 1e-9, retta: k => [0, 1, -k], kmin: -2, kmax: 4, k0: -0.5, passo: 0.25,
        finestra: [-1, 4, -2, 4, 40], sis: "<i>y</i> = <i>x</i><sup>2</sup> − 4<i>x</i> + 3, &ensp; <i>y</i> = <i>k</i>, &ensp; 0 ≤ <i>x</i> ≤ 3", estremi: [[0, 3], [3, 0]],
        limiti: [[-1, "−1"], [0, "0"], [3, "3"]], fascio: "rette parallele all'asse <i>x</i>" },
      { nome: "semiellisse e rette parallele", f: [1, 4, 0, 0, -4], ok: (x, y) => y >= -1e-9, retta: k => [1, 1, -k], kmin: -3, kmax: 3, k0: 2.1, passo: 0.05,
        finestra: [-3, 3, -2, 3, 48], sis: "<i>x</i><sup>2</sup> + 4<i>y</i><sup>2</sup> = 4, &ensp; <i>x</i> + <i>y</i> = <i>k</i>, &ensp; <i>y</i> ≥ 0", estremi: [[-2, 0], [2, 0]],
        limiti: [[-2, "−2"], [2, "2"], [Math.sqrt(5), "√5"]], fascio: "rette parallele di coefficiente angolare −1" },
      { nome: "semicirconferenza e rette per P(0; 4)", f: [1, 1, 0, 0, -4], ok: (x, y) => y >= -1e-9, retta: k => [k, -1, 4], kmin: -4, kmax: 4, k0: 1.9, passo: 0.05,
        finestra: [-4, 4, -2, 5, 36], sis: "<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> = 4, &ensp; <i>y</i> = <i>kx</i> + 4, &ensp; <i>y</i> ≥ 0", estremi: [[-2, 0], [2, 0]],
        limiti: [[-2, "−2"], [-Math.sqrt(3), "−√3"], [Math.sqrt(3), "√3"], [2, "2"]], fascio: "rette per il punto P(0; 4)" }];
    let ic = 0, k = casi[0].k0;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    let P, cK = null, comK = null;
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      casi.forEach((c, i) => bottone(com, c.nome, () => { ic = i; k = casi[i].k0; costruisci(); }, i !== 0));
      comK = H("div", { class: "comandi" }, el);
    }
    function costruisci() {
      box.innerHTML = ""; const c = casi[ic], w = c.finestra;
      P = C25piano(box, w[0], w[1], w[2], w[3], w[4]);
      if (comK) {
        comK.innerHTML = "";
        cK = C25range(comK, "<i>k</i> =", c.kmin, c.kmax, c.passo, k, v => { k = v; disegna(); });
        c.limiti.forEach(([v, t]) => bottone(comK, "<i>k</i> = " + t, () => { k = v; cK.set(Math.round(v * 100) / 100); disegna(); }, true));
        comK.querySelectorAll("button").forEach(b => { b.innerHTML = b.textContent.replace(/k/, "<i>k</i>"); });
      }
      disegna();
    }
    function disegna() {
      const c = casi[ic]; P.g.innerHTML = ""; P.sopra.innerHTML = "";
      const [A, B, Cc, D, E] = c.f, F = (x, y) => A * x * x + B * y * y + Cc * x + D * y + E;
      formula.innerHTML = c.sis;
      C25curva(P, P.g, F, C.grigio, 1.3, true);
      C25curva(P, P.g, F, C.blu, 3, false, c.ok, 200);
      c.estremi.forEach(([x, y]) => C25punto(P, P.sopra, x, y, C.blu));
      if (ic === 2) C25punto(P, P.sopra, 0, 4, C.rosso, "P", 8, -6);
      const [a, b, cc] = c.retta(k);
      C25retta(P, P.g, a, b, cc, C.arancio, 2.4);
      /* punti comuni: si ricava y dalla retta (b ≠ 0 in tutti i casi) */
      const m = -a / b, q = -cc / b;
      const qa = A + B * m * m, qb = 2 * B * m * q + Cc + D * m, qc = B * q * q + D * q + E;
      let xs = [], tang = false;
      if (Math.abs(qa) < 1e-12) { if (Math.abs(qb) > 1e-12) xs = [-qc / qb]; }
      else { const dd = qb * qb - 4 * qa * qc; if (Math.abs(dd) < 1e-6) { xs = [-qb / (2 * qa)]; tang = true; } else if (dd > 0) xs = [(-qb - Math.sqrt(dd)) / (2 * qa), (-qb + Math.sqrt(dd)) / (2 * qa)]; }
      const pts = xs.map(x => [x, m * x + q]).filter(p => c.ok(p[0], p[1]));
      pts.forEach(p => C25punto(P, P.sopra, p[0], p[1], C.rosso));
      const n = pts.length;
      const conto = n === 0 ? "nessuna soluzione" : (tang && n === 1 ? "due soluzioni coincidenti (retta tangente)" : (n === 1 ? "una soluzione" : "due soluzioni"));
      const lim = c.limiti.find(([v]) => Math.abs(v - k) < 1e-6);
      lett.innerHTML = `Fascio di ${c.fascio}. &emsp; <i>k</i> = ${lim ? lim[1] : C25n(k)} &ensp;→&ensp; ${conto}.` + (lim ? " È una <b>retta limite</b>: qui il numero delle soluzioni può cambiare." : "") +
        (ic === 2 ? " La retta verticale <i>x</i> = 0 non fa parte del fascio." : "");
    }
    costruisci();
  };
  /* ==== FINE CAPITOLO 25 ==== */
  /* ==== CAPITOLO 26 ==== */
  /* strumenti comuni delle animazioni del cap. 26 (funzione esponenziale) */
  const C26n = (v, d) => { const k = Math.pow(10, d === undefined ? 2 : d); const r = Math.round(v * k) / k; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  const C26fix = (v, d) => (v < 0 ? "−" : "") + Math.abs(v).toFixed(d).replace(".", ",");
  function C26range(com, et, min, max, step, val, cb, fmt) {
    const l = H("label", {}, com, et + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const f = fmt || (v => C26n(v));
    const o = H("output", {}, l, f(val));
    r.addEventListener("input", () => { o.textContent = f(+r.value); cb(+r.value); });
    return r;
  }
  function C26casella(com, et, val, cb) {
    const l = H("label", {}, com);
    const c = H("input", { type: "checkbox" }, l); c.checked = !!val;
    H("span", {}, l, et);
    c.addEventListener("change", () => cb(c.checked));
    return c;
  }
  /* piano con griglia: x in [x0; x1], y in [y0; y1], unità ux, uy (pixel) */
  function C26piano(s, W, Hh, x0, x1, y0, y1, px, py, nx, ny) {
    const m = 26, X = x => m + (x - x0) * (W - 2 * m) / (x1 - x0), Y = y => Hh - m - (y - y0) * (Hh - 2 * m) / (y1 - y0);
    for (let k = Math.ceil(x0 / px) * px; k <= x1 + 1e-9; k += px) S("line", { x1: X(k), y1: m, x2: X(k), y2: Hh - m, stroke: "#eef1f6" }, s);
    for (let k = Math.ceil(y0 / py) * py; k <= y1 + 1e-9; k += py) S("line", { x1: m, y1: Y(k), x2: W - m, y2: Y(k), stroke: "#eef1f6" }, s);
    const ax = y0 <= 0 && 0 <= y1 ? Y(0) : Hh - m, ay = x0 <= 0 && 0 <= x1 ? X(0) : m;
    S("line", { x1: m - 6, y1: ax, x2: W - m + 8, y2: ax, stroke: C.testo, "stroke-width": 1.3 }, s);
    S("line", { x1: ay, y1: Hh - m + 6, x2: ay, y2: m - 10, stroke: C.testo, "stroke-width": 1.3 }, s);
    for (let k = Math.ceil(x0 / px) * px; k <= x1 + 1e-9; k += px) if (Math.abs(k) > 1e-9)
      S("text", { x: X(k), y: ax + 14, "font-size": 10, "text-anchor": "middle", fill: C.grigio }, s, C26n(k));
    for (let k = Math.ceil(y0 / py) * py; k <= y1 + 1e-9; k += py) if (Math.abs(k) > 1e-9)
      S("text", { x: ay - 5, y: Y(k) + 4, "font-size": 10, "text-anchor": "end", fill: C.grigio }, s, C26n(k));
    S("text", { x: W - m + 6, y: ax - 7, "font-size": 13, "font-style": "italic", "text-anchor": "end", fill: C.testo, "font-family": "serif" }, s, nx || "x");
    S("text", { x: ay + 6, y: m - 4, "font-size": 13, "font-style": "italic", fill: C.testo, "font-family": "serif" }, s, ny || "y");
    return { X, Y, x0, x1, y0, y1, m, W, Hh };
  }
  /* grafico di f su [a; b], tagliato alla finestra */
  function C26curva(s, P, f, a, b, attr) {
    let d = "", su = false;
    for (let i = 0; i <= 500; i++) {
      const t = a + (b - a) * i / 500, v = f(t);
      if (!isFinite(v) || v > P.y1 + (P.y1 - P.y0) || v < P.y0 - (P.y1 - P.y0)) { su = false; continue; }
      d += (su ? " L" : " M") + P.X(t).toFixed(1) + " " + P.Y(v).toFixed(1); su = true;
    }
    const cp = "c26clip" + Math.random().toString(36).slice(2, 8);
    const cl = S("clipPath", { id: cp }, s); S("rect", { x: P.m, y: P.m, width: P.W - 2 * P.m, height: P.Hh - 2 * P.m }, cl);
    return S("path", Object.assign({ d, fill: "none", stroke: C.blu, "stroke-width": 2.6, "clip-path": `url(#${cp})` }, attr || {}), s);
  }
  const C26pt = (s, x, y, col, r) => S("circle", { cx: x, cy: y, r: r || 5, fill: col, stroke: "#fff", "stroke-width": 1.3 }, s);
  const C26tx = (s, x, y, t, col, an, sz) => S("text", { x, y, "font-size": sz || 13, "font-weight": 700, "text-anchor": an || "middle", fill: col || C.testo, "font-family": "serif", stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, s, t);
  const C26base = a => Math.abs(a - Math.round(a)) < 1e-9 ? String(Math.round(a)) : C26n(a, 2);

  /* 1 ─ Le approssimazioni di 2^√2 (passo passo, con lo zoom) */
  ANIM.radice26 = function (el, stampa) {
    const passi = [[1, 2], [1.4, 1.5], [1.41, 1.42], [1.414, 1.415], [1.4142, 1.4143]];
    let k = stampa ? 2 : 0;
    const box = H("div", {}, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    const dec = [0, 1, 2, 3, 4];
    function asse(s, y, lo, hi, a, b, val, col, nome, fmt) {
      const W = 560, m = 40, X = v => m + (v - lo) * (W - 2 * m) / (hi - lo);
      S("line", { x1: m - 20, y1: y, x2: W - m + 20, y2: y, stroke: C.testo, "stroke-width": 1.5 }, s);
      S("rect", { x: X(a), y: y - 9, width: X(b) - X(a), height: 18, fill: col, opacity: 0.22 }, s);
      [a, b].forEach((v, j) => {
        S("line", { x1: X(v), y1: y - 12, x2: X(v), y2: y + 12, stroke: col, "stroke-width": 2.2 }, s);
        C26tx(s, X(v), y + (j ? 30 : 30), fmt(v), col, "middle", 12);
      });
      S("line", { x1: X(val), y1: y - 16, x2: X(val), y2: y + 16, stroke: C.rosso, "stroke-width": 2, "stroke-dasharray": "3 2" }, s);
      const tn = C26tx(s, X(val), y - 22, "", C.rosso, "middle", 13); tn.innerHTML = nome;
    }
    function disegna() {
      box.innerHTML = ""; const s = svg(box, 560, 220); s.style.maxWidth = "580px"; s.style.margin = "0 auto";
      const [a, b] = passi[k], w = b - a, c = (a + b) / 2, r2 = Math.SQRT2, v = Math.pow(2, r2);
      asse(s, 62, c - 0.8 * w, c + 0.8 * w, a, b, r2, C.blu, "√2", t => C26fix(t, dec[k]));
      const pa = Math.pow(2, a), pb = Math.pow(2, b), w2 = pb - pa, c2 = (pa + pb) / 2;
      asse(s, 160, c2 - 0.8 * w2, c2 + 0.8 * w2, pa, pb, v, C.verde, "2<tspan dy=\"-6\" font-size=\"10\">√2</tspan>", t => C26fix(t, k ? k + 2 : 0));
      C26tx(s, 8, 30, "esponenti", C.blu, "start", 12); C26tx(s, 8, 128, "potenze di 2", C.verde, "start", 12);
      lett.innerHTML = `Passo ${k + 1} di ${passi.length}. &ensp; ${C26fix(a, dec[k])} &lt; √2 &lt; ${C26fix(b, dec[k])} &ensp;→&ensp; ` +
        `2<sup>${C26fix(a, dec[k])}</sup> ${k ? "≈ " + C26fix(pa, k + 2) : "= 2"} &lt; 2<sup>√2</sup> &lt; 2<sup>${C26fix(b, dec[k])}</sup> ${k ? "≈ " + C26fix(pb, k + 2) : "= 4"}.<br>` +
        `L'intervallo degli esponenti è largo ${C26fix(w, dec[k])}, quello delle potenze circa ${C26fix(w2, k + 2)}. ` +
        (k < passi.length - 1 ? "A ogni passo la scala si ingrandisce 10 volte: gli intervalli si stringono sempre di più attorno a un solo numero." : "Le potenze individuano un solo numero, 2<sup>√2</sup> ≈ 2,66514.");
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      bottone(com, "Passo successivo", () => { if (k < passi.length - 1) { k++; disegna(); } });
      bottone(com, "Ricomincia", () => { k = 0; disegna(); }, true);
    }
    disegna();
  };

  /* 2 ─ Il grafico di y = a^x con il cursore sulla base */
  ANIM.grafico26 = function (el, stampa) {
    let a = 2, rec = false;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    function disegna() {
      box.innerHTML = ""; const s = svg(box, 420, 340); s.style.maxWidth = "440px"; s.style.margin = "0 auto";
      const P = C26piano(s, 420, 340, -4, 4, -1, 8, 1, 1);
      formula.innerHTML = `<i>y</i> = ${C26base(a)}<sup><i>x</i></sup>` + (rec ? ` &emsp; e &emsp; <i>y</i> = (1 : ${C26base(a)})<sup><i>x</i></sup>` : "");
      if (Math.abs(a - 1) < 1e-9) {
        S("line", { x1: P.X(-4), y1: P.Y(1), x2: P.X(4), y2: P.Y(1), stroke: C.grigio, "stroke-width": 2.4, "stroke-dasharray": "6 4" }, s);
        C26pt(s, P.X(0), P.Y(1), C.rosso);
        lett.innerHTML = "Con la base 1 si ottiene la funzione costante <i>y</i> = 1: per questo la base 1 si esclude.";
        return;
      }
      if (rec) C26curva(s, P, t => Math.pow(1 / a, t), -4, 4, { stroke: C.grigio, "stroke-width": 1.8, "stroke-dasharray": "6 4" });
      C26curva(s, P, t => Math.pow(a, t), -4, 4);
      C26pt(s, P.X(0), P.Y(1), C.rosso); C26tx(s, P.X(0) - 8, P.Y(1) - 10, "(0; 1)", C.rosso, "end", 12);
      if (a <= 8) { C26pt(s, P.X(1), P.Y(a), C.verde); C26tx(s, P.X(1) + 8, P.Y(a) + 14, `(1; ${C26base(a)})`, C.verde, "start", 12); }
      const cr = a > 1;
      lett.innerHTML = `Base <i>a</i> = ${C26base(a)}: la funzione è <b>${cr ? "crescente" : "decrescente"}</b>, perché la base è ${cr ? "maggiore di 1" : "compresa fra 0 e 1"}. ` +
        `Il grafico passa sempre per (0; 1) e per (1; <i>a</i>), sta tutto sopra l'asse <i>x</i> e si avvicina all'asse <i>x</i> ${cr ? "verso sinistra" : "verso destra"}. ` +
        (Math.abs(a - 1) < 0.35 ? "La base è vicina a 1, quindi il grafico è quasi piatto, vicino alla retta <i>y</i> = 1." : "Più la base è lontana da 1, più il grafico è ripido.") +
        (rec ? ` La curva grigia, con la base reciproca, è la simmetrica rispetto all'asse <i>y</i>.` : "");
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C26range(com, "base <i>a</i> =", 0.2, 4, 0.1, a, v => { a = v; disegna(); }, v => C26n(v, 1));
      C26casella(com, "mostra la base reciproca", rec, v => { rec = v; disegna(); });
    }
    disegna();
  };

  /* 3 ─ I grafici deducibili: traslazioni, simmetrie, valore assoluto */
  ANIM.trasf26 = function (el, stampa) {
    let a = 2, h = 1, k = -2, sx = false, sy = false, ab = false;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    const g = t => { const u = sy ? -(t - h) : t - h; const v = (sx ? -1 : 1) * Math.pow(a, u) + k; return ab ? Math.abs(v) : v; };
    function testo() {
      const b = a === 2 ? "2" : "(1 : 2)";
      let e = sy ? `−(<i>x</i> ${h >= 0 ? "−" : "+"} ${C26n(Math.abs(h))})` : `<i>x</i> ${h >= 0 ? "−" : "+"} ${C26n(Math.abs(h))}`;
      if (h === 0) e = sy ? "−<i>x</i>" : "<i>x</i>";
      let f = `${sx ? "−" : ""}${b}<sup>${e}</sup>` + (k ? ` ${k > 0 ? "+" : "−"} ${C26n(Math.abs(k))}` : "");
      return "<i>y</i> = " + (ab ? `|${f}|` : f);
    }
    function disegna() {
      box.innerHTML = ""; const s = svg(box, 420, 340); s.style.maxWidth = "440px"; s.style.margin = "0 auto";
      const P = C26piano(s, 420, 340, -5, 5, -5, 7, 1, 1);
      formula.innerHTML = testo();
      C26curva(s, P, t => Math.pow(a, t), -5, 5, { stroke: C.grigio, "stroke-width": 1.6, "stroke-dasharray": "6 4" });
      const as = ab ? Math.abs(k) : k;
      S("line", { x1: P.X(-5), y1: P.Y(as), x2: P.X(5), y2: P.Y(as), stroke: C.viola, "stroke-width": 1.8, "stroke-dasharray": "7 5" }, s);
      C26curva(s, P, g, -5, 5);
      const yy = g(0); if (yy > -5 && yy < 7) { C26pt(s, P.X(0), P.Y(yy), C.rosso, 4.5); }
      const base = sx ? [-Infinity, k] : [k, Infinity];   /* insieme immagine senza valore assoluto (estremi esclusi) */
      let imm = sx ? `]−∞; ${C26n(k)}[` : `]${C26n(k)}; +∞[`;
      if (ab) imm = (base[0] < 0 && base[1] > 0) ? "[0; +∞[" : `]${C26n(Math.min(Math.abs(base[0]), Math.abs(base[1])))}; +∞[`;
      lett.innerHTML = `Partenza (grigia) <i>y</i> = ${a === 2 ? "2" : "(1 : 2)"}<sup><i>x</i></sup>. ` +
        `${h || k ? `Traslazione di vettore (${C26n(h)}; ${C26n(k)}). ` : ""}${sx ? "Simmetria rispetto all'asse <i>x</i> (il segno meno davanti). " : ""}${sy ? "Simmetria rispetto alla retta verticale <i>x</i> = " + C26n(h) + " (il segno meno nell'esponente). " : ""}${ab ? "Valore assoluto: le parti sotto l'asse <i>x</i> si ribaltano sopra. " : ""}` +
        `Asintoto orizzontale (viola) <i>y</i> = ${C26n(as)}; il grafico incontra l'asse <i>y</i> nel punto rosso (0; ${C26n(yy)}).` + ` Insieme immagine <span class="nw">${imm}</span>.`;
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C26range(com, "<i>h</i> =", -3, 3, 1, h, v => { h = v; disegna(); }, v => C26n(v));
      C26range(com, "<i>k</i> =", -3, 3, 1, k, v => { k = v; disegna(); }, v => C26n(v));
      C26casella(com, "base 1 : 2", false, v => { a = v ? 0.5 : 2; disegna(); });
      C26casella(com, "meno davanti", sx, v => { sx = v; disegna(); });
      C26casella(com, "meno nell'esponente", sy, v => { sy = v; disegna(); });
      C26casella(com, "valore assoluto", ab, v => { ab = v; disegna(); });
    }
    disegna();
  };

  /* 4 ─ Soluzioni grafiche di 2^x = mx + q */
  ANIM.solgraf26 = function (el, stampa) {
    let m = 1, q = 2;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    const f = t => Math.pow(2, t) - m * t - q;
    function radici() {
      const out = []; let a = -12, fa = f(a);
      for (let i = 1; i <= 2400; i++) {
        const b = -12 + i * 0.01, fb = f(b);
        if (Math.abs(fb) < 1e-12) { out.push(b); }
        else if (fa * fb < 0) { let lo = a, hi = b; for (let j = 0; j < 60; j++) { const c = (lo + hi) / 2; if (f(lo) * f(c) <= 0) hi = c; else lo = c; } out.push((lo + hi) / 2); }
        else if (i > 1 && Math.abs(fa) < 1e-6) { /* tangenza */ }
        a = b; fa = fb;
      }
      /* tangenza: minimo di f vicino a 0 */
      if (m > 0) { const t0 = Math.log(m / Math.LN2) / Math.LN2; if (Math.abs(f(t0)) < 1e-3 && !out.some(r => Math.abs(r - t0) < 0.02)) out.push(t0); }
      return out.filter((r, i, A) => !A.slice(0, i).some(z => Math.abs(z - r) < 1e-6)).sort((u, w) => u - w);
    }
    function disegna() {
      box.innerHTML = ""; const s = svg(box, 420, 340); s.style.maxWidth = "440px"; s.style.margin = "0 auto";
      const P = C26piano(s, 420, 340, -4, 4, -2, 8, 1, 1);
      const qs = q ? ` ${q > 0 ? "+" : "−"} ${C26n(Math.abs(q))}` : "", ms = m === 0 ? "" : (m === 1 ? "" : m === -1 ? "−" : C26n(m));
      formula.innerHTML = `2<sup><i>x</i></sup> = ${m === 0 ? C26n(q) : ms + "<i>x</i>" + qs}`;
      C26curva(s, P, t => Math.pow(2, t), -4, 4);
      C26curva(s, P, t => m * t + q, -4, 4, { stroke: C.arancio, "stroke-width": 2.2 });
      const R = radici();
      R.forEach(r => { if (r > -4 && r < 4) C26pt(s, P.X(r), P.Y(Math.pow(2, r)), C.rosso); });
      const n = R.length;
      lett.innerHTML = (n === 0 ? "La retta e la curva non hanno punti comuni: l'equazione è <b>impossibile</b>." :
        `La retta e la curva hanno ${n === 1 ? "<b>un</b> punto comune" : "<b>" + n + "</b> punti comuni"}: l'equazione ha ${n === 1 ? "una soluzione" : n + " soluzioni"}, ` +
        R.map(r => `<i>x</i> ≈ ${C26fix(r, 2)}`).join(" e ") + ".") +
        " Le ascisse dei punti comuni si possono poi migliorare per tentativi, con la calcolatrice.";
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C26range(com, "<i>m</i> =", -3, 3, 0.5, m, v => { m = v; disegna(); }, v => C26n(v, 1));
      C26range(com, "<i>q</i> =", -2, 5, 0.5, q, v => { q = v; disegna(); }, v => C26n(v, 1));
    }
    disegna();
  };

  /* 5 ─ Crescita lineare contro crescita esponenziale */
  ANIM.lineare26 = function (el, stampa) {
    let d = 50, p = 20;
    const box = H("div", {}, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    function disegna() {
      const L = t => 100 + d * t, E = t => 100 * Math.pow(1 + p / 100, t);
      let sorp = 1; while (E(sorp) <= L(sorp) && sorp < 500) sorp++;
      const T = Math.max(10, Math.min(60, Math.ceil(sorp * 1.35)));
      const top = Math.max(L(T), Math.min(E(T), 3 * L(T))) * 1.1;
      const passi = [100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000], py = passi.find(v => top / v <= 8) || 100000;
      const px = T <= 12 ? 2 : T <= 30 ? 5 : 10;
      box.innerHTML = ""; const s = svg(box, 460, 320); s.style.maxWidth = "480px"; s.style.margin = "0 auto";
      const P = C26piano(s, 460, 320, 0, T, 0, Math.ceil(top / py) * py, px, py, "t", "y");
      C26curva(s, P, L, 0, T, { stroke: C.arancio, "stroke-width": 2.4 });
      C26curva(s, P, E, 0, T);
      if (sorp <= T) { C26pt(s, P.X(sorp), P.Y(E(sorp)), C.rosso, 4.5); }
      S("rect", { x: 70, y: 30, width: 12, height: 4, fill: C.arancio }, s); S("text", { x: 88, y: 36, "font-size": 12, fill: C.testo }, s).innerHTML = `lineare 100 + ${d}<tspan font-style="italic">t</tspan>`;
      S("rect", { x: 70, y: 48, width: 12, height: 4, fill: C.blu }, s); S("text", { x: 88, y: 54, "font-size": 12, fill: C.testo }, s).innerHTML = `esponenziale 100 · ${C26n(1 + p / 100, 2)}<tspan dy="-5" font-size="9" font-style="italic">t</tspan>`;
      lett.innerHTML = `La crescita lineare aggiunge ${d} a ogni passo, quella esponenziale moltiplica per ${C26n(1 + p / 100, 2)}, cioè aumenta del ${p}%. ` +
        `All'inizio la lineare può stare sopra, ma per <i>t</i> = ${sorp} l'esponenziale la supera${sorp <= T ? " (punto rosso)" : ", fuori dalla parte di piano disegnata"}: ${C26n(L(sorp), 0)} contro ${C26n(E(sorp), 1)}, e da lì in poi non si fa più raggiungere.`;
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C26range(com, "aumento lineare", 10, 200, 10, d, v => { d = v; disegna(); }, v => String(v));
      C26range(com, "aumento percentuale", 5, 50, 1, p, v => { p = v; disegna(); }, v => v + "%");
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 26 ==== */
  /* ==== CAPITOLO 27 ==== */
  /* helper propri del capitolo 27 (prefisso C27): numeri con la virgola e il meno tipografico, frazioni, piano cartesiano */
  const C27n = (v, d) => { const k = Math.pow(10, d === undefined ? 2 : d); let r = Math.round(v * k) / k; if (Object.is(r, -0)) r = 0; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  const C27fr = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
  function C27range(com, et, min, max, step, val, cb, fmt) {
    const l = H("label", {}, com, et + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, fmt ? fmt(val) : C27n(val));
    r.addEventListener("input", () => { o.innerHTML = fmt ? fmt(+r.value) : C27n(+r.value); cb(+r.value); });
    return r;
  }
  function C27piano(box, x0, x1, y0, y1, u, desc, passo) {
    const m = 18, W = (x1 - x0) * u + 2 * m, Hh = (y1 - y0) * u + 2 * m;
    const s = svg(box, W, Hh); s.style.maxWidth = Math.min(W, 460) + "px"; s.style.display = "block"; s.style.margin = "0 auto";
    if (desc) s.setAttribute("data-d", desc);
    const X = x => m + (x - x0) * u, Y = y => m + (y1 - y) * u;
    S("rect", { x: m, y: m, width: W - 2 * m, height: Hh - 2 * m, fill: "#fff" }, s);
    for (let k = Math.ceil(x0); k <= x1; k++) S("line", { x1: X(k), y1: m, x2: X(k), y2: Hh - m, stroke: "#ece6d8" }, s);
    for (let k = Math.ceil(y0); k <= y1; k++) S("line", { x1: m, y1: Y(k), x2: W - m, y2: Y(k), stroke: "#ece6d8" }, s);
    S("line", { x1: m - 6, y1: Y(0), x2: W - m + 6, y2: Y(0), stroke: C.testo, "stroke-width": 1.3 }, s);
    S("line", { x1: X(0), y1: Hh - m + 6, x2: X(0), y2: m - 6, stroke: C.testo, "stroke-width": 1.3 }, s);
    const pas = passo || 1;
    for (let k = Math.ceil(x0); k <= x1; k++) if (k && k % pas === 0 && k < x1) S("text", { x: X(k), y: Y(0) + 13, "font-size": 10, "text-anchor": "middle", fill: "#5a5448" }, s, C27n(k));
    for (let k = Math.ceil(y0); k <= y1; k++) if (k && k % pas === 0 && k < y1) S("text", { x: X(0) - 4, y: Y(k) + 3.5, "font-size": 10, "text-anchor": "end", fill: "#5a5448" }, s, C27n(k));
    S("text", { x: W - m + 2, y: Y(0) - 6, "font-size": 13, "font-style": "italic", "font-family": "serif", fill: C.testo }, s, "x");
    S("text", { x: X(0) + 6, y: m - 4, "font-size": 13, "font-style": "italic", "font-family": "serif", fill: C.testo }, s, "y");
    const g = S("g", {}, s);
    const id = "c27clip" + Math.random().toString(36).slice(2, 8);
    const cp = S("clipPath", { id }, S("defs", {}, s));
    S("rect", { x: m, y: m, width: W - 2 * m, height: Hh - 2 * m }, cp);
    g.setAttribute("clip-path", `url(#${id})`);
    const sopra = S("g", {}, s);
    return { s, g, sopra, X, Y, u, W, Hh, x0, x1, y0, y1 };
  }
  /* curva y = f(x) da a a b; i tratti fuori dalla finestra (o non definiti) interrompono la linea */
  function C27curva(P, g, f, a, b, col, w, tratt, n) {
    n = n || 400; let pts = [];
    const fine = () => { if (pts.length > 1) S("polyline", { points: pts.join(" "), fill: "none", stroke: col, "stroke-width": w || 2.4, "stroke-dasharray": tratt ? "6 4" : "none", "stroke-linejoin": "round" }, g); pts = []; };
    for (let k = 0; k <= n; k++) {
      /* passo più fitto vicino ad a (dove c'è l'asintoto verticale del logaritmo) */
      const t = a + (b - a) * Math.pow(k / n, 2.2), v = f(t);
      if (!isFinite(v) || v < P.y0 - 3 || v > P.y1 + 3) { if (isFinite(v)) pts.push(`${P.X(t).toFixed(1)},${P.Y(Math.max(P.y0 - 3, Math.min(P.y1 + 3, v))).toFixed(1)}`); fine(); continue; }
      pts.push(`${P.X(t).toFixed(1)},${P.Y(v).toFixed(1)}`);
    }
    fine();
  }
  function C27punto(P, g, x, y, col, nome, dx, dy, vuoto) {
    S("circle", { cx: P.X(x), cy: P.Y(y), r: 4.5, fill: vuoto ? "#fff" : col, stroke: vuoto ? col : "#fff", "stroke-width": vuoto ? 1.8 : 1.2 }, g);
    if (nome) S("text", { x: P.X(x) + (dx === undefined ? 8 : dx), y: P.Y(y) + (dy === undefined ? -7 : dy), "font-size": 13, "font-weight": 700, "font-family": "serif", fill: col, stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, g, nome);
  }
  const C27base = a => (Math.abs(a - 0.5) < 1e-9 ? C27fr(1, 2) : Math.abs(a - 1 / 3) < 1e-9 ? C27fr(1, 3) : Math.abs(a - 0.25) < 1e-9 ? C27fr(1, 4) : C27n(a));

  /* 27-1 ─ Esponenziale e logaritmo allo specchio: y = a^x, y = log_a x, simmetria rispetto a y = x; cursori sulla base e sul punto */
  ANIM.inversa27 = function (el, stampa) {
    const basi = [0.25, 1 / 3, 0.5, 0.7, 1.5, 2, 3, 4];
    let kb = 5, x0 = 1;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const P = C27piano(box, -3, 6, -3, 6, 30, "anim-inversa27");
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C27range(com, "base <i>a</i> =", 0, basi.length - 1, 1, kb, v => { kb = v; disegna(); }, v => C27base(basi[v]));
      C27range(com, "ascissa di P =", -2, 2, 0.5, x0, v => { x0 = v; disegna(); });
    }
    function disegna() {
      P.g.innerHTML = ""; P.sopra.innerHTML = "";
      const a = basi[kb], L = Math.log(a);
      S("line", { x1: P.X(-3), y1: P.Y(-3), x2: P.X(6), y2: P.Y(6), stroke: C.grigio, "stroke-width": 1.4, "stroke-dasharray": "6 4" }, P.g);
      C27curva(P, P.g, x => Math.pow(a, x), -3, 6, C.blu, 2.6);
      C27curva(P, P.g, x => Math.log(x) / L, 1e-6, 6, C.verde, 2.6);
      const y0 = Math.pow(a, x0);
      if (y0 <= 6) {
        S("line", { x1: P.X(x0), y1: P.Y(y0), x2: P.X(y0), y2: P.Y(x0), stroke: C.rosso, "stroke-width": 1.2, "stroke-dasharray": "3 3" }, P.sopra);
        C27punto(P, P.sopra, x0, y0, C.rosso, "P", -18, -6); C27punto(P, P.sopra, y0, x0, C.rosso, "P′", 6, 16);
      }
      C27punto(P, P.sopra, 0, 1, C.blu, null); C27punto(P, P.sopra, 1, 0, C.verde, null);
      const cresce = a > 1;
      lett.innerHTML = `In blu <i>y</i> = ${C27base(a).includes("fr") ? "(" + C27base(a) + ")" : C27base(a)}<sup><i>x</i></sup>, in verde <i>y</i> = log<sub>${C27base(a)}</sub> <i>x</i>. ` +
        (y0 <= 6 ? `P(${C27n(x0)}; ${C27n(y0)}) sta sul primo grafico e il simmetrico P′(${C27n(y0)}; ${C27n(x0)}) sul secondo, perché la retta <i>y</i> = <i>x</i> scambia le coordinate. ` : "") +
        `Con la base ${cresce ? "maggiore" : "minore"} di 1 tutte e due le funzioni sono ${cresce ? "crescenti" : "decrescenti"}; il punto (0; 1) del primo grafico diventa il punto (1; 0) del secondo.`;
    }
    disegna();
  };

  /* 27-2 ─ Il regolo calcolatore: due scale logaritmiche; spostando la scala superiore si sommano le lunghezze log a + log b */
  ANIM.regolo27 = function (el, stampa) {
    let a = 2, b = 3.5;
    const W = 620, Hh = 150, x0 = 40, L = 540;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const s = svg(box, W, Hh); s.style.maxWidth = "620px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-regolo27");
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C27range(com, "<i>a</i> =", 1, 9.9, 0.1, a, v => { a = v; disegna(); });
      C27range(com, "<i>b</i> =", 1, 9.9, 0.1, b, v => { b = v; disegna(); });
    }
    const X = v => x0 + L * Math.log10(v);
    function scala(g, y, dx, giu, col) {
      S("rect", { x: x0 + dx - 6, y: giu ? y : y - 34, width: L + 12, height: 34, fill: giu ? "#f3ead2" : "#fbf5e4", stroke: col, "stroke-width": 1.2 }, g);
      for (let k = 10; k <= 100; k++) {
        const v = k / 10, x = X(v) + dx, lungo = k % 10 === 0, medio = k % 5 === 0;
        const h = lungo ? 14 : medio ? 10 : 6;
        S("line", { x1: x, y1: y, x2: x, y2: giu ? y + h : y - h, stroke: C.testo, "stroke-width": lungo ? 1.4 : 0.8 }, g);
        if (lungo) S("text", { x, y: giu ? y + 27 : y - 19, "font-size": 12, "text-anchor": "middle", "font-family": "serif", fill: C.testo }, g, String(k / 10));
      }
    }
    function disegna() {
      s.innerHTML = "";
      const g = S("g", {}, s);
      const dx = L * Math.log10(a);
      const p = a * b, fuori = p > 10;
      /* scala inferiore D fissa, scala superiore C spostata di log a */
      scala(g, 88, 0, true, C.blu);
      if (!fuori) scala(g, 86, dx, false, C.arancio);
      else scala(g, 86, dx - L, false, C.arancio);
      const shift = fuori ? dx - L : dx;
      S("line", { x1: X(1) + shift, y1: 40, x2: X(1) + shift, y2: 120, stroke: C.rosso, "stroke-width": 1.4, "stroke-dasharray": "4 3" }, g);
      const xr = X(b) + shift;
      S("line", { x1: xr, y1: 40, x2: xr, y2: 120, stroke: C.verde, "stroke-width": 2 }, g);
      S("text", { x: 10, y: 74, "font-size": 12, "font-weight": 700, fill: C.arancio, "font-family": "serif" }, g, "C");
      S("text", { x: 10, y: 106, "font-size": 12, "font-weight": 700, fill: C.blu, "font-family": "serif" }, g, "D");
      const pp = fuori ? p / 10 : p;
      lett.innerHTML = `Si porta l'1 della scala superiore sopra <i>a</i> = ${C27n(a, 1)} della scala inferiore, e la scala si sposta di log ${C27n(a, 1)}. ` +
        `Sopra <i>b</i> = ${C27n(b, 1)} la linea verde indica sulla scala inferiore il numero che dista log ${C27n(a, 1)} + log ${C27n(b, 1)} dall'1, cioè ${C27n(pp, 2)}` +
        (fuori ? `. Il prodotto supera 10, quindi si usa il 10 della scala superiore al posto dell'1, e si legge ${C27n(pp, 2)} · 10 = ${C27n(p, 2)}.` : `, e infatti ${C27n(a, 1)} · ${C27n(b, 1)} = ${C27n(p, 2)}.`) +
        ` Su un regolo vero si legge con due o tre cifre.`;
    }
    disegna();
  };

  /* 27-3 ─ Una soluzione approssimata passo per passo: ln x = 2 − x, dimezzando l'intervallo in cui d(x) = ln x + x − 2 cambia segno */
  ANIM.grafica27 = function (el, stampa) {
    const d = x => Math.log(x) + x - 2;
    let a = 1, b = 2, passo = 0;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const P = C27piano(box, -1, 4, -2, 3, 54, "anim-grafica27");
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      bottone(com, "Passo successivo", () => { if (passo < 7) { const m = (a + b) / 2; if (d(m) < 0) a = m; else b = m; passo++; disegna(); } });
      bottone(com, "Ricomincia", () => { a = 1; b = 2; passo = 0; disegna(); }, true);
    } else { for (let k = 0; k < 4; k++) { const m = (a + b) / 2; if (d(m) < 0) a = m; else b = m; passo++; } }
    function disegna() {
      P.g.innerHTML = ""; P.sopra.innerHTML = "";
      S("rect", { x: P.X(a), y: P.Y(3), width: (b - a) * P.u, height: 5 * P.u, fill: C.giallo, opacity: 0.28 }, P.g);
      C27curva(P, P.g, x => Math.log(x), 1e-6, 4, C.verde, 2.6);
      C27curva(P, P.g, x => 2 - x, -1, 4, C.arancio, 2.4);
      S("text", { x: P.X(2.4), y: P.Y(1.65), "font-size": 12, fill: C.verde, "font-family": "serif", "font-style": "italic", "font-weight": 700, stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, P.sopra, "y = ln x");
      S("text", { x: P.X(0.15), y: P.Y(2.65), "font-size": 12, fill: C.arancio, "font-family": "serif", "font-style": "italic", "font-weight": 700, stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, P.sopra, "y = 2 − x");
      C27punto(P, P.sopra, a, 0, C.rosso, null); C27punto(P, P.sopra, b, 0, C.rosso, null);
      const cifre = passo < 2 ? 2 : 4;
      lett.innerHTML = `Passo ${passo}. La differenza <i>d</i>(<i>x</i>) = ln <i>x</i> + <i>x</i> − 2 è crescente; <i>d</i>(${C27n(a, 4)}) ≈ ${C27n(d(a), 3)} &lt; 0 e <i>d</i>(${C27n(b, 4)}) ≈ ${C27n(d(b), 3)} &gt; 0, ` +
        `quindi la soluzione sta fra ${C27n(a, cifre)} e ${C27n(b, cifre)} (intervallo largo ${C27n(b - a, 4)}). ` +
        (passo < 7 ? `Si calcola <i>d</i> nel punto medio ${C27n((a + b) / 2, 4)} e si tiene la metà in cui <i>d</i> cambia segno.` : `Con due cifre decimali la soluzione è <i>x</i> ≈ ${C27n((a + b) / 2, 2)}.`);
    }
    disegna();
  };

  /* 27-4 ─ Scala normale e scala logaritmica: gli stessi dati y = 3 · 2^x, con un pulsante per cambiare la scala dell'asse y */
  ANIM.scala27 = function (el, stampa) {
    let log = !!stampa, n = 6;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const W = 360, Hh = 260, m = 46, xs = 6;
    const s = svg(box, W, Hh); s.style.maxWidth = "380px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-scala27");
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      bottone(com, "Scala normale / logaritmica", () => { log = !log; disegna(); });
      C27range(com, "fino a <i>x</i> =", 3, 9, 1, n, v => { n = v; disegna(); }, v => String(v));
    }
    function disegna() {
      s.innerHTML = "";
      const g = S("g", {}, s);
      const X = x => m + x * (W - m - 20) / 9;
      const ymax = 3 * Math.pow(2, n);
      const top = log ? Math.ceil(Math.log10(ymax)) : ymax;
      const Y = v => (Hh - 30) - (log ? Math.log10(v) / top : v / top) * (Hh - 50);
      S("rect", { x: m, y: 20, width: W - m - 20, height: Hh - 50, fill: "#fff" }, g);
      if (log) {
        for (let k = 0; k <= top; k++) {
          for (let c = 1; c < 10 && k < top || (c === 1 && k === top); c++) { const v = Math.pow(10, k) * c, y = Y(v); S("line", { x1: m, y1: y, x2: W - 20, y2: y, stroke: c === 1 ? "#d9d1bf" : "#f0eadd" }, g); }
          S("text", { x: m - 5, y: Y(Math.pow(10, k)) + 4, "font-size": 11, "text-anchor": "end", "font-family": "serif", fill: C.testo }, g, String(Math.pow(10, k)).replace(/\B(?=(\d{3})+(?!\d))/g, " "));
        }
      } else {
        const st = Math.pow(10, Math.floor(Math.log10(ymax))) / (ymax / Math.pow(10, Math.floor(Math.log10(ymax))) < 3 ? 2 : 1);
        for (let v = 0; v <= ymax; v += st) { S("line", { x1: m, y1: Y(v), x2: W - 20, y2: Y(v), stroke: "#e9e2d2" }, g); S("text", { x: m - 5, y: Y(v) + 4, "font-size": 11, "text-anchor": "end", "font-family": "serif", fill: C.testo }, g, String(v).replace(/\B(?=(\d{3})+(?!\d))/g, " ")); }
      }
      S("line", { x1: m, y1: Hh - 30, x2: W - 14, y2: Hh - 30, stroke: C.testo, "stroke-width": 1.4 }, g);
      S("line", { x1: m, y1: Hh - 30, x2: m, y2: 14, stroke: C.testo, "stroke-width": 1.4 }, g);
      for (let x = 0; x <= 9; x++) S("text", { x: X(x), y: Hh - 15, "font-size": 11, "text-anchor": "middle", "font-family": "serif", fill: C.testo }, g, String(x));
      const pts = [];
      for (let x = 0; x <= n; x++) pts.push([X(x), Y(3 * Math.pow(2, x))]);
      S("polyline", { points: pts.map(p => p.map(z => z.toFixed(1)).join(",")).join(" "), fill: "none", stroke: C.blu, "stroke-width": 2.2 }, g);
      for (const p of pts) S("circle", { cx: p[0], cy: p[1], r: 4, fill: C.rosso, stroke: "#fff", "stroke-width": 1 }, g);
      S("text", { x: W - 18, y: 14, "font-size": 12, "text-anchor": "end", "font-family": "serif", "font-weight": 700, fill: C.blu }, g, log ? "scala logaritmica" : "scala normale");
      lett.innerHTML = log
        ? `Con la scala logaritmica sull'asse <i>y</i> i punti di <i>y</i> = 3 · 2<sup><i>x</i></sup> stanno su una <b>retta</b>. A ogni passo verso destra il valore raddoppia, e un raddoppio è sempre la stessa salita, log 2 ≈ 0,301 unità.`
        : `Con la scala normale i punti di <i>y</i> = 3 · 2<sup><i>x</i></sup> stanno su una curva che sale sempre più ripida. Per <i>x</i> = ${n} il valore è ${String(3 * Math.pow(2, n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} e i primi punti sembrano sull'asse <i>x</i>.`;
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 27 ==== */
  /* ==== CAPITOLO S3 ==== */
  const S3n = (v, d) => { if (!isFinite(v)) return "—"; const k = Math.pow(10, d === undefined ? 2 : d), r = Math.round(v * k) / k; return String(r).replace("-", "−").replace(".", ","); };
  const S3pct = (v, d) => S3n(100 * v, d === undefined ? 1 : d) + "%";
  function S3cur(com, etichetta, min, max, step, val, fmt, cb) { /* cursore con passo decimale */
    const l = H("label", {}, com, etichetta + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, fmt(val));
    r.addEventListener("input", () => { o.textContent = fmt(+r.value); cb(+r.value); });
    return { set: v => { r.value = v; o.textContent = fmt(v); } };
  }
  function S3stat(P) { /* indici di n coppie [x, y] */
    const n = P.length, mx = P.reduce((a, p) => a + p[0], 0) / n, my = P.reduce((a, p) => a + p[1], 0) / n;
    let vx = 0, vy = 0, c = 0; P.forEach(([x, y]) => { vx += (x - mx) ** 2; vy += (y - my) ** 2; c += (x - mx) * (y - my); });
    vx /= n; vy /= n; c /= n;
    const m = vx > 1e-12 ? c / vx : NaN, q = my - m * mx, r = vx > 1e-12 && vy > 1e-12 ? c / Math.sqrt(vx * vy) : NaN;
    return { n, mx, my, vx, vy, c, m, q, r };
  }
  const S3ORE = [[3, 5], [8, 7], [1, 5], [11, 9], [6, 6], [10, 10], [2, 5], [7, 9]];

  /* S3-1 ─ Tabella a doppia entrata: condizionate, frequenze teoriche, indipendenza */
  ANIM.tabellaS3 = function (el, stampa) {
    const TAB = {
      mezzo: { r: ["meno di 2 km", "da 2 a 10 km", "oltre 10 km"], c: ["a piedi o in bici", "autobus", "auto o moto"], f: [[30, 6, 4], [16, 42, 22], [4, 46, 30]], nr: "distanza", nc: "mezzo" },
      colazione: { r: ["colazione sì", "colazione no"], c: ["insufficiente", "sufficiente", "buono"], f: [[22, 56, 42], [28, 34, 18]], nr: "colazione", nc: "esito" },
      mano: { r: ["destra", "sinistra"], c: ["prima", "seconda", "terza"], f: [[45, 54, 36], [5, 6, 4]], nr: "mano", nc: "classe" } };
    let chiave = "mezzo", perRiga = true, vista = 0, t = 0;
    const COL = ["#9db8e6", "#f2b48a", "#93cfae", "#c3b0ea"];
    const box = H("div", { class: "s3-tabanim" }, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const sel = H("select", { "aria-label": "tabella" }, com, '<option value="mezzo">distanza e mezzo</option><option value="colazione">colazione ed esito</option><option value="mano">mano e classe</option>');
    sel.addEventListener("change", () => { chiave = sel.value; disegna(); });
    const b1 = bottone(com, "condizionate per colonna", () => { perRiga = !perRiga; b1.textContent = perRiga ? "condizionate per colonna" : "condizionate per riga"; disegna(); }, true);
    const NOMIV = ["frequenze osservate", "frequenze teoriche", "contingenze"];
    const b2 = bottone(com, "mostra le frequenze teoriche", () => { vista = (vista + 1) % 3; b2.textContent = "mostra le " + NOMIV[(vista + 1) % 3]; disegna(); }, true);
    const cur = S3cur(com, "verso l'indipendenza", 0, 100, 10, 0, v => v + "%", v => { t = v / 100; disegna(); });
    function disegna() {
      const T = TAB[chiave], h = T.r.length, k = T.c.length;
      const tr = T.f.map(r => r.reduce((a, b) => a + b, 0)), tc = T.c.map((_, j) => T.f.reduce((a, r) => a + r[j], 0)), n = tr.reduce((a, b) => a + b, 0);
      const teo = (i, j) => tr[i] * tc[j] / n, f = (i, j) => (1 - t) * T.f[i][j] + t * teo(i, j);
      let chi = 0; for (let i = 0; i < h; i++) for (let j = 0; j < k; j++) chi += (f(i, j) - teo(i, j)) ** 2 / teo(i, j);
      const C = chi / (n * (Math.min(h, k) - 1));
      const val = (i, j) => vista === 0 ? S3n(f(i, j), 1) : vista === 1 ? S3n(teo(i, j), 1) : (f(i, j) - teo(i, j) > 0.005 ? "+" : "") + S3n(f(i, j) - teo(i, j), 1);
      let html = `<p class="s3-vista">${NOMIV[vista]}</p><table class="tab tab-freq"><tr><th>${T.nr} ↓ ${T.nc} →</th>` + T.c.map(c => `<th>${c}</th>`).join("") + (vista < 2 ? "<th>totale</th>" : "") + "</tr>";
      T.r.forEach((r, i) => { html += `<tr><th>${r}</th>` + T.c.map((_, j) => `<td>${val(i, j)}</td>`).join("") + (vista < 2 ? `<td>${tr[i]}</td>` : "") + "</tr>"; });
      if (vista < 2) html += `<tr class="tot"><td>totale</td>` + tc.map(v => `<td>${v}</td>`).join("") + `<td>${n}</td></tr>`;
      box.innerHTML = html + "</table>";
      /* barre al 100% */
      const gruppi = perRiga ? T.r : T.c, parti = perRiga ? T.c : T.r;
      const W = 520, bh = 24, x0 = 130, x1 = W - 14, H_ = 30 + gruppi.length * (bh + 10) + 40;
      const s = svg(box, W, H_); s.style.maxWidth = "520px"; s.style.margin = "8px auto 0"; s.style.display = "block"; s.setAttribute("data-d", "anim-tabellaS3");
      gruppi.forEach((g, a) => {
        const y = 14 + a * (bh + 10);
        const vals = parti.map((_, b) => perRiga ? f(a, b) : f(b, a)), tot = vals.reduce((u, v) => u + v, 0);
        let xa = x0;
        vals.forEach((v, b) => { const w = (x1 - x0) * v / tot;
          S("rect", { x: xa, y, width: Math.max(0, w), height: bh, fill: COL[b], stroke: "#fff" }, s);
          if (w > 38) S("text", { x: xa + w / 2, y: y + bh / 2 + 4, "font-size": 11, "text-anchor": "middle", fill: C.testo, "font-weight": 700 }, s, S3pct(v / tot, 1));
          xa += w; });
        S("text", { x: x0 - 8, y: y + bh / 2 + 4, "font-size": 12, "text-anchor": "end", fill: C.testo }, s, g);
      });
      let lx = x0; const ly = H_ - 10;
      parti.forEach((p, b) => { S("rect", { x: lx, y: ly - 10, width: 11, height: 11, fill: COL[b], stroke: C.testo, "stroke-width": 0.6 }, s);
        S("text", { x: lx + 15, y: ly, "font-size": 11, fill: C.testo }, s, p); lx += 15 + p.length * 6.2 + 14; });
      lett.innerHTML = `${perRiga ? "Distribuzioni condizionate per riga" : "Distribuzioni condizionate per colonna"}. ` +
        `χ² ≈ <b>${S3n(chi, 2)}</b>, indice di contingenza C ≈ <b>${S3n(C, 3)}</b>. ` +
        (C < 0.0005 ? "Le barre sono tutte divise allo stesso modo: i caratteri sono indipendenti." : t > 0 ? "Mescolando i dati verso le frequenze teoriche le barre si somigliano sempre di più e C diminuisce." : "Le barre sono divise in modo diverso: i caratteri dipendono l'uno dall'altro.");
    }
    disegna();
  };

  /* S3-2 ─ Nuvola di punti trascinabili: baricentro, covarianza, retta di regressione, r */
  ANIM.nuvolaS3 = function (el, stampa) {
    const tutto = el.dataset.modo !== "cov";
    const PRE = { ore: S3ORE, cresc: [[1, 2], [2, 3.5], [3, 3], [4, 5], [5, 5.5], [6, 7], [7, 6.5], [8, 8.5], [9, 9], [10, 10]],
      decr: [[1, 10], [2, 9], [3, 9.5], [4, 7], [5, 7.5], [6, 5], [7, 5.5], [8, 3], [9, 3.5], [10, 1.5]],
      nessuna: [[1, 5], [2, 9], [3, 3], [4, 7], [5, 6], [6, 2], [7, 8], [8, 4], [9, 9], [10, 5]],
      parabola: [[3, 10], [4, 6.5], [5, 4], [6, 2.5], [7, 2], [8, 2.5], [9, 4], [10, 6.5], [11, 10]] };
    let P = PRE.ore.map(p => p.slice()), drag = -1, selez = -1;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const sel = H("select", { "aria-label": "nuvola di partenza" }, com, '<option value="ore">ore di studio e voti</option><option value="cresc">crescente</option><option value="decr">decrescente</option><option value="nessuna">senza tendenza</option><option value="parabola">a forma di parabola</option>');
    sel.addEventListener("change", () => { P = PRE[sel.value].map(p => p.slice()); selez = -1; disegna(); });
    bottone(com, "aggiungi un punto", () => { if (P.length < 16) { const k = P.length; P.push([1 + (k * 7) % 11, 1 + (k * 5) % 10]); selez = P.length - 1; disegna(); } }, true);
    bottone(com, "dati iniziali", () => { sel.value = "ore"; P = PRE.ore.map(p => p.slice()); selez = -1; disegna(); }, true);
    const W = 460, H_ = 330, x0 = 40, y0 = 300, x1 = 446, y1 = 14, XM = 12, YM = 12;
    const X = v => x0 + v / XM * (x1 - x0), Y = v => y0 - v / YM * (y0 - y1);
    const s = svg(box, W, H_); s.style.maxWidth = "460px"; s.style.margin = "0 auto"; s.style.display = "block"; s.style.touchAction = "none";
    s.setAttribute("data-d", tutto ? "anim-nuvolaS3" : "anim-nuvolaS3");
    function verso(e) { const pt = s.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const q = pt.matrixTransform(s.getScreenCTM().inverse());
      return [Math.max(0, Math.min(XM, Math.round((q.x - x0) / (x1 - x0) * XM * 2) / 2)), Math.max(0, Math.min(YM, Math.round((y0 - q.y) / (y0 - y1) * YM * 2) / 2))]; }
    s.addEventListener("pointermove", e => { if (drag < 0) return; P[drag] = verso(e); disegna(); });
    s.addEventListener("pointerup", () => { drag = -1; });
    s.addEventListener("pointerleave", () => { drag = -1; });
    function disegna() {
      s.innerHTML = "";
      for (let v = 0; v <= 12; v++) {
        S("line", { x1: X(v), y1: y0, x2: X(v), y2: y1, stroke: "#ece7dc" }, s); S("line", { x1: x0, y1: Y(v), x2: x1, y2: Y(v), stroke: "#ece7dc" }, s);
        if (v % 2 === 0) { S("text", { x: X(v), y: y0 + 15, "font-size": 11, "text-anchor": "middle", fill: C.testo }, s, v);
          S("text", { x: x0 - 6, y: Y(v) + 4, "font-size": 11, "text-anchor": "end", fill: C.testo }, s, v); }
      }
      S("line", { x1: x0, y1: y0, x2: x1, y2: y0, stroke: C.testo, "stroke-width": 1.3 }, s); S("line", { x1: x0, y1: y0, x2: x0, y2: y1, stroke: C.testo, "stroke-width": 1.3 }, s);
      const st = S3stat(P);
      /* quadranti */
      S("line", { x1: X(st.mx), y1: y1, x2: X(st.mx), y2: y0, stroke: C.viola, "stroke-width": 1.2, "stroke-dasharray": "5 4" }, s);
      S("line", { x1: x0, y1: Y(st.my), x2: x1, y2: Y(st.my), stroke: C.viola, "stroke-width": 1.2, "stroke-dasharray": "5 4" }, s);
      [[1, 1, "+"], [-1, 1, "−"], [-1, -1, "+"], [1, -1, "−"]].forEach(([a, b, t]) => S("text", { x: a > 0 ? x1 - 12 : x0 + 12, y: b > 0 ? y1 + 18 : y0 - 8, "font-size": 18, "text-anchor": "middle", fill: C.viola, "font-weight": 700 }, s, t));
      if (tutto && isFinite(st.m)) { /* retta di regressione nel riquadro */
        const pts = []; [0, XM].forEach(x => { const y = st.m * x + st.q; if (y >= 0 && y <= YM) pts.push([x, y]); });
        if (Math.abs(st.m) > 1e-9) [0, YM].forEach(y => { const x = (y - st.q) / st.m; if (x >= 0 && x <= XM) pts.push([x, y]); });
        if (pts.length >= 2) { pts.sort((a, b) => a[0] - b[0]); S("line", { x1: X(pts[0][0]), y1: Y(pts[0][1]), x2: X(pts[pts.length - 1][0]), y2: Y(pts[pts.length - 1][1]), stroke: C.arancio, "stroke-width": 2.4 }, s); }
      }
      P.forEach((p, i) => {
        const pr = (p[0] - st.mx) * (p[1] - st.my), col = pr > 1e-9 ? C.blu : pr < -1e-9 ? C.rosso : C.grigio;
        const c = S("circle", { cx: X(p[0]), cy: Y(p[1]), r: i === selez ? 9 : 7.5, fill: pr > 1e-9 ? C.bluc : pr < -1e-9 ? "#f6d5d5" : "#e8e8e8", stroke: col, "stroke-width": i === selez ? 3 : 2, tabindex: 0, class: "s3-punto",
          role: "button", "aria-label": `punto ${i + 1}, x ${S3n(p[0], 1)}, y ${S3n(p[1], 1)}. Si sposta con le frecce.` }, s);
        c.addEventListener("pointerdown", e => { drag = i; selez = i; s.setPointerCapture(e.pointerId); e.preventDefault(); });
        c.addEventListener("keydown", e => { const d = { ArrowLeft: [-0.5, 0], ArrowRight: [0.5, 0], ArrowUp: [0, 0.5], ArrowDown: [0, -0.5] }[e.key];
          if (!d) return; e.preventDefault(); P[i] = [Math.max(0, Math.min(XM, p[0] + d[0])), Math.max(0, Math.min(YM, p[1] + d[1]))]; selez = i; disegna();
          const nuovo = s.querySelectorAll(".s3-punto")[i]; if (nuovo) nuovo.focus(); });
      });
      S("path", { d: `M${X(st.mx) - 6} ${Y(st.my) - 6} l12 12 M${X(st.mx) - 6} ${Y(st.my) + 6} l12 -12`, stroke: C.rosso, "stroke-width": 2.6 }, s);
      S("text", { x: X(st.mx) + 9, y: Y(st.my) + 17, "font-size": 13, fill: C.rosso, "font-weight": 700 }, s, "G");
      let t = `Baricentro G(${S3n(st.mx)}; ${S3n(st.my)}). Covarianza σ<sub>xy</sub> ≈ <b>${S3n(st.c)}</b>: ` +
        (st.c > 0.05 ? "positiva, i punti stanno soprattutto nei quadranti con il più (in blu)." : st.c < -0.05 ? "negativa, i punti stanno soprattutto nei quadranti con il meno (in rosso)." : "quasi zero, nessuna tendenza lineare.");
      if (tutto) t += isFinite(st.m) ? ` Retta di regressione <i>y</i> = ${S3n(st.m)}<i>x</i> ${st.q < 0 ? "−" : "+"} ${S3n(Math.abs(st.q))}; <i>r</i> ≈ <b>${S3n(st.r, 3)}</b>, <i>r</i><sup>2</sup> ≈ ${S3n(st.r * st.r, 3)}.` : " Le x sono tutte uguali: la retta di regressione non esiste.";
      lett.innerHTML = t + (stampa ? "" : " Trascina i punti (o selezionali e usa le frecce).");
    }
    disegna();
  };

  /* S3-3 ─ La somma dei quadrati dei residui al variare della retta */
  ANIM.residuiS3 = function (el, stampa) {
    let m = 0.2, q = 6;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const cm = S3cur(com, "m", 0, 1, 0.05, m, v => S3n(v), v => { m = v; disegna(); });
    const cq = S3cur(com, "q", 1, 7, 0.1, q, v => S3n(v, 1), v => { q = v; disegna(); });
    bottone(com, "retta dei minimi quadrati", () => { m = 0.5; q = 4; cm.set(m); cq.set(q); disegna(); });
    const W = 460, H_ = 320, x0 = 40, y0 = 290, x1 = 446, y1 = 14, XM = 12, YMIN = 2, YM = 12;
    const X = v => x0 + v / XM * (x1 - x0), Y = v => y0 - (v - YMIN) / (YM - YMIN) * (y0 - y1), k = (y0 - y1) / (YM - YMIN);
    function disegna() {
      box.innerHTML = ""; const s = svg(box, W, H_); s.style.maxWidth = "460px"; s.style.margin = "0 auto"; s.style.display = "block"; s.setAttribute("data-d", "anim-residuiS3");
      for (let v = 0; v <= XM; v++) { S("line", { x1: X(v), y1: y0, x2: X(v), y2: y1, stroke: "#ece7dc" }, s); if (v % 2 === 0) S("text", { x: X(v), y: y0 + 15, "font-size": 11, "text-anchor": "middle", fill: C.testo }, s, v); }
      for (let v = YMIN; v <= YM; v++) { S("line", { x1: x0, y1: Y(v), x2: x1, y2: Y(v), stroke: "#ece7dc" }, s); if (v % 2 === 0) S("text", { x: x0 - 6, y: Y(v) + 4, "font-size": 11, "text-anchor": "end", fill: C.testo }, s, v); }
      S("line", { x1: x0, y1: y0, x2: x1, y2: y0, stroke: C.testo, "stroke-width": 1.3 }, s); S("line", { x1: x0, y1: y0, x2: x0, y2: y1, stroke: C.testo, "stroke-width": 1.3 }, s);
      let Q = 0;
      /* tutto ciò che dipende dalla retta resta dentro il riquadro del grafico */
      const clip = S("clipPath", { id: "s3clipRes" }, S("defs", {}, s)); S("rect", { x: x0, y: y1, width: x1 - x0, height: y0 - y1 }, clip);
      const gr = S("g", { "clip-path": "url(#s3clipRes)" }, s);
      S3ORE.forEach(([x, y]) => { const e = y - (m * x + q); Q += e * e; const lato = Math.abs(e) * k;
        S("rect", { x: X(x), y: Math.min(Y(y), Y(m * x + q)), width: lato, height: lato, fill: C.verdec, stroke: C.verde, "stroke-width": 0.8, opacity: 0.75 }, gr);
        S("line", { x1: X(x), y1: Y(y), x2: X(x), y2: Y(m * x + q), stroke: C.verde, "stroke-width": 1.8 }, gr); });
      S("line", { x1: X(0), y1: Y(q), x2: X(XM), y2: Y(m * XM + q), stroke: C.arancio, "stroke-width": 2.4 }, gr);
      S3ORE.forEach(([x, y]) => S("circle", { cx: X(x), cy: Y(y), r: 5, fill: C.bluc, stroke: C.blu, "stroke-width": 1.8 }, s));
      const minimo = Math.abs(m - 0.5) < 1e-9 && Math.abs(q - 4) < 1e-9;
      lett.innerHTML = `Retta <i>y</i> = ${S3n(m)}<i>x</i> + ${S3n(q, 1)}. Somma dei quadrati dei residui (area verde) <b>Q = ${S3n(Q)}</b>. ` +
        (minimo ? "È la retta dei minimi quadrati: nessun'altra retta dà un valore più piccolo di 6." : "Muovi i cursori per rendere Q più piccola possibile.");
    }
    disegna();
  };
  /* ==== FINE CAPITOLO S3 ==== */
                                                                /* ==== CAPITOLO 28 ==== */
  /* helper propri del capitolo 28 (prefisso C28): numeri con la virgola e il meno tipografico, frazioni, angoli in π */
  const C28n = (v, d) => { const k = Math.pow(10, d === undefined ? 3 : d); let r = Math.round(v * k) / k; if (Object.is(r, -0)) r = 0; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  const C28fr = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
  const C28mcd = (a, b) => (b ? C28mcd(b, a % b) : Math.abs(a));
  /* angolo in gradi interi → radianti come frazione di π (html), se il grado è multiplo di 15; altrimenti null */
  function C28pi(g) {
    if (g === 0) return "0";
    const s = g < 0 ? "−" : ""; g = Math.abs(g);
    const m = C28mcd(g, 180), n = g / m, d = 180 / m;
    const num = (n === 1 ? "" : n) + "π";
    return s + (d === 1 ? num : C28fr(num, d));
  }
  const C28pit = (g) => { if (g === 0) return "0"; const s = g < 0 ? "−" : ""; g = Math.abs(g); const m = C28mcd(g, 180), n = g / m, d = 180 / m; return s + (n === 1 ? "" : n) + "π" + (d === 1 ? "" : "/" + d); };
  function C28range(com, et, min, max, step, val, cb, fmt) {
    const l = H("label", {}, com, et + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, fmt ? fmt(+val) : C28n(+val));
    r.addEventListener("input", () => { o.innerHTML = fmt ? fmt(+r.value) : C28n(+r.value); cb(+r.value); });
    return r;
  }
  function C28txt(par, x, y, t, col, size, anchor, it) {
    return S("text", { x, y, "font-size": size || 13, "font-family": "serif", "font-weight": 700, "font-style": it ? "italic" : "normal", "text-anchor": anchor || "middle", fill: col || C.testo, stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, par, t);
  }
  /* circonferenza goniometrica: centro (cx, cy), raggio R pixel; restituisce la funzione P(x, y) → pixel */
  function C28circ(g, cx, cy, R, ext) {
    const e = ext || 1.3;
    S("line", { x1: cx - e * R, y1: cy, x2: cx + e * R, y2: cy, stroke: C.testo, "stroke-width": 1.2 }, g);
    S("line", { x1: cx, y1: cy + e * R, x2: cx, y2: cy - e * R, stroke: C.testo, "stroke-width": 1.2 }, g);
    S("circle", { cx, cy, r: R, fill: "none", stroke: C.testo, "stroke-width": 1.6 }, g);
    C28txt(g, cx + e * R - 4, cy - 7, "x", C.testo, 12, "middle", true);
    C28txt(g, cx + 9, cy - e * R + 10, "y", C.testo, 12, "middle", true);
    return (x, y) => [cx + x * R, cy - y * R];
  }
  function C28arco(g, P, a0, a1, r, col) {
    let d = "", n = Math.max(6, Math.ceil(Math.abs(a1 - a0) * 16));
    for (let k = 0; k <= n; k++) { const t = a0 + (a1 - a0) * k / n, p = P(r * Math.cos(t), r * Math.sin(t)); d += (k ? " L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }
    S("path", { d, fill: "none", stroke: col, "stroke-width": 1.8 }, g);
  }
  function C28pt(g, p, col, nome, dx, dy) {
    S("circle", { cx: p[0], cy: p[1], r: 4.2, fill: col, stroke: "#fff", "stroke-width": 1.2 }, g);
    if (nome) C28txt(g, p[0] + (dx === undefined ? 8 : dx), p[1] + (dy === undefined ? -7 : dy), nome, col, 13);
  }
  /* assi di un grafico: x da x0 a x1 (radianti), y da y0 a y1; tacche ogni π/2 */
  function C28assi(g, X, Y, x0, x1, y0, y1, ty) {
    S("line", { x1: X(x0), y1: Y(0), x2: X(x1) + 6, y2: Y(0), stroke: C.testo, "stroke-width": 1.2 }, g);
    S("line", { x1: X(0), y1: Y(y0), x2: X(0), y2: Y(y1) - 6, stroke: C.testo, "stroke-width": 1.2 }, g);
    for (let k = Math.ceil(x0 / (Math.PI / 2)); k * Math.PI / 2 <= x1 + 1e-9; k++) {
      if (!k) continue;
      const x = X(k * Math.PI / 2);
      S("line", { x1: x, y1: Y(0) - 3, x2: x, y2: Y(0) + 3, stroke: C.testo }, g);
      S("text", { x, y: Y(0) + 14, "font-size": 10, "text-anchor": "middle", fill: "#5a5448", "font-family": "serif" }, g, C28pit(k * 90));
    }
    for (const v of ty || [-1, 1]) {
      S("line", { x1: X(0) - 3, y1: Y(v), x2: X(0) + 3, y2: Y(v), stroke: C.testo }, g);
      S("text", { x: X(0) - 5, y: Y(v) + 3.5, "font-size": 10, "text-anchor": "end", fill: "#5a5448", "font-family": "serif" }, g, C28n(v, 2));
    }
    C28txt(g, X(x1) + 2, Y(0) - 8, "x", C.testo, 12, "middle", true);
  }
  function C28curva(g, X, Y, f, a, b, col, w, tratt, y0, y1, salti) {
    let pts = [], n = 400;
    const fine = () => { if (pts.length > 1) S("polyline", { points: pts.join(" "), fill: "none", stroke: col, "stroke-width": w || 2.4, "stroke-dasharray": tratt ? "6 4" : "none", "stroke-linejoin": "round" }, g); pts = []; };
    let prima = null;
    for (let k = 0; k <= n; k++) {
      const t = a + (b - a) * k / n, v = f(t);
      if (salti && prima !== null && salti.some(s => prima < s && s <= t)) fine();
      prima = t;
      if (!isFinite(v) || v < y0 - 0.5 || v > y1 + 0.5) { fine(); continue; }
      pts.push(`${X(t).toFixed(1)},${Y(v).toFixed(1)}`);
    }
    fine();
  }
  const C28quad = g => { g = ((g % 360) + 360) % 360; return g % 90 === 0 ? "su un asse" : ["nel I quadrante", "nel II quadrante", "nel III quadrante", "nel IV quadrante"][Math.floor(g / 90)]; };

  /* 28-1 ─ Gradi e radianti: l'arco di un angolo al centro si «srotola» su una retta graduata in raggi */
  ANIM.radiante28 = function (el, stampa) {
    let g = 120;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const W = 640, Hh = 230, R = 70, cx = 100, cy = 115;
    const s = svg(box, W, Hh); s.style.maxWidth = "640px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-radiante28");
    if (!stampa) { const com = H("div", { class: "comandi" }, el); C28range(com, "angolo α =", 0, 360, 15, g, v => { g = v; disegna(); }, v => v + "°"); }
    function disegna() {
      s.innerHTML = "";
      const a = g * Math.PI / 180;
      S("circle", { cx, cy, r: R, fill: "none", stroke: C.grigio, "stroke-width": 1.4 }, s);
      S("line", { x1: cx, y1: cy, x2: cx + R, y2: cy, stroke: C.blu, "stroke-width": 2.4 }, s);
      S("line", { x1: cx, y1: cy, x2: cx + R * Math.cos(a), y2: cy - R * Math.sin(a), stroke: C.blu, "stroke-width": 2.4 }, s);
      let d = "";
      for (let k = 0; k <= 80; k++) { const t = a * k / 80; d += (k ? " L" : "M") + (cx + R * Math.cos(t)).toFixed(1) + " " + (cy - R * Math.sin(t)).toFixed(1); }
      if (g > 0) S("path", { d, fill: "none", stroke: C.rosso, "stroke-width": 4 }, s);
      C28txt(s, cx + R / 2, cy + 16, "r", C.blu, 13, "middle", true);
      /* retta graduata in raggi */
      const x0 = 215, u = 62, yy = 150;
      S("line", { x1: x0, y1: yy, x2: x0 + 6.6 * u, y2: yy, stroke: C.testo, "stroke-width": 1.3 }, s);
      for (let k = 0; k <= 6; k++) {
        S("line", { x1: x0 + k * u, y1: yy - 5, x2: x0 + k * u, y2: yy + 5, stroke: C.testo, "stroke-width": 1.2 }, s);
        S("text", { x: x0 + k * u, y: yy + 20, "font-size": 12, "text-anchor": "middle", "font-family": "serif", fill: C.testo }, s, k === 0 ? "0" : k + "r");
      }
      const xp = x0 + Math.PI * u, x2p = x0 + 2 * Math.PI * u;
      S("line", { x1: xp, y1: yy - 12, x2: xp, y2: yy + 12, stroke: C.verde, "stroke-width": 1.6, "stroke-dasharray": "3 3" }, s);
      C28txt(s, xp, yy - 18, "πr", C.verde, 12);
      S("line", { x1: x2p, y1: yy - 12, x2: x2p, y2: yy + 12, stroke: C.verde, "stroke-width": 1.6, "stroke-dasharray": "3 3" }, s);
      C28txt(s, x2p, yy - 18, "2πr", C.verde, 12);
      if (g > 0) S("line", { x1: x0, y1: yy, x2: x0 + a * u, y2: yy, stroke: C.rosso, "stroke-width": 5, "stroke-linecap": "round" }, s);
      C28txt(s, x0 + 3.3 * u, 40, "l'arco rosso, srotolato, misura α raggi", C.testo, 13);
      const frz = C28pi(g);
      lett.innerHTML = `α = ${g}° = ${frz}${g % 180 === 0 && g ? "" : (g ? " ≈ " + C28n(a, 3) : "")}. L'arco rosso è lungo ${g ? (frz === "π" ? "π" : frz) + " volte il raggio, cioè circa " + C28n(a, 2) + " raggi" : "0"}: la misura in radianti dice quanti raggi sono contenuti nell'arco. Un giro intero contiene 2π ≈ 6,28 raggi.`;
    }
    disegna();
  };

  /* 28-2 ─ Il punto che gira: il punto P percorre la circonferenza goniometrica e intanto traccia sinusoide e cosinusoide */
  ANIM.circgon28 = function (el, stampa) {
    let g = stampa ? 135 : 60, timer = null;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const W = 700, Hh = 250, R = 80, cx = 110, cy = 125;
    const s = svg(box, W, Hh); s.style.maxWidth = "700px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-circgon28");
    let rng;
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      rng = C28range(com, "α =", 0, 360, 1, g, v => { g = v; disegna(); }, v => v + "°");
      bottone(com, "Avvia / ferma", () => {
        if (timer) { cancelAnimationFrame(timer); timer = null; return; }
        let t0 = null, g0 = g >= 360 ? 0 : g;
        const passo = t => { if (!el.isConnected) return; if (t0 === null) t0 = t; g = Math.min(360, g0 + (t - t0) / 25); rng.value = Math.round(g); rng.dispatchEvent(new Event("input")); if (g < 360) timer = requestAnimationFrame(passo); else timer = null; };
        timer = requestAnimationFrame(passo);
      });
    }
    const gx0 = 250, ux = 68, X = x => gx0 + x * ux, Y = y => cy - y * R;
    function disegna() {
      s.innerHTML = "";
      const a = g * Math.PI / 180, P = C28circ(s, cx, cy, R, 1.25);
      C28assi(s, X, Y, 0, 2 * Math.PI + 0.25, -1.2, 1.2, [-1, 1]);
      C28curva(s, X, Y, Math.sin, 0, 2 * Math.PI, "#e7c9c9", 1.6, false, -2, 2);
      C28curva(s, X, Y, Math.cos, 0, 2 * Math.PI, "#c9d4ea", 1.6, false, -2, 2);
      if (a > 0) { C28curva(s, X, Y, Math.sin, 0, a, C.rosso, 2.6, false, -2, 2); C28curva(s, X, Y, Math.cos, 0, a, C.blu, 2.6, false, -2, 2); }
      const p = P(Math.cos(a), Math.sin(a)), q = P(Math.cos(a), 0), o = P(0, 0);
      S("line", { x1: o[0], y1: o[1], x2: p[0], y2: p[1], stroke: C.testo, "stroke-width": 1.4 }, s);
      S("line", { x1: q[0], y1: q[1], x2: p[0], y2: p[1], stroke: C.rosso, "stroke-width": 3 }, s);
      S("line", { x1: o[0], y1: o[1], x2: q[0], y2: q[1], stroke: C.blu, "stroke-width": 3 }, s);
      if (a > 0) C28arco(s, P, 0, a, 0.25, C.testo);
      S("line", { x1: p[0], y1: p[1], x2: X(a), y2: Y(Math.sin(a)), stroke: C.rosso, "stroke-width": 1, "stroke-dasharray": "3 3" }, s);
      C28pt(s, p, C.testo, "P"); C28pt(s, [X(a), Y(Math.sin(a))], C.rosso); C28pt(s, [X(a), Y(Math.cos(a))], C.blu);
      const sn = Math.sin(a), cs = Math.cos(a);
      lett.innerHTML = `α = ${g}°${g % 15 === 0 ? " = " + C28pi(g) : ""} ≈ ${C28n(a, 3)}, ${C28quad(g)}. P(cos α; sin α) con cos α ≈ <span class="c2">${C28n(cs, 3)}</span> e sin α ≈ <span class="c1">${C28n(sn, 3)}</span>. ` +
        `L'ordinata di P (segmento rosso) diventa l'altezza della sinusoide rossa, l'ascissa (segmento blu) quella della cosinusoide blu, nel punto di ascissa α.`;
    }
    disegna();
  };

  /* 28-3 ─ La tangente sulla retta x = 1: il punto T e il grafico con gli asintoti */
  ANIM.tangente28 = function (el, stampa) {
    let g = 50;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const W = 700, Hh = 290, R = 62, cx = 95, cy = 145;
    const s = svg(box, W, Hh); s.style.maxWidth = "700px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-tangente28");
    if (!stampa) { const com = H("div", { class: "comandi" }, el); C28range(com, "α =", -80, 260, 2, g, v => { g = v; disegna(); }, v => C28n(v, 0) + "°"); }
    const gx0 = 330, ux = 62, uy = 28, X = x => gx0 + x * ux, Y = y => cy - y * uy;
    function disegna() {
      s.innerHTML = "";
      const a = g * Math.PI / 180, P = C28circ(s, cx, cy, R, 1.35);
      const lx = P(1, 0)[0];
      S("line", { x1: lx, y1: 12, x2: lx, y2: Hh - 12, stroke: C.grigio, "stroke-width": 1.3, "stroke-dasharray": "5 4" }, s);
      C28txt(s, lx + 6, 24, "x = 1", C.grigio, 11, "start");
      C28assi(s, X, Y, -Math.PI / 2 - 0.3, 3 * Math.PI / 2 + 0.25, -4.6, 4.6, [-4, -2, 2, 4]);
      for (const z of [-Math.PI / 2, Math.PI / 2, 3 * Math.PI / 2]) S("line", { x1: X(z), y1: 10, x2: X(z), y2: Hh - 10, stroke: C.grigio, "stroke-width": 1.2, "stroke-dasharray": "5 4" }, s);
      C28curva(s, X, Y, Math.tan, -Math.PI / 2 + 0.001, 3 * Math.PI / 2 - 0.001, C.verde, 2.4, false, -5, 5, [Math.PI / 2]);
      const p = P(Math.cos(a), Math.sin(a)), o = P(0, 0);
      const esiste = Math.abs(Math.cos(a)) > 1e-9, t = Math.tan(a);
      if (a !== 0) C28arco(s, P, 0, a, 0.25, C.testo);
      S("line", { x1: o[0], y1: o[1], x2: p[0], y2: p[1], stroke: C.testo, "stroke-width": 1.6 }, s);
      if (esiste && Math.abs(t) < 2.2) {
        const T = P(1, t);
        S("line", { x1: o[0], y1: o[1], x2: T[0], y2: T[1], stroke: C.testo, "stroke-width": 1, "stroke-dasharray": Math.cos(a) < 0 ? "4 3" : "none" }, s);
        S("line", { x1: lx, y1: o[1], x2: lx, y2: T[1], stroke: C.verde, "stroke-width": 3.2 }, s);
        C28pt(s, T, C.verde, "T");
      }
      C28pt(s, p, C.testo, "P");
      if (esiste && Math.abs(t) <= 4.6) C28pt(s, [X(a), Y(t)], C.verde);
      lett.innerHTML = !esiste ? `α = ${g}°: il coseno è 0, la retta OP è l'asse y, parallela alla retta x = 1, e la tangente non esiste. Nel grafico c'è un asintoto verticale.` :
        `α = ${g}°${g % 15 === 0 ? " = " + C28pi(g) : ""}, ${C28quad(g)}: tan α ≈ <span class="c3">${C28n(t, 3)}</span>. ` +
        (Math.abs(t) >= 2.2 ? "Il punto T è fuori dalla figura: quando α si avvicina a 90° (o a −90°, 270°) la tangente diventa grande quanto si vuole in valore assoluto. " : "T(1; tan α) è il punto in cui la retta OP incontra la retta x = 1. ") +
        `Gli angoli α e α + 180° hanno la stessa tangente: il periodo è π.`;
    }
    disegna();
  };

  /* 28-4 ─ Gli angoli associati: P e il punto P′ di un angolo associato, con il triangolo trasformato */
  ANIM.associati28 = function (el, stampa) {
    const forme = [
      ["−α", a => -a, (x, y) => [x, -y], "sin(−α) = −sin α, cos(−α) = cos α", "simmetria rispetto all'asse x"],
      ["π − α", a => Math.PI - a, (x, y) => [-x, y], "sin(π − α) = sin α, cos(π − α) = −cos α", "simmetria rispetto all'asse y"],
      ["π + α", a => Math.PI + a, (x, y) => [-x, -y], "sin(π + α) = −sin α, cos(π + α) = −cos α", "simmetria rispetto all'origine"],
      ["2π − α", a => 2 * Math.PI - a, (x, y) => [x, -y], "sin(2π − α) = −sin α, cos(2π − α) = cos α", "stesso punto di −α"],
      ["π/2 − α", a => Math.PI / 2 - a, (x, y) => [y, x], "sin(π/2 − α) = cos α, cos(π/2 − α) = sin α", "simmetria rispetto alla bisettrice y = x"],
      ["π/2 + α", a => Math.PI / 2 + a, (x, y) => [-y, x], "sin(π/2 + α) = cos α, cos(π/2 + α) = −sin α", "rotazione di 90° attorno a O"],
      ["3π/2 − α", a => 3 * Math.PI / 2 - a, (x, y) => [-y, -x], "sin(3π/2 − α) = −cos α, cos(3π/2 − α) = −sin α", "simmetria rispetto alla bisettrice y = −x"],
      ["3π/2 + α", a => 3 * Math.PI / 2 + a, (x, y) => [y, -x], "sin(3π/2 + α) = −cos α, cos(3π/2 + α) = sin α", "rotazione di 270° attorno a O"]];
    let g = 35, kf = 1;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const W = 340, Hh = 300, R = 105, cx = 170, cy = 150;
    const s = svg(box, W, Hh); s.style.maxWidth = "380px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-associati28");
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C28range(com, "α =", 0, 360, 5, g, v => { g = v; disegna(); }, v => v + "°");
      const sc = H("div", { class: "comandi" }, el);
      forme.forEach((f, k) => { const b = bottone(sc, f[0], () => { kf = k; disegna(); [...sc.children].forEach((c, j) => c.classList.toggle("secondario", j !== kf)); }, k !== kf); });
    }
    function disegna() {
      s.innerHTML = "";
      const a = g * Math.PI / 180, f = forme[kf], a2 = f[1](a), P = C28circ(s, cx, cy, R, 1.35);
      const x = Math.cos(a), y = Math.sin(a), [x2, y2] = f[2](x, y);
      if (kf === 4) S("line", { x1: P(-1.3, -1.3)[0], y1: P(-1.3, -1.3)[1], x2: P(1.3, 1.3)[0], y2: P(1.3, 1.3)[1], stroke: C.grigio, "stroke-dasharray": "5 4" }, s);
      if (kf === 6) S("line", { x1: P(-1.3, 1.3)[0], y1: P(-1.3, 1.3)[1], x2: P(1.3, -1.3)[0], y2: P(1.3, -1.3)[1], stroke: C.grigio, "stroke-dasharray": "5 4" }, s);
      const o = P(0, 0), p = P(x, y), q = P(x, 0), p2 = P(x2, y2), [qx, qy] = f[2](x, 0), q2 = P(qx, qy);
      S("line", { x1: o[0], y1: o[1], x2: q[0], y2: q[1], stroke: C.blu, "stroke-width": 3 }, s);
      S("line", { x1: q[0], y1: q[1], x2: p[0], y2: p[1], stroke: C.rosso, "stroke-width": 3 }, s);
      S("line", { x1: o[0], y1: o[1], x2: q2[0], y2: q2[1], stroke: C.blu, "stroke-width": 3, "stroke-dasharray": "6 3" }, s);
      S("line", { x1: q2[0], y1: q2[1], x2: p2[0], y2: p2[1], stroke: C.rosso, "stroke-width": 3, "stroke-dasharray": "6 3" }, s);
      S("line", { x1: o[0], y1: o[1], x2: p[0], y2: p[1], stroke: C.testo, "stroke-width": 1.6 }, s);
      S("line", { x1: o[0], y1: o[1], x2: p2[0], y2: p2[1], stroke: C.testo, "stroke-width": 1.6 }, s);
      if (a > 0) C28arco(s, P, 0, a, 0.2, C.rosso);
      C28arco(s, P, 0, a2, 0.34, C.blu);
      C28pt(s, p, C.testo, "P"); C28pt(s, p2, C.blu, "P′");
      const n2 = v => C28n(v, 3);
      lett.innerHTML = `α = ${g}°, associato ${f[0]} (${f[4]}). Il punto P′ ha coordinate (${n2(x2)}; ${n2(y2)}), cioè cos(${f[0]}) ≈ ${n2(Math.cos(a2))} e sin(${f[0]}) ≈ ${n2(Math.sin(a2))}; ` +
        `cos α ≈ ${n2(x)}, sin α ≈ ${n2(y)}. Formule: ${f[3]}. I cateti tratteggiati del triangolo trasformato sono le immagini dei cateti di OQP, con gli stessi colori.`;
    }
    disegna();
  };

  /* 28-5 ─ La funzione sinusoidale y = A sin(ωx + φ) + k con i quattro cursori */
  ANIM.sinusoide28 = function (el, stampa) {
    let A = 2, w = 2, kf = -2, k = 1;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const W = 700, Hh = 270, x0 = -Math.PI / 2, x1 = 2 * Math.PI + 0.3, ux = 82, uy = 30;
    const s = svg(box, W, Hh); s.style.maxWidth = "700px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-sinusoide28");
    const X = x => 30 + (x - x0) * ux, Y = y => 135 - y * uy;
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C28range(com, "<i>A</i> =", -3, 3, 0.5, A, v => { A = v === 0 ? 0.5 : v; disegna(); }, v => C28n(v === 0 ? 0.5 : v, 1));
      C28range(com, "ω =", 0.5, 4, 0.5, w, v => { w = v; disegna(); }, v => C28n(v, 1));
      C28range(com, "φ =", -6, 6, 1, kf, v => { kf = v; disegna(); }, v => C28pi(v * 30));
      C28range(com, "<i>k</i> =", -2, 2, 0.5, k, v => { k = v; disegna(); }, v => C28n(v, 1));
    }
    function disegna() {
      s.innerHTML = "";
      const ph = kf * Math.PI / 6;
      C28assi(s, X, Y, x0, x1, -4.2, 4.2, [-4, -3, -2, -1, 1, 2, 3, 4]);
      C28curva(s, X, Y, Math.sin, x0, x1, C.grigio, 1.6, true, -5, 5);
      S("line", { x1: X(x0), y1: Y(k), x2: X(x1), y2: Y(k), stroke: C.grigio, "stroke-width": 1, "stroke-dasharray": "3 3" }, s);
      C28curva(s, X, Y, x => A * Math.sin(w * x + ph) + k, x0, x1, C.rosso, 2.6, false, -5, 5);
      const T = 2 * Math.PI / w, sf = -ph / w;
      const sfh = Math.abs(sf) < 1e-9 ? "0 (nessuno sfasamento)" : `${C28n(sf, 3)} (${sf > 0 ? "a destra" : "a sinistra"})`;
      const arg = `${w === 1 ? "" : C28n(w, 1)}<i>x</i>` + (kf ? ` ${ph < 0 ? "−" : "+"} ${C28pi(Math.abs(kf) * 30)}` : "");
      const par = kf ? `<span class="gp gt"><span class="gpL"></span><span class="gpC">${arg}</span><span class="gpR"></span></span>` : ` ${arg}`;   /* revisione: sin 3x senza parentesi */
      lett.innerHTML = `<i>y</i> = ${A === 1 ? "" : A === -1 ? "−" : C28n(A, 1) + " "}sin${par}`   /* revisione: «y = sin …», non «y = 1 sin …» */ + `` + (k ? ` ${k < 0 ? "−" : "+"} ${C28n(Math.abs(k), 1)}` : "") + `. ` +
        `Ampiezza |<i>A</i>| = ${C28n(Math.abs(A), 1)}, periodo 2π/ω ≈ ${C28n(T, 3)}, sfasamento −φ/ω ≈ ${sfh}, linea centrale <i>y</i> = ${C28n(k, 1)}, massimo ${C28n(k + Math.abs(A), 1)} e minimo ${C28n(k - Math.abs(A), 1)}. In grigio tratteggiato la sinusoide <i>y</i> = sin <i>x</i>.`;
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 28 ==== */
  /* ==== CAPITOLO 29 ==== */
  /* strumenti comuni delle animazioni del cap. 29 (formule goniometriche) */
  const C29n = (v, d) => { const k = Math.pow(10, d === undefined ? 3 : d); const r = Math.round(v * k) / k; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  const C29fr = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
  const C29tx = (s, x, y, t, col, an, sz) => S("text", { x, y, "font-size": sz || 14, "font-weight": 700, "text-anchor": an || "middle", fill: col || C.testo, "font-family": "serif", stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, s, t);
  const C29pt = (s, x, y, col, r) => S("circle", { cx: x, cy: y, r: r || 5, fill: col, stroke: "#fff", "stroke-width": 1.3 }, s);
  function C29range(com, et, min, max, step, val, cb, fmt) {
    const l = H("label", {}, com, et + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, fmt ? fmt(val) : C29n(val));
    r.addEventListener("input", () => { o.innerHTML = fmt ? fmt(+r.value) : C29n(+r.value); cb(+r.value); });
    return r;
  }
  const C29gr = g => `${String(g).replace("-", "−")}°`;
  const C29rad = t => `<span class="c13-rq"><span class="c13-rs"></span><span class="c13-rv">${t}</span></span>`;
  /* a sin x + b cos x con i segni e senza il coefficiente 1 */
  const C29lin = (a, b) => {
    const term = (c, f, primo) => { if (Math.abs(c) < 1e-12) return ""; const ab = Math.abs(c); const k = Math.abs(ab - 1) < 1e-12 ? "" : C29n(ab, 2) + " ";
      return (c < 0 ? (primo ? "−" : " − ") : (primo ? "" : " + ")) + k + f + " <i>x</i>"; };
    const p = term(a, "sin", true); return (p + term(b, "cos", !p)) || "0";
  };
  /* assi con la griglia: X(x), Y(y) */
  function C29assi(s, W, Hh, cx, cy, ux, uy, opz) {
    opz = opz || {};
    const X = x => cx + x * ux, Y = y => cy - y * uy;
    S("line", { x1: 0, y1: cy, x2: W, y2: cy, stroke: C.testo, "stroke-width": 1.2 }, s);
    S("line", { x1: cx, y1: 0, x2: cx, y2: Hh, stroke: C.testo, "stroke-width": 1.2 }, s);
    S("text", { x: W - 8, y: cy - 6, "font-size": 13, "font-style": "italic", "text-anchor": "end", fill: C.testo, "font-family": "serif" }, s, opz.nx || "x");
    S("text", { x: cx + 6, y: 12, "font-size": 13, "font-style": "italic", fill: C.testo, "font-family": "serif" }, s, opz.ny || "y");
    return { X, Y };
  }
  function C29curva(s, P, f, x0, x1, Hh, attr, n) {
    let d = "", su = false; n = n || 500;
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0) * i / n, y = f(x), px = P.X(x), py = P.Y(y);
      if (!isFinite(py) || py < -20 || py > Hh + 20) { su = false; continue; }
      d += (su ? " L" : " M") + px.toFixed(1) + " " + py.toFixed(1); su = true;
    }
    return S("path", Object.assign({ d, fill: "none", stroke: C.rosso, "stroke-width": 2.4 }, attr || {}), s);
  }
  /* tacche dell'asse x nei multipli di π/2 */
  function C29tacchePi(s, P, x0, x1, cy) {
    const nomi = { "-2": "−π", "-1": "−π/2", "1": "π/2", "2": "π", "3": "3π/2", "4": "2π", "5": "5π/2", "6": "3π" };
    for (let k = Math.ceil(x0 / (Math.PI / 2)); k * Math.PI / 2 <= x1; k++) if (k) {
      const x = P.X(k * Math.PI / 2);
      S("line", { x1: x, y1: cy - 3, x2: x, y2: cy + 3, stroke: C.testo }, s);
      if (nomi[k]) S("text", { x, y: cy + 15, "font-size": 10, "text-anchor": "middle", fill: C.grigio, "font-family": "serif" }, s, nomi[k]);
    }
  }
  /* arco di angolo (angoli in radianti, verso antiorario) */
  function C29arco(s, cx, cy, r, a0, a1, col, sw) {
    const n = Math.max(6, Math.ceil(Math.abs(a1 - a0) * 16)); let d = "";
    for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; d += (i ? " L" : "M") + (cx + r * Math.cos(a)).toFixed(1) + " " + (cy - r * Math.sin(a)).toFixed(1); }
    return S("path", { d, fill: "none", stroke: col || C.testo, "stroke-width": sw || 1.5 }, s);
  }

  /* 1 ─ La dimostrazione della formula di sottrazione del coseno, passo passo, con α e β variabili */
  ANIM.cosdiff29 = function (el, stampa) {
    let ag = 120, bg = 45, passo = stampa ? 4 : 1;
    const PASSI = [
      "I punti P e Q sono associati agli angoli α e β; R è associato ad α − β, A(1; 0) all'angolo 0.",
      "L'angolo da OQ a OP e l'angolo da OA a OR misurano tutti e due α − β, quindi gli angoli al centro QOP e AOR sono congruenti.",
      "Ad angoli al centro congruenti corrispondono corde congruenti, quindi <span class=\"seg\">PQ</span> = <span class=\"seg\">AR</span>.",
      "Si calcolano i quadrati delle due corde con la formula della distanza e si confrontano, e ne segue la formula."];
    const box = H("div", {}, el), lista = H("ol", { class: "passaggi c29-passi" }, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    function disegna() {
      box.innerHTML = ""; const W = 400, Hh = 330, s = svg(box, W, Hh); s.style.maxWidth = "420px"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-cosdiff29");
      const R = 120, cx = 190, cy = 165, P = C29assi(s, W, Hh, cx, cy, R, R);
      S("circle", { cx, cy, r: R, fill: "none", stroke: C.testo, "stroke-width": 1.4 }, s);
      const a = ag * Math.PI / 180, b = bg * Math.PI / 180, d = a - b;
      const A = [P.X(Math.cos(a)), P.Y(Math.sin(a))], B = [P.X(Math.cos(b)), P.Y(Math.sin(b))], Cc = [P.X(Math.cos(d)), P.Y(Math.sin(d))], D = [P.X(1), P.Y(0)];
      [A, B, Cc, D].forEach(q => S("line", { x1: cx, y1: cy, x2: q[0], y2: q[1], stroke: C.grigio, "stroke-width": 1 }, s));
      if (passo >= 2) {
        let a0 = b, a1 = a; if (a1 < a0) a1 += 2 * Math.PI;
        C29arco(s, cx, cy, 28, a0, a1, C.viola, 2);
        let c1 = d; while (c1 < 0) c1 += 2 * Math.PI;
        C29arco(s, cx, cy, 40, 0, c1, C.viola, 2);
      }
      if (passo >= 3) {
        S("line", { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: C.arancio, "stroke-width": 2.6 }, s);
        S("line", { x1: D[0], y1: D[1], x2: Cc[0], y2: Cc[1], stroke: C.arancio, "stroke-width": 2.6 }, s);
      }
      C29pt(s, A[0], A[1], C.rosso); C29pt(s, B[0], B[1], C.rosso); C29pt(s, Cc[0], Cc[1], C.blu); C29pt(s, D[0], D[1], C.blu);
      const et = (q, t, col) => { const dx = q[0] - cx, dy = q[1] - cy, L = Math.hypot(dx, dy) || 1; const vic = Math.abs(dy) < 14 || Math.abs(dx) < 14; C29tx(s, q[0] + dx / L * 16 + (vic ? 10 : 0), q[1] + dy / L * 16 + 5 + (vic ? 14 : 0), t, col); };
      et(A, "P", C.rosso); et(B, "Q", C.rosso); et(Cc, "R", C.blu); et(D, "A", C.blu);
      [...lista.children].forEach((li, k) => { li.style.opacity = k < passo ? 1 : 0.35; li.style.fontWeight = k === passo - 1 ? 700 : 400; });
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      const AB2 = (ca - cb) ** 2 + (sa - sb) ** 2, DC2 = (Math.cos(d) - 1) ** 2 + Math.sin(d) ** 2;
      lett.innerHTML = `α = ${C29gr(ag)}, β = ${C29gr(bg)}, α − β = ${C29gr(ag - bg)}.` + (passo >= 4 ?
        `<br><span class="seg">PQ</span><sup>2</sup> = ${C29n(AB2)} = 2 − 2(cos α cos β + sin α sin β), &ensp; <span class="seg">AR</span><sup>2</sup> = ${C29n(DC2)} = 2 − 2 cos(α − β).` +
        `<br>cos(α − β) = <b>${C29n(Math.cos(d))}</b> &ensp; e &ensp; cos α cos β + sin α sin β = <b>${C29n(ca * cb + sa * sb)}</b>, uguali per ogni α e β.` : "");
    }
    PASSI.forEach(t => H("li", {}, lista, t));
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C29range(com, "α =", 0, 360, 5, ag, v => { ag = v; disegna(); }, C29gr);
      C29range(com, "β =", 0, 360, 5, bg, v => { bg = v; disegna(); }, C29gr);
      bottone(com, "◀ passo precedente", () => { passo = Math.max(1, passo - 1); disegna(); }, true);
      bottone(com, "passo successivo ▶", () => { passo = Math.min(4, passo + 1); disegna(); });
    }
    disegna();
  };

  /* 2 ─ L'angolo fra due rette al variare dei coefficienti angolari */
  ANIM.angolorette29 = function (el, stampa) {
    let m1 = 3, m2 = 0.5;
    const box = H("div", {}, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    function disegna() {
      box.innerHTML = ""; const W = 380, Hh = 300, s = svg(box, W, Hh); s.style.maxWidth = "400px"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-angolorette29");
      const u = 40, cx = W / 2, cy = Hh / 2, P = C29assi(s, W, Hh, cx, cy, u, u);
      const retta = (m, col) => { const xs = [-5, 5]; S("line", { x1: P.X(xs[0]), y1: P.Y(m * xs[0]), x2: P.X(xs[1]), y2: P.Y(m * xs[1]), stroke: col, "stroke-width": 2.4 }, s); };
      retta(m1, C.blu); retta(m2, C.arancio);
      const a1 = Math.atan(m1), a2 = Math.atan(m2);
      const n1 = a1 < 0 ? a1 + Math.PI : a1, n2 = a2 < 0 ? a2 + Math.PI : a2;
      C29arco(s, cx, cy, 30, 0, n1, C.blu, 1.6); C29arco(s, cx, cy, 44, 0, n2, C.arancio, 1.6);
      let lo = Math.min(n1, n2), hi = Math.max(n1, n2), th = hi - lo;
      if (th > Math.PI / 2) { C29arco(s, cx, cy, 62, hi, lo + Math.PI, C.testo, 2.2); th = Math.PI - th; } else C29arco(s, cx, cy, 62, lo, hi, C.testo, 2.2);
      const lab = (m, t, col, dy) => { const x = 3 / Math.max(1, Math.abs(m)); C29tx(s, P.X(x) + 10, P.Y(m * x) + dy, t, col, "start"); };
      lab(m1, "r", C.blu, -4); lab(m2, "s", C.arancio, 16);
      const den = 1 + m1 * m2, mm = `<i>m</i><sub>1</sub>`, m_ = `<i>m</i><sub>2</sub>`;
      let t = `${mm} = ${C29n(m1, 2)}, &ensp; ${m_} = ${C29n(m2, 2)}. &ensp; `;
      if (Math.abs(m1 - m2) < 1e-9) t += "Le rette sono parallele: non formano un angolo.";
      else if (Math.abs(den) < 1e-9) t += `1 + ${mm}${m_} = 0, quindi le rette sono <b>perpendicolari</b>, θ = ${C29fr("π", "2")}.`;
      else { const tg = Math.abs((m1 - m2) / den), p2 = m2 < 0 ? `(${C29n(m2, 2)})` : C29n(m2, 2);
        t += `tan θ = <span class="gp gb"><span class="gpL"></span><span class="gpC">${C29fr(`${C29n(m1, 2)} − ${p2}`, `1 + ${C29n(m1, 2)} · ${p2}`)}</span><span class="gpR"></span></span> = ${C29n(tg)}, &ensp; θ ≈ <b>${C29n(th, 2)}</b> (circa ${C29n(th * 180 / Math.PI, 1)}°).`; }
      lett.innerHTML = t + "<br>L'arco nero indica l'angolo θ fra le due rette, il minore dei quattro angoli che formano; gli archi colorati sono gli angoli di inclinazione.";
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C29range(com, "<i>m</i><sub>1</sub> =", -4, 4, 0.25, m1, v => { m1 = v; disegna(); }, v => C29n(v, 2));
      C29range(com, "<i>m</i><sub>2</sub> =", -4, 4, 0.25, m2, v => { m2 = v; disegna(); }, v => C29n(v, 2));
    }
    disegna();
  };

  /* 3 ─ a sin x + b cos x e la sinusoide r sin(x + φ) */
  ANIM.aggiunto29 = function (el, stampa) {
    let a = 1, b = 1.5;
    const box = H("div", { class: "c29-due" }, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    function disegna() {
      box.innerHTML = "";
      const W = 420, Hh = 260, s = svg(box, W, Hh); s.style.maxWidth = "440px"; s.setAttribute("data-d", "anim-aggiunto29");
      const P = C29assi(s, W, Hh, 70, Hh / 2, 36, 30);
      C29tacchePi(s, P, -Math.PI / 2, 3 * Math.PI, Hh / 2);
      const r = Math.hypot(a, b), ph = Math.atan2(b, a);
      C29curva(s, P, x => a * Math.sin(x), -1.9, 9.6, Hh, { stroke: C.grigio, "stroke-width": 1.4, "stroke-dasharray": "5 4" });
      C29curva(s, P, x => b * Math.cos(x), -1.9, 9.6, Hh, { stroke: C.grigio, "stroke-width": 1.4, "stroke-dasharray": "2 3" });
      C29curva(s, P, x => a * Math.sin(x) + b * Math.cos(x), -1.9, 9.6, Hh, { stroke: C.rosso, "stroke-width": 4, opacity: 0.45 });
      C29curva(s, P, x => r * Math.sin(x + ph), -1.9, 9.6, Hh, { stroke: C.rosso, "stroke-width": 1.6 });
      const s2 = svg(box, 170, 170); s2.style.maxWidth = "180px"; s2.setAttribute("data-d", "anim-aggiunto29-cerchio");
      const k = 22, q = { X: x => 85 + x * k, Y: y => 85 - y * k };
      S("line", { x1: 0, y1: 85, x2: 170, y2: 85, stroke: C.testo }, s2); S("line", { x1: 85, y1: 0, x2: 85, y2: 170, stroke: C.testo }, s2);
      S("circle", { cx: 85, cy: 85, r: k, fill: "none", stroke: C.grigio }, s2);
      S("line", { x1: 85, y1: 85, x2: q.X(a), y2: q.Y(b), stroke: C.rosso, "stroke-width": 2.2 }, s2);
      C29arco(s2, 85, 85, 14, 0, ph < 0 ? ph + 2 * Math.PI : ph, C.testo, 1.4);
      C29pt(s2, q.X(a), q.Y(b), C.rosso, 4); C29tx(s2, q.X(a) + (a >= 0 ? 10 : -10), q.Y(b) - 6, "(a; b)", C.rosso, a >= 0 ? "start" : "end", 11);
      const fi = ph, fiTxt = C29n(fi, 2);
      const fiS = fi < 0 ? ` − ${C29n(-fi, 2)}` : ` + ${fiTxt}`;
      lett.innerHTML = `<i>y</i> = ${C29lin(a, b)} &emsp; <i>r</i> = ${C29rad("<i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>")} = <b>${C29n(r, 3)}</b>, &ensp; φ ≈ <b>${fiTxt}</b> &emsp; → &emsp; <i>y</i> = ${C29n(r, 3)} sin(<i>x</i>${fiS}).<br>` +
        `La curva rossa sottile è <i>r</i> sin(<i>x</i> + φ), quella spessa e chiara è <i>a</i> sin <i>x</i> + <i>b</i> cos <i>x</i>, e le due curve coincidono sempre. In grigio tratteggiato <i>a</i> sin <i>x</i>, in grigio punteggiato <i>b</i> cos <i>x</i>. Nel cerchio a destra il punto (<i>a</i>; <i>b</i>) a distanza <i>r</i> dall'origine forma l'angolo φ con l'asse <i>x</i>.`;
      if (Math.abs(a) < 1e-9 && Math.abs(b) < 1e-9) lett.innerHTML = "Con <i>a</i> = <i>b</i> = 0 la funzione è nulla, e il teorema richiede che <i>a</i> e <i>b</i> non siano entrambi nulli.";
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C29range(com, "<i>a</i> =", -3, 3, 0.5, a, v => { a = v; disegna(); }, v => C29n(v, 1));
      C29range(com, "<i>b</i> =", -3, 3, 0.5, b, v => { b = v; disegna(); }, v => C29n(v, 1));
    }
    disegna();
  };

  /* 4 ─ La somma di due onde e i battimenti */
  ANIM.battimenti29 = function (el, stampa) {
    let f1 = 10, f2 = 12;
    const box = H("div", {}, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    function disegna() {
      box.innerHTML = ""; const W = 520, Hh = 220, s = svg(box, W, Hh); s.style.maxWidth = "560px"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-battimenti29");
      const P = C29assi(s, W, Hh, 24, Hh / 2, 240, 45, { nx: "t (s)" });
      for (let k = 1; k <= 2; k += 0.5) { const x = P.X(k); S("line", { x1: x, y1: Hh / 2 - 3, x2: x, y2: Hh / 2 + 3, stroke: C.testo }, s); S("text", { x, y: Hh / 2 + 15, "font-size": 10, "text-anchor": "middle", fill: C.grigio, "font-family": "serif" }, s, C29n(k, 1)); }
      [2, -2].forEach(v => S("text", { x: 18, y: P.Y(v) + 4, "font-size": 10, "text-anchor": "end", fill: C.grigio, "font-family": "serif" }, s, C29n(v)));
      const inv = t => 2 * Math.cos(Math.PI * (f1 - f2) * t);
      C29curva(s, P, inv, 0, 2.05, Hh, { stroke: C.grigio, "stroke-width": 1.3, "stroke-dasharray": "5 4" }, 300);
      C29curva(s, P, t => -inv(t), 0, 2.05, Hh, { stroke: C.grigio, "stroke-width": 1.3, "stroke-dasharray": "5 4" }, 300);
      C29curva(s, P, t => Math.sin(2 * Math.PI * f1 * t) + Math.sin(2 * Math.PI * f2 * t), 0, 2.05, Hh, { stroke: C.rosso, "stroke-width": 1.5 }, 2400);
      const db = Math.abs(f1 - f2), fm = (f1 + f2) / 2;
      lett.innerHTML = `sin(2π · ${C29n(f1, 1)}<i>t</i>) + sin(2π · ${C29n(f2, 1)}<i>t</i>) = 2 cos(2π${Math.abs(f1 - f2) / 2 === 1 ? "" : " · " + C29n(Math.abs(f1 - f2) / 2, 2)}<i>t</i>) · sin(2π · ${C29n(fm, 2)}<i>t</i>)<br>` +
        (db === 0 ? "Le frequenze sono uguali, quindi l'onda ha ampiezza costante 2 e non ci sono battimenti." :
        `Onda di frequenza media <b>${C29n(fm, 2)} Hz</b>, con il volume massimo <b>${C29n(db, 1)}</b> ${db === 1 ? "volta" : "volte"} al secondo (|<i>f</i><sub>1</sub> − <i>f</i><sub>2</sub>|), e questi aumenti del volume sono i battimenti. Le curve grigie sono ±2 cos(π(<i>f</i><sub>1</sub> − <i>f</i><sub>2</sub>)<i>t</i>). Le frequenze sono basse per vedere bene le onde; con le note musicali, per esempio 440 Hz e 444 Hz, si sentono 4 battimenti al secondo.`);
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C29range(com, "<i>f</i><sub>1</sub> (Hz) =", 6, 16, 0.5, f1, v => { f1 = v; disegna(); }, v => C29n(v, 1));
      C29range(com, "<i>f</i><sub>2</sub> (Hz) =", 6, 16, 0.5, f2, v => { f2 = v; disegna(); }, v => C29n(v, 1));
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 29 ==== */
  /* ==== CAPITOLO 30 ==== */
  /* strumenti comuni delle animazioni del cap. 30 (equazioni e disequazioni goniometriche).
     Colori comuni ai cap. 28-31: seno rosso, coseno blu, tangente verde; circonferenza e assi neri, asintoti grigi tratteggiati. */
  const C30n = (v, d) => { const k = Math.pow(10, d === undefined ? 2 : d); let r = Math.round(v * k) / k; if (Object.is(r, -0)) r = 0; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  const C30fr = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
  const C30rad = n => `<span class="c13-rq"><span class="c13-rs"></span><span class="c13-rv">${n}</span></span>`;
  /* coefficiente davanti a una lettera: 1 → niente, −1 → −, altrimenti il numero */
  const C30co = (v, primo) => { const a = Math.abs(v), sg = v < 0 ? (primo ? "−" : " − ") : (primo ? "" : " + "); return sg + (Math.abs(a - 1) < 1e-12 ? "" : C30n(a)); };
  /* angolo in radianti: multiplo di π/12 scritto con π (frazione), altrimenti con due decimali */
  function C30ang(v) {
    const q = v / Math.PI * 12, r = Math.round(q);
    if (Math.abs(q - r) < 1e-7) {
      if (r === 0) return "0";
      const g = (a, b) => (b ? g(b, a % b) : a), m = g(Math.abs(r), 12), p = r / m, d = 12 / m;
      const num = (Math.abs(p) === 1 ? "" : Math.abs(p)) + "π";
      return (p < 0 ? "−" : "") + (d === 1 ? num : C30fr(num, d));
    }
    return C30n(v, 2);
  }
  /* angolo per le scritte SVG (testo semplice) */
  function C30angT(v) {
    const q = v / Math.PI * 12, r = Math.round(q);
    if (Math.abs(q - r) < 1e-7) {
      if (r === 0) return "0";
      const g = (a, b) => (b ? g(b, a % b) : a), m = g(Math.abs(r), 12), p = r / m, d = 12 / m;
      const num = (Math.abs(p) === 1 ? "" : Math.abs(p)) + "π";
      return (p < 0 ? "−" : "") + (d === 1 ? num : num + "/" + d);
    }
    return C30n(v, 2);
  }
  function C30range(com, et, min, max, step, val, cb) {
    const l = H("label", {}, com, et + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, C30n(val));
    r.addEventListener("input", () => { o.textContent = C30n(+r.value); cb(+r.value); });
    return r;
  }
  function C30scelta(com, voci, val, cb) {
    const box = H("div", { class: "c30-scelta", role: "group" }, com);
    const bb = voci.map(([v, t]) => { const b = H("button", { type: "button", class: v === val ? "" : "secondario", "aria-pressed": v === val ? "true" : "false" }, box, t);
      b.addEventListener("click", () => { bb.forEach(x => { x.className = "secondario"; x.setAttribute("aria-pressed", "false"); }); b.className = ""; b.setAttribute("aria-pressed", "true"); cb(v); }); return b; });
    return box;
  }
  /* circonferenza goniometrica: centro (cx; cy), raggio r; restituisce la funzione delle coordinate */
  function C30circ(s, cx, cy, r, ax) {
    ax = ax || ["x", "y"];
    S("line", { x1: cx - r - 26, y1: cy, x2: cx + r + 26, y2: cy, stroke: C.testo, "stroke-width": 1.2 }, s);
    S("line", { x1: cx, y1: cy + r + 26, x2: cx, y2: cy - r - 26, stroke: C.testo, "stroke-width": 1.2 }, s);
    S("text", { x: cx + r + 22, y: cy - 7, "font-size": 14, "font-style": "italic", "font-family": "serif", fill: C.testo }, s, ax[0]);
    S("text", { x: cx + 7, y: cy - r - 16, "font-size": 14, "font-style": "italic", "font-family": "serif", fill: C.testo }, s, ax[1]);
    S("circle", { cx, cy, r, fill: "none", stroke: C.testo, "stroke-width": 1.5 }, s);
    return (x, y) => [cx + x * r, cy - y * r];
  }
  const C30pt = (s, p, col, vuoto) => S("circle", { cx: p[0], cy: p[1], r: 4.6, fill: vuoto ? "#fff" : col, stroke: col, "stroke-width": 1.8 }, s);
  const C30tx = (s, x, y, t, col, an, sz) => S("text", { x, y, "font-size": sz || 13, "font-weight": 700, "text-anchor": an || "middle", fill: col || C.testo, "font-family": "serif", stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, s, t);
  /* grafico: x da x0 a x1 (radianti), y da y0 a y1; tacche ogni π/2 */
  function C30graf(s, L, T, W, Hh, x0, x1, y0, y1) {
    const X = x => L + (x - x0) / (x1 - x0) * W, Y = y => T + (y1 - y) / (y1 - y0) * Hh;
    for (let k = Math.ceil(x0 / (Math.PI / 2)); k * Math.PI / 2 <= x1 + 1e-9; k++) {
      const x = X(k * Math.PI / 2);
      S("line", { x1: x, y1: T, x2: x, y2: T + Hh, stroke: "#eee7d8" }, s);
      if (k) S("text", { x, y: Y(0) + 15, "font-size": 11, "text-anchor": "middle", fill: "#5a5448" }, s, C30angT(k * Math.PI / 2));
    }
    S("line", { x1: L - 4, y1: Y(0), x2: L + W + 8, y2: Y(0), stroke: C.testo, "stroke-width": 1.2 }, s);
    S("line", { x1: X(0), y1: T + Hh + 4, x2: X(0), y2: T - 6, stroke: C.testo, "stroke-width": 1.2 }, s);
    S("text", { x: L + W + 6, y: Y(0) - 7, "font-size": 14, "font-style": "italic", "font-family": "serif", fill: C.testo }, s, "x");
    S("text", { x: X(0) + 6, y: T - 2, "font-size": 14, "font-style": "italic", "font-family": "serif", fill: C.testo }, s, "y");
    for (const v of [-1, 1]) if (v >= y0 && v <= y1) S("text", { x: X(0) - 5, y: Y(v) + 4, "font-size": 11, "text-anchor": "end", fill: "#5a5448" }, s, C30n(v));
    return { X, Y };
  }
  function C30curva(s, G, f, a, b, col, x0, x1, y0, y1) {
    let d = "", su = false;
    for (let i = 0; i <= 500; i++) {
      const x = a + (b - a) * i / 500, y = f(x);
      if (!isFinite(y) || y > y1 + 0.5 || y < y0 - 0.5) { su = false; continue; }
      d += (su ? " L" : " M") + G.X(x).toFixed(1) + " " + G.Y(y).toFixed(1); su = true;
    }
    return S("path", { d, fill: "none", stroke: col, "stroke-width": 2.4 }, s);
  }
  /* soluzioni di sin x = a, cos x = a, tan x = a in [0; 2π[ */
  function C30sol(f, a) {
    if (f === "sin") { if (Math.abs(a) > 1) return []; const al = Math.asin(a); const v = [al, Math.PI - al].map(t => (t + 2 * Math.PI) % (2 * Math.PI)); return [...new Set(v.map(t => +t.toFixed(10)))].sort((p, q) => p - q); }
    if (f === "cos") { if (Math.abs(a) > 1) return []; const be = Math.acos(a); const v = [be, 2 * Math.PI - be].map(t => t % (2 * Math.PI)); return [...new Set(v.map(t => +t.toFixed(10)))].sort((p, q) => p - q); }
    const g = Math.atan(a); return [(g + Math.PI) % Math.PI, (g + Math.PI) % Math.PI + Math.PI].sort((p, q) => p - q);
  }
  const C30COL = { sin: C.rosso, cos: C.blu, tan: C.verde };

  /* 1 ─ Le soluzioni di sin x = a, cos x = a, tan x = a sulla circonferenza goniometrica e sul grafico */
  ANIM.soluzioni30 = function (el, stampa) {
    let f = "sin", a = 0.5;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    let rng = null;
    function disegna() {
      box.innerHTML = "";
      const W = 640, Hh = 250, s = svg(box, W, Hh); s.style.maxWidth = "660px"; s.style.display = "block"; s.style.margin = "0 auto";
      s.setAttribute("data-d", "anim-soluzioni30");
      const col = C30COL[f];
      const P = C30circ(s, 120, 125, 78);
      const G = C30graf(s, 262, 30, 360, 190, -0.15, 2 * Math.PI + 0.15, f === "tan" ? -3 : -1.6, f === "tan" ? 3 : 1.6);
      const y0 = f === "tan" ? -3 : -1.6, y1 = -y0;
      /* retta sulla circonferenza */
      if (f === "sin") { const q = P(0, a); S("line", { x1: 20, y1: q[1], x2: 220, y2: q[1], stroke: col, "stroke-width": 1.8, "stroke-dasharray": "6 4" }, s); }
      else if (f === "cos") { const q = P(a, 0); S("line", { x1: q[0], y1: 25, x2: q[0], y2: 225, stroke: col, "stroke-width": 1.8, "stroke-dasharray": "6 4" }, s); }
      else {
        const t1 = P(1, 0); S("line", { x1: t1[0], y1: 20, x2: t1[0], y2: 230, stroke: C.grigio, "stroke-width": 1.2, "stroke-dasharray": "5 4" }, s);
        const k = 1.35 / Math.hypot(1, a), p1 = P(-k, -k * a), p2 = P(k, k * a);
        S("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: col, "stroke-width": 1.8, "stroke-dasharray": "6 4" }, s);
        const T = P(1, a); if (T[1] > 22 && T[1] < 228) { C30pt(s, T, col); C30tx(s, T[0] + 10, T[1] - 6, "T", col, "start"); }
      }
      /* grafico */
      if (f === "tan") for (const z of [Math.PI / 2, 3 * Math.PI / 2]) S("line", { x1: G.X(z), y1: 30, x2: G.X(z), y2: 220, stroke: C.grigio, "stroke-width": 1.2, "stroke-dasharray": "5 4" }, s);
      const fn = f === "sin" ? Math.sin : f === "cos" ? Math.cos : (x => Math.abs(Math.cos(x)) < 1e-6 ? NaN : Math.tan(x));
      C30curva(s, G, fn, -0.15, 2 * Math.PI + 0.15, col, 0, 0, y0, y1);
      if (a >= y0 && a <= y1) S("line", { x1: 258, y1: G.Y(a), x2: 630, y2: G.Y(a), stroke: C.arancio, "stroke-width": 1.8 }, s);
      const sol = C30sol(f, a);
      sol.forEach((t, j) => {
        const q = P(Math.cos(t), Math.sin(t)); C30pt(s, q, col); C30tx(s, q[0] + (Math.cos(t) >= 0 ? 12 : -12), q[1] - 8, j ? "P′" : "P", col, Math.cos(t) >= 0 ? "start" : "end");
        C30pt(s, [G.X(t), G.Y(a)], C.testo);
      });
      const nome = f === "tan" ? "tan" : f;
      formula.innerHTML = `${nome} <i>x</i> = ${C30n(a)}`;
      let txt;
      if (!sol.length) txt = `Il numero ${C30n(a)} non è compreso fra −1 e 1, quindi la retta non incontra la circonferenza goniometrica e il grafico non incontra la retta <i>y</i> = ${C30n(a)}. L'equazione è <b>impossibile</b>.`;
      else {
        const per = f === "tan" ? "<i>k</i>π" : "2<i>k</i>π";
        const rap = f === "tan" ? [sol[0]] : sol;
        txt = (sol.length === 1 ? `La retta è tangente alla circonferenza, quindi fra 0 e 2π c'è una sola soluzione, ${C30ang(sol[0])}. ` : `Le soluzioni fra 0 e 2π sono ${sol.map(C30ang).join(" e ")}. `) +
          `Tutte le soluzioni sono ${rap.map(t => "<i>x</i> = " + C30ang(t) + " + " + per).join(" ∨ ")}, <i>k</i> ∈ ℤ.`;
      }
      lett.innerHTML = txt;
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C30scelta(com, [["sin", "sin x = a"], ["cos", "cos x = a"], ["tan", "tan x = a"]], f, v => { f = v; if (f !== "tan" && Math.abs(a) > 1.5) a = 0.5; rng.max = f === "tan" ? 3 : 1.5; rng.min = f === "tan" ? -3 : -1.5; rng.value = a; rng.nextElementSibling.textContent = C30n(a); disegna(); });
      rng = C30range(com, "<i>a</i> =", -1.5, 1.5, 0.05, a, v => { a = v; disegna(); });
    }
    disegna();
  };

  /* 2 ─ Il metodo grafico delle equazioni lineari: la retta bX + aY = c e la circonferenza goniometrica */
  ANIM.lineare30 = function (el, stampa) {
    let a = Math.sqrt(3), b = -1, c = 1, aI = 1.73, bI = -1;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    function disegna() {
      box.innerHTML = "";
      const W = 360, Hh = 330, s = svg(box, W, Hh); s.style.maxWidth = "380px"; s.style.display = "block"; s.style.margin = "0 auto";
      s.setAttribute("data-d", "anim-lineare30");
      const r = 95, cx = 180, cy = 165, P = C30circ(s, cx, cy, r, ["X", "Y"]);
      /* retta b X + a Y = c: due punti lontani */
      const n = Math.hypot(a, b), d = Math.abs(c) / n;
      const ux = b / n, uy = a / n, px = c / n * ux, py = c / n * uy, L = 4;
      const p1 = P(px - L * uy, py + L * ux), p2 = P(px + L * uy, py - L * ux);
      const cp = S("clipPath", { id: "c30clipLin" }, S("defs", {}, s)); S("rect", { x: 4, y: 4, width: W - 8, height: Hh - 8 }, cp);
      S("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: C.arancio, "stroke-width": 2.2, "clip-path": "url(#c30clipLin)" }, s);
      const H0 = P(px, py); S("line", { x1: cx, y1: cy, x2: H0[0], y2: H0[1], stroke: C.grigio, "stroke-width": 1.2, "stroke-dasharray": "4 3" }, s);
      const pts = [];
      if (d <= 1 + 1e-9) {
        const h = Math.sqrt(Math.max(0, 1 - d * d)), s0 = c / n;
        for (const sg of (h < 1e-9 ? [1] : [1, -1])) { const X0 = s0 * ux + sg * h * (-uy), Y0 = s0 * uy + sg * h * ux; pts.push([X0, Y0]); }
      }
      pts.forEach(([X0, Y0], j) => { const q = P(X0, Y0); C30pt(s, q, C.rosso); C30tx(s, q[0] + (X0 >= 0 ? 12 : -12), q[1] - 8, j ? "B" : "A", C.rosso, X0 >= 0 ? "start" : "end"); });
      const t1 = aI ? C30co(aI, true) + " sin <i>x</i>" : "", t2 = bI ? C30co(bI, !aI) + " cos <i>x</i>" : "";
      const r1 = bI ? C30co(bI, true) + "<i>X</i>" : "", r2 = aI ? C30co(aI, !bI) + "<i>Y</i>" : "";
      formula.innerHTML = `${t1}${t2} = ${C30n(c)} &emsp; → &emsp; retta ${r1}${r2} = ${C30n(c)}`;
      const ang = pts.map(([X0, Y0]) => (Math.atan2(Y0, X0) + 2 * Math.PI) % (2 * Math.PI)).sort((p, q) => p - q);
      lett.innerHTML = `La distanza della retta dal centro O è ${C30n(d)} &emsp; (<i>c</i><sup>2</sup> = ${C30n(c * c)}, <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup> = ${C30n(a * a + b * b)}).<br>` +
        (d > 1 + 1e-9 ? "La distanza supera il raggio 1, quindi la retta non incontra la circonferenza e l'equazione è <b>impossibile</b>." :
          (pts.length === 1 ? `La retta è <b>tangente</b> e in un giro c'è una sola soluzione, <i>x</i> = ${C30ang(ang[0])} + 2<i>k</i>π.` :
            `La retta è <b>secante</b> e in un giro ci sono due soluzioni, ${ang.map(t => "<i>x</i> = " + C30ang(t) + " + 2<i>k</i>π").join(" ∨ ")}.`));
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C30range(com, "<i>a</i> =", -3, 3, 0.5, 1.5, v => { aI = v; a = v; if (a === 0 && b === 0) b = 1; disegna(); });
      C30range(com, "<i>b</i> =", -3, 3, 0.5, -1, v => { bI = v; b = v; if (a === 0 && b === 0) a = 1; disegna(); });
      C30range(com, "<i>c</i> =", -4, 4, 0.25, 1, v => { c = v; disegna(); });
      a = 1.5; aI = 1.5;
    }
    disegna();
  };

  /* 3 ─ Disequazioni elementari: l'arco sulla circonferenza goniometrica e gli intervalli sul grafico */
  ANIM.diseq30 = function (el, stampa) {
    let f = "sin", rel = ">", a = 0.5;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    function intervalli() {
      /* intervalli (aperti) delle soluzioni in [0; 2π] */
      const fn = f === "sin" ? Math.sin : Math.cos, out = []; let ini = null;
      const N = 2000;
      for (let i = 0; i <= N; i++) {
        const x = 2 * Math.PI * i / N, ok = rel === ">" ? fn(x) > a + 1e-12 : fn(x) < a - 1e-12;
        if (ok && ini === null) ini = x;
        if ((!ok || i === N) && ini !== null) { out.push([ini, ok && i === N ? 2 * Math.PI : x]); ini = null; }
      }
      return out;
    }
    function disegna() {
      box.innerHTML = "";
      const W = 640, Hh = 250, s = svg(box, W, Hh); s.style.maxWidth = "660px"; s.style.display = "block"; s.style.margin = "0 auto";
      s.setAttribute("data-d", "anim-diseq30");
      const col = C30COL[f];
      const P = C30circ(s, 120, 125, 78);
      const G = C30graf(s, 262, 30, 360, 190, -0.15, 2 * Math.PI + 0.15, -1.6, 1.6);
      if (f === "sin") { const q = P(0, a); S("line", { x1: 20, y1: q[1], x2: 220, y2: q[1], stroke: col, "stroke-width": 1.6, "stroke-dasharray": "6 4" }, s); }
      else { const q = P(a, 0); S("line", { x1: q[0], y1: 25, x2: q[0], y2: 225, stroke: col, "stroke-width": 1.6, "stroke-dasharray": "6 4" }, s); }
      C30curva(s, G, f === "sin" ? Math.sin : Math.cos, -0.15, 2 * Math.PI + 0.15, col, 0, 0, -1.6, 1.6);
      S("line", { x1: 258, y1: G.Y(a), x2: 630, y2: G.Y(a), stroke: C.arancio, "stroke-width": 1.6 }, s);
      const iv = intervalli();
      iv.forEach(([p, q]) => {
        let d = "";
        for (let i = 0; i <= 60; i++) { const t = p + (q - p) * i / 60, z = P(Math.cos(t), Math.sin(t)); d += (i ? " L" : "M") + z[0].toFixed(1) + " " + z[1].toFixed(1); }
        S("path", { d, fill: "none", stroke: C.verde, "stroke-width": 6, opacity: 0.85 }, s);
        S("line", { x1: G.X(p), y1: G.Y(0), x2: G.X(q), y2: G.Y(0), stroke: C.verde, "stroke-width": 6, opacity: 0.85 }, s);
      });
      const nome = f;
      formula.innerHTML = `${nome} <i>x</i> ${rel === ">" ? "&gt;" : "&lt;"} ${C30n(a)}`;
      /* scrittura delle soluzioni con un solo intervallo per periodo */
      let txt;
      if (!iv.length) txt = "Nessun punto della circonferenza soddisfa la disuguaglianza: la disequazione non ha soluzioni.";
      else if (iv.length === 1 && iv[0][0] < 1e-9 && iv[0][1] > 2 * Math.PI - 1e-9) txt = "Tutti i punti della circonferenza soddisfano la disuguaglianza: ogni <i>x</i> ∈ ℝ è soluzione" + (Math.abs(a) === 1 ? ", tranne un angolo per giro." : ".");
      else {
        let lo = iv[0][0], hi = iv[0][1];
        if (iv.length === 2) { lo = iv[1][0]; hi = iv[0][1] + 2 * Math.PI; }
        else if (iv[0][0] < 1e-9) { lo = 0; }
        const L = f === "sin" ? (rel === ">" ? Math.asin(a) : Math.PI - Math.asin(a)) : (rel === ">" ? -Math.acos(a) : Math.acos(a));
        const R = f === "sin" ? (rel === ">" ? Math.PI - Math.asin(a) : 2 * Math.PI + Math.asin(a)) : (rel === ">" ? Math.acos(a) : 2 * Math.PI - Math.acos(a));
        txt = `L'arco verde e gli intervalli verdi sull'asse <i>x</i> sono le soluzioni. In un periodo ${C30ang(L)} &lt; <i>x</i> &lt; ${C30ang(R)}; tutte le soluzioni sono ${C30ang(L)} + 2<i>k</i>π &lt; <i>x</i> &lt; ${C30ang(R)} + 2<i>k</i>π, <i>k</i> ∈ ℤ.`;
      }
      lett.innerHTML = txt;
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C30scelta(com, [["sin", "seno"], ["cos", "coseno"]], f, v => { f = v; disegna(); });
      C30scelta(com, [[">", "maggiore"], ["<", "minore"]], rel, v => { rel = v; disegna(); });
      C30range(com, "<i>a</i> =", -0.95, 0.95, 0.05, a, v => { a = v; disegna(); });
    }
    disegna();
  };

  /* 4 ─ Equazioni parametriche: la retta del fascio si sposta (o ruota) e taglia l'arco */
  ANIM.parametrica30 = function (el, stampa) {
    let es = 1, k = 1.2;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    let rng = null;
    function disegna() {
      box.innerHTML = "";
      const W = 380, Hh = 300, s = svg(box, W, Hh); s.style.maxWidth = "400px"; s.style.display = "block"; s.style.margin = "0 auto";
      s.setAttribute("data-d", "anim-parametrica30");
      const r = 80, cx = es === 1 ? 150 : 230, cy = es === 1 ? 170 : 180, P = C30circ(s, cx, cy, r, ["X", "Y"]);
      S("circle", { cx, cy, r, fill: "none", stroke: "#fff", "stroke-width": 2.2 }, s);
      S("circle", { cx, cy, r, fill: "none", stroke: C.grigio, "stroke-width": 1.2, "stroke-dasharray": "4 4" }, s);
      const a1 = 0, a2 = es === 1 ? Math.PI / 2 : Math.PI;
      let d = ""; for (let i = 0; i <= 60; i++) { const t = a1 + (a2 - a1) * i / 60, z = P(Math.cos(t), Math.sin(t)); d += (i ? " L" : "M") + z[0].toFixed(1) + " " + z[1].toFixed(1); }
      S("path", { d, fill: "none", stroke: C.blu, "stroke-width": 4 }, s);
      const cp = S("clipPath", { id: "c30clipPar" }, S("defs", {}, s)); S("rect", { x: 4, y: 4, width: W - 8, height: Hh - 8 }, cp);
      let sol = [];
      if (es === 1) {
        const p1 = P(k - 2, 2), p2 = P(k + 1, -1);
        S("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: C.arancio, "stroke-width": 2, "clip-path": "url(#c30clipPar)" }, s);
        /* soluzioni di sin x + cos x = k in [0; π/2]: √2 sin(x + π/4) = k */
        const q = k / Math.SQRT2;
        if (q <= 1 + 1e-9) { const al = Math.asin(Math.min(1, q)); for (const t of [al - Math.PI / 4, Math.PI - al - Math.PI / 4]) if (t > -1e-9 && t < Math.PI / 2 + 1e-9 && !sol.some(z => Math.abs(z - t) < 1e-7)) sol.push(t); }
        formula.innerHTML = `sin <i>x</i> + cos <i>x</i> = <i>k</i>, &ensp; 0 ≤ <i>x</i> ≤ ${C30fr("π", 2)} &emsp; → &emsp; <i>X</i> + <i>Y</i> = ${C30n(k)}`;
      } else {
        const C0 = P(-2, 0), p2 = P(1.8, k * 3.8);
        S("line", { x1: C0[0], y1: C0[1], x2: p2[0], y2: p2[1], stroke: C.arancio, "stroke-width": 2, "clip-path": "url(#c30clipPar)" }, s);
        C30pt(s, C0, C.rosso); C30tx(s, C0[0], C0[1] + 20, "C", C.rosso);
        /* sin x − k cos x = 2k in [0; π] */
        const n = Math.hypot(1, k), q = 2 * k / n, ph = Math.atan2(-k, 1);
        if (Math.abs(q) <= 1 + 1e-9) { const al = Math.asin(Math.max(-1, Math.min(1, q))); for (let t0 of [al - ph, Math.PI - al - ph]) { for (const t of [t0, t0 + 2 * Math.PI, t0 - 2 * Math.PI]) if (t > -1e-9 && t < Math.PI + 1e-9 && !sol.some(z => Math.abs(z - t) < 1e-7)) sol.push(t); } }
        formula.innerHTML = `sin <i>x</i> − <i>k</i> cos <i>x</i> = 2<i>k</i>, &ensp; 0 ≤ <i>x</i> ≤ π &emsp; → &emsp; <i>Y</i> = ${C30n(k)}(<i>X</i> + 2)`;
      }
      sol.sort((p, q) => p - q);
      sol.forEach(t => C30pt(s, P(Math.cos(t), Math.sin(t)), C.rosso));
      const coinc = sol.length === 1 && ((es === 1 && Math.abs(k - Math.SQRT2) < 1e-6) || (es === 2 && Math.abs(k - Math.sqrt(3) / 3) < 1e-6));
      lett.innerHTML = `Per <i>k</i> = ${C30n(k)} ` + (sol.length === 0 ? "la retta non incontra l'arco e non ci sono soluzioni." :
        (coinc ? `la retta è tangente all'arco e ci sono due soluzioni coincidenti, <i>x</i> = ${C30ang(sol[0])}.` :
          `${sol.length === 1 ? "c'è una soluzione" : "ci sono due soluzioni"}, ${sol.map(t => "<i>x</i> ≈ " + C30n(t, 2)).join(" e ")}.`)) +
        (es === 1 ? ` Le rette limite sono <i>k</i> = 1 (per gli estremi) e <i>k</i> = ${C30rad(2)} (tangente).` : ` Le rette limite sono <i>k</i> = 0 (per gli estremi) e <i>k</i> = ${C30fr(C30rad(3), 3)} ≈ 0,58 (tangente).`);
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C30scelta(com, [[1, "primo esempio"], [2, "secondo esempio"]], es, v => { es = v; k = es === 1 ? 1.2 : 0.3; rng.min = es === 1 ? 0 : -0.6; rng.max = es === 1 ? 2 : 1.2; rng.step = es === 1 ? 0.01 : 0.01; rng.value = k; rng.nextElementSibling.textContent = C30n(k); disegna(); });
      rng = C30range(com, "<i>k</i> =", 0, 2, 0.01, k, v => { k = v; if (es === 1 && Math.abs(k - 1.41) < 0.006) k = Math.SQRT2; if (es === 2 && Math.abs(k - 0.58) < 0.006) k = Math.sqrt(3) / 3; disegna(); });
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 30 ==== */
  /* ==== CAPITOLO 31 ==== */
  /* strumenti comuni delle animazioni del cap. 31 (trigonometria) */
  const C31n = (v, d) => { const k = Math.pow(10, d === undefined ? 2 : d); const r = Math.round(v * k) / k; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  const C31g = g => { let m = Math.round(g * 60); const gg = Math.floor(m / 60), pp = m - gg * 60; return gg + "°" + (pp ? " " + pp + "′" : ""); };
  const C31rad = g => g * Math.PI / 180;
  const C31tx = (s, x, y, t, col, an, sz, it) => S("text", { x, y, "font-size": sz || 15, "font-weight": it ? 400 : 700, "font-style": it ? "italic" : "normal", "text-anchor": an || "middle", fill: col || C.testo, "font-family": "serif", stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, s, t);
  const C31pt = (s, x, y, col, r) => S("circle", { cx: x, cy: y, r: r || 4, fill: col || C.testo }, s);
  function C31range(com, et, min, max, step, val, cb, fmt) {
    const l = H("label", {}, com, et + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, (fmt || C31n)(val));
    r.addEventListener("input", () => { o.textContent = (fmt || C31n)(+r.value); cb(+r.value); });
    return r;
  }
  /* archetto di un angolo con il vertice V, da direzione a1 a direzione a2 (radianti, coordinate dello schermo) */
  function C31arco(s, V, a1, a2, r, col, riemp) {
    const p1 = [V[0] + r * Math.cos(a1), V[1] - r * Math.sin(a1)], p2 = [V[0] + r * Math.cos(a2), V[1] - r * Math.sin(a2)];
    const grande = Math.abs(a2 - a1) > Math.PI ? 1 : 0;
    S("path", { d: `M${V[0]} ${V[1]} L${p1[0]} ${p1[1]} A${r} ${r} 0 ${grande} 0 ${p2[0]} ${p2[1]} Z`, fill: riemp || "none", "fill-opacity": 0.35, stroke: "none" }, s);
    S("path", { d: `M${p1[0]} ${p1[1]} A${r} ${r} 0 ${grande} 0 ${p2[0]} ${p2[1]}`, fill: "none", stroke: col, "stroke-width": 1.8 }, s);
  }
  function C31quadratino(s, V, u, v, l) {
    S("path", { d: `M${V[0] + u[0] * l} ${V[1] + u[1] * l} L${V[0] + (u[0] + v[0]) * l} ${V[1] + (u[1] + v[1]) * l} L${V[0] + v[0] * l} ${V[1] + v[1] * l}`, fill: "none", stroke: C.testo, "stroke-width": 1.4 }, s);
  }

  /* 1 ─ Risolvere un triangolo rettangolo: scegli i dati e muovi i cursori */
  ANIM.rettangolo31 = function (el, stampa) {
    let modo = 0, a = 10, be = 35, b = 6, c = 8;
    const box = H("div", {}, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    let com = null;
    function calcola() {
      if (modo === 0) { b = a * Math.sin(C31rad(be)); c = a * Math.cos(C31rad(be)); }
      else if (modo === 1) { a = Math.hypot(b, c); be = Math.atan2(b, c) * 180 / Math.PI; }
      else { a = b / Math.sin(C31rad(be)); c = b / Math.tan(C31rad(be)); }
    }
    function disegna() {
      calcola();
      box.innerHTML = ""; const W = 440, Hh = 300, s = svg(box, W, Hh); s.style.maxWidth = "460px"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-rettangolo31");
      const k = Math.min(300 / c, 230 / b), A = [100, 260], B = [100 + c * k, 260], Cc = [100, 260 - b * k];
      S("polygon", { points: `${A} ${B} ${Cc}`, fill: "#eef3fb", stroke: C.testo, "stroke-width": 2.2 }, s);
      C31quadratino(s, A, [1, 0], [0, -1], 12);
      C31arco(s, B, Math.PI, Math.PI - C31rad(be), 30, C.verde, C.verdec);
      C31arco(s, Cc, -Math.PI / 2, -Math.PI / 2 + C31rad(90 - be), 24, C.viola, C.violac);
      C31tx(s, A[0] - 12, A[1] + 16, "A"); C31tx(s, B[0] + 12, B[1] + 16, "B"); C31tx(s, Cc[0] - 12, Cc[1] - 6, "C");
      const dato = [modo === 0 ? "a" : null, modo !== 0 ? "b" : null, modo === 1 ? "c" : null];
      const colL = n => (dato.includes(n) ? C.blu : C.rosso);
      C31tx(s, (A[0] + B[0]) / 2, A[1] + 22, "c = " + C31n(c), colL("c"), "middle", 15);
      C31tx(s, A[0] - 8, (A[1] + Cc[1]) / 2, "b = " + C31n(b), colL("b"), "end", 15);
      C31tx(s, (B[0] + Cc[0]) / 2 + 16, (B[1] + Cc[1]) / 2 - 8, "a = " + C31n(a), colL("a"), "start", 15);
      C31tx(s, B[0] - 44, B[1] - 10, "β = " + C31g(be), modo === 1 ? C.rosso : C.blu, "end", 14);
      C31tx(s, Cc[0] + 8, Cc[1] + 52, "γ = " + C31g(90 - be), C.rosso, "start", 14);
      const r = [];
      if (modo === 0) {
        r.push(`γ = 90° − β = ${C31g(90 - be)}`);
        r.push(`<i>b</i> = <i>a</i> sin β = ${C31n(a)} · sin ${C31g(be)} ≈ <b>${C31n(b)}</b>`);
        r.push(`<i>c</i> = <i>a</i> cos β = ${C31n(a)} · cos ${C31g(be)} ≈ <b>${C31n(c)}</b>`);
      } else if (modo === 1) {
        r.push(`<i>a</i> = <span class="c13-rq"><span class="c13-rs"></span><span class="c13-rv"><i>b</i><sup>2</sup> + <i>c</i><sup>2</sup></span></span> ≈ <b>${C31n(a)}</b>`);
        r.push(`tan β = <span class="fr"><span><i>b</i></span><span><i>c</i></span></span> ≈ ${C31n(b / c, 4)}, &ensp; β ≈ <b>${C31g(be)}</b>`);
        r.push(`γ = 90° − β ≈ <b>${C31g(90 - be)}</b>`);
      } else {
        r.push(`γ = 90° − β = ${C31g(90 - be)}`);
        r.push(`<i>a</i> = <span class="fr"><span><i>b</i></span><span>sin β</span></span> = <span class="fr"><span>${C31n(b)}</span><span>sin ${C31g(be)}</span></span> ≈ <b>${C31n(a)}</b>`);
        r.push(`<i>c</i> = <span class="fr"><span><i>b</i></span><span>tan β</span></span> = <span class="fr"><span>${C31n(b)}</span><span>tan ${C31g(be)}</span></span> ≈ <b>${C31n(c)}</b>`);
      }
      lett.innerHTML = "Dati in blu, risultati in rosso.<br>" + r.join("<br>");
    }
    function comandi() {
      if (stampa) return;
      if (com) com.remove();
      com = H("div", { class: "comandi" }, el);
      const sel = H("select", { "aria-label": "dati noti" }, com);
      ["ipotenusa e angolo β", "due cateti", "cateto b e angolo opposto β"].forEach((t, k) => { const o = H("option", { value: k }, sel, t); if (k === modo) o.selected = true; });
      sel.addEventListener("change", () => { modo = +sel.value; if (modo === 1) { b = Math.round(b * 2) / 2; c = Math.round(c * 2) / 2; } if (modo === 2) b = Math.round(b * 2) / 2; comandi(); disegna(); });
      if (modo === 0) {
        C31range(com, "<i>a</i> =", 4, 12, 0.5, a, v => { a = v; disegna(); });
        C31range(com, "β =", 10, 80, 1, Math.round(be), v => { be = v; disegna(); }, v => v + "°");
      } else if (modo === 1) {
        C31range(com, "<i>b</i> =", 2, 10, 0.5, b, v => { b = v; disegna(); });
        C31range(com, "<i>c</i> =", 2, 10, 0.5, c, v => { c = v; disegna(); });
      } else {
        C31range(com, "<i>b</i> =", 2, 10, 0.5, b, v => { b = v; disegna(); });
        C31range(com, "β =", 10, 80, 1, Math.round(be), v => { be = v; disegna(); }, v => v + "°");
      }
      el.appendChild(lett);
    }
    comandi(); disegna();
  };

  /* 2 ─ Il teorema del coseno: il triangolo si deforma da acutangolo a ottusangolo */
  ANIM.coseno31 = function (el, stampa) {
    let al = 60; const b = 4, c = 5;
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    function disegna() {
      box.innerHTML = ""; const W = 440, Hh = 290, s = svg(box, W, Hh); s.style.maxWidth = "460px"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-coseno31");
      const u = 36, A = [180, 230], B = [180 + c * u, 230], Cc = [180 + b * u * Math.cos(C31rad(al)), 230 - b * u * Math.sin(C31rad(al))];
      const a2 = b * b + c * c - 2 * b * c * Math.cos(C31rad(al)), a = Math.sqrt(a2), termine = -2 * b * c * Math.cos(C31rad(al));
      S("line", { x1: 10, y1: 230, x2: W - 10, y2: 230, stroke: C.grigio, "stroke-dasharray": "4 4" }, s);
      S("polygon", { points: `${A} ${B} ${Cc}`, fill: "#eef3fb", stroke: C.testo, "stroke-width": 2.2 }, s);
      S("line", { x1: B[0], y1: B[1], x2: Cc[0], y2: Cc[1], stroke: C.rosso, "stroke-width": 3 }, s);
      C31arco(s, A, 0, C31rad(al), 26, C.blu, C.bluc);
      C31tx(s, A[0] - 12, A[1] + 18, "A"); C31tx(s, B[0] + 12, B[1] + 18, "B"); C31tx(s, Cc[0], Cc[1] - 10, "C");
      C31tx(s, A[0] + 38 * Math.cos(C31rad(al / 2)), A[1] - 38 * Math.sin(C31rad(al / 2)) + 5, "α", C.blu, "middle", 15);
      C31tx(s, (A[0] + B[0]) / 2, A[1] + 20, "c = 5", C.testo, "middle", 14);
      C31tx(s, (A[0] + Cc[0]) / 2 - 12, (A[1] + Cc[1]) / 2, "b = 4", C.testo, "end", 14);
      C31tx(s, (B[0] + Cc[0]) / 2 + 12, (B[1] + Cc[1]) / 2, "a ≈ " + C31n(a), C.rosso, "start", 14);
      /* barre: a² confrontato con b² + c² */
      const sc = 2.2, y0 = 262;
      S("rect", { x: 20, y: y0, width: (b * b + c * c) * sc, height: 9, fill: C.grigio }, s);
      S("rect", { x: 20, y: y0 + 12, width: a2 * sc, height: 9, fill: C.rosso }, s);
      C31tx(s, 24 + (b * b + c * c) * sc, y0 + 9, "b² + c² = 41", C.grigio, "start", 11);
      C31tx(s, 24 + a2 * sc, y0 + 21, "a² ≈ " + C31n(a2), C.rosso, "start", 11);
      const tipo = Math.abs(al - 90) < 1e-9 ? "rettangolo in A" : (al > 90 ? "ottusangolo (α è ottuso)" : (Math.acos((a2 + c * c - b * b) / (2 * a * c)) > Math.PI / 2 || Math.acos((a2 + b * b - c * c) / (2 * a * b)) > Math.PI / 2 ? "ottusangolo (l'angolo ottuso non è α)" : "acutangolo"));
      formula.innerHTML = `<i>a</i><sup>2</sup> = <i>b</i><sup>2</sup> + <i>c</i><sup>2</sup> <span style="color:${termine >= 0 ? C.verde : C.rosso}">− 2<i>bc</i> cos α</span>`;
      lett.innerHTML = `α = ${al}° &emsp; cos α ≈ ${C31n(Math.cos(C31rad(al)), 4)} &emsp; −2<i>bc</i> cos α = −40 · cos α ≈ <b style="color:${termine >= 0 ? C.verde : C.rosso}">${termine >= 0 ? "+" : ""}${C31n(termine)}</b><br>` +
        `<i>a</i><sup>2</sup> = 16 + 25 ${termine >= 0 ? "+" : "−"} ${C31n(Math.abs(termine))} ≈ ${C31n(a2)}, &ensp; <i>a</i> ≈ ${C31n(a)}. ` +
        (Math.abs(al - 90) < 1e-9 ? "Il termine è nullo e si ottiene il teorema di Pitagora." : (al < 90 ? "α è acuto, il termine è negativo e <i>a</i><sup>2</sup> &lt; <i>b</i><sup>2</sup> + <i>c</i><sup>2</sup>." : "α è ottuso, il termine è positivo e <i>a</i><sup>2</sup> &gt; <i>b</i><sup>2</sup> + <i>c</i><sup>2</sup>.")) + ` Il triangolo è ${tipo}.`;
    }
    if (!stampa) { const com = H("div", { class: "comandi" }, el); C31range(com, "α =", 10, 170, 1, al, v => { al = v; disegna(); }, v => v + "°"); }
    disegna();
  };

  /* 3 ─ Il caso ambiguo: la circonferenza di centro C e raggio a taglia il secondo lato dell'angolo in 0, 1 o 2 punti */
  ANIM.ambiguo31 = function (el, stampa) {
    let al = 40, a = 4; const b = 5;
    const box = H("div", {}, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    function disegna() {
      box.innerHTML = ""; const W = 460, Hh = 280, s = svg(box, W, Hh); s.style.maxWidth = "480px"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-ambiguo31");
      const u = 36, A = [al > 90 ? 270 : 60, 220], Cc = [A[0] + b * u * Math.cos(C31rad(al)), A[1] - b * u * Math.sin(C31rad(al))];
      const h = b * Math.sin(C31rad(al)), xc = b * Math.cos(C31rad(al));
      S("line", { x1: A[0], y1: A[1], x2: W - 8, y2: A[1], stroke: C.testo, "stroke-width": 2 }, s);
      S("line", { x1: 8, y1: A[1], x2: A[0], y2: A[1], stroke: C.grigio, "stroke-width": 1, "stroke-dasharray": "4 4" }, s);
      S("line", { x1: A[0], y1: A[1], x2: Cc[0], y2: Cc[1], stroke: C.testo, "stroke-width": 2.4 }, s);
      S("circle", { cx: Cc[0], cy: Cc[1], r: a * u, fill: "none", stroke: C.viola, "stroke-width": 1.4, "stroke-dasharray": "5 4" }, s);
      S("line", { x1: Cc[0], y1: Cc[1], x2: Cc[0], y2: A[1], stroke: C.grigio, "stroke-dasharray": "3 3" }, s);
      C31tx(s, Cc[0] + 6, (Cc[1] + A[1]) / 2, "h ≈ " + C31n(h), C.grigio, "start", 13);
      C31arco(s, A, 0, C31rad(al), 24, C.rosso, "#f6d5d5");
      C31tx(s, A[0] - 8, A[1] + 18, "A"); C31tx(s, Cc[0], Cc[1] - 10, "C"); C31pt(s, Cc[0], Cc[1]);
      /* intersezioni con la semiretta (t > 0): t² − 2 xc t + b² − a² = 0 */
      const D = xc * xc - (b * b - a * a), sol = [];
      if (D >= -1e-12) { const r = Math.sqrt(Math.max(D, 0)); [xc - r, xc + r].forEach(t => { if (t > 1e-9 && !sol.some(z => Math.abs(z - t) < 1e-9)) sol.push(t); }); }
      sol.forEach((t, k) => {
        const Bp = [A[0] + t * u, A[1]];
        S("line", { x1: Cc[0], y1: Cc[1], x2: Bp[0], y2: Bp[1], stroke: k ? C.blu : C.verde, "stroke-width": 2.6 }, s);
        C31pt(s, Bp[0], Bp[1], k ? C.blu : C.verde, 5);
        C31tx(s, Bp[0], Bp[1] + 20, sol.length > 1 ? "B" + (k ? "₂" : "₁") : "B", k ? C.blu : C.verde);
      });
      const n = sol.length;
      lett.innerHTML = `α = ${al}°, <i>b</i> = 5, <i>a</i> = ${C31n(a, 1)}, &ensp; <i>h</i> = <i>b</i> sin α ≈ ${C31n(h)}. &emsp; <b>${n === 0 ? "Nessun triangolo" : n === 1 ? "Un triangolo" : "Due triangoli"}</b>. ` +
        (al < 90 ? (a < h - 1e-9 ? "Il lato <i>a</i> è più corto della distanza <i>h</i>, quindi la circonferenza non raggiunge il secondo lato dell'angolo." :
          Math.abs(a - h) < 1e-9 ? "<i>a</i> = <i>h</i>, quindi la circonferenza tocca il secondo lato in un solo punto e il triangolo è rettangolo in B." :
          a < b ? "Si ha <i>h</i> &lt; <i>a</i> &lt; <i>b</i>, quindi due punti del secondo lato distano <i>a</i> da C." : "Si ha <i>a</i> ≥ <i>b</i>, quindi l'altra intersezione cade sul prolungamento del lato oltre A, oppure in A.")
          : (a <= b + 1e-9 ? "α non è acuto e <i>a</i> ≤ <i>b</i>, quindi nessun punto del secondo lato." : "α non è acuto e <i>a</i> &gt; <i>b</i>, quindi un solo punto."));
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C31range(com, "α =", 20, 150, 1, al, v => { al = v; disegna(); }, v => v + "°");
      C31range(com, "<i>a</i> =", 1, 9, 0.1, a, v => { a = v; disegna(); }, v => C31n(v, 1));
    }
    disegna();
  };

  /* 4 ─ L'altezza di una torre da due punti allineati con la base */
  ANIM.torre31 = function (el, stampa) {
    const hT = 40; let xB = 30, d = 40;
    const box = H("div", {}, el), lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    function disegna() {
      box.innerHTML = ""; const W = 470, Hh = 250, s = svg(box, W, Hh); s.style.maxWidth = "490px"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-torre31");
      const u = 3.1, Hx = W - 40, y0 = 215, X = x => Hx - x * u;
      const al = Math.atan(hT / (xB + d)) * 180 / Math.PI, be = Math.atan(hT / xB) * 180 / Math.PI;
      const alr = Math.round(al * 60) / 60, ber = Math.round(be * 60) / 60;
      const ta = Math.tan(C31rad(alr)), tb = Math.tan(C31rad(ber)), hc = d * ta * tb / (tb - ta);
      S("line", { x1: 0, y1: y0, x2: W, y2: y0, stroke: C.grigio, "stroke-width": 1.4 }, s);
      S("rect", { x: Hx, y: y0 - hT * u, width: 14, height: hT * u, fill: "#e4ddcd", stroke: C.testo, "stroke-width": 1.5 }, s);
      const Tt = [Hx, y0 - hT * u], A = [X(xB + d), y0], B = [X(xB), y0];
      S("line", { x1: A[0], y1: A[1], x2: Tt[0], y2: Tt[1], stroke: C.rosso, "stroke-width": 1.6, "stroke-dasharray": "5 4" }, s);
      S("line", { x1: B[0], y1: B[1], x2: Tt[0], y2: Tt[1], stroke: C.blu, "stroke-width": 1.6, "stroke-dasharray": "5 4" }, s);
      C31arco(s, A, 0, C31rad(al), 34, C.rosso, "#f6d5d5"); C31arco(s, B, 0, C31rad(be), 24, C.blu, C.bluc);
      C31pt(s, A[0], A[1], C.rosso); C31pt(s, B[0], B[1], C.blu);
      C31tx(s, A[0], A[1] + 20, "A", C.rosso); C31tx(s, B[0], B[1] + 20, "B", C.blu); C31tx(s, Hx + 7, y0 + 20, "H"); C31tx(s, Hx + 7, Tt[1] - 8, "T");
      C31tx(s, (A[0] + B[0]) / 2, y0 + 20, "d = " + d + " m", C.testo, "middle", 13);
      lett.innerHTML = `Angoli misurati, arrotondati al primo &ensp; α ≈ <b>${C31g(alr)}</b> da A, &ensp; β ≈ <b>${C31g(ber)}</b> da B, &ensp; <i>d</i> = <span class="seg">AB</span> = ${d} m.<br>` +
        `Altezza calcolata &ensp; <i>h</i> = <span class="fr"><span><i>d</i> tan α tan β</span><span>tan β − tan α</span></span> ≈ <b>${C31n(hc)} m</b> (la torre è alta ${hT} m; la piccola differenza dipende dagli angoli arrotondati).`;
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C31range(com, "distanza di B dalla torre =", 10, 60, 1, xB, v => { xB = v; disegna(); }, v => v + " m");
      C31range(com, "distanza AB =", 10, 60, 1, d, v => { d = v; disegna(); }, v => v + " m");
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 31 ==== */
  /* ==== CAPITOLO 32 ==== */
  /* strumenti comuni delle animazioni del cap. 32 (numeri complessi): z rosso, coniugato blu, somma e prodotto verdi, radici viola */
  const C32n = (v, d) => { const k = Math.pow(10, d === undefined ? 2 : d); let r = Math.round(v * k) / k; if (Object.is(r, -0)) r = 0; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  const C32i = "<i>i</i>";
  /* a + bi in html, con i numeri arrotondati */
  const C32z = (a, b, d) => {
    const ra = Math.round(a * 100) / 100, rb = Math.round(b * 100) / 100;
    if (Math.abs(rb) < 1e-9) return C32n(ra, d);
    const cb = Math.abs(Math.abs(rb) - 1) < 1e-9 ? "" : C32n(Math.abs(rb), d);
    if (Math.abs(ra) < 1e-9) return (rb < 0 ? "−" : "") + cb + C32i;
    return C32n(ra, d) + (rb < 0 ? " − " : " + ") + cb + C32i;
  };
  const C32fr = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
  /* angolo in gradi (multiplo di 15) → multiplo di π scritto con la frazione */
  const C32pi = g => {
    const mcd_ = (a, b) => (b ? mcd_(b, a % b) : a);
    const k = Math.round(g / 15); if (k === 0) return "0";
    const m = mcd_(Math.abs(k), 12), num = k / m, den = 12 / m;
    const nn = (num < 0 ? "−" : "") + (Math.abs(num) === 1 ? "" : Math.abs(num)) + "π";
    return den === 1 ? nn : (num < 0 ? "−" : "") + C32fr((Math.abs(num) === 1 ? "" : Math.abs(num)) + "π", den);
  };
  const C32tx = (s, x, y, t, col, an, sz, it) => S("text", { x, y, "font-size": sz || 14, "font-weight": 700, "font-style": it ? "italic" : "normal", "text-anchor": an || "middle", fill: col || C.testo, "font-family": "serif", stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, s, t);
  function C32range(com, et, min, max, step, val, cb, fmt) {
    const l = H("label", {}, com, et + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, fmt ? fmt(+val) : C32n(+val));
    r.addEventListener("input", () => { o.innerHTML = fmt ? fmt(+r.value) : C32n(+r.value); cb(+r.value); });
    return r;
  }
  /* piano di Gauss: quadrettatura, assi Re e Im, numeri; restituisce X(), Y() */
  function C32piano(s, W, Hh, u, opz) {
    opz = opz || {}; const cx = opz.cx === undefined ? W / 2 : opz.cx, cy = opz.cy === undefined ? Hh / 2 : opz.cy;
    const X = x => cx + x * u, Y = y => cy - y * u;
    if (opz.griglia !== false) {
      for (let k = Math.ceil(-cx / u); k <= (W - cx) / u; k++) S("line", { x1: X(k), y1: 0, x2: X(k), y2: Hh, stroke: "#ece6d8" }, s);
      for (let k = Math.ceil(-(Hh - cy) / u); k <= cy / u; k++) S("line", { x1: 0, y1: Y(k), x2: W, y2: Y(k), stroke: "#ece6d8" }, s);
    }
    S("line", { x1: 0, y1: cy, x2: W, y2: cy, stroke: C.testo, "stroke-width": 1.2 }, s);
    S("line", { x1: cx, y1: 0, x2: cx, y2: Hh, stroke: C.testo, "stroke-width": 1.2 }, s);
    S("text", { x: W - 6, y: cy - 6, "font-size": 13, "text-anchor": "end", fill: C.testo, "font-family": "serif" }, s, "Re");
    S("text", { x: cx + 6, y: 13, "font-size": 13, fill: C.testo, "font-family": "serif" }, s, "Im");
    if (opz.numeri !== false) {
      for (let k = Math.ceil(-cx / u) + 1; k < (W - cx) / u; k++) if (k) S("text", { x: X(k), y: cy + 13, "font-size": 10, "text-anchor": "middle", fill: C.grigio, "font-family": "serif" }, s, String(k).replace("-", "−"));
      for (let k = Math.ceil(-(Hh - cy) / u) + 1; k < cy / u; k++) if (k) {
        const t = S("text", { x: cx - 5, y: Y(k) + 4, "font-size": 10, "text-anchor": "end", fill: C.grigio, "font-family": "serif" }, s);
        t.textContent = (k < 0 ? "−" : "") + (Math.abs(k) === 1 ? "" : Math.abs(k)); S("tspan", { "font-style": "italic" }, t, "i");
      }
    }
    return { X, Y, cx, cy };
  }
  /* vettore con la punta */
  function C32vet(s, x1, y1, x2, y2, col, sw) {
    const L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return;
    const ux = (x2 - x1) / L, uy = (y2 - y1) / L, bx = x2 - 9 * ux, by = y2 - 9 * uy;
    S("line", { x1, y1, x2: bx, y2: by, stroke: col, "stroke-width": sw || 2.2 }, s);
    S("polygon", { points: `${x2},${y2} ${bx - 4.2 * uy},${by + 4.2 * ux} ${bx + 4.2 * uy},${by - 4.2 * ux}`, fill: col }, s);
  }
  function C32arco(s, cx, cy, r, a0, a1, col, sw) {
    const n = Math.max(6, Math.ceil(Math.abs(a1 - a0) * 16)); let d = "";
    for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; d += (i ? " L" : "M") + (cx + r * Math.cos(a)).toFixed(1) + " " + (cy - r * Math.sin(a)).toFixed(1); }
    return S("path", { d, fill: "none", stroke: col || C.testo, "stroke-width": sw || 1.5 }, s);
  }
  /* etichetta con l'indice: z₁ → z<tspan>1</tspan> */
  function C32nome(s, x, y, base, ind, col, an, bar) {
    const t = S("text", { x, y, "font-size": 15, "font-weight": 700, "font-style": "italic", "text-anchor": an || "start", fill: col, "font-family": "serif", stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, s);
    t.textContent = base; if (ind) S("tspan", { "font-size": "70%", dy: 4 }, t, ind);
    if (bar) { const w = 7.5, x0 = an === "end" ? x - (ind ? 14 : 8) : x + (base.startsWith("−") ? 8 : 0); S("line", { x1: x0, y1: y - 12, x2: x0 + w, y2: y - 12, stroke: col, "stroke-width": 1.2 }, s); }
    return t;
  }

  /* 1 ─ Il piano di Gauss: si trascina z; modulo, coniugato, opposto */
  ANIM.gauss32 = function (el, stampa) {
    let a = 3, b = 2; const vis = { con: true, opp: !!stampa };
    const com = H("div", { class: "comandi c32-anim-com" }, el);
    const box = H("div", {}, el), lett = H("div", { class: "lettura c32-lett", "aria-live": "polite" }, el);
    const cb1 = H("label", {}, com); const k1 = H("input", { type: "checkbox", checked: "" }, cb1); cb1.append(" coniugato");
    const cb2 = H("label", {}, com); const k2 = H("input", { type: "checkbox" }, cb2); if (vis.opp) k2.checked = true; cb2.append(" opposto");
    k1.addEventListener("change", () => { vis.con = k1.checked; disegna(); }); k2.addEventListener("change", () => { vis.opp = k2.checked; disegna(); });
    const ra = C32range(com, "Re(<i>z</i>)", -4, 4, 0.5, a, v => { a = v; disegna(); });
    const rb = C32range(com, "Im(<i>z</i>)", -3, 3, 0.5, b, v => { b = v; disegna(); });
    function disegna() {
      box.innerHTML = ""; const W = 460, Hh = 340, u = 46, s = svg(box, W, Hh); s.style.maxWidth = "520px"; s.style.margin = "0 auto"; s.style.display = "block"; s.style.touchAction = "none";
      const P = C32piano(s, W, Hh, u);
      S("line", { x1: P.X(a), y1: P.Y(b), x2: P.X(a), y2: P.Y(0), stroke: C.grigio, "stroke-dasharray": "5 4" }, s);
      S("line", { x1: P.X(a), y1: P.Y(b), x2: P.X(0), y2: P.Y(b), stroke: C.grigio, "stroke-dasharray": "5 4" }, s);
      if (vis.con) { C32vet(s, P.cx, P.cy, P.X(a), P.Y(-b), C.blu); S("circle", { cx: P.X(a), cy: P.Y(-b), r: 5, fill: C.blu, stroke: "#fff" }, s); C32nome(s, P.X(a) + 9, P.Y(-b) + (b > 0 ? 16 : -8), "z", "", C.blu, "start", true); }
      if (vis.opp) { C32vet(s, P.cx, P.cy, P.X(-a), P.Y(-b), C.verde); S("circle", { cx: P.X(-a), cy: P.Y(-b), r: 5, fill: C.verde, stroke: "#fff" }, s); C32nome(s, P.X(-a) - 9, P.Y(-b) + (b > 0 ? 16 : -8), "−z", "", C.verde, "end"); }
      C32vet(s, P.cx, P.cy, P.X(a), P.Y(b), C.rosso, 2.6);
      const m = S("circle", { cx: P.X(a), cy: P.Y(b), r: 8, fill: C.rosso, stroke: "#fff", "stroke-width": 2, style: "cursor:grab", tabindex: 0, "aria-label": "punto z: trascinalo" }, s);
      C32nome(s, P.X(a) + 11, P.Y(b) - 9, "z", "", C.rosso);
      const mod = Math.hypot(a, b);
      if (mod > 0.6) C32tx(s, P.X(a / 2) + (b >= 0 ? -14 : 14) * (a >= 0 ? 1 : -1), P.Y(b / 2) - 8, "|z| = " + C32n(mod), C.rosso, "middle", 12);
      let drag = false;
      const muovi = ev => {
        const r = s.getBoundingClientRect(), x = (ev.clientX - r.left) * W / r.width, y = (ev.clientY - r.top) * Hh / r.height;
        a = Math.max(-4, Math.min(4, Math.round((x - P.cx) / u * 2) / 2)); b = Math.max(-3, Math.min(3, Math.round((P.cy - y) / u * 2) / 2));
        ra.value = a; rb.value = b; ra.dispatchEvent(new Event("input")); rb.dispatchEvent(new Event("input"));
      };
      m.addEventListener("pointerdown", ev => { drag = true; s.setPointerCapture(ev.pointerId); });
      s.addEventListener("pointermove", ev => { if (drag) muovi(ev); });
      s.addEventListener("pointerup", () => { drag = false; });
      const q2 = a * a + b * b, rq = Math.sqrt(q2), esatto = Math.abs(rq * 100 - Math.round(rq * 100)) < 1e-9;   // (revisione) radice classica, = se il modulo è esatto
      lett.innerHTML = `<i>z</i> = ${C32z(a, b)} &emsp; |<i>z</i>| = ` + (Number.isInteger(rq) ? C32n(rq) : `<span class="c13-rq"><span class="c13-rs"></span><span class="c13-rv">${C32n(q2)}</span></span> ${esatto ? "=" : "≈"} ${C32n(mod)}`) +
        (vis.con ? ` &emsp; <span style="color:${C.blu}"><span class="c32-con"><i>z</i></span> = ${C32z(a, -b)}</span>` : "") +
        (vis.opp ? ` &emsp; <span style="color:${C.verde}">−<i>z</i> = ${C32z(-a, -b)}</span>` : "");
    }
    disegna();
  };

  /* 2 ─ Il prodotto: i moduli si moltiplicano, gli argomenti si sommano */
  ANIM.prodotto32 = function (el, stampa) {
    let r1 = 1.5, g1 = 30, r2 = 1.25, g2 = 60;
    const com = H("div", { class: "comandi c32-anim-com" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura c32-lett", "aria-live": "polite" }, el);
    C32range(com, "<i>r</i><sub>1</sub>", 0.5, 2, 0.25, r1, v => { r1 = v; disegna(); });
    C32range(com, "θ<sub>1</sub>", 0, 345, 15, g1, v => { g1 = v; disegna(); }, v => C32pi(v));
    C32range(com, "<i>r</i><sub>2</sub>", 0.5, 2, 0.25, r2, v => { r2 = v; disegna(); });
    C32range(com, "θ<sub>2</sub>", 0, 345, 15, g2, v => { g2 = v; disegna(); }, v => C32pi(v));
    function disegna() {
      box.innerHTML = ""; const W = 460, Hh = 380, u = 44, s = svg(box, W, Hh); s.style.maxWidth = "520px"; s.style.margin = "0 auto"; s.style.display = "block";
      const P = C32piano(s, W, Hh, u, { numeri: true });
      const t1 = g1 * Math.PI / 180, t2 = g2 * Math.PI / 180, r = r1 * r2, t = t1 + t2;
      C32arco(s, P.cx, P.cy, 30, 0, t1, C.rosso, 1.6); C32arco(s, P.cx, P.cy, 46, t1, t, C.blu, 1.6); C32arco(s, P.cx, P.cy, 20, 0, t2, C.blu, 1.2);
      C32vet(s, P.cx, P.cy, P.X(r1 * Math.cos(t1)), P.Y(r1 * Math.sin(t1)), C.rosso);
      C32vet(s, P.cx, P.cy, P.X(r2 * Math.cos(t2)), P.Y(r2 * Math.sin(t2)), C.blu);
      C32vet(s, P.cx, P.cy, P.X(r * Math.cos(t)), P.Y(r * Math.sin(t)), C.verde, 2.8);
      const lab = (rr, tt, base, ind, col) => { const x = P.X(rr * Math.cos(tt)) + 12 * Math.cos(tt), y = P.Y(rr * Math.sin(tt)) - 12 * Math.sin(tt) + 5; C32nome(s, x, y, base, ind, col, Math.cos(tt) < -0.2 ? "end" : "start"); };
      lab(r1, t1, "z", "1", C.rosso); lab(r2, t2, "z", "2", C.blu); lab(r, t, "z₁z₂", "", C.verde);
      const gt = ((g1 + g2) % 360);
      lett.innerHTML = `|<i>z</i><sub>1</sub><i>z</i><sub>2</sub>| = ${C32n(r1)} · ${C32n(r2)} ${Math.abs(r * 100 - Math.round(r * 100)) < 1e-9 ? "=" : "≈"} ${C32n(r)} &emsp; argomento θ<sub>1</sub> + θ<sub>2</sub> = ${C32pi(g1)} + ${C32pi(g2)} = ${C32pi(g1 + g2)}` + (g1 + g2 >= 360 ? ` → ${C32pi(gt)}` : "") +
        ` &emsp; <i>z</i><sub>1</sub><i>z</i><sub>2</sub> ≈ ${C32z(r * Math.cos(t), r * Math.sin(t))}`;
    }
    disegna();
  };

  /* 3 ─ Le potenze z, z², …, zⁿ: spirale se |z| ≠ 1, circonferenza se |z| = 1 */
  ANIM.potenze32 = function (el, stampa) {
    let r = 1.1, g = 30, n = stampa ? 12 : 6;
    const com = H("div", { class: "comandi c32-anim-com" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura c32-lett", "aria-live": "polite" }, el);
    C32range(com, "|<i>z</i>|", 0.8, 1.2, 0.02, r, v => { r = v; disegna(); });
    C32range(com, "θ", 15, 180, 15, g, v => { g = v; disegna(); }, v => C32pi(v));
    const rn = C32range(com, "<i>n</i>", 1, 16, 1, n, v => { n = v; disegna(); }, v => String(v));
    let gira = null;
    bottone(com, "Aggiungi le potenze una alla volta", () => {
      if (gira) { clearInterval(gira); gira = null; return; }
      n = 1; rn.value = 1; rn.dispatchEvent(new Event("input"));
      gira = setInterval(() => { if (n >= 16) { clearInterval(gira); gira = null; return; } n++; rn.value = n; rn.dispatchEvent(new Event("input")); }, 600);
    }, true);
    function disegna() {
      box.innerHTML = ""; const W = 460, Hh = 400, u = 60, s = svg(box, W, Hh); s.style.maxWidth = "520px"; s.style.margin = "0 auto"; s.style.display = "block";
      const P = C32piano(s, W, Hh, u, { numeri: true });
      S("circle", { cx: P.cx, cy: P.cy, r: u, fill: "none", stroke: C.grigio, "stroke-dasharray": "5 4" }, s);
      const t = g * Math.PI / 180; let d = `M${P.cx} ${P.cy}`; const pts = [];
      for (let k = 1; k <= n; k++) { const rk = Math.pow(r, k), tk = k * t; pts.push([P.X(rk * Math.cos(tk)), P.Y(rk * Math.sin(tk)), k]); }
      let dd = ""; pts.forEach((p, j) => { dd += (j ? " L" : `M${P.X(1)} ${P.Y(0)} L`) + p[0].toFixed(1) + " " + p[1].toFixed(1); });
      S("path", { d: dd, fill: "none", stroke: C.rosso, "stroke-width": 1.2, opacity: 0.55 }, s);
      pts.forEach(([x, y, k]) => { if (x > -10 && x < W + 10 && y > -10 && y < Hh + 10) { S("circle", { cx: x, cy: y, r: k === 1 ? 6 : 4.5, fill: k === 1 ? C.rosso : C.viola, stroke: "#fff" }, s); if (k <= 4 || k === n) C32nome(s, x + 7, y - 7, "z", k > 1 ? String(k) : "", k === 1 ? C.rosso : C.viola); } });
      C32vet(s, P.cx, P.cy, P.X(Math.pow(r, n) * Math.cos(n * t)), P.Y(Math.pow(r, n) * Math.sin(n * t)), C.verde, 1.8);
      const rnv = Math.pow(r, n);
      lett.innerHTML = `|<i>z</i><sup>${n}</sup>| = ${C32n(r)}<sup>${n}</sup> ≈ ${C32n(rnv)} &emsp; argomento ${n} · ${C32pi(g)} = ${C32pi(n * g)} &emsp; ` +
        (Math.abs(r - 1) < 1e-9 ? "|<i>z</i>| = 1: le potenze restano sulla circonferenza goniometrica" : (r > 1 ? "|<i>z</i>| &gt; 1: la spirale si allontana da O" : "|<i>z</i>| &lt; 1: la spirale si avvicina a O"));
    }
    disegna();
  };

  /* 4 ─ Le radici n-esime ai vertici di un poligono regolare */
  ANIM.radici32 = function (el, stampa) {
    let n = 3, m = 8, g = 90;
    const com = H("div", { class: "comandi c32-anim-com" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura c32-lett", "aria-live": "polite" }, el);
    C32range(com, "<i>n</i>", 2, 10, 1, n, v => { n = v; disegna(); }, v => String(v));
    C32range(com, "|<i>w</i>|", 1, 16, 1, m, v => { m = v; disegna(); }, v => String(v));
    C32range(com, "argomento di <i>w</i>", 0, 345, 15, g, v => { g = v; disegna(); }, v => C32pi(v));
    function disegna() {
      box.innerHTML = ""; const W = 460, Hh = 380, u = 70, s = svg(box, W, Hh); s.style.maxWidth = "520px"; s.style.margin = "0 auto"; s.style.display = "block";
      const P = C32piano(s, W, Hh, u, { numeri: true });
      const rho = Math.pow(m, 1 / n), t = g * Math.PI / 180;
      S("circle", { cx: P.cx, cy: P.cy, r: rho * u, fill: "none", stroke: C.grigio, "stroke-dasharray": "5 4" }, s);
      const pts = []; for (let k = 0; k < n; k++) { const a = (t + 2 * k * Math.PI) / n; pts.push([P.X(rho * Math.cos(a)), P.Y(rho * Math.sin(a)), a]); }
      S("polygon", { points: pts.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" "), fill: C.violac, "fill-opacity": 0.55, stroke: C.viola, "stroke-width": 1.6 }, s);
      pts.forEach(([x, y, a], k) => { S("circle", { cx: x, cy: y, r: 5.5, fill: C.viola, stroke: "#fff" }, s); C32nome(s, x + 10 * Math.cos(a), y - 10 * Math.sin(a) + 5, "w", String(k), C.viola, Math.cos(a) < -0.2 ? "end" : "start"); });
      const wx = P.X(m * Math.cos(t)), wy = P.Y(m * Math.sin(t));
      if (wx > 0 && wx < W && wy > 0 && wy < Hh) { S("circle", { cx: wx, cy: wy, r: 5, fill: C.rosso, stroke: "#fff" }, s); C32nome(s, wx + 8, wy - 8, "w", "", C.rosso); }
      const rhoTxt = Math.abs(rho - Math.round(rho)) < 1e-9 ? String(Math.round(rho)) : "≈ " + C32n(rho);
      lett.innerHTML = `${n} radici di <i>w</i> = ${m}<span class="gp gt"><span class="gpL"></span><span class="gpC">cos ${C32pi(g)} + ${C32i} sin ${C32pi(g)}</span><span class="gpR"></span></span> &emsp; modulo <span class="c13-rq c13-n"><span class="c13-ri">${n}</span><span class="c13-rs"></span><span class="c13-rv">${m}</span></span> ${rhoTxt.startsWith("≈") ? rhoTxt : "= " + rhoTxt} &emsp; gli argomenti differiscono di ${C32fr("2π", n)}: vertici di un poligono regolare di ${n} lati`;
    }
    disegna();
  };

  /* 5 ─ e^(iθ) percorre la circonferenza goniometrica */
  ANIM.eulero32 = function (el, stampa) {
    let g = stampa ? 60 : 45, gira = null;
    const com = H("div", { class: "comandi c32-anim-com" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura c32-lett", "aria-live": "polite" }, el);
    const rg = C32range(com, "θ", 0, 360, 15, g, v => { g = v; disegna(); }, v => C32pi(v));
    const vai = v => { g = v; rg.value = v; rg.dispatchEvent(new Event("input")); };
    bottone(com, "θ = π", () => vai(180), true);
    bottone(com, "Fai girare", () => { if (gira) { clearInterval(gira); gira = null; return; } gira = setInterval(() => vai((g + 15) % 375 > 360 ? 0 : (g + 15) % 375), 400); }, true);
    function disegna() {
      box.innerHTML = ""; const W = 420, Hh = 330, u = 120, s = svg(box, W, Hh); s.style.maxWidth = "460px"; s.style.margin = "0 auto"; s.style.display = "block";
      const P = C32piano(s, W, Hh, u, { numeri: false, griglia: false });
      S("circle", { cx: P.cx, cy: P.cy, r: u, fill: "none", stroke: C.testo, "stroke-width": 1.3 }, s);
      [[1, 0, "1"], [-1, 0, "−1"]].forEach(([x, y, t]) => S("text", { x: P.X(x) + (x > 0 ? 5 : -5), y: P.Y(y) + 14, "font-size": 11, "text-anchor": x > 0 ? "start" : "end", fill: C.grigio, "font-family": "serif" }, s, t));
      const t = g * Math.PI / 180, x = Math.cos(t), y = Math.sin(t);
      C32arco(s, P.cx, P.cy, 26, 0, t, C.arancio, 1.6);
      S("line", { x1: P.cx, y1: P.cy, x2: P.X(x), y2: P.cy, stroke: C.blu, "stroke-width": 4 }, s);
      S("line", { x1: P.X(x), y1: P.cy, x2: P.X(x), y2: P.Y(y), stroke: C.rosso, "stroke-width": 4 }, s);
      C32vet(s, P.cx, P.cy, P.X(x), P.Y(y), C.verde, 2);
      S("circle", { cx: P.X(x), cy: P.Y(y), r: 7, fill: C.verde, stroke: "#fff", "stroke-width": 2 }, s);
      const lab = S("text", { x: P.X(x) + 12 * Math.cos(t) + (x >= 0 ? 0 : -4), y: P.Y(y) - 12 * Math.sin(t) + 5, "font-size": 16, "font-weight": 700, "text-anchor": x < -0.2 ? "end" : "start", fill: C.verde, "font-family": "serif", stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, s);
      S("tspan", { "font-style": "italic" }, lab, "e"); S("tspan", { dy: -7, "font-size": "70%", "font-style": "italic" }, lab, "i"); S("tspan", { "font-size": "70%" }, lab, "θ");
      lett.innerHTML = `<i>e</i><sup><i>i</i>θ</sup> = cos θ + ${C32i} sin θ = <span style="color:${C.blu}">${C32n(x, 3)}</span> ${y < -5e-4 ? "−" : "+"} <span style="color:${C.rosso}">${C32n(Math.abs(y), 3)}</span>${C32i}` +   // (revisione) niente «+ i · −0,966»
        (g === 180 ? ` &emsp; <b><i>e</i><sup><i>i</i>π</sup> = −1, cioè <i>e</i><sup><i>i</i>π</sup> + 1 = 0</b>` : "") + ` &emsp; modulo 1 per ogni θ`;
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 32 ==== */
  /* ==== CAPITOLO S4 ==== */
  /* strumenti comuni delle animazioni del cap. S4 (calcolo combinatorio). File generato da blocchiS4/aggiorna.py a partire da
     animS4_src.js: i dati dei problemi di «Quale modello?» sono calcolati e controllati in Python (combinatoria.py). */
  const S4n = v => { const t = String(Math.round(v)); return t.length > 4 ? t.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") : t; };
  const S4fatt = n => { let p = 1; for (let j = 2; j <= n; j++) p *= j; return p; };
  const S4bin = (n, k) => (k < 0 || k > n) ? 0 : Math.round(S4fatt(n) / (S4fatt(k) * S4fatt(n - k)));
  const S4B = (n, k) => `<span class="s4-bin"><span>${n}</span><span>${k}</span></span>`;
  const S4fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  const S4tx = (s, x, y, t, o) => { o = o || {}; return S("text", { x, y, "font-size": o.sz || 15, "font-weight": o.w || 700, "font-style": o.it ? "italic" : "normal", "text-anchor": o.an || "middle",
    fill: o.col || C.testo, "font-family": "serif", stroke: o.alone === false ? "none" : "#fff", "stroke-width": o.alone === false ? 0 : 3, "paint-order": "stroke" }, s, t); };
  const S4fermo = () => !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  function S4range(com, et, min, max, val, cb) {
    const l = H("label", {}, com, et + " ");
    const r = H("input", { type: "range", min, max, step: 1, value: val }, l);
    const o = H("output", {}, l, String(val));
    r.addEventListener("input", () => { o.textContent = r.value; cb(+r.value); });
    return { set: v => { r.value = v; o.textContent = String(v); }, el: r };
  }

  /* S4-1 ─ L'albero delle scelte: si sceglie quanti passi e quante scelte per passo, l'albero cresce un livello alla volta */
  ANIM.alberoS4 = function (el, stampa) {
    el.classList.add("s4-anim");
    const NOMI = [["A", "B", "C", "D"], ["1", "2", "3", "4"], ["a", "b", "c", "d"]];
    let n = [3, 2, 2], passi = 3, vis = stampa ? 3 : 1;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const sc = H("div", { class: "s4-scelta", role: "group", "aria-label": "numero dei passi" }, com);
    const bp = [2, 3].map(p => { const b = H("button", { type: "button" }, sc, p + " passi"); b.addEventListener("click", () => { passi = p; vis = Math.min(vis, passi); disegna(); }); return b; });
    const cur = [0, 1, 2].map(j => S4range(com, `scelte al passo ${j + 1}`, 1, j === 2 ? 3 : 4, n[j], v => { n[j] = v; disegna(); }));
    const b1 = bottone(com, "fai crescere un livello", () => { if (vis < passi) { vis++; disegna(true); } });
    bottone(com, "ricomincia", () => { vis = 1; disegna(); }, true);
    function disegna(anima) {
      bp.forEach((b, i) => b.classList.toggle("attivo", passi === i + 2));
      cur[2].el.closest("label").style.display = passi === 3 ? "" : "none";
      b1.disabled = vis >= passi;
      const nn = n.slice(0, passi), foglie = nn.reduce((a, b) => a * b, 1);
      const W = 520, Hh = Math.max(200, Math.min(520, foglie * 22 + 30)), dy = (Hh - 30) / foglie, dx = 130;
      box.innerHTML = ""; const s = svg(box, W, Hh); s.style.maxWidth = "520px"; s.style.margin = "0 auto"; s.style.display = "block"; s.setAttribute("data-d", "anim-alberoS4");
      const titoli = ["passo 1", "passo 2", "passo 3"];
      for (let j = 0; j < passi; j++) S4tx(s, 30 + (j + 1) * dx, 16, titoli[j], { sz: 12, w: 400, col: j < vis ? C.testo : C.grigio, it: true });
      /* posa: ogni foglia (al livello passi) ha una riga; i nodi interni stanno a metà dei figli */
      const y0 = 24;
      function nodo(liv, idx, y1, y2, x0, yp, eti) {
        const y = (y1 + y2) / 2, x = 30 + liv * dx;
        if (liv > 0) {
          const visto = liv <= vis;
          const l = S("line", { x1: x0 + (liv === 1 ? 4 : 12), y1: yp, x2: x - 12, y2: y, stroke: visto ? C.blu : "#dfe3ea", "stroke-width": 1.4 }, s);
          if (anima && liv === vis && !S4fermo()) { const L = Math.hypot(x - 12 - x0, y - yp); l.style.strokeDasharray = L; l.style.strokeDashoffset = L; l.style.transition = "stroke-dashoffset .6s ease"; requestAnimationFrame(() => requestAnimationFrame(() => { l.style.strokeDashoffset = 0; })); }
          if (visto) { S("circle", { cx: x, cy: y, r: Math.min(11, dy * 0.45 + 3), fill: "#fff", stroke: C.blu, "stroke-width": 1.2 }, s);
            S4tx(s, x, y + 4.5, eti, { sz: Math.min(14, dy * 0.6 + 4), alone: false }); }
        } else S("circle", { cx: x, cy: y, r: 4.5, fill: C.testo }, s);
        if (liv === passi) { if (vis === passi && dy >= 9) S4tx(s, x + 18, y + 4, path(idx), { sz: Math.min(13, dy * 0.7 + 3), w: 400, an: "start", alone: false }); return; }
        const k = nn[liv], h = (y2 - y1) / k;
        for (let i = 0; i < k; i++) nodo(liv + 1, idx.concat(i), y1 + i * h, y1 + (i + 1) * h, x, y, NOMI[liv][i]);
      }
      const path = idx => idx.map((i, j) => NOMI[j][i]).join(" ");
      nodo(0, [], y0, Hh - 6, 0, 0, "");
      const parz = nn.slice(0, vis), prod = parz.reduce((a, b) => a * b, 1);
      lett.innerHTML = vis < passi ? `Dopo ${vis === 1 ? "il primo passo" : "i primi " + vis + " passi"} i percorsi sono ${parz.length > 1 ? parz.join(" · ") + " = " : ""}<b>${prod}</b>. ` +
        "Fai crescere l'albero, ogni percorso si divide in tanti rami quante sono le scelte del passo successivo." :
        `Le scelte complete sono le foglie dell'albero, ${nn.join(" · ")} = <b>${foglie}</b> (principio moltiplicativo).`;
    }
    disegna();
  };

  /* S4-2 ─ Gli anagrammi: le lettere uguali, numerate, si scambiano senza cambiare la parola */
  ANIM.anagrammiS4 = function (el, stampa) {
    el.classList.add("s4-anim");
    const PAROLE = ["ANNA", "ROMA", "NONNA", "MAMMA", "TETTO"];
    let parola = "ANNA", scelta = 0, variante = 0, inCorso = false;
    const box = H("div", {}, el), lista = H("div", { class: "s4-parola" }, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const sel = H("select", { "aria-label": "parola" }, com, PAROLE.map(p => `<option>${p}</option>`).join(""));
    sel.addEventListener("change", () => { parola = sel.value; scelta = 0; variante = 0; prepara(); });
    const bs = bottone(com, "scambia due lettere uguali", () => scambia());
    /* anagrammi distinti e, per ognuno, le sequenze con le lettere numerate */
    let anag = [], numerate = [];
    function permuta(a) { if (a.length <= 1) return [a]; const out = []; a.forEach((x, i) => permuta(a.slice(0, i).concat(a.slice(i + 1))).forEach(p => out.push([x].concat(p)))); return out; }
    function prepara() {
      const conta = {}; const lettere = parola.split("").map(c => { conta[c] = (conta[c] || 0) + 1; return [c, conta[c]]; });
      const tutte = permuta(lettere), gruppi = new Map();
      tutte.forEach(p => { const k = p.map(x => x[0]).join(""); if (!gruppi.has(k)) gruppi.set(k, []); gruppi.get(k).push(p); });
      anag = [...gruppi.keys()].sort(); numerate = anag.map(k => gruppi.get(k));
      scelta = Math.max(0, anag.indexOf(parola)); variante = 0; disegna();
    }
    function scambia() {
      const g = numerate[scelta]; if (g.length < 2 || inCorso) return;
      const prima = g[variante]; variante = (variante + 1) % g.length; const dopo = g[variante];
      if (stampa || S4fermo()) { disegna(); return; }
      /* le lettere che cambiano posto si muovono con una transizione */
      inCorso = true; disegna(prima, dopo);
      setTimeout(() => { inCorso = false; disegna(); }, 700);
    }
    function disegna(prima, dopo) {
      const g = numerate[scelta], att = prima || g[variante], L = att.length, lato = 56, W = Math.max(360, L * (lato + 10) + 40), Hh = 104;
      box.innerHTML = ""; const s = svg(box, W, Hh); s.style.maxWidth = W + "px"; s.style.margin = "0 auto"; s.style.display = "block"; s.setAttribute("data-d", "anim-anagrammiS4");
      const x0 = (W - L * (lato + 10) + 10) / 2;
      const ripetute = new Set(parola.split("").filter((c, i, a) => a.indexOf(c) !== a.lastIndexOf(c)));
      att.forEach(([c, k], i) => {
        let xi = x0 + i * (lato + 10);
        const gg = S("g", {}, s);
        const col = ripetute.has(c) ? ["#fbe3cf", "#dbe6f7", "#d5efe1", "#e8e0f7"][[...ripetute].sort().indexOf(c)] : "#fff";
        S("rect", { x: 0, y: 0, width: lato, height: lato, fill: col, stroke: C.testo, "stroke-width": 1.4 }, gg);
        S4tx(gg, lato / 2 - 4, 38, c, { sz: 30, alone: false });
        if (ripetute.has(c)) S4tx(gg, lato / 2 + 13, 47, String(k), { sz: 14, alone: false, col: C.rosso });
        gg.setAttribute("transform", `translate(${xi} 24)`);
        if (dopo) { const j = dopo.findIndex(x => x[0] === c && x[1] === k); if (j !== i) { gg.style.transition = "transform .6s ease"; requestAnimationFrame(() => requestAnimationFrame(() => gg.setAttribute("transform", `translate(${x0 + j * (lato + 10)} ${24})`))); } }
      });
      S4tx(s, W / 2, 16, `variante ${variante + 1} di ${g.length} con le lettere numerate`, { sz: 12, w: 400, it: true });
      lista.innerHTML = "";
      anag.forEach((a, i) => { const b = H("button", { type: "button", class: i === scelta ? "attivo" : "" }, lista, a); b.style.fontFamily = "serif"; b.style.letterSpacing = ".08em";
        b.addEventListener("click", () => { scelta = i; variante = 0; disegna(); }); });
      lista.classList.add("s4-scelta");
      const cnt = {}; parola.split("").forEach(c => { cnt[c] = (cnt[c] || 0) + 1; });
      const rip = Object.entries(cnt).filter(([c, v]) => v > 1);
      const den = rip.map(([c, v]) => v + "!").join(" · ") || "1";
      const nn = parola.length;
      bs.disabled = g.length < 2;
      lett.innerHTML = `La parola ${parola} ha ${nn} lettere` + (rip.length ? ", " + rip.map(([c, v]) => `${c} ripetuta ${v} volte`).join(", ") : ", tutte diverse") +
        `. Con le lettere numerate le permutazioni sono ${nn}! = ${S4n(S4fatt(nn))}; ogni anagramma ne raccoglie ${den === "1" ? "1" : den + " = " + rip.reduce((p, [c, v]) => p * S4fatt(v), 1)}. ` +
        `Anagrammi ${S4fr(nn + "!", den)} = <b>${anag.length}</b>.` + (g.length > 1 && !stampa ? " Scambiando le lettere uguali la parola non cambia." : "");
    }
    prepara();
  };

  /* S4-3 ─ Il triangolo di Tartaglia: un numero è la somma dei due sopra (Stifel); la riga ha somma 2^n */
  ANIM.tartagliaS4 = function (el, stampa) {
    el.classList.add("s4-anim");
    let righe = 7, sn = 5, sk = 2, somma = false;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const cr = S4range(com, "righe da 0 a", 4, 10, righe, v => { righe = v; if (sn > righe) sn = righe; if (sk > sn) sk = sn; cn.set(sn); ck.set(sk); disegna(); });
    const cn = S4range(com, "n", 1, 10, sn, v => { sn = Math.min(v, righe); if (sk > sn) sk = sn; cn.set(sn); ck.set(sk); disegna(); });
    const ck = S4range(com, "k", 0, 10, sk, v => { sk = Math.min(v, sn); ck.set(sk); disegna(); });
    const bsum = bottone(com, "somma della riga", () => { somma = !somma; bsum.textContent = somma ? "formula di Stifel" : "somma della riga"; disegna(); }, true);
    function disegna() {
      const dx = 46, dy = 34, W = dx * (righe + 1) + 40, Hh = (righe + 1) * dy + 14, cx = W / 2 + 10;
      box.innerHTML = ""; const s = svg(box, W, Hh); s.style.maxWidth = Math.min(560, W) + "px"; s.style.margin = "0 auto"; s.style.display = "block"; s.setAttribute("data-d", "anim-tartagliaS4");
      for (let r = 0; r <= righe; r++) {
        S4tx(s, 12, 8 + r * dy + 21, String(r), { sz: 11, w: 400, col: C.grigio, alone: false });
        for (let k = 0; k <= r; k++) {
          const x = cx + (k - r / 2) * dx, y = 8 + r * dy;
          let fill = "#fff";
          if (somma && r === sn) fill = C.violac;
          if (!somma && r === sn && k === sk) fill = C.verdec;
          if (!somma && r === sn - 1 && (k === sk - 1 || k === sk) && sk >= 1 && sk <= sn - 1) fill = C.bluc;
          const g = S("g", { tabindex: stampa ? -1 : 0, role: "button", "aria-label": `riga ${r}, posto ${k}, numero ${S4bin(r, k)}` }, s);
          S("rect", { x: x - dx / 2 + 2, y, width: dx - 4, height: dy - 6, fill, stroke: C.blu, "stroke-width": 1.1 }, g);
          S4tx(g, x, y + dy / 2 + 2, S4n(S4bin(r, k)), { sz: S4bin(r, k) > 99 ? 12 : 15, w: 400, alone: false });
          g.style.cursor = "pointer";
          const sceglie = () => { sn = r; sk = k; cn.set(sn); ck.set(sk); disegna(); };
          g.addEventListener("click", sceglie); g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sceglie(); } });
        }
      }
      if (somma) {
        const v = []; for (let k = 0; k <= sn; k++) v.push(S4bin(sn, k));
        lett.innerHTML = `Riga ${sn} → ${v.join(" + ")} = <b>${S4n(2 ** sn)}</b> = 2<sup>${sn}</sup>. Un insieme di ${sn} elementi ha ${S4n(2 ** sn)} sottoinsiemi.`;
      } else if (sk === 0 || sk === sn) {
        lett.innerHTML = `${S4B(sn, sk)} = 1. Il primo e l'ultimo numero di ogni riga valgono 1. Tocca un numero interno per vedere la formula di Stifel.`;
      } else {
        lett.innerHTML = `${S4B(sn, sk)} = ${S4B(sn - 1, sk - 1)} + ${S4B(sn - 1, sk)} &ensp; → &ensp; <b>${S4bin(sn, sk)}</b> = ${S4bin(sn - 1, sk - 1)} + ${S4bin(sn - 1, sk)}` +
          `. Con ${sn} elementi si formano ${S4bin(sn, sk)} sottoinsiemi di ${sk} elementi.`;
      }
    }
    disegna();
  };

  /* S4-4 ─ I cammini sul reticolo: si costruisce un cammino con i passi D e S e si contano tutti i cammini */
  ANIM.reticoloS4 = function (el, stampa) {
    el.classList.add("s4-anim");
    let m = 5, n = 3, cam = stampa ? "DDSDDSSD" : "", numeri = false;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    S4range(com, "quadretti in orizzontale", 1, 7, m, v => { m = v; cam = ""; disegna(); });
    S4range(com, "in verticale", 1, 5, n, v => { n = v; cam = ""; disegna(); });
    const bD = bottone(com, "passo a destra (D)", () => { if (cam.split("D").length - 1 < m) { cam += "D"; disegna(); } });
    const bS = bottone(com, "passo in su (S)", () => { if (cam.split("S").length - 1 < n) { cam += "S"; disegna(); } });
    bottone(com, "cammino a caso", () => { const a = Array(m).fill("D").concat(Array(n).fill("S")); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } cam = a.join(""); disegna(); }, true);
    bottone(com, "cancella", () => { cam = ""; disegna(); }, true);
    const bn = bottone(com, "numeri nei nodi", () => { numeri = !numeri; bn.textContent = numeri ? "nascondi i numeri" : "numeri nei nodi"; disegna(); }, true);
    function disegna() {
      const lato = 50, mar = 30, W = m * lato + 2 * mar + 10, Hh = n * lato + 2 * mar;
      const px = i => mar + i * lato, py = j => Hh - mar - j * lato;
      box.innerHTML = ""; const s = svg(box, W, Hh); s.style.maxWidth = Math.min(480, W) + "px"; s.style.margin = "0 auto"; s.style.display = "block"; s.setAttribute("data-d", "anim-reticoloS4");
      for (let i = 0; i <= m; i++) S("line", { x1: px(i), y1: py(0), x2: px(i), y2: py(n), stroke: C.grigio, "stroke-width": 1.2 }, s);
      for (let j = 0; j <= n; j++) S("line", { x1: px(0), y1: py(j), x2: px(m), y2: py(j), stroke: C.grigio, "stroke-width": 1.2 }, s);
      let i = 0, j = 0; const pts = [[0, 0]];
      for (const c of cam) { if (c === "D") i++; else j++; pts.push([i, j]); }
      if (cam.length) S("polyline", { points: pts.map(([a, b]) => px(a) + "," + py(b)).join(" "), fill: "none", stroke: C.rosso, "stroke-width": 4, "stroke-linejoin": "round", "stroke-linecap": "round" }, s);
      if (numeri) for (let a = 0; a <= m; a++) for (let b = 0; b <= n; b++) { const v = S4bin(a + b, a);
        S("circle", { cx: px(a), cy: py(b), r: v > 99 ? 13 : 11, fill: "#fff", stroke: C.blu, "stroke-width": 1 }, s); S4tx(s, px(a), py(b) + 4, String(v), { sz: v > 99 ? 10 : 12, col: C.blu, alone: false }); }
      if (numeri) S("circle", { cx: px(i), cy: py(j), r: 15, fill: "none", stroke: C.rosso, "stroke-width": 2.5 }, s);
      else S("circle", { cx: px(i), cy: py(j), r: 6, fill: C.rosso }, s);
      S4tx(s, px(0) - 14, py(0) + 20, "A", { sz: 16 }); S4tx(s, px(m) + 14, py(n) - 8, "B", { sz: 16 });
      bD.disabled = cam.split("D").length - 1 >= m; bS.disabled = cam.split("S").length - 1 >= n;
      const tot = S4bin(m + n, n), finito = cam.length === m + n;
      lett.innerHTML = (cam.length ? `Cammino ${cam.split("").join(" ")}` + (finito ? " (arrivato in B)" : ` (${cam.length} passi su ${m + n})`) + ". " : "Costruisci un cammino da A a B con i pulsanti D e S. ") +
        `Ogni cammino ha ${m} passi D e ${n} passi S, quindi i cammini sono ${S4B(m + n, n)} = ${S4fr((m + n) + "!", m + "! · " + n + "!")} = <b>${S4n(tot)}</b>.`;
    }
    disegna();
  };

  /* S4-5 ─ Quale modello? Tre domande per scegliere il raggruppamento giusto, con lo schema a albero delle domande */
  ANIM.modelloS4 = function (el, stampa) {
    el.classList.add("s4-anim");
    const PROBL = [{"t": "In quanti modi 5 amici possono sedersi su 5 sedie messe in fila?", "m": "P", "f": "P<sub>5</sub> = 5! = 5 · 4 · 3 · 2 · 1 = 120", "v": "120", "perche": "Si usano tutti gli amici, tutti diversi, e conta l'ordine."}, {"t": "Quanti sono gli anagrammi della parola PAPPA?", "m": "Pr", "f": "P<span class=\"s4-ix\"><span>(3, 2)</span><span>5</span></span> = <span class=\"fr\"><span>5!</span><span>3! · 2!</span></span> = <span class=\"fr\"><span>120</span><span>12</span></span> = 10", "v": "10", "perche": "Si usano tutte le lettere, ma la P compare 3 volte e la A 2 volte."}, {"t": "Quante sigle di 3 lettere diverse si possono formare con un alfabeto di 21 lettere?", "m": "D", "f": "D<sub>21,3</sub> = 21 · 20 · 19 = 7980", "v": "7980", "perche": "Conta l'ordine (ABC e CBA sono sigle diverse) e le lettere non si ripetono."}, {"t": "Quanti codici di 5 cifre si possono formare con le cifre da 0 a 9?", "m": "Dr", "f": "D′<sub>10,5</sub> = <span class=\"pot\">10<sup>5</sup></span> = 100 000", "v": "100 000", "perche": "Conta l'ordine e le cifre si possono ripetere."}, {"t": "In quanti modi si possono scegliere 4 libri da leggere fra 10?", "m": "C", "f": "C<sub>10,4</sub> = <span class=\"s4-bin\"><span>10</span><span>4</span></span> = <span class=\"fr\"><span>10 · 9 · 8 · 7</span><span>4!</span></span> = 210", "v": "210", "perche": "Non conta l'ordine in cui si scelgono i libri e un libro non si sceglie due volte."}, {"t": "Quante confezioni diverse di 6 lattine si possono preparare con 4 gusti di bibita?", "m": "Cr", "f": "C′<sub>4,6</sub> = <span class=\"s4-bin\"><span>9</span><span>6</span></span> = <span class=\"s4-bin\"><span>9</span><span>3</span></span> = <span class=\"fr\"><span>9 · 8 · 7</span><span>3!</span></span> = 84", "v": "84", "perche": "In una confezione non conta l'ordine delle lattine e un gusto si può ripetere."}, {"t": "In quanti modi 8 atleti possono occupare i primi 3 posti di una gara?", "m": "D", "f": "D<sub>8,3</sub> = 8 · 7 · 6 = 336", "v": "336", "perche": "Conta l'ordine (oro, argento, bronzo) e un atleta occupa un solo posto."}, {"t": "Si lancia 4 volte un dado e si scrive la sequenza dei risultati. Quante sequenze sono possibili?", "m": "Dr", "f": "D′<sub>6,4</sub> = <span class=\"pot\">6<sup>4</sup></span> = 1296", "v": "1296", "perche": "Conta l'ordine dei lanci e un numero può uscire più volte."}, {"t": "Quante mani di 5 carte si possono ricevere da un mazzo di 40 carte?", "m": "C", "f": "C<sub>40,5</sub> = <span class=\"s4-bin\"><span>40</span><span>5</span></span> = <span class=\"fr\"><span>40 · 39 · 38 · 37 · 36</span><span>5!</span></span> = 658 008", "v": "658 008", "perche": "Non conta l'ordine in cui arrivano le carte e una carta non può arrivare due volte."}, {"t": "In quanti modi si possono distribuire 5 caramelle uguali fra 3 bambini?", "m": "Cr", "f": "C′<sub>3,5</sub> = <span class=\"s4-bin\"><span>7</span><span>5</span></span> = <span class=\"s4-bin\"><span>7</span><span>2</span></span> = <span class=\"fr\"><span>7 · 6</span><span>2!</span></span> = 21", "v": "21", "perche": "Conta solo quante caramelle riceve ogni bambino, è un gruppo di 5 nomi di bambini, anche ripetuti, senza ordine."}];
    let idx = 0, risp = [];
    const testo = H("div", { class: "s4-problema" }, el), box = H("div", {}, el), dom = H("div", { class: "s4-domanda" }, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const sc = H("div", { class: "s4-scelta" }, com);
    const bSi = H("button", { type: "button" }, sc, "sì"), bNo = H("button", { type: "button" }, sc, "no");
    bSi.addEventListener("click", () => rispondi(true)); bNo.addEventListener("click", () => rispondi(false));
    bottone(com, "problema successivo", () => { idx = (idx + 1) % PROBL.length; risp = []; disegna(); }, true);
    bottone(com, "rispondi di nuovo", () => { risp = []; disegna(); }, true);
    const DOM = q => q.length === 0 ? "Si usano tutti gli elementi a disposizione, ognuno una volta?" : q[0] ? "Alcuni elementi sono uguali fra loro?" : q.length === 1 ? "Conta l'ordine?" : "Ci possono essere ripetizioni?";
    const finale = q => q[0] ? (q[1] ? "Pr" : "P") : (q[1] ? (q[2] ? "Dr" : "D") : (q[2] ? "Cr" : "C"));
    const lungo = q => q[0] ? 2 : 3;
    const NOMI = { P: "permutazioni semplici", Pr: "permutazioni con ripetizione", D: "disposizioni semplici", Dr: "disposizioni con ripetizione", C: "combinazioni semplici", Cr: "combinazioni con ripetizione" };
    function rispondi(v) { if (risp.length >= lungo(risp.length ? risp : [v])) return; risp.push(v); disegna(); }
    function disegna() {
      const p = PROBL[idx]; testo.innerHTML = `<b>Problema ${idx + 1} di ${PROBL.length}.</b> ${p.t}`;
      const W = 560, Hh = 230; box.innerHTML = ""; const s = svg(box, W, Hh); s.style.maxWidth = "560px"; s.style.margin = "0 auto"; s.style.display = "block"; s.setAttribute("data-d", "anim-modelloS4");
      /* schema delle domande: nodo radice, due rami, foglie con i sei modelli */
      const N = { r: [280, 26, "tutti gli elementi?"], u: [120, 96, "elementi uguali?"], o: [400, 96, "conta l'ordine?"], rd: [320, 164, "ripetizioni?"], rc: [480, 164, "ripetizioni?"],
        P: [60, 214, "P"], Pr: [180, 214, "P con ripet."], D: [270, 214, "D"], Dr: [360, 214, "D′"], C: [445, 214, "C"], Cr: [525, 214, "C′"] };
      const A = [["r", "u", "sì"], ["r", "o", "no"], ["u", "P", "no"], ["u", "Pr", "sì"], ["o", "rd", "sì"], ["o", "rc", "no"], ["rd", "D", "no"], ["rd", "Dr", "sì"], ["rc", "C", "no"], ["rc", "Cr", "sì"]];
      const cammino = ["r"]; let cur = "r";
      risp.forEach(v => { const a = A.find(x => x[0] === cur && x[2] === (v ? "sì" : "no")); if (a) { cur = a[1]; cammino.push(cur); } });
      A.forEach(([a, b, t]) => { const on = cammino.includes(a) && cammino.includes(b);
        S("line", { x1: N[a][0], y1: N[a][1] + 10, x2: N[b][0], y2: N[b][1] - 14, stroke: on ? C.rosso : C.grigio, "stroke-width": on ? 3 : 1.2 }, s);
        S4tx(s, (N[a][0] + N[b][0]) / 2 + (N[b][0] < N[a][0] ? -10 : 10), (N[a][1] + N[b][1]) / 2 + 2, t, { sz: 12, w: 400, col: on ? C.rosso : C.grigio }); });
      Object.entries(N).forEach(([k, [x, y, t]]) => { const on = cammino.includes(k);
        const foglia = ["P", "Pr", "D", "Dr", "C", "Cr"].includes(k);
        S4tx(s, x, y, t, { sz: foglia ? 15 : 13, w: on ? 700 : 400, col: on ? (foglia ? C.verde : C.rosso) : C.testo }); });
      const fatto = risp.length && risp.length >= lungo(risp);
      bSi.disabled = bNo.disabled = !!fatto;
      dom.innerHTML = fatto ? "" : `<b>Domanda ${risp.length + 1}.</b> ${DOM(risp)}`;
      if (!fatto) { lett.innerHTML = "Rispondi alle domande con i pulsanti sì e no."; return; }
      const m = finale(risp), giusto = m === p.m;
      lett.innerHTML = (giusto ? "<b>Giusto.</b> " : `<b>Non è il modello giusto.</b> Hai scelto ${NOMI[m]}, ma qui servono le ${NOMI[p.m]}. `) +
        `${p.perche} ${p.f} &ensp; → &ensp; <b>${p.v}</b>.`;
    }
    disegna();
  };
  /* ==== FINE CAPITOLO S4 ==== */
  /* ==== CAPITOLO S5 ==== */
  const S5n = (v, d) => { if (!isFinite(v)) return "—"; const k = Math.pow(10, d === undefined ? 2 : d), r = Math.round(v * k) / k; return String(r).replace("-", "−").replace(".", ","); };
  const S5pc = (v, d) => S5n(100 * v, d === undefined ? 1 : d) + "%";
  const S5mig = n => { const s = String(Math.round(n)); return s.length > 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") : s; };
  const S5bar = '<span class="s5-bar">&#124;</span>';
  const S5ev = (t, neg) => neg ? `<span class="compl"><i>${t}</i></span>` : `<i>${t}</i>`;
  function S5cur(com, etichetta, min, max, step, val, fmt, cb) {
    const l = H("label", {}, com, etichetta + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, fmt(val));
    r.addEventListener("input", () => { o.textContent = fmt(+r.value); cb(+r.value); });
    return { set: v => { r.value = v; o.textContent = fmt(v); } };
  }
  /* etichetta di un evento in un svg, con il segno sopra per il contrario */
  function S5etich(s, x, y, t, neg, sz, col) {
    const tx = S("text", { x, y, "font-size": sz || 15, "text-anchor": "middle", "font-style": "italic", "font-weight": 700, fill: col || C.testo }, s, t);
    if (neg) { const w = 0.6 * (sz || 15) * t.length; S("line", { x1: x - w / 2, y1: y - 0.82 * (sz || 15), x2: x + w / 2, y2: y - 0.82 * (sz || 15), stroke: col || C.testo, "stroke-width": 1.2 }, s); }
    return tx;
  }

  /* S5-1 ─ Tabella a doppia entrata: lo spazio campionario si restringe all'evento condizionante */
  ANIM.tabellaS5 = function (el, stampa) {
    const TAB = { dip: [[60, 40], [75, 75]], ind: [[54, 46], [81, 69]] };
    const R_ = ["biennio", "triennio"], C_ = ["sport sì", "sport no"];
    let chiave = "dip", cond = "r0", ev = "c0";
    el.classList.add("s5-anim");
    const box = H("div", { class: "s5-scorre" }, el), fig = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const sc = H("select", { "aria-label": "evento condizionante" }, H("label", {}, com, "sapendo che "),
      '<option value="no">(nessuna informazione)</option><option value="r0">biennio</option><option value="r1">triennio</option><option value="c0">sport sì</option><option value="c1">sport no</option>');
    const se = H("select", { "aria-label": "evento" }, H("label", {}, com, "probabilità di "), "");
    sc.value = cond;
    function opzioni() {
      const altri = cond === "no" ? ["c0", "c1", "r0", "r1"] : cond[0] === "r" ? ["c0", "c1"] : ["r0", "r1"];
      if (!altri.includes(ev)) ev = altri[0];
      se.innerHTML = altri.map(v => `<option value="${v}">${v[0] === "r" ? R_[+v[1]] : C_[+v[1]]}</option>`).join(""); se.value = ev;
    }
    sc.addEventListener("change", () => { cond = sc.value; opzioni(); disegna(); });
    se.addEventListener("change", () => { ev = se.value; disegna(); });
    const b = bottone(com, "caratteri indipendenti", () => { chiave = chiave === "dip" ? "ind" : "dip"; b.textContent = chiave === "dip" ? "caratteri indipendenti" : "dati della scuola"; disegna(); }, true);
    const nome = v => v[0] === "r" ? R_[+v[1]] : C_[+v[1]];
    function disegna() {
      const f = TAB[chiave], n = f[0][0] + f[0][1] + f[1][0] + f[1][1];
      const tr = [f[0][0] + f[0][1], f[1][0] + f[1][1]], tc = [f[0][0] + f[1][0], f[0][1] + f[1][1]];
      const inB = (i, j) => cond === "no" || (cond[0] === "r" ? i === +cond[1] : j === +cond[1]);
      const inA = (i, j) => ev[0] === "r" ? i === +ev[1] : j === +ev[1];
      let h = '<table class="tab tab-freq s5-tab"><tr><th>classe ↓ sport →</th>' + C_.map(c => `<th>${c}</th>`).join("") + "<th>totale</th></tr>";
      for (let i = 0; i < 2; i++) {
        h += `<tr><th>${R_[i]}</th>` + [0, 1].map(j => { const st = !inB(i, j) ? ' style="color:#a59d8e;background:#f3f0ea"' : inA(i, j) ? ' class="s5-cas"' : ' style="background:#fff3d6"'; return `<td${st}>${f[i][j]}</td>`; }).join("") + `<td>${tr[i]}</td></tr>`;
      }
      h += '<tr class="tot"><td>totale</td>' + tc.map(v => `<td>${v}</td>`).join("") + `<td>${n}</td></tr></table>`;
      box.innerHTML = h;
      let nB = 0, nAB = 0, nA = 0;
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { if (inB(i, j)) { nB += f[i][j]; if (inA(i, j)) nAB += f[i][j]; } if (inA(i, j)) nA += f[i][j]; }
      /* barra dello spazio campionario: Ω lungo tutto, B evidenziato, A ∩ B in viola */
      fig.innerHTML = ""; const W = 520, H_ = 92, x0 = 20, x1 = W - 20, L = x1 - x0;
      const s = svg(fig, W, H_); s.setAttribute("data-d", "anim-tabellaS5"); s.style.maxWidth = "520px";
      S("rect", { x: x0, y: 22, width: L, height: 26, fill: "#eeeae1", stroke: C.testo, "stroke-width": 1 }, s);
      S("text", { x: x0, y: 16, "font-size": 12, fill: C.testo }, s, `Ω, ${n} studenti`);
      const wB = L * nB / n, wAB = L * nAB / n;
      S("rect", { x: x0, y: 22, width: wB, height: 26, fill: "#fff3d6", stroke: C.arancio, "stroke-width": 2 }, s);
      S("rect", { x: x0, y: 22, width: wAB, height: 26, fill: C.violac, stroke: C.viola, "stroke-width": 1.5 }, s);
      S("text", { x: x0 + wAB / 2, y: 40, "font-size": 12, "text-anchor": "middle", fill: C.testo, "font-weight": 700 }, s, String(nAB));
      if (wB - wAB > 30) S("text", { x: x0 + wAB + (wB - wAB) / 2, y: 40, "font-size": 12, "text-anchor": "middle", fill: C.testo }, s, String(nB - nAB));
      S("text", { x: x0, y: 70, "font-size": 13, fill: C.arancio, "font-weight": 700 }, s, cond === "no" ? "nessuna informazione, lo spazio campionario è tutto Ω" : `spazio campionario ridotto, ${nome(cond)}, ${nB} studenti`);
      S("text", { x: x0, y: 86, "font-size": 13, fill: C.viola, "font-weight": 700 }, s, `di cui ${nome(ev)}, ${nAB}`);
      const pA = nA / n, pAB = nAB / nB;
      let t = cond === "no" ? `P(«${nome(ev)}») = ${nA} : ${n} = <b>${S5pc(pA)}</b>.` :
        `P(«${nome(ev)}»${S5bar}«${nome(cond)}») = ${nAB} : ${nB} = <b>${S5pc(pAB)}</b>; senza informazioni P(«${nome(ev)}») = ${nA} : ${n} = ${S5pc(pA)}. ` +
        (Math.abs(pA - pAB) < 1e-9 ? "Le due probabilità sono uguali, quindi gli eventi sono <b>indipendenti</b>." : `L'informazione ${pAB > pA ? "aumenta" : "diminuisce"} la probabilità, quindi gli eventi sono <b>dipendenti</b>.`);
      lett.innerHTML = t;
    }
    opzioni(); disegna();
  };

  /* S5-2 ─ Albero a due livelli: prodotti lungo i percorsi, probabilità totale e Bayes */
  ANIM.alberoS5 = function (el, stampa) {
    let pA = 0.4, pBA = 1 / 3, pBnA = 4 / 9;
    el.classList.add("s5-anim");
    const fig = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const PRE = { urna: [0.4, 3 / 9, 4 / 9, "A = «la 1ª pallina è bianca», B = «la 2ª pallina è bianca» (urna con 4 bianche e 6 nere, senza reimmissione)"],
      test: [0.01, 0.95, 0.10, "A = «la persona è malata», B = «il test è positivo» (prevalenza 1%, sensibilità 95%, specificità 90%)"],
      macchine: [0.6, 0.02, 0.05, "A = «il pezzo è della macchina 1», B = «il pezzo è difettoso»"] };
    let nota = PRE.urna[3];
    const sel = H("select", { "aria-label": "esempio" }, com, '<option value="urna">urna senza reimmissione</option><option value="test">test diagnostico</option><option value="macchine">due macchine</option>');
    const c1 = S5cur(com, "P(A)", 0, 1, 0.01, pA, v => S5n(v), v => { pA = v; nota = ""; disegna(); });
    const c2 = S5cur(com, "P(B | A)", 0, 1, 0.01, pBA, v => S5n(v), v => { pBA = v; nota = ""; disegna(); });
    const c3 = S5cur(com, "P(B | non A)", 0, 1, 0.01, pBnA, v => S5n(v), v => { pBnA = v; nota = ""; disegna(); });
    sel.addEventListener("change", () => { const p = PRE[sel.value]; pA = p[0]; pBA = p[1]; pBnA = p[2]; nota = p[3]; c1.set(pA); c2.set(pBA); c3.set(pBnA); disegna(); });
    bottone(com, "rendi A e B indipendenti", () => { pBnA = pBA; c3.set(pBnA); nota = ""; disegna(); }, true);
    function disegna() {
      fig.innerHTML = ""; const W = 560, H_ = 250;
      const s = svg(fig, W, H_); s.setAttribute("data-d", "anim-alberoS5"); s.style.maxWidth = "560px";
      const rx = 20, ry = 125, x1 = 170, x2 = 320, ys = [62, 188], yy = [[30, 94], [156, 220]];
      const pr = [[pA * pBA, pA * (1 - pBA)], [(1 - pA) * pBnA, (1 - pA) * (1 - pBnA)]];
      const pb = [[pBA, 1 - pBA], [pBnA, 1 - pBnA]];
      S("circle", { cx: rx, cy: ry, r: 4.5, fill: C.testo }, s);
      [0, 1].forEach(i => {
        S("line", { x1: rx + 6, y1: ry, x2: x1 - 15, y2: ys[i], stroke: C.blu, "stroke-width": 1.6 }, s);
        S("rect", { x: (rx + x1) / 2 - 20, y: (ry + ys[i]) / 2 - 12, width: 40, height: 18, fill: "#fff" }, s);
        S("text", { x: (rx + x1) / 2, y: (ry + ys[i]) / 2 + 2, "font-size": 13, "text-anchor": "middle", fill: C.verde, "font-weight": 700 }, s, S5n(i ? 1 - pA : pA));
        S("circle", { cx: x1, cy: ys[i], r: 14, fill: "#fff", stroke: C.blu }, s); S5etich(s, x1, ys[i] + 5, "A", i === 1);
        [0, 1].forEach(j => {
          const y = yy[i][j], rosso = j === 0;
          S("line", { x1: x1 + 15, y1: ys[i], x2: x2 - 15, y2: y, stroke: rosso ? C.rosso : C.blu, "stroke-width": rosso ? 2.2 : 1.4 }, s);
          S("rect", { x: (x1 + x2) / 2 - 20, y: (ys[i] + y) / 2 - 13, width: 40, height: 18, fill: "#fff" }, s);
          S("text", { x: (x1 + x2) / 2, y: (ys[i] + y) / 2 + 1, "font-size": 13, "text-anchor": "middle", fill: C.verde, "font-weight": 700 }, s, S5n(pb[i][j]));
          S("circle", { cx: x2, cy: y, r: 14, fill: "#fff", stroke: rosso ? C.rosso : C.blu }, s); S5etich(s, x2, y + 5, "B", j === 1);
          S("rect", { x: 350, y: y - 9, width: Math.max(0.5, 190 * pr[i][j]), height: 14, fill: rosso ? "#f3c3c3" : C.bluc, stroke: rosso ? C.rosso : C.blu, "stroke-width": 0.8 }, s);
          S("text", { x: 352, y: y + 3, "font-size": 12, fill: C.testo, "font-weight": 700 }, s, S5n(pr[i][j], 4));
        });
      });
      S("text", { x: 350, y: 14, "font-size": 11, fill: C.grigio, "font-style": "italic" }, s, "prodotti lungo i percorsi");
      const pB = pr[0][0] + pr[1][0], pAB = pB > 0 ? pr[0][0] / pB : NaN;
      lett.innerHTML = (nota ? nota + ". " : "") + `P(<i>B</i>) = ${S5n(pA)} · ${S5n(pBA)} + ${S5n(1 - pA)} · ${S5n(pBnA)} ≈ <b>${S5n(pB, 4)}</b> (probabilità totale, percorsi rossi). ` +
        (pB > 0 ? `P(<i>A</i>${S5bar}<i>B</i>) ≈ ${S5n(pr[0][0], 4)} : ${S5n(pB, 4)} ≈ <b>${S5n(pAB, 4)}</b> (teorema di Bayes), contro P(<i>A</i>) = ${S5n(pA)}. ` : "P(B) = 0, quindi P(A | B) non è definita. ") +
        (Math.abs(pBA - pBnA) < 1e-9 ? "Con P(B | A) = P(B | non A) gli eventi sono indipendenti e P(A | B) = P(A)." : "");
    }
    disegna();
  };

  /* S5-3 ─ Diecimila persone e un test diagnostico */
  ANIM.testS5 = function (el, stampa) {
    const PREV = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 30, 50];
    let ip = 3, sens = 95, spec = 90;
    el.classList.add("s5-anim");
    const fig = H("div", {}, el), box = H("div", { class: "s5-scorre" }, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    S5cur(com, "prevalenza", 0, PREV.length - 1, 1, ip, v => S5n(PREV[v], 1) + "%", v => { ip = v; disegna(); });
    S5cur(com, "sensibilità", 50, 99.9, 0.1, sens, v => S5n(v, 1) + "%", v => { sens = v; disegna(); });
    S5cur(com, "specificità", 50, 99.9, 0.1, spec, v => S5n(v, 1) + "%", v => { spec = v; disegna(); });
    const COL = [C.rosso, "#f2b48a", "#6e9be0", "#dfe8f5"];
    function disegna() {
      const N = 10000, M = Math.round(N * PREV[ip] / 100), VP = Math.round(M * sens / 100), FN = M - VP, S_ = N - M, VN = Math.round(S_ * spec / 100), FP = S_ - VN;
      fig.innerHTML = ""; const NC = 200, NR = 50, lato = 2.5, GW = NC * lato, GH = NR * lato, W = GW + 8, H_ = GH + 56;
      const s = svg(fig, W, H_); s.setAttribute("data-d", "anim-testS5"); s.style.maxWidth = "520px";
      const g = S("g", { "shape-rendering": "crispEdges" }, s);
      const seq = [[VP, 0], [FN, 1], [FP, 2], [VN, 3]];
      const colore = i => { let a = 0; for (const [n, c] of seq) { if (i < a + n) return c; a += n; } return 3; };
      for (let r = 0; r < NR; r++) { let j = 0;
        while (j < NC) { const c = colore(r * NC + j); let q = j; while (q < NC && colore(r * NC + q) === c) q++;
          S("rect", { x: 4 + j * lato, y: 4 + r * lato, width: (q - j) * lato, height: lato, fill: COL[c] }, g); j = q; } }
      for (let t = 10; t < NR; t += 10) S("line", { x1: 4, y1: 4 + t * lato, x2: 4 + GW, y2: 4 + t * lato, stroke: "#fff", "stroke-width": 0.7 }, g);
      for (let t = 10; t < NC; t += 10) S("line", { x1: 4 + t * lato, y1: 4, x2: 4 + t * lato, y2: 4 + GH, stroke: "#fff", "stroke-width": 0.7 }, g);
      S("rect", { x: 4, y: 4, width: GW, height: GH, fill: "none", stroke: C.testo, "stroke-width": 0.8 }, s);
      [["malati, test +", 0], ["malati, test −", 1], ["sani, test +", 2], ["sani, test −", 3]].forEach(([t, c], i) => {
        const x = 6 + (i % 2) * (W / 2), y = GH + 24 + Math.floor(i / 2) * 20;
        S("rect", { x, y: y - 11, width: 13, height: 13, fill: COL[c], stroke: C.testo, "stroke-width": 0.6 }, s); S("text", { x: x + 18, y, "font-size": 12, fill: C.testo }, s, t); });
      box.innerHTML = `<table class="tab tab-freq s5-tab s5-cifre"><tr><th></th><th>test +</th><th>test −</th><th>totale</th></tr>` +
        `<tr><th>malati</th><td style="color:${C.rosso};font-weight:700">${S5mig(VP)}</td><td>${S5mig(FN)}</td><td>${S5mig(M)}</td></tr>` +
        `<tr><th>sani</th><td style="color:${C.blu};font-weight:700">${S5mig(FP)}</td><td>${S5mig(VN)}</td><td>${S5mig(S_)}</td></tr>` +
        `<tr class="tot"><td>totale</td><td>${S5mig(VP + FP)}</td><td>${S5mig(FN + VN)}</td><td>10\u00a0000</td></tr></table>`;
      const vpp = VP + FP > 0 ? VP / (VP + FP) : NaN, vpn = FN + VN > 0 ? VN / (FN + VN) : NaN;
      lett.innerHTML = `Fra i ${S5mig(VP + FP)} positivi i malati sono ${S5mig(VP)}, quindi P(<i>M</i>${S5bar}+) ≈ <b>${S5pc(vpp)}</b>. ` +
        `Fra i negativi i sani sono ${S5mig(VN)} su ${S5mig(FN + VN)}, quindi P(${S5ev("M", true)}${S5bar}−) ≈ ${S5pc(vpn, 2)}. ` +
        (FP > VP ? "I falsi positivi sono più dei malati positivi, quindi un test positivo è poco affidabile." : "I malati positivi sono più dei falsi positivi.") +
        (Math.abs(M * sens / 100 - VP) > 1e-9 || Math.abs(S_ * spec / 100 - VN) > 1e-9 || Math.abs(N * PREV[ip] / 100 - M) > 1e-9 ? " I numeri della tabella sono arrotondati all'unità." : "");
    }
    disegna();
  };

  /* S5-4 ─ Il gioco delle tre porte: una partita alla volta o molte partite simulate */
  ANIM.montyS5 = function (el, stampa) {
    let auto = 1, scelta = -1, aperta = -1, fase = 0, esito = "";
    const vinte = { resta: 0, cambia: 0 }, giocate = { resta: 0, cambia: 0 };
    let sim = null;
    el.classList.add("s5-anim");
    const fig = H("div", {}, el), graf = H("div", {}, el), lett = H("div", { class: "lettura" }, el), com = H("div", { class: "comandi" }, el);
    const bR = bottone(com, "resta", () => decidi(false)), bC = bottone(com, "cambia", () => decidi(true));
    bottone(com, "nuova partita", () => { nuova(); disegna(); }, true);
    bottone(com, "simula 100 partite", () => simula(100), true);
    bottone(com, "simula 1000 partite", () => simula(1000), true);
    let seme = 20261218;   /* nella stampa i numeri casuali sono sempre gli stessi */
    const rnd = stampa ? () => (seme = (seme * 1103515245 + 12345) % 2147483648) / 2147483648 : Math.random;
    const caso = n => Math.floor(rnd() * n);
    function nuova() { auto = caso(3); scelta = -1; aperta = -1; fase = 0; esito = ""; }
    function scegli(k) { if (fase !== 0) return; scelta = k; const capre = [0, 1, 2].filter(d => d !== scelta && d !== auto); aperta = capre[caso(capre.length)]; fase = 1; disegna(); }
    function decidi(cambia) { if (fase !== 1) return; const fin = cambia ? [0, 1, 2].find(d => d !== scelta && d !== aperta) : scelta;
      const v = fin === auto, k = cambia ? "cambia" : "resta"; giocate[k]++; if (v) vinte[k]++; scelta = fin; fase = 2;
      esito = v ? "Hai vinto l'auto!" : "Hai trovato una capra."; disegna(); }
    function simula(n) { let r = 0, c = 0; for (let i = 0; i < n; i++) { const a = caso(3), s0 = caso(3); if (a === s0) r++; else c++; }
      sim = { n, r, c }; disegna(); }
    function disegna() {
      fig.innerHTML = ""; const W = 360, H_ = 160; const s = svg(fig, W, H_); s.setAttribute("data-d", "anim-montyS5"); s.style.maxWidth = "380px";
      for (let k = 0; k < 3; k++) {
        const x = 20 + k * 114, g = S("g", { class: "s5-porta", tabindex: fase === 0 ? 0 : -1, role: "button", "aria-label": `porta ${k + 1}` }, s);
        const aperto = k === aperta || fase === 2;
        S("rect", { x, y: 26, width: 94, height: 118, fill: aperto ? "#f3ead8" : "#c98d52", stroke: k === scelta ? C.rosso : C.testo, "stroke-width": k === scelta ? 3 : 1.6 }, g);
        if (aperto) S("text", { x: x + 47, y: 98, "font-size": 15, "text-anchor": "middle", fill: k === auto ? C.verde : C.testo, "font-weight": 700 }, g, k === auto ? "AUTO" : "capra");
        else S("text", { x: x + 47, y: 92, "font-size": 30, "text-anchor": "middle", fill: "#fff", "font-weight": 700 }, g, String(k + 1));
        if (k === scelta) S("path", { d: `M${x + 39} 4 h16 l-8 14 z`, fill: C.rosso }, s);
        g.addEventListener("click", () => scegli(k)); g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); scegli(k); } });
      }
      bR.disabled = bC.disabled = fase !== 1;
      graf.innerHTML = "";
      if (sim) { const g = svg(graf, 360, 70); g.style.maxWidth = "380px";
        [["resta", sim.r], ["cambia", sim.c]].forEach(([t, v], i) => { const y = 12 + i * 28;
          S("text", { x: 60, y: y + 12, "font-size": 12, "text-anchor": "end", fill: C.testo }, g, t);
          S("rect", { x: 66, y, width: 260 * v / sim.n, height: 16, fill: i ? C.verdec : C.aranc, stroke: i ? C.verde : C.arancio }, g);
          S("text", { x: 70 + 260 * v / sim.n, y: y + 12, "font-size": 12, fill: C.testo, "font-weight": 700 }, g, S5n(v / sim.n, 3)); }); }
      const st = k => giocate[k] ? `${vinte[k]} su ${giocate[k]}` : "nessuna partita";
      lett.innerHTML = (fase === 0 ? "Scegli una porta cliccandola. " : fase === 1 ? `Hai scelto la porta ${scelta + 1}; il conduttore apre la porta ${aperta + 1}, con la capra. Resti o cambi? ` : esito + " ") +
        `Vittorie di chi resta ${st("resta")}, di chi cambia ${st("cambia")}.` +
        (sim ? ` Simulazione di ${sim.n} partite. Chi resta vince ${sim.r} volte (frequenza ${S5n(sim.r / sim.n, 3)}), chi cambia ${sim.c} volte (frequenza ${S5n(sim.c / sim.n, 3)}). Le probabilità sono 1/3 e 2/3.` : "");
    }
    if (stampa) { auto = 1; scelta = 0; aperta = 2; fase = 1; simula(1000); }
    else { nuova(); disegna(); }
  };
  /* ==== FINE CAPITOLO S5 ==== */
  /* ==== CAPITOLO G10 ==== */
  /* strumenti comuni del capitolo G10 (geometria dello spazio): proiezione ortogonale con la vista ruotabile */
  const G10c = { k: "#2a2620", c1: "#c8373b", c2: "#1f4fa3", c3: "#1a7a50", c4: "#6b47b8", o: "#b4501a", g: "#8a8577" };
  const G10l = { k: "#ece6d8", c1: "#f6d5d5", c2: "#dbe6f7", c3: "#d6ede0", c4: "#e6ddf6", o: "#fbe3cf", g: "#eeeae0" };
  const G10n = (v, d) => { const k = Math.pow(10, d === undefined ? 2 : d); const r = Math.round(v * k) / k; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  /* vista: az (gradi, dall'asse x verso l'asse y), el (gradi sopra l'orizzonte); restituisce dx, su, occhio */
  function G10vista(az, el) {
    const a = az * Math.PI / 180, e = el * Math.PI / 180;
    return { dx: [-Math.sin(a), Math.cos(a), 0], su: [-Math.sin(e) * Math.cos(a), -Math.sin(e) * Math.sin(a), Math.cos(e)], oc: [Math.cos(e) * Math.cos(a), Math.cos(e) * Math.sin(a), Math.sin(e)] };
  }
  const G10dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const G10sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const G10cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  function G10pt(v, P, sc, cx, cy) { return [cx + sc * G10dot(P, v.dx), cy - sc * G10dot(P, v.su)]; }
  /* mesh dei solidi: [vertici, facce, gruppi (0 = superficie laterale liscia, 1, 2 = basi)] */
  function G10mesh(nome) {
    const V = [], F = [], g = [], N = 40;
    const reg = (n, r, z, rot) => [...Array(n)].map((_, k) => { const t = (rot || 0) + 2 * Math.PI * k / n; return [r * Math.cos(t), r * Math.sin(t), z]; });
    if (nome === "cubo" || nome === "prisma") {
      const n = nome === "cubo" ? 4 : 6, r = nome === "cubo" ? Math.SQRT2 : 1.2, h = nome === "cubo" ? 2 : 2.4, rot = nome === "cubo" ? Math.PI / 4 : 0;
      V.push(...reg(n, r, -h / 2, rot), ...reg(n, r, h / 2, rot));
      F.push([...Array(n)].map((_, k) => n - 1 - k), [...Array(n)].map((_, k) => n + k));
      for (let k = 0; k < n; k++) F.push([k, (k + 1) % n, n + (k + 1) % n, n + k]);
      return [V, F, null];
    }
    if (nome === "piramide") {
      V.push(...reg(4, 1.5, -1.1, Math.PI / 4), [0, 0, 1.7]);
      F.push([3, 2, 1, 0]); for (let k = 0; k < 4; k++) F.push([k, (k + 1) % 4, 4]);
      return [V, F, null];
    }
    if (nome === "ottaedro") {
      V.push([1.5, 0, 0], [0, 1.5, 0], [-1.5, 0, 0], [0, -1.5, 0], [0, 0, 1.5], [0, 0, -1.5]);
      for (let k = 0; k < 4; k++) { F.push([k, (k + 1) % 4, 4]); F.push([(k + 1) % 4, k, 5]); }
      return [V, F, null];
    }
    if (nome === "tetraedro") {
      V.push([1.6, 0, -0.65], [-0.8, 1.386, -0.65], [-0.8, -1.386, -0.65], [0, 0, 1.6]);
      F.push([2, 1, 0], [0, 1, 3], [1, 2, 3], [2, 0, 3]);
      return [V, F, null];
    }
    /* cilindro, cono, tronco di cono */
    const r0 = 1.4, r1 = nome === "cilindro" ? 1.4 : nome === "cono" ? 0 : 0.7, h = 2.6;
    V.push(...reg(N, r0, -h / 2));
    if (r1 > 0) V.push(...reg(N, r1, h / 2)); else V.push([0, 0, h / 2]);
    F.push([...Array(N)].map((_, k) => N - 1 - k)); g.push(1);
    if (r1 > 0) { F.push([...Array(N)].map((_, k) => N + k)); g.push(2); }
    for (let k = 0; k < N; k++) {
      if (r1 > 0) F.push([k, (k + 1) % N, N + (k + 1) % N, N + k]); else F.push([k, (k + 1) % N, N]);
      g.push(0);
    }
    return [V, F, g];
  }

  /* G10-1 ─ Dimostrazioni passo passo: stesso motore di ANIM.g7_passi, con le figure e i passaggi di window.G10_PASSI */
  ANIM.g10_passi = function (el, stampa) {
    const salva = window.G7_PASSI;
    window.G7_PASSI = window.G10_PASSI || {};
    try { ANIM.g7_passi(el, stampa); } finally { window.G7_PASSI = salva; }
  };

  /* ======== G10 ─ Animazioni con il motore delle figure (docente, 18/12/2026, notte) ========
     A ogni cambiamento (cursore, pulsante o rotazione) l'animazione costruisce un modello 3D nello stesso formato delle
     figure (G10mod: punti, spigoli, curve, sfere, contorni apparenti, etichette, più i corpi con il loro colore) e lo disegna
     con G10disegnaModello: parti nascoste calcolate, ordine dei riempimenti calcolato nello spazio (G10ordinaCorpi),
     etichette sistemate senza sovrapporsi, con l'isteresi e il movimento morbido delle figure. Inquadratura (docente,
     19/12/2026): la sfera che contiene tutte le posizioni dei cursori al centro del riquadro, scala fissa (× zoom). Nelle sezioni (Cavalieri, scodella) i solidi sono tutti disegnati nello
     stesso modo (docente, 19/12/2026: niente pezzi più chiari o più scuri); appaiono più chiari solo dove stanno dietro a un
     piano semitrasparente (piano secante, piano d'appoggio). Il contorno rosso delle sezioni si disegna sempre pieno, sopra. */
  function G10mod(az, el, opz) {
    opz = opz || {};
    const M = { az, el, sc0: 1, ox0: 0, oy0: 0, W0: 0, H0: 0, fs: opz.fs || 15, scala: opz.scala || 5, nasc: opz.nasc === false ? 0 : 1,
      OCC: [], cmd: [], corpi: [] };
    M.seg = (a, b, col, w, vis, dentro) => M.cmd.push(["s", 0, 0, a, b, col, w, vis === undefined ? -1 : vis, dentro || 0]);
    M.curva = (pts, col, w, vis, dentro) => M.cmd.push(["c", 0, 0, pts, col, w, vis === undefined ? -1 : vis, dentro || 0]);
    M.cerchio = (C, r, col, w, vis, dentro, n) => M.curva(G10cerchio3(C, [0, 0, 1], r, n || 72), col, w, vis, dentro);
    M.cont = (C0, C1, r0, r1, col, w, salta, dentro) => M.cmd.push(["g", 0, 0, C0, C1, r0, r1, col, w, salta || 0, dentro || 0]);
    M.csf = (C, r, zmin, zmax, col, w, vis) => M.cmd.push(["k", 0, 0, C, r, zmin, zmax, col, w, vis === undefined ? -1 : vis]);
    M.sfera = (C, r, col, w, f, op) => { M.cmd.push(["S", 0, 0, C, r, col, w, f, op]); M.OCC.push({ t: 1, C, r, own: 0 }); };
    M.punto = (nome, P, col, pal) => M.cmd.push(["P", 0, 0, nome, nome, P, col || "k", pal ? 1 : 0, 0]);
    M.pallino = (P, col) => M.cmd.push(["d", 0, 0, P, col || "k"]);
    M.testo = (P, t, col, ang, dist, size) => M.cmd.push(["x", 0, 0, P, t, col || "k", 0, 0, 0, size || 0, 0, ang, dist || 0]);
    M.corpo = b => { b.id = ++G10idc; if (b.opaco === undefined) b.opaco = true; if (b.op === undefined) b.op = 1; M.corpi.push(b); return b.id; };
    /* bordi di un gruppo di solidi di rotazione con l'asse verticale (docente, 19/12/2026, pomeriggio: bordi che mancavano).
       Per ogni corpo: le generatrici di contorno e TUTTE e due le circonferenze di base, ciascuna attribuita al proprio corpo;
       la parte coperta da un altro corpo (per esempio da una moneta spostata appoggiata sopra) la calcola il motore. Una
       circonferenza in comune fra due corpi con lo stesso asse e lo stesso raggio è una giuntura: si disegna una volta sola
       (opz.giunture: monete, fette) o, se la superficie continua, solo dove è contorno apparente (vaso fatto di tronchi di
       cono con pendenze diverse: il pezzo sotto rivolto verso chi guarda e quello sopra no, o il contrario; con la stessa
       pendenza mai). opz.salta(z): quote da non disegnare (il
       contorno della sezione è disegnato a parte); opz.n: punti di ogni circonferenza. */
    M.bordiRot = (pezzi, col, w, opz) => {
      opz = opz || {};
      const eq = (a, b) => Math.abs(a - b) < 1e-9, fatte = [];
      pezzi = pezzi.filter(Boolean);
      pezzi.forEach(b => {
        M.cont(b.C0, b.C1, b.r0, b.r1, col, w, b.id);
        [[b.C0, b.r0], [b.C1, b.r1]].forEach(([C, r]) => {
          if (!(r > 1e-9) || (opz.salta && opz.salta(C[2]))) return;
          const stessa = (D, rr) => eq(D[0], C[0]) && eq(D[1], C[1]) && eq(D[2], C[2]) && eq(rr, r);
          const altro = pezzi.find(d => d !== b && (stessa(d.C0, d.r0) || stessa(d.C1, d.r1)));
          if (altro) {      /* giuntura */
            if (fatte.some(([D, rr]) => stessa(D, rr))) return;
            fatte.push([C, r]);
            if (!opz.giunture) {
              /* superficie che continua con un'altra pendenza (vaso fatto di tronchi di cono): la giuntura è un bordo solo dove
                 è contorno apparente, cioè dove uno dei due pezzi è rivolto verso chi guarda e l'altro no */
              const v = G10vista(M.az, M.el), kz = d => (d.r0 - d.r1) / (d.C1[2] - d.C0[2]), ka = kz(b), kb = kz(altro);
              if (Math.abs(ka - kb) < 1e-9) return;
              const Q = G10cerchio3(C, [0, 0, 1], r, opz.n || 72).slice(0, -1);
              G10archi(Q, q => { const cx = (q[0] - C[0]) / r, cy = (q[1] - C[1]) / r, o = cx * v.oc[0] + cy * v.oc[1];
                return (o + ka * v.oc[2] > 0) !== (o + kb * v.oc[2] > 0); }).forEach(arco => M.curva(arco, col, w, -1, b.id));
              return;
            }
          }
          M.cerchio(C, r, col, w, -1, b.id, opz.n || 72);
        });
      });
    };
    return M;
  }
  /* disegno di un modello di un'animazione nella sua svg; extra = disegno piano aggiunto (non ruota, non si ingrandisce).
     Inquadratura (docente, 19/12/2026): opz.F = cornice (sfera che contiene tutte le posizioni dei cursori: la misura non
     cambia muovendoli né ruotando), opz.reg = riquadro del disegno 3D (di solito tutto il viewBox); zoom del cursore «Zoom». */
  /* Caricamento veloce (20/12/2026): M e opz.F possono essere funzioni (modello e cornice si calcolano solo quando si disegna).
     Il primo disegno di un'animazione, sullo schermo, si rimanda a quando l'animazione si avvicina (G10pigro: svg vuota della
     sua misura fino ad allora); un disegno chiesto dopo (cursore, pulsante, rotazione, controlli automatici) la sveglia subito. */
  function G10disegnaAnim(s, M, mem, et, extra, opz) {
    if (s._g10dorme === undefined) s._g10dorme = !document.body.classList.contains("pagina-stampa") && !!G10io;
    if (s._g10dorme) {
      const primo = !s._g10attesa;
      if (primo) { G10pigro(s, () => { s._g10dorme = false; G10disegnaAnim(s, M, mem, et, extra, opz); }); s._g10passo = opz && opz.F && opz.F.passo; return null; }
      s._g10dorme = false; G10fatto(s);
    }
    opz = opz || {};
    if (typeof M === "function") M = M();
    const vb = (s.getAttribute("viewBox") || "0 0 400 300").split(/[\s,]+/).map(Number);
    if (!s._g10cid) s._g10cid = "g10k" + (++G10nr);
    const R = s._g10, ris = G10disegnaModello(M, M.az, M.el, vb, mem, { F: typeof opz.F === "function" ? opz.F() : opz.F, reg: opz.reg || vb, zoom: R ? R.zoom : 1, cid: s._g10cid, unisci: true });
    s.innerHTML = ris.svg + (extra || "");
    G10animaEtichette(s, et, ris.lab);
    s._g10ultimo = { M, ris };       /* per i controlli automatici (controlla_animazioni_g10.py) */
    return ris;
  }
  /* cornice di un'animazione: unione delle voci dei modelli di più stati (le posizioni estreme dei cursori) */
  const G10corniceStati = modelli => G10cornice([].concat(...modelli.map(G10vociModello)));
  /* cornice di un'animazione che si può preparare a pezzi (caricamento veloce, 20/12/2026): f() la dà subito (calcolandola
     tutta, se serve); f.passo() fa un pezzo del calcolo e dice se è finito (G10lavora: un pezzo per momento libero) */
  function G10corniceAPezzi(modelli) {
    let F = null, g = null;
    const passo = () => {
      if (F) return true;
      if (!g) { g = G10corniceGen([].concat(...modelli().map(G10vociModello))); return false; }
      const r = g.next(); if (r.done) { F = r.value; return true; }
      return false;
    };
    const f = () => { while (!passo()); return F; };
    f.passo = passo;
    return f;
  }
  const G10spigoli = (V, F) => {     /* spigoli di un poliedro (una volta sola ciascuno) */
    const visti = new Set(), out = [];
    F.forEach(f => f.forEach((a, j) => { const b = f[(j + 1) % f.length], k = a < b ? a + "-" + b : b + "-" + a; if (!visti.has(k)) { visti.add(k); out.push([V[a], V[b]]); } }));
    return out;
  };
  /* scala attuale di un'animazione (per la regola della vista isometrica) */
  const G10scalaOra = (s, d) => (s._g10ultimo && s._g10ultimo.ris.mappa ? s._g10ultimo.ris.mappa.s : d);

  /* G10-2 ─ Solidi che ruotano: si sceglie il solido e lo si gira nel visualizzatore 3D (sul computer anche trascinandolo con il mouse o con le frecce) */
  ANIM.g10_solidi = function (el, stampa) {
    const stato = { az: 25, el: 22, nome: "cubo" }, mem = {}, et = {};
    const NOMI = { cubo: "cubo", prisma: "prisma esagonale", piramide: "piramide quadrangolare", tetraedro: "tetraedro", ottaedro: "ottaedro", cilindro: "cilindro", cono: "cono", tronco: "tronco di cono", sfera: "sfera" };
    const COL = { cubo: "o", prisma: "c2", piramide: "c3", tetraedro: "c1", ottaedro: "c2", cilindro: "c2", cono: "c3", tronco: "o", sfera: "c4" };
    const box = H("div", {}, el); const W = 420, Hh = 300;
    const s = svg(box, W, Hh); s.style.maxWidth = "440px"; s.style.margin = "0 auto"; s.style.display = "block"; s.setAttribute("data-d", "anim-g10-solidi");
    s.dataset.chiave = "g10solidi"; /* chiave fissa: il disegno cambia mentre il solido ruota, la descrizione resta (js/descrizioni-figure.js) */
    const lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    function costruisci(nome) {
      const M = G10mod(stato.az, stato.el, { scala: 2 });
      if (nome === "sfera") {
        M.sfera([0, 0, 0], 1.6, "k", 2.2, "c4", .75);
        M.curva(G10cerchio3([0, 0, 0], [0, 0, 1], 1.6, 72), "k", 1.6);       /* equatore e meridiano: dietro tratteggiati */
        M.curva(G10cerchio3([0, 0, 0], [0, 1, 0], 1.6, 72), "k", 1.6);
        M.pallino([0, 0, 0]);
      } else if (["cilindro", "cono", "tronco"].includes(nome)) {
        const r0 = 1.4, r1 = nome === "cilindro" ? 1.4 : nome === "cono" ? 0 : 0.7, C0 = [0, 0, -1.3], C1 = [0, 0, 1.3];
        const id = M.corpo({ t: "rot", C0, C1, r0, r1, col: COL[nome], op: .75, N: 64 });
        M.cerchio(C0, r0, "k", 2.2, -1, 0, 96); if (r1 > 0) M.cerchio(C1, r1, "k", 2.2, -1, 0, 96);
        M.cont(C0, C1, r0, r1, "k", 2.2, id);
      } else {
        const [V, F] = G10mesh(nome);
        M.corpo({ t: "poli", V, F, col: COL[nome], op: .75 });
        G10spigoli(V, F).forEach(([a, b]) => M.seg(a, b, "k", 2.2));
      }
      return M;
    }
    /* una sola cornice per i nove solidi: cambiando solido la misura non cambia */
    let Fc = null;
    const cornice = () => Fc || (Fc = G10corniceStati(Object.keys(NOMI).map(costruisci)));
    function disegna() {
      G10disegnaAnim(s, () => costruisci(stato.nome), mem, et, "", { F: cornice });
      lett.innerHTML = `Solido → <b>${NOMI[stato.nome]}</b>. Per girarlo usa il pulsante «Ruota in 3D» in alto a destra della figura (sul computer anche trascinandola con il mouse o con le frecce della tastiera). Gli spigoli nascosti sono tratteggiati.`;
    }
    s._g10anim = { stato, disegna, nomi: Object.keys(NOMI), scegli: k => { stato.nome = k; disegna(); } };
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      const bs = Object.keys(NOMI).map(k => [k, bottone(com, NOMI[k], () => { stato.nome = k; bs.forEach(([k2, b]) => b.classList.toggle("secondario", k2 !== k)); disegna(); }, k !== "cubo")]);
      G10animRuota(s, stato, disegna, { az: 25, el: 22 }, () => {
        if (stato.nome === "sfera") return [[], [], G10scalaOra(s, 70)];
        const [V, F] = G10mesh(stato.nome), sp = [];
        F.forEach(f => { if (f.length <= 6) f.forEach((a, j) => sp.push([V[a], V[f[(j + 1) % f.length]]])); });
        return [F.some(f => f.length > 6) ? [] : V, sp, G10scalaOra(s, 70)];
      });
    }
    disegna();
  };

  /* G10-3 ─ Lo sviluppo del cubo e della piramide: le facce ruotano attorno agli spigoli della base */
  ANIM.g10_sviluppo = function (el, stampa) {
    let t = stampa ? 0.55 : 0, tipo = "cubo";
    const stato = { az: 30, el: 30 }, mem = {}, et = {};
    const box = H("div", {}, el); const W = 440, Hh = 300;
    const s = svg(box, W, Hh); s.style.maxWidth = "460px"; s.style.margin = "0 auto"; s.style.display = "block"; s.setAttribute("data-d", "anim-g10-sviluppo");
    s.dataset.chiave = "g10sviluppo"; /* chiave fissa: il disegno cambia ruotando */
    const lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    function facce(t, tipo) {
      const out = [], l = 2, ap = tipo === "cubo" ? 2 : Math.hypot(1, 2), g0 = tipo === "cubo" ? Math.PI / 2 : Math.atan2(2, 1);
      const g = g0 + t * (Math.PI - g0);
      out.push({ p: [[0, 0, 0], [l, 0, 0], [l, l, 0], [0, l, 0]], c: "c2" });
      /* cerniere: punto di partenza, direzione lungo lo spigolo, direzione verso l'interno della base */
      const cern = [[[0, 0, 0], [1, 0, 0], [0, 1, 0]], [[l, 0, 0], [0, 1, 0], [-1, 0, 0]], [[l, l, 0], [-1, 0, 0], [0, -1, 0]], [[0, l, 0], [0, -1, 0], [1, 0, 0]]];
      cern.forEach(([A, u, w], i) => {
        const dir = [0, 1, 2].map(k => Math.cos(g) * w[k] + (k === 2 ? Math.sin(g) : 0));
        const P = (x, y) => [0, 1, 2].map(k => A[k] + x * u[k] + y * dir[k]);
        if (tipo === "cubo") {
          out.push({ p: [P(0, 0), P(l, 0), P(l, l), P(0, l)], c: i % 2 ? "c3" : "o" });
          if (i === 2) {   /* la faccia superiore è attaccata alla faccia di fondo */
            const B = P(0, l);
            const ang = 2 * g - Math.PI;   /* angolo della faccia superiore: 0 a cubo chiuso, 180° a cubo aperto */
            const d2 = [0, 1, 2].map(k => Math.cos(ang) * w[k] + (k === 2 ? Math.sin(ang) : 0));
            const Q = (x, y) => [0, 1, 2].map(k => B[k] + x * u[k] + y * d2[k]);
            out.push({ p: [Q(0, 0), Q(l, 0), Q(l, l), Q(0, l)], c: "c1" });
          }
        } else out.push({ p: [P(0, 0), P(l, 0), P(l / 2, ap)], c: "c3" });
      });
      return out;
    }
    const c0 = [1, 1, 0];
    function costruisci(t, tipo) {
      const M = G10mod(stato.az, stato.el, { scala: 3 });
      const ff = facce(t, tipo), F = ff.map(f => f.p.map(q => G10sub(q, c0))), visti = new Set();
      ff.forEach((f, i) => M.corpo({ t: "piatto", P: F[i], col: f.c, op: .88 }));
      const chiave = q => q.map(x => Math.round(x * 1e6)).join(",");
      F.forEach(P => P.forEach((a, j) => {
        const b = P[(j + 1) % P.length], k1 = chiave(a) + "|" + chiave(b), k2 = chiave(b) + "|" + chiave(a);
        if (visti.has(k1) || visti.has(k2)) return; visti.add(k1); M.seg(a, b, "k", 1.8);
      }));
      return M;
    }
    /* cornice: tutte le aperture (da chiuso ad aperto) del cubo e della piramide */
    let Fc = null;
    const cornice = () => Fc || (Fc = G10corniceStati([].concat(...["cubo", "piramide"].map(tp => [...Array(21)].map((_, i) => costruisci(i / 20, tp))))));
    function disegna() {
      G10disegnaAnim(s, () => costruisci(t, tipo), mem, et, "", { F: cornice });
      const perc = Math.round(t * 100);
      lett.innerHTML = t === 0 ? (tipo === "cubo" ? "Il cubo è chiuso. Sposta il cursore per aprirlo." : "La piramide è chiusa. Sposta il cursore per aprirla.") :
        t === 1 ? `Lo sviluppo è completo, ${tipo === "cubo" ? "sei quadrati a forma di croce" : "un quadrato e quattro triangoli isosceli congruenti"}. L'area dello sviluppo è l'area totale del solido.` :
        `Apertura ${perc}%. Ogni faccia laterale ruota attorno a uno spigolo della base.`;
    }
    s._g10anim = { stato, disegna, poni: (x, tp) => { t = x; if (tp) tipo = tp; disegna(); } };
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      cursore(com, "Apertura (%)", 0, 100, 0, x => { t = x / 100; disegna(); });
      const b1 = bottone(com, "Cubo", () => { tipo = "cubo"; b1.classList.remove("secondario"); b2.classList.add("secondario"); disegna(); });
      const b2 = bottone(com, "Piramide", () => { tipo = "piramide"; b2.classList.remove("secondario"); b1.classList.add("secondario"); disegna(); }, true);
      G10animRuota(s, stato, disegna, { az: 30, el: 30 }, () => { const P = [], Sp = []; facce(t, tipo).forEach(f => f.p.forEach((q, j) => { P.push(q); Sp.push([q, f.p[(j + 1) % f.p.length]]); })); return [P, Sp, G10scalaOra(s, 60)]; });
    }
    disegna();
  };

  /* G10-4 ─ Le sezioni del cubo: un piano perpendicolare alla diagonale DF (o parallelo alla base) che si sposta */
  ANIM.g10_sezioni = function (el, stampa) {
    let pos = 50, modo = "diag";
    const stato = { az: 25, el: 22 }, mem = {}, et = {};
    const box = H("div", {}, el); const W = 420, Hh = 300;
    const s = svg(box, W, Hh); s.style.maxWidth = "440px"; s.style.margin = "0 auto"; s.style.display = "block"; s.setAttribute("data-d", "anim-g10-sezioni");
    s.dataset.chiave = "g10sezioni"; /* chiave fissa: il disegno cambia ruotando */
    const lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    const l = 2, Vn = { A: [l, 0, 0], B: [l, l, 0], C: [0, l, 0], D: [0, 0, 0], E: [l, 0, l], F: [l, l, l], G: [0, l, l], H: [0, 0, l] };
    const Fc = [["A", "D", "C", "B"], ["E", "F", "G", "H"], ["A", "B", "F", "E"], ["B", "C", "G", "F"], ["C", "D", "H", "G"], ["D", "A", "E", "H"]];
    const SP = ["AB", "BC", "CD", "DA", "EF", "FG", "GH", "HE", "AE", "BF", "CG", "DH"];
    const c0 = [1, 1, 1];
    const V = Object.keys(Vn).map(k => G10sub(Vn[k], c0)), idx = Object.fromEntries(Object.keys(Vn).map((k, i) => [k, i]));
    function sezione() {
      const n = modo === "diag" ? [1, 1, 1] : modo === "obliquo" ? [2, 3, 4] : [0, 0, 1];
      const lim = modo === "diag" ? Math.sqrt(3) : modo === "obliquo" ? 9 / Math.sqrt(29) : 1, d = -lim + 2 * lim * pos / 100;   /* il piano è n · P = d·|n| */
      const nn = Math.hypot(...n), u = n.map(x => x / nn);
      const pts = [];
      SP.forEach(e => {
        const P = V[idx[e[0]]], Q = V[idx[e[1]]], a = G10dot(P, u) - d, b = G10dot(Q, u) - d;
        if (Math.abs(a) < 1e-9) pts.push(P); if (Math.abs(b) < 1e-9) pts.push(Q);
        if (a * b < -1e-12) pts.push(P.map((x, k) => x + (Q[k] - x) * a / (a - b)));
      });
      const un = []; pts.forEach(p => { if (!un.some(q => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < 1e-7)) un.push(p); });
      if (un.length >= 3) {
        const c = [0, 1, 2].map(k => un.reduce((a, p) => a + p[k], 0) / un.length);
        const e1 = G10sub(un[0], c), e2 = G10cr(u, e1);
        un.sort((p, q) => Math.atan2(G10dot(G10sub(p, c), e2), G10dot(G10sub(p, c), e1)) - Math.atan2(G10dot(G10sub(q, c), e2), G10dot(G10sub(q, c), e1)));
      }
      return un;
    }
    function costruisci(un) {
      /* il cubo è trasparente (vetro): nasconde i propri spigoli di dietro (tratteggiati) ma non la sezione, che sta dentro
         e si vede attraverso le facce davanti (contorno della sezione dichiarato sempre pieno, come nelle figure) */
      const M = G10mod(stato.az, stato.el, { scala: 2 });
      M.corpo({ t: "poli", V, F: Fc.map(f => f.map(k => idx[k])), col: "k", op: .4 });
      SP.forEach(e => M.seg(V[idx[e[0]]], V[idx[e[1]]], "k", 2.2));
      if (un.length >= 3) {
        M.corpo({ t: "piatto", P: un, col: "c1", op: .85, opaco: false });
        M.curva(un.concat([un[0]]), "c1", 2.6, 1);
      }
      Object.keys(Vn).forEach((k, i) => M.punto(k, V[i]));
      return M;
    }
    let Fk = null;
    const cornice = () => Fk || (Fk = G10corniceStati([costruisci([])]));     /* la sezione è dentro il cubo */
    function disegna() {
      const un = sezione();
      let nome = "nessuna sezione (il piano non taglia il cubo)";
      G10disegnaAnim(s, () => costruisci(un), mem, et, "", { F: cornice });
      if (un.length >= 3) {
        const lati = un.map((p, i) => Math.hypot(...G10sub(un[(i + 1) % un.length], p)));
        const reg = Math.max(...lati) - Math.min(...lati) < 1e-6;
        nome = { 3: "un triangolo", 4: "un quadrilatero", 5: "un pentagono", 6: "un esagono" }[un.length] || "un punto";
        if (modo === "diag") nome = (un.length === 3 ? "un triangolo equilatero" : reg ? "un esagono regolare" : "un esagono con i lati alternativamente uguali");
        else if (modo === "base") nome = "un quadrato congruente alla base";
        if (modo === "diag") nome += ` con il lato ${reg ? "di " + G10n(lati[0] * 3, 2) + " cm" : "di " + G10n(Math.min(...lati) * 3, 2) + " cm e di " + G10n(Math.max(...lati) * 3, 2) + " cm"}`;
        else if (modo === "base") nome += ` con il lato di ${G10n(lati[0] * 3, 2)} cm`;
      } else if (un.length) nome = "un solo vertice del cubo";
      lett.innerHTML = `Cubo di spigolo 6 cm. ${modo === "diag" ? "Piano perpendicolare alla diagonale DF" : modo === "obliquo" ? "Piano inclinato rispetto a tutte le facce" : "Piano parallelo alla base ABCD"} → la sezione è <b>${nome}</b>.`;
    }
    s._g10anim = { stato, disegna, poni: (x, m) => { pos = x; if (m) modo = m; disegna(); } };
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      cursore(com, "Posizione del piano", 0, 100, 50, x => { pos = x; disegna(); });
      const bm = [["diag", "Perpendicolare a DF"], ["obliquo", "Piano inclinato"], ["base", "Parallelo alla base"]].map(([m, t]) =>
        [m, bottone(com, t, () => { modo = m; bm.forEach(([m2, b]) => b.classList.toggle("secondario", m2 !== modo)); disegna(); }, m !== "diag")]);
      G10animRuota(s, stato, disegna, { az: 25, el: 22 }, () => [Object.values(Vn), SP.map(e => [Vn[e[0]], Vn[e[1]]]), G10scalaOra(s, 72)]);
    }
    disegna();
  };

  /* archi (in ordine) dei punti di una curva chiusa Q che soddisfano cond */
  function G10archi(Q, cond) {
    const n = Q.length, ok = Q.map(cond), i0 = ok.findIndex(x => !x), out = [];
    if (i0 < 0) return [Q.concat([Q[0]])];
    let corsa = [];
    for (let j = 1; j <= n; j++) { const i = (i0 + j) % n; if (ok[i]) corsa.push(Q[i]); if ((!ok[i] || j === n) && corsa.length) { if (corsa.length > 1) out.push(corsa); corsa = []; } }
    return out;
  }
  const G10ellisse = (P, C, r, N) => [...Array(N || 72)].map((_, i) => { const t = 2 * Math.PI * i / (N || 72); return P([C[0] + r * Math.cos(t), C[1] + r * Math.sin(t), C[2]]); });
  /* parte di un solido di rotazione fra le quote za e zb (za < zb) con il piano secante a quota zp: se sta dalla parte di chi
     guarda è trasparente («spaccato»), se no opaca; le basi sul piano sono colorate come la sezione */
  function G10pezzoRot(M, C, za, zb, ra, rb, col, op, zp, sopra, sez, cap0, cap1, N) {
    if (zb - za < 1e-9) return null;
    const vicino = sopra ? za >= zp - 1e-9 : zb <= zp + 1e-9;
    const b = { t: "rot", C0: [C[0], C[1], za], C1: [C[0], C[1], zb], r0: ra, r1: rb, col, op, opaco: true, vicino, N: N || 40,
      cap0: Math.abs(za - zp) < 1e-9 ? { col: sez.col, buco: sez.buco } : cap0, cap1: Math.abs(zb - zp) < 1e-9 ? { col: sez.col, buco: sez.buco } : cap1 };
    M.corpo(b); return b;
  }

  /* G10-5 ─ Il principio di Cavalieri: due pile di fette cilindriche uguali, una diritta e una spostata, disegnate nello
     spazio (si possono ruotare); un piano orizzontale le taglia alla stessa altezza.
     Cellulare (docente, 19/12/2026): sui dispositivi touch e sugli schermi stretti le fette sono al massimo G10FETTEMOB.
     Misura (iPhone 12 simulato, CPU rallentata 4 volte con CDP, 8 fette): disegno ≈ 13 ms + osservatori della pagina ≈ 8 ms
     + impaginazione ≈ 9 ms, intervallo fra i fotogrammi con la pittura ≈ 50 ms, oltre 33 ms: quindi 5. Sul computer fino a 40. */
  const G10FETTEMOB = 5;
  ANIM.g10_cavalieri = function (el, stampa) {
    const mob = !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches) || window.innerWidth <= 600;
    const NFMAX = mob ? G10FETTEMOB : 40;
    let sp = stampa ? 60 : 0, nf = Math.min(8, NFMAX);
    const stato = { az: 25, el: 18 }, ini = { az: 25, el: 18 }, R = 2, Hp = 8, yA = -3.6, yB = 2.6, SP = 3, mem = {}, et = {};
    const box = H("div", {}, el); const W = 460, Hh = 340, REG = [0, 30, W, Hh - 30];     /* in alto la legenda */
    const s = svg(box, W, Hh); s.style.maxWidth = "480px"; s.style.margin = "0 auto"; s.style.display = "block"; s.setAttribute("data-d", "anim-g10-cavalieri");
    s.dataset.chiave = "g10cavalieri"; /* chiave fissa: il disegno cambia ruotando, la descrizione resta (js/descrizioni-figure.js) */
    const lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    const centro = (y0, k, spost, nf) => [0, y0 + spost * SP * Math.sin(Math.PI / 2 * k / Math.max(1, nf - 1)), 0];
    function costruisci(sp, nf, perCornice) {
      const v = G10vista(stato.az, stato.el), hf = Hp / nf;
      const M = G10mod(stato.az, stato.el, { scala: 8, nasc: false });
      M.campMin = 8;          /* fette basse: bastano meno campioni lungo le generatrici (fluidità con 40 fette) */
      const sopra = v.oc[2] >= 0;
      /* piano d'appoggio (visto da sopra) */
      const suolo = [[-3.2, -6.4, 0], [-3.2, 8, 0], [3.2, 8, 0], [3.2, -6.4, 0]];
      if (v.oc[2] > 0) M.corpo({ t: "piatto", P: suolo, col: "g", op: .7, prio: -1 });
      suolo.forEach((p, i) => M.seg(p, suolo[(i + 1) % 4], "g", 1.2));
      /* fette: corpi del motore (l'ordine di disegno lo calcola G10ordinaCorpi); la fetta tagliata dal piano è divisa in due */
      const kz = Math.floor(nf / 2), zk = (kz + 0.5) * hf;
      [[yA, 0, "c2"], [yB, sp / 100, "c3"]].forEach(([y0, f, col]) => {
        const pz = [];
        for (let k = 0; k < nf; k++) {
          const C = centro(y0, k, f, nf), z0 = k * hf, z1 = (k + 1) * hf;
          (k === kz ? [[z0, zk], [zk, z1]] : [[z0, z1]]).forEach(([za, zb]) => {
            const b = G10pezzoRot(M, C, za, zb, R, R, col, 1, zk, sopra, { col: "c1", buco: 0 }, null, null, 32);
            if (b) { b.Nd = 64; pz.push(b); }
          });
        }
        /* bordi delle fette (M.bordiRot): le giunture della pila diritta una volta sola; nella pila spostata la base sopra
           di una fetta e la base sotto della fetta che le sta sopra, ognuna con il suo corpo; sul piano secante c'è il
           contorno rosso della sezione */
        const nv = nf > 24 ? 28 : nf > 12 ? 36 : 48;          /* punti di ogni bordo (meno punti con molte fette: fluidità) */
        M.bordiRot(pz, col, 1.2, { giunture: true, n: nv, salta: z => Math.abs(z - zk) < 1e-9 });
      });
      /* piano secante (trasparente, bordo tratteggiato) e contorno delle due sezioni */
      const pz = [[-3.2, -6.4, zk], [-3.2, 8, zk], [3.2, 8, zk], [3.2, -6.4, zk]];
      M.corpo({ t: "piatto", P: pz, col: "c1", op: .22, opaco: false, prio: 1 });
      pz.forEach((p, i) => M.seg(p, pz[(i + 1) % 4], "c1", 1.4, 0));
      [[yA, 0], [yB, sp / 100]].forEach(([y0, f]) => M.cerchio(G10add3(centro(y0, kz, f, nf), [0, 0, zk]), R, "c1", 2.4, 1, 0, 72));
      return M;
    }
    /* cornice: tutte le posizioni dei cursori (spostamento 0–100 %, da 2 a 40 fette) */
    const cornice = G10corniceAPezzi(() => [[0, 2], [100, 2], [50, 3], [100, 8], [100, 40], [0, 40]].map(([a, b]) => costruisci(a, b, true)));
    /* legenda fissa in alto (i nomi delle pile non stanno nello spazio: con la sfera che contiene tutto, due scritte lunghe
       sopra le pile costringerebbero a rimpicciolire molto il disegno) */
    const sw = (x, c, t) => `<rect x="${x}" y="9" width="13" height="13" rx="2" fill="${G10l[c]}" stroke="${G10c[c]}" stroke-width="1.5"/><text x="${x + 19}" y="20.5" font-size="15" font-family="serif" fill="${G10c[c]}">${t}</text>`;
    const legenda = sw(W / 2 - 170, "c2", "pila diritta") + sw(W / 2 + 30, "c3", "pila spostata");
    function disegna() {
      G10disegnaAnim(s, () => costruisci(sp, nf), mem, et, legenda, { F: cornice, reg: REG });
      lett.innerHTML = `Ogni pila, alta 8 cm, è formata da ${nf} fette uguali, cilindri con il raggio 2 cm e l'altezza ${Number.isInteger(800 / nf) ? "" : "circa "}${G10n(8 / nf, 2)} cm. ` +
        `Alla stessa altezza le due pile hanno fette con la stessa area, 4π cm<sup>2</sup> (le sezioni rosse del piano tratteggiato), quindi hanno lo stesso volume, 4π · 8 = 32π cm<sup>3</sup>, comunque si spostino le fette.`;
    }
    s._g10anim = { stato, disegna, nfmax: NFMAX, poni: (a, b) => { sp = a; nf = b; disegna(); } };
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      cursore(com, "Spostamento della pila", 0, 100, 0, x => { sp = x; disegna(); });
      cursore(com, "Numero di fette", 2, NFMAX, nf, x => { nf = x; disegna(); });
      G10animRuota(s, stato, disegna, ini, null, { elMin: -60, elMax: 85 });
    }
    disegna();
  };

  /* G10-6 ─ La scodella di Galileo nello spazio (si può ruotare): la scodella (cilindro meno la semisfera) e il cono, tagliati
     da un piano orizzontale a distanza d dalla base superiore; sotto, le due sezioni viste dall'alto */
  ANIM.g10_scodella = function (el, stampa) {
    let d = 3;
    const R = 5, stato = { az: 25, el: 22 }, ini = { az: 25, el: 22 }, yS = -6.6, yC = 6.6, mem = {}, et = {};
    const box = H("div", {}, el); const W = 480, Hh = 372, Halto = 302;
    const s = svg(box, W, Hh); s.style.maxWidth = "500px"; s.style.margin = "0 auto"; s.style.display = "block"; s.setAttribute("data-d", "anim-g10-scodella");
    s.dataset.chiave = "g10scodella"; /* chiave fissa: il disegno cambia ruotando, la descrizione resta */
    const lett = H("div", { class: "lettura", "aria-live": "polite" }, el);
    const REG = [0, 0, W, Halto - 2];         /* riquadro del disegno 3D; sotto, le sezioni viste dall'alto */
    function costruisci(d, perCornice) {
      const v = G10vista(stato.az, stato.el);
      const zs = R - d, ri = Math.sqrt(R * R - d * d), sopra = v.oc[2] >= 0;
      const M = G10mod(stato.az, stato.el, { scala: 12 });
      const sez = { col: "c1" };
      /* scodella: cilindro (pieno, viola) con la semisfera tolta; l'apertura in alto è chiara. Diviso dal piano: sotto la
         sezione è una corona circolare (foro di raggio √(r² − d²)) */
      const B0 = [0, yS, 0], B1 = [0, yS, R], apert = { col: "#fbfaf7" };
      const sezS = d < 1e-9 ? apert : { col: "c1", buco: ri };
      const s1 = G10pezzoRot(M, B0, 0, zs, R, R, "c4", .8, zs, sopra, sezS, null, null, 64);
      const s2 = G10pezzoRot(M, B0, zs, R, R, R, "c4", .8, zs, sopra, sezS, null, apert, 64);
      [s1, s2].forEach(b => { if (b) M.cont(b.C0, b.C1, R, R, "k", 1.9, b.id); });
      M.cerchio(B0, R, "k", 1.9, -1, (s1 || s2).id, 96); M.cerchio(B1, R, "k", 1.9, -1, (s2 || s1).id, 96);
      M.csf(B1, R, null, R, "c4", 1.6, 0);          /* la semisfera tolta, dentro il materiale: tratteggiata */
      /* cono con il vertice V nel centro della base superiore, dentro un cilindro grigio uguale (solo il contorno) */
      const C0 = [0, yC, 0], C1 = [0, yC, R];
      const cil = M.corpo({ t: "rot", C0, C1, r0: R, r1: R, col: null, opaco: false, N: 64 });
      M.cerchio(C0, R, "g", 1.2, -1, cil, 96); M.cerchio(C1, R, "g", 1.2, -1, cil, 96); M.cont(C0, C1, R, R, "g", 1.2, cil);
      const c1 = G10pezzoRot(M, C0, 0, zs, R, d, "c3", .8, zs, sopra, sez, null, null, 64);
      const c2 = G10pezzoRot(M, C0, zs, R, d, 0, "c3", .8, zs, sopra, sez, null, null, 64);
      [c1, c2].forEach(b => { if (b) M.cont(b.C0, b.C1, b.r0, b.r1, "k", 1.9, b.id); });
      M.cerchio(C0, R, "k", 1.9, -1, (c1 || c2).id, 96);
      /* piano a distanza d dalla base superiore e contorni delle due sezioni */
      const pz = [[-5.9, -12.5, zs], [-5.9, 12.5, zs], [5.9, 12.5, zs], [5.9, -12.5, zs]];
      M.corpo({ t: "piatto", P: pz, col: "c1", op: .2, opaco: false, prio: 1 });
      pz.forEach((p, i) => M.seg(p, pz[(i + 1) % 4], "c1", 1.3, 0));
      M.cerchio([0, yS, zs], R, "c1", 2, 1, 0, 96); if (ri > 1e-9 && d > 1e-9) M.cerchio([0, yS, zs], ri, "c1", 2, 1, 0, 96);
      if (d > 0.05) M.cerchio([0, yC, zs], d, "c1", 2, 1, 0, 72);
      /* punti O, V (i nomi dei due solidi sono sotto, accanto alle sezioni viste dall'alto) */
      M.pallino(B1); M.pallino(C1);
      M.testo(B1, "O", "k", 90, 0); M.testo(C1, "V", "k", 90, 0);
      return M;
    }
    let Fc = null;
    const cornice = () => Fc || (Fc = G10corniceStati([0, 2.5, 5].map(x => costruisci(x, true))));
    function disegna() {
      const ri = Math.sqrt(R * R - d * d);
      /* le due sezioni viste dall'alto, in piccolo (non ruotano) */
      const ysz = Halto + 34, us = 5.4, f = G10f;
      const tx = (x, t, an) => `<text x="${x}" y="${ysz + 5}" font-size="12" text-anchor="${an}" fill="${G10c.g}" font-family="serif" stroke="#fff" stroke-width="3" paint-order="stroke">${t}</text>`;
      const extra = `<line x1="20" y1="${Halto}" x2="${W - 20}" y2="${Halto}" stroke="${G10c.g}" stroke-width=".8"/>` +
        `<circle cx="170" cy="${ysz}" r="${f(R * us)}" fill="${G10l.c1}" stroke="${G10c.c1}" stroke-width="1.5"/>` +
        `<circle cx="170" cy="${ysz}" r="${f(ri * us)}" fill="#fff" stroke="${G10c.c1}" stroke-width="1.5"/>` +
        `<circle cx="310" cy="${ysz}" r="${f(Math.max(d * us, 0.8))}" fill="${G10l.c1}" stroke="${G10c.c1}" stroke-width="1.5"/>` +
        tx(170 - R * us - 8, "scodella, dall'alto", "end").replace(`fill="${G10c.g}"`, `fill="${G10c.c4}"`) + tx(310 + R * us + 8, "cono, dall'alto", "start").replace(`fill="${G10c.g}"`, `fill="${G10c.c3}"`);
      G10disegnaAnim(s, () => costruisci(d), mem, et, extra, { F: cornice, reg: REG });
      const a = Math.PI * d * d;
      lett.innerHTML = d === 0 ? "Con <i>d</i> = 0 il piano tocca l'orlo. La sezione della scodella è soltanto una circonferenza, quella del cono è un punto. È il paradosso discusso da Galileo." :
        `Raggio <i>r</i> = 5 cm, distanza dalla base superiore <i>d</i> = ${d} cm. Corona circolare della scodella → π(5<sup>2</sup> − ${G10n(ri * ri, 2)}) = ${G10n(d * d, 2)}π cm<sup>2</sup>; ` +
        `cerchio del cono → π · ${d}<sup>2</sup> = ${G10n(d * d, 2)}π cm<sup>2</sup> ≈ ${G10n(a, 2)} cm<sup>2</sup>. Le due sezioni hanno sempre la stessa area.`;
    }
    s._g10anim = { stato, disegna, poni: x => { d = x; disegna(); } };
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      cursore(com, "Distanza d dalla base superiore (cm)", 0, 5, 3, x => { d = x; disegna(); });
      G10animRuota(s, stato, disegna, ini, null, { elMin: -60, elMax: 85 });
    }
    disegna();
  };
  /* ======== G10 ─ Solidi ruotabili (richiesta del docente del 18/12/2026) ========
     Ogni figura 3D disegnata da geoG10.Fig3 porta nella radice il suo modello (attributo data-g10m: vista iniziale, scala,
     oggetti opachi, comandi con le coordinate 3D). Questo codice trova le figure con il modello e le rende ruotabili
     (come, più sotto, «Figure ruotabili: immagine normale nella pagina, visualizzatore 3D a parte»: pulsante «Ruota in 3D»,
     visualizzatore; sul computer anche il mouse e i tasti freccia nella pagina). A ogni nuova vista la figura si ridisegna
     in assonometria ortogonale (stessa proiezione di geoG10.Vista) ricalcolando le parti nascoste (campioni lungo le linee
     contro facce, piani e sfere opachi, come Fig3.svg), le generatrici di contorno di cilindri, coni e tronchi, il contorno
     apparente delle sfere, la sagoma colorata dei solidi di rotazione, e risistemando le etichette (come Fig.svg) in modo che
     non si coprano. «Vista iniziale» rimette il disegno originale (quello dei PDF); «Isometrica» usa az = 45°,
     el = arctan(1/√2) ≈ 35,26°, spostata di pochi gradi se due punti o un punto e uno spigolo cadono uno sull'altro (G10iso).
     Nella pagina per la stampa (body.pagina-stampa) non si aggiunge nulla. */
  const G10iso = { az: 45, el: Math.atan(Math.SQRT1_2) * 180 / Math.PI };
  const G10LU = G10l, G10CO = G10c;
  const G10f = v => { const r = Math.round(v * 10) / 10; return r === 0 ? "0" : String(r); };     /* come toFixed(1) senza ",0", più veloce */
  const G10add3 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const G10mul3 = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
  const G10n3 = a => Math.hypot(a[0], a[1], a[2]);
  const G10u3 = a => { const l = G10n3(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const G10lerp3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const G10esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  /* versori perpendicolari a n (come geoG10.base_ort) e punti di una circonferenza dello spazio (come geoG10.cerchio3) */
  function G10baseOrt(n) {
    n = G10u3(n); const t = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
    const e1 = G10u3(G10cr(n, t)); return [e1, G10cr(n, e1)];
  }
  function G10cerchio3(C, n, r, k) {
    const [e1, e2] = G10baseOrt(n), out = [];
    for (let i = 0; i <= k; i++) { const t = 2 * Math.PI * i / k; out.push(G10add3(C, G10add3(G10mul3(e1, r * Math.cos(t)), G10mul3(e2, r * Math.sin(t))))); }
    return out;
  }
  /* curva del modello: lista di punti oppure ['o', centro, raggio, e1, e2, passo in gradi, numero di punti] */
  function G10curva(c) {
    if (c[0] !== "o") return c;
    const [, C, r, e1, e2, pd, n] = c, p = pd * Math.PI / 180, out = [];
    for (let i = 0; i < n; i++) out.push(G10add3(C, G10add3(G10mul3(e1, r * Math.cos(p * i)), G10mul3(e2, r * Math.sin(p * i)))));
    return out;
  }
  /* inviluppo convesso 2D (sagoma dei solidi di rotazione, come geoG10._inviluppo) */
  function G10inviluppo(pts) {
    const P = pts.map(q => [q[0], q[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    if (P.length < 3) return P;
    const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], hi = [];
    for (const q of P) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (let i = P.length - 1; i >= 0; i--) { const q = P[i]; while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], q) <= 0) hi.pop(); hi.push(q); }
    return lo.slice(0, -1).concat(hi.slice(0, -1));
  }
  /* punto q strettamente dentro il poligono 2D, lontano almeno m dal bordo (come geoG10._dentro) */
  function G10dentro(q, poly, m) {
    const n = poly.length; let ins = false;
    for (let i = 0; i < n; i++) {
      const a = poly[i], b = poly[(i + 1) % n];
      if ((a[1] > q[1]) !== (b[1] > q[1])) { const x = a[0] + (q[1] - a[1]) * (b[0] - a[0]) / (b[1] - a[1]); if (q[0] < x) ins = !ins; }
    }
    if (!ins) return false;
    for (let i = 0; i < n; i++) {
      const a = poly[i], b = poly[(i + 1) % n], ab = [b[0] - a[0], b[1] - a[1]], L2 = ab[0] * ab[0] + ab[1] * ab[1];
      if (L2 < 1e-30) continue;
      const t = Math.max(0, Math.min(1, ((q[0] - a[0]) * ab[0] + (q[1] - a[1]) * ab[1]) / L2));
      if (Math.hypot(q[0] - a[0] - t * ab[0], q[1] - a[1] - t * ab[1]) < m) return false;
    }
    return true;
  }
  /* generatrici di contorno di un solido di rotazione con l'asse verticale (come Fig3._contorno) */
  function G10contorno(v, C0, C1, r0, r1) {
    const hh = C1[2] - C0[2], o = v.oc, kz = (r0 - r1) / hh, R = Math.hypot(o[0], o[1]), out = [];
    if (R < 1e-9) return out;
    const phi = Math.atan2(o[1], o[0]), c = -o[2] * kz / R;
    if (Math.abs(c) > 1) return out;
    [1, -1].forEach(sg => { const t = phi + sg * Math.acos(c), e = [Math.cos(t), Math.sin(t), 0]; out.push([G10add3(C0, G10mul3(e, r0)), G10add3(C1, G10mul3(e, r1))]); });
    return out;
  }
  /* caratteri visibili di un'etichetta (per stimarne la larghezza, come geoG10._vis) */
  function G10vis(t) {
    return String(t).replace(/<tspan[^>]*font-size="(\d+)%"[^>]*>(.*?)<\/tspan>/g, (m, p, x) => "x".repeat(Math.max(1, Math.round(x.length * +p / 100))))
      .replace(/<[^>]+>/g, "").replace(/&\w+;/g, "x");
  }
  function G10segRett(p, q, R) {
    const [x0, y0, x1, y1] = R, dentro = a => x0 <= a[0] && a[0] <= x1 && y0 <= a[1] && a[1] <= y1;
    if (dentro(p) || dentro(q)) return true;
    const dx = q[0] - p[0], dy = q[1] - p[1]; let t0 = 0, t1 = 1;
    for (const [pp, qq] of [[-dx, p[0] - x0], [dx, x1 - p[0]], [-dy, p[1] - y0], [dy, y1 - p[1]]]) {
      if (Math.abs(pp) < 1e-12) { if (qq < 0) return false; }
      else { const t = qq / pp; if (pp < 0) { if (t > t1) return false; t0 = Math.max(t0, t); } else { if (t < t0) return false; t1 = Math.min(t1, t); } }
    }
    return t0 <= t1;
  }
  const G10rr = (A, B, m) => !(A[2] + (m || 0) <= B[0] || B[2] + (m || 0) <= A[0] || A[3] + (m || 0) <= B[1] || B[3] + (m || 0) <= A[1]);
  function G10rettTesto(tx, ty, sz, testo, anc) {
    const w = Math.max(1, G10vis(testo).length) * sz * 0.62 + 2, hh = sz * 0.8;
    const x0 = anc === "start" ? tx : anc === "end" ? tx - w : tx - w / 2, yc = ty - sz * 0.33;
    return [x0, yc - hh / 2, x0 + w, yc + hh / 2];
  }
  /* sistemazione delle etichette (come Fig.svg): ognuna prova le direzioni intorno a quella preferita, a distanze crescenti,
     finché non tocca linee, punti o etichette già messe. Durante la rotazione libera due etichette non si coprono mai:
     se non c'è un posto libero da tutto, si accetta di toccare una linea ma non un'altra etichetta.
     Isteresi (docente, 18/12/2026, sera): d.prec = posto scelto nel disegno precedente ({j, mi}: scarto di 22,5° · j dalla
     direzione preferita, distanza numero mi). Il posto di prima si tiene finché è libero; si passa a un posto «migliore»
     (più vicino alla direzione preferita) solo se è libero con un margine di 5 px; se il posto di prima si occupa, si prova
     prima il posto più vicino a esso. Così, ruotando, un'etichetta non salta avanti e indietro fra due lati di una retta. */
  function G10etichette(lista, ost, punti, cornice) {
    const etich = [], out = [];
    let ostL = ost;         /* linee abbastanza vicine all'etichetta che si sta sistemando (stesso risultato, più veloce) */
    const libero = (R, liv, m) => {
      const Rm = [R[0] - m, R[1] - m, R[2] + m, R[3] + m];
      if (cornice && (R[0] < cornice[0] || R[1] < cornice[1] || R[2] > cornice[2] || R[3] > cornice[3])) return false;   /* animazioni: dentro il riquadro */
      if (liv < 1) for (const [p, q] of ostL) if (G10segRett(p, q, Rm)) return false;
      if (liv < 2) for (const P of punti) if (G10rr(Rm, P)) return false;
      for (const E of etich) if (G10rr(Rm, E, 1)) return false;
      return true;
    };
    lista.forEach(d => {
      const q = d.q, sz = d.sz;
      if (ost.length > 200) {
        const rag = (d.dist || (sz * 0.55 + 6 + 0.25 * sz)) * 3.2 + Math.max(1, G10vis(d.tw).length) * sz * 0.62 + 2 * sz + 20;
        ostL = ost.filter(([a, b]) => !(Math.max(a[0], b[0]) < q[0] - rag || Math.min(a[0], b[0]) > q[0] + rag || Math.max(a[1], b[1]) < q[1] - rag || Math.min(a[1], b[1]) > q[1] + rag));
      } else ostL = ost;
      const posto = (ang, molt) => {
        let anc = d.anc || "middle";
        if (ang === null) return [q[0], q[1] + sz * 0.35, anc];
        const r = ang * Math.PI / 180;
        const dd = (d.dist || (sz * 0.55 + 6 + (d.pt ? 0.25 * sz * Math.abs(Math.sin(r)) : 0))) * molt;
        let tx = q[0] + dd * Math.cos(r); const ty = q[1] - dd * Math.sin(r) + sz * 0.35;
        if (!d.pt && anc === "middle" && Math.abs(Math.cos(r)) > 0.6) {
          anc = Math.cos(r) > 0 ? "start" : "end";
          tx = q[0] + (anc === "start" ? 5 + (dd - 11) * 0.6 : -5 - (dd - 11) * 0.6);
        }
        return [tx, ty, anc];
      };
      const cand = [];
      if (d.ang === null) cand.push({ ang: null, molt: 1, j: 0, mi: -1 });
      if (d.fisso && d.ang === null) { const [tx, ty, anc] = posto(null, 1), R = G10rettTesto(tx, ty, sz, d.tw, anc); etich.push(R); out.push([tx, ty, anc, R, 0, -1]); return; }   /* scritta sul solido (curiosità): al suo punto */
      const a0 = d.ang === null ? 90 : d.ang;
      [1, 1.4, 1.9, 2.5, 3.2].forEach((molt, mi) => { for (const j of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 7, -7, 8]) cand.push({ ang: a0 + 22.5 * j, molt, j, mi }); });
      const prova = (c, liv, m) => {
        const [tx, ty, anc] = posto(c.ang, c.molt), R = G10rettTesto(tx, ty, sz, d.tw, anc);
        return libero(R, liv, m) ? [tx, ty, anc, R, c.j, c.mi] : null;
      };
      const p = d.prec, ip = p ? cand.findIndex(c => c.j === p.j && c.mi === p.mi) : -1;
      let scelto = null;
      for (let liv = 0; liv < 3 && !scelto; liv++) {
        if (ip >= 0) {
          for (let i = 0; i < ip && !scelto; i++) scelto = prova(cand[i], liv, 5);
          if (!scelto) scelto = prova(cand[ip], liv, 1.5);
          if (!scelto) {
            const vic = cand.map((c, i) => [c, i]).filter(x => x[1] !== ip)
              .sort((a, b) => (Math.abs(a[0].j - p.j) + 2 * Math.abs(a[0].mi - p.mi)) - (Math.abs(b[0].j - p.j) + 2 * Math.abs(b[0].mi - p.mi)) || a[1] - b[1]);
            for (const [c] of vic) { scelto = prova(c, liv, 1.5); if (scelto) break; }
          }
        } else for (const c of cand) { scelto = prova(c, liv, 1.5); if (scelto) break; }
      }
      if (!scelto) { const [tx, ty, anc] = posto(cand[0].ang, cand[0].molt); scelto = [tx, ty, anc, G10rettTesto(tx, ty, sz, d.tw, anc), cand[0].j, cand[0].mi]; }
      etich.push(scelto[3]); out.push(scelto);
    });
    return out;
  }
  /* movimento morbido delle etichette (docente, 18/12/2026, sera): ogni etichetta segue subito il suo punto e i piccoli
     cambiamenti continui della sua direzione; quando invece il suo posto cambia di colpo (passa dall'altra parte di una retta,
     a un'altra distanza, o il nome di un piano passa a un altro vertice), non salta: parte da dove si trovava e raggiunge il
     nuovo posto in 320 ms (andamento morbido all'inizio e alla fine). Con prefers-reduced-motion va subito al nuovo posto.
     Le etichette hanno text-anchor="middle" e data-g10et = chiave; st = memoria della figura; lab = [{k, q, c}] con q il punto
     e c il centro della base del testo (unità dell'svg). A figura ferma ogni etichetta è nel posto calcolato, senza sovrapporsi. */
  const G10ridotto = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const G10DUR = 320, G10morbido = x => x < 0.5 ? 2 * x * x : 1 - 2 * (1 - x) * (1 - x);
  function G10animaEtichette(s, st, lab) {
    st.L = st.L || {};
    const ora = performance.now(), rid = G10ridotto(), vivi = {};
    const resto = (L, t) => { const f = 1 - G10morbido(Math.min(1, (t - L.t0) / G10DUR)); return [L.E0[0] * f, L.E0[1] * f]; };
    lab.forEach(N => {
      const k = N.k; vivi[k] = 1;
      const L = st.L[k];
      if (!L) { st.L[k] = { A: N.c.slice(), q: N.q.slice(), E0: [0, 0], t0: 0 }; return; }
      const mA = [N.c[0] - L.A[0], N.c[1] - L.A[1]], mq = [N.q[0] - L.q[0], N.q[1] - L.q[1]];
      if (!rid && (Math.hypot(mA[0] - mq[0], mA[1] - mq[1]) > 6 || Math.hypot(mq[0], mq[1]) > 15)) {
        const e = resto(L, ora); L.E0 = [e[0] - mA[0], e[1] - mA[1]]; L.t0 = ora;      /* il posto è cambiato di colpo */
      } else if (rid) L.E0 = [0, 0];
      L.A = N.c.slice(); L.q = N.q.slice();
    });
    Object.keys(st.L).forEach(k => { if (!vivi[k]) delete st.L[k]; });
    const applica = t => {
      let fermo = true;
      s.querySelectorAll("text[data-g10et]").forEach(el => {
        const L = st.L[el.dataset.g10et]; if (!L) return;
        const e = resto(L, t); if (Math.hypot(e[0], e[1]) > 0.05) fermo = false;
        el.setAttribute("x", G10f(L.A[0] + e[0])); el.setAttribute("y", G10f(L.A[1] + e[1]));
      });
      return fermo;
    };
    if (applica(ora) || st.raf) return;
    const passo = t => { st.raf = applica(t) ? 0 : requestAnimationFrame(passo); };
    st.raf = requestAnimationFrame(passo);
  }
  /* direzioni preferite delle etichette nello spazio (docente, 18/12/2026, sera): per ogni etichetta del disegno iniziale
     (scritto da geoG10, con le posizioni scelte a mano o sistemate) si prende la direzione dal punto all'etichetta e la si
     esprime nello spazio, come combinazione dei versori «destra» e «su» della vista iniziale; ruotando la figura la direzione
     ruota con essa. Si salvano anche gli scarti iniziali, da cui parte il movimento morbido. */
  function G10direzioni(M, testi, mem) {
    const v0 = G10vista(M.az, M.el), ord = testi.filter(d => d.k === "pt").concat(testi.filter(d => d.k === "txt"));
    const usati = new Set(), tmp = document.createElement("span");
    const piano = t => { tmp.innerHTML = t; return tmp.textContent.trim(); };
    mem.dir = []; mem.prec = []; mem.disp = {};
    ord.forEach((d, i) => {
      if (!(d.k === "pt" || d.auto) || !d.P3) return;
      const q0 = [M.ox0 + M.sc0 * G10dot(d.P3, v0.dx), M.oy0 - M.sc0 * G10dot(d.P3, v0.su)];
      const tt = piano(d.t), c0 = G10CO[d.col] || d.col;
      let best = -1, bd = 80;
      mem.orig.forEach((o, j) => {
        if (usati.has(j) || o.t !== tt || (o.col && c0 && o.col !== c0)) return;
        const dd = Math.hypot(o.cx - q0[0], o.cy - q0[1]); if (dd < bd) { bd = dd; best = j; }
      });
      if (best < 0) return;
      usati.add(best);
      const o = mem.orig[best], ox = o.cx - q0[0], oy = o.cy - q0[1], L = Math.hypot(ox, oy);
      if (L < 1e-6) return;
      const c = ox / L, sn = -oy / L;
      mem.dir[i] = [0, 1, 2].map(k => c * v0.dx[k] + sn * v0.su[k]);
      mem.prec[i] = { j: 0, mi: 0 };
      mem.disp[String(i)] = { A: [o.cx, o.y], q: q0 };       /* posto nel disegno iniziale: da qui parte il movimento */
    });
  }

  /* lettura del modello e oggetti opachi (i solidi di rotazione diventano facce, come in Fig3._solido_rot) */
  function G10leggiModello(s) {
    let M; try { M = JSON.parse(s.getAttribute("data-g10m")); } catch (e) { return null; }
    if (!M || M[0] !== 1) return null;
    const [, az, el, sc0, ox0, oy0, W0, H0, fs, scala, nasc, occ, cmd] = M;
    const OCC = [];
    const poli = (pts, own) => {
      let nrm = G10cr(G10sub(pts[1], pts[0]), G10sub(pts[2], pts[0])), j = 2;
      while (G10n3(nrm) < 1e-12 && j + 1 < pts.length) { j++; nrm = G10cr(G10sub(pts[1], pts[0]), G10sub(pts[j], pts[0])); }
      OCC.push({ t: 0, pts, nrm, own });
    };
    occ.forEach(o => {
      if (o[0] === 0) poli(o[1], 0);
      else if (o[0] === 1) OCC.push({ t: 1, C: o[1], r: o[2], own: 0 });
      else {
        const [, C0, C1, r0, r1, k, own] = o, B0 = G10cerchio3(C0, [0, 0, 1], r0, k);
        if (r1 > 0) {
          const B1 = G10cerchio3(C1, [0, 0, 1], r1, k);
          for (let i = 0; i < k; i++) poli([B0[i], B0[i + 1], B1[i + 1], B1[i]], own);
          poli(B0.slice(0, -1), own); poli(B1.slice(0, -1), own);
        } else {
          for (let i = 0; i < k; i++) poli([B0[i], B0[i + 1], C1], own);
          poli(B0.slice(0, -1), own);
        }
      }
    });
    return { az, el, sc0, ox0, oy0, W0, H0, fs, scala, nasc, OCC, cmd };
  }

  /* ======== G10 ─ Motore unico: corpi opachi o trasparenti con l'ordine di disegno calcolato (docente, 18/12/2026, notte) ========
     Le animazioni costruiscono, a ogni cambiamento (cursore o rotazione), un modello nello stesso formato delle figure
     (comandi "s", "c", "g", "k", "S", "P", "x", …) più una lista di corpi (M.corpi), disegnati da G10disegnaModello:
       { t: "poli", V: [punti], F: [[indici]], col: colore o [colore per faccia], op, opaco }   poliedro convesso chiuso
       { t: "rot", C0, C1, r0, r1, col, cap0: { col, buco }, cap1: { col, buco }, op, opaco, N }   tronco di cono, cono o
           cilindro con l'asse verticale (cap = colore della base, buco = raggio del foro: corona circolare)
       { t: "piatto", P: [punti], col, op, opaco }                       poligono piano convesso (piano, sezione, faccia)
     Riempimenti: di ogni corpo si disegnano solo le parti rivolte verso chi guarda (facce davanti, sagoma e base visibile);
     l'ordine fra i corpi è calcolato nello spazio, coppia per coppia, solo quando le loro immagini si sovrappongono:
     1) un piano coordinato che li separa (scatole allineate agli assi), 2) il piano di una faccia di uno dei due che lascia
     l'altro tutto da una parte, 3) altrimenti un raggio di vista nel punto medio della zona comune (corpi convessi che non si
     compenetrano: l'ordine è lo stesso in tutta la zona). Poi ordinamento topologico (dal più lontano). Così una fetta bassa
     non copre mai quella alta. Linee: piene dove si vedono, tratteggiate (o omesse, se il modello non mostra le parti
     nascoste) dove un corpo opaco le copre; il campionamento è quello delle figure (G10disegnaModello.linea).
     Un corpo «trasparente» (opaco: false) non nasconde le linee degli altri; una linea può dichiarare il proprio corpo
     (dentro = id) per essere nascosta anche da esso (circonferenze di un solido trasparente: dietro tratteggiate). */
  let G10idc = 1000;
  const G10cacheCorpi = new Map();      /* geometria dei solidi di rotazione già preparati (la rotazione non li cambia) */
  function G10prepCorpo(b) {
    if (b._g) return b._g;
    if (b.t === "rot") {
      const k = [b.C0[0], b.C0[1], b.C0[2], b.C1[0], b.C1[1], b.C1[2], b.r0, b.r1, b.N || 48].join(",");
      let g = G10cacheCorpi.get(k);
      if (!g) { if (G10cacheCorpi.size > 3000) G10cacheCorpi.clear(); g = G10prepCorpo0(b); G10cacheCorpi.set(k, g); }
      if (b.id === undefined) b.id = ++G10idc;
      return (b._g = g);
    }
    return G10prepCorpo0(b);
  }
  function G10prepCorpo0(b) {
    if (b._g) return b._g;
    const g = { V: [], piani: [] };
    if (b.id === undefined) b.id = ++G10idc;
    if (b.t === "poli") {
      g.V = b.V.map(p => p.slice());
      const c = G10mul3(g.V.reduce((a, p) => G10add3(a, p), [0, 0, 0]), 1 / g.V.length);
      g.facce = b.F.map((f, i) => {
        const P = f.map(k => g.V[k]);
        let n = G10cr(G10sub(P[1], P[0]), G10sub(P[2], P[0])), j = 2;
        while (G10n3(n) < 1e-12 && j + 1 < P.length) { j++; n = G10cr(G10sub(P[1], P[0]), G10sub(P[j], P[0])); }
        n = G10u3(n); if (G10dot(n, G10sub(c, P[0])) > 0) n = G10mul3(n, -1);     /* normale verso l'esterno */
        g.piani.push({ n, d: G10dot(n, P[0]) });
        return { P, n, col: Array.isArray(b.col) ? b.col[i] : b.col };
      });
    } else if (b.t === "rot") {
      const N = b.N || 48, giro = (C, r) => [...Array(N)].map((_, i) => { const t = 2 * Math.PI * i / N; return [C[0] + r * Math.cos(t), C[1] + r * Math.sin(t), C[2]]; });
      g.B0 = b.r0 > 0 ? giro(b.C0, b.r0) : [b.C0.slice()]; g.B1 = b.r1 > 0 ? giro(b.C1, b.r1) : [b.C1.slice()];
      g.V = g.B0.concat(g.B1);
      const hh = b.C1[2] - b.C0[2], kz = (b.r0 - b.r1) / hh, cp = Math.cos(Math.PI / N);
      for (let i = 0; i < N; i++) {              /* facce laterali del poliedro inscritto */
        const t = 2 * Math.PI * (i + 0.5) / N, n = G10u3([Math.cos(t), Math.sin(t), kz]);
        const P0 = [b.C0[0] + b.r0 * cp * Math.cos(t), b.C0[1] + b.r0 * cp * Math.sin(t), b.C0[2]];
        g.piani.push({ n, d: G10dot(n, P0) });
      }
      g.piani.unshift({ n: [0, 0, -1], d: -b.C0[2] });               /* le basi per prime: escludono subito molti raggi */
      if (b.r1 > 0) g.piani.splice(1, 0, { n: [0, 0, 1], d: b.C1[2] });
      g.asse = [b.C0[0], b.C0[1], Math.max(b.r0, b.r1)];
    } else {
      g.V = b.P.map(p => p.slice());
      let n = G10cr(G10sub(g.V[1], g.V[0]), G10sub(g.V[2], g.V[0])), j = 2;
      while (G10n3(n) < 1e-12 && j + 1 < g.V.length) { j++; n = G10cr(G10sub(g.V[1], g.V[0]), G10sub(g.V[j], g.V[0])); }
      g.n = G10u3(n); g.d = G10dot(g.n, g.V[0]);
    }
    g.lo = [0, 1, 2].map(k => Math.min(...g.V.map(p => p[k]))); g.hi = [0, 1, 2].map(k => Math.max(...g.V.map(p => p[k])));
    g.dim = Math.max(1e-9, ...[0, 1, 2].map(k => g.hi[k] - g.lo[k]));
    return (b._g = g);
  }
  /* raggio X = base + t·oc: intervallo [t0, t1] dentro un corpo convesso chiuso (null se non lo attraversa) */
  function G10raggioCorpo(g, base, oc) {
    if (g.asse) {         /* solido di rotazione: il raggio deve passare a distanza ≤ r massimo dall'asse (verticale) */
      const hx = oc[0], hy = oc[1], h2 = hx * hx + hy * hy, px = base[0] - g.asse[0], py = base[1] - g.asse[1];
      const d2 = h2 < 1e-18 ? px * px + py * py : (px * hy - py * hx) * (px * hy - py * hx) / h2;
      if (d2 > g.asse[2] * g.asse[2]) return null;
    }
    let t0 = -Infinity, t1 = Infinity;
    for (const { n, d } of g.piani) {
      const a = G10dot(n, oc), r = d - G10dot(n, base);
      if (Math.abs(a) < 1e-12) { if (r < 0) return null; continue; }
      const t = r / a;
      if (a > 0) { if (t < t1) t1 = t; } else if (t > t0) t0 = t;
      if (t0 > t1) return null;
    }
    return [t0, t1];
  }
  /* inviluppo convesso 2D in senso antiorario (coordinate proiettate) e intersezione di due poligoni convessi */
  function G10interConv(A, B) {
    let out = A;
    const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    for (let i = 0; i < B.length && out.length; i++) {
      const a = B[i], b = B[(i + 1) % B.length], inp = out; out = [];
      for (let j = 0; j < inp.length; j++) {
        const p = inp[j], q = inp[(j + 1) % inp.length], sp = cr(a, b, p), sq = cr(a, b, q);
        if (sp >= 0) out.push(p);
        if ((sp >= 0) !== (sq >= 0)) { const t = sp / (sp - sq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
      }
    }
    return out;
  }
  function G10areaCentro(P) {
    let A = 0, cx = 0, cy = 0;
    for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], c = p[0] * q[1] - q[0] * p[1]; A += c; cx += (p[0] + q[0]) * c; cy += (p[1] + q[1]) * c; }
    return Math.abs(A) < 1e-14 ? [0, null] : [A / 2, [cx / (3 * A), cy / (3 * A)]];
  }
  /* separazione di due insiemi convessi 2D (assi separatori) */
  function G10sepConv(A, B, m) {
    for (const [P, Q] of [[A, B], [B, A]]) {
      const sg = G10areaCentro(P)[0] >= 0 ? 1 : -1;        /* verso di percorrenza: l'interno è a sinistra se antiorario */
      for (let i = 0; i < P.length; i++) {
        const a = P[i], b = P[(i + 1) % P.length], nx = -(b[1] - a[1]) * sg, ny = (b[0] - a[0]) * sg, L = Math.hypot(nx, ny);
        if (L < 1e-12) continue;
        const pa = nx * a[0] + ny * a[1];                   /* n punta verso l'interno di P: Q tutto dall'altra parte */
        if (Q.every(p => nx * p[0] + ny * p[1] - pa <= m * L)) return true;
      }
    }
    return false;
  }
  /* due solidi di rotazione con lo stesso asse verticale, uno sopra l'altro: +1 se B è davanti, −1 se A, null se non è il caso */
  function G10stessoAsse(A, B, oc, eps) {
    const a = A.g.asse, b = B.g.asse;
    if (!a || !b || Math.abs(a[0] - b[0]) > 1e-12 || Math.abs(a[1] - b[1]) > 1e-12 || Math.abs(oc[2]) < 1e-9) return null;
    if (A.g.hi[2] <= B.g.lo[2] + eps) return oc[2] > 0 ? 1 : -1;
    if (B.g.hi[2] <= A.g.lo[2] + eps) return oc[2] > 0 ? -1 : 1;
    return null;
  }
  /* corpi del modello vista da v: ordine di disegno e parti da riempire. sc = scala del modello (per le tolleranze) */
  function G10ordinaCorpi(corpi, v, sc) {
    const oc = v.oc, pp = P => [G10dot(P, v.dx), G10dot(P, v.su)], eps = 1e-7 * Math.max(1, sc);
    const L = corpi.map((b, i) => {
      const g = G10prepCorpo(b), p2 = g.V.map(pp);
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      p2.forEach(q => { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
      let w = 0, wmax = -Infinity;
      g.V.forEach(p => { const z = G10dot(p, oc); w += z; if (z > wmax) wmax = z; });
      const X = { b, g, i, bb: [x0, y0, x1, y1], w: w / g.V.length, wmax, _h: null };
      Object.defineProperty(X, "hull", { get() { return this._h || (this._h = G10inviluppo(p2)); } });   /* sagoma: solo se serve */
      return X;
    });
    const vicino = (A, B) => {      /* +1 se B è davanti ad A (A si disegna prima), −1 se A è davanti, 0 se non si sa */
      const ga = A.g, gb = B.g;
      for (let k = 0; k < 3; k++) {          /* 1) piano coordinato che separa */
        if (Math.abs(oc[k]) < 1e-9) continue;
        const ab = ga.hi[k] <= gb.lo[k] + eps, ba = gb.hi[k] <= ga.lo[k] + eps;
        if (ab && ba) continue;               /* complanari (spessore nullo): si decide dopo */
        if (ab) return oc[k] > 0 ? 1 : -1;
        if (ba) return oc[k] > 0 ? -1 : 1;
      }
      /* 2) piano di una faccia */
      const prova = (X, Y, segno) => {
        const pi = X.b.t === "piatto" ? [{ n: X.g.n, d: X.g.d }, { n: G10mul3(X.g.n, -1), d: -X.g.d }] : X.g.piani;
        for (const { n, d } of pi) {
          const a = G10dot(n, oc); if (Math.abs(a) < 1e-9) continue;
          let ok = true, tutti0 = true;
          for (const p of Y.g.V) { const s = G10dot(n, p) - d; if (s < -eps) { ok = false; break; } if (s > eps) tutti0 = false; }
          if (!ok) continue;
          if (tutti0 && X.b.t === "piatto") return 0;          /* due poligoni complanari */
          return (a > 0 ? 1 : -1) * segno;                     /* Y sta dalla parte esterna della faccia */
        }
        return null;
      };
      let r = prova(A, B, 1); if (r !== null) return r;
      r = prova(B, A, -1); if (r !== null) return r;
      /* 3) raggio nel punto medio della zona comune */
      const Z = G10interConv(A.hull, B.hull), [ar, cz] = G10areaCentro(Z);
      if (!cz || Math.abs(ar) < 1e-10 * sc * sc) return 0;
      const base = G10add3(G10mul3(v.dx, cz[0]), G10mul3(v.su, cz[1]));
      const prof = X => {
        if (X.b.t === "piatto") { const a = G10dot(X.g.n, oc); return Math.abs(a) < 1e-12 ? null : (X.g.d - G10dot(X.g.n, base)) / a; }
        const t = G10raggioCorpo(X.g, base, oc); return t ? t[1] : null;
      };
      const ta = prof(A), tb = prof(B);
      if (ta === null || tb === null || Math.abs(ta - tb) < eps) return 0;
      return tb > ta ? 1 : -1;
    };
    const n = L.length, dopo = L.map(() => []), entra = L.map(() => 0);
    const visibile = X => X.b.col !== null && X.b.col !== undefined && X.b.op !== 0;     /* i corpi senza colore non si disegnano */
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      const A = L[i], B = L[j];
      if (!visibile(A) || !visibile(B)) continue;
      if (A.bb[2] < B.bb[0] || B.bb[2] < A.bb[0] || A.bb[3] < B.bb[1] || B.bb[3] < A.bb[1]) continue;
      /* fette della stessa pila: separate da un piano orizzontale, l'ordine si decide subito (senza confrontare le sagome) */
      let r = G10stessoAsse(A, B, v.oc, eps);
      if (r === null && Math.abs(v.oc[2]) > 1e-9) {        /* uno sopra l'altro (piano orizzontale che li separa) */
        if (A.g.hi[2] <= B.g.lo[2] + eps && B.g.hi[2] > A.g.lo[2] + eps) r = v.oc[2] > 0 ? 1 : -1;
        else if (B.g.hi[2] <= A.g.lo[2] + eps && A.g.hi[2] > B.g.lo[2] + eps) r = v.oc[2] > 0 ? -1 : 1;
      }
      if (r === null) {
        if (A.hull.length >= 3 && B.hull.length >= 3 && G10sepConv(A.hull, B.hull, 1e-9)) continue;
        r = vicino(A, B);
      }
      if (r === 0) r = (A.b.prio || 0) !== (B.b.prio || 0) ? ((B.b.prio || 0) > (A.b.prio || 0) ? 1 : -1) : 0;
      if (r > 0) { dopo[i].push(j); entra[j]++; } else if (r < 0) { dopo[j].push(i); entra[i]++; }
    }
    /* ordinamento topologico, a parità dal più lontano; un eventuale ciclo si rompe con il più lontano */
    const fatto = L.map(() => false), ord = [];
    ord.cicli = 0;          /* cicli rotti (non dovrebbero esserci: i controlli automatici li contano come errori) */
    for (let k = 0; k < n; k++) {
      let best = -1;
      for (let i = 0; i < n; i++) if (!fatto[i] && entra[i] === 0 && (best < 0 || L[i].w < L[best].w)) best = i;
      if (best < 0) { ord.cicli++; for (let i = 0; i < n; i++) if (!fatto[i] && (best < 0 || L[i].w < L[best].w)) best = i; }
      fatto[best] = true; ord.push(L[best]); dopo[best].forEach(j => entra[j]--);
    }
    return ord;
  }
  /* parti da riempire di un corpo (coordinate proiettate), nell'ordine: sagoma, poi base visibile */
  function G10partiCorpo(L, v) {
    const b = L.b, g = L.g, oc = v.oc, pp = P => [G10dot(P, v.dx), G10dot(P, v.su)], out = [];
    if (b.col === null || b.col === undefined || b.op === 0) return out;
    if (b.t === "poli") g.facce.forEach((f, k) => { if (G10dot(f.n, oc) > 1e-9) out.push({ k: "poli", pts: f.P.map(pp), f: f.col, op: b.op, q: L.i, qp: "f" + k }); });
    else if (b.t === "piatto") out.push({ k: "poli", pts: g.V.map(pp), f: b.col, op: b.op, q: L.i, qp: "p" });
    else if (Math.abs(b.r0 - b.r1) < 1e-12 && b.r0 > 0 && Math.abs(b.C0[0] - b.C1[0]) < 1e-12 && Math.abs(b.C0[1] - b.C1[1]) < 1e-12) {
      /* cilindro con l'asse verticale: le basi si proiettano in ellissi con gli assi orizzontale e verticale (semiassi r e
         r·|sen el|), la sagoma è un rettangolo con due mezze ellissi: forme esatte e svg molto più leggero (fluidità) */
      const ry = Math.max(1e-6, b.r0 * Math.abs(v.su[2] === 0 ? 1 : Math.sqrt(Math.max(0, 1 - v.su[2] * v.su[2]))));
      const c0 = pp(b.C0), c1 = pp(b.C1);
      out.push({ k: "cil", c0, c1, rx: b.r0, ry, f: b.col, op: b.op, q: L.i, qp: "lat" });
      const cap = sopra => {
        const cp = sopra ? b.cap1 : b.cap0, col = cp && cp.col ? cp.col : b.col, buco = cp && cp.buco > 1e-9 ? Math.min(cp.buco, b.r0 * 0.9999) : 0;
        out.push({ k: "ell", c: sopra ? c1 : c0, rx: b.r0, ry, buco: buco / b.r0, f: col, op: b.op, q: L.i, qp: sopra ? "c1" : "c0" });
      };
      if (oc[2] > 1e-9) cap(true); else if (oc[2] < -1e-9) cap(false);
    }
    else {
      const NN = b.Nd || 96, giro = (C, r) => [...Array(NN)].map((_, i) => { const t = 2 * Math.PI * i / NN; return pp([C[0] + r * Math.cos(t), C[1] + r * Math.sin(t), C[2]]); });
      const e0 = b.r0 > 0 ? giro(b.C0, b.r0) : [pp(b.C0)], e1 = b.r1 > 0 ? giro(b.C1, b.r1) : [pp(b.C1)];
      out.push({ k: "poli", pts: G10inviluppo(e0.concat(e1)), f: b.col, op: b.op, q: L.i, qp: "lat" });
      const cap = (sopra) => {
        const cp = sopra ? b.cap1 : b.cap0, r = sopra ? b.r1 : b.r0, C = sopra ? b.C1 : b.C0;
        if (!(r > 0)) return;
        const col = cp && cp.col ? cp.col : b.col, buco = cp && cp.buco > 1e-9 ? cp.buco : 0;
        if (buco) out.push({ k: "anello", est: giro(C, r), int: giro(C, Math.min(buco, r * 0.9999)), f: col, op: b.op, q: L.i, qp: sopra ? "c1" : "c0" });
        else out.push({ k: "poli", pts: sopra ? e1 : e0, f: col, op: b.op, q: L.i, qp: sopra ? "c1" : "c0" });
      };
      if (oc[2] > 1e-9) cap(true); else if (oc[2] < -1e-9) cap(false);
    }
    return out;
  }
  /* disegno del modello vista da (az, el): restituisce il contenuto dell'svg; vb = viewBox della figura.
     Inquadratura (docente, 19/12/2026): opz.F = sfera che contiene tutto il modello (G10cornice), opz.zoom (1–4), opz.reg =
     riquadro del disegno 3D (di solito il viewBox): il centro della sfera va al centro del riquadro, la scala è quella per cui
     la sfera (con le etichette) sta nel riquadro, moltiplicata per lo zoom. Niente adattamento vista per vista: ruotando la
     figura non cambia misura. opz.mappa = scala e posizione date (disegno statico delle curiosità). opz.cid = id del ritaglio. */
  function G10disegnaModello(M, az, el, vb, mem, opz) {
    opz = opz || {};
    const v = G10vista(az, el), pp = P => [G10dot(P, v.dx), G10dot(P, v.su)], sc = Math.max(1e-9, M.scala);
    /* oggetti opachi proiettati */
    const occ = M.OCC.map(o => {
      if (o.t === 1) return { t: 1, c2: pp(o.C), wC: G10dot(o.C, v.oc), r: o.r, own: 0 };
      const p2 = o.pts.map(pp); let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      p2.forEach(q => { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
      return { t: 0, p2, bb: [x0, y0, x1, y1], nrm: o.nrm, p0: o.pts[0], den: G10dot(o.nrm, v.oc), own: o.own };
    });
    const marg = 1e-6 * sc;
    /* corpi (animazioni): ordine di disegno e corpi opachi per le linee */
    const ordC = M.corpi && M.corpi.length ? G10ordinaCorpi(M.corpi, v, sc) : [], occC = ordC.filter(L => L.b.opaco), perId = {};
    ordC.forEach(L => { perId[L.b.id] = L; });
    const nascCorpo = (L, P, q) => {
      if (q[0] < L.bb[0] || q[0] > L.bb[2] || q[1] < L.bb[1] || q[1] > L.bb[3]) return false;
      if (L.wmax <= G10dot(P, v.oc) + marg) return false;          /* il corpo è tutto dietro il punto */
      if ((v.oc[2] > 1e-9 && L.g.hi[2] < P[2] - marg) || (v.oc[2] < -1e-9 && L.g.lo[2] > P[2] + marg)) return false;   /* il raggio sale (scende) */
      if (L.b.t === "piatto") {
        const a = G10dot(L.g.n, v.oc); if (Math.abs(a) < 1e-12) return false;
        return (L.g.d - G10dot(L.g.n, P)) / a > marg && G10dentro(q, L.hull, marg);
      }
      const t = G10raggioCorpo(L.g, P, v.oc);
      return !!t && t[1] > marg && t[1] - Math.max(t[0], 0) > marg;
    };
    let occL = occC;          /* corpi opachi che possono coprire la linea che si sta disegnando (scelti per ingombro) */
    function nascosto(P, salta, dentro) {
      const q = pp(P), w = G10dot(P, v.oc);
      for (const L of occL) if (L.b.id !== salta && nascCorpo(L, P, q)) return true;
      if (dentro && perId[dentro] && !perId[dentro].b.opaco && nascCorpo(perId[dentro], P, q)) return true;
      for (const o of occ) {
        if (salta && o.own === salta) continue;
        if (o.t === 1) {
          const dd = Math.hypot(q[0] - o.c2[0], q[1] - o.c2[1]);
          if (dd < o.r * (1 - 1e-6) && o.wC + Math.sqrt(Math.max(0, o.r * o.r - dd * dd)) > w + marg) return true;
          continue;
        }
        if (q[0] < o.bb[0] || q[0] > o.bb[2] || q[1] < o.bb[1] || q[1] > o.bb[3]) continue;
        if (Math.abs(o.den) < 1e-9 || !G10dentro(q, o.p2, marg)) continue;
        const base = G10add3(G10mul3(v.dx, q[0]), G10mul3(v.su, q[1]));
        if (G10dot(o.nrm, G10sub(o.p0, base)) / o.den > w + marg) return true;
      }
      return false;
    }
    /* elementi piani (coordinate proiettate), come quelli che Fig3.svg passa a Fig */
    const E = [];
    const linea = (k, pts, col, w, vis, p, h, salta, ci, dentro) => {
      if (vis === -1 && occC.length > 8) {      /* molti corpi: si tengono solo quelli il cui ingombro tocca quello della linea */
        let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, w0 = Infinity;
        pts.forEach(P => { const q = pp(P), w = G10dot(P, v.oc); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); w0 = Math.min(w0, w); });
        occL = occC.filter(L => !(L.bb[2] < x0 || L.bb[0] > x1 || L.bb[3] < y0 || L.bb[1] > y1 || L.wmax <= w0 + marg));
      } else occL = occC;
      const camp = [], hv = k === "c" && vis === -1 ? pts.map(P => nascosto(P, salta, dentro)) : null;   /* curve: un calcolo per vertice */
      for (let i = 0; i < pts.length - 1; i++) {
        const nn = k === "c" ? 1 : Math.max(M.campMin || 40, Math.floor(G10n3(G10sub(pts[i + 1], pts[i])) / sc * 160));
        for (let t = 0; t < nn; t++) {
          const a = G10lerp3(pts[i], pts[i + 1], t / nn), b = G10lerp3(pts[i], pts[i + 1], (t + 1) / nn);
          let vi;
          if (vis !== -1) vi = !!vis;
          else if (k === "c") vi = !(hv[i] && hv[i + 1]);
          else vi = !nascosto(G10lerp3(a, b, 0.5), salta, dentro);
          camp.push([a, b, vi]);
        }
      }
      const corse = [];
      camp.forEach(([a, b, vi]) => { if (corse.length && corse[corse.length - 1][0] === vi) corse[corse.length - 1][1].push(b); else corse.push([vi, [a, b]]); });
      corse.forEach(([vi, q]) => {
        if (!vi && !M.nasc && vis === -1) return;
        const q2 = q.map(pp), ww = vi ? w : Math.max(1.1, w * 0.7);
        if (q2.length === 2 || k === "s") E.push({ k: "seg", a: q2[0], b: q2[q2.length - 1], col, w: ww, tr: !vi, p, h, ci });
        else E.push({ k: "pl", pts: q2, col, w: ww, tr: !vi, p, h, ci });
      });
    };
    const testi = [];
    M.cmd.forEach((c, ci) => {
      const t = c[0], p = c[1], h = c[2];
      if (t === "f") E.push({ k: "poli", pts: G10curva(c[3]).map(pp), f: c[4], op: c[5], p, h });
      else if (t === "F") {
        const [C0, C1, r0, r1] = [c[3], c[4], c[5], c[6]];
        let pts = r0 > 0 ? G10cerchio3(C0, [0, 0, 1], r0, 96).map(pp) : [pp(C0)];
        pts = pts.concat(r1 > 0 ? G10cerchio3(C1, [0, 0, 1], r1, 96).map(pp) : [pp(C1)]);
        E.push({ k: "poli", pts: G10inviluppo(pts), f: c[7], op: c[8], p, h });
      }
      else if (t === "S") {
        const C2 = pp(c[3]);
        if (c[7]) E.push({ k: "sett", C: C2, r: c[4], f: c[7], op: c[8], p, h });
        E.push({ k: "arc", C: C2, r: c[4], col: c[5], w: c[6], p, h });
      }
      else if (t === "s") linea("s", [c[3], c[4]], c[5], c[6], c[7], p, h, 0, ci, c[8]);
      else if (t === "c") linea("c", G10curva(c[3]), c[4], c[5], c[6], p, h, 0, ci, c[7]);
      else if (t === "g") G10contorno(v, c[3], c[4], c[5], c[6]).forEach(([a, b]) => linea("s", [a, b], c[7], c[8], -1, p, h, c[9], ci, c[10]));
      else if (t === "d") E.push({ k: "dot", xy: pp(c[3]), col: c[4], p, h });
      else if (t === "k") {
        /* contorno apparente della sfera: la circonferenza massima perpendicolare alla direzione di vista, solo dove
           zmin ≤ z ≤ zmax, divisa nei suoi archi (la parte che resta può essere fatta di due archi) */
        const [C, r, zmin, zmax] = [c[3], c[4], c[5], c[6]];
        G10archi(G10cerchio3(C, v.oc, r, 288).slice(0, -1), q => (zmin === null || q[2] >= zmin - 1e-9) && (zmax === null || q[2] <= zmax + 1e-9))
          .forEach(arco => linea("c", arco, c[7], c[8], c[9], p, h, 0, ci));
      }
      else if (t === "r") {
        const [V0, A, B, l0, col] = [c[3], c[4], c[5], c[6], c[7]], l = l0 || 0.075 * sc;
        const ua = G10u3(G10sub(A, V0)), ub = G10u3(G10sub(B, V0));
        const q1 = G10add3(V0, G10mul3(ua, l)), q2 = G10add3(q1, G10mul3(ub, l)), q3 = G10add3(V0, G10mul3(ub, l));
        E.push({ k: "pl", pts: [q1, q2, q3].map(pp), col, w: 1.4, tr: false, p, h });
      }
      else if (t === "m") E.push({ k: "tac", a: pp(c[3]), b: pp(c[4]), n: c[5], col: c[6], p, h });
      else if (t === "a") {
        const [V0, A, B, col, tt, r0, n, f] = [c[3], c[4], c[5], c[6], c[7], c[8], c[9], c[10]], r = r0 || 0.16 * sc;
        const u = G10u3(G10sub(A, V0)), vb0 = G10sub(B, V0), wv = G10u3(G10sub(vb0, G10mul3(u, G10dot(vb0, u))));
        const th = Math.acos(Math.max(-1, Math.min(1, G10dot(u, G10u3(vb0))))), nn = 30;
        const arco = rr => [...Array(nn + 1)].map((_, k) => G10add3(V0, G10add3(G10mul3(u, rr * Math.cos(th * k / nn)), G10mul3(wv, rr * Math.sin(th * k / nn)))));
        if (f) E.push({ k: "poli", pts: [pp(V0)].concat(arco(r).map(pp)), f: col, op: 1, p, h });
        for (let j = 0; j < Math.max(1, n); j++) E.push({ k: "pl", pts: arco(r * (1 + 0.18 * j)).map(pp), col, w: 1.6, tr: false, p, h });
        if (tt) {
          const bis = G10add3(V0, G10add3(G10mul3(u, r * 1.75 * Math.cos(th / 2)), G10mul3(wv, r * 1.75 * Math.sin(th / 2))));
          testi.push({ k: "txt", xy: pp(bis), t: tt, col, size: M.fs - 2, it: 0, w: "700", auto: false, p, h, P3: bis });
        }
      }
      else if (t === "P") {
        if (c[7]) E.push({ k: "dot", xy: pp(c[5]), col: c[6], p, h });
        testi.push({ k: "pt", xy: pp(c[5]), t: c[4], col: c[6], d: c[8], p, h, P3: c[5] });
      }
      else if (t === "x") {
        let q = pp(c[3]), ang = null;
        if (c[10]) {   /* nome di un piano: un po' dentro il poligono, vicino a un vertice; se quel vertice è coperto da un'altra
                          faccia si passa al vertice successivo che si vede */
          const P3 = c[10], g3 = G10mul3(P3.reduce((a, x) => G10add3(a, x), [0, 0, 0]), 1 / P3.length);
          let k0 = Math.max(0, P3.findIndex(x => G10n3(G10sub(x, c[3])) < 1e-9));
          for (let j = 0; j < P3.length; j++) { const k = (k0 + j) % P3.length; if (!nascosto(G10lerp3(P3[k], g3, 0.1), 0)) { k0 = k; break; } }
          const poly = P3.map(pp), cg = [poly.reduce((a, x) => a + x[0], 0) / poly.length, poly.reduce((a, x) => a + x[1], 0) / poly.length];
          q = poly[k0];
          const dd = [cg[0] - q[0], cg[1] - q[1]]; q = [q[0] + dd[0] * 0.1, q[1] + dd[1] * 0.1]; ang = Math.atan2(dd[1], dd[0]) * 180 / Math.PI;
        }
        if (ang === null && c[11] !== undefined && c[11] !== null) ang = c[11];      /* animazioni: direzione fissa dell'etichetta */
        testi.push({ k: "txt", xy: q, t: c[4], col: c[5], size: c[9] || null, it: c[6], w: c[8] || null, auto: !!c[7] && ang === null, ang, d: c[12] || 0, fisso: !!c[13], p, h, P3: c[10] ? null : c[3] });
      }
    });
    /* riempimenti dei corpi, dal più lontano (sopra i riempimenti dei comandi, sotto le linee) */
    ordC.forEach(L => G10partiCorpo(L, v).forEach(x => E.push(x)));
    /* inquadratura: sfera del modello al centro del riquadro, scala fissa (× zoom); oppure scala e posizione date */
    if (mem && mem.orig && !mem.dir) G10direzioni(M, testi, mem);
    const reg = opz.reg || vb;
    const mp = opz.mappa || G10inquadra(opz.F || M._F || (M._F = G10cornice(G10vociModello(M))), v, reg, opz.zoom || 1);
    const ris = G10scriviFig(E, testi, mp.s, mp.ox, mp.oy, M.fs, { v, mem, vb, reg, cid: opz.cid, unisci: !!opz.unisci });
    ris.mappa = { s: mp.s, ox: mp.ox, oy: mp.oy, az, el, reg };
    if (mem) mem.prec = ris.prec;
    ris.corpi = ordC;
    return ris;
  }
  /* ======== G10 ─ Inquadratura: la sfera che contiene tutto (docente, 19/12/2026) ========
     Ogni figura, animazione o curiosità ha una «cornice»: la sfera che contiene tutto il modello (punti, spigoli, curve,
     sfere, corpi; nelle animazioni tutte le posizioni dei cursori) con un margine per ogni etichetta (in pixel: le
     etichette hanno la misura del testo, non quella del disegno). Il centro C è quello di una sfera piccola (Bădoiu–Clarkson,
     confrontata con la sfera che ha il centro nel centro del parallelepipedo che contiene il modello: si tiene la minore).
     Ogni voce i ha la sua distanza massima d_i da C (esatta per sfere e circonferenze) e il suo margine e_i: la scala è la
     massima per cui d_i·s + e_i ≤ metà del lato minore del riquadro per tutte le voci. Siccome la proiezione ortogonale non
     allunga le distanze, in nessuna vista una voce esce dal cerchio, quindi dal riquadro: la figura non cambia misura e non
     viene tagliata ruotando (a zoom 1×). Il centro C è anche il centro di rotazione, fisso al centro del riquadro. */
  /* voci: { P: punto (o centro), r: raggio (sfera, o circonferenza se n è il suo asse), n, e: margine in pixel } */
  function G10cornice(voci) { const g = G10corniceGen(voci); let r; while (!(r = g.next()).done); return r.value; }
  /* lo stesso calcolo a pezzi (yield): un'animazione con molte voci (Cavalieri) prepara la cornice in più momenti liberi */
  function* G10corniceGen(voci) {
    /* caricamento veloce (20/12/2026): le voci uguali (stesse circonferenze dichiarate più volte, per esempio da un corpo e
       dai suoi bordi) si contano una volta sola; i punti, il raggio e le coppie (d, e) restano gli stessi */
    const vv = new Set();
    voci = voci.filter(x => { const k = x.P[0] + "," + x.P[1] + "," + x.P[2] + "|" + (x.r || 0) + "|" + (x.n ? x.n.join(",") : "") + "|" + (x.e || 0); if (vv.has(k)) return false; vv.add(k); return true; });
    const P = [];
    voci.forEach(x => {
      if (!x.r) { P.push(x.P); return; }
      if (x.n) G10cerchio3(x.P, x.n, x.r, 48).forEach(q => P.push(q));
      else [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach(u => P.push(G10add3(x.P, G10mul3(u, x.r))));
    });
    if (!P.length) P.push([0, 0, 0]);
    const dist = (x, C) => {
      const d = G10sub(x.P, C);
      if (!x.r) return G10n3(d);
      if (!x.n) return G10n3(d) + x.r;
      const n = G10u3(x.n), a = G10dot(d, n), perp = G10n3(G10sub(d, G10mul3(n, a)));
      return Math.hypot(a, perp + x.r);
    };
    const raggio = C => voci.reduce((m, x) => Math.max(m, dist(x, C)), 0);
    /* caricamento veloce (20/12/2026): i punti ripetuti (stesse circonferenze in più voci) si contano una volta sola, nello
       stesso ordine e in un array di numeri: il parallelepipedo e il punto più lontano scelto a ogni passo, e quindi il
       risultato, non cambiano */
    const visti = new Set(), Q = [];
    for (const p of P) { const k = p[0] + "," + p[1] + "," + p[2]; if (!visti.has(k)) { visti.add(k); Q.push(p[0], p[1], p[2]); } }
    const nq = Q.length, QA = Float64Array.from(Q);
    yield 0;
    /* centro del parallelepipedo */
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (let j = 0; j < nq; j += 3) for (let k = 0; k < 3; k++) { const x = QA[j + k]; if (x < lo[k]) lo[k] = x; if (x > hi[k]) hi[k] = x; }
    const Cb = [0, 1, 2].map(k => (lo[k] + hi[k]) / 2);
    /* sfera piccola (Bădoiu–Clarkson): il centro si sposta verso il punto più lontano con passi sempre più corti */
    let c = Cb.slice();
    for (let i = 1; i <= 300; i++) {
      let fi = 0, dm = -1;
      const c0 = c[0], c1 = c[1], c2 = c[2];
      for (let j = 0; j < nq; j += 3) { const dd = (QA[j] - c0) ** 2 + (QA[j + 1] - c1) ** 2 + (QA[j + 2] - c2) ** 2; if (dd > dm) { dm = dd; fi = j; } }
      c = G10lerp3(c, [QA[fi], QA[fi + 1], QA[fi + 2]], 1 / (i + 1));
      if (i % 60 === 0 && nq > 6000) yield i;
    }
    const Rb = raggio(Cb), Rc = raggio(c), C = Rc < Rb ? c : Cb;
    /* coppie (d, e), tenendo solo quelle che possono decidere la scala */
    const L = voci.map(x => [dist(x, C), x.e || 0]).sort((a, b) => b[0] - a[0] || b[1] - a[1]), Lr = [];
    let emax = -1;
    L.forEach(([d, e]) => { if (e > emax + 1e-9) { Lr.push([d, e]); emax = e; } });
    const F = { C, R: Math.min(Rb, Rc), L: Lr, emax: Math.max(0, emax) };
    F.scala = mezzo => { let s = Infinity; F.L.forEach(([d, e]) => { if (d > 1e-9) s = Math.min(s, Math.max(4, mezzo - e) / d); }); return s === Infinity ? 1 : s; };
    return F;
  }
  /* scala e posizione: il centro della sfera al centro del riquadro reg = [x, y, w, h] */
  function G10inquadra(F, v, reg, zoom) {
    const s = F.scala(Math.min(reg[2], reg[3]) / 2) * (zoom || 1), cx = reg[0] + reg[2] / 2, cy = reg[1] + reg[3] / 2;
    return { s, ox: cx - s * G10dot(F.C, v.dx), oy: cy + s * G10dot(F.C, v.su) };
  }
  /* scala e posizione «aderenti» al disegno in una vista (disegno statico delle curiosità, per la stampa): il contenuto
     proiettato, con il margine delle etichette, riempie il riquadro */
  function G10inquadraFit(voci, v, reg) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, em = 0;
    voci.forEach(x => {
      const pts = !x.r ? [x.P] : x.n ? G10cerchio3(x.P, x.n, x.r, 48) : [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map(u => G10add3(x.P, G10mul3(u, x.r)));
      pts.forEach(p => { const q = [G10dot(p, v.dx), G10dot(p, v.su)]; x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
      em = Math.max(em, (x.e || 0) * 0.6);
    });
    const s = Math.max(1e-3, Math.min((reg[2] - 2 * em) / Math.max(1e-9, x1 - x0), (reg[3] - 2 * em) / Math.max(1e-9, y1 - y0)));
    return { s, ox: reg[0] + reg[2] / 2 - s * (x0 + x1) / 2, oy: reg[1] + reg[3] / 2 + s * (y0 + y1) / 2 };
  }
  /* margine (pixel) di un'etichetta: distanza dal punto (con un anello in più) e mezza diagonale del testo */
  function G10margineEt(t, sz, dist) {
    const w = Math.max(1, G10vis(t).length) * sz * 0.62 + 2, h = sz * 0.8, dd = dist || (sz * 0.55 + 6 + 0.25 * sz);
    return 1.4 * dd + Math.hypot(w / 2, h / 2) + 2;
  }
  /* voci della cornice di un modello (figure, animazioni, curiosità) */
  function G10vociModello(M) {
    const V = [], fs = M.fs || 15, lin = 3;
    const pt = (P, e) => V.push({ P, e: e === undefined ? lin : e });
    (M.OCC || []).forEach(o => { if (o.t === 1) V.push({ P: o.C, r: o.r, e: lin }); else if (o.pts) o.pts.forEach(p => pt(p)); });
    (M.corpi || []).forEach(b => {
      if (b.t === "poli") b.V.forEach(p => pt(p));
      else if (b.t === "piatto") b.P.forEach(p => pt(p));
      else { V.push({ P: b.C0, r: b.r0, n: [0, 0, 1], e: lin }); V.push({ P: b.C1, r: b.r1, n: [0, 0, 1], e: lin }); }
    });
    M.cmd.forEach(c => {
      const t = c[0];
      if (t === "s") { pt(c[3]); pt(c[4]); }
      else if (t === "c" || t === "f") G10curva(c[3]).forEach(p => pt(p));
      else if (t === "g" || t === "F") { V.push({ P: c[3], r: c[5], n: [0, 0, 1], e: lin }); V.push({ P: c[4], r: c[6], n: [0, 0, 1], e: lin }); }
      else if (t === "k" || t === "S") V.push({ P: c[3], r: c[4], e: lin });
      else if (t === "d") pt(c[3], 6);
      else if (t === "r" || t === "m") { pt(c[3]); pt(c[4]); }
      else if (t === "a") pt(c[3], 46);
      else if (t === "P") pt(c[5], G10margineEt(c[4], fs));
      else if (t === "x") {
        const sz = c[9] || fs, dd = c[12];
        if (c[10]) c[10].forEach(p => pt(p, G10margineEt(c[4], sz)));
        else if (Array.isArray(dd)) V.push({ P: c[3], r: dd[0], e: G10margineEt(c[4], sz, dd[1]) });
        else pt(c[3], G10margineEt(c[4], sz, dd || 0));
      }
    });
    return V;
  }
  /* scrittura dell'svg (come Fig.svg): strati, ostacoli per le etichette, etichette */
  function G10scriviFig(E, testi, s, ox, oy, fs, ctx) {
    const X = q => [ox + s * q[0], oy - s * q[1]], f = G10f, out = [];
    const att = d => (d.p ? ` data-p="${d.p}"` : "") + (d.h ? ` data-h="${d.h.join(" ")}"` : "") + (d.ci !== undefined ? ` data-g10c="${d.ci}"` : "") + (d.q !== undefined ? ` data-g10q="${d.q}" data-g10qp="${d.qp}"` : "");
    const col = c => G10CO[c] || c, luce = c => G10LU[c] || c;
    const ost = [], punti = [];
    const tratti = pts => { for (let i = 0; i < pts.length - 1; i++) ost.push([pts[i], pts[i + 1]]); };
    /* animazioni (ctx.unisci): le linee con lo stesso tratto diventano un solo path con più tratti (molti meno elementi:
       la pagina analizza e impagina l'svg più in fretta); data-g10cs = comandi del modello, uno per tratto, nell'ordine */
    /* le linee tratteggiate (parti nascoste) stanno sotto quelle piene (docente, 19/12/2026, pomeriggio): un bordo visibile
       non sembra mai interrotto da un tratteggio che gli passa sopra */
    const gruppi = {};
    const unisci = (d, P) => {
      const key = d.col + "|" + d.w + "|" + (d.tr ? 1 : 0), sub = "M" + P.map(q => f(q[0]) + "," + f(q[1])).join(" ");
      let g = gruppi[key];
      if (!g) { g = gruppi[key] = { d: [], c: [], col: d.col, w: d.w, tr: d.tr }; out.push([d.tr ? 1.5 : 2, g]); }
      g.d.push(sub); g.c.push(d.ci === undefined ? -1 : d.ci);
    };
    E.forEach(d => {
      if (ctx && ctx.unisci && (d.k === "seg" || d.k === "pl") && !d.p && !d.h) { const P = d.k === "seg" ? [X(d.a), X(d.b)] : d.pts.map(X); tratti(P); unisci(d, P); }
      else if (d.k === "seg") { const a = X(d.a), b = X(d.b); tratti([a, b]); out.push([d.tr ? 1.5 : 2, `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${col(d.col)}" stroke-width="${d.w}" stroke-linecap="round"${d.tr ? ' stroke-dasharray="6 4"' : ""}${att(d)}/>`]); }
      else if (d.k === "pl") { const P = d.pts.map(X); tratti(P); out.push([d.tr ? 1.5 : 2, `<polyline points="${P.map(q => f(q[0]) + "," + f(q[1])).join(" ")}" fill="none" stroke="${col(d.col)}" stroke-width="${d.w}" stroke-linecap="round" stroke-linejoin="round"${d.tr ? ' stroke-dasharray="6 4"' : ""}${att(d)}/>`]); }
      else if (d.k === "poli") { const P = d.pts.map(X); out.push([0, `<polygon points="${P.map(q => f(q[0]) + "," + f(q[1])).join(" ")}" fill="${luce(d.f)}"${d.op !== 1 ? ` fill-opacity="${d.op}"` : ""} stroke="none"${att(d)}/>`]); }
      else if (d.k === "cil") {           /* sagoma di un cilindro verticale: mezza ellisse sopra, mezza sotto */
        const A = X(d.c1), B = X(d.c0), rx = f(d.rx * s), ry = f(d.ry * s);
        out.push([0, `<path d="M${f(A[0] - d.rx * s)},${f(A[1])} L${f(B[0] - d.rx * s)},${f(B[1])} A${rx},${ry} 0 0 0 ${f(B[0] + d.rx * s)},${f(B[1])} L${f(A[0] + d.rx * s)},${f(A[1])} A${rx},${ry} 0 0 0 ${f(A[0] - d.rx * s)},${f(A[1])} Z" fill="${luce(d.f)}"${d.op !== 1 ? ` fill-opacity="${d.op}"` : ""} stroke="none"${att(d)}/>`]);
      }
      else if (d.k === "ell") {           /* base di un cilindro verticale (con il foro, se è una corona circolare) */
        const C = X(d.c), rx = d.rx * s, ry = d.ry * s, el = (k) => `M${f(C[0] - rx * k)},${f(C[1])} A${f(rx * k)},${f(ry * k)} 0 1 0 ${f(C[0] + rx * k)},${f(C[1])} A${f(rx * k)},${f(ry * k)} 0 1 0 ${f(C[0] - rx * k)},${f(C[1])} Z`;
        out.push([0, `<path d="${el(1)}${d.buco ? " " + el(d.buco) : ""}"${d.buco ? ' fill-rule="evenodd"' : ""} fill="${luce(d.f)}"${d.op !== 1 ? ` fill-opacity="${d.op}"` : ""} stroke="none"${att(d)}/>`]);
      }
      else if (d.k === "anello") {        /* base con il foro (corona circolare) */
        const anel = Q => "M" + Q.map(X).map(q => f(q[0]) + "," + f(q[1])).join(" L") + " Z";
        out.push([0, `<path d="${anel(d.est)} ${anel(d.int)}" fill-rule="evenodd" fill="${luce(d.f)}"${d.op !== 1 ? ` fill-opacity="${d.op}"` : ""} stroke="none"${att(d)}/>`]);
      }
      else if (d.k === "sett") { const q = X(d.C); out.push([0, `<circle cx="${f(q[0])}" cy="${f(q[1])}" r="${f(d.r * s)}" fill="${luce(d.f)}"${d.op !== 1 ? ` fill-opacity="${d.op}"` : ""} stroke="none"${att(d)}/>`]); }
      else if (d.k === "arc") {
        const P = [...Array(91)].map((_, t) => X([d.C[0] + d.r * Math.cos(2 * Math.PI * t / 90), d.C[1] + d.r * Math.sin(2 * Math.PI * t / 90)]));
        tratti(P); out.push([1, `<polyline points="${P.map(q => f(q[0]) + "," + f(q[1])).join(" ")}" fill="none" stroke="${col(d.col)}" stroke-width="${d.w}" stroke-linecap="round"${att(d)}/>`]);
      }
      else if (d.k === "tac") {
        const A = X(d.a), B = X(d.b), M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, u = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], nr = [-u[1], u[0]];
        punti.push([M[0] - 7, M[1] - 7, M[0] + 7, M[1] + 7]);
        let g = "";
        for (let j = 0; j < d.n; j++) { const q = [M[0] + u[0] * (j - (d.n - 1) / 2) * 4.5, M[1] + u[1] * (j - (d.n - 1) / 2) * 4.5]; g += `<line x1="${f(q[0] + nr[0] * 6)}" y1="${f(q[1] + nr[1] * 6)}" x2="${f(q[0] - nr[0] * 6)}" y2="${f(q[1] - nr[1] * 6)}" stroke="${col(d.col)}" stroke-width="2"/>`; }
        out.push([4, `<g${att(d)}>${g}</g>`]);
      }
      else if (d.k === "dot") { const q = X(d.xy); punti.push([q[0] - 4, q[1] - 4, q[0] + 4, q[1] + 4]); out.push([5, `<circle cx="${f(q[0])}" cy="${f(q[1])}" r="3.2" fill="${col(d.col)}"${att(d)}/>`]); }
    });
    const pts = testi.filter(d => d.k === "pt");
    pts.forEach(d => { const q = X(d.xy); punti.push([q[0] - 1.5, q[1] - 1.5, q[0] + 1.5, q[1] + 1.5]); });
    const reg = ctx && (ctx.reg || ctx.vb);
    if (reg) {     /* i bordi del riquadro: un'etichetta che uscirebbe dalla figura cerca un altro posto */
      const [a, b, w, h] = reg, c = [[a + 1, b + 1], [a + w - 1, b + 1], [a + w - 1, b + h - 1], [a + 1, b + h - 1]];
      for (let i = 0; i < 4; i++) ost.push([c[i], c[(i + 1) % 4]]);
    }
    /* zoom (docente, 19/12/2026): un'etichetta il cui punto è fuori dal riquadro non si scrive */
    const dentroReg = q => !reg || (q[0] >= reg[0] - 0.5 && q[0] <= reg[0] + reg[2] + 0.5 && q[1] >= reg[1] - 0.5 && q[1] <= reg[1] + reg[3] + 0.5);
    /* direzione preferita (docente, 18/12/2026, sera): è una direzione dello spazio, quella in cui l'etichetta stava nel
       disegno iniziale (ctx.mem.dir, ricavata dalle etichette scritte da geoG10), proiettata sulla vista corrente; quando
       la si guarda quasi di punta si mescola con la direzione «lontano dal centro dei punti». Senza disegno iniziale si usa
       solo quest'ultima. */
    const cx = pts.length ? pts.reduce((a, d) => a + X(d.xy)[0], 0) / pts.length : 0, cy = pts.length ? pts.reduce((a, d) => a + X(d.xy)[1], 0) / pts.length : 0;
    const mem = ctx && ctx.mem, v = ctx && ctx.v;
    const lista = pts.concat(testi.filter(d => d.k === "txt")).map((d, i) => {
      const q = X(d.xy), sz = d.size || fs, w = [q[0] - cx, q[1] - cy];
      let ang = null;
      if (d.k === "pt" || d.auto) {
        const lw = Math.hypot(w[0], w[1]), cdir = lw > 1e-6 ? [w[0] / lw, -w[1] / lw] : [0, 1];
        let a = cdir;
        const d3 = mem && mem.dir && mem.dir[i];
        if (d3 && v) {
          const p2 = [G10dot(d3, v.dx), G10dot(d3, v.su)], L = Math.hypot(p2[0], p2[1]), k = Math.min(1, L / 0.4);
          a = L > 1e-9 ? [p2[0] / L * k + cdir[0] * (1 - k), p2[1] / L * k + cdir[1] * (1 - k)] : cdir;
        }
        ang = Math.hypot(a[0], a[1]) > 1e-9 ? Math.atan2(a[1], a[0]) * 180 / Math.PI : 90;
      }
      else if (d.ang !== undefined && d.ang !== null) ang = d.ang;
      const t = d.t, tw = d.k === "txt" || t.includes("<tspan") ? t : G10esc(t);
      return { d, q, sz, ang, tw, fisso: d.fisso, pt: d.k === "pt", dist: Array.isArray(d.d) ? d.d[0] * s + d.d[1] : d.d || 0, anc: "middle", prec: mem && mem.prec ? mem.prec[i] : undefined };
    });
    const qui = lista.filter(L => dentroReg(L.q));
    const pos0 = G10etichette(qui, ost, punti, reg ? [reg[0] + 2, reg[1] + 2, reg[0] + reg[2] - 2, reg[1] + reg[3] - 2] : null), etich = [], lab = [], prec = [];
    const pos = lista.map(L => { const k = qui.indexOf(L); return k < 0 ? null : pos0[k]; });
    lista.forEach((L, i) => {
      if (!pos[i]) { if (L.prec) prec[i] = L.prec; return; }
      const [, ty, , R, j, mi] = pos[i], d = L.d, tx = (R[0] + R[2]) / 2; etich.push(R); prec[i] = { j, mi };
      lab.push({ k: String(i), q: L.q, c: [tx, ty] });
      out.push([6, `<text x="${f(tx)}" y="${f(ty)}" font-size="${L.sz}" text-anchor="middle" fill="${col(d.col)}" font-family="serif"${d.it ? ' font-style="italic"' : ""}${d.w ? ` font-weight="${d.w}"` : ""} data-g10et="${i}"${att(d)}>${L.tw}</text>`]);
    });
    out.forEach(z => { if (typeof z[1] !== "string") { const g = z[1]; z[1] = `<path d="${g.d.join(" ")}" fill="none" stroke="${col(g.col)}" stroke-width="${g.w}" stroke-linecap="round" stroke-linejoin="round"${g.tr ? ' stroke-dasharray="6 4"' : ""} data-g10cs="${g.c.join(" ")}"/>`; } });
    out.sort((a, b) => a[0] - b[0]);
    /* ritaglio pulito al bordo del riquadro (con lo zoom le parti che escono vengono tagliate) */
    const cid = ctx && ctx.cid;
    const corpo = out.map(z => z[1]).join("");
    const svgTxt = reg && cid ? `<defs><clipPath id="${cid}"><rect x="${f(reg[0])}" y="${f(reg[1])}" width="${f(reg[2])}" height="${f(reg[3])}"/></clipPath></defs><g clip-path="url(#${cid})">${corpo}</g>` : corpo;
    return { svg: svgTxt, etich, lab, prec, lista };
  }

  /* vista isometrica «pulita»: in az = 45°, el ≈ 35,26° il vertice nascosto del cubo cade sul vertice davanti e gli spigoli
     nascosti su quelli visibili. Regola: si prova la vista isometrica e poi viste spostate di 3°, 5°, 7°, 9°, 12°, 15°
     (prima in azimut, poi in altezza, poi in tutte e due); la prima vista in cui due punti distinti dello spazio distano
     sullo schermo almeno 12 px (o un quinto della lunghezza mediana degli spigoli,
     se è maggiore) e nessun punto dista meno di 6 px (o un decimo di quella lunghezza) da uno spigolo che non lo contiene è quella scelta
     (vista «quasi isometrica»). punti = vertici ed estremi degli spigoli (coordinate 3D), spig = coppie di punti; sc = pixel per unità. */
  function G10vistaIso(punti, spig, sc) {
    const prove = [[0, 0]];
    [3, 5, 7, 9, 12, 15].forEach(d => prove.push([d, 0], [-d, 0], [0, d], [0, -d], [d, d], [-d, d], [d, -d], [-d, -d]));
    const P = []; punti.forEach(p => { if (!P.some(q => G10n3(G10sub(p, q)) < 1e-6)) P.push(p); });
    for (const [da, de] of prove) {
      const v = G10vista(G10iso.az + da, G10iso.el + de), pr = p => [sc * G10dot(p, v.dx), sc * G10dot(p, v.su)];
      const Q = P.map(pr); let buona = true;
      /* soglie: 12 px e 6 px, oppure un quinto e un decimo della lunghezza mediana degli spigoli sullo schermo, se maggiori */
      const Ls = spig.map(([A, B]) => { const a = pr(A), b = pr(B); return Math.hypot(b[0] - a[0], b[1] - a[1]); }).sort((x, y) => x - y);
      const Lm = Ls.length ? Ls[Ls.length >> 1] : 0, sp = Math.max(12, 0.2 * Lm), ss = Math.max(6, 0.1 * Lm);
      for (let i = 0; i < Q.length && buona; i++) for (let j = i + 1; j < Q.length; j++) if (Math.hypot(Q[i][0] - Q[j][0], Q[i][1] - Q[j][1]) < sp) { buona = false; break; }
      for (let i = 0; i < P.length && buona; i++) for (const [A, B] of spig) {
        const AB = G10sub(B, A), AP = G10sub(P[i], A), L2 = G10dot(AB, AB);
        if (L2 < 1e-12) continue;
        const t3 = G10dot(AP, AB) / L2;
        if (G10n3(G10sub(AP, G10mul3(AB, t3))) < 1e-6 && t3 > -1e-6 && t3 < 1 + 1e-6) continue;   /* il punto appartiene allo spigolo */
        const a = pr(A), b = pr(B), q = Q[i], ab = [b[0] - a[0], b[1] - a[1]], l2 = ab[0] * ab[0] + ab[1] * ab[1];
        if (l2 < 1) continue;
        const t = Math.max(0, Math.min(1, ((q[0] - a[0]) * ab[0] + (q[1] - a[1]) * ab[1]) / l2));
        if (Math.hypot(q[0] - a[0] - t * ab[0], q[1] - a[1] - t * ab[1]) < ss) { buona = false; break; }
      }
      if (buona) return { az: G10iso.az + da, el: G10iso.el + de, spostata: !!(da || de) };
    }
    return { az: G10iso.az + 7, el: G10iso.el + 5, spostata: true };
  }
  const G10gradi = x => G10n(x, 1) + "°";

  /* ======== G10 ─ Figure ruotabili: immagine normale nella pagina, visualizzatore 3D a parte (docente, 18/12/2026, sera) ========
     Nella pagina la figura è un'immagine normale: con il dito la pagina scorre sopra di essa come sopra ogni altra figura
     (nessun touch-action: none, il tocco non ruota mai la figura nella pagina). In alto a destra della figura un piccolo
     pulsante con l'icona di un cubo («Ruota in 3D») apre il visualizzatore: la stessa figura, più grande, in un riquadro
     sovrapposto alla pagina, dove trascinare (dito, mouse, penna) la ruota davvero, il pizzico a due dita la ingrandisce,
     con i pulsanti «Vista iniziale», «Isometrica», il cursore «Zoom» e «Chiudi» (anche il tasto Esc). La figura non si copia:
     si sposta nel visualizzatore e alla chiusura torna al suo posto (al suo posto resta, intanto, uno spazio vuoto della
     stessa misura), così vale anche per le animazioni con i loro comandi e per le dimostrazioni passo passo.
     Sul computer (scelta dichiarata nel resoconto) nella pagina resta anche la rotazione con il mouse, trascinando la figura
     (il mouse non fa scorrere la pagina, quindi non ci sono rotazioni accidentali), e con i tasti freccia quando la figura
     ha il focus (tasto Inizio = vista iniziale, + e − = zoom). Sotto ogni figura (docente, 19/12/2026) una riga discreta con
     «Vista iniziale», «Isometrica» e il cursore «Zoom» (da 1× = tutto visibile a 4×, centrato sul centro di rotazione).
     Niente rotella (decisione del docente: la rotella resta allo scorrimento della pagina).
     Nella pagina per la stampa (body.pagina-stampa) non si aggiunge nulla. */
  const G10ICONA = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M12 2.8 20 7.2v9.6L12 21.2 4 16.8V7.2Z" fill="#fff" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M4 7.2 12 11.6 20 7.2M12 11.6v9.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M15.6 1.7a7 7 0 0 1 5.6 4.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="m21.6 3.4-.3 2.9-2.8-.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  let G10nr = 0;
  const G10ZMAX = 4;
  const G10zTesto = z => G10n(z, 1) + "×";
  /* rotazione con il trascinamento e con i tasti; ridisegna al massimo una volta per fotogramma.
     Nella pagina: solo il mouse. Nel visualizzatore (classe g10-nel-visore): mouse, dito e penna; con due dita, pizzico = zoom. */
  function G10trascina(R) {
    const s = R.s, stato = R.stato, dita = new Map();
    let attivo = false, x0 = 0, y0 = 0, chiesto = false, pizzico = null;
    const pronto = () => { if (chiesto) return; chiesto = true; requestAnimationFrame(() => { chiesto = false; R.ruotata(); }); };
    const dist2 = () => { const [a, b] = [...dita.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
    s.setAttribute("tabindex", "0"); s.classList.add("g10-ruotabile");
    s.addEventListener("pointerdown", e => {
      if (e.button > 0) return;
      const visore = s.classList.contains("g10-nel-visore");
      if (e.pointerType !== "mouse" && !visore) return;          /* il dito nella pagina fa scorrere la pagina */
      dita.set(e.pointerId, [e.clientX, e.clientY]);
      try { s.setPointerCapture(e.pointerId); } catch (er) { /* niente */ }
      e.preventDefault();
      if (visore && dita.size === 2) { attivo = false; pizzico = { d0: Math.max(10, dist2()), z0: R.zoom }; return; }
      if (dita.size > 2) return;
      attivo = true; x0 = e.clientX; y0 = e.clientY;
      s.classList.add("g10-presa");
    });
    s.addEventListener("pointermove", e => {
      if (dita.has(e.pointerId)) dita.set(e.pointerId, [e.clientX, e.clientY]);
      if (pizzico && dita.size === 2) { R.zoomA(pizzico.z0 * dist2() / pizzico.d0); return; }
      if (!attivo) return;
      stato.az -= (e.clientX - x0) * 0.5; stato.el = Math.max(R.elMin, Math.min(R.elMax, stato.el + (e.clientY - y0) * 0.5));
      x0 = e.clientX; y0 = e.clientY; pronto();
    });
    const fine = e => {
      dita.delete(e.pointerId);
      if (dita.size < 2) pizzico = null;
      if (dita.size === 1 && !pizzico) { const [q] = [...dita.values()]; x0 = q[0]; y0 = q[1]; attivo = true; return; }   /* dopo il pizzico si continua a ruotare con il dito rimasto */
      if (!dita.size) { attivo = false; s.classList.remove("g10-presa"); }
    };
    s.addEventListener("pointerup", fine); s.addEventListener("pointercancel", fine); s.addEventListener("lostpointercapture", fine);
    s.addEventListener("keydown", e => {
      if (e.key === "Home") { e.preventDefault(); R.iniziale(); return; }
      if (e.key === "+" || e.key === "=" || e.key === "Add") { e.preventDefault(); R.zoomA(R.zoom * 1.25); return; }
      if (e.key === "-" || e.key === "−" || e.key === "_" || e.key === "Subtract") { e.preventDefault(); R.zoomA(R.zoom / 1.25); return; }
      const d = { ArrowLeft: [5, 0], ArrowRight: [-5, 0], ArrowUp: [0, 5], ArrowDown: [0, -5] }[e.key];
      if (!d) return; e.preventDefault(); stato.az += d[0]; stato.el = Math.max(R.elMin, Math.min(R.elMax, stato.el + d[1])); R.ruotata();
    });
  }
  /* cursore dello zoom (nella riga sotto la figura e nel visualizzatore) */
  function G10cursoreZoom(R, cont, cls) {
    const l = document.createElement("label"); l.className = cls;
    l.innerHTML = `<span>Zoom</span><input type="range" min="1" max="${G10ZMAX}" step="0.1" value="${R.zoom}"><output>${G10zTesto(R.zoom)}</output>`;
    const r = l.querySelector("input"), o = l.querySelector("output");
    r.setAttribute("aria-valuetext", G10zTesto(R.zoom));
    r.addEventListener("input", () => R.zoomA(+r.value));
    cont.appendChild(l);
    const agg = { r, o, set: z => { r.value = z; o.textContent = G10zTesto(z); r.setAttribute("aria-valuetext", G10zTesto(z)); } };
    R.cursori.push(agg);
    return agg;
  }
  /* pulsante «Ruota in 3D» nell'angolo in alto a destra della figura (posizione misurata sulla figura, aggiornata se cambia
     misura) e riga dei comandi sotto la figura: «Vista iniziale», «Isometrica», «Zoom» */
  function G10angolo(R) {
    const s = R.s, id = "g10r-aiuto";
    const box = document.createElement("span"); box.className = "g10-angolo";
    box.style.visibility = "hidden";       /* finché non è al suo posto (prima stava un attimo in cima alla pagina: spostamento) */
    box.innerHTML = `<button type="button" class="g10-ang-b g10-apri" aria-label="Ruota in 3D" title="Ruota in 3D">${G10ICONA}</button>`;
    /* una sola spiegazione per tutte le figure (caricamento veloce, 20/12/2026: prima una copia per figura), fuori da #app
       così resta quando si cambia pagina */
    if (!document.getElementById(id)) {
      const aiuto = document.createElement("span"); aiuto.className = "sr-only"; aiuto.id = id;
      aiuto.textContent = "Figura dello spazio. Il pulsante «Ruota in 3D» la apre ingrandita in un riquadro, dove si gira trascinandola con il dito o con il mouse e si ingrandisce con il pizzico a due dita; sul computer si gira anche qui, trascinandola con il mouse o, dopo averla selezionata con il tasto Tab, con i tasti freccia; i tasti + e − la ingrandiscono e la rimpiccioliscono, il tasto Inizio riporta alla vista iniziale. Sotto la figura: Vista iniziale, Isometrica e il cursore dello zoom.";
      document.body.appendChild(aiuto);
    }
    const prec = s.getAttribute("aria-describedby"); s.setAttribute("aria-describedby", (prec ? prec + " " : "") + id);
    s.insertAdjacentElement("afterend", box);
    s.classList.add("g10-con-barra");      /* il pulsante sta sopra la figura, in una piccola striscia: non copre il disegno */
    const bA = box.querySelector("button");
    bA.addEventListener("click", () => G10apriVisore(R, bA));
    R.box = box;
    /* riga sotto la figura */
    const riga = document.createElement("div"); riga.className = "g10-barra";
    riga.innerHTML = `<button type="button" class="g10-bb">Vista iniziale</button><button type="button" class="g10-bb">Isometrica</button>`;
    G10cursoreZoom(R, riga, "g10-zoom");
    const nota = document.createElement("span"); nota.className = "g10-bnota"; nota.setAttribute("aria-live", "polite"); riga.appendChild(nota);
    const [bI, bS] = riga.querySelectorAll(".g10-bb");
    bI.addEventListener("click", () => { nota.textContent = ""; R.iniziale(); });
    bS.addEventListener("click", () => {
      const r = R.isometrica();
      nota.textContent = r && r.spostata ? `quasi isometrica (az ${G10gradi(r.az)}, el ${G10gradi(r.el)})` : "isometrica";
    });
    box.insertAdjacentElement("afterend", riga);
    R.riga = riga; R.nota = nota;
    /* posizione del pulsante (caricamento veloce, 20/12/2026): misura() legge soltanto e restituisce la scrittura; le
       figure si sistemano insieme (G10posiziona: prima tutte le letture, poi tutte le scritture), con un solo
       ResizeObserver per la pagina (G10ro) e un solo ascoltatore di «resize» */
    let ultimo = "";
    const misura = () => {
      const par = box.parentNode; if (!par || !s.isConnected || s.parentNode !== par) return null;
      const rs = s.getBoundingClientRect();
      if (!rs.width) return null;
      const rp = par.getBoundingClientRect(), cs = getComputedStyle(par), statico = cs.position === "static";
      const top = Math.round(rs.top - rp.top - parseFloat(cs.borderTopWidth || 0) - box.offsetHeight - 3) + "px";
      const right = Math.round(rp.right - rs.right - parseFloat(cs.borderRightWidth || 0)) + "px";
      if (!statico && top + right === ultimo) return null;
      return () => { if (statico) par.style.position = "relative"; box.style.top = top; box.style.right = right; box.style.visibility = ""; ultimo = top + right; };
    };
    R.posiziona = () => { const w = misura(); if (w) w(); };
    misura.s = s;
    s._g10pos = [misura];
    G10posTutti.push(misura);
    if (G10ro) { G10ro.observe(s); if (s.parentNode) { (s.parentNode._g10pos = s.parentNode._g10pos || []).push(misura); G10ro.observe(s.parentNode); } }
    else { window.addEventListener("resize", R.posiziona); requestAnimationFrame(R.posiziona); }
    G10posPiu();
  }
  /* tasti del visualizzatore aperto (Esc, Tab): l'ascoltatore si registra quando si carica questo file, prima di quello di
     app.js (che con Esc sale di un livello nel percorso), così Esc chiude soltanto il visualizzatore */
  let G10tastiVisore = null;
  window.addEventListener("keydown", e => { if (G10tastiVisore) G10tastiVisore(e); }, true);
  /* il visualizzatore 3D: riquadro sovrapposto alla pagina con la figura ingrandita */
  function G10apriVisore(R, apri) {
    if (document.querySelector(".g10-visore")) return;
    if (!R.adatta) G10sveglia(R.s);         /* animazione non ancora disegnata (caricamento veloce): subito */
    const s = R.s, rs = s.getBoundingClientRect(), id = "g10v-" + (++G10nr);
    const posto = document.createElement("div"); posto.className = "g10-posto"; posto.style.height = Math.round(rs.height) + "px";
    posto.style.marginTop = getComputedStyle(s).marginTop;
    posto.setAttribute("aria-hidden", "true");
    const ov = document.createElement("div"); ov.className = "g10-visore";
    ov.innerHTML = `<div class="g10-vis-box" role="dialog" aria-modal="true" aria-labelledby="${id}">` +
      `<div class="g10-vis-testa"><span class="g10-vis-tit" id="${id}">${G10ICONA}<span>Ruota in 3D</span></span><button type="button" class="g10-vis-chiudi">Chiudi <span aria-hidden="true">✕</span></button></div>` +
      `<div class="g10-vis-fig"></div>` +
      `<div class="g10-vis-com"><button type="button" class="g10-vis-b">Vista iniziale</button><button type="button" class="g10-vis-b">Isometrica</button></div>` +
      `<p class="g10-vis-v" aria-live="polite"></p>` +
      `<p class="g10-vis-aiuto">Trascina la figura con il dito o con il mouse per ruotarla, avvicina o allontana due dita per ingrandirla; con la tastiera usa le frecce, + e − (Inizio = vista iniziale). Esc o «Chiudi» per tornare alla pagina.</p></div>`;
    const fig = ov.querySelector(".g10-vis-fig"), avviso = ov.querySelector(".g10-vis-v"), com = ov.querySelector(".g10-vis-com");
    const cz = G10cursoreZoom(R, com, "g10-vis-zoom");
    const stile = { mw: s.style.maxWidth, w: s.style.width, m: s.style.margin };
    s.replaceWith(posto); fig.appendChild(s);
    s.classList.remove("g10-con-barra"); s.classList.add("g10-nel-visore"); s.style.maxWidth = "none"; s.style.width = "100%"; s.style.margin = "0";
    const radice = document.documentElement, ovf = radice.style.overflow; radice.style.overflow = "hidden";
    document.body.appendChild(ov);
    const [bI, bS] = ov.querySelectorAll(".g10-vis-b"), bC = ov.querySelector(".g10-vis-chiudi");
    bI.addEventListener("click", () => { avviso.textContent = ""; R.iniziale(); });
    bS.addEventListener("click", () => {
      const r = R.isometrica();
      avviso.textContent = r && r.spostata ? `Vista quasi isometrica (az ${G10gradi(r.az)}, el ${G10gradi(r.el)}): in quella isometrica due punti si sovrapporrebbero.` : "Vista isometrica.";
    });
    const tasti = e => {
      if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); chiudi(); return; }   /* solo il visualizzatore si chiude */
      if (e.key !== "Tab") return;
      const f = [s, bC, bI, bS, cz.r], i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && (i === f.length - 1 || i < 0)) { e.preventDefault(); f[0].focus(); }
    };
    function chiudi() {
      G10tastiVisore = null;
      R.cursori = R.cursori.filter(x => x !== cz);
      s.classList.remove("g10-nel-visore", "g10-presa"); s.classList.add("g10-con-barra"); s.style.maxWidth = stile.mw; s.style.width = stile.w; s.style.margin = stile.m;
      posto.replaceWith(s); ov.remove(); radice.style.overflow = ovf;
      if (R.adatta) R.adatta(false);
      R.aggiorna(); if (R.posiziona) R.posiziona();
      if (apri && apri.isConnected) apri.focus({ preventScroll: true });
    }
    bC.addEventListener("click", chiudi);
    ov.addEventListener("click", e => { if (e.target === ov) chiudi(); });
    G10tastiVisore = tasti;
    if (R.adatta) {      /* figure e curiosità: il riquadro della figura prende lo spazio libero (viewBox = pixel del riquadro) */
      const box = ov.querySelector(".g10-vis-box"), cs = getComputedStyle(fig);
      const pw = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + 2, w = fig.clientWidth - pw + 2;
      const altro = box.getBoundingClientRect().height - fig.getBoundingClientRect().height;
      const h = Math.max(220, Math.min(window.innerHeight - altro - (window.innerWidth <= 600 ? 24 : 56), w * 1.25, 620));
      R.adatta(true, w, h);
    }
    R.ruotata(true);
    bC.focus({ preventScroll: true });
  }
  /* registrazione comune: R = { s, stato, elMin, elMax, disegna(), iniziale(), isometrica() } */
  function G10registra(R) {
    R.elMin = R.elMin === undefined ? -85 : R.elMin; R.elMax = R.elMax === undefined ? 85 : R.elMax;
    R.zoom = 1; R.cursori = [];
    R.aggiorna = () => { R.cursori.forEach(c => c.set(R.zoom)); };
    R.ruotata = solo => { if (!solo) R.disegna(); R.aggiorna(); };
    /* zoom: da 1× a 4×, centrato sul centro di rotazione (il centro della sfera, fisso al centro del riquadro) */
    let zChiesto = false;
    R.zoomA = z => {
      const nz = Math.round(Math.max(1, Math.min(G10ZMAX, z)) * 100) / 100;
      if (Math.abs(nz - R.zoom) < 1e-9) { R.aggiorna(); return; }
      R.zoom = nz; R.aggiorna();
      if (zChiesto) return; zChiesto = true;
      requestAnimationFrame(() => { zChiesto = false; R.disegna(); });
    };
    const iniz = R.iniziale; R.iniziale = () => { R.zoom = 1; iniz(); R.aggiorna(); if (R.nota) R.nota.textContent = ""; };
    G10trascina(R); G10angolo(R); R.aggiorna();
    R.s._g10 = R;
    return R;
  }
  /* rotazione nelle animazioni del capitolo; iso() restituisce [punti, spigoli, pixel per unità] per la vista quasi isometrica */
  function G10animRuota(s, stato, disegna, ini, iso, opz) {
    opz = opz || {};
    G10registra({ s, stato, elMin: opz.elMin, elMax: opz.elMax, disegna,
      iniziale: () => { stato.az = ini.az; stato.el = ini.el; disegna(); },
      isometrica: () => { const [P, Sp, sc] = iso ? iso() : [[], [], 1]; const r = G10vistaIso(P, Sp, sc); stato.az = r.az; stato.el = r.el; disegna(); return r; } });
  }

  /* dimostrazioni passo passo (motore di g7_passi): dopo ogni nuovo disegno si rimette lo stato del passo corrente;
     rad = radice dell'animazione (la figura può essere, intanto, nel visualizzatore) */
  function G10statoPassi(s, rad) {
    rad = rad || s.closest(".g7-dimanim, .anim");
    const cont = rad && rad.querySelector(".g7-conta");
    if (!cont) return;
    const m = cont.textContent.match(/(\d+)/), i = m ? +m[1] : 0;
    s.querySelectorAll("[data-p], [data-h]").forEach(e => {
      const p = +(e.dataset.p || 0), h = (e.dataset.h || "").split(" ").filter(Boolean).map(Number);
      e.style.visibility = i > 0 && p > i ? "hidden" : "";
      const on = i > 0 && h.includes(i); e.classList.toggle("on", on);
      const t = e.matches("line, polyline") ? [e] : [...e.querySelectorAll("line, polyline")];
      t.forEach(x => { if (!x.dataset.sw) x.dataset.sw = x.getAttribute("stroke-width") || "1"; x.setAttribute("stroke-width", on && !e.classList.contains("g7-sfondo") ? +x.dataset.sw * 1.7 : x.dataset.sw); });
    });
  }

  /* ======== G10 ─ Inquadratura delle figure nella pagina (docente, 19/12/2026) ========
     Il viewBox di ogni figura 3D sullo schermo è la sua misura in pixel (il testo resta della sua misura): larghezza = quella
     della figura nella pagina, altezza proporzionata (G10altezza). Nella pagina per la stampa nulla cambia: resta il disegno
     statico di geoG10.
     Caricamento veloce (docente, 20/12/2026): al caricamento nessuna figura si ridisegna, tranne quelle sullo schermo.
     - La misura si prende nel ResizeObserver (dalla misura che l'osservatore dà, senza chiedere altre impaginazioni) e lo
       spazio si riserva subito: la figura ha già l'altezza del disegno nuovo; intanto mostra il disegno statico, centrato
       con un viewBox nelle sue coordinate con le stesse proporzioni (nessun cambiamento del disegno, nessun calcolo).
     - Le figure sullo schermo si ridisegnano subito, prima che la pagina sia dipinta (G10vicini, nello stesso
       ResizeObserver); le altre quando si avvicinano: IntersectionObserver con 1000 px di margine sopra e sotto, lavoro a
       piccoli pezzi nei momenti liberi (requestIdleCallback; Safari, che non lo ha: setTimeout), le più vicine prima.
     - Un salto (indice laterale, link a un paragrafo): all'evento «scroll», prima che la pagina sia dipinta, si
       ridisegnano le figure arrivate sullo schermo.
     - Le figure (e le curiosità) dentro un riquadro chiuso si ridisegnano quando il riquadro si apre.
     - Al primo uso (mouse, tastiera, pulsanti, zoom, visualizzatore, controlli automatici) una figura non ancora
       ridisegnata si ridisegna subito: R.disegna prepara da sé modello, cornice ed etichette.
     - Stampa dalla pagina (beforeprint): figure con il disegno statico; curiosità e animazioni disegnate subito. */
  const G10altezza = w => Math.round(Math.min(0.82 * w, Math.max(0.6 * w, 300), 440));
  const G10altezzaIll = w => Math.round(Math.min(Math.max(0.62 * w, 220), 380));
  const G10attese = new Set();        /* svg in attesa del primo disegno (figure, curiosità, animazioni) */
  let G10coda = [], G10lavoro = false, G10ultimaY = null;
  /* in un riquadro chiuso (curiosità, svolgimento)? */
  const G10chiusa = s => { for (let r = s.closest(".riquadro"); r; r = r.parentElement && r.parentElement.closest(".riquadro")) if (!r.classList.contains("aperto")) return true; return false; };
  const G10ro = window.ResizeObserver ? new ResizeObserver(en => {
    const pos = new Set();
    en.forEach(e => {
      const t = e.target, R = t._g10;
      if (R && R.ridimensiona && R.s === t) { const b = e.borderBoxSize && e.borderBoxSize[0]; R.ridimensiona(b ? b.inlineSize : e.contentRect.width); }
      (t._g10pos || []).forEach(f => pos.add(f));
    });
    G10posiziona(pos);
    G10vicini();
    G10posVia();
  }) : null;
  const G10io = window.IntersectionObserver ? new IntersectionObserver(en => {
    en.forEach(e => {
      const s = e.target, i = G10coda.indexOf(s);
      if (!s._g10attesa) { G10io.unobserve(s); if (i >= 0) G10coda.splice(i, 1); return; }
      if (e.isIntersecting) { if (i < 0) G10coda.push(s); } else if (i >= 0) G10coda.splice(i, 1);
    });
    G10pianifica();
  }, { rootMargin: "1000px 0px" }) : null;
  /* pulsanti «Ruota in 3D»: tutte le letture, poi tutte le scritture */
  const G10posTutti = [];
  /* il pulsante di una figura che aspetta il primo disegno resta nascosto e non si misura: si sistema quando la figura si
     disegna (G10fatto → G10posVia, alla fine del lavoro in corso, prima che la pagina sia dipinta) */
  function G10posiziona(lista) { const w = []; lista.forEach(f => { if (f.s && f.s._g10attesa) return; const x = f(); if (x) w.push(x); }); w.forEach(x => x()); }
  const G10posDopo = new Set();
  let G10posChiesto = false;
  function G10posVia() { G10posChiesto = false; if (!G10posDopo.size) return; const L = [...G10posDopo]; G10posDopo.clear(); G10posiziona(L); }
  let G10posT = null;
  function G10posPiu() { clearTimeout(G10posT); G10posT = setTimeout(() => G10posiziona(G10posTutti), 600); }
  window.addEventListener("resize", () => G10posiziona(G10posTutti));
  /* attesa del primo disegno */
  function G10pigro(s, fn) {
    s._g10attesa = fn;
    if (G10attese.has(s)) return;
    G10attese.add(s);
    if (G10io) G10io.observe(s);
    if (G10ro && !s._g10) G10ro.observe(s);
  }
  function G10fatto(s) {
    s._g10attesa = null;
    if (!G10attese.delete(s)) return;
    if (s._g10pos) { s._g10pos.forEach(f => G10posDopo.add(f)); if (!G10posChiesto) { G10posChiesto = true; queueMicrotask(G10posVia); } }
    if (G10io) G10io.unobserve(s);
    const i = G10coda.indexOf(s); if (i >= 0) G10coda.splice(i, 1);
  }
  function G10sveglia(s) { const f = s && s._g10attesa; if (!f) return false; G10fatto(s); f(); return true; }
  /* le figure sullo schermo (o quasi) si disegnano subito: prima tutte le letture, poi i disegni (i disegni non cambiano la
     misura delle figure) */
  function G10vicini() {
    if (!G10attese.size) return;
    const h = window.innerHeight || 800, L = [];
    G10attese.forEach(s => {
      if (!s.isConnected) return;
      const r = s.getBoundingClientRect();
      if (r.width > 0 && r.bottom > -0.3 * h && r.top < 1.3 * h && !G10chiusa(s)) L.push([Math.abs(r.top + r.bottom - h), s]);
    });
    G10ultimaY = window.scrollY;
    L.sort((a, b) => a[0] - b[0]).forEach(x => G10sveglia(x[1]));
  }
  /* lavoro a pezzi: al massimo circa 25 ms per volta, le figure più vicine allo schermo prima */
  function G10pianifica() {
    if (G10lavoro || !G10coda.length) return;
    G10lavoro = true;
    if (window.requestIdleCallback) requestIdleCallback(G10lavora, { timeout: 150 });
    else setTimeout(() => G10lavora(null), 16);
  }
  function G10lavora(dl) {
    G10lavoro = false;
    const t0 = performance.now(), h = window.innerHeight || 800;
    G10coda = G10coda.filter(s => s._g10attesa && s.isConnected && !G10chiusa(s));
    const d = new Map(G10coda.map(s => { const r = s.getBoundingClientRect(); return [s, r.bottom < 0 ? -r.bottom : r.top > h ? r.top - h : 0]; }));
    G10coda.sort((a, b) => d.get(a) - d.get(b));
    while (G10coda.length) {
      const s = G10coda[0];
      if (s._g10passo && !s._g10passo()) { if (performance.now() - t0 > 12) break; continue; }   /* cornice a pezzi */
      s._g10passo = null;
      G10sveglia(G10coda.shift());
      if (performance.now() - t0 > 25 || (dl && !dl.didTimeout && dl.timeRemaining() < 6)) break;
    }
    G10pianifica();
  }
  /* salto a un paragrafo: le figure arrivate sullo schermo si disegnano prima che la pagina sia dipinta */
  window.addEventListener("scroll", () => {
    if (!G10attese.size) return;
    if (G10ultimaY !== null && Math.abs(window.scrollY - G10ultimaY) < 0.5 * (window.innerHeight || 800)) return;
    G10vicini();
  }, { passive: true });
  /* riquadro aperto (curiosità, svolgimento): le sue figure si disegnano subito (app.js ha già cambiato la classe) */
  document.addEventListener("click", e => {
    const t = e.target && e.target.closest && e.target.closest(".riquadro-testa"), r = t && t.closest(".riquadro");
    if (!r || !r.classList.contains("aperto") || !G10attese.size) return;
    r.querySelectorAll("svg").forEach(s => { if (s._g10attesa && !G10chiusa(s)) G10sveglia(s); });
  });
  /* stampa dalla pagina: curiosità e animazioni disegnate (le figure tengono il disegno statico, già nella misura giusta) */
  window.addEventListener("beforeprint", () => { [...G10attese].forEach(s => { if (s.isConnected && !s.dataset.g10m) G10sveglia(s); }); });
  /* il disegno in un riquadro di altre proporzioni: viewBox nelle coordinate del disegno (base) con le proporzioni di vb,
     il disegno al centro (la figura ha già l'altezza che avrà) */
  function G10vistaIn(s, base, vb) {
    const [x0, y0, w0, h0] = base, k = Math.min(vb[2] / w0, vb[3] / h0), w = vb[2] / k, h = vb[3] / k;
    s.setAttribute("viewBox", [x0 - (w - w0) / 2, y0 - (h - h0) / 2, w, h].map(x => +x.toFixed(4)).join(" "));
  }
  /* una figura con il modello diventa ruotabile */
  function G10rendiRuotabile(s) {
    if (s.dataset.g10r) return;
    s.dataset.g10r = "1";
    /* vista iniziale letta subito; il modello, la cornice e le etichette del disegno iniziale al primo disegno (prepara) */
    let M = null, mem = null, F = null;
    const m0 = /^\s*\[\s*1\s*,\s*(-?[\d.eE+]+)\s*,\s*(-?[\d.eE+]+)\s*,/.exec(s.getAttribute("data-g10m") || "");
    if (!m0) { M = G10leggiModello(s); if (!M) return; }
    if (!s.dataset.chiave && window.chiaveFig) s.dataset.chiave = window.chiaveFig(s);   /* la descrizione resta collegata */
    const vb0 = (s.getAttribute("viewBox") || "0 0 400 300").split(/[\s,]+/).map(Number);
    function prepara() {
      if (F) return true;
      if (!M) M = G10leggiModello(s);
      if (!M) return false;
      /* etichette del disegno iniziale (scritte da geoG10): da esse le direzioni preferite nello spazio */
      mem = { orig: [...s.querySelectorAll("text")].map(t => {
        const sz = +t.getAttribute("font-size") || M.fs, x = +t.getAttribute("x"), y = +t.getAttribute("y"), an = t.getAttribute("text-anchor") || "start";
        const tt = t.textContent.trim(), w = Math.max(1, tt.length) * sz * 0.62 + 2;
        return { t: tt, col: t.getAttribute("fill"), cx: an === "middle" ? x : an === "end" ? x - w / 2 : x + w / 2, cy: y - sz * 0.33, y };
      }) };
      F = G10cornice(G10vociModello(M));
      return true;
    }
    const az0 = M ? M.az : +m0[1], el0 = M ? M.el : +m0[2], stato = { az: az0, el: el0 }, et = {};
    const rad = s.closest(".g7-dimanim, .anim"), passi = !!s.closest(".g7-pbox");
    s._g10cid = "g10k" + (++G10nr);
    let vb = null, visore = false, vera = null, R = null;
    function disegna() {
      if (!vb || !prepara()) return;
      G10fatto(s);
      const t = vb.join(" ");
      if (s.getAttribute("viewBox") !== t) s.setAttribute("viewBox", t);
      const ris = G10disegnaModello(M, stato.az, stato.el, vb, mem, { F, zoom: R ? R.zoom : 1, cid: s._g10cid });
      s.innerHTML = ris.svg;
      G10animaEtichette(s, et, ris.lab);
      vera = vb.slice(); s.dataset.g10ruotata = "1"; s._g10ultimo = { M, ris };
      if (passi) G10statoPassi(s, rad);
    }
    function misura(w) {
      if (visore) return false;
      if (w === undefined) w = s.getBoundingClientRect().width;
      if (!(w > 20)) return false;
      const W = Math.round(w), Hh = G10altezza(W);
      if (vb && vb[2] === W && vb[3] === Hh) return false;
      vb = [0, 0, W, Hh]; et.L = {};
      return true;
    }
    function iniziale() { stato.az = az0; stato.el = el0; disegna(); }
    function isometrica() {
      if (!prepara()) return null;
      const pt = [], sp = [];
      M.cmd.forEach(c => { if (c[0] === "P") pt.push(c[5]); if (c[0] === "s") { pt.push(c[3], c[4]); sp.push([c[3], c[4]]); } });
      const r = G10vistaIso(pt, sp, G10scalaOra(s, M.sc0));
      stato.az = r.az; stato.el = r.el; disegna(); return r;
    }
    /* nel visualizzatore il viewBox è la misura in pixel del riquadro (il testo resta della sua misura) */
    function adatta(dentro, w, h) {
      visore = !!dentro;
      if (dentro) { vb = [0, 0, Math.round(w), Math.round(h)]; et.L = {}; }
      else { vb = null; misura(); }
      disegna();
    }
    R = G10registra({ s, stato, disegna, iniziale, isometrica });
    R.adatta = adatta;
    /* nuova misura: lo spazio si riserva subito (il disegno che c'è, statico o già ridisegnato, al centro); il disegno nuovo
       subito se la figura è sullo schermo (G10vicini), se no quando si avvicina */
    R.ridimensiona = w => {
      if (!misura(w)) return;
      if (!G10io) { disegna(); return; }
      G10vistaIn(s, vera || vb0, vb);
      G10pigro(s, disegna);
    };
    R.disegnaOra = () => { if (!vera && vb) disegna(); };
    if (!G10ro) R.ridimensiona();
    if (passi && rad) {
      const com = rad.querySelector(".g7-comandi");
      if (com) com.addEventListener("click", () => G10statoPassi(s, rad));
    }
  }
  function G10cercaRuotabili() {
    if (document.body.classList.contains("pagina-stampa")) return;
    document.querySelectorAll("svg[data-g10m]:not([data-g10r])").forEach(G10rendiRuotabile);
    document.querySelectorAll("svg[data-g10ill]:not([data-g10r])").forEach(G10rendiIllRuotabile);
  }

  /* ======== G10 ─ Curiosità con il motore unico (docente, 19/12/2026) ========
     Le scene delle curiosità (window.G10ILL.scene, blocco CAPITOLO G10 di illustrazioni.js) sono modelli 3D nello stesso
     formato delle animazioni: corpi (poliedri, cilindri e tronchi con l'asse verticale, poligoni piani) e linee, costruiti da
     scena.costruisci(M, v) con G10mod e disegnati da G10disegnaModello, con le parti nascoste e l'ordine dei riempimenti
     calcolati nello spazio. Le strisce della strada sono poligoni del piano della strada (scena.appoggi: il controllo
     automatico verifica che restino sul loro piano in ogni vista). Disegno statico (pagina, PDF): viewBox 160 × 120, vista
     iniziale, scala aderente al disegno; sullo schermo: viewBox in pixel, inquadratura con la sfera come le figure. */
  function G10scenaModello(sc, az, el, fs) {
    const v = G10vista(az, el), M = G10mod(az, el, { fs, scala: sc.scala || 3, nasc: !!sc.nasc });
    sc.costruisci(M, v);
    return M;
  }
  function G10scenaSvg(sc, M, ris, vb, fs, reg) {
    const fondo = sc.sfondo ? `<rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="${sc.sfondo}"/>` : "";
    const tit = sc.titolo ? `<text x="${G10f(vb[0] + vb[2] / 2)}" y="${G10f(vb[1] + fs * 1.25)}" font-size="${fs}" font-family="serif" font-weight="700" text-anchor="middle" fill="${sc.titoloCol || G10c.k}">${sc.titolo}</text>` : "";
    const pie = sc.piede ? `<text x="${G10f(vb[0] + vb[2] / 2)}" y="${G10f(vb[1] + vb[3] - fs * 0.6)}" font-size="${fs}" font-family="serif" font-weight="700" text-anchor="middle" fill="${sc.piedeCol || G10c.k}">${sc.piede}</text>` : "";
    return fondo + ris.svg + tit + pie + (sc.extra ? sc.extra(vb, fs, reg) : "");
  }
  const G10scenaReg = (sc, vb, fs) => sc.reg ? sc.reg(vb, fs) : [vb[0], vb[1] + (sc.titolo ? fs * 1.7 : 0), vb[2], vb[3] - (sc.titolo ? fs * 1.7 : 0) - (sc.piede ? fs * 1.7 : 0)];
  const G10vociScena = (sc, fs) => (sc.voci || []).map(x => Object.assign({}, x, { e: (x.e || 0) * fs / 14 }));
  /* disegno statico di una curiosità (stringa svg), usato da illustrazioni.js per la pagina e per i PDF.
     vuota (caricamento veloce, 20/12/2026): sullo schermo la curiosità ha all'inizio una svg vuota con le stesse chiavi;
     si disegna quando la curiosità si apre e si avvicina (G10rendiIllRuotabile), oppure prima di stampare. */
  function G10ILLsvg(nome, vuota) {
    const IL = window.G10ILL, sc = IL && IL.scene[nome];
    if (!sc) return "";
    if (vuota) return `<svg data-d="ill-g10_${nome}" data-chiave="ill-g10_${nome}" data-g10ill="${nome}" viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img"></svg>`;
    const vb = [0, 0, 160, 120], fs = 9, reg = G10scenaReg(sc, vb, fs);
    const M = G10scenaModello(sc, sc.az, sc.el, fs), v = G10vista(sc.az, sc.el);
    const mappa = G10inquadraFit(G10vociModello(M).concat(G10vociScena(sc, fs)), v, [reg[0] + 3, reg[1] + 3, reg[2] - 6, reg[3] - 6]);
    const ris = G10disegnaModello(M, sc.az, sc.el, vb, null, { mappa, reg, cid: "g10ill-" + nome, unisci: true });
    return `<svg data-d="ill-g10_${nome}" data-chiave="ill-g10_${nome}" data-g10ill="${nome}" viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img">${G10scenaSvg(sc, M, ris, vb, fs, reg)}</svg>`;
  }
  window.G10ILLsvg = G10ILLsvg;
  function G10rendiIllRuotabile(s) {
    if (s.dataset.g10r) return;
    s.dataset.g10r = "1";
    const IL = window.G10ILL, nome = s.dataset.g10ill, sc = IL && IL.scene[nome];
    if (!sc) return;
    if (!s.dataset.chiave && window.chiaveFig) s.dataset.chiave = window.chiaveFig(s);
    const stato = { az: sc.az, el: sc.el }, mem = {}, et = {}, fs = 14;
    s._g10cid = "g10k" + (++G10nr);
    let vb = null, visore = false, Fc = null, R = null, vera = null;
    const vb0 = (s.getAttribute("viewBox") || "0 0 160 120").split(/[\s,]+/).map(Number), vuota = !s.firstElementChild;
    const cornice = () => Fc || (Fc = G10cornice(G10vociModello(G10scenaModello(sc, sc.az, sc.el, fs)).concat(G10vociScena(sc, fs))));
    function disegna() {
      if (!vb) return;
      G10fatto(s);
      const t = vb.join(" ");
      if (s.getAttribute("viewBox") !== t) s.setAttribute("viewBox", t);
      const reg = G10scenaReg(sc, vb, fs), M = G10scenaModello(sc, stato.az, stato.el, fs);
      const ris = G10disegnaModello(M, stato.az, stato.el, vb, mem, { F: cornice(), reg, zoom: R ? R.zoom : 1, cid: s._g10cid, unisci: true });
      s.innerHTML = G10scenaSvg(sc, M, ris, vb, fs, reg);
      G10animaEtichette(s, et, ris.lab);
      s._g10ultimo = { M, ris }; vera = vb.slice();
    }
    function misura(w) {
      if (visore) return false;
      if (w === undefined) w = s.getBoundingClientRect().width;
      if (!(w > 20)) return false;
      const W = Math.round(w), Hh = G10altezzaIll(W);
      if (vb && vb[2] === W && vb[3] === Hh) return false;
      vb = [0, 0, W, Hh]; et.L = {};
      return true;
    }
    const iniziale = () => { stato.az = sc.az; stato.el = sc.el; disegna(); };
    const isometrica = () => { const r = G10vistaIso(sc.iso || [], [], G10scalaOra(s, 40)); stato.az = r.az; stato.el = Math.max(sc.elMin === undefined ? -85 : sc.elMin, r.el); disegna(); return r; };
    R = G10registra({ s, stato, disegna, iniziale, isometrica, elMin: sc.elMin, elMax: sc.elMax });
    R.adatta = (dentro, w, h) => {
      visore = !!dentro;
      if (dentro) { vb = [0, 0, Math.round(w), Math.round(Math.min(h, w * 0.8))]; et.L = {}; }
      else { vb = null; misura(); }
      disegna();
    };
    /* primo disegno quando la curiosità è aperta e vicina; prima di stampare, se la misura manca, il disegno statico */
    const primo = () => {
      if (!vb) misura();
      if (vb) { disegna(); return; }
      if (vuota && !vera) { s.innerHTML = G10ILLsvg(nome).replace(/^<svg[^>]*>|<\/svg>$/g, ""); s.setAttribute("viewBox", "0 0 160 120"); }
    };
    R.ridimensiona = w => {
      if (!misura(w)) return;
      if (!G10io) { disegna(); return; }
      if (vera) G10vistaIn(s, vera, vb); else if (vuota) s.setAttribute("viewBox", vb.join(" ")); else G10vistaIn(s, vb0, vb);
      G10pigro(s, primo);
    };
    R.disegnaOra = () => { if (!vera) primo(); };
    s._g10scena = sc;
    if (!G10ro) R.ridimensiona();
  }
  window.G10vistaIso = G10vistaIso;
  (function () {
    /* le nuove figure si sistemano subito (prima che la pagina sia dipinta): niente salti visibili dopo il caricamento.
       Si ignorano i cambiamenti dentro le figure già ruotabili (i loro ridisegni). */
    /* al primo caricamento della pagina (documento ancora in lettura) le figure si sistemano subito dopo la prima pittura: la
       pagina appare prima e il lavoro si unisce all'impaginazione che segue; le figure nuove dopo (cambio di pagina,
       passi delle dimostrazioni) si sistemano subito, prima che la pagina sia dipinta. Nella pagina di teoria le figure
       si sistemano comunque prima, alla prima animazione (sotto). */
    let attesa = false;
    const G10presto = () => {
      if (document.readyState !== "loading" || !window.requestAnimationFrame) { G10cercaRuotabili(); return; }
      if (attesa) return; attesa = true;
      requestAnimationFrame(() => setTimeout(() => { attesa = false; G10cercaRuotabili(); }, 0));
    };
    const via = muts => {
      for (const m of muts) {
        if (m.target.closest && m.target.closest("svg.g10-ruotabile")) continue;
        for (const n of m.addedNodes) {
          if (n.nodeType !== 1) continue;
          if ((n.matches("svg[data-g10m], svg[data-g10ill]") && !n.dataset.g10r) || n.querySelector("svg[data-g10m]:not([data-g10r]), svg[data-g10ill]:not([data-g10r])")) { G10presto(); return; }
        }
      }
    };
    const avvia = () => { new MutationObserver(via).observe(document.body, { childList: true, subtree: true }); G10cercaRuotabili(); };
    /* caricamento veloce (20/12/2026): l'osservatore parte subito (gli script stanno nel body), così le figure si
       sistemano prima della prima impaginazione della pagina e non dopo DOMContentLoaded (una seconda impaginazione) */
    if (document.body) avvia(); else document.addEventListener("DOMContentLoaded", avvia);
    /* nella pagina di teoria app.js misura la pagina (figureSchermo) subito dopo aver avviato le animazioni: le figure del
       capitolo si sistemano già alla prima animazione, prima di quella misura */
    ["g10_passi", "g10_solidi", "g10_sviluppo", "g10_sezioni", "g10_cavalieri", "g10_scodella"].forEach(k => {
      const f = ANIM[k];
      ANIM[k] = function (el, stampa) { if (!stampa) G10cercaRuotabili(); return f.call(this, el, stampa); };
    });
  })();
  /* ==== FINE CAPITOLO G10 ==== */
  /* ==== CAPITOLO G11 ==== */
  /* Le trasformazioni geometriche nel piano cartesiano: rotazione di centro qualsiasi, due simmetrie assiali, matrice 2 × 2 che
     deforma la griglia, affinità che porta tre punti in tre punti, rotazione degli assi di una conica. Usa gli aiuti del blocco G8
     (g8col, g8luce, g8n, g8rad, g8pts, g8trascina, g8maniglia, g8griglia, g8freccia, g8testo, g8poli, g8BAND). */
  const G11fr = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
  const G11rq = n => `<span class="c13-rq"><span class="c13-rs"></span><span class="c13-rv">${n}</span></span>`;
  /* seno e coseno esatti per gli angoli multipli di 30° e di 45°, altrimenti con tre decimali */
  function G11sc(a) {
    const r = g8rad(a), c = Math.cos(r), s = Math.sin(r);
    const ab = ((a % 360) + 360) % 360, rif = ab <= 180 ? ab : 360 - ab;
    const nota = (rif % 30 === 0 || rif % 45 === 0);
    const sx = v => Math.abs(v) < 1e-12 ? "0" : null;
    if (!nota) return [g8n(c, 3), g8n(s, 3)];
    const segno = v => v < -1e-12 ? "−" : "";
    const val = t => { const k = Math.round(Math.abs(t) * 1000); return { 0: "0", 500: G11fr("1", "2"), 707: G11fr(G11rq(2), "2"), 866: G11fr(G11rq(3), "2"), 1000: "1" }[k]; };
    return [sx(c) || segno(c) + val(c), sx(s) || segno(s) + val(s)];
  }
  /* coefficiente in un'equazione: «+ 0,5x», «− x», niente termine se nullo */
  function G11termine(co, lett, primo) {
    if (Math.abs(co) < 5e-4) return "";
    const s = co < 0 ? "−" : (primo ? "" : "+"), a = Math.abs(co);
    const n = Math.abs(a - 1) < 5e-4 && lett ? "" : g8n(a, 3);
    return (primo ? s : ` ${s} `) + n + (lett ? `<i>${lett}</i>` : "");
  }
  function G11lin(cx, cy, k) {
    let t = G11termine(cx, "x", true); t += G11termine(cy, "y", !t); t += G11termine(k, "", !t);
    return t || "0";
  }
  function G11mat(m, dec) {
    const c = m.map(v => `<span>${g8n(Math.abs(v) < 5e-4 ? 0 : v, dec === undefined ? 2 : dec)}</span>`).join("");
    return `<span class="gp gt g11-mat"><span class="gpL"></span><span class="gpC"><span class="g11-g g11-c2">${c}</span></span><span class="gpR"></span></span>`;
  }
  const G11sis = (a, b) => `<span class="sistema"><span class="graffa"></span><span class="righe"><span>${a}</span><span>${b}</span></span></span>`;

  /* G11-1 ─ Rotazione di centro qualsiasi: il centro C₀ si trascina (anche con le frecce), un cursore cambia l'angolo */
  ANIM.g11_rotazione = function (el, stampa) {
    const W = 440, H0 = 330, u = 22, ox = 220, oy = 176;
    const s = svg(H("div", {}, el), W, H0); s.classList.add("g8-svg"); s.setAttribute("data-d", "anim-g11-rotazione");
    const lett = H("div", { class: "lettura g8-lettura", "aria-live": "polite" }, el);
    const T = [[1, 1], [4, 1], [2, 3]], nomi = ["A", "B", "C"];
    let a = 60, C0 = [-2, -1], man;
    const P = q => [ox + q[0] * u, oy - q[1] * u];
    const ruota = q => { const r = g8rad(a), dx = q[0] - C0[0], dy = q[1] - C0[1]; return [C0[0] + dx * Math.cos(r) - dy * Math.sin(r), C0[1] + dx * Math.sin(r) + dy * Math.cos(r)]; };
    function assi() {
      S("line", { x1: 0, y1: oy, x2: W, y2: oy, stroke: "#8a8577", "stroke-width": 1.2 }, s); S("line", { x1: ox, y1: 0, x2: ox, y2: H0, stroke: "#8a8577", "stroke-width": 1.2 }, s);
      g8testo(s, W - 10, oy - 6, "x", g8col.k, { "font-style": "italic" }); g8testo(s, ox + 10, 14, "y", g8col.k, { "font-style": "italic" });
    }
    function disegna() {
      [...s.childNodes].forEach(n => { if (n !== man) n.remove(); });
      g8griglia(s, W, H0, u, ox, oy); assi();
      const T2 = T.map(ruota);
      g8poli(s, T.map(P), "c2", true, .85); g8poli(s, T2.map(P), "c1", true, .85);
      const c = P(C0), A = T[0], rA = Math.hypot(A[0] - C0[0], A[1] - C0[1]), a0 = Math.atan2(A[1] - C0[1], A[0] - C0[0]) * 180 / Math.PI;
      let d = ""; for (let k = 0; k <= 40; k++) { const t = a0 + a * k / 40, q = P([C0[0] + rA * Math.cos(g8rad(t)), C0[1] + rA * Math.sin(g8rad(t))]); d += (k ? " L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }
      if (a) S("path", { d, fill: "none", stroke: g8col.c3, "stroke-width": 2, "stroke-dasharray": "5 4" }, s);
      const pa = P(A), pa2 = P(T2[0]);
      S("line", { x1: c[0], y1: c[1], x2: pa[0], y2: pa[1], stroke: g8col.c3, "stroke-width": 1.4 }, s); S("line", { x1: c[0], y1: c[1], x2: pa2[0], y2: pa2[1], stroke: g8col.c3, "stroke-width": 1.4 }, s);
      T.forEach((q, k) => { const p1 = P(q), p2 = P(T2[k]);
        S("circle", { cx: p1[0], cy: p1[1], r: 3.2, fill: g8col.c2 }, s); S("circle", { cx: p2[0], cy: p2[1], r: 3.2, fill: g8col.c1 }, s);
        g8testo(s, p1[0] + (k === 1 ? 11 : -11), p1[1] + (k === 2 ? -8 : 15), nomi[k], g8col.c2);
        g8testo(s, p2[0] + 12, p2[1] - 7, nomi[k] + "′", g8col.c1); });
      g8testo(s, c[0] - 14, c[1] + 17, "C₀", g8col.k, { "font-weight": 700 });
      if (man) { s.appendChild(man); man.setAttribute("transform", `translate(${c[0]},${c[1]})`); }
      const r = g8rad(a), co = Math.cos(r), si = Math.sin(r);
      const p = C0[0] - C0[0] * co + C0[1] * si, q = C0[1] - C0[0] * si - C0[1] * co;
      const [ce, se] = G11sc(a);
      lett.innerHTML = `Centro C₀(${g8n(C0[0])}; ${g8n(C0[1])}), angolo α = ${g8n(a, 0)}°, cos α = ${ce}, sin α = ${se}. Equazioni della rotazione ` +
        G11sis(`<i>x</i>′ = ${G11lin(co, -si, p)}`, `<i>y</i>′ = ${G11lin(si, co, q)}`) +
        ` &ensp; La distanza di ogni punto da C₀ non cambia e C₀ è l'unico punto unito${a === 0 ? " (con α = 0° si ha l'identità, e tutti i punti sono uniti)" : ""}.`;
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      cursore(com, "Angolo α in gradi", -180, 180, a, v => { a = v; disegna(); }).step = 5;
      man = g8maniglia(s, "centro C₀ della rotazione", g8col.k);
      g8trascina(s, man, (X, Y, tast) => {
        let q = tast ? [C0[0] + X, C0[1] - Y] : [Math.round((X - ox) / u), Math.round((oy - Y) / u)];
        q[0] = Math.max(-9, Math.min(9, q[0])); q[1] = Math.max(-7, Math.min(7, q[1])); C0 = q; disegna();
      }, 1);
    }
    disegna();
  };

  /* G11-2 ─ Due simmetrie assiali con gli assi per O: le matrici e la rotazione di angolo doppio */
  ANIM.g11_simmetrie = function (el, stampa) {
    const W = 420, H0 = 320, u = 22, ox = 210, oy = 160;
    const s = svg(H("div", {}, el), W, H0); s.classList.add("g8-svg"); s.setAttribute("data-d", "anim-g11-simmetrie");
    const lett = H("div", { class: "lettura g8-lettura", "aria-live": "polite" }, el);
    let f1 = 20, f2 = 65;
    const P = q => [ox + q[0] * u, oy - q[1] * u];
    const B = g8BAND.map(q => [q[0] * 0.8 + 2, q[1] * 0.8 - 4.2]);
    const Sm = f => { const c = Math.cos(2 * g8rad(f)), sn = Math.sin(2 * g8rad(f)); return [c, sn, sn, -c]; };
    const ap = (m, q) => [m[0] * q[0] + m[1] * q[1], m[2] * q[0] + m[3] * q[1]];
    const pr = (m, n) => [m[0] * n[0] + m[1] * n[2], m[0] * n[1] + m[1] * n[3], m[2] * n[0] + m[3] * n[2], m[2] * n[1] + m[3] * n[3]];
    function retta(f, col, nome) {
      const c = Math.cos(g8rad(f)), sn = Math.sin(g8rad(f)), L = 14, a = P([-L * c, -L * sn]), b = P([L * c, L * sn]);
      S("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: g8col[col], "stroke-width": 2.2, "stroke-dasharray": "8 5" }, s);
      const t = P([6.3 * c, 6.3 * sn]); g8testo(s, t[0] + 10 * sn, t[1] + 10 * c + 5, nome, g8col[col], { "font-style": "italic", "font-weight": 700 });
    }
    function disegna() {
      s.innerHTML = ""; g8griglia(s, W, H0, u, ox, oy);
      S("line", { x1: 0, y1: oy, x2: W, y2: oy, stroke: "#b9b1a0", "stroke-width": 1 }, s); S("line", { x1: ox, y1: 0, x2: ox, y2: H0, stroke: "#b9b1a0", "stroke-width": 1 }, s);
      retta(f1, "c3", "r"); retta(f2, "c4", "s");
      const S1 = Sm(f1), S2 = Sm(f2), Bp = B.map(q => ap(S1, q)), Bs = Bp.map(q => ap(S2, q));
      g8poli(s, B.map(P), "c2", true, .85); g8poli(s, Bp.map(P), "g", true, .6, true); g8poli(s, Bs.map(P), "c1", true, .85);
      const t1 = P(B[1]), t2 = P(Bp[1]), t3 = P(Bs[1]);
      g8testo(s, t1[0] - 10, t1[1] - 6, "F", g8col.c2, { "font-weight": 700 }); g8testo(s, t2[0] - 10, t2[1] - 6, "F′", g8col.g, { "font-weight": 700 }); /* revisione: se l'etichetta di F″ cadrebbe su quella di F′, si sposta sotto il vertice */
      const vicino = Math.hypot(t3[0] - t2[0], t3[1] - t2[1]) < 26 || Math.hypot(t3[0] - t1[0], t3[1] - t1[1]) < 26;
      g8testo(s, t3[0] - 10, t3[1] + (vicino ? 20 : -6), "F″", g8col.c1, { "font-weight": 700 });
      S("circle", { cx: ox, cy: oy, r: 3.4, fill: g8col.k }, s); g8testo(s, ox - 11, oy + 16, "O");
      const R = pr(S2, S1); let ang = 2 * (f2 - f1); while (ang > 180) ang -= 360; while (ang <= -180) ang += 360;
      lett.innerHTML = `Prima la simmetria rispetto a <i>r</i> (φ<sub>1</sub> = ${f1}°), poi quella rispetto a <i>s</i> (φ<sub>2</sub> = ${f2}°). ` +
        `<b class="g11-m">S</b><sub>φ<sub>2</sub></sub><b class="g11-m">S</b><sub>φ<sub>1</sub></sub> = ${G11mat(S2)}${G11mat(S1)} = ${G11mat(R)} &ensp; ` +
        (Math.abs(ang) < 1e-9 ? "Le rette coincidono e la composizione è l'identità." : `È la matrice della rotazione di centro O e angolo 2(φ<sub>2</sub> − φ<sub>1</sub>) = ${g8n(ang, 0)}°: F″ ha lo stesso verso di F, mentre F′ ha il verso opposto.`.replace("°: F″", "°, e F″"));
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      cursore(com, "Angolo φ₁ di r", 0, 180, f1, v => { f1 = v; disegna(); }).step = 5;
      cursore(com, "Angolo φ₂ di s", 0, 180, f2, v => { f2 = v; disegna(); }).step = 5;
    }
    disegna();
  };

  /* G11-3 ─ Matrice 2 × 2 con i cursori: griglia trasformata, quadrato unitario, determinante e orientamento */
  ANIM.g11_matrice = function (el, stampa) {
    const W = 420, H0 = 340, u = 34, ox = 210, oy = 190;
    const s = svg(H("div", {}, el), W, H0); s.classList.add("g8-svg"); s.setAttribute("data-d", "anim-g11-matrice");
    const lett = H("div", { class: "lettura g8-lettura", "aria-live": "polite" }, el);
    let m = [2, 1, 0.5, 1.5];
    const P = q => [ox + q[0] * u, oy - q[1] * u];
    const ap = q => [m[0] * q[0] + m[1] * q[1], m[2] * q[0] + m[3] * q[1]];
    function seg(A, B, col, w, tr) { const a = P(A), b = P(B); S("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: col, "stroke-width": w, "stroke-dasharray": tr ? "5 4" : "none" }, s); }
    function disegna() {
      s.innerHTML = "";
      S("rect", { x: 0, y: 0, width: W, height: H0, fill: "#fff" }, s);
      for (let k = -8; k <= 8; k++) { seg(ap([k, -8]), ap([k, 8]), "#e3dccb", 1); seg(ap([-8, k]), ap([8, k]), "#e3dccb", 1); }
      S("line", { x1: 0, y1: oy, x2: W, y2: oy, stroke: "#8a8577", "stroke-width": 1.2 }, s); S("line", { x1: ox, y1: 0, x2: ox, y2: H0, stroke: "#8a8577", "stroke-width": 1.2 }, s);
      const det = m[0] * m[3] - m[1] * m[2], col = det > 1e-9 ? "c2" : det < -1e-9 ? "o" : "g";
      g8poli(s, [[0, 0], [1, 0], [1, 1], [0, 1]].map(P), "g", false, 1, true);
      g8poli(s, [[0, 0], [1, 0], [1, 1], [0, 1]].map(ap).map(P), col, true, .8);
      /* bandierina piccola dentro il quadrato: mostra il verso */
      const Fl = g8BAND.map(q => [0.25 + q[0] * 0.17, 0.15 + q[1] * 0.17]);
      if (Math.abs(det) > 1e-9) g8poli(s, Fl.map(ap).map(P), "k", false);
      const o = P([0, 0]);
      if (Math.hypot(m[0], m[2]) > 1e-9) g8freccia(s, o, P(ap([1, 0])), g8col.c1, 2.4);
      if (Math.hypot(m[1], m[3]) > 1e-9) g8freccia(s, o, P(ap([0, 1])), g8col.c3, 2.4);
      const e1 = P(ap([1, 0])), e2 = P(ap([0, 1]));
      g8testo(s, e1[0] + 12, e1[1] + 5, "E₁′", g8col.c1, { "font-weight": 700 }); g8testo(s, e2[0] - 14, e2[1] - 6, "E₂′", g8col.c3, { "font-weight": 700 });
      const verso = det > 1e-9 ? "il verso di percorrenza si conserva (la bandierina non è ribaltata)" : det < -1e-9 ? "il verso di percorrenza si inverte (la bandierina è ribaltata)" : "il quadrato si schiaccia su una retta (o su un punto), quindi non è una trasformazione";
      lett.innerHTML = `<b class="g11-m">A</b> = ${G11mat(m, 1)} &ensp; det <b class="g11-m">A</b> = ${g8n(m[0], 1)} · ${m[3] < 0 ? "(" + g8n(m[3], 1) + ")" : g8n(m[3], 1)} − ${g8n(m[1], 1)} · ${m[2] < 0 ? "(" + g8n(m[2], 1) + ")" : g8n(m[2], 1)} = ${g8n(det, 2)}. ` +
        `Il quadrato unitario va nel parallelogramma con i lati OE₁′ e OE₂′, le colonne della matrice, di area |det <b class="g11-m">A</b>| = ${g8n(Math.abs(det), 2)}; ${verso}.`;
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      const nomi = ["a", "b", "c", "d"];
      nomi.forEach((n, k) => {
        const r = cursore(com, n, -3, 3, m[k], v => { m[k] = v; disegna(); });
        r.step = 0.5; r.value = m[k]; r.nextElementSibling.textContent = String(m[k]).replace(".", ",");
        r.addEventListener("input", () => { r.nextElementSibling.textContent = String(r.value).replace(".", ",").replace("-", "−"); });
      });
    }
    disegna();
  };

  /* G11-4 ─ Affinità che porta O, E₁, E₂ in tre punti trascinabili */
  ANIM.g11_affinita = function (el, stampa) {
    const W = 440, H0 = 330, u = 30, ox = 170, oy = 200;
    const s = svg(H("div", {}, el), W, H0); s.classList.add("g8-svg"); s.setAttribute("data-d", "anim-g11-affinita");
    const lett = H("div", { class: "lettura g8-lettura", "aria-live": "polite" }, el);
    const V = [[1, 1], [4, 2], [2, 4]], nomi = ["A′", "B′", "C′"], man = [];
    const P = q => [ox + q[0] * u, oy - q[1] * u];
    function disegna() {
      [...s.childNodes].forEach(n => { if (!man.includes(n)) n.remove(); });
      g8griglia(s, W, H0, u, ox, oy);
      S("line", { x1: 0, y1: oy, x2: W, y2: oy, stroke: "#8a8577", "stroke-width": 1.2 }, s); S("line", { x1: ox, y1: 0, x2: ox, y2: H0, stroke: "#8a8577", "stroke-width": 1.2 }, s);
      const a = V[1][0] - V[0][0], b = V[2][0] - V[0][0], c = V[1][1] - V[0][1], d = V[2][1] - V[0][1], p = V[0][0], q = V[0][1], det = a * d - b * c;
      if (Math.abs(det) > 1e-9) {
        const ap = t => [a * t[0] + b * t[1] + p, c * t[0] + d * t[1] + q];
        for (let k = -6; k <= 8; k++) {
          [[[k, -8], [k, 8]], [[-8, k], [8, k]]].forEach(([A, B]) => { const x1 = P(ap(A)), x2 = P(ap(B)); S("line", { x1: x1[0], y1: x1[1], x2: x2[0], y2: x2[1], stroke: "#f0c9c9", "stroke-width": 1 }, s); });
        }
      }
      const T0 = [[0, 0], [1, 0], [0, 1]];
      g8poli(s, T0.map(P), "c2", true, .85); g8poli(s, V.map(P), Math.abs(det) > 1e-9 ? "c1" : "g", true, .75);
      ["O", "E₁", "E₂"].forEach((n, k) => { const z = P(T0[k]); S("circle", { cx: z[0], cy: z[1], r: 3.2, fill: g8col.c2 }, s); g8testo(s, z[0] + (k === 1 ? 10 : -11), z[1] + (k === 2 ? -6 : 16), n, g8col.c2, { "font-weight": 700 }); });
      V.forEach((z, k) => { const w = P(z); g8testo(s, w[0] + 14, w[1] - 9, nomi[k], g8col.c1, { "font-weight": 700 }); });
      man.forEach((g, k) => { s.appendChild(g); const w = P(V[k]); g.setAttribute("transform", `translate(${w[0]},${w[1]})`); });
      lett.innerHTML = Math.abs(det) < 1e-9 ? `A′, B′ e C′ sono allineati, quindi nessuna affinità porta O, E₁, E₂ in questi punti, perché il determinante sarebbe nullo.` :
        `L'affinità che porta O in A′(${g8n(p)}; ${g8n(q)}), E₁ in B′(${g8n(V[1][0])}; ${g8n(V[1][1])}) ed E₂ in C′(${g8n(V[2][0])}; ${g8n(V[2][1])}) ha equazioni ` +
        G11sis(`<i>x</i>′ = ${G11lin(a, b, p)}`, `<i>y</i>′ = ${G11lin(c, d, q)}`) +
        ` &ensp; det = ${g8n(det, 0)}: l'area del triangolo rosso è ${g8n(Math.abs(det), 0)} volte quella del triangolo blu e il verso di percorrenza ${det > 0 ? "si conserva" : "si inverte"}.`.replace(": l'area", ", quindi l'area");
    }
    if (!stampa) {
      V.forEach((z, k) => {
        const g = g8maniglia(s, "vertice " + nomi[k], g8col.c1); man.push(g);
        g8trascina(s, g, (X, Y, tast) => {
          let q = tast ? [V[k][0] + X, V[k][1] - Y] : [Math.round((X - ox) / u), Math.round((oy - Y) / u)];
          q[0] = Math.max(-5, Math.min(8, q[0])); q[1] = Math.max(-4, Math.min(6, q[1])); V[k] = q; disegna();
        }, 1);
      });
    }
    disegna();
  };

  /* G11-5 ─ Rotazione degli assi: il termine xy della conica sparisce all'angolo giusto */
  ANIM.g11_conica = function (el, stampa) {
    const W = 420, H0 = 320, u = 40, ox = 210, oy = 160;
    const s = svg(H("div", {}, el), W, H0); s.classList.add("g8-svg"); s.setAttribute("data-d", "anim-g11-conica");
    const lett = H("div", { class: "lettura g8-lettura", "aria-live": "polite" }, el);
    const CON = [
      { nome: "5<i>x</i><sup>2</sup> − 6<i>xy</i> + 5<i>y</i><sup>2</sup> = 8", A: 5, B: -6, C: 5, F: 8, ang: 45, tipo: "e", a: 2, b: 1, ris: "<span class=\"fr\"><span><i>X</i><sup>2</sup></span><span>4</span></span> + <i>Y</i><sup>2</sup> = 1" },
      { nome: "7<i>x</i><sup>2</sup> − 6" + G11rq(3) + " <i>xy</i> + 13<i>y</i><sup>2</sup> = 16", A: 7, B: -6 * Math.sqrt(3), C: 13, F: 16, ang: 30, tipo: "e", a: 2, b: 1, ris: "<span class=\"fr\"><span><i>X</i><sup>2</sup></span><span>4</span></span> + <i>Y</i><sup>2</sup> = 1" },
      { nome: "<i>xy</i> = 4", A: 0, B: 1, C: 0, F: 4, ang: 45, tipo: "i", a: 2 * Math.SQRT2, b: 2 * Math.SQRT2, ris: "<i>X</i><sup>2</sup> − <i>Y</i><sup>2</sup> = 8" }];
    let k = 0, th = 10;
    const P = q => [ox + q[0] * u, oy - q[1] * u];
    function curva() {
      const c = CON[k], r = g8rad(c.ang), cs = Math.cos(r), sn = Math.sin(r), rot = q => [q[0] * cs - q[1] * sn, q[0] * sn + q[1] * cs];
      const rami = c.tipo === "e" ? [[...Array(121)].map((_, j) => [c.a * Math.cos(j * Math.PI / 60), c.b * Math.sin(j * Math.PI / 60)])] :
        [1, -1].map(sg => [...Array(81)].map((_, j) => { const t = -2.2 + 4.4 * j / 80; return [sg * c.a * Math.cosh(t), c.b * Math.sinh(t)]; }));
      rami.forEach(R => S("polyline", { points: g8pts(R.map(rot).map(P)), fill: "none", stroke: g8col.c2, "stroke-width": 2.4 }, s));
    }
    function disegna() {
      s.innerHTML = ""; g8griglia(s, W, H0, u / 2, ox, oy);
      S("line", { x1: 0, y1: oy, x2: W, y2: oy, stroke: "#8a8577", "stroke-width": 1.2 }, s); S("line", { x1: ox, y1: 0, x2: ox, y2: H0, stroke: "#8a8577", "stroke-width": 1.2 }, s);
      g8testo(s, W - 10, oy - 6, "x", g8col.k, { "font-style": "italic" }); g8testo(s, ox + 10, 14, "y", g8col.k, { "font-style": "italic" });
      const c = CON[k];
      const r = g8rad(th), cs = Math.cos(r), sn = Math.sin(r);
      const Ap = c.A * cs * cs + c.B * sn * cs + c.C * sn * sn, Cp = c.A * sn * sn - c.B * sn * cs + c.C * cs * cs, Bp = (c.C - c.A) * Math.sin(2 * r) + c.B * Math.cos(2 * r);
      const giusto = Math.abs(Bp) < 0.005;
      [[cs, sn, "X"], [-sn, cs, "Y"]].forEach(([dx, dy, n]) => {
        const a = P([-6 * dx, -6 * dy]), b = P([6 * dx, 6 * dy]);
        S("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: giusto ? g8col.c3 : g8col.g, "stroke-width": giusto ? 2.2 : 1.6, "stroke-dasharray": "7 5" }, s);
        const t = P([3.7 * dx, 3.7 * dy]); g8testo(s, t[0] + 12 * dy, t[1] + 12 * dx + 4, n, giusto ? g8col.c3 : g8col.g, { "font-style": "italic", "font-weight": 700 });
      });
      curva();
      const f = v => g8n(Math.abs(v) < 0.005 ? 0 : v, 2);
      lett.innerHTML = `Conica ${c.nome}. Assi ruotati di θ = ${th}°: ${f(Ap)}<i>X</i><sup>2</sup> ${giusto ? "" : (Bp < -0.005 ? "− " : "+ ") + f(Math.abs(Bp)) + "<i>XY</i> "}${Cp < -0.005 ? "−" : "+"} ${f(Math.abs(Cp))}<i>Y</i><sup>2</sup> = ${c.F}. `.replace("°: ", "°, equazione ") +
        (giusto ? `Il coefficiente di <i>XY</i> è 0: gli assi ruotati sono gli assi della conica, e l'equazione diventa ${c.ris}.`.replace("0: gli", "0, quindi gli") : `Il coefficiente di <i>XY</i> non è 0: ruota ancora gli assi.`.replace("0: ruota", "0, ruota"));
    }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      const bt = CON.map((c, j) => bottone(com, ["Prima ellisse", "Seconda ellisse", "Iperbole xy = 4"][j], () => { k = j; bt.forEach((b, i) => b.classList.toggle("secondario", i !== j)); disegna(); }, j !== 0));
      cursore(com, "Angolo θ in gradi", 0, 90, th, v => { th = v; disegna(); });
    } else th = CON[k].ang;
    disegna();
  };
  /* ==== FINE CAPITOLO G11 ==== */
  /* ==== CAPITOLO 33 ==== */
  /* animazioni del capitolo 33 (prefisso C33); i dati sono calcolati da blocchi33/anim33.py con fun33.py */
  const D33 = {"DOM": [{"f": "ln(9 − <i>x</i><sup>2</sup>) + <span class=\"fr\"><span>1</span><span><i>e</i><sup><i>x</i></sup> − 1</span></span>", "x0": -5, "x1": 5, "c": [{"h": "9 − <i>x</i><sup>2</sup> &gt; 0", "p": [[-3.0, 3.0, false, false, "−3", "3"]], "sol": "−3 &lt; <i>x</i> &lt; 3"}, {"h": "<i>e</i><sup><i>x</i></sup> − 1 ≠ 0", "p": [[-1000000000.0, 0.0, false, false, "", "0"], [0.0, 1000000000.0, false, false, "0", ""]], "sol": "<i>x</i> ≠ 0"}], "D": [[-3.0, 0.0, false, false, "−3", "0"], [0.0, 3.0, false, false, "0", "3"]], "Dh": "<span class=\"nw\"><i>D</i> = &#93;−3; 0&#91;</span> ∪ <span class=\"nw\">&#93;0; 3&#91;</span>"}, {"f": "<span class=\"fr\"><span><span class=\"c13-rq\"><span class=\"c13-rs\"></span><span class=\"c13-rv\"><i>x</i> + 2</span></span></span><span>ln(<i>x</i> + 3)</span></span>", "x0": -4, "x1": 4, "c": [{"h": "<i>x</i> + 2 ≥ 0", "p": [[-2.0, 1000000000.0, true, false, "−2", ""]], "sol": "<i>x</i> ≥ −2"}, {"h": "<i>x</i> + 3 &gt; 0", "p": [[-3.0, 1000000000.0, false, false, "−3", ""]], "sol": "<i>x</i> &gt; −3"}, {"h": "ln(<i>x</i> + 3) ≠ 0", "p": [[-3.0, -2.0, false, false, "−3", "−2"], [-2.0, 1000000000.0, false, false, "−2", ""]], "sol": "−3 &lt; <i>x</i> &lt; −2 ∨ <i>x</i> &gt; −2"}], "D": [[-2.0, 1000000000.0, false, false, "−2", ""]], "Dh": "<span class=\"nw\"><i>D</i> = &#93;−2; +∞&#91;</span>"}, {"f": "<span class=\"c33-nf\">arcsin<span class=\"gp gt\"><span class=\"gpL\"></span><span class=\"gpC\"><span class=\"fr\"><span><i>x</i> − 1</span><span>2</span></span></span><span class=\"gpR\"></span></span></span> + <span class=\"c13-rq\"><span class=\"c13-rs\"></span><span class=\"c13-rv\"><i>x</i></span></span>", "x0": -3, "x1": 5, "c": [{"h": "<i>x</i> ≥ 0", "p": [[0.0, 1000000000.0, true, false, "0", ""]], "sol": "<i>x</i> ≥ 0"}, {"h": "−1 ≤ <span class=\"fr\"><span><i>x</i> − 1</span><span>2</span></span> ≤ 1", "p": [[-1.0, 3.0, true, true, "−1", "3"]], "sol": "−1 ≤ <i>x</i> ≤ 3"}], "D": [[0.0, 3.0, true, true, "0", "3"]], "Dh": "<span class=\"nw\"><i>D</i> = &#91;0; 3&#93;</span>"}, {"f": "<span class=\"c13-rq\"><span class=\"c13-rs\"></span><span class=\"c13-rv\"><span class=\"fr\"><span><i>x</i> + 1</span><span><i>x</i> − 2</span></span></span></span>", "x0": -5, "x1": 6, "c": [{"h": "<span class=\"fr\"><span><i>x</i> + 1</span><span><i>x</i> − 2</span></span> ≥ 0", "p": [[-1000000000.0, -1.0, false, true, "", "−1"], [2.0, 1000000000.0, false, false, "2", ""]], "sol": "<i>x</i> ≤ −1 ∨ <i>x</i> &gt; 2"}, {"h": "<i>x</i> − 2 ≠ 0", "p": [[-1000000000.0, 2.0, false, false, "", "2"], [2.0, 1000000000.0, false, false, "2", ""]], "sol": "<i>x</i> ≠ 2"}], "D": [[-1000000000.0, -1.0, false, true, "", "−1"], [2.0, 1000000000.0, false, false, "2", ""]], "Dh": "<span class=\"nw\"><i>D</i> = &#93;−∞; −1&#93;</span> ∪ <span class=\"nw\">&#93;2; +∞&#91;</span>"}], "INV": [{"f": x => Math.exp(x), "g": x => x > 0 ? Math.log(x) : null, "a": -3, "b": 2.2, "hf": "<i>y</i> = <i>e</i><sup><i>x</i></sup>", "hg": "<i>y</i> = ln <i>x</i>"}, {"f": x => x * x * x / 4, "g": x => Math.cbrt(4 * x), "a": -2.4, "b": 2.4, "hf": "<i>y</i> = <span class=\"fr\"><span><i>x</i><sup>3</sup></span><span>4</span></span>", "hg": "<i>y</i> = <span class=\"c13-rq c13-n\"><span class=\"c13-ri\">3</span><span class=\"c13-rs\"></span><span class=\"c13-rv\">4<i>x</i></span></span>"}, {"f": x => x * x / 2, "g": x => x >= 0 ? Math.sqrt(2 * x) : null, "a": 0, "b": 3, "hf": "<i>y</i> = <span class=\"fr\"><span><i>x</i><sup>2</sup></span><span>2</span></span>, <i>x</i> ≥ 0", "hg": "<i>y</i> = <span class=\"c13-rq\"><span class=\"c13-rs\"></span><span class=\"c13-rv\">2<i>x</i></span></span>"}, {"f": x => Math.pow(2, x - 1) + 3, "g": x => x > 3 ? Math.log2(x - 3) + 1 : null, "a": -4, "b": 3, "hf": "<i>y</i> = 2<sup><i>x</i> − 1</sup> + 3", "hg": "<i>y</i> = log<sub>2</sub>(<i>x</i> − 3) + 1"}], "DED": [{"t": "2 − <i>e</i><sup>|<i>x</i>|</sup>", "w": [-3, 3, -4, 4], "p": [{"h": "<i>y</i> = <i>e</i><sup><i>x</i></sup>", "f": x => Math.exp(x), "d": "Si parte da <i>y</i> = <i>e</i><sup><i>x</i></sup>."}, {"h": "<i>y</i> = <i>e</i><sup>|<i>x</i>|</sup>", "f": x => Math.exp(Math.abs(x)), "d": "Il valore assoluto racchiude solo <i>x</i>, quindi si tiene la parte con <i>x</i> ≥ 0 e la si ribalta rispetto all'asse <i>y</i>."}, {"h": "<i>y</i> = −<i>e</i><sup>|<i>x</i>|</sup>", "f": x => -Math.exp(Math.abs(x)), "d": "Simmetria rispetto all'asse <i>x</i>."}, {"h": "<i>y</i> = 2 − <i>e</i><sup>|<i>x</i>|</sup>", "f": x => 2 - Math.exp(Math.abs(x)), "d": "Traslazione verso l'alto di 2."}]}, {"t": "|ln(<i>x</i> + 2) − 1|", "w": [-3, 5, -3, 3], "p": [{"h": "<i>y</i> = ln <i>x</i>", "f": x => x > 0 ? Math.log(x) : null, "d": "Si parte da <i>y</i> = ln <i>x</i>."}, {"h": "<i>y</i> = ln(<i>x</i> + 2)", "f": x => x > -2 ? Math.log(x + 2) : null, "d": "Traslazione a sinistra di 2, e l'asintoto diventa <i>x</i> = −2."}, {"h": "<i>y</i> = ln(<i>x</i> + 2) − 1", "f": x => x > -2 ? Math.log(x + 2) - 1 : null, "d": "Traslazione verso il basso di 1."}, {"h": "<i>y</i> = |ln(<i>x</i> + 2) − 1|", "f": x => x > -2 ? Math.abs(Math.log(x + 2) - 1) : null, "d": "Il valore assoluto racchiude tutto: la parte sotto l'asse <i>x</i> si ribalta sopra."}]}, {"t": "<span class=\"c13-rq\"><span class=\"c13-rs\"></span><span class=\"c13-rv\">4 − <i>x</i></span></span>", "w": [-6, 6, -1, 4], "p": [{"h": "<i>y</i> = <span class=\"c13-rq\"><span class=\"c13-rs\"></span><span class=\"c13-rv\"><i>x</i></span></span>", "f": x => x >= 0 ? Math.sqrt(x) : null, "d": "Si parte da <i>y</i> = <span class=\"c13-rq\"><span class=\"c13-rs\"></span><span class=\"c13-rv\"><i>x</i></span></span>."}, {"h": "<i>y</i> = <span class=\"c13-rq\"><span class=\"c13-rs\"></span><span class=\"c13-rv\">−<i>x</i></span></span>", "f": x => x <= 0 ? Math.sqrt(-x) : null, "d": "Simmetria rispetto all'asse <i>y</i>, si ottiene <i>y</i> = <span class=\"c13-rq\"><span class=\"c13-rs\"></span><span class=\"c13-rv\">−<i>x</i></span></span>."}, {"h": "<i>y</i> = <span class=\"c13-rq\"><span class=\"c13-rs\"></span><span class=\"c13-rv\">4 − <i>x</i></span></span>", "f": x => x <= 4 ? Math.sqrt(4 - x) : null, "d": "Traslazione a destra di 4, si ottiene <i>y</i> = <span class=\"c13-rq\"><span class=\"c13-rs\"></span><span class=\"c13-rv\">−(<i>x</i> − 4)</span></span> = <span class=\"c13-rq\"><span class=\"c13-rs\"></span><span class=\"c13-rv\">4 − <i>x</i></span></span>."}]}, {"t": "3 − 2 <span class=\"c33-nf\">sin<span class=\"gp gt\"><span class=\"gpL\"></span><span class=\"gpC\"><i>x</i> − <span class=\"fr\"><span>π</span><span>3</span></span></span><span class=\"gpR\"></span></span></span>", "w": [-1, 7.5, -1, 6], "p": [{"h": "<i>y</i> = sin <i>x</i>", "f": x => Math.sin(x), "d": "Si parte da <i>y</i> = sin <i>x</i>."}, {"h": "<i>y</i> = <span class=\"c33-nf\">sin<span class=\"gp gt\"><span class=\"gpL\"></span><span class=\"gpC\"><i>x</i> − <span class=\"fr\"><span>π</span><span>3</span></span></span><span class=\"gpR\"></span></span></span>", "f": x => Math.sin(x - Math.PI / 3), "d": "Traslazione a destra di <span class=\"fr\"><span>π</span><span>3</span></span>."}, {"h": "<i>y</i> = 2 <span class=\"c33-nf\">sin<span class=\"gp gt\"><span class=\"gpL\"></span><span class=\"gpC\"><i>x</i> − <span class=\"fr\"><span>π</span><span>3</span></span></span><span class=\"gpR\"></span></span></span>", "f": x => 2 * Math.sin(x - Math.PI / 3), "d": "Dilatazione verticale di fattore 2."}, {"h": "<i>y</i> = −2 <span class=\"c33-nf\">sin<span class=\"gp gt\"><span class=\"gpL\"></span><span class=\"gpC\"><i>x</i> − <span class=\"fr\"><span>π</span><span>3</span></span></span><span class=\"gpR\"></span></span></span>", "f": x => -2 * Math.sin(x - Math.PI / 3), "d": "Simmetria rispetto all'asse <i>x</i>."}, {"h": "<i>y</i> = 3 − 2 <span class=\"c33-nf\">sin<span class=\"gp gt\"><span class=\"gpL\"></span><span class=\"gpC\"><i>x</i> − <span class=\"fr\"><span>π</span><span>3</span></span></span><span class=\"gpR\"></span></span></span>", "f": x => 3 - 2 * Math.sin(x - Math.PI / 3), "d": "Traslazione verso l'alto di 3, e i valori sono fra 1 e 5."}]}], "SUCC": [{"h": "<i>a</i><sub><i>n</i></sub> = <span class=\"fr\"><span><i>n</i> − 1</span><span><i>n</i> + 1</span></span>", "v": [0.0, 0.3333333333333333, 0.5, 0.6, 0.6666666666666666, 0.7142857142857143, 0.75, 0.7777777777777778, 0.8, 0.8181818181818182, 0.8333333333333334, 0.8461538461538461, 0.8571428571428571, 0.8666666666666667, 0.875], "y": [-0.4, 1.3], "r": [1], "m": "crescente, perché ogni punto è più in alto del precedente", "l": "limitata, 0 ≤ <i>a</i><sub><i>n</i></sub> &lt; 1; minimo 0, nessun massimo"}, {"h": "<i>b</i><sub><i>n</i></sub> = <span class=\"fr\"><span>(−1)<sup><i>n</i></sup></span><span><i>n</i></span></span>", "v": [-1.0, 0.5, -0.3333333333333333, 0.25, -0.2, 0.16666666666666666, -0.14285714285714285, 0.125, -0.1111111111111111, 0.1, -0.09090909090909091, 0.08333333333333333, -0.07692307692307693, 0.07142857142857142, -0.06666666666666667], "y": [-1.2, 0.8], "r": [], "m": "non monotòna, perché i termini sono alternativamente negativi e positivi", "l": "limitata, −1 ≤ <i>b</i><sub><i>n</i></sub> ≤ <span class=\"fr\"><span>1</span><span>2</span></span>; minimo −1, massimo <span class=\"fr\"><span>1</span><span>2</span></span>"}, {"h": "<i>c</i><sub>1</sub> = 5, &ensp; <i>c</i><sub><i>n</i> + 1</sub> = <span class=\"fr\"><span><i>c</i><sub><i>n</i></sub></span><span>2</span></span> + 1", "v": [5.0, 3.5, 2.75, 2.375, 2.1875, 2.09375, 2.046875, 2.0234375, 2.01171875, 2.005859375, 2.0029296875, 2.00146484375, 2.000732421875, 2.0003662109375, 2.00018310546875], "y": [0, 5.6], "r": [2], "m": "decrescente, perché ogni punto è più in basso del precedente", "l": "limitata, 2 &lt; <i>c</i><sub><i>n</i></sub> ≤ 5; massimo 5, nessun minimo"}, {"h": "<i>d</i><sub><i>n</i></sub> = <span class=\"fr\"><span><i>n</i></span><span>2<sup><i>n</i></sup></span></span>", "v": [0.5, 0.5, 0.375, 0.25, 0.15625, 0.09375, 0.0546875, 0.03125, 0.017578125, 0.009765625, 0.00537109375, 0.0029296875, 0.0015869140625, 0.0008544921875, 0.000457763671875], "y": [-0.1, 0.7], "r": [], "m": "non crescente, perché <i>d</i><sub>1</sub> = <i>d</i><sub>2</sub>, poi decrescente", "l": "limitata, 0 &lt; <i>d</i><sub><i>n</i></sub> ≤ <span class=\"fr\"><span>1</span><span>2</span></span>; massimo <span class=\"fr\"><span>1</span><span>2</span></span>, nessun minimo"}, {"h": "<i>e</i><sub><i>n</i></sub> = <span class=\"fr\"><span><i>n</i><sup>2</sup> − 8<i>n</i></span><span>4</span></span>", "v": [-1.75, -3.0, -3.75, -4.0, -3.75, -3.0, -1.75, 0.0, 2.25, 5.0, 8.25, 12.0, 16.25, 21.0, 26.25], "y": [-5, 15], "r": [], "m": "non monotòna: decresce fino a <i>n</i> = 4, poi cresce", "l": "limitata inferiormente, minimo −4 per <i>n</i> = 4; non limitata superiormente"}]};
  const C33n = (v, d) => { const k = Math.pow(10, d === undefined ? 2 : d); let r = Math.round(v * k) / k; if (Object.is(r, -0)) r = 0; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  function C33txt(par, x, y, t, col, size, anchor, it, peso) {
    return S("text", { x, y, "font-size": size || 13, "font-family": "serif", "font-weight": peso || 700, "font-style": it ? "italic" : "normal", "text-anchor": anchor || "middle", fill: col || C.testo, stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, par, t);
  }
  /* pulsanti di scelta con il testo in html; cb(indice) */
  function C33scelta(par, voci, k0, cb) {
    const r = H("div", { class: "comandi c33-scelte" }, par);
    const bb = voci.map((v, k) => { const b = H("button", { type: "button", class: k === k0 ? "" : "secondario", "aria-pressed": k === k0 ? "true" : "false" }, r, v);
      b.addEventListener("click", () => { bb.forEach((x, j) => { x.className = j === k ? "" : "secondario"; x.setAttribute("aria-pressed", j === k ? "true" : "false"); }); cb(k); }); return b; });
    return bb;
  }
  /* piano cartesiano: finestra [x0; x1] × [y0; y1], larghezza W pixel */
  function C33piano(box, x0, x1, y0, y1, W, Hh) {
    const m = 26, u = (W - 2 * m) / (x1 - x0), Hp = Hh || (y1 - y0) * u + 2 * m, v = (Hp - 2 * m) / (y1 - y0);
    const s = svg(box, W, Hp); s.style.maxWidth = W + "px"; s.style.display = "block"; s.style.margin = "0 auto";
    const X = x => m + (x - x0) * u, Y = y => Hp - m - (y - y0) * v;
    S("rect", { x: m, y: m, width: W - 2 * m, height: Hp - 2 * m, fill: "#fff" }, s);
    for (let k = Math.ceil(x0); k <= x1; k++) S("line", { x1: X(k), y1: m, x2: X(k), y2: Hp - m, stroke: "#ece6d8", "stroke-width": 1 }, s);
    for (let k = Math.ceil(y0); k <= y1; k++) S("line", { x1: m, y1: Y(k), x2: W - m, y2: Y(k), stroke: "#ece6d8", "stroke-width": 1 }, s);
    const ax = y0 <= 0 && 0 <= y1 ? Y(0) : Hp - m, ay = x0 <= 0 && 0 <= x1 ? X(0) : m;
    S("line", { x1: m - 6, y1: ax, x2: W - m + 6, y2: ax, stroke: C.testo, "stroke-width": 1.3 }, s);
    S("line", { x1: ay, y1: Hp - m + 6, x2: ay, y2: m - 8, stroke: C.testo, "stroke-width": 1.3 }, s);
    C33txt(s, W - m + 8, ax - 8, "x", C.testo, 13, "middle", true);
    C33txt(s, ay + 10, m - 6, "y", C.testo, 13, "start", true);
    const passo = (x1 - x0) > 10 ? 2 : 1;
    for (let k = Math.ceil(x0); k <= x1; k++) if (k && k % passo === 0) { S("line", { x1: X(k), y1: ax - 3, x2: X(k), y2: ax + 3, stroke: C.testo }, s); S("text", { x: X(k), y: ax + 14, "font-size": 10, "text-anchor": "middle", fill: "#5a5448", "font-family": "serif" }, s, C33n(k, 0)); }
    for (let k = Math.ceil(y0); k <= y1; k++) if (k && k % passo === 0) { S("line", { x1: ay - 3, y1: Y(k), x2: ay + 3, y2: Y(k), stroke: C.testo }, s); S("text", { x: ay - 5, y: Y(k) + 3.5, "font-size": 10, "text-anchor": "end", fill: "#5a5448", "font-family": "serif" }, s, C33n(k, 0)); }
    function curva(f, a, b, col, w, dash) {
      let pts = []; const n = 500, fine = () => { if (pts.length > 1) S("polyline", { points: pts.join(" "), fill: "none", stroke: col, "stroke-width": w || 2.6, "stroke-dasharray": dash || "none", "stroke-linejoin": "round" }, s); pts = []; };
      for (let k = 0; k <= n; k++) {
        const t = a + (b - a) * k / n, y = f(t);
        if (y === null || !isFinite(y) || y < y0 - 0.6 || y > y1 + 0.6) { fine(); continue; }
        pts.push(X(t).toFixed(1) + "," + Y(y).toFixed(1));
      }
      fine();
    }
    return { s, X, Y, curva, x0, x1, y0, y1, H: Hp, W };
  }

  /* 1 ─ il dominio che si colora, una condizione alla volta */
  ANIM.dominio33 = function (el, stampa) {
    let k = 0, passo = stampa ? 99 : 0;
    const formula = H("div", { class: "dis-formula" }, el);
    if (!stampa) C33scelta(el, D33.DOM.map(d => "<i>f</i>(<i>x</i>) = " + d.f), 0, j => { k = j; passo = 0; disegna(); });
    const elenco = H("ol", { class: "c33-condizioni" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    let avanti;
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      avanti = bottone(com, "Aggiungi una condizione", () => { passo++; disegna(); });
      bottone(com, "Ricomincia", () => { passo = 0; disegna(); }, true);
    }
    const colori = [C.arancio, C.verde, C.viola, "#b8322f"];
    function riga(s, y, pezzi, col, x0, x1, X, nome, spess) {
      S("line", { x1: X(x0), y1: y, x2: X(x1), y2: y, stroke: "#b9b2a2", "stroke-width": 1.2 }, s);
      for (let t = Math.ceil(x0); t <= x1; t++) { S("line", { x1: X(t), y1: y - 3, x2: X(t), y2: y + 3, stroke: "#b9b2a2" }, s); }
      C33txt(s, 8, y + 4, nome, col, 12, "start", false);
      for (const [a, b, ia, ib, ea, eb] of pezzi) {
        const xa = Math.max(a, x0 - 0.15), xb = Math.min(b, x1 + 0.3);
        if (xa > xb) continue;
        if (a === b) { S("circle", { cx: X(a), cy: y, r: 4.6, fill: col, stroke: "#fff", "stroke-width": 1 }, s); continue; }
        S("line", { x1: X(xa), y1: y, x2: X(xb), y2: y, stroke: col, "stroke-width": spess || 7, "stroke-linecap": "butt", opacity: 0.85 }, s);
        for (const [v, inc, et] of [[a, ia, ea], [b, ib, eb]]) {
          if (v < x0 - 0.01 || v > x1 + 0.01 || Math.abs(v) > 1e8) continue;
          S("circle", { cx: X(v), cy: y, r: 5, fill: inc ? col : "#fff", stroke: col, "stroke-width": 2 }, s);
          C33txt(s, X(v), y - 10, et, col, 11, "middle", false);
        }
      }
    }
    function disegna() {
      const d = D33.DOM[k], n = d.c.length, vis = Math.min(passo, n), tutto = passo > n;
      formula.innerHTML = "<i>f</i>(<i>x</i>) = " + d.f;
      elenco.innerHTML = d.c.map((c, j) => `<li style="opacity:${j < vis ? 1 : 0.35}"><span style="color:${colori[j % 4]}">■</span> ${c.h}${j < vis ? " &ensp; → &ensp; " + c.sol : ""}</li>`).join("") +
        `<li style="opacity:${tutto ? 1 : 0.35}"><span style="color:${C.blu}">■</span> dominio${tutto ? " &ensp; " + d.Dh : ""}</li>`;
      box.innerHTML = "";
      const W = 640, Hh = 52 * (n + 1) + 30, x0 = d.x0, x1 = d.x1, X = x => 96 + (x - x0) * (W - 126) / (x1 - x0);   // revisione: spazio per le etichette «condizione n»
      const s = svg(box, W, Hh); s.style.maxWidth = W + "px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-dominio33");
      for (let t = Math.ceil(x0); t <= x1; t++) S("text", { x: X(t), y: Hh - 8, "font-size": 10, "text-anchor": "middle", fill: "#5a5448", "font-family": "serif" }, s, C33n(t, 0));
      for (let j = 0; j < n; j++) riga(s, 36 + 52 * j, j < vis ? d.c[j].p : [], colori[j % 4], x0, x1, X, "condizione " + (j + 1));
      riga(s, 36 + 52 * n, tutto ? d.D : [], C.blu, x0, x1, X, "dominio", 9);
      if (avanti) avanti.disabled = tutto;
      lett.innerHTML = tutto ? "Il dominio è formato dai numeri che soddisfano <b>tutte</b> le condizioni, cioè dalla parte comune delle righe colorate. &ensp; " + d.Dh
        : vis === 0 ? "Premi «Aggiungi una condizione»: ogni riga mostra, sulla retta dei numeri, le soluzioni di una condizione di esistenza."
        : (vis < n ? "Condizione " + vis + " → " + d.c[vis - 1].sol + ". Aggiungi la condizione successiva." : "Condizione " + vis + " → " + d.c[vis - 1].sol + ". Premi ancora per intersecare le soluzioni.");
    }
    disegna();
  };

  /* 2 ─ funzione inversa: il punto P e il suo simmetrico P′ rispetto alla bisettrice */
  ANIM.inversa33 = function (el, stampa) {
    let k = 0, t = 1;
    if (!stampa) C33scelta(el, D33.INV.map(d => d.hf), 0, j => { k = j; const d = D33.INV[k]; t = Math.max(d.a, Math.min(d.b, 1)); rng.min = d.a; rng.max = d.b; rng.value = t; rng.dispatchEvent(new Event("input")); });
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    let rng;
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el), l = H("label", {}, com, "<i>x</i> = ");
      rng = H("input", { type: "range", min: D33.INV[0].a, max: D33.INV[0].b, step: 0.05, value: t }, l);
      const o = H("output", {}, l, C33n(t));
      rng.addEventListener("input", () => { t = +rng.value; o.textContent = C33n(t); disegna(); });
    }
    function disegna() {
      const d = D33.INV[k];
      box.innerHTML = "";
      const P = C33piano(box, -4, 8, -4, 8, 400);
      P.s.setAttribute("data-d", "anim-inversa33");
      S("line", { x1: P.X(-4), y1: P.Y(-4), x2: P.X(8), y2: P.Y(8), stroke: C.grigio, "stroke-width": 1.4, "stroke-dasharray": "6 4" }, P.s);
      C33txt(P.s, P.X(7.2), P.Y(7.9), "y = x", C.grigio, 12, "end", false);
      P.curva(d.f, Math.max(d.a, -4), 8, C.blu, 2.6);
      P.curva(d.g, -4, 8, C.verde, 2.6);
      const y = d.f(t), A = [P.X(t), P.Y(y)], B = [P.X(y), P.Y(t)];
      const dentro = y >= -4 && y <= 8;
      if (dentro) {
        S("line", { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: C.rosso, "stroke-width": 1.4, "stroke-dasharray": "4 3" }, P.s);
        const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
        S("circle", { cx: M[0], cy: M[1], r: 3, fill: C.grigio }, P.s);
        S("circle", { cx: A[0], cy: A[1], r: 5, fill: C.rosso, stroke: "#fff", "stroke-width": 1.2 }, P.s);
        S("circle", { cx: B[0], cy: B[1], r: 5, fill: C.rosso, stroke: "#fff", "stroke-width": 1.2 }, P.s);
        C33txt(P.s, A[0] - 10, A[1] - 8, "P", C.rosso, 14, "end", false);
        C33txt(P.s, B[0] + 10, B[1] + 16, "P′", C.rosso, 14, "start", false);
      }
      lett.innerHTML = `<span style="color:${C.blu}">■</span> ${d.hf} &emsp; <span style="color:${C.verde}">■</span> ${d.hg}<br>` +
        (dentro ? `P(${C33n(t)}; ${C33n(y)}) appartiene al grafico di <i>f</i>, P′(${C33n(y)}; ${C33n(t)}) a quello di <i>f</i><sup>−1</sup>. Le coordinate sono scambiate e il segmento PP′ ha il punto medio sulla bisettrice <i>y</i> = <i>x</i>.`
          : "Il punto P esce dalla finestra: sposta il cursore.");
    }
    disegna();
  };

  /* 3 ─ grafici deducibili: una trasformazione alla volta */
  ANIM.deducibili33 = function (el, stampa) {
    let k = 0, p = stampa ? 99 : 0;
    if (!stampa) C33scelta(el, D33.DED.map(d => "<i>y</i> = " + d.t), 0, j => { k = j; p = 0; disegna(); });
    const formula = H("div", { class: "dis-formula" }, el), box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    let av;
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      av = bottone(com, "Trasformazione successiva", () => { p++; disegna(); });
      bottone(com, "Ricomincia", () => { p = 0; disegna(); }, true);
    }
    function disegna() {
      const d = D33.DED[k], n = d.p.length, j = Math.min(p, n - 1), [x0, x1, y0, y1] = d.w;
      formula.innerHTML = "Passo " + (j + 1) + " di " + n + " &ensp; " + d.p[j].h;
      box.innerHTML = "";
      const P = C33piano(box, x0, x1, y0, y1, 440);
      P.s.setAttribute("data-d", "anim-deducibili33");
      if (j > 0) P.curva(d.p[j - 1].f, x0, x1, C.grigio, 1.8, "6 4");
      P.curva(d.p[j].f, x0, x1, C.blu, 2.8);
      if (av) av.disabled = j >= n - 1;
      lett.innerHTML = d.p[j].d + (j > 0 ? " &ensp; In grigio tratteggiato il grafico del passo prima." : "") + (j === n - 1 ? " &ensp; È il grafico cercato." : "");
    }
    disegna();
  };

  /* 4 ─ una successione che si disegna punto per punto */
  ANIM.successione33 = function (el, stampa) {
    let k = 0, n = stampa ? 15 : 0, timer = null;
    const ferma = () => { if (timer) { clearInterval(timer); timer = null; } };
    if (!stampa) C33scelta(el, D33.SUCC.map(d => d.h), 0, j => { ferma(); k = j; n = 0; disegna(); });
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      bottone(com, "Avvia", () => {
        ferma(); n = 0; disegna();
        if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { n = 15; disegna(); return; }
        timer = setInterval(() => { if (!el.isConnected) { ferma(); return; } n++; disegna(); if (n >= 15) ferma(); }, 450);
      });
      bottone(com, "Mostra tutti", () => { ferma(); n = 15; disegna(); }, true);
    }
    function disegna() {
      const d = D33.SUCC[k], [y0, y1] = d.y;
      box.innerHTML = "";
      const W = 560, Hh = 260, m = 34, X = t => m + t * (W - 2 * m) / 15.8, Y = y => Hh - m - (y - y0) * (Hh - 2 * m) / (y1 - y0);
      const s = svg(box, W, Hh); s.style.maxWidth = W + "px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-successione33");
      S("rect", { x: m, y: m - 10, width: W - 2 * m, height: Hh - 2 * m + 10, fill: "#fff" }, s);
      const ax = Y(0);
      S("line", { x1: m - 4, y1: ax, x2: W - m + 8, y2: ax, stroke: C.testo, "stroke-width": 1.3 }, s);
      S("line", { x1: X(0), y1: Hh - m + 6, x2: X(0), y2: m - 14, stroke: C.testo, "stroke-width": 1.3 }, s);
      C33txt(s, W - m + 10, ax - 8, "n", C.testo, 13, "middle", true);
      for (let t = 1; t <= 15; t++) { S("line", { x1: X(t), y1: ax - 3, x2: X(t), y2: ax + 3, stroke: C.testo }, s); if (t % 2 === 1) S("text", { x: X(t), y: ax + 14, "font-size": 10, "text-anchor": "middle", fill: "#5a5448", "font-family": "serif" }, s, String(t)); }
      const pas = (y1 - y0) > 8 ? 5 : ((y1 - y0) > 3 ? 1 : 0.2);
      for (let v = Math.ceil(y0 / pas) * pas; v <= y1 + 1e-9; v += pas) if (Math.abs(v) > 1e-9) { S("line", { x1: X(0) - 3, y1: Y(v), x2: X(0) + 3, y2: Y(v), stroke: C.testo }, s); S("text", { x: X(0) - 5, y: Y(v) + 3.5, "font-size": 10, "text-anchor": "end", fill: "#5a5448", "font-family": "serif" }, s, C33n(v, 1)); }
      for (const r of d.r) { S("line", { x1: X(0), y1: Y(r), x2: W - m, y2: Y(r), stroke: C.grigio, "stroke-width": 1.3, "stroke-dasharray": "6 4" }, s); C33txt(s, W - m, Y(r) - 6, "y = " + C33n(r, 0), C.grigio, 11, "end", false); }
      for (let t = 1; t <= n; t++) {
        const v = d.v[t - 1];
        if (t > 1) S("line", { x1: X(t - 1), y1: Y(d.v[t - 2]), x2: X(t), y2: Y(v), stroke: "#c9d4ea", "stroke-width": 1 }, s);
        S("circle", { cx: X(t), cy: Y(v), r: 4.4, fill: t === n && n < 15 ? C.rosso : C.blu, stroke: "#fff", "stroke-width": 1 }, s);
      }
      if (n === 0) lett.innerHTML = d.h + " &emsp; Premi «Avvia»: i punti (<i>n</i>; termine) compaiono uno alla volta.";
      else if (n < 15) lett.innerHTML = d.h + " &emsp; <i>n</i> = " + n + ", termine ≈ " + C33n(d.v[n - 1], 3);
      else lett.innerHTML = d.h + "<br>Monotonia → " + d.m + ".<br>Limitatezza → " + d.l + ".";
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 33 ==== */
  /* ==== CAPITOLO 34 ==== */
  /* helper del capitolo 34 (prefisso C34): numeri con la virgola, assi, curve, fasce, cursori */
  const C34n = (v, d) => { const k = Math.pow(10, d === undefined ? 3 : d); let r = Math.round(v * k) / k; if (Object.is(r, -0)) r = 0; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  function C34range(com, et, min, max, step, val, cb, fmt) {
    const l = H("label", {}, com, et + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, fmt ? fmt(+val) : C34n(+val));
    r.addEventListener("input", () => { o.innerHTML = fmt ? fmt(+r.value) : C34n(+r.value); cb(+r.value); });
    return r;
  }
  function C34txt(par, x, y, t, col, size, anchor, it) {
    const el = S("text", { x, y, "font-size": size || 13, "font-family": "serif", "font-weight": 700, "font-style": it ? "italic" : "normal", "text-anchor": anchor || "middle", fill: col || C.testo, stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, par, t);
    /* (revisione) fondo bianco sotto la scritta: le linee tratteggiate delle fasce non la attraversano */
    try { const bb = el.getBBox(); if (bb.width) { const r = S("rect", { x: bb.x - 1, y: bb.y, width: bb.width + 2, height: bb.height, fill: "#fff" }, par); par.insertBefore(r, el); } } catch (e) { /* svg non ancora nel documento */ }
    return el;
  }
  /* piano: finestra [x0, x1] × [y0, y1] in un rettangolo W × Hh con margine m; restituisce le funzioni X, Y */
  function C34piano(s, W, Hh, x0, x1, y0, y1, m) {
    m = m || 26;
    const X = x => m + (x - x0) / (x1 - x0) * (W - 2 * m), Y = y => Hh - m - (y - y0) / (y1 - y0) * (Hh - 2 * m);
    S("rect", { x: m, y: m, width: W - 2 * m, height: Hh - 2 * m, fill: "#fff" }, s);
    return { X, Y, assi: (nx, ny) => {
      if (y0 <= 0 && 0 <= y1) { S("line", { x1: m - 6, y1: Y(0), x2: W - m + 6, y2: Y(0), stroke: C.testo, "stroke-width": 1.3 }, s); C34txt(s, W - m + 2, Y(0) - 8, nx || "x", C.testo, 13, "middle", true); }
      if (x0 <= 0 && 0 <= x1) { S("line", { x1: X(0), y1: Hh - m + 6, x2: X(0), y2: m - 8, stroke: C.testo, "stroke-width": 1.3 }, s); C34txt(s, X(0) + 10, m - 4, ny || "y", C.testo, 13, "middle", true); }
    } };
  }
  function C34curva(s, P, f, a, b, col, w, n, y0, y1) {
    let d = "", su = false; n = n || 400;
    for (let k = 0; k <= n; k++) {
      const t = a + (b - a) * k / n, v = f(t);
      if (!isFinite(v) || v < y0 || v > y1) { su = false; continue; }
      d += (su ? " L" : "M") + P.X(t).toFixed(1) + " " + P.Y(v).toFixed(1); su = true;
    }
    S("path", { d, fill: "none", stroke: col, "stroke-width": w || 2.4, "stroke-linejoin": "round" }, s);
  }
  function C34fasciaO(s, P, ya, yb, x0, x1, col, colc) {
    S("rect", { x: P.X(x0), y: P.Y(yb), width: P.X(x1) - P.X(x0), height: P.Y(ya) - P.Y(yb), fill: colc, opacity: 0.75 }, s);
    for (const v of [ya, yb]) S("line", { x1: P.X(x0), y1: P.Y(v), x2: P.X(x1), y2: P.Y(v), stroke: col, "stroke-width": 1.3, "stroke-dasharray": "5 4" }, s);
  }
  function C34fasciaV(s, P, xa, xb, y0, y1, col, colc) {
    S("rect", { x: P.X(xa), y: P.Y(y1), width: P.X(xb) - P.X(xa), height: P.Y(y0) - P.Y(y1), fill: colc, opacity: 0.7 }, s);
    for (const v of [xa, xb]) S("line", { x1: P.X(v), y1: P.Y(y0), x2: P.X(v), y2: P.Y(y1), stroke: col, "stroke-width": 1.3, "stroke-dasharray": "5 4" }, s);
  }
  /* scritta «y = ±x²» con l'esponente in apice */
  function C34yx2(par, x, y, meno, col) {
    const t = C34txt(par, x, y, "", col, 12, "end");
    S("tspan", { "font-style": "italic" }, t, "y");
    S("tspan", {}, t, meno ? " = −" : " = ");
    S("tspan", { "font-style": "italic" }, t, "x");
    S("tspan", { "baseline-shift": "super", "font-size": "9" }, t, "2");
    return t;
  }
  const C34fr = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;

  /* 34-2 ─ Il limite con ε e δ: f(x) = x²/4 + 1, x0 = 2, ℓ = 2; il cursore su ε restringe la fascia e δ si adatta */
  ANIM.epsdelta34 = function (el, stampa) {
    let e = 0.6;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const W = 640, Hh = 330;
    const s = svg(box, W, Hh); s.style.maxWidth = "640px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-epsdelta34");
    if (!stampa) { const com = H("div", { class: "comandi" }, el); C34range(com, "ε =", 0.05, 1.5, 0.05, e, v => { e = v; disegna(); }, v => C34n(v, 2)); }
    const f = t => t * t / 4 + 1;
    function disegna() {
      s.innerHTML = "";
      const P = C34piano(s, W, Hh, -0.4, 3.8, -0.3, 4.2, 30);
      /* (revisione) per ε ≥ 1 vale 2 − ε ≤ 1 ≤ f(x): la disuguaglianza è −√(4 + 4ε) < x < √(4 + 4ε) (prima dava NaN) */
      const b = Math.sqrt(4 + 4 * e), a = e < 1 ? Math.sqrt(4 - 4 * e) : -b, d = Math.min(2 - a, b - 2);
      C34fasciaV(s, P, 2 - d, 2 + d, -0.3, 4.2, C.viola, C.violac);
      C34fasciaO(s, P, 2 - e, 2 + e, -0.4, 3.8, C.verde, C.verdec);
      P.assi();
      C34curva(s, P, f, -0.4, 3.8, C.blu, 2.6, 300, -0.3, 4.2);
      /* tratto di grafico sopra la fascia viola, più spesso */
      C34curva(s, P, f, 2 - d, 2 + d, C.blu, 5, 60, -0.3, 4.2);
      S("line", { x1: P.X(2), y1: P.Y(0), x2: P.X(2), y2: P.Y(2), stroke: C.grigio, "stroke-dasharray": "3 3" }, s);
      S("circle", { cx: P.X(2), cy: P.Y(2), r: 4.5, fill: C.rosso }, s);
      /* (revisione) con ε piccolo le scritte ℓ ± ε si sovrapporrebbero a ℓ = 2: si scrivono solo se c'è posto */
      if (P.Y(2) - P.Y(2 + e) > 14) { C34txt(s, P.X(0) - 8, P.Y(2 + e) + 4, "ℓ + ε", C.verde, 12, "end"); C34txt(s, P.X(0) - 8, P.Y(2 - e) + 4, "ℓ − ε", C.verde, 12, "end"); }
      C34txt(s, P.X(0) - 8, P.Y(2) + 4, "ℓ = 2", C.testo, 12, "end");
      C34txt(s, P.X(2), P.Y(0) + 16, "2", C.testo, 12);
      C34txt(s, P.X(2 + d) + 4, P.Y(4.2) + 14, "δ ≈ " + C34n(d, 3), C.viola, 12, "start");
      lett.innerHTML = `ε = ${C34n(e, 2)}: la disuguaglianza |<i>f</i>(<i>x</i>) − 2| &lt; ε vale, vicino a 2, per ${C34n(a, 3)} &lt; <i>x</i> &lt; ${C34n(b, 3)}. ` +
        `Il più grande intorno circolare di 2 contenuto in questo intervallo ha il raggio δ ≈ ${C34n(d, 3)}: nella fascia viola il grafico sta tutto nella fascia verde. ` +
        `Più ε è piccolo, più δ deve essere piccolo, ma per ogni ε un δ esiste: quindi il limite per <i>x</i> → 2 è 2.`;
    }
    disegna();
  };

  /* 34-2 ─ Tabella di valori: f(x) = (x³ − 8)/(x − 2) avvicinandosi a 2 da sinistra e da destra */
  ANIM.tabella34 = function (el, stampa) {
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const W = 640, Hh = 250;
    const s = svg(box, W, Hh); s.style.maxWidth = "640px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-tabella34");
    const tab = H("div", { class: "c34-anim-tab" }, el);
    let ks = 0, kd = 0;
    const f = t => (t * t * t - 8) / (t - 2);
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      bottone(com, "← Avvicinati da sinistra", () => { if (ks < 6) ks++; disegna(); });
      bottone(com, "Avvicinati da destra →", () => { if (kd < 6) kd++; disegna(); });
      bottone(com, "Ricomincia", () => { ks = 0; kd = 0; disegna(); }, true);
    } else { ks = 3; kd = 3; }
    function disegna() {
      s.innerHTML = "";
      const P = C34piano(s, W, Hh, 0.6, 3.4, 1.5, 16.5, 28);
      S("line", { x1: P.X(0.6), y1: P.Y(1.5), x2: P.X(3.4), y2: P.Y(1.5), stroke: C.testo, "stroke-width": 1.2 }, s);
      for (const v of [1, 2, 3]) { S("line", { x1: P.X(v), y1: P.Y(1.5) - 3, x2: P.X(v), y2: P.Y(1.5) + 3, stroke: C.testo }, s); C34txt(s, P.X(v), P.Y(1.5) + 16, String(v), C.testo, 12); }
      for (const v of [4, 8, 12, 16]) C34txt(s, P.X(0.6) - 4, P.Y(v) + 4, String(v), C.testo, 11, "end");
      C34curva(s, P, f, 0.6, 1.999, C.blu, 2.4, 200, 1.5, 16.5); C34curva(s, P, f, 2.001, 3.4, C.blu, 2.4, 200, 1.5, 16.5);
      S("circle", { cx: P.X(2), cy: P.Y(12), r: 4.5, fill: "#fff", stroke: C.blu, "stroke-width": 2 }, s);
      S("line", { x1: P.X(0.6), y1: P.Y(12), x2: P.X(2), y2: P.Y(12), stroke: C.grigio, "stroke-dasharray": "3 3" }, s);
      C34txt(s, P.X(0.6) - 4, P.Y(12) + 4, "12", C.rosso, 12, "end");
      const righe = [];
      for (let k = 1; k <= ks; k++) { const t = 2 - Math.pow(10, -k); righe.push([t, f(t)]); S("circle", { cx: P.X(t), cy: P.Y(f(t)), r: 3.5, fill: C.verde }, s); }
      for (let k = 1; k <= kd; k++) { const t = 2 + Math.pow(10, -k); righe.push([t, f(t)]); S("circle", { cx: P.X(t), cy: P.Y(f(t)), r: 3.5, fill: C.arancio }, s); }
      righe.sort((p, q) => p[0] - q[0]);
      tab.innerHTML = righe.length ? `<table class="tab c34-tab"><tr><th><i>x</i></th>${righe.map(r => `<td>${C34n(r[0], 7)}</td>`).join("")}</tr><tr><th><i>f</i>(<i>x</i>)</th>${righe.map(r => `<td>${C34n(r[1], 6)}</td>`).join("")}</tr></table>` : "";
      lett.innerHTML = `<i>f</i>(<i>x</i>) = ${C34fr("<i>x</i><sup>3</sup> − 8", "<i>x</i> − 2")} non esiste in 2. ` + (righe.length ? `Più <i>x</i> è vicino a 2, da sinistra (punti verdi) o da destra (punti arancioni), più <i>f</i>(<i>x</i>) è vicino a 12. ` +
        `Per <i>x</i> ≠ 2 si ha <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> + 2<i>x</i> + 4, che vale 12 in 2.` : `Premi i pulsanti per calcolare i valori vicino a 2.`);
    }
    disegna();
  };

  /* 34-3 ─ Limite infinito: f(x) = 1/(x − 1)², la retta y = M sale e l'intorno di 1 si restringe */
  ANIM.verticale34 = function (el, stampa) {
    let M = 4;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const W = 640, Hh = 320;
    const s = svg(box, W, Hh); s.style.maxWidth = "640px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-verticale34");
    if (!stampa) { const com = H("div", { class: "comandi" }, el); C34range(com, "M =", 1, 40, 0.5, M, v => { M = v; disegna(); }, v => C34n(v, 1)); }
    const f = t => 1 / ((t - 1) * (t - 1));
    function disegna() {
      s.innerHTML = "";
      const P = C34piano(s, W, Hh, -1.2, 3.2, -1, 45, 30);
      const d = 1 / Math.sqrt(M);
      C34fasciaV(s, P, 1 - d, 1 + d, -1, 45, C.viola, C.violac);
      C34fasciaO(s, P, M, 45, -1.2, 3.2, C.verde, C.verdec);
      P.assi();
      S("line", { x1: P.X(1), y1: P.Y(-1), x2: P.X(1), y2: P.Y(45), stroke: C.grigio, "stroke-width": 1.4, "stroke-dasharray": "6 4" }, s);
      C34curva(s, P, f, -1.2, 0.995, C.blu, 2.4, 400, -1, 45); C34curva(s, P, f, 1.005, 3.2, C.blu, 2.4, 400, -1, 45);
      C34txt(s, P.X(-1.2) + 4, P.Y(M) - 6, "y = M", C.verde, 12, "start");
      C34txt(s, P.X(1), P.Y(-1) + 18, "1", C.testo, 12);
      lett.innerHTML = `<i>M</i> = ${C34n(M, 1)}: ${C34fr(1, "(<i>x</i> − 1)<sup>2</sup>")} &gt; <i>M</i> per 0 &lt; |<i>x</i> − 1| &lt; δ, con δ = ${C34fr(1, "√<i>M</i>")} ≈ ${C34n(d, 3)}. ` +
        `Per quanto in alto si metta la retta <i>y</i> = <i>M</i>, nella fascia viola (tolto <i>x</i> = 1) il grafico sta sopra di essa: il limite per <i>x</i> → 1 è +∞ e <i>x</i> = 1 è un asintoto verticale.`;
    }
    disegna();
  };

  /* 34-6 ─ Teorema del confronto: x² sin(1/x) fra −x² e x², con lo zoom verso l'origine */
  ANIM.carabinieri34 = function (el, stampa) {
    let z = 0;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const W = 640, Hh = 320;
    const s = svg(box, W, Hh); s.style.maxWidth = "640px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-carabinieri34");
    if (!stampa) { const com = H("div", { class: "comandi" }, el); C34range(com, "zoom", 0, 3, 0.05, z, v => { z = v; disegna(); }, v => "×" + C34n(Math.pow(10, v), 0)); }
    function disegna() {
      s.innerHTML = "";
      /* (revisione) la finestra verticale scala come w² (prima come w): così le parabole restano visibili a ogni ingrandimento */
      const w = 0.6 / Math.pow(10, z), hy = w * w;
      const P = C34piano(s, W, Hh, -w, w, -hy, hy, 30);
      P.assi();
      C34curva(s, P, t => t * t, -w, w, C.verde, 2, 200, -hy, hy); C34curva(s, P, t => -t * t, -w, w, C.viola, 2, 200, -hy, hy);
      C34curva(s, P, t => t * t * Math.sin(1 / t), -w, -w / 4000, C.blu, 1.8, 2500, -hy, hy); C34curva(s, P, t => t * t * Math.sin(1 / t), w / 4000, w, C.blu, 1.8, 2500, -hy, hy);
      C34yx2(s, P.X(w) - 6, P.Y(Math.min(hy, w * w)) + (w * w > hy ? 16 : -6), false, C.verde);
      C34yx2(s, P.X(w) - 6, P.Y(-Math.min(hy, w * w)) + (w * w > hy ? -8 : 16), true, C.viola);
      C34txt(s, P.X(-w) + 4, P.Y(-hy) - 8, "−" + C34n(w, 5) + " ≤ x ≤ " + C34n(w, 5), C.testo, 12, "start");
      lett.innerHTML = `Ingrandendo verso l'origine la curva blu <i>y</i> = <i>x</i><sup>2</sup> sin ${C34fr(1, "<i>x</i>")} oscilla sempre più in fretta, ma resta stretta fra le parabole <i>y</i> = <i>x</i><sup>2</sup> e <i>y</i> = −<i>x</i><sup>2</sup>, che tendono entrambe a 0: per il teorema del confronto anche il suo limite per <i>x</i> → 0 è 0.`;
    }
    disegna();
  };

  /* 34-7 ─ Limite di una successione: a_n = (n + 1)/n entra nella fascia di semiampiezza ε da un certo indice in poi */
  ANIM.successione34 = function (el, stampa) {
    let e = 0.25;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const W = 640, Hh = 300;
    const s = svg(box, W, Hh); s.style.maxWidth = "640px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-successione34");
    if (!stampa) { const com = H("div", { class: "comandi" }, el); C34range(com, "ε =", 0.02, 0.6, 0.01, e, v => { e = v; disegna(); }, v => C34n(v, 2)); }
    function disegna() {
      s.innerHTML = "";
      const nmax = 40, P = C34piano(s, W, Hh, -1, nmax + 1, -0.15, 2.3, 30);
      const N = 1 / e;
      /* (revisione) con N oltre l'ultimo termine disegnato la fascia viola non si disegna (prima: larghezza negativa) */
      if (N < nmax + 1) C34fasciaV(s, P, N, nmax + 1, -0.15, 2.3, C.viola, C.violac);
      C34fasciaO(s, P, 1 - e, 1 + e, -1, nmax + 1, C.verde, C.verdec);
      P.assi("n", "aₙ");
      S("line", { x1: P.X(-1), y1: P.Y(1), x2: P.X(nmax + 1), y2: P.Y(1), stroke: C.grigio, "stroke-dasharray": "5 4" }, s);
      let fuori = 0;
      for (let n = 1; n <= nmax; n++) {
        const a = (n + 1) / n, dentro = Math.abs(a - 1) < e;
        if (!dentro) fuori++;
        S("circle", { cx: P.X(n), cy: P.Y(a), r: 3.6, fill: dentro ? C.blu : C.rosso, stroke: "#fff", "stroke-width": 0.8 }, s);
      }
      for (const v of [1, 10, 20, 30, 40]) C34txt(s, P.X(v), P.Y(0) + 16, String(v), C.testo, 11);
      C34txt(s, P.X(0) - 6, P.Y(1) + 4, "1", C.testo, 12, "end"); C34txt(s, P.X(0) - 6, P.Y(2) + 4, "2", C.testo, 12, "end");
      if (N < nmax + 1) C34txt(s, P.X(N) + 4, P.Y(2.3) + 14, "N = " + C34n(N, 2), C.viola, 12, "start");
      else C34txt(s, P.X(nmax) + 8, P.Y(2.3) + 14, "N = " + C34n(N, 2) + " →", C.viola, 12, "end");
      fuori = Math.floor(1 / e + 1e-9);   /* termini con 1/n ≥ ε, anche oltre quelli disegnati */
      lett.innerHTML = `ε = ${C34n(e, 2)}: |<i>a</i><sub><i>n</i></sub> − 1| = ${C34fr(1, "<i>n</i>")} &lt; ε per <i>n</i> &gt; ${C34fr(1, "ε")} = ${C34n(N, 2)}. ` +
        `I termini fuori dalla fascia verde (in rosso) sono ${fuori}, un numero finito; tutti quelli con l'indice maggiore di <i>N</i> sono nella fascia. La successione converge a 1.`;
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 34 ==== */
  /* ==== CAPITOLO 35 ==== */
  /* helper propri del capitolo 35 (prefisso C35): numeri con la virgola e il meno tipografico, testo con il contorno bianco */
  const C35n = (v, d) => { const k = Math.pow(10, d === undefined ? 3 : d); let r = Math.round(v * k) / k; if (Object.is(r, -0)) r = 0; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  const C35fr = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
  function C35txt(par, x, y, t, col, size, anchor, it) {
    return S("text", { x, y, "font-size": size || 13, "font-family": "serif", "font-weight": 700, "font-style": it ? "italic" : "normal", "text-anchor": anchor || "middle", fill: col || C.testo, stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, par, t);
  }
  function C35range(com, et, min, max, step, val, cb, fmt) {
    const l = H("label", {}, com, et + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, fmt ? fmt(+val) : C35n(+val));
    r.addEventListener("input", () => { o.innerHTML = fmt ? fmt(+r.value) : C35n(+r.value); cb(+r.value); });
    return r;
  }
  /* assi di un piano cartesiano: X, Y funzioni coordinate → pixel; tacche intere */
  function C35assi(g, X, Y, x0, x1, y0, y1, px, py) {
    S("line", { x1: X(x0), y1: Y(0), x2: X(x1), y2: Y(0), stroke: C.testo, "stroke-width": 1.2 }, g);
    S("line", { x1: X(0), y1: Y(y0), x2: X(0), y2: Y(y1), stroke: C.testo, "stroke-width": 1.2 }, g);
    for (let k = Math.ceil(x0 / px) * px; k <= x1 + 1e-9; k += px) if (Math.abs(k) > 1e-9) {
      S("line", { x1: X(k), y1: Y(0) - 3, x2: X(k), y2: Y(0) + 3, stroke: C.testo }, g);
      S("text", { x: X(k), y: Y(0) + 14, "font-size": 10, "text-anchor": "middle", fill: "#5a5448", "font-family": "serif" }, g, C35n(k, 2));
    }
    for (let k = Math.ceil(y0 / py) * py; k <= y1 + 1e-9; k += py) if (Math.abs(k) > 1e-9) {
      S("line", { x1: X(0) - 3, y1: Y(k), x2: X(0) + 3, y2: Y(k), stroke: C.testo }, g);
      S("text", { x: X(0) - 5, y: Y(k) + 3.5, "font-size": 10, "text-anchor": "end", fill: "#5a5448", "font-family": "serif" }, g, C35n(k, 2));
    }
    C35txt(g, X(x1) - 4, Y(0) - 7, "x", C.testo, 12, "middle", true);
    C35txt(g, X(0) + 9, Y(y1) + 10, "y", C.testo, 12, "middle", true);
  }
  function C35curva(g, X, Y, f, a, b, col, w, y0, y1, n) {
    let d = "", su = false; n = n || 400;
    for (let k = 0; k <= n; k++) {
      const t = a + (b - a) * k / n, v = f(t);
      if (!isFinite(v) || v < y0 - 1e3 || v > y1 + 1e3) { su = false; continue; }
      const yy = Math.max(Y(y1) - 20, Math.min(Y(y0) + 20, Y(v)));
      d += (su ? " L" : " M") + X(t).toFixed(1) + " " + yy.toFixed(1); su = true;
    }
    S("path", { d, fill: "none", stroke: col, "stroke-width": w || 2.4, "stroke-linejoin": "round" }, g);
  }

  /* 35-1 ─ Il limite di sin x / x: settore, triangoli e rapporto */
  ANIM.sinx35 = function (el, stampa) {
    let x = stampa ? 0.9 : 1.1;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const W = 640, Hh = 300, R = 230, cx = 60, cy = 270;
    const s = svg(box, W, Hh); s.style.maxWidth = "640px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-sinx35");
    if (!stampa) { const com = H("div", { class: "comandi" }, el); C35range(com, "angolo x =", 0.05, 1.4, 0.01, x, v => { x = v; disegna(); }); }
    function disegna() {
      s.innerHTML = "";
      const P = (u, v) => [cx + u * R, cy - v * R];
      S("line", { x1: cx - 10, y1: cy, x2: cx + 1.15 * R, y2: cy, stroke: C.testo, "stroke-width": 1.2 }, s);
      S("line", { x1: cx, y1: cy + 10, x2: cx, y2: cy - 1.15 * R, stroke: C.testo, "stroke-width": 1.2 }, s);
      let d = ""; for (let k = 0; k <= 60; k++) { const t = Math.PI / 2 * k / 60, p = P(Math.cos(t), Math.sin(t)); d += (k ? " L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }
      S("path", { d, fill: "none", stroke: C.grigio, "stroke-width": 1.6 }, s);
      const t = Math.tan(x), tt = Math.min(t, 1.12), pP = P(Math.cos(x), Math.sin(x)), pT = P(1, tt), pA = P(1, 0), pO = P(0, 0), pQ = P(Math.cos(x), 0);
      let sec = `M${pO[0]} ${pO[1]}`; for (let k = 0; k <= 40; k++) { const u = x * k / 40, p = P(Math.cos(u), Math.sin(u)); sec += ` L${p[0].toFixed(1)} ${p[1].toFixed(1)}`; } sec += " Z";
      S("path", { d: sec, fill: C.verdec, stroke: "none", opacity: 0.85 }, s);
      S("line", { x1: pA[0], y1: cy - 1.15 * R, x2: pA[0], y2: cy + 6, stroke: C.grigio, "stroke-width": 1.2, "stroke-dasharray": "5 4" }, s);
      S("polygon", { points: `${pO} ${pA} ${pT}`, fill: "none", stroke: C.arancio, "stroke-width": 1.8 }, s);
      S("line", { x1: pO[0], y1: pO[1], x2: pP[0], y2: pP[1], stroke: C.testo, "stroke-width": 1.6 }, s);
      S("line", { x1: pQ[0], y1: pQ[1], x2: pP[0], y2: pP[1], stroke: C.rosso, "stroke-width": 3 }, s);
      S("line", { x1: pA[0], y1: pA[1], x2: pT[0], y2: pT[1], stroke: C.blu, "stroke-width": 3 }, s);
      for (const [p, n, dx, dy] of [[pO, "O", -12, 14], [pA, "A", 10, 14], [pP, "P", -10, -8], [pQ, "Q", 0, 16], [pT, t > 1.12 ? "T↑" : "T", 12, 0]]) {
        S("circle", { cx: p[0], cy: p[1], r: 3.6, fill: C.testo }, s); C35txt(s, p[0] + dx, p[1] + dy, n, C.testo, 13);
      }
      /* colonne dei tre valori */
      const bx = 380, by = 260, scala = 150, vals = [["sin x", Math.sin(x), C.rosso], ["x", x, C.verde], ["tan x", t, C.blu]];
      vals.forEach(([n, v, col], k) => {
        const h = Math.min(v, 1.6) * scala, xx = bx + k * 70;
        S("rect", { x: xx, y: by - h, width: 40, height: h, fill: col, opacity: 0.8 }, s);
        C35txt(s, xx + 20, by + 16, n, col, 13, "middle", true);
        C35txt(s, xx + 20, by - h - 6, C35n(v, 3), col, 12);
      });
      S("line", { x1: bx - 10, y1: by, x2: bx + 210, y2: by, stroke: C.testo, "stroke-width": 1 }, s);
      lett.innerHTML = `Con x = ${C35n(x, 2)} si ha sin x ≈ ${C35n(Math.sin(x), 4)} &lt; x &lt; tan x ≈ ${C35n(t, 4)}. Il rapporto ${C35fr("sin x", "x")} ≈ <b>${C35n(Math.sin(x) / x, 4)}</b> è compreso fra cos x ≈ ${C35n(Math.cos(x), 4)} e 1. Avvicinando x a 0 le tre colonne diventano uguali e il rapporto si avvicina a 1.`;
    }
    disegna();
  };

  /* 35-2 ─ (1 + 1/x)^x si avvicina a e */
  ANIM.nepero35 = function (el, stampa) {
    let lg = stampa ? 2 : 0.6;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const W = 640, Hh = 270, m = 40;
    const s = svg(box, W, Hh); s.style.maxWidth = "640px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-nepero35");
    if (!stampa) { const com = H("div", { class: "comandi" }, el); C35range(com, "x =", 0, 4, 0.01, lg, v => { lg = v; disegna(); }, v => C35n(Math.pow(10, v), Math.pow(10, v) < 10 ? 2 : 0)); }
    const f = t => Math.pow(1 + 1 / t, t);
    /* asse x in scala logaritmica: da 1 a 10 000 */
    const X = u => m + (W - 2 * m) * u / 4, Y = v => Hh - 30 - (v - 2) * 220;
    function disegna() {
      s.innerHTML = "";
      S("line", { x1: X(0), y1: Y(2), x2: X(4) + 8, y2: Y(2), stroke: C.testo, "stroke-width": 1.2 }, s);
      for (let k = 0; k <= 4; k++) { S("line", { x1: X(k), y1: Y(2) - 3, x2: X(k), y2: Y(2) + 3, stroke: C.testo }, s); S("text", { x: X(k), y: Y(2) + 15, "font-size": 10, "text-anchor": "middle", fill: "#5a5448", "font-family": "serif" }, s, ["1", "10", "100", "1000", "10 000"][k]); }
      S("line", { x1: X(0), y1: Y(2), x2: X(0), y2: Y(2.85), stroke: C.testo, "stroke-width": 1.2 }, s);
      for (const v of [2.2, 2.4, 2.6, 2.8]) S("text", { x: X(0) - 5, y: Y(v) + 3.5, "font-size": 10, "text-anchor": "end", fill: "#5a5448", "font-family": "serif" }, s, C35n(v, 1));
      S("line", { x1: X(0), y1: Y(Math.E), x2: X(4), y2: Y(Math.E), stroke: C.grigio, "stroke-width": 1.3, "stroke-dasharray": "5 4" }, s);
      C35txt(s, X(4) - 4, Y(Math.E) - 7, "y = e ≈ 2,718", C.grigio, 12, "end");
      let d = ""; for (let k = 0; k <= 200; k++) { const u = 4 * k / 200, p = [X(u), Y(f(Math.pow(10, u)))]; d += (k ? " L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }
      S("path", { d, fill: "none", stroke: C.blu, "stroke-width": 2.4 }, s);
      const xv = Math.pow(10, lg), yv = f(xv);
      S("circle", { cx: X(lg), cy: Y(yv), r: 5, fill: C.rosso }, s);
      C35txt(s, 20, 20, "scala logaritmica sull'asse x", "#5a5448", 11, "start");
      lett.innerHTML = `Con x = ${C35n(xv, xv < 10 ? 2 : 0)} si ha <span class="pot"><span class="gp gt"><span class="gpL"></span><span class="gpC">1 + ${C35fr(1, "x")}</span><span class="gpR"></span></span><sup>x</sup></span> ≈ <b>${C35n(yv, 6)}</b>. La differenza con e è circa ${C35n(Math.E - yv, 6)}. I valori crescono e si avvicinano a e senza superarlo.`;
    }
    disegna();
  };

  /* 35-3 ─ La corsa degli infiniti: ln x, x³, 2^x con la scala che cambia */
  ANIM.corsa35 = function (el, stampa) {
    let xm = stampa ? 15 : 6;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const W = 640, Hh = 290, m = 46;
    const s = svg(box, W, Hh); s.style.maxWidth = "640px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-corsa35");
    if (!stampa) { const com = H("div", { class: "comandi" }, el); C35range(com, "x fino a", 2, 30, 0.5, xm, v => { xm = v; disegna(); }, v => C35n(v, 1)); }
    const F = [["ln x", Math.log, C.verde], ["x³", t => t * t * t, C.arancio], ["2ˣ", t => Math.pow(2, t), C.blu]];
    function disegna() {
      s.innerHTML = "";
      const ym = Math.max(...F.map(([, f]) => f(xm))) * 1.08;
      const X = t => m + (W - 2 * m - 70) * t / xm, Y = v => Hh - 28 - (Hh - 56) * v / ym;
      S("line", { x1: X(0), y1: Y(0), x2: X(xm) + 6, y2: Y(0), stroke: C.testo, "stroke-width": 1.2 }, s);
      S("line", { x1: X(0), y1: Y(0), x2: X(0), y2: 14, stroke: C.testo, "stroke-width": 1.2 }, s);
      const passo = Math.pow(10, Math.floor(Math.log10(ym / 2)));
      S("text", { x: X(0) - 5, y: Y(passo) + 3.5, "font-size": 10, "text-anchor": "end", fill: "#5a5448", "font-family": "serif" }, s, String(passo).replace(/\B(?=(\d{3})+(?!\d))/g, "\u2009"));
      S("line", { x1: X(0) - 3, y1: Y(passo), x2: X(0) + 3, y2: Y(passo), stroke: C.testo }, s);
      for (let k = 1; k <= 5; k++) { const t = xm * k / 5; S("text", { x: X(t), y: Y(0) + 15, "font-size": 10, "text-anchor": "middle", fill: "#5a5448", "font-family": "serif" }, s, C35n(t, 1)); }
      for (const [n, f, col] of F) {
        let d = ""; for (let k = 0; k <= 300; k++) { const t = 0.02 + (xm - 0.02) * k / 300, v = f(t); d += (k ? " L" : "M") + X(t).toFixed(1) + " " + Math.max(0, Math.min(Hh, Y(v))).toFixed(1); }
        S("path", { d, fill: "none", stroke: col, "stroke-width": 2.4 }, s);
        C35txt(s, X(xm) + 8, Math.max(20, Math.min(Hh - 30, Y(f(xm)))) + 4, n, col, 13, "start", true);
      }
      const v = F.map(([, f]) => f(xm));
      lett.innerHTML = `Per x = ${C35n(xm, 1)} si ha ln x ≈ ${C35n(v[0], 2)}, x<sup>3</sup> ≈ ${C35n(v[1], 0)}, 2<sup>x</sup> ≈ ${v[2] < 1e7 ? C35n(v[2], 0) : (() => { const e = Math.floor(Math.log10(v[2])); return C35n(v[2] / Math.pow(10, e), 2) + " · 10<sup>" + e + "</sup>"; })()}. ` +
        (xm < 10 ? "Fra x ≈ 1,37 e x ≈ 9,94 la potenza x<sup>3</sup> è più grande di 2<sup>x</sup>. " : "") + `La scala dell'asse y cambia per far stare tutto. Allargando la finestra l'esponenziale «stacca» la potenza e il logaritmo sembra schiacciato sull'asse x.`;
    }
    disegna();
  };

  /* 35-4 ─ Il teorema degli zeri e la bisezione, passo per passo */
  ANIM.bisezione35 = function (el, stampa) {
    const f = t => t * t * t + t - 1;
    let a = 0, b = 1, passi = [];
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const W = 640, Hh = 260, m = 46;
    const s = svg(box, W, Hh); s.style.maxWidth = "640px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-bisezione35");
    const X = t => m + (W - 2 * m) * (t + 0.15) / 1.3, Y = v => 130 - v * 95;
    function passo() { const c = (a + b) / 2, fc = f(c); passi.push([a, b, c, fc]); if (f(a) * fc < 0) b = c; else a = c; }
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      const b1 = H("button", { type: "button" }, com, "Passo successivo"); b1.addEventListener("click", () => { if (passi.length < 12) passo(); disegna(); });
      const b2 = H("button", { type: "button" }, com, "Ricomincia"); b2.addEventListener("click", () => { a = 0; b = 1; passi = []; disegna(); });
    } else { passo(); passo(); passo(); }
    function disegna() {
      s.innerHTML = "";
      S("rect", { x: X(a), y: 20, width: X(b) - X(a), height: 220, fill: C.verdec, opacity: 0.7 }, s);
      C35assi(s, X, Y, -0.15, 1.15, -1.15, 1.15, 0.25, 0.5);
      C35curva(s, X, Y, f, -0.15, 1.15, C.blu, 2.4, -1.2, 1.2);
      for (const [t, n] of [[a, "a"], [b, "b"]]) { S("line", { x1: X(t), y1: Y(0), x2: X(t), y2: Y(f(t)), stroke: C.grigio, "stroke-dasharray": "4 3" }, s); S("circle", { cx: X(t), cy: Y(f(t)), r: 4, fill: f(t) < 0 ? C.rosso : C.verde }, s); C35txt(s, X(t), Y(0) + (f(t) < 0 ? -10 : 28), n, C.testo, 13, "middle", true); }
      if (passi.length) { const c = passi[passi.length - 1][2]; S("circle", { cx: X(c), cy: Y(0), r: 4, fill: C.arancio }, s); }
      const ult = passi.length ? passi[passi.length - 1] : null;
      lett.innerHTML = `f(x) = x<sup>3</sup> + x − 1. ` + (ult ? `Passo ${passi.length}, punto medio m = ${C35n(ult[2], 5)}, f(m) ≈ ${C35n(ult[3], 4)} (${ult[3] < 0 ? "negativo" : "positivo"}), si tiene la metà con il cambio di segno. ` : "f(0) = −1 &lt; 0 e f(1) = 1 &gt; 0, quindi c'è uno zero fra 0 e 1. ") +
        `Ora lo zero appartiene a [${C35n(a, 5)}; ${C35n(b, 5)}], lungo ${C35n(b - a, 5)}.`;
    }
    disegna();
  };

  /* 35-5 ─ L'asintoto obliquo: la distanza verticale che si annulla */
  ANIM.obliquo35 = function (el, stampa) {
    let x = stampa ? 6 : 3;
    const f = t => (t * t + 1) / (t - 1), r = t => t + 1;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const W = 640, Hh = 300, m = 40;
    const s = svg(box, W, Hh); s.style.maxWidth = "640px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-obliquo35");
    if (!stampa) { const com = H("div", { class: "comandi" }, el); C35range(com, "x =", 1.5, 11.5, 0.05, x, v => { x = v; disegna(); }, v => C35n(v, 2)); }
    const X = t => m + (W - 2 * m) * (t + 3) / 15, Y = v => Hh - 30 - (v + 5) * (Hh - 50) / 19;
    function disegna() {
      s.innerHTML = "";
      C35assi(s, X, Y, -3, 12, -5, 14, 2, 4);
      S("line", { x1: X(1), y1: Y(-5), x2: X(1), y2: Y(14), stroke: C.grigio, "stroke-width": 1.3, "stroke-dasharray": "5 4" }, s);
      S("line", { x1: X(-3), y1: Y(-2), x2: X(12), y2: Y(13), stroke: C.grigio, "stroke-width": 1.3, "stroke-dasharray": "5 4" }, s);
      C35txt(s, X(11), Y(12) + 18, "y = x + 1", C.grigio, 12);
      C35curva(s, X, Y, f, -3, 0.9, C.blu, 2.4, -5, 14); C35curva(s, X, Y, f, 1.08, 12, C.blu, 2.4, -5, 14);
      const yv = f(x), yr = r(x);
      if (yv <= 14) {
        S("line", { x1: X(x), y1: Y(yv), x2: X(x), y2: Y(yr), stroke: C.rosso, "stroke-width": 3 }, s);
        S("circle", { cx: X(x), cy: Y(yv), r: 4, fill: C.blu }, s); S("circle", { cx: X(x), cy: Y(yr), r: 4, fill: C.grigio }, s);
        C35txt(s, X(x) + 8, (Y(yv) + Y(yr)) / 2 + 4, "d", C.rosso, 13, "start", true);
      }
      lett.innerHTML = `Con x = ${C35n(x, 2)} si ha f(x) ≈ ${C35n(yv, 3)}, retta ${C35n(yr, 3)}; distanza verticale d = f(x) − (x + 1) = ${C35fr(2, "x − 1")} ≈ <b>${C35n(yv - yr, 4)}</b>. Per x → +∞ la distanza tende a 0, ma resta positiva: il grafico si avvicina all'asintoto da sopra.`;
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 35 ==== */
  /* ==== CAPITOLO 36 ==== */
  /* helper propri del capitolo 36 (prefisso C36): numeri con la virgola e il meno tipografico, assi, curve */
  const C36n = (v, d) => { const k = Math.pow(10, d === undefined ? 2 : d); let r = Math.round(v * k) / k; if (Object.is(r, -0)) r = 0; return (r < 0 ? "−" : "") + String(Math.abs(r)).replace(".", ","); };
  const C36fr = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
  function C36range(com, et, min, max, step, val, cb, fmt) {
    const l = H("label", {}, com, et + " ");
    const r = H("input", { type: "range", min, max, step, value: val }, l);
    const o = H("output", {}, l, fmt ? fmt(+val) : C36n(+val));
    r.addEventListener("input", () => { o.innerHTML = fmt ? fmt(+r.value) : C36n(+r.value); cb(+r.value); });
    return r;
  }
  function C36txt(par, x, y, t, col, size, anchor, it) {
    return S("text", { x, y, "font-size": size || 13, "font-family": "serif", "font-weight": 700, "font-style": it ? "italic" : "normal", "text-anchor": anchor || "middle", fill: col || C.testo, stroke: "#fff", "stroke-width": 3, "paint-order": "stroke" }, par, t);
  }
  /* sistema di riferimento: finestra [x0; x1] × [y0; y1] nel rettangolo (L, T, W, Hh) */
  function C36rif(g, L, T, W, Hh, x0, x1, y0, y1, tx, ty, nx, ny) {
    const X = x => L + (x - x0) / (x1 - x0) * W, Y = y => T + (y1 - y) / (y1 - y0) * Hh;
    for (const v of tx || []) S("line", { x1: X(v), y1: T, x2: X(v), y2: T + Hh, stroke: "#ece5d6", "stroke-width": 1 }, g);
    for (const v of ty || []) S("line", { x1: L, y1: Y(v), x2: L + W, y2: Y(v), stroke: "#ece5d6", "stroke-width": 1 }, g);
    const ay = Math.min(Math.max(Y(0), T), T + Hh), ax = Math.min(Math.max(X(0), L), L + W);
    S("line", { x1: L - 4, y1: ay, x2: L + W + 6, y2: ay, stroke: C.testo, "stroke-width": 1.2 }, g);
    S("line", { x1: ax, y1: T + Hh + 4, x2: ax, y2: T - 6, stroke: C.testo, "stroke-width": 1.2 }, g);
    for (const v of tx || []) { if (!v) continue; S("text", { x: X(v), y: ay + 13, "font-size": 10, "text-anchor": "middle", fill: "#5a5448", "font-family": "serif" }, g, C36n(v)); }
    for (const v of ty || []) { if (!v) continue; S("text", { x: ax - 4, y: Y(v) + 3.5, "font-size": 10, "text-anchor": "end", fill: "#5a5448", "font-family": "serif" }, g, C36n(v)); }
    C36txt(g, L + W + 4, ay - 7, nx || "x", C.testo, 12, "middle", true);
    C36txt(g, ax + 9, T - 2, ny || "y", C.testo, 12, "middle", true);
    return [X, Y];
  }
  function C36curva(g, X, Y, f, a, b, col, w, tratt, y0, y1) {
    let pts = [];
    const fine = () => { if (pts.length > 1) S("polyline", { points: pts.join(" "), fill: "none", stroke: col, "stroke-width": w || 2.4, "stroke-dasharray": tratt ? "6 4" : "none", "stroke-linejoin": "round" }, g); pts = []; };
    for (let k = 0; k <= 300; k++) { const t = a + (b - a) * k / 300, v = f(t); if (!isFinite(v) || v < y0 || v > y1) { fine(); continue; } pts.push(`${X(t).toFixed(1)},${Y(v).toFixed(1)}`); }
    fine();
  }
  /* retta y = m x + q tagliata dalla finestra */
  function C36retta(g, X, Y, m, q, x0, x1, y0, y1, col, w, tratt) {
    const pts = [];
    for (const x of [x0, x1]) { const y = m * x + q; if (y >= y0 && y <= y1) pts.push([x, y]); }
    if (Math.abs(m) > 1e-12) for (const y of [y0, y1]) { const x = (y - q) / m; if (x > x0 && x < x1) pts.push([x, y]); }
    if (pts.length < 2) return;
    S("line", { x1: X(pts[0][0]), y1: Y(pts[0][1]), x2: X(pts[1][0]), y2: Y(pts[1][1]), stroke: col, "stroke-width": w || 2, "stroke-dasharray": tratt ? "6 4" : "none" }, g);
  }
  function C36pt(g, p, col, nome, dx, dy) {
    S("circle", { cx: p[0], cy: p[1], r: 4.2, fill: col, stroke: "#fff", "stroke-width": 1.2 }, g);
    if (nome) C36txt(g, p[0] + (dx === undefined ? 8 : dx), p[1] + (dy === undefined ? -7 : dy), nome, col, 13);
  }

  /* 36-1 ─ Dalla secante alla tangente: Q si avvicina a P quando h tende a 0 */
  ANIM.secante36 = function (el, stampa) {
    let h = stampa ? 1.2 : 2.5;
    const f = x => x * x / 4 + 0.5, x0 = 1;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const W = 520, Hh = 330;
    const s = svg(box, W, Hh); s.style.maxWidth = "520px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-secante36");
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      C36range(com, "h =", -0.9, 3, 0.05, h, v => { h = Math.abs(v) < 0.025 ? 0.05 : v; disegna(); });
    }
    function disegna() {
      s.innerHTML = "";
      const [X, Y] = C36rif(s, 40, 20, 440, 280, -0.6, 4.6, -0.5, 5, [1, 2, 3, 4], [1, 2, 3, 4]);
      C36curva(s, X, Y, f, -0.6, 4.6, C.blu, 2.6, false, -0.5, 5);
      C36retta(s, X, Y, 0.5, f(x0) - 0.5 * x0, -0.6, 4.6, -0.5, 5, C.arancio, 2, true);
      const r = (f(x0 + h) - f(x0)) / h;
      C36retta(s, X, Y, r, f(x0) - r * x0, -0.6, 4.6, -0.5, 5, C.verde, 2.2, false);
      S("line", { x1: X(x0), y1: Y(f(x0)), x2: X(x0 + h), y2: Y(f(x0)), stroke: C.grigio, "stroke-width": 1.4, "stroke-dasharray": "5 4" }, s);
      S("line", { x1: X(x0 + h), y1: Y(f(x0)), x2: X(x0 + h), y2: Y(f(x0 + h)), stroke: C.grigio, "stroke-width": 1.4, "stroke-dasharray": "5 4" }, s);
      C36pt(s, [X(x0), Y(f(x0))], C.rosso, "P", -12, -8);
      C36pt(s, [X(x0 + h), Y(f(x0 + h))], C.verde, "Q", 10, -6);
      lett.innerHTML = `Con <i>h</i> = ${C36n(h)} il punto è Q(${C36n(x0 + h)}; ${C36n(f(x0 + h), 3)}), e il rapporto incrementale è ${C36fr("<i>f</i>(1 + <i>h</i>) − <i>f</i>(1)", "<i>h</i>")} = ${C36n(r, 3)}. Quando <i>h</i> si avvicina a 0, da destra o da sinistra, la secante verde si avvicina alla tangente arancione, che ha coefficiente angolare <i>f</i>′(1) = 0,5.`;
    }
    disegna();
  };

  /* 36-2 ─ Il grafico della derivata: la pendenza della tangente diventa l'ordinata di un punto */
  ANIM.derivata36 = function (el, stampa) {
    let xc = stampa ? 2.2 : -2.2, timer = null;
    const f = x => x * x * x / 3 - x, fp = x => x * x - 1;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const W = 560, Hh = 420;
    const s = svg(box, W, Hh); s.style.maxWidth = "560px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-derivata36");
    let rng;
    if (!stampa) {
      const com = H("div", { class: "comandi" }, el);
      rng = C36range(com, "x =", -2.4, 2.4, 0.02, xc, v => { xc = v; disegna(); });
      bottone(com, "Avvia / ferma", () => {
        if (timer) { cancelAnimationFrame(timer); timer = null; return; }
        let t0 = null, a = xc >= 2.39 ? -2.4 : xc;
        const passo = t => { if (!el.isConnected) return; if (t0 === null) t0 = t; xc = Math.min(2.4, a + (t - t0) / 2200); rng.value = xc; rng.dispatchEvent(new Event("input")); if (xc < 2.4) timer = requestAnimationFrame(passo); else timer = null; };
        timer = requestAnimationFrame(passo);
      });
    }
    function disegna() {
      s.innerHTML = "";
      const [X, Y] = C36rif(s, 40, 16, 480, 170, -2.6, 2.6, -2.4, 2.4, [-2, -1, 1, 2], [-2, -1, 1, 2]);
      C36curva(s, X, Y, f, -2.6, 2.6, C.blu, 2.6, false, -2.4, 2.4);
      C36retta(s, X, Y, fp(xc), f(xc) - fp(xc) * xc, xc - 0.9, xc + 0.9, -2.4, 2.4, C.arancio, 2.4, false);
      C36pt(s, [X(xc), Y(f(xc))], C.rosso);
      C36txt(s, X(2.45), Y(2.1), "f", C.blu, 13, "middle", true);
      const [X2, Y2] = C36rif(s, 40, 225, 480, 175, -2.6, 2.6, -1.4, 5.4, [-2, -1, 1, 2], [-1, 1, 2, 3, 4, 5], "x", "y");
      C36curva(s, X2, Y2, fp, -2.6, 2.6, "#cfe3d7", 1.6, false, -1.4, 5.4);
      C36curva(s, X2, Y2, fp, -2.4, xc, C.verde, 2.8, false, -1.4, 5.4);
      S("line", { x1: X(xc), y1: Y(f(xc)), x2: X2(xc), y2: Y2(fp(xc)), stroke: C.grigio, "stroke-width": 1, "stroke-dasharray": "3 3" }, s);
      C36pt(s, [X2(xc), Y2(fp(xc))], C.rosso);
      C36txt(s, X2(2.45), Y2(4.6), "f ′", C.verde, 13, "middle", true);
      lett.innerHTML = `Per <i>x</i> = ${C36n(xc)} la tangente al grafico di <i>f</i>(<i>x</i>) = ${C36fr("<i>x</i><sup>3</sup>", 3)} − <i>x</i> ha pendenza ${C36n(fp(xc))}, quindi nel grafico verde della derivata il punto ha ordinata <i>f</i>′(${C36n(xc)}) = ${C36n(fp(xc))}.` + (Math.abs(fp(xc)) < 0.05 ? " Qui la tangente è orizzontale e la derivata vale 0." : "");
    }
    disegna();
  };

  /* 36-3 ─ Tangenti alla parabola y = x² da un punto P(1; k) */
  ANIM.esterno36 = function (el, stampa) {
    let k = stampa ? -3 : -3;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const W = 520, Hh = 360;
    const s = svg(box, W, Hh); s.style.maxWidth = "520px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-esterno36");
    if (!stampa) { const com = H("div", { class: "comandi" }, el); C36range(com, "ordinata di P, k =", -6, 3, 0.5, k, v => { k = v; disegna(); }); }
    function disegna() {
      s.innerHTML = "";
      const x0 = -3.2, x1 = 5.2, y0 = -7, y1 = 12;
      const [X, Y] = C36rif(s, 40, 16, 440, 320, x0, x1, y0, y1, [-3, -2, -1, 1, 2, 3, 4, 5], [-6, -4, -2, 2, 4, 6, 8, 10]);
      C36curva(s, X, Y, x => x * x, x0, x1, C.blu, 2.6, false, y0, y1);
      const d = 1 - k;   /* Δ/4 dell'equazione a² − 2a + k = 0 */
      let testo;
      if (d > 1e-9) {
        for (const a of [1 - Math.sqrt(d), 1 + Math.sqrt(d)]) { C36retta(s, X, Y, 2 * a, -a * a, x0, x1, y0, y1, C.arancio, 2, false); C36pt(s, [X(a), Y(a * a)], C.rosso); }
        const a1 = 1 - Math.sqrt(d), a2 = 1 + Math.sqrt(d);
        const ug = v => (Math.abs(v * 100 - Math.round(v * 100)) < 1e-6 ? '=' : '≈');   /* revisione: ≈ per i valori arrotondati */
        testo = `le soluzioni sono due, <i>a</i> ${ug(a1)} ${C36n(a1)} e <i>a</i> ${ug(a2)} ${C36n(a2)}, e da P escono due tangenti, nei punti di ascissa <i>a</i>.`;
      } else if (Math.abs(d) <= 1e-9) {
        C36retta(s, X, Y, 2, -1, x0, x1, y0, y1, C.arancio, 2, false);
        testo = "la soluzione è una sola, <i>a</i> = 1, perché P appartiene alla parabola e la tangente è una sola, <i>y</i> = 2<i>x</i> − 1.";
      } else testo = "non ci sono soluzioni reali, perché P è interno alla parabola e non ci sono tangenti che passano per P.";
      C36pt(s, [X(1), Y(k)], C.testo, "P", 10, 14);
      lett.innerHTML = `P(1; ${C36n(k)}). La tangente nel punto (<i>a</i>; <i>a</i><sup>2</sup>) è <i>y</i> = 2<i>ax</i> − <i>a</i><sup>2</sup>; passa per P se ${C36n(k)} = 2<i>a</i> − <i>a</i><sup>2</sup>, cioè <i>a</i><sup>2</sup> − 2<i>a</i> ${k < 0 ? "− " + C36n(-k) : "+ " + C36n(k)} = 0, con ${C36fr("Δ", 4)} = ${C36n(d)}, quindi ` + testo;
    }
    disegna();
  };

  /* 36-4 ─ Velocità istantanea sul grafico spazio-tempo */
  ANIM.velocita36 = function (el, stampa) {
    let t = stampa ? 0.5 : 0.5;
    const s_ = x => 2 * x * x * x - 9 * x * x + 12 * x, v = x => 6 * x * x - 18 * x + 12, a = x => 12 * x - 18;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const W = 520, Hh = 320;
    const sv = svg(box, W, Hh); sv.style.maxWidth = "520px"; sv.style.display = "block"; sv.style.margin = "0 auto"; sv.setAttribute("data-d", "anim-velocita36");
    if (!stampa) { const com = H("div", { class: "comandi" }, el); C36range(com, "t =", 0, 3.2, 0.02, t, x => { t = x; disegna(); }, x => C36n(x) + " s"); }
    function disegna() {
      sv.innerHTML = "";
      const [X, Y] = C36rif(sv, 44, 16, 300, 270, -0.2, 3.3, -1, 12, [1, 2, 3], [2, 4, 6, 8, 10], "t", "s");
      C36curva(sv, X, Y, s_, 0, 3.3, C.blu, 2.6, false, -1, 12);
      C36retta(sv, X, Y, v(t), s_(t) - v(t) * t, t - 0.8, t + 0.8, -1, 12, C.arancio, 2.4, false);
      C36pt(sv, [X(t), Y(s_(t))], C.rosso);
      /* barra della posizione sulla guida */
      const gx = 400, gy0 = 286, gy1 = 30, Ys = y => gy0 - (y + 1) / 13 * (gy0 - gy1);
      S("line", { x1: gx, y1: gy0, x2: gx, y2: gy1, stroke: C.grigio, "stroke-width": 6, "stroke-linecap": "round" }, sv);
      S("rect", { x: gx - 14, y: Ys(s_(t)) - 7, width: 28, height: 14, rx: 3, fill: C.rosso }, sv);
      const L = Math.max(-40, Math.min(40, v(t) * 4));
      if (Math.abs(L) > 1) S("line", { x1: gx + 24, y1: Ys(s_(t)), x2: gx + 24, y2: Ys(s_(t)) - L, stroke: C.arancio, "stroke-width": 3 }, sv);
      C36txt(sv, gx, 18, "guida", C.testo, 11);
      lett.innerHTML = `<i>s</i>(<i>t</i>) = 2<i>t</i><sup>3</sup> − 9<i>t</i><sup>2</sup> + 12<i>t</i> (m). All'istante <i>t</i> = ${C36n(t)} s la posizione è ${C36n(s_(t))} m, la velocità è <i>v</i> = <i>s</i>′(<i>t</i>) = ${C36n(v(t))} m/s (pendenza della tangente arancione) e l'accelerazione è <i>a</i> = <i>s</i>″(<i>t</i>) = ${C36n(a(t))} m/s<sup>2</sup>.` + (Math.abs(v(t)) < 0.12 ? " Il carrello è fermo e la tangente è orizzontale." : (v(t) < 0 ? " La velocità è negativa, quindi il carrello torna indietro." : ""));
    }
    disegna();
  };

  /* 36-5 ─ Incremento Δy e differenziale dy per f(x) = x² in x₀ = 1 */
  ANIM.differenziale36 = function (el, stampa) {
    let h = stampa ? 1 : 1.2;
    const f = x => x * x, x0 = 1;
    const box = H("div", {}, el), lett = H("div", { class: "lettura" }, el);
    const W = 520, Hh = 330;
    const s = svg(box, W, Hh); s.style.maxWidth = "520px"; s.style.display = "block"; s.style.margin = "0 auto"; s.setAttribute("data-d", "anim-differenziale36");
    if (!stampa) { const com = H("div", { class: "comandi" }, el); C36range(com, "h =", -0.9, 1.6, 0.02, h, v => { h = v; disegna(); }); }
    function disegna() {
      s.innerHTML = "";
      const [X, Y] = C36rif(s, 40, 16, 440, 290, -0.4, 2.8, -0.5, 7, [1, 2], [1, 2, 3, 4, 5, 6]);
      C36curva(s, X, Y, f, -0.4, 2.8, C.blu, 2.6, false, -0.5, 7);
      C36retta(s, X, Y, 2, -1, -0.4, 2.8, -0.5, 7, C.arancio, 2, false);
      const xq = x0 + h, yt = 1 + 2 * h, yq = f(xq);
      S("line", { x1: X(x0), y1: Y(1), x2: X(xq), y2: Y(1), stroke: C.grigio, "stroke-width": 1.4, "stroke-dasharray": "5 4" }, s);
      S("line", { x1: X(xq) - 4, y1: Y(1), x2: X(xq) - 4, y2: Y(yt), stroke: C.arancio, "stroke-width": 4 }, s);
      S("line", { x1: X(xq) + 4, y1: Y(1), x2: X(xq) + 4, y2: Y(yq), stroke: C.blu, "stroke-width": 4, opacity: 0.55 }, s);
      C36pt(s, [X(x0), Y(1)], C.rosso, "P", -12, -8); C36pt(s, [X(xq), Y(yq)], C.blu, "Q", 12, -4); C36pt(s, [X(xq), Y(yt)], C.arancio, "T", 12, 12);
      lett.innerHTML = `<i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup>, <i>x</i><sub>0</sub> = 1, <i>h</i> = d<i>x</i> = ${C36n(h)}. Differenziale d<i>y</i> = <i>f</i>′(1) · <i>h</i> = 2 · ${h < 0 ? '(' + C36n(h) + ')' : C36n(h)} = ${C36n(2 * h, 3)} (arancione, lungo la tangente); incremento Δ<i>y</i> = (1 + <i>h</i>)<sup>2</sup> − 1 = ${C36n(2 * h + h * h, 4)} (blu, lungo il grafico). La differenza Δ<i>y</i> − d<i>y</i> è <i>h</i><sup>2</sup> = ${C36n(h * h, 4)}; divisa per <i>h</i> dà <i>h</i> = ${C36n(h)}, che tende a 0 quando <i>h</i> tende a 0.`;
    }
    disegna();
  };
  /* ==== FINE CAPITOLO 36 ==== */
  /* ==== NUOVE ANIMAZIONI: un blocco per capitolo, sopra questa riga ==== */
  window.ANIM = ANIM;
})();
