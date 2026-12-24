/* FISICA — strumenti comuni a illustrazioni e animazioni dei capitoli dal 2 in poi. Si carica dopo illustrazioni.js e animazioni.js. */
window.FIS = (function () {
  const C = { K: "#1c2333", V: "#146634", VC: "#dcefe1", A: "#b4501a", AC: "#fbe3cf", B: "#1f4fa3", BC: "#cfe3f7", P: "#0f6670", PC: "#dcf0f2", G: "#9aa0a8", F: "#f7f5f0" };
  const NS = "http://www.w3.org/2000/svg";
  const S = (t, a, p, x) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (x !== undefined) e.textContent = x; p.appendChild(e); return e; };
  const H = (t, a, p, h) => { const e = document.createElement(t); for (const k in a) e.setAttribute(k, a[k]); if (h !== undefined) e.innerHTML = h; p.appendChild(e); return e; };
  const T = (p, x, y, t, d, c, anc) => S("text", { x, y, "font-size": d, fill: c || C.K, "text-anchor": anc || "middle", "font-family": "Inter, Arial, sans-serif", "font-weight": 600 }, p, t);
  const num = (x, c) => { const r = x.toLocaleString("it-IT", { maximumFractionDigits: c === undefined ? 2 : c, useGrouping: Math.abs(x) >= 10000 }); return r.replace("-", "−"); };
  const fis = (x, c) => x.toLocaleString("it-IT", { minimumFractionDigits: c, maximumFractionDigits: c, useGrouping: false }).replace("-", "−");
  const ill = (cap, nome, c) => `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img" data-d="ill-${cap}-${nome}">${c}</svg>`;
  const tx = (x, y, t, d, c, extra) => `<text x="${x}" y="${y}" font-size="${d}" text-anchor="middle" fill="${c || C.K}" font-family="Inter, Arial, sans-serif" font-weight="700" ${extra || ""}>${t}</text>`;
  const svg = (el, w, h, nome) => S("svg", { viewBox: `0 0 ${w} ${h}`, role: "img", "data-d": nome }, el);
  /* freccia riutilizzabile: posa(x1,y1,x2,y2) la sposta */
  const freccia = (p, col, w) => { const l = S("line", { stroke: col, "stroke-width": w || 3 }, p), t = S("path", { fill: col }, p);
    return { posa(x1, y1, x2, y2) { const d = Math.hypot(x2 - x1, y2 - y1), v = d > 1 ? "visible" : "hidden", a = Math.atan2(y2 - y1, x2 - x1), q = Math.min(12, d * .6);
      l.setAttribute("visibility", v); t.setAttribute("visibility", v); const bx = x2 - q * .8 * Math.cos(a), by = y2 - q * .8 * Math.sin(a);
      [["x1", x1], ["y1", y1], ["x2", bx], ["y2", by]].forEach(([k, z]) => l.setAttribute(k, z));
      t.setAttribute("d", `M${x2} ${y2} L${x2 - q * Math.cos(a - .42)} ${y2 - q * Math.sin(a - .42)} L${x2 - q * Math.cos(a + .42)} ${y2 - q * Math.sin(a + .42)} Z`); } }; };
  /* cursore con etichetta: cursore(com, "Massa", min, max, passo, valore) */
  const cursore = (com, t, min, max, step, value) => { const l = H("label", {}, com, t + " "); return H("input", { type: "range", min, max, step, value }, l); };
  const bottone = (com, t, f, sec) => { const b = H("button", sec ? { type: "button", class: "secondario" } : { type: "button" }, com, t); b.addEventListener("click", f); return b; };
  const comandi = el => H("div", { class: "comandi" }, el), lettura = el => H("div", { class: "lettura" }, el);
  /* numeri casuali ripetibili */
  const caso = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const gauss = r => { let a = 0; for (let i = 0; i < 6; i++) a += r(); return (a - 3) / .7071; };
  return { C, S, H, T, num, fis, ill, tx, svg, freccia, cursore, bottone, comandi, lettura, caso, gauss };
})();
