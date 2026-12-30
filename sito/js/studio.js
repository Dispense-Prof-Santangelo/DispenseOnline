/* STUDIO: ricerca negli argomenti, «Riprendi da dove eri», esercizi fatti (30/12/2026)
   Tutto resta nel browser di chi legge (localStorage «studio» e «studio-fatti»), niente esce dal dispositivo.
   app.js chiama STUDIO.avvia(strumenti) una volta e STUDIO.dopo() ogni volta che ha disegnato una pagina.
   I dati della ricerca sono in js/cerca-dati.js, generato da strumenti/alleggerisci.js, e si scaricano alla prima ricerca. */
window.STUDIO = (function () {
  let A = null, meta = null;                                    // strumenti di app.js; punto da raggiungere dopo il cambio di pagina
  const leggi = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const scrivi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const pulito = t => String(t || "").replace(/<[^>]+>/g, "").replace(/&nbsp;|&emsp;|&ensp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();
  const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const qui = () => decodeURIComponent(location.hash.slice(1) || "home");
  const capDi = h => { const m = h.match(/^(?:([a-z-]+)\/)?((?:cap|s|g|f[a-z]?|sc)\d+)(-esercizi)?$/); return m && { perc: m[1] || null, id: m[2], es: !!m[3] }; };
  const studente = () => { const c = A.contesto(), h = qui(); return /^(studenti|pon)\b/.test(h) || !!(c && c[0] && c[0][0] === "Studenti" && !/^(home|docenti)/.test(h)); };
  const visibile = id => !studente() || A.revisionata(id);

  /* ---------- raggiungere un punto della pagina appena aperta ---------- */
  const norm = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const piatto = t => norm(t).replace(/[^a-z0-9α-ω]+/g, "");
  function raggiungi() {
    if (!meta) return; const m = meta; meta = null;
    const va = evid => {
      const sez = document.getElementById(m.sez); if (!sez) return;
      const h = m.tit && [...sez.querySelectorAll("h3")].find(x => piatto(x.textContent) === piatto(m.tit)), t = h || sez;
      const y = t.getBoundingClientRect().top + scrollY - document.getElementById("barra").offsetHeight - 14;
      scrollTo({ top: Math.max(0, y), behavior: "instant" });
      if (evid && m.evid) { const e = h || sez.querySelector("h2"); if (e) { e.classList.add("st-trovato"); setTimeout(() => e.classList.remove("st-trovato"), 2600); } }
    };
    va(true); let fermo = false;                                // le figure si sistemano poco dopo: si riallinea, se chi legge non ha già mosso la pagina
    ["wheel", "touchstart", "keydown", "mousedown"].forEach(k => addEventListener(k, () => { fermo = true; }, { once: true, passive: true }));
    [300, 900].forEach(ms => setTimeout(() => { if (!fermo) va(); }, ms));
  }
  function apri(href, dove) { meta = dove; if (location.hash === href) raggiungi(); else location.hash = href; }

  /* ---------- riprendi da dove eri ---------- */
  let visto = null, attesa = null;
  function segna() {
    const c = capDi(qui()); if (!c || !visto) return;
    const s = [...A.app.querySelectorAll("section.paragrafo[id]")].filter(x => x.getBoundingClientRect().top < innerHeight * 0.4).pop();
    const ctx = A.contesto();
    scrivi("studio", { h: "#" + qui(), id: c.id, es: c.es, sez: s ? s.id : "", par: s ? titoloSez(s) : "", num: visto.num, tit: visto.tit, ctx: ctx && { v: ctx.slice(), num: ctx.num || null, esami: !!ctx.esami } });
  }
  function titoloSez(s) { const n = s.querySelector("h2 .num"), t = s.querySelector("h2 .tit") || s.querySelector("h2"); if (!t) return ""; const k = n ? n.textContent.trim() : ""; return (/^\d/.test(k) ? "Paragrafo " + k + ", " : "") + t.textContent.replace(/^✦\s*/, "").trim(); }
  addEventListener("scroll", () => { if (visto && !attesa) attesa = setTimeout(() => { attesa = null; segna(); }, 700); }, { passive: true });
  function riprendi() {
    const h = qui(), u = leggi("studio", null); if (!u || !u.h || !/^(home|docenti|studenti)$/.test(h) || (h === "studenti" && !A.revisionata(u.id))) return;
    const dopo = A.app.querySelector(h === "home" ? ".ingressi" : ".sottotitolo"); if (!dopo) return;
    const d = document.createElement("div"); d.className = "st-riprendi";
    d.innerHTML = `<a href="${esc(u.h)}"><span class="st-et">Riprendi da dove eri</span><b>${esc(A.disciplina(A.discDi(u.id)).nome)}, capitolo ${esc(String(u.num))}. ${esc(u.tit)}</b><small>${u.es ? "Esercizi" : "Teoria"}${u.par ? " · " + esc(u.par) : ""}</small></a><button type="button" aria-label="Togli questo segnalibro" title="Togli">✕</button>`;
    d.querySelector("a").addEventListener("click", e => { e.preventDefault(); if (u.ctx) { const c = u.ctx.v; c.num = u.ctx.num; c.esami = u.ctx.esami; A.contesto(c); } apri(u.h, u.sez ? { sez: u.sez } : null); });
    d.querySelector("button").addEventListener("click", () => { try { localStorage.removeItem("studio"); } catch (e) {} d.remove(); });
    dopo.after(d);
  }

  /* ---------- esercizi fatti (non in Scacchi, che ha già il suo elenco) ---------- */
  const impronta = t => { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); };
  const SPUNTA = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const barraFatti = (n, tot) => `<span class="st-filo" aria-hidden="true"><i style="width:${Math.round(100 * n / tot)}%"></i></span><span>${n} di ${tot} esercizi fatti</span>`;
  function fatti(id) {
    const es = [...A.app.querySelectorAll(".esercizio")], F = leggi("studio-fatti", {}), mio = new Set(F[id] || []), usate = {}, veri = new Set(); if (!es.length) return;
    const conto = document.createElement("div"); conto.className = "st-conto"; conto.setAttribute("role", "status");
    const mostra = () => { conto.innerHTML = barraFatti(veri.size, es.length); conto.hidden = !veri.size; };
    es.forEach(e => {
      const t = k => [...e.querySelectorAll(k)].map(x => x.textContent).join("|");
      let c = impronta((t(".testo") + t(".voci,.opzioni,.associa,.es-tito")).replace(/\s+/g, "")); if (usate[c]) c += "-" + (++usate[c]); else usate[c] = 1;   // la spunta segue il testo dell'esercizio, non il numero
      const b = document.createElement("button"), nr = e.querySelector(".nr"), n = nr.querySelector("span").textContent; b.type = "button"; b.className = "st-fatto";
      const imposta = on => { on ? veri.add(c) : veri.delete(c); e.classList.toggle("st-si", on); b.setAttribute("aria-pressed", on); b.title = on ? "Togli il segno" : "Segna come fatto"; };
      b.innerHTML = `<i>${SPUNTA}</i><small>Fatto</small>`; b.setAttribute("aria-label", "Esercizio " + n + " fatto"); imposta(mio.has(c));
      b.addEventListener("click", () => { imposta(!veri.has(c)); const G = leggi("studio-fatti", {}); if (veri.size) G[id] = [...veri]; else delete G[id]; scrivi("studio-fatti", G); mostra(); });
      nr.appendChild(b);
    });
    const b = A.app.querySelector(".barra-esercizi"); if (b) b.after(conto); mostra();
  }
  function elenco() {                                           // negli elenchi dei capitoli: quanti esercizi hai già fatto
    const F = leggi("studio-fatti", {});
    A.app.querySelectorAll(".capitolo-riga .b-teoria").forEach(a => {
      const c = capDi((a.getAttribute("href") || "").slice(1)), I = c && window.INDICE && INDICE.cap[c.id]; if (!I || !I.es || !(F[c.id] || []).length) return;
      const p = document.createElement("p"); p.className = "st-conto"; p.innerHTML = barraFatti(Math.min(F[c.id].length, I.es), I.es);
      a.closest(".capitolo-riga").children[1].appendChild(p);
    });
  }

  /* ---------- ricerca ---------- */
  const VUOTE = new Set("il lo la i gli le l un uno una di del dello della dei degli delle d a al allo alla ai agli alle da dal dallo dalla dai dagli dalle in nel nello nella nei negli nelle su sul sullo sulla sui sugli sulle con per tra fra e ed o che si come cosa cos".split(" "));
  const parole = t => norm(t).replace(/[^a-z0-9α-ω]+/g, " ").split(" ").filter(Boolean);
  const radice = w => w.length > 4 ? w.replace(/(?:[aeio]|h[ei]|i[aeo])$/, "") : w;     // «equazione» trova anche «equazioni»
  let VOCI = null, dati = null, dlg = null, filtro = "";
  function prepara() {
    if (dati) return dati;
    return dati = new Promise((ok, no) => {
      const s = document.createElement("script"); s.src = (window.INDICE || {}).cerca || "js/cerca-dati.js"; s.onload = ok; s.onerror = no; document.head.appendChild(s);
    }).then(() => {
      VOCI = [];
      window.CERCA.forEach(([id, num, anno, tit, pars]) => { const disc = A.discDi(id), pt = parole(tit);
        pars.forEach(([pid, n, t, pezzi]) => { const pp = parole(t); pezzi.forEach(([h, termini], k) => VOCI.push({ id, num, anno, tit, disc, pid, n, t, h, termini, pt, pp, ph: parole(h), px: termini.map(parole), primo: !k })); }); });
    }).catch(e => { dati = null; throw e; });
  }
  function cerca(q) {
    const w = parole(q).filter((x, i, a) => a.length === 1 || !VUOTE.has(x)); if (!w.length) return [];
    const r = w.map(radice), frase = parole(q).join(" "), sta = (l, x) => l.some(y => y.startsWith(x)), esatta = (l, i) => l.includes(w[i]) ? 1.25 : 1;
    const out = [];
    for (const v of VOCI) {
      if (filtro && v.disc !== filtro || !visibile(v.id)) continue;
      let p = 0, tutte = true, dove = null, propri = 0;
      r.forEach((x, i) => {
        let q = 0;
        if (sta(v.ph, x)) { q = 9 * esatta(v.ph, i); propri++; }
        const k = v.px.findIndex(l => sta(l, x)); if (k >= 0) { if (q < 6) { q = 6 * esatta(v.px[k], i); propri++; } if (!dove || v.px[k].filter(y => r.some(z => y.startsWith(z))).length > parole(dove).filter(y => r.some(z => y.startsWith(z))).length) dove = v.termini[k]; }
        if (sta(v.pp, x)) { if (v.primo) propri++; q = Math.max(q, v.primo ? 10 * esatta(v.pp, i) : 3); }
        if (sta(v.pt, x)) { q = Math.max(q, 2); if (v.primo && v.n === 1) { propri++; q = Math.max(q, 7); } }
        if (!q) tutte = false; p += q;
      });
      if (!tutte || !propri) continue;
      if (v.pp.join(" ").includes(frase) && v.primo) p += 8; else if (v.ph.join(" ").includes(frase)) p += 8; else if (v.px.some(l => l.join(" ").includes(frase))) p += 6;
      if (w.length > 1 && v.pt.join(" ").includes(frase)) p += v.primo && v.n === 1 ? 9 : 5;
      out.push({ v, p: p - Math.min(3, (v.h ? v.ph.length : v.pp.length) * 0.25), dove });
    }
    const gia = new Set();
    return out.sort((a, b) => b.p - a.p).filter(({ v }) => { const k = v.id + v.pid + v.h; return gia.has(k) ? false : gia.add(k); }).slice(0, 40);
  }
  function evidenzia(t, q) {
    const r = parole(q).filter((x, i, a) => a.length === 1 || !VUOTE.has(x)).map(radice); if (!r.length) return esc(t);
    return t.split(/([^A-Za-zÀ-ÿα-ω0-9]+)/).map(z => r.some(x => norm(z).startsWith(x)) ? `<mark>${esc(z)}</mark>` : esc(z)).join("");
  }
  const LENTE = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>';
  function finestra() {
    dlg = document.createElement("dialog"); dlg.className = "st-cerca"; dlg.setAttribute("aria-label", "Cerca negli argomenti");
    dlg.innerHTML = `<div class="st-testa">${LENTE}<input type="search" placeholder="Cerca un argomento" aria-label="Cerca un argomento" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"><button type="button" class="st-chiudi">Chiudi</button></div><div class="st-filtri" role="group" aria-label="Disciplina"></div><p class="st-stato" role="status"></p><ol class="st-esiti"></ol>`;
    document.body.appendChild(dlg);
    const inp = dlg.querySelector("input"), st = dlg.querySelector(".st-stato"), ol = dlg.querySelector(".st-esiti"), fil = dlg.querySelector(".st-filtri"); let att = null;
    const discipline = () => A.S.discipline.filter(d => !VOCI || VOCI.some(v => v.disc === d.id && visibile(v.id)));
    const filtri = () => { const l = discipline(); if (!l.some(d => d.id === filtro)) filtro = ""; fil.hidden = l.length < 2; fil.innerHTML = [{ id: "", nome: "Tutte" }].concat(l).map(d => `<button type="button" data-d="${d.id}" aria-pressed="${filtro === d.id}">${d.nome}</button>`).join(""); };
    const mostra = () => {
      const q = inp.value.trim(); ol.innerHTML = ""; if (!VOCI) return;
      if (!VOCI.some(v => visibile(v.id))) { st.textContent = "Per ora non ci sono capitoli pubblicati."; return; }
      if (q.length < 2) { st.textContent = "Scrivi un argomento, per esempio «teorema di Pitagora» o «densità»."; return; }
      const R = cerca(q); st.textContent = R.length ? (R.length === 40 ? "I primi 40 risultati" : R.length === 1 ? "1 risultato" : R.length + " risultati") : "Nessun argomento trovato. Prova con una parola sola o con un sinonimo.";
      const ctx = A.contesto(), pn = ctx && ctx.num;
      ol.innerHTML = R.map(({ v, dove }, i) => {
        const T = pn && A.tabellaNumeri(pn, v.disc)[v.id], num = T ? T.n : v.num, d = A.disciplina(v.disc);
        const tit = v.h || v.t, extra = dove && piatto(dove) !== piatto(tit) ? dove : "";
        return `<li><a href="${A.linkCap(v.id, T ? pn : null)}" data-i="${i}"><b>${evidenzia(tit, q)}</b>${extra ? `<span class="st-extra">${evidenzia(extra, q)}</span>` : ""}<small>${d.nome}${v.anno && !d.pon ? ", " + (T ? T.anno : v.anno) + "° anno" : ""} · Capitolo ${num}, ${esc(v.tit)}${v.h ? ` · Paragrafo ${v.n}, ${esc(v.t)}` : ` · Paragrafo ${v.n}`}${!studente() && !A.revisionata(v.id) ? " · in revisione" : ""}</small></a></li>`; }).join("");
      ol.querySelectorAll("a").forEach(a => a.addEventListener("click", e => { if (e.ctrlKey || e.metaKey) return; e.preventDefault(); const { v } = R[+a.dataset.i]; dlg.close(); apri(a.getAttribute("href"), { sez: v.pid, tit: v.h, evid: true }); }));
    };
    inp.addEventListener("input", () => { clearTimeout(att); att = setTimeout(mostra, 110); });
    inp.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); clearTimeout(att); mostra(); const a = ol.querySelector("a"); if (a) a.focus(); inp.blur(); } });
    fil.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; filtro = b.dataset.d; filtri(); mostra(); });
    dlg.querySelector(".st-chiudi").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
    dlg.apriti = () => {
      dlg.showModal(); inp.select(); inp.focus(); fil.hidden = true; st.textContent = "Preparo la ricerca…";
      prepara().then(() => { filtri(); mostra(); }, () => { st.textContent = "Non riesco a caricare la ricerca. Controlla la connessione e riprova."; });
    };
  }
  function apriCerca() { if (!dlg) finestra(); if (!dlg.open) dlg.apriti(); }

  return {
    avvia(strumenti) {
      A = strumenti;
      const b = document.createElement("button"); b.type = "button"; b.className = "st-lente"; b.innerHTML = LENTE; b.title = "Cerca un argomento"; b.setAttribute("aria-label", "Cerca un argomento"); b.setAttribute("aria-haspopup", "dialog");
      b.addEventListener("click", apriCerca); document.body.appendChild(b); document.body.classList.add("con-lente");
      document.addEventListener("keydown", e => { if (e.key === "/" && !e.ctrlKey && !e.metaKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && !e.target.isContentEditable) { e.preventDefault(); apriCerca(); } });
      document.addEventListener("click", e => {                 // Note sulle dispense, voce «Privacy e cookie»
        const x = e.target.closest("[data-cancella-studio]"); if (!x) return;
        try { localStorage.removeItem("studio"); localStorage.removeItem("studio-fatti"); } catch (err) {} x.disabled = true; x.textContent = "Cancellati ✓";
      });
    },
    dopo() {
      visto = null; const h = qui(), c = capDi(h), k = c && A.app.querySelector(".capitolo .testata-capitolo") && A.app.querySelector(".testata-capitolo");
      if (k) {
        visto = { num: k.querySelector(".grande").textContent.trim(), tit: pulito(k.querySelector("h1").innerHTML) };
        if (c.es && !/^sc\d/.test(c.id)) fatti(c.id);
        raggiungi(); setTimeout(() => { if (qui() === h) segna(); }, 1500);
      } else if (!c) { riprendi(); elenco(); }
      const g = h.match(/^(?:docenti\/([a-z]+)|studenti\/[^/]+\/\d\/([a-z]+))/); if (!c && window.CARICA && CARICA.anticipa) setTimeout(() => CARICA.anticipa(g ? g[1] || g[2] : "fisica"), g ? 800 : 2500);     // mentre si sceglie, arrivano i file comuni ai capitoli
    }
  };
})();
