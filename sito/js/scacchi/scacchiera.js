/* =====================================================================
   SCACCHI — SCACCHIERA INTERATTIVA (teoria ed esercizi)
   Nel testo: <div class="sx" data-sx='{ … }'></div>; SCACCHI.attiva(radice) la disegna.
   Campi comuni: m (modo), fen, tit, t (testo html), gira, g/b/r (case gialle, azzurre, rosse),
   fr (frecce [da, a]), id (per ricordare gli esercizi risolti), prima (mossa giocata all'avvio).
   Modi: ferma · case · pezzi · libera · partita · muovi · trova · tocca · metti · casa · caccia · segui · scelta · vf · serie
   ===================================================================== */
(function () {
  const R = window.SCX, { nome, idx, bianco } = R;
  const NP = R.NOMI, chi = p => `${NP[p.toLowerCase()]} ${bianco(p) ? (/[QR]/.test(p) ? "bianca" : "bianco") : (/[qr]/.test(p) ? "nera" : "nero")}`;
  const mem = { leggi(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, scrivi(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* memoria non disponibile */ } } };
  const h = (tag, cl, html) => { const e = document.createElement(tag); if (cl) e.className = cl; if (html !== undefined) e.innerHTML = html; return e; };

  /* ---------- ASPETTO: serie di pezzi e scacchiere ---------- */
  const SCUOLA = [["scientifico", "Scientifico"], ["tred", "TRED"], ["linguistico", "Linguistico"], ["classico", "Classico"], ["artistico", "Artistico"], ["trasporti", "Trasporti"]];
  const CLASSICI = [["legno", "Celtica"], ["torneo", "Torneo"], ["castello", "Castello"], ["colorata", "Colorata"], ["carta", "Carta"], ["stampa", "Stampa"], ["slanciata", "Slanciata"], ["geometrica", "Geometrica"], ["merida", "Merida"], ["tonda", "Tonda"], ["pirouetti", "Pirouetti"], ["pixel", "Pixel"]];
  const TAVOLE = [["legno", "Legno", "#e9cb9a", "#b57c4a", "legno"], ["verde", "Verde", "#f1eedb", "#5d8a62"], ["pietra", "Pietra", "#dcdad2", "#8f9698", "marmo"], ["acqua", "Acqua", "#f6ecd2", "#5f9a98"], ["azzurra", "Azzurra", "#d6e2ed", "#7698b8"],
    ["bn", "Bianco e nero", "#ffffff", "#1e1e1e"], ["grigia", "Grigia", "#ececec", "#9a9a9a"], ["rossa", "Rossa", "#f3e3d3", "#a8574f"], ["viola", "Viola", "#ebe4f2", "#8d76ad"], ["blu", "Blu", "#e2e9f6", "#5a7bb8"],
    ["rosa", "Rosa", "#fbe8ee", "#d189a4"], ["arancio", "Arancio", "#fdecd6", "#dd9455"], ["menta", "Menta", "#eef6ec", "#8abf9f"], ["sabbia", "Sabbia", "#f5eddd", "#c3a87f"], ["mogano", "Mogano", "#e0b98d", "#a0644a", "legno"],
    ["ciliegio", "Ciliegio", "#e2c49f", "#b0603f", "legno"], ["marmo", "Marmo", "#e4eae2", "#74988a", "marmo"], ["oliva", "Oliva", "#f0efdc", "#99a05f"], ["corallo", "Corallo", "#fdebe5", "#e0866f"], ["petrolio", "Petrolio", "#e0edef", "#4d8b97"]];
  /* abbinamenti consigliati: pezzi freddi su scacchiere fredde, pezzi caldi sul legno, pezzi con dettagli colorati su scacchiere neutre */
  const COPPIE = [["legno", "azzurra"], ["merida", "legno"], ["torneo", "verde"], ["castello", "pietra"], ["colorata", "acqua"], ["stampa", "grigia"],
    ["scientifico", "sabbia"], ["tred", "sabbia"], ["linguistico", "pietra"], ["classico", "marmo"], ["artistico", "grigia"], ["trasporti", "azzurra"]];
  const serie = SCUOLA.concat(CLASSICI).map(x => x[0]), base = document.querySelector('script[src*="scacchi/scacchiera.js"]').getAttribute("src");
  let stile = Object.assign({ p: "legno", b: "azzurra" }, mem.leggi("scacchi-stile"));
  if (!serie.includes(stile.p)) stile.p = "legno"; if (!TAVOLE.some(t => t[0] === stile.b)) stile.b = "azzurra";
  const PZ = () => window.SCX_PEZZI || {}, url = s => `url("data:image/svg+xml,${encodeURIComponent(s).replace(/'/g, "%27")}")`;
  const attese = {};
  function carica(nomeSerie) {                       // i pezzi di una serie si scaricano solo quando servono
    if (PZ()[nomeSerie]) return Promise.resolve(true);
    return attese[nomeSerie] = attese[nomeSerie] || new Promise(ok => {
      const s = document.createElement("script"); s.src = base.replace(/scacchiera\.js/, `pezzi/${nomeSerie}.js`);
      s.onload = () => ok(!!PZ()[nomeSerie]); s.onerror = () => { delete attese[nomeSerie]; ok(false); }; document.head.appendChild(s);
    });
  }
  const foglio = document.head.appendChild(h("style"));
  function vesti() {
    const d = PZ()[stile.p] || PZ().legno || {}, t = TAVOLE.find(x => x[0] === stile.b), H = document.documentElement;
    foglio.textContent = Object.keys(d).sort((a, b) => a.length - b.length).map(k => `.sx-p.${k.slice(0, 2)}${k[2] ? `[data-c="${k[2]}"]` : ""}{background-image:${url(d[k])}}`).join("\n");
    H.style.setProperty("--sx-c", t[2]); H.style.setProperty("--sx-s", t[3]);
    H.dataset.sxTrama = t[4] || ""; H.dataset.sxOrlo = (stile.b === "bn" ? "nero " : "") + (stile.p === "pirouetti" ? "bianco" : "");
  }
  vesti(); if (stile.p !== "legno") carica(stile.p).then(vesti);

  function aspetto() {
    let D = document.getElementById("sx-aspetto");
    if (!D) {
      D = h("dialog", "sx-dialogo"); D.id = "sx-aspetto"; D.setAttribute("aria-labelledby", "sx-asp-t");
      D.innerHTML = `<div class="sx-dl-alto"><div class="sx-dl-testa"><h2 id="sx-asp-t">Aspetto</h2><button type="button" class="sx-bt sx-chiudi">Fatto</button></div><div class="sx-prova" aria-hidden="true"></div></div>
        <h3>Abbinamenti consigliati</h3><div class="sx-scelte tre" data-g="k"></div><h3>Pezzi della scuola</h3><div class="sx-scelte tre" data-g="p"></div><h3>Pezzi classici</h3><div class="sx-scelte quattro" data-g="p"></div><h3>Scacchiera</h3><div class="sx-scelte cinque" data-g="b"></div>
        <p class="sx-dl-nota">La scelta vale per tutte le scacchiere e resta su questo dispositivo. Autori e licenze dei pezzi sono nelle <a href="#note" data-vai-a="crediti-scacchi">Note sulle dispense</a>.</p>`;
      document.body.appendChild(D);
      const [q0, q1, q2, q3] = D.querySelectorAll(".sx-scelte");
      const mini = ([k, n], i) => `<button type="button" data-k="${k}"><span class="sx-min ${i % 2 ? "s" : "c"}" data-serie="${k}" data-pz="${i % 2 ? "wN" : "bN"}"></span>${n}</button>`;
      const nome = k => SCUOLA.concat(CLASSICI).find(x => x[0] === k)[1];
      q0.innerHTML = COPPIE.map(([p, b]) => { const t = TAVOLE.find(x => x[0] === b); return `<button type="button" data-k="${p}+${b}"><span class="sx-min sx-coppia" style="--sx-c:${t[2]};--sx-s:${t[3]}"><i data-serie="${p}" data-pz="wK"></i><i data-serie="${p}" data-pz="bN"></i><i data-serie="${p}" data-pz="bQ"></i><i data-serie="${p}" data-pz="wR"></i></span>${nome(p)} su ${t[1]}</button>`; }).join("");
      q1.innerHTML = SCUOLA.map(mini).join(""); q2.innerHTML = CLASSICI.map(mini).join("");
      q3.innerHTML = TAVOLE.map(t => `<button type="button" data-k="${t[0]}"><span class="sx-min sx-quattro" data-trama="${t[4] || ""}" style="--sx-c:${t[2]};--sx-s:${t[3]}"></span>${t[1]}</button>`).join("");
      D.addEventListener("click", e => {
        if (e.target === D || e.target.closest(".sx-chiudi") || e.target.closest("a")) return D.close();
        const b = e.target.closest("button[data-k]"); if (!b) return;
        const g = b.parentNode.dataset.g, [k, tav] = b.dataset.k.split("+"), fatto = () => { if (g === "k") { stile.p = k; stile.b = tav; } else stile[g] = k; mem.scrivi("scacchi-stile", stile); vesti(); segna(); };
        g !== "b" ? carica(k).then(ok => ok && fatto()) : fatto();
      });
      serie.forEach(k => carica(k).then(ok => ok && D.querySelectorAll(`[data-serie="${k}"]`).forEach(x => x.style.backgroundImage = url(PZ()[k][x.dataset.pz]))));
    }
    const segna = () => { D.querySelectorAll("button[data-k]").forEach(b => b.setAttribute("aria-pressed", (b.parentNode.dataset.g === "k" ? stile.p + "+" + stile.b : stile[b.parentNode.dataset.g]) === b.dataset.k));
      D.querySelector(".sx-prova").innerHTML = ["wK", "bQ", "wR", "bB", "wN", "bP"].map((p, i) => `<span class="${i % 2 ? "s" : "c"}"><i class="sx-p ${p}" data-c="a"></i></span>`).join(""); };
    segna(); D.showModal();
  }

  /* ---------- TAVOLA: disegno, tocco, trascinamento, tastiera ---------- */
  let conta = 0;
  class Tavola {
    constructor(dove, o) {
      this.o = o; this.gira = !!o.gira; this.sel = -1; this.k = ++conta;
      this.fr = h("div", "sx-fr" + (o.nocoord ? " senza" : "")); this.nu = h("div", "sx-nu"); this.le = h("div", "sx-le"); this.nu.setAttribute("aria-hidden", "true"); this.le.setAttribute("aria-hidden", "true");
      this.el = h("div", "sx-tav"); this.fr.append(this.nu, this.el, this.le); dove.append(this.fr);
      this.el.innerHTML = '<div class="sx-fondo"></div><div class="sx-ev"></div><svg class="sx-frecce" viewBox="0 0 80 80" aria-hidden="true"></svg><div class="sx-pz"></div><div class="sx-punti"></div>';
      [, this.ev, this.sv, this.pz, this.pu] = this.el.children;
      this.id = 0; this.attiva(!!o.attiva); this.pos(R.leggi(o.fen || "8/8/8/8/8/8/8/8 w - -")); this.eventi();
    }
    attiva(si) { this.on = si; this.el.classList.toggle("viva", si); if (si) { this.el.tabIndex = 0; this.el.setAttribute("role", "application"); } else { this.el.removeAttribute("tabindex"); this.el.setAttribute("role", "img"); } }
    xy(i) { const c = i % 8, r = i >> 3; return this.gira ? [7 - c, 7 - r] : [c, r]; }
    metti(e, i) { const [x, y] = this.xy(i); e.style.transform = `translate(${x * 100}%,${y * 100}%)`; }
    /* nuova posizione: i pezzi che restano si spostano con un'animazione, gli altri compaiono o spariscono */
    pos(s, m, secco) {
      const vecchi = this.pezzi || [], nuovi = Array(64).fill(null); this.s = s;
      const prendi = (da, a) => { const x = vecchi[da]; if (x && !nuovi[a]) { nuovi[a] = x; vecchi[da] = null; } };
      if (m) { prendi(m.da, m.a); if (m.arr) m.a > m.da ? prendi(m.a + 1, m.a - 1) : prendi(m.a - 2, m.a + 1); }
      for (let i = 0; i < 64; i++) if (s.b[i] && !nuovi[i] && vecchi[i] && vecchi[i].dataset.p === s.b[i]) prendi(i, i);
      if (!m) for (let i = 0; i < 64; i++) if (s.b[i] && !nuovi[i]) { const j = vecchi.findIndex((x, y) => x && x.dataset.p === s.b[i] && s.b[y] !== s.b[i]); if (j >= 0) prendi(j, i); }
      vecchi.forEach(x => x && x.remove());
      for (let i = 0; i < 64; i++) if (s.b[i]) {
        let e = nuovi[i]; if (!e) { e = nuovi[i] = h("div", "sx-p"); e.dataset.c = "abcdefgh"[i % 8]; this.pz.append(e); }
        if (e.dataset.p !== s.b[i]) { e.dataset.p = s.b[i]; e.classList.remove("wK", "wQ", "wR", "wB", "wN", "wP", "bK", "bQ", "bR", "bB", "bN", "bP"); e.classList.add((bianco(s.b[i]) ? "w" : "b") + s.b[i].toUpperCase()); }
        e.classList.toggle("secco", !!secco); this.metti(e, i);
      }
      this.pezzi = nuovi; this.scegli(-1); this.bordo(); this.mie(); this.descrivi();
    }
    bordo() {
      if (this.bg === this.gira) return; this.bg = this.gira;
      const L = [..."abcdefgh"], N = [8, 7, 6, 5, 4, 3, 2, 1]; if (this.gira) { L.reverse(); N.reverse(); }
      this.le.innerHTML = L.map(x => `<span>${x}</span>`).join(""); this.nu.innerHTML = N.map(x => `<span>${x}</span>`).join("");
    }
    capovolgi() { this.gira = !this.gira; this.bordo(); this.pezzi.forEach((e, i) => e && this.metti(e, i)); this.evidenzia(this.ult || {}); this.scegli(-1); }
    descrivi() {
      const v = [[], []]; this.s.b.forEach((p, i) => p && v[bianco(p) ? 0 : 1].push(`${NP[p.toLowerCase()]} ${nome(i)}`));
      const t = v[0].length + v[1].length ? [v[0].length && "Bianco: " + v[0].join(", "), v[1].length && "Nero: " + v[1].join(", ")].filter(Boolean).join(". ") : "Scacchiera vuota";
      this.el.setAttribute("aria-label", (this.on ? "Scacchiera, frecce per spostarsi e Invio per scegliere. " : "Scacchiera. ") + t + ".");
    }
    evidenzia(e) {
      this.ult = e; const q = [];
      const f = (l, c) => (l || []).forEach(s => { const i = typeof s === "string" ? idx(s) : s, [x, y] = this.xy(i); q.push(`<i class="${c}" style="left:${x * 12.5}%;top:${y * 12.5}%"></i>`); });
      f(e.u, "u"); f(e.g, "g"); f(e.b, "b"); f(e.v, "v"); f(e.r, "r"); f(e.w, "w"); f(e.k, "k"); this.ev.innerHTML = q.join("");
      const P = i => { const [x, y] = this.xy(idx(i)); return [x * 10 + 5, y * 10 + 5]; };
      this.sv.innerHTML = (e.fr || []).length ? `<defs><marker id="sxm${this.k}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0 0L10 5L0 10z" fill="#1f6b3a"/></marker><marker id="sxr${this.k}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0 0L10 5L0 10z" fill="#b3261e"/></marker></defs>` + e.fr.map(([a, b, c]) => {
        const [x, y] = P(a), [X, Y] = P(b), d = Math.hypot(X - x, Y - y), k = (d - 2.6) / d; return `<line x1="${x}" y1="${y}" x2="${(x + (X - x) * k).toFixed(2)}" y2="${(y + (Y - y) * k).toFixed(2)}" stroke="${c ? "#b3261e" : "#1f6b3a"}" stroke-width="1.5" stroke-linecap="round" marker-end="url(#sx${c ? "r" : "m"}${this.k})"/>`; }).join("") : "";
    }
    mosseDa(i) { return this.o.mosse ? this.o.mosse(this.s, i) : []; }
    mia(i) { return this.on && !this.o.tocca && !!this.s.b[i] && this.mosseDa(i) !== null && (!this.o.colore || this.o.colore === (bianco(this.s.b[i]) ? "w" : "b") || this.o.colore === "wb"); }
    mie() { (this.pezzi || []).forEach((e, i) => e && e.classList.toggle("mia", this.mia(i))); }
    scegli(i) {
      this.sel = i; const m = i < 0 ? [] : this.mosseDa(i), v = new Set();
      this.pu.innerHTML = (i < 0 ? "" : (() => { const [x, y] = this.xy(i); return `<i class="sel" style="left:${x * 12.5}%;top:${y * 12.5}%"></i>`; })()) + m.filter(x => !v.has(x.a) && v.add(x.a)).map(x => { const [X, Y] = this.xy(x.a); return `<i class="${x.presa ? "presa" : "punto"}" style="left:${X * 12.5}%;top:${Y * 12.5}%"></i>`; }).join("");
      if (this.o.scelto) this.o.scelto(i, m);
    }
    casella(e) { const q = this.el.getBoundingClientRect(), x = Math.floor((e.clientX - q.left) / q.width * 8), y = Math.floor((e.clientY - q.top) / q.height * 8); return x < 0 || y < 0 || x > 7 || y > 7 ? -1 : this.gira ? (7 - y) * 8 + 7 - x : y * 8 + x; }
    prova(da, a, secco) {
      const v = this.mosseDa(da).filter(m => m.a === a); if (!v.length) return false;
      if (v.length > 1 && v[0].pr) { this.promuovi(v, secco); return true; }
      this.scegli(-1); this.o.gioca(v[0], secco); return true;
    }
    promuovi(v, secco) {
      const w = bianco(this.s.b[v[0].da]), D = h("div", "sx-promo", "<p>Il pedone diventa</p>"), riga = h("div"); D.append(riga);
      const via = () => { D.remove(); this.pos(this.s); };
      v.forEach(m => { const b = h("button", "", `<i class="sx-p ${w ? "w" : "b"}${m.pr.toUpperCase()}"></i>`); b.type = "button"; b.setAttribute("aria-label", NP[m.pr]); b.onclick = e => { e.stopPropagation(); D.remove(); this.scegli(-1); this.o.gioca(m, secco); }; riga.append(b); });
      D.addEventListener("click", e => { e.stopPropagation(); if (e.target === D) via(); }); this.el.append(D); riga.firstChild.focus();
    }
    eventi() {
      let tr = null, salta = false; const el = this.el;
      el.addEventListener("pointerdown", e => {
        salta = false; if (!this.on || e.button || e.target.closest(".sx-promo")) return; const i = this.casella(e); if (i < 0 || !this.mia(i)) return;
        if (this.sel >= 0 && this.sel !== i && this.mosseDa(this.sel).some(m => m.a === i)) return;      // è una cattura: la gestisce il clic
        const era = this.sel === i; if (!era) this.scegli(i);
        tr = { i, era, x: e.clientX, y: e.clientY, e: this.pezzi[i], id: e.pointerId, mosso: false, tocco: e.pointerType !== "mouse" };
        try { el.setPointerCapture(e.pointerId); } catch (x) { /* puntatore già rilasciato */ }
      });
      el.addEventListener("pointermove", e => {
        if (!tr || e.pointerId !== tr.id) return; const q = el.getBoundingClientRect(), l = q.width / 8;
        if (!tr.mosso && Math.hypot(e.clientX - tr.x, e.clientY - tr.y) < 5) return;
        if (!tr.mosso) { tr.mosso = true; tr.e.classList.add("volo"); el.classList.add("trascina"); if (tr.era) this.scegli(tr.i); }
        const k = tr.tocco ? 1.5 : 1.1; tr.e.style.transform = `translate(${e.clientX - q.left - l / 2}px,${e.clientY - q.top - l / 2 - (tr.tocco ? l * .45 : 0)}px) scale(${k})`;
        const a = this.casella(e), b = this.pu.querySelector(".sopra") || this.pu.appendChild(h("i", "sopra")); b.hidden = a < 0; if (a >= 0) { const [x, y] = this.xy(a); b.style.left = x * 12.5 + "%"; b.style.top = y * 12.5 + "%"; }
      });
      const fine = (e, annulla) => {
        if (!tr || e.pointerId !== tr.id) return; const t = tr; tr = null; salta = true; t.e.classList.remove("volo"); el.classList.remove("trascina"); const b = this.pu.querySelector(".sopra"); if (b) b.remove();
        if (!t.mosso) { if (t.era) this.scegli(-1); return; }
        const a = annulla ? -1 : this.casella(e); if (a >= 0 && a !== t.i && this.prova(t.i, a, true)) return;
        this.metti(t.e, t.i);
      };
      el.addEventListener("pointerup", e => fine(e)); el.addEventListener("pointercancel", e => fine(e, true));
      el.addEventListener("click", e => { if (salta) { salta = false; return; } if (!this.on || e.target.closest(".sx-promo")) return; this.premi(this.casella(e)); });
      el.addEventListener("keydown", e => {
        if (!this.on || e.target !== el) return; const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
        if (d) { e.preventDefault(); let [x, y] = this.xy(this.cur ?? (this.gira ? 7 : 56)); if (this.cur !== undefined) { x = Math.max(0, Math.min(7, x + d[0])); y = Math.max(0, Math.min(7, y + d[1])); } this.cur = this.gira ? (7 - y) * 8 + 7 - x : y * 8 + x; this.cursore(); }
        else if ((e.key === "Enter" || e.key === " ") && this.cur !== undefined) { e.preventDefault(); if (this.mia(this.cur) && this.sel !== this.cur && !(this.sel >= 0 && this.mosseDa(this.sel).some(m => m.a === this.cur))) this.scegli(this.cur); else this.premi(this.cur); this.cursore(); }
      });
      el.addEventListener("blur", () => { const c = el.querySelector(".sx-cur"); if (c) c.remove(); });
    }
    cursore() { let c = this.el.querySelector(".sx-cur"); if (!c) c = this.el.appendChild(h("i", "sx-cur")); const [x, y] = this.xy(this.cur); c.style.left = x * 12.5 + "%"; c.style.top = y * 12.5 + "%"; const p = this.s.b[this.cur]; dici(nome(this.cur) + (p ? ", " + chi(p) : "")); }
    premi(i) { if (i < 0) return; if (this.o.tocca) return this.o.tocca(i); if (this.sel >= 0 && this.sel !== i && this.prova(this.sel, i)) return; this.scegli(-1); }
  }
  const voce = h("div", "sr-only"); voce.setAttribute("aria-live", "polite"); document.body.append(voce);
  const dici = t => { voce.textContent = t.replace(/<[^>]+>/g, ""); };

  /* ---------- MODI ---------- */
  const IC = { rifai: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/></svg>', gira: '<svg viewBox="0 0 24 24"><path d="M7 20V5M3.5 8.5 7 5l3.5 3.5M17 4v15M13.5 15.5 17 19l3.5-3.5"/></svg>', stile: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.5-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/></svg>',
    prec: '<svg viewBox="0 0 24 24"><path d="M16 5v14L6 12z" fill="currentColor"/></svg>', succ: '<svg viewBox="0 0 24 24"><path d="M8 5v14l10-7z" fill="currentColor"/></svg>', ini: '<svg viewBox="0 0 24 24"><path d="M5 5v14M19 5v14L9 12z" fill="currentColor"/></svg>', fin: '<svg viewBox="0 0 24 24"><path d="M19 5v14M5 5v14l10-7z" fill="currentColor"/></svg>' };
  const caso = n => Math.floor(Math.random() * n), mescola = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = caso(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const elenco = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " e " + l[l.length - 1];

  function crea(box, c) {
    box.innerHTML = ""; box.classList.add("sx", "sx-m-" + c.m); box.classList.remove("fatto");
    const dentro = h("div", "sx-dentro"), tav = h("div", "sx-sin"), lato = h("div", "sx-lato"); box.append(dentro);
    if (c.fen !== undefined) dentro.append(tav); else dentro.classList.add("sola"); dentro.append(lato);
    if (c.tit) lato.append(h("p", "sx-tit", c.tit)); if (c.t) lato.append(h("div", "sx-testo", c.t));
    const corpo = h("div", "sx-corpo"), msg = h("p", "sx-msg"), bar = h("div", "sx-barra"); msg.hidden = true; lato.append(corpo, msg);
    const di = (t, tipo) => { msg.hidden = !t; msg.innerHTML = t || ""; msg.className = "sx-msg " + (tipo || ""); if (t) dici(t); };
    const bott = (ic, et, f, testo) => { const b = h("button", "sx-bt" + (testo ? "" : " ico"), ic + (testo ? `<span>${et}</span>` : "")); b.type = "button"; if (!testo) { b.setAttribute("aria-label", et); b.title = et; } b.onclick = f; bar.append(b); return b; };
    const ES = !!c.id, fatti = () => mem.leggi("scacchi-fatti") || {};
    const timbro = () => { const e = box.closest(".esercizio"); if (e && ES && fatti()[c.id]) e.classList.add("sx-risolto"); };
    const vinto = t => { di(t, "ok"); box.classList.add("fatto"); if (ES) { const f = fatti(); f[c.id] = 1; mem.scrivi("scacchi-fatti", f); timbro(); } if (c.poiFatto) c.poiFatto(); };
    const evB = { g: c.g, b: c.b, v: c.v && c.m !== 'vf' ? c.v : undefined, r: c.r, fr: c.fr, u: c.u }; let T = null;
    const nuova = o => { T = new Tavola(tav, Object.assign({ fen: c.fen, gira: c.gira, nocoord: c.nocoord }, o)); mostra(T.s, evB); return T; };
    const mostra = (s, e) => { const k = R.sottoScacco(s) ? [s.b.indexOf(s.t === "w" ? "K" : "k")] : []; T.evidenzia(Object.assign({}, e, { k })); };
    const riparti = () => crea(box, c);
    const conPrima = f => { if (!c.prima) return f(); const s = T.s, m = R.daUci(s, c.prima); T.attiva(false); setTimeout(() => { const d = R.applica(s, m); T.pos(d, m); mostra(d, { u: [m.da, m.a] }); T.attiva(true); T.mie(); T.descrivi(); f(m); }, 700); };
    const chiMuove = () => { if (c.zitto) return; const t = T.s.t === "w" ? "Bianco" : "Nero"; corpo.insertAdjacentHTML("afterbegin", `<p class="sx-tocca"><i class="${T.s.t}"></i>Tocca al ${t}</p>`); };

    const MODI = {
      ferma() { nuova({}); },
      /* tocca una casa: nome, colonna, traversa, diagonali */
      case() {
        let vista = "casa", i = idx(c.i || "e4"); const seg = h("div", "sx-seg"); corpo.append(seg);
        nuova({ attiva: true, tocca: j => { i = j; fai(); } });
        [["casa", "Casa"], ["col", "Colonna"], ["tra", "Traversa"], ["dia", "Diagonali"]].forEach(([k, t]) => { const b = h("button", "", t); b.type = "button"; b.dataset.k = k; b.onclick = () => { vista = k; fai(); }; seg.append(b); });
        const fai = () => {
          seg.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.k === vista));
          const r = i >> 3, q = i % 8, tutte = [...Array(64).keys()], n = nome(i), chiara = (r + q) % 2 === 0;
          const l = vista === "casa" ? [] : tutte.filter(j => vista === "col" ? j % 8 === q : vista === "tra" ? j >> 3 === r : Math.abs((j >> 3) - r) === Math.abs(j % 8 - q));
          T.evidenzia({ g: l.filter(j => j !== i), b: [i] });
          di({ casa: `Casa <b>${n}</b>, ${chiara ? "chiara" : "scura"}. Sta sulla colonna ${n[0]} e sulla traversa ${n[1]}.`, col: `Colonna <b>${n[0]}</b>, le otto case da ${n[0]}1 a ${n[0]}8.`, tra: `Traversa <b>${n[1]}</b>, le otto case da a${n[1]} a h${n[1]}.`, dia: `Le diagonali che passano per <b>${n}</b>. Sono tutte case ${chiara ? "chiare" : "scure"}.` }[vista], "info");
        }; fai();
      },
      pezzi() {
        nuova({ attiva: true, tocca: i => { const p = T.s.b[i]; T.evidenzia({ b: [i], g: p ? [...Array(64).keys()].filter(j => j !== i && T.s.b[j] === p) : [] });
          if (!p) return di(`La casa <b>${nome(i)}</b> all'inizio è vuota.`, "info"); const k = p.toLowerCase(), q = i % 8;
          di(`<b>${chi(p)[0].toUpperCase() + chi(p).slice(1)}</b> in ${nome(i)}${/[rnb]/.test(k) ? `. Si trova sul lato ${q < 4 ? "di donna" : "di re"}` : ""}.`, "info"); } }); di("Tocca un pezzo per sapere come si chiama.", "info");
      },
      /* i pezzi si muovono liberamente: pallini nelle case raggiungibili */
      libera() {
        const pr = c.pos || [], col = c.colore || "w"; let fen = c.fen;
        const mosse = (s, i) => R.mosse(Object.assign({}, s, { t: bianco(s.b[i]) ? "w" : "b" }), i);
        const invito = c.invito || "Tocca il pezzo per vedere dove può andare, poi tocca una casa con il pallino. Puoi anche trascinarlo.";
        nuova({ attiva: true, colore: col, mosse, scelto: (i, m) => { if (i < 0) return; const n = new Set(m.map(x => x.a)).size, p = m.filter(x => x.presa).length; di(`${chi(T.s.b[i])[0].toUpperCase() + chi(T.s.b[i]).slice(1)} in <b>${nome(i)}</b>, ${n === 0 ? "nessuna mossa possibile" : n === 1 ? "una casa raggiungibile" : n + " case raggiungibili"}${p ? `, ${p === 1 ? "una cattura" : p + " catture"}` : ""}.`, "info"); },
          gioca: (m, secco) => { const s = Object.assign({}, T.s, { t: bianco(T.s.b[m.da]) ? "w" : "b" }), d = R.applica(s, m); T.pos(d, m, secco); T.evidenzia({ u: [m.da, m.a] }); di(m.arr ? `Arrocco ${m.arr === "0-0" ? "corto" : "lungo"}. Con una sola mossa si sono spostati il re e la torre.` : m.ep ? "Presa en passant. Il pedone catturato era accanto, non nella casa di arrivo." : m.pr ? `Promozione. Il pedone è diventato ${NP[m.pr]}.` : m.presa ? `Cattura in <b>${nome(m.a)}</b>.` : `Da ${nome(m.da)} a <b>${nome(m.a)}</b>.`, "info"); } });
        const torna = () => { T.pos(R.leggi(fen)); T.evidenzia(evB); di(invito, "info"); };
        if (pr.length) { const seg = h("div", "sx-seg"); corpo.append(seg); pr.forEach(([n, f], k) => { const b = h("button", "", n); b.type = "button"; b.setAttribute("aria-pressed", !k); b.onclick = () => { seg.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); fen = f; torna(); }; seg.append(b); }); }
        di(invito, "info"); bott(IC.rifai, "Rimetti i pezzi a posto", torna);
      },
      /* partita con mosse, commento e pulsanti avanti e indietro */
      partita() {
        const S = [R.leggi(c.fen)], M = [null], N = [""]; c.mosse.forEach(([u]) => { const s = S[S.length - 1], m = R.daUci(s, u); N.push(R.san(s, m)); M.push(m); S.push(R.applica(s, m)); });
        const ini = S[0].t === "w" ? 0 : 1, num = c.num || 1; let n = 0;
        const et = i => { const k = i - 1 + ini, a = num + (k >> 1); return k % 2 ? `${a}… ${N[i]}` : `${a}. ${N[i]}`; };
        nuova({}); let mv = null;
        if (!c.breve) { dentro.classList.add("tre"); const L = h("div", "sx-mosse", `<div class="sx-riga sx-testa"><span></span><b><i class="w"></i>Bianco</b><b><i class="b"></i>Nero</b></div>`); mv = h("div", "sx-lista"); L.append(mv); dentro.prepend(L);
          let H = ""; for (let i = 1 - ini; i < N.length; i += 2) H += `<div class="sx-riga"><span>${num + ((i - 1 + ini) >> 1)}.</span>${[i, i + 1].map(j => j < 1 ? "<em>…</em>" : N[j] ? `<button type="button" data-n="${j}">${N[j]}</button>` : "").join("")}</div>`; mv.innerHTML = '<p class="sx-vuota">Le mosse compaiono qui.</p>' + H; mv.onclick = e => { const b = e.target.closest("button"); if (b) vai(+b.dataset.n); }; }
        const vai = j => { j = Math.max(0, Math.min(S.length - 1, j)); const avanti = j === n + 1; n = j; T.pos(S[n], avanti ? M[n] : null); mostra(S[n], n ? { u: [M[n].da, M[n].a], g: (c.mosse[n - 1][2] || {}).g, v: (c.mosse[n - 1][2] || {}).v, fr: (c.mosse[n - 1][2] || {}).fr, r: (c.mosse[n - 1][2] || {}).r } : evB);
          corpo.innerHTML = n ? `<p class="sx-mossa">${et(n)}</p><p>${c.mosse[n - 1][1]}</p>` : `<p>${c.inizio || ""}</p>`; dici(corpo.textContent);
          bI.disabled = bP.disabled = !n; bS.disabled = bF.disabled = n === S.length - 1;
          if (mv) { mv.classList.toggle("vuota", !n); mv.querySelectorAll("button").forEach(b => { const k = +b.dataset.n; b.classList.toggle("dopo", k > n); k === n ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"); }); const a = mv.querySelector("[aria-current]"); mv.scrollTop = a ? a.parentNode.offsetTop + a.parentNode.offsetHeight - mv.clientHeight : 0; } };
        const nav = h("div", "sx-nav"); tav.append(nav); const B = (ic, et2, f, cl) => { const b = h("button", "sx-bt " + (cl === undefined ? "ico" : cl), ic); b.type = "button"; b.setAttribute("aria-label", et2); b.onclick = f; nav.append(b); return b; };
        const bI = B(IC.ini, "Inizio", () => vai(0)), bP = B(IC.prec + "<span>Indietro</span>", "Indietro", () => vai(n - 1), ""), bS = B("<span>Avanti</span>" + IC.succ, "Avanti", () => vai(n + 1), "pieno"), bF = B(IC.fin, "Fine", () => vai(S.length - 1)); vai(0);
      },
      /* trova la mossa giusta */
      muovi() {
        nuova({ attiva: true, colore: R.leggi(c.fen).t, mosse: (s, i) => R.mosse(s, i), gioca: (m, secco) => {
          const s0 = T.s, u = R.uci(m), giusta = c.sol.includes(u), d = R.applica(s0, m), sc = R.san(s0, m); T.pos(d, m, secco); mostra(d, { [giusta ? "v" : "w"]: [m.da, m.a] });
          if (giusta) { T.attiva(false); T.mie(); return vinto(`<b>${sc}</b>. ${c.si}`); }
          T.attiva(false); di(`<b>${sc}</b>. ${(c.no || {})[u] || c.altro || "Questa mossa è regolare, ma non è quella che cerchiamo. Riprova."}`, "no");
          setTimeout(() => { T.pos(s0); mostra(s0, evB); T.attiva(true); T.mie(); T.descrivi(); }, 1300); } });
        if (c.prima) T.o.colore = T.s.t === "w" ? "b" : "w"; conPrima(m => { if (m) evB.u = [m.da, m.a]; T.mie(); chiMuove(); }); bott(IC.rifai, "Ricomincia", riparti);
      },
      /* trova tutte le mosse richieste */
      trova() {
        const tr = []; const L = h("p", "sx-trovate"); corpo.append(L); const agg = () => { L.innerHTML = `<b>${tr.length} di ${c.sol.length}</b> ${tr.map(x => `<span>${x}</span>`).join("")}`; };
        nuova({ attiva: true, colore: R.leggi(c.fen).t, mosse: (s, i) => R.mosse(s, i), gioca: (m, secco) => {
          const s0 = T.s, u = R.uci(m), sc = R.san(s0, m), d = R.applica(s0, m), ok = c.sol.includes(u), gia = tr.includes(sc); T.pos(d, m, secco); mostra(d, { [ok ? "v" : "w"]: [m.da, m.a] });
          if (ok && !gia) { tr.push(sc); agg(); } T.attiva(false);
          if (tr.length === c.sol.length) { setTimeout(() => { T.pos(s0); mostra(s0, evB); }, 900); return vinto(c.si); }
          di(gia ? `<b>${sc}</b> l'hai già trovata.` : ok ? `<b>${sc}</b>, giusto. ${c.sol.length - tr.length === 1 ? "Ne manca una." : `Ne mancano ${c.sol.length - tr.length}.`}` : `<b>${sc}</b>. ${c.altro || "Non è una delle mosse richieste."}`, ok && !gia ? "ok" : "no");
          setTimeout(() => { T.pos(s0); mostra(s0, evB); T.attiva(true); T.mie(); T.descrivi(); }, 900); } });
        agg(); conPrima(m => { if (m) { evB.u = [m.da, m.a]; T.o.colore = T.s.t; } T.mie(); chiMuove(); }); bott(IC.rifai, "Ricomincia", riparti);
      },
      /* tocca tutte le case richieste e verifica */
      tocca() {
        if (c.una) {   /* si risponde con un tocco solo; per = spiegazione delle case sbagliate */
          const G = c.sol.map(idx); nuova({ attiva: true, tocca: i => {
            if (G.includes(i)) { T.attiva(false); T.evidenzia(Object.assign({ v: [i] }, c.dopo)); return vinto(`<b>${nome(i)}</b>. ${c.si}`); }
            T.evidenzia(Object.assign({}, evB, { r: [i] })); di(`<b>${nome(i)}</b>. ${(c.per || {})[nome(i)] || c.aiuto || "Non è la casa giusta. Riprova."}`, "no"); } });
          conPrima(m => { if (m) evB.u = [m.da, m.a]; }); bott(IC.rifai, "Ricomincia", riparti); return;
        }
        const scelte = new Set(), sol = new Set(c.sol.map(idx)); let volte = 0, chiuso = false; const fai = () => T.evidenzia(Object.assign({}, evB, { b: [...scelte] }));
        nuova({ attiva: true, tocca: i => { if (chiuso) return; scelte.has(i) ? scelte.delete(i) : scelte.add(i); dici(nome(i) + (scelte.has(i) ? " scelta" : " tolta")); di(""); fai(); } });
        bott("", "Verifica", () => { if (chiuso) return; if (!scelte.size) return di("Tocca prima almeno una casa.", "info"); const giu = [...scelte].filter(i => sol.has(i)), err = [...scelte].filter(i => !sol.has(i)), man = [...sol].filter(i => !scelte.has(i));
          if (!err.length && !man.length) { chiuso = true; T.evidenzia({ v: giu }); T.attiva(false); return vinto(c.si); }
          volte++; T.evidenzia(Object.assign({}, evB, { v: giu, r: err })); err.forEach(i => scelte.delete(i));
          di([err.length && (err.length === 1 ? `La casa ${nome(err[0])} non va bene.` : `Le case ${elenco(err.map(nome))} non vanno bene.`), man.length && (man.length === 1 ? "Manca una casa." : `Mancano ${man.length} case.`), volte > 1 && c.aiuto].filter(Boolean).join(" "), "no"); }, true).classList.add("pieno");
        bott(IC.rifai, "Ricomincia", riparti);
      },
      /* metti un pezzo sulla scacchiera nella casa giusta (pezzo = 'wN', 'bK'…) */
      metti() {
        const G = c.sol.map(idx), p = c.pezzo[0] === "w" ? c.pezzo[1] : c.pezzo[1].toLowerCase(); let fine = false;
        corpo.insertAdjacentHTML("beforeend", `<p class="sx-metti"><i class="sx-p sx-ico ${c.pezzo}"></i>Tocca la casa in cui mettere ${{ k: "il re", q: "la donna", r: "la torre", b: "l'alfiere", n: "il cavallo", p: "il pedone" }[p.toLowerCase()]} ${c.pezzo[0] === "w" ? (/[qr]/i.test(p) ? "bianca" : "bianco") : (/[qr]/i.test(p) ? "nera" : "nero")}</p>`);
        nuova({ attiva: true, tocca: i => { if (fine) return; const s0 = R.leggi(c.fen); if (s0.b[i]) { T.pos(s0); T.evidenzia(evB); return di("Questa casa è già occupata.", "info"); }
          s0.b[i] = p; const ok = G.includes(i); T.pos(s0); T.evidenzia(Object.assign({}, evB, { [ok ? "v" : "w"]: [i] }, ok ? c.dopo : {}));
          if (ok) { fine = true; T.attiva(false); return vinto(`<b>${nome(i)}</b>. ${c.si}`); }
          di(`<b>${nome(i)}</b>. ${(c.no || {})[nome(i)] || c.altro || "Non è la casa giusta. Riprova."}`, "no"); } });
        bott(IC.rifai, "Ricomincia", riparti);
      },
      /* allenamento sulle coordinate */
      casa() {
        const n = c.n || 8, q = mescola([...Array(64).keys()]).slice(0, n); let k = 0, err = 0, fermo = false; const P = h("p", "sx-cerca"); corpo.append(P); const agg = () => { P.innerHTML = `<small>${Math.min(k + 1, n)} di ${n}</small><span>Tocca la casa</span><b>${nome(q[k])}</b>`; dici("Tocca la casa " + nome(q[k])); };
        nuova({ attiva: true, tocca: i => { if (fermo || k >= n) return; if (i === q[k]) { T.evidenzia({ v: [i] }); k++; di("Giusto.", "ok"); if (k === n) { T.attiva(false); P.remove(); return vinto(err ? `Hai trovato tutte le ${n} case con ${err === 1 ? "un errore" : err + " errori"}. Riprova e cerca di farne di meno.` : `Hai trovato tutte le ${n} case senza errori.`); } fermo = true; setTimeout(() => { fermo = false; T.evidenzia({}); agg(); }, 450); } else { err++; T.evidenzia({ r: [i] }); di(`Questa è <b>${nome(i)}</b>.`, "no"); } } }); agg(); bott(IC.rifai, "Ricomincia con altre case", riparti);
      },
      /* cattura tutti i pezzi con il minor numero di mosse; quelli avversari restano fermi */
      caccia() {
        let n = 0; const L = h("p", "sx-conta"); corpo.append(L); const w = c.colore !== "b", agg = () => { const r = T.s.b.filter(p => p && bianco(p) !== w).length; L.innerHTML = `Mosse <b>${n}</b> · da catturare <b>${r}</b> · obiettivo <b>${c.min}</b>`; return r; };
        nuova({ attiva: true, colore: w ? "w" : "b", mosse: (s, i) => R.mosse(Object.assign({}, s, { t: w ? "w" : "b", ep: -1 }), i).filter(m => !m.pr || m.pr === "q"), gioca: (m, secco) => {
          const d = R.applica(Object.assign({}, T.s, { t: w ? "w" : "b", ep: -1 }), m); d.t = w ? "w" : "b"; d.ep = -1; if (c.vigila && R.attaccata(d.b, m.a, !w)) { const s0 = T.s; T.pos(d, m, secco); T.evidenzia({ w: [m.a] }); T.attiva(false); di(`In <b>${nome(m.a)}</b> il tuo pezzo verrebbe catturato. Scegli un'altra casa.`, "no"); setTimeout(() => { T.pos(s0); T.evidenzia({}); T.attiva(true); T.mie(); }, 1100); return; }
          n++; T.pos(d, m, secco); T.evidenzia({ u: [m.da, m.a] }); const r = agg(); di("");
          if (!r) { T.attiva(false); T.mie(); return n <= c.min ? vinto(`Tutti catturati in ${n} mosse, il numero minimo. ${c.si || ""}`) : (di(`Tutti catturati in ${n} mosse. Si può fare in ${c.min}. Ricomincia e cerca una strada più breve.`, "info")); }
          if (!R.mosse(Object.assign({}, d, { ep: -1 })).length) di("Il pezzo non ha più mosse. Ricomincia.", "no"); } }); agg(); bott(IC.rifai, "Ricomincia", riparti);
      },
      /* gioca le mosse scritte in notazione */
      segui() {
        let k = 0; const S0 = R.leggi(c.fen), N = []; let s = S0; const ini = S0.t === "w" ? 0 : 1; c.mosse.forEach(u => { const m = R.daUci(s, u); N.push(R.san(s, m)); s = R.applica(s, m); });
        const L = h("p", "sx-segui"); corpo.append(L); const agg = () => { L.innerHTML = N.map((x, i) => `${(i + ini) % 2 && i ? "" : `<small>${1 + ((i + ini) >> 1)}.</small>`}<span class="${i < k ? "fatta" : i === k ? "ora" : ""}">${x}</span>`).join(" "); };
        nuova({ attiva: true, colore: "wb", mosse: (q, i) => (bianco(q.b[i]) ? "w" : "b") === q.t ? R.mosse(q, i) : [], gioca: (m, secco) => { const s0 = T.s, u = R.uci(m), d = R.applica(s0, m), sc = R.san(s0, m);
          if (u === c.mosse[k]) { T.pos(d, m, secco); mostra(d, { v: [m.da, m.a] }); k++; agg(); if (k === N.length) { T.attiva(false); T.mie(); return vinto(c.si); } return di(`<b>${sc}</b>, giusto. ${(c.note || {})[k] || ""}`, "ok"); }
          T.pos(d, m, secco); mostra(d, { w: [m.da, m.a] }); T.attiva(false); di(`Hai giocato <b>${sc}</b>. Bisogna giocare <b>${N[k]}</b>.`, "no"); setTimeout(() => { T.pos(s0); mostra(s0, {}); T.attiva(true); T.mie(); }, 1200); } }); agg(); bott(IC.rifai, "Ricomincia", riparti);
      },
      scelta() {
        if (c.fen !== undefined) nuova({}); const G = [].concat(c.sol), O = h("div", "sx-opz"); corpo.append(O); let fine = false;
        c.o.forEach((x, i) => { const b = h("button", "", `<span>${"ABCDE"[i]}</span><span>${x}</span>`); b.type = "button"; b.onclick = () => { if (fine) return; const ok = G.includes(i); b.classList.add(ok ? "ok" : "no"); if (ok) { fine = true; if (T && c.dopo) T.evidenzia(c.dopo); vinto((c.per && c.per[i]) || c.si); } else { b.disabled = true; di((c.per && c.per[i]) || c.altro || "Non è la risposta giusta. Riprova.", "no"); } }; O.append(b); });
        if (c.prima) conPrima(() => T.attiva(false));
      },
      vf() {
        const O = h("ol", "sx-vf"); corpo.append(O); let n = 0, giu = 0;
        c.v.forEach(([t, v, per]) => { const li = h("li", "", `<div><span>${t}</span><span class="sx-vfb"><button type="button" aria-label="Vero">V</button><button type="button" aria-label="Falso">F</button></span></div>`), [a, b] = li.querySelectorAll("button");
          [a, b].forEach((x, i) => x.onclick = () => { const ok = (i === 0) === !!v; a.disabled = b.disabled = true; x.classList.add(ok ? "ok" : "no"); li.append(h("p", ok ? "ok" : "no", `${ok ? "Giusto." : "No, è " + (v ? "vero." : "falso.")} ${per}`)); dici(li.lastChild.textContent); n++; if (ok) giu++; if (n === c.v.length) giu === n ? vinto(`Tutte giuste, ${giu} su ${n}.`) : di(`Risposte giuste ${giu} su ${n}. Rileggi le spiegazioni e riprova.`, "info"); }); O.append(li); }); bott(IC.rifai, "Ricomincia", riparti);
      },
      /* problema con più mosse: l'avversario risponde da solo (linea = mosse UCI della soluzione, la prima è di chi risolve) */
      problema() {
        const V = c.linea; let k = 0, errori = 0; const chiudi = t => { T.attiva(false); T.mie(); T.descrivi(); vinto(c.si ? `${t} ${c.si}` : t); if (c.esito) c.esito(!errori); };
        const prossima = () => { const s = T.s, m = R.daUci(s, V[k]); T.attiva(false); setTimeout(() => { const d = R.applica(s, m); k++; T.pos(d, m); mostra(d, { u: [m.da, m.a] }); T.attiva(true); T.mie(); T.descrivi(); di("Giusto. Adesso continua.", "ok"); }, 600); };
        nuova({ attiva: true, colore: (R.leggi(c.fen).t === "w") === !!c.prima ? "b" : "w", mosse: (s, i) => (bianco(s.b[i]) ? "w" : "b") === s.t ? R.mosse(s, i) : [], gioca: (m, secco) => {
          const s0 = T.s, d = R.applica(s0, m), matto = R.sottoScacco(d) && !R.mosse(d).length, ok = R.uci(m) === V[k] || matto, sc = R.san(s0, m); T.pos(d, m, secco); mostra(d, { [ok ? "v" : "w"]: [m.da, m.a] });
          if (ok) { k++; if (matto || k >= V.length) return chiudi(`<b>${sc}</b>. ${matto ? "Scacco matto." : "Problema risolto."}${errori ? "" : " Al primo tentativo."}`); return prossima(); }
          if (!errori++ && c.sbaglio) c.sbaglio(); T.attiva(false); di((k === 0 && (c.no || {})[R.uci(m)]) ? `<b>${sc}</b>. ${c.no[R.uci(m)]}` : `<b>${sc}</b> non è la mossa migliore. Riprova.`, "no"); setTimeout(() => { T.pos(s0); mostra(s0, {}); T.attiva(true); T.mie(); T.descrivi(); }, 900); } });
        conPrima(() => { T.mie(); chiMuove(); di("Trova la mossa migliore.", "info"); });
        bott("", "Aiuto", () => { if (!T.on) return; if (!errori++ && c.sbaglio) c.sbaglio(); const i = idx(V[k]); T.evidenzia({ b: [i], k: R.sottoScacco(T.s) ? [T.s.b.indexOf(T.s.t === "w" ? "K" : "k")] : [] }); di("Muove il pezzo evidenziato.", "info"); }, true);
        bott("", "Soluzione", () => { if (!T.on) return; if (!errori++ && c.sbaglio) c.sbaglio(); T.attiva(false); const passo = () => { const s = T.s, m = R.daUci(s, V[k]); if (!m) return; const sc = R.san(s, m), d = R.applica(s, m); T.pos(d, m); mostra(d, { v: [m.da, m.a] }); k++; di(`Soluzione, <b>${sc}</b>`, "info"); if (k < V.length) setTimeout(passo, 1000); else if (c.esito) c.esito(false); }; passo(); }, true);
      },
      /* una serie di problemi uno dopo l'altro */
      serie() {
        let k = 0; const Q = c.q, P = h("div", "sx-serie"), testa = h("p", "sx-prog"), av = h("div", "sx-barra"); box.innerHTML = ""; box.append(testa, P, av);
        const vai = () => { const f = fatti(), v = Q.filter(q => f[q.id]).length; testa.innerHTML = `<b>Problema ${k + 1} di ${Q.length}</b><span>${v === 1 ? "1 risolto" : v + " risolti"}</span>`; crea(P, Object.assign({ m: "muovi" }, c.comune, Q[k], { poiFatto: () => { bS.classList.add("pieno"); const g = fatti(), z = Q.filter(q => g[q.id]).length; testa.lastChild.textContent = z === 1 ? "1 risolto" : z + " risolti"; if (z === Q.length) { g[c.id] = 1; mem.scrivi("scacchi-fatti", g); timbro(); } } })); bP.disabled = !k; bS.disabled = k === Q.length - 1; bS.classList.remove("pieno"); };
        const b = (t, f) => { const x = h("button", "sx-bt", t); x.type = "button"; x.onclick = f; av.append(x); return x; }; const bP = b(IC.prec + "<span>Precedente</span>", () => { k--; vai(); }), bS = b("<span>Successivo</span>" + IC.succ, () => { k++; vai(); });
        const f0 = fatti(), primo = Q.findIndex(q => !f0[q.id]); if (primo > 0) k = primo; vai();
      }
    };
    lato.append(bar); MODI[c.m](); if (c.m === "serie") return timbro();
    if (c.fen !== undefined && c.m !== "ferma") { if (c.m !== "casa") bott(IC.gira, "Gira la scacchiera", () => T.capovolgi()); bott(IC.stile, "Aspetto della scacchiera e dei pezzi", aspetto); }
    if (!bar.children.length) bar.remove(); timbro();
  }

  function attiva(radice) {
    radice.querySelectorAll(".sx[data-sx]").forEach(b => { if (b.dataset.pronto) return; b.dataset.pronto = "1"; crea(b, JSON.parse(b.dataset.sx)); });
  }
  window.SCACCHI = { attiva, crea, aspetto, regole: R, Tavola, mem, icone: IC, base, dici };
})();
