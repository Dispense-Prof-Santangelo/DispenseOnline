/* =====================================================================
   SCACCHI — ESERCITAZIONE GENERALE
   · Contro il computer: Stockfish 19 (GPL 3, js/scacchi/motore/), forza in punti Elo scelta dal giocatore.
   · Problemi: dal database di Lichess (CC0), in ordine di difficoltà, per tema o per argomento.
   Tutto funziona nel browser; livello e problemi risolti restano sul dispositivo.
   ===================================================================== */
window.SCACCHI_PALESTRA = (function () {
  const { Tavola, regole: R, mem, icone: IC, base, crea, aspetto, dici } = window.SCACCHI, EL = window.SCX_ELENCO, bianco = R.bianco;
  const h = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.innerHTML = x; return e; };
  let partita = null;                                  // partita in corso: resta aperta cambiando pagina

  const esiste = k => k === "generali" || EL.temi.concat(EL.argomenti).some(x => x[0] === k);
  function pagina(o) {
    if (partita && o.r[0] !== "computer") partita.pausa();
    return o.r[0] === "computer" ? computer(o) : problemi(o, o.r[1]);
  }
  /* voci dell'elenco a discesa «Esercitazione generale»; sotto = gruppo già aperto (temi o argomenti) */
  function voci(b, sotto) {
    if (partita) partita.pausa();
    const S = stato(), num = n => n.toLocaleString("it-IT"), tot = L => num(L.reduce((s, x) => s + x[3], 0));
    const riga = (href, t, d, q) => `<a class="es-riga" href="${b}/${href}"><span><b>${t}</b><small>${d}</small></span><em>${q}</em></a>`;
    const gruppo = (id, t, d, L) => `<details class="pon-sotto" data-sotto="${id}" ${sotto === id ? "open" : ""}><summary class="es-riga"><span><b>${t}</b><small>${d}</small></span></summary><div class="es-lista">${L.map(([k, n, x, q]) => riga("problemi/" + k, n, x, num(q))).join("")}</div></details>`;
    return `${riga("computer", "Contro il computer", "Scegli la forza Elo dell'avversario e il colore", "")}
      ${riga("problemi/generali", "Problemi in ordine di difficoltà", `Il sito sceglie quelli adatti al tuo livello${S.livello ? `, che ora è ${S.livello}` : ""}`, num(EL.totale))}
      ${gruppo("temi", "Problemi per tema", "Forchetta, inchiodatura, scoperta, matti…", EL.temi)}
      ${gruppo("argomenti", "Problemi per argomento", "Aperture, mediogioco e tipi di finale", EL.argomenti)}
      <p class="es-nota">I numeri a destra indicano quanti problemi ci sono. Le posizioni vengono da partite vere, dal database aperto di Lichess.</p>`;
  }

  /* ================= PROBLEMI ================= */
  /* I problemi stanno in blocchi da 2000, in ordine di difficoltà (problemi/blocco-NN.js): si scarica solo quello che serve. */
  const attese = {}, letti = {};
  function carica(b) {
    if (letti[b]) return Promise.resolve(letti[b]);
    return attese[b] = attese[b] || new Promise((ok, no) => {
      const s = document.createElement("script"); s.src = base.replace("scacchiera.js", `problemi/blocco-${String(b).padStart(2, "0")}.js`);
      s.onload = () => { const t = (window.SCX_PROB || {})[b]; if (!t) return no(); delete window.SCX_PROB[b]; ok(letti[b] = t.split("\n").map(r => { const [id, fen, m, e, g] = r.split("|"); return { id, fen, m, e: +e, g }; })); };
      s.onerror = () => { delete attese[b]; no(); }; document.head.appendChild(s); });
  }
  const stato = () => Object.assign({ livello: 0, fatti: {}, serie: 0, conta: {} }, mem.leggi("scacchi-problemi"));
  const titolo = k => { const x = EL.temi.concat(EL.argomenti).find(y => y[0] === k); return x ? x[1] : "In ordine di difficoltà"; };

  function problemi(o, k) {
    o.voci([...(k === "generali" ? [] : EL.temi.some(x => x[0] === k) ? [["Per tema", o.base + "/temi"]] : [["Per argomento", o.base + "/argomenti"]]), [titolo(k), `${o.base}/problemi/${k}`]]);
    o.app.innerHTML = `<div class="pal contenitore"><h1>${titolo(k)}</h1><div class="pal-testa"></div><div class="pal-scx"></div><div class="sx-barra pal-barra"></div></div>`;
    const testa = o.app.querySelector(".pal-testa"), box = o.app.querySelector(".pal-scx"), barra = o.app.querySelector(".pal-barra");
    const gen = k === "generali", gruppo = EL.temi.concat(EL.argomenti).find(x => x[0] === k), segno = gen ? "" : gruppo[4], quanti = gen ? EL.totale : gruppo[3];
    let S = stato(), cur = null, contato = false, fascia = 0, blocco = -1, usi = 0, attesa = 0;
    const guasto = () => { box.innerHTML = '<p class="sx-msg no">Non riesco a caricare i problemi. Controlla la connessione e riprova con «Problema successivo».</p>'; };
    {
      const succ = h("button", "sx-bt", "<span>Problema successivo</span>" + IC.succ); succ.type = "button"; barra.append(succ);
      const FASCE = [["Al tuo livello"], ["Facili", 0, 1000], ["Medi", 1000, 1500], ["Difficili", 1500, 9999]];
      const limiti = () => { const F = FASCE[fascia], L = S.livello || 900; return F.length > 1 ? [F[1], F[2]] : [L - 120, L + 120]; };
      const cap = () => {
        S = stato(); const f = gen ? Object.keys(S.fatti).length : S.conta[segno] || 0;
        testa.innerHTML = (gen ? `<p class="pal-livello">Il tuo livello <b>${S.livello}</b>${S.serie > 1 ? `<span>${S.serie} di fila</span>` : ""}</p>` : `<div class="sx-seg">${FASCE.map((x, i) => `<button type="button" data-f="${i}" aria-pressed="${i === fascia}">${x[0]}</button>`).join("")}</div>`) + `<p class="pal-info">${cur ? `Problema ${cur.id} · difficoltà ${cur.e}` : ""}<span>${f === 1 ? "1 risolto" : f.toLocaleString("it-IT") + " risolti"} su ${quanti.toLocaleString("it-IT")}</span></p>`;
        testa.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { fascia = +b.dataset.f; cur = null; blocco = -1; nuovo(); });
      };
      /* sceglie il blocco: vicino al livello (in ordine di difficoltà) oppure a caso nella fascia, fra quelli che contengono il tema */
      const scegliBlocco = () => {
        if (gen) { const d = b => Math.max(b[0] - S.livello, S.livello - b[1], 0); let m = 0; EL.blocchi.forEach((b, i) => { if (d(b) < d(EL.blocchi[m])) m = i; }); return m; }
        if (blocco >= 0 && usi < 15) return blocco;
        const [a, z] = limiti(); let V = EL.blocchi.map((b, i) => [i, b[1] >= a && b[0] < z ? gruppo[5][i] : 0]).filter(x => x[1]); usi = 0;
        if (!V.length) V = EL.blocchi.map((b, i) => [i, gruppo[5][i] ? 1 / (1 + Math.abs(b[0] - a)) : 0]).filter(x => x[1]).sort((x, y) => y[1] - x[1]).slice(0, 1);
        let q = Math.random() * V.reduce((t, x) => t + x[1], 0); return (V.find(x => (q -= x[1]) <= 0) || V[V.length - 1])[0];
      };
      const nuovo = () => {
        S = stato(); blocco = scegliBlocco(); usi++; const io = ++attesa;
        carica(blocco).then(P => {
          if (!box.isConnected || io !== attesa) return; S = stato(); const [a, z] = limiti();
          let L = P.filter(p => (gen || p.g.includes(segno)) && p !== cur), N = L.filter(p => !S.fatti[p.id]); if (!N.length) N = L;
          if (!gen) { const F = N.filter(p => p.e >= a && p.e < z); if (F.length) N = F; } else N = N.sort((x, y) => Math.abs(x.e - S.livello) - Math.abs(y.e - S.livello)).slice(0, 40);
          if (!N.length) N = [cur]; cur = N[Math.floor(Math.random() * N.length)]; mostraProblema();
        }).catch(guasto);
      };
      const mostraProblema = () => {
        contato = false; succ.classList.remove("pieno"); cap(); const m = cur.m.split(" ");
        const nero = R.leggi(cur.fen).t === "w";
        crea(box, { m: "problema", fen: cur.fen, gira: nero ? 1 : 0, prima: m[0], linea: m.slice(1), sbaglio: () => conta(false), esito: ok => { conta(ok); succ.classList.add("pieno"); succ.focus({ preventScroll: true }); } });
      };
      const conta = ok => {                          // il livello cambia come un punteggio Elo, con il primo tentativo
        if (contato) return; contato = true; const s = stato();
        if (ok) { if (!s.fatti[cur.id]) [...cur.g].forEach(g => { s.conta[g] = (s.conta[g] || 0) + 1; }); s.fatti[cur.id] = 1; s.serie++; } else s.serie = 0;
        if (gen) { const at = 1 / (1 + Math.pow(10, (cur.e - s.livello) / 400)), n = s.prove = (s.prove || 0) + 1; s.livello = Math.max(400, Math.min(2400, Math.round(s.livello + (n < 15 ? 60 : 28) * ((ok ? 1 : 0) - at)))); }
        mem.scrivi("scacchi-problemi", s); mioStato = s; cap();
      };
      succ.onclick = () => { nuovo(); const y = testa.getBoundingClientRect().top; if (y < 70) scrollTo({ top: scrollY + y - (document.getElementById("barra").offsetHeight + 8), behavior: "instant" }); };   // sul cellulare torna alla scacchiera
      if (gen && !S.livello) {
        testa.innerHTML = `<p>Da quale livello vuoi partire? Il sito lo correggerà da solo dopo i primi problemi.</p>`; succ.hidden = true;
        const q = h("div", "griglia-livelli"); box.append(q);
        [["Conosco le mosse", 500], ["Gioco ogni tanto", 900], ["Gioco spesso", 1300], ["Faccio tornei", 1700]].forEach(([t, l]) => { const b = h("button", "sx-bt", `<span>${t}<small>livello ${l}</small></span>`); b.type = "button"; b.onclick = () => { const s = stato(); s.livello = l; mem.scrivi("scacchi-problemi", s); mioStato = s; succ.hidden = false; nuovo(); }; q.append(b); });
      } else nuovo();
    }
  }
  let mioStato = null;                                 // riserva se il browser non conserva i dati
  const leggiVero = mem.leggi; mem.leggi = k => leggiVero(k) || (k === "scacchi-problemi" ? mioStato : null);

  /* ================= MOTORE ================= */
  const VAL = { p: 100, n: 300, b: 310, r: 500, q: 900, k: 0 };
  /* motore di riserva, molto semplice: serve se Stockfish non si carica */
  function riserva(s) {
    const val = q => { let v = 0; q.b.forEach((p, i) => { if (!p) return; const c = 3.5 - Math.abs(i % 8 - 3.5), r = 3.5 - Math.abs((i >> 3) - 3.5); v += (bianco(p) ? 1 : -1) * (VAL[p.toLowerCase()] + (p.toLowerCase() === "k" ? 0 : c * 3 + r * 3)); }); return q.t === "w" ? v : -v; };
    const cerca = (q, d, a, b) => { const M = R.mosse(q); if (!M.length) return R.sottoScacco(q) ? -90000 - d : 0; if (!d) return val(q); M.sort((x, y) => (y.presa ? 1 : 0) - (x.presa ? 1 : 0)); for (const m of M) { const v = -cerca(R.applica(q, m), d - 1, -b, -a); if (v >= b) return b; if (v > a) a = v; } return a; };
    return R.mosse(s).map(m => ({ u: R.uci(m), v: -cerca(R.applica(s, m), 1, -99999, 99999) })).sort((x, y) => y.v - x.v);
  }
  let ridotto = false, W = null, pronto = null, ascolta = null, minElo = 1320;
  function motore() {
    return pronto = pronto || new Promise(ok => {
      const fine = v => { clearTimeout(t); ok(v); }, t = setTimeout(() => fine(false), 20000);
      try { W = new Worker(base.split("?")[0].replace("scacchiera.js", "motore/stockfish-19-lite-single.js")); W.onerror = () => fine(false);
        W.onmessage = e => { const r = typeof e.data === "string" ? e.data : ""; const m = /name UCI_Elo.*min (\d+)/.exec(r); if (m) minElo = +m[1]; if (r === "uciok") W.postMessage("isready"); if (r === "readyok") fine(true); if (ascolta) ascolta(r); }; W.postMessage("uci"); }
      catch (e) { fine(false); }
    });
  }
  /* sotto la soglia di Stockfish si riducono profondità e precisione: le mosse peggiori diventano più probabili */
  /* taratura con partite di prova contro Stockfish a 1320 Elo (29/12/2026): [Elo, margine di errore in centesimi di pedone, profondità] */
  const TARA = [[400, 245, 2], [700, 180, 3], [1000, 118, 4], [1320, 92, 4]];
  let precisione = elo => { const k = Math.max(0, TARA.findIndex((x, i) => i === TARA.length - 2 || elo < TARA[i + 1][0])), [a, T, d] = TARA[k], [b, U] = TARA[k + 1]; return { T: T + (U - T) * Math.max(0, Math.min(1, (elo - a) / (b - a))), d }; };
  function conRumore(L, elo) {
    const T = precisione(elo).T, top = L[0].v;
    const p = L.map(m => Math.exp(-Math.min(1500, top - m.v) / T)), tot = p.reduce((a, b) => a + b, 0); let r = Math.random() * tot;
    for (let i = 0; i < L.length; i++) { r -= p[i]; if (r <= 0) return L[i].u; } return L[0].u;
  }
  let tempo = 500;
  async function pensa(s, fen, elo) {
    const n = R.mosse(s).length, si = await motore(); if (!si) return conRumore(riserva(s), Math.min(elo, minElo));
    return new Promise(ok => {
      const pv = {}, basso = elo < minElo, k = Math.min(n, 60);
      const t = setTimeout(() => { ascolta = null; ok(conRumore(riserva(s), elo)); }, 15000);
      ascolta = r => {
        const m = / multipv (\d+) score (cp|mate) (-?\d+).* pv (\S+)/.exec(r); if (m) pv[m[1]] = { u: m[4], v: m[2] === "cp" ? +m[3] : (+m[3] > 0 ? 10000 - +m[3] * 10 : -10000 - +m[3] * 10) };
        const b = /^bestmove (\S+)/.exec(r); if (!b) return; clearTimeout(t); ascolta = null;
        ok(basso && Object.keys(pv).length ? conRumore(Object.values(pv).sort((x, y) => y.v - x.v), elo) : b[1]);
      };
      const C = x => W.postMessage(x);
      if (basso) { C("setoption name UCI_LimitStrength value false"); C(`setoption name MultiPV value ${k}`); C("position fen " + fen); C(`go depth ${precisione(elo).d}`); }
      else { C("setoption name MultiPV value 1"); C("setoption name UCI_LimitStrength value true"); C(`setoption name UCI_Elo value ${elo}`); C("position fen " + fen); C("go movetime " + tempo); }
    });
  }

  /* ================= PARTITA CONTRO IL COMPUTER ================= */
  const INI = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -";
  const NOMI = e => e < 700 ? "Sta imparando, sbaglia spesso" : e < 1000 ? "Principiante, lascia pezzi indifesi" : e < 1300 ? "Giocatore occasionale" : e < 1600 ? "Giocatore di circolo" : e < 1900 ? "Giocatore esperto" : e < 2200 ? "Candidato maestro" : "Livello da maestro";
  function computer(o) {
    o.voci([["Contro il computer", o.base + "/computer"]]);
    o.app.innerHTML = `<div class="pal contenitore"><h1>Contro il computer</h1><div class="pal-cpu"></div></div>`; const D = o.app.querySelector(".pal-cpu");
    if (partita) return partita.riprendi(D); preparazione(D);
  }
  function preparazione(D) {
    const p = Object.assign({ elo: 800, col: "w" }, mem.leggi("scacchi-computer")); let col = p.col;
    D.innerHTML = `<div class="cpu-scelte"><label for="cpu-elo">Forza del computer</label><p class="cpu-elo"><b>${p.elo}</b> Elo<span>${NOMI(p.elo)}</span></p><input id="cpu-elo" type="range" min="400" max="2600" step="50" value="${p.elo}">
      <p class="cpu-nota">L'Elo misura la forza di un giocatore. Chi ha imparato da poco si colloca di solito sotto i 1000 punti. Il valore è indicativo, soprattutto sotto i 1300.</p>
      <p class="cpu-et" id="cpu-c">Con quali pezzi giochi?</p><div class="sx-seg" role="group" aria-labelledby="cpu-c">${[["w", "Bianco"], ["b", "Nero"], ["x", "A sorte"]].map(([k, t]) => `<button type="button" data-k="${k}" aria-pressed="${k === col}">${k === "x" ? "" : `<i class="sx-p sx-ico ${k}K"></i>`}${t}</button>`).join("")}</div>
      <button type="button" class="sx-bt pieno cpu-via">Comincia la partita</button></div>`;
    const R0 = D.querySelector("input"), mostra = () => { D.querySelector(".cpu-elo").innerHTML = `<b>${R0.value}</b> Elo<span>${NOMI(+R0.value)}</span>`; R0.setAttribute("aria-valuetext", `${R0.value} Elo, ${NOMI(+R0.value)}`); }; R0.oninput = mostra; mostra();
    D.querySelectorAll(".sx-seg button").forEach(b => b.onclick = () => { col = b.dataset.k; D.querySelectorAll(".sx-seg button").forEach(x => x.setAttribute("aria-pressed", x === b)); });
    D.querySelector(".cpu-via").onclick = () => { const elo = +R0.value; mem.scrivi("scacchi-computer", { elo, col }); partita = gioca(elo, col === "x" ? (Math.random() < .5 ? "w" : "b") : col); partita.riprendi(D); };
    motore();                                            // comincia a scaricare il motore mentre si sceglie
  }
  function gioca(elo, io) {
    const S = [R.leggi(INI)], M = [], N = [], quieti = [0]; let D, T, fine = null, turno = 0, attivo = false;
    const chiave = s => { const v = R.scrivi(s).split(" "); return v[0] + v[1] + v[2] + (R.mosse(s).some(m => m.ep) ? v[3] : ""); };
    const ora = () => S[S.length - 1], fen = () => `${R.scrivi(ora())} ${quieti[quieti.length - 1]} ${1 + (M.length >> 1)}`;
    const G = {
      pausa() { attivo = false; turno++; },
      riprendi(dove) {
        D = dove; attivo = true; D.innerHTML = `<div class="sx cpu"><div class="sx-dentro tre"><div class="sx-mosse"><div class="sx-riga sx-testa"><span></span><b><i class="w"></i>Bianco</b><b><i class="b"></i>Nero</b></div><div class="sx-lista"></div></div><div class="sx-sin"><p class="cpu-chi su"></p></div><div class="sx-lato"><p class="sx-msg info"></p><div class="sx-barra"></div></div></div></div>`;
        const sin = D.querySelector(".sx-sin"), bar = D.querySelector(".sx-barra"); D.querySelector(".cpu-chi").innerHTML = `Computer, <b>${elo}</b> Elo`;
        T = new Tavola(sin, { fen: R.scrivi(ora()), gira: io === "b", attiva: true, colore: io, mosse: (s, i) => !fine && s.t === io && (bianco(s.b[i]) ? "w" : "b") === io ? R.mosse(s, i) : [], gioca: (m, sec) => { fai(m, sec); if (!fine) tocca(); } });
        const b = (t, f, ic, k) => { const x = h("button", "sx-bt" + (ic ? " ico" : ""), ic || `<span>${t}</span>`); x.type = "button"; if (ic) { x.setAttribute("aria-label", t); x.title = t; } if (k) x.dataset.k = k; x.onclick = f; bar.append(x); };
        b("Riprendi la mossa", indietro, 0, "ind"); b("Abbandona", () => { if (!fine) { fine = "Hai abbandonato. Vince il computer."; agg(); } }, 0, "abb"); b("Nuova partita", () => { G.pausa(); partita = null; preparazione(D); }, 0, "nuova"); b("Gira la scacchiera", () => T.capovolgi(), IC.gira); b("Aspetto della scacchiera e dei pezzi", aspetto, IC.stile);
        agg(); tocca();
      } };
    const stato = () => { const s = ora(), v = s.b.filter(p => p && p.toLowerCase() !== "k"); if (!R.mosse(s).length) return R.sottoScacco(s) ? (s.t === io ? "Scacco matto. Vince il computer." : "Scacco matto. Hai vinto!") : "Stallo. La partita è patta.";
      if (!v.length || (v.length === 1 && /[bn]/i.test(v[0]))) return "Patta, perché i pezzi rimasti non bastano per dare matto."; if (quieti[quieti.length - 1] >= 100) return "Patta per la regola delle 50 mosse."; const k = chiave(s); if (S.filter(x => chiave(x) === k).length >= 3) return "Patta per tripla ripetizione."; return null; };
    const fai = (m, sec) => { const s = ora(), d = R.applica(s, m); N.push(R.san(s, m)); M.push(m); S.push(d); quieti.push(m.presa || s.b[m.da].toLowerCase() === "p" ? 0 : quieti[quieti.length - 1] + 1); fine = stato(); T.pos(d, m, sec); agg(); dici(N[N.length - 1]); };
    const tocca = () => { if (fine || ora().t === io) return; const t = ++turno, inizio = Date.now(); motore().then(() => pensa(ora(), fen(), elo)).then(u => setTimeout(() => { if (t !== turno || !attivo || fine) return; const m = R.daUci(ora(), u) || R.mosse(ora())[0]; fai(m); }, Math.max(0, 550 - (Date.now() - inizio)))); };
    const indietro = () => { if (!M.length) return; turno++; const n = ora().t === io ? 2 : 1; if (M.length < n || (io === "b" && M.length - n < 1)) return tocca(); for (let i = 0; i < n; i++) { S.pop(); M.pop(); N.pop(); quieti.pop(); } fine = null; T.pos(ora()); agg(); };
    const agg = () => {
      const s = ora(), u = M[M.length - 1]; T.evidenzia({ u: u ? [u.da, u.a] : [], k: R.sottoScacco(s) ? [s.b.indexOf(s.t === "w" ? "K" : "k")] : [] }); T.mie();
      let H = ""; for (let i = 0; i < N.length; i += 2) H += `<div class="sx-riga"><span>${1 + (i >> 1)}.</span><b>${N[i]}</b><b>${N[i + 1] || ""}</b></div>`; const L = D.querySelector(".sx-lista"); L.innerHTML = H || '<p class="cpu-vuota">Le mosse compaiono qui.</p>'; L.scrollTop = 1e6;
      const pt = c => s.b.reduce((v, p) => v + (p && (bianco(p) ? "w" : "b") === c ? { p: 1, n: 3, b: 3, r: 5, q: 10, k: 0 }[p.toLowerCase()] : 0), 0), diff = pt(io) - pt(io === "w" ? "b" : "w");
      const msg = D.querySelector(".sx-msg"); msg.className = "sx-msg " + (fine ? (/Hai vinto/.test(fine) ? "ok" : "info") : "info");
      msg.innerHTML = fine ? `<b>${fine}</b>` : (s.t === io ? `Tocca a te, con il ${io === "w" ? "Bianco" : "Nero"}.${R.sottoScacco(s) ? " Il tuo re è sotto scacco." : ""}` : "Il computer sta pensando…") + (ridotto ? "<br>Il motore principale non si è caricato, gioca una versione più semplice." : "") + `<br>Materiale ${diff ? (diff > 0 ? `+${diff} per te` : `+${-diff} per il computer`) : "in parità"}.`;
      D.querySelector("[data-k=abb]").disabled = !!fine; D.querySelector("[data-k=ind]").disabled = M.length < (io === "w" ? 1 : 2); D.querySelector("[data-k=nuova]").classList.toggle("pieno", !!fine);
    };
    return G;
  }
  return { pagina, voci, esiste, _pensa: pensa, _motore: motore, _prova: (p, t) => { precisione = p; tempo = t; }, _min: () => minElo };
})();
