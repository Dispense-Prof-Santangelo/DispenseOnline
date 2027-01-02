/* =====================================================================
   NAVIGAZIONE DEL SITO (non serve modificarlo per aggiungere contenuti)
   Pagine: #home · #anni · #anno-1 · #cap1 (teoria) · #cap1-esercizi
   ===================================================================== */
(function () {
  const app = document.getElementById("app");
  const barra = document.getElementById("barra");
  const briciole = document.getElementById("briciole");
  const L = window.LIBRO;

  const ICONA_LENTE = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/><path d="M8 10.5a2.5 2.5 0 0 1 2.5-2.5" stroke-width="1.8"/></svg>';
  const ICONA_MATITA = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>';
  const ICONA_PDF = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0-5-5m5 5 5-5"/><path d="M4 19h16"/></svg>';

  /* ---------- riquadri espandibili ---------- */
  function riquadro(tipo, titolo, corpo, classe, icona) {
    return `<div class="riquadro ${classe || ""}">
      <button class="riquadro-testa" aria-expanded="false">
        <span class="icona-tonda">${icona}</span>
        <span class="riquadro-titoli"><span class="riquadro-tipo">${tipo}</span><span class="riquadro-titolo">${titolo}</span></span>
        <span class="riquadro-freccia">Apri</span>
      </button>
      <div class="riquadro-corpo"><div><div>${corpo}</div></div></div></div>`;
  }
  /* «Prima del come… perché?» come tendina chiusa, come le curiosità (docente, 22/12/2026); nei PDF resta tutto aperto */
  function tendinaStoria(radice) {
    radice.querySelectorAll(".paragrafo.storia").forEach(s => {
      const h = s.querySelector("h2"); if (h) h.remove();
      s.innerHTML = riquadro("Introduzione", "Prima del come… perché?", s.innerHTML, "tenda-storia", "<b>✦</b>");
      s.querySelector(".riquadro-titolo").setAttribute("role", "heading");
      s.querySelector(".riquadro-titolo").setAttribute("aria-level", "2");
    });
  }
  function attivaRiquadri(radice, aperti) {
    const ILL = window.ILLUSTRAZIONI || {};
    radice.querySelectorAll(".fig-testo[data-img]").forEach(f => { if (ILL[f.dataset.img]) f.insertAdjacentHTML("afterbegin", ILL[f.dataset.img]); });
    radice.querySelectorAll(".curiosita").forEach(d => {
      const w = document.createElement("div");
      const img = d.dataset.img && ILL[d.dataset.img] ? `<div class="illustrazione">${ILL[d.dataset.img]}</div>` : "";
      w.innerHTML = riquadro("Curiosità", d.dataset.titolo, img + d.innerHTML, "", ICONA_LENTE);
      d.replaceWith(w.firstElementChild);
    });
    radice.querySelectorAll(".riquadro").forEach(r => {
      const b = r.querySelector(".riquadro-testa"), f = r.querySelector(".riquadro-freccia");
      const imposta = on => { r.classList.toggle("aperto", on); b.setAttribute("aria-expanded", on); f.textContent = on ? "Chiudi" : "Apri"; };
      if (aperti) imposta(true);
      b.addEventListener("click", () => imposta(!r.classList.contains("aperto")));
    });
  }
  function attivaAnimazioni(radice, stampa) {
    radice.querySelectorAll(".anim[data-anim]").forEach(d => {
      const f = window.ANIM[d.dataset.anim]; if (!f) return;
      d.innerHTML = `<div class="anim-titolo"><span class="pallino"></span>${d.dataset.titolo || ""}</div>`;
      f(d, !!stampa);
    });
  }

  /* ---------- download dei PDF ---------- */
  function avviso(t) { const a = document.getElementById("avviso"); a.textContent = t; a.classList.add("su"); setTimeout(() => a.classList.remove("su"), 3200); }
  async function scarica(url, nome) {
    let dl = null;
    if (window.claude && window.claude.use) { try { dl = await window.claude.use("downloads"); } catch (e) { dl = null; } }
    if (dl) {
      try { const blob = await (await fetch(url)).blob(); await dl.save({ filename: nome, data: blob }); avviso("PDF salvato ✓"); }
      catch (e) { if (!e || e.code !== "declined") avviso("Download non riuscito: riprova."); }
      return;
    }
    const a = document.createElement("a"); a.href = url; a.download = nome; document.body.appendChild(a); a.click(); a.remove();
  }
  /* sul cellulare l'indice del capitolo si apre e chiude toccando il titolo */
  document.addEventListener("click", e => {
    const t = e.target.closest(".indice-laterale h4");
    if (t) t.parentElement.classList.toggle("aperto");
    const l = e.target.closest(".indice-laterale [data-vai]");
    if (l && window.innerWidth <= 860) l.closest(".indice-laterale").classList.remove("aperto");
  });
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-pdf]"); if (!b) return;
    e.preventDefault(); scarica(b.dataset.pdf, b.dataset.nome);
  });

  /* ---------- briciole di pane ---------- */
  /* schede Teoria / Esercizi nella barra (tema moderno) */
  const schedeBarra = document.createElement("nav");
  schedeBarra.className = "schede"; schedeBarra.setAttribute("aria-label", "Sezione del capitolo"); schedeBarra.hidden = true;
  barra.appendChild(schedeBarra);
  function schede(cap, es) {
    schedeBarra.hidden = false;
    schedeBarra.innerHTML = `<a href="${linkCap(cap.id)}"${es ? "" : ' aria-current="page"'}>Teoria</a><a class="es" href="${linkCap(cap.id)}-esercizi"${es ? ' aria-current="page"' : ""}>Esercizi</a>`;
  }
  /* barra in basso sul cellulare: paragrafo precedente, indice, paragrafo successivo */
  function navBasso(es) {
    const nav = document.createElement("nav");
    nav.className = "nav-basso"; nav.setAttribute("aria-label", "Navigazione del capitolo");
    nav.innerHTML = `<button type="button" class="nb-prec" aria-label="Paragrafo precedente"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button>
      <button type="button" class="nb-indice" aria-expanded="false"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg><span>${es ? "Gruppi di esercizi" : "Indice"}</span></button>
      <button type="button" class="nb-succ" aria-label="Paragrafo successivo"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button>`;
    app.appendChild(nav);
    const ind = app.querySelector(".indice-laterale"), bI = nav.querySelector(".nb-indice");
    const sezioni = () => [...app.querySelectorAll("section.paragrafo[id]:not(.seguito)")];
    const attuale = () => { const s = sezioni(); let k = 0; s.forEach((x, i) => { if (x.getBoundingClientRect().top < 130) k = i; }); return k; };
    const vai = d => { const s = sezioni(); const k = Math.max(0, Math.min(s.length - 1, attuale() + d)); s[k].scrollIntoView({ behavior: "smooth" }); };
    nav.querySelector(".nb-prec").addEventListener("click", () => vai(-1));
    nav.querySelector(".nb-succ").addEventListener("click", () => vai(1));
    const apri = on => { ind.classList.toggle("aperto", on); bI.setAttribute("aria-expanded", on); };
    bI.addEventListener("click", () => apri(!ind.classList.contains("aperto")));
    ind.addEventListener("click", e => { if (e.target.closest("a") && innerWidth <= 860) apri(false); });
  }
  function imposta(voci) {
    barra.classList.remove("nascosta"); schedeBarra.hidden = true;
    voci = [["Inizio", "#home"]].concat(voci);
    briciole.innerHTML = voci.map((v, i) => i < voci.length - 1 ? `<a href="${v[1]}">${v[0]}</a><span class="sep">›</span>` : `<b>${v[0]}</b>`).join("");
  }

  /* simboli e formule che salgono lentamente (sfondo animato) */
  function simboliFluttuanti(lista, quanti, base, passo) {
    let sp = "";
    for (let i = 0; i < quanti; i++) {
      const s = lista[(i * 7) % lista.length];
      sp += `<span style="left:${(i * 37) % 96}%;font-size:${base + ((i * 7) % 5) * passo}rem;animation-duration:${14 + (i * 5) % 16}s;animation-delay:-${(i * 3) % 20}s">${s}</span>`;
    }
    return sp;
  }

  /* =====================================================================
     DUE INGRESSI: DOCENTI e STUDENTI (stesse dispense, elenchi diversi)
     Dati in catalogo.js (window.SCUOLA), sfondi in temi.js (window.TEMI).
     ===================================================================== */
  const S = window.SCUOLA, TEMI = window.TEMI;
  let contesto = null; // briciole di pane da mostrare sopra teoria ed esercizi
  const nomeAnno = n => ["", "Primo", "Secondo", "Terzo", "Quarto", "Quinto"][n] + " anno";
  const disciplina = id => S.discipline.find(d => d.id === id);
  /* disciplina di un capitolo, dall'inizio del suo id: f1, fl1, ft1 → fisica; cap1, s1, g1 → matematica (22/12/2026) */
  const discDi = id => (S.discipline.find(d => d.sigla && new RegExp("^" + d.sigla + "[a-z]?\\d").test(id)) || S.discipline[0]).id;
  const altraDisc = (qui, la) => discDi(qui) === discDi(la) ? "" : " di " + S.discipline.find(d => d.id === discDi(la)).nome;   // rimando a un'altra disciplina
  const simboloDi = d => d.simbolo[0] === "@" ? TEMI.icona(d.simbolo.slice(1)) : d.simbolo;
  const previsto = c => typeof c === "string" ? Object.assign({ n: c.replace(/^\D+/, "") }, (S.previsti || {})[c]) : c;   // capitolo non ancora scritto
  const indirizzo = id => S.indirizzi.find(i => i.id === id);
  /* un "percorso" è un indirizzo oppure un'articolazione (es. logistica) */
  function percorso(id) {
    const i = indirizzo(id); if (i) return { id, nome: i.nome, breve: i.breve, tema: i.tema, anni: i.anni, ind: i };
    for (const x of S.indirizzi) for (const a of ((x.articolazioni || {}).scelte || []))
      if (a.id === id) return { id, nome: x.nome + " – " + a.nome, breve: a.nome, tema: a.tema, anni: x.anni, da: x.articolazioni.da, padre: x };
    return null;
  }
  function piano(disc, perc, anno) {
    const P = S.piani[disc] || {}; let p = P[`${perc}-${anno}`], giri = 0;
    while (p && p.usa && giri++ < 10) p = P[p.usa];
    return p || null;
  }
  /* ---------- NUMERAZIONE PROPRIA DI UN PERCORSO (22/12/2026) ----------
     Un indirizzo con «numerazione: true» in catalogo.js (oggi il TRED) numera i capitoli nell'ordine in cui compaiono nei
     suoi anni: 1, 2, 3… · S1, S2… · G1, G2… I capitoli restano gli stessi file: l'indirizzo della pagina è #tred/cap26
     (invece di #cap26) e i rimandi nei testi («capitolo 26») si traducono al volo. Gli altri indirizzi non cambiano. */
  let percNum = null;                                   // percorso con numerazione propria della pagina aperta
  const TAB_NUM = {}, CAP_NUM = {};
  const haNumeri = perc => { const p = percorso(perc); return !!(p && p.ind && p.ind.numerazione); };
  function tabellaNumeri(perc, disc = "matematica") {   // { cap21: { n: "19", anno: 2 }, … }; ogni disciplina ha la sua numerazione
    const ch = perc + "/" + disc; if (TAB_NUM[ch]) return TAB_NUM[ch];
    const t = TAB_NUM[ch] = {}, conta = { S: 0, G: 0, "": 0 };
    for (let a = 1; a <= percorso(perc).anni; a++) ((piano(disc, perc, a) || { parti: [] }).parti).forEach(pt => pt.capitoli.forEach(c => {
      if (typeof c !== "string" || t[c]) return;
      const k = /^[sg]/.test(c) ? c[0].toUpperCase() : "";
      t[c] = { n: k + (++conta[k]), anno: a };
    }));
    return t;
  }
  const numeroCap = (perc, id) => { const t = perc && tabellaNumeri(perc, discDi(id))[id]; return t ? t.n : L.capitoli[id] ? L.capitoli[id].numero : previsto(id).n; };
  const linkCap = (id, perc = percNum) => (perc ? "#" + perc + "/" : "#") + id;
  const RIF_CAP = /\b([Cc]apitol[oi]|[Cc]ap\.)((?:&nbsp;|\s)+)([SG]?\d+\b(?:(?:&nbsp;|\s)*(?:,|e|–|-|o)(?:&nbsp;|\s)*[SG]?\d+\b)*)/g;
  function traduciNumeri(perc, testo, disc = "matematica") {                 // le figure (svg) non si toccano: dal loro contenuto dipende la descrizione
    const sigla = disciplina(disc).sigla || "cap";
    return testo.split(/(<svg[\s\S]*?<\/svg>)/).map((z, i) => i % 2 ? z : z.replace(RIF_CAP, (tutto, parola, sp, num, pos, intero) => {
      /* un capitolo di Fisica cita Matematica scrivendo «capitolo 13 di Matematica»: conta la numerazione di Matematica */
      const mat = disc === "matematica" || /^(?:&nbsp;|\s)+di(?:&nbsp;|\s)+Matematica/.test(intero.slice(pos + tutto.length));
      const t = tabellaNumeri(perc, mat ? "matematica" : disc), nuovo = n => (t[/^[SG]/.test(n) ? n.toLowerCase() : (mat ? "cap" : sigla) + n] || { n }).n;
      if (!/i$/.test(parola)) return parola + sp + num.replace(/^[SG]?\d+/, nuovo);     // «capitolo 11, 2…»: conta solo il primo
      const v = (num.match(/[SG]?\d+/g)).map(nuovo);
      if (!/[–-]/.test(num) && v.every(x => /^\d/.test(x))) v.sort((a, b) => a - b);
      let k = 0; return parola + sp + num.replace(/[SG]?\d+/g, () => v[k++]);
    })).join("");
  }
  function capitoloPer(perc, id) {                      // copia del capitolo con i numeri del percorso
    if (!perc) return L.capitoli[id];
    const ch = perc + "/" + id; if (CAP_NUM[ch] && CAP_NUM[ch].senzaEsercizi === L.capitoli[id].senzaEsercizi) return CAP_NUM[ch];
    const copia = x => typeof x === "string" ? (/[Cc]ap(?:itol|\.)/.test(x) ? traduciNumeri(perc, x, discDi(id)) : x)
      : Array.isArray(x) ? x.map(copia) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, copia(v)])) : x;
    const c = copia(L.capitoli[id]); c.numero = numeroCap(perc, id);
    return CAP_NUM[ch] = c;
  }
  const revisionata = id => S.stato[id] === "revisionata";
  /* capitoli che si scaricano solo quando si aprono (Scacchi: js/scacchi/pronti.js elenca quelli scritti) */
  const daScaricare = id => { const n = /^sc\d+$/.test(id) && +id.slice(2); return n && (window.SCACCHI_PRONTI || []).includes(n) ? n : 0; };
  const pronto = id => typeof id === "string" && (L.capitoli[id] || (daScaricare(id) ? { id, numero: +id.slice(2), titolo: previsto(id).titolo, paragrafi: [] } : undefined));
  function scarica(id) {
    const n = daScaricare(id), v = window.SCACCHI_PRONTI_V || "";
    const uno = f => new Promise((ok, no) => { const s = document.createElement("script"); s.src = `js/scacchi/${f}-sc${n}.js?v=${v}`; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
    if (window.SCACCHI_BLOCCHI) return new Promise((ok, no) => { const s = document.createElement("script"); s.src = `js/scacchi/blocco-${Math.ceil(n / window.SCACCHI_BLOCCHI)}.js?v=${v}`; s.onload = ok; s.onerror = no; document.head.appendChild(s); });   // solo nell'anteprima
    return uno("capitolo").then(() => Promise.all([uno("esercizi"), uno("figure")]));
  }
  function capitoliVisibili(p, studenti) {
    let g = 0; /* numero del capitolo nell'indice: progressivo su tutto il piano (S1 → 12, G1 → 13…) */
    return p.parti.map(pt => ({ titolo: pt.titolo, capitoli: pt.capitoli.map((c, k) => ({ c, k, g: ++g }))
      .filter(x => !studenti || (pronto(x.c) && revisionata(x.c))) })).filter(pt => pt.capitoli.length);
  }
  function contaRevisionati(p) { return p ? p.parti.reduce((s, pt) => s + pt.capitoli.filter(c => pronto(c) && revisionata(c)).length, 0) : 0; }

  /* pulsante grande con segni fluttuanti a tema */
  function bottoneTema(href, titolo, sotto, tema, simbolo) {
    /* sfondi animati dei riquadri di Fisica (pendolo, spazio-tempo, atomo) e di Matematica (la parabola: cono, equazione, integrale) */
    const viva = href.endsWith("/fisica") ? window.FISICA_SFONDO : href.endsWith("/matematica") ? window.MATEMATICA_SFONDO : null;
    if (viva) return `<a class="bottone-tema con-scena con-${tema}" href="${href}" style="--tc:${TEMI.colore(tema)}">${viva.html}<span class="scritta">${titolo}</span><small>${sotto}</small></a>`;
    if (tema === "scacchi" && window.SCACCHI_SFONDO)      // una partita vera che si gioca da sola dietro la scritta
      return `<a class="bottone-tema con-partita" href="${href}" style="--tc:${TEMI.colore(tema)}">${SCACCHI_SFONDO.html}<span class="cp-scritta"><span class="scritta">${titolo}</span><small>${sotto}</small></span></a>`;
    return `<a class="bottone-tema" href="${href}" style="--tc:${TEMI.colore(tema)}">${TEMI.sfondo(tema, 14, false, true)}
      ${simbolo ? `<span class="simbolo">${simbolo}</span>` : ""}<span class="scritta">${titolo}</span><small>${sotto}</small></a>`;
  }
  /* ---------- PASSAGGI fra le pagine dei pulsanti (richiesta del docente, 02/01/2027) ----------
     Stesso sfondo: la scena resta viva e i pulsanti scorrono (avanti: via a sinistra, i nuovi da destra; indietro: il contrario). Sfondo diverso: i pulsanti scorrono allo stesso modo e, sotto, uno sfondo sfuma nell'altro.
     Al clic il pulsante si abbassa e si riempie del suo colore, poi parte per primo. Con «riduci movimento» il cambio è immediato. Nei capitoli niente effetti. */
  const calmo = window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: false }, PULSANTI = ".carta-anno, .bottone-tema";
  const passaggio = { h: null, avanti: true, attivo: false, scorso: 0, scelto: null, chiudi: null };
  function accendi(radice) { [window.FISICA_SFONDO, window.MATEMATICA_SFONDO, window.SCENE, window.TAVOLE, window.SCACCHI_SFONDO].forEach(x => x && x.avvia(radice)); }
  const pezzi = d => [...d.children].flatMap(e => e.matches("h1,.sottotitolo") ? [] : e.matches(".ingressi,.griglia-ingressi,.griglia-anni") ? [...e.children] : [e]);
  function pagina(tema, contenuto) {
    if (passaggio.chiudi) passaggio.chiudi();
    const vecchia = app.querySelector(":scope > .pagina-tema, :scope > .copertina"), anima = passaggio.attivo && vecchia && !calmo.matches && Element.prototype.animate;
    if (anima && vecchia.dataset.tema === tema) return scorri(vecchia, contenuto);
    const s = document.createElement("section"); s.className = "pagina-tema"; s.dataset.tema = tema; s.style.setProperty("--tc", TEMI.colore(tema));
    s.innerHTML = `${TEMI.sfondo(tema, 120, true)}<div class="pagina-tema-dentro">${contenuto}</div>`;
    if (anima) return dissolvi(vecchia, s, () => accendi(s));
    app.replaceChildren(s); accendi(app);
  }
  const interno = s => s.querySelector(":scope > .pagina-tema-dentro, :scope > .copertina-centro");
  /* sfondo diverso: la pagina nuova sta sopra a quella vecchia ed è trasparente; i pulsanti si danno il cambio scorrendo mentre lo sfondo nuovo compare sopra il vecchio */
  function dissolvi(vecchia, nuova, avvia) {
    const y = passaggio.cima; Object.assign(vecchia.style, { position: "fixed", left: 0, right: 0, top: y + "px", zIndex: 0, pointerEvents: "none" }); vecchia.setAttribute("aria-hidden", "true"); vecchia.inert = true;
    const via = interno(vecchia), nuovo = interno(nuova), sf = nuova.querySelector(":scope > .sfondo-tema"); if (via) via.classList.add("scorre"); nuovo.classList.add("scorre"); nuova.style.zIndex = 1;
    [...app.children].forEach(c => { if (c !== vecchia) c.remove(); }); app.append(nuova); avvia();      // la pagina vecchia non si sposta nel documento: altrimenti le sue animazioni ripartirebbero da capo if (window.SCENE && SCENE.ostacoli) SCENE.ostacoli();
    const colore = getComputedStyle(nuova).backgroundColor, suo = sf && !sf.style.background, A = via ? sfila(via, nuovo) : [], sfuma = { duration: 320, delay: 90, easing: "ease-in-out", fill: "both" };
    if (sf) { if (suo) sf.style.background = colore; nuova.style.background = "transparent"; A.push(sf.animate([{ opacity: 0 }, { opacity: 1 }], sfuma)); if (nuova.matches(".copertina")) A.push(nuova.animate([{ opacity: 0 }, { opacity: 1 }], Object.assign({ pseudoElement: "::before" }, sfuma))); }
    termina(A, () => { vecchia.remove(); nuova.style.background = nuova.style.zIndex = ""; if (sf && suo) sf.style.background = ""; });
  }
  function scorri(sez, contenuto) {
    const via = sez.querySelector(":scope > .pagina-tema-dentro"), nuovo = document.createElement("div");
    nuovo.className = "pagina-tema-dentro scorre"; nuovo.innerHTML = contenuto;
    const cs = getComputedStyle(sez); Object.assign(via.style, { position: "absolute", left: cs.paddingLeft, right: cs.paddingRight, top: via.offsetTop - passaggio.scorso + "px", pointerEvents: "none", zIndex: 2 }); via.classList.add("scorre"); via.setAttribute("aria-hidden", "true"); via.inert = true;
    sez.insertBefore(nuovo, via); accendi(nuovo); if (window.SCENE && SCENE.ostacoli) SCENE.ostacoli();      // gli ostacoli della scena si misurano sulle posizioni finali
    termina(sfila(via, nuovo), () => via.remove());
  }
  /* quando tutto è arrivato (o se si cambia ancora pagina) si toglie ciò che è uscito */
  function termina(A, togli) {
    const fine = () => { passaggio.chiudi = null; clearTimeout(tm); A.forEach(a => a.cancel()); togli(); if (window.SCENE && SCENE.ostacoli) SCENE.ostacoli(); }, tm = setTimeout(fine, 1500);
    passaggio.chiudi = fine; Promise.all(A.map(a => a.finished)).then(() => { if (passaggio.chiudi === fine) fine(); }, () => 0);
  }
  /* i pulsanti della pagina vecchia escono da un lato, quelli nuovi entrano dall'altro */
  function sfila(via, nuovo) {
    const verso = passaggio.avanti ? -1 : 1, W = innerWidth, H = innerHeight;
    const A = [], lato = e => { const q = e.getBoundingClientRect(); return { e, x: q.left, y: q.top, w: q.width, vede: q.bottom > 0 && q.top < H && q.width > 0 }; }, fila = (L, v) => L.sort((a, b) => a.y - b.y > 40 ? 1 : b.y - a.y > 40 ? -1 : v < 0 ? a.x - b.x : b.x - a.x);
    const muovi = (e, k, o) => A.push(e.animate(k, Object.assign({ fill: "both" }, o)));
    /* chi esce: accelera; per primo il pulsante scelto */
    const fuori = fila(pezzi(via).map(lato).filter(q => q.vede), verso), i0 = fuori.findIndex(q => q.e === passaggio.scelto); if (i0 > 0) fuori.unshift(...fuori.splice(i0, 1));
    fuori.forEach((q, i) => { if (!i && i0 >= 0) q.e.style.zIndex = 3; muovi(q.e, [{ transform: getComputedStyle(q.e).transform, opacity: 1 }, { transform: `translateX(${verso < 0 ? -(q.x + q.w + 30) : W - q.x + 30}px)`, opacity: i || i0 < 0 ? 0.45 : 1 }], { duration: !i && i0 >= 0 ? 290 : 230, delay: Math.min(i, 6) * 18, easing: "cubic-bezier(.55,0,.85,.35)" }); });
    /* chi entra: arriva veloce e rallenta */
    const dentro = fila(pezzi(nuovo).map(lato).filter(q => q.vede), verso), parte = fuori.length ? 165 : 0;
    dentro.forEach((q, i) => muovi(q.e, [{ transform: `translateX(${verso < 0 ? W - q.x + 30 : -(q.x + q.w + 30)}px)` }, { transform: "none" }], { duration: 380, delay: parte + Math.min(i, 7) * 26, easing: "cubic-bezier(.16,1,.3,1)" }));
    /* titolo: se è lo stesso resta fermo, altrimenti si dà il cambio con uno spostamento breve */
    ["h1", ".sottotitolo"].forEach(c => { const a = via.querySelector(":scope > " + c), b = nuovo.querySelector(":scope > " + c); if (a && b && a.textContent === b.textContent) { a.style.visibility = "hidden"; return; }
      if (a) muovi(a, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${verso * 40}px)` }], { duration: 140, easing: "ease-in" }); if (b) muovi(b, [{ opacity: 0, transform: `translateX(${-verso * 40}px)` }, { opacity: 1, transform: "none" }], { duration: 260, delay: 120, easing: "cubic-bezier(.16,1,.3,1)" }); });
    return A;
  }
  /* appena il dito tocca un indirizzo si cominciano a scaricare le immagini del suo sfondo; e quelle dell'ultimo indirizzo aperto si preparano già nelle pagine iniziali */
  const temaDi = h => { const r = (h || "").replace(/^#/, "").split("/"); if (r[0] !== "studenti" || !r[1]) return null; const pc = percorso(r[1]); return pc && pc.tema; }, ricorda = "sfondo-ultimo";
  app.addEventListener("pointerdown", e => { const b = e.target.closest && e.target.closest("a.carta-anno, a.bottone-tema"), t = b && temaDi(b.getAttribute("href")); if (t && window.SCENE && SCENE.anticipa) SCENE.anticipa(t); }, { passive: true });
  /* nelle pagine con lo sfondo niente ingrandimento con due dita (richiesta del docente, 02/01/2027); nei capitoli resta. Se la pagina è già ingrandita si può sempre tornare indietro */
  const vista = window.visualViewport; function bloccaZoom() { document.documentElement.classList.toggle("senza-zoom", !!app.querySelector(":scope > .pagina-tema, :scope > .copertina") && !(vista && vista.scale > 1.02)); }
  if (vista) vista.addEventListener("resize", bloccaZoom);
  function preparaUltimo(h) { const t = temaDi(h); try { if (t) localStorage.setItem(ricorda, t); else if (h === "home" || h === "studenti") { const u = localStorage.getItem(ricorda); if (u && window.SCENE && SCENE.anticipa) setTimeout(() => { if (passaggio.h === h) SCENE.anticipa(u, true); }, 900); } } catch (e) { void e; } }
  /* il clic: il pulsante si riempie del suo colore e subito dopo si cambia pagina */
  app.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("a.carta-anno, a.bottone-tema"); if (!b || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || calmo.matches) return;
    if (window.TEMPI) window.TEMPI("tocco", b.textContent.trim().slice(0, 14)); e.preventDefault(); if (passaggio.scelto && passaggio.scelto.isConnected && passaggio.scelto.classList.contains("scelto")) return;
    if (!b.matches(".con-scena, .con-partita")) { /* il colore parte da dove si è toccato (con la tastiera dal centro) e arriva fino all'angolo più lontano */
      const q = b.getBoundingClientRect(), tasto = !e.clientX && !e.clientY, x = tasto ? q.width / 2 : e.clientX - q.left, y = tasto ? q.height / 2 : e.clientY - q.top, o = document.createElement("i"), s = q.width ? b.offsetWidth / q.width : 1;
      o.className = "onda"; o.setAttribute("aria-hidden", "true"); [["--px", x * s - b.clientLeft], ["--py", y * s - b.clientTop], ["--pr", (Math.hypot(Math.max(x, q.width - x), Math.max(y, q.height - y)) + 12) * s * 1.04]].forEach(([k, v]) => o.style.setProperty(k, v + "px"));
      const primo = b.querySelector(":scope > .scritta, :scope > .cp-scritta"); b.insertBefore(o, primo || b.firstChild); }
    b.classList.add("scelto"); passaggio.scelto = b; window.SOSTA = true; clearTimeout(passaggio.sosta); passaggio.sosta = setTimeout(() => { window.SOSTA = false; }, 1500); setTimeout(() => { location.hash = b.getAttribute("href"); }, 90);
  });
  function carteAnni(n, href, attivo, extra) {
    return `<div class="griglia-anni">${Array.from({ length: n }, (_, i) => i + 1).map((a, i) => {
      const ok = attivo(a), y = L.anni[a - 1] || L.anni[0];
      return `<a class="carta-anno ${ok ? "" : "disattiva"}" ${ok ? `href="${href(a)}"` : 'aria-disabled="true"'} style="--c:${y.colore};animation-delay:${i * 0.045}s">
        <div class="num">${a}<sup>°</sup></div><div class="etichetta">${nomeAnno(a)}</div><div class="stato">${ok ? (extra ? extra(a) : "Apri ›") : "In preparazione"}</div></a>`;
    }).join("")}</div>`;
  }

  /* ---------- copertina: chi sei? ---------- */
  function copertina() {
    barra.classList.add("nascosta"); contesto = null;
    const s = document.createElement("section"), vecchia = app.querySelector(":scope > .pagina-tema, :scope > .copertina"); s.className = "copertina"; if (passaggio.chiudi) passaggio.chiudi();
    s.innerHTML = `${TEMI.sfondo("neutro", 130)}
      <div class="copertina-centro">
        <h1 class="titolo-copertina">Dispense online</h1>
        <div class="ingressi">
          ${bottoneTema("#docenti", "Docenti", "Scegli la disciplina ›", "matematica", TEMI.icona("lavagna"))}
          ${bottoneTema("#studenti", "Studenti", "Scegli indirizzo e anno ›", "linguistico", TEMI.icona("tocco"))}
        </div>
      </div>`;
    const avvia = () => { if (window.SCENE) window.SCENE.avvia(s); if (window.TAVOLE) TAVOLE.avvia(s); };
    if (passaggio.attivo && vecchia && !calmo.matches && Element.prototype.animate) dissolvi(vecchia, s, avvia); else { app.replaceChildren(s); avvia(); }
  }

  /* ---------- PROGETTI PON (29/12/2026) ----------
     Una disciplina con «pon: true» in catalogo.js non è curricolare: sta sempre in fondo, in un gruppo separato, e il suo piano è un
     corso unico (piani.<id>.corso), senza indirizzi né anni. Pagine: #docenti/scacchi, #sc1, #sc1-esercizi; per gli studenti è una disciplina
     come le altre, presente in ogni anno di ogni indirizzo (richiesta del docente, 02/01/2027): #studenti/<indirizzo>/<anno>/scacchi. Resta valido anche #pon/scacchi. */
  const curricolari = S.discipline.filter(d => !d.pon), pon = S.discipline.filter(d => d.pon);
  /* zone di una disciplina PON: Formazione (i capitoli) ed Esercitazione generale (d.palestra, disegnata dal suo file js) */
  /* Una sola pagina, con due voci a discesa che si aprono una alla volta (richiesta del docente, 29/12/2026):
       #docenti/scacchi               tutto chiuso
       …/teoria (o /formazione)       elenco dei capitoli
       …/esercitazione[/temi|/argomenti]   computer e problemi
       …/esercitazione/computer, …/esercitazione/problemi/<gruppo>   le pagine per giocare */
  function ponPagina(d, studenti, r, da) {      // da: { base, voci } quando si arriva dall'anno di un indirizzo
    const base = da ? da.base : studenti ? `#pon/${d.id}` : `#docenti/${d.id}`, voci = (da ? da.voci : [studenti ? ["Studenti", "#studenti"] : ["Docenti", "#docenti"]]).concat([[d.nome, base]]);
    const P = window[d.palestra], corso = S.piani[d.id].corso, n = contaRevisionati(corso), es = P && (!studenti || S.stato[d.id + "-esercitazione"] === "revisionata");
    if (r[0] === "esercitazione" && es && (r[1] === "computer" || (r[1] === "problemi" && P.esiste(r[2])))) {
      return P.pagina({ app, base: base + "/esercitazione", r: r.slice(1), voci: v => { imposta(voci.concat([["Esercitazione generale", base + "/esercitazione"]], v)); contesto = null; } });
    }
    imposta(voci); contesto = voci.concat([["Teoria", base + "/teoria"]]); contesto.num = null;
    const aperta = { teoria: "teoria", formazione: "teoria", esercitazione: "esercitazione" }[r[0]] || "";
    const voce = (id, t, sotto, ic, ok, corpo) => ok
      ? `<details class="pon-voce" data-voce="${id}" ${aperta === id ? "open" : ""}><summary><span class="pon-ic">${TEMI.icona(ic)}</span><span><b>${t}</b><small>${sotto}</small></span></summary><div class="pon-corpo">${corpo()}</div></details>`
      : `<div class="pon-voce spenta"><div class="pon-riga"><span class="pon-ic">${TEMI.icona(ic)}</span><span><b>${t}</b><small>In preparazione</small></span></div></div>`;
    pagina(d.tema, `<div class="contenitore indice-tema pon-pagina"><div class="intestazione-anno"><div><h1>${d.nome}</h1><p>${d.sotto || "Progetto PON"}</p></div></div>
      ${voce("teoria", "Teoria", "I capitoli, ognuno con i suoi esercizi", "libro", !studenti || n, () => indiceCapitoli(d, corso, "", studenti, d.tema, "", true))}
      ${voce("esercitazione", "Esercitazione generale", "Partite contro il computer e problemi", "torre", es, () => P.voci(base + "/esercitazione", r[1]))}</div>`);
    // si apre una voce alla volta; l'indirizzo ricorda quale, così con «indietro» si ritrova l'elenco aperto
    const gruppi = [[".pon-voce", "voce"], [".pon-sotto", "sotto"], [".parte-tenda", "parte"]];
    app.querySelectorAll(".pon-pagina details").forEach(t => t.addEventListener("toggle", () => {
      if (!t.isConnected) return;
      const g = gruppi.find(([c]) => t.matches(c))[0];
      if (t.open) {
        app.querySelectorAll(".pon-pagina " + g).forEach(x => { if (x !== t) x.open = false; });
        const y = t.getBoundingClientRect().top, alto = document.getElementById("barra").offsetHeight + 8;
        if (y < alto) scrollTo({ top: scrollY + y - alto, behavior: "instant" });
      }
      const v = app.querySelector(".pon-voce[open]"), q = v && v.querySelector(".pon-sotto[open]");
      const h = base + (v ? "/" + v.dataset.voce + (q ? "/" + q.dataset.sotto : "") : "");
      if (location.hash !== h) history.replaceState(history.state, "", h);
    }));
  }

  /* ---------- DOCENTI ---------- */
  function docenti() {
    imposta([["Docenti", "#docenti"]]); contesto = null;
    pagina("neutro", `<h1>Area docenti</h1><p class="sottotitolo">Scegli la disciplina: trovi tutte le dispense, ordinate per indirizzo e anno, comprese quelle ancora in revisione.</p>
      <h2 class="gruppo">Discipline curricolari</h2><div class="griglia-ingressi">${curricolari.map(d => bottoneTema(`#docenti/${d.id}`, d.nome, "Entra ›", d.tema, simboloDi(d))).join("")}</div>
      ${pon.length ? `<h2 class="gruppo">Progetti PON</h2><div class="griglia-ingressi">${pon.map(d => bottoneTema(`#docenti/${d.id}`, d.nome, "Entra ›", d.tema, simboloDi(d))).join("")}</div>` : ""}`);
  }
  function docentiDisciplina(d) {
    if (d.pon) return ponPagina(d, false, []);
    imposta([["Docenti", "#docenti"], [d.nome, `#docenti/${d.id}`]]); contesto = null;
    pagina(d.tema, `<h1>${d.nome}</h1><p class="sottotitolo">Dispense per indirizzo e anno. Gli studenti vedono solo i capitoli revisionati.</p>
      ${d.gruppi.map(g => {
        const p0 = percorso(g.percorsi[0]), anni = g.anni || Array.from({ length: p0.anni }, (_, i) => i + 1);
        return `<h2 class="gruppo">${g.nome}</h2><div class="griglia-anni">${anni.map((a, i) => {
          const p = piano(d.id, g.percorsi[0], a), y = L.anni[a - 1];
          const tot = p ? p.parti.reduce((s, pt) => s + pt.capitoli.filter(pronto).length, 0) : 0, prev = p ? p.parti.reduce((s, pt) => s + pt.capitoli.length, 0) : 0;
          return `<a class="carta-anno ${p ? "" : "disattiva"}" ${p ? `href="#docenti/${d.id}/${g.percorsi[0]}-${a}"` : 'aria-disabled="true"'} data-simbolo="${(d.simboliAnni || [])[a - 1] || y.simbolo}" style="--c:${y.colore};animation-delay:${i * 0.08}s">
            <div class="num">${a}<sup>°</sup></div><div class="etichetta">${nomeAnno(a)}</div>
            <div class="stato">${p ? tot || !d.sigla ? `${tot} capitoli pronti · ${contaRevisionati(p)} revisionati` : `${prev} capitoli previsti` : "In preparazione"}</div></a>`;
        }).join("")}</div>`;
      }).join("")}`);
  }
  function docentiIndice(d, perc, anno) {
    const p = piano(d.id, perc, anno), pc = percorso(perc);
    const g = d.gruppi.find(x => x.percorsi.includes(perc));
    const voci = [["Docenti", "#docenti"], [d.nome, `#docenti/${d.id}`], [`${(g && g.nome) || pc.nome} · ${anno}° anno`, `#docenti/${d.id}/${perc}-${anno}`]];
    imposta(voci); contesto = voci; contesto.num = haNumeri(perc) ? perc : null; contesto.esami = !!(p && p.esami);
    if (!p) return pagina(d.tema, `<h1>${d.nome}</h1><p class="sottotitolo">Dispense in preparazione.</p>`);
    indiceCapitoli(d, p, `${nomeAnno(anno)} · ${(g && g.nome) || pc.nome}`, false, null, perc);
  }

  /* ---------- STUDENTI ---------- */
  function studenti() {
    imposta([["Studenti", "#studenti"]]); contesto = null;
    pagina("neutro", `<h1>Area studenti</h1><p class="sottotitolo">Scegli l'indirizzo.</p>
      <div class="griglia-ingressi">${S.indirizzi.map(i => bottoneTema(`#studenti/${i.id}`, i.breve, "Entra ›", i.tema)).join("")}</div>`);
  }
  function studentiIndirizzo(pc) {
    imposta([["Studenti", "#studenti"], [pc.breve, `#studenti/${pc.id}`]]); contesto = null;
    pagina(pc.tema, `<h1>${pc.nome}</h1><p class="sottotitolo">Scegli l'anno.</p>
      ${carteAnni(pc.anni, a => `#studenti/${pc.id}/${a}`, () => true)}`);
  }
  function studentiArticolazione(pc, anno) {
    const art = pc.ind.articolazioni;
    imposta([["Studenti", "#studenti"], [pc.breve, `#studenti/${pc.id}`], [`${anno}° anno`, `#studenti/${pc.id}/${anno}`]]); contesto = null;
    pagina(pc.tema, `<h1>${pc.nome} · ${anno}° anno</h1><p class="sottotitolo">Scegli l'articolazione.</p>
      <div class="griglia-ingressi">${art.scelte.map(a => bottoneTema(`#studenti/${a.id}/${anno}`, a.nome, "Entra ›", a.tema)).join("")}</div>`);
  }
  const ponPronto = d => contaRevisionati(S.piani[d.id].corso) || S.stato[d.id + "-esercitazione"] === "revisionata";
  function vociAnno(pc, anno) {
    const voci = [["Studenti", "#studenti"]];
    if (pc.padre) voci.push([pc.padre.breve, `#studenti/${pc.padre.id}`], [`${anno}° anno`, `#studenti/${pc.padre.id}/${anno}`], [pc.breve, `#studenti/${pc.id}/${anno}`]);
    else voci.push([pc.breve, `#studenti/${pc.id}`], [`${anno}° anno`, `#studenti/${pc.id}/${anno}`]);
    return voci;
  }
  function studentiAnno(pc, anno) {
    imposta(vociAnno(pc, anno)); contesto = null;
    const lista = S.discipline.map(d => ({ d, p: piano(d.id, pc.id, anno) })).filter(x => x.p).concat(pon.map(d => ({ d, libera: true })));      // in fondo le discipline che si possono approfondire sempre (Scacchi)
    pagina(pc.tema, `<h1>${pc.nome}</h1><p class="sottotitolo">${nomeAnno(anno)} · scegli la disciplina.</p>
      ${lista.length ? `<div class="griglia-ingressi">${lista.map(({ d, p, libera }) => {
        const n = libera ? ponPronto(d) : contaRevisionati(p);
        return n ? bottoneTema(`#studenti/${pc.id}/${anno}/${d.id}`, d.nome, libera ? "Entra ›" : `${n} ${n === 1 ? "capitolo" : "capitoli"} ›`, d.tema, simboloDi(d))
          : `<div class="bottone-tema spento" style="--tc:#6f6656"><span class="simbolo">${simboloDi(d)}</span><span class="scritta">${d.nome}</span><small>In preparazione</small></div>`;
      }).join("")}</div>` : `<p class="vuoto-msg">Le dispense di questo anno sono in preparazione.</p>`}`);
  }
  function studentiIndice(pc, anno, d) {
    const p = piano(d.id, pc.id, anno);
    const voci = [["Studenti", "#studenti"], [pc.breve, `#studenti/${pc.id}`], [`${anno}° anno`, `#studenti/${pc.id}/${anno}`], [d.nome, `#studenti/${pc.id}/${anno}/${d.id}`]];
    imposta(voci); contesto = voci; contesto.num = haNumeri(pc.id) ? pc.id : null; contesto.esami = !!(p && p.esami);
    if (!p || !contaRevisionati(p)) return pagina(pc.tema, `<h1>${d.nome}</h1><p class="vuoto-msg">Le dispense di ${d.nome} per questo anno sono in preparazione.</p>`);
    indiceCapitoli(d, p, `${nomeAnno(anno)} · ${pc.nome}`, true, pc.tema, pc.id);
  }

  /* ---------- indice dei capitoli (docenti: tutti; studenti: solo revisionati) ---------- */
  function indiceCapitoli(d, p, sotto, studenti, tema, perc, tende) {      // tende = parti richiudibili (corsi lunghi)
    let k = 0; const pn = haNumeri(perc) ? perc : null;
    const parti = capitoliVisibili(p, studenti);
    const corpo = parti.map((pt, ip) => `${tende ? `<details class="parte-tenda" ${ip ? "" : "open"}><summary><h2 class="parte">${pt.titolo}</h2><span>${pt.capitoli.length} ${pt.capitoli.length === 1 ? "capitolo" : "capitoli"}</span></summary>` : `<h2 class="parte">${pt.titolo}</h2>`}<div class="lista-capitoli">${pt.capitoli.map(({ c, g: pos }) => {
        const st = `animation-delay:${(k++) * 0.05}s`, cap = pronto(c);
        const pv = cap ? null : previsto(c), n = cap || typeof c === "string" ? numeroCap(pn, c) : (c.n || pos); /* nel riquadro azzurro la sigla del capitolo (1…11, S1, G1…); per i capitoli in preparazione il numero progressivo */
        if (!cap) return `<div class="capitolo-riga prossimamente" style="${st}"><div class="n">${n}</div><div><h3>${pv.titolo}</h3>${pv.paragrafi && !tende ? `<p class="paragrafi">${pv.paragrafi}</p>` : ""}</div><span class="etichetta-presto">in preparazione</span></div>`;
        const badge = studenti ? "" : (revisionata(c) ? `<span class="stato-cap ok">revisionato</span>` : `<span class="stato-cap rev">in revisione</span>`);
        const par = ([L.anno1, L.anno2, L.anno3, L.anno4, L.anno5].filter(Boolean).flatMap(an => an.parti).flatMap(x => x.capitoli).find(x => x.id === c) || {}).paragrafi || cap.paragrafi.map(x => x.titolo).join(" · ");
        return `<div class="capitolo-riga" style="${st}"><div class="n">${n}</div><div><h3>${cap.titolo} ${badge}</h3>${tende ? "" : `<p class="paragrafi">${par}</p>`}${(p.note || {})[c] ? `<p class="nota-piano">${pn ? traduciNumeri(pn, p.note[c], d.id) : p.note[c]}</p>` : ""}</div>
          <div class="azioni"><a class="bottone b-teoria" href="${linkCap(c, pn)}">Teoria</a><a class="bottone b-esercizi" href="${linkCap(c, pn)}-esercizi">Esercizi</a></div></div>`;
      }).join("")}</div>${tende ? "</details>" : ""}`).join("");
    if (tende) return corpo;
    pagina(tema || d.tema, `<div class="contenitore indice-tema">
      <div class="intestazione-anno"><div><h1>${d.nome}</h1><p>${sotto}</p></div>
        ${!studenti && p.pdf ? `<button class="bottone b-pdf" data-pdf="${p.pdf}" data-nome="${p.pdfNome || "Libro dell'anno.pdf"}">${ICONA_PDF} Scarica il libro dell'anno (PDF)</button>` : ""}</div>
      ${corpo}
      ${p.esami ? rigaEsami(studenti) : ""}
    </div>`);
  }
  /* ---------- ESAMI DI STATO (22/12/2026): capitolo speciale senza numero, in fondo all'indice dell'ultimo anno ----------
     Elenco delle prove in catalogo.js (SCUOLA.esami); ogni prova pronta è js/esami-<id>.js (generata da esame_….py). */
  const ICONA_ESAMI = `<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0"/><path d="M12 7a5 5 0 1 0 5 5"/><path d="M13 3.055a9 9 0 1 0 7.941 7.945"/><path d="M15 6v3h3l3-3h-3V3z"/><path d="M15 9l-3 3"/></svg>`;   /* bersaglio, scelta del docente (22/12/2026); disegno «target-arrow» di Tabler Icons, licenza MIT */
  const proveEsami = soloRev => S.esami.prove.filter(q => !soloRev || (q.stato === "revisionata" && (L.esami || {})[q.id]));
  function rigaEsami(studenti) {
    if (studenti && !proveEsami(true).length) return "";
    return `<h2 class="parte">Verso l'esame</h2><div class="lista-capitoli"><div class="capitolo-riga riga-esami"><div class="n">${ICONA_ESAMI}</div>
      <div><h3>${S.esami.titolo}</h3><p class="paragrafi">${S.esami.sommario}</p></div><div class="azioni"><a class="bottone b-teoria" href="#esami">Apri l'elenco</a></div></div></div>`;
  }
  const ANNO_ESAMI = [["Docenti", "#docenti"], ["Matematica", "#docenti/matematica"], ["Scientifico · 5° anno", "#docenti/matematica/scientifico-5"]];
  const bricioleEsami = () => (contesto && contesto.esami ? contesto.slice() : ANNO_ESAMI).concat([[S.esami.titolo, "#esami"]]);
  function esamiElenco() {
    imposta(bricioleEsami());
    const stud = !!(contesto && contesto.esami && contesto[0][0] === "Studenti"), P = proveEsami(stud);
    const anni = [...new Set(P.map(q => q.anno))].sort((a, b) => b - a);
    pagina("matematica", `<div class="contenitore indice-tema"><div class="intestazione-anno"><div><h1>${S.esami.titolo}</h1><p>${S.esami.sottotitolo}</p></div></div>
      ${anni.map(a => `<h2 class="parte">Anno ${a}</h2><div class="lista-capitoli">${P.filter(q => q.anno === a).map(q => {
        const ok = (L.esami || {})[q.id], badge = stud ? "" : `<span class="stato-cap ${q.stato === "revisionata" ? "ok" : "rev"}">${q.stato === "revisionata" ? "revisionato" : "in revisione"}</span>`;
        return ok ? `<div class="capitolo-riga"><div class="n anno">${a}</div><div><h3>Sessione ${q.sessione.toLowerCase()} ${badge}</h3><p class="paragrafi">2 problemi e 8 quesiti${q.data ? " · prova del " + q.data : ""}</p></div>
          <div class="azioni"><a class="bottone b-teoria" href="#esami/${q.id}">Apri la prova</a></div></div>`
          : `<div class="capitolo-riga prossimamente"><div class="n anno">${a}</div><div><h3>Sessione ${q.sessione.toLowerCase()}</h3></div><span class="etichetta-presto">in preparazione</span></div>`; }).join("")}</div>`).join("")}</div>`);
  }
  function esamiProva(E) {
    imposta(bricioleEsami().concat([[E.titolo, "#esami/" + E.id]]));
    /* chi arriva dal TRED trova nei rimandi i numeri del TRED; un capitolo fuori dal suo piano resta con il numero dello scientifico */
    const pn = contesto && contesto.esami ? contesto.num : null, dove = c => linkCap(c, pn && tabellaNumeri(pn)[c] ? pn : null);
    const ripassa = l => l.length ? `<div class="ep-rip"><b>Da ripassare</b> ${l.map(x => `<a href="${dove(x.cap)}" data-salta="${x.par}">capitolo ${dove(x.cap) === "#" + x.cap ? x.n : numeroCap(pn, x.cap)}, paragrafo ${x.par.slice(1)}, ${x.tit}</a>`).join(" · ")}</div>` : "";
    const blocco = (d, id, et) => `<div class="esercizio" id="${id}"><div class="nr"><span>${et}</span></div><div class="corpo"><div class="ep-testo"><p>${d.t}</p></div>
      <button class="mostra-svolg" aria-expanded="false">Mostra svolgimento e soluzione</button><div class="svolgimento"><div>${d.sv}${ripassa(d.rip)}</div></div></div></div>`;
    const qui = "#esami/" + E.id;
    app.innerHTML = `<div class="capitolo pag-esercizi pag-esame">
      <aside class="indice-laterale"><h4>${E.titolo}</h4><ol>${E.problemi.map((p, k) => `<li><a href="${qui}" data-vai="pr${k + 1}"><b>${k + 1}</b><span>Problema ${k + 1}</span></a></li>`).join("")}
        <li><a href="${qui}" data-vai="quesiti"><b>Q</b><span>Quesiti</span></a><ol>${E.quesiti.map((q, k) => `<li><a href="${qui}" data-vai="q${k + 1}">Quesito ${k + 1}</a></li>`).join("")}</ol></li></ol>
        <div class="azioni"><a class="bottone b-teoria" href="#esami">‹ Tutte le prove</a></div></aside>
      <article><header class="testata-capitolo esercizi"><span class="grande">${ICONA_ESAMI}</span><div class="cap">Esame di Stato · Liceo scientifico</div><h1>${E.titolo}</h1><p>Seconda prova scritta di matematica</p></header>
        <div class="ep-regole">${E.regole.map(x => `<p>${x}</p>`).join("")}</div>
        ${E.problemi.map((p, k) => `<section class="paragrafo ex" id="pr${k + 1}"><h2><span class="num">${k + 1}</span><span class="tit">Problema ${k + 1}</span></h2><div class="ep-comune">${p.motto ? `<p class="ep-motto">${p.motto}</p>` : ""}${p.testo}</div>${p.punti.map(q => blocco(q, `pr${k + 1}${q.l}`, q.l)).join("")}</section>`).join("")}
        <section class="paragrafo ex" id="quesiti"><h2><span class="num">Q</span><span class="tit">Quesiti</span></h2>${E.quesiti.map((q, k) => blocco(q, "q" + (k + 1), k + 1)).join("")}</section>
        <p class="ep-fonte">${E.fonte}</p></article></div>`;
    app.querySelectorAll(".mostra-svolg").forEach(b => b.addEventListener("click", () => {
      const s = b.nextElementSibling, on = !s.classList.contains("vis");
      if (on && !s.dataset.pronto) { s.dataset.pronto = "1"; attivaAnimazioni(s); }      // le animazioni si disegnano alla prima apertura
      s.classList.toggle("vis", on); b.setAttribute("aria-expanded", on); b.textContent = on ? "Nascondi svolgimento e soluzione" : "Mostra svolgimento e soluzione";
    }));
    collegaIndice(app, ".paragrafo, .esercizio[id^=q]");
    navBasso(false);
  }
  /* briciole sopra teoria ed esercizi: dal percorso da cui si è arrivati, altrimenti area docenti */
  function briciolePrima(cap) {
    if (contesto && (contesto.num || null) === percNum) return contesto.slice();
    const d = disciplina(discDi(cap.id)); if (d.pon) return [["Docenti", "#docenti"], [d.nome, `#docenti/${d.id}`], ["Teoria", `#docenti/${d.id}/teoria`]];
    const base = [["Docenti", "#docenti"], [d.nome, `#docenti/${d.id}`]];
    if (percNum) {
      const a = tabellaNumeri(percNum, d.id)[cap.id].anno, g = d.gruppi.find(x => x.percorsi.includes(percNum));
      return base.concat([[`${g.nome} · ${a}° anno`, `#docenti/${d.id}/${percNum}-${a}`]]);
    }
    /* percorso del capitolo: il primo, nell'ordine dei gruppi, che lo contiene (senza numerazione propria); per Matematica lo scientifico */
    const an = cap.anno || 1, dove = pc => ((piano(d.id, pc, an) || { parti: [] }).parti).some(pt => pt.capitoli.includes(cap.id));
    const pc = d.gruppi.flatMap(x => x.percorsi).find(x => !haNumeri(x) && dove(x)) || "scientifico";
    return base.concat([[`${percorso(pc).breve} · ${an}° anno`, `#docenti/${d.id}/${pc}-${an}`]]);
  }
  /* ---------- PAGINA 4: teoria del capitolo ---------- */
  function teoria(cap) {
    imposta(briciolePrima(cap).concat([[`Cap. ${cap.numero} · Teoria`, linkCap(cap.id)]]));
    app.innerHTML = `<div class="capitolo teoria-pagina">
      <aside class="indice-laterale"><h4>Capitolo ${cap.numero}</h4><ol>${cap.storia ? `<li class="extra"><a href="${linkCap(cap.id)}" data-vai="storia"><b>✦</b>Prima del come… perché?</a></li>` : ""}${cap.introduzione ? `<li class="extra"><a href="${linkCap(cap.id)}" data-vai="introduzione"><b>✦</b>Introduzione</a></li>` : ""}${cap.paragrafi.map(p => `<li><a href="${linkCap(cap.id)}" data-vai="${p.id}"><b>${p.n}</b><span>${p.titolo}</span></a></li>`).join("")}${cap.sintesi ? `<li class="extra"><a href="${linkCap(cap.id)}" data-vai="sintesi"><b>✦</b>Teoria in sintesi</a></li>` : ""}</ol>
        <div class="azioni"><a class="bottone b-esercizi" href="${linkCap(cap.id)}-esercizi">Vai agli esercizi ›</a>
        ${cap.pdf ? `<button class="bottone b-pdf" data-pdf="${cap.pdf}" data-nome="${percNum ? "" : `Capitolo ${cap.numero} - `}${cap.titolo}.pdf">${ICONA_PDF} Scarica il capitolo (PDF)</button>` : ""}</div></aside>
      <article>${testata(cap, false)}${corpoTeoria(cap)}</article></div>`;
    if (!disciplina(discDi(cap.id)).pon) noteMargine(cap);   // nei PON niente note a margine né colonna laterale (29/12/2026)
    tendinaStoria(app); attivaRiquadri(app); attivaAnimazioni(app); collegaIndice(app);
    schede(cap, false); navBasso(false); if (window.SCACCHI) SCACCHI.attiva(app);
    figureSchermo();
  }
  /* ---------- FIGURE A FIANCO DEL TESTO (sito, 10/12/2026) ----------
     Una figura piccola non resta mai da sola: sta sempre a fianco del testo.
     1) Se il testo che la segue (fino al primo riquadro o titolo) è più basso della figura,
        la figura si rimpicciolisce per stare alla sua altezza (non sotto LARG_MIN px).
     2) Se nemmeno così basta, anche i riquadri che seguono si mettono accanto alla figura
        (classe .accanto-fig: si stringono invece di scivolarle sotto) finché la figura è affiancata;
        se poi avanza ancora spazio, la figura si adatta all'altezza totale.
     I riquadri non coprono mai le figure (clear in stile.css). Si ricalcola quando si caricano
     le foto, si aprono le curiosità o cambia la larghezza della finestra. */
  function figureSchermo() {
    if (document.body.classList.contains("pagina-stampa")) return;
    const LARG_MIN = 150;
    // note di fine paragrafo: allineate alla fine del paragrafo; se lì urtano figure o note,
    // salgono nel più basso spazio libero della colonna laterale (sempre a lato, mai nel testo);
    // solo se nella colonna non c'è posto da nessuna parte vanno in fondo al paragrafo, nel testo
    const togliAlzate = () => app.querySelectorAll(".nm-alzata").forEach(x => { x.classList.remove("nm-alzata", "nm-tolta"); x.style.top = ""; });
    const fineParagrafi = () => { togliAlzate();
      app.querySelectorAll(".teoria-pagina section.paragrafo > .nm-fine").forEach(fineUno); alzaNote(); };
    const fineUno = nf => {
      const figli = [...nf.children];
      nf.classList.remove("nm-fine-flusso", "nm-fine-diviso"); nf.style.top = ""; nf.style.bottom = "";
      figli.forEach(x => { x.style.position = ""; x.style.top = ""; });
      const sez = nf.parentNode, r = nf.getBoundingClientRect(), rs = sez.getBoundingClientRect();
      const occ = [...sez.querySelectorAll(":scope > .fig-testo, :scope > .nota-margine")]
        .map(x => { const q = x.getBoundingClientRect(); return [q.top - rs.top, q.bottom - rs.top]; })
        .filter(o => o[1] > o[0]);
      const MIN = 8, SPAZIO = 14;
      const libero = (t, H, occ) => occ.every(o => o[1] + SPAZIO <= t || o[0] >= t + H + SPAZIO);
      // il punto più basso (sotto il limite) in cui un blocco alto H sta nella colonna senza urtare nulla
      const piuBasso = (H, limite, occ) => {
        let meglio = null;
        for (const fine of [...occ.map(o => o[0] - SPAZIO), limite]) {
          const t = Math.min(fine, limite) - H;
          if (t >= MIN && libero(t, H, occ) && (meglio === null || t > meglio)) meglio = t;
        }
        return meglio;
      };
      if (r.top - rs.top >= MIN && libero(r.top - rs.top, r.height, occ)) return;   // in fondo c'è posto
      const t = piuBasso(r.height, rs.height, occ);
      if (t !== null) { nf.style.top = Math.round(t) + "px"; nf.style.bottom = "auto"; return; }
      // tutta insieme non entra: le schede si separano (Al volo sopra, Esercizi sotto) e ognuna
      // prende il suo spazio libero nella colonna
      const alt = figli.map(x => x.getBoundingClientRect().height + 12);
      const posti = []; const occ2 = occ.slice(); let limite = rs.height;
      for (let i = figli.length - 1; i >= 0; i--) {
        const ti = piuBasso(alt[i], limite, occ2);
        if (ti === null) { nf.classList.add("nm-fine-flusso"); return; }
        posti[i] = ti; occ2.push([ti, ti + alt[i]]); limite = ti;
      }
      nf.classList.add("nm-fine-diviso"); nf.style.top = "0"; nf.style.bottom = "0";
      figli.forEach((x, i) => { x.style.position = "absolute"; x.style.top = Math.round(posti[i]) + "px"; });
    };
    // una nota della colonna (non una figura) che finisce sotto la fine del testo allungherebbe il
    // paragrafo lasciando un buco: sale nello spazio libero più basso della colonna, sopra la fine del testo
    const alzaNote = () => app.querySelectorAll(".teoria-pagina section.paragrafo").forEach(sez => {
      const MIN = 8, SPAZIO = 14, rs = sez.getBoundingClientRect();
      const testo = [...sez.children].filter(x => !x.matches(".fig-testo, .nota-margine, .nm-fine, .nm-chip-riga, .nm-ripasso"));
      if (!testo.length) return;
      const fondoT = Math.max(...testo.map(x => x.getBoundingClientRect().bottom)) - rs.top;
      const note = [...sez.querySelectorAll(":scope > .nota-margine")].filter(x => x.getBoundingClientRect().bottom - rs.top > fondoT + 4);
      note.reverse().forEach(n => {
        const H = n.getBoundingClientRect().height;
        const occ = [...sez.querySelectorAll(":scope > .fig-testo, :scope > .nota-margine, :scope > .nm-fine:not(.nm-fine-flusso) > .nota-margine")]
          .filter(x => x !== n).map(x => { const q = x.getBoundingClientRect(); return [q.top - rs.top, q.bottom - rs.top]; })
          .filter(o => o[1] > o[0]);
        const libero = t => occ.every(o => o[1] + SPAZIO <= t || o[0] >= t + H + SPAZIO);
        let meglio = null;
        for (const fine of [...occ.map(o => o[0] - SPAZIO), fondoT]) {
          const t = Math.min(fine, fondoT) - H;
          if (t >= MIN && libero(t) && (meglio === null || t > meglio)) meglio = t;
        }
        const qui = n.getBoundingClientRect().top - rs.top;
        // il rimando breve agli esercizi di un sottoparagrafo, se dovesse finire lontano dal suo titolo,
        // si toglie: gli stessi esercizi sono già nella scheda «Esercizi» del paragrafo
        if (n.matches(".nm-breve") && (meglio === null || qui - meglio > 120)) { n.classList.add("nm-alzata", "nm-tolta"); return; }
        if (meglio === null) return;
        n.classList.add("nm-alzata"); n.style.top = Math.round(meglio) + "px";
      });
    });
    // se le note della colonna laterale vanno oltre la fine del paragrafo, il paragrafo si allunga
    // quanto basta (così non spingono giù le figure del paragrafo dopo)
    const chiudiMargine = () => app.querySelectorAll(".teoria-pagina section.paragrafo").forEach(sez => {
      sez.classList.remove("chiudi-margine");
      const fl = [...sez.querySelectorAll(":scope > .fig-testo, :scope > .nota-margine")];
      if (!fl.length) return;
      const fondoFl = Math.max(...fl.map(x => x.getBoundingClientRect().bottom));
      const testo = [...sez.children].filter(x => !fl.includes(x) && !x.matches(".nm-fine:not(.nm-fine-flusso)"));
      const fondoT = Math.max(...testo.map(x => x.getBoundingClientRect().bottom));
      if (fondoFl > fondoT + 4) sez.classList.add("chiudi-margine");
    });
    const inColonna = () => !!app.querySelector(".teoria-pagina") && matchMedia("(min-width: 1180px)").matches;
    const titolo = x => x.matches("h2, h3, h4, .sint-blocco, .fig-riga, .fig-testo");
    const riquadro = x => x.matches(".riquadro, .approfondimento, .definizione, .regola, .attenzione, .esempio, table, .formula, .anim, .curiosita, figure, .g5-dimfig, .g7-dimfig, .g8-dimfig");   // .g5-dimfig, .g7-dimfig: teorema del G5 (G7) con la figura a destra della dimostrazione (12/12/2026)
    const altezza = f => f.getBoundingClientRect().height;
    const adatta = (f, h) => {           // larghezza per cui l'altezza della figura è circa h
      const w0 = f.getBoundingClientRect().width;
      let w = w0;
      for (let k = 0; k < 4; k++) {
        const hf = altezza(f); if (hf <= h + 4) break;
        w = Math.max(LARG_MIN, Math.floor(w * (h / hf))); f.style.width = w + "px";
        if (w === LARG_MIN) break;
      }
    };
    const testo = x => x.matches("p, ul, ol, dl") && !x.matches(".formula");
    // altezza del contenuto che sta davvero a fianco della figura (fino al primo titolo);
    // con conRiquadri anche i riquadri si affiancano (.accanto-fig) invece di scenderle sotto
    const accanto = (f, conRiquadri, passaTitoli) => {
      const top = f.getBoundingClientRect().top; let x = f.nextElementSibling, fondo = top;
      while (x && (!titolo(x) || (passaTitoli && x.matches("h3, h4")))) {
        if (titolo(x)) x.classList.add("accanto-fig");
        if (riquadro(x)) {
          if (!conRiquadri) break;
          // un riquadro si affianca solo se finisce prima del fondo della figura:
          // così non resta stretto con uno spazio vuoto a destra sotto la figura
          x.classList.add("accanto-fig");
          if (x.getBoundingClientRect().bottom > f.getBoundingClientRect().bottom + 16) { x.classList.remove("accanto-fig"); break; }
        }
        const r = x.getBoundingClientRect();
        if (r.height && r.top >= f.getBoundingClientRect().bottom - 2) { x.classList.remove("accanto-fig"); break; }
        fondo = Math.max(fondo, r.bottom);
        x = x.nextElementSibling;
      }
      return fondo - top;
    };
    // figura dentro un riquadro (esempio, curiosità…): conta il testo del riquadro stesso
    const accantoDentro = f => {
      const top = f.getBoundingClientRect().top; let fondo = top;
      f.parentNode.childNodes.forEach(n => {
        if (n === f) return;
        const rg = document.createRange(); rg.selectNodeContents(n);
        [...rg.getClientRects()].forEach(r => { if (r.height && r.top < f.getBoundingClientRect().bottom - 2) fondo = Math.max(fondo, r.bottom); });
      });
      return fondo - top;
    };
    const basta = (f, h) => altezza(f) <= h + 10;
    // come accanto(f, true), ma prima toglie i riquadri affiancati nelle prove precedenti
    const conRiq = (f, passaTitoli) => {
      for (let x = f.nextElementSibling; x && !x.matches("h2"); x = x.nextElementSibling) x.classList.remove("accanto-fig");
      return accanto(f, true, passaTitoli);
    };
    // prova larghezze diverse (più piccola o più grande) e tiene quella che lascia il buco minore
    // accanto alla figura: allargarla stringe il testo a fianco, che così si allunga
    const ottimizza = (f, misura) => {
      const larg0 = f.getBoundingClientRect().width;
      const contenitore = f.parentNode.getBoundingClientRect().width;
      const larg1 = Math.min(Math.round(contenitore * 0.48), 400);
      let meglio = null;
      for (let w = LARG_MIN; w <= larg1; w += 10) {
        f.style.width = w + "px";
        const buco = Math.max(0, altezza(f) - misura());
        const punti = buco + Math.abs(w - larg0) * 0.05;   // a parità di buco, la larghezza più vicina a quella prevista
        if (!meglio || punti < meglio.punti) meglio = { w, punti, buco };
        if (buco === 0 && w >= larg0) break;
      }
      f.style.width = meglio.w + "px";
      return meglio.buco;
    };
    const calcola = () => {
      const figs = [...app.querySelectorAll(".fig-testo")];
      app.querySelectorAll(".accanto-fig").forEach(x => x.classList.remove("accanto-fig"));
      togliAlzate();
      app.querySelectorAll(".nm-fine").forEach(nf => { nf.classList.remove("nm-fine-diviso"); nf.style.top = ""; nf.style.bottom = "";
        [...nf.children].forEach(x => { x.style.position = ""; x.style.top = ""; }); });
      figs.forEach(f => {                       // torna al posto e alla larghezza originali
        f.style.width = ""; f.classList.remove("centra-sch");
        if (f._posto && f._posto.parentNode) f._posto.parentNode.insertBefore(f, f._posto);
      });
      if (inColonna() && !figs.length) { fineParagrafi(); chiudiMargine(); return; }
      if (!figs.length || getComputedStyle(figs[0]).float !== "right") return;
      // COLONNA LATERALE (schermi larghi): le figure stanno tutte nella colonna a destra,
      // accanto al punto del testo in cui compaiono; quelle dentro un riquadro escono e
      // si mettono accanto al riquadro. Nessun altro adattamento.
      if (inColonna()) {
        figs.forEach(f => {
          if (f.parentNode.matches(".paragrafo")) return;
          const box = f.parentNode.closest(".paragrafo > *"); if (!box) return;
          if (!f._posto) { f._posto = document.createComment("posto figura"); f.parentNode.insertBefore(f._posto, f); }
          box.parentNode.insertBefore(f, box);
        });
        // le figure hanno la precedenza: se una nota a margine spinge giù una figura,
        // la nota passa dopo la figura
        figs.forEach(f => {
          const ancora = (f.nextElementSibling || f).getBoundingClientRect().top;
          if (f.getBoundingClientRect().top - ancora < 60) return;
          const note = [];
          for (let x = f.previousElementSibling; x && !x.matches("h2"); x = x.previousElementSibling)
            if (x.matches(".nota-margine") && x.getBoundingClientRect().bottom > ancora - 10) note.unshift(x);
          let dopo = f; note.forEach(n => { dopo.after(n); dopo = n; });
        });
        // una figura in fondo al paragrafo che scende sotto la fine del testo lascerebbe un buco:
        // sale accanto al testo che la precede (al massimo fino al titolo del suo sottoparagrafo)
        app.querySelectorAll(".teoria-pagina section.paragrafo").forEach(sez => {
          const fl = [...sez.querySelectorAll(":scope > .fig-testo")]; if (!fl.length) return;
          const f = fl[fl.length - 1];
          const fondoT = () => Math.max(...[...sez.children].filter(x => !x.matches(".fig-testo, .nota-margine, .nm-fine, .nm-chip-riga, .nm-ripasso"))
            .map(x => x.getBoundingClientRect().bottom));
          for (let k = 0; k < 4; k++) {
            const sopra = f.getBoundingClientRect().bottom - fondoT(); if (sopra <= 4) break;
            let prima = f.previousElementSibling;
            while (prima && prima.matches(".nota-margine, .nm-fine")) prima = prima.previousElementSibling;
            if (!prima || !prima.matches("p, ul, ol, dl, h3, h4") || prima.matches(".formula")) break;
            if (!f._posto) { f._posto = document.createComment("posto figura"); f.parentNode.insertBefore(f._posto, f); }
            const segna = document.createComment(""); f.before(segna);
            prima.before(f);
            if (f.getBoundingClientRect().bottom - fondoT() >= sopra - 4) { segna.replaceWith(f); break; }
            segna.remove();
            if (prima.matches("h3, h4")) break;
          }
        });
        fineParagrafi();
        chiudiMargine();
        return;
      }
      const OK = 12;
      figs.forEach(f => {
        if (!f.parentNode.matches(".paragrafo")) {            // dentro un riquadro
          if (basta(f, accantoDentro(f))) return;
          if (ottimizza(f, () => accantoDentro(f)) <= OK) return;
          // il testo del riquadro è troppo corto: la figura esce e si mette a fianco del riquadro
          const box = f.parentNode.closest(".paragrafo > *");
          if (!box) return;
          f.style.width = "";
          if (!f._posto) { f._posto = document.createComment("posto figura"); f.parentNode.insertBefore(f._posto, f); }
          box.parentNode.insertBefore(f, box);
        }
        // A) solo il testo che segue, con la larghezza migliore
        if (basta(f, accanto(f, false))) return;
        if (ottimizza(f, () => accanto(f, false)) <= OK) return;
        // B) anche i riquadri che seguono si mettono a fianco
        f.style.width = "";
        if (basta(f, accanto(f, true))) return;
        if (ottimizza(f, () => conRiq(f)) <= OK) return;
        // C) la figura sale accanto a ciò che la precede (testo o riquadri dello stesso argomento)
        f.style.width = "";
        let su = f.previousElementSibling, h = accanto(f, true);
        while (su && (testo(su) || riquadro(su)) && !titolo(su) && !basta(f, h)) {
          if (!f._posto) { f._posto = document.createComment("posto figura"); f.parentNode.insertBefore(f._posto, f); }
          f.parentNode.insertBefore(f, su); h = accanto(f, true); su = f.previousElementSibling;
        }
        // D) larghezza migliore nella posizione finale
        if (!basta(f, h) && ottimizza(f, () => conRiq(f)) > OK) {
          // E) ultima possibilità: anche il sottotitolo che segue (e ciò che introduce) va a fianco
          if (ottimizza(f, () => conRiq(f, true)) > OK) { f.style.width = ""; conRiq(f); ottimizza(f, () => conRiq(f)); }
        }
      });
    };
    requestAnimationFrame(() => requestAnimationFrame(calcola));
    app.querySelectorAll(".fig-testo img").forEach(i => { if (!i.complete) i.addEventListener("load", calcola, { once: true }); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(calcola);
    clearTimeout(figureSchermo.t); figureSchermo.t = setTimeout(calcola, 600);
    if (!figureSchermo.ascolta) {
      figureSchermo.ascolta = true;
      let tt; window.addEventListener("resize", () => { clearTimeout(tt); tt = setTimeout(() => app.querySelector(".fig-testo") && figureSchermo(), 200); });
    }
  }
  /* ---------- NOTE A MARGINE DELLA TEORIA (sito; 11/12/2026, decisione del docente) ----------
     Rimandi agli esercizi, generati dai dati degli esercizi: per ogni paragrafo l'intervallo
     dei numeri, i gruppi con un titolo proprio e «Controlla cosa sai»; accanto a un sottotitolo
     il gruppo di esercizi con lo stesso argomento. Sugli schermi larghi stanno nella colonna
     laterale, altrimenti sono un riquadro piccolo nel testo. Non vanno nei PDF. */
  const GENERICI = /^(capire|calcolare|usare|altri esercizi|-)?$/i;
  function mappaEsercizi(cap) {
    const E = cap.esercizi || {}, out = {}; let n = 0;
    cap.paragrafi.forEach(p => {
      const m = out[p.id] = { da: 0, a: 0, gruppi: [], punti: [] };
      segmenti(E[p.id]).forEach(sg => {
        if (sg.punto) { m.punti.push({ id: "punto-" + p.id + (sg.n ? "-" + sg.n : ""), tit: sg.punto, quanti: sg.gruppi.reduce((t, g) => t + g.es.length, 0) }); return; }
        const base = sg.k ? `e-${p.id}-${sg.k}` : "e-" + p.id;
        sg.gruppi.forEach((g, j) => {
          if (!g.es.length) return;
          const da = n + 1; n += g.es.length;
          if (!m.da) m.da = da; m.a = n;
          const tit = (g.tit || "").replace(/<[^>]+>/g, "").trim();
          m.gruppi.push({ id: `${base}-${j}`, tit, da, a: n, generico: GENERICI.test(tit) });
        });
      });
    });
    return out;
  }
  const parole = t => t.toLowerCase().replace(/<[^>]+>/g, " ").replace(/[^a-zà-ù0-9ℕℤℚℝ ]/g, " ")
    .split(/\s+/).filter(w => w.length > 2 && !/^(con|del|della|delle|dei|degli|nel|nella|nelle|per|fra|tra|una|uno|gli|le|che|più|alle|alla|agli|sui|sul|dal|dalla|dalle)$/.test(w));
  function simili(a, b) {
    const A = parole(a), B = parole(b); if (!A.length || !B.length) return false;
    const comuni = A.filter(w => B.includes(w)).length;
    return comuni >= Math.min(2, A.length, B.length) && comuni >= Math.ceil(Math.min(A.length, B.length) * 0.6);
  }
  const intervallo = (da, a) => da === a ? `esercizio ${da}` : `esercizi da ${da} a ${a}`;
  const TIPI_NOTA = { ricorda: "Ricorda", parole: "Parole chiave · In English", volo: "Al volo" };
  const normTit = t => t.toLowerCase().replace(/[“”"'’«»]/g, "").replace(/\s+/g, " ").trim();
  function noteScritte(cap) {          // Ricorda, Parole chiave, Al volo (campo margine del capitolo)
    const MG = cap.margine || {}, ORD = { ricorda: 0, parole: 1, volo: 2 };
    cap.paragrafi.forEach(p => (MG[p.id] || []).slice().sort((x, y) => (ORD[x.tipo] ?? 9) - (ORD[y.tipo] ?? 9)).forEach(n => {
      const sez = app.querySelector(`section.paragrafo#${CSS.escape(p.id)}`); if (!sez) return;
      const vai = n.vai ? (() => {          // "p3" nello stesso capitolo, "cap1:p8" in un altro
        const [cid, pid] = n.vai.includes(":") ? n.vai.split(":") : [cap.id, n.vai];
        const c = L.capitoli[cid], q = c && c.paragrafi.find(x => x.id === pid);
        if (!q) return "";
        const dove = cid === cap.id ? "paragrafo " + q.n : `cap. ${numeroCap(percNum, cid)}${altraDisc(cap.id, cid)}, paragrafo ${q.n}`;
        return `<p class="nm-vai"><a href="${linkCap(cid)}" data-salta="${pid}">→ ${dove}, ${q.titolo.replace(/<[^>]+>/g, "")}</a></p>`; })() : "";
      const html = `<aside class="nota-margine nm-${n.tipo}"><span class="nm-tipo">${TIPI_NOTA[n.tipo] || n.tipo}</span>${n.html}${vai}</aside>`;
      if (n.dove === "inizio") return dopoNote(sez.querySelector("h2"), html);
      if (n.dove === "fine") return finale(sez).insertAdjacentHTML("beforeend", html);
      const h = [...sez.querySelectorAll(":scope > h3")].find(x => normTit(x.textContent).includes(normTit(n.dove)));
      dopoNote(h || sez.querySelector("h2"), html);
    }));
  }
  // contenitore delle note di fine paragrafo: nella colonna laterale finisce esattamente
  // con la fine del paragrafo (position absolute, bottom 0); se urterebbe una figura torna nel flusso
  function finale(sez) {
    let f = sez.querySelector(":scope > .nm-fine");
    if (!f) {
      const ultimo = [...sez.children].reverse().find(x => !x.matches(".fig-testo, .nota-margine")) || sez.lastElementChild;
      ultimo.insertAdjacentHTML("beforebegin", '<div class="nm-fine"></div>');
      f = sez.querySelector(":scope > .nm-fine");
    }
    return f;
  }
  // inserisce dopo un titolo, in coda alle note già messe lì (così l'ordine resta quello voluto)
  function dopoNote(el, html) {
    let x = el; while (x.nextElementSibling && x.nextElementSibling.matches(".nota-margine")) x = x.nextElementSibling;
    x.insertAdjacentHTML("afterend", html);
  }
  function noteMargine(cap) {
    noteScritte(cap);
    if (cap.esercizi) noteEsercizi(cap);
    noteCellulare();
  }
  function noteEsercizi(cap) {
    const M = mappaEsercizi(cap), hashEs = linkCap(cap.id) + "-esercizi";
    const link = (id, testo) => `<a href="${hashEs}" data-salta="${id}">${testo}</a>`;
    cap.paragrafi.forEach(p => {
      const sez = app.querySelector(`section.paragrafo#${CSS.escape(p.id)}`), m = M[p.id];
      if (!sez || !m || !m.da) return;
      const propri = m.gruppi.filter(g => !g.generico);
      const nota = `<aside class="nota-margine nm-esercizi" aria-label="Esercizi del paragrafo ${p.n}">
        <span class="nm-tipo">Esercizi</span>
        <p>${link("e-" + p.id, `<b>Paragrafo ${p.n}</b> · ${intervallo(m.da, m.a)}`)}</p>
        ${propri.length ? `<ul>${propri.map(g => `<li>${link(g.id, `${g.tit} <span class="nm-num">${g.da === g.a ? g.da : g.da + "–" + g.a}</span>`)}</li>`).join("")}</ul>` : ""}
        ${m.punti.map(pt => `<p class="nm-punto">${link(pt.id, `Controlla cosa sai${m.punti.length > 1 ? " · " + pt.tit : ""}`)}</p>`).join("")}
      </aside>`;
      // in fondo al paragrafo: si studia la teoria, poi ci si allena
      finale(sez).insertAdjacentHTML("beforeend", nota);
      // accanto ai sottotitoli: il gruppo di esercizi sullo stesso argomento
      sez.querySelectorAll(":scope > h3").forEach(h => {
        const g = propri.filter(g => simili(h.textContent, g.tit));
        if (!g.length) return;
        dopoNote(h, `<aside class="nota-margine nm-esercizi nm-breve"><span class="nm-tipo">Esercizi</span>${g.map(x => `<p>${link(x.id, `${x.tit} · ${x.da === x.a ? "esercizio " + x.da : "da " + x.da + " a " + x.a}`)}</p>`).join("")}</aside>`);
      });
    });
  }
  document.addEventListener("toggle", e => { if (e.target.closest && e.target.closest(".nota-margine")) figureSchermo(); }, true);
  document.addEventListener("click", e => { if (e.target.closest(".riquadro-testa, .curiosita") && app.querySelector(".teoria-pagina")) setTimeout(figureSchermo, 450); });
  /* ---------- NOTE A MARGINE SUL CELLULARE (11/12/2026, scelta del docente: «C + D») ----------
     Sotto il titolo del paragrafo le etichette Ricorda e Parole chiave (si aprono in un foglio dal
     basso); in fondo al paragrafo una striscia a schede con Al volo ed Esercizi. Le note originali
     restano per computer e tablet; il CSS mostra l'una o l'altra versione secondo la larghezza. */
  function noteCellulare() {
    app.querySelectorAll("section.paragrafo").forEach(sez => {
      const note = [...sez.querySelectorAll(".nota-margine")];
      if (!note.length) return;
      const di = k => note.filter(n => n.classList.contains("nm-" + k));
      const chip = [["ricorda", "Ricorda"], ["parole", "Parole chiave"]].filter(([k]) => di(k).length);
      if (chip.length) {
        const riga = document.createElement("div"); riga.className = "nm-chip-riga";
        chip.forEach(([k, t]) => {
          const q = di(k), b = document.createElement("button");
          b.type = "button"; b.className = "nm-chip nm-chip-" + k;
          b.textContent = t + (k === "parole" ? " · " + q.reduce((a, x) => a + x.querySelectorAll("dt").length, 0) : "");
          b.setAttribute("aria-haspopup", "dialog");
          b.addEventListener("click", () => apriFoglio(t, q));
          riga.appendChild(b);
        });
        sez.querySelector("h2").after(riga);
      }
      const schede = [["volo", "Al volo", di("volo")], ["esercizi", "Esercizi", di("esercizi").filter(n => !n.classList.contains("nm-breve"))]].filter(x => x[2].length);
      if (schede.length) {
        const r = document.createElement("div"); r.className = "nm-ripasso";
        r.innerHTML = `<div class="nm-tab-riga" role="tablist">${schede.map((x, i) => `<button type="button" role="tab" aria-selected="${!i}" class="${i ? "" : "on"}">${x[1]}</button>`).join("")}</div>`
          + schede.map((x, i) => `<div class="nm-pannello" role="tabpanel" ${i ? "hidden" : ""}>${x[2].map(n => n.innerHTML).join("")}</div>`).join("");
        r.querySelectorAll(".nm-pannello .nm-tipo").forEach(t => t.remove());
        r.querySelectorAll("[role=tab]").forEach((b, i) => b.addEventListener("click", () => {
          r.querySelectorAll("[role=tab]").forEach((x, j) => { x.classList.toggle("on", i === j); x.setAttribute("aria-selected", i === j); });
          r.querySelectorAll(".nm-pannello").forEach((x, j) => x.hidden = i !== j);
        }));
        const ultimo = [...sez.children].reverse().find(x => !x.matches(".fig-testo, .nota-margine, .nm-fine")) || sez.lastElementChild;
        ultimo.after(r);
      }
    });
  }
  function apriFoglio(titolo, note) {
    chiudiFoglio();
    const f = document.createElement("div");
    f.className = "nm-foglio"; f.setAttribute("role", "dialog"); f.setAttribute("aria-label", titolo); f.tabIndex = -1;
    f.innerHTML = `<button type="button" class="nm-chiudi">Chiudi ✕</button>` + note.map(n => n.outerHTML).join("");
    f.querySelectorAll(".nota-margine + .nota-margine .nm-tipo").forEach(t => t.remove());   // il titolo una volta sola
    f.querySelector(".nm-chiudi").addEventListener("click", chiudiFoglio);
    f.addEventListener("click", e => { if (e.target.closest("a[data-salta]")) setTimeout(chiudiFoglio, 0); });
    document.body.appendChild(f); f.focus();
  }
  function chiudiFoglio() { document.querySelectorAll(".nm-foglio").forEach(x => x.remove()); }
  document.addEventListener("keydown", e => { if (e.key === "Escape") chiudiFoglio(); });
  window.addEventListener("hashchange", chiudiFoglio);
  /* collegamenti fra teoria ed esercizi: cambia pagina e scorre fino al punto giusto */
  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-salta]"); if (!a) return;
    e.preventDefault();
    const h = a.getAttribute("href"), id = a.dataset.salta;
    const scorri = () => { const t = document.getElementById(id); if (t) t.scrollIntoView({ behavior: "instant", block: "start" }); };
    if (location.hash === h) scorri(); else { window.__vaiDopo = id; location.hash = h; }
  });
  /* teoria: storia (apertura) + paragrafi + teoria in sintesi (chiusura) */
  function corpoTeoria(cap) {
    return (cap.storia ? `<section class="paragrafo storia" id="storia"><h2><span class="num">✦</span>Prima del come… perché?</h2>${cap.storia}</section>` : "")
      + (cap.introduzione ? `<section class="paragrafo introduzione" id="introduzione"><h2><span class="tit">Introduzione</span></h2>${cap.introduzione}</section>` : "")   // Scacchi, capitolo 1: testo aperto al posto di «Prima del come… perché?»
      + cap.paragrafi.map(p => `<section class="paragrafo" id="${p.id}"><h2><span class="num">${p.n}</span><span class="tit">${p.titolo}</span></h2>${p.html}</section>`).join("")
      + (cap.sintesi ? `<section class="paragrafo sintesi" id="sintesi"><h2><span class="num">✦</span>Teoria in sintesi</h2><div class="sint-griglia">${cap.sintesi}</div></section>` : "");
  }
  function testata(cap, es, stampa) {
    const sotto = !es ? cap.sottotitolo : stampa ? "Prova da solo. Dove serve, il risultato è tra parentesi quadre; gli svolgimenti completi sono nel sito."
      : "Prova da solo. Sotto ogni esercizio puoi aprire lo svolgimento con la soluzione.";
    return `<header class="testata-capitolo ${es ? "esercizi" : ""}"><span class="grande">${cap.numero}</span><div class="cap">Capitolo ${cap.numero} · ${es ? "Esercizi" : "Teoria"}</div>
      <h1>${cap.titolo}</h1><p>${sotto}</p></header>`;
  }
  function collegaIndice(radice, sel) {
    const link = radice.querySelectorAll("[data-vai]");
    link.forEach(a => a.addEventListener("click", e => { e.preventDefault(); const tenda = a.dataset.vai === "storia" && document.querySelector("#storia .riquadro:not(.aperto) .riquadro-testa"); if (tenda) tenda.click(); document.getElementById(a.dataset.vai).scrollIntoView({ behavior: "smooth" }); }));
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(v => v.forEach(x => {
      if (x.isIntersecting && [...link].some(a => a.dataset.vai === x.target.id)) link.forEach(a => a.classList.toggle("attivo", a.dataset.vai === x.target.id));
    }), { rootMargin: "-30% 0px -60% 0px" });
    radice.querySelectorAll(sel || ".paragrafo").forEach(s => io.observe(s));
  }

  /* ---------- PAGINA 5: esercizi del capitolo ---------- */
  const PALLINI = l => "●".repeat(l) + "○".repeat(3 - l);
  const LIV = ["", "facile", "medio", "impegnativo"];
  function htmlEsercizio(e, nr, stampa) {
    const ILL = window.ILLUSTRAZIONI || {};
    let fig = "";
    if (e.f) fig = e.f.startsWith("<svg") ? `<div class="fig ${e.f.includes('viewBox="0 0 520') ? "larga" : e.f.includes("data-media") ? "media" : ""}">${e.f}</div>` : (ILL[e.f] ? `<div class="fig icona">${ILL[e.f]}</div>` : "");
    const caselle = `<span class="vf"><span>V</span><span>F</span></span>`;
    const voci = e.v ? `<ol class="voci ${e.v.some(x => /<svg/.test(x)) ? "figure" : (e.col && !e.vf ? "col colonne" + e.col : (e.vi && !e.vf ? "affiancate" : ""))}">${e.v.map((x, i) => `<li><span><b>${"abcdefghijklmn"[i]}.</b> ${x}</span>${e.vf ? caselle : ""}</li>`).join("")}</ol>` : "";
    const opzioni = e.o ? `<ol class="opzioni">${e.o.map((x, i) => `<li><span class="lettera">${"ABCDE"[i]}</span><span>${x}</span></li>`).join("")}</ol>` : "";
    const assoc = e.assoc ? `<div class="associa"><ol>${e.assoc.sx.map(x => `<li>${x}</li>`).join("")}</ol><ol type="a">${e.assoc.dx.map(x => `<li>${x}</li>`).join("")}</ol></div>` : "";
    const svolg = (e.p ? `<ul class="passi">${e.p.map(x => `<li><span class="eq">${x}</span></li>`).join("")}</ul>` : "") + (e.sv ? `<p>${e.sv}</p>` : "");
    const tag = e.tag ? `<span class="tag">${e.tag}</span> ` : "";
    const punti = e.pt ? `<span class="punteggio">…… / ${e.pt}</span>` : "";
    /* nei PDF il risultato delle espressioni e dei problemi compare tra parentesi quadre */
    const PROBLEMI = /MATEMATICA NELLA REALTÀ|EDUCAZIONE FINANZIARIA|FISICA|SCIENZE|INFORMATICA/;
    let ris = "";
    if (stampa && typeof e.r === "string") ris = e.r;
    else if (stampa && !e.nr && !e.vf && !e.o && !e.assoc && typeof e.s === "string" && !/<(table|svg|br)/.test(e.s)) {
      if (e.p || e.r) ris = e.p && e.s.includes(" = ") ? e.s.slice(e.s.lastIndexOf(" = ") + 3) : e.s;
      else if (!e.v && !e.f && e.s.length < 60 && !/SPIEGA CON|ESEMPIO|COMPLETA|TROVA L|TEST|ASSOCIA/.test(e.tag || "") &&
               ((e.tag && PROBLEMI.test(e.tag)) || (e.t || "").replace(/<[^>]+>/g, "").length > 110)) ris = e.s;
    }
    const risultato = ris ? `<span class="ris">[${ris}]</span>` : "";
    const cons = e.cons ? `<p class="istruzione consegna"><b>${e.consN > 1 ? `Esercizi da ${nr} a ${nr + e.consN - 1}` : `Esercizio ${nr}`}</b> &ensp; ${e.cons}</p>` : "";
    return `${cons}<div class="esercizio"><div class="nr"><span>${nr}</span><b class="punti" title="${LIV[e.l]}">${PALLINI(e.l)}</b></div><div class="corpo">
      ${fig}${e.tito ? `<p class="es-tito">${e.tito}</p>` : ""}${(e.t || e.tag) ? `<p class="testo">${tag}${e.t || ""}${risultato}</p>` : risultato}${voci}${opzioni}${assoc}${punti}${e.sx || ""}
      ${stampa ? "" : `<button class="mostra-svolg" aria-expanded="false">Mostra svolgimento e soluzione</button>
      <div class="svolgimento"><div>${svolg}<div class="sol-finale"><b>Soluzione</b>${e.s}</div></div></div>`}
    </div></div>`;
  }
  function htmlBox(b, stampa) {
    /* LE BASI: fascia blu con il numero grande (scelta del docente, 04/12/2026) */
    const mb = b.tipo === "fondamentali" && /^LE BASI (\d+)\s*[—–-]\s*(.*)$/s.exec(b.titolo);
    const tit = mb ? `<span class="lb-num"><small>LE BASI</small>${mb[1]}</span><span class="lb-tit">${mb[2]}</span>` : b.titolo;
    return `<div class="box-es box-${b.tipo}"><div class="box-titolo">${tit}</div><div class="box-corpo">${b.html}</div>${b.sol && !stampa ? `<button class="mostra-svolg" aria-expanded="false">Mostra svolgimento e soluzione</button><div class="svolgimento"><div><div class="sol-finale">${b.sol}</div></div></div>` : ""}</div>`;
  }
  function htmlGruppi(gruppi, contatore, idBase, stampa) {
    return gruppi.map((g, j) => {
      const box = g.box ? htmlBox(g.box, stampa) : "";
      const prima = g.box && g.box.tipo !== "agenda";
      return `<div class="gruppo" id="${idBase}-${j}">${g.tit ? `<h3>${g.tit}</h3>` : ""}${prima ? box : ""}${g.istr ? `<p class="istruzione">${g.istr}</p>` : ""}
        ${g.es.map(e => htmlEsercizio(e, contatore(), stampa)).join("")}${prima ? "" : box}</div>`;
    }).join("");
  }
  /* divide i gruppi di un paragrafo in blocchi consecutivi: esercizi normali e "Controlla cosa sai" (anche a metà paragrafo) */
  function segmenti(gruppi) {
    const out = []; let np = 0, nn = 0;
    (gruppi || []).forEach(g => {
      const ult = out[out.length - 1];
      if (g.punto) {
        if (ult && ult.punto === g.punto) ult.gruppi.push(g);
        else out.push({ punto: g.punto, gruppi: [g], n: np++ });
      } else if (ult && !ult.punto) ult.gruppi.push(g);
      else out.push({ gruppi: [g], k: nn++ });
    });
    return out;
  }
  function corpoEsercizi(cap, stampa) {
    let n = 0; const cont = () => ++n;
    const E = cap.esercizi, FIN = cap.finali || [];
    const sezPar = p => segmenti(E[p.id]).map(sg => (sg.id = "punto-" + p.id + (sg.n ? "-" + sg.n : ""), sg)).map(sg => sg.punto
      ? (() => { let k = 0; return `<section class="paragrafo ex punto" id="${sg.id}"><div class="punto-testa"><span>CONTROLLA COSA SAI</span><h2>${sg.punto}</h2></div>${htmlGruppi(sg.gruppi, () => ++k, sg.id, stampa)}</section>`; })()
      : `<section class="paragrafo ex${sg.k ? " seguito" : ""}" id="${sg.k ? `e-${p.id}-${sg.k}` : "e-" + p.id}">${sg.k ? "" : `<h2><span class="num">${p.n}</span><span class="tit">${p.titolo}</span></h2>${stampa ? "" : `<a class="torna-teoria" href="${linkCap(cap.id)}" data-salta="${p.id}">← Teoria del paragrafo ${p.n}</a>`}`}${htmlGruppi(sg.gruppi, cont, (sg.k ? `e-${p.id}-${sg.k}` : "e-" + p.id), stampa)}</section>`).join("");
    const sezFin = f => { let k = 0; return `<section class="paragrafo ex finale ${f.id}" id="fin-${f.id}"><div class="finale-testa"><h2>${f.titolo}</h2>${f.durata ? `<span class="durata">⏱ ${f.durata}</span>` : ""}</div>${htmlGruppi(f.gruppi, () => ++k, "fin-" + f.id, stampa)}${f.id === "verifica" ? '<p class="totale">Il tuo punteggio …… / 100</p>' : ""}</section>`; };
    return cap.paragrafi.map(sezPar).join("") + FIN.map(sezFin).join("");
  }
  function esercizi(cap) {
    imposta(briciolePrima(cap).concat([[`Cap. ${cap.numero} · Esercizi`, linkCap(cap.id) + "-esercizi"]]));
    const E = cap.esercizi, FIN = cap.finali || [];
    app.innerHTML = `<div class="capitolo pag-esercizi">
      <aside class="indice-laterale"><h4>Esercizi · Cap. ${cap.numero}</h4><ol>${cap.paragrafi.map(p => `<li><a href="${linkCap(cap.id)}-esercizi" data-vai="e-${p.id}"><b>${p.n}</b><span>${p.titolo}</span></a>${segmenti(E[p.id]).some(g => g.punto) ? `<ol>${segmenti(E[p.id]).filter(g => g.punto).map((g, i, t) => `<li><a href="${linkCap(cap.id)}-esercizi" data-vai="punto-${p.id}${g.n ? "-" + g.n : ""}">${t.length > 1 ? "Controlla cosa sai · " + g.punto : "Controlla cosa sai"}</a></li>`).join("")}</ol>` : ""}</li>`).join("")}
        ${FIN.map(f => `<li><a href="${linkCap(cap.id)}-esercizi" data-vai="fin-${f.id}"><b>✦</b>${f.titolo}</a></li>`).join("")}</ol>
        <div class="azioni"><a class="bottone b-teoria" href="${linkCap(cap.id)}">‹ Torna alla teoria</a></div></aside>
      <article>${testata(cap, true)}
        <div class="barra-esercizi"><span class="legenda">Livelli di difficoltà ●○○ facile · ●●○ media · ●●● impegnativa</span></div>
        ${corpoEsercizi(cap, false)}
      </article></div>`;
    app.querySelectorAll(".mostra-svolg").forEach(b => b.addEventListener("click", () => {
      const s = b.nextElementSibling, on = !s.classList.contains("vis");
      s.classList.toggle("vis", on); b.setAttribute("aria-expanded", on); b.textContent = on ? "Nascondi svolgimento e soluzione" : "Mostra svolgimento e soluzione";
    }));
    collegaIndice(app, ".paragrafo");
    schede(cap, true); navBasso(true); if (window.SCACCHI) SCACCHI.attiva(app);
  }


  /* ---------- NOTE SULLE DISPENSE, LICENZA E CREDITI DELLE IMMAGINI ---------- */
  function noteDati() { return (window.SCUOLA && SCUOLA.note) || {}; }
  function htmlCrediti(chiavi) {
    const F = window.CREDITI_FOTO || {};
    const k = (chiavi || Object.keys(F)).filter(x => F[x]);
    if (!k.length) return "";
    return `<ul class="crediti-lista">${k.map(x => { const f = F[x];
      return `<li><b>${f[0]}</b>, ${f[1]}, ${f[2]}, <a href="${f[3]}" target="_blank" rel="noopener">Wikimedia Commons</a></li>`; }).join("")}</ul>`;
  }
  function htmlNote(stampa, chiaviFoto) {
    const N = noteDati();
    const chi = (N.autori ? `Le dispense sono scritte e revisionate da ${N.autori}${N.scuola ? ", " + N.scuola : ""}.`
      : `Le dispense sono scritte e revisionate dai docenti della scuola${N.scuola ? ", " + N.scuola : ""}.`)
      + ` Sono materiale didattico digitale elaborato dalla scuola ai sensi dell'art. 15, comma 2-bis, del decreto-legge 112/2008 (legge 133/2008), ${N.supervisore ? "sotto la supervisione del " + N.supervisore + ", docente supervisore," : "con un docente supervisore"} e con la collaborazione degli studenti delle sue classi.`;
    const lic = `<a href="${N.licenzaLink}" target="_blank" rel="noopener">Creative Commons Attribuzione – Condividi allo stesso modo 4.0 Internazionale (${N.licenza})</a>`;
    const segn = N.segnalazioni
      ? (stampa ? `Per segnalare un errore si usa il modulo anonimo indicato nel sito (${N.segnalazioni}).`
                : `<a class="bottone b-segnala" href="${N.segnalazioni}" target="_blank" rel="noopener">Segnala un errore</a> Il modulo è anonimo: indica il capitolo, il numero dell'esercizio o il paragrafo e che cosa non va.`)
      : "Se trovi un errore (un risultato sbagliato, una frase poco chiara, un refuso) avvisa il tuo docente, indicando il capitolo, il numero dell'esercizio o il paragrafo e che cosa non va. Ogni segnalazione viene controllata e corretta.";
    return `<section class="note-dispense${stampa ? " note-pdf" : ""}" id="note-dispense">
      <h2>Note sulle dispense</h2>
      <p>${chi} Il riferimento per gli argomenti sono le Indicazioni nazionali per i licei. Testi, esempi, esercizi e figure sono originali.</p>
      <p><b>Licenza.</b> Il materiale è distribuito con licenza ${lic}. Si può copiare, stampare, modificare e condividere liberamente, anche in classe, citando la fonte e distribuendo le eventuali modifiche con la stessa licenza.</p>
      <p><b>Ultimo aggiornamento.</b> ${N.aggiornamento || ""}</p>
      <p id="segnala"><b>Come segnalare un errore.</b> ${segn}</p>
      ${stampa ? "" : `<h3 id="accessibilita">Dichiarazione di accessibilità</h3>
      <p>Il sito vuole essere usabile da tutti gli studenti, compresi quelli con disabilità, con DSA o con altri bisogni educativi speciali (legge 4/2004, criteri WCAG 2.1 livello AA). Ultima verifica: ${N.verificaAccessibilita || ""}, con controlli automatici su tutte le pagine e prove con la tastiera e su cellulare.</p>
      <p><b>Cosa c'è.</b> Testi con contrasto sufficiente; sito usabile con la sola tastiera (il link «Vai al contenuto» compare premendo Tab); figure con una descrizione per i lettori di schermo; animazioni con comandi accessibili e risultato scritto anche a parole; animazioni ferme per chi ha impostato «riduci movimento»; testo ingrandibile. Il pulsante <b>Aa</b> in basso a destra apre le opzioni di leggibilità: carattere ad alta leggibilità, testo più grande, più spazio fra righe e parole, colore dello sfondo, lettura ad alta voce del testo selezionato.</p>
      <p><b>Cosa non è ancora del tutto accessibile.</b> Le formule sono lette dai lettori di schermo come testo semplice; alcune figure hanno una descrizione generica, che sarà completata a mano; i PDF non hanno ancora la struttura completa per i lettori di schermo. Chi ha bisogno di una versione diversa di un capitolo può chiederla al docente.</p>
      <p><b>Segnalazioni.</b> Se qualcosa non si riesce a leggere o a usare, segnalalo come si fa per un errore (vedi sopra): la richiesta viene presa in carico.</p>
      <h3 id="privacy">Privacy e cookie</h3>
      <p>Informativa ai sensi degli articoli 13 e 14 del Regolamento (UE) 2016/679 (GDPR). Aggiornata il ${N.privacyAggiornata || ""}.</p>
      <p><b>Chi gestisce il sito.</b> Titolare: ${N.titolare || N.supervisore || "il docente supervisore"}. Contatto: ${N.contatto ? `<a href="mailto:${N.contatto}">${N.contatto}</a>` : "indirizzo email da inserire"}.</p>
      <p><b>Quali dati raccoglie il sito.</b> Nessuno. Non ci sono registrazioni né accessi con password, non si usano cookie, statistiche di visita, pubblicità o strumenti di tracciamento, e le pagine non caricano nulla da siti esterni: caratteri, immagini e programmi sono tutti dentro il sito. Per questo non compare nessun avviso sui cookie.</p>
      <p><b>Cosa resta sul tuo dispositivo.</b> Le scelte di leggibilità (pulsante <b>Aa</b>), il punto in cui sei arrivato, gli esercizi che segni come fatti e, nel corso di Scacchi, l'aspetto della scacchiera e l'elenco degli esercizi risolti, oltre all'ultimo indirizzo aperto (per preparare prima il suo sfondo), sono salvati solo nel tuo browser, non vengono inviati a nessuno e si cancellano con «Ripristina» (le scelte di leggibilità) o cancellando i dati del sito dal browser. Servono solo a far funzionare una scelta che fai tu, quindi non richiedono consenso. La lettura ad alta voce usa la sintesi vocale del tuo dispositivo; se scegli una voce «online» del browser, il testo selezionato viene elaborato dal produttore del browser.</p>
      <p><button type="button" class="b-cancella-studio" data-cancella-studio>Cancella segnalibro ed esercizi fatti</button></p>
      <p><b>Dove è ospitato il sito.</b> Il sito è pubblicato con GitHub Pages (GitHub, Inc., Stati Uniti). Come ogni server, GitHub registra per motivi tecnici e di sicurezza l'indirizzo IP di chi visita le pagine; il titolare del sito non vede questi dati e non li usa. GitHub li tratta come descritto nella sua <a href="https://docs.github.com/it/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">informativa sulla privacy</a>, che indica anche le garanzie per il trasferimento dei dati negli Stati Uniti.</p>
      <p><b>Segnalazioni.</b> L'eventuale modulo per segnalare un errore è anonimo: non scrivere nomi o altri dati personali.</p>
      <p><b>I tuoi diritti.</b> Per qualsiasi domanda sui dati personali puoi scrivere al contatto indicato sopra; per i dati registrati da GitHub puoi rivolgerti direttamente a GitHub. Hai comunque diritto di presentare reclamo al <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener">Garante per la protezione dei dati personali</a>.</p>`}
      ${!stampa && pon.some(d => d.crediti) ? `<h3 id="crediti-scacchi">Scacchi: pezzi, scacchiere e problemi</h3>${pon.map(d => d.crediti || "").join("")}` : ""}
      ${!stampa ? `<h3 id="crediti-sfondi">Sfondi animati</h3><p>Modelli 3D e disegni originali di queste dispense. La superficie della Luna viene da una mappa ricavata dai dati delle sonde NASA (pubblico dominio).</p><p>Sistema solare del Liceo Scientifico: mappe rielaborate (ridotte, con colori e contrasto ritoccati). Sole, Terra, Giove, Saturno con gli anelli, Urano e Nettuno: <a href="https://www.solarsystemscope.com/textures/" target="_blank" rel="noopener">Solar System Scope</a>, <a href="https://creativecommons.org/licenses/by/4.0/deed.it" target="_blank" rel="noopener">CC BY 4.0</a>. Mercurio, Venere e dettagli di Urano: Oleg Pluton, CC BY 4.0. Marte: Courtesy NASA/JPL-Caltech. Luna attorno alla Terra: Ruslan Kabatsayev, da dati NASA LROC, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.it" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Via Lattea: panorama di Axel Mellinger, Università di Potsdam. Queste ultime mappe provengono dal progetto <a href="https://stellarium.org/" target="_blank" rel="noopener">Stellarium</a>.</p><p>Cielo notturno di Conduzione del mezzo navale: posizione, luminosità e colore delle stelle dal catalogo Hipparcos (ESA), contorni della Via Lattea, attraverso <a href="https://github.com/ofrohn/d3-celestial" target="_blank" rel="noopener">d3-celestial</a> di Olaf Frohn.</p>` : ""}
      ${(window.CREDITI_FOTO && (!chiaviFoto || chiaviFoto.length)) ? `<h3 id="crediti">Crediti delle immagini</h3><p class="crediti-intro">Le foto sono solo illustrative e hanno licenze libere (pubblico dominio, CC0, CC BY, CC BY-SA).</p>${htmlCrediti(chiaviFoto)}` : ""}
    </section>`;
  }
  function paginaNote() {
    contesto = null;
    imposta([["Note sulle dispense", "#note"]]);
    app.innerHTML = `<div class="pagina-note contenitore"><h1 class="sr-only">Note sulle dispense</h1>${htmlNote(false)}</div>`;
  }
  /* piè di pagina del sito: licenza, note, crediti, segnalazioni */
  (function () {
    const p = document.createElement("footer");
    p.className = "piede";
    p.innerHTML = `<a href="#note">Note sulle dispense</a> · <a href="#note" data-vai-a="crediti">Crediti delle immagini</a> · <a href="#note" data-vai-a="segnala">Segnala un errore</a> · <a href="#note" data-vai-a="accessibilita">Accessibilità</a> · <a href="#note" data-vai-a="privacy">Privacy e cookie</a> · <a href="${(noteDati().licenzaLink) || "#note"}" target="_blank" rel="noopener license">Licenza ${noteDati().licenza || ""}</a>`;
    document.body.appendChild(p);
    p.addEventListener("click", e => {
      const a = e.target.closest("[data-vai-a]");
      if (!a) return;
      e.preventDefault();
      if (location.hash !== "#note") location.hash = "#note";
      setTimeout(() => { const t = document.getElementById(a.dataset.vaiA); if (t) t.scrollIntoView({ behavior: "smooth" }); }, 60);
    });
  })();

  /* ---------- versione per la stampa (usata per creare i PDF) ---------- */
  window.preparaStampa = function (tipo, opz) {
    barra.classList.add("nascosta");
    document.body.classList.add("pagina-stampa"); document.body.dataset.disc = discDi(tipo);
    const ma = /^anno(\d)$/.exec(tipo), annoPdf = ma ? +ma[1] : 0;
    const capitoli = annoPdf ? Object.values(L.capitoli).filter(c => c.anno === annoPdf && discDi(c.id) === "matematica") : [L.capitoli[tipo]];
    let h = "";
    if (annoPdf) {
      h += `<section class="copertina-pdf"><div style="font-size:60pt;font-family:var(--titoli)">∑</div><h1>Matematica</h1><p>${nomeAnno(annoPdf)} · Teoria ed esercizi</p></section>`;
      h += `<section class="indice-pdf contenitore"><h1>Indice</h1><ol>${capitoli.map(c => `<li><b>${c.titolo}</b><ol>${c.storia ? "<li class=\"extra\">Prima del come… perché?</li>" : ""}${c.paragrafi.map(p => `<li>${p.titolo}</li>`).join("")}${c.sintesi ? "<li class=\"extra\">Teoria in sintesi</li>" : ""}</ol></li>`).join("")}</ol></section>`;
    }
    h += capitoli.map((c, i) => `<div class="capitolo" data-cap="${c.id}">${testata(c, false)}${corpoTeoria(c)}</div>`
      + (c.esercizi ? `<div class="capitolo esercizi-stampa" data-cap="${c.id}">${testata(c, true, true)}${corpoEsercizi(c, true)}</div>` : "")
      /* righe per gli appunti in fondo al capitolo, se ne segue un altro (crea_pdf.js le allunga fino a fine pagina) */
      + (i < capitoli.length - 1 ? '<div class="appunti fine-capitolo"><span>Appunti</span></div>' : "")).join("");
    app.innerHTML = h;
    attivaRiquadri(app, true); attivaAnimazioni(app, true);
    /* in fondo al PDF: note sulle dispense e crediti delle sole foto presenti nel documento */
    const fotoUsate = [...new Set([...app.querySelectorAll("img.foto")].map(i => (i.getAttribute("src") || "").replace(/^.*\/|\.jpg$/g, "")))];
    app.insertAdjacentHTML("beforeend", htmlNote(true, fotoUsate));
    app.querySelectorAll(".anim").forEach(a => a.classList.add("affianca"));
    /* PDF con la colonna laterale della teoria (decisione del docente, 12/12/2026; vedi colonnaStampa) */
    if (opz && opz.colonna) {
      document.body.classList.add("pdf-colonna");
      app.querySelectorAll(".capitolo:not(.esercizi-stampa) > section.paragrafo:not(.storia):not(.sintesi)").forEach(s => s.classList.add("con-colonna"));
      /* esercizi: «← Teoria a pag. N» nel titolo del paragrafo (larghezza fissa: il numero vero, scritto alla fine, non sposta nulla) */
      app.querySelectorAll(".esercizi-stampa section.paragrafo.ex:not(.punto):not(.finale):not(.seguito) > h2").forEach(h => {
        h.insertAdjacentHTML("beforeend", `<span class="pdf-teoria" data-par="${h.parentNode.id.replace(/^e-/, "")}">← Teoria a pag. <span class="pdf-num">000</span></span>`); });
    }
    /* testo giustificato anche nei PDF (12/12/2026): gli operatori fra spazi non si allargano */
    operatoriFissi(app);
    /* titoli e istruzioni dei gruppi non restano soli in fondo alla pagina: li teniamo insieme al primo esercizio */
    /* il titolo di una sezione (Controlla cosa sai, Ripasso delle basi, Teoria in sintesi…) va insieme a ciò che segue */
    app.querySelectorAll("section.paragrafo").forEach(sez => {
      const t = sez.querySelector(":scope > .punto-testa, :scope > .finale-testa, :scope > h2");
      const dopo = t && t.nextElementSibling;
      if (dopo && (dopo.matches(".gruppo") || dopo.matches(".sint-griglia"))) dopo.insertBefore(t, dopo.firstChild);
    });
    app.querySelectorAll(".esercizi-stampa").forEach(c => {
      const h = c.querySelector(":scope > .testata-capitolo"), g = c.querySelector(".gruppo");
      if (h && g) g.insertBefore(h, g.firstChild);
    });
    app.querySelectorAll(".sint-griglia").forEach(g => {
      const t = g.firstElementChild, b = t && t.nextElementSibling;
      if (t && t.matches("h2") && b) { const w = document.createElement("div"); w.className = "tieni-insieme"; g.insertBefore(w, t); w.appendChild(t); w.appendChild(b); }
    });
    app.querySelectorAll(".gruppo").forEach(g => {
      const testa = []; let x = g.firstElementChild;
      while (x && x.matches("h2, h3, .istruzione, .punto-testa, .finale-testa, .testata-capitolo")) { testa.push(x); x = x.nextElementSibling; }
      if (!testa.length || !x || !x.matches(".esercizio, .box-es")) return;
      const w = document.createElement("div"); w.className = "tieni-insieme"; g.insertBefore(w, testa[0]);
      const tit = document.createElement("div"); tit.className = "titoli"; w.appendChild(tit);
      testa.forEach(e => tit.appendChild(e)); w.appendChild(x);
    });
  };
  /* Nei PDF gli elementi lunghi (più di un quarto di pagina) possono dividersi fra due pagine,
     così non restano grandi spazi bianchi; quelli corti restano interi. */
  window.spezzaLunghi = function (soglia) {
    soglia = soglia || 150; let n = 0;
    app.querySelectorAll(".tieni-insieme").forEach(w => { if (w.getBoundingClientRect().height > soglia * 0.6) w.classList.add("spezzabile"); });
    app.querySelectorAll(".esercizio").forEach(e => {
      if (e.getBoundingClientRect().height > soglia) { e.classList.add("spezzabile"); n++; }
    });
    return n;
  };
  /* Nei PDF i riquadri non si spezzano mai. Se un riquadro (o un blocco che non si può dividere) non entra
     nello spazio rimasto in fondo alla pagina, viene rimpicciolito quanto basta (fino al 68%, le figure e la sintesi fino al 60%); una figura affiancata al testo può invece scendere dopo il paragrafo che la segue,
     invece di lasciare un buco bianco. */
  const BLOCCHI = ".riquadro, .anim, .sint-blocco, .esempio, .definizione, .regola, .attenzione, .approfondimento, .box-es:not(:has(.lista-controllo)), table.tab-segni, table.tab, .fig-testo, .tieni-insieme, .esercizio:not(.spezzabile)";
  window.bloccoInizio = function (righe) {
    const norm = x => x.replace(/\s+/g, "").replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
    const r = norm(righe.join(" "));
    const lista = [...app.querySelectorAll(BLOCCHI)];
    let k = -1;
    lista.forEach((e, i) => { if (k < 0) { const t = norm(e.innerText).slice(0, 30); if (t.length > 6 && r.startsWith(t.slice(0, Math.min(30, r.length)))) k = i; } });
    if (k < 0) return null;
    const e = lista[k], id = e.dataset.k !== undefined ? +e.dataset.k : k;
    /* curiosità che seguono nello stesso paragrafo: possono salire a riempire il buco (sono riquadri indipendenti) */
    const sez = e.closest("section"), alt = [];
    for (let j = k + 1; j < lista.length && alt.length < 6; j++) {
      const x = lista[j];
      if (x.closest("section") !== sez) break;
      if (e.contains(x)) continue;
      if (x.matches(".riquadro")) alt.push([x.dataset.k !== undefined ? +x.dataset.k : j, Math.round(x.getBoundingClientRect().height)]);
    }
    /* G5 (revisione 12/12/2026): le dimostrazioni e costruzioni passo passo hanno testo e figura piccoli già al 100%, sotto l'85% non si leggono */
    const minimo = e.matches('.anim[data-anim="g5_passi"], .anim[data-anim="g7_passi"], .anim[data-anim="g6_passi"], .anim[data-anim="g8_passi"], .anim[data-anim="g10_passi"], .anim[data-anim="g12_passi"], .anim.g5-dimanim') ? 0.85 : e.matches(".fig-testo, .anim, .sint-blocco, .box-es") || e.querySelector(".sint-blocco, .box-es") ? 0.6 : 0.68;
    return [id, Math.round(e.getBoundingClientRect().height), minimo, e.matches(".fig-testo"), alt];
  };
  window.applicaZoom = function (lista, figure, sposta) {
    const el = [...app.querySelectorAll(BLOCCHI)];
    el.forEach((e, i) => { e.dataset.k = i; });   // numerazione fissa, prima di ogni spostamento
    /* una curiosità sale prima del blocco che non entrava, per riempire il buco in fondo alla pagina */
    (sposta || []).forEach(([a, b]) => { if (el[a] && el[b] && !el[a].contains(el[b])) el[b].before(el[a]); });
    /* una figura che non entra in fondo alla pagina scende dopo il paragrafo che la segue (resta affiancata al testo) */
    (figure || []).map(k => el[k]).forEach(f => {
      if (!f) return; let x = f.nextElementSibling;
      while (x && !x.matches("p")) { if (x.matches("h2, h3, .riquadro, .anim, .definizione, .regola")) return; x = x.nextElementSibling; }
      if (x) x.after(f);
    });
    lista.forEach(([k, f]) => { const e = el[k]; if (e && !e.closest("[style*=zoom]") && !e.querySelector("[style*=zoom]")) e.style.zoom = f; });
    return lista.length;
  };
  /* Dopo l'impaginazione: un'immagine resta a fianco del testo solo se il testo la "riempie";
     se resterebbe da sola a destra, viene centrata. */
  window.sistemaImmagini = function () {
    const flottanti = [...app.querySelectorAll(".anim.affianca, .fig-testo, .illustrazione, .esercizio .fig:not(.larga)")];
    const ferma = x => x.matches(".riquadro, .approfondimento, .definizione, .regola, .attenzione, .esempio, table, h2, h3, .formula, .anim, figure, .fig-testo, .gruppo, .mostra-svolg, .opzioni, .associa, .g5-dimfig, .g7-dimfig, .g8-dimfig");
    let cambiati = 0;
    flottanti.forEach(f => {
      if (f.classList.contains("centra")) return;
      const rf = f.getBoundingClientRect();
      let fondo = rf.top, x = f.nextElementSibling;
      while (x && !ferma(x)) { fondo = Math.max(fondo, x.getBoundingClientRect().bottom); if (x.getBoundingClientRect().top > rf.bottom) break; x = x.nextElementSibling; }
      if (rf.bottom - fondo > 28) { f.classList.remove("affianca"); f.classList.add("centra"); cambiati++; }
    });
    return cambiati;
  };

  /* ---------- COLONNA LATERALE DEI PDF (decisione del docente, 12/12/2026) ----------
     Nei PDF generati da ora la teoria ha il testo un po' più stretto e, a destra, una colonna con note
     piccole all'altezza del punto a cui si riferiscono: Esercizi (con il numero di pagina del PDF),
     Parole chiave · In English, Ricorda (senza link, con il riferimento scritto). Niente «Al volo».
     Le note sono position:absolute: non spostano mai il testo, quindi l'impaginazione resta quella
     calcolata da crea_pdf.js. Tre fasi, chiamate da crea_pdf.js dopo applicaZoom:
       "base"   punti d'aggancio vuoti (.pdf-slot) prima di ogni blocco dei paragrafi della teoria e
                in fondo, solo dove non cambiano l'impaginazione; segni (.pdf-segno) negli esercizi;
       "misura" come "base", ma punti e segni scrivono un codice zqNzq: crea_pdf.js lo cerca nel PDF
                e ricava pagina e altezza di ognuno (posizioni_pdf.py);
       "finale" con le posizioni misurate scrive i numeri di pagina, calcola dove va ogni nota
                (all'altezza del suo punto; se urta la nota di sopra scende; se in fondo alla pagina
                non c'è posto sale un poco, altrimenti passa in cima alla colonna della pagina dopo)
                e la aggancia al punto della stessa pagina più vicino, con un margine. */
  const PDFCOL = { H: 1009, SPAZIO: 9, SALITA: 120 };
  let pdfPunti = [];
  const rettangolo = x => { const r = x.getBoundingClientRect(); return [r.top, r.left, r.width, r.height].map(v => Math.round(v * 2) / 2).join(","); };
  window.colonnaStampa = function (fase, pos) {
    if (!document.body.classList.contains("pdf-colonna")) return null;
    pdfPunti = [];
    const segna = (el, chiave, dentro) => {
      const i = document.createElement("i"); i.className = dentro ? "pdf-segno" : "pdf-slot";
      if (dentro) el.prepend(i); else el.before(i);   // prepend: il segno sta in cima al numero, così non scivola alla pagina dopo (14/12/2026)
      i.dataset.n = pdfPunti.length; pdfPunti.push({ el: i, chiave });
      return i;
    };
    /* 1) punti d'aggancio nei paragrafi della teoria */
    app.querySelectorAll("section.paragrafo.con-colonna").forEach(sez => {
      const figli = [...sez.children].filter(x => !x.matches(".pdf-slot, .pdf-nota"));
      const prima = figli.map(rettangolo);
      figli.forEach(x => { const s = document.createElement("i"); s.className = "pdf-slot"; x.before(s); });
      const fine = document.createElement("i"); fine.className = "pdf-slot pdf-fine"; sez.appendChild(fine);
      /* un punto che cambia l'impaginazione (selettori come «.a + .b») si toglie */
      for (let giro = 0; giro < 3; giro++) {
        let tolti = 0;
        figli.forEach((x, i) => { if (rettangolo(x) !== prima[i] && x.previousElementSibling && x.previousElementSibling.matches(".pdf-slot")) { x.previousElementSibling.remove(); tolti++; } });
        if (!tolti) break;
      }
      const cap = sez.closest(".capitolo").dataset.cap;
      sez.querySelectorAll(":scope > .pdf-slot").forEach((s, k) => { s.dataset.n = pdfPunti.length; pdfPunti.push({ el: s, chiave: k ? "" : cap + "|t-" + sez.id, sez }); });
    });
    /* 2) segni negli esercizi: inizio di ogni paragrafo, di ogni gruppo e di ogni «Controlla cosa sai» */
    app.querySelectorAll(".capitolo.esercizi-stampa").forEach(c => {
      const cap = c.dataset.cap;
      c.querySelectorAll("section.paragrafo.ex[id]").forEach(s => { const h = s.querySelector(".esercizio > .nr") || s.querySelector("h2"); if (h) segna(h, cap + "|" + s.id, true); });   // pagina del primo esercizio, non del titolo (14/12/2026)
      c.querySelectorAll(".gruppo[id]").forEach(g => { const nr = g.querySelector(".esercizio > .nr"); if (nr) segna(nr, cap + "|" + g.id, true); });
    });
    if (fase === "misura") { pdfPunti.forEach((x, n) => { x.el.textContent = "zq" + n + "zq"; }); return pdfPunti.length; }
    if (fase !== "finale" || !pos) return pdfPunti.length;
    /* ---- fase finale ---- */
    const dove = {};                       // chiave → [pagina, y]
    pdfPunti.forEach((x, n) => { if (x.chiave && pos[n]) dove[x.chiave] = pos[n]; });
    const pag = chiave => (dove[chiave] || [0])[0] || "?";
    app.querySelectorAll(".pdf-teoria").forEach(t => {
      const cap = t.closest(".capitolo").dataset.cap; t.querySelector(".pdf-num").textContent = pag(cap + "|t-" + t.dataset.par); });
    const pulisci = h => h.replace(/<a\b[^>]*>|<\/a>/g, "");
    const note = [];                       // { html, slot, fine, ordine }
    const slotDopo = el => { let x = el.nextElementSibling; while (x && !x.matches(".pdf-slot")) x = x.nextElementSibling; return x; };
    app.querySelectorAll(".capitolo[data-cap]:not(.esercizi-stampa)").forEach(capEl => {
      const cap = L.capitoli[capEl.dataset.cap]; if (!cap) return;
      const MG = cap.margine || {}, ORD = { ricorda: 0, parole: 1 };
      const M = cap.esercizi ? mappaEsercizi(cap) : {};
      cap.paragrafi.forEach(p => {
        const sez = capEl.querySelector(`section.paragrafo.con-colonna#${CSS.escape(p.id)}`); if (!sez) return;
        const h2 = sez.querySelector(":scope > h2"), fineSlot = sez.querySelector(":scope > .pdf-slot.pdf-fine");
        const punto = d => {                // punto d'aggancio di una nota scritta nei dati
          if (d === "fine") return [fineSlot, true];
          if (d === "inizio") return [slotDopo(h2) || fineSlot, false];
          const h = [...sez.querySelectorAll(":scope > h3")].find(x => normTit(x.textContent).includes(normTit(d)));
          return [slotDopo(h || h2) || fineSlot, false];
        };
        (MG[p.id] || []).filter(n => n.tipo in ORD).slice().sort((x, y) => ORD[x.tipo] - ORD[y.tipo]).forEach(n => {
          let vai = "";
          if (n.vai) {
            const [cid, pid] = n.vai.includes(":") ? n.vai.split(":") : [cap.id, n.vai];
            const c = L.capitoli[cid], q = c && c.paragrafi.find(x => x.id === pid);
            if (q) {
              const tit = q.titolo.replace(/<[^>]+>/g, "");
              const pq = dove[cid + "|t-" + pid];
              vai = cid === cap.id ? `→ paragrafo ${q.n}, ${tit}${pq ? `, pag. ${pq[0]}` : ""}`
                : `→ capitolo ${c.numero}${altraDisc(cap.id, c.id)}, paragrafo ${q.n}, ${tit}${pq ? `, pag. ${pq[0]}` : ""}`;
            }
          }
          const [slot, fine] = punto(n.dove), corpo = `<div class="pdf-voce">${pulisci(n.html)}${vai ? `<p class="pdf-vai">${vai}</p>` : ""}</div>`;
          /* due note dello stesso tipo nello stesso punto: un solo titolo */
          const ult = note[note.length - 1];
          if (ult && ult.slot === slot && ult.tipo === n.tipo) { ult.html = ult.html.replace(/<\/aside>$/, corpo + "</aside>"); return; }
          note.push({ slot, fine, tipo: n.tipo, html: `<aside class="pdf-nota pdf-${n.tipo}"><span class="pdf-tipo">${TIPI_NOTA[n.tipo]}</span>${corpo}</aside>` });
        });
        const m = M[p.id];
        if (m && m.da) {
          const propri = m.gruppi.filter(g => !g.generico), giaDetti = new Set();
          sez.querySelectorAll(":scope > h3").forEach(h => {
            /* nel PDF ogni gruppo una volta sola, accanto al primo sottotitolo simile */
            const g = propri.filter(g => !giaDetti.has(g.id) && simili(h.textContent, g.tit)); if (!g.length) return;
            g.forEach(x => giaDetti.add(x.id));
            note.push({ slot: slotDopo(h) || fineSlot, fine: false, html: `<aside class="pdf-nota pdf-esercizi">${g.map(x =>
              `<p><b>${x.da === x.a ? "Esercizio " + x.da : `Esercizi da ${x.da} a ${x.a}`}</b> → pag. ${pag(cap.id + "|" + x.id)}</p>`).join("")}</aside>` });
          });
          note.push({ slot: fineSlot, fine: true, html: `<aside class="pdf-nota pdf-esercizi"><p><b>${m.da === m.a ? "Esercizio " + m.da : `Esercizi da ${m.da} a ${m.a}`}</b> → pag. ${pag(cap.id + "|e-" + p.id)}</p>${m.punti.map(pt =>
            `<p>Controlla cosa sai${m.punti.length > 1 ? " · " + pt.tit : ""} → pag. ${pag(cap.id + "|" + pt.id)}</p>`).join("")}</aside>` });
        }
      });
    });
    /* altezze vere delle note (stessa larghezza della colonna) */
    const prova = document.createElement("div"); prova.className = "pdf-prova";
    app.querySelector("section.paragrafo.con-colonna").appendChild(prova);
    note.forEach((n, i) => { prova.insertAdjacentHTML("beforeend", n.html); n.el = prova.lastElementChild; n.h = Math.ceil(n.el.getBoundingClientRect().height); n.i = i; });
    /* zone della colonna, pagina per pagina: dall'inizio al fondo dei paragrafi con la colonna */
    const zona = {};
    app.querySelectorAll("section.paragrafo.con-colonna").forEach(sez => {
      const sl = [...sez.querySelectorAll(":scope > .pdf-slot")].map(s => pos[s.dataset.n]).filter(Boolean);
      if (!sl.length) return;
      const a = sl[0], b = sl[sl.length - 1];
      for (let pg = a[0]; pg <= b[0]; pg++) {
        const y0 = pg === a[0] ? a[1] : 0, y1 = pg === b[0] ? b[1] : PDFCOL.H;
        const z = zona[pg]; zona[pg] = z ? [Math.min(z[0], y0), Math.max(z[1], y1)] : [y0, y1];
      }
    });
    /* posizione voluta: in alto all'altezza del punto; le note di fine paragrafo finiscono con il paragrafo */
    const problemi = [];
    note.forEach(n => {
      const q = n.slot && pos[n.slot.dataset.n];
      if (!q) { problemi.push("nota senza punto d'aggancio: " + n.el.textContent.slice(0, 40)); n.salta = true; return; }
      n.p = q[0]; n.y = n.fine ? q[1] - n.h : q[1];
      if (n.fine && zona[n.p] && n.y < zona[n.p][0]) {
        /* il paragrafo finisce poche righe in cima alla pagina: la nota resta in fondo alla pagina prima, accanto al paragrafo */
        const zp = zona[n.p - 1], s0 = pos[n.slot.parentNode.querySelector(":scope > .pdf-slot").dataset.n];
        if (zp && zp[1] >= PDFCOL.H - 2 && s0 && s0[0] < n.p && q[1] < n.h) { n.p--; n.y = zp[1] - n.h; }
        else n.y = zona[n.p][0];
      }
    });
    const daMettere = note.filter(n => !n.salta).sort((a, b) => a.p - b.p || a.y - b.y || a.i - b.i);
    const pagine = [...new Set(daMettere.map(n => n.p))];
    const ultima = Math.max(0, ...Object.keys(zona).map(Number));
    let riporto = [];
    for (let pg = Math.min(...pagine, ultima + 1); pg <= ultima + 1 && (riporto.length || pagine.some(x => x >= pg)); pg++) {
      let lista = riporto.concat(daMettere.filter(n => n.p === pg)); riporto = [];
      const z = zona[pg];
      if (!z) { if (pg > ultima) { lista.forEach(n => problemi.push("nota senza posto: " + n.el.textContent.slice(0, 40))); break; } riporto = lista; continue; }
      for (;;) {
        let fondo = -Infinity;
        lista.forEach(n => { n.top = Math.max(n.riportata ? z[0] : n.y, z[0], fondo + PDFCOL.SPAZIO); fondo = n.top + n.h; });
        let limite = z[1];
        for (let k = lista.length - 1; k >= 0; k--) { const n = lista[k]; n.top = Math.min(n.top, limite - n.h); limite = n.top - PDFCOL.SPAZIO; }
        const male = lista.findIndex(n => n.top < z[0] - 0.5 || (!n.fine && !n.riportata && n.top < n.y - PDFCOL.SALITA));
        if (male < 0) break;
        /* non c'è posto: l'ultima nota passa in cima alla colonna della pagina dopo */
        const via = lista.pop(); via.riportata = true; riporto.unshift(via);
        if (!lista.length) break;
      }
      lista.forEach(n => { n.pg = pg; });
    }
    /* aggancio: il punto della stessa pagina più vicino (sopra, se c'è) e un margine */
    const slots = pdfPunti.filter(x => x.el.matches(".pdf-slot") && pos[x.el.dataset.n]).map(x => ({ el: x.el, p: pos[x.el.dataset.n][0], y: pos[x.el.dataset.n][1] }));
    const posti = [];
    prova.remove();
    daMettere.forEach(n => {
      if (!n.pg) { problemi.push("nota non sistemata: " + n.el.textContent.slice(0, 40)); return; }
      const qui = slots.filter(s => s.p === n.pg);
      const sopra = qui.filter(s => s.y <= n.top + 0.5).sort((a, b) => b.y - a.y)[0];
      const s = sopra || qui.sort((a, b) => a.y - b.y)[0];
      if (!s) { problemi.push("nessun punto a pag. " + n.pg); return; }
      let ultimo = s.el; while (ultimo.nextElementSibling && ultimo.nextElementSibling.matches(".pdf-nota")) ultimo = ultimo.nextElementSibling;
      ultimo.insertAdjacentHTML("afterend", n.html);
      const el = ultimo.nextElementSibling; el.style.marginTop = Math.round((n.top - s.y) * 10) / 10 + "px";
      posti.push({ p: n.pg, top: Math.round(n.top), h: n.h, voluto: [n.p, Math.round(n.y)], testo: el.textContent.replace(/\s+/g, " ").trim().slice(0, 60) });
    });
    /* controllo: nessun blocco della teoria entra nella colonna */
    const larghi = [];
    app.querySelectorAll("section.paragrafo.con-colonna").forEach(sez => {
      const r = sez.getBoundingClientRect(), destra = r.right - parseFloat(getComputedStyle(sez).paddingRight) + 1;
      sez.querySelectorAll("*").forEach(x => { if (x.closest(".pdf-nota, .pdf-slot") || (x.ownerSVGElement) || (x.parentElement && x.parentElement.closest("svg"))) return;   // dentro un svg conta solo l'svg
        const q = x.getBoundingClientRect(); if (q.width && q.height && q.right > destra) larghi.push(sez.id + " " + x.tagName + "." + [...x.classList].join(".") + " +" + Math.round(q.right - destra)); });
    });
    return { posti, problemi, larghi: larghi.slice(0, 30), zona };
  };

  /* ---------- ACCESSIBILITÀ (L. 4/2004, WCAG 2.1 AA) ----------
     Dà un nome alle figure SVG, nasconde le icone decorative ai lettori di schermo,
     sistema le intestazioni di tabella vuote. Gira dopo ogni cambiamento della pagina. */
  function testoPulito(el) { return (el ? el.textContent : "").replace(/\s+/g, " ").trim(); }
  function etichetteSvg(s) {
    const t = [...s.querySelectorAll("text")].map(testoPulito).filter(Boolean);
    const u = [...new Set(t)].slice(0, 12);
    return u.length ? " Etichette nella figura: " + u.join(", ") + "." : "";
  }
  let nFig = 0;
  /* chiave stabile di una figura: FNV-1a del suo contenuto (le descrizioni scritte a mano sono in js/descrizioni-figure.js) */
  function chiaveFig(s) {
    if (s.dataset && s.dataset.chiave) return s.dataset.chiave; // calcolata prima di disegnare le radici
    const x = s.innerHTML.replace(/\s+/g, " ").replace(/ id="[^"]*"/g, "").replace(/url\(#[^)]*\)/g, "");
    let h = 0x811c9dc5;
    for (let i = 0; i < x.length; i++) { h ^= x.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return ("0000000" + h.toString(16)).slice(-8);
  }
  window.chiaveFig = chiaveFig;
  function rendiAccessibile(radice) {
    if (window.CARICA && CARICA.attendeDescrizioni) return;      // js/carica.js richiama questa funzione appena arrivano
    radice.querySelectorAll("svg").forEach(s => {
      if (s.parentElement.closest("svg") || s.dataset.acc) return;
      s.dataset.acc = "1";
      if (s.getAttribute("aria-label") || s.getAttribute("aria-labelledby") || s.querySelector(":scope > title")) return;
      const decorativa = s.closest("button, .icona-tonda, .sfondo-tema, .scena, .bottone, a, .riquadro-testa") && !s.closest(".esercizio .voci, .esercizio .testo figure");
      if (decorativa || (!s.getAttribute("role") && !s.closest(".esercizio, figure, .illustrazione, .anim, .fig-testo"))) {
        s.setAttribute("aria-hidden", "true"); s.setAttribute("focusable", "false"); return;
      }
      s.setAttribute("role", "img");
      const dm = window.DESCR_FIG && window.DESCR_FIG[chiaveFig(s)];
      if (dm) { s.setAttribute("aria-label", dm); s.dataset.descr = "mano"; if (s.closest(".anim")) { const l = s.closest(".anim").querySelector(".lettura"); if (l) l.setAttribute("aria-live", "polite"); } return; }
      const fig = s.closest("figure");
      const cap = fig && fig.querySelector("figcaption");
      if (cap) { if (!cap.id) cap.id = "didasc-" + (++nFig); s.setAttribute("aria-labelledby", cap.id); return; }
      const anim = s.closest(".anim");
      if (anim) {
        s.setAttribute("aria-label", "Animazione interattiva: " + (anim.dataset.titolo || testoPulito(anim.querySelector(".anim-titolo"))) + ". Usa i comandi sotto la figura; il risultato è scritto anche sotto la figura.");
        const l = anim.querySelector(".lettura"); if (l) l.setAttribute("aria-live", "polite");
        return;
      }
      const riq = s.closest(".riquadro");
      const tit = riq && testoPulito(riq.querySelector(".riquadro-titolo"));
      if (s.closest(".illustrazione") && tit) { s.setAttribute("aria-label", "Illustrazione della curiosità «" + tit + "»." + etichetteSvg(s)); return; }
      const es = s.closest(".esercizio");
      if (es) {
        const n = testoPulito(es.querySelector(".numero, .num, .n")).replace(/\D/g, "");
        s.setAttribute("aria-label", "Figura dell'esercizio" + (n ? " " + n : "") + "." + etichetteSvg(s));
        return;
      }
      let h = null, e = s;
      while (e && !h) { let p = e.previousElementSibling; while (p && !h) { if (/^H[1-4]$/.test(p.tagName)) h = p; else h = p.querySelector && [...p.querySelectorAll("h2,h3,h4")].pop(); p = p.previousElementSibling; } e = e.parentElement; if (e && e.id === "app") break; }
      s.setAttribute("aria-label", "Figura" + (tit ? " del riquadro «" + tit + "»" : (h ? " del paragrafo «" + testoPulito(h) + "»" : "")) + ". La figura illustra il testo vicino." + etichetteSvg(s));
    });
    radice.querySelectorAll("th").forEach(th => {
      if (!testoPulito(th) && !th.querySelector("svg,img")) th.insertAdjacentHTML("beforeend", '<span class="sr-only">casella vuota</span>');
    });
    radice.querySelectorAll("img:not([alt])").forEach(i => i.setAttribute("alt", i.title || ""));
  }
  /* ---------- radici nelle figure SVG ----------
     Dentro un <text> di SVG non si può usare la radice classica in HTML: chi scrive la figura mette √ seguito dal
     radicando (un numero, una lettera, una parentesi o un <tspan text-decoration="overline">…</tspan>) e qui il
     <text> diventa un riquadro HTML con la radice classica (c13-rq), uguale a quella del testo, prima che la pagina
     venga disegnata. La chiave della figura per le descrizioni si calcola prima della modifica. */
  const XHTML = "http://www.w3.org/1999/xhtml", SVGNS = "http://www.w3.org/2000/svg";
  const escH = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const RADQ = r => `<span class="c13-rq"><span class="c13-rs"></span><span class="c13-rv">${r}</span></span>`;
  function radiciTesto(el) {
    /* HTML del <text>: i tspan con la sopralineatura diventano il radicando marcato \u0001…\u0002 */
    let h = "";
    el.childNodes.forEach(n => {
      if (n.nodeType === 3) h += escH(n.nodeValue);
      else if (n.nodeType === 1) {
        const dec = (n.getAttribute("text-decoration") || n.style.textDecoration || "").includes("overline");
        const st = [];
        if (n.getAttribute("fill")) st.push("color:" + n.getAttribute("fill"));
        if (n.getAttribute("font-weight")) st.push("font-weight:" + n.getAttribute("font-weight"));
        if (n.getAttribute("font-style")) st.push("font-style:" + n.getAttribute("font-style"));
        if (n.getAttribute("font-size")) st.push("font-size:" + n.getAttribute("font-size") + "px");
        const dentro = radiciTesto(n);
        if (dec) h += "\u0001" + dentro + "\u0002";
        else if (n.getAttribute("baseline-shift") === "super" || n.getAttribute("dy") && +n.getAttribute("dy") < 0) h += "<sup>" + dentro + "</sup>";
        else if (n.getAttribute("baseline-shift") === "sub") h += "<sub>" + dentro + "</sub>";
        else h += st.length ? `<span style="${st.join(";")}">${dentro}</span>` : dentro;
      }
    });
    return h;
  }
  function radicaliHtml(h) {
    h = h.replace(/√\u0001([^\u0001\u0002]*)\u0002/g, (m, r) => RADQ(r)).replace(/[\u0001\u0002]/g, "");
    /* √ seguito da una parentesi: il radicando è il contenuto della parentesi, anche con altre radici dentro */
    let i;
    while ((i = h.lastIndexOf("√(")) >= 0) {
      let liv = 0, j = i + 1;
      for (; j < h.length; j++) { if (h[j] === "(") liv++; else if (h[j] === ")" && --liv === 0) break; }
      if (j >= h.length) break;
      h = h.slice(0, i) + RADQ(h.slice(i + 2, j)) + h.slice(j + 1);
    }
    /* √ seguito da un numero, da lettere o da una lettera greca, con eventuale esponente */
    h = h.replace(/√((?:−|-)?[0-9]+(?:,[0-9]+)?(?:[a-zA-Zα-ωΔ]+)?|[a-zA-Zα-ωΔ]+)(<sup>[^<]*<\/sup>)?/g, (m, r, e) => RADQ(r + (e || "")));
    return h;
  }
  function radiciSvg(radice) {
    (radice.querySelectorAll ? radice : document).querySelectorAll("svg text").forEach(t => {
      if (!t.textContent.includes("√") || t.closest("foreignObject")) return;
      const svg = t.ownerSVGElement;
      if (!svg) return;
      let alto = svg; while (alto.ownerSVGElement) alto = alto.ownerSVGElement;
      if (alto.dataset && !alto.dataset.chiave && !alto.dataset.acc) alto.dataset.chiave = chiaveFig(alto);
      const cs = getComputedStyle(t);
      const fs = parseFloat(t.getAttribute("font-size")) || parseFloat(cs.fontSize) || 12;
      const x = parseFloat((t.getAttribute("x") || "0").split(/[ ,]+/)[0]) || 0;
      const y = parseFloat((t.getAttribute("y") || "0").split(/[ ,]+/)[0]) || 0;
      const anc = t.getAttribute("text-anchor") || cs.textAnchor || "start";
      const W = 1000, H = fs * 3;
      const fo = document.createElementNS(SVGNS, "foreignObject");
      fo.setAttribute("x", anc === "middle" ? x - W / 2 : anc === "end" ? x - W : x);
      fo.setAttribute("y", y - fs * 1.95);
      fo.setAttribute("width", W); fo.setAttribute("height", H);
      fo.setAttribute("overflow", "visible"); fo.setAttribute("pointer-events", "none");
      ["transform", "class", "opacity"].forEach(a => { if (t.getAttribute(a)) fo.setAttribute(a, t.getAttribute(a)); });
      const d = document.createElementNS(XHTML, "div");
      const col = t.getAttribute("fill") || cs.fill;
      d.setAttribute("style", `height:${H}px;display:flex;align-items:flex-end;justify-content:${anc === "middle" ? "center" : anc === "end" ? "flex-end" : "flex-start"};` +
        `font-size:${fs}px;line-height:1.15;white-space:nowrap;color:${col && col !== "none" ? col : "currentColor"};` +
        `font-family:${t.getAttribute("font-family") || cs.fontFamily};font-weight:${t.getAttribute("font-weight") || cs.fontWeight};` +
        `font-style:${t.getAttribute("font-style") || "normal"};padding-bottom:${(fs * 0.98).toFixed(2)}px;box-sizing:border-box`);
      d.innerHTML = `<span class="rad-svg" style="display:inline-block;line-height:1.15">${radicaliHtml(radiciTesto(t))}</span>`;
      fo.appendChild(d);
      t.replaceWith(fo);
    });
  }
  window.radiciSvg = radiciSvg;

  /* ---------- testo giustificato: gli spazi intorno agli operatori non si allargano ----------
     « = », « < », « + », « − », « · », « : »… nei blocchi giustificati diventano un piccolo blocco
     unico (.op-j), che la giustificazione non stira. */
  const GIUST = ".paragrafo > p:not(.formula), .paragrafo li, .definizione, .regola, .attenzione, .esempio > p, .curiosita, .riquadro, .esercizio .testo, .istruzione";
  const OPJ = /( (?:=|<|>|≤|≥|≠|≈|\+|−|·|:|±|⟺|⇔|→|∧|∨|∪|∩|∈|∉|⊂|⊆) )/;
  function operatoriFissi(radice) {
    const base = radice && radice.querySelectorAll ? radice : document;
    base.querySelectorAll(GIUST).forEach(bl => {
      if (bl.dataset.opj) return;
      bl.dataset.opj = "1";
      const w = document.createTreeWalker(bl, NodeFilter.SHOW_TEXT, {
        acceptNode: n => OPJ.test(n.nodeValue) && !n.parentElement.closest("svg, .op-j, .formula, .passaggi, .voci, td, th, script, style")
          ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
      const nodi = []; let n; while ((n = w.nextNode())) nodi.push(n);
      nodi.forEach(t => {
        const parti = t.nodeValue.split(OPJ);
        if (parti.length < 2) return;
        const fr = document.createDocumentFragment();
        parti.forEach((x, i) => {
          if (!x) return;
          if (i % 2) { const sp = document.createElement("span"); sp.className = "op-j"; sp.textContent = x; fr.appendChild(sp); }
          else fr.appendChild(document.createTextNode(x));
        });
        t.replaceWith(fr);
      });
    });
  }

  /* ---------- simbolo di limite (5° anno): «lim» non resta mai solo in fondo alla riga ----------
     il simbolo .lim e il primo pezzo che lo segue (una parola, una lettera, una frazione) vanno in un
     blocco che non si spezza (.lim-gr). */
  function limitiAttaccati(radice) {
    const base = radice && radice.querySelectorAll ? radice : document;
    base.querySelectorAll(".lim, .integ").forEach(l => {   /* anche il segno ∫ (integrali.py) resta attaccato a ciò che segue */
      if (l.closest("svg, .lim-gr, .c34-nw, .c41-nw") || l.dataset.gr) return;
      l.dataset.gr = "1";
      const gr = document.createElement("span"); gr.className = "lim-gr";
      const prendi = [];
      let n = l.nextSibling;
      if (n && n.nodeType === 3) {
        const m = n.nodeValue.match(/^(\s*)(\S*)/);
        if (m[2]) { const resto = n.splitText(m[0].length); prendi.push(n); n = null; void resto; }
        else { prendi.push(n); n = n.nextSibling; }
      }
      if (n && n.nodeType === 1) prendi.push(n);
      if (!prendi.length) return;
      l.parentNode.insertBefore(gr, l);
      gr.appendChild(l); prendi.forEach(x => gr.appendChild(x));
    });
  }
  (function () {
    let attesa = null;
    new MutationObserver(lista => {
      /* le radici si disegnano subito, prima che la pagina venga mostrata */
      for (const m of lista) { if (m.addedNodes.length && (m.target.closest ? m.target.closest("svg") || m.target : m.target)) { radiciSvg(document.body); limitiAttaccati(document.body); if (!document.body.classList.contains("pagina-stampa")) operatoriFissi(document.body); break; } }
      clearTimeout(attesa); attesa = setTimeout(() => rendiAccessibile(document.body), 150);
    })
      .observe(document.body, { childList: true, subtree: true });
    /* link per saltare al contenuto */
    const salta = document.createElement("a");
    salta.href = "#app"; salta.className = "salta"; salta.textContent = "Vai al contenuto";
    salta.addEventListener("click", e => { e.preventDefault(); const m = document.getElementById("app"); m.setAttribute("tabindex", "-1"); m.focus(); });
    document.body.prepend(salta);
  })();

  /* ---------- LEGGIBILITÀ (studenti con DSA e BES) ----------
     Carattere ad alta leggibilità, testo più grande, più spazio, sfondo, lettura ad alta voce.
     Le scelte restano salvate nel browser dello studente. */
  (function () {
    const OPZ = ["legg-font", "legg-grande", "legg-spazi"];
    const SF = ["legg-sfondo-giallo", "legg-sfondo-bianco", "legg-sfondo-azzurro"];
    /* sfondo di partenza: crema (negli esercizi un velo del colore della disciplina); la voce «a tema» prende il nome del colore della disciplina */
    const NOME_TEMA = { matematica: "Azzurro chiaro", fisica: "Verde chiaro", scacchi: "Azzurro chiaro" };
    const discQui = () => document.body.dataset.disc || "matematica";
    let st = {};
    try { st = JSON.parse(localStorage.getItem("leggibilita") || "{}"); } catch (e) { st = {}; }
    const radice = document.documentElement;
    function applica() {
      OPZ.forEach(c => radice.classList.toggle(c, !!st[c]));
      if (!SF.includes(st.sfondo)) st.sfondo = ""; SF.forEach(c => radice.classList.remove(c)); if (st.sfondo) radice.classList.add(st.sfondo);
      try { localStorage.setItem("leggibilita", JSON.stringify(st)); } catch (e) {}
    }
    applica();
    const b = document.createElement("button");
    b.type = "button"; b.className = "legg-bottone"; b.textContent = "Aa";
    b.setAttribute("aria-label", "Opzioni di leggibilità"); b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-controls", "legg-pannello");
    b.title = "Opzioni di leggibilità";
    const p = document.createElement("div");
    p.id = "legg-pannello"; p.className = "legg-pannello"; p.hidden = true; p.setAttribute("role", "dialog"); p.setAttribute("aria-label", "Opzioni di leggibilità");
    const sint = "speechSynthesis" in window;
    p.innerHTML = `<h2>Leggibilità</h2>
      <fieldset><legend>Testo</legend>
        <label><input type="checkbox" data-o="legg-font"> Carattere ad alta leggibilità</label>
        <label><input type="checkbox" data-o="legg-grande"> Testo più grande</label>
        <label><input type="checkbox" data-o="legg-spazi"> Più spazio fra righe e parole</label>
      </fieldset>
      <fieldset><legend>Sfondo</legend>
        <label><input type="radio" name="legg-sf" value=""> Crema (normale)</label>
        <label><input type="radio" name="legg-sf" value="legg-sfondo-giallo"> Giallo chiaro</label>
        <label><input type="radio" name="legg-sf" value="legg-sfondo-bianco"> Bianco</label>
        <label><input type="radio" name="legg-sf" value="legg-sfondo-azzurro"> <span class="legg-tema">Azzurro chiaro</span></label>
      </fieldset>
      ${sint ? `<fieldset><legend>Ascolta</legend><p class="legg-nota" hidden>Su questo browser non c'è una voce italiana naturale. Per ascoltare apri il sito con Chrome o Edge.</p><label for="legg-voce">Voce</label><select id="legg-voce" class="legg-voce"></select><label for="legg-vel">Velocità</label><input id="legg-vel" type="range" min="0.7" max="1.2" step="0.05" value="${st.vel || 0.95}"><div class="riga-bottoni"><button type="button" data-v="leggi">Leggi il testo selezionato</button><button type="button" data-v="stop">Ferma</button></div></fieldset>` : ""}
      <div class="riga-bottoni"><button type="button" data-v="azzera">Ripristina</button><button type="button" data-v="chiudi">Chiudi</button></div>`;
    /* voci italiane del dispositivo: si sceglie la più naturale (le voci «Natural»/«Online» di Edge,
       «Google italiano» di Chrome, le voci «Premium/Enhanced» di Apple); lo studente può cambiarla */
    /* decisione del docente: si usa «Google italiano»; mai le voci robotiche Elsa e Cosimo di Windows.
       Se Google italiano non c'è (Edge, Safari) si usa la voce naturale migliore del dispositivo. */
    function vociItaliane() {
      if (!sint) return [];
      const vv = speechSynthesis.getVoices().filter(v => /^it([-_]|$)/i.test(v.lang) && !/elsa|cosimo/i.test(v.name));
      const g = vv.filter(v => /google/i.test(v.name));
      return g.length ? g : vv.filter(v => /natural|neural|online|premium|enhanced|siri|alice|federica|luca|paola|isabella|diego|giuseppe/i.test(v.name));
    }
    function punteggioVoce(v) {
      const n = v.name; let s = 0;
      if (/natural|neural/i.test(n)) s += 50;
      if (/online/i.test(n)) s += 30;
      if (/premium|enhanced|siri/i.test(n)) s += 40;
      if (/google/i.test(n)) s += 25;
      if (/isabella|elsa|alice|federica|paola|luca|diego|giuseppe|cosimo/i.test(n)) s += 5;
      if (v.localService === false) s += 3;
      return s;
    }
    function vocePreferita() {
      const vv = vociItaliane(); if (!vv.length) return null;
      return vv.find(v => v.name === st.voce) || vv.slice().sort((a, b) => punteggioVoce(b) - punteggioVoce(a))[0];
    }
    function riempiVoci() {
      const sel = p.querySelector("#legg-voce"); if (!sel) return;
      const vv = vociItaliane().sort((a, b) => punteggioVoce(b) - punteggioVoce(a)), pref = vocePreferita();
      sel.innerHTML = vv.map(v => `<option${pref && v.name === pref.name ? " selected" : ""}>${v.name}</option>`).join("");
      /* con una sola voce il menu non serve; senza voci adatte si spiega che cosa fare */
      sel.hidden = vv.length < 2; const et = p.querySelector("label[for=legg-voce]"); if (et) et.hidden = vv.length < 2;
      const nota = p.querySelector(".legg-nota"); if (nota) nota.hidden = vv.length > 0;
      p.querySelectorAll("[data-v=leggi]").forEach(b => b.disabled = !vv.length);
    }
    /* il testo matematico letto in modo più naturale */
    function testoParlato(x) {
      return x.replace(/−/g, " meno ").replace(/·/g, " per ").replace(/ : /g, " diviso ").replace(/:/g, " diviso ")
        .replace(/²/g, " al quadrato").replace(/³/g, " al cubo").replace(/≤/g, " minore o uguale a ").replace(/≥/g, " maggiore o uguale a ")
        .replace(/≠/g, " diverso da ").replace(/=/g, " uguale ").replace(/\s+/g, " ");
    }
    if (sint) { speechSynthesis.onvoiceschanged = riempiVoci; setTimeout(riempiVoci, 300); }
    function aggiornaControlli() {
      riempiVoci(); const vel = p.querySelector("#legg-vel"); if (vel) vel.value = st.vel || 0.95;
      p.querySelectorAll("[data-o]").forEach(i => i.checked = !!st[i.dataset.o]);
      p.querySelector(".legg-tema").textContent = NOME_TEMA[discQui()] || "A tema con la dispensa";
      p.querySelectorAll("[name=legg-sf]").forEach(i => i.checked = (st.sfondo || "") === i.value);
    }
    function apri(si) { p.hidden = !si; b.setAttribute("aria-expanded", si ? "true" : "false"); if (si) { aggiornaControlli(); p.querySelector("input").focus(); } else b.focus(); }
    b.addEventListener("click", () => apri(p.hidden));
    window.addEventListener("hashchange", () => setTimeout(() => { if (!p.hidden) aggiornaControlli(); }, 60));   // con il pannello aperto il nome del colore segue la pagina
    p.addEventListener("change", e => {
      const i = e.target;
      if (i.dataset.o) st[i.dataset.o] = i.checked;
      if (i.name === "legg-sf") st.sfondo = i.value;
      if (i.id === "legg-voce") st.voce = i.value;
      if (i.id === "legg-vel") st.vel = i.value;
      applica();
    });
    p.addEventListener("click", e => {
      const v = e.target.dataset && e.target.dataset.v; if (!v) return;
      if (v === "chiudi") apri(false);
      if (v === "azzera") { st = {}; applica(); aggiornaControlli(); }
      if (v === "stop" && sint) speechSynthesis.cancel();
      if (v === "leggi" && sint) {
        const testo = String(window.getSelection() || "").trim() || "Seleziona prima con il mouse o con il dito la parte di testo da ascoltare.";
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(testoParlato(testo));
        const vc = vocePreferita(); if (!vc) return;
        u.lang = vc.lang; u.voice = vc;
        u.rate = +(st.vel || 0.95); u.pitch = 1;
        speechSynthesis.speak(u);
      }
    });
    /* la selezione si perde cliccando sul bottone: la memorizzo prima */
    p.addEventListener("mousedown", e => { if (e.target.dataset && e.target.dataset.v === "leggi") e.preventDefault(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !p.hidden) apri(false); });
    document.body.append(b, p);
  })();

  /* ---------- tasto Esc: chiude il pannello aperto, altrimenti sale di un livello nel percorso in alto ---------- */
  window.addEventListener("keydown", e => {
    if (e.key !== "Escape" || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented) return;
    if (document.body.classList.contains("pagina-stampa")) return;
    const t = e.target;
    if (t && t.closest && t.closest("input, textarea, select, [contenteditable]")) return; // mentre si scrive o si usa un cursore
    const pannello = document.getElementById("legg-pannello");
    if (pannello && !pannello.hidden) return; // lo chiude il pannello Aa
    const ind = document.querySelector(".indice-laterale.aperto");
    if (ind) { const b = document.querySelector(".nb-indice"); if (b) b.click(); else ind.classList.remove("aperto"); return; }
    const su = [...briciole.querySelectorAll("a")].pop();
    if (su) { e.preventDefault(); location.hash = su.getAttribute("href"); }
  }, true);

  /* ---------- router ---------- */
  /* pagina di attesa mentre si scaricano i file (js/carica.js); se la rete manca si può riprovare */
  function attendi(h, cosa) {
    app.innerHTML = '<div class="st-attesa" role="status"><span>Caricamento in corso…</span><i aria-hidden="true"></i></div>';
    cosa().then(() => { if ((location.hash.slice(1) || "home") === h) mostra(); }, () => {
      if ((location.hash.slice(1) || "home") !== h) return;
      app.innerHTML = '<div class="st-attesa" role="alert"><span>Non riesco a caricare la pagina. Controlla la connessione.</span><button type="button">Riprova</button></div>';
      app.querySelector("button").addEventListener("click", () => attendi(h, cosa));
    });
  }
  function mostra() {
    /* da dove si viene: serve ai passaggi fra le pagine */
    const h = location.hash.slice(1) || "home", prima = app.querySelector(":scope > .pagina-tema, :scope > .copertina"); passaggio.attivo = passaggio.h !== null && passaggio.h !== h; passaggio.scorso = scrollY; passaggio.cima = prima ? prima.getBoundingClientRect().top : 0;
    passaggio.avanti = !(h === "home" || [...briciole.querySelectorAll("a")].some(a => a.getAttribute("href") === "#" + h)); passaggio.h = h;
    if (window.TEMPI) window.TEMPI("cambio pagina", h); preparaUltimo(h); const esce = app.querySelector(":scope > .pagina-tema, :scope > .copertina"); vai(); window.SOSTA = false; if (esce && esce.inert && window.SCENE && SCENE.ferma) SCENE.ferma(esce); if (window.TEMPI) window.TEMPI("pagina fatta"); passaggio.scelto = null; bloccaZoom(); if (passaggio.chiudi && !app.querySelector(":scope > .pagina-tema, :scope > .copertina")) passaggio.chiudi(); if (window.STUDIO && !document.body.classList.contains("pagina-stampa")) STUDIO.dopo(); }
  function vai() {
    if (document.body.classList.contains("pagina-stampa")) return;
    const h = location.hash.slice(1) || "home";
    document.body.classList.remove("insegnante");
    /* colore della disciplina (stile.css, «COLORE DELLA DISCIPLINA») */
    document.body.dataset.disc = (S.discipline.find(d => h.split("/").includes(d.id)) || { id: discDi(h.split("/").pop()) }).id;
    window.scrollTo({ top: 0, behavior: "instant" });      // subito, non scorrendo: altrimenti la pagina nuova si muove mentre arriva
    if (h === "home") return copertina();
    if (h === "note" && window.CARICA && !CARICA.notePronte()) return attendi(h, () => CARICA.note());
    if (h === "note") return paginaNote();
    if (h === "esami" && S.esami) return esamiElenco();
    if (h.startsWith("esami/") && window.CARICA && (L.esami || {})[h.slice(6)] && !CARICA.esamePronto(h.slice(6))) return attendi(h, () => CARICA.esame(h.slice(6)));
    if (h.startsWith("esami/") && (L.esami || {})[h.slice(6)]) return esamiProva(L.esami[h.slice(6)]);
    /* indirizzi vecchi (link già condivisi e creazione dei PDF) */
    if (h === "anni") return docentiDisciplina(disciplina("matematica"));
    if (h === "anno-1") return docentiIndice(disciplina("matematica"), "scientifico", 1);
    const r = decodeURIComponent(h).split("/");
    if (r[0] === "docenti") {
      if (r.length === 1) return docenti();
      const d = disciplina(r[1]);
      if (d && d.pon) return ponPagina(d, false, r.slice(2));
      if (d && r.length === 2) return docentiDisciplina(d);
      const pa = d && r[2] && r[2].match(/^(.+)-(\d)$/);
      if (pa && percorso(pa[1])) return docentiIndice(d, pa[1], +pa[2]);
      return docenti();
    }
    if (r[0] === "pon") { const d = disciplina(r[1]); return d && d.pon ? ponPagina(d, true, r.slice(2)) : studenti(); }
    if (r[0] === "studenti") {
      if (r.length === 1) return studenti();
      const pc = percorso(r[1]);
      if (!pc) return studenti();
      if (r.length === 2) return studentiIndirizzo(pc.padre ? percorso(pc.padre.id) : pc);
      const anno = +r[2];
      if (!(anno >= 1 && anno <= pc.anni)) return studentiIndirizzo(pc);
      const art = pc.ind && pc.ind.articolazioni;
      if (art && anno >= art.da) return studentiArticolazione(pc, anno);
      if (pc.padre && anno < pc.da) return location.replace(`#studenti/${pc.padre.id}/${anno}`);
      if (r.length === 3) return studentiAnno(pc, anno);
      const d = disciplina(r[3]);
      if (d && d.pon) return ponPronto(d) ? ponPagina(d, true, r.slice(4), { base: `#studenti/${pc.id}/${anno}/${d.id}`, voci: vociAnno(pc, anno) }) : studentiAnno(pc, anno);
      return d ? studentiIndice(pc, anno, d) : studentiAnno(pc, anno);
    }
    const pn = r.length === 2 && haNumeri(r[0]) ? r[0] : null;       // #tred/cap26: numeri dei capitoli del percorso
    const m = (pn ? r[1] : h).match(/^(cap\d+|s\d+|g\d+|f[a-z]?\d+|sc\d+)(-esercizi)?$/);
    if (m && window.CARICA && !CARICA.pronto(m[1], !!m[2])) return attendi(h, () => CARICA.capitolo(m[1], !!m[2]));
    if (m && !L.capitoli[m[1]] && daScaricare(m[1])) {
      app.innerHTML = '<p class="vuoto-msg contenitore" role="status">Caricamento in corso…</p>';
      scarica(m[1]).then(() => { if (location.hash.slice(1) === h) mostra(); }, () => { app.innerHTML = '<p class="vuoto-msg contenitore">Non riesco a caricare il capitolo. Controlla la connessione e ricarica la pagina.</p>'; });
      return;
    }
    if (m && L.capitoli[m[1]] && (!pn || tabellaNumeri(pn, discDi(m[1]))[m[1]])) {
      percNum = pn;
      const c = capitoloPer(pn, m[1]);
      m[2] ? esercizi(c) : teoria(c);
      if (window.__vaiDopo) { const id = window.__vaiDopo; window.__vaiDopo = null;
        setTimeout(() => { const t = document.getElementById(id); if (t) t.scrollIntoView({ behavior: "instant", block: "start" }); }, 250); }
      return;
    }
    copertina();
  }
  if (window.STUDIO) STUDIO.avvia({ app, S, linkCap, numeroCap, tabellaNumeri, discDi, disciplina, revisionata, contesto: v => v === undefined ? contesto : (contesto = v) });
  window.addEventListener("hashchange", mostra);
  mostra();
})();
