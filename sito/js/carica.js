/* CARICAMENTO DEI CAPITOLI SOLO QUANDO SI APRONO (30/12/2026)
   In index.html gli script dei capitoli hanno data-src al posto di src: sono solo un elenco e il browser non li scarica.
   Qui si preparano le schede leggere dei capitoli (titolo, numero, paragrafi, da js/indice.js) che bastano agli elenchi,
   e si scaricano i file veri quando si apre un capitolo. app.js usa CARICA.pronto(id) e CARICA.capitolo(id).
   index.html, js/indice.js e js/cerca-dati.js si preparano con strumenti/alleggerisci.js: va rilanciato dopo ogni modifica ai capitoli.
   Con ?tutto nell'indirizzo, e nei programmi automatici (creazione dei PDF, prove), si carica tutto subito come prima; ?leggero lo evita. */
(function () {
  const L = window.LIBRO, IND = window.INDICE || { cap: {}, esami: {} };
  const voci = [...document.querySelectorAll("script[data-src]")].map(e => ({ src: e.dataset.src, cap: e.dataset.cap, esame: e.dataset.esame, comune: e.dataset.comune, es: e.dataset.es !== undefined, dopo: e.dataset.dopo !== undefined }));
  window.ANIM = window.ANIM || {}; window.ILLUSTRAZIONI = window.ILLUSTRAZIONI || {};
  const tutto = /[?&]tutto\b/.test(location.search) || (navigator.webdriver && !/[?&]leggero\b/.test(location.search));
  const subito = voci.filter(v => tutto || (v.cap && !IND.cap[v.cap]));              // un capitolo che manca nell'indice si carica subito
  subito.forEach(v => { v.fatto = 1; document.write(`<script src="${v.src}"><\/script>`); });
  if (tutto) return;

  for (const id in IND.cap) if (!L.capitoli[id]) L.capitoli[id] = Object.assign({ leggero: true }, IND.cap[id]);
  L.esami = L.esami || {}; for (const id in IND.esami) if (!L.esami[id]) L.esami[id] = { id, leggero: true };

  const gruppo = id => /^f[a-z]?\d/.test(id) ? "fisica" : /^sc\d/.test(id) ? "scacchi" : "matematica";
  const comuni = g => voci.filter(v => v.comune && !v.dopo && v.comune.split(" ").includes(g));
  const unisci = (nuovo, prima) => { if (nuovo !== prima) for (const k of Object.keys(prima)) if (!(k in nuovo)) Object.defineProperty(nuovo, k, Object.getOwnPropertyDescriptor(prima, k)); };
  function file(v) {                                   // async = false: i file partono insieme ma si eseguono in ordine
    return v.attesa || (v.attesa = new Promise((ok, no) => {
      const s = document.createElement("script"); s.src = v.src; s.async = false;
      const A = window.ANIM, I = window.ILLUSTRAZIONI;
      s.onload = () => { v.fatto = 1;
        unisci(window.ANIM, A); unisci(window.ILLUSTRAZIONI, I);      // un file comune arrivato dopo non cancella ciò che c'era già
        ok(); };
      s.onerror = () => { v.attesa = null; s.remove(); no(new Error(v.src)); };
      document.head.appendChild(s);
    }));
  }
  /* le descrizioni delle figure per i lettori di schermo arrivano dopo la pagina, che intanto si può già leggere */
  function descrizioni(g) {
    voci.filter(v => v.dopo && !v.attesa && v.comune.split(" ").includes(g)).forEach(v => {
      CARICA.attendeDescrizioni = true;                  // da subito: fino al loro arrivo app.js non dà alle figure un nome generico
      const fine = () => { CARICA.attendeDescrizioni = false; const x = document.body.appendChild(document.createElement("i")); x.remove(); };   // un cambiamento nella pagina fa rileggere le figure
      v.attesa = new Promise(ok => setTimeout(ok, 0)).then(() => CARICA.quandoVisibile).then(() => new Promise(ok => setTimeout(ok, 400))).then(() => { v.attesa = null; return file(v); }).then(fine, fine);
    });
  }
  /* la teoria non ha bisogno degli esercizi, ma solo di quanti sono e in quali gruppi (js/mappa-esercizi.js), per le note a margine:
     gli esercizi veri si scaricano aprendo la loro pagina */
  const mappa = () => IND.mappa ? [mappaFile] : [], mappaFile = { src: IND.mappa };
  const soloTeoria = (id, es) => !es && IND.mappa && voci.some(v => v.cap === id && v.es);
  const file_ = (id, es) => soloTeoria(id, es) ? diCap(id).filter(v => !v.es).concat(mappa()) : diCap(id);
  const pronti = (g, l) => comuni(g).concat(l).every(v => v.fatto);
  const insieme = (g, l) => Promise.all(comuni(g).concat(l).map(file));
  const diCap = id => voci.filter(v => v.cap === id), diEsame = id => voci.filter(v => v.esame === id);
  window.CARICA = {
    pronto: (id, es) => pronti(gruppo(id), file_(id, es)),
    capitolo(id, es) {
      let visibile; CARICA.quandoVisibile = new Promise(ok => { visibile = ok; });
      const g = gruppo(id), M = () => (L.capitoli[id] || {}).margine;
      descrizioni(g);
      return insieme(g, []).then(() => {
        const m = M(), prima = L.capitoli[id], gia = prima && !prima.leggero;
        return insieme(g, file_(id, es)).then(() => {
          const c = L.capitoli[id]; if (m && !c.margine) c.margine = m;
          if (soloTeoria(id, es) && !c.esercizi) { c.esercizi = Object.fromEntries(Object.entries(window.MAPPA_ES[id] || {}).map(([p, l]) => [p, l.map(([n, tit, punto]) => ({ tit, punto: punto || undefined, es: Array(n).fill(0) }))])); c.senzaEsercizi = true; }
          else if (es) delete c.senzaEsercizi;
          visibile(); }, e => { visibile(); throw e; });
      });
    },
    esamePronto: id => pronti("matematica", diEsame(id)),
    esame(id) { const p = insieme("matematica", diEsame(id)); CARICA.quandoVisibile = p.catch(() => {}); descrizioni("matematica"); return p; },
    notePronte: () => pronti("scacchi", []),            // crediti delle foto
    note: () => insieme("scacchi", []),
    /* mentre si sfoglia un elenco il browser prende in anticipo i file comuni, senza rallentare la pagina */
    anticipa(g) {
      const c = navigator.connection; if (c && (c.saveData || /2g/.test(c.effectiveType || ""))) return;
      comuni(g).filter(v => !v.attesa && !v.preso).forEach(v => { v.preso = 1; const k = document.createElement("link"); k.rel = "prefetch"; k.as = "script"; k.href = v.src; document.head.appendChild(k); });
    }
  };
})();
