/* =====================================================================
   SCACCHI — sfondo animato del riquadro «Scacchi» (richiesta del docente, 29/12/2026)
   La scacchiera Azzurra su cui si rigioca da sola una partita vera:
   Paul Morphy contro il duca di Brunswick e il conte Isouard, Parigi 1858, fino allo scacco matto.
   È solo decorativa (aria-hidden). Chi ha impostato «riduci movimento» vede la posizione finale, ferma.
   Usa regole.js e i pezzi Celtica, la coppia iniziale del corso (Celtica su Azzurra).
   ===================================================================== */
window.SCACCHI_SFONDO = (function () {
  "use strict";
  const R = window.SCX, PASSO = 1500, FINE = 5000;
  const PARTITA = "e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8".split(" ");
  const INIZIO = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
  const html = '<span class="sfondo-partita" aria-hidden="true"></span>';
  let foglio = null;
  function colori() {
    if (foglio) return; const P = (window.SCX_PEZZI || {}).legno || {};
    foglio = document.head.appendChild(document.createElement("style"));
    foglio.textContent = Object.keys(P).filter(k => k.length === 2).map(k => {
      return `.sfondo-partita i.${k}{background-image:url("data:image/svg+xml,${encodeURIComponent(P[k]).replace(/'/g, "%27")}")}`; }).join("\n");
  }
  function anima(box) {
    const fermo = matchMedia("(prefers-reduced-motion: reduce)").matches; let s, su, n;
    const metti = (e, i) => { e.style.left = (i % 8) * 12.5 + "%"; e.style.top = (i >> 3) * 12.5 + "%"; };
    const nuovo = (p, i) => { const e = document.createElement("i"); e.className = (p === p.toUpperCase() ? "w" : "b") + p.toUpperCase(); metti(e, i); box.append(e); return e; };
    const via = e => { e.classList.add("via"); setTimeout(() => e.remove(), 250); };
    const daCapo = () => { box.textContent = ""; s = R.leggi(INIZIO); su = {}; n = 0; for (let i = 0; i < 64; i++) if (s.b[i]) su[i] = nuovo(s.b[i], i); while (n < 5) muovi(); };   // si parte dopo le prime mosse, quando il centro (la parte visibile) è già occupato
    const muovi = () => {
      const m = R.daUci(s, PARTITA[n++]), d = R.applica(s, m), chi = su[m.da]; delete su[m.da];
      if (su[m.a]) { via(su[m.a]); delete su[m.a]; }
      su[m.a] = chi; metti(chi, m.a);
      const persi = Object.keys(su).filter(i => !d.b[i]);          // torre dell'arrocco e pedone preso en passant
      for (let i = 0; i < 64; i++) if (d.b[i] && !su[i]) { const da = persi.find(k => s.b[k] === d.b[i]); if (da !== undefined) { su[i] = su[da]; delete su[da]; persi.splice(persi.indexOf(da), 1); metti(su[i], i); } }
      persi.forEach(i => { via(su[i]); delete su[i]; });
      s = d;
    };
    daCapo();
    if (fermo) { while (n < PARTITA.length) muovi(); return; }
    const giro = () => {
      if (!box.isConnected) return;
      if (document.hidden) return setTimeout(giro, PASSO);
      if (n < PARTITA.length) { muovi(); return setTimeout(giro, n === PARTITA.length ? FINE : PASSO); }
      box.classList.add("cambia"); setTimeout(() => { if (!box.isConnected) return; daCapo(); box.classList.remove("cambia"); setTimeout(giro, PASSO); }, 600);
    };
    setTimeout(giro, PASSO);
  }
  return { html, avvia: radice => radice.querySelectorAll(".sfondo-partita").forEach(b => { colori(); anima(b); }) };
})();
