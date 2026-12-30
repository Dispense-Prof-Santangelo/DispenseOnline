/* =====================================================================
   SCACCHI — REGOLE DEL GIOCO (codice originale, nessuna libreria esterna)
   Casella = indice 0…63 nell'ordine del FEN: 0 = a8, 7 = h8, 56 = a1, 63 = h1.
   Pezzi: maiuscole = Bianco, minuscole = Nero (KQRBNP kqrbnp), "" = casa vuota.
   Funziona anche senza re (serve agli esercizi con un pezzo solo).
   Controllo: SCACCHI/generatori/prova_regole.py (conteggi confrontati con python-chess).
   ===================================================================== */
window.SCX = (function () {
  const IT = { k: "R", q: "D", r: "T", b: "A", n: "C", p: "" };
  const NOMI = { k: "re", q: "donna", r: "torre", b: "alfiere", n: "cavallo", p: "pedone" };
  const nome = i => "abcdefgh"[i % 8] + (8 - (i >> 3));
  const idx = s => (8 - +s[1]) * 8 + s.charCodeAt(0) - 97;
  const bianco = p => p !== "" && p < "a";
  const DIR = { r: [[0, 1], [0, -1], [1, 0], [-1, 0]], b: [[1, 1], [1, -1], [-1, 1], [-1, -1]] };
  DIR.q = DIR.k = DIR.r.concat(DIR.b);
  const SALTI = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
  const dentro = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;

  function leggi(fen) {
    const [p, t = "w", ar = "-", ep = "-"] = fen.split(" "), b = [];
    for (const x of p.replace(/\//g, "")) if (x > "0" && x < "9") for (let i = 0; i < +x; i++) b.push(""); else b.push(x);
    return { b, t, ar: ar === "-" ? "" : ar, ep: ep === "-" ? -1 : idx(ep) };
  }
  function scrivi(s) {
    let o = "";
    for (let r = 0; r < 8; r++) { let v = 0; for (let c = 0; c < 8; c++) { const p = s.b[r * 8 + c]; if (!p) v++; else { if (v) o += v; v = 0; o += p; } } if (v) o += v; if (r < 7) o += "/"; }
    return `${o} ${s.t} ${s.ar || "-"} ${s.ep < 0 ? "-" : nome(s.ep)}`;
  }
  /* case raggiunte dal pezzo in i; attacco = true: case che controlla (il pedone solo in diagonale) */
  function raggiunge(b, i, attacco) {
    const p = b[i], k = p.toLowerCase(), w = bianco(p), r = i >> 3, c = i % 8, out = [];
    const metti = (R, C) => { if (!dentro(R, C)) return false; const q = b[R * 8 + C]; if (!q || attacco || bianco(q) !== w) out.push(R * 8 + C); return !q; };
    if (k === "n") SALTI.forEach(d => metti(r + d[0], c + d[1]));
    else if (k === "k") DIR.k.forEach(d => metti(r + d[0], c + d[1]));
    else if (k === "p") {
      const v = w ? -1 : 1;
      [c - 1, c + 1].forEach(C => { if (dentro(r + v, C)) { const q = b[(r + v) * 8 + C]; if (attacco || (q && bianco(q) !== w)) out.push((r + v) * 8 + C); } });
      if (!attacco && dentro(r + v, c) && !b[(r + v) * 8 + c]) { out.push((r + v) * 8 + c); if (r === (w ? 6 : 1) && !b[(r + 2 * v) * 8 + c]) out.push((r + 2 * v) * 8 + c); }
    } else DIR[k].forEach(d => { let R = r + d[0], C = c + d[1]; while (metti(R, C)) { R += d[0]; C += d[1]; } });
    return out;
  }
  function attaccata(b, i, daBianco) { for (let j = 0; j < 64; j++) if (b[j] && bianco(b[j]) === daBianco && raggiunge(b, j, true).includes(i)) return true; return false; }
  function sottoScacco(s, t = s.t) { const k = s.b.indexOf(t === "w" ? "K" : "k"); return k >= 0 && attaccata(s.b, k, t !== "w"); }
  function applica(s, m) {
    const b = s.b.slice(), p = b[m.da], w = bianco(p), k = p.toLowerCase(); let ar = s.ar, ep = -1;
    b[m.a] = m.pr ? (w ? m.pr.toUpperCase() : m.pr) : p; b[m.da] = "";
    if (k === "p" && m.a === s.ep && m.da % 8 !== m.a % 8 && !s.b[m.a]) b[m.a + (w ? 8 : -8)] = "";
    if (k === "p" && Math.abs(m.a - m.da) === 16) ep = (m.a + m.da) / 2;
    if (k === "k" && Math.abs(m.a - m.da) === 2) { const c = m.a > m.da; b[c ? m.a + 1 : m.a - 2] = ""; b[c ? m.a - 1 : m.a + 1] = w ? "R" : "r"; }
    const via = { 60: "KQ", 63: "K", 56: "Q", 4: "kq", 7: "k", 0: "q" };
    [m.da, m.a].forEach(x => { if (via[x]) for (const y of via[x]) ar = ar.replace(y, ""); });
    return { b, t: s.t === "w" ? "b" : "w", ar, ep };
  }
  /* mosse regolari del colore che muove (o del solo pezzo in «da») */
  function mosse(s, da) {
    const w = s.t === "w", out = [];
    for (let i = 0; i < 64; i++) {
      const p = s.b[i]; if (!p || bianco(p) !== w || (da !== undefined && da !== i)) continue;
      const k = p.toLowerCase(), v = raggiunge(s.b, i);
      if (k === "p" && s.ep >= 0 && s.ep >> 3 === (i >> 3) + (w ? -1 : 1) && Math.abs(s.ep % 8 - i % 8) === 1) v.push(s.ep);
      v.forEach(a => {
        if (s.b[a].toLowerCase() === "k") return;
        const ult = k === "p" && (a < 8 || a > 55), ep = k === "p" && a === s.ep && !s.b[a] && a % 8 !== i % 8;
        (ult ? ["q", "r", "b", "n"] : [undefined]).forEach(pr => out.push({ da: i, a, pr, ep, presa: ep || !!s.b[a] }));
      });
      if (k === "k" && i === (w ? 60 : 4) && !attaccata(s.b, i, !w)) {
        const T = w ? "R" : "r";
        if (s.ar.includes(w ? "K" : "k") && s.b[i + 3] === T && !s.b[i + 1] && !s.b[i + 2] && !attaccata(s.b, i + 1, !w)) out.push({ da: i, a: i + 2, arr: "0-0" });
        if (s.ar.includes(w ? "Q" : "q") && s.b[i - 4] === T && !s.b[i - 1] && !s.b[i - 2] && !s.b[i - 3] && !attaccata(s.b, i - 1, !w)) out.push({ da: i, a: i - 2, arr: "0-0-0" });
      }
    }
    return out.filter(m => !sottoScacco(applica(s, m), s.t));
  }
  const uci = m => nome(m.da) + nome(m.a) + (m.pr || "");
  function daUci(s, u) { return mosse(s, idx(u)).find(m => uci(m) === u); }
  /* notazione algebrica italiana */
  function san(s, m) {
    const p = s.b[m.da], k = p.toLowerCase(), d = applica(s, m); let t;
    if (m.arr) t = m.arr;
    else if (k === "p") t = (m.presa ? "abcdefgh"[m.da % 8] + "x" : "") + nome(m.a) + (m.pr ? "=" + IT[m.pr] : "");
    else {
      const altri = mosse(s).filter(x => x.a === m.a && x.da !== m.da && s.b[x.da] === p); let q = "";
      if (altri.length) q = !altri.some(x => x.da % 8 === m.da % 8) ? "abcdefgh"[m.da % 8] : !altri.some(x => x.da >> 3 === m.da >> 3) ? String(8 - (m.da >> 3)) : nome(m.da);
      t = IT[k] + q + (m.presa ? "x" : "") + nome(m.a);
    }
    if (sottoScacco(d)) t += mosse(d).length ? "+" : "#";
    return t;
  }
  return { leggi, scrivi, raggiunge, attaccata, sottoScacco, applica, mosse, uci, daUci, san, nome, idx, bianco, NOMI, IT };
})();
